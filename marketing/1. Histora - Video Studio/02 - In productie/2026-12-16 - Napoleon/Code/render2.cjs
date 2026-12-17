const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
let page=await b.newPage()
await page.addScriptTag({type:'module',content:fs.readFileSync('Code/three.module.js','utf8').replace(/export \{([^}]+)\};\s*$/,(_,names)=>'window.T={'+names.split(',').map(x=>x.trim().split(' as ').reverse().join(':')).join(',')+'}')})
await page.waitForFunction(()=>window.T)
let a=fs.readFileSync('Code/ref.js','utf8').split(/\r?\n/)
await page.addScriptTag({content:a.slice(0,14).join('\n')+fs.readFileSync('Code/road2.js','utf8').replace('/*face*/',a.slice(88,115).join('\n').split('if(crew){')[0].replace('J===34&&F<.28','false').replace('(t+.3)','(t+.3+id*.43)'))})
let film=process.argv.includes('film')
for(let i=0;i<(film?150:4);i++){
let data=await page.evaluate(t=>draw(t),film?i/30:[0,1.8,2.3,4.4][i])
fs.writeFileSync('Tests/V2/'+(film?'f':'key')+i+'.jpg',Buffer.from(data.split(',')[1],'base64'))
}
}finally{await b.close()}
})()


