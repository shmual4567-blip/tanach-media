// Thumbnails for beshalach-5787 part 1: one drawing, a text layer per language (parasha-thumbnail skill).
const E = require('./core.js'); require('./props.js');
const T = E.T, W = 1280, H = 720, G = 600;
const MOSHE = { kind: 'robe', faceless: true, head: 'cloth', headColor: T.clothWhite, band: T.deepBlue, cloth: T.clothWhite, cloth2: T.deepBlue, belt: T.terracotta, beard: '#ECE8E0', skin: T.skin2, detail: 2, seed: 141 };
function art() {
  let s = E.paperBg(W, H) + E.glow(420, 40, 380, 'tg', 0.9);
  s += E.ground(W, G + 40, { seed: 9 }) + E.sea(260, 860, G - 40, H + 20, { split: 1, cx: 560, pw: 280, wall: 300, seed: 311 });
  s += E.crowd({ x0: 470, x1: 660, G: G + 90, n: 3, rows: 1, H: 30, facing: 1, expr: 'wonder' });
  const f = E.figure({ ...MOSHE, x: 140, ground: G + 40, H: 105, facing: 1, arms: { l: [12, 6], r: [150, -20] } });
  s += f.svg + E.staff(f.hands.r, 15, 260);
  return s;
}
function text(lang) {
  const t = { he: ['הים', 'נבקע'], en: ['The Sea', 'Splits'], es: ['El mar', 'se abre'] }[lang];
  const badge = { he: 'בשלח · חלק א׳', en: 'Beshalach · Part 1', es: 'Beshalaj · Parte 1' }[lang];
  const x = 1060, rtl = lang === 'he';
  let s = `<path d="M${x - 230},${300} C${x - 120},${285} ${x + 80},${290} ${x + 210},${305} L${x + 205},${365} C${x + 60},${352} ${x - 110},${358} ${x - 225},${372} Z" fill="${T.gold}" opacity="0.85"/>`;
  t.forEach((w, i) => { s += `<text x="${x}" y="${250 + i * 120}" text-anchor="middle" ${rtl ? 'direction="rtl"' : ''} font-family="Heebo" font-weight="800" font-size="${lang === 'he' ? 120 : 104}" fill="${T.subtitle}" stroke="${T.paper}" stroke-width="10" paint-order="stroke" stroke-linejoin="round">${w}</text>`; });
  s += `<rect x="${rtl ? W - 330 : 28}" y="26" width="302" height="62" rx="31" fill="${T.deepBlue}"/><text x="${rtl ? W - 179 : 179}" y="68" text-anchor="middle" ${rtl ? 'direction="rtl"' : ''} font-family="Heebo" font-weight="800" font-size="30" fill="${T.paper}">${badge}</text>`;
  return s;
}
// Owner decision 17.12: one thumbnail with English and Spanish together.
function textEnEs() {
  const x = 1075, f = 'font-family="Heebo" font-weight="800" text-anchor="middle" stroke-linejoin="round" paint-order="stroke"';
  let s = `<path d="M${x - 200},${205} C${x - 100},${192} ${x + 70},${196} ${x + 190},${208} L${x + 185},${258} C${x + 50},${248} ${x - 95},${252} ${x - 195},${265} Z" fill="${T.gold}" opacity="0.85"/>`;
  s += `<text x="${x}" y="152" ${f} font-size="88" fill="${T.subtitle}" stroke="${T.paper}" stroke-width="10">The Sea</text>`;
  s += `<text x="${x}" y="245" ${f} font-size="88" fill="${T.subtitle}" stroke="${T.paper}" stroke-width="10">Splits</text>`;
  s += `<text x="${x}" y="352" ${f} font-size="66" fill="${T.deepBlue}" stroke="${T.paper}" stroke-width="9">El mar</text>`;
  s += `<text x="${x}" y="425" ${f} font-size="66" fill="${T.deepBlue}" stroke="${T.paper}" stroke-width="9">se abre</text>`;
  s += `<rect x="28" y="26" width="420" height="62" rx="31" fill="${T.deepBlue}"/><text x="238" y="68" ${f} font-size="30" fill="${T.paper}">Beshalach · Part 1 · Parte 1</text>`;
  return s;
}
module.exports = { all: () => [{ name: 'thumb.en-es', w: W, h: H, svg: E.svgDoc(W, H, art() + textEnEs()) }, ...['he', 'en', 'es'].map((l) => ({ name: `thumb.${l}`, w: W, h: H, svg: E.svgDoc(W, H, art() + text(l)) }))] };
