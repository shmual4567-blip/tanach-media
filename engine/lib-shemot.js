// (file name sorts after lib-genesis.js on purpose: it extends E.CAST)
// Exodus props and cast (Shemot and on): Moshe, Aharon, the righteous women (faceless), taskmasters and Egyptians (faces),
// river reeds, the basket, bricks and straw, the burning bush, sheep, the well, the staff that turns into a snake.
(function (g) {
  'use strict';
  const E = g.Engine, T = E.T;
  const { line, shape, circle } = E;

  Object.assign(E.CAST, {
    moshe: { kind: 'robe', faceless: true, head: 'cloth', headColor: T.clothWhite, band: T.deepBlue, cloth: T.clothBlue, cloth2: T.deepBlue, belt: T.wood, beard: '#5A4130', skin: T.skin2, seed: 401, detail: 2 },
    mosheYoung: { kind: 'robe', faceless: true, head: 'cloth', headColor: T.clothWhite, band: T.gold, cloth: T.clothWhite, cloth2: T.gold, belt: T.deepBlue, skin: T.skin2, seed: 403, detail: 2 },
    aharon: { kind: 'robe', faceless: true, head: 'cloth', headColor: T.clothWhite, band: T.terracotta, cloth: T.clothWhite, cloth2: T.terracotta, belt: T.deepBlue, beard: '#B9B2A8', skin: T.skin2, seed: 411, detail: 2 },
    mother: { kind: 'robe', faceless: true, head: 'cloth', headColor: T.olive, band: T.wood, cloth: T.sand, cloth2: T.olive, belt: T.wood, skin: T.skin2, seed: 421, detail: 2 },
    miriam: { kind: 'robe', faceless: true, head: 'cloth', headColor: T.terracotta, band: T.gold, cloth: T.clothWhite, cloth2: T.terracotta, belt: T.wood, skin: T.skin2, seed: 431, detail: 2 },
    batya: { kind: 'robe', faceless: true, head: 'cloth', headColor: T.gold, band: T.deepBlue, cloth: T.clothWhite, cloth2: T.gold, belt: T.gold, skin: T.skin3, seed: 441, detail: 2 },
    yitro: { kind: 'robe', faceless: true, head: 'cloth', headColor: T.sand, band: T.wood, cloth: T.olive, cloth2: T.sand, belt: T.wood, beard: '#D9D3C9', skin: T.skin2, seed: 451, detail: 2 },
    tzipora: { kind: 'robe', faceless: true, head: 'cloth', headColor: T.clothBlue, band: T.terracotta, cloth: T.clothWhite, cloth2: T.clothBlue, belt: T.wood, skin: T.skin2, seed: 461, detail: 2 },
    taskmaster: { kind: 'robe', head: 'cloth', headColor: T.clothWhite, band: T.terracotta, cloth: T.terracotta, cloth2: T.sand, belt: T.wood, skin: T.skin3, detail: 2, seed: 471 },
    hebrew: { kind: 'robe', head: 'cloth', headColor: T.sand, band: T.wood, cloth: T.sand, cloth2: T.wood, belt: T.wood, beard: '#6B4E36', skin: T.skin2, detail: 2, seed: 481 },
    officer: { kind: 'robe', head: 'kippah', cloth: T.clothBlue, cloth2: T.sand, belt: T.wood, beard: '#6B4E36', skin: T.skin1, detail: 2, seed: 491 }
  });

  function reeds(x0, x1, y, t = 0, o = {}) { // tall river reeds along the bank
    let s = ''; const R = E.rng(o.seed ?? 3101); const n = Math.max(3, Math.round((x1 - x0) / 34));
    for (let i = 0; i < n; i++) {
      const x = x0 + i * (x1 - x0) / n + R() * 14, h = (o.h ?? 150) * (0.7 + R() * 0.5), sw = Math.sin(t * 1.5 + i) * 6;
      s += line([[x, y], [x + sw * 0.4, y - h * 0.5], [x + sw, y - h]], { w: 5, color: T.oliveDark, seed: 3110 + i });
      if (i % 2 === 0) s += shape([[x + sw - 6, y - h + 6], [x + sw, y - h - 34], [x + sw + 6, y - h + 6]], { fill: T.wood, w: 3, seed: 3150 + i });
    }
    return s;
  }
  function baby(x, y, s = 1) { // a swaddled baby, small face (the baby Moshe is shown wrapped, face only as a soft circle)
    return shape([[x - 34 * s, y], [x - 26 * s, y - 22 * s], [x + 24 * s, y - 24 * s], [x + 30 * s, y]], { fill: T.clothWhite, w: 4, seed: 3201 }) +
      circle(x + 34 * s, y - 14 * s, 15 * s, { fill: T.skin1, w: 4, seed: 3203 });
  }
  function basket(x, y, s = 1, o = {}) { // the little reed basket, optionally with the baby, bobbing
    const b = Math.sin((o.t ?? 0) * 2) * 4 * (o.float ?? 1);
    let r = shape([[x - 80 * s, y - 34 * s + b], [x + 80 * s, y - 34 * s + b], [x + 66 * s, y + b], [x - 66 * s, y + b]], { fill: T.woodLight, w: 5, seed: 3301 });
    for (let i = -2; i <= 2; i++) r += line([[x + i * 28 * s, y - 32 * s + b], [x + i * 24 * s, y - 2 + b]], { w: 2.5, color: T.wood, seed: 3303 + i, opacity: 0.8 });
    if (o.baby) r = baby(x - 6 * s, y - 32 * s + b, 0.9 * s) + r;
    if (o.lid) r += shape([[x - 84 * s, y - 34 * s + b], [x - 60 * s, y - 60 * s + b], [x + 60 * s, y - 60 * s + b], [x + 84 * s, y - 34 * s + b]], { fill: T.wood, w: 5, seed: 3311 });
    return r;
  }
  function brick(x, y, s = 1, c = '#B8794F') { return shape([[x - 30 * s, y], [x + 30 * s, y], [x + 30 * s, y - 18 * s], [x - 30 * s, y - 18 * s]], { fill: c, w: 3.5, seed: 3401 + Math.round(x * 7 + y) }); }
  function bricks(x, G, n, s = 1) { // a growing stack of bricks
    let r = ''; let k = 0;
    for (let row = 0; k < n; row++) for (let i = 0; i < 6 - row && k < n; i++, k++) r += brick(x + (i - (5 - row) / 2) * 62 * s, G - row * 19 * s, s);
    return r;
  }
  function straw(x, G, s = 1, t = 0) { // a small bundle of straw stalks
    let r = ''; for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.12 + Math.sin(t + i) * 0.03; r += line([[x, G], [x + Math.sin(a) * 70 * s, G - Math.cos(a) * 70 * s]], { w: 4, color: '#D8B65A', seed: 3501 + i }); }
    return r;
  }
  function city(x, G, w = 520, o = {}) { // a storage city under construction: walls and a tower
    let r = shape([[x - w / 2, G], [x - w / 2, G - 180], [x + w / 2, G - 180], [x + w / 2, G]], { fill: T.sand, w: 5, seed: 3601 });
    r += shape([[x - 60, G - 180], [x - 60, G - 300], [x + 60, G - 300], [x + 60, G - 180]], { fill: T.sandDark, w: 5, seed: 3603 });
    for (let i = 0; i < 6; i++) r += shape([[x - w / 2 + 20 + i * w / 6, G - 180], [x - w / 2 + 20 + i * w / 6, G - 205], [x - w / 2 + 50 + i * w / 6, G - 205], [x - w / 2 + 50 + i * w / 6, G - 180]], { fill: T.sand, w: 4, seed: 3610 + i });
    for (let i = 1; i < 4; i++) r += line([[x - w / 2, G - i * 45], [x + w / 2, G - i * 45]], { w: 2.5, color: T.sandDark, seed: 3620 + i });
    if (o.scaffold) r += line([[x + w / 2 - 40, G], [x + w / 2 - 40, G - 260]], { w: 6, color: T.wood, seed: 3631 }) + line([[x + w / 2 - 110, G], [x + w / 2 - 110, G - 260]], { w: 6, color: T.wood, seed: 3633 }) + line([[x + w / 2 - 120, G - 200], [x + w / 2 - 30, G - 200]], { w: 6, color: T.wood, seed: 3635 });
    return r;
  }
  function bush(x, G, s = 1) { // a low thorn bush (sneh)
    let r = '';
    for (let i = -3; i <= 3; i++) r += line([[x + i * 8 * s, G], [x + i * 26 * s, G - (110 - Math.abs(i) * 12) * s]], { w: 6 * s, color: T.wood, seed: 3701 + i });
    r += shape([[x - 100 * s, G - 40 * s], [x - 70 * s, G - 120 * s], [x, G - 150 * s], [x + 75 * s, G - 118 * s], [x + 100 * s, G - 40 * s]], { fill: T.oliveDark, w: 5, seed: 3711, fillOpacity: 0.85 });
    for (let i = 0; i < 9; i++) r += line([[x - 80 * s + i * 20 * s, G - 60 * s - (i % 3) * 25 * s], [x - 70 * s + i * 20 * s, G - 74 * s - (i % 3) * 25 * s]], { w: 3, seed: 3720 + i });
    return r;
  }
  function burningBush(x, G, t = 0, k = 1, s = 1) { // fire inside the bush; the bush is never consumed
    if (k <= 0) return bush(x, G, s);
    let r = E.glow(x, G - 100 * s, 260 * s * k, 'bushGlow', 0.8 * k) + bush(x, G, s);
    for (let i = -2; i <= 2; i++) r += `<g opacity="${(0.95 * k).toFixed(2)}">${E.flames(x + i * 34 * s, G - 70 * s - Math.abs(i) * 6, 70 * s * (1 - Math.abs(i) * 0.12), t + i * 0.3)}</g>`;
    return r;
  }
  function sheep(x, G, s = 1, o = {}) {
    const d = o.facing ?? 1, ph = o.walk ? Math.sin((o.t ?? 0) * 9 + x) : 0;
    let r = '';
    for (const [lx, sg] of [[-26, 1], [-12, -1], [16, 1], [28, -1]]) r += line([[x + d * lx * s, G - 30 * s], [x + d * (lx + sg * ph * 8) * s, G]], { w: 5 * s, seed: 3801 + lx });
    r += shape([[x - 44 * s, G - 30 * s], [x - 50 * s, G - 58 * s], [x - 20 * s, G - 76 * s], [x + 20 * s, G - 76 * s], [x + 46 * s, G - 58 * s], [x + 40 * s, G - 30 * s]], { fill: T.clothWhite, w: 4, seed: 3811 + Math.round(x) });
    r += shape([[x + d * 40 * s, G - 60 * s], [x + d * 62 * s, G - 72 * s], [x + d * 74 * s, G - 52 * s], [x + d * 52 * s, G - 44 * s]], { fill: '#4A4036', w: 4, seed: 3813 });
    return r;
  }
  function flock(x0, x1, G, n, t, o = {}) { let r = ''; for (let i = 0; i < n; i++) r += sheep(x0 + i * (x1 - x0) / Math.max(1, n - 1) + Math.sin(i * 3) * 18, G - (i % 2) * 14, o.s ?? 0.8, { facing: o.facing ?? 1, walk: o.walk, t: t + i }); return r; }
  function well(x, G) {
    let r = shape([[x - 80, G], [x - 80, G - 70], [x + 80, G - 70], [x + 80, G]], { fill: T.sandDark, w: 5, seed: 3901 });
    for (let i = 0; i < 3; i++) r += line([[x - 80, G - 22 - i * 22], [x + 80, G - 22 - i * 22]], { w: 2.5, color: T.sand, seed: 3903 + i });
    r += shape([[x - 70, G - 70], [x + 70, G - 70], [x + 60, G - 82], [x - 60, G - 82]], { fill: T.water, w: 4, seed: 3911 });
    return r;
  }
  function trough(x, G, w = 220, water = 1) {
    let r = shape([[x - w / 2, G - 50], [x + w / 2, G - 50], [x + w / 2 - 12, G], [x - w / 2 + 12, G]], { fill: T.woodLight, w: 5, seed: 3921 });
    if (water > 0) r += shape([[x - w / 2 + 8, G - 46], [x + w / 2 - 8, G - 46], [x + w / 2 - 10, G - 46 + 6], [x - w / 2 + 10, G - 40]], { fill: T.water, w: 3, seed: 3923, fillOpacity: water });
    return r;
  }
  function handGlow(x, y, white, s = 1) { // Moshe's hand held up: normal, or white as snow
    return circle(x, y, 18 * s, { fill: white ? '#FFFFFF' : T.skin2, w: 4, seed: 3931 }) + (white ? E.sparkle(x + 28 * s, y - 26 * s, 9, T.grey) : '');
  }
  function mountain(x, G, w = 560, h = 400) { // Horev: a rounded rocky mountain, not a pyramid
    return shape([[x - w / 2, G], [x - w * 0.36, G - h * 0.45], [x - w * 0.18, G - h * 0.8], [x - w * 0.04, G - h], [x + w * 0.1, G - h * 0.92], [x + w * 0.26, G - h * 0.6], [x + w * 0.4, G - h * 0.35], [x + w / 2, G]], { fill: '#B7A88E', w: 5, seed: 3961 }) +
      line([[x - w * 0.04, G - h], [x + w * 0.02, G - h * 0.6], [x - w * 0.08, G - h * 0.3]], { w: 3, color: '#8F826C', seed: 3963 });
  }
  function sand(x, G, w = 160, k = 1) { return k > 0 ? shape([[x - w / 2, G], [x - w / 3, G - 26 * k], [x + w / 3, G - 30 * k], [x + w / 2, G]], { fill: T.sand, w: 4, seed: 3941 }) : ''; }
  function riverBank(W, G, wy, t = 0) { // water below the ground line on the left part of the frame
    return E.sea(-20, W + 20, wy, 1100, { seed: 3951 });
  }

  Object.assign(E, { reeds, baby, basket, brick, bricks, straw, city, bush, burningBush, sheep, flock, well, trough, handGlow, mountain, sand, riverBank });
})(typeof window !== 'undefined' ? window : globalThis);
