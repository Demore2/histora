const fs=require('fs'),{chromium}=require('../../tools/playwright/node_modules/playwright')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--autoplay-policy=no-user-gesture-required']})
try{
let p=await b.newPage()
const file='Exports/Pompeii-Instagram-V1.mp4'
await p.route('http://localhost/**',route=>route.request().url().endsWith('v.mp4')?route.fulfill({path:file,contentType:'video/mp4'}):route.fulfill({contentType:'text/html',body:'<video src="/v.mp4" width="360"></video>'}))
await p.goto('http://localhost/')
let data=await p.evaluate(async()=>{
let v=document.querySelector('video')
let c=document.createElement('canvas');c.width=1080;c.height=1920
let ctx=c.getContext('2d'),i=0
function next(_,m){if(m.mediaTime>=i/2&&i<120){ctx.drawImage(v,108*(i%10),192*Math.floor(i/10),108,192);i++}if(!v.ended)v.requestVideoFrameCallback(next)}
v.requestVideoFrameCallback(next)
let end=new Promise(r=>v.onended=r);await v.play();await end
let q=v.getVideoPlaybackQuality();return [q.totalVideoFrames,q.droppedVideoFrames,i,c.toDataURL('image/jpeg',.92)]
})
fs.writeFileSync('Tests/playback-V1.jpg',Buffer.from(data.pop().split(',')[1],'base64'));console.log(data)
}finally{await b.close()}
})()
