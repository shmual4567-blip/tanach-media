// Episode beshalach-5787-b: the song at the sea, Miriam's drums, the treasure, Marah, Elim, quail and manna, double portion for Shabbat, the jar.
// Moshe, Aharon, Miriam faceless; the people as small regular figures. God only as gold light.
(function (g) {
  const E = g.Engine, T = E.T, P = g.Episode;
  const { W, G, ease, seg, lerp, walkLegs } = P;
  const moshe = (x, o = {}) => E.person('moshe', x, G, { H: 96, facing: 1, ...o });
  const aharon = (x, o = {}) => E.person('aharon', x, G, { H: 96, facing: 1, ...o });
  const miriam = (x, o = {}) => E.person('miriam', x, G, { H: 86, facing: 1, ...o });
  const people = (x0, x1, o = {}) => E.crowd({ x0, x1, G, n: o.n ?? 6, rows: o.rows ?? 2, H: o.H ?? 54, facing: o.facing ?? 1, expr: o.expr ?? 'neutral', walk: o.walk, arms: o.arms });
  const desert = (seed) => E.ground(W, G, { seed }) + E.sand(1500, G, 700, 1) + E.sand(400, G, 500, 0.6);
  const sea = (t) => E.sea(1300, 1940, G + 40, 1100, { seed: 14001 });

  const S = {};
  S[1] = (p, t) => { // the sea has closed; the people stand and look; Moshe wants to sing
    let s = E.ground(W, G, { seed: 1401 }) + sea(t);
    s += people(200, 900, { expr: 'wonder' }) + moshe(1050, { facing: 1 }).svg;
    if (p > 0.6) s += E.glow(1050, G - 250, 200, 'song', 0.5 * ease(seg(p, 0.6, 1)));
    return s;
  };
  S[2] = (p, t) => { // Moshe sings with the men; Miriam and the women with drums, dancing
    let s = E.ground(W, G, { seed: 1402 }) + sea(t);
    s += moshe(300, { arms: { l: [35, 10], r: [35, 10] } }).svg + people(380, 760, { n: 4, rows: 1, expr: 'joy', arms: { l: [35, 10], r: [35, 10] } });
    for (let i = 0; i < 3; i++) {
      const x = 880 + i * 150, b = Math.abs(Math.sin(t * 5 + i)) * 12;
      const f = (i === 0 ? miriam : (xx, o) => E.person('mother', xx, G, { H: 80, facing: 1, seed: 421 + i * 7, ...o }))(x, { bob: -b, arms: { l: [35, 10], r: [35, 10] } });
      s += f.svg + E.drum(f.hands.l[0], f.hands.l[1], 0.9, t + i);
    }
    return s;
  };
  S[3] = (p, t) => { // where did they get drums? they packed them in Egypt, sure of miracles
    let s = E.ground(W, G, { seed: 1403 }) + E.pyramid(1600, G, 260);
    const f = miriam(800, { arms: { l: [35, 10], r: [35, 10] } });
    s += f.svg + E.drum(f.hands.r[0] + 20, f.hands.r[1] + 10, 1.1, 0) + E.bundle(1000, G - 10, 1.2);
    if (p > 0.4) s += E.glow(800, 280, 220, 'faith', 0.5);
    return s;
  };
  S[4] = (p, t) => { // the treasure on the shore; they gather; Moshe pulls them on
    let s = E.ground(W, G, { seed: 1404 }) + sea(t) + E.treasure(1150, G, 1.4) + E.treasure(900, G, 1.1, 12611);
    s += people(700, 1250, { n: 5, rows: 1, expr: 'joy', arms: { l: [35, 10], r: [35, 10] } });
    if (p > 0.5) s += moshe(400, { facing: -1, arms: { l: [12, 4], r: [120, -20] }, ...walkLegs(t, true) }).svg;
    return s;
  };
  S[5] = (p, t) => { // three days without water; bitter water at Marah
    let s = desert(1405) + E.pool(1100, G, 360, '#9DB08A');
    s += people(200, 800, { expr: p > 0.5 ? 'worry' : 'neutral', walk: p < 0.4 ? t : undefined });
    if (p > 0.5) s += E.person('hebrew', 950, G, { H: 80, facing: 1, expr: 'sad', tilt: 20, arms: { l: [150, 10], r: [150, 10] } }).svg;
    return s;
  };
  S[6] = (p, t) => { // God shows Moshe a branch; the water becomes sweet
    const k = ease(seg(p, 0.4, 0.8));
    let s = desert(1406) + E.pool(1100, G, 360, k > 0.5 ? T.water : '#9DB08A') + P.light(800, 0.5, 'bs');
    const f = moshe(800, { arms: p < 0.4 ? { l: [12, 4], r: [80, -20] } : { l: [12, 4], r: [120, 10] } });
    s += f.svg + (p < 0.4 ? E.branch(f.hands.r[0] + 30, f.hands.r[1], -20) : E.branch(lerp(f.hands.r[0] + 40, 1100, k), lerp(f.hands.r[1], G - 10, k), 0));
    if (k > 0.6) s += E.sparkle(1180, G - 50, 14, T.water);
    return s;
  };
  S[7] = (p, t) => { // Elim: twelve springs and seventy palms
    let s = E.ground(W, G, { seed: 1407 });
    for (let i = 0; i < 12; i++) s += E.pool(150 + i * 140, G + 4, 100);
    for (let i = 0; i < 7; i++) s += E.palm(230 + i * 240, G, 200 + (i % 3) * 30, { seed: 14071 + i });
    s += people(600, 1300, { n: 5, rows: 1, expr: 'joy', H: 46 });
    return s;
  };
  S[8] = (p, t) => { // the dough runs out; "in Egypt we sat by pots of meat"
    let s = desert(1408);
    s += people(300, 900, { expr: 'sad' }) + moshe(1200, { facing: -1 }).svg;
    s += E.bubble(600, 290, 300, 160, E.shape([[520, 330], [680, 330], [660, 370], [540, 370]], { fill: T.grey, w: 4, seed: 14081 }) + E.flames(600, 380, 30, t));
    return s;
  };
  S[9] = (p, t) => { // bread from heaven; meat in the evening, bread in the morning
    let s = desert(1409) + P.light(900, 0.7, 'bt');
    s += moshe(900, { tilt: 5 }).svg;
    if (p > 0.4) s += E.manna(300, 1600, 300, 30, ease(seg(p, 0.4, 0.9)), 13011).replace(/cy="(\d+\.?\d*)"/g, (m, y) => `cy="${(+y - 200 + ((t * 30) % 200)).toFixed(1)}"`);
    return s;
  };
  S[10] = (p, t) => { // quail cover the camp in the evening
    let s = E.ground(W, G, { seed: 1410 }) + E.night(W, 1080, 0.3) + E.tent(500, G, 300, { detail: 2 }) + E.tent(1400, G, 320, { detail: 2 });
    s += E.quails(200, 1800, 200, G - 40, Math.round(lerp(4, 24, ease(seg(p, 0, 0.7)))), t);
    return s;
  };
  S[11] = (p, t) => { // morning: dew, then the manna appears, white and round
    let s = E.ground(W, G, { seed: 1411 }) + `<circle cx="300" cy="${lerp(600, 220, ease(p))}" r="60" fill="${T.goldSoft}"/>` + E.tent(1550, G, 320, { detail: 2 });
    s += E.dew(100, 1400, G, 1 - ease(seg(p, 0.3, 0.7))) + E.manna(120, 1380, G, 60, ease(seg(p, 0.4, 0.8)));
    return s;
  };
  S[12] = (p, t) => { // "what is this?" — the bread God gave you; tastes like dough fried in honey
    let s = E.ground(W, G, { seed: 1412 }) + E.manna(100, 1800, G, 50, 1, 13021);
    s += people(300, 900, { n: 5, rows: 1, expr: 'wonder' }) + moshe(1200, { facing: -1, arms: { l: [12, 4], r: [100, -10] } }).svg;
    if (p > 0.6) s += E.bubble(1450, 300, 240, 140, E.circle(1420, 320, 24, { fill: T.gold, w: 3, seed: 14121 }) + E.drop(1490, 320, 1.1, '#D9A441'));
    return s;
  };
  S[13] = (p, t) => { // some gather much, some little; at home everyone has exactly the same
    let s = E.ground(W, G, { seed: 1413 }) + E.manna(100, 1800, G, 40, 1 - ease(seg(p, 0, 0.5)), 13031);
    for (let i = 0; i < 3; i++) {
      const x = 400 + i * 520, k = p < 0.5 ? [1, 0.4, 0.7][i] : 0.7;
      s += E.person('hebrew', x, G, { H: 80, facing: 1, seed: 481 + i * 9, expr: p > 0.6 ? 'wonder' : 'neutral' }).svg + E.basketOf(x + 120, G, 1, k);
    }
    if (p > 0.6) s += E.sparkle(960, 300, 18);
    return s;
  };
  S[14] = (p, t) => { // leftovers rot with worms; what's in the field melts in the sun
    let s = E.ground(W, G, { seed: 1414 }) + `<circle cx="1650" cy="200" r="70" fill="${T.goldSoft}"/>` + E.tent(500, G, 300, { detail: 2 });
    s += E.basketOf(800, G, 1.2, 0.8) + (p > 0.3 ? E.worms(745, G - 90, 6, t) : '');
    s += E.person('hebrew', 980, G, { H: 80, facing: -1, expr: p > 0.3 ? 'worry' : 'neutral' }).svg;
    s += E.manna(1200, 1800, G, 20, 1 - ease(seg(p, 0.5, 1)), 13041);
    return s;
  };
  S[15] = (p, t) => { // Friday: a double portion; Shabbat tomorrow
    let s = E.ground(W, G, { seed: 1415 }) + E.tent(1550, G, 320, { detail: 2 });
    s += E.person('hebrew', 500, G, { H: 84, facing: 1, expr: 'wonder' }).svg + E.basketOf(680, G, 1, 0.7) + E.basketOf(820, G, 1, p > 0.3 ? 0.7 : 0);
    if (p > 0.5) s += moshe(1150, { facing: -1, arms: { l: [12, 4], r: [100, -10] } }).svg + E.glow(1150, 300, 160, 'shab', 0.4);
    return s;
  };
  S[16] = (p, t) => { // Shabbat: no worms; those who go out find nothing
    let s = E.ground(W, G, { seed: 1416 }) + E.tent(400, G, 320, { detail: 2 }) + E.basketOf(700, G, 1.1, 0.7) + E.glow(560, 300, 260, 'shab2', 0.35);
    s += E.person('hebrew', lerp(1100, 1500, ease(seg(p, 0.3, 0.8))), G, { H: 80, facing: 1, expr: p > 0.7 ? 'wonder' : 'neutral', ...walkLegs(t, p > 0.3 && p < 0.8) }).svg;
    return s;
  };
  S[17] = (p, t) => { // a jar of manna kept for the generations; forty years
    let s = E.ground(W, G, { seed: 1417 }) + E.glow(960, G - 200, 260, 'jar', 0.5);
    s += moshe(560).svg + aharon(760, { arms: { l: [35, 10], r: [35, 10] } }).svg + E.jarManna(960, G, 1.1);
    if (p > 0.6) s += `<text x="1450" y="360" font-family="Heebo" font-weight="800" font-size="130" fill="${T.deepBlue}" text-anchor="middle">40</text>`;
    return s;
  };
  S[18] = P.cta;

  P.make(S);
})(typeof window !== 'undefined' ? window : globalThis);
