// Episode vayechi-5787-c: Jacob's funeral, the crowns on the coffin, Joseph comforts his brothers, Joseph's last request.
// Jacob, Joseph and the brothers are faceless; Egyptians, Pharaoh and the kings have faces. Death is shown gently (no body).
(function (g) {
  const E = g.Engine, T = E.T, P = g.Episode;
  const { W, G, ease, seg, lerp, walkLegs } = P;
  const C = E.CAST;
  const yosef = (x, o = {}) => E.person('yosef', x, G, { H: 104, facing: -1, ...o });
  const egy = (x, o = {}) => E.person('egyptian', x, G, { H: 84, facing: 1, expr: 'sad', ...o });
  const tear = (x, y, t) => E.drop(x, y + ((t * 50) % 40), 0.55, T.water);

  const S = {};
  S[1] = (p, t) => { // Joseph by his father's bed, weeping
    let s = E.ground(W, G, { seed: 101 }) + E.night(W, 1080, 0.12);
    const b = E.bed(760, G); s += b.back + b.front + E.shape([[600, G - 128], [960, G - 124], [960, G - 104], [600, G - 108]], { fill: C.yaakov.cloth, w: 4, seed: 102 });
    s += yosef(1080, { tilt: 14, bob: 18, arms: { l: [70, 40], r: [55, 30] } }).svg;
    if (p > 0.3) s += tear(1040, G - 330, t);
    return s;
  };
  S[2] = (p, t) => { // Egypt mourns seventy days; the Nile rises again
    let s = E.ground(W, G, { seed: 103 }) + E.pyramid(1500, G, 300) + E.palm(1800, G, 220, { seed: 104 });
    const lvl = lerp(G + 60, G - 40, ease(seg(p, 0.55, 0.9)));
    s += E.sea(-20, 700, lvl, 1200, { seed: 105 });
    s += E.crowd({ x0: 760, x1: 1300, G, n: 6, H: 50, facing: -1, expr: p < 0.55 ? 'sad' : 'wonder', t, faceless: false });
    return s;
  };
  S[3] = (p, t) => { // Joseph asks Pharaoh; Pharaoh agrees
    let s = E.ground(W, G, { seed: 106 }) + E.palace(1150, G) + E.throne(1380, G);
    s += E.person('pharaoh', 1380, G - 40, { H: 96, facing: -1, expr: p > 0.6 ? 'neutral' : 'thinking', arms: p > 0.6 ? { l: [12, 4], r: [80, 10] } : { l: [12, 4], r: [12, 4] } }).svg;
    s += yosef(900, { facing: 1, tilt: 6 }).svg;
    return s;
  };
  const carriers = (x, t, walk) => { // coffin carried by sons, three on each side
    let s = E.brothers(x - 150, x + 150, G, { n: 3, H: 54, facing: -1, t, walk: walk ? t : null });
    s += E.coffin(x, G, { y: G - 150 + (walk ? Math.sin(t * 8) * 3 : 0), w: 340 });
    return s;
  };
  S[4] = (p, t) => { // a huge procession: officials, chariots, family, the coffin
    let s = E.ground(W, G, { seed: 107 });
    const off = (t * 40) % 400;
    s += E.chariot(1600 - off * 0.2, G, { k: 0.55, t, run: 0.5, seed: 531 }) + E.rider(1600 - off * 0.2, G, { k: 0.55, seed: 532 });
    s += carriers(1000, t, true);
    s += E.crowd({ x0: 200, x1: 700, G, n: 6, H: 46, facing: -1, walk: t, expr: 'sad', faceless: false });
    return s;
  };
  S[5] = (p, t) => { // Goren HaAtad: kings come for war, see Joseph's crown, and hang their crowns on the coffin
    let s = E.ground(W, G, { seed: 108 });
    const n = 1 + Math.floor(7 * ease(seg(p, 0.5, 0.9)));
    s += E.brothers(700, 1100, G, { n: 3, H: 54, facing: 1, t }) + E.coffin(900, G, { y: G - 150, w: 340, crowns: n });
    const k = ease(seg(p, 0, 0.35));
    for (let i = 0; i < 3; i++) {
      const x = lerp(2100 + i * 120, 1300 + i * 150, k), kg = E.person('king', x, G, { H: 88, facing: -1, expr: p < 0.4 ? 'firm' : 'wonder', seed: 301 + i * 7, ...walkLegs(t + i, k < 1, 18) });
      s += kg.svg + (n < 2 + i * 2 ? E.crown(kg.head[0], kg.top + 6, 1) : '');
    }
    return s;
  };
  S[6] = (p, t) => { // seven days of mourning; the Canaanites watch
    let s = E.ground(W, G, { seed: 109 }) + E.night(W, 1080, 0.1);
    s += E.brothers(600, 1150, G, { n: 5, H: 52, facing: 1, t, arms: () => ({ l: [30, 40], r: [30, 40] }) }) + E.coffin(880, G, { y: G - 170, w: 340, crowns: 8 });
    s += E.crowd({ x0: 1450, x1: 1850, G, n: 4, H: 46, facing: -1, expr: 'wonder', t, rows: 1 });
    for (let i = 0; i < 7; i++) s += E.dot(300 + i * 30, 300, i < 1 + Math.floor(p * 7) ? 8 : 4, i < 1 + Math.floor(p * 7) ? T.gold : T.grey);
    return s;
  };
  S[7] = (p, t) => { // the sons carry the coffin themselves to the Cave of Machpelah
    let s = E.ground(W, G, { seed: 110 }) + E.cave(1550, G, { w: 620 });
    s += carriers(lerp(400, 1150, ease(seg(p, 0, 0.85))), t, p < 0.85);
    return s;
  };
  const table = (x, empty) => {
    let s = E.shape([[x - 220, G - 140], [x + 220, G - 140], [x + 220, G - 120], [x - 220, G - 120]], { fill: T.woodLight, w: 4, seed: 111 }) + E.line([[x - 190, G - 120], [x - 190, G]], { w: 8, color: T.wood }) + E.line([[x + 190, G - 120], [x + 190, G]], { w: 8, color: T.wood });
    if (!empty) for (let i = 0; i < 4; i++) s += E.circle(x - 150 + i * 100, G - 150, 22, { fill: T.clothWhite, w: 4, seed: 112 + i });
    return s;
  };
  S[8] = (p, t) => { // back in Egypt: Joseph's table, no longer an invitation; the brothers worry
    const empty = p > 0.4;
    let s = E.ground(W, G, { seed: 113 }) + E.palace(1500, G) + table(1450, empty);
    s += E.brothers(300, 850, G, { n: 5, H: 54, facing: 1, t, arms: p > 0.55 ? () => ({ l: [40, 80], r: [40, 80] }) : null });
    if (p > 0.55) s += `<g opacity="${ease(seg(p, 0.55, 0.65)).toFixed(2)}">${E.bubble(600, 200, 260, 150, '', { seed: 160 })}${E.line([[540, 210], [580, 180], [620, 215], [660, 185]], { w: 5, seed: 161 })}</g>`;
    return s;
  };
  S[9] = (p, t) => { // a messenger brings the words; Joseph weeps
    let s = E.ground(W, G, { seed: 114 }) + E.palace(1300, G);
    const mx = lerp(-80, 820, ease(seg(p, 0, 0.35)));
    s += E.brothers(Math.min(mx, 820) - 120, Math.min(mx, 820) - 120 + 1, G, { n: 1, rows: 1, H: 54, facing: 1, t, walk: p < 0.35 ? t : null });
    s += yosef(1200, { tilt: p > 0.6 ? 10 : 0 }).svg;
    if (p > 0.6) s += tear(1170, G - 330, t);
    return s;
  };
  S[10] = (p, t) => { // the brothers bow; Joseph: don't be afraid
    const b = ease(seg(p, 0, 0.3));
    let s = E.ground(W, G, { seed: 115 });
    s += `<g transform="translate(0 ${(20 * b).toFixed(1)})">${E.brothers(300, 900, G, { n: 5, H: 54, facing: 1, t })}</g>`;
    s += yosef(1250, { arms: p > 0.45 ? { l: [70, 10], r: [70, 10] } : { l: [12, 4], r: [12, 4] } }).svg;
    return s;
  };
  S[11] = (p, t) => { // God planned it for good: grain stores that fed many; Joseph calms them
    let s = E.ground(W, G, { seed: 116 }) + P.light(1250, 0.5, 'g11');
    for (let i = 0; i < 5; i++) s += E.shape([[1450 + i * 70, G], [1430 + i * 70, G - 90], [1470 + i * 70, G - 110], [1510 + i * 70, G - 90], [1490 + i * 70, G]], { fill: T.sand, w: 4, seed: 117 + i });
    s += E.brothers(300, 900, G, { n: 5, H: 54, facing: 1, t }) + yosef(1150, { arms: { l: [40, 20], r: [40, 20] } }).svg;
    const k = ease(seg(p, 0.65, 0.78)); if (k > 0) s += `<g transform="translate(1000 330) scale(${k.toFixed(3)})">${E.heart(0, 0, 32)}</g>`;
    return s;
  };
  S[12] = (p, t) => { // years go by; Joseph raises his great-grandchildren on his knees
    let s = E.ground(W, G, { seed: 118 }) + E.palm(400, G, 240, { seed: 119 });
    s += E.shape([[860, G - 90], [1060, G - 90], [1060, G], [860, G]], { fill: T.woodLight, w: 4, seed: 120 });
    s += E.person('yosef', 960, G - 60, { H: 96, facing: 1, beard: '#D8D2CA', arms: { l: [40, 30], r: [40, 30] } }).svg;
    for (let i = 0; i < 3; i++) s += E.figure({ kind: 'robe', faceless: true, x: 880 + i * 80, ground: G, H: 40, facing: i === 2 ? -1 : 1, head: 'cloth', headColor: [T.clothBlue, T.olive, T.terracotta][i], cloth: T.clothWhite, cloth2: T.sand, skin: T.skin2, detail: 2, seed: 121 + i, bob: Math.sin(t * 3 + i) * 3 }).svg;
    return s;
  };
  S[13] = (p, t) => { // "God will remember you": a light over the far land; take my bones with you
    let s = E.ground(W, G, { seed: 122 }) + E.glow(1700, G - 120, 300, 'land13', ease(seg(p, 0.2, 0.5)));
    s += E.line([[1450, G - 40], [1600, G - 110], [1750, G - 80], [1900, G - 120]], { w: 4, color: T.oliveDark, seed: 123 });
    s += E.brothers(300, 850, G, { n: 5, H: 54, facing: 1, t }) + E.person('yosef', 1050, G, { H: 100, facing: 1, beard: '#D8D2CA', arms: { l: [12, 4], r: [p > 0.3 ? 85 : 12, 5] } }).svg;
    return s;
  };
  S[14] = (p, t) => { // Joseph's coffin waits in Egypt; far away, the light of the land
    let s = E.ground(W, G, { seed: 124 }) + E.pyramid(500, G, 260) + E.coffin(850, G, { w: 320 });
    s += E.glow(1650, G - 150, 300, 'land14', 0.5 + 0.3 * ease(p)) + E.line([[1400, G - 40], [1550, G - 110], [1700, G - 80], [1900, G - 120]], { w: 4, color: T.oliveDark, seed: 125 });
    return s;
  };
  S[15] = P.cta;
  P.make(S);
})(typeof window !== 'undefined' ? window : globalThis);
