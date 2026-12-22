// Episode shemot-5787-b: Moshe sees his brothers' suffering, flees to Midian, the well, Tzipora, the burning bush, the signs.
// Moshe, Aharon, Yitro and Tzipora are faceless; Egyptians, shepherds and quarrelling Hebrews have faces. Hashem is never drawn:
// only the fire in the bush and gold light.
(function (g) {
  const E = g.Engine, T = E.T, P = g.Episode;
  const { W, G, ease, seg, lerp, walkLegs } = P;
  const moshe = (x, o = {}) => E.person('moshe', x, G, { H: 100, facing: 1, ...o });
  const BX = 1300; // the bush

  const S = {};
  S[1] = (p, t) => { // Moshe with the sheep sees a bush burning and not consumed
    let s = E.ground(W, G, { seed: 601 });
    s += E.burningBush(BX, G, t, ease(seg(p, 0.1, 0.35)), 1.2);
    s += E.flock(200, 560, G, 5, t, { s: 0.7 });
    s += moshe(780, { tilt: p > 0.5 ? -6 : 0, arms: p > 0.6 ? { l: [12, 4], r: [90, -10] } : { l: [12, 4], r: [12, 4] }, staff: true }).svg;
    return s;
  };
  S[2] = (p, t) => { // how did the prince get here? the palace fades into desert
    let s = E.ground(W, G, { seed: 602 });
    s += `<g opacity="${(1 - ease(seg(p, 0.3, 0.8))).toFixed(2)}">${E.palace(960, G)}</g>`;
    s += `<g opacity="${ease(seg(p, 0.3, 0.8)).toFixed(2)}">${E.palm(500, G, 200, { seed: 603 }) + E.flock(1200, 1600, G, 4, t, { s: 0.7 })}</g>`;
    return s;
  };
  S[3] = (p, t) => { // Moshe, grown, goes out and sees his brothers' burdens
    let s = E.ground(W, G, { seed: 604 }) + E.city(1450, G, 520, { scaffold: true }) + E.bricks(980, G, 12, 1);
    for (let i = 0; i < 3; i++) s += E.person('hebrew', 820 + i * 160, G, { H: 70, facing: -1, expr: 'sad', tilt: 12, arms: { l: [35, 10], r: [35, 10] }, seed: 481 + i * 9 }).svg;
    s += E.person('mosheYoung', lerp(260, 480, ease(seg(p, 0, 0.5))), G, { H: 98, facing: 1, ...walkLegs(t, p < 0.5), tilt: p > 0.6 ? 8 : 0 }).svg;
    if (p > 0.6) s += E.heart(560, 330, 24);
    return s;
  };
  S[4] = (p, t) => { // a taskmaster beats a Hebrew; Moshe looks this way and that, strikes, buries him in sand
    let s = E.ground(W, G, { seed: 605 }) + E.pyramid(1700, G, 260);
    const look = p > 0.25 && p < 0.5 ? (Math.sin(t * 5) > 0 ? 1 : -1) : 1;
    if (p < 0.55) {
      s += E.person('hebrew', 1180, G, { H: 80, facing: -1, expr: 'worry', tilt: 16, arms: { l: [35, 10], r: [35, 10] } }).svg;
      s += E.person('taskmaster', 1020, G, { H: 86, facing: 1, expr: 'firm', arms: { l: [12, 4], r: [150 + Math.sin(t * 8) * 20, -30] } }).svg;
    } else {
      s += E.person('hebrew', lerp(1180, 1500, ease(seg(p, 0.6, 0.9))), G, { H: 80, facing: 1, ...walkLegs(t, p < 0.9) }).svg;
      s += E.sand(1020, G, 220, ease(seg(p, 0.6, 0.85)));
    }
    s += E.person('mosheYoung', 700, G, { H: 98, facing: look, arms: p > 0.45 && p < 0.6 ? { l: [12, 4], r: [120, -30] } : { l: [12, 4], r: [12, 4] } }).svg;
    return s;
  };
  S[5] = (p, t) => { // two Hebrews quarrel; "who made you judge over us?"
    let s = E.ground(W, G, { seed: 606 });
    s += E.person('hebrew', 1080, G, { H: 84, facing: 1, expr: 'firm', arms: { l: [12, 4], r: [p < 0.4 ? 150 : 60, -20] }, seed: 487 }).svg;
    s += E.person('hebrew', 1260, G, { H: 80, facing: -1, expr: 'worry', seed: 499 }).svg;
    s += E.person('mosheYoung', 700, G, { H: 98, facing: 1, arms: p < 0.5 ? { l: [12, 4], r: [80, -10] } : { l: [28, 12], r: [28, 12] }, tilt: p > 0.7 ? -8 : 0 }).svg;
    return s;
  };
  S[6] = (p, t) => { // he flees to Midian and sits by a well
    let s = E.ground(W, G, { seed: 607 }) + E.palm(1650, G, 220, { seed: 608 });
    const k = ease(seg(p, 0, 0.6));
    s += E.well(1300, G);
    s += moshe(lerp(200, 1100, k), { ...walkLegs(t * 1.4, k < 1, 26), facing: 1 }).svg;
    return s;
  };
  S[7] = (p, t) => { // Yitro's daughters at the well; shepherds drive them off; Moshe rises and waters their sheep
    let s = E.ground(W, G, { seed: 609 }) + E.well(960, G) + E.trough(1220, G, 260, ease(seg(p, 0.6, 0.9)));
    s += E.flock(1420, 1800, G, 4, t, { s: 0.7, facing: -1 });
    for (let i = 0; i < 3; i++) s += E.person('tzipora', (p < 0.35 ? 1150 : 1500) + i * 70, G, { H: 72, facing: -1, seed: 461 + i * 11, expr: p < 0.35 ? 'neutral' : 'worry' }).svg;
    if (p > 0.15 && p < 0.65) for (let i = 0; i < 2; i++) s += E.person('egyptian', 600 + i * 120, G, { H: 84, facing: 1, expr: 'firm', seed: 221 + i * 9, arms: { l: [12, 4], r: [120, -10] } }).svg;
    s += moshe(p < 0.5 ? 300 : 860, { arms: p > 0.5 ? { l: [35, 10], r: [35, 10] } : { l: [12, 4], r: [12, 4] } }).svg;
    return s;
  };
  S[8] = (p, t) => { // home early; Yitro: invite him to eat; Moshe marries Tzipora
    let s = E.ground(W, G, { seed: 610 }) + E.tent(1450, G, 420, { detail: 2 });
    s += E.person('yitro', 1180, G, { H: 100, facing: -1, arms: p > 0.4 ? { l: [12, 4], r: [110, -20] } : { l: [12, 4], r: [12, 4] } }).svg;
    s += E.person('tzipora', 980, G, { H: 78, facing: 1 }).svg;
    if (p > 0.5) s += moshe(lerp(300, 760, ease(seg(p, 0.5, 0.85))), { ...walkLegs(t, p < 0.85) }).svg;
    if (p > 0.85) s += E.heart(870, 360, 26);
    return s;
  };
  S[9] = (p, t) => { // in Egypt they groan and cry out; the cry rises up
    let s = E.ground(W, G, { seed: 611 }) + E.city(1450, G, 520);
    s += E.crowd({ x0: 300, x1: 1000, G, n: 7, H: 52, facing: 1, expr: 'sad', arms: (i) => ({ l: [150, 10], r: [150, 10] }) });
    const k = ease(seg(p, 0.3, 0.9));
    for (let i = 0; i < 4; i++) s += E.line([[500 + i * 120, G - 260 - k * 120], [520 + i * 120, G - 320 - k * 220]], { w: 4, color: T.goldSoft, seed: 6111 + i, opacity: 0.8 });
    s += P.light(700, ease(seg(p, 0.6, 0.95)), 'cry');
    return s;
  };
  S[10] = (p, t) => { // Moshe leads Yitro's flock far into the wilderness, to Horev
    let s = E.ground(W, G, { seed: 612 });
    s += E.mountain(1500, G, 620, 400);
    const off = lerp(0, 300, ease(p));
    s += E.flock(200 + off, 620 + off, G, 5, t, { s: 0.7, walk: true });
    s += moshe(700 + off, { ...walkLegs(t, true) }).svg;
    return s;
  };
  S[11] = (p, t) => { // at the bush: "Moshe, Moshe" — "Here I am"; he takes off his shoes
    let s = E.ground(W, G, { seed: 613 }) + E.burningBush(BX, G, t, 1, 1.2);
    s += moshe(820, { tilt: p > 0.6 ? 14 : 0, arms: p > 0.6 ? { l: [28, 12], r: [28, 12] } : { l: [12, 4], r: [12, 4] } }).svg;
    if (p > 0.65) s += E.shape([[640, G - 8], [700, G - 8], [700, G], [640, G]], { fill: T.wood, w: 3, seed: 6131 }) + E.shape([[600, G - 8], [636, G - 8], [636, G], [600, G]], { fill: T.wood, w: 3, seed: 6133 });
    return s;
  };
  S[12] = (p, t) => { // "I have seen the suffering of My people" — Moshe hides his face; a vision of a good land
    let s = E.ground(W, G, { seed: 614 }) + E.burningBush(BX, G, t, 1, 1.2);
    s += moshe(820, { tilt: 10, arms: { l: [35, 10], r: [35, 10] } }).svg;
    const k = ease(seg(p, 0.55, 0.9));
    if (k > 0) s += `<g opacity="${k.toFixed(2)}">${E.bubble(420, 300, 420, 220, E.vine(330, 380, 0.45) + E.oliveTree(480, 380, 0.45) + E.drop(560, 260, 0.8, T.clothWhite) + E.drop(600, 280, 0.8, T.gold))}</g>`;
    return s;
  };
  S[13] = (p, t) => { // "Who am I?" — "I will be with you"; the mountain
    let s = E.ground(W, G, { seed: 615 }) + E.mountain(1720, G, 520, 420) + E.burningBush(BX, G, t, 1, 1.2);
    s += moshe(820, { arms: p < 0.4 ? { l: [35, 10], r: [35, 10] } : { l: [12, 4], r: [12, 4] } }).svg;
    s += P.light(1700, ease(seg(p, 0.5, 0.85)) * 0.7, 'mtn');
    return s;
  };
  S[14] = (p, t) => { // the staff becomes a snake; Moshe flees; he grabs its tail and it is a staff again
    let s = E.ground(W, G, { seed: 616 }) + E.burningBush(BX + 200, G, t, 0.8, 1.1);
    const f = moshe(p > 0.3 && p < 0.55 ? 560 : 760, { arms: { l: [12, 4], r: [p < 0.2 || p > 0.75 ? 60 : 12, 10] }, ...walkLegs(t * 2, p > 0.3 && p < 0.55) });
    s += f.svg;
    if (p < 0.2 || p > 0.75) s += E.staff(f.hands.r, 10);
    else s += E.snake(980, G, 1.2, t);
    return s;
  };
  S[15] = (p, t) => { // the hand white as snow, then healed; water turning to blood
    let s = E.ground(W, G, { seed: 617 }) + E.burningBush(BX + 200, G, t, 0.8, 1.1);
    const f = moshe(760, { arms: { l: [12, 4], r: [p < 0.15 ? 40 : 120, -30] } });
    s += f.svg;
    const white = p > 0.15 && p < 0.45;
    if (p >= 0.15 && p < 0.7) s += E.handGlow(f.hands.r[0], f.hands.r[1], white, 1.3);
    if (p > 0.7) { const k = ease(seg(p, 0.7, 0.95)); s += E.shape([[960, G], [1060, G - 8], [1160, G]], { fill: k > 0.5 ? '#B23A32' : T.water, w: 4, seed: 6171 }); }
    return s;
  };
  S[16] = (p, t) => { // seven days; "I am not a man of words" — "Who gives man a mouth?"
    let s = E.ground(W, G, { seed: 618 }) + E.burningBush(BX, G, t, 1, 1.2);
    s += moshe(820, { tilt: 6, arms: { l: [28, 12], r: [28, 12] } }).svg;
    for (let i = 0; i < 7; i++) s += E.circle(300 + i * 44, 220, 14, { fill: i < 1 + Math.floor(p * 7) ? T.goldSoft : 'none', w: 3.5, seed: 6181 + i });
    return s;
  };
  S[17] = (p, t) => { // Aharon, the older brother, is already coming out to meet him, glad at heart; take the staff
    let s = E.ground(W, G, { seed: 619 }) + E.burningBush(1500, G, t, 0.8, 1.1);
    const f = moshe(1100, { facing: -1, arms: { l: [12, 4], r: [40, 10] } });
    s += f.svg + E.staff(f.hands.r, -6);
    s += E.person('aharon', lerp(-100, 520, ease(seg(p, 0.2, 0.8))), G, { H: 104, facing: 1, ...walkLegs(t, p > 0.2 && p < 0.8) }).svg;
    if (p > 0.75) s += E.heart(620, 330, 28);
    return s;
  };
  S[18] = P.cta;

  P.make(S);
})(typeof window !== 'undefined' ? window : globalThis);
