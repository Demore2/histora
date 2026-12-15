// node reel.mjs <uitmap> [frame ...]   (zonder frames: alle 1335)
import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
const [uit,...los]=process.argv.slice(2);fs.mkdirSync(uit,{recursive:true})
const golven=fs.readFileSync('golven.bin'),starts=[0,35,87,158,251,282,354,449,479,569,630,675,704,777,831,911,1061,1137,1204]
const b64=f=>fs.readFileSync(f).toString('base64')
const b=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',protocolTimeout:600000,args:['--use-angle=d3d11','--ignore-gpu-blocklist']})
try{const p=await b.newPage();p.on('pageerror',e=>console.error('FOUT',e.message));p.on('console',m=>console.error(m.text().slice(0,200)))
const html=fs.readFileSync('reel-v7.html','utf8').replace("'./node_modules/three/build/three.module.js'",()=>"'data:text/javascript;base64,"+b64('node_modules/three/build/three.module.js')+"'")
await p.setContent(`<style>@font-face{font-family:"DejaVu Sans";font-weight:100 1000;src:url(data:font/ttf;base64,${b64('DejaVuSans-Bold.ttf')})}</style>`+html)
await p.waitForFunction('window.frame');await p.evaluate(()=>document.fonts.load('1000 50px "DejaVu Sans"'))
const t0=Date.now();let k=0
for(const i of los.length?los.map(Number):Array.from({length:1335},(_,i)=>i)){
const f=uit+'/'+i+'.jpg';if(!los.length&&fs.existsSync(f))continue
const j=(i-starts.findLast(a=>a<=i))%151
fs.writeFileSync(f,Buffer.from(await p.evaluate((i,d)=>window.frame(i/30,d),i,golven.subarray(j*82944,(j+1)*82944).toString('base64')),'base64'))
if(++k%150===0)console.log(i,((Date.now()-t0)/k|0)+' ms/frame')}
console.log('klaar',k,((Date.now()-t0)/k|0)+' ms/frame')
}finally{await b.close()}
