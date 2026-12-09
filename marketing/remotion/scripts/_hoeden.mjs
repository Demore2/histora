import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(process.cwd() + '/package.json');
const esbuild = require('esbuild');
const out = await esbuild.build({ entryPoints: [process.cwd() + '/src/toon/poppetje.ts'], bundle: true, format: 'iife', globalName: 'P', write: false });
const hoeden = ['helm','tulband','muts','kap','band','kroon','bloot','krans','steek','brodie','pet','grijs','zuster','kepi','pickel','cilinder','baret','platpet','stahl','schirm'];
const html = `<body style="margin:0;background:#cde"><canvas id=c width=1920 height=1000></canvas><script>${out.outputFiles[0].text}</script><script>
const hoeden=${JSON.stringify(hoeden)};const W=640,H=920,sc=0.6,cols=5;const g=document.getElementById('c').getContext('2d');
const t=document.createElement('canvas');t.width=W;t.height=H;const c=t.getContext('2d');
const cw=384,ch=250;
hoeden.forEach((h,i)=>{P.teken(c,{hoed:h,tuniek:'#3A3A44',accent:'#8E2433'},1);
const x=(i%cols)*cw+0,y=Math.floor(i/cols)*ch;
g.drawImage(t,0,120,W,400,x,y,W*sc,400*sc);
g.fillStyle='#000';g.font='16px sans-serif';g.fillText(h,x+10,y+20);});
</script>`;
fs.writeFileSync(process.argv[2], html);
