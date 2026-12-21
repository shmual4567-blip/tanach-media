// Episode shemot-5787-a: the slavery, the midwives, the decree, baby Moshe in the basket, Pharaoh's daughter.
// Moshe, his mother, Miriam and Pharaoh's daughter are faceless; Pharaoh, Egyptians and taskmasters have faces.
(function (g) {
  const E = g.Engine, T = E.T, P = g.Episode;
  const { W, G, ease, seg, lerp, walkLegs } = P;
  const WY = G + 40; // river surface (below the bank line)
  const river = (t, x0 = -20, x1 = 1100) => E.sea(x0, x1, WY, 1100, { seed: 5001 }) + E.reeds(x0 + 40, x1 - 40, WY + 8, t, { seed: 5003 });
  const pharaoh = (x, o = {}) => E.person('pharaoh', x, G, { H: 96, facing: -1, ...o });
  const mother = (x, o = {}) => E.person('mother', x, G, { H: 92, facing: 1, ...o });
  const miriam = (x, o = {}) => E.person('miriam', x, G, { H: 70, facing: 1, ...o });
  const batya = (x, o = {}) => E.person('batya', x, G, { H: 92, facing: -1, ...o });

  const S = {};
  S[1] = (p, t) => { // the basket among the reeds; his sister watches from afar
    let s = E.ground(W, G, { seed: 501 }) + river(t, -20, 1250);
    s += E.basket(620, WY + 14, 1.7, { baby: true, t });
    s += E.reeds(520, 760, WY + 10, t, { seed: 5011, h: 190 });
    s += miriam(1560, { facing: -1, tilt: 4, ...walkLegs(t, false) }).svg;
    return s;
  };
  S[2] = (p, t) => { // "let's go back": the paper turns, a family walks down to Egypt
    let s = E.ground(W, G, { seed: 502 }) + E.pyramid(1500, G, 320) + E.palm(1780, G, 210, { seed: 503 });
    const x = lerp(-200, 800, ease(p));
    s += E.crowd({ x0: x - 400, x1: x, G, n: 6, H: 50, facing: 1, walk: t, faceless: true });
    return s;
  };
  S[3] = (p, t) => { // seventy souls become a great nation
    let s = E.ground(W, G, { seed: 504 }) + E.pyramid(1650, G, 260);
    const n = Math.round(lerp(3, 14, ease(seg(p, 0.3, 0.95))));
    s += E.crowd({ x0: 200, x1: 200 + n * 90, G, n, H: 48, facing: 1, t, expr: 'joy' });
    for (let i = 0; i < 6; i++) if (p > 0.55 + i * 0.05) s += E.baby(260 + i * 140, G - 160 - (i % 2) * 30, 0.8);
    return s;
  };
  S[4] = (p, t) => { // a new king; he plans against them
    let s = E.ground(W, G, { seed: 505 }) + E.palace(960, G) + E.throne(1240, G);
    s += pharaoh(1240, { expr: p < 0.4 ? 'neutral' : 'thinking', arms: p > 0.4 ? { l: [12, 4], r: [110, -10] } : { l: [12, 4], r: [12, 4] } }).svg;
    s += E.crowd({ x0: 380, x1: 900, G, n: 5, rows: 1, H: 60, facing: 1, expr: 'neutral', faceless: false });
    if (p > 0.55) s += E.bubble(1420, 300, 260, 150, E.crowd({ x0: 1330, x1: 1500, G: 340, n: 4, rows: 1, H: 14, facing: -1 }) + E.line([[1320, 250], [1520, 350]], { w: 6, color: T.terracotta, seed: 5041 }));
    return s;
  };
  S[5] = (p, t) => { // forced labor: building Pitom and Ramses, bricks and mud
    let s = E.ground(W, G, { seed: 506 }) + E.city(1320, G, 640, { scaffold: true });
    s += E.bricks(760, G, Math.round(lerp(4, 18, p)), 1);
    for (let i = 0; i < 3; i++) {
      const x = 260 + i * 170, k = Math.sin(t * 3 + i);
      s += E.person('hebrew', x, G, { H: 70, facing: 1, expr: 'sad', tilt: 10 + k * 4, arms: { l: [40, 40], r: [40, 40] }, seed: 481 + i * 9 }).svg;
    }
    s += E.person('taskmaster', 1080, G, { H: 84, facing: -1, expr: 'firm', arms: { l: [12, 4], r: [130 + Math.sin(t * 4) * 10, -20] } }).svg;
    return s;
  };
  S[6] = (p, t) => { // the more they oppress, the more they grow; thorns in Egypt's eyes
    let s = E.ground(W, G, { seed: 507 });
    const n = Math.round(lerp(5, 13, ease(p)));
    s += E.crowd({ x0: 200, x1: 200 + n * 80, G, n, H: 50, facing: 1, t, expr: 'neutral' });
    for (let i = 0; i < 3; i++) s += E.person('egyptian', 1500 + i * 120, G, { H: 80, facing: -1, expr: p > 0.6 ? 'firm' : 'worry', seed: 201 + i * 5 }).svg;
    if (p > 0.65) for (let i = 0; i < 5; i++) s += E.line([[1420 + i * 60, 260], [1440 + i * 60, 230], [1460 + i * 60, 262]], { w: 5, color: T.oliveDark, seed: 5071 + i });
    return s;
  };
  S[7] = (p, t) => { // Pharaoh summons the two midwives
    let s = E.ground(W, G, { seed: 508 }) + E.palace(1100, G) + E.throne(1360, G);
    s += pharaoh(1360, { arms: { l: [12, 4], r: [110, -10] }, expr: 'firm' }).svg;
    s += mother(520, { tilt: 4 }).svg + miriam(680, { H: 76 }).svg;
    if (p > 0.6) s += E.glow(300, 200, 160, 'starsA', 0.4) + P.stars(14, ease(seg(p, 0.6, 0.8)), 13);
    return s;
  };
  S[8] = (p, t) => { // the midwives save the babies; water and food
    let s = E.ground(W, G, { seed: 509 }) + E.tent(1450, G, 380, { detail: 2 });
    s += mother(620, { arms: { l: [35, 20], r: [35, 20] } }).svg + miriam(820, { arms: { l: [35, 15], r: [35, 15] } }).svg;
    s += E.baby(700, G - 250, 1) + E.baby(890, G - 210, 0.9);
    if (p > 0.6) s += P.light(760, ease(seg(p, 0.6, 0.85)), 'mid');
    return s;
  };
  S[9] = (p, t) => { // the decree: every boy to the river
    let s = E.ground(W, G, { seed: 510 }) + river(t, 900, 1940);
    s += pharaoh(520, { facing: 1, expr: 'firm', arms: { l: [12, 4], r: [120, -30] } }).svg;
    s += E.crowd({ x0: 120, x1: 380, G, n: 3, rows: 1, H: 50, facing: 1, expr: 'worry' });
    return s;
  };
  S[10] = (p, t) => { // a man from Levi returns to his wife
    let s = E.ground(W, G, { seed: 511 }) + E.tent(1300, G, 360, { detail: 2 });
    const x = lerp(420, 860, ease(seg(p, 0, 0.6)));
    s += E.person('hebrew', x, G, { H: 96, facing: 1, faceless: true, seed: 501, ...walkLegs(t, p < 0.6) }).svg;
    s += mother(1050, { facing: -1 }).svg;
    if (p > 0.7) s += E.heart(950, 380, 30);
    return s;
  };
  S[11] = (p, t) => { // a son is born; the house fills with light; hidden for three months
    let s = E.ground(W, G, { seed: 512 }) + E.night(W, 1080, 0.18) + E.tent(960, G, 620, { detail: 2 });
    s += E.glow(960, G - 160, lerp(80, 420, ease(seg(p, 0.05, 0.4))), 'birth', 0.9);
    s += E.baby(960, G - 70, 1.3);
    for (let i = 0; i < 3; i++) s += E.circle(1500 + i * 60, 220, 22, { fill: i < 1 + Math.floor(p * 3) ? T.goldSoft : 'none', w: 4, seed: 5121 + i });
    return s;
  };
  S[12] = (p, t) => { // the mother prepares the basket and sets it among the reeds
    let s = E.ground(W, G, { seed: 513 }) + river(t, 900, 1940);
    if (p < 0.5) {
      s += mother(560, { arms: { l: [35, 30], r: [35, 30] }, tilt: 8 }).svg + E.basket(760, G - 6, 1.1, { baby: p > 0.3, float: 0 });
      if (p < 0.3) s += E.line([[700, G - 60], [820, G - 40]], { w: 10, color: '#2B2B2B', seed: 5131, opacity: 0.8 });
    } else {
      const k = ease(seg(p, 0.5, 0.9));
      s += mother(lerp(760, 880, k), { arms: { l: [40, 40], r: [40, 40] }, tilt: 12 }).svg;
      s += E.basket(lerp(980, 1180, k), lerp(G - 6, WY + 14, k), 1.1, { baby: true, t, float: k });
      s += E.reeds(1080, 1360, WY + 10, t, { seed: 5133, h: 190 });
    }
    return s;
  };
  S[13] = (p, t) => { // Pharaoh's daughter comes down to bathe; her arm stretches out to the basket
    let s = E.ground(W, G, { seed: 514 }) + river(t, -20, 1000);
    s += E.basket(640, WY + 14, 1.1, { baby: true, t }) + E.reeds(560, 780, WY + 10, t, { seed: 5141, h: 180 });
    const f = batya(1160, { arms: { l: [12, 4], r: [lerp(20, 95, ease(seg(p, 0.35, 0.6))), 10] } });
    s += f.svg;
    const k = ease(seg(p, 0.55, 0.9));
    if (k > 0) s += P.arm(f.hands.r, [lerp(f.hands.r[0], 700, k), lerp(f.hands.r[1], WY - 40, k)], E.CAST.batya.cloth, E.CAST.batya.skin);
    for (let i = 0; i < 2; i++) s += E.person('egyptian', 1450 + i * 130, G, { H: 74, facing: -1, seed: 213 + i * 7 }).svg;
    return s;
  };
  S[14] = (p, t) => { // she opens it: a crying baby; she feels pity
    let s = E.ground(W, G, { seed: 515 });
    s += E.basket(860, G - 2, 1.8, { baby: true, float: 0 });
    if (p > 0.2) for (let i = 0; i < 2; i++) s += E.drop(820 + i * 40, G - 120 + ((t * 40 + i * 15) % 30), 0.45, T.water);
    s += batya(1120, { tilt: 14, arms: { l: [35, 25], r: [35, 25] } }).svg;
    if (p > 0.6) s += E.heart(1180, 380, 26);
    return s;
  };
  S[15] = (p, t) => { // Miriam offers a Hebrew nurse and runs to bring the mother
    let s = E.ground(W, G, { seed: 516 });
    s += batya(1300, { arms: { l: [35, 30], r: [35, 30] } }).svg + E.baby(1240, G - 230, 1);
    if (p < 0.45) s += miriam(1000, { facing: 1, arms: { l: [12, 4], r: [100, -20] } }).svg;
    else { const k = ease(seg(p, 0.45, 0.8)); s += miriam(lerp(1000, 600, k), { facing: k < 1 ? -1 : 1, ...walkLegs(t * 1.6, k < 1, 26) }).svg + mother(lerp(380, 1010, ease(seg(p, 0.7, 1))), { ...walkLegs(t, p < 0.98) }).svg; }
    return s;
  };
  S[16] = (p, t) => { // the boy grows and is brought to Pharaoh's daughter; she names him Moshe
    let s = E.ground(W, G, { seed: 517 }) + E.palace(1200, G);
    const k = ease(seg(p, 0, 0.5));
    s += mother(lerp(500, 760, k), { ...walkLegs(t, k < 1) }).svg;
    s += E.person('mosheYoung', lerp(620, 900, k), G, { H: 62, facing: 1, ...walkLegs(t + 0.3, k < 1) }).svg;
    s += batya(1220, { arms: p > 0.55 ? { l: [40, 10], r: [40, 10] } : { l: [12, 4], r: [12, 4] } }).svg;
    if (p > 0.6) s += E.sea(1500, 1900, G + 40, 1100, { seed: 5161 }) + E.sparkle(1640, G - 30, 14, T.water);
    return s;
  };
  S[17] = (p, t) => { // the child Pharaoh feared grows up in Pharaoh's own house
    let s = E.ground(W, G, { seed: 518 }) + E.palace(960, G) + E.throne(1260, G);
    s += pharaoh(1260, { expr: 'neutral' }).svg + E.person('mosheYoung', 800, G, { H: 72, facing: 1 }).svg;
    s += P.light(800, ease(seg(p, 0.3, 0.7)) * 0.6, 'ml');
    return s;
  };
  S[18] = P.cta;

  P.make(S);
})(typeof window !== 'undefined' ? window : globalThis);
