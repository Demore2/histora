const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
process.chdir(__dirname)
const kit=fs.readFileSync('../../../01 - Character Sheet en Branding/Master Shorts kit/nature/code/nature.ts','utf8')

fs.writeFileSync('film.html','<script type=module src="film.js"></script>')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--allow-file-access-from-files','--enable-gpu','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']})
try{
let p=await b.newPage();p.on('pageerror',console.error);p.on('console',m=>console.log(m.text().slice(0,200)))
await p.goto(require('url').pathToFileURL(__dirname+'/film.html').href)
await p.waitForFunction(()=>window.frame,null,{timeout:8000})
let result=await p.evaluate(async()=>{
 let canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920
 let c=canvas.getContext('2d')
 for(let i=0;i<1380;i+=3){
 let im=new Image();im.src=frame(i,-1);await im.decode()
 if(i%30===12)c.drawImage(im,(Math.floor(i/30)%9)*120,Math.floor(i/270)*213,120,213)
 await new Promise(resolve=>requestAnimationFrame(resolve))
 }
 return canvas.toDataURL('image/jpeg',.94)
})
fs.writeFileSync('../QA/silent.jpg',Buffer.from(result.split(',')[1],'base64'))
}finally{await b.close()}
})()
