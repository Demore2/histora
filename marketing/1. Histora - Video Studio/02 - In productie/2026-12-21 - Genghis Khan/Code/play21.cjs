const {chromium}=require('../../../tools/playwright/node_modules/playwright'),fs=require('fs')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--allow-file-access-from-files']})
try{
let p=await b.newPage()
await p.goto(require('url').pathToFileURL(process.cwd()+'/Exports/QA/'+fs.readdirSync('Exports/QA').find(f=>f.startsWith('Genghis-Khan-IG-v2.1.mp4-'))+'/index.html').href)
console.log(await p.evaluate(()=>document.images.length))
await p.goto(require('url').pathToFileURL(process.cwd()+'/Exports/Genghis-Khan-IG-v2.1.mp4').href)
console.log(await p.evaluate(async()=>{
let v=document.querySelector('video');v.muted=true;v.currentTime=0
let canvas=document.createElement('canvas');canvas.width=108;canvas.height=192
let c=canvas.getContext('2d',{willReadFrequently:true}),prev,step=0,large=[],staticFrames=0
function next(_,m){
 c.drawImage(v,0,0,108,192);let a=c.getImageData(0,0,108,192).data
 if(prev){let d=0;for(let i=0;i<a.length;i+=4)d+=Math.abs(a[i]-prev[i]);if(d>110000)large.push(m.mediaTime);if(!d)staticFrames++}
 prev=a;step++;v.requestVideoFrameCallback(next)
}
v.requestVideoFrameCallback(next);await v.play()
await new Promise(r=>v.onended=r)
return {step,large,staticFrames,dropped:v.getVideoPlaybackQuality().droppedVideoFrames}
}))
}finally{await b.close()}
})()




