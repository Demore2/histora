const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
process.chdir(__dirname)
const kit=fs.readFileSync('../../../01 - Character Sheet en Branding/Master Shorts kit/nature/code/nature.ts','utf8')
fs.writeFileSync('../QA/nature.mjs',require('module').stripTypeScriptTypes(kit).replace("'three'","'../Code/three.module.js'"))
fs.writeFileSync('master.html','<script type=module src="master.js"></script>')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--allow-file-access-from-files','--enable-gpu','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']})
try{
let p=await b.newPage();p.on('pageerror',console.error);p.on('console',m=>console.log(m.text().slice(0,200)))
await p.goto(require('url').pathToFileURL(__dirname+'/master.html').href)
await p.waitForFunction(()=>window.frame,null,{timeout:60000})
let [a,z,step]=process.argv.slice(2).map(Number)
for(let i=a;i<z;i+=Math.abs(step)||1){
if(process.argv[5]&&!process.argv[5].split(",").includes(String(i)))continue;let data=await p.evaluate(([i,test])=>frame(i,test),[i,step||0])
fs.writeFileSync('../QA/master/b'+String(i).padStart(4,'0')+'.jpg',Buffer.from(data.split(',')[1],'base64'))
if(i%60==0)console.log(i,Date.now())
}
}finally{await b.close()}
})()





