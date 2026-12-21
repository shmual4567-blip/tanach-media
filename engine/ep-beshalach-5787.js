// Episode beshalach-5787: one visual track for all languages. Beat timing from global TIMELINE (pipeline/tts/narrate.py).
// No on-screen text (owner: long video without burned-in subtitles). Moshe is drawn without a face; Hashem is never drawn.
(function (g) {
  const E = g.Engine, T = E.T;
  const W = 1920, HH = 1080, G = Math.round(HH * 0.76);
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ease = (x) => { x = clamp(x); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const lerp = (a, b, k) => a + (b - a) * k;
  const MOSHE = E.CAST.moshe; // same Moshe as the rest of the season
  const PHARAOH = { kind: 'robe', head: 'cloth', headColor: T.gold, band: T.deepBlue, cloth: T.clothWhite, cloth2: T.gold, belt: T.gold, skin: T.skin3, detail: 2, seed: 161 };
  const EGY = { kind: 'robe', head: 'cloth', headColor: T.clothWhite, band: T.terracotta, cloth: T.sand, cloth2: T.terracotta, belt: T.wood, skin: T.skin3, detail: 2 };
  const walkLegs = (t, on, a = 22) => { const ph = Math.sin(t * Math.PI * 4); return on ? { legs: { l: a * ph, r: -a * ph }, bob: -Math.abs(ph) * 4 } : { legs: { l: 0, r: 0 }, bob: Math.sin(t * 1.8) * 1.5 }; };
  const desert = (o = {}) => E.ground(W, G, { seed: o.seed ?? 5 }) + E.line([[W * 0.55, G - 60], [W * 0.7, G - 95], [W * 0.85, G - 70], [W * 0.98, G - 85]], { w: 3, color: T.sandDark, seed: 12 });
  const shoreSea = (x1, o = {}) => E.sea(-20, x1, G - 25, HH + 20, o);

  const S = {};
  S[1] = (p, t) => { // sea left, Israelites in the middle, Egypt arrives from the right
    let s = shoreSea(520) + E.ground(W, G, { seed: 7 });
    s += E.crowd({ x0: 600, x1: 1120, G, n: 7, H: 50, facing: 1, expr: (i) => (p > 0.35 ? (i % 3 ? 'worry' : 'wonder') : 'neutral'), t });
    const cx = lerp(2350, 1640, ease(seg(p, 0, 0.75)));
    s += E.rider(cx + 380, G, { k: 0.62, seed: 622 }) + E.chariot(cx + 380, G, { k: 0.62, t, run: p < 0.75 ? 1 : 0.2, seed: 520 });
    s += E.rider(cx, G, { k: 0.8, ...PHARAOH, seed: 161, arms: { l: [100, -10], r: [20, 10] } }) + E.chariot(cx, G, { k: 0.8, t, run: p < 0.75 ? 1 : 0.2 });
    return s;
  };
  S[2] = (p) => { // map: Egypt to the sea by a bending road
    let s = E.pyramid(1520, 640, 220) + E.pyramid(1680, 640, 150);
    s += E.sea(160, 520, 520, 700, { seed: 330 });
    const path = [[1450, 660], [1250, 700], [1050, 610], [900, 720], [700, 640], [560, 620]];
    s += E.line(path, { w: 7, color: T.terracotta, seed: 333, draw: ease(seg(p, 0.1, 0.85)) });
    return s;
  };
  S[3] = (p, t) => { // journey: cloud by day, fire by night
    const nk = ease(seg(p, 0.52, 0.66));
    let s = desert();
    const x0 = lerp(1250, 900, p);
    s += E.crowd({ x0, x1: x0 + 620, G, n: 7, H: 48, facing: -1, walk: t, expr: 'neutral' });
    if (nk < 1) s += E.pillarCloud(420, 180, G, { t, opacity: 1 - nk });
    s += E.night(W, HH, 0.5 * nk);
    if (nk > 0) s += E.pillarFire(420, 200, G, { t, opacity: nk, id: 'pf3' });
    return s;
  };
  S[4] = (p, t) => { // Egypt: messengers report, Pharaoh regrets
    let s = E.ground(W, G, { seed: 9 }) + E.palace(1100, G) + E.throne(1230, G);
    const mx = lerp(-120, 640, ease(seg(p, 0, 0.3))), walking = p < 0.3;
    const up = ease(seg(p, 0.3, 0.42));
    s += E.figure({ ...EGY, x: mx, ground: G, H: 92, facing: 1, expr: p > 0.3 ? 'wonder' : 'neutral', seed: 171, ...walkLegs(t, walking), arms: { l: [12 + 120 * up, 10], r: [12 + 120 * up, 10] } }).svg;
    const pe = p < 0.42 ? 'neutral' : p < 0.7 ? 'wonder' : 'worry';
    s += E.figure({ ...PHARAOH, x: 1250, ground: G - 120, H: 92, facing: -1, expr: pe, tilt: p > 0.42 && p < 0.5 ? 6 : 0, arms: { l: [20, 10], r: p > 0.7 ? [60, 60] : [20, 10] } }).svg;
    s += E.figure({ ...EGY, x: 1560, ground: G, H: 84, facing: -1, expr: p > 0.6 ? 'worry' : 'neutral', seed: 181, cloth: T.olive }).svg;
    return s;
  };
  S[5] = (p, t) => { // the chase: Pharaoh first
    let s = E.ground(W, G, { seed: 11 });
    for (let i = 0; i < 9; i++) { const x = ((i * 260 + t * 420) % (W + 300)) - 150; s += E.line([[x, G + 40 + (i % 3) * 25], [x + 70, G + 40 + (i % 3) * 25]], { w: 3, color: T.sandDark, seed: 40 + i }); }
    const sway = Math.sin(t * 2) * 8;
    s += E.rider(1500, G - 40, { k: 0.55, seed: 641 }) + E.chariot(1500, G - 40, { k: 0.55, t, seed: 531 });
    s += E.rider(1850, G - 40, { k: 0.55, seed: 651 }) + E.chariot(1850, G - 40, { k: 0.55, t, seed: 541 });
    s += E.rider(1200 + sway, G, { k: 0.75, seed: 661 }) + E.chariot(1200 + sway, G, { k: 0.75, t, seed: 551 });
    s += E.rider(760 - sway, G + 30, { k: 0.95, ...PHARAOH, seed: 161, expr: 'firm', arms: { l: [110, -20], r: [20, 10] } }) + E.chariot(760 - sway, G + 30, { k: 0.95, t });
    return s;
  };
  S[6] = (p, t) => { // Israelites see Egypt, cry out, turn to Moshe
    let s = shoreSea(260) + E.ground(W, G, { seed: 13 });
    s += E.chariot(1800, G - 120, { k: 0.35, t, seed: 561 }) + E.chariot(1650, G - 110, { k: 0.3, t, seed: 571 });
    const up = ease(seg(p, 0.25, 0.4)) * (1 - ease(seg(p, 0.6, 0.7)));
    const turned = p > 0.65;
    s += E.figure({ ...MOSHE, x: 420, ground: G, H: 100, facing: 1, arms: { l: [12, 6], r: [12, 6] } }).svg;
    s += E.crowd({ x0: 760, x1: 1500, G, n: 5, rows: 1, H: 86, facing: turned ? -1 : 1, t, blink: true,
      expr: (i) => (p < 0.2 ? 'wonder' : p < 0.6 ? (i % 2 ? 'tears' : 'worry') : 'sad'),
      arms: (i) => (up > 0 ? { l: [12 + 150 * up, 10], r: [12 + 150 * up, 10] } : turned && i === 0 ? { l: [12, 6], r: [70, 20] } : { l: [12, 6], r: [12, 6] }) });
    return s;
  };
  S[7] = (p, t) => { // "do not fear" ... then Hashem speaks to Moshe; Moshe faces the sea, raises the staff
    const gk = ease(seg(p, 0.42, 0.55));
    let s = '';
    if (gk > 0) s += E.glow(760, 0, 520, 'g7', gk);
    s += shoreSea(380) + E.ground(W, G, { seed: 15 });
    s += E.crowd({ x0: 1150, x1: 1750, G, n: 4, rows: 1, H: 80, facing: -1, t, expr: (i) => (p < 0.3 ? 'worry' : 'intent') });
    const toSea = p > 0.55, raise = ease(seg(p, 0.72, 0.85));
    const f = E.figure({ ...MOSHE, x: 780, ground: G, H: 104, facing: toSea ? -1 : 1, tilt: toSea ? -3 : 3,
      arms: toSea ? { l: [20 + 130 * raise, 10 - 20 * raise], r: [12, 6] } : { l: [12, 6], r: p < 0.4 ? [60, 15] : [12, 6] } });
    s += f.svg + (toSea ? E.staff(f.hands.l, -12 - 20 * raise) : E.staff(f.hands.l, -4));
    return s;
  };
  S[8] = (p, t) => { // night: cloud between the camps, takes the arrows; fire lights Israel
    let s = E.ground(W, G, { seed: 17 });
    s += E.chariot(1500, G, { k: 0.5, t, run: 0, seed: 581 }) + E.chariot(1780, G, { k: 0.5, t, run: 0, seed: 591 });
    s += `<rect x="0" y="0" width="1000" height="${HH}" fill="${T.night}" opacity="0.3"/><rect x="1000" y="0" width="${W - 1000}" height="${HH}" fill="${T.night}" opacity="0.72"/>`;
    s += E.pillarFire(380, 200, G - 40, { t, id: 'pf8', w: 90 });
    s += E.crowd({ x0: 120, x1: 760, G, n: 6, H: 44, facing: 1, t, expr: 'neutral' });
    s += E.pillarCloud(1000, 120, G, { t, w: 150 });
    for (let k = 0; k < 3; k++) { const q = ((p * 3 + k * 0.37) % 1); if (p > 0.25) s += E.arrow(lerp(1480, 1120, q), 400 + k * 110 - 50 * Math.sin(q * Math.PI), 180 - 10 + 20 * q, 110); }
    return s;
  };
  const gap = { cx: 1100, pw: 440 };
  S[9] = (p, t) => { // the sea splits; Israel walks on dry land between walls
    const sp = ease(seg(p, 0.12, 0.5));
    let s = E.ground(W, G, { seed: 19 });
    for (let i = 0; i < 6; i++) { const x = ((i * 330 + t * 600) % 2200) - 200; if (p < 0.6) s += E.line([[x, 260 + i * 40], [x + 140, 250 + i * 40]], { w: 3, color: T.grey, seed: 60 + i, opacity: 0.7 }); }
    s += E.sea(300, W + 20, G - 25, HH + 20, { split: sp, cx: gap.cx, pw: gap.pw, wall: 260 });
    const f = E.figure({ ...MOSHE, x: 170, ground: G, H: 100, facing: 1, arms: { l: [12, 6], r: [95, -5] } });
    s += f.svg + E.staff(f.hands.r, 30);
    const ck = ease(seg(p, 0.5, 0.65));
    if (ck > 0) s += `<g opacity="${ck.toFixed(2)}">` + E.crowd({ x0: gap.cx - 160 + 60 * p, x1: gap.cx + 120 + 60 * p, G: G + 120, n: 4, rows: 1, H: 34, facing: 1, walk: t, expr: 'wonder' }) + `</g>`;
    return s;
  };
  S[10] = (p, t) => { // Egypt in the sea: mud, slipping horses, burning wheels, "let's run"
    let s = E.sea(300, W + 20, G - 25, HH + 20, { split: 1, cx: gap.cx, pw: gap.pw, wall: 260 }) + E.ground(300, G, { seed: 21 });
    const mk = ease(seg(p, 0.22, 0.4)), bk = ease(seg(p, 0.4, 0.55)), flee = p > 0.72;
    s += E.mud(gap.cx - 200, gap.cx + 200, G + 135, mk);
    const cx = lerp(1340, gap.cx + 60, ease(seg(p, 0, 0.25)));
    s += E.rider(cx, G + 140, { k: 0.38, dir: flee ? 1 : -1, expr: p > 0.55 ? 'worry' : 'firm', seed: 671, sink: 6 * mk, arms: flee ? { l: [150, 10], r: [150, 10] } : undefined });
    s += E.chariot(cx, G + 140, { k: 0.38, t, run: p < 0.25 ? 1 : 0.15, slip: mk > 0.5, burn: bk, dir: flee ? 1 : -1, sink: 6 * mk });
    return s;
  };
  S[11] = (p, t) => { // Moshe stretches his hand again; the water returns
    const sp = 1 - ease(seg(p, 0.18, 0.55));
    let s = E.sea(-20, 1420, G - 25, HH + 20, { split: sp, cx: 700, pw: gap.pw, wall: 260 }) + E.ground(W, G, { seed: 23 });
    const ck = 1 - ease(seg(p, 0.3, 0.55));
    if (ck > 0) s += `<g opacity="${ck.toFixed(2)}">` + E.rider(700, G + 140, { k: 0.38, dir: 1, expr: 'worry', seed: 671, arms: { l: [150, 10], r: [150, 10] } }) + E.chariot(700, G + 140, { k: 0.38, t, dir: 1, run: 0.6 }) + `</g>`;
    s += E.crowd({ x0: 1620, x1: 1900, G, n: 3, H: 44, facing: -1, t, expr: 'wonder' });
    const f = E.figure({ ...MOSHE, x: 1510, ground: G, H: 100, facing: -1, arms: { l: [95 * (1 - ease(seg(p, 0.6, 0.75))) + 12, -5], r: [12, 6] } });
    s += f.svg + E.staff(f.hands.l, -30);
    return s;
  };
  S[12] = (p, t) => { // safe on the other shore; they see the great power of Hashem
    const gk = ease(seg(p, 0.45, 0.6));
    let s = gk > 0 ? E.glow(800, 0, 560, 'g12', gk) : '';
    s += shoreSea(560) + E.ground(W, G, { seed: 25 });
    s += E.figure({ ...MOSHE, x: 760, ground: G, H: 100, facing: -1, arms: { l: [20, 10], r: [20, 10] } }).svg;
    const up = ease(seg(p, 0.6, 0.72));
    s += E.crowd({ x0: 960, x1: 1780, G, n: 6, H: 62, facing: -1, t, blink: true, expr: (i) => (p < 0.4 ? 'wonder' : 'joy'), arms: { l: [12 + 120 * up, 10], r: [12 + 120 * up, 10] } });
    if (gk > 0.5) s += E.sparkle(1200, 260, 12) + E.sparkle(1500, 220, 9) + E.sparkle(980, 300, 8);
    return s;
  };
  S[13] = (p, t) => g.Episode.cta(p, t); // follow the channel

  function find(tt) {
    const B = g.TIMELINE.beats;
    for (let i = B.length - 1; i >= 0; i--) if (tt >= B[i].start) return B[i];
    return null;
  }
  function frame(tt) {
    const b = find(tt);
    let s = E.paperBg(W, HH);
    if (!b) return E.svgDoc(W, HH, s + E.ground(W, G, { draw: clamp(tt / 0.6) }));
    const lt = tt - b.start, p = clamp(lt / b.dur);
    const cam = 1 + 0.04 * ease(p);
    s += `<g transform="translate(${W / 2} ${G}) scale(${cam.toFixed(4)}) translate(${-W / 2} ${-G})">${S[b.id](p, tt)}</g>`;
    const fade = 1 - clamp(lt / 0.35);
    if (fade > 0 && b.id !== 1) s += `<rect width="${W}" height="${HH}" fill="${T.paper}" opacity="${fade.toFixed(3)}"/>`;
    return E.svgDoc(W, HH, s);
  }
  g.Clip = { frame, W, H: HH, FPS: 24, get DUR() { return g.TIMELINE.total; } };
  if (typeof module !== 'undefined') module.exports = g.Clip;
})(typeof window !== 'undefined' ? window : globalThis);
