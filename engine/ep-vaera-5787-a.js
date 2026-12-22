// Episode vaera-5787-a: God's promise, the people too tired to listen, Aharon joins Moshe, the staff becomes a snake and swallows the magicians' staffs.
// Moshe and Aharon are faceless; Pharaoh, magicians and Egyptians have faces. God is shown only as gold light.
(function (g) {
  const E = g.Engine, T = E.T, P = g.Episode;
  const { W, G, ease, seg, lerp, walkLegs } = P;
  const pharaoh = (x, o = {}) => E.person('pharaoh', x, G, { H: 96, facing: -1, ...o });
  const moshe = (x, o = {}) => E.person('moshe', x, G, { H: 96, facing: 1, ...o });
  const aharon = (x, o = {}) => E.person('aharon', x, G, { H: 96, facing: 1, ...o });
  const court = (s = '') => E.ground(W, G, { seed: 601 }) + E.palace(1560, G) + E.throne(1700, G) + s;
  const magicians = (x0, n, o = {}) => { let s = ''; for (let i = 0; i < n; i++) s += E.person('magician', x0 + i * 130, G, { H: 84, facing: -1, seed: 511 + i * 7, expr: o.expr ?? 'firm', arms: o.arms ?? { l: [12, 4], r: [12, 4] } }).svg; return s; };
  // Aharon throws: staff in hand, then a snake on the floor
  const throwStaff = (x, p, t, sx = 900) => {
    const f = aharon(x, { arms: p < 0.3 ? { l: [12, 4], r: [60, -40] } : { l: [12, 4], r: [80, 20] } });
    let s = f.svg;
    if (p < 0.3) s += E.staff(f.hands.r, 30);
    else if (p < 0.45) s += E.staff([lerp(f.hands.r[0], sx, ease(seg(p, 0.3, 0.45))), G - 20], 80, 200);
    else s += E.snake(sx, G, 1.1, t);
    return s;
  };

  const S = {};
  S[1] = (p, t) => court(pharaoh(1700, { expr: p > 0.5 ? 'wonder' : 'neutral' }).svg + moshe(420).svg + throwStaff(620, p, t));
  S[2] = (p, t) => { // "let's go back"
    let s = E.ground(W, G, { seed: 602 }) + E.pyramid(1500, G, 300);
    s += moshe(lerp(200, 760, ease(p)), { ...walkLegs(t, p < 0.98) }).svg;
    return s;
  };
  S[3] = (p, t) => { // God speaks: I keep my promises; the fathers remembered; out of slavery to the land
    let s = E.ground(W, G, { seed: 603 }) + P.light(860, ease(seg(p, 0, 0.3)), 'pa');
    s += moshe(860, { tilt: 6, arms: { l: [40, -10], r: [40, -10] } }).svg;
    if (p > 0.35) for (let i = 0; i < 3; i++) s += `<g opacity="${(0.5 * ease(seg(p, 0.35, 0.55))).toFixed(2)}">${E.person('yaakov', 1320 + i * 150, G, { H: 74, facing: -1, seed: 301 + i * 11 }).svg}</g>`;
    if (p > 0.7) s += E.line([[300, G - 40], [520, G - 60]], { w: 6, color: T.gold, seed: 6031 }) + E.sparkle(540, G - 70, 16);
    return s;
  };
  S[4] = (p, t) => { // the people too tired to listen
    let s = E.ground(W, G, { seed: 604 }) + E.city(1450, G, 600, { scaffold: true }) + E.bricks(1050, G, 12, 1);
    s += moshe(380, { arms: { l: [12, 4], r: [100, -20] } }).svg;
    for (let i = 0; i < 4; i++) s += E.person('hebrew', 640 + i * 120, G, { H: 70, facing: -1, expr: 'sad', tilt: 14 + Math.sin(t * 2 + i) * 3, arms: { l: [28, 12], r: [28, 12] }, seed: 481 + i * 9 }).svg;
    return s;
  };
  S[5] = (p, t) => { // "go to Pharaoh" — "how will he listen? speaking is hard for me"
    let s = E.ground(W, G, { seed: 605 }) + P.light(1200, 0.7, 'pb');
    s += moshe(820, { tilt: p > 0.4 ? 8 : 0, arms: p > 0.4 ? { l: [28, 12], r: [28, 12] } : { l: [12, 4], r: [12, 4] } }).svg;
    if (p > 0.45) s += E.bubble(560, 330, 240, 140, E.person('pharaoh', 560, 380, { H: 26, facing: 1, expr: 'firm' }).svg);
    return s;
  };
  S[6] = (p, t) => { // Aharon joins Moshe; lead the people gently
    let s = E.ground(W, G, { seed: 606 }) + P.light(960, 0.5, 'pc');
    s += moshe(760).svg + aharon(lerp(1500, 1000, ease(seg(p, 0, 0.5))), { facing: -1, ...walkLegs(t, p < 0.5) }).svg;
    if (p > 0.6) s += E.crowd({ x0: 200, x1: 560, G, n: 4, rows: 1, H: 52, facing: 1, expr: 'joy' }) + E.heart(960, 330, 24);
    return s;
  };
  S[7] = (p, t) => { // the two brothers, sons of Amram and Yocheved, from Levi
    let s = E.ground(W, G, { seed: 607 }) + E.tent(1450, G, 360, { detail: 2 });
    s += moshe(760, { arms: { l: [12, 4], r: [12, 4] } }).svg + aharon(900, { facing: -1 }).svg;
    s += E.person('mother', 1180, G, { H: 88, facing: -1 }).svg;
    s += E.scroll(380, 340, 1);
    return s;
  };
  S[8] = (p, t) => { // Moshe like a judge, Aharon speaks for him
    let s = court(pharaoh(1700, { expr: 'neutral' }).svg);
    s += moshe(520).svg + aharon(700, { arms: { l: [12, 4], r: [110, -20] } }).svg;
    if (p > 0.4) s += E.bubble(820, 330, 200, 120, E.line([[760, 330], [880, 330]], { w: 5, seed: 6081 }) + E.line([[760, 360], [850, 360]], { w: 5, seed: 6083 }));
    return s;
  };
  S[9] = (p, t) => { // Pharaoh won't listen; signs and wonders; all Egypt will know
    let s = E.ground(W, G, { seed: 609 }) + E.pyramid(1400, G, 320) + E.palm(1720, G, 200, { seed: 6091 });
    s += P.light(700, ease(seg(p, 0.2, 0.6)), 'pd');
    for (let i = 0; i < 5; i++) if (p > 0.3 + i * 0.1) s += E.sparkle(450 + i * 120, 260 + (i % 2) * 70, 16);
    s += E.crowd({ x0: 1050, x1: 1800, G, n: 6, rows: 1, H: 50, facing: -1, expr: p > 0.6 ? 'wonder' : 'neutral' });
    return s;
  };
  S[10] = (p, t) => { // Moshe eighty, Aharon eighty-three; they do as commanded
    let s = E.ground(W, G, { seed: 610 }) + E.palace(1500, G);
    const k = ease(seg(p, 0, 0.9));
    s += moshe(lerp(260, 900, k), { ...walkLegs(t, k < 1) }).svg + aharon(lerp(100, 740, k), { ...walkLegs(t + 0.3, k < 1) }).svg;
    return s;
  };
  S[11] = (p, t) => { // God prepares them: Pharaoh will ask for a sign
    let s = E.ground(W, G, { seed: 611 }) + P.light(960, 0.6, 'pe');
    const f = aharon(980, { facing: -1, arms: { l: [12, 4], r: [40, -30] } });
    s += moshe(780).svg + f.svg + E.staff(f.hands.r, -10);
    if (p > 0.5) s += E.bubble(1260, 320, 230, 140, E.snake(1260, 360, 0.5, t));
    return s;
  };
  S[12] = (p, t) => court(pharaoh(1700, { expr: p > 0.5 ? 'wonder' : 'firm' }).svg + E.person('servant', 1480, G, { H: 84, facing: -1, expr: p > 0.5 ? 'wonder' : 'neutral' }).svg + moshe(420).svg + throwStaff(620, p, t));
  S[13] = (p, t) => { // the magicians whisper spells and do the same
    let s = court(pharaoh(1700, { expr: 'firm', arms: { l: [12, 4], r: [110, -20] } }).svg);
    s += moshe(300).svg + aharon(460).svg + E.snake(700, G, 1, t);
    s += magicians(1000, 3, { arms: { l: [35, 10], r: [35, 10] } });
    if (p > 0.6) for (let i = 0; i < 3; i++) s += E.snake(1000 + i * 130 - 60, G, 0.6, t + i);
    return s;
  };
  S[14] = (p, t) => { // Aharon's staff swallows all their staffs
    let s = court(pharaoh(1700, { expr: p > 0.6 ? 'wonder' : 'firm' }).svg);
    s += moshe(300).svg + aharon(460).svg + magicians(1000, 3, { expr: p > 0.6 ? 'wonder' : 'firm' });
    const k = ease(seg(p, 0.35, 0.85));
    if (p < 0.35) s += E.snake(720, G, 1, t) + [0, 1, 2].map((i) => E.snake(860 + i * 110, G - 30 - i * 12, 0.55, t + i)).join('');
    else {
      s += E.line([[640, G - 10], [820, G - 14]], { w: 12, color: T.wood, seed: 6141 });
      for (let i = 0; i < 3; i++) if (k < 0.33 * (i + 1)) s += E.line([[lerp(880 + i * 110, 820, Math.min(1, k * 3 - i)), G - 30], [lerp(990 + i * 110, 840, Math.min(1, k * 3 - i)), G - 34]], { w: 7, color: T.woodLight, seed: 6150 + i });
      if (p > 0.85) s += E.sparkle(840, G - 60, 16);
    }
    return s;
  };
  S[15] = (p, t) => court(pharaoh(1700, { expr: 'firm', arms: { l: [12, 4], r: [12, 4] } }).svg + moshe(520).svg + aharon(700).svg + (p > 0.4 ? E.heart(1700, 330, 24).replace(/fill="[^"]*"/, `fill="${T.grey}"`) : ''));
  S[16] = (p, t) => { // tomorrow, Moshe waits by the Nile
    let s = E.ground(W, G, { seed: 616 }) + E.sea(900, 1940, G + 40, 1100, { seed: 6161 }) + E.reeds(900, 1300, G + 48, t, { seed: 6163 });
    const f = moshe(lerp(300, 720, ease(seg(p, 0, 0.6))), { ...walkLegs(t, p < 0.6) });
    s += f.svg + E.staff(f.hands.r, 6);
    s += `<circle cx="1700" cy="230" r="70" fill="${T.goldSoft}" opacity="${(0.4 + 0.5 * p).toFixed(2)}"/>`;
    return s;
  };
  S[17] = P.cta;

  P.make(S);
})(typeof window !== 'undefined' ? window : globalThis);
