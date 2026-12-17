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
if(mode==='faces')save('faces',await page.evaluate(()=>reactions()))
else{
let swell=fs.readFileSync('Code/V4/swell.bin');let cuts=await page.evaluate(()=>cuts3)
fs.writeFileSync('Tests/V4/cuts.json',JSON.stringify(cuts))
for(let j=0;j<cuts.length-1;j++){
if(process.argv[3]&&!process.argv[3].split(',').map(Number).includes(j))continue
let a=Math.round(cuts[j]*30),z=Math.round(cuts[j+1]*30)
for(let i=a;i<z;i++){
if(mode==='keys'&&i!==Math.floor((a+z)/2))continue
if(mode==='edges'&&i!==a&&i!==z-1)continue
let name=mode==='keys'?'key'+j:mode==='edges'?'edge'+i:'cache/f'+i
if(mode==='resume'&&fs.existsSync('Tests/V4/'+name+'.jpg'))continue
if((j>=2&&j<=6)||j===29){let k=j===29?i-a:i-144;await page.evaluate(b=>window.oceanData=new Float32Array(Uint8Array.from(atob(b),x=>x.charCodeAt(0)).buffer),swell.subarray(k*82944,(k+1)*82944).toString('base64'))}save(name,await page.evaluate(([i,j])=>draw(i/30,j),[i,j]))}
console.log(j,z,new Date().toISOString())}}
}finally{await b.close()}
})()

