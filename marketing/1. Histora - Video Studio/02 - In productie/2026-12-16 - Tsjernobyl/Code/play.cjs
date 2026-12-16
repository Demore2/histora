const {chromium}=require('../../../tools/playwright/node_modules/playwright'),{pathToFileURL}=require('url')
;(async()=>{const b=await chromium.launch({channel:'chrome'})
try{let page=await b.newPage();await page.goto(pathToFileURL('Exports/Proef-V3.mp4').href)
console.log(await page.evaluate(async()=>{let v=document.querySelector('video');v.muted=true;v.currentTime=0;let times=[];function check(_,m){times.push(m.mediaTime);v.requestVideoFrameCallback(check)}v.requestVideoFrameCallback(check);await v.play();await new Promise(r=>v.onended=r);return [v.getVideoPlaybackQuality().droppedVideoFrames,times.length,times.filter(t=>Math.abs(t-1.4)<.08||Math.abs(t-2.9)<.08)]}))
}finally{await b.close()}})()

