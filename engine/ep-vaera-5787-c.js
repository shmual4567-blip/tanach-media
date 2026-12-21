// Episode vaera-5787-c: wild creatures, cattle disease, boils, hail with fire. Moshe and Aharon faceless; Pharaoh and Egyptians with faces.
(function (g) {
  const E = g.Engine, T = E.T, P = g.Episode;
  const { W, G, ease, seg, lerp, walkLegs } = P;
  const pharaoh = (x, o = {}) => E.person('pharaoh', x, G, { H: 96, facing: -1, ...o });
  const moshe = (x, o = {}) => E.person('moshe', x, G, { H: 96, facing: 1, ...o });
  const aharon = (x, o = {}) => E.person('aharon', x, G, { H: 96, facing: 1, ...o });
  const egy = (x, o = {}) => E.person('egyptian', x, G, { H: 84, facing: -1, ...o });
  const court = (s = '') => E.ground(W, G, { seed: 801 }) + E.palace(1560, G) + E.throne(1700, G) + s;
  const hailstorm = (p, t, x0 = 0, x1 = W, op = 1) => E.storm(W, op) + E.lightning(1300, 180, 300) + E.hail(x0, x1, 200, G, t, 46, 0.5);
  const goshen = (x0, x1) => E.tent(x0 + 120, G, 220, { detail: 2 }) + E.tent(x0 + 360, G, 200, { detail: 2 }) + E.crowd({ x0: x0 + 40, x1, G, n: 3, rows: 1, H: 46, facing: -1, expr: 'joy' });

  const S = {};
  S[1] = (p, t) => { // hail with fire inside, thunder; fire and ice make peace
    let s = E.ground(W, G, { seed: 802 }) + E.house(500, G) + E.house(1450, G, 320, 230) + E.brokenTree(980, G, 1, p > 0.6 ? 1 : 0);
    s += hailstorm(p, t);
    if (p > 0.55) s += E.bubble(1500, 300, 300, 160, E.circle(1450, 330, 30, { fill: '#F4F7FA', w: 4, seed: 8021 }) + E.flames(1550, 350, 50, t));
    return s;
  };
  S[2] = (p, t) => { // "before the hail, three more plagues"
    let s = E.ground(W, G, { seed: 803 });
    s += E.drop(420, 420, 2.2, E.BLOOD) + E.frog(640, 450, 1.8, t) + E.lice(830, 960, 380, 470, 40, t);
    for (let i = 0; i < 3; i++) if (p > 0.25 + i * 0.2) s += `<text x="${1180 + i * 220}" y="460" font-family="Heebo" font-weight="800" font-size="150" fill="${T.deepBlue}" text-anchor="middle">?</text>`;
    return s;
  };
  S[3] = (p, t) => court(pharaoh(1700, { expr: 'firm' }).svg + moshe(560, { arms: { l: [12, 4], r: [100, -20] } }).svg + aharon(380).svg +
    (p > 0.45 ? E.bubble(1000, 290, 340, 180, E.wolf(930, 360, 0.45, { facing: 1 }) + E.snake(1060, 350, 0.35, t) + E.scorpion(1110, 370, 0.7, t)) : ''));
  S[4] = (p, t) => { // Goshen: not one creature; God makes a difference
    let s = E.ground(W, G, { seed: 804 }) + goshen(1100, 1800);
    s += E.line([[960, G], [960, 200]], { w: 6, color: T.gold, seed: 8041 }) + P.light(1450, 0.5, 'vc');
    s += E.wolf(400, G, 0.9, { facing: 1 }) + E.lion(700, G, 0.8, { facing: 1 }) + E.scorpion(200, G, 1, t);
    return s;
  };
  S[5] = (p, t) => { // the creatures enter Pharaoh's house and ruin the land
    let s = E.ground(W, G, { seed: 805 }) + E.palace(1300, G);
    const k = ease(seg(p, 0, 0.8));
    s += E.lion(lerp(100, 900, k), G, 0.9, { facing: 1 }) + E.wolf(lerp(-200, 650, k), G, 0.8, { facing: 1 }) + E.snake(lerp(300, 1150, k), G, 0.7, t) + E.scorpion(lerp(0, 1000, k), G, 1, t);
    s += egy(1600, { facing: -1, expr: 'worry', arms: { l: [35, 10], r: [35, 10] } }).svg;
    return s;
  };
  S[6] = (p, t) => { // "sacrifice here" — "in the desert"; Moshe prays; the creatures leave, not die
    let s;
    if (p < 0.55) s = court(pharaoh(1700, { expr: 'neutral', arms: { l: [12, 4], r: [110, -20] } }).svg + moshe(560, { arms: { l: [12, 4], r: [100, -20] } }).svg + aharon(380).svg);
    else {
      s = E.ground(W, G, { seed: 806 }) + P.light(560, 0.6, 'vd');
      s += moshe(560, { arms: { l: [35, 10], r: [35, 10] } }).svg;
      const k = ease(seg(p, 0.65, 1));
      s += E.lion(lerp(1100, 2100, k), G, 0.8, { facing: 1 }) + E.wolf(lerp(1400, 2300, k), G, 0.7, { facing: 1 });
    }
    return s;
  };
  S[7] = (p, t) => court(pharaoh(1700, { expr: 'firm', arms: { l: [12, 4], r: [12, 4] } }).svg + moshe(560).svg + aharon(380).svg + (p > 0.4 ? E.heart(1700, 330, 24) : ''));
  S[8] = (p, t) => { // cattle disease: Egypt's animals in the fields die; Israel's live
    let s = E.ground(W, G, { seed: 808 });
    for (let i = 0; i < 3; i++) s += E.cow(220 + i * 290, G, 1.1, { down: p > 0.3 + i * 0.08 });
    s += E.line([[1060, G], [1060, 220]], { w: 6, color: T.gold, seed: 8081 });
    s += E.cow(1320, G, 1.1, { facing: -1 }) + E.sheep(1560, G, 1) + E.sheep(1720, G, 0.9) + E.tent(1780, G, 200, { detail: 2 });
    return s;
  };
  S[9] = (p, t) => { // handfuls of soot thrown skyward; sores
    let s = E.ground(W, G, { seed: 809 }) + E.kiln(220, G, 1, t);
    const f = moshe(560, { arms: p < 0.35 ? { l: [35, 10], r: [35, 10] } : { l: [35, 10], r: [35, 10] } });
    s += f.svg + aharon(380, { arms: { l: [35, 10], r: [35, 10] } }).svg;
    if (p > 0.35) s += E.soot(lerp(600, 1100, ease(seg(p, 0.35, 0.8))), lerp(330, 220, seg(p, 0.35, 0.8)), lerp(60, 280, seg(p, 0.35, 0.9)), 0.9);
    const m = E.person('magician', 1500, G, { H: 84, facing: -1, expr: p > 0.7 ? 'tears' : 'worry', tilt: p > 0.7 ? 18 : 0 });
    s += m.svg + (p > 0.65 ? E.sores(m.head, 6) : '');
    return s;
  };
  S[10] = (p, t) => court(pharaoh(1700, { expr: 'firm' }).svg + moshe(560, { arms: { l: [12, 4], r: [100, -20] } }).svg + aharon(380).svg +
    (p > 0.4 ? E.bubble(1000, 290, 300, 160, E.hail(890, 1110, 250, 340, t, 10, 0.4)) : ''));
  S[11] = (p, t) => { // some bring servants and animals inside; others leave them out
    let s = E.ground(W, G, { seed: 811 }) + E.house(420, G, 300, 220) + E.line([[960, G], [960, 260]], { w: 4, color: T.grey, seed: 8111 });
    const k = ease(seg(p, 0, 0.7));
    s += E.cow(lerp(820, 520, k), G, 0.9, { facing: -1 }) + egy(lerp(880, 640, k), { expr: 'worry', ...walkLegs(t, k < 1) }).svg;
    s += E.cow(1420, G, 0.9) + E.sheep(1650, G, 1) + egy(1200, { facing: 1, expr: 'neutral', arms: { l: [12, 4], r: [80, -10] } }).svg;
    return s;
  };
  S[12] = (p, t) => { // Moshe raises the staff to the sky; the hail begins
    let s = E.ground(W, G, { seed: 812 }) + hailstorm(p, t, 700, W, ease(seg(p, 0.2, 0.6)));
    const f = moshe(460, { arms: { l: [12, 4], r: [170, -80] } });
    s += f.svg + E.staff(f.hands.r, -4);
    return s;
  };
  S[13] = (p, t) => { // hail breaks trees and fields; none in Goshen
    let s = E.ground(W, G, { seed: 813 }) + E.brokenTree(260, G, 1, 1) + E.brokenTree(620, G, 0.8, p > 0.3 ? 1 : 0);
    s += `<g>${E.storm(1000, 1)}</g>` + E.hail(0, 1000, 200, G, t, 30, 0.5);
    s += E.line([[1010, G], [1010, 160]], { w: 6, color: T.gold, seed: 8131 }) + `<circle cx="1700" cy="200" r="60" fill="${T.goldSoft}"/>` + goshen(1150, 1850);
    return s;
  };
  S[14] = (p, t) => court(pharaoh(1700, { expr: 'sad', tilt: 10, arms: { l: [40, 20], r: [40, 20] } }).svg + moshe(560).svg + aharon(380).svg + E.hail(0, 1300, 60, 260, t, 10, 0.4));
  S[15] = (p, t) => { // outside the city Moshe spreads his hands; everything stops in mid-air
    const k = ease(seg(p, 0.3, 0.6));
    let s = E.ground(W, G, { seed: 815 }) + E.city(1550, G, 520) + E.storm(W, 1 - k) + P.light(700, k, 've');
    s += moshe(700, { arms: { l: [35, 10], r: [35, 10] } }).svg;
    s += p < 0.3 ? E.hail(0, W, 200, G, t, 40, 0.5) : E.hail(0, W, 200, 520, 0, 20, 0.3);
    return s;
  };
  S[16] = (p, t) => court(pharaoh(1700, { expr: 'firm', arms: { l: [12, 4], r: [12, 4] } }).svg + moshe(560).svg + aharon(380).svg + (p > 0.4 ? E.heart(1700, 330, 24) : ''));
  S[17] = (p, t) => { // seven plagues — and Pharaoh still won't give up
    let s = E.ground(W, G, { seed: 817 });
    const icons = [
      (x) => E.drop(x, 400, 1.8, E.BLOOD), (x) => E.frog(x, 430, 1.4, t), (x) => E.lice(x - 50, x + 50, 360, 440, 30, t),
      (x) => E.wolf(x, 460, 0.4, { facing: 1 }), (x) => E.cow(x, 460, 0.4, { down: true }), (x) => E.soot(x, 400, 50), (x) => E.hail(x - 50, x + 50, 350, 450, t, 6, 0.5)];
    let ic = ''; icons.forEach((f, i) => { if (p > i * 0.08) ic += f(555 + i * 135); });
    s += `<g transform="translate(960 420) scale(1.6) translate(-960 -420)">${ic}</g>`;
    if (p > 0.6) s += pharaoh(1760, { expr: 'firm' }).svg;
    return s;
  };
  S[18] = P.cta;

  P.make(S);
})(typeof window !== 'undefined' ? window : globalThis);
