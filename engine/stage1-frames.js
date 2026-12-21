// Stage 1: style-selection frames. Output: list of {name, w, h, svg}. Rendered by pipeline/render/svg-to-png.js
const E = require('./core.js');
const { T } = E;
const W = 1920, HH = 1080, G = Math.round(HH * 0.76);

function frame(inner, o = {}) {
  const w = o.w ?? W, h = o.h ?? HH;
  return E.svgDoc(w, h, E.paperBg(w, h, { texture: o.texture }) + inner);
}

// ---------- scene A: learning by a book ----------
function sceneA(v) {
  const det = v, sx = 1010;
  let s = E.ground(W, G, {});
  if (v >= 3) s += E.glow(1060, 300, 260, 'gA') + E.line([[1060, 240], [1050, 420], [1066, 560], [1050, 640]], { w: 4, color: T.gold, seed: 9, amp: 2 });
  s += E.shtender(sx + 150, G, { detail: det });
  const f = E.figure({ x: sx - 40, ground: G, facing: 1, expr: v === 1 ? 'thinking' : 'intent', head: 'kippah', cloth: T.clothBlue, detail: det, seed: 31,
    arms: { l: [10, 4], r: [60, 40] }, tilt: 5, fadeId: v >= 3 ? 'fA' : null });
  if (v >= 3) s += E.fadeDef('fA', T.clothBlue, '#DCE7F1');
  s += f.svg;
  if (v === 1) s += E.bubble(760, 330, 190, 130, `<text x="760" y="355" text-anchor="middle" font-family="Heebo" font-weight="800" font-size="70" fill="${T.ink}">?</text>`);
  if (v >= 2) s += E.sparkle(1235, 590, 12) + E.sparkle(1275, 625, 8);
  s += E.sourceLabel(W, 'בראשית כה, כז');
  s += E.subtitle(W, HH, 'וְיַעֲקֹב — אִישׁ תָּם, יֹשֵׁב אֹהָלִים.');
  return frame(s, { texture: v >= 3 });
}

// ---------- scene B: two figures in the desert, dialogue ----------
function sceneB(v) {
  const det = v;
  let s = '';
  if (v >= 3) s += E.glow(300, 160, 300, 'gB');
  else s += E.circle(300, 170, 62, { w: 4, fill: T.gold, seed: 3 });
  s += E.ground(W, G, {});
  if (v >= 2) s += E.line([[60, G - 40], [380, G - 70], [700, G - 45]], { w: 3, seed: 12, opacity: 0.45 }) + E.line([[1300, G - 50], [1600, G - 80], [1860, G - 55]], { w: 3, seed: 13, opacity: 0.45 });
  s += E.tent(1530, G, 420, { detail: det });
  s += E.palm(1810, G, 360, { detail: det });
  const robeA = { kind: 'robe', head: 'cloth', headColor: v === 1 ? T.clothWhite : T.clothWhite, cloth: T.sand, cloth2: v >= 2 ? T.sandDark : null, belt: v >= 2 ? T.terracotta : null, beard: v >= 2 ? '#E9E6E0' : null, band: T.deepBlue, detail: det };
  const robeB = { kind: 'robe', head: 'cloth', headColor: v >= 2 ? T.olive : T.clothWhite, cloth: T.clothBlue, cloth2: v >= 2 ? '#93AECB' : null, belt: v >= 2 ? T.wood : null, beard: v >= 2 ? '#7A5A40' : null, band: T.wood, detail: det };
  const a = E.figure({ ...robeA, x: 760, ground: G, facing: 1, expr: 'joy', seed: 41, arms: { l: [10, 4], r: [70, -20] }, tilt: 4, skin: T.skin2, fadeId: v >= 3 ? 'fB1' : null });
  const b = E.figure({ ...robeB, x: 1130, ground: G, facing: -1, expr: 'thinking', seed: 61, arms: { l: [12, 4], r: [24, 70] }, tilt: 3, skin: T.skin1, fadeId: v >= 3 ? 'fB2' : null });
  if (v >= 3) s += E.fadeDef('fB1', T.sand, '#EFE4CC') + E.fadeDef('fB2', T.clothBlue, '#DCE7F1');
  s += a.svg + b.svg;
  s += E.sourceLabel(W, 'לדוגמה בלבד');
  s += E.subtitle(W, HH, 'שני אנשים במדבר, ושיחה אחת שמשנה הכול.');
  return frame(s, { texture: v >= 3 });
}

