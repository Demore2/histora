// node render.cjs <page.js> <outdir> <from> <to (exclusive)> [step] [suffix-param]
const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
process.chdir(__dirname)
const [page,out,a,z,step=1,arg='']=process.argv.slice(2)
fs.mkdirSync(out,{recursive:true})
if(!fs.existsSync('../QA/nature.mjs')){const kit=fs.readFileSync('../../../01 - Character Sheet en Branding/Master Shorts kit/nature/code/nature.ts','utf8');fs.writeFileSync('../QA/nature.mjs',require('module').stripTypeScriptTypes(kit).replace("'three'","'../Code/three.module.js'"))}
const html=page.replace('.js','.html');fs.writeFileSync(html,`<script type=module src="${page}"></script>`)
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--allow-file-access-from-files','--enable-gpu','--ignore-gpu-blocklist']})
 try{const p=await b.newPage();p.on('pageerror',e=>{console.error('PAGE',e.message,e.stack?.split('\n')[1]);process.exitCode=1});p.on('console',m=>{let s=m.text();if(!/GPU stall|warn|is not a property/i.test(s))console.log(s.slice(0,300))})
 await p.goto(require('url').pathToFileURL(__dirname+'/'+html).href+'#dbg');await p.waitForFunction(()=>window.frame,null,{timeout:90000})
 const list=String(a).includes(',')?a.split(",").filter(Boolean).map(Number):Array.from({length:Math.ceil((z-a)/step)},(_,k)=>+a+k*step),t0=Date.now()
 for(const [k,i] of list.entries()){const d=await p.evaluate(([i,x])=>frame(i,x),[i,arg]);fs.writeFileSync(`${out}/b${String(i).padStart(4,'0')}.${d.startsWith('data:image/png')?'png':'jpg'}`,Buffer.from(d.split(',')[1],'base64'));if(k%150==149)console.log(i,((Date.now()-t0)/1000).toFixed(0)+'s')}
 }finally{await b.close()}
})()
