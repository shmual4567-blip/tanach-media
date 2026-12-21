// Episode vayechi-5787-b: Jacob's blessings to his sons. One visual track, no on-screen text.
// Jacob and the twelve sons are faceless (Avot / tribes). Each blessing is shown by its emblem from the verse or Rashi.
(function (g) {
  const E = g.Engine, T = E.T, P = g.Episode;
  const { W, G, ease, seg, lerp, walkLegs } = P;
  const C = E.CAST;
  const son = (x, o = {}) => E.figure({ kind: 'robe', faceless: true, x, ground: G, H: 92, facing: o.facing ?? -1, head: 'cloth', headColor: o.hc ?? T.olive, band: T.wood, cloth: o.c ?? T.sand, cloth2: o.c2 ?? T.olive, belt: T.wood, beard: o.beard ?? '#5A4130', skin: T.skin2, detail: 2, seed: o.seed ?? 401, ...o });
  const bedJ = () => E.inBed('yaakov', 380, G, { arms: { l: [12, 4], r: [70, 25] } }).svg;
  const emblemStage = (x, inner, k) => k > 0 ? `<g opacity="${k.toFixed(2)}" transform="translate(${x} ${G}) scale(${(0.9 + 0.1 * k).toFixed(3)}) translate(${-x} ${-G})">${inner}</g>` : '';
  const pose = (son1, emb, p) => bedJ() + son1 + emblemStage(1400, emb, ease(seg(p, 0.12, 0.3)));

  const S = {};
  S[1] = (p, t) => { // the sons gather; the light of prophecy fades
    let s = E.ground(W, G, { seed: 81 }) + P.light(380, 1 - ease(seg(p, 0.45, 0.65)), 'hs1') + bedJ();
    const k = ease(seg(p, 0, 0.4));
    s += E.brothers(lerp(1700, 760, k), lerp(2300, 1500, k), G, { n: 6, H: 58, facing: -1, t, walk: k < 1 ? t : null });
    return s;
  };
  S[2] = (p, t) => { // Reuben: rushing water
    let water = ''; for (let i = 0; i < 5; i++) { const x0 = 1150 + ((t * 260 + i * 120) % 600); water += E.line([[x0, G - 60 - i * 18], [x0 + 80, G - 50 - i * 18], [x0 + 160, G - 62 - i * 18]], { w: 8, color: T.waterDark, seed: 4100 + i }); }
    return pose(son(900, { c: T.clothBlue, c2: T.deepBlue, hc: T.clothBlue, seed: 411 }).svg, water, p);
  };
  S[3] = (p, t) => { // Simeon and Levi: together, then scattered apart
    const k = ease(seg(p, 0.55, 0.85));
    let s = bedJ() + son(lerp(1000, 760, k), { c: T.terracotta, c2: T.sand, hc: T.sand, seed: 421 }).svg + son(lerp(1090, 1650, k), { c: T.olive, c2: T.clothWhite, hc: T.clothWhite, seed: 431 }).svg;
    if (p < 0.5) s += E.line([[960, G - 330], [1130, G - 330]], { w: 6, color: T.terracotta, seed: 4301 });
    return s;
  };
  S[4] = (p, t) => { // Judah steps back, then Jacob turns to him warmly
    const back = ease(seg(p, 0.1, 0.35)), warm = ease(seg(p, 0.5, 0.65));
    let s = P.light(900, 0.6 * warm, 'w4') + bedJ() + son(lerp(900, 1050, back), { c: T.clothWhite, c2: T.gold, hc: T.gold, seed: 441, tilt: -6 * back }).svg;
    if (warm > 0) s += `<g transform="translate(720 360) scale(${warm.toFixed(3)})">${E.heart(0, 0, 34)}</g>`;
    return s;
  };
  S[5] = (p, t) => { // a lion cub grows into a lion; a crown
    const k = 0.45 + 0.55 * ease(seg(p, 0.15, 0.6));
    let s = E.ground(W, G, { seed: 82 }) + E.lion(900, G, 1.7 * k);
    const c = ease(seg(p, 0.65, 0.8)); if (c > 0) s += `<g opacity="${c.toFixed(2)}">${E.crown(1040, G - 380, 1.8)}</g>`;
    return s;
  };
  S[6] = (p, t) => { // vines full of grapes, a donkey tied to one vine
    let s = E.ground(W, G, { seed: 83 }) + E.vine(700, G, 1.1) + E.vine(1000, G, 0.9) + E.vine(1300, G, 1);
    s += E.donkey(lerp(1750, 1560, ease(seg(p, 0.2, 0.5))), G, 1.2, { facing: -1, load: (x, y, k) => p > 0.6 ? E.circle(x, y - 20, 30, { fill: '#7B4E8C', w: 4, seed: 4601 }) + E.circle(x + 40, y - 16, 26, { fill: '#7B4E8C', w: 4, seed: 4602 }) : '' });
    s += E.line([[1395, G - 150], [1320, G - 200]], { w: 3, seed: 4603 });
    return s;
  };
  S[7] = (p, t) => { // Zebulun: the harbor and ships
    let s = E.sea(-20, W + 20, G - 40, 1200, { seed: 471 }) + E.shape([[1300, G - 40], [W + 20, G - 40], [W + 20, 1200], [1300, 1200]], { fill: T.sand, w: 5, seed: 472 });
    s += E.ship(lerp(300, 700, ease(p)), G - 40, 1, t) + E.ship(1000, G - 40, 0.7, t + 1);
    s += son(1550, { c: T.clothBlue, c2: T.sand, hc: T.sand, seed: 451, ground: G - 40 }).svg;
    return s;
  };
  S[8] = (p, t) => { // Issachar: a strong donkey carrying the Torah
    let s = E.ground(W, G, { seed: 84 });
    s += E.donkey(lerp(600, 900, ease(seg(p, 0, 0.5))), G, 1.7, { load: (x, y, k) => E.scroll(x, y - 40 * k, 0.8) });
    const k = ease(seg(p, 0.6, 0.75)); if (k > 0) s += `<g opacity="${k.toFixed(2)}">${E.brothers(1300, 1800, G, { n: 5, H: 48, facing: -1, t })}</g>`;
    return s;
  };
  S[9] = (p, t) => { // Dan: a snake bites the horse's heel, the rider falls back
    let s = E.ground(W, G, { seed: 85 });
    const run = p < 0.55, cx = lerp(1700, 1150, ease(seg(p, 0, 0.55)));
    if (run) s += E.rider(cx, G, { k: 0.8, seed: 491 });
    else s += `<g transform="translate(${cx + 230} ${G - 20}) rotate(-80)">${E.figure({ kind: 'robe', x: 0, ground: 0, H: 60, facing: 1, expr: 'wonder', head: 'cloth', cloth: T.sand, cloth2: T.terracotta, skin: T.skin3, detail: 2, seed: 492 }).svg}</g>`;
    s += E.chariot(cx, G, { k: 0.8, t, run: run ? 1 : 0, slip: p > 0.55 ? 1 : 0 });
    s += E.snake(lerp(500, 820, ease(seg(p, 0.1, 0.55))), G, 1, t);
    if (p > 0.6) s += E.sparkle(1000, G - 30, 16, T.terracotta);
    return s;
  };
  S[10] = (p, t) => { // Asher: olives and oil; Naphtali: a running deer
    const a = 1 - ease(seg(p, 0.42, 0.52)), b = ease(seg(p, 0.48, 0.6));
    let s = E.ground(W, G, { seed: 86 });
    if (a > 0) { let o = E.oliveTree(900, G, 1.3) + E.oliveTree(1300, G, 1); for (let i = 0; i < 4; i++) o += E.drop(880 + i * 40, G - 130 + ((t * 80 + i * 25) % 110), 0.8); s += `<g opacity="${a.toFixed(2)}">${o}</g>`; }
    if (b > 0) s += `<g opacity="${b.toFixed(2)}">${E.deer(lerp(300, 1400, seg(p, 0.5, 1)), G, 1.6, { run: 1, t })}${E.palm(1700, G, 220, { seed: 87 })}</g>`;
    return s;
  };
  S[11] = (p, t) => { // Joseph: prison bars fall away, gold ring, leadership
    let s = E.ground(W, G, { seed: 88 });
    const out = ease(seg(p, 0.45, 0.7));
    s += E.person('yosef', 960, G, { H: 110, facing: 1, arms: out > 0.5 ? { l: [12, 4], r: [40, 30] } : { l: [12, 4], r: [12, 4] } }).svg;
    if (out < 1) for (let i = 0; i < 6; i++) s += E.line([[780 + i * 72, G - 470 - out * 200], [780 + i * 72, G - out * 200]], { w: 10, color: T.grey, seed: 4800 + i, opacity: 1 - out });
    if (out > 0.8) s += E.circle(1030, G - 250, 14, { fill: T.gold, w: 4, seed: 4810 }) + E.sparkle(1060, G - 280, 14);
    return s;
  };
  S[12] = (p, t) => { // the blessings rest on Joseph's head
    let s = E.ground(W, G, { seed: 89 }) + P.light(960, 0.8, 'b12') + E.person('yosef', 960, G, { H: 110, facing: 1 }).svg;
    for (let i = 0; i < 7; i++) { const y = lerp(80, 330, ((p * 1.4 + i / 7) % 1)); s += E.sparkle(900 + (i % 4) * 40, y, 12); }
    return s;
  };
  S[13] = (p, t) => { // Benjamin: a wolf, strong and quick
    return E.ground(W, G, { seed: 90 }) + E.wolf(lerp(500, 1100, ease(seg(p, 0.1, 0.6))), G, 1.8) + E.palm(1650, G, 240, { seed: 91 });
  };
  S[14] = (p, t) => { // each his own blessing, and all together
    let s = E.ground(W, G, { seed: 92 }) + E.brothers(420, 1500, G, { n: 6, H: 62, facing: 1, t });
    const k = ease(seg(p, 0.45, 0.7)); for (let i = 0; i < 12; i++) s += E.sparkle(440 + (i % 6) * 180 + (i > 5 ? 90 : 0), 300 - (i > 5 ? 0 : 30), 10 + 6 * k, k > 0.5 ? T.gold : T.goldSoft);
    return s;
  };
  S[15] = (p, t) => { // the Cave of Machpelah
    let s = E.ground(W, G, { seed: 93 }) + E.cave(1150, G, { w: 700 }) + E.palm(500, G, 260, { seed: 94 }) + E.oliveTree(1700, G, 0.9);
    return s;
  };
  S[16] = (p, t) => { // Jacob draws his feet into the bed; evening, stars, peace
    const n = ease(seg(p, 0.3, 0.8));
    let s = E.ground(W, G, { seed: 95 }) + E.inBed('yaakov', 960, G, { tilt: 8 * n }).svg;
    s += E.night(W, 1080, 0.22 * n) + P.stars(18, n, 9) + P.light(960, 0.35 * n, 'p16');
    return s;
  };
  S[17] = P.cta;
  P.make(S);
})(typeof window !== 'undefined' ? window : globalThis);
