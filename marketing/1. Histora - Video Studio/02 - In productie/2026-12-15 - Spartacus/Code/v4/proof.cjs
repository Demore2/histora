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
const sub=fs.readFileSync('Dan-IG-V1.srt','utf8').trim().split(/\r?\n\r?\n/).map(x=>{let [,times,line]=x.split(/\r?\n/);return [+times.slice(6,12).replace(',','.'),line]})
await page.evaluate(s=>{window.sub=s;window.ig=true},sub)
await page.addScriptTag({content:src+'\n'+fs.readFileSync('Code/v4/world.js','utf8')})
fs.mkdirSync('Tests/V4',{recursive:true})
for(const x of process.argv.slice(2)){
let data=await page.evaluate(x=>frame(+x),x)
fs.writeFileSync('Tests/V4/'+x+'.jpg',Buffer.from(data,'base64'))
}
}finally{await browser.close()}
})()
