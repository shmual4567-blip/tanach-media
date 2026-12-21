"""Upload approved, scheduled items to YouTube.
Modes (repo variable PUBLISH_MODE, changed only by the channel owner): off | dry | live.
- Only items whose build is recorded in publish/approvals.json (owner said "מאשר" on that exact build) are touched.
- Every video is uploaded PRIVATE with publishAt (YouTube makes it public at that time). Never uploaded public directly.
- publish/ledger.json records each upload; an item in the ledger is never uploaded again.
- At most one episode (video + its shorts) per run, to stay inside the daily API quota.
Usage: python pipeline/publish/youtube.py run <assets_dir>   |   python pipeline/publish/youtube.py check"""
import json, os, sys, glob
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo
sys.path.insert(0, os.path.dirname(__file__))
from calendar_il import blocked
from captions import srt

MODE = os.environ.get("PUBLISH_MODE", "off").strip().lower()
LEDGER, APPROVALS = "publish/ledger.json", "publish/approvals.json"
AHEAD = timedelta(hours=72)
CAPTION_NAMES = {"he": "עברית", "en": "English", "es": "Español"}

def load(p, d): return json.load(open(p, encoding="utf-8")) if os.path.exists(p) else d
def save(p, x): json.dump(x, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

def yt():
    from google.oauth2.credentials import Credentials
    from googleapiclient.discovery import build
    c = Credentials(None, refresh_token=os.environ["YT_REFRESH_TOKEN"], client_id=os.environ["YT_CLIENT_ID"],
                    client_secret=os.environ["YT_CLIENT_SECRET"], token_uri="https://oauth2.googleapis.com/token")
    return build("youtube", "v3", credentials=c, cache_discovery=False)

def at(pub, local):
    tz = ZoneInfo(pub["schedule"]["timezone"])
    return datetime.fromisoformat(local).replace(tzinfo=tz)

def items():
    """All publishable items: (key, episode, kind, lang, when, publish.json)."""
    out = []
    for p in sorted(glob.glob("episodes/*/publish.json")):
        pub = load(p, {}); ep = pub.get("episode")
        if not ep or "schedule" not in pub: continue
        out.append((f"{ep}:video", ep, "video", pub.get("default_language", "en"), at(pub, pub["schedule"]["publish_at"]), pub))
        for s in pub.get("shorts", []):
            for l in s.get("langs", ["he", "en", "es"]):
                if s.get("publish_at"): out.append((f"{ep}:{s['id']}:{l}", ep, s["id"], l, at(pub, s["publish_at"]), pub))
    return out

def upload(y, path, title, desc, tags, lang, when, pub, loc=None):
    from googleapiclient.http import MediaFileUpload
    body = {"snippet": {"title": title[:100], "description": desc[:5000], "tags": tags, "categoryId": "27",
                        "defaultLanguage": lang, "defaultAudioLanguage": lang},
            "status": {"privacyStatus": "private", "publishAt": when.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
                       "selfDeclaredMadeForKids": bool(pub.get("made_for_kids", False)),
                       "containsSyntheticMedia": False}}
    if loc: body["localizations"] = loc
    parts = "snippet,status" + (",localizations" if loc else "")
    r = y.videos().insert(part=parts, body=body, media_body=MediaFileUpload(path, chunksize=8 << 20, resumable=True))
    resp = None
    while resp is None: _, resp = r.next_chunk()
    return resp["id"]

def fetch(ep, assets):
    """Download this episode's built files and return {file name: release asset id} (the build identity)."""
    import subprocess
    repo = os.environ.get("GITHUB_REPOSITORY", "shmual4567-blip/parasha-chanel")
    os.makedirs(assets, exist_ok=True); ids = {}
    for tag in (f"preview-{ep}", f"shorts-{ep}", f"narration-{ep}"):
        r = json.loads(subprocess.run(["gh", "api", f"repos/{repo}/releases/tags/{tag}"], capture_output=True, text=True, check=True).stdout)
        for x in r["assets"]:
            n = x["name"]
            if n.endswith("multi.mp4") or not (n.endswith((".mp4", ".png")) or n == "timeline.json"): continue
            ids[n] = x["id"]
            with open(f"{assets}/{n}", "wb") as fh:
                subprocess.run(["gh", "api", "-H", "Accept: application/octet-stream", f"repos/{repo}/releases/assets/{x['id']}"], stdout=fh, check=True)
    return ids

def run(assets):
    now = datetime.now(timezone.utc)
    if blocked(now): print("blocked window (Shabbat / Yom Tov) - nothing to do"); return
    ledger, appr = load(LEDGER, {}), load(APPROVALS, {})
    todo = [i for i in items() if i[0] not in ledger and now + timedelta(minutes=30) < i[4] <= now + AHEAD]
    if not todo: print("nothing due"); return
    ep = min(todo, key=lambda i: i[4])[1]; todo = [i for i in todo if i[1] == ep]
    a = appr.get(ep)
    if not a: print(f"{ep}: NOT approved - skipped"); return
    ids = fetch(ep, assets)
    for key, _, kind, lang, when, pub in todo:
        if blocked(when): print(f"{key}: publish time {when} is inside a blocked window - skipped"); continue
        if kind == "video":
            # main audio = the episode's default language; the other two languages are added by the owner as audio tracks in YouTube Studio
            f = f"{assets}/{ep}.{lang}.mp4"; t = pub["title"]; d = pub["description"]; tags = pub["tags"][lang] + [x for l in ("he", "en", "es") if l != lang for x in pub["tags"][l]]
            loc = {l: {"title": t[l][:100], "description": d[l][:5000]} for l in ("he", "en", "es") if l != lang}
            need = a.get("video")
        else:
            s = next(x for x in pub["shorts"] if x["id"] == kind)
            f = f"{assets}/{kind}.{lang}.mp4"; t = s["title"]; d = {l: s["title"][l] + "\n\n" + pub["description"][l] for l in t}
            tags = pub["tags"][lang] + ["Shorts"]; loc = None; need = a.get(f"{kind}.{lang}")
        got = ids.get(os.path.basename(f))
        if not need or str(need) != str(got):
            print(f"{key}: build {got} is not the approved build {need} - skipped"); continue
        print(f"{key}: {'WOULD upload' if MODE != 'live' else 'uploading'} {f} private, publishAt {when.isoformat()}")
        if MODE != "live": continue
        y = yt(); vid = upload(y, f, t[lang], d[lang], tags, lang, when, pub, loc)
        ledger[key] = {"video_id": vid, "publish_at": when.isoformat(), "build": need, "uploaded": now.isoformat()}; save(LEDGER, ledger)
        print(f"{key}: uploaded https://youtu.be/{vid}")
        try:
            if kind == "video":
                from googleapiclient.http import MediaFileUpload
                th = f"{assets}/thumb.en-es.png"
                if os.path.exists(th): y.thumbnails().set(videoId=vid, media_body=MediaFileUpload(th)).execute()
                tl = json.load(open(f"{assets}/timeline.json"))
                for l in ("he", "en", "es"):
                    p = f"{assets}/cap.{l}.srt"
                    open(p, "w", encoding="utf-8").write(srt(json.load(open(f"episodes/{ep}/script.{l}.json", encoding="utf-8")), tl, l))
                    y.captions().insert(part="snippet", body={"snippet": {"videoId": vid, "language": l, "name": CAPTION_NAMES[l]}},
                                        media_body=MediaFileUpload(p, mimetype="application/octet-stream")).execute()
                ledger[key]["extras"] = "thumbnail+captions"; save(LEDGER, ledger)
        except Exception as e:  # the video itself is safe and scheduled; report the extras for a retry by hand
            ledger[key]["extras_error"] = str(e)[:300]; save(LEDGER, ledger); print(f"{key}: extras failed: {e}")

def check():
    """Owner-run test: are the secrets right, and which channel do they reach? Changes nothing."""
    r = yt().channels().list(part="snippet,status", mine=True).execute()
    for c in r.get("items", []):
        print("channel:", c["snippet"]["title"], "| id:", c["id"], "| long uploads:", c["status"].get("longUploadsStatus"))
    if not r.get("items"): print("no channel on this account")

def watch():
    """After publish time: is each uploaded item really public?"""
    ledger = load(LEDGER, {}); now = datetime.now(timezone.utc); due = {k: v for k, v in ledger.items() if datetime.fromisoformat(v["publish_at"]) < now - timedelta(minutes=20) and not v.get("public")}
    if not due: print("nothing to verify"); return
    y = yt(); r = y.videos().list(part="status", id=",".join(v["video_id"] for v in due.values())).execute()
    st = {i["id"]: i["status"]["privacyStatus"] for i in r.get("items", [])}
    for k, v in due.items():
        s = st.get(v["video_id"], "missing"); print(k, v["video_id"], s)
        if s == "public": v["public"] = True
        else: print(f"PROBLEM: {k} should be public but is {s}")
    save(LEDGER, ledger)

if __name__ == "__main__":
    {"run": lambda: run(sys.argv[2]), "check": check, "watch": watch}[sys.argv[1]]()
