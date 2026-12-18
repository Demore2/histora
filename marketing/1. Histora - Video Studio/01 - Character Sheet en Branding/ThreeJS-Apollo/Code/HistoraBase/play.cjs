const {chromium}=require('../../../../tools/playwright/node_modules/playwright'),fs=require('fs'),path=require('path')
;(async()=>{let b=await chromium.launch({channel:'chrome',args:['--autoplay-policy=no-user-gesture-required']});try{
let p=await b.newPage(),dir='../../Exports/QA/'+fs.readdirSync('../../Exports/QA').find(x=>x.startsWith('Histora-Apollo-ThreeJS-V1.1.mp4'))
let url=f=>require('url').pathToFileURL(path.resolve(f)).href
await p.goto(url(dir+'/index.html'))
console.log(await p.evaluate(()=>Array.from(document.images).filter(x=>x.complete&&x.naturalWidth).length))
await p.goto(url('../../Exports/Histora-Apollo-ThreeJS-V1.1.mp4'))
console.log(await p.evaluate(async()=>{let v=document.querySelector('video');v.muted=true;v.currentTime=0;await v.play();await new Promise(r=>v.onended=r);return [v.duration,v.getVideoPlaybackQuality().droppedVideoFrames]}))
}finally{await b.close()}})()
