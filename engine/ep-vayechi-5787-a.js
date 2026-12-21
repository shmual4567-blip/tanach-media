// Episode vayechi-5787-a: Jacob blesses Ephraim and Manasseh. One visual track for all languages, no on-screen text.
// Jacob, Joseph and the boys are faceless (Avot / tzadikim). Hashem is never drawn: only soft gold light.
(function (g) {
  const E = g.Engine, T = E.T, P = g.Episode;
  const { W, G, ease, seg, lerp, walkLegs } = P;
  const C = E.CAST;
  const BX = 560; // bed centre
  const room = () => E.ground(W, G, { seed: 41 }) + E.line([[80, G - 520], [W - 80, G - 520]], { w: 3, color: T.sandDark, seed: 42, opacity: 0.6 });
  const bedJacob = (o = {}) => E.inBed('yaakov', BX, G, o);
  const yosef = (x, o = {}) => E.person('yosef', x, G, { H: 100, facing: -1, ...o });
  const boy = (id, x, o = {}) => E.person(id, x, G, { H: 66, facing: -1, ...o });
  const shoulder = (f, side) => [f.head[0] + side * 22, f.head[1] + 70];

  const S = {};
  S[1] = (p, t) => { // old Jacob in Goshen, evening light lowers
    let s = E.ground(W, G, { seed: 43 }) + E.tent(1450, G, 360) + E.palm(300, G, 300, { seed: 44 }) + E.palm(1750, G, 240, { seed: 45 });
    s += E.glow(1650, 260 + 160 * ease(p), 260, 'sun1', 1 - 0.5 * p);
    s += E.person('yaakov', 960, G, { H: 100, facing: 1, tilt: 6, bob: Math.sin(t * 1.4) * 1.5, arms: { l: [10, 4], r: [30, 10] } }).svg;
    const f = E.person('yaakov', 960, G, { H: 100, facing: 1 });
    s += E.staff(f.hands.r, 4, 250);
    return s;
  };
  S[2] = (p, t) => { // Jacob calls Joseph, who walks in
    let s = room() + bedJacob().svg;
    const x = lerp(1700, 1050, ease(seg(p, 0.15, 0.65))), w = p > 0.15 && p < 0.65;
    s += yosef(x, { ...walkLegs(t, w) }).svg;
    return s;
  };
  S[3] = (p, t) => { // the oath
    let s = room() + bedJacob({ arms: { l: [12, 4], r: [60, 30] } }).svg;
    s += yosef(980, { arms: { l: [12, 4], r: [lerp(12, 150, ease(seg(p, 0.55, 0.7))), -10] } }).svg;
    if (p > 0.7) s += E.sparkle(1060, 420, 18) + E.sparkle(1100, 470, 12);
    return s;
  };
  S[4] = (p, t) => { // a messenger reaches Joseph; Joseph walks off with his two sons
    let s = E.ground(W, G, { seed: 46 }) + E.palace(1300, G);
    const mx = lerp(-100, 820, ease(seg(p, 0, 0.3)));
    s += E.person('egyptian', mx, G, { H: 86, facing: 1, expr: 'worry', ...walkLegs(t, p < 0.3) }).svg;
    const go = ease(seg(p, 0.45, 1)), wk = p > 0.45;
    s += yosef(lerp(1150, 500, go), { facing: -1, ...walkLegs(t, wk) }).svg;
    s += boy('menashe', lerp(1270, 620, go), { ...walkLegs(t + 0.2, wk, 18) }).svg + boy('efraim', lerp(1360, 710, go), { ...walkLegs(t + 0.4, wk, 18) }).svg;
    return s;
  };
  S[5] = (p, t) => { // Jacob makes an effort and sits up for the ruler of Egypt
    const up = ease(seg(p, 0.25, 0.6));
    let s = room();
    const b = E.bed(BX, G);
    s += b.back + E.person('yaakov', b.left + 95, b.top + 70 + 70 * (1 - up), { H: 84, facing: 1, tilt: 10 * (1 - up) }).svg + b.front;
    s += yosef(1080).svg + E.crown(1080, 260, 0.6);
    return s;
  };
  S[6] = (p, t) => { // the two boys counted with Jacob's sons: they step forward, twelve sparkles become fourteen
    let s = room() + bedJacob({ arms: { l: [12, 4], r: [70, 20] } }).svg + yosef(1350).svg;
    const st = ease(seg(p, 0.2, 0.5));
    s += boy('menashe', lerp(1200, 1000, st)).svg + boy('efraim', lerp(1270, 1100, st)).svg;
    const n = p < 0.55 ? 12 : 14;
    for (let i = 0; i < n; i++) s += E.sparkle(760 + i * 58, 230 + (i % 2) * 26, i >= 12 ? 18 : 12, i >= 12 ? T.gold : T.goldSoft);
    return s;
  };
  S[7] = (p, t) => { // Rachel's tomb by the road near Bethlehem; later, exiles pass and she weeps for them
    let s = E.ground(W, G, { seed: 47 }) + E.line([[0, G - 6], [W, G - 10]], { w: 26, color: T.sand, seed: 48, opacity: 0.7 });
    s += E.tomb(960, G) + E.palm(1500, G, 220, { seed: 49 });
    const ex = seg(p, 0.55, 1);
    if (ex > 0) s += E.crowd({ x0: lerp(-500, 1300, ex), x1: lerp(-500, 1300, ex) + 500, G: G + 20, n: 6, H: 44, facing: 1, walk: t, expr: 'sad', faceless: false });
    if (p > 0.7) for (let i = 0; i < 3; i++) s += E.drop(960 + (i - 1) * 40, 700 - ((t * 60 + i * 30) % 90), 0.7, T.water);
    return s;
  };
  S[8] = (p, t) => { // the holy spirit leaves, Joseph prays, it returns
    const k = p < 0.3 ? 1 - ease(seg(p, 0.1, 0.3)) : ease(seg(p, 0.62, 0.85));
    let s = room() + P.light(BX - 100, k, 'hs8') + bedJacob().svg;
    s += yosef(1150, { arms: p > 0.4 && p < 0.75 ? { l: [150, -15], r: [150, -15] } : { l: [12, 4], r: [12, 4] } }).svg;
    s += boy('menashe', 960).svg + boy('efraim', 1040).svg;
    return s;
  };
  S[9] = (p, t) => { // Jacob hugs and kisses the boys
    let s = room() + bedJacob({ arms: { l: [25, 15], r: [25, 15] } }).svg;
    s += boy('menashe', 800).svg + boy('efraim', 870).svg + yosef(1250).svg;
    const hk = seg(p, 0.3, 0.4); if (hk > 0) s += `<g transform="translate(700 330) scale(${Math.min(1, hk * 1.05).toFixed(3)})">${E.heart(0, 0, 36)}</g>`;
    return s;
  };
  // close-up, front view: Jacob sits up in bed facing us; Manasseh stands at his right (our left), Ephraim at his left (our right).
  // He swaps his hands: right hand to Ephraim, left hand to Manasseh. The upper arms hang straight down and the forearms
  // meet LOW, at his lap, far below the beard: the X is in his lap only, never a shape on his face or beard.
  const JX = 960, EX = 1105, MX = 815, JG = G - 105, JH = 130, BE = 74, BM = 78;
  const closeBed = () => E.shape([[700, G - 175], [1220, G - 175], [1220, G - 100], [700, G - 100]], { fill: T.clothBlue, w: 5, seed: 71 }) +
    E.shape([[700, G - 100], [1220, G - 100], [1220, G - 70], [700, G - 70]], { fill: T.wood, w: 5, seed: 72 }) + E.line([[715, G - 70], [715, G]], { w: 12, color: T.wood }) + E.line([[1205, G - 70], [1205, G]], { w: 12, color: T.wood });
  const boys = (mx = MX, ex = EX) => boy('menashe', mx, { H: BM, facing: 1 }).svg + boy('efraim', ex, { H: BE, facing: -1 }).svg;
  let lastR = [0, 0];
  const hands = (k, lift = 0) => { // k: 0 = hands in the lap, 1 = right hand on Ephraim (our right), left hand on Manasseh (our left)
    const f = E.person('yaakov', JX, JG, { H: JH, facing: 1, arms: false });
    const hE = E.person('efraim', EX, G, { H: BE, facing: -1 }).head, hM = E.person('menashe', MX, G, { H: BM, facing: 1 }).head;
    const sR = f.shoulders.l, sL = f.shoulders.r, sy = sR[1];           // Jacob faces us: his right shoulder is on our left
    const eR = [sR[0] - 4, sy + 78], eL = [sL[0] + 4, sy + 78];         // upper arms hang straight down to the lap
    const mid = (A, B, kk) => [lerp(A[0], B[0], kk), lerp(A[1], B[1], kk)];
    let toR = mid([JX - 14, sy + 96], [hE[0] - 4, hE[1] - 22], k); toR = mid(toR, [hE[0] - 10, hE[1] - 100], lift);
    const toL = mid([JX + 14, sy + 96], [hM[0] + 4, hM[1] - 24], k);
    const blanket = E.shape([[880, G - 190], [1040, G - 190], [1050, G - 100], [870, G - 100]], { fill: T.clothWhite, w: 5, seed: 74 });
    lastR = toR;
    const ck = C.yaakov.cloth, sk = C.yaakov.skin;
    return f.svg + blanket + P.arm(sL, eL, ck, sk) + P.arm(sR, eR, ck, sk) + P.arm(eL, toL, ck, sk) + P.arm(eR, toR, ck, sk);
  };
  const close = (k, o = {}) => E.ground(W, G, { seed: 73 }) + (o.light ? P.light(JX, o.light, o.id ?? 'lc') : '') + closeBed() + hands(k, o.lift ?? 0) + boys();
  S[10] = (p, t) => { // Joseph brings the boys in front of his father
    let s = E.ground(W, G, { seed: 73 }) + closeBed() + hands(0);
    s += boys(lerp(1650, MX, ease(seg(p, 0.1, 0.55))), lerp(1560, EX, ease(seg(p, 0.3, 0.7))));
    s += yosef(1700, { H: 120, arms: { l: [60, 20], r: [12, 4] } }).svg;
    return s;
  };
  S[11] = (p, t) => { // he swaps his hands on purpose: right hand to the younger one
    let s = close(ease(seg(p, 0.15, 0.55))) + yosef(1700, { H: 120 }).svg;
    if (p > 0.6) s += E.sparkle(EX, G - 330, 16) + E.sparkle(EX + 50, G - 360, 10);
    return s;
  };
  S[12] = (p, t) => { // the blessing: gold light, a bubble of many fish
    let s = close(1, { light: ease(seg(p, 0, 0.3)), id: 'bl12' }) + yosef(1700, { H: 120 }).svg;
    const bk = ease(seg(p, 0.5, 0.62));
    if (bk > 0) { let f = ''; for (let i = 0; i < 7; i++) f += E.fish(1480 + (i % 4) * 90 - (i > 3 ? 45 : 0), 170 + Math.floor(i / 4) * 70, 0.7, t + i); s += `<g opacity="${bk.toFixed(2)}">${E.bubble(1600, 210, 470, 260, '', { seed: 150 })}${f}</g>`; }
    return s;
  };
  S[13] = (p, t) => { // Joseph lifts his father's right hand to move it
    const k = ease(seg(p, 0.3, 0.65));
    let s = close(1, { lift: 0.35 * k });
    const yx = lerp(1720, 1560, ease(seg(p, 0, 0.3)));
    s += yosef(yx, { H: 120, arms: { l: [12, 4], r: [12, 4] } }).svg;
    if (p > 0.25) s += P.arm([yx - 35, G - 290], [lastR[0] + 10, lastR[1] + 8], C.yosef.cloth, C.yosef.skin);
    return s;
  };
  S[14] = (p, t) => { // Jacob refuses: Ephraim will be greater; Joshua will stop the sun and moon
    let s = close(1) + yosef(1700, { H: 120, tilt: 6 }).svg;
    const a = ease(seg(p, 0.2, 0.32)), b = ease(seg(p, 0.5, 0.62));
    if (a > 0) s += `<g opacity="${a.toFixed(2)}">${E.bubble(420, 200, 220, 160, '', { seed: 151 })}${E.sparkle(420, 200, 22)}</g>`;
    if (b > 0) s += `<g opacity="${b.toFixed(2)}">${E.bubble(1500, 210, 380, 240, '', { seed: 152 })}${E.glow(1440, 200, 70, 'sun14', 1)}${E.circle(1440, 200, 44, { fill: T.gold, w: 4, seed: 153 })}${E.circle(1580, 210, 34, { fill: T.clothWhite, w: 4, seed: 154 })}</g>`;
    return s;
  };
  S[15] = (p, t) => { // today: a father blesses his son on Friday night
    let s = E.ground(W, G, { seed: 50 });
    s += E.shape([[640, G - 150], [1280, G - 150], [1280, G - 130], [640, G - 130]], { fill: T.clothWhite, w: 4, seed: 51 }) + E.line([[700, G - 130], [700, G]], { w: 8, color: T.wood }) + E.line([[1220, G - 130], [1220, G]], { w: 8, color: T.wood });
    for (const cx of [900, 980]) { s += E.line([[cx, G - 150], [cx, G - 220]], { w: 12, color: T.clothWhite, seed: cx }) + E.flames(cx, G - 222, 26, t); }
    const dad = E.figure({ x: 560, ground: G, H: 104, facing: 1, expr: 'intent', head: 'kippah', cloth: T.clothBlue, beard: '#5A4130', detail: 2, seed: 61, arms: { l: [12, 4], r: [lerp(12, 110, ease(seg(p, 0.2, 0.45))), -30] } });
    s += dad.svg + E.figure({ x: 700, ground: G, H: 70, facing: -1, expr: p > 0.5 ? 'joy' : 'neutral', head: 'kippah', headColor: T.terracotta, cloth: T.clothWhite, detail: 2, seed: 62 }).svg;
    return s;
  };
  S[16] = (p, t) => { // "God will be with you and bring you back"
    let s = room() + P.light(BX, 0.6 + 0.2 * Math.sin(t), 'l16') + bedJacob({ arms: { l: [12, 4], r: [80, 30] } }).svg + yosef(1000, { tilt: 8 }).svg;
    const k = ease(seg(p, 0.5, 0.8));
    if (k > 0) s += `<g opacity="${k.toFixed(2)}">${E.bubble(1450, 300, 420, 240, '', { seed: 155 })}${E.palm(1400, 380, 120, { seed: 56 })}${E.vine(1520, 390, 0.35)}</g>`;
    return s;
  };
  S[17] = P.cta;
  P.make(S);
})(typeof window !== 'undefined' ? window : globalThis);
