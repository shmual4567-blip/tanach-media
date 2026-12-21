"""SRT captions for a long video from the script and the shared timeline (audio for every beat starts at beat.start)."""
import json, re

def _ts(s):
    ms = int(round(s * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); sec, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{sec:02d},{ms:03d}"

def srt(script, timeline, lang):
    tl = {b["id"]: b for b in timeline["beats"]}; out, n = [], 0
    for b in script["beats"]:
        tb = tl[b["id"]]; L = tb["lens"][lang]; t = tb["start"]
        parts = [p for p in re.split(r"(?<=[.,!?:;])\s+", b["text"].strip()) if p]
        chunks = []
        for p in parts:  # keep lines short: break long parts at a space near the middle
            while len(p) > 60:
                i = p.rfind(" ", 0, len(p) // 2 + 15); i = i if i > 10 else p.find(" ", 30)
                if i < 0: break
                chunks.append(p[:i]); p = p[i + 1:]
            chunks.append(p)
        tot = sum(len(c) for c in chunks) or 1
        for c in chunks:
            d = L * len(c) / tot; n += 1
            out.append(f"{n}\n{_ts(t)} --> {_ts(t + d)}\n{c}\n"); t += d
    return "\n".join(out)

if __name__ == "__main__":
    import sys
    ep, tl, lang = sys.argv[1:4]
    print(srt(json.load(open(f"{ep}/script.{lang}.json", encoding="utf-8")), json.load(open(tl)), lang))
