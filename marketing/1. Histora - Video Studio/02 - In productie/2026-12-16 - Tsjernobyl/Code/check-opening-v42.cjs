const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
;(async()=>{const b=await chromium.launch({channel:'chrome'})
try{for(const p of ['IG','YT-TikTok']){
const page=await b.newPage()
const data=fs.readFileSync('Exports/Tsjernobyl-'+p+'-V4.2.mp4').toString('base64')
console.log(p,await page.evaluate(async data=>{const v=document.createElement('video');document.body.append(v);v.muted=true;v.src='data:video/mp4;base64,'+data;await v.play();await new Promise(r=>{v.ontimeupdate=()=>{if(v.currentTime>=3.3)r()}});v.pause();return [v.currentTime,v.getVideoPlaybackQuality().droppedVideoFrames]},data));await page.close()}
}finally{await b.close()}})()
