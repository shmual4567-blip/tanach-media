// Episode vaera-5787-b: blood, frogs, lice. Moshe and Aharon faceless; Pharaoh, magicians, Egyptians with faces.
(function (g) {
  const E = g.Engine, T = E.T, P = g.Episode;
  const { W, G, ease, seg, lerp, walkLegs } = P;
  const WY = G + 40;
  const pharaoh = (x, o = {}) => E.person('pharaoh', x, G, { H: 96, facing: -1, ...o });
  const moshe = (x, o = {}) => E.person('moshe', x, G, { H: 96, facing: 1, ...o });
  const aharon = (x, o = {}) => E.person('aharon', x, G, { H: 96, facing: 1, ...o });
  const egy = (x, o = {}) => E.person('egyptian', x, G, { H: 84, facing: -1, ...o });
  const nile = (k, t, x0 = 820, x1 = 1940) => E.bloodSea(x0, x1, WY, 1100, k, { seed: 7001 }) + E.reeds(x0, x0 + 300, WY + 8, t, { seed: 7003 });
  const strike = (x, p, t, ang = 40) => { // Aharon raises the staff and strikes
    const up = p < 0.3;
    const f = aharon(x, { arms: up ? { l: [12, 4], r: [150, -40] } : { l: [12, 4], r: [70, 30] } });
    return f.svg + E.staff(f.hands.r, up ? -20 : ang);
  };
  const court = (s = '') => E.ground(W, G, { seed: 701 }) + E.palace(1560, G) + E.throne(1700, G) + s;

  const S = {};
  S[1] = (p, t) => { // Aharon strikes the Nile; it turns to blood, fish die
    const k = ease(seg(p, 0.3, 0.7));
    let s = E.ground(W, G, { seed: 702 }) + nile(k, t);
    s += moshe(360).svg + strike(600, p, t);
    for (let i = 0; i < 4; i++) s += k > 0.6 ? `<g transform="rotate(180 ${1100 + i * 200} ${WY + 40})">${E.fish(1100 + i * 200, WY + 40, 0.8, 0)}</g>` : E.fish(1100 + i * 200, WY + 120 + (i % 2) * 60, 0.8, t);
    return s;
  };
  S[2] = (p, t) => { // the Nile is the heart of Egypt: they drink and water the fields
    let s = E.ground(W, G, { seed: 703 }) + nile(0, t, 1100) + E.palm(300, G, 220, { seed: 7031 }) + E.palm(520, G, 180, { seed: 7033 });
    s += E.vine(760, G, 1) + egy(960, { facing: 1, expr: 'joy' }).svg + E.jar(1040, G, 0.8);
    return s;
  };
  S[3] = (p, t) => { // Pharaoh rises early and goes to the Nile alone; he claims to be a god
    let s = E.ground(W, G, { seed: 704 }) + nile(0, t, 1200);
    s += `<rect width="${W}" height="1080" fill="${T.goldSoft}" opacity="0.18"/>` + `<circle cx="240" cy="240" r="60" fill="${T.goldSoft}"/>`;
    s += pharaoh(lerp(500, 1000, ease(seg(p, 0, 0.8))), { facing: 1, expr: 'firm', ...walkLegs(t, p < 0.8) }).svg;
    return s;
  };
  S[4] = (p, t) => { // Moshe waits on the bank with the staff and warns
    let s = E.ground(W, G, { seed: 705 }) + nile(0, t, 1250);
    const f = moshe(560, { arms: { l: [12, 4], r: [60, -40] } });
    s += f.svg + E.staff(f.hands.r, -6) + pharaoh(1060, { expr: p > 0.5 ? 'firm' : 'neutral' }).svg;
    if (p > 0.55) s += E.bubble(820, 300, 220, 130, E.drop(800, 300, 1.4, E.BLOOD) + E.drop(850, 310, 1, E.BLOOD));
    return s;
  };
  S[5] = (p, t) => { // Aharon strikes, not Moshe: the Nile once protected baby Moshe
    let s = E.ground(W, G, { seed: 706 }) + nile(0, t);
    s += moshe(420, { arms: { l: [12, 4], r: [100, 10] } }).svg + strike(620, 0.1, t);
    if (p > 0.35) s += E.bubble(1250, 300, 320, 180, E.sea(1110, 1390, 330, 380, { seed: 7061 }) + E.basket(1250, 330, 0.7, { baby: true, t }));
    return s;
  };
  S[6] = (p, t) => { // blood everywhere: rivers, canals, ponds, jars in the houses
    let s = E.ground(W, G, { seed: 707 }) + E.house(420, G) + E.house(1500, G, 300, 220);
    s += E.bloodSea(700, 1200, WY, 1100, 1, { seed: 7071 });
    for (let i = 0; i < 4; i++) s += E.jar(220 + i * 110 + (i > 1 ? 1100 : 0), G, 0.9, p > 0.2 + i * 0.12);
    s += egy(1000, { facing: -1, expr: 'worry', arms: { l: [35, 10], r: [35, 10] } }).svg;
    return s;
  };
  S[7] = (p, t) => { // the magicians imitate; Pharaoh goes home; Egyptians dig for water
    let s = E.ground(W, G, { seed: 708 }) + nile(1, t, 1200);
    if (p < 0.4) s += E.person('magician', 900, G, { H: 84, facing: 1, arms: { l: [35, 10], r: [35, 10] } }).svg + pharaoh(500, { facing: -1 }).svg;
    else {
      for (let i = 0; i < 3; i++) { const dig = Math.sin(t * 5 + i) * 10; s += egy(360 + i * 260, { facing: 1, expr: 'sad', tilt: 20 + dig, arms: { l: [35, 10], r: [35, 10] }, seed: 201 + i * 5 }).svg + E.sand(440 + i * 260, G, 120, 0.8); }
    }
    return s;
  };
  S[8] = (p, t) => court(pharaoh(1700, { expr: 'firm' }).svg + moshe(560, { arms: { l: [12, 4], r: [100, -20] } }).svg + aharon(380).svg +
    (p > 0.45 ? E.bubble(1000, 300, 300, 160, E.frogs(900, 1100, 340, 370, 4, t, { s: 0.6 })) : ''));
  S[9] = (p, t) => { // frogs come up and cover Egypt; the midrash: one frog, struck, swarms
    let s = E.ground(W, G, { seed: 709 }) + E.sea(1200, 1940, WY, 1100, { seed: 7091 });
    if (p < 0.5) {
      s += E.frog(900, G, 1.6, t) + egy(700, { facing: 1, expr: 'firm', arms: { l: [12, 4], r: [150, -50 + Math.sin(t * 6) * 20] } }).svg;
      s += E.frogs(950, 1150, G - 10, G, Math.round(lerp(1, 8, seg(p, 0.1, 0.5))), t, { seed: 7093 });
    } else s += E.frogs(60, 1200, G - 30, G + 10, Math.round(lerp(10, 40, seg(p, 0.5, 1))), t, { seed: 7095 }) + egy(700, { facing: 1, expr: 'wonder' }).svg;
    return s;
  };
  S[10] = (p, t) => court(pharaoh(1700, { expr: 'worry', arms: { l: [35, 10], r: [35, 10] } }).svg + moshe(560).svg + aharon(380).svg +
    E.frogs(300, 1800, G - 10, G + 6, 18, t, { seed: 7101, s: 0.8 }) + (p > 0.6 ? E.sparkle(900, 300, 18) : ''));
  S[11] = (p, t) => { // the frogs die; heaps; the land stinks; only the Nile keeps them
    let s = E.ground(W, G, { seed: 711 }) + E.sea(1400, 1940, WY, 1100, { seed: 7111 }) + E.frogs(1450, 1900, WY + 40, WY + 200, 6, t, { seed: 7113 });
    const k = ease(seg(p, 0.2, 0.7));
    s += E.heap(420, G, 260 * (0.4 + k), 120 * (0.4 + k), '#6F8A4D', 7115) + E.heap(900, G, 220 * (0.4 + k), 100 * (0.4 + k), '#6F8A4D', 7117);
    s += egy(1180, { facing: -1, expr: 'sad', arms: { l: [100, -60], r: [12, 4] } }).svg;
    if (p > 0.5) for (let i = 0; i < 4; i++) s += E.line([[380 + i * 160, G - 200], [395 + i * 160, G - 240], [380 + i * 160, G - 280]], { w: 4, color: T.oliveDark, seed: 7120 + i });
    return s;
  };
  S[12] = (p, t) => court(pharaoh(1700, { expr: p > 0.4 ? 'firm' : 'joy' }).svg + moshe(560).svg + aharon(380).svg +
    (p > 0.4 ? E.heart(1700, 330, 24) : ''));
  S[13] = (p, t) => { // the third plague: Aharon strikes the dust (the dust once hid the Egyptian)
    let s = E.ground(W, G, { seed: 713 });
    s += moshe(420).svg + strike(620, p, t, 70);
    if (p > 0.3) s += E.lice(560, 1100, G - 60, G, Math.round(lerp(10, 120, seg(p, 0.3, 1))), t);
    if (p < 0.35) s += E.bubble(1260, 300, 300, 160, E.sand(1260, 360, 200, 1));
    return s;
  };
  S[14] = (p, t) => { // all the dust becomes lice: on people and animals
    let s = E.ground(W, G, { seed: 714 }) + E.house(1600, G, 300, 220);
    for (let i = 0; i < 3; i++) s += egy(400 + i * 260, { facing: 1, expr: 'worry', tilt: Math.sin(t * 6 + i) * 6, arms: { l: [35, 10], r: [35, 10] }, seed: 201 + i * 5 }).svg;
    s += E.donkey(1250, G, 0.9);
    s += E.lice(250, 1500, 300, G, 260, t);
    return s;
  };
  S[15] = (p, t) => court(pharaoh(1700, { expr: 'firm', arms: { l: [12, 4], r: [12, 4] } }).svg +
    [0, 1, 2].map((i) => E.person('magician', 1000 + i * 130, G, { H: 84, facing: 1, expr: p > 0.4 ? 'wonder' : 'worry', seed: 511 + i * 7, arms: p > 0.4 && i === 1 ? { l: [12, 4], r: [160, -60] } : { l: [12, 4], r: [12, 4] } }).svg).join('') +
    E.lice(900, 1450, G - 80, G, 50, t) + (p > 0.45 ? P.light(1130, 0.5, 'vb') : ''));
  S[16] = (p, t) => { // three plagues — and the plagues are only beginning
    let s = E.ground(W, G, { seed: 716 });
    s += E.drop(500, 380, 2.6, E.BLOOD) + E.frog(800, 420, 2.2, t) + E.lice(1050, 1200, 340, 440, 40, t);
    for (let i = 0; i < 3; i++) s += E.line([[440 + i * 330, 520], [600 + i * 330, 520]], { w: 4, color: T.grey, seed: 7160 + i });
    return s;
  };
  S[17] = P.cta;

  P.make(S);
})(typeof window !== 'undefined' ? window : globalThis);
