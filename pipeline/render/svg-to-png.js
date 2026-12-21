// Render SVG frames to PNG with Playwright, using the channel fonts from design/fonts.
// Usage: node pipeline/render/svg-to-png.js <module exporting all()> <outDir>
const { chromium } = require('playwright');
const path = require('path'); const fs = require('fs');
const root = path.resolve(__dirname, '../..');

async function renderAll(frames, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const fontsCss = path.join(root, 'design/fonts/fonts.css');
  const b = await chromium.launch();
  const page = await b.newPage();
  for (const f of frames) {
    await page.setViewportSize({ width: f.w, height: f.h });
    const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${fontsCss}"><style>html,body{margin:0;background:#F2EDE3}</style></head><body>${f.svg}</body></html>`;
    const tmp = path.join(outDir, '_frame.html'); fs.writeFileSync(tmp, html);
    await page.goto('file://' + tmp);
    await page.evaluate(async () => { await document.fonts.load('800 40px Heebo', 'אב'); await document.fonts.load('700 40px "Frank Ruhl Libre"', 'אב'); await document.fonts.ready; });
    await page.screenshot({ path: path.join(outDir, f.name + '.png'), clip: { x: 0, y: 0, width: f.w, height: f.h } });
    fs.unlinkSync(tmp);
  }
  await b.close();
}
module.exports = { renderAll };
if (require.main === module) {
  const mod = require(path.resolve(process.argv[2]));
  renderAll(mod.all(), path.resolve(process.argv[3] || 'out/frames')).then(() => console.log('done'));
}
