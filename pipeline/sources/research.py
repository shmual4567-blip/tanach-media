"""Build a research pack from Hebrew Wikisource: verses (with nikud, no cantillation) and Rashi per verse.
Usage: python3 -I pipeline/sources/research.py <out_dir> <book> <chapter> [<chapter> ...]"""
import json, os, re, sys, time
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__))))
from wikisource import page_text
HEB = {1:'א',2:'ב',3:'ג',4:'ד',5:'ה',6:'ו',7:'ז',8:'ח',9:'ט',10:'י',20:'כ',30:'ל',40:'מ',50:'נ'}
def heb(n):
    if n == 15: return 'טו'
    if n == 16: return 'טז'
    t = n // 10 * 10; o = n % 10
    return (HEB.get(t, '') if t else '') + (HEB[o] if o else '')
NUM = {heb(i): i for i in range(1, 60)}
TEAMIM = re.compile(r'[֑-ֽ֯׀׃׆]')
MARKERS = set('ראשון שני שלישי רביעי חמישי ששי שביעי מפטיר'.split()) | set('''בראשית נח לך וירא חיי תולדות ויצא וישלח וישב מקץ ויגש ויחי
שמות וארא בא בשלח יתרו משפטים תרומה תצוה תשא ויקהל פקודי ויקרא צו שמיני תזריע מצורע אחרי קדושים אמור בהר בחקתי
במדבר נשא בהעלתך שלח קרח חקת בלק פינחס מטות מסעי דברים ואתחנן עקב ראה שופטים תצא תבוא נצבים וילך האזינו וזאת'''.split())
def split_marker(line):
    # aliyah/parasha markers glued to verse numbers ('שלישיטו', 'בשלחיז'); only known marker words
    toks = line.strip().split(' ', 1)
    def glued(w):
        for k in (2, 1):
            if w[-k:] in NUM and w[:-k] in MARKERS: return w[-k:]
    if len(toks) == 2 and len(toks[0]) <= 2 and glued(toks[1].split(' ', 1)[0]):
        toks = toks[1].split(' ', 1)  # stray label before a glued marker: 'יא שלישיטו ...'
    if len(toks) == 2 and glued(toks[0]):
        return glued(toks[0]) + ' ' + toks[1]
    return line
NIKUD = re.compile(r'[ְ-ׇ]')
def drop_ketiv(txt):
    # a ketiv is written without vowels before its vocalized qere: drop the unvocalized word
    return ' '.join(w for w in txt.split(' ') if not (re.fullmatch(r'[א-ת]{2,}', w) and not NIKUD.search(w)))
def strip_nav(t): return re.sub(r'\[[^\]]*\]', '', t)

def verses(book, ch):
    p = page_text(f'{book} {heb(ch)}'); out = {}
    lines = []
    for raw in p['text'].splitlines():
        lines += re.split(r'(?<=׃)\s{2,}(?=[א-ת]{1,2}\s)', raw)  # two verses on one line
    for line in lines:
        line = strip_nav(line).replace('*', ' ').strip()
        t = line.split()
        while len(t) >= 3 and re.fullmatch(r'[א-ת]{1,2}', t[0]) and (re.fullmatch(r'[א-ת]{1,2}', t[1]) or any(NIKUD.sub('', t[1])[-k:] in NUM and NIKUD.sub('', t[1])[:-k] in MARKERS for k in (1, 2))):
            t = t[1:]  # leading page counters such as 'מב [לוי]מח א' or 'מג* ששיכז'
        # 'בֹאי א ...': a vocalized parasha name glued to the chapter number, then the verse label
        if len(t) >= 3 and re.fullmatch(r'[א-ת]{1,2}', t[1]) and any(NIKUD.sub('', t[0])[:-k] in MARKERS and NIKUD.sub('', t[0])[-k:] in NUM for k in (1, 2)):
            t = t[1:]
        line = ' '.join(t)
        line = split_marker(line)  # aliyah/parasha markers glued to verse numbers, e.g. 'שלישיטו', 'בשלחיז'
        m = re.match(r'^(?:[א-ת]{1,2}\s+)?([א-ת]{1,2})\s+(.+׃)$', line.strip())
        if not m: continue
        label, txt = m.group(1), drop_ketiv(m.group(2))
        if label in NUM and len(txt) > 10 and NUM[label] not in out:
            out[NUM[label]] = {'he': txt, 'he_plain': TEAMIM.sub('', txt).replace('־', ' ')}
    return p, out

def rashi(book, ch):
    p = page_text(f'רש"י על {book} {heb(ch)}'); out = {}; cur = None
    for line in p['text'].splitlines():
        line = line.strip()
        m = re.match(r'^פסוק ([א-ת]{1,2})$', line)
        if m: cur = NUM.get(m.group(1)); continue
        if cur is None or not line or line == 'עריכה' or line.startswith('•') or line.startswith('<<'): continue
        out.setdefault(cur, []).append(line)
    return p, out

if __name__ == '__main__':
    out_dir, book, chs = sys.argv[1], sys.argv[2], [int(x) for x in sys.argv[3:]]
    os.makedirs(out_dir, exist_ok=True)
    for ch in chs:
        pv, v = verses(book, ch); time.sleep(2); pr, r = rashi(book, ch); time.sleep(2)
        pack = {'book': book, 'chapter': ch, 'license': 'CC BY-SA 4.0 (Wikisource edition)',
                'verses_source': {k: pv[k] for k in ('title', 'revid', 'url')},
                'rashi_source': {k: pr[k] for k in ('title', 'revid', 'url')},
                'verses': {n: {**v[n], 'rashi': r.get(n, [])} for n in sorted(v)}}
        json.dump(pack, open(os.path.join(out_dir, f'{book}-{ch}.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print(book, ch, 'verses', len(v), 'rashi on', len(r))
