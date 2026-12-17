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
