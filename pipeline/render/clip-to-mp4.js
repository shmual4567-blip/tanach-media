// Render an engine clip (global Clip with frame(t)) to PNG frames, then MP4 via ffmpeg.
// Usage: node pipeline/render/clip-to-mp4.js engine/stage1-clip.js out/clip.mp4
const { chromium } = require('playwright');
const path = require('path'); const fs = require('fs'); const { execFileSync } = require('child_process');
const root = path.resolve(__dirname, '../..');
(async () => {
  const clipFile = path.resolve(process.argv[2]); const outMp4 = path.resolve(process.argv[3] || 'out/clip.mp4');
  const frameDir = path.join(path.dirname(outMp4), 'clip-frames'); fs.mkdirSync(frameDir, { recursive: true });
  const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${root}/design/fonts/fonts.css">
<style>html,body{margin:0;background:#F2EDE3}</style><script src="file://${root}/engine/core.js"></script><script src="file://${clipFile}"></script></head><body><div id="v"></div></body></html>`;
  const tmp = path.join(frameDir, '_clip.html'); fs.writeFileSync(tmp, html);
  const t0 = Date.now(); const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + tmp);
  const meta = await p.evaluate(async () => { await document.fonts.load('800 40px Heebo', 'אב'); await document.fonts.load('700 40px "Frank Ruhl Libre"', 'אב'); return { W: Clip.W, H: Clip.H, DUR: Clip.DUR, FPS: Clip.FPS }; });
  await p.setViewportSize({ width: meta.W, height: meta.H });
  const N = Math.round(meta.DUR * meta.FPS);
  for (let i = 0; i < N; i++) {
    await p.evaluate((t) => { document.getElementById('v').innerHTML = Clip.frame(t); }, i / meta.FPS);
    await p.screenshot({ path: path.join(frameDir, String(i).padStart(5, '0') + '.png'), clip: { x: 0, y: 0, width: meta.W, height: meta.H } });
  }
  await b.close(); const cap = (Date.now() - t0) / 1000;
  const t1 = Date.now();
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(meta.FPS), '-i', path.join(frameDir, '%05d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-r', String(meta.FPS), outMp4]);
  console.log(JSON.stringify({ frames: N, capture_seconds: cap, encode_seconds: (Date.now() - t1) / 1000, out: outMp4 }));
})();
