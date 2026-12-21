// Render an episode scene file with a timeline.
// Preview: node pipeline/render/episode.js preview <scene.js> <timeline.json> <outDir>   (3 stills per beat)
// Full:    node pipeline/render/episode.js full <scene.js> <timeline.json> <out.mp4> [fps]  (silent video; mux audio separately)
const { chromium } = require('playwright');
const path = require('path'); const fs = require('fs'); const { execFileSync } = require('child_process');
const root = path.resolve(__dirname, '../..');
(async () => {
  const [mode, sceneArg, tlArg, outArg, fpsArg] = process.argv.slice(2);
  const scene = path.resolve(sceneArg), tl = JSON.parse(fs.readFileSync(tlArg, 'utf8'));
  const work = mode === 'preview' ? path.resolve(outArg) : path.join(path.dirname(path.resolve(outArg)), 'frames');
  fs.mkdirSync(work, { recursive: true });
  const libs = fs.readdirSync(path.join(root, 'engine')).filter((f) => /^lib-.*\.js$/.test(f)).sort().map((f) => `<script src="file://${root}/engine/${f}"></script>`).join('');
  const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${root}/design/fonts/fonts.css">
<style>html,body{margin:0;background:#F2EDE3}</style><script>window.TIMELINE=${JSON.stringify(tl)}</script>
<script src="file://${root}/engine/core.js"></script><script src="file://${root}/engine/props.js"></script>${libs}<script src="file://${scene}"></script></head><body><div id="v"></div></body></html>`;
  const tmp = path.join(work, '_ep.html'); fs.writeFileSync(tmp, html);
  const b = await chromium.launch(); const p = await b.newPage(); await p.goto('file://' + tmp);
  const meta = await p.evaluate(async () => { await document.fonts.load('800 40px Heebo', 'אב'); return { W: Clip.W, H: Clip.H, FPS: Clip.FPS, DUR: Clip.DUR }; });
  await p.setViewportSize({ width: meta.W, height: meta.H });
  const shot = async (t, file) => { await p.evaluate((t) => { document.getElementById('v').innerHTML = Clip.frame(t); }, t); await p.screenshot({ path: file, clip: { x: 0, y: 0, width: meta.W, height: meta.H } }); };
  const t0 = Date.now();
  if (mode === 'preview') {
    for (const bt of tl.beats) for (const q of [0.2, 0.55, 0.9]) await shot(bt.start + bt.dur * q, path.join(work, `b${String(bt.id).padStart(2, '0')}-${Math.round(q * 100)}.png`));
  } else {
    const fps = Number(fpsArg || meta.FPS), N = Math.ceil(meta.DUR * fps);
    for (let i = 0; i < N; i++) { await shot(i / fps, path.join(work, String(i).padStart(6, '0') + '.png')); if (i % 500 === 0) console.log('frame', i, '/', N, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(fps), '-i', path.join(work, '%06d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'medium', '-r', String(fps), path.resolve(outArg)]);
    fs.rmSync(work, { recursive: true, force: true });
  }
  await b.close();
  console.log(JSON.stringify({ mode, seconds: (Date.now() - t0) / 1000 }));
})();
