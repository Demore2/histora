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
const png=await page.evaluate(()=>{
t=.6;g.setTransform(2,0,0,2,0,0);g.lineCap=g.lineJoin='round'
valley([26,107,81],[-17,0,-5],50,'high')
rect(grad(0,555,'#10213bde','#10213b00'),0,0,540,560)
at(0,113);at(-51,0);crag(791,411);end()
p('#a6a15a',[-6,625,150,664,351,770,-6,794])
o('#30203355',142,748,118,18);fig(142,748,1.46,0,'pull')
vine(269,549,11,-.18);vine(15,820,18,-1.49);end()
txt('SPARTACUS',271,37,W,390,270);txt('3,000 ROMANS',341,58,O,425,270);txt('ONE WAY OUT?',402,53,'white',418,270)
return c.toDataURL().split(',')[1]})
fs.writeFileSync('omslag-V5.png',Buffer.from(png,'base64'))
}finally{await browser.close()}
})()




