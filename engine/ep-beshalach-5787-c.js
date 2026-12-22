// Episode beshalach-5787-c: no water at Rephidim, the rock at Horeb, the parable of the father and son, Amalek,
// Moshe's raised hands with Aharon and Hur, Yehoshua, the altar. Moshe, Aharon, Hur, Yehoshua faceless; Amalek with faces.
(function (g) {
  const E = g.Engine, T = E.T, P = g.Episode;
  const { W, G, ease, seg, lerp, walkLegs } = P;
  const moshe = (x, o = {}) => E.person('moshe', x, G, { H: 96, facing: 1, ...o });
  const aharon = (x, o = {}) => E.person('aharon', x, G, { H: 96, facing: 1, ...o });
  const chur = (x, o = {}) => E.person('chur', x, G, { H: 92, facing: 1, ...o });
  const people = (x0, x1, o = {}) => E.crowd({ x0, x1, G, n: o.n ?? 6, rows: o.rows ?? 2, H: o.H ?? 54, facing: o.facing ?? 1, expr: o.expr ?? 'neutral', walk: o.walk, arms: o.arms });
  const desert = (seed) => E.ground(W, G, { seed }) + E.sand(1500, G, 700, 1) + E.sand(400, G, 500, 0.6) + `<circle cx="1700" cy="180" r="60" fill="${T.goldSoft}"/>`;
  const HY = G - 250; // hilltop ground
  // the hill scene: Moshe on top with raised (or lowered) hands; the battle below
  const hillScene = (p, t, up, o = {}) => {
    let s = E.ground(W, G, { seed: 1501 }) + E.hill(520, G, 820, 250);
    if (o.stone) s += E.seatStone(520, HY + 6, 1.2);
    const mo = E.figure({ ...E.CAST.moshe, x: 520, ground: HY + (o.stone ? -30 : 0), H: 90, facing: 1, arms: up ? { l: [35, 10], r: [35, 10] } : { l: [28, 12], r: [28, 12] } });
    if (o.helpers) s += E.figure({ ...E.CAST.aharon, x: 390, ground: HY, H: 86, facing: 1, arms: { l: [12, 4], r: [150, -70] } }).svg + E.figure({ ...E.CAST.chur, x: 650, ground: HY, H: 84, facing: -1, arms: { l: [12, 4], r: [150, -70] } }).svg;
    s += mo.svg;
    // battle below: Israel (left) pushes right while hands are up
    const push = up ? Math.sin(t) * 10 + 60 : -60;
    for (let i = 0; i < 3; i++) { const f = E.person('yehoshua', 1050 + i * 110 + push, G, { H: 74, facing: 1, seed: 481 + i * 5, arms: { l: [12, 4], r: [120, -40] } }); s += f.svg + E.sword(f.hands.r, 50 + Math.sin(t * 6 + i) * 20); }
    for (let i = 0; i < 3; i++) { const f = E.person('amalek', 1450 + i * 120 + push, G, { H: 74, facing: -1, seed: 491 + i * 5, expr: up ? 'worry' : 'firm', arms: { l: [12, 4], r: [120, -40] } }); s += f.svg + E.sword(f.hands.r, -50 + Math.sin(t * 6 + i) * 20); }
    return s;
  };

  const S = {};
  S[1] = (p, t) => desert(1502) + people(lerp(-300, 500, ease(seg(p, 0, 0.6))), lerp(300, 1100, ease(seg(p, 0, 0.6))), { walk: p < 0.6 ? t : undefined, expr: p > 0.6 ? 'worry' : 'neutral' }) + E.pool(1450, G, 200, T.sandDark);
  S[2] = (p, t) => desert(1503) + people(200, 900, { expr: 'firm', arms: { l: [12, 4], r: [120, -30] } }) + moshe(1200, { facing: -1, arms: { l: [12, 4], r: [80, -10] } }).svg;
  S[3] = (p, t) => { // thirsty: us, our children and our animals
    let s = desert(1504) + people(300, 1000, { expr: 'sad' }) + E.sheep(1200, G, 0.9) + E.sheep(1330, G, 0.8);
    s += E.bubble(700, 290, 300, 160, E.pool(700, 350, 160, T.water));
    return s;
  };
  S[4] = (p, t) => { // Moshe cries out: they'll stone me
    let s = desert(1505) + P.light(800, 0.6, 'bu');
    s += moshe(800, { arms: { l: [35, 10], r: [35, 10] } }).svg + people(1200, 1800, { n: 5, facing: -1, expr: 'firm' });
    return s;
  };
  S[5] = (p, t) => { // take the elders and the same staff that struck the Nile
    let s = desert(1506);
    const f = moshe(700, { arms: { l: [12, 4], r: [60, -40] } });
    s += f.svg + E.staff(f.hands.r, -6);
    for (let i = 0; i < 3; i++) s += E.person('officer', 900 + i * 120, G, { H: 80, facing: 1, seed: 491 + i * 7, expr: 'neutral' }).svg;
    if (p > 0.45) s += E.bubble(1450, 300, 300, 160, E.bloodSea(1330, 1570, 320, 370, 1, { seed: 15061 }));
    return s;
  };
  S[6] = (p, t) => { // God stands on the rock at Horeb; Moshe strikes; water bursts out before the elders
    const k = ease(seg(p, 0.4, 0.7));
    let s = E.ground(W, G, { seed: 1507 }) + E.rock(1100, G, 420, 300, k, t) + E.glow(1100, G - 360, 240, 'rock', 0.6);
    const f = moshe(780, { arms: p < 0.4 ? { l: [12, 4], r: [150, -40] } : { l: [12, 4], r: [80, 30] } });
    s += f.svg + E.staff(f.hands.r, p < 0.4 ? 10 : 60);
    for (let i = 0; i < 3; i++) s += E.person('officer', 300 + i * 120, G, { H: 80, facing: 1, seed: 491 + i * 7, expr: k > 0.5 ? 'wonder' : 'neutral' }).svg;
    if (k > 0.6) s += E.pool(760, G + 10, 400);
    return s;
  };
  S[7] = (p, t) => desert(1508) + people(300, 1100, { expr: 'thinking' }) + `<text x="1450" y="380" font-family="Heebo" font-weight="800" font-size="170" fill="${T.deepBlue}" text-anchor="middle" opacity="${ease(seg(p, 0.3, 0.6)).toFixed(2)}">?</text>`;
  S[8] = (p, t) => { // parable: a father carries his son on his shoulders; gives him all he asks
    let s = E.ground(W, G, { seed: 1509 }) + E.palm(1500, G, 220, { seed: 15091 }) + E.vine(1200, G, 1);
    const x = lerp(400, 900, ease(seg(p, 0, 0.7)));
    const f = E.person('hebrew', x, G, { H: 96, facing: 1, arms: { l: [35, 10], r: [35, 10] }, ...walkLegs(t, p < 0.7) });
    s += f.svg + E.person('officer', x, f.top + 6, { H: 52, facing: 1, expr: 'joy', arms: { l: [12, 4], r: [110, -40] } }).svg;
    if (p > 0.75) s += E.person('egyptian', 1250, G, { H: 86, facing: -1, expr: 'wonder', seed: 213 }).svg;
    return s;
  };
  S[9] = (p, t) => { // "you don't know where I am?" — he sets him down; a dog bites
    let s = E.ground(W, G, { seed: 1510 });
    s += E.person('hebrew', 700, G, { H: 96, facing: 1, expr: 'sad' }).svg + E.person('officer', 900, G, { H: 56, facing: -1, expr: p > 0.6 ? 'tears' : 'wonder' }).svg;
    if (p > 0.5) s += E.wolf(lerp(1500, 1050, ease(seg(p, 0.5, 0.8))), G, 0.6, { facing: -1 }).replace(new RegExp(T.grey, 'g'), '#C2A47A');
    return s;
  };
  S[10] = (p, t) => { // right after, Amalek attacks at Rephidim
    let s = desert(1511) + people(200, 800, { expr: 'worry' });
    for (let i = 0; i < 4; i++) { const f = E.person('amalek', lerp(2000, 1150, ease(seg(p, 0, 0.7))) + i * 150, G, { H: 80, facing: -1, seed: 491 + i * 5, expr: 'firm', arms: { l: [12, 4], r: [120, -40] }, ...walkLegs(t * 1.5, p < 0.7) }); s += f.svg + E.sword(f.hands.r, -40); }
    return s;
  };
  S[11] = (p, t) => { // Moshe to Yehoshua: choose men; Moshe, Aharon, Hur go up the hill
    let s = E.ground(W, G, { seed: 1512 }) + E.hill(1400, G, 820, 250);
    if (p < 0.5) s += moshe(600, { arms: { l: [12, 4], r: [100, -20] } }).svg + E.person('yehoshua', 800, G, { H: 92, facing: -1 }).svg;
    else {
      const k = ease(seg(p, 0.5, 1));
      s += moshe(lerp(900, 1400, k), { ...walkLegs(t, k < 1) }).svg + aharon(lerp(760, 1260, k), { ...walkLegs(t + 0.2, k < 1) }).svg + chur(lerp(620, 1120, k), { ...walkLegs(t + 0.4, k < 1) }).svg;
      s += E.person('yehoshua', 300, G, { H: 92, facing: -1 }).svg;
    }
    return s;
  };
  S[12] = (p, t) => hillScene(p, t, p < 0.55);
  S[13] = (p, t) => hillScene(p, t, p > 0.5, { stone: p > 0.4 });
  S[14] = (p, t) => hillScene(p, t, true, { stone: true, helpers: true }) + `<circle cx="1750" cy="${lerp(160, 520, ease(p))}" r="60" fill="#E8A15A" opacity="0.9"/>`;
  S[15] = (p, t) => hillScene(p, t, true, { stone: true, helpers: true });
  S[16] = (p, t) => { // write it in a book; Moshe builds an altar: God is my banner
    let s = E.ground(W, G, { seed: 1513 }) + P.light(900, 0.6, 'bv');
    s += moshe(700, { arms: { l: [35, 10], r: [35, 10] } }).svg + E.bookScroll(500, 320, 1);
    s += E.altar(1100, G, 1.1) + E.banner(1300, G, 320);
    return s;
  };
  S[17] = P.cta;

  P.make(S);
})(typeof window !== 'undefined' ? window : globalThis);
