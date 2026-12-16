const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage()
p.on('pageerror',console.error)
await p.addScriptTag({type:'module',content:fs.readFileSync('Code/three.module.js','utf8').replace(/export \{([^}]+)\};\s*$/,(_,names)=>'window.T={'+names.split(',').map(x=>x.trim().split(' as ').reverse().join(':')).join(',')+'}')})
await p.waitForFunction(()=>window.T)
await p.addScriptTag({content:fs.readFileSync('Code/v3.js','utf8')})
let num=0;const film=process.argv[2]==='film'
for(let i of film?Array.from({length:1704},(_,i)=>i):process.argv.length>2?process.argv.slice(2).map(Number):[4,72,132,168,209,223,401,420,456,480,490,494,513,549,573,597,819,832,837,841,847,863,874,881,1214,1226,1237,1251,1270,1280,1300,1315]){
const data=await p.evaluate(i=>draw(i),i)
fs.writeFileSync((film?'Frames-V3/'+String(i).padStart(4,'0'):'Tests/V3/'+(++num))+'.jpg',Buffer.from(data,'base64'))
if(i%25===0)console.log(i)
}
console.log(await p.evaluate(()=>({minClear,grips,povMin})))
}finally{await b.close()}
})()