// ---------- scene C: the message, a helping hand ----------
function sceneC(v) {
  const det = v;
  let s = E.ground(W, G, {});
  if (v >= 3) s += E.glow(960, 240, 300, 'gC') + E.line([[960, 170], [950, 330], [968, 470], [955, 560]], { w: 4, color: T.gold, seed: 21, amp: 2 });
  // box that the second figure carries
  const a = E.figure({ x: 820, ground: G, facing: 1, expr: 'joy', head: 'kippah', cloth: T.clothBlue, detail: det, seed: 71, arms: { l: [10, 4], r: [55, 30] }, tilt: 5, fadeId: v >= 3 ? 'fC1' : null });
  const b = E.figure({ x: 1140, ground: G, facing: -1, expr: v === 1 ? 'sad' : 'wonder', head: 'kippah', headColor: T.terracotta, cloth: T.olive, detail: det, seed: 91, arms: { l: [45, 30], r: [45, 30] }, tilt: -4, skin: T.skin3 });
  if (v >= 3) s += E.fadeDef('fC1', T.clothBlue, '#DCE7F1');
  s += a.svg + b.svg;
  // box held between them
  s += E.shape([[935, G - 300], [1080, G - 300], [1080, G - 190], [935, G - 190]], { fill: v >= 2 ? T.woodLight : T.wood, w: 5, seed: 33 });
  if (v >= 2) s += E.line([[935, G - 262], [1080, G - 262]], { w: 3, seed: 34, opacity: 0.6 }) + E.sparkle(905, G - 340, 12) + E.sparkle(1240, G - 420, 9);
  if (v >= 2) s += E.heart(1008, G - 380, 26);
  s += E.sourceLabel(W, 'למחשבה');
  s += E.subtitle(W, HH, 'וְאֶפְשָׁר לִלְמֹד מִכָּאן: לַעֲזֹר בְּלִי לְחַכּוֹת.');
  return frame(s, { texture: v >= 3 });
}

// ---------- Avot: with face vs. without face ----------
function avot() {
  let s = E.ground(W, G, {});
  s += E.glow(960, 120, 260, 'gAv', 0.8);
  s += E.line([[960, 40], [962, G - 30]], { w: 3, seed: 2, opacity: 0.25 });
  const base = { kind: 'robe', head: 'cloth', headColor: T.clothWhite, band: T.deepBlue, cloth: T.sand, cloth2: T.sandDark, belt: T.terracotta, beard: '#F4F2EE', detail: 2, skin: T.skin2 };
  s += E.tent(560, G, 380, { detail: 2 });
  s += E.figure({ ...base, x: 300, ground: G, facing: 1, faceless: true, seed: 41, arms: { l: [10, 4], r: [40, 30] }, tilt: 4 }).svg;
  s += E.tent(1600, G, 380, { detail: 2, seed: 95 });
  s += E.figure({ ...base, x: 1340, ground: G, facing: 1, expr: 'joy', seed: 41, arms: { l: [10, 4], r: [40, 30] }, tilt: 4 }).svg;
  s += `<text x="480" y="120" text-anchor="middle" font-family="Heebo" font-weight="800" font-size="64" fill="${T.subtitle}">ב׳ — בלי פנים</text>`;
  s += `<text x="1440" y="120" text-anchor="middle" font-family="Heebo" font-weight="800" font-size="64" fill="${T.subtitle}">א׳ — פנים פשוטות</text>`;
  s += E.subtitle(W, HH, 'וַיֵּרָא אֵלָיו ה׳ — אברהם בפתח האוהל.');
  return frame(s, { texture: true });
}

