const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright'),{pathToFileURL}=require('url')
const cuts=Function('return '+fs.readFileSync('Code/v4-delivery.js','utf8').split('const cuts=')[1].split('let crew=')[0].split('let jRole=')[0])()
const stamp=s=>new Date(Math.round(s*1000)).toISOString().slice(11,23).replace('.',',')
fs.writeFileSync('Dan-YT-TikTok-V4.1.srt',cuts.slice(0,-1).map(([time,line],i)=>[i+1,stamp(time)+' --> '+stamp(cuts[i+1][0]),line,''].join('\n')).join('\n'))
if(process.argv[2]) (async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
const page=await b.newPage()
const base=fs.readFileSync(process.argv[2]).toString("base64");await page.setContent("<video muted></video>");await page.evaluate(async data=>{let v=document.querySelector("video");v.src="data:video/mp4;base64,"+data;await new Promise(r=>v.onloadedmetadata=r)},base)
let result=await page.evaluate(async cuts=>{
let v=document.querySelector('video');v.muted=true;v.currentTime=0
let frames=[],limits=cuts.slice(1,-1).map(([s])=>Math.ceil(s*30)),sheets=[]
for(let i=0;i<6;i++){let c=document.createElement('canvas');c.width=7*108;c.height=7*192;sheets.push(c)}
function check(_,m){
let n=Math.round(m.mediaTime*30);frames.push(n)
limits.forEach((vFrame,i)=>{let diff=n-vFrame;if(diff>=-3&&diff<=3)sheets[Math.floor(i/7)].getContext('2d').drawImage(v,(3+diff)*108,i%7*192,108,192)})
v.requestVideoFrameCallback(check)}
v.requestVideoFrameCallback(check);await v.play();await new Promise(r=>v.onended=r)
return {dropped:v.getVideoPlaybackQuality().droppedVideoFrames,count:frames.length,missed:limits.filter(n=>!frames.includes(n)),sheets:sheets.map(c=>c.toDataURL('image/jpeg',.91).split(',')[1])}
},cuts)
result.sheets.forEach((v,i)=>fs.writeFileSync('Tests/YT41motion'+i+'.jpg',Buffer.from(v,'base64')))
delete result.sheets;console.log(result)
}finally{await b.close()}
})()




