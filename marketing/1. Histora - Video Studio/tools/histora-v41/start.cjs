const fs=require('node:fs'),path=require('node:path')
const {chromium}=require('../playwright/node_modules/playwright')
const names=['road','coast','deck','island','hall','city','run','faces']
const [action,target,scene='road',count='1',first='0']=process.argv.slice(2)
if(!['init','preview'].includes(action)||!target||!names.includes(scene))throw Error('Use init <dossier> or preview <dossier> ['+names.join('|')+'] [frames] [first]')
const root=fs.realpathSync(path.resolve(__dirname,'../../02 - In productie')),folder=fs.realpathSync(target)
if(!folder.startsWith(root+path.sep)||folder.includes('_Sjabloon'))throw Error('Choose an active project folder')
const dest=path.join(folder,'Code','HistoraBase')
if(action==='init'){
 if(fs.existsSync(dest))throw Error('HistoraBase already exists. Keep local edits.')
 fs.mkdirSync(path.dirname(dest),{recursive:true})
 fs.cpSync(path.join(__dirname,'base'),dest,{recursive:true,errorOnExist:true,force:false})
 console.log(dest)
}else{
const read=file=>fs.readFileSync(path.join(dest,file),'utf8')
if(!Number.isInteger(+count)||+count<1||!Number.isInteger(+first)||+first<0||+count + +first>250)throw Error('Choose frames in the 0..249 cache, or extend the Blender bake.')
const out=path.join(folder,'Tests','HistoraBase',scene)
fs.mkdirSync(out,{recursive:true})
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage(),errors=[]
p.on('pageerror',e=>errors.push(String(e)))
p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
await p.addScriptTag({type:'module',content:read('three.module.js').replace(/export \{([^}]+)\};\s*$/,(_,names)=>'window.T={'+names.split(',').map(x=>x.trim().split(' as ').reverse().join(':')).join(',')+'}')})
await p.waitForFunction(()=>window.T)
await p.evaluate(data=>{window.coasts=data},JSON.parse(read('geometry.json')))
await p.addScriptTag({content:['drawing','valley','actors','world','ocean','hall','city','scene'].map(x=>read(x+'.js')).join('\n')})
if(errors.length)throw Error(errors.join("\n"));const waves=fs.readFileSync(path.join(dest,'swell.bin'))
for(let i=+first;i<+first + +count;i++){
 const data=await p.evaluate(([scene,i,s])=>{
 window.oceanData=new Float32Array(Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer)
 return preview(scene,i/30)
 },[scene,i,waves.subarray(i*82944,(i+1)*82944).toString('base64')])
 if(errors.length)throw Error(errors.join('\n'))
 fs.writeFileSync(path.join(out,'f'+i+'.jpg'),Buffer.from(data.split(',')[1],'base64'))
}
console.log(out)
}finally{await b.close()}
})()
}

