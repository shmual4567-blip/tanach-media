// Stage 1: 14-second silent animation test (draw-on, walk-in, expression change, prop-in, source label, push-in).
// Browser and Node compatible; needs engine/core.js loaded first (global Engine).
(function (g) {
  const E = g.Engine, T = E.T;
  const W = 1920, HH = 1080, G = Math.round(HH * 0.76), DUR = 14;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ease = (x) => { x = clamp(x); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  function frame(t) {
    let s = '';
    // camera push-in 100% -> 106% (8s..14s)
    const cam = 1 + 0.06 * ease(seg(t, 8, 14));
    let scene = '';
    scene += E.ground(W, G, { draw: ease(seg(t, 0, 0.7)) });
    const glowOp = ease(seg(t, 9, 10.2));
    if (glowOp > 0) scene += E.glow(900, 260, 280, 'gk', glowOp);
    scene += E.shtender(1180, G, { detail: 2 });
    // walk-in 1.0s..4.0s from x=-120 to x=900
    const wp = ease(seg(t, 1.0, 4.0));
    const x = -120 + (900 + 120) * wp;
    const walking = t > 1.0 && t < 4.0;
    const ph = Math.sin(t * Math.PI * 2 * 2);
    const legs = walking ? { l: 22 * ph, r: -22 * ph } : { l: 0, r: 0 };
    const bob = walking ? -Math.abs(ph) * 5 : Math.sin(t * Math.PI * 2 / 3.5) * 1.6;
    let expr = 'neutral', tilt = 0;
    if (t >= 6.0) { expr = 'wonder'; tilt = 6 * Math.sin(clamp((t - 6) / 0.3) * Math.PI); }
    if (t >= 9.0) { expr = 'joy'; tilt = 5 + 4 * Math.sin(clamp((t - 9) / 0.3) * Math.PI); }
    const blink = (t > 5.2 && t < 5.32) || (t > 11.6 && t < 11.72);
    const armSwing = walking ? -ph * 14 : 0;
    const reach = ease(seg(t, 9.2, 9.7));
    const f = E.figure({ x, ground: G, facing: 1, expr, head: 'kippah', cloth: T.clothBlue, detail: 2, seed: 31, legs, bob, tilt, blink,
      arms: { l: [12 + armSwing, 4], r: [12 - armSwing + 50 * reach, 4 + 35 * reach] } });
    scene += f.svg;
    // prop-in: thought bubble with overshoot at 6.5s
    const bp = seg(t, 6.5, 6.9);
    if (bp > 0) {
      const k = bp < 1 ? (bp < 0.7 ? bp / 0.7 * 1.06 : 1.06 - 0.06 * (bp - 0.7) / 0.3) : 1;
      const bx = x - 170, by = G - 560;
      scene += `<g transform="translate(${bx} ${by}) scale(${k.toFixed(3)}) translate(${-bx} ${-by})">` +
        E.bubble(bx, by, 190, 130, `<text x="${bx}" y="${by + 25}" text-anchor="middle" font-family="Heebo" font-weight="800" font-size="70" fill="${T.ink}">?</text>`) + `</g>`;
    }
    if (t > 9.4) scene += E.sparkle(1235, G - 250, 12) + E.sparkle(1272, G - 215, 8);
    s += E.paperBg(W, HH) + `<g transform="translate(${W / 2} ${G}) scale(${cam.toFixed(4)}) translate(${-W / 2} ${-G})">${scene}</g>`;
    // text layers (not scaled)
    const lab = ease(seg(t, 7.5, 7.8));
    if (lab > 0) s += E.sourceLabel(W, 'בראשית כה, כז', { opacity: lab.toFixed(2) });
    if (t >= 2.0 && t < 6.0) s += E.subtitle(W, HH, 'תחשבו על זה רגע.');
    if (t >= 8.0 && t < 13.6) s += E.subtitle(W, HH, 'וְיַעֲקֹב — אִישׁ תָּם, יֹשֵׁב אֹהָלִים.');
    return E.svgDoc(W, HH, s);
  }
  g.Clip = { frame, W, H: HH, DUR, FPS: 30 };
  if (typeof module !== 'undefined') module.exports = g.Clip;
})(typeof window !== 'undefined' ? window : globalThis);
