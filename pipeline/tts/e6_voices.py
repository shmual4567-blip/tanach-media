"""E6: more male voice options for English and Latin-American Spanish (Hebrew stays BlueV3 michael).
Generates samples, measures pitch, back-transcribes with Whisper. Runs in GitHub Actions."""
import json, os, re, subprocess, sys, traceback, unicodedata, urllib.request
import numpy as np, soundfile as sf
OUT = sys.argv[1] if len(sys.argv) > 1 else "out/e6"; os.makedirs(OUT, exist_ok=True)
TEXT = json.load(open("config/e5-texts.json", encoding="utf-8"))
results, errors = [], []

def save(lang, engine, voice, s, sr):
    base = f"{lang}__{engine}__{voice}"; wav = os.path.join(OUT, base + ".wav"); sf.write(wav, s, sr)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-af", "loudnorm=I=-16:TP=-1.5", "-ar", "44100", "-b:a", "128k", os.path.join(OUT, base + ".mp3")], check=True)
    import librosa
    y, _ = librosa.load(wav, sr=16000); f0, vf, _ = librosa.pyin(y, fmin=60, fmax=300, sr=16000)
    results.append({"lang": lang, "engine": engine, "voice": voice, "file": base + ".mp3", "seconds": round(len(s) / sr, 1), "pitch_hz": round(float(np.nanmedian(f0[vf])), 0)})

def run(name, fn):
    try: fn(); print("[ok]", name, flush=True)
    except Exception as e: errors.append({"engine": name, "error": repr(e)[:400]}); traceback.print_exc()

def kokoro():
    from kokoro import KPipeline
    for lang, code, voices in [("en", "a", ["am_michael", "am_liam", "am_adam", "am_echo", "am_onyx", "am_fenrir"]), ("es", "e", ["em_alex", "em_santa"])]:
        p = KPipeline(lang_code=code, repo_id="hexgrad/Kokoro-82M")
        for v in voices:
            a = [x for _, _, x in p(TEXT[lang], voice=v)]
            save(lang, "kokoro", v, np.concatenate([x.numpy() if hasattr(x, "numpy") else x for x in a]), 24000)

def piper():
    H = "https://huggingface.co/rhasspy/piper-voices/resolve/main"
    for lang, path in [("en", "en/en_US/ryan/high/en_US-ryan-high"), ("en", "en/en_US/joe/medium/en_US-joe-medium"),
                       ("en", "en/en_US/bryce/medium/en_US-bryce-medium"), ("en", "en/en_US/john/medium/en_US-john-medium"),
                       ("es", "es/es_MX/ald/medium/es_MX-ald-medium"), ("es", "es/es_MX/claude/high/es_MX-claude-high")]:
        name = path.rsplit("/", 1)[1]
        try:
            for ext in (".onnx", ".onnx.json"): urllib.request.urlretrieve(f"{H}/{path}{ext}", name + ext)
            try: urllib.request.urlretrieve(f"{H}/{path.rsplit('/', 1)[0]}/MODEL_CARD", os.path.join(OUT, f"{name}-MODEL_CARD.txt"))
            except Exception: pass
            subprocess.run(["piper", "-m", name + ".onnx", "-f", "tmp.wav"], input=TEXT[lang].encode(), check=True)
            s, sr = sf.read("tmp.wav"); save(lang, "piper", name, s, sr)
        except Exception as e: errors.append({"engine": "piper:" + name, "error": repr(e)[:300]})

run("kokoro", kokoro); run("piper", piper)

def norm(t):
    t = "".join(c for c in unicodedata.normalize("NFKD", t) if not unicodedata.combining(c))
    return re.sub(r"\s+", " ", re.sub(r"[^\w\s]", " ", t.lower())).strip()
def cer(r, h):
    r, h = r.replace(" ", ""), h.replace(" ", ""); d = list(range(len(h) + 1))
    for i in range(1, len(r) + 1):
        prev, d[0] = d[0], i
        for j in range(1, len(h) + 1):
            cur = d[j]; d[j] = min(d[j] + 1, d[j - 1] + 1, prev + (r[i - 1] != h[j - 1])); prev = cur
    return d[len(h)] / max(1, len(r))
try:
    from faster_whisper import WhisperModel
    m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
    for r in results:
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", os.path.join(OUT, r["file"]), "-ac", "1", "-ar", "16000", "_16k.wav"], check=True)
        a, _ = sf.read("_16k.wav", dtype="float32"); segs, _ = m.transcribe(a, language=r["lang"], beam_size=1)
        r["transcript"] = " ".join(s.text for s in segs); r["cer"] = round(cer(norm(TEXT[r["lang"]]), norm(r["transcript"])), 3)
        print(r["lang"], r["engine"], r["voice"], r["pitch_hz"], r["cer"], flush=True)
except Exception as e: errors.append({"engine": "whisper", "error": repr(e)[:400]}); traceback.print_exc()
for f in os.listdir(OUT):
    if f.endswith(".wav"): os.remove(os.path.join(OUT, f))
json.dump({"results": results, "errors": errors}, open(os.path.join(OUT, "results.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(json.dumps(errors, indent=1))
