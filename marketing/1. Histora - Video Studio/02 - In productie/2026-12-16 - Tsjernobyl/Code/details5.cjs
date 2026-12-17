const fs=require('fs')
let source=fs.readFileSync('Code/v5.js','utf8')
let details=`
const rim5=new T.PointLight(0xffaf69,1.8,2.4);s.add(rim5)
for(let i=0;i<18;i++){
 let x=-2.9+i*.34,h=.15+.66*Math.abs(sin(i*27))
 box(x,-1.28,11.67,.31,2.42,.23,gravel[i%4],furnace)
 box(x,-.35-h,11.5,.27,.12,.19,iron,furnace)
 if(i%3===0)pipe([[x,-2,11.39],[x,-h,11.39],[x+.23,-h*.64,11.13]],.07,0x775044,furnace)
}
for(let n=0;n<100;n++){
 let x=2.7*sin(n*14),z=8.95+2.35*sin(n*18.72),w=.1+.39*Math.abs(sin(n*15))
 let stone5=obj(chunks[n%3],n%7?gravel[n%4]:coal,x,-3.3+sin(n)*.91,z,furnace)
 stone5.scale.set(w,w*.72,w*1.41);stone5.rotation.set(n,2*n,4*n)
}
let gas=canvas(256,256),gc=gas.getContext('2d')
let smokeSeed=432
for(let d=0;d<6;d++){
 let n=5<<d,b=canvas(n,n),bc=b.getContext('2d')
 for(let x=0;x<n;x++)for(let y=0;y<n;y++){
 smokeSeed=smokeSeed*16807%2147483647
 bc.fillStyle='rgba(255,255,255,'+Math.pow(smokeSeed/2147483647,3)+')';bc.fillRect(x,y,1,1)
 }
 gc.globalAlpha=.78*Math.pow(.61,d);gc.drawImage(b,0,0,256,256)
}
gc.globalAlpha=1;gc.globalCompositeOperation='destination-in'
let fade5=gc.createRadialGradient(128,128,4,128,128,128)
fade5.addColorStop(0,'white');fade5.addColorStop(1,'transparent');gc.fillStyle=fade5;gc.fillRect(0,0,256,256)
const gasMap=new T.CanvasTexture(gas)
const plumes=Array.from({length:27},(_,i)=>{
 const m=new T.Sprite(new T.SpriteMaterial({map:gasMap,transparent:true,opacity:.35,color:i%3?0xa9a4a8:0xff9f65,depthWrite:false}))
 s.add(m);return m
})
function effects5(time,j,f){
 rim5.visible=debris.visible&&j!==23
 rim5.position.copy(debris.position);rim5.position.x-=.33;rim5.position.y+=.21;rim5.position.z+=j>=20?.36:-.36
 rim5.intensity=j===22?2.45:.73
 plumes.forEach((m,k)=>{
 let a=(time*.24+k*.618)%1,near=k<16
 m.visible=near?furnace.visible:!hall.visible
 m.position.set(near?1.7*sin(k*29)+a*.8:-3+7*sin(k*13)+3*a,near?-1.31+4*a:1+5*a,near?7.4+1.66*cos(k*17):-9+2*cos(k))
 m.scale.setScalar((near?1.5:5)*(1+a));m.material.rotation=k+a*.84
 m.material.opacity=(near?.49:.38)*sin(PI*a)
 })
 if(j===22)view(.89-.64*f,2.91-.63*f,3.03+3.46*f,0,1.05+2.87*f-10.6*f*f,5.01+4*f)
}
`
source=source.replace('function draw(frame)',details+'function draw(frame)').replace('r.render(s,cam);','effects5(time,j,f);r.render(s,cam);').replace('0xd43a0d','0x93230a').replace('25+4*sin(14*time)','17+3*sin(14*time)').replace('0x262632)','gravel[2])')
fs.writeFileSync('Code/v5-lit.js',source)
fs.writeFileSync('Code/v5-lit.cjs',fs.readFileSync('Code/v5.cjs','utf8').replace('Code/v5.js','Code/v5-lit.js').replace('Frames-V5/','Frames-V5-lit/'))
