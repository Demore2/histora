let town,coach,wheels=[],smoke=[],field,fan,port
function house(x,z,h,w,color){
block(color,x,h*.5,z,w,h,2.4)
block(0xdac6a0,x,h,z,w+.14,.18,2.6)
block(0xa48665,x,.28,z,w+.06,.57,2.51)
let r=mesh(new T.CylinderGeometry(.63,1,1.14,4),0x36394a,x,h+.58,z);r.scale.set(.73*w,1,1.81);r.rotation.y=.785
block(0x9b6551,x+.22*w,h+1.02,z-.4,.38,1.34,.41)
for(let i=0;i<3;i++)for(let y=1.09;y<h-.39;y+=1.38){
let X=x+w*(i-1)*.293
block(0xf1dabb,X,y,z+1.22,.7,1.02,.08)
block(i===0&&y<2?0xa95939:0x344055,X,y,z+1.277,.53,.88,.04)
block(0x9b815b,X,y,z+1.315,.04,.89,.06);block(0x9b815b,X,y+.03,z+1.32,.56,.05,.05)
block(0xd1ad7f,X,y-.54,z+1.31,.84,.105,.23)}}
function wheel(x,y,z,r){
let m=group(()=>{
let a=mesh(new T.TorusGeometry(r,.052,6,24),0x231e21,0,0,0)
for(let j=0;j<7;j++)block(0x644438,0,0,0,r*2,.054,.072).rotation.z=j*PI/7
sphere(gold,0,0,0,.108)})
m.position.set(x,y,z);return m}
makeStage('city',()=>{
block(0x90725e,0,-.16,-4,40,.3,32)
for(let j=-13;j<=8;j++)for(let i=-9;i<=9;i++){
let m=block([0x897362,0x897365,0xa08a70,0x786357][Math.floor(rand()*4)],.66*i+.31*(j%2),-.048,j*.38,.642,.094,.36)}
for(let j=-4;j<=4;j++){house(3.55*j,-8,4.3+rand()*2.9,3.54,[0xce9265,0xe9cc98,0xb8805d][(j+6)%3])}
for(let i of [-1,1]){
for(let j=0;j<4;j++){let h=group(()=>house(0,0,4.7+rand()*2,3.58,j%2?0xbe845a:0xdfbc88));h.userData.facade=true;h.position.set(i*4.74,0,3-j*3.6);h.rotation.y=-i*PI/2}
for(let j=0;j<3;j++){let x=i*2.88,z=-5.7+j*2.34
rod(ink,x,1.38,z,.052,2.8);rod(ink,x,.3,z,.145,.6);block(0xf7ca69,x,2.98,z,.31,.52,.33);mesh(new T.ConeGeometry(.37,.34,4),ink,x,3.41,z);banner(x,4.2,z,1.25)}}
banner(-1.28,4.82,-3,1.94)
coach=group(()=>{
let cabin=group(()=>{
block(0x271f2a,0,.78,0,3.21,.17,1.52)
for(let i of [-1,1]){
bar(ink,[i*1.12,.51,-.89],[i*1.12,.51,.89],.08)
bar(0x75392e,[i*1.36,.63,.61],[i*.65,.93,.61],.095)}
block(0x741d2d,0,1.21,0,2.52,.62,1.31)
block(0x8e2632,0,1.91,0,2.32,.93,1.21)
for(let i=-1;i<=1;i++){
let x=i*.736
block(gold,x,1.94,.628,.684,.863,.059)
block(0x202136,x,1.94,.675,.596,.795,.039)
for(let k of [-1,1]){let m=block(0x782137,x+k*.238,2.054,.72,.125,.64,.041);m.rotation.z=-k*.19;block(gold,x+.268*k,1.86,.753,.09,.04,.027)}
block(gold,x,2.31,.736,.59,.041,.041)
}
for(let y of [.96,1.43,2.39,2.51])block(gold,0,y,.671,2.48,.06,.085)
sphere(0x261e28,0,2.53,0,1.48,.235,.883)
block(ink,0,2.47,0,2.78,.11,1.58)
hoop(gold,0,1.19,.704,.196,.035);star(0,1.19,.724,.139)
for(let i of [-1,1]){
block(0x4c2b23,i*.41,1.19,.691,.047,.42,.031);sphere(gold,i*.38,1.36,.72,.055)
rod(gold,i*1.24,2.11,.63,.033,1.27)
sphere(gold,i*1.24,2.74,.63,.099)
block(ink,i*1.36,1.84,.52,.217,.472,.2)
block(0xffde87,i*1.36,1.84,.54,.189,.323,.207)
block(ink,i*1.36,2.08,.54,.254,.077,.254)}
block(0x6a3726,-.26,2.91,0,1.1,.414,.8);block(0x482229,.53,2.87,0,.49,.332,.74)
for(let i of [-.65,.11,.5])block(0xe4aa51,i,2.92,0,.049,.46,.839)
for(let i of [-1,1])bar(0x562b23,[1.34,.83,i*.33],[3.17,1.02,i*.32],.045)
})
fuse(cabin)
for(let i of [-1,1])for(let k of [-1,1]){let r=i===1?.44:.594,wh=wheel(i*1.11,r+.048,.841*k,r);wheels.push(wh);wh.userData.r=r
hoop(0xbb7d39,i*1.11,r+.048,.881*k,r-.046,.02)}
})
})
const pony=group(()=>{
let bay=0x613326
sphere(bay,0,1.06,0,.824,.37,.31);sphere(0x713625,.42,1.15,0,.352,.405,.306)
let neck=sphere(bay,.59,1.51,0,.258,.606,.22);neck.rotation.z=-.49
let head=sphere(0x773f2e,.97,1.886,0,.416,.21,.174);head.rotation.z=-.56
sphere(0x312128,1.234,1.71,0,.142,.133,.153)
for(let i of [-1,1]){mesh(new T.ConeGeometry(.074,.236,6),bay,.804,2.147,.082*i).rotation.z=.22
sphere(ink,.98,1.96,.156*i,.052);sphere(0xffffff,.99,1.974,.199*i,.019)
bar(0x251e25,[.79,1.81,i*.151],[1.16,1.693,i*.147],.026)
bar(0xe2a14e,[1.13,1.654,i*.146],[1.279,1.873,i*.111],.019)
bar(0x231924,[1.14,1.68,i*.168],[-.63,1.34,i*.224],.014)}
for(let j=0;j<9;j++)sphere(0x231b23,.27+j*.052,1.46+j*.074,0,.128,.16,.22)
for(let j=0;j<7;j++)sphere(0x291e28,-.67-j*.1,1.2-.058*j,0,.171,.119-j*.009,.091)
for(let x of [.38,-.37]){let m=hoop(0x221f23,x,1.082,0,.345,.051);m.rotation.y=PI/2}
})
coach.add(pony);pony.position.x=2.86
let limbs=[]
for(let i of [-1,1])for(let k of [-1,1]){
let a=rod(0x593024,0,0,0,.081,1),b=rod(0x351e1c,0,0,0,.055,1),hoof=block(ink,0,0,0,.164,.113,.123)
coach.add(a,b,hoof);limbs.push({a,b,hoof,i,k})}
function gallop(u){
let q=2*PI*3.1*u
pony.position.y=.044*cos(q*2)
for(let {a,b,hoof,i,k} of limbs){
let phase=q+(i===k?0:PI),lift=Math.max(0,sin(phase))
let x=2.86+.48*i,z=.163*k
let A=new T.Vector3(x,1.04+pony.position.y,z),B=new T.Vector3(x+.17*cos(phase)+.17*i,.556+.181*lift,z),C=new T.Vector3(x-.44*cos(phase),.069+.28*lift,z)
for(let [m,s,e] of [[a,A,B],[b,B,C]]){m.position.copy(s).lerp(e,.5);m.scale.y=s.distanceTo(e)+.035;m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),e.clone().sub(s).normalize())}
hoof.position.copy(C);hoof.rotation.z=-.43*lift}
for(let m of wheels)m.rotation.z=-u*8.46/m.userData.r}
let cloud=canvas(256,256);g=cloud.getContext('2d')
for(let k=0;k<69;k++){let x=74+rand()*108,y=74+rand()*108,r=16+rand()*53
let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,'#ffffff82');a.addColorStop(1,'#ffffff00');rect(a,0,0,256,256)}
let cloudTex=new T.CanvasTexture(cloud)
makeStage('field',()=>{
let m=block(0x60472c,0,-.11,-3,58,.21,46);m.material.map=map
for(let j=0;j<260;j++){
let x=rand()*22-11,z=rand()*19-14
let a=mesh(rock,[0x412f26,0x615034,0x78633f][j%3],x,0,z);a.scale.set(.25,.04+rand()*.04,.13)}
for(let i of [-1,1]){

for(let j=0;j<9;j++){let a=mesh(rock,0x393e34,i*(rand()*9+5),.44,-17+rand()*6);a.scale.set(6,1+rand()*4,5)}
for(let j=0;j<35;j++){
let m=new T.Sprite(new T.SpriteMaterial({map:cloudTex,color:j%2?0x281e28:0x9f8268,transparent:true,opacity:.54,depthWrite:false}));world.add(m)
smoke.push([m,i*(1.6+rand()*8),rand()*6,-7-rand()*9,rand()])}}
for(let j=-2;j<3;j++)house(j*3,-16,j===1?6.6:2.9,3.1,0x714832)
banner(-1.7,3.88,-4.88,1.5)
for(let j=0;j<12;j++){let a=mesh(rock,0xe76823,rand()*12-6,1,-9-rand()*4);a.material.emissive.set(0xfb4a09);a.scale.set(.35,.8,.42)}
})
function land(j,u,v){
if(j<26){switchSet('city');sun.position.set(-3,6,2);sun.intensity=2.7
coach.visible=j===22;for(let m of others.city.children)if(m.userData.facade)m.visible=j!==22;wind()
if(j===21){view(.82-1.42*u,.57+.8*u,5.47-1.8*v,0,1.47);return ['cheer',0]}
if(j===22){coach.position.set(-5.38+8.46*u,0,.36);gallop(u);view(-3.78+7.82*u,2.01,15.46,-3.96+8.08*u,1.58);return ['none',0]}
if(j===24){view(-.96+.77*u,.83,5.24-1.27*u,0,1.31);return ['salute',0]}
view(.11-.14*u,1.39,1.87-.42*u,0,1.36,0,-.05*v);return ['rest',0]}
switchSet('field');world.background.set(0xcc8662);world.fog.color.set(0x916659);world.fog.density=.047
sun.position.set(3,4,-3);sun.color.set(0xff9f62);sun.intensity=1.32+.38*sin(7*t)
for(let [m,x,y,z,f] of smoke){m.position.set(x+sin(t*.72+f*7),y+.63*sin(t*.71+z),z);m.scale.setScalar(5.29+.87*sin(t+f*4))}
wind()
if(j===26){view(-2.51+2.7*u,5.65-3.54*v,15.2-6.1*v,0,.68,-2,.052*(1-v));return ['rest',0]}
if(j===30){view(-.61+.56*u,1.2,2.39-.99*v,0,1.36);return ['rest',0]}
let z=(t-45.28)*2.65
if(j===27)view(1.09-u,.74+.058*sin(t*16),z+4.81-1.31*u,0,1.04,z,-.11+.024*sin(t*13))
else view(-.57+.41*u,1.07+.042*sin(t*16),z+2.84-.35*u,0,1.31,z,.092+.018*sin(t*13))
return ['run',z]}




