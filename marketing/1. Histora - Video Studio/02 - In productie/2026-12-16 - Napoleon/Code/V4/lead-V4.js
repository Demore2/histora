const nc=canvas(1200,1600),nt=new T.CanvasTexture(nc)
nt.colorSpace=T.SRGBColorSpace
const emperor=new T.Mesh(new T.PlaneGeometry(2,8/3).translate(0,4/3,0),new T.MeshBasicMaterial({map:nt,alphaTest:.47,side:T.DoubleSide}))
emperor.castShadow=true;world.add(emperor)
function lead(x,y,z,scale,walk=0,open=0,seated=false,sea=false){
emperor.visible=true
if(sea)ship.add(emperor);else world.add(emperor)
emperor.position.set(x,y,z);emperor.scale.setScalar(scale)
emperor.rotation.y=sea?.17:Math.atan2(camera.position.x-x,camera.position.z-z)*.73
g=nc.getContext('2d');g.clearRect(0,0,1200,1600);g.lineJoin=g.lineCap='round'
let pulse=sin(t*3.94),s=sin(t*9+.5)*walk,tilt=.023*pulse+.035*s
let rise=E(38.17,39.04),release=seated?E(39.1,39.65):0
at(600,1595,4)
for(let i of [-1,1]){
let a=i*cos(t*9+.5),lift=Math.max(0,a)*21*walk
let foot=i*(seated?39:23+4*s),fy=seated?-34:-10-lift,rot=i*walk*.5*Math.max(0,a)*sin(t*9+.5)
if(seated){l(K,27,i*19,-99,i*38,-87,foot,fy);l("#ebd4aa",19,i*19,-99,i*38,-87,foot,-60);l("#443944",16,foot,-65,foot,fy)}else{l(K,22,i*16,-99,i*(seated?35:22)+s*6,-46-lift*.64,foot,fy)
l('#e8d8ae',14,i*16,-99,i*(seated?35:22)+s*6,-46-lift*.64)}
at(foot,fy,1,rot)
p('#443944',[-9,-34,9,-34,10,-8,11+7*i,-5,11+7*i,6,-11+7*i,6,-10,-1],4)
l('#8e7155',3,-7,-31,7,-31);l(K,4,-10+i*6,7,10+i*7,7);end()}
at(3*s,-4*s*s+pulse*1.6,1,.024*s)
let a=open
p('#666877',[-42,-167,38,-167,65+a*35,seated?-73:-46,25,seated?-75:-40,1,-97,-16,seated?-75:-41,-68-a*35,seated?-71:-47],5)
p('#e7d8bd',[-27,-160,25,-160,20,-95,-20,-96],4)
p('#2b3851',[-36,-162,39,-162,28,-108,-32,-108],3)
l('#b13531',12,24,-160,-21,-113);l('#edc15e',5,-24,-108,24,-108)
for(let i of [-1,1]){
at(0,0,i,0,1)
p('#adb0aa',[1+26*a,-160,46,-167,61+44*a,seated?-78:-56,23+38*a,seated?-83:-49+4*s*i,12+20*a,-114],4)
p('#d8d6c9',[3+23*a,-159,44,-164,29+27*a,-142,38+25*a,-137,14+20*a,-113],3)
for(let j=0;j<3;j++)o('#f7c364',24+j*2+30*a,-108+18*j,3,3,1.5)
end()}
if(seated){
for(let i of [-1,1]){
at(0,0,i,0,1)
p('#e5d6b3',[6,-97,36,-104,47,-98,50,-81,46,-64,27,-62,21,-76],4)
o('#fff0d4',34,-91,14,10,3);l(K,4,19,-83,20,-72)
p('#483942',[26,-69,50,-69,48,-42,58,-32,57,-23,27,-23,26,-32],4)
l('#c19764',4,28,-62,47,-62);l(K,5,26,-24,57,-24);end()}}
let cy=-110-156*rise-18*sin(rise*PI),cx=8*sin(rise*PI)
let tips=[]
for(let i of [-1,1]){
let hx=i>0?53:-13,hy=i>0?-86+s*23:-131
hx=hx*(1-a)+i*91*a;hy=hy*(1-a)+(-135+5*pulse)*a
let ex=i*(53+16*a),ey=-111
if(seated){
hx=(cx+i*58)*(1-release)+i*57*release;hy=(cy-3)*(1-release)-101*release
ex=i*(65+20*sin(rise*PI));ey=-125-77*rise*(1-release)}
let upper=i*42,elbowY=ey
l(K,26,upper,-147,ex,elbowY,hx,hy);l(i===1?'#929795':'#b8bab1',17,upper,-147,ex,elbowY,hx,hy)
tips.push([hx,hy])}
at(0,-201,1,seated?0:-.055+tilt)
o('#ffe9d5',0,0,67,61,5)
for(let i of [-1,1]){
at(0,0,i,0,1);p('#56372f',[44,-33,66,-30,65,10,56,24,53,-2,40,-12],4)
let gaze=sea?5:walk?-2:seated?1:pulse*2
if((t+.3)%3.32<.083)l(K,4,12,6,25,9,38,5)
else{o('white',25,5,14,16,3);o(K,25+i*gaze,5-2*a,7,10);o('white',25+i*gaze+3,1-2*a,2.7,2.7)}
l(K,5,10,-13-a*3,36,-21);end()}
l(K,4,-15,38-6*release,-3,34+4*release,11,35-5*release)
if(!seated){
/*hat*/
}else{
p('#55332b',[-63,-14,-56,-46,-22,-62,21,-62,59,-42,65,-10,47,-21,16,-32,-33,-29,-52,-12],4)
}
end()
if(seated){
at(cx,cy,1,.08*sin(PI*rise))
p('#962733',[-52,1,-49,-23,-28,-42,1,-48,32,-42,48,-23,54,1],4)
p('#edb446',[-57,14,-63,-41,-34,-19,-24,-49,0,-22,27,-49,36,-18,63,-41,57,14],4)
l('#fff2a1',4,-53,7,53,7)
for(let i=-2;i<=2;i++){o(i%2?'#15649a':'#a82228',i*23,-6,6,7,2);o('#ffdf73',i*30,-42,5,5,2)}
end()}
for(let [x,y] of tips)o('#fff1dc',x,y,10,10,4)
end();end();g.globalCompositeOperation='source-atop'
let shade=g.createLinearGradient(94,0,1080,180)
shade.addColorStop(0,'#ffdea350');shade.addColorStop(.46,'#ffdda000');shade.addColorStop(1,'#18153755')
rect(shade,0,0,1200,1600);g.globalCompositeOperation='source-over';nt.needsUpdate=true
}
let bankGeo=new T.PlaneGeometry(6.99,46,44,188);bankGeo.rotateX(-PI/2);let bp=bankGeo.attributes.position
function hill(z){return .78*exp2((z+3.3)/1.9)+.003}
function exp2(x){return Math.exp(-x*x)}
for(let i=0;i<bp.count;i++)bp.setY(i,hill(bp.getZ(i)-12))
bankGeo.computeVertexNormals()
const bank=mesh(bankGeo,0xffffff,0,0,-12);bank.material.map=map;bank.castShadow=false;valley.add(bank)
function roadScene(j,u,v){
bank.visible=j===1||j===9||j===10||j===32
road.visible=!bank.visible;if(bank.visible){
let w=j===1?-6+4.4*u:j===9?-1.35+1.93*u:.59
let y=hill(w),open=j===10||j===32?ease((u-.14)/.65):0
if(j===1)view(-1.01+.92*u,1.16+.42*u,4.35-.98*u,0,1.63+.32*u,w)
if(j===9)view(.78-.42*u,1.28,5.13-.56*u,0,1.24+y*.86,w)
if(j===10||j===32)view(j===10?.26-.37*u:-.46+.33*u,1.25,4.83-(j===32?1.44:.96)*v,0,1.22,w)
lead(0,y,w,1,j===1?1:j===9?1-ease((u-.84)/.16):0,open)
}
if([16,17,18,21].includes(j)){
let z=j===21?0:(t-27.5)*.99
if(j===16)view(-.61+.56*u,.64,z+1.79,-.08,.324,z)
if(j===17)view(.54-.83*u,1.03,z+6.46-u*.83,0,1.11,z)
if(j===18)view(-.97+.54*u,1.15,z+5.74-.42*u,-.48,1.19,z)
if(j===21)view(-.55+1.17*u,.81,6.61-1.11*u,0,1.28)
for(let a of people){
if(!a.id){a.m.position.set(-1.06,0,z-.17);a.m.rotation.y=.12}
else{a.m.position.z-=.8;a.m.position.x+=Math.sign(a.origin.x)*.2}}
lead(0,0,z+.19,1,j===21?.27:1)}
}
function reverseView(j,u,v){
if(j!==9&&j!==10)return
for(let i of [-1,1]){
at(540+i*(601+v*161),1815+24*sin(5*t+i),i*4.25,.063*i,4.25)
p('#162e4b',[-77,54,-55,-65,58,-65,76,54],5);l('#f4dec6',13,-48,-55,43,33);l('#f4dec6',13,48,-55,-43,33)
o('#523c36',0,-113,75,63,5);p('#21243a',[-81,-105,-90,-205,88,-205,80,-105],5)
l('#cc9951',5,-85,-191,84,-191);l(K,10,-78,-102,78,-102);end()}}




