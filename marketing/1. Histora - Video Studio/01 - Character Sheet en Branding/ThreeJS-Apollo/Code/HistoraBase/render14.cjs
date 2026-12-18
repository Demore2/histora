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
const [dur,gaps,rate]=JSON.parse(read('time.json')),style=JSON.parse(read('../../../../tools/histora-teaser-v1.json'))
let actors=read('actors.js').split(/\r?\n/)
let face=actors.slice(0,8).join('\n')+'\n];\n'
face=actors.slice(0,9).join('\n')+'\nfunction face(J){let id=0,b=sin(t*4),crew=false,override=-1,u=1,prev=J;\n'+actors.slice(17,19).join('\n')+'\n'+actors.slice(53,76).join('\n').replace('if(!crew){p','if(!astronaut){p').replace('if(!crew)for','if(!astronaut)for').replace('at(0,-130','look+=3.2*sin(t*3);tilt+=.05*b;if(t<2.14){look=0;dy=0;tilt=.03*b;H=21}if(astronaut===1){H*=.7;look*=.68;skew=2;tilt-=.04;}at(0,-130').replace('o(crew?', 'if(astronaut===1){p("#f8d7b6",[-60,-30,-44,-55,40,-54,60,-26,57,20,37,53,13,62,-21,60,-51,38,-62,5],5);l("#bb8166",2,-47,17,-37,21);l("#bb8166",2,47,17,37,21)}else o(crew?').replace('o(K,a,d,J','if(astronaut===1)o("#477499",a,d,9,9);o(K,a,d,J')+'\nheadset();end()}'
await p.evaluate(async src=>{window.earthPhoto=new Image();earthPhoto.src=src;await earthPhoto.decode()},'data:image/jpeg;base64,'+fs.readFileSync('earth14.jpg').toString('base64'))
await p.addScriptTag({content:[read('bridge.js'),compile('L',kit('light-kit/lightkit.tsx')),compile('N',kit('nature/code/nature.ts')),read('drawing.js'),face,'const style='+JSON.stringify(style),read('moon14.js'),read('cast14.js'),read('cut14.js'),read('detail.js'),read('eagle13.js'),read('world14.js')].join('\n;\n')})
if(errors.length)throw Error(errors.join('\n'))
console.log(await p.evaluate(()=>[typeof frame,R.getContext().getParameter(R.getContext().getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)]))
let list=process.argv[2]==='all'?Array.from({length:Math.ceil(dur*30)},(_,i)=>i):process.argv.slice(2).map(Number)
fs.mkdirSync('renderV14',{recursive:true})
for(let i of list){
let f='renderV14/'+String(i).padStart(4,'0')+'.jpg'
if(fs.existsSync(f)&&process.argv[2]==='all')continue
let q=i/30*rate;for(let [a,z] of gaps)if(q>=a)q+=z-a
let data=await p.evaluate(([q,i])=>{window.frameIndex=i;return frame(q)},[q,i])
if(errors.length)throw Error(errors.join('\n'))
fs.writeFileSync(f,Buffer.from(data.split(',')[1],'base64'))
if(i===0)fs.writeFileSync('../../omslag-v1.4.png',Buffer.from((await p.evaluate(()=>out.toDataURL())).split(',')[1],'base64'))
if(i%100===0)console.log(i,new Date())
}
}finally{await b.close()}
})()






