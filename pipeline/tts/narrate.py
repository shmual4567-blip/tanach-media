"""Narrate an episode in he/en/es per beat, back-listen with Whisper, build the shared timeline.
Usage: python pipeline/tts/narrate.py episodes/<id> out/<id>
Outputs: <out>/audio/<lang>/bNN.wav, <out>/track.<lang>.wav (aligned to the shared timeline), <out>/timeline.json, <out>/backlisten.json"""
import json, os, re, subprocess, sys, unicodedata
import numpy as np, soundfile as sf
EP, OUT = sys.argv[1], sys.argv[2]
VOICES = json.load(open("config/voices.json", encoding="utf-8"))
SR = 44100; PAD = 0.45; MIN = 2.5; LEAD = 0.6
LANGS = ["he", "en", "es"]
scripts = {l: json.load(open(f"{EP}/script.{l}.json", encoding="utf-8")) for l in LANGS}

def lexicon(lang, t):
    p = f"config/lexicon.{lang}.json"
    if os.path.exists(p):
        for k, v in json.load(open(p, encoding="utf-8")).items():
            if not k.startswith("_"): t = re.sub(rf"(?<![\u05d0-\u05ea]){k}(?![\u05d0-\u05ea])", v, t)
    return t

def resample(x, sr):
    if sr == SR: return x.astype(np.float32)
    import librosa; return librosa.resample(x.astype(np.float32), orig_sr=sr, target_sr=SR)

engines = {}
def synth(lang, text, speed=1.0):
    v = VOICES[lang]
    if v["engine"] == "bluev3":
        if "blue" not in engines:
            from huggingface_hub import snapshot_download
            from blue_onnx import BlueTTS
            d = snapshot_download("notmax123/BlueV3-onnx", allow_patterns=["onnx/*", "voices/*", "frontend/*", "README.md", "LICENSE*"], local_dir="bluev3_onnx")
            engines["blue"] = BlueTTS(onnx_dir=f"{d}/onnx", style_json=f"{d}/voices/{v['voice']}.json")
        s, sr = engines["blue"].synthesize(text, lang=lang); return resample(np.asarray(s), sr)
    if v["engine"] == "kokoro":
        from kokoro import KPipeline
        code = {"en": "a", "es": "e"}[lang]
        if code not in engines: engines[code] = KPipeline(lang_code=code, repo_id="hexgrad/Kokoro-82M")
        a = [x for _, _, x in engines[code](text, voice=v["voice"], speed=speed)]
        return resample(np.concatenate([x.numpy() if hasattr(x, "numpy") else x for x in a]), 24000)
    raise ValueError(v)

def trim(x, thr=0.01):
    idx = np.where(np.abs(x) > thr)[0]
    return x[max(0, idx[0] - 800): idx[-1] + 2000] if len(idx) else x

# each language in its own process: BlueV3 and Kokoro/spaCy conflict when loaded together
if len(sys.argv) > 3 and sys.argv[3] == "--only":
    l = sys.argv[4]; os.makedirs(f"{OUT}/audio/{l}", exist_ok=True)
    for b in scripts[l]["beats"]:
        x = trim(synth(l, lexicon(l, b["text"]))); sp = 1.0
        if l != "he" and VOICES[l]["engine"] == "kokoro":  # match the Hebrew length: speak up to 12% faster, never slower
            he_len = sf.info(f"{OUT}/audio/he/b{b['id']:02d}.wav").duration
            if len(x) / SR > he_len + 0.2:
                sp = round(min(1.12, (len(x) / SR) / he_len), 3); x = trim(synth(l, lexicon(l, b["text"]), sp))
            elif len(x) / SR < he_len - 1.0:  # much shorter than Hebrew: slow down a little (not below 0.9) to avoid long silences
                sp = round(max(0.9, (len(x) / SR) / (he_len - 0.3)), 3); x = trim(synth(l, lexicon(l, b["text"]), sp))
        x = x / max(1e-6, np.abs(x).max()) * 0.9
        sf.write(f"{OUT}/audio/{l}/b{b['id']:02d}.wav", x, SR); print(l, b["id"], round(len(x) / SR, 2), "speed", sp, flush=True)
    sys.exit(0)
for l in LANGS:
    subprocess.run([sys.executable, __file__, EP, OUT, "--only", l], check=True)
clips = {l: {b["id"]: sf.read(f"{OUT}/audio/{l}/b{b['id']:02d}.wav", dtype="float32")[0] for b in scripts[l]["beats"]} for l in LANGS}

beats, t = [], LEAD
for b in scripts["he"]["beats"]:
    lens = {l: len(clips[l][b["id"]]) / SR for l in LANGS}
    dur = max(MIN, max(lens.values()) + PAD)
    beats.append({"id": b["id"], "start": round(t, 3), "dur": round(dur, 3), "lens": {k: round(v, 2) for k, v in lens.items()},
                  "spread": round(max(lens.values()) / min(lens.values()) - 1, 2)})
    t += dur
total = round(t + 1.2, 3)
json.dump({"episode": scripts["he"]["episode"], "lead": LEAD, "total": total, "beats": beats}, open(f"{OUT}/timeline.json", "w"), indent=1)
for l in LANGS:
    track = np.zeros(int(total * SR) + 1, np.float32)
    for bb in beats:
        x = clips[l][bb["id"]]; i = int(bb["start"] * SR); track[i:i + len(x)] += x
    sf.write(f"{OUT}/track.{l}.wav", track, SR)
print("total seconds", total)

def norm(s):
    s = "".join(c for c in unicodedata.normalize("NFKD", s) if not unicodedata.combining(c))
    return re.sub(r"\s+", " ", re.sub(r"[^\w\s]", " ", s.lower())).strip()
def cer(r, h):
    r, h = r.replace(" ", ""), h.replace(" ", ""); d = list(range(len(h) + 1))
    for i in range(1, len(r) + 1):
        prev, d[0] = d[0], i
        for j in range(1, len(h) + 1):
            cur = d[j]; d[j] = min(d[j] + 1, d[j - 1] + 1, prev + (r[i - 1] != h[j - 1])); prev = cur
    return d[len(h)] / max(1, len(r))
from faster_whisper import WhisperModel
import librosa
m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8"); rep = []
for l in LANGS:
    for b in scripts[l]["beats"]:
        a = librosa.resample(clips[l][b["id"]], orig_sr=SR, target_sr=16000)
        segs, _ = m.transcribe(a, language=l, beam_size=1); hyp = " ".join(s.text for s in segs)
        c = round(cer(norm(b["text"]), norm(hyp)), 3)
        rep.append({"lang": l, "beat": b["id"], "cer": c, "max": VOICES[l].get("backlisten_max_cer", 0.08), "transcript": hyp})
        print("backlisten", l, b["id"], c, flush=True)
json.dump(rep, open(f"{OUT}/backlisten.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
