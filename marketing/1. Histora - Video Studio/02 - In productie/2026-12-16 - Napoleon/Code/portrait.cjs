const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
let page=await b.newPage()
await page.addScriptTag({type:'module',content:fs.readFileSync('Code/three.module.js','utf8').replace(/export \{([^}]+)\};\s*$/,(_,names)=>'window.T={'+names.split(',').map(x=>x.trim().split(' as ').reverse().join(':')).join(',')+'}')})
await page.waitForFunction(()=>window.T)
let a=fs.readFileSync('Code/ref.js','utf8').split(/\r?\n/)
await page.addScriptTag({content:a.slice(0,14).join('\n')+fs.readFileSync('Code/portrait.js','utf8')})
fs.writeFileSync('Napoleon-portrait-V1.png',Buffer.from((await page.evaluate(()=>window.png)).split(',')[1],'base64'))}finally{await b.close()}})()
