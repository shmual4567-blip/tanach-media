"""Build episodes/<id>/sources.json from the research pack and check every «quote» in the script.
Usage: python3 -I pipeline/sources/build_sources.py <episode_dir> <research_dir>"""
import json, os, re, sys
ep, rd = sys.argv[1], sys.argv[2]
HEB = {}
for f in os.listdir(rd):
    if f.endswith('.json'):
        d = json.load(open(os.path.join(rd, f), encoding='utf-8')); HEB[(d['book'], d['chapter'])] = d
def num(h):
    v = {'א':1,'ב':2,'ג':3,'ד':4,'ה':5,'ו':6,'ז':7,'ח':8,'ט':9,'י':10,'כ':20,'ל':30,'מ':40,'נ':50}
    return sum(v[c] for c in h)
def norm(s):
    s = s.replace('יְהֹוָה', 'ה׳').replace('בַּיהֹוָה', 'בַּה׳').replace('ׇ', 'ָ')
    s = re.sub(r'[^ְ-ׇא-ת׳ ]', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()
script = json.load(open(os.path.join(ep, 'script.he.json'), encoding='utf-8'))
src, problems = {}, []
for b in script['beats']:
    texts = []
    for r in b['refs']:
        r = r.replace('רש״י ', 'רש"י ')  # accept gershayim too
        rashi = r.startswith('רש"י ')
        book, ch, v = r.replace('רש"י ', '').split()
        d = HEB[(book, num(ch))]; verse = d['verses'][str(num(v))]
        key = r
        if rashi:
            src[key] = {'type': 'commentary', 'author': 'רש״י', 'ref': r, 'text': verse['rashi'], **{k: d['rashi_source'][k] for k in ('revid', 'url')}, 'license': d['license']}
        else:
            src[key] = {'type': 'text', 'ref': r, 'text': verse['he'], **{k: d['verses_source'][k] for k in ('revid', 'url')}, 'license': d['license']}
            texts.append(norm(verse['he_plain']))
    for q in re.findall(r'«([^»]+)»', b['text']):
        nq = norm(q)
        if not any(nq in t for t in texts):
            problems.append((b['id'], q))
json.dump({'episode': script['episode'], 'sources': src}, open(os.path.join(ep, 'sources.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('sources', len(src), '| quotes not identical to source:', problems or 'none')
