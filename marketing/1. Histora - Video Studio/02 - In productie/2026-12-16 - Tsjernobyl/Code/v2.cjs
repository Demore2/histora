const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage()
p.on('pageerror',console.error)
await p.addScriptTag({type:'module',content:fs.readFileSync('Code/three.module.js','utf8').replace(/export \{([^}]+)\};\s*$/,(_,names)=>'window.T={'+names.split(',').map(x=>x.trim().split(' as ').reverse().join(':')).join(',')+'}')})
await p.waitForFunction(()=>window.T)
await p.addScriptTag({content:fs.readFileSync('Code/v2.js','utf8')})
let num=0;const film=process.argv[2]==='film'
for(let i of film?Array.from({length:1704},(_,i)=>i):process.argv.length>2?process.argv.slice(2).map(Number):[57,120,210,226,244,282,585,690,792,818,836,848,867,879,900,927,943,960,974,996,1016,1026,1046,1094,1119,1146,1170,1196,1214,1229,1242,1277,1317,1603,1623,1680]){
const data=await p.evaluate(i=>draw(i),i)
fs.writeFileSync((film?'Frames-V2/'+String(i).padStart(4,'0'):'Tests/V2/'+(++num))+'.jpg',Buffer.from(data,'base64'))
if(i%25===0)console.log(i)
}
}finally{await b.close()}
})()







