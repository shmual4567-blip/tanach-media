// Episode bo-5787-b: the last warning, silver and gold, the new moon, the Passover lamb, blood on the doorposts, eating ready to go.
// Moshe and Aharon faceless; Pharaoh and Egyptians with faces; Israelites drawn as small regular people. God only as gold light.
(function (g) {
  const E = g.Engine, T = E.T, P = g.Episode;
  const { W, G, ease, seg, lerp, walkLegs } = P;
  const pharaoh = (x, o = {}) => E.person('pharaoh', x, G, { H: 96, facing: -1, ...o });
  const moshe = (x, o = {}) => E.person('moshe', x, G, { H: 96, facing: 1, ...o });
  const aharon = (x, o = {}) => E.person('aharon', x, G, { H: 96, facing: 1, ...o });
  const heb = (x, o = {}) => E.person('hebrew', x, G, { H: 86, facing: 1, ...o });
  const court = (s = '') => E.ground(W, G, { seed: 1101 }) + E.palace(1560, G) + E.throne(1700, G) + s;
  const night = (op = 0.55) => E.night(W, 1080, op) + `<circle cx="1650" cy="170" r="46" fill="#F4EFD8" opacity="0.9"/>`;
  // a man paints the doorway with hyssop; k = how much is painted
  const paint = (x, k, t, o = {}) => {
    let s = E.doorway(x, G, { blood: k, window: true, lit: o.lit });
    const hx = x - 200, f = heb(hx, { facing: 1, arms: { l: [12, 4], r: [k < 0.33 ? 150 : 120, -40] } });
    s += f.svg + E.hyssop(f.hands.r[0] + 10, f.hands.r[1] + 10, 0.8);
    s += E.shape([[hx - 40, G], [hx - 50, G - 40], [hx - 10, G - 40], [hx - 20, G]], { fill: T.grey, w: 3, seed: 11021 }); // the basin
    return s;
  };

  const S = {};
  S[1] = (p, t) => E.ground(W, G, { seed: 1102 }) + night(0.45) + paint(900, ease(seg(p, 0.1, 0.9)), t) + paint(1600, 1, t, { lit: true });
  S[2] = (p, t) => { // why blood on the door? going back
    let s = E.ground(W, G, { seed: 1103 }) + E.doorway(960, G, { blood: 1 });
    s += `<text x="960" y="330" font-family="Heebo" font-weight="800" font-size="160" fill="${T.deepBlue}" text-anchor="middle" opacity="${ease(seg(p, 0.2, 0.5)).toFixed(2)}">?</text>`;
    return s;
  };
  S[3] = (p, t) => { // God: one more plague; then he himself will drive you out
    let s = E.ground(W, G, { seed: 1104 }) + P.light(800, 0.7, 'bc');
    s += moshe(800, { tilt: 5 }).svg;
    if (p > 0.4) s += E.bubble(1300, 300, 320, 170, E.pyramid(1220, 360, 60) + E.crowd({ x0: 1280, x1: 1420, G: 360, n: 4, rows: 1, H: 14, facing: 1, walk: t }));
    return s;
  };
  S[4] = (p, t) => { // ask for silver and gold; the Egyptians give
    let s = E.ground(W, G, { seed: 1105 }) + E.house(1500, G, 320, 220);
    s += heb(700, { arms: { l: [12, 4], r: [80, -10] }, expr: 'joy' }).svg + E.person('mother', 560, G, { H: 86, facing: 1 }).svg;
    s += E.person('egyptian', 1060, G, { H: 86, facing: -1, expr: 'joy', arms: { l: [12, 4], r: [80, -10] } }).svg;
    const k = ease(seg(p, 0.3, 0.8));
    s += E.vessel(lerp(1000, 820, k), G - 150, 1, true, 11051) + E.vessel(lerp(1040, 860, k), G - 120, 0.9, false, 11053);
    if (p > 0.6) s += P.light(960, 0.35, 'bd');
    return s;
  };
  S[5] = (p, t) => court(pharaoh(1700, { expr: 'firm' }).svg + moshe(560, { arms: { l: [12, 4], r: [100, -20] } }).svg +
    (p > 0.35 ? E.bubble(1000, 290, 340, 170, `<rect x="830" y="215" width="340" height="150" fill="${T.night}" rx="20"/>` + E.moon(1050, 260, 24, 0.5) + E.millstone(930, 350, 0.6)) : ''));
  S[6] = (p, t) => { // a great cry in Egypt; but among Israel not even a dog barks
    let s = E.ground(W, G, { seed: 1106 }) + night(0.5);
    s += E.house(400, G, 300, 220) + E.house(760, G, 260, 200);
    s += E.line([[960, G], [960, 200]], { w: 4, color: T.grey, seed: 11061 });
    s += E.lightPool(1450, G - 120, 320, 0.8) + E.doorway(1450, G, { blood: 1, window: true, lit: true });
    s += E.wolf(1720, G, 0.6, { facing: -1 }).replace(new RegExp(T.grey, 'g'), '#C2A47A');
    return s;
  };
  S[7] = (p, t) => { // your servants will bow and say go; Moshe leaves, very angry
    let s = court(pharaoh(1700, { expr: 'firm' }).svg);
    const k = ease(seg(p, 0.4, 1));
    s += moshe(lerp(700, 200, k), { facing: k > 0 ? -1 : 1, tilt: k > 0 ? 6 : 0, ...walkLegs(t * 1.4, k > 0 && k < 1) }).svg;
    if (p < 0.45) s += E.bubble(1000, 290, 300, 160, E.crowd({ x0: 900, x1: 1100, G: 350, n: 3, rows: 1, H: 14, facing: -1, arms: { l: [150, 10], r: [150, 10] } }));
    return s;
  };
  S[8] = (p, t) => { // God shows Moshe the new moon: this month is the first
    let s = E.ground(W, G, { seed: 1107 }) + E.night(W, 1080, 0.6);
    s += E.moon(1300, 260, 70, 0.18) + P.stars(16, 1, 81);
    s += moshe(800, { arms: { l: [12, 4], r: [150, -60] } }).svg + aharon(620).svg;
    return s;
  };
  S[9] = (p, t) => { // on the tenth each family takes a lamb, checks it until the fourteenth
    let s = E.ground(W, G, { seed: 1108 }) + E.tent(1500, G, 360, { detail: 2 });
    s += heb(700, { arms: { l: [35, 10], r: [35, 10] } }).svg + E.person('officer', 560, G, { H: 60, facing: 1, expr: 'joy' }).svg;
    s += E.lamb(920, G, 1.1);
    if (p > 0.4) for (let i = 0; i < 5; i++) s += E.line([[1100 + i * 50, 300], [1100 + i * 50, 360]], { w: 6, color: i < Math.round(lerp(1, 5, seg(p, 0.4, 0.9))) ? T.deepBlue : '#D8D2C4', seed: 11081 + i });
    return s;
  };
  S[10] = (p, t) => { // blood on the posts; roasted meat with matzah and bitter herbs
    let s = E.ground(W, G, { seed: 1109 }) + night(0.35);
    s += E.doorway(400, G, { blood: 1, window: true, lit: true }) + E.table(1100, G, 520);
    s += E.flames(1500, G - 10, 70, t) + E.matzah(980, G - 140, 0.9) + E.matzah(1080, G - 146, 0.8, 9411) + E.herbs(1180, G - 112, 1);
    return s;
  };
  S[11] = (p, t) => { // eating ready to go: belt, shoes, staff in hand, quickly
    let s = E.ground(W, G, { seed: 1110 }) + night(0.35) + E.table(960, G, 560);
    s += E.matzah(900, G - 140, 0.8) + E.herbs(1010, G - 112, 0.9);
    for (let i = 0; i < 3; i++) { const f = heb(620 + i * 340 + (i === 1 ? 0 : 0), { facing: i === 2 ? -1 : 1, H: 84 - i * 10, seed: 481 + i * 9, arms: { l: [12, 4], r: [10, 6] } }); s += f.svg + E.staff(f.hands.r, 0, 190); }
    if (p > 0.5) s += E.lightPool(960, 300, 380, 0.5);
    return s;
  };
  S[12] = (p, t) => { // that night God passes through; the blood is a sign; He passes over
    let s = E.ground(W, G, { seed: 1111 }) + night(0.6);
    s += E.house(300, G, 260, 200) + E.doorway(760, G, { blood: 1, window: true, lit: true }) + E.house(1200, G, 260, 200) + E.doorway(1640, G, { blood: 1, window: true, lit: true });
    const x = lerp(100, 1800, ease(p));
    s += E.glow(x, 300, 260, 'pass', 0.8);
    return s;
  };
  S[13] = (p, t) => { // Moshe calls the elders: take from your own flock, or buy in the market
    let s = E.ground(W, G, { seed: 1112 });
    s += moshe(500, { arms: { l: [12, 4], r: [100, -20] } }).svg;
    s += E.crowd({ x0: 760, x1: 1180, G, n: 4, rows: 1, H: 70, facing: -1, expr: 'neutral' });
    s += E.flock(1300, 1800, G, 4, t);
    return s;
  };
  S[14] = (p, t) => E.ground(W, G, { seed: 1113 }) + night(0.45) + paint(900, ease(seg(p, 0, 0.7)), t) + (p > 0.75 ? E.doorway(900, G, { blood: 1, window: true, lit: true }) : '');
  S[15] = (p, t) => { // when your children ask; the people bow at the good news
    let s = E.ground(W, G, { seed: 1114 }) + E.tent(1550, G, 360, { detail: 2 });
    s += heb(760, { arms: { l: [12, 4], r: [80, -10] } }).svg + E.person('officer', 950, G, { H: 56, facing: -1, expr: 'wonder', arms: { l: [12, 4], r: [110, -40] } }).svg;
    if (p > 0.5) s += E.crowd({ x0: 120, x1: 520, G, n: 4, rows: 1, H: 56, facing: 1, expr: 'joy', arms: { l: [35, 10], r: [35, 10] } });
    return s;
  };
  S[16] = (p, t) => { // they go and do exactly as commanded
    let s = E.ground(W, G, { seed: 1115 }) + night(0.3);
    for (let i = 0; i < 4; i++) s += E.doorway(260 + i * 460, G, { blood: Math.min(1, Math.max(0, (p - i * 0.15) * 3)), window: true, lit: true, w: 300 });
    return s;
  };
  S[17] = (p, t) => { // everything ready; midnight is coming
    let s = E.ground(W, G, { seed: 1116 }) + night(lerp(0.45, 0.7, p)) + E.doorway(760, G, { blood: 1, window: true, lit: true }) + E.flames(1200, G - 10, 70, t) + E.lamb(1200, G - 90, 0.6);
    const a = -Math.PI / 2 + ease(p) * 0.5;
    s += E.circle(1600, 330, 110, { fill: T.clothWhite, w: 5, seed: 11171 }) + E.line([[1600, 330], [1600, 250]], { w: 6, seed: 11173 }) + E.line([[1600, 330], [1600 + Math.cos(a) * 90, 330 + Math.sin(a) * 90]], { w: 4, seed: 11175 });
    return s;
  };
  S[18] = P.cta;

  P.make(S);
})(typeof window !== 'undefined' ? window : globalThis);
