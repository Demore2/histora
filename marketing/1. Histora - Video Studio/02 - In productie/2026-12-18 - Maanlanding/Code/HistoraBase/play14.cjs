const {chromium}=require('../../../../tools/playwright/node_modules/playwright'),fs=require('fs'),path=require('path')
;(async()=>{let b=await chromium.launch({channel:'chrome',args:['--autoplay-policy=no-user-gesture-required']});try{
let p=await b.newPage(),dir='../../Exports/QA/'+fs.readdirSync('../../Exports/QA').find(x=>x.startsWith('Apollo11-IG-V1.4.mp4'))
await p.goto(require('url').pathToFileURL(path.resolve(dir,'index.html')).href)
console.log(await p.evaluate(()=>Array.from(document.images).filter(x=>x.complete&&x.naturalWidth).length))
await p.goto(require('url').pathToFileURL(path.resolve('../../Exports/Apollo11-IG-V1.4.mp4')).href)
let result=await p.evaluate(async()=>{let v=document.querySelector('video');v.muted=true;v.currentTime=0;let t=[],a=0;function step(n,m){t.push(m.mediaTime);if(!v.ended)v.requestVideoFrameCallback(step)}
v.requestVideoFrameCallback(step);await v.play();await new Promise(r=>v.onended=r);let q=v.getVideoPlaybackQuality();return {frames:q.totalVideoFrames,dropped:q.droppedVideoFrames,callbacks:t.length,ended:v.ended,duration:v.duration}})
console.log(result);fs.writeFileSync('../../QA/V14/playback14.json',JSON.stringify(result))
}finally{await b.close()}})()



