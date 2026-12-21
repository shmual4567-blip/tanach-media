// Bo props: locusts, thick darkness, a house doorway with blood on the posts, the lamb, matzah and bitter herbs, the new moon,
// bundles of dough on shoulders, silver and gold vessels, the night of the exodus.
(function (g) {
  'use strict';
  const E = g.Engine, T = E.T;
  const { line, shape, circle } = E;

  function locust(x, y, s = 1, t = 0, i = 0) {
    const fl = Math.sin(t * 30 + i) * 6 * s;
    return shape([[x - 22 * s, y], [x - 10 * s, y - 8 * s], [x + 22 * s, y - 6 * s], [x + 26 * s, y + 2 * s], [x - 10 * s, y + 6 * s]], { fill: '#9C8A4A', w: 3, seed: 9001 + i }) +
      shape([[x - 6 * s, y - 6 * s], [x + 6 * s, y - 22 * s - fl], [x + 16 * s, y - 6 * s]], { fill: '#C9B985', w: 2.5, seed: 9003 + i }) + E.dot(x + 20 * s, y - 2 * s, 2 * s);
  }
  function swarm(x0, x1, y0, y1, n, t = 0, seed = 9101, s = 0.8) { // locusts drifting with the wind
    const R = E.rng(seed); let r = '';
    for (let i = 0; i < n; i++) {
      const w = x1 - x0, x = x0 + ((R() * w + t * (90 + R() * 60)) % w), y = y0 + R() * (y1 - y0) + Math.sin(t * 3 + i) * 8;
      r += locust(x, y, s * (0.7 + R() * 0.6), t, i);
    }
    return r;
  }
  function darkness(W, op = 1) { return op > 0 ? `<rect width="${W}" height="1080" fill="#15161C" opacity="${Math.min(0.94, op).toFixed(3)}"/>` : ''; }
  // a lit window of light around a point (a Jewish home inside the darkness)
  function lightPool(x, y, r, op = 1) { return op > 0 ? E.glow(x, y, r, 'pool' + Math.round(x), op) : ''; }
  // a house front with a doorway; o.blood (0..1) paints the two posts and the lintel
  function doorway(x, G, o = {}) {
    const w = o.w ?? 360, h = o.h ?? 300, dw = 110, dh = 200;
    let s = shape([[x - w / 2, G], [x - w / 2, G - h], [x + w / 2, G - h], [x + w / 2, G]], { fill: o.fill ?? '#E3D3B3', w: 5, seed: 9201 + Math.round(x) });
    s += shape([[x - dw / 2, G], [x - dw / 2, G - dh], [x + dw / 2, G - dh], [x + dw / 2, G]], { fill: o.open ? '#3A3027' : T.wood, w: 5, seed: 9203 + Math.round(x) });
    const b = o.blood ?? 0;
    if (b > 0) {
      const c = E.BLOOD || '#A8322C';
      s += line([[x - dw / 2 - 10, G - dh - 14], [x + dw / 2 + 10, G - dh - 14]], { w: 14, color: c, seed: 9205, opacity: Math.min(1, b * 3) });
      if (b > 0.33) s += line([[x - dw / 2 - 10, G - dh - 4], [x - dw / 2 - 10, G - dh * (1 - Math.min(1, (b - 0.33) * 3) * 0.6)]], { w: 12, color: c, seed: 9207 });
      if (b > 0.66) s += line([[x + dw / 2 + 10, G - dh - 4], [x + dw / 2 + 10, G - dh * (1 - Math.min(1, (b - 0.66) * 3) * 0.6)]], { w: 12, color: c, seed: 9209 });
    }
    if (o.window) s += shape([[x + w / 2 - 90, G - h + 50], [x + w / 2 - 40, G - h + 50], [x + w / 2 - 40, G - h + 110], [x + w / 2 - 90, G - h + 110]], { fill: o.lit ? T.goldSoft : '#5B5650', w: 4, seed: 9211 });
    return s;
  }
  function hyssop(x, y, s = 1) { // a small bunch of hyssop stems
    let r = '';
    for (let i = -1; i <= 1; i++) r += line([[x, y], [x + i * 10 * s, y - 60 * s]], { w: 3, color: T.oliveDark, seed: 9301 + i }) + circle(x + i * 10 * s, y - 64 * s, 6 * s, { fill: T.olive, w: 2, seed: 9311 + i });
    return r;
  }
  function lamb(x, G, s = 1, o = {}) { return E.sheep(x, G, s, o); }
  function matzah(x, y, s = 1, seed = 9401) {
    let r = circle(x, y, 40 * s, { fill: '#EAD7A8', w: 4, seed });
    const R = E.rng(seed); for (let i = 0; i < 7; i++) r += E.dot(x + (R() - 0.5) * 50 * s, y + (R() - 0.5) * 50 * s, 2.5 * s, '#A4834F');
    return r;
  }
  function herbs(x, y, s = 1) { // bitter herbs: a few leaves
    let r = '';
    for (let i = 0; i < 4; i++) r += shape([[x + i * 16 * s, y], [x + i * 16 * s - 10 * s, y - 34 * s], [x + i * 16 * s + 10 * s, y - 34 * s]], { fill: T.olive, w: 3, seed: 9451 + i });
    return r;
  }
  function table(x, G, w = 360) {
    return shape([[x - w / 2, G - 110], [x + w / 2, G - 110], [x + w / 2, G - 96], [x - w / 2, G - 96]], { fill: T.woodLight, w: 4, seed: 9501 }) +
      line([[x - w / 2 + 20, G - 96], [x - w / 2 + 20, G]], { w: 8, color: T.wood, seed: 9503 }) + line([[x + w / 2 - 20, G - 96], [x + w / 2 - 20, G]], { w: 8, color: T.wood, seed: 9505 });
  }
  function moon(x, y, r = 60, phase = 0.15) { // a thin new moon
    return circle(x, y, r, { fill: '#F4EFD8', w: 4, seed: 9601 }) + `<circle cx="${x + r * (1 - phase * 2) * 0.9}" cy="${y - 4}" r="${r * 0.95}" fill="${T.night}"/>`;
  }
  function vessel(x, y, s = 1, gold = true, seed = 9701) {
    return shape([[x - 20 * s, y], [x - 26 * s, y - 30 * s], [x - 12 * s, y - 50 * s], [x + 12 * s, y - 50 * s], [x + 26 * s, y - 30 * s], [x + 20 * s, y]], { fill: gold ? T.gold : '#C9CDD2', w: 3, seed }) + E.sparkle(x + 22 * s, y - 52 * s, 8 * s, gold ? T.gold : T.grey);
  }
  function bundle(x, y, s = 1, seed = 9801) { // dough wrapped in a cloth, carried on the shoulder
    return shape([[x - 30 * s, y], [x - 26 * s, y - 34 * s], [x + 26 * s, y - 36 * s], [x + 32 * s, y]], { fill: T.clothWhite, w: 4, seed }) + line([[x - 4 * s, y - 34 * s], [x + 6 * s, y - 50 * s]], { w: 4, color: T.wood, seed: seed + 1 });
  }
  function millstone(x, G, s = 1) {
    return shape([[x - 60 * s, G], [x - 60 * s, G - 40 * s], [x + 60 * s, G - 40 * s], [x + 60 * s, G]], { fill: T.grey, w: 4, seed: 9901 }) +
      shape([[x - 50 * s, G - 40 * s], [x - 50 * s, G - 70 * s], [x + 50 * s, G - 70 * s], [x + 50 * s, G - 40 * s]], { fill: '#B9BBBE', w: 4, seed: 9903 });
  }

  Object.assign(E, { locust, swarm, darkness, lightPool, doorway, hyssop, lamb, matzah, herbs, table, moon, vessel, bundle, millstone });
})(typeof window !== 'undefined' ? window : globalThis);
