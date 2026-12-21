// Genesis props and cast (Vayechi and on): bed, coffin, crowns, cave, Rachel's tomb, blessing emblems (lion, wolf, deer,
// donkey, snake, ship, vine, olive, scroll, fish). Avot, Yosef and the tribes are faceless; Egyptians and kings have faces.
(function (g) {
  'use strict';
  const E = g.Engine, T = E.T;
  const { line, shape, circle } = E;

  const CAST = {
    yaakov: { kind: 'robe', faceless: true, head: 'cloth', headColor: '#FAF7F0', band: '#C9744F', cloth: '#B3CAE0', cloth2: '#93AECB', belt: '#27395F', beard: '#E4DED5', skin: '#F6DEC6', seed: 47, detail: 2 },
    yosef: { kind: 'robe', faceless: true, head: 'cloth', headColor: T.gold, band: T.deepBlue, cloth: T.clothWhite, cloth2: T.gold, belt: T.deepBlue, beard: '#5A4130', skin: T.skin2, seed: 71, detail: 2 },
    menashe: { kind: 'robe', faceless: true, head: 'cloth', headColor: T.olive, band: T.wood, cloth: T.sand, cloth2: T.olive, belt: T.wood, skin: T.skin2, seed: 81, detail: 2 },
    efraim: { kind: 'robe', faceless: true, head: 'cloth', headColor: T.clothBlue, band: T.deepBlue, cloth: T.clothWhite, cloth2: T.clothBlue, belt: T.terracotta, skin: T.skin2, seed: 91, detail: 2 },
    egyptian: { kind: 'robe', head: 'cloth', headColor: T.clothWhite, band: T.terracotta, cloth: T.sand, cloth2: T.terracotta, belt: T.wood, skin: T.skin3, detail: 2, seed: 201 },
    pharaoh: { kind: 'robe', head: 'cloth', headColor: T.gold, band: T.deepBlue, cloth: T.clothWhite, cloth2: T.gold, belt: T.gold, skin: T.skin3, detail: 2, seed: 161 },
    king: { kind: 'robe', head: 'none', cloth: '#9C6B8E', cloth2: T.gold, belt: T.gold, beard: '#3E3A36', skin: T.skin2, detail: 2, seed: 301 }
  };
  const TRIBES = ['ראובן', 'שמעון', 'לוי', 'יהודה', 'זבולון', 'יששכר', 'דן', 'גד', 'אשר', 'נפתלי', 'יוסף', 'בנימין'];

  function person(id, x, G, o = {}) { return E.figure({ ...CAST[id], x, ground: G, H: o.H ?? 100, facing: o.facing ?? 1, ...o }); }

  function bed(x, G, o = {}) { // side view: frame, mattress, blanket; returns back and front layers
    const w = o.w ?? 420, h = o.h ?? 120;
    const back = shape([[x - w / 2 - 10, G - h - 70], [x - w / 2 + 10, G - h - 70], [x - w / 2 + 10, G], [x - w / 2 - 10, G]], { fill: T.wood, w: 5, seed: 1101 });
    const front = shape([[x - w / 2, G - h], [x + w / 2, G - h + 4], [x + w / 2, G - h + 46], [x - w / 2, G - h + 44]], { fill: T.clothWhite, w: 5, seed: 1103 }) +
      shape([[x - w / 2 + 60, G - h - 8], [x + w / 2 + 6, G - h - 2], [x + w / 2 + 6, G - h + 60], [x - w / 2 + 60, G - h + 56]], { fill: o.blanket ?? T.clothBlue, w: 5, seed: 1105 }) +
      line([[x - w / 2, G - h + 50], [x - w / 2, G]], { w: 9, color: T.wood, seed: 1107 }) + line([[x + w / 2, G - h + 50], [x + w / 2, G]], { w: 9, color: T.wood, seed: 1109 }) +
      line([[x - w / 2, G - h + 50], [x + w / 2, G - h + 52]], { w: 9, color: T.wood, seed: 1111 });
    return { back, front, top: G - h, left: x - w / 2 };
  }
  // Yaakov (or any cast member) sitting up in bed: bed back, figure, blanket over the legs
  function inBed(id, x, G, o = {}) {
    const b = bed(x, G, o); const f = person(id, b.left + 95, b.top + 70, { H: o.H ?? 84, facing: 1, ...o });
    return { svg: b.back + f.svg + b.front, fig: f, bed: b };
  }
  function crown(x, y, s = 1, c = T.gold) {
    const w = 44 * s, h = 34 * s;
    return shape([[x - w / 2, y], [x - w / 2, y - h], [x - w / 4, y - h * 0.55], [x, y - h * 1.05], [x + w / 4, y - h * 0.55], [x + w / 2, y - h], [x + w / 2, y]], { fill: c, w: 4 * Math.min(1, s), seed: 1201 + Math.round(x) }) +
      E.dot(x, y - h * 1.05, 4 * s, T.terracotta);
  }
  function coffin(x, G, o = {}) {
    const w = o.w ?? 300, h = o.h ?? 90, y = (o.y ?? G) - (o.lift ?? 0);
    let s = shape([[x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2 - 12, y], [x - w / 2 + 12, y]], { fill: T.woodLight, w: 5, seed: 1301 });
    s += line([[x - w / 2 + 20, y - h * 0.5], [x + w / 2 - 20, y - h * 0.5]], { w: 3, color: T.wood, seed: 1303 });
    const n = o.crowns ?? 0;
    for (let i = 0; i < n; i++) { const cx = x - w / 2 + 30 + (i % 8) * ((w - 60) / 7), cy = y - h - 4 - Math.floor(i / 8) * 30; s += crown(cx, cy, 0.7, i === 0 ? T.gold : [T.goldSoft, T.gold, '#D9A441'][i % 3]); }
    return s;
  }
  function cave(x, G, o = {}) {
    const w = o.w ?? 520;
    let s = shape([[x - w / 2, G], [x - w / 2 + 40, G - 220], [x - 60, G - 300], [x + 120, G - 280], [x + w / 2 - 30, G - 180], [x + w / 2, G]], { fill: T.sandDark, w: 5, seed: 1401 });
    s += shape([[x - 70, G], [x - 64, G - 110], [x, G - 140], [x + 64, G - 110], [x + 70, G]], { fill: '#4A4036', w: 5, seed: 1403 });
    return s;
  }
  function tomb(x, G) { // Rachel's tomb on the road: a stone heap with a dome
    return shape([[x - 90, G], [x - 80, G - 90], [x + 80, G - 90], [x + 90, G]], { fill: T.sand, w: 5, seed: 1501 }) +
      shape([[x - 70, G - 90], [x - 50, G - 150], [x, G - 170], [x + 50, G - 150], [x + 70, G - 90]], { fill: T.sandDark, w: 5, seed: 1503 });
  }
  function lion(x, G, s = 1, o = {}) {
    const k = s, d = o.facing ?? 1;
    let r = shape([[x - d * 90 * k, G - 40 * k], [x - d * 80 * k, G - 110 * k], [x + d * 60 * k, G - 115 * k], [x + d * 80 * k, G - 40 * k]], { fill: '#E2B062', w: 5, seed: 1603 });
    r += circle(x + d * 80 * k, G - 120 * k, 54 * k, { fill: '#C98A3E', w: 5, seed: 1601 });
    r += circle(x + d * 78 * k, G - 118 * k, 32 * k, { fill: '#E2B062', w: 5, seed: 1605 });
    for (const lx of [-70, -40, 40, 70]) r += line([[x + d * lx * k, G - 45 * k], [x + d * lx * k, G]], { w: 10 * k, color: '#E2B062', seed: 1607 + lx }) + line([[x + d * lx * k, G - 45 * k], [x + d * lx * k, G]], { w: 3, seed: 1611 + lx, opacity: 0.5 });
    r += line([[x - d * 88 * k, G - 90 * k], [x - d * 130 * k, G - 130 * k], [x - d * 120 * k, G - 150 * k]], { w: 5, seed: 1615 });
    r += E.dot(x + d * 88 * k, G - 124 * k, 4 * k) + E.dot(x + d * 96 * k, G - 108 * k, 3 * k);
    return r;
  }
  function wolf(x, G, s = 1, o = {}) {
    const k = s, d = o.facing ?? 1;
    let r = shape([[x - d * 90 * k, G - 40 * k], [x - d * 70 * k, G - 100 * k], [x + d * 60 * k, G - 105 * k], [x + d * 80 * k, G - 45 * k]], { fill: T.grey, w: 5, seed: 1701 });
    r += shape([[x + d * 55 * k, G - 100 * k], [x + d * 70 * k, G - 150 * k], [x + d * 85 * k, G - 125 * k], [x + d * 140 * k, G - 105 * k], [x + d * 80 * k, G - 85 * k]], { fill: T.grey, w: 5, seed: 1703 });
    for (const lx of [-70, -45, 45, 70]) r += line([[x + d * lx * k, G - 45 * k], [x + d * lx * k, G]], { w: 9 * k, color: T.grey, seed: 1705 + lx });
    r += line([[x - d * 88 * k, G - 80 * k], [x - d * 140 * k, G - 60 * k]], { w: 12 * k, color: T.grey, seed: 1709 }) + E.dot(x + d * 95 * k, G - 115 * k, 4 * k);
    return r;
  }
  function deer(x, G, s = 1, o = {}) {
    const k = s, d = o.facing ?? 1;
    let r = shape([[x - d * 70 * k, G - 70 * k], [x - d * 55 * k, G - 115 * k], [x + d * 50 * k, G - 118 * k], [x + d * 65 * k, G - 72 * k]], { fill: '#C9955F', w: 5, seed: 1801 });
    r += shape([[x + d * 45 * k, G - 110 * k], [x + d * 70 * k, G - 175 * k], [x + d * 100 * k, G - 165 * k], [x + d * 75 * k, G - 105 * k]], { fill: '#C9955F', w: 5, seed: 1803 });
    r += line([[x + d * 80 * k, G - 175 * k], [x + d * 70 * k, G - 215 * k], [x + d * 55 * k, G - 225 * k]], { w: 4, seed: 1805 }) + line([[x + d * 90 * k, G - 175 * k], [x + d * 100 * k, G - 215 * k], [x + d * 118 * k, G - 222 * k]], { w: 4, seed: 1807 });
    const run = o.run ?? 0;
    for (const [lx, ph] of [[-55, 0], [-35, 1], [35, 2], [55, 3]]) { const a = run * Math.sin((o.t ?? 0) * 12 + ph) * 18; r += line([[x + d * lx * k, G - 72 * k], [x + d * (lx + a) * k, G]], { w: 6 * k, color: '#C9955F', seed: 1809 + lx }); }
    return r + E.dot(x + d * 85 * k, G - 160 * k, 3.5 * k);
  }
  function donkey(x, G, s = 1, o = {}) {
    const k = s, d = o.facing ?? 1;
    let r = shape([[x - d * 90 * k, G - 60 * k], [x - d * 80 * k, G - 125 * k], [x + d * 60 * k, G - 125 * k], [x + d * 75 * k, G - 60 * k]], { fill: '#A89C8E', w: 5, seed: 1901 });
    r += shape([[x + d * 55 * k, G - 115 * k], [x + d * 85 * k, G - 175 * k], [x + d * 130 * k, G - 130 * k], [x + d * 110 * k, G - 110 * k]], { fill: '#A89C8E', w: 5, seed: 1903 });
    r += line([[x + d * 85 * k, G - 170 * k], [x + d * 78 * k, G - 215 * k]], { w: 9 * k, color: '#A89C8E', seed: 1905 }) + line([[x + d * 98 * k, G - 168 * k], [x + d * 100 * k, G - 212 * k]], { w: 9 * k, color: '#A89C8E', seed: 1907 });
    for (const lx of [-75, -50, 45, 65]) r += line([[x + d * lx * k, G - 62 * k], [x + d * lx * k, G]], { w: 9 * k, color: '#A89C8E', seed: 1909 + lx });
    if (o.load) r += o.load(x - d * 10 * k, G - 125 * k, k);
    return r + E.dot(x + d * 108 * k, G - 145 * k, 3.5 * k);
  }
  function snake(x, G, s = 1, t = 0) {
    const pts = []; for (let i = 0; i <= 10; i++) pts.push([x - 120 * s + i * 24 * s, G - 12 * s - Math.sin(i * 0.9 + t * 4) * 12 * s]);
    return line(pts, { w: 16 * s, color: T.oliveDark, seed: 2001 }) + circle(x + 130 * s, G - 18 * s, 14 * s, { fill: T.oliveDark, w: 4, seed: 2003 }) + E.dot(x + 134 * s, G - 22 * s, 3);
  }
  function ship(x, y, s = 1, t = 0) {
    const b = Math.sin(t * 2) * 5;
    return shape([[x - 130 * s, y - 40 * s + b], [x + 130 * s, y - 40 * s + b], [x + 95 * s, y + b], [x - 95 * s, y + b]], { fill: T.wood, w: 5, seed: 2101 }) +
      line([[x, y - 40 * s + b], [x, y - 200 * s + b]], { w: 6, seed: 2103 }) +
      shape([[x + 6, y - 190 * s + b], [x + 110 * s, y - 60 * s + b], [x + 6, y - 60 * s + b]], { fill: T.clothWhite, w: 5, seed: 2105 });
  }
  function vine(x, G, s = 1) {
    let r = line([[x, G], [x - 10 * s, G - 120 * s], [x + 30 * s, G - 220 * s], [x - 20 * s, G - 300 * s]], { w: 12 * s, color: T.wood, seed: 2201 });
    for (const [dx, dy] of [[-60, -200], [50, -250], [-40, -290], [60, -160]]) {
      r += shape([[x + dx * s - 22 * s, G + dy * s], [x + dx * s, G + (dy - 30) * s], [x + dx * s + 22 * s, G + dy * s], [x + dx * s, G + (dy + 18) * s]], { fill: T.olive, w: 4, seed: 2203 + dx });
      for (let i = 0; i < 6; i++) r += circle(x + dx * s + ((i % 3) - 1) * 12 * s, G + (dy + 30 + Math.floor(i / 3) * 18) * s, 9 * s, { fill: '#7B4E8C', w: 3, seed: 2210 + i + dx });
    }
    return r;
  }
  function oliveTree(x, G, s = 1) {
    let r = line([[x, G], [x + 10 * s, G - 90 * s], [x - 8 * s, G - 160 * s]], { w: 22 * s, color: T.wood, seed: 2301 });
    r += shape([[x - 130 * s, G - 160 * s], [x - 80 * s, G - 250 * s], [x + 40 * s, G - 270 * s], [x + 130 * s, G - 200 * s], [x + 90 * s, G - 140 * s], [x - 60 * s, G - 130 * s]], { fill: T.olive, w: 5, seed: 2303 });
    for (let i = 0; i < 9; i++) r += E.dot(x - 90 * s + (i % 5) * 45 * s, G - 170 * s - Math.floor(i / 5) * 45 * s, 7 * s, T.oliveDark);
    return r;
  }
  function scroll(x, y, s = 1) {
    return shape([[x - 70 * s, y - 50 * s], [x + 70 * s, y - 50 * s], [x + 70 * s, y + 50 * s], [x - 70 * s, y + 50 * s]], { fill: T.clothWhite, w: 4, seed: 2401 }) +
      line([[x - 76 * s, y - 62 * s], [x - 76 * s, y + 62 * s]], { w: 14 * s, color: T.wood, seed: 2403 }) + line([[x + 76 * s, y - 62 * s], [x + 76 * s, y + 62 * s]], { w: 14 * s, color: T.wood, seed: 2405 }) +
      [-25, -5, 15, 35].map((dy, i) => line([[x - 50 * s, y + dy * s - 10 * s], [x + 50 * s, y + dy * s - 10 * s]], { w: 3, seed: 2407 + i, opacity: 0.5 })).join('');
  }
  function fish(x, y, s = 1, t = 0) {
    const w = Math.sin(t * 6 + x) * 6 * s;
    return shape([[x - 40 * s, y], [x, y - 20 * s], [x + 40 * s, y], [x, y + 20 * s]], { fill: T.waterDark, w: 4, seed: 2501 + Math.round(x) }) +
      shape([[x - 40 * s, y], [x - 62 * s, y - 16 * s + w], [x - 62 * s, y + 16 * s + w]], { fill: T.waterDark, w: 4, seed: 2503 + Math.round(x) }) + E.dot(x + 22 * s, y - 4 * s, 3);
  }
  function drop(x, y, s = 1, c = T.gold) { return shape([[x, y - 26 * s], [x + 16 * s, y], [x, y + 16 * s], [x - 16 * s, y]], { fill: c, w: 3, seed: 2601 + Math.round(x) }); }
  // a row of the twelve sons, faceless, standing
  function brothers(x0, x1, G, o = {}) { return E.crowd({ x0, x1, G, n: o.n ?? 6, rows: 2, H: o.H ?? 56, facing: o.facing ?? 1, faceless: true, t: o.t, walk: o.walk, arms: o.arms }); }

  Object.assign(E, { CAST, TRIBES, person, bed, inBed, crown, coffin, cave, tomb, lion, wolf, deer, donkey, snake, ship, vine, oliveTree, scroll, fish, drop, brothers });
})(typeof window !== 'undefined' ? window : globalThis);
