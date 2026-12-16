const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage()
p.on('pageerror',console.error)
await p.addScriptTag({type:'module',content:fs.readFileSync('Code/three.module.js','utf8').replace(/export \{([^}]+)\};\s*$/,(_,names)=>'window.T={'+names.split(',').map(x=>x.trim().split(' as ').reverse().join(':')).join(',')+'}')})
await p.waitForFunction(()=>window.T)
await p.addScriptTag({content:fs.readFileSync('Code/v4-delivery.js','utf8').split('let str=cuts[j][1]')[0]+`g.textAlign='center';g.lineJoin='round';g.lineWidth=24;g.strokeStyle='#171625';for(let [line,y,size,color] of [['CHERNOBYL',391,127,'#fff7e2'],['40 SECONDS',1510,141,'#ff912e']]){g.font='900 '+size+'px Arial';g.strokeText(line,540,y,935);g.fillStyle=color;g.fillText(line,540,y,935)}return out.toDataURL('image/png').split(',')[1]}`})
fs.writeFileSync('omslag.png',Buffer.from(await p.evaluate(()=>draw(67)),'base64'))
}finally{await b.close()}
})()

