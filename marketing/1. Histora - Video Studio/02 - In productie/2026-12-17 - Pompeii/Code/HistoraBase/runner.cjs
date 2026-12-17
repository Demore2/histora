const fs=require('fs'),ts=require('../../../../../../node_modules/typescript'),{chromium}=require('../../../../tools/playwright/node_modules/playwright')
const read=f=>fs.readFileSync(f,'utf8'),kit=f=>read('../../../../01 - Character Sheet en Branding/Master Shorts kit/'+f)
const compile=(id,s)=>'window.'+id+'=(()=>{let exports={};'+ts.transpileModule(s.replace(/^import .*$/gm,''),{compilerOptions:{jsx:ts.JsxEmit.React,target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS},fileName:'kit.tsx'}).outputText+';return exports})()'
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
let p=await b.newPage(),errors=[]
p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
await p.addScriptTag({type:'module',content:read('three.module.js').replace(/export \{([^}]+)\};\s*$/,(_,names)=>'window.T={'+names.split(',').map(x=>x.trim().split(' as ').reverse().join(':')).join(',')+'}')})
await p.waitForFunction(()=>window.T)
let ocean=read('ocean.js')
await p.addScriptTag({content:[read('bridge.js'),compile('L',kit('light-kit/lightkit.tsx')),compile('N',kit('nature/code/nature.ts')+'\nexport '+kit('nature/code/Lab.tsx').match(/const OLIVE: TreeP = \{[^}]+\};/)[0]),read('drawing.js'),read('apprentice.js'),'function waterMat(water,mirror,data){'+ocean.slice(ocean.indexOf('const oceanTex='),ocean.indexOf('function sea('))+';oceanTex.image.data.set(data);oceanTex.needsUpdate=true}',read('quality.js'),read('v4.js')].join('\n;')})
if(errors.length)throw Error(errors.join('\n'))
await p.evaluate(s=>window.waves=new Float32Array(Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer),fs.readFileSync('swell.bin').subarray(82944*42,82944*43).toString('base64'))
for(let i of process.argv[2]=='film'?Array.from({length:150},(_,i)=>i):process.argv.slice(2).map(Number)){
let s=await p.evaluate(i=>shot(i),i)
if(errors.length)throw Error(errors.join('\n'))
fs.writeFileSync('../../Tests/V4/p'+i+'.jpg',Buffer.from(s.split(',')[1],'base64'))
if(i%15===0)console.log(i,new Date())
}
}finally{await b.close()}
})()
