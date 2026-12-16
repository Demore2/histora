const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage()
p.on('pageerror',console.error)
await p.addScriptTag({type:'module',content:fs.readFileSync('Code/three.module.js','utf8').replace(/export \{([^}]+)\};\s*$/,(_,names)=>'window.T={'+names.split(',').map(x=>x.trim().split(' as ').reverse().join(':')).join(',')+'}')})
await p.waitForFunction(()=>window.T)
await p.addScriptTag({content:fs.readFileSync('Code/scene.js','utf8')})
const film=process.argv[2]==='film'
for(let i of film?Array.from({length:150},(_,i)=>i):[6,155,160,170,59]){
const data=await p.evaluate(i=>draw(i),i)
fs.writeFileSync((film?'Frames/'+String(i).padStart(3,'0'):'Tests/key'+i)+'.jpg',Buffer.from(data,'base64'))
if(i%25===0)console.log(i)
}
}finally{await b.close()}
})()



