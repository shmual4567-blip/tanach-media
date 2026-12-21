// (file name sorts after lib-shemot.js on purpose: it extends E.CAST)
// Vaera props: magicians, the river of blood, frogs, lice, wild creatures, cattle, sores, soot, hail with fire, storm clouds.
(function (g) {
  'use strict';
  const E = g.Engine, T = E.T;
  const { line, shape, circle } = E;
  const BLOOD = '#A8322C', BLOOD_DARK = '#7A1F1B';

  Object.assign(E.CAST, {
    magician: { kind: 'robe', head: 'cloth', headColor: T.deepBlue, band: T.gold, cloth: T.deepBlue, cloth2: T.gold, belt: T.gold, skin: T.skin3, detail: 2, seed: 511 },
    servant: { kind: 'robe', head: 'cloth', headColor: T.clothWhite, band: T.olive, cloth: T.clothWhite, cloth2: T.olive, belt: T.wood, skin: T.skin3, detail: 2, seed: 521 }
  });

  // the sea/river drawn in blood: k = 0 water, 1 blood (colors swapped while drawing)
  function bloodSea(x0, x1, y, yb, k, o = {}) {
    if (k <= 0) return E.sea(x0, x1, y, yb, o);
    const w = T.water, wd = T.waterDark;
    T.water = BLOOD; T.waterDark = BLOOD_DARK;
    const s = E.sea(x0, x1, y, yb, o);
    T.water = w; T.waterDark = wd;
    return k >= 1 ? s : E.sea(x0, x1, y, yb, o) + `<g opacity="${k.toFixed(3)}">${s}</g>`;
  }
  function jar(x, G, s = 1, blood = false) {
    return shape([[x - 30 * s, G], [x - 40 * s, G - 50 * s], [x - 22 * s, G - 90 * s], [x + 22 * s, G - 90 * s], [x + 40 * s, G - 50 * s], [x + 30 * s, G]], { fill: T.terracotta, w: 4, seed: 7101 + Math.round(x) }) +
      shape([[x - 20 * s, G - 88 * s], [x + 20 * s, G - 88 * s], [x + 16 * s, G - 80 * s], [x - 16 * s, G - 80 * s]], { fill: blood ? BLOOD : T.water, w: 3, seed: 7103 + Math.round(x) });
  }
  function frog(x, y, s = 1, t = 0, i = 0) {
    const hop = Math.max(0, Math.sin(t * 5 + i * 1.7)) * 22 * s;
    const yy = y - hop;
    return shape([[x - 26 * s, yy], [x - 22 * s, yy - 22 * s], [x + 22 * s, yy - 22 * s], [x + 28 * s, yy]], { fill: '#7FA05A', w: 4, seed: 7201 + i }) +
      circle(x - 12 * s, yy - 24 * s, 8 * s, { fill: '#7FA05A', w: 3, seed: 7203 + i }) + circle(x + 12 * s, yy - 24 * s, 8 * s, { fill: '#7FA05A', w: 3, seed: 7205 + i }) +
      E.dot(x - 12 * s, yy - 25 * s, 2.6 * s) + E.dot(x + 12 * s, yy - 25 * s, 2.6 * s) +
      line([[x - 26 * s, yy], [x - 38 * s, yy + 6 * s]], { w: 4, color: '#5E7F40', seed: 7207 + i }) + line([[x + 28 * s, yy], [x + 40 * s, yy + 6 * s]], { w: 4, color: '#5E7F40', seed: 7209 + i });
  }
  function frogs(x0, x1, y0, y1, n, t = 0, o = {}) { // n frogs scattered in a box
    const R = E.rng(o.seed ?? 7301); let s = '';
    for (let i = 0; i < n; i++) s += frog(x0 + R() * (x1 - x0), y0 + R() * (y1 - y0), (o.s ?? 1) * (0.7 + R() * 0.5), o.still ? 0 : t, i);
    return s;
  }
  function heap(x, G, w, h, color, seed = 7401) { // a heap (of dead frogs)
    return shape([[x - w / 2, G], [x - w * 0.3, G - h * 0.7], [x, G - h], [x + w * 0.3, G - h * 0.75], [x + w / 2, G]], { fill: color, w: 4, seed });
  }
  function lice(x0, x1, y0, y1, n, t = 0, seed = 7501) { // tiny dark specks, jittering
    const R = E.rng(seed); let s = '';
    for (let i = 0; i < n; i++) { const x = x0 + R() * (x1 - x0) + Math.sin(t * 9 + i) * 3, y = y0 + R() * (y1 - y0) + Math.cos(t * 8 + i * 2) * 3; s += E.dot(x, y, 2.4 + R() * 1.6, '#3A3027'); }
    return s;
  }
  function cow(x, G, s = 1, o = {}) { // a simple cow; o.down = lying on its side
    const d = o.facing ?? 1, k = s;
    let r = shape([[x - d * 90 * k, G - 50 * k], [x - d * 85 * k, G - 120 * k], [x + d * 70 * k, G - 125 * k], [x + d * 80 * k, G - 55 * k]], { fill: '#E6DED0', w: 5, seed: 7601 });
    r += circle(x - d * 30 * k, G - 95 * k, 18 * k, { fill: T.wood, w: 3, seed: 7602 });
    r += shape([[x + d * 70 * k, G - 120 * k], [x + d * 120 * k, G - 125 * k], [x + d * 128 * k, G - 85 * k], [x + d * 80 * k, G - 82 * k]], { fill: '#E6DED0', w: 5, seed: 7603 });
    r += line([[x + d * 85 * k, G - 125 * k], [x + d * 78 * k, G - 145 * k]], { w: 4, seed: 7604 }) + E.dot(x + d * 108 * k, G - 110 * k, 3);
    for (const lx of [-70, -40, 40, 65]) r += line([[x + d * lx * k, G - 52 * k], [x + d * lx * k, G]], { w: 6, seed: 7610 + lx });
    if (o.down) return `<g transform="translate(0 ${2 * (G - 52 * k)}) scale(1 -1)" opacity="0.85">${r}</g>`; // on its back, legs up
    return r;
  }
  function sores(head, n = 5, seed = 7701) { // red sores around a figure's head/body
    const R = E.rng(seed); let s = ''; const [x, y] = head;
    for (let i = 0; i < n; i++) s += circle(x + (R() - 0.5) * 50, y + 20 + R() * 120, 5 + R() * 3, { fill: '#D2584A', w: 2, seed: seed + i });
    return s;
  }
  function soot(x, y, r, op = 1, seed = 7801) { // a cloud of dark soot spreading
    const R = E.rng(seed); let s = '';
    for (let i = 0; i < 9; i++) s += circle(x + (R() - 0.5) * r * 1.6, y + (R() - 0.5) * r * 0.8, r * (0.25 + R() * 0.25), { fill: '#5B5650', w: 0, seed: seed + i, opacity: 0.55 });
    return `<g opacity="${op.toFixed(3)}">${s}</g>`;
  }
  function kiln(x, G, s = 1, t = 0) { // a brick kiln with a fire mouth
    return shape([[x - 90 * s, G], [x - 70 * s, G - 170 * s], [x + 70 * s, G - 170 * s], [x + 90 * s, G]], { fill: T.woodLight, w: 5, seed: 7851 }) +
      shape([[x - 34 * s, G], [x - 30 * s, G - 60 * s], [x + 30 * s, G - 60 * s], [x + 34 * s, G]], { fill: T.ink, w: 3, seed: 7853 }) + E.flames(x, G - 10 * s, 50 * s, t);
  }
  function storm(W, op = 1, seed = 7901) { // dark clouds across the top
    if (op <= 0) return '';
    let s = `<rect width="${W}" height="1080" fill="#4A4F5C" opacity="${(0.25 * op).toFixed(3)}"/>`;
    const R = E.rng(seed);
    for (let i = 0; i < 7; i++) { const x = i * W / 6 + R() * 80, y = 60 + R() * 70; s += shape([[x - 220, y + 60], [x - 150, y - 10], [x - 40, y - 40], [x + 80, y - 20], [x + 200, y + 50]], { fill: '#6C7080', w: 4, seed: seed + i, opacity: op }); }
    return s;
  }
  function lightning(x, y, len, seed = 7951) {
    return line([[x, y], [x - 30, y + len * 0.4], [x + 10, y + len * 0.45], [x - 20, y + len]], { w: 6, color: T.gold, seed });
  }
  function hail(x0, x1, y0, y1, t, n = 40, fire = 0.5, seed = 8001) { // falling hailstones, some with fire inside
    const R = E.rng(seed); let s = '';
    for (let i = 0; i < n; i++) {
      const x = x0 + R() * (x1 - x0), sp = 380 + R() * 260, y = y0 + ((R() * (y1 - y0) + t * sp) % (y1 - y0)), r = 9 + R() * 7;
      s += circle(x, y, r, { fill: '#F4F7FA', w: 3, seed: seed + i });
      if (R() < fire) s += circle(x, y + 1, r * 0.5, { fill: '#EB8A3A', w: 0, seed: seed + 400 + i });
    }
    return s;
  }
  function brokenTree(x, G, s = 1, broken = 0) {
    let r = line([[x, G], [x + 4, G - 160 * s]], { w: 14 * s, color: T.wood, seed: 8101 });
    if (broken < 0.5) r += circle(x, G - 200 * s, 70 * s, { fill: T.olive, w: 4, seed: 8103 });
    else r += line([[x + 4, G - 160 * s], [x + 90 * s, G - 20]], { w: 12 * s, color: T.wood, seed: 8105 }) + circle(x + 120 * s, G - 30, 50 * s, { fill: T.olive, w: 4, seed: 8107 });
    return r;
  }
  function house(x, G, w = 260, h = 200, o = {}) { // an Egyptian mud-brick house with a door
    return shape([[x - w / 2, G], [x - w / 2, G - h], [x + w / 2, G - h], [x + w / 2, G]], { fill: o.fill ?? '#E3D3B3', w: 5, seed: 8201 + Math.round(x) }) +
      shape([[x - 30, G], [x - 30, G - 90], [x + 30, G - 90], [x + 30, G]], { fill: T.wood, w: 4, seed: 8203 + Math.round(x) });
  }
  function scorpion(x, G, s = 1, t = 0) {
    const k = s, wag = Math.sin(t * 4) * 6;
    return shape([[x - 30 * k, G - 6], [x - 26 * k, G - 26 * k], [x + 26 * k, G - 26 * k], [x + 30 * k, G - 6]], { fill: '#6B4E36', w: 4, seed: 8301 }) +
      line([[x - 30 * k, G - 16 * k], [x - 60 * k, G - 40 * k + wag], [x - 50 * k, G - 70 * k], [x - 34 * k, G - 66 * k]], { w: 6 * k, color: '#6B4E36', seed: 8303 }) +
      line([[x + 30 * k, G - 14 * k], [x + 54 * k, G - 24 * k]], { w: 5, color: '#6B4E36', seed: 8305 });
  }

  Object.assign(E, { BLOOD, bloodSea, jar, frog, frogs, heap, lice, cow, sores, soot, kiln, storm, lightning, hail, brokenTree, house, scorpion });
})(typeof window !== 'undefined' ? window : globalThis);
