// E4 feasibility: render tests/e4/scene.html to PNG frames with Playwright (deterministic clock via setT).
const {chromium}=require('playwright'); const path=require('path'); const fs=require('fs');
(async()=>{const dir=path.resolve(__dirname), out=path.join(process.argv[2]||'out','frames'); fs.mkdirSync(out,{recursive:true});
const t0=Date.now(); const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+dir+'/scene.html');
for(let f=0;f<300;f++){await p.evaluate(t=>setT(t),f/30);await p.screenshot({path:`${out}/${String(f).padStart(4,'0')}.png`});}
await b.close(); console.log('capture_seconds',(Date.now()-t0)/1000);})();
