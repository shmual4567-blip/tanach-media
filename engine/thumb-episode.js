// Generic thumbnail: one still from the episode's own scenes + English and Spanish title together (owner decision 17.12).
// Usage: node pipeline/render/svg-to-png.js engine/thumb-episode.js <out_dir>   with env THUMB_EP=<episode id>
const path = require('path'); const fs = require('fs');
const E = require('./core.js'); require('./props.js');
for (const f of fs.readdirSync(__dirname).filter((f) => /^lib-.*\.js$/.test(f)).sort()) require(path.join(__dirname, f));
globalThis.TIMELINE = { total: 1, beats: [{ id: 1, start: 0, dur: 1 }] };
const ep = process.env.THUMB_EP; const dir = path.join(__dirname, '..', 'episodes', ep);
const cfg = JSON.parse(fs.readFileSync(path.join(dir, 'publish.json'), 'utf8')).thumb;
require(path.join(__dirname, `ep-${ep}.js`));
const { T } = E; const W = 1920, H = 1080, S = 1280 / 1920;
// shrink a line to fit the panel: Heebo 800 is ~0.56 em per Latin character
const fit = (str, fs, max = 600) => (str.length * fs * 0.6 > max ? ` textLength="${max}" lengthAdjust="spacingAndGlyphs"` : '');
function textEnEs() {
  const x = 1590, f = 'font-family="Heebo" font-weight="800" text-anchor="middle" stroke-linejoin="round" paint-order="stroke"';
  const [e1, e2] = cfg.en, [s1, s2] = cfg.es;
  let s = `<path d="M${x - 300},${318} C${x - 150},${298} ${x + 105},${304} ${x + 285},${322} L${x + 278},${392} C${x + 75},${378} ${x - 140},${384} ${x - 292},${402} Z" fill="${T.gold}" opacity="0.85"/>`;
  s += `<text x="${x}" y="230" ${f}${fit(e1, 128)} font-size="128" fill="${T.subtitle}" stroke="${T.paper}" stroke-width="14">${e1}</text>`;
  s += `<text x="${x}" y="368" ${f}${fit(e2, 128)} font-size="128" fill="${T.subtitle}" stroke="${T.paper}" stroke-width="14">${e2}</text>`;
  s += `<text x="${x}" y="530" ${f}${fit(s1, 96)} font-size="96" fill="${T.deepBlue}" stroke="${T.paper}" stroke-width="12">${s1}</text>`;
  s += `<text x="${x}" y="640" ${f}${fit(s2, 96)} font-size="96" fill="${T.deepBlue}" stroke="${T.paper}" stroke-width="12">${s2}</text>`;
  const bw = 40 + cfg.badge.length * 19;
  s += `<rect x="40" y="38" width="${bw}" height="92" rx="46" fill="${T.deepBlue}"/><text x="${40 + bw / 2}" y="100" ${f} font-size="44" fill="${T.paper}">${cfg.badge}</text>`;
  return s;
}
function svg() {
  const scene = globalThis.Clip.scene(cfg.beat, cfg.p ?? 0.9, cfg.t ?? 2);
  const inner = E.paperBg(W, H) + `<g transform="translate(${cfg.dx ?? -380} ${cfg.dy ?? 0}) scale(${cfg.scale ?? 1})">${scene}</g>` +
    `<defs><linearGradient id="pf" x1="0" x2="1"><stop offset="0" stop-color="${T.paper}" stop-opacity="0"/><stop offset="0.12" stop-color="${T.paper}" stop-opacity="1"/></linearGradient></defs><rect x="1180" y="0" width="740" height="${H}" fill="url(#pf)"/>` + textEnEs();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 ${W} ${H}">${inner}</svg>`;
}
module.exports = { all: () => [{ name: 'thumb.en-es', w: 1280, h: 720, svg: svg() }] };
