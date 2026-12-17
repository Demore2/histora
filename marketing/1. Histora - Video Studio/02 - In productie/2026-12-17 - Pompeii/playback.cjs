const fs=require('fs'),{chromium}=require('../../tools/playwright/node_modules/playwright')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--autoplay-policy=no-user-gesture-required']})
try{
let p=await b.newPage()
for(let dir of fs.readdirSync('Exports/QA').filter(n=>/V[45]/.test(n))){
let path='Exports/QA/'+dir+'/'
await p.goto(require('url').pathToFileURL(process.cwd()+'/'+path+'index.html').href)
console.log(await p.evaluate(()=>Array.from(document.images).filter(im=>im.naturalWidth).length))
}
await p.setContent('<video src="data:video/mp4;base64,'+fs.readFileSync('Exports/Pompeii-proef-V5.mp4').toString('base64')+'"></video>')
let data=await p.evaluate(async()=>{
let v=document.querySelector('video');v.pause();v.currentTime=0
let c=document.createElement('canvas');c.width=810;c.height=960
let ctx=c.getContext('2d'),i=0
function next(_,m){if(m.mediaTime>=i/6&&i<30){ctx.drawImage(v,135*(i%6),240*Math.floor(i/6),135,240);i++}if(!v.ended)v.requestVideoFrameCallback(next)}
v.requestVideoFrameCallback(next)
let end=new Promise(r=>v.onended=r);await v.play();await end
let q=v.getVideoPlaybackQuality();return [q.totalVideoFrames,q.droppedVideoFrames,i,c.toDataURL('image/jpeg',.92)]
})
fs.writeFileSync('Tests/V5/play.jpg',Buffer.from(data.pop().split(',')[1],'base64'));console.log(data)
}finally{await b.close()}
})()

