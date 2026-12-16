const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage()
p.on('pageerror',console.error)
await p.addScriptTag({type:'module',content:fs.readFileSync('Code/three.module.js','utf8').replace(/export \{([^}]+)\};\s*$/,(_,names)=>'window.T={'+names.split(',').map(x=>x.trim().split(' as ').reverse().join(':')).join(',')+'}')})
await p.waitForFunction(()=>window.T)
await p.addScriptTag({content:fs.readFileSync('Code/v3.js','utf8')})
console.log(await p.evaluate(()=>{
let total=0
for(let n=0;n<1704;n++){t=n/30;let j=cuts.findIndex(c=>c[0]>t)-1
if(![0,1,5,17,28,29,30,31].includes(j))continue
crew=j>=28;rear=crew||j===17;stationary=j===5;jRole=crew?j-28:0
actor(j===5,j,(t-cuts[j][0])/(cuts[j+1][0]-cuts[j][0]));total++
}
return {total,grips,minClear}
}))
}finally{await b.close()}
})()
