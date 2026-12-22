// Parasha channel drawing engine (stage 1).
// Pure functions that return SVG markup strings. Works in Node (require) and in the browser (<script>).
// Style source of truth: .claude/skills/parasha-style/SKILL.md and design/tokens.json.
(function (g) {
  'use strict';

  // ---------- tokens (mirror of design/tokens.json) ----------
  const T = {
    paper: '#F2EDE3', paperEdge: '#E9E1D2', ink: '#1C1A17',
    skin1: '#F6DEC6', skin2: '#EAC6A3', skin3: '#C99B74',
    clothBlue: '#B3CAE0', clothWhite: '#FAF7F0', deepBlue: '#27395F',
    sand: '#DCCAA8', sandDark: '#C2AA80', olive: '#A7B38A', oliveDark: '#7E8B63',
    terracotta: '#C9744F', wood: '#8A5A3B', woodLight: '#B98556',
    gold: '#E8B54A', goldSoft: '#F6DC93', grey: '#9A9C9F',
    subtitle: '#1F2A55', night: '#27304A'
  };

  // ---------- deterministic randomness ----------
  function rng(seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const f1 = (n) => Math.round(n * 10) / 10;

  // smooth path through points (Catmull-Rom -> cubic bezier)
  function smooth(pts, closed) {
    if (pts.length < 2) return '';
    const P = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
    let d = `M${f1(P[1][0])},${f1(P[1][1])}`;
    for (let i = 1; i < P.length - 2; i++) {
      const p0 = P[i - 1], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${f1(c1[0])},${f1(c1[1])} ${f1(c2[0])},${f1(c2[1])} ${f1(p2[0])},${f1(p2[1])}`;
    }
    return closed ? d + ' Z' : d;
  }

  // hand-drawn polyline: subdivide and add gentle perpendicular wobble
  function wobblePts(points, seed, amp = 1.3, step = 34) {
    const r = rng(seed); const out = [];
    for (let i = 0; i < points.length - 1; i++) {
      const [x1, y1] = points[i], [x2, y2] = points[i + 1];
      const len = Math.hypot(x2 - x1, y2 - y1) || 1;
      const n = Math.max(1, Math.round(len / step));
      const nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
      for (let k = 0; k < n; k++) {
        const t = k / n;
        const w = (i === 0 && k === 0) ? 0 : (r() - 0.5) * 2 * amp;
        out.push([x1 + (x2 - x1) * t + nx * w, y1 + (y2 - y1) * t + ny * w]);
      }
    }
    out.push(points[points.length - 1]);
    return out;
  }

  function strokeAttrs(o) {
    const w = o.w ?? 6, c = o.color ?? T.ink;
    let s = `fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
    if (o.draw != null && o.draw < 1) s += ` pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${f1(1 - Math.max(0, o.draw)) }"`;
    if (o.opacity != null) s += ` opacity="${o.opacity}"`;
    return s;
  }

  function line(points, o = {}) {
    return `<path d="${smooth(wobblePts(points, o.seed ?? 1, o.amp ?? 1.3))}" ${strokeAttrs(o)}/>`;
  }

  // closed shape with "hand-coloured" fill: fill slightly offset/shrunk so it misses the outline a bit
  function shape(points, o = {}) {
    const seed = o.seed ?? 7; let s = '';
    const op = o.fillOpacity ?? 1;
    if (o.fill && op > 0) {
      const cx = points.reduce((a, p) => a + p[0], 0) / points.length;
      const cy = points.reduce((a, p) => a + p[1], 0) / points.length;
      const k = o.shrink ?? 0.97, dx = o.fdx ?? 3, dy = o.fdy ?? 3;
      const fp = points.map(([x, y]) => [cx + (x - cx) * k + dx, cy + (y - cy) * k + dy]);
      const fill = o.fadeTo ? `url(#${o.fadeTo})` : o.fill;
      s += `<path d="${smooth(wobblePts([...fp, fp[0]], seed + 3, 1.0), true)}" fill="${fill}" stroke="none" opacity="${op}"/>`;
    }
    if (o.stroke !== false) s += `<path d="${smooth(wobblePts([...points, points[0]], seed, o.amp ?? 1.3), true)}" ${strokeAttrs(o)}/>`;
    return s;
  }

  function circle(cx, cy, r, o = {}) {
    const R = rng(o.seed ?? 3); const n = 28; const start = R() * Math.PI * 2; const pts = [];
    for (let i = 0; i <= n + 1; i++) { // slight overshoot = hand-closed circle
      const a = start + (i / n) * Math.PI * 2 * 1.02;
      const rr = r * (1 + (R() - 0.5) * 0.025);
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    let s = '';
    if (o.fill && (o.fillOpacity ?? 1) > 0) s += `<circle cx="${f1(cx + (o.fdx ?? 2))}" cy="${f1(cy + (o.fdy ?? 2))}" r="${f1(r * 0.97)}" fill="${o.fill}" opacity="${o.fillOpacity ?? 1}"/>`;
    if (o.stroke !== false) s += `<path d="${smooth(pts)}" ${strokeAttrs(o)}/>`;
    return s;
  }

  function dot(x, y, r, c = T.ink) { return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c}"/>`; }

  // ---------- expressions (skill table) ----------
  const EXPR = {
    neutral:  { brow: [0, 0],    eye: 1,   look: [0, 0],    mouth: 'flat' },
    joy:      { brow: [0, 0], lift: 3, eye: 1,   look: [0, 0],    mouth: 'smile' },
    sad:      { brow: [12, 12],  eye: 1,   look: [0, 2.5],  mouth: 'frown' },
    worry:    { brow: [14, 6],   eye: 1,   look: [0, 0],    mouth: 'wave' },
    wonder:   { brow: [0, 0], lift: 7, eye: 1.2, look: [0, -1],   mouth: 'o' },
    firm:     { brow: [-14, -14],eye: 1,   look: [0, 0],    mouth: 'flat' },
    thinking: { brow: [0, 0], liftOne: 8,  eye: 1,   look: [2.5, -2], mouth: 'side' },
    tears:    { brow: [12, 12],  eye: 1,   look: [0, 2.5],  mouth: 'frown', tear: true },
    intent:   { brow: [2, 2],    eye: 0,   look: [0, 0],    mouth: 'calm' }
  };

  // ---------- figure ----------
  // f = { x, ground, H, facing(1 right/-1 left), expr, kind:'modern'|'robe', skin, cloth, cloth2, head:'kippah'|'cloth'|'none',
  //       headColor, beard, belt, faceless, detail(1..3), seed, arms:{l:[up,low],r:[up,low]}, legs:{l,r}, bob, tilt, blink, draw }
  function figure(f) {
    const H = f.H ?? 110, r = H / 2, x = f.x, G = f.ground, dir = f.facing ?? 1;
    const det = f.detail ?? 1, seed = f.seed ?? 11, d = f.draw;
    const lw = f.lw ?? 6;
    const robe = f.kind === 'robe';
    const legLen = robe ? 0.55 * H : 1.45 * H;
    const bodyH = robe ? 2.15 * H : 1.3 * H;
    const hipY = G - legLen + (f.bob ?? 0);
    const bodyTop = hipY - bodyH;
    const bodyW = robe ? 0.86 * H : 0.8 * H;
    const hy = bodyTop - 0.06 * H - r; // head centre y
    const hx = x + (f.lean ?? 0);
    let s = `<g>`;

    // legs
    const legs = f.legs ?? { l: 0, r: 0 };
    const leg = (side, ang, sd) => {
      const x0 = x + side * 0.17 * H, a = (ang + side * 3) * Math.PI / 180;
      const x1 = x0 + Math.sin(a) * legLen, y1 = hipY + Math.cos(a) * legLen;
      let p = line([[x0, hipY - 4], [x1, Math.min(y1, G)]], { w: lw, seed: seed + sd, draw: d });
      if (det >= 2) p += line([[x1, Math.min(y1, G)], [x1 + dir * 0.17 * H, Math.min(y1, G)]], { w: lw, seed: seed + sd + 1, draw: d });
      return p;
    };
    s += leg(-1, legs.l, 21) + leg(1, legs.r, 23);

    // body
    let body;
    if (robe) {
      const bw2 = 1.26 * H;
      body = [[x - bodyW / 2, bodyTop], [x + bodyW / 2, bodyTop], [x + bw2 / 2, hipY], [x - bw2 / 2, hipY]];
    } else {
      body = [[x - bodyW / 2, bodyTop], [x + bodyW / 2, bodyTop], [x + bodyW / 2, hipY], [x - bodyW / 2, hipY]];
    }
    s += shape(body, { fill: f.cloth ?? T.clothBlue, fadeTo: (det >= 3 && f.fadeId) ? f.fadeId : null, w: lw, seed: seed + 31, draw: d, fillOpacity: d != null ? Math.max(0, (d - 0.6) / 0.4) : 1 });
    if (robe && det >= 2 && f.cloth2) { // mantle stripe
      s += line([[x - bodyW * 0.18, bodyTop + 4], [x - bodyW * 0.28, hipY - 6]], { w: 14, color: f.cloth2, seed: seed + 33, opacity: 0.9 });
      s += line([[x + bodyW * 0.18, bodyTop + 4], [x + bodyW * 0.28, hipY - 6]], { w: 14, color: f.cloth2, seed: seed + 34, opacity: 0.9 });
    }
    if (f.belt) {
      const by = bodyTop + bodyH * 0.42;
      s += line([[x - bodyW * 0.56, by], [x + bodyW * 0.56, by + 2]], { w: det >= 2 ? 9 : 5, color: f.belt, seed: seed + 35 });
    }

    // arms (angles in degrees from hanging-down; positive = outward/forward per side)
    const noArms = f.arms === false; // caller draws the arms itself (uses the returned shoulders)
    const arms = (noArms ? null : f.arms) ?? { l: [14, 6], r: [14, 6] };
    const arm = (side, ang, sd) => {
      const sx = x + side * bodyW / 2, sy = bodyTop + 0.12 * H;
      const a1 = ang[0] * Math.PI / 180, a2 = (ang[0] + ang[1]) * Math.PI / 180;
      const L1 = 0.66 * H, L2 = 0.6 * H;
      const ex = sx + side * Math.sin(a1) * L1, ey = sy + Math.cos(a1) * L1;
      const hx2 = ex + side * Math.sin(a2) * L2, hy2 = ey + Math.cos(a2) * L2;
      let p = line([[sx, sy], [ex, ey], [hx2, hy2]], { w: lw, seed: seed + sd, draw: d });
      if (det >= 2) p += circle(hx2, hy2, 0.075 * H, { w: lw * 0.75, seed: seed + sd + 2, fill: f.skin ?? T.skin1, fdx: 0, fdy: 0, draw: d });
      return { p, hand: [hx2, hy2], shoulder: [sx, sy] };
    };
    const A = arm(-1, arms.l, 41), B = arm(1, arms.r, 45);
    if (!noArms) s += A.p + B.p;

    // head (with tilt)
    const tilt = (f.tilt ?? 0) * dir;
    s += `<g transform="rotate(${f1(tilt)} ${f1(hx)} ${f1(hy + r)})">`;
    if (f.head === 'cloth') { // back of head-cloth, falls to shoulders
      s += shape([[hx - r * 1.08, hy - r * 0.2], [hx - r * 0.95, hy - r * 0.95], [hx, hy - r * 1.22], [hx + r * 0.95, hy - r * 0.95], [hx + r * 1.08, hy - r * 0.2], [hx + r * 1.2, hy + r * 1.35], [hx - r * 1.2, hy + r * 1.35]],
        { fill: f.headColor ?? T.clothWhite, w: lw, seed: seed + 51, draw: d, shrink: 0.98 });
    }
    s += circle(hx, hy, r, { fill: f.skin ?? T.skin1, w: lw, seed: seed + 53, draw: d, fillOpacity: d != null ? Math.max(0, (d - 0.6) / 0.4) : 1 });

    if (f.beard) {
      s += shape([[hx - r * 0.62, hy + r * 0.28], [hx - r * 0.5, hy + r * 0.85], [hx - r * 0.15, hy + r * 1.35], [hx + dir * r * 0.05, hy + r * 1.5], [hx + r * 0.2, hy + r * 1.32], [hx + r * 0.52, hy + r * 0.85], [hx + r * 0.62, hy + r * 0.28], [hx, hy + r * 0.62]],
        { fill: f.beard, w: lw * 0.8, seed: seed + 57, draw: d, shrink: 1, fdx: 0, fdy: 0 });
    }

    // face
    if (!f.faceless && (d == null || d > 0.8)) {
      const e = EXPR[f.expr ?? 'neutral'] || EXPR.neutral;
      const off = dir * 0.07 * H, sp = 0.19 * H, ey = hy - 0.02 * H;
      const [lx, ly] = e.look;
      for (const side of [-1, 1]) {
        const ex = hx + off + side * sp;
        if (e.eye === 0 || f.blink) s += line([[ex - 6, ey + 1], [ex, ey + 4], [ex + 6, ey + 1]], { w: 3.5, seed: seed + 60 + side, amp: 0.2 });
        else s += dot(ex + dir * lx, ey + ly, 0.06 * H * e.eye);
        if (det >= 1) { // brows
          const bAng = (side === -1 ? e.brow[0] : e.brow[1]);
          const by = ey - 0.17 * H - (e.lift ?? 0) - (side === 1 ? (e.liftOne ?? 0) : 0); const L = 0.16 * H / 2;
          const rad = bAng * Math.PI / 180 * side;
          s += line([[ex - Math.cos(rad) * L, by - Math.sin(rad) * L], [ex + Math.cos(rad) * L, by + Math.sin(rad) * L]], { w: 3.5, seed: seed + 64 + side, amp: 0.2 });
        }
      }
      const mx = hx + off, my = hy + 0.28 * H * (f.beard ? 0.85 : 1);
      const mw = 0.13 * H;
      const m = e.mouth;
      if (m === 'smile') s += `<path d="M${f1(mx - mw)},${f1(my - 2)} Q${f1(mx)},${f1(my + 10)} ${f1(mx + mw)},${f1(my - 2)}" ${strokeAttrs({ w: 3.5 })}/>`;
      else if (m === 'frown') s += `<path d="M${f1(mx - mw)},${f1(my + 5)} Q${f1(mx)},${f1(my - 5)} ${f1(mx + mw)},${f1(my + 5)}" ${strokeAttrs({ w: 3.5 })}/>`;
      else if (m === 'wave') s += `<path d="M${f1(mx - mw)},${f1(my)} q${f1(mw / 2)},-5 ${f1(mw)},0 t${f1(mw)},0" ${strokeAttrs({ w: 3.5 })}/>`;
      else if (m === 'o') s += circle(mx, my + 2, 0.045 * H, { w: 3.5, seed: seed + 70 });
      else if (m === 'side') s += line([[mx + dir * mw * 0.1, my + 1], [mx + dir * mw * 1.1, my - 2]], { w: 3.5, seed: seed + 71, amp: 0.2 });
      else if (m === 'calm') s += `<path d="M${f1(mx - mw * 0.8)},${f1(my)} Q${f1(mx)},${f1(my + 4)} ${f1(mx + mw * 0.8)},${f1(my)}" ${strokeAttrs({ w: 3.5 })}/>`;
      else s += line([[mx - mw * 0.8, my + 1], [mx + mw * 0.8, my + 1]], { w: 3.5, seed: seed + 72, amp: 0.3 });
      if (e.tear) s += `<path d="M${f1(hx + off + sp + 2)},${f1(ey + 9)} q-5,10 0,13 q5,-3 0,-13" fill="#8FB3D9" stroke="${T.ink}" stroke-width="2"/>`;
    }

    // headwear front
    if (f.head === 'kippah') {
      const a0 = -Math.PI * 0.80, a1 = -Math.PI * 0.20; const pts = [];
      for (let i = 0; i <= 10; i++) { const a = a0 + (a1 - a0) * i / 10; pts.push([hx + Math.cos(a) * (r + 1), hy + Math.sin(a) * (r + 1)]); }
      s += `<path d="${smooth(pts)} Z" fill="${f.headColor ?? T.deepBlue}" stroke="${T.ink}" stroke-width="${lw * 0.7}" stroke-linejoin="round"/>`;
    } else if (f.head === 'cloth') {
      const pts = [];
      for (let i = 0; i <= 12; i++) { const a = -Math.PI * 0.97 + Math.PI * 0.94 * i / 12; pts.push([hx + Math.cos(a) * (r * 1.06), hy + Math.sin(a) * (r * 1.06)]); }
      pts.push([hx + r * 0.95, hy - r * 0.32], [hx, hy - r * 0.5], [hx - r * 0.95, hy - r * 0.32]);
      s += shape(pts, { fill: f.headColor ?? T.clothWhite, w: lw, seed: seed + 81, shrink: 1, fdx: 0, fdy: 0, draw: d });
      if (det >= 2) s += line([[hx - r * 0.98, hy - r * 0.36], [hx, hy - r * 0.52], [hx + r * 0.98, hy - r * 0.36]], { w: 8, color: f.band ?? T.deepBlue, seed: seed + 83 });
    }
    s += `</g></g>`;
    return { svg: `<g class="fig">${s}</g>`, hands: { l: A.hand, r: B.hand }, shoulders: { l: A.shoulder, r: B.shoulder }, head: [hx, hy], top: hy - r };
  }

  // ---------- scenery & props ----------
  function ground(W, y, o = {}) {
    return line([[W * 0.03, y], [W * 0.35, y + 3], [W * 0.68, y - 2], [W * 0.97, y + 1]], { w: o.w ?? 3.5, seed: o.seed ?? 5, amp: 1.6, draw: o.draw });
  }
  function glow(cx, cy, r, id, op = 1) {
    return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#FFF3C8" stop-opacity="${0.95 * op}"/><stop offset="0.35" stop-color="${T.goldSoft}" stop-opacity="${0.55 * op}"/><stop offset="1" stop-color="${T.goldSoft}" stop-opacity="0"/></radialGradient></defs><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id})"/>`;
  }
  function sparkle(x, y, s = 14, c = T.gold) {
    // a round twinkle (dot + soft ring). Never a "+" or "x" shape: nothing that can read as a cross.
    return `<circle cx="${x}" cy="${y}" r="${(s * 0.7).toFixed(1)}" fill="${c}" opacity="0.35"/><circle cx="${x}" cy="${y}" r="${(s * 0.38).toFixed(1)}" fill="${c}"/>`;
  }
  function tent(x, G, w, o = {}) { // simple desert tent
    const det = o.detail ?? 1, h = w * 0.62, sd = o.seed ?? 91; let s = '';
    s += shape([[x - w / 2, G], [x - w * 0.36, G - h * 0.72], [x - w * 0.05, G - h], [x + w * 0.42, G - h * 0.78], [x + w / 2, G]], { fill: o.fill ?? T.sand, w: 5, seed: sd, draw: o.draw });
    s += shape([[x - w * 0.12, G], [x - w * 0.04, G - h * 0.55], [x + w * 0.1, G]], { fill: det >= 2 ? T.wood : '#5E4632', fillOpacity: 0.85, w: 4, seed: sd + 2, draw: o.draw });
    if (det >= 2) for (let i = 0; i < 3; i++) s += line([[x - w * (0.3 - i * 0.04), G - h * (0.62 - i * 0.18)], [x + w * (0.33 - i * 0.03), G - h * (0.66 - i * 0.18)]], { w: 3, color: o.stripe ?? T.sandDark, seed: sd + 5 + i, opacity: 0.9 });
    return s;
  }
  function palm(x, G, h, o = {}) {
    const sd = o.seed ?? 101; let s = '';
    s += line([[x, G], [x + 6, G - h * 0.5], [x + 18, G - h]], { w: 7, color: o.detail >= 2 ? T.wood : T.ink, seed: sd, draw: o.draw });
    if (o.detail >= 2) s += line([[x, G], [x + 6, G - h * 0.5], [x + 18, G - h]], { w: 3, seed: sd + 1, opacity: 0.5 });
    const tx = x + 18, ty = G - h;
    for (const [dx, dy] of [[-95, 30], [-70, -25], [0, -45], [75, -22], [100, 35]]) {
      s += `<path d="M${tx},${ty} Q${tx + dx * 0.5},${ty + dy - 35} ${tx + dx},${ty + dy}" fill="none" stroke="${T.oliveDark}" stroke-width="${o.detail >= 2 ? 12 : 8}" stroke-linecap="round"/>`;
    }
    return s;
  }
  function shtender(x, G, o = {}) { // lectern with open book
    const det = o.detail ?? 1, sd = o.seed ?? 121; let s = '';
    s += line([[x, G], [x, G - 180]], { w: 6, seed: sd }) + line([[x - 45, G], [x + 45, G]], { w: 6, seed: sd + 1 });
    s += shape([[x - 70, G - 170], [x + 70, G - 200], [x + 70, G - 186], [x - 70, G - 156]], { fill: det >= 2 ? T.woodLight : T.wood, w: 5, seed: sd + 2 });
    // open book
    s += shape([[x - 66, G - 178], [x - 4, G - 214], [x - 2, G - 196], [x - 64, G - 162]], { fill: T.clothWhite, w: 4, seed: sd + 4, shrink: 1 });
    s += shape([[x + 2, G - 198], [x + 66, G - 226], [x + 66, G - 208], [x + 4, G - 180]], { fill: T.clothWhite, w: 4, seed: sd + 6, shrink: 1 });
    if (det >= 2) for (let i = 0; i < 3; i++) {
      s += line([[x - 52, G - 177 - i * 7 + 0], [x - 16, G - 197 - i * 7]], { w: 2.5, seed: sd + 10 + i, opacity: 0.55, amp: 0.3 });
      s += line([[x + 16, G - 198 - i * 7], [x + 54, G - 215 - i * 7]], { w: 2.5, seed: sd + 20 + i, opacity: 0.55, amp: 0.3 });
    }
    return s;
  }
  function bubble(x, y, w, h, inner, o = {}) {
    const sd = o.seed ?? 141; const pts = [];
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; const k = 1 + (i % 2 ? 0.08 : -0.02); pts.push([x + Math.cos(a) * w / 2 * k, y + Math.sin(a) * h / 2 * k]); }
    return shape(pts, { fill: '#FFFFFF', w: 4, seed: sd, shrink: 1, fdx: 0, fdy: 0 }) + circle(x + w * 0.42, y + h * 0.62, 9, { w: 3.5, fill: '#fff', seed: sd + 1 }) + circle(x + w * 0.55, y + h * 0.82, 6, { w: 3, fill: '#fff', seed: sd + 2 }) + inner;
  }
  function heart(x, y, s, c = T.terracotta) {
    return `<path d="M${x},${y + s * 0.35} C${x - s},${y - s * 0.4} ${x - s * 0.35},${y - s} ${x},${y - s * 0.45} C${x + s * 0.35},${y - s} ${x + s},${y - s * 0.4} ${x},${y + s * 0.35} Z" fill="${c}" stroke="${T.ink}" stroke-width="3.5" stroke-linejoin="round"/>`;
  }

  // ---------- text layers ----------
  function subtitle(W, Hh, text, o = {}) {
    const y = Hh * (o.y ?? 0.865), fs = o.size ?? Math.round(Hh * 0.05);
    const dirAttr = /[֐-׿]/.test(text) ? 'rtl' : 'ltr';
    return `<text x="${W / 2}" y="${y}" text-anchor="middle" direction="${dirAttr}" font-family="Heebo" font-weight="800" font-size="${fs}" fill="${T.subtitle}" stroke="${T.paper}" stroke-width="${Math.round(fs * 0.16)}" paint-order="stroke" stroke-linejoin="round">${esc(text)}</text>`;
  }
  function sourceLabel(W, text, o = {}) {
    const x = o.x ?? W - 70, y = o.y ?? 92, fs = o.size ?? 40;
    return `<g opacity="${o.opacity ?? 1}"><text x="${x}" y="${y}" text-anchor="start" direction="rtl" font-family="Frank Ruhl Libre" font-weight="700" font-size="${fs}" fill="${T.deepBlue}">${esc(text)}</text>` +
      line([[x - fs * text.length * 0.5, y + 14], [x, y + 12]], { w: 3, color: T.gold, seed: 777, amp: 0.8 }) + `</g>`;
  }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  function paperBg(W, Hh, o = {}) {
    let s = `<rect width="${W}" height="${Hh}" fill="${T.paper}"/>`;
    if (o.texture) s += `<filter id="ptex"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.28  0 0 0 0.06 0"/></filter><rect width="${W}" height="${Hh}" filter="url(#ptex)"/>`;
    return s;
  }
  function fadeDef(id, c1, c2) {
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>`;
  }
  function svgDoc(W, Hh, inner) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}">${inner}</svg>`;
  }

  g.Engine = { T, EXPR, rng, line, shape, circle, dot, figure, ground, glow, sparkle, tent, palm, shtender, bubble, heart, subtitle, sourceLabel, paperBg, fadeDef, svgDoc };
  if (typeof module !== 'undefined') module.exports = g.Engine;
})(typeof window !== 'undefined' ? window : globalThis);
