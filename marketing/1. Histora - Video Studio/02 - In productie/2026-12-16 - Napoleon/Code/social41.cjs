const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
const read=x=>fs.readFileSync('Code/'+x,'utf8')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
let page=await b.newPage()
page.on('pageerror',console.error)
await page.addScriptTag({type:'module',content:read('three.module.js').replace(/export \{([^}]+)\};\s*$/,(_,names)=>'window.T={'+names.split(',').map(x=>x.trim().split(' as ').reverse().join(':')).join(',')+'}')})
await page.waitForFunction(()=>window.T)
let base=read('ref.js').split(/\r?\n/).slice(0,14).join('\n')+'\n'+read('valley.js').replace('canvas(960,1440)','id?canvas(384,576):canvas(960,1440)').replace('2048,2048','1536,1536')
let actors=read('actors3.js').replace('/*decor*/',read('prop.txt').replace('.105+.018*breath','.105+.018*breath+1.49*(E(22.4+id*.033,23.34+id*.033)-E(29,30))').split("o('#ffe0bd'")[0])
let mode=process.argv[2],save=(n,url)=>fs.writeFileSync('Tests/Delivery/'+n+'.jpg',Buffer.from(url.split(',')[1],'base64'))
await page.addScriptTag({content:base+'\n'+actors+'\n'+(mode==='faces'?'':read('stages3.js')+'\n'+read('social41.js'))})
if(mode==='faces')save('faces',await page.evaluate(()=>reactions()))
else{
let cuts=await page.evaluate(()=>cuts3)
fs.writeFileSync('Tests/Delivery/cuts.json',JSON.stringify(cuts))
for(let j=0;j<cuts.length-1;j++){
if(process.argv[3]&&!process.argv[3].split(',').map(Number).includes(j))continue
let a=Math.round(cuts[j]*30),z=Math.round(cuts[j+1]*30)
for(let i=a;i<z;i++){
if(mode==='keys'&&i!==Math.floor((a+z)/2))continue
if(mode==='edges'&&i!==a&&i!==z-1)continue
let name=mode==='keys'?'key'+j:mode==='edges'?'edge'+i:'cache/f'+i
if(mode==='resume'&&fs.existsSync('Tests/Delivery/'+name+'.jpg'))continue
save(name,await page.evaluate(([i,j])=>draw(i/30,j),[i,j]))}
console.log(j,z,new Date().toISOString())}}
}finally{await b.close()}
})()

