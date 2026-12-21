// Shared episode runner: beat lookup from global TIMELINE, slow camera push-in, paper fade between beats.
// Scene files call Episode.make(S) where S[id] = (p, t) => svg, p = 0..1 progress in the beat, t = absolute time.
(function (g) {
  'use strict';
  const E = g.Engine, T = E.T;
  const W = 1920, HH = 1080, G = Math.round(HH * 0.76);
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ease = (x) => { x = clamp(x); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const lerp = (a, b, k) => a + (b - a) * k;
  const walkLegs = (t, on, a = 22) => { const ph = Math.sin(t * Math.PI * 4); return on ? { legs: { l: a * ph, r: -a * ph }, bob: -Math.abs(ph) * 4 } : { legs: { l: 0, r: 0 }, bob: Math.sin(t * 1.8) * 1.5 }; };

  function make(S, o = {}) {
    const find = (tt) => { const B = g.TIMELINE.beats; for (let i = B.length - 1; i >= 0; i--) if (tt >= B[i].start) return B[i]; return null; };
    function frame(tt) {
      const b = find(tt);
      let s = E.paperBg(W, HH);
      if (!b) return E.svgDoc(W, HH, s + E.ground(W, G, { draw: clamp(tt / 0.6) }));
      const lt = tt - b.start, p = clamp(lt / b.dur);
      const cam = 1 + (o.push ?? 0.04) * ease(p);
      const fn = S[b.id] || (() => '');
      s += `<g transform="translate(${W / 2} ${G}) scale(${cam.toFixed(4)}) translate(${-W / 2} ${-G})">${fn(p, tt)}</g>`;
      const fade = 1 - clamp(lt / 0.35);
      if (fade > 0 && b.id !== 1) s += `<rect width="${W}" height="${HH}" fill="${T.paper}" opacity="${fade.toFixed(3)}"/>`;
      return E.svgDoc(W, HH, s);
    }
    g.Clip = { frame, scene: (id, p, t) => (S[id] ? S[id](p, t) : ''), W, H: HH, FPS: 24, get DUR() { return g.TIMELINE.total; } };
    return g.Clip;
  }
  // closing "follow the channel" beat: the modern narrator waves, a heart pops in
  function cta(p, t) {
    let s = E.ground(W, G, { seed: 27 });
    const wave = Math.sin(t * 6) * 18 * ease(seg(p, 0.15, 0.3));
    s += E.figure({ x: 960, ground: G, H: 110, facing: 1, expr: 'joy', head: 'kippah', cloth: T.clothBlue, detail: 2, seed: 31, arms: { l: [12, 4], r: [150 + wave, -20] }, blink: p > 0.6 && p < 0.63 }).svg;
    s += endIcons(p, t);
    return s;
  }
  // subscribe (red button with a bell), like (thumbs up), comment (speech bubble) - pop in one after another, each gets a "tap"
  function endIcons(p, t) {
    const ink = T.ink, sw = 5; let s = '';
    const pop = (k) => (k <= 0 ? 0 : k < 1 ? k * 1.08 : 1);
    const tap = (a) => { const k = seg(p, a, a + 0.06); return k > 0 && k < 1 ? 1 - 0.12 * Math.sin(k * Math.PI) : 1; };
    const icons = [
      [0.30, 1260, `<rect x="-120" y="-52" width="240" height="104" rx="34" fill="#D93A2B" stroke="${ink}" stroke-width="${sw}"/>` +
        `<path d="M-22,18 C-22,-8 -16,-30 0,-30 C16,-30 22,-8 22,18 L30,26 L-30,26 Z" fill="#FFFFFF" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>` +
        `<circle cx="0" cy="34" r="7" fill="#FFFFFF" stroke="${ink}" stroke-width="4"/>`],
      [0.42, 1500, `<circle cx="0" cy="0" r="62" fill="#FFFFFF" stroke="${ink}" stroke-width="${sw}"/>` +
        `<path d="M-34,-2 L-14,-2 L-14,38 L-34,38 Z" fill="${T.deepBlue}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>` +
        `<path d="M-14,-2 L2,-34 C6,-42 18,-40 16,-28 L12,-10 L32,-10 C42,-10 44,0 40,8 L32,32 C30,38 26,40 20,40 L-14,40 Z" fill="${T.goldSoft}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>`],
      [0.54, 1700, `<path d="M-60,-46 L60,-46 C70,-46 74,-40 74,-32 L74,22 C74,30 70,36 60,36 L-10,36 L-36,60 L-30,36 L-60,36 C-70,36 -74,30 -74,22 L-74,-32 C-74,-40 -70,-46 -60,-46 Z" fill="#FFFFFF" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>` +
        `<circle cx="-30" cy="-5" r="9" fill="${ink}"/><circle cx="0" cy="-5" r="9" fill="${ink}"/><circle cx="30" cy="-5" r="9" fill="${ink}"/>`],
    ];
    for (const [a, x, svg] of icons) {
      const k = pop(seg(p, a, a + 0.08)); if (k <= 0) continue;
      s += `<g transform="translate(${x} 330) scale(${(k * tap(a + 0.12)).toFixed(3)})">${svg}</g>`;
    }
    return s;
  }
  // a thick arm drawn from a shoulder to a point (used for gestures the figure rig can't pose, e.g. crossed hands)
  function arm(from, to, cloth, skin) {
    return E.line([from, to], { w: 20, color: T.ink, seed: 3001 }) + E.line([from, to], { w: 13, color: cloth, seed: 3001 }) + E.circle(to[0], to[1], 9, { fill: skin, w: 4, seed: 3003 });
  }
  // a soft gold light from above (Hashem is never drawn)
  function light(x, k = 1, id = 'lt') { return k > 0 ? E.glow(x, 120, 520, id, 0.9 * k) : ''; }
  function stars(n, k, seed = 7) { if (k <= 0) return ''; const r = E.rng(seed); let s = ''; for (let i = 0; i < n; i++) s += E.sparkle(r() * W, 60 + r() * 380, 8 + r() * 8, T.goldSoft); return `<g opacity="${k.toFixed(2)}">${s}</g>`; }
  g.Episode = { make, cta, endIcons, arm, light, stars, W, HH, G, clamp, ease, seg, lerp, walkLegs };
})(typeof window !== 'undefined' ? window : globalThis);
