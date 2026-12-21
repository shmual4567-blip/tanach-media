// Character pages for owner approval: lineup + expression sheet. Reads design/characters/*.json.
const E = require('./core.js'); const fs = require('fs'); const path = require('path');
const { T } = E; const dir = path.join(__dirname, '../design/characters');
const chars = fs.readdirSync(dir).filter(f => f.endsWith('.json')).map(f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
const order = ['talmid', 'chaver', 'ish-mikra', 'avraham', 'yitzchak', 'yaakov'];
chars.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
const txt = (x, y, s, size = 34, w = 800, c = T.subtitle) => `<text x="${x}" y="${y}" text-anchor="middle" direction="rtl" font-family="Heebo" font-weight="${w}" font-size="${size}" fill="${c}">${s}</text>`;
function lineup() {
  const W = 1920, H = 1080, G = 800; let s = E.paperBg(W, H, {}) + E.ground(W, G, {});
  s += txt(W / 2, 90, 'דפי דמות — שלב 1 (לאישור)', 56);
  chars.forEach((c, i) => {
    const x = W - 190 - i * 308; // RTL order: first on the right
    s += E.figure({ ...c, x, ground: G, facing: 1, expr: 'joy', arms: { l: [12, 4], r: [12, 4] }, tilt: c.faceless ? 4 : 0 }).svg;
    const [a, b] = c.name.includes('(') ? [c.name.split(' (')[0], '(' + c.name.split(' (')[1]] : [c.name, ''];
    s += txt(x, G + 70, a, 34) + (b ? txt(x, G + 110, b, 24, 500) : '') + txt(x, G + (b ? 150 : 110), c.faceless ? 'בלי פנים' : 'עם פנים', 26, 500, c.faceless ? T.terracotta : T.oliveDark);
  });
  return { name: 'characters-lineup', w: W, h: H, svg: E.svgDoc(W, H, s) };
}
function expressions() {
  const W = 1920, H = 1080; let s = E.paperBg(W, H, {}) + txt(W / 2, 80, 'הבעות (לדמויות עם פנים)', 52);
  const names = { neutral: 'רגיל', joy: 'שמחה', sad: 'עצב', worry: 'דאגה', wonder: 'פליאה', firm: 'נחישות', thinking: 'מחשבה', tears: 'דמעות', intent: 'כוונה' };
  const t = chars.find(c => c.id === 'talmid');
  Object.keys(names).forEach((e, i) => {
    const col = i % 5, row = Math.floor(i / 5); const cx = W - 210 - col * 375, cy = 300 + row * 400;
    const f = E.figure({ ...t, x: 0, ground: 0, facing: 1, expr: e, arms: { l: [12, 4], r: [12, 4] } });
    const [hx, hy] = f.head;
    s += `<clipPath id="c${i}"><circle cx="${hx}" cy="${hy + 20}" r="95"/></clipPath>`;
    s += E.circle(cx, cy, 150, { w: 4, fill: '#FBF8F1', seed: 300 + i, fdx: 0, fdy: 0 });
    s += `<g transform="translate(${cx} ${cy}) scale(1.5) translate(${-hx} ${-hy - 20})"><g clip-path="url(#c${i})">${f.svg}</g></g>`;
    s += txt(cx, cy + 205, names[e], 40);
  });
  return { name: 'characters-expressions', w: W, h: H, svg: E.svgDoc(W, H, s) };
}
module.exports = { all: () => [lineup(), expressions()] };
