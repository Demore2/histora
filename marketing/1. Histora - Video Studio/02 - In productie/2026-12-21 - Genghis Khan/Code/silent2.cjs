const {chromium}=require('../../../tools/playwright/node_modules/playwright'),fs=require('fs')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--allow-file-access-from-files']})
try{
let p=await b.newPage()
await p.goto(require('url').pathToFileURL(process.cwd()+'/QA/v2/m0000.jpg').href)
let result=await p.evaluate(async()=>{
 let canvas=document.createElement('canvas'),out=document.createElement('canvas')
 canvas.width=270;canvas.height=480;out.width=8*119;out.height=8*212
 document.body.replaceChildren(canvas)
 let c=canvas.getContext('2d'),o=out.getContext('2d'),pics=await Promise.all(Array.from({length:565},async(_,i)=>{
 let a=new Image();a.src='m'+String(i).padStart(4,'0')+'.jpg';await a.decode();return a
 }))
 let start=performance.now()
 for(let n=0;n<565;n++){
 await new Promise(resolve=>setTimeout(resolve,Math.max(0,start+n*100-performance.now())))
 c.drawImage(pics[n],0,0)
 if(n%10==2){let i=Math.floor(n/10);o.drawImage(canvas,i%8*119,Math.floor(i/8)*212,119,212)}
 }
 return out.toDataURL('image/jpeg',.9)
})
fs.writeFileSync('QA/v2/silent.jpg',Buffer.from(result.split(',')[1],'base64'))
}finally{await b.close()}
})()
