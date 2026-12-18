const fs=require('fs'),ts=require('../../../../../../node_modules/typescript'),{chromium}=require('../../../../tools/playwright/node_modules/playwright')
const read=f=>fs.readFileSync(fs.existsSync(f)?f:"../HistoraBase/"+f,'utf8'),kit=f=>read('../../../../01 - Character Sheet en Branding/Master Shorts kit/'+f)
const compile=(id,s)=>'window.'+id+'=(()=>{let exports={};'+ts.transpileModule(s.replace(/^import .*$/gm,''),{compilerOptions:{jsx:ts.JsxEmit.React,target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS},fileName:'kit.tsx'}).outputText+';return exports})()'
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
let p=await b.newPage(),errors=[]
p.on('pageerror',e=>errors.push(e.stack));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
await p.addScriptTag({type:'module',content:read('three.module.js').replace(/export \{([^}]+)\};\s*$/,(_,names)=>'window.T={'+names.split(',').map(x=>x.trim().split(' as ').reverse().join(':')).join(',')+'}')})
await p.waitForFunction(()=>window.T)
await p.evaluate(async src=>{window.earthPhoto=new Image();earthPhoto.src=src;await earthPhoto.decode()},'data:image/jpeg;base64,'+fs.readFileSync('earth14.jpg').toString('base64'))
await p.addScriptTag({content:[read('bridge.js'),compile('N',kit('nature/code/nature.ts')),read('drawing.js'),read('moon14.js'),'let dust=canvas(16,16)',read('eagle13.js'),read('world14.js').split('room.fog.density')[0],read('suit.js')].join('\n;\n')})
if(errors.length)throw Error(errors.join('\n'))
fs.mkdirSync('frames',{recursive:true})
for(let i of process.argv[2]==='all'?Array.from({length:300},(_,i)=>i):process.argv.slice(2).map(Number)){
let s=await p.evaluate(i=>shot(i),i)
if(errors.length)throw Error(errors.join('\n'))
fs.writeFileSync('frames/'+String(i).padStart(3,'0')+'.jpg',Buffer.from(s.split(',')[1],'base64'))
if(i%50===0)console.log(i)
}
}finally{await b.close()}
})()
