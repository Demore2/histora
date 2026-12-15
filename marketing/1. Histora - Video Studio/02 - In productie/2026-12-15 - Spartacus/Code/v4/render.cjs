const fs=require('fs'),{chromium}=require('../../../../tools/playwright/node_modules/playwright')
;(async()=>{
let browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const page=await browser.newPage()
page.on('pageerror',console.error)
await page.setContent('<canvas width="1080" height="1920"></canvas>')
await page.addScriptTag({content:fs.readFileSync('Code/v4/node_modules/three/build/three.module.js','utf8').replace(/export \{[^}]+\};\s*$/,'window.T={Scene,WebGLRenderer,PerspectiveCamera,FogExp2,Color,DirectionalLight,HemisphereLight,Mesh,BoxGeometry,CylinderGeometry,ConeGeometry,IcosahedronGeometry,PlaneGeometry,MeshLambertMaterial,MeshBasicMaterial,CanvasTexture,Sprite,SpriteMaterial,SRGBColorSpace,DoubleSide,PCFSoftShadowMap,Vector3};') ,type:'module'})
await page.waitForFunction(()=>window.T)
let src=fs.readFileSync('Code/scene-v3.js','utf8').replace(",g=c.getContext('2d',{alpha:false}),",";let g=c.getContext('2d',{alpha:false});const ")
.replace('phase=0){','phase=0,kit=0){').replace('t*3+id','t*3+id+phase').replace('t+id*.53','t+id*.53+phase*.31')
.replace('run?.18','run?.09+.048*kit').replace('i*56*u','i*(42+kit*5)*u').replace('run?-50','run?-42-10*kit+10*i*u')
.replace('l(K,12,i*25','if((kit===1||kit===3)&&i===-1){X=-43;Y=-39}if(kit>=2&&i===1){X=69;Y=-64+14*u}l(K,12,i*25')
.replace('o(K,X,Y,8,8)}','o(K,X,Y,8,8);gear(kit,i,X,Y,u)}')
.replace('if(rom){','if(rom||kit===4){')
.replace('function scene(){','function oldScene(){')
const [mode,variant='IG',start,stop]=process.argv.slice(2);const sub=fs.readFileSync('Dan-'+variant+'-V1.srt','utf8').trim().split(/\r?\n\r?\n/).map(x=>{let [,times,line]=x.split(/\r?\n/);return [+times.slice(6,12).replace(',','.'),line]})
await page.evaluate(([s,v])=>{window.sub=s;window.ig=v==="IG"},[sub,variant])
await page.addScriptTag({content:src+'\n'+fs.readFileSync('Code/v4/film.js','utf8')})
fs.mkdirSync('Tests/V4',{recursive:true})
if(mode==="keys"){for(const x of process.argv.slice(4)){
let data=await page.evaluate(x=>frame(+x),x)
fs.writeFileSync('Tests/V4/f-'+x+'.jpg',Buffer.from(data,'base64'))
}
return}
const {spawn}=require('child_process'),{once}=require('events');const p=page;
async function draw(t){return Buffer.from(await p.evaluate(t=>frame(t),t),'base64')}
let ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-c:v','libx264','-preset','veryfast','-crf','16','Tests/'+mode+'.tmp.mp4'],{stdio:['pipe','inherit','inherit']})
let done=once(ff,'exit')
for(let i=+start;i<+stop;i++){if(!ff.stdin.write(await draw(i/30)))await once(ff.stdin,'drain');if(!(i%150))console.log(i)}
ff.stdin.end();if((await done)[0])throw Error('encoder')
}finally{await browser.close()}
})()



