"""E5: generate voice samples (he/es/en, male voices only), back-transcribe with Whisper, score, write results.
Runs in GitHub Actions (needs internet for model downloads). Each engine is isolated: a failure is recorded, not fatal."""
import json, os, re, subprocess, sys, time, traceback, unicodedata, urllib.request
OUT = sys.argv[1] if len(sys.argv) > 1 else "out/e5"
os.makedirs(OUT, exist_ok=True)
TEXT = json.load(open("config/e5-texts.json", encoding="utf-8"))
results, errors = [], []

def save(lang, engine, voice, samples, sr):
    import soundfile as sf
    base = f"{lang}__{engine}__{voice}"
    wav = os.path.join(OUT, base + ".wav"); sf.write(wav, samples, sr)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-af", "loudnorm=I=-16:TP=-1.5", "-ar", "44100", "-b:a", "128k", os.path.join(OUT, base + ".mp3")], check=True)
    results.append({"lang": lang, "engine": engine, "voice": voice, "file": base + ".mp3", "seconds": round(len(samples) / sr, 2)})

def run(name, fn):
    t = time.time()
    try: fn(); print(f"[ok] {name} {time.time()-t:.0f}s", flush=True)
    except Exception as e: errors.append({"engine": name, "error": repr(e)[:400]}); traceback.print_exc()

# ---- BlueV3 (MIT; voices LibriTTS-R CC BY 4.0) : same male voices in all three languages
def blue():
    from huggingface_hub import snapshot_download
    from blue_onnx import BlueTTS
    d = snapshot_download("notmax123/BlueV3-onnx", allow_patterns=["onnx/*", "voices/*", "frontend/*", "README.md", "LICENSE*"], local_dir="bluev3_onnx")
    for v in ["adam", "daniel", "david", "jonathan", "ethan", "michael", "ariel"]:
        tts = BlueTTS(onnx_dir=f"{d}/onnx", style_json=f"{d}/voices/{v}.json")
        for lang in ["he", "en", "es"]:
            s, sr = tts.synthesize(TEXT[lang], lang=lang); save(lang, "blue", v, s, sr)

# ---- Kokoro-82M (Apache-2.0): en + es male voices
def kokoro():
    from kokoro import KPipeline
    import numpy as np
    for lang, code, voices in [("en", "a", ["am_michael", "am_liam", "am_puck", "am_eric"]), ("en", "b", ["bm_george", "bm_lewis"]), ("es", "e", ["em_alex"])]:
        p = KPipeline(lang_code=code, repo_id="hexgrad/Kokoro-82M")
        for v in voices:
            audio = [a for _, _, a in p(TEXT[lang], voice=v)]
            save(lang, "kokoro", v, np.concatenate([x.numpy() if hasattr(x, "numpy") else x for x in audio]), 24000)

# ---- Piper es_ES-davefx-medium (voice CC0)
def piper():
    import soundfile as sf
    base = "https://huggingface.co/rhasspy/piper-voices/resolve/main/es/es_ES/davefx/medium/es_ES-davefx-medium"
    for ext in [".onnx", ".onnx.json", ""]:
        if ext == "": urllib.request.urlretrieve(base.rsplit("/", 1)[0] + "/MODEL_CARD", os.path.join(OUT, "piper-davefx-MODEL_CARD.txt")); continue
        urllib.request.urlretrieve(base + ext, "davefx" + ext)
    wav = "piper_tmp.wav"
    subprocess.run(["piper", "-m", "davefx.onnx", "-f", wav], input=TEXT["es"].encode(), check=True)
    s, sr = sf.read(wav); save("es", "piper", "davefx", s, sr)

run("blue", blue); run("kokoro", kokoro); run("piper", piper)

# ---- back-listening with Whisper: character error rate vs the script
def norm(t, lang):
    t = unicodedata.normalize("NFKD", t)
    t = "".join(c for c in t if not unicodedata.combining(c))
    t = re.sub(r"[^\w\s]", " ", t.lower()); return re.sub(r"\s+", " ", t).strip()
def cer(ref, hyp):
    r, h = ref.replace(" ", ""), hyp.replace(" ", "")
    d = list(range(len(h) + 1))
    for i in range(1, len(r) + 1):
        prev, d[0] = d[0], i
        for j in range(1, len(h) + 1):
            cur = d[j]; d[j] = min(d[j] + 1, d[j - 1] + 1, prev + (r[i - 1] != h[j - 1])); prev = cur
    return d[len(h)] / max(1, len(r))
try:
    from faster_whisper import WhisperModel
    m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
    for r in results:
        wav16 = os.path.join(OUT, "_16k.wav")
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", os.path.join(OUT, r["file"]), "-ac", "1", "-ar", "16000", wav16], check=True)
        import soundfile as sf, numpy as np
        audio, _ = sf.read(wav16, dtype="float32")
        segs, _ = m.transcribe(audio, language=r["lang"], beam_size=1)
        hyp = " ".join(s.text for s in segs); r["transcript"] = hyp
        r["cer"] = round(cer(norm(TEXT[r["lang"]], r["lang"]), norm(hyp, r["lang"])), 3)
        print(r["lang"], r["engine"], r["voice"], r["cer"], flush=True)
except Exception as e:
    errors.append({"engine": "whisper", "error": repr(e)[:400]}); traceback.print_exc()

for f in os.listdir(OUT):
    if f.endswith(".wav"): os.remove(os.path.join(OUT, f))
for src in ["bluev3_onnx/README.md"]:
    if os.path.exists(src): os.replace(src, os.path.join(OUT, "bluev3-MODEL_CARD.md"))
json.dump({"results": results, "errors": errors}, open(os.path.join(OUT, "results.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(json.dumps(errors, indent=1))
