// Vertical short (1080x1920) cut from an episode: same scenes, cropped camera, burned-in subtitles per language.
// Usage: node pipeline/render/short.js <episodeDir> <scene.js> <timeline.json> <shortId> <lang> <outDir> [fps] [--preview]
const { chromium } = require('playwright');
const path = require('path'); const fs = require('fs'); const { execFileSync } = require('child_process');
const root = path.resolve(__dirname, '../..');
const [epDir, sceneArg, tlArg, sid, lang, outDir, fpsArg, prev] = process.argv.slice(2);
const tl = JSON.parse(fs.readFileSync(tlArg, 'utf8'));
const sh = JSON.parse(fs.readFileSync(path.join(epDir, 'shorts.json'), 'utf8')).shorts.find((s) => s.id === sid);
const script = JSON.parse(fs.readFileSync(path.join(epDir, `script.${lang}.json`), 'utf8'));
const beats = sh.beats.map((id) => tl.beats.find((b) => b.id === id));
const T0 = beats[0].start, T1 = beats[beats.length - 1].start + beats[beats.length - 1].dur, END = 2.2, DUR = T1 - T0 + END;
// subtitle cues: split each beat's text into short chunks, timed by character share of that language's narration length
const cues = [];
for (const b of beats) {
  const text = script.beats.find((x) => x.id === b.id).text;
  const parts = text.split(/(?<=[.,!?:;¿¡])\s+/).flatMap((p) => p.length > 42 ? p.split(/\s+(?=\S+$)|(?<=^.{20,42})\s+/) : [p]);
  const chunks = []; let cur = '';
  for (const p of parts) { if ((cur + ' ' + p).trim().length <= 42) cur = (cur + ' ' + p).trim(); else { if (cur) chunks.push(cur); cur = p; } }
  if (cur) chunks.push(cur);
  const total = chunks.reduce((a, c) => a + c.length, 0), L = b.lens[lang]; let t = b.start - T0;
  for (const c of chunks) { const d = L * c.length / total; cues.push({ a: t, b: t + d, text: c }); t += d; }
}
cues.push({ a: T1 - T0 + 0.2, b: DUR, text: sh.end[lang], end: true });
const W = 1080, H = 1920, VW = 1080 * 1080 / 1920; // crop width in scene units
(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const frames = path.join(outDir, `frames-${sid}-${lang}`); fs.mkdirSync(frames, { recursive: true });
  const libs = fs.readdirSync(path.join(root, 'engine')).filter((f) => /^lib-.*\.js$/.test(f)).sort().map((f) => `<script src="file://${root}/engine/${f}"></script>`).join('');
  const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${root}/design/fonts/fonts.css">
<style>html,body{margin:0;background:#F2EDE3}#v,#s{position:absolute;left:0;top:0;width:${W}px;height:${H}px}</style>
<script>window.NO_AUTOCAM=true;window.TIMELINE=${JSON.stringify(tl)}</script><script src="file://${root}/engine/core.js"></script><script src="file://${root}/engine/props.js"></script>${libs}<script src="file://${path.resolve(sceneArg)}"></script></head>
<body><div id="v"></div><div id="s"></div></body></html>`;
  const tmp = path.join(frames, '_s.html'); fs.writeFileSync(tmp, html);
  const br = await chromium.launch(); const p = await br.newPage(); await p.setViewportSize({ width: W, height: H });
  await p.goto('file://' + path.resolve(tmp)); await p.evaluate(async () => { await document.fonts.load('800 40px Heebo', 'אב'); });
  const draw = async (lt) => {
    const tt = T0 + Math.min(lt, T1 - T0 - 0.01);
    const b = [...beats].reverse().find((x) => tt >= x.start) || beats[0];
    const cx = sh.cx[String(b.id)] ?? 960;
    const cue = cues.find((c) => lt >= c.a && lt < c.b);
    await p.evaluate(({ tt, cx, VW, cue, lt, T, W, H, Z, SUBY }) => {
      let svg = Clip.frame(tt).replace(/width="1920" height="1080" viewBox="0 0 1920 1080"/, `width="${W}" height="${H}" viewBox="${cx - VW / 2 / Z} ${1051 - 1080 / Z} ${VW / Z} ${1080 / Z}" preserveAspectRatio="xMidYMid slice"`);
      document.getElementById('v').innerHTML = svg;
      const E = Engine; let s = '';
      if (cue && cue.end) s += `<rect width="${W}" height="${H}" fill="${E.T.paper}" opacity="${Math.min(0.85, (lt - cue.a) / 0.4 * 0.85).toFixed(2)}"/>`;
      let html = '';
      if (cue) {
        const fs = cue.end ? 84 : 72, top = cue.end ? H * 0.44 : H * SUBY;
        const sh = [];
        for (let a = 0; a < 16; a++) { const r = fs * 0.12; sh.push(`${(Math.cos(a / 16 * 2 * Math.PI) * r).toFixed(1)}px ${(Math.sin(a / 16 * 2 * Math.PI) * r).toFixed(1)}px 0 ${E.T.paper}`); }
        const dir = /[\u0590-\u05FF]/.test(cue.text) ? 'rtl' : 'ltr';
        html = `<div style="position:absolute;left:70px;width:${W - 140}px;top:${top}px;text-align:center"><span dir="${dir}" style="display:inline-block;padding:10px 28px 16px;border-radius:28px;background:rgba(242,237,227,0.9);font-family:Heebo;font-weight:800;font-size:${fs}px;line-height:1.15;color:${E.T.subtitle};text-shadow:${sh.join(',')}">${cue.text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span></div>`;
      }
      document.getElementById('s').innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" style="position:absolute;left:0;top:0">${s}</svg>` + html;
    }, { tt, cx, VW, cue, lt, T: T0, W, H, Z: sh.zoom ?? 1.25, SUBY: sh.subY ?? 0.745 });
  };
  if (prev === '--preview') {
    for (const q of [0.15, 0.4, 0.7, 0.98]) { await draw(DUR * q); await p.screenshot({ path: path.join(outDir, `${sid}-${lang}-${Math.round(q * 100)}.png`) }); }
  } else {
    const fps = Number(fpsArg || 24), N = Math.ceil(DUR * fps);
    for (let i = 0; i < N; i++) { await draw(i / fps); await p.screenshot({ path: path.join(frames, String(i).padStart(6, '0') + '.png') }); }
    const vid = path.join(outDir, `${sid}.${lang}.mp4`);
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(fps), '-i', path.join(frames, '%06d.png'), '-ss', String(T0), '-t', String(DUR), '-i', path.join(path.dirname(tlArg), `track.${lang}.m4a`),
      '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-c:a', 'aac', '-b:a', '160k', '-af', `afade=t=out:st=${(DUR - 0.6).toFixed(2)}:d=0.6`, '-shortest', vid]);
    console.log('wrote', vid, DUR.toFixed(1) + 's');
  }
  fs.rmSync(frames, { recursive: true, force: true }); await br.close();
})();
