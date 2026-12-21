// (file name sorts after lib-genesis.js on purpose: it extends E.CAST)
// Beshalach props (parts 2-3): drums, treasure on the shore, bitter water and the branch, Elim's springs and palms, quail,
// manna on the ground, the jar of manna, the rock that gives water, the hill, a stone seat, swords. Extends E.CAST with Hur and Yehoshua.
(function (g) {
  'use strict';
  const E = g.Engine, T = E.T;
  const { line, shape, circle } = E;

  Object.assign(E.CAST, {
    chur: { kind: 'robe', faceless: true, head: 'cloth', headColor: T.clothWhite, band: T.olive, cloth: T.olive, cloth2: T.clothWhite, belt: T.wood, beard: '#8A7A66', skin: T.skin2, seed: 471, detail: 2 },
    yehoshua: { kind: 'robe', faceless: true, head: 'cloth', headColor: T.sand, band: T.terracotta, cloth: T.clothBlue, cloth2: T.terracotta, belt: T.wood, beard: '#6B4E36', skin: T.skin2, seed: 481, detail: 2 },
    amalek: { kind: 'robe', head: 'cloth', headColor: '#5B5650', band: T.terracotta, cloth: '#7A6F66', cloth2: T.terracotta, belt: T.ink, skin: T.skin3, seed: 491, detail: 2 }
  });

  function drum(x, y, s = 1, t = 0) {
    const b = Math.sin(t * 10) * 3;
    return circle(x, y + b, 26 * s, { fill: T.woodLight, w: 4, seed: 12501 }) + circle(x, y + b, 18 * s, { fill: T.goldSoft, w: 2, seed: 12503 });
  }
  function treasure(x, G, s = 1, seed = 12601) { // a heap of gold, silver and gems on the shore
    const R = E.rng(seed); let r = '';
    for (let i = 0; i < 9; i++) r += circle(x + (R() - 0.5) * 120 * s, G - 10 - R() * 36 * s, (9 + R() * 8) * s, { fill: [T.gold, '#C9CDD2', '#C9744F', '#6FA0C8'][i % 4], w: 3, seed: seed + i });
    return r + E.sparkle(x + 30 * s, G - 60 * s, 10, T.gold);
  }
  function pool(x, G, w = 300, c = T.water) {
    return shape([[x - w / 2, G + 4], [x - w * 0.4, G - 16], [x + w * 0.4, G - 18], [x + w / 2, G + 4], [x + w * 0.35, G + 22], [x - w * 0.35, G + 22]], { fill: c, w: 4, seed: 12701 + Math.round(x) });
  }
  function branch(x, y, ang = 0, s = 1) {
    const a = ang * Math.PI / 180, dx = Math.cos(a) * 110 * s, dy = Math.sin(a) * 110 * s;
    return line([[x - dx / 2, y - dy / 2], [x + dx / 2, y + dy / 2]], { w: 8 * s, color: T.wood, seed: 12801 }) + circle(x + dx / 2, y + dy / 2, 14 * s, { fill: T.olive, w: 3, seed: 12803 });
  }
  function quail(x, y, s = 1, t = 0, i = 0) {
    const fl = Math.sin(t * 14 + i) * 14 * s;
    return shape([[x - 26 * s, y], [x - 10 * s, y - 16 * s], [x + 22 * s, y - 12 * s], [x + 26 * s, y + 4 * s], [x - 10 * s, y + 12 * s]], { fill: '#B49A74', w: 3, seed: 12901 + i }) +
      shape([[x - 8 * s, y - 8 * s], [x + 2 * s, y - 30 * s - fl], [x + 12 * s, y - 8 * s]], { fill: '#8F7A5A', w: 2.5, seed: 12903 + i }) + E.dot(x + 18 * s, y - 6 * s, 2 * s);
  }
  function quails(x0, x1, y0, y1, n, t, seed = 12951) { const R = E.rng(seed); let r = ''; for (let i = 0; i < n; i++) r += quail(x0 + R() * (x1 - x0), y0 + R() * (y1 - y0) + Math.sin(t * 2 + i) * 10, 0.9 + R() * 0.4, t, i); return r; }
  function manna(x0, x1, G, n, k = 1, seed = 13001) { // small white round flakes on the ground
    if (k <= 0) return ''; const R = E.rng(seed); let r = '';
    for (let i = 0; i < n; i++) r += circle(x0 + R() * (x1 - x0), G - 4 - R() * 18, 6 + R() * 4, { fill: '#FBFAF5', w: 2, seed: seed + i });
    return `<g opacity="${k.toFixed(3)}">${r}</g>`;
  }
  function dew(x0, x1, G, k = 1) { return k > 0 ? `<rect x="${x0}" y="${G - 26}" width="${x1 - x0}" height="30" rx="14" fill="#DCEBF2" opacity="${(0.8 * k).toFixed(3)}"/>` : ''; }
  function jar(x, G, s = 1, full = true) {
    let r = shape([[x - 34 * s, G], [x - 44 * s, G - 70 * s], [x - 26 * s, G - 120 * s], [x + 26 * s, G - 120 * s], [x + 44 * s, G - 70 * s], [x + 34 * s, G]], { fill: '#E8C98A', w: 4, seed: 13101 });
    if (full) r += circle(x, G - 122 * s, 20 * s, { fill: '#FBFAF5', w: 3, seed: 13103 });
    return r;
  }
  function basketOf(x, G, s = 1, k = 1) { // a gathering basket, filled to k
    return shape([[x - 50 * s, G], [x - 60 * s, G - 60 * s], [x + 60 * s, G - 60 * s], [x + 50 * s, G]], { fill: T.woodLight, w: 4, seed: 13201 + Math.round(x) }) +
      (k > 0 ? shape([[x - 52 * s, G - 58 * s], [x, G - 58 * s - 24 * k * s], [x + 52 * s, G - 58 * s]], { fill: '#FBFAF5', w: 3, seed: 13203 + Math.round(x) }) : '');
  }
  function worms(x, y, n = 4, t = 0) { let r = ''; for (let i = 0; i < n; i++) r += line([[x + i * 16, y], [x + i * 16 + 6, y - 6 + Math.sin(t * 6 + i) * 3], [x + i * 16 + 12, y]], { w: 4, color: '#C9A27A', seed: 13301 + i }); return r; }
  function rock(x, G, w = 300, h = 200, water = 0, t = 0) {
    let r = shape([[x - w / 2, G], [x - w * 0.42, G - h * 0.7], [x - w * 0.1, G - h], [x + w * 0.3, G - h * 0.85], [x + w / 2, G]], { fill: '#A79B8B', w: 5, seed: 13401 });
    if (water > 0) {
      for (let i = 0; i < 3; i++) { const yy = G - h * 0.5 + i * 12; r += `<path d="M${x - w * 0.05},${yy} q${-80 - i * 20},${20} ${-160 - i * 30},${h * 0.5 - i * 12 + 10}" fill="none" stroke="${T.water}" stroke-width="${14 - i * 3}" stroke-linecap="round" opacity="${water.toFixed(2)}"/>`; }
      r += E.sparkle(x - w * 0.4, G - h * 0.6, 10, T.water);
    }
    return r;
  }
  function hill(x, G, w = 700, h = 260) {
    return shape([[x - w / 2, G], [x - w * 0.25, G - h * 0.8], [x, G - h], [x + w * 0.25, G - h * 0.82], [x + w / 2, G]], { fill: '#C9B994', w: 5, seed: 13501 });
  }
  function seatStone(x, y, s = 1) { return shape([[x - 40 * s, y], [x - 34 * s, y - 34 * s], [x + 34 * s, y - 36 * s], [x + 40 * s, y]], { fill: T.grey, w: 4, seed: 13601 }); }
  function sword(hand, ang) {
    const a = ang * Math.PI / 180, [x, y] = hand;
    return line([[x, y], [x + Math.sin(a) * 90, y - Math.cos(a) * 90]], { w: 6, color: '#C9CDD2', seed: 13701 }) + line([[x - Math.sin(a) * 6, y + Math.cos(a) * 6], [x + Math.sin(a) * 22, y - Math.cos(a) * 22]], { w: 10, color: T.wood, seed: 13703 }); // grip only, no crossguard
  }
  function bookScroll(x, y, s = 1) { return E.scroll ? E.scroll(x, y, s) : ''; }
  function altar(x, G, s = 1) {
    let r = '';
    for (let row = 0; row < 3; row++) for (let i = 0; i < 3 - row; i++) r += shape([[x - 90 * s + i * 60 * s + row * 30 * s, G - row * 40 * s], [x - 90 * s + i * 60 * s + row * 30 * s, G - (row + 1) * 40 * s], [x - 34 * s + i * 60 * s + row * 30 * s, G - (row + 1) * 40 * s], [x - 34 * s + i * 60 * s + row * 30 * s, G - row * 40 * s]], { fill: '#B9B2A8', w: 3, seed: 13801 + row * 5 + i });
    return r;
  }
  function banner(x, G, h = 300) { return line([[x, G], [x, G - h]], { w: 8, color: T.wood, seed: 13901 }) + shape([[x, G - h], [x + 140, G - h + 30], [x, G - h + 70]], { fill: T.deepBlue, w: 4, seed: 13903 }); }

  Object.assign(E, { drum, treasure, pool, branch, quail, quails, manna, dew, jarManna: jar, basketOf, worms, rock, hill, seatStone, sword, bookScroll, altar, banner });
})(typeof window !== 'undefined' ? window : globalThis);
