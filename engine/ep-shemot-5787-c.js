// Episode shemot-5787-c: Moshe returns, Aharon meets him, the people believe, "Who is Hashem?", no more straw,
// the officers are beaten, Moshe asks why, "Now you will see". Moshe, Aharon, Yitro, Tzipora faceless; Pharaoh, Egyptians,
// officers and the people have faces. Hashem is never drawn (gold light only).
(function (g) {
  const E = g.Engine, T = E.T, P = g.Episode;
  const { W, G, ease, seg, lerp, walkLegs } = P;
  const moshe = (x, o = {}) => E.person('moshe', x, G, { H: 100, facing: 1, ...o });
  const aharon = (x, o = {}) => E.person('aharon', x, G, { H: 104, facing: 1, ...o });
  const pharaoh = (x, o = {}) => E.person('pharaoh', x, G, { H: 96, facing: -1, ...o });
  const gather = (x0, n, t, o = {}) => { let s = ''; for (let i = 0; i < n; i++) { const x = x0 + i * 210, b = Math.sin(t * 2 + i) * 6; s += E.person('hebrew', x, G, { H: 66, facing: 1, tilt: 24 + b, expr: 'sad', arms: { l: [22, 60], r: [26, 64] }, seed: 481 + i * 9, ...o }).svg + E.straw(x + 80, G, 0.9, t + i); } return s; };

  const S = {};
  S[1] = (p, t) => { // all over Egypt people bend down gathering straw
    let s = E.ground(W, G, { seed: 701 }) + E.pyramid(1650, G, 300);
    s += gather(200, 6, t);
    return s;
  };
  S[2] = (p, t) => { // how did this happen? Moshe came to save them
    let s = E.ground(W, G, { seed: 702 });
    s += `<g opacity="${(1 - ease(seg(p, 0.2, 0.7))).toFixed(2)}">${gather(260, 4, t)}</g>`;
    s += `<g opacity="${ease(seg(p, 0.2, 0.7)).toFixed(2)}">${E.burningBush(1400, G, t, 0.8, 1) + moshe(1100).svg}</g>`;
    return s;
  };
  S[3] = (p, t) => { // Moshe goes back to Yitro to ask permission; "go in peace"
    let s = E.ground(W, G, { seed: 703 }) + E.tent(1500, G, 400, { detail: 2 });
    s += E.person('yitro', 1180, G, { H: 100, facing: -1, arms: p > 0.6 ? { l: [12, 4], r: [100, -20] } : { l: [12, 4], r: [12, 4] } }).svg;
    s += moshe(lerp(400, 900, ease(seg(p, 0, 0.45))), { ...walkLegs(t, p < 0.45) }).svg;
    if (p > 0.7) s += E.heart(1040, 350, 24);
    return s;
  };
  S[4] = (p, t) => { // his family on the donkey, staff in hand, on the road to Egypt
    let s = E.ground(W, G, { seed: 704 });
    const off = lerp(0, 500, ease(p));
    s += E.donkey(600 + off, G, 1.2, { load: (x, y, k) => E.person('tzipora', x, y + 10, { H: 46, facing: 1 }).svg });
    const f = moshe(420 + off, { ...walkLegs(t, true) });
    s += f.svg + E.staff(f.hands.r, 8);
    s += E.pyramid(1800, G, 220);
    return s;
  };
  S[5] = (p, t) => { // instructions: wonders before Pharaoh; "Israel is My firstborn son"
    let s = E.ground(W, G, { seed: 705 });
    const f = moshe(700, { arms: { l: [12, 4], r: [40, 10] } });
    s += f.svg + E.staff(f.hands.r, 6) + P.light(1100, ease(seg(p, 0, 0.3)), 'inst');
    const k = ease(seg(p, 0.4, 0.8));
    if (k > 0) s += `<g opacity="${k.toFixed(2)}">${E.bubble(1250, 380, 420, 240, E.crowd({ x0: 1110, x1: 1400, G: 450, n: 5, rows: 1, H: 22, facing: 1 }) + E.heart(1250, 300, 22))}</g>`;
    return s;
  };
  S[6] = (p, t) => { // Aharon goes out to meet Moshe at the mountain and kisses him
    let s = E.ground(W, G, { seed: 706 }) + E.mountain(1600, G, 600, 380);
    const k = ease(seg(p, 0, 0.5));
    s += moshe(lerp(300, 820, k), { ...walkLegs(t, k < 1) }).svg;
    s += aharon(lerp(1500, 960, k), { facing: -1, ...walkLegs(t + 0.5, k < 1), arms: p > 0.55 ? { l: [35, 10], r: [35, 10] } : { l: [12, 4], r: [12, 4] } }).svg;
    if (p > 0.55) s += E.heart(890, 320, 30);
    return s;
  };
  S[7] = (p, t) => { // the elders gather; Aharon speaks and shows the signs; the people believe and bow
    let s = E.ground(W, G, { seed: 707 });
    const f = aharon(560, { arms: { l: [12, 4], r: [120, -20] } });
    s += f.svg + moshe(380).svg;
    if (p > 0.25 && p < 0.55) s += E.snake(760, G, 0.9, t); else s += E.staff(f.hands.r, 14);
    const bow = ease(seg(p, 0.65, 0.85));
    s += E.crowd({ x0: 900, x1: 1750, G, n: 7, H: 52, facing: -1, expr: bow > 0 ? 'joy' : 'wonder', arms: bow > 0 ? () => ({ l: [35, 10], r: [35, 10] }) : null });
    if (bow > 0) s += P.light(1300, bow * 0.7, 'bel');
    return s;
  };
  S[8] = (p, t) => { // to Pharaoh: the elders slip away one by one; only Moshe and Aharon arrive
    let s = E.ground(W, G, { seed: 708 }) + E.palace(1500, G);
    const k = ease(seg(p, 0, 0.9));
    s += moshe(lerp(300, 900, k), { ...walkLegs(t, true) }).svg + aharon(lerp(430, 1030, k), { ...walkLegs(t + 0.4, true) }).svg;
    const n = Math.max(0, 5 - Math.floor(p * 6));
    for (let i = 0; i < n; i++) s += E.person('hebrew', lerp(150, 750, k) - i * 110, G, { H: 64, facing: i < 5 - n ? -1 : 1, expr: 'worry', seed: 501 + i * 13, ...walkLegs(t + i, true) }).svg;
    return s;
  };
  S[9] = (p, t) => { // "Let My people go" — "Who is Hashem? I don't know Him"
    let s = E.ground(W, G, { seed: 709 }) + E.palace(1150, G) + E.throne(1400, G);
    s += pharaoh(1400, { expr: p > 0.45 ? 'firm' : 'neutral', arms: p > 0.45 ? { l: [12, 4], r: [130, -30] } : { l: [12, 4], r: [12, 4] } }).svg;
    s += moshe(700, { arms: p < 0.45 ? { l: [12, 4], r: [100, -20] } : { l: [12, 4], r: [12, 4] } }).svg + aharon(870).svg;
    return s;
  };
  S[10] = (p, t) => { // "three days in the wilderness" — "Back to your work!"
    let s = E.ground(W, G, { seed: 710 }) + E.palace(1150, G) + E.throne(1400, G);
    s += pharaoh(1400, { expr: 'firm', arms: { l: [12, 4], r: [130 + Math.sin(t * 5) * 10, -40] } }).svg;
    s += moshe(700).svg + aharon(870, { arms: p < 0.45 ? { l: [12, 4], r: [90, -10] } : { l: [12, 4], r: [12, 4] } }).svg;
    if (p < 0.45) for (let i = 0; i < 3; i++) s += E.circle(560 + i * 50, 260, 16, { fill: T.goldSoft, w: 3.5, seed: 7101 + i });
    return s;
  };
  S[11] = (p, t) => { // the order: no more straw, the same number of bricks
    let s = E.ground(W, G, { seed: 711 });
    s += pharaoh(1380, { expr: 'firm', arms: { l: [12, 4], r: [120, -20] } }).svg;
    for (let i = 0; i < 2; i++) s += E.person('taskmaster', 900 + i * 150, G, { H: 84, facing: -1, seed: 471 + i * 9 }).svg;
    const k = ease(seg(p, 0.3, 0.6));
    s += `<g opacity="${(1 - k).toFixed(2)}">${E.straw(500, G, 1.2, t) + E.straw(560, G, 1, t)}</g>`;
    s += E.bricks(420, G, 12, 1);
    return s;
  };
  S[12] = (p, t) => { // the people scatter for straw; Hebrew officers are beaten by the taskmasters
    let s = E.ground(W, G, { seed: 712 });
    s += gather(140, 4, t);
    s += E.person('officer', 1250, G, { H: 80, facing: -1, expr: p > 0.6 ? 'worry' : 'worry', tilt: p > 0.6 ? -10 : 0, arms: p > 0.6 ? { l: [35, 10], r: [35, 10] } : { l: [12, 4], r: [12, 4] } }).svg;
    s += E.person('taskmaster', 1420, G, { H: 86, facing: -1, expr: 'firm', arms: { l: [12, 4], r: [p > 0.6 ? 150 + Math.sin(t * 8) * 20 : 60, -30] } }).svg;
    s += E.bricks(1700, G, 6, 1);
    return s;
  };
  S[13] = (p, t) => { // the officers cry out to Pharaoh — "Lazy! Lazy!"
    let s = E.ground(W, G, { seed: 713 }) + E.palace(1250, G) + E.throne(1500, G);
    s += pharaoh(1500, { expr: 'firm', arms: p > 0.45 ? { l: [12, 4], r: [130, -30] } : { l: [12, 4], r: [12, 4] } }).svg;
    for (let i = 0; i < 3; i++) s += E.person('officer', 650 + i * 140, G, { H: 76, facing: 1, expr: p > 0.45 ? 'sad' : 'worry', seed: 491 + i * 7, arms: p < 0.45 ? { l: [35, 10], r: [35, 10] } : { l: [12, 4], r: [12, 4] } }).svg;
    return s;
  };
  S[14] = (p, t) => { // outside, they meet Moshe and Aharon: "you put a sword in their hand"
    let s = E.ground(W, G, { seed: 714 }) + E.palace(1650, G);
    for (let i = 0; i < 3; i++) s += E.person('officer', 1000 + i * 140, G, { H: 76, facing: -1, expr: 'firm', seed: 491 + i * 7, arms: i === 0 ? { l: [12, 4], r: [120, -20] } : { l: [12, 4], r: [12, 4] } }).svg;
    s += moshe(560, { tilt: p > 0.5 ? 8 : 0 }).svg + aharon(720, { tilt: p > 0.5 ? 6 : 0 }).svg;
    return s;
  };
  S[15] = (p, t) => { // Moshe turns to Hashem: why have You done harm to this people?
    let s = E.ground(W, G, { seed: 715 }) + E.night(W, 1080, 0.15);
    s += moshe(900, { arms: { l: [35, 10], r: [35, 10] }, tilt: -4 }).svg + P.light(900, 0.35, 'why');
    return s;
  };
  S[16] = (p, t) => { // "Now you will see": light, Pharaoh will send them out in a hurry
    let s = E.ground(W, G, { seed: 716 });
    s += moshe(700, { arms: { l: [12, 4], r: [12, 4] } }).svg + P.light(900, ease(seg(p, 0, 0.4)), 'now');
    const k = ease(seg(p, 0.5, 0.95));
    if (k > 0) s += `<g opacity="${k.toFixed(2)}">${E.crowd({ x0: 1100, x1: 1100 + 600 * k, G, n: 6, H: 46, facing: 1, walk: t, expr: 'joy' })}</g>`;
    return s;
  };
  S[17] = P.cta;

  P.make(S);
})(typeof window !== 'undefined' ? window : globalThis);
