// Episode bo-5787-c: midnight, Pharaoh searching for Moshe, "go!", dough on the shoulders, silver and gold, the exodus, matzah on the way.
// Moshe and Aharon faceless; Pharaoh and Egyptians with faces. No dead bodies are drawn: the plague is shown as night and a cry.
(function (g) {
  const E = g.Engine, T = E.T, P = g.Episode;
  const { W, G, ease, seg, lerp, walkLegs } = P;
  const pharaoh = (x, o = {}) => E.person('pharaoh', x, G, { H: 96, facing: -1, ...o });
  const moshe = (x, o = {}) => E.person('moshe', x, G, { H: 96, facing: 1, ...o });
  const aharon = (x, o = {}) => E.person('aharon', x, G, { H: 96, facing: 1, ...o });
  const egy = (x, o = {}) => E.person('egyptian', x, G, { H: 84, facing: -1, ...o });
  const night = (op = 0.55) => E.night(W, 1080, op) + `<circle cx="1650" cy="170" r="46" fill="#F4EFD8" opacity="0.9"/>`;
  const street = (seed) => E.ground(W, G, { seed }) + night(0.55) + E.house(300, G, 280, 210) + E.house(760, G, 260, 200) + E.house(1250, G, 300, 220);
  const cry = (x, y, k) => k > 0 ? [0, 1, 2].map((i) => `<path d="M${x - 40 - i * 30},${y - i * 30} q-20,40 0,80" fill="none" stroke="${T.clothWhite}" stroke-width="5" opacity="${(0.7 * k).toFixed(2)}"/><path d="M${x + 40 + i * 30},${y - i * 30} q20,40 0,80" fill="none" stroke="${T.clothWhite}" stroke-width="5" opacity="${(0.7 * k).toFixed(2)}"/>`).join('') : '';
  // the people leaving: a long walking column with bundles on their shoulders and flocks
  const exodus = (p, t, o = {}) => {
    let s = '';
    const off = (t * 60) % 200;
    s += E.crowd({ x0: -200 + off, x1: 1500 + off, G, n: 14, rows: 2, H: o.H ?? 54, facing: 1, walk: t, expr: 'joy' });
    for (let i = 0; i < 6; i++) s += E.bundle(-120 + off + i * 260, G - (o.H ?? 54) * 1.9, 0.7, 11801 + i);
    if (o.flock) s += E.flock(-100 + off, 600 + off, G + 6, 5, t, { walk: t });
    return s;
  };

  const S = {};
  S[1] = (p, t) => { // midnight: Pharaoh goes door to door shouting "where is Moshe?"
    let s = street(1201);
    s += pharaoh(lerp(1500, 600, ease(p)), { facing: -1, expr: 'worry', arms: { l: [12, 4], r: [150, -50] }, ...walkLegs(t * 1.4, p < 0.98) }).svg;
    if (p > 0.3) s += E.bubble(lerp(1300, 450, ease(p)), 300, 220, 130, `<text x="${lerp(1300, 450, ease(p))}" y="325" font-family="Heebo" font-weight="800" font-size="70" fill="${T.deepBlue}" text-anchor="middle">?!</text>`);
    return s;
  };
  S[2] = (p, t) => { // a moment back
    let s = E.ground(W, G, { seed: 1202 }) + night(lerp(0.2, 0.55, p));
    const a = -Math.PI / 2 + (1 - ease(p)) * 0.3;
    s += E.circle(960, 360, 140, { fill: T.clothWhite, w: 5, seed: 12021 }) + E.line([[960, 360], [960, 250]], { w: 6, seed: 12023 }) + E.line([[960, 360], [960 + Math.cos(a) * 120, 360 + Math.sin(a) * 120]], { w: 4, seed: 12025 });
    return s;
  };
  S[3] = (p, t) => { // at midnight God strikes every firstborn; Pharaoh, a firstborn, is left alive
    let s = street(1203) + E.glow(lerp(100, 1800, ease(seg(p, 0, 0.5))), 300, 240, 'mid', 0.6);
    s += E.palace(1650, G);
    if (p > 0.5) s += pharaoh(1650, { expr: 'worry' }).svg + E.bubble(1000, 300, 300, 160, E.sea(880, 1120, 320, 370, { seed: 12031, split: 0.6 }));
    return s;
  };
  S[4] = (p, t) => { // Pharaoh wakes his servants house to house; a great cry
    let s = street(1204);
    s += pharaoh(lerp(1100, 700, ease(seg(p, 0, 0.6))), { expr: 'worry', ...walkLegs(t * 1.4, p < 0.6) }).svg;
    s += egy(520, { facing: 1, expr: 'tears' }).svg + egy(1450, { facing: -1, expr: 'tears', seed: 207 }).svg;
    s += cry(960, 200, ease(seg(p, 0.3, 0.7)));
    return s;
  };
  S[5] = (p, t) => { // he calls Moshe and Aharon in the night: get up, go out, you and the children
    let s = E.ground(W, G, { seed: 1205 }) + night(0.5) + E.doorway(500, G, { blood: 1, window: true, lit: true }) + E.lightPool(500, G - 150, 300, 0.7);
    s += moshe(760).svg + aharon(900).svg + pharaoh(1350, { expr: 'worry', arms: { l: [12, 4], r: [150, -60] } }).svg;
    return s;
  };
  S[6] = (p, t) => { // take the flocks too; and pray for me, I am a firstborn
    let s = E.ground(W, G, { seed: 1206 }) + night(0.5);
    s += moshe(560).svg + aharon(400).svg + pharaoh(1100, { expr: 'sad', tilt: 12, arms: { l: [35, 10], r: [35, 10] } }).svg + E.flock(1400, 1850, G, 4, t);
    return s;
  };
  S[7] = (p, t) => { // all Egypt presses the people to hurry
    let s = E.ground(W, G, { seed: 1207 }) + night(0.35);
    for (let i = 0; i < 3; i++) s += egy(1300 + i * 170, { expr: 'worry', arms: { l: [12, 4], r: [150, -40] }, seed: 201 + i * 5 }).svg;
    s += E.crowd({ x0: 200, x1: 1000, G, n: 7, rows: 2, H: 54, facing: 1, walk: t, expr: 'neutral' });
    return s;
  };
  S[8] = (p, t) => { // the dough before it rises, wrapped, carried on the shoulders
    let s = E.ground(W, G, { seed: 1208 }) + night(lerp(0.35, 0.15, p));
    for (let i = 0; i < 3; i++) { const f = E.person('hebrew', 500 + i * 360, G, { H: 88, facing: 1, seed: 481 + i * 9, arms: { l: [150, -70], r: [12, 4] }, ...walkLegs(t + i, true) }); s += f.svg + E.bundle(f.hands.l[0] + 10, f.hands.l[1] + 20, 1.1, 12081 + i); }
    s += E.donkey(1650, G, 0.9);
    return s;
  };
  S[9] = (p, t) => { // silver, gold and clothing; the Egyptians give even more
    let s = E.ground(W, G, { seed: 1209 }) + E.house(1550, G, 320, 220);
    s += E.person('hebrew', 700, G, { H: 88, facing: 1, expr: 'joy', arms: { l: [28, 12], r: [28, 12] } }).svg + egy(1020, { expr: 'neutral', arms: { l: [28, 12], r: [28, 12] } }).svg;
    const n = Math.round(lerp(1, 6, seg(p, 0.2, 0.9)));
    for (let i = 0; i < n; i++) s += E.vessel(820 + (i % 3) * 60, G - 140 - Math.floor(i / 3) * 60, 0.8, i % 2 === 0, 12091 + i);
    return s;
  };
  S[10] = (p, t) => { // from Rameses to Sukkot: about six hundred thousand men on foot
    let s = E.ground(W, G, { seed: 1210 }) + E.city(250, G, 380) + exodus(p, t, { H: 50 });
    s += `<text x="1650" y="300" font-family="Heebo" font-weight="800" font-size="110" fill="${T.deepBlue}" text-anchor="middle" opacity="${ease(seg(p, 0.3, 0.6)).toFixed(2)}">600,000</text>`;
    return s;
  };
  S[11] = (p, t) => E.ground(W, G, { seed: 1211 }) + exodus(p, t, { H: 50, flock: true }) + E.cow(1700, G, 0.8, { facing: 1 });
  S[12] = (p, t) => { // baking matzah on the way; no provisions; they trusted God and followed Him
    let s = E.ground(W, G, { seed: 1212 }) + E.sand(1500, G, 600, 1) + P.light(1400, 0.6, 'bf');
    s += E.flames(700, G - 10, 60, t) + E.shape([[600, G - 70], [800, G - 70], [790, G - 60], [610, G - 60]], { fill: T.grey, w: 3, seed: 12121 });
    if (p > 0.3) s += E.matzah(660, G - 100, 0.6) + E.matzah(740, G - 104, 0.55, 9412);
    s += E.person('mother', 520, G, { H: 86, facing: 1, arms: { l: [35, 10], r: [35, 10] } }).svg + E.person('hebrew', 900, G, { H: 88, facing: 1, expr: 'joy' }).svg;
    return s;
  };
  S[13] = (p, t) => { // 430 years; that very day; not delayed for a blink
    let s = E.ground(W, G, { seed: 1213 }) + exodus(p, t, { H: 46 });
    s += `<text x="960" y="300" font-family="Heebo" font-weight="800" font-size="130" fill="${T.deepBlue}" text-anchor="middle">430</text>`;
    return s;
  };
  S[14] = (p, t) => { // a night God waited for: the promise to Avraham
    let s = E.ground(W, G, { seed: 1214 }) + E.night(W, 1080, 0.6) + P.stars(40, ease(seg(p, 0, 0.5)), 141) + E.glow(960, 250, 300, 'prom', 0.6);
    s += E.person('yaakov', 960, G, { H: 80, facing: 1, seed: 309 }).svg.replace(/^/, '<g opacity="0.55">') + '</g>';
    return s;
  };
  S[15] = (p, t) => E.ground(W, G, { seed: 1215 }) + E.pyramid(300, G, 260) + P.light(1500, 0.6, 'bg') + exodus(p, t, { H: 54, flock: true });
  S[16] = (p, t) => { // free! what will happen on the way?
    let s = E.ground(W, G, { seed: 1216 }) + E.sea(1500, 1940, G + 40, 1100, { seed: 12161 });
    s += E.crowd({ x0: 300, x1: 1200, G, n: 8, rows: 2, H: 54, facing: 1, walk: t, expr: 'joy', arms: { l: [35, 10], r: [35, 10] } });
    if (p > 0.6) s += `<text x="1700" y="360" font-family="Heebo" font-weight="800" font-size="150" fill="${T.deepBlue}" text-anchor="middle">?</text>`;
    return s;
  };
  S[17] = P.cta;

  P.make(S);
})(typeof window !== 'undefined' ? window : globalThis);
