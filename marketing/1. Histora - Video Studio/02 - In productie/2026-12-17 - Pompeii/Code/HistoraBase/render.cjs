const fs=require('fs'),{chromium}=require('../../../../tools/playwright/node_modules/playwright')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
let p=await b.newPage()
p.on('pageerror',console.error)
const read=f=>fs.readFileSync(f+'.js','utf8')
await p.addScriptTag({type:'module',content:read('three.module').replace(/export \{([^}]+)\};\s*$/,(_,names)=>'window.T={'+names.split(',').map(x=>x.trim().split(' as ').reverse().join(':')).join(',')+'}')})
await p.waitForFunction(()=>window.T)
await p.addScriptTag({content:['drawing','baker','pom'].map(read).join('\n')})
for(let i of process.argv[2]=='film'?Array.from({length:150},(_,i)=>i):process.argv.slice(2).map(Number)){
let s=await p.evaluate(i=>shot(i),i)
fs.writeFileSync('../../Tests/p'+i+'.jpg',Buffer.from(s.split(',')[1],'base64'))
}
}finally{await b.close()}
})()
