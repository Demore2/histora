const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage()
p.on('pageerror',console.error)
await p.addScriptTag({type:'module',content:fs.readFileSync('Code/three.module.js','utf8').replace(/export \{([^}]+)\};\s*$/,(_,names)=>'window.T={'+names.split(',').map(x=>x.trim().split(' as ').reverse().join(':')).join(',')+'}')})
await p.waitForFunction(()=>window.T)
await p.addScriptTag({content:fs.readFileSync('Code/v5-master.js','utf8')})
let num=0;const film=process.argv[2]==='film'
for(let i of film?Array.from({length:127},(_,i)=>941+i):process.argv.length>2?process.argv.slice(2).map(Number):[3,21,38,63,82,1077,1104,1124,1267,1275,1281,1288,1292,1302,1313,1327,1331,1340,1352,1362,1373,1377,1388,1406]){
const data=await p.evaluate(i=>{if(i===1614)cuts.splice(40,4,[53.8,"Read the full story"],[54.87,"in Histora."],[55.99,"Link in bio."],[57.2,""]);return draw(i)},i)
fs.writeFileSync((film?'Frames-V5-display/'+String(i).padStart(4,'0'):'Tests/V4/'+(++num))+'.jpg',Buffer.from(data,'base64'))
if(i%25===0)console.log(i)
}
console.log(await p.evaluate(()=>({minClear,grips,povMin})))
}finally{await b.close()}
})()










