const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage()
p.on('pageerror',console.error)
await p.addScriptTag({type:'module',content:fs.readFileSync('Code/three.module.js','utf8').replace(/export \{([^}]+)\};\s*$/,(_,names)=>'window.T={'+names.split(',').map(x=>x.trim().split(' as ').reverse().join(':')).join(',')+'}')})
await p.waitForFunction(()=>window.T)
await p.addScriptTag({content:fs.readFileSync('Code/v4-delivery.js','utf8')})
let num=0;const film=process.argv[2]==='film'
for(let i of film?[...Array.from({length:90},(_,k)=>k),...Array.from({length:102},(_,k)=>k+1614)]:[0,35,89,1616,1656,1691,1715]){
const data=await p.evaluate(i=>draw(i),i)
fs.writeFileSync((film?'Frames-delivery/'+String(i).padStart(4,'0'):'Tests/delivery/'+(++num))+'.jpg',Buffer.from(data,'base64'))
if(i%25===0)console.log(i)
}
console.log(await p.evaluate(()=>({minClear,grips,povMin})))
}finally{await b.close()}
})()