// ---------- vertical (Short) ----------
function vertical() {
  const w = 1080, h = 1920, g = Math.round(h * 0.70);
  let s = E.glow(540, 330, 330, 'gV') + E.line([[540, 260], [528, 520], [546, 760], [532, 900]], { w: 4, color: T.gold, seed: 21, amp: 2 });
  s += E.line([[60, g], [400, g + 3], [700, g - 2], [1020, g + 1]], { w: 3.5, seed: 5 });
  s += E.figure({ x: 420, ground: g, H: 140, facing: 1, expr: 'joy', head: 'kippah', cloth: T.clothBlue, detail: 2, seed: 31, arms: { l: [10, 4], r: [40, 20] }, tilt: 5, lw: 7 }).svg;
  // menorah-like accent from the reference: hanukkiah replaced with a lamp of oil (neutral prop)
  s += E.shtender(800, g, { detail: 2 });
  s += E.sourceLabel(w, 'בראשית כה, כז', { x: w - 60, y: 330, size: 46 });
  s += E.subtitle(w, h, 'מה אפשר ללמוד מיעקב?', { y: 0.78, size: 76 });
  return frame(s, { w, h, texture: true });
}

// ---------- thumbnail ----------
function thumbnail() {
  const w = 1280, h = 720, g = 640;
  let s = E.glow(330, 120, 260, 'gT');
  s += E.line([[30, g], [640, g + 3], [1250, g - 2]], { w: 3.5, seed: 5 });
  s += E.tent(560, g, 300, { detail: 2 });
  s += E.figure({ x: 300, ground: g + 60, H: 175, kind: 'robe', head: 'cloth', headColor: T.clothWhite, band: T.deepBlue, cloth: T.sand, cloth2: T.sandDark, belt: T.terracotta, beard: '#F4F2EE', detail: 2, skin: T.skin2, facing: 1, expr: 'joy', seed: 41, arms: { l: [10, 4], r: [70, -10] }, tilt: 5, lw: 7 }).svg;
  // brush stroke behind key word
  s += `<path d="M770,330 C850,300 1080,312 1210,322 C1230,350 1220,392 1200,410 C1050,420 880,418 780,405 C760,380 758,350 770,330 Z" fill="${T.gold}" opacity="0.9"/>`;
  s += `<text x="1200" y="265" text-anchor="start" direction="rtl" font-family="Heebo" font-weight="800" font-size="92" fill="${T.ink}">מי נכנס</text>`;
  s += `<text x="1200" y="395" text-anchor="start" direction="rtl" font-family="Heebo" font-weight="800" font-size="104" fill="${T.ink}">לאוהל?</text>`;
  s += `<rect x="1050" y="36" width="190" height="64" rx="10" fill="${T.deepBlue}"/><text x="1145" y="80" text-anchor="middle" font-family="Frank Ruhl Libre" font-weight="700" font-size="40" fill="${T.paper}">וירא</text>`;
  return frame(s, { w, h, texture: true });
}

function all() {
  const out = [];
  const names = { 1: 'v1-ref', 2: 'v2-detail', 3: 'v3-light' };
  for (const v of [1, 2, 3]) {
    out.push({ name: `A-${names[v]}`, w: W, h: HH, svg: sceneA(v) });
    out.push({ name: `B-${names[v]}`, w: W, h: HH, svg: sceneB(v) });
    out.push({ name: `C-${names[v]}`, w: W, h: HH, svg: sceneC(v) });
  }
  out.push({ name: 'D-avot-face-vs-faceless', w: W, h: HH, svg: avot() });
  out.push({ name: 'E-vertical', w: 1080, h: 1920, svg: vertical() });
  out.push({ name: 'F-thumbnail', w: 1280, h: 720, svg: thumbnail() });
  return out;
}
module.exports = { all };
