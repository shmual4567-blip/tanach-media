// Episode bo-5787-a: the warning, Pharaoh's servants, "only the men", locusts, three days of darkness with light in Jewish homes.
// Moshe and Aharon faceless; Pharaoh, servants and Egyptians with faces. God is shown only as gold light.
(function (g) {
  const E = g.Engine, T = E.T, P = g.Episode;
  const { W, G, ease, seg, lerp, walkLegs } = P;
  const pharaoh = (x, o = {}) => E.person('pharaoh', x, G, { H: 96, facing: -1, ...o });
  const moshe = (x, o = {}) => E.person('moshe', x, G, { H: 96, facing: 1, ...o });
  const aharon = (x, o = {}) => E.person('aharon', x, G, { H: 96, facing: 1, ...o });
  const egy = (x, o = {}) => E.person('egyptian', x, G, { H: 84, facing: -1, ...o });
  const court = (s = '') => E.ground(W, G, { seed: 1001 }) + E.palace(1560, G) + E.throne(1700, G) + s;
  const servants = (x0, n, o = {}) => { let s = ''; for (let i = 0; i < n; i++) s += E.person('servant', x0 + i * 120, G, { H: 84, facing: o.facing ?? -1, seed: 521 + i * 7, expr: o.expr ?? 'worry', arms: o.arms }).svg; return s; };
  // darkness scene: Egyptians frozen in the dark on the left, a lit Jewish home on the right
  const dark = (p, t, k) => {
    let s = E.ground(W, G, { seed: 1002 }) + E.house(420, G, 280, 210);
    s += egy(700, { facing: 1, expr: 'worry', arms: { l: [28, 12], r: [28, 12] } }).svg + E.person('egyptian', 860, G, { H: 60, facing: -1, expr: 'worry', seed: 207, tilt: 30 }).svg;
    s += E.darkness(1180, k) ;
    s += E.lightPool(1500, G - 150, 330, 1) + E.tent(1600, G, 300, { detail: 2 }) + E.crowd({ x0: 1260, x1: 1520, G, n: 3, rows: 1, H: 50, facing: -1, expr: 'joy' });
    return s;
  };

  const S = {};
  S[1] = (p, t) => dark(p, t, ease(seg(p, 0, 0.4)));
  S[2] = (p, t) => { // let's go back
    let s = E.ground(W, G, { seed: 1003 }) + E.palace(1500, G);
    s += moshe(lerp(200, 800, ease(p)), { ...walkLegs(t, p < 0.98) }).svg + aharon(lerp(40, 640, ease(p)), { ...walkLegs(t + 0.3, p < 0.98) }).svg;
    return s;
  };
  S[3] = (p, t) => { // God: go to Pharaoh; tell your children and grandchildren
    let s = E.ground(W, G, { seed: 1004 }) + P.light(700, 0.7, 'ba');
    s += moshe(700, { tilt: 5 }).svg;
    if (p > 0.4) { s += E.person('hebrew', 1200, G, { H: 90, facing: -1, expr: 'joy', arms: { l: [60, -10], r: [12, 4] } }).svg + E.person('officer', 1360, G, { H: 60, facing: -1, expr: 'wonder' }).svg + E.person('officer', 1480, G, { H: 46, facing: -1, expr: 'joy', seed: 497 }).svg; }
    return s;
  };
  S[4] = (p, t) => court(pharaoh(1700, { expr: 'firm' }).svg + moshe(560, { arms: { l: [12, 4], r: [100, -20] } }).svg + aharon(380).svg +
    (p > 0.45 ? E.bubble(1000, 290, 320, 170, E.swarm(870, 1130, 260, 330, 9, t, 9111, 0.5)) : ''));
  S[5] = (p, t) => court(pharaoh(1700, { expr: 'firm' }).svg + moshe(lerp(560, 200, ease(seg(p, 0.4, 1))), { facing: p > 0.4 ? -1 : 1, ...walkLegs(t, p > 0.4 && p < 1) }).svg + aharon(lerp(380, 40, ease(seg(p, 0.4, 1))), { facing: p > 0.4 ? -1 : 1, ...walkLegs(t, p > 0.4 && p < 1) }).svg);
  S[6] = (p, t) => court(pharaoh(1700, { expr: 'neutral' }).svg + servants(1000, 3, { facing: 1, expr: 'worry', arms: { l: [12, 4], r: [110, -30] } }));
  S[7] = (p, t) => { // who goes? everyone. Pharaoh: only the men. They are driven out
    let s = court(pharaoh(1700, { expr: p > 0.5 ? 'firm' : 'thinking', arms: p > 0.5 ? { l: [12, 4], r: [140, -40] } : { l: [12, 4], r: [12, 4] } }).svg);
    const k = ease(seg(p, 0.75, 1));
    s += moshe(lerp(560, 260, k), { facing: k > 0 ? -1 : 1 }).svg + aharon(lerp(380, 100, k), { facing: k > 0 ? -1 : 1 }).svg;
    if (p > 0.15 && p < 0.55) s += E.bubble(760, 290, 340, 170, E.crowd({ x0: 630, x1: 830, G: 340, n: 4, rows: 1, H: 14, facing: 1 }) + E.sheep(860, 340, 0.3));
    return s;
  };
  S[8] = (p, t) => { // Moshe stretches the staff; an east wind all day and night; morning brings the locusts
    let s = E.ground(W, G, { seed: 1008 });
    const f = moshe(400, { arms: { l: [12, 4], r: [150, -50] } });
    s += f.svg + E.staff(f.hands.r, 40);
    for (let i = 0; i < 6; i++) { const y = 260 + i * 60, x = ((t * 400 + i * 230) % 1600) + 300; s += E.line([[x, y], [x + 120, y + 6], [x + 200, y - 4]], { w: 4, color: T.grey, seed: 10081 + i }); }
    if (p > 0.6) s += E.swarm(900, 1920, 180, 520, Math.round(lerp(4, 30, seg(p, 0.6, 1))), t, 9121);
    return s;
  };
  S[9] = (p, t) => { // locusts cover the land; nothing green left
    let s = E.ground(W, G, { seed: 1009 }) + `<rect width="${W}" height="1080" fill="#6B5E3A" opacity="${(0.25 * ease(seg(p, 0, 0.5))).toFixed(3)}"/>`;
    s += E.brokenTree(400, G, 1, 0).replace(new RegExp(T.olive, 'g'), p > 0.5 ? T.sand : T.olive) + E.vine(800, G, 1) + E.house(1400, G, 300, 220);
    s += E.swarm(0, 1920, 120, G - 20, 70, t, 9131);
    s += egy(1100, { facing: 1, expr: 'worry', arms: { l: [35, 10], r: [35, 10] } }).svg;
    return s;
  };
  S[10] = (p, t) => court(pharaoh(1700, { expr: 'worry', tilt: 8, arms: { l: [35, 10], r: [35, 10] } }).svg + moshe(560).svg + aharon(380).svg + E.swarm(0, 1920, 100, 300, 12, t, 9141, 0.6));
  S[11] = (p, t) => { // a strong west wind carries all the locusts into the sea
    let s = E.ground(W, G, { seed: 1011 }) + E.sea(1300, 1940, G + 40, 1100, { seed: 10111 }) + P.light(500, 0.5, 'bb');
    s += moshe(500, { arms: { l: [35, 10], r: [35, 10] } }).svg;
    const k = ease(seg(p, 0.2, 0.9));
    s += E.swarm(lerp(700, 1500, k), lerp(1300, 1900, k), 200, 500, Math.round(lerp(30, 0, k)), t, 9151);
    for (let i = 0; i < 4; i++) { const x = ((t * 500 + i * 300) % 1200) + 600, y = 300 + i * 70; s += E.line([[x, y], [x + 140, y - 4]], { w: 4, color: T.grey, seed: 10121 + i }); }
    return s;
  };
  S[12] = (p, t) => court(pharaoh(1700, { expr: 'firm', arms: { l: [12, 4], r: [12, 4] } }).svg + moshe(560).svg + aharon(380).svg + (p > 0.4 ? E.heart(1700, 330, 24) : ''));
  S[13] = (p, t) => { // Moshe stretches his hand to the sky; darkness darker than night
    let s = E.ground(W, G, { seed: 1013 }) + E.house(1400, G, 320, 230);
    s += moshe(500, { arms: { l: [35, 10], r: [35, 10] } }).svg;
    s += E.darkness(W, ease(seg(p, 0.3, 0.8)));
    return s;
  };
  S[14] = (p, t) => dark(p, t, 1);
  S[15] = (p, t) => court(pharaoh(1700, { expr: 'thinking', arms: { l: [12, 4], r: [110, -20] } }).svg + moshe(560, { arms: p > 0.5 ? { l: [12, 4], r: [100, -20] } : { l: [12, 4], r: [12, 4] } }).svg + aharon(380).svg +
    (p > 0.5 ? E.bubble(900, 290, 320, 170, E.sheep(820, 340, 0.45) + E.cow(960, 340, 0.3)) : ''));
  S[16] = (p, t) => { // "Get out! The day you see my face you will die" — "You spoke right"
    let s = court(pharaoh(1700, { expr: 'firm', arms: { l: [12, 4], r: [150, -50] } }).svg);
    const k = ease(seg(p, 0.6, 1));
    s += moshe(lerp(560, 200, k), { facing: k > 0 ? -1 : 1, ...walkLegs(t, k > 0 && k < 1) }).svg + aharon(lerp(380, 40, k), { facing: k > 0 ? -1 : 1, ...walkLegs(t, k > 0 && k < 1) }).svg;
    return s;
  };
  S[17] = (p, t) => { // nine plagues; one left
    let s = E.ground(W, G, { seed: 1017 });
    const icons = [(x) => E.drop(x, 400, 1.8, E.BLOOD), (x) => E.frog(x, 430, 1.4, t), (x) => E.lice(x - 50, x + 50, 360, 440, 30, t), (x) => E.wolf(x, 460, 0.4, { facing: 1 }),
      (x) => E.cow(x, 460, 0.4, { down: true }), (x) => E.soot(x, 400, 50), (x) => E.hail(x - 50, x + 50, 350, 450, t, 6, 0.5), (x) => E.locust(x, 410, 2, t), (x) => `<circle cx="${x}" cy="410" r="42" fill="#15161C"/>`];
    let ic = ''; icons.forEach((f, i) => { if (p > i * 0.05) ic += f(400 + i * 125); });
    s += `<g transform="translate(900 420) scale(1.5) translate(-900 -420)">${ic}</g>`;
    if (p > 0.55) s += `<text x="1780" y="470" font-family="Heebo" font-weight="800" font-size="200" fill="${T.deepBlue}" text-anchor="middle">?</text>`;
    return s;
  };
  S[18] = P.cta;

  P.make(S);
})(typeof window !== 'undefined' ? window : globalThis);
