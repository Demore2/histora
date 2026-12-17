const fs=require('fs'),{chromium}=require('../../../../tools/playwright/node_modules/playwright')
const read=x=>fs.readFileSync('Code/'+x,'utf8')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
let page=await b.newPage()
page.on('pageerror',console.error)
await page.addScriptTag({type:'module',content:read('three.module.js').replace(/export \{([^}]+)\};\s*$/,(_,names)=>'window.T={'+names.split(',').map(x=>x.trim().split(' as ').reverse().join(':')).join(',')+'}')})
await page.waitForFunction(()=>window.T)
let base=read('ref.js').split(/\r?\n/).slice(0,14).join('\n')+'\n'+read('valley.js').replace('canvas(960,1440)','id?canvas(384,576):canvas(960,1440)').replace('2048,2048','1536,1536')
let actors=read('V4/actors.js').replace('/*decor*/',read('prop.txt').replace('.105+.018*breath','.105+.018*breath+1.49*(E(22.4+id*.033,23.34+id*.033)-E(29,30))').split("o('#ffe0bd'")[0])
page.on('console',m=>{if(m.type()==='error')console.error(m.text())});let mode=process.argv[2],save=(n,url)=>fs.writeFileSync('Tests/V4/'+n+'.jpg',Buffer.from(url.split(',')[1],'base64'))
await page.evaluate(a=>window.coasts=a,JSON.parse(read('V4/geometry.json')));await page.addScriptTag({content:base+'\n'+actors+'\n'+(mode==='faces'?'':read('V4/stage.js')+'\n'+read('V4/film.js'))})
await page.addScriptTag({content:read('V4/cover.js')})
fs.writeFileSync('Exports/Napoleon-Cover-V2.png',Buffer.from((await page.evaluate(()=>cover())).split(',')[1],'base64'))
}finally{await b.close()}
})()

