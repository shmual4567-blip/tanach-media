// Stage 4 props: sea, chariot with horse, pillars of cloud and fire, staff, crowd, night, arrows, mud, flames, palace.
// Extends global Engine (load after core.js). Hashem is never drawn; only the pillars and soft gold light.
(function (g) {
  'use strict';
  const E = g.Engine, T = E.T;
  T.water = '#9CC0DD'; T.waterDark = '#6E9BC4'; T.cloud = '#E4E6EA'; T.fire = '#F08A3C'; T.mud = '#8C6A4A';
  const { line, shape, circle } = E;

  // body of water between x0..x1, surface y, bottom yb. split 0..1 opens a dry path of width pw centred at cx.
  function sea(x0, x1, y, yb, o = {}) {
    const sd = o.seed ?? 301, split = o.split ?? 0, cx = o.cx ?? (x0 + x1) / 2, pw = (o.pw ?? 360) * split;
    let s = '';
    const block = (a, b, k) => {
      if (b - a < 4) return '';
      const wallUp = (o.wall ?? 0) * split; // walls rise as the sea opens
      const top = y - wallUp;
      let r = shape([[a, top + 6], [a + (b - a) * 0.25, top - 10 * (wallUp > 0)], [(a + b) / 2, top + 2], [a + (b - a) * 0.75, top - 12 * (wallUp > 0)], [b, top + 4], [b, yb], [a, yb]], { fill: T.water, w: 5, seed: sd + k, shrink: 1, fdx: 0, fdy: 0 });
      const n = Math.max(1, Math.floor((b - a) / 140));
      for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) {
        const wx = a + (i + 0.5) * (b - a) / n + ((j % 2) ? 35 : -20), wy = top + 30 + j * ((yb - top - 40) / 3);
        r += `<path d="M${wx - 30},${wy} q15,-10 30,0 t30,0" fill="none" stroke="${T.waterDark}" stroke-width="4" stroke-linecap="round"/>`;
      }
      return r;
    };
    if (pw < 4) return block(x0, x1, 0);
    s += block(x0, cx - pw / 2, 0) + block(cx + pw / 2, x1, 7);
    s += shape([[cx - pw / 2, yb], [cx - pw / 2 + 10, y + 10], [cx + pw / 2 - 10, y + 10], [cx + pw / 2, yb]], { fill: T.sand, w: 4, seed: sd + 13, shrink: 1, fdx: 0, fdy: 0 });
    return s;
  }

  function wheel(cx, cy, r, o = {}) {
    let s = circle(cx, cy, r, { w: 5, fill: T.woodLight, seed: o.seed ?? 401 });
    const a0 = o.spin ?? 0;
    for (let i = 0; i < 3; i++) { const a = a0 + i * Math.PI / 3; s += line([[cx - Math.cos(a) * r * 0.9, cy - Math.sin(a) * r * 0.9], [cx + Math.cos(a) * r * 0.9, cy + Math.sin(a) * r * 0.9]], { w: 3.5, seed: 410 + i, amp: 0.3 }); }
    if (o.burn) s += flames(cx, cy - r * 0.3, r * 1.1 * o.burn, o.t ?? 0);
    return s;
  }
  function flames(x, y, h, t = 0) {
    let s = '';
    for (let i = -1; i <= 1; i++) {
      const hh = h * (0.8 + 0.25 * Math.sin(t * 9 + i * 2)), xx = x + i * h * 0.32;
      s += `<path d="M${xx - h * 0.22},${y} Q${xx - h * 0.25},${y - hh * 0.6} ${xx},${y - hh} Q${xx + h * 0.25},${y - hh * 0.6} ${xx + h * 0.22},${y} Z" fill="${i ? T.fire : T.gold}" stroke="${T.ink}" stroke-width="3" stroke-linejoin="round"/>`;
    }
    return s;
  }
  // horse + chariot facing dir (-1 = moving left). x = chariot centre, G = ground. k = scale.
  function chariot(x, G, o = {}) {
    const k = o.k ?? 1, dir = o.dir ?? -1, t = o.t ?? 0, sd = o.seed ?? 501, run = o.run ?? 1, sink = o.sink ?? 0;
    const gy = G + sink;
    let s = `<g transform="translate(${x} ${gy}) scale(${dir === -1 ? k : -k} ${k}) translate(${-x} ${-gy})">`;
    const ph = Math.sin(t * Math.PI * 2 * 2.2) * run;
    // horse (in front, to the left of the chariot)
    const hx = x - 230, by = gy - 120;
    s += line([[hx - 50, by + 40], [hx - 50 + 18 * ph, gy - (o.slip ? 8 : 0)]], { w: 6, seed: sd + 1 }) + line([[hx - 25, by + 40], [hx - 25 - 18 * ph, gy]], { w: 6, seed: sd + 2 });
    s += line([[hx + 45, by + 40], [hx + 45 + 16 * ph, gy - (o.slip ? 12 : 0)]], { w: 6, seed: sd + 3 }) + line([[hx + 70, by + 40], [hx + 70 - 16 * ph, gy]], { w: 6, seed: sd + 4 });
    s += shape([[hx - 75, by], [hx + 90, by - 6], [hx + 95, by + 45], [hx - 70, by + 48]], { fill: o.horse ?? '#A9846A', w: 6, seed: sd + 5 });
    s += shape([[hx - 70, by + 5], [hx - 110, by - 70], [hx - 160, by - 62], [hx - 150, by - 40], [hx - 110, by - 35], [hx - 92, by + 20]], { fill: o.horse ?? '#A9846A', w: 6, seed: sd + 6 });
    s += E.dot(hx - 128, by - 55, 4.5);
    s += line([[hx + 92, by + 2], [hx + 120, by + 30]], { w: 6, seed: sd + 7 }); // tail
    s += line([[hx + 90, by + 10], [x - 80, gy - 95]], { w: 4, seed: sd + 8 }); // pole
    // chariot box + wheel
    s += shape([[x - 85, gy - 150], [x + 70, gy - 150], [x + 80, gy - 70], [x - 85, gy - 70]], { fill: o.box ?? T.terracotta, w: 6, seed: sd + 9 });
    s += line([[x - 70, gy - 128], [x + 60, gy - 128]], { w: 4, color: T.gold, seed: sd + 10 });
    s += wheel(x, gy - 55, 55, { spin: t * 6 * run, burn: o.burn, t, seed: sd + 11 });
    s += `</g>`;
    return s;
  }
  // rider figure standing in a chariot (draw after chariot)
  function rider(x, G, o = {}) {
    const k = o.k ?? 1;
    return E.figure({ kind: 'robe', x: x + 5 * k, ground: G - 95 * k + (o.sink ?? 0), H: 70 * k, facing: o.dir ?? -1, expr: o.expr ?? 'firm', head: 'cloth',
      headColor: o.headColor ?? T.clothWhite, band: o.band ?? T.terracotta, cloth: o.cloth ?? T.clothWhite, cloth2: o.cloth2, belt: o.belt ?? T.gold, skin: T.skin3, detail: 2, seed: o.seed ?? 601,
      arms: o.arms ?? { l: [28, 12], r: [28, 12] }, lw: 5 * Math.max(0.7, k) }).svg;
  }

  function pillarCloud(x, top, bottom, o = {}) { // one puffy column outline with a few inner curls
    const w = o.w ?? 120, t = o.t ?? 0, n = Math.max(4, Math.round((bottom - top) / 80)); const L = [], Rr = [];
    for (let i = 0; i <= n; i++) {
      const y = bottom - i * (bottom - top) / n, sw = Math.sin(t * 1.1 + i * 0.9) * 10, ww = w * (0.5 + 0.08 * Math.sin(i * 1.7));
      L.push([x - ww + sw, y]); Rr.push([x + ww + sw, y]);
      if (i < n) { const ym = y - (bottom - top) / n / 2; L.push([x - ww * 1.22 + sw, ym]); Rr.push([x + ww * 1.22 + sw, ym]); }
    }
    const pts = [...L, [x + Math.sin(t) * 10, top - w * 0.45], ...Rr.reverse()];
    let s = shape(pts, { fill: T.cloud, w: 5, seed: o.seed ?? 701, shrink: 1, fdx: 0, fdy: 0, amp: 2 });
    for (let i = 1; i < n; i += 2) { const y = bottom - i * (bottom - top) / n, xx = x + (i % 4 === 1 ? -w * 0.2 : w * 0.18) + Math.sin(t * 1.1 + i) * 8;
      s += `<path d="M${xx - 26},${y} q12,-18 26,-4 q10,-14 24,2" fill="none" stroke="${T.grey}" stroke-width="3.5" stroke-linecap="round"/>`; }
    return `<g opacity="${o.opacity ?? 1}">${s}</g>`;
  }
  function pillarFire(x, top, bottom, o = {}) {
    const t = o.t ?? 0, w = o.w ?? 110; let s = E.glow(x, (top + bottom) / 2, (bottom - top) * 0.75, o.id ?? 'pfg', o.glow ?? 0.9);
    const n = 5;
    for (let i = 0; i < n; i++) {
      const y0 = bottom - i * (bottom - top) / n, h = (bottom - top) / n * 1.6, sw = Math.sin(t * 7 + i * 1.7) * 8;
      s += `<path d="M${x - w / 2 + sw},${y0} Q${x - w * 0.6},${y0 - h * 0.6} ${x + sw},${y0 - h} Q${x + w * 0.6},${y0 - h * 0.6} ${x + w / 2 + sw},${y0} Z" fill="${i % 2 ? T.gold : T.fire}" stroke="${T.ink}" stroke-width="3.5" stroke-linejoin="round" opacity="0.95"/>`;
    }
    return `<g opacity="${o.opacity ?? 1}">${s}</g>`;
  }
  function staff(hand, ang, len = 230) { // ang in degrees from vertical, positive = forward-right
    const a = ang * Math.PI / 180; const [x, y] = hand;
    return line([[x - Math.sin(a) * len * 0.25, y + Math.cos(a) * len * 0.25], [x + Math.sin(a) * len * 0.75, y - Math.cos(a) * len * 0.75]], { w: 8, color: T.wood, seed: 801 }) +
      line([[x - Math.sin(a) * len * 0.25, y + Math.cos(a) * len * 0.25], [x + Math.sin(a) * len * 0.75, y - Math.cos(a) * len * 0.75]], { w: 2.5, seed: 802, opacity: 0.6 });
  }
  const CROWD = [[T.clothBlue, T.sand, T.skin1], [T.olive, T.clothWhite, T.skin2], [T.sand, T.terracotta, T.skin3], [T.clothWhite, T.olive, T.skin1], [T.terracotta, T.sand, T.skin2], [T.clothBlue, T.olive, T.skin3]];
  // a crowd of small Israelites (regular people, with faces). o: x0, x1, G, n, H, facing, expr, walk(t), arms
  function crowd(o) {
    let s = ''; const n = o.n ?? 7, H = o.H ?? 52, rows = o.rows ?? 2;
    for (let r = rows - 1; r >= 0; r--) for (let i = 0; i < n; i++) {
      const c = CROWD[(i + r * 2) % CROWD.length], sd = 900 + i * 13 + r * 101;
      const x = o.x0 + (i + (r % 2) * 0.5) * (o.x1 - o.x0) / n, G = o.G - r * 26;
      const ph = o.walk != null ? Math.sin(o.walk * Math.PI * 2 * 2 + i) : 0;
      const legs = o.walk != null ? { l: 20 * ph, r: -20 * ph } : { l: 0, r: 0 };
      const bob = o.walk != null ? -Math.abs(ph) * 3 : Math.sin((o.t ?? 0) * 1.8 + i) * 1.2;
      const ex = typeof o.expr === 'function' ? o.expr(i) : (o.expr ?? 'neutral');
      const arms = typeof o.arms === 'function' ? o.arms(i) : (o.arms ?? { l: [12, 6], r: [12, 6] });
      s += E.figure({ kind: 'robe', x, ground: G, H: H * (1 - r * 0.08), facing: o.facing ?? -1, expr: ex, head: i % 3 === 1 ? 'kippah' : 'cloth', headColor: c[1], band: T.wood,
        cloth: c[0], cloth2: c[1], belt: i % 2 ? T.wood : null, beard: i % 4 === 0 ? '#7A5A40' : null, skin: c[2], detail: 2, seed: sd, legs, bob, arms, lw: 4.5, faceless: o.faceless, beard: o.faceless ? (i % 3 === 2 ? '#3E3A36' : '#7A5A40') : (i % 4 === 0 ? '#7A5A40' : null), blink: o.blink && i % 3 === 0 }).svg;
    }
    return s;
  }
  function night(W, Hh, op) { return op > 0 ? `<rect width="${W}" height="${Hh}" fill="${T.night}" opacity="${op.toFixed(3)}"/>` : ''; }
  function arrow(x, y, ang, len = 60) {
    const a = ang * Math.PI / 180, x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
    return line([[x, y], [x2, y2]], { w: 5, color: T.wood, seed: 851 }) + `<path d="M${x2},${y2} l${-Math.cos(a - 0.45) * 22},${-Math.sin(a - 0.45) * 22} M${x2},${y2} l${-Math.cos(a + 0.45) * 22},${-Math.sin(a + 0.45) * 22}" stroke="${T.ink}" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M${x},${y} l${-Math.cos(a - 0.6) * 16},${-Math.sin(a - 0.6) * 16} M${x},${y} l${-Math.cos(a + 0.6) * 16},${-Math.sin(a + 0.6) * 16}" stroke="${T.terracotta}" stroke-width="4" stroke-linecap="round"/>`;
  }
  function mud(x0, x1, y, op = 1) {
    let s = ''; const R = E.rng(881);
    for (let x = x0; x < x1; x += 70) s += `<ellipse cx="${x + R() * 30}" cy="${y + R() * 10}" rx="${40 + R() * 20}" ry="${9 + R() * 5}" fill="${T.mud}" opacity="${(0.85 * op).toFixed(2)}" stroke="${T.ink}" stroke-width="2.5"/>`;
    return s;
  }
  function palace(x, G, o = {}) { // Egyptian hall: two columns + lintel
    let s = '';
    for (const dx of [-260, 260]) {
      s += shape([[x + dx - 40, G], [x + dx - 34, G - 420], [x + dx + 34, G - 420], [x + dx + 40, G]], { fill: T.sand, w: 5, seed: 951 + dx });
      s += shape([[x + dx - 60, G - 420], [x + dx - 45, G - 470], [x + dx + 45, G - 470], [x + dx + 60, G - 420]], { fill: T.olive, w: 5, seed: 953 + dx });
      for (let i = 1; i < 4; i++) s += line([[x + dx - 36, G - i * 100], [x + dx + 36, G - i * 100]], { w: 3, color: T.sandDark, seed: 955 + i });
    }
    s += shape([[x - 340, G - 470], [x + 340, G - 470], [x + 340, G - 520], [x - 340, G - 520]], { fill: T.sandDark, w: 5, seed: 961 });
    return s;
  }
  function pyramid(x, G, w) { return shape([[x - w / 2, G], [x, G - w * 0.62], [x + w / 2, G]], { fill: T.sand, w: 4, seed: 971 }) + line([[x, G - w * 0.62], [x + w * 0.12, G]], { w: 3, color: T.sandDark, seed: 972 }); }
  function throne(x, G) { return shape([[x - 70, G], [x - 70, G - 260], [x - 40, G - 260], [x - 40, G - 120], [x + 70, G - 120], [x + 70, G]], { fill: T.gold, w: 5, seed: 981 }); }

  Object.assign(E, { sea, wheel, flames, chariot, rider, pillarCloud, pillarFire, staff, crowd, night, arrow, mud, palace, pyramid, throne });
})(typeof window !== 'undefined' ? window : globalThis);
