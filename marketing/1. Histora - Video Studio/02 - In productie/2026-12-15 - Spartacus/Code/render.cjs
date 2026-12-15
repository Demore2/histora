const fs=require('fs'),{spawn}=require('child_process'),{chromium}=require('../../../tools/playwright/node_modules/playwright'),{once}=require('events')
const [mode,variant='IG',start='0',stop='1518']=process.argv.slice(2)
;(async()=>{
let browser=await chromium.launch({channel:'chrome',headless:true,args:['--disable-gpu']})
try{
let p=await browser.newPage()
await p.setContent('<canvas width="1080" height="1920"></canvas>')
await p.addScriptTag({path:'Code/scene-v3.js'})
let sub=fs.readFileSync('Dan-'+variant+'-V1.srt','utf8').trim().split(/\r?\n\r?\n/).map(x=>{let [,times,line]=x.split(/\r?\n/);return [+times.slice(6,12).replace(',','.'),line]})
await p.evaluate(([s,v])=>{window.sub=s;window.ig=v=='IG'},[sub,variant])
async function draw(t){return Buffer.from(await p.evaluate(t=>frame(t),t),'base64')}
if(mode==='keys'){for(let t of start.split(','))fs.writeFileSync('Tests/'+t+'.jpg',await draw(+t));return}
let ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-c:v','libx264','-preset','veryfast','-crf','16','Tests/'+mode+'.tmp.mp4'],{stdio:['pipe','inherit','inherit']})
let done=once(ff,'exit')
for(let i=+start;i<+stop;i++){if(!ff.stdin.write(await draw(i/30)))await once(ff.stdin,'drain');if(!(i%150))console.log(i)}
ff.stdin.end();if((await done)[0])throw Error('encoder')
}finally{await browser.close()}
})()


