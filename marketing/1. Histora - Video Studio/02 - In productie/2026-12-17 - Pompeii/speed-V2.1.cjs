const fs=require('fs'),{chromium}=require('../../tools/playwright/node_modules/playwright'),{pathToFileURL}=require('url')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--autoplay-policy=no-user-gesture-required']})
try{
let p=await b.newPage()
let dir=fs.readdirSync('Exports/QA').find(f=>f.includes('Instagram-V2.1'))
await p.goto(pathToFileURL('Exports/QA/'+dir+'/index.html').href)
console.log(await p.evaluate(()=>Array.from(document.images).filter(im=>im.naturalWidth).length))
await p.goto(pathToFileURL('Exports/Pompeii-Instagram-V2.1.mp4').href)
let result=await p.evaluate(async()=>{
let v=document.querySelector('video');v.pause();v.currentTime=0
let times=[]
function next(_,m){times.push(m.mediaTime);if(!v.ended)v.requestVideoFrameCallback(next)}
v.requestVideoFrameCallback(next)
let end=new Promise(r=>v.onended=r);await v.play();await Promise.race([end,new Promise(r=>setTimeout(r,68000))])
let q=v.getVideoPlaybackQuality();return [v.currentTime,v.ended,q.totalVideoFrames,q.droppedVideoFrames,times.length]})
console.log(result);fs.writeFileSync('Tests/Revision2/speed21.json',JSON.stringify(result))
}finally{await b.close()}
})()


