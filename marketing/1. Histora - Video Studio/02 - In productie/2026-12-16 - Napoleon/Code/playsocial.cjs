const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--autoplay-policy=no-user-gesture-required']})
try{
const p=await b.newPage({viewport:{width:432,height:768}})
const file=pathToFileURL(path.resolve(process.argv[2])).href
fs.writeFileSync('Tests/Delivery/player.html','<!doctype html><body style="margin:0;background:#111"><video muted playsinline width="432" height="768" src="'+file+'"></video>')
await p.goto(pathToFileURL(path.resolve('Tests/Delivery/player.html')).href,{waitUntil:'load'})
let result=await p.evaluate(async cuts=>{
let v=document.querySelector('video')
v.muted=true;v.pause()
let frames=[],stalls=[],canvas=document.createElement('canvas'),g=canvas.getContext('2d',{willReadFrequently:true})
canvas.width=54;canvas.height=96
let last
function inspect(now,{mediaTime}){
let f=Math.round(mediaTime*30)
frames.push([f,Math.round(now)]);v.requestVideoFrameCallback(inspect)}
v.requestVideoFrameCallback(inspect)
v.onwaiting=()=>stalls.push(v.currentTime);if(v.readyState<3)await new Promise(ok=>v.oncanplay=ok)
await new Promise(resolve=>setTimeout(resolve,1400));await new Promise((ok,fail)=>{v.onended=ok;v.onerror=fail;v.play().catch(fail)})
let q=v.getVideoPlaybackQuality()
return {duration:v.duration,decoded:q.totalVideoFrames,dropped:q.droppedVideoFrames,stalls,observed:frames.length,cuts:cuts.slice(1,-1).map(x=>{let k=Math.round(x*30);return [k,...frames.filter(([f])=>f>=k-1&&f<=k+1)]}),frames}
},JSON.parse(fs.readFileSync('Tests/Delivery/cuts.json')))
fs.writeFileSync('Tests/Delivery/playback41.json',JSON.stringify(result))
delete result.frames;delete result.cuts;console.log(result)
}finally{await b.close()}
})()





