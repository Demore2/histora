import puppeteer from 'puppeteer-core'
import fs from 'node:fs'
const waves=fs.readFileSync('/tmp/swell.bin')
const browser=await puppeteer.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--allow-file-access-from-files']})
try{
const p=await browser.newPage()
p.on('pageerror',console.error)
p.on('console',m=>console.error(m.text().slice(0,160)))
await p.setContent(fs.readFileSync('v8.html','utf8').replace("'./node_modules/three/build/three.module.js'",()=>"'data:text/javascript;base64,"+fs.readFileSync('node_modules/three/build/three.module.js').toString('base64')+"'"))
await p.waitForFunction('window.frame')
for(let i of process.argv.length>2?process.argv.slice(2).map(Number):Array.from({length:1335},(_,i)=>i)){
const name='/tmp/final8/'+i+'.jpg';if(fs.existsSync(name))continue;const j=i-[0,87,158,251,282,354,449,479,569,630,675,704,777,831,911,1061,1137,1204].findLast(a=>a<=i);const b=Buffer.from(await p.evaluate((i,data)=>window.frame(i/30,data),i,waves.subarray(j*82944,(j+1)*82944).toString('base64')),'base64')
fs.writeFileSync(name,b);if(i%30===0)console.error(i)
}
}finally{await browser.close()}
