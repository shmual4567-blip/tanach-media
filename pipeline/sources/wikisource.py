"""Fetch Chumash and Rashi text from Hebrew Wikisource (he.wikisource.org).

Uses the MediaWiki parse API (expanded templates), with polite rate limiting
and retry on HTTP 429. Output: plain text, per page, plus revision id for citation.
"""
import json, re, sys, time, html, urllib.parse, urllib.request

API = "https://he.wikisource.org/w/api.php"
UA = "ParashaChannelBot/0.1 (small personal script; low volume)"

def _get(params, tries=6):
    url = API + "?" + urllib.parse.urlencode({**params, "format": "json", "formatversion": 2})
    delay = 5
    for i in range(tries):
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Encoding": "identity"})
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == tries - 1:
                raise
            wait = int(e.headers.get("Retry-After") or delay)
            time.sleep(wait); delay *= 2
    raise RuntimeError("unreachable")

def page_text(title):
    d = _get({"action": "parse", "page": title, "prop": "text|revid", "redirects": 1, "disablelimitreport": 1})
    if "error" in d:
        raise RuntimeError(f"{title}: {d['error'].get('info')}")
    h = d["parse"]["text"]
    h = re.sub(r"<(script|style)[^>]*>.*?</\1>", "", h, flags=re.S)
    h = re.sub(r"<br\s*/?>|</p>|</div>|</li>|</h\d>", "\n", h)
    t = html.unescape(re.sub(r"<[^>]+>", "", h))
    t = re.sub(r"\n\s*\n+", "\n", t).strip()
    return {"title": d["parse"]["title"], "revid": d["parse"]["revid"],
            "url": "https://he.wikisource.org/w/index.php?oldid=%s" % d["parse"]["revid"],
            "license": "CC BY-SA 4.0 (Wikisource edition; underlying text public domain)",
            "text": t}

if __name__ == "__main__":
    out = []
    for i, title in enumerate(sys.argv[1:]):
        if i: time.sleep(2)
        out.append(page_text(title))
    json.dump(out, sys.stdout, ensure_ascii=False, indent=1)
