const valley=new T.Group();world.add(valley)
for(let obj of [...world.children])if(!obj.isLight&&obj!==valley&&!people.some(a=>a.m===obj))valley.add(obj)
for(let i=1;i<=8;i++)soldier((i%2?1:-1)*(.87+rand()*1.04),-4.9-i*.53,i+8)
people.sort((a,b)=>b.id-a.id)
for(let a of people){a.origin=a.m.position.clone();a.m.geometry.translate(0,1.2,0);a.m.position.y=0}
let others={}
function switchSet(name){
valley.visible=name==='road'
for(let k in others)others[k].visible=name===k
world.background=new T.Color(0x7595ae);world.fog.color.set(0xc3bba4);world.fog.density=.039;sun.color.set(0xffdfae);sun.intensity=2.2}
function view(x,y,z,cx,cy,cz=0,roll=0){
camera.position.set(x,y,z);camera.lookAt(cx,cy,cz);camera.rotateZ(roll);camera.updateMatrixWorld()}
function cast(mode='line',offset=0){
for(let a of people){
let {id,m,origin}=a
m.visible=mode!=='none'&&(!id||id<=(16))
if(!m.visible)continue
m.position.set(origin.x,0,origin.z+offset);if(others.city?.visible&&origin.z< -5.6)m.visible=false
m.rotation.y=Math.atan2(camera.position.x-m.position.x,camera.position.z-m.position.z)*.76
let scale=id?.87+(id%5)*.043:1;m.scale.setScalar(scale)
pose(a,mode==='salute'&&id?'cheer':mode==='end'&&id?'rest':mode)
}}
function makeStage(name,fn){
let root=new T.Group();others[name]=root
let old=world.add;world.add=m=>root.add(m);fn(root);world.add=old;world.add(root);root.visible=false}
function group(fn){
let root=new T.Group(),old=world.add;world.add=m=>root.add(m);fn(root);world.add=old;world.add(root);return root}
function sphere(col,x,y,z,w,h=w,d=w){let m=mesh(new T.SphereGeometry(1,14,9),col,x,y,z);m.scale.set(w,h,d);return m}
function rod(col,x,y,z,r,h){return mesh(new T.CylinderGeometry(r,r,h,12),col,x,y,z)}
function bar(col,a,b,r){
let A=new T.Vector3(...a),B=new T.Vector3(...b),C=A.clone().lerp(B,.5),m=rod(col,C.x,C.y,C.z,r,A.distanceTo(B));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());return m}
let gold=0xe7a342,ink=0x202431,cream=0xffe6bc,red=0x97262a
let flags=[]
function banner(x,y,z,s=1){
rod(0x513322,x,y*.5,z,.031*s,y);sphere(gold,x,y,z,.069*s)
let geo=new T.PlaneGeometry(1.38,.88,18,3);geo.translate(.69,-.44,0)
let colors=[]
for(let j=0;j<geo.attributes.position.count;j++){let v=new T.Color([0x16387e,0xffeee0,0xc5272d][Math.min(2,Math.floor(geo.attributes.position.getX(j)/.46))]);colors.push(v.r,v.g,v.b)}
geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));let m=mesh(geo,0xffffff,x,y-.08*s,z)
m.material.side=T.DoubleSide;m.material.vertexColors=true;m.scale.setScalar(s);flags.push(m)}
function wind(){for(let m of flags){let p=m.geometry.attributes.position
for(let i=0;i<p.count;i++){let x=p.getX(i);p.setZ(i,x*.19*sin(x*6-t*6+m.position.x))}
p.needsUpdate=true;m.geometry.computeVertexNormals()}}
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
at(600,1599,4)
for(let i of [-1,1]){
let a=i*cos(t*9+.5),lift=Math.max(0,a)*21*walk
let foot=i*(seated?39:24)+2.2*s,fy=seated?-34:-9-lift,rot=walk*.71*Math.max(0,a)*sin(t*9+.5)
if(seated){l(K,27,i*19,-99,i*38,-87,foot,fy);l("#ebd4aa",19,i*19,-99,i*38,-87,foot,-60);l("#443944",16,foot,-65,foot,fy)}else{l(K,19,i*16,-99,i*22+s*6,-46-lift*.64,foot+14*sin(rot),fy-14*cos(rot))
l('#e8d8ae',14,i*16,-99,i*(seated?35:22)+s*6,-46-lift*.64)}
at(foot,fy,i,rot,1)
p('#443944',[-9,-34,9,-34,9,-7,18,-3,19,6,-9,6],4)
l('#8e7155',3,-7,-31,7,-31);l(K,4,-9,7,18,7);end()}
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

p('#202132',[-112,-35,-98,-54,-74,-61,-39,-99,-17,-110,18,-110,38,-102,74,-61,101,-52,111,-32,56,-23,0,-29,-60,-22],5)
l('#414359',5,-96,-44,-63,-56,-29,-94,1,-101,26,-96)
l('#967354',3,-102,-35,-61,-29,0,-35,60,-30,104,-37)
o('#b93235',47,-60,14,14,3);o('#fff4d8',47,-60,10,10);o('#345589',47,-60,6,6);l('#edbf64',5,46,-52,51,-32)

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






let fabric=canvas(256,256);g=fabric.getContext('2d');rect('#fff4d6',0,0,256,256)
for(let k=0;k<9;k++){rect('#62421e45',k*32,0,2,256);rect('#fffef3',k*32+2,0,1,256)}
for(let k=0;k<4200;k++)rect('#684c2d13',rand()*256,rand()*256,2,1)
let cloth=new T.CanvasTexture(fabric);cloth.colorSpace=T.SRGBColorSpace
function fuse(root){
let xyz=[],rgb=[],tmp=new T.Vector3(),v=new T.Color()
root.updateMatrixWorld(true)
const inv=root.matrixWorld.clone().invert()
root.traverse(o=>{if(!o.isMesh)return
let a=o.geometry.attributes.position,index=o.geometry.index,mat=inv.clone().multiply(o.matrixWorld)
for(let i=0;i<(index?index.count:a.count);i++){
let k=index?index.getX(i):i
tmp.fromBufferAttribute(a,k).applyMatrix4(mat)
xyz.push(tmp.x,tmp.y,tmp.z);v.copy(o.material.color)
if(o.geometry.attributes.color)v.multiply(new T.Color().fromBufferAttribute(o.geometry.attributes.color,k))
rgb.push(v.r,v.g,v.b)}})
let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.computeVertexNormals()
let obj=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true}))
obj.castShadow=obj.receiveShadow=true;root.clear();root.add(obj);return obj}
function model(key){
let [vs,fs]=coasts[key],points=[],colors=[]
for(let [a,b,c,h] of fs){let col=new T.Color(h)
for(let i of [a,b,c]){points.push(...vs[i]);colors.push(col.r,col.g,col.b)}}
let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
let m=mesh(geo,0xffffff,0,0,0);m.material.side=T.DoubleSide;m.material.vertexColors=true;return m}
function skyArt(dusk){
let c=canvas(1350,2160);g=c.getContext('2d')
rect(dusk?grad(0,1420,'#383559','#af6972','#ffb066','#ffd494'):grad(0,1290,'#23538a','#518eb9','#accece','#ffe8b5'),0,0,1350,2160)
for(let j=0;j<24;j++){
let x=rand()*1640-160,y=rand()*840+100,r=rand()*96+44
for(let k=0;k<37;k++){let d=rand()*2-1,h=(1-d*d)*r,px=x+2*r*d,py=y-h*rand()*.78,sz=r*(.19+rand()*.58)
let a=g.createRadialGradient(px,py,0,px,py,sz)
a.addColorStop(0,dusk?'#ffdab533':'#fff9e833');a.addColorStop(.72,dusk?'#fdd4c11c':'#fff4d925');a.addColorStop(1,'#ffffff00')
o(a,px,py,sz,sz*.77)}}
let x=dusk?989:335,y=dusk?466:487
let a=g.createRadialGradient(x,y,0,x,y,553);a.addColorStop(0,'#fffdd1');a.addColorStop(.11,'#ffecaca8');a.addColorStop(.4,'#ffca684d');a.addColorStop(1,'#ffcb6100');rect(a,0,0,c.width,c.height);o('#fffce3',x,y,53,53)
let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex}
const skies=[skyArt(false),skyArt(true)],mirror=new T.WebGLRenderTarget(540,960),refCam=camera.clone()
let sailorLight=new T.DirectionalLight(0xffdfb5,1.67);sailorLight.position.set(-6,4,4);let ship,water,isle,helena,quay,wake=[],coastFlags=[],sails=[],shipFlag,shadowCanvas
function coastalTown(dark){
let stage=group(()=>{
let obj=model(dark?'Jamestown':'Portoferraio')
let down=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0))
function height(x,z){down.ray.origin.set(x,18,z);let a=down.intersectObject(obj,false);return a.length?a[0].point.y:-1}
let cluster=group(()=>{
if(dark){
for(let i=-3;i<=3;i++){
let x=i*.41,z=-1.85-.15*Math.abs(i),y=.29+.13*Math.abs(i)
block(0xe4be86,x,y,z,.39,y*2,.53)
for(let k of [-1,1])block(0x71423a,x,2*y+.04,z+k*.14,.43,.045,.36).rotation.x=.47*k
for(let k of [-1,1])block(ink,x+k*.087,2*y-.144,z+.273,.075,.144,.02)}
block(0x937759,0,.1,-1.34,3.8,.28,.48)
}
for(let n=0;n<75;n++){
let x=rand()*11-5.5,z=-rand()*3.92-.55,y=height(x,z)
if(y<.08||dark&&Math.abs(x)<1.9)continue
let h=.34+.65*rand()
for(let k=0;k<3;k++){
let m=mesh(rock,[0x173e2e,0x2a5534,0x606f35][k],x+.044*sin(k+n),y+h*(.12+k*.24),z+.21)
m.scale.set(.132+.046*cos(n),h*.46,.14)}
}
for(let j=0;j<(dark?7:5);j++)for(let i=-6;i<=6;i++){
let x=i*.76+rand()*.22,z=-.76-j*.67-.14*rand()
if(dark&&(Math.abs(i)>1||j<2))continue
let y=height(x,z);if(y<.03||y>3.1)continue
let h=.42+rand()*.59,w=.48+rand()*.23
block([0xfacb89,0xe89c70,0xf5dfb6,0xc57854,0xf7cb9e][Math.floor(rand()*5)],x,y+h/2-.24,z,w,h+.48,.61)
for(let k of [-1,1])block(dark?0x614c48:[0x953c24,0xb8522f,0x79301e][j%3],x,y+h+.083,z+.16*k,w+.08,.061,.428).rotation.x=.54*k
for(let n of [-1,1])for(let f of [0,.28]){if(f>.2&&h<.65)continue
for(let side of [-1,1])block(0x34615a,x+w*.24*n+side*.073,y+h-.17-f,z+.317,.031,.176,.024);block(0x32353a,x+w*.24*n,y+h-.17-f,z+.309,.105,.17,.023)
block(0xffdfb1,x+w*.24*n,y+h-.261-f,z+.317,.139,.028,.04)}
if(i%3===0)block(0xc8916f,x+.16,y+h+.18,z,.09,.43,.105)}
if(!dark){
for(let i=0;i<9;i++){
let x=-4.5+.55*i,y=height(x,-3.96)
block(0xb08552,x,y-.16,-3.96,.6,1.56,.74)
for(let k=0;k<3;k++)block(0xe4bc81,x-.22+.204*k,y+.7,-3.71,.15,.23,.17)}
for(let x of [-4.6,-2.31,.1]){let y=height(x,-3.96)
rod(0xb99365,x,y,-3.96,.42,2.1);rod(0xe5bd8b,x,y+1,-3.96,.48,.21);for(let n=0;n<10;n++)block(0xd0a76e,x+.4*cos(n*.628),y+1.17,-3.96+.4*sin(n*.628),.18,.19,.16)}
}
for(let j=0;j<155;j++){
let x=rand()*22-11,z=-rand()*8-.45,y=height(x,z)
if(y<.2||Math.abs(x)<(dark?1.1:4.7)&&z> -4.7||dark&&y<4.4)continue
let h=rand()*.62+.4
rod(0x442d1e,x,y+.14,z,.041,h*.78)
for(let k=0;k<3;k++){
let m=mesh(rock,[0x224531,0x335731,0x667834][k],x+(k-1)*.067,y+h*(.4+k*.21),z)
m.scale.set(.16+.075*sin(j),h*.39,.18)}}
for(let j=0;j<143;j++){
let x=rand()*25-12.5,z=rand()*4-2,y=height(x,z)
if(y>.37||y<-.63)continue
let m=mesh(rock,[0x463336,0x684d43,0x735944][j%3],x,y,z);m.scale.set(.35+rand()*.47,.11+rand()*.36,.42);m.rotation.y=j}
})
fuse(cluster)
if(!dark)banner(-2.31,height(-2.31,-3.96)+2.21,-3.96,.64)
})
stage.position.set(dark?-.7:.22,0,-8.4)
return stage}
makeStage('sea',()=>{world.add(sailorLight);
let surface=new T.PlaneGeometry(134,126,300,300);surface.rotateX(-PI/2);water=mesh(surface,0x224466,0,0,0);water.castShadow=false
isle=coastalTown(false);helena=coastalTown(true)
quay=group(()=>{
block(0x917463,.5,.13,-3.94,23,1.08,3.8)
for(let i=-7;i<=7;i++){let x=i*1.5
rod(0x62442e,x,.33,-2.03,.12,1.81);rod(0x30282a,x,1.11,-2.03,.13,.14)
for(let j=0;j<4;j++)block(j%2?0xa38d70:0x9b7f5e,x+(j%2)*.34,.1+j*.16,-2.025,1.48,.152,.09)}
for(let i=-3;i<=3;i++){let a=group(()=>house(0,0,2.59+rand(),3.5,i%2?0xc57952:0xf0cd91));a.position.set(i*3.54,.56,-6.27)}
banner(-2.8,4.23,-3,1.4)})
ship=group(()=>{
let hull=group(()=>{
model('Brig')
for(let k of [-1,1])for(let j=-10;j<=10;j++){
let x=j*.249,w=(1-Math.abs(x/2.84)**3)**.61*(.65-.073*x/2.84),h=.21*(x/2.6)**2+.035*cos(x/2.6*5)
block(0x513026,x,.904+h,k*w*.86,.036,.225,.043)
if(j<10)bar(0xd5a36d,[x,1+h,k*w*.86],[x+.249,1+.21*((x+.249)/2.6)**2+.035*cos((x+.249)/2.6*5),k*((1-Math.abs((x+.249)/2.84)**3)**.61*(.65-.073*(x+.249)/2.84))*.86],.024)
if(j%2===0&&Math.abs(j)<9){block(0x151825,x,.422+h,k*w*.994,.132,.107,.04);block(gold,x,.49+h,k*w*.995,.17,.017,.041)}}
block(0x533024,-1.84,1,0,.81,.56,.81)
block(0xa67247,-1.84,1.31,0,.96,.092,.97)
for(let j=-2;j<3;j++){block(0xffcf6d,-1.84+j*.138,1.14,.42,.093,.149,.04)}
bar(0x62391f,[1.52,.74,0],[3.82,1.51,0],.052)
for(let x of [-.94,1.07]){
let H=x<0?4.95:4.47
rod(0x563325,x,H/2+.37,0,.054,H-.62)
for(let k of [-1,1]){
for(let i=-2;i<=2;i++)bar(0x453731,[x+i*.133,1,k*.5],[x,3.24,0],.009)
for(let i=0;i<12;i++){let h=i*.18,w=.26*(1-h/2.25);bar(0x544331,[x-w,1+h,k*.5*(1-h/2.25)],[x+w,1+h,k*.5*(1-h/2.25)],.009)}}
rod(0x4d3021,x,3.22,0,.21,.105)
for(let j=0;j<3;j++){
let w=1.81-j*.32,y=H-.28-j*.93
bar(0x513321,[x-w*.53,y,-.29],[x+w*.53,y,.29],.026)
}}
for(let [a,b] of [[[-2.63,1.19,0],[-.94,4.91,0]],[[-.94,4.91,0],[1.07,4.41,0]],[[1.07,4.41,0],[3.78,1.5,0]],[[1.07,3.23,0],[3.77,1.49,0]],[[1.07,4.31,0],[2.67,1.21,0]],[[-.94,3.23,0],[-2.68,1.15,0]]])bar(0x42353a,a,b,.012)
});fuse(hull)
for(let x of [-.94,1.07]){
let H=x<0?4.95:4.47
for(let j=0;j<3;j++){
let w=1.81-j*.32,y=H-.28-j*.93
let geo=new T.PlaneGeometry(w,.84,20,10),p=geo.attributes.position
for(let i=0;i<p.count;i++){
let a=p.getX(i)/w,b=.5-p.getY(i)/.84
p.setXYZ(i,a*w*(1-.12*b),-.84*b+.11*b*(1-4*a*a),.57*a+sin(PI*b)*.23+.01*cos(44*a))}
geo.computeVertexNormals()
let m=mesh(geo,0xffefd2,x,y,0);m.material.side=T.DoubleSide;m.material.map=cloth;sails.push(m)
}}
let tri=new T.BufferGeometry();tri.setAttribute('position',new T.Float32BufferAttribute([1.37,3.86,.02,3.47,1.58,.04,2.16,1.63,.02],3));tri.computeVertexNormals();let jib=mesh(tri,0xfff0cc,0,0,0);jib.material.side=T.DoubleSide
banner(-2.27,2.65,-.13,.77)
})
for(let i=0;i<75;i++){let m=mesh(rock,0xfffedd,0,0,0);m.castShadow=false;m.material=new T.MeshBasicMaterial({color:0xc2f4f3,transparent:true,opacity:.58});wake.push(m)}
})
const oceanTex=new T.DataTexture(new Float32Array(144*144),144,144,T.RedFormat,T.FloatType)
oceanTex.wrapS=oceanTex.wrapT=T.RepeatWrapping
oceanTex.magFilter=oceanTex.minFilter=T.LinearFilter
water.material=new T.ShaderMaterial({uniforms:{center:{value:new T.Vector2()},sunlight:{value:new T.Vector3()},floating:{value:0},t:{value:0},waves:{value:oceanTex},reflection:{value:mirror.texture}},vertexShader:`
uniform sampler2D waves; varying vec3 p;varying vec3 norm;
float h(vec2 u){u+=.19*vec2(sin(u.y*2.+u.x),cos(u.x*2.));return texture2D(waves,u/38.+.5/144.).r+.43*texture2D(waves,u.yx/11.).r;}
void main(){
p=position;
vec2 x=vec2(.26,0.);
p.y=h(p.xz);
norm=normalize(vec3(h(p.xz-x)-h(p.xz+x),.52,h(p.xz-x.yx)-h(p.xz+x.yx)));
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
fragmentShader:`uniform vec2 center; uniform vec3 sunlight;uniform float floating; uniform float t; uniform sampler2D reflection; varying vec3 p;varying vec3 norm;
void main(){
vec2 u=p.xz-center;
float hull=length(u/vec2(2.44,.75));
if(hull<.64&&floating>.5)discard;
vec3 V=normalize(cameraPosition-p);
float d=length(cameraPosition-p);
vec3 N=normalize(norm+vec3(.07*sin(u.x*14.+sin(u.y*8.)+4.*sin(u.x*2.+t+u.y)+t*2.),0.,.06*sin(u.y*21.+sin(u.x*5.)+5.*sin(u.y*2.+u.x+t)-t*3.))*exp(-d*.034));
vec3 R=reflect(-V,N);
float fres=pow(1.-clamp(dot(N,V),0.,1.),3.);
vec3 sun=normalize(sunlight);
float light=dot(N,sun);
vec3 col=mix(vec3(.016,.11,.21),vec3(.11,.57,.59),smoothstep(-.4,.95,light+p.y*.64));
col+=vec3(.15,.26,.4)*fres;
vec2 uv=gl_FragCoord.xy/vec2(1080.,1920.);
uv.y=1.-uv.y;
vec4 refl=texture2D(reflection,clamp(uv+N.xz*vec2(.12,.32)+p.y*.028,.001,.999));
col=mix(col,pow(max(vec3(.001),refl.rgb),vec3(.454)),refl.a*(.28+.54*fres));
col+=vec3(.24,.39,.49)*pow(max(0.,dot(R,normalize(vec3(-.2,.72,.69)))),34.);float l=max(0.,dot(R,sun));
col+=vec3(1.,.84,.49)*(pow(l,95.)*.67+pow(l,460.));
col*=.49+.51*smoothstep(.72,1.65,hull);
col+=vec3(.26,.55,.57)*smoothstep(.15,.36,p.y)*exp(-abs(hull-1.)*7.);
gl_FragColor=vec4(mix(col,vec3(.76,.83,.88),smoothstep(12.,56.,d)),1.);}`})
function sea(j,u,v){
switchSet('sea')
let dusk=j===29
flags.forEach(f=>{if(f.parent===ship)f.visible=!dusk});ship.visible=j!==3;isle.visible=j<6;helena.visible=dusk;quay.visible=j===6
world.background=skies[+dusk];world.fog.density=.026;world.fog.color.set(dusk?0xe1a27f:0xc2d7db)
sun.position.set(dusk?4:-4,5.5,-7);sun.intensity=dusk?2.36:3.34;sun.color.set(dusk?0xffa35c:0xffe6b2)
oceanTex.image.data=oceanData;oceanTex.needsUpdate=true
function wave(x,z){return oceanData[(Math.round(z*144/38)+288)%144*144+(Math.round(x*144/38)+288)%144]}
let x=(t-8.5)*.81,z=.2*sin(t*.4)
if(dusk){x=-1.02+2.21*u;z=.4-u*1.1}
let un=water.material.uniforms;un.center.value.set(x,z);un.t.value=t;un.sunlight.value.set(dusk?.18:-.19,.41,-1)
ship.position.set(x,wave(x,z),z);ship.rotation.set((wave(x,z-.6)-wave(x,z+.6))*.52,dusk?.42:.12,(wave(x+1.8,z)-wave(x-1.8,z))/3.6)
for(let [k,m] of wake.entries()){let h=(k*.21+t*1.26)%5.1,X=x+2.36-h,Z=z+(k%2?1:-1)*(.23+.35*Math.sqrt(h)+.05*sin(k*2))-.12*(X-x);m.visible=j!==3;m.position.set(X,wave(X,Z)+.047,Z);m.scale.set(.066+.066*sin(k*127+t*6),.017,.06);m.material.opacity=.6-.112*h}
if(j===2)view(-5.43+u*3,5.4-u*2.6,18.28-u*2.35,-1.69,2.32,-3)
if(j===3)view(3.76-3.05*u,4.48-.94*u,4.21-u*1.24,-.8,2.33,-10)
if(j===4)view(x+5.44-u*3.7,2.14+.52*u,16.53-u*.36,x+.51,2.19,z)
if(j===5)view(x-.24+u*1.42,1.67+.34*u,4.87-.65*u,x-.03,1.49,z)
if(j===6)view(x+4.46-.9*u,4.38-1.2*u,16.36,x+.48,2.14,z)
if(dusk)view(-3.27+3.38*u,3.65+1.14*u,15.92+2.94*u,-.48+.85*u,2.6,-4)
lead(-.08,.72,.23,.483,0,0,false,true)
}
function mirrorPass(){
let point=new T.Vector3();camera.getWorldDirection(point);point.add(camera.position);point.y*=-1
refCam.position.copy(camera.position);refCam.position.y*=-1;refCam.lookAt(point)
water.visible=false;let bg=world.background;world.background=null;renderer.setClearColor(0,0);renderer.setRenderTarget(mirror);renderer.render(world,refCam);renderer.setRenderTarget(null);world.background=bg;water.visible=true;renderer.setClearColor(0,1)}




let cage,throne,door,lamps=[],torch=new T.PointLight(0xffbf55,12,8),canopy
function hoop(c,x,y,z,r,w){let m=mesh(new T.TorusGeometry(r,w,6,36),c,x,y,z);return m}
function star(x,y,z,r){
let path=new T.Shape()
for(let i=0;i<10;i++){let a=PI*i/5,b=r*(i%2?.45:1);path.lineTo(b*sin(a),b*cos(a))}
let m=mesh(new T.ShapeGeometry(path),0xffcf5a,x,y,z);m.material.side=T.DoubleSide}
makeStage('hall',()=>{
world.add(torch)
let lit=new T.DirectionalLight(0xffdaae,1.3);lit.position.set(6,5,-2);world.add(lit)
let navy=0x17224a,ruby=0x872532,gilt=0xe5ae42,trim=0xffd77a
let walls=group(()=>{
block(0x653123,0,-.17,0,13,.25,28)
for(let k=-13;k<=15;k++)for(let i=-6;i<=6;i++)block([0x995632,0x854324,0xa65f32][(k+i+60)%3],i*.98,-.056,k*.51,.972,.106,.5)
block(0x9b192a,0,.009,1,3.8,.02,22)
for(let i of [-1,1]){
for(let x of [1.46,1.53,1.81])block(gilt,x*i,.023,1,.034,.01,22)
for(let j=-15;j<=16;j++){let m=block(gold,1.67*i,.022,j*.49,.14,.012,.14);m.rotation.y=.78}
block(0x634232,5.91*i,4,0,.25,8,19)
for(let j=-2;j<4;j++){let z=j*3.13
let panel=group(()=>{
block(0xead8a9,0,3.98,0,2.77,7.88,.18)
for(let y of [1.12,1.28,5.91,6.27,7.44])block(gilt,0,y,.17,2.93,.11,.21)
block(navy,0,3.58,.13,2.12,4.07,.19)
for(let k of [-1,1])block(gilt,1.07*k,3.58,.25,.081,4.25,.04)
for(let y of [1.48,5.68])block(gilt,0,y,.25,2.18,.08,.04)
hoop(gilt,0,3.55,.29,.68,.057);star(0,3.55,.34,.51)
});panel.position.set(i*5.7,0,z);panel.rotation.y=-i*PI/2
rod(0xf4dca4,i*4.74,3.45,z,.34,6.9)
for(let y of [.22,.44,.69,5.95,6.23,6.58])rod(y===.44?navy:gilt,i*4.74,y,z,.48,.16)
for(let k=0;k<12;k++)rod(0xae8051,i*4.74+.34*cos(k*PI/6),3.37,z+.34*sin(k*PI/6),.022,5.22)
}}
block(0xf2da9c,0,7.14,0,11.67,.31,22)
for(let n=-5;n<=5;n++)for(let j=-4;j<=4;j++){block(0x76452f,n*1.07,6.92,j*2,.99,.14,1.92);block(gilt,n*1.07,6.83,j*2,.82,.055,1.71)}
block(0x2a1a2c,0,3.44,-6.69,13,7.1,.4)
for(let n=-10;n<11;n++){let x=n*.49
rod(Math.abs(x)<2?navy:ruby,x,3.31,-6.34+.1*cos(n),.315,6.64)
for(let j=0;j<9;j++)if(Math.abs(x)<1.9)star(x,.88+.56*j,-5.93,.053)}
block(navy,0,5.55,-4.48,4.37,.55,3.65)
for(let y of [5.29,5.71,5.86])block(gilt,0,y,-4.48,4.57,.087,3.78)
for(let i=-30;i<=30;i++)rod(trim,i*.071,5.17,-2.61,.021,.22+.06*cos(i*.57))
for(let i of [-1,1]){
for(let n=0;n<6;n++){
let m=rod(n%2?0x981c2d:0x731329,i*(2.08+n*.142),2.75,-3.69-.09*cos(n),.205,5.36);m.rotation.z=i*.033
let swag=mesh(new T.TorusGeometry(1.52+n*.078,.096,6,28,PI*.76),n===5?gilt:ruby,1.64*i,6.12,-2.47)
swag.rotation.z=PI*1.12;swag.scale.y=.74}
block(gilt,i*2.45,2.29,-3.57,1.11,.16,.55)
for(let j=0;j<2;j++){let x=i*(1.68+j*1.66),z=-2.51+j*3.35
rod(gilt,x,1.33,z,.067,2.64);rod(gold,x,.14,z,.31,.26)
for(let n=-2;n<=2;n++){
bar(gilt,[x,1.98,z],[x+n*.184,2.48-.08*Math.abs(n),z],.034)
rod(cream,x+n*.184,2.67-.08*Math.abs(n),z,.042,.38)
}}}
for(let n=0;n<4;n++){block(0x85172a,0,.062+.123*n,-3.74,4.69-n*.37,.123,3.76-.38*n);block(gilt,0,.12+.123*n,-1.85-.19*n,4.72-n*.37,.039,.037)}
for(let j=0;j<2;j++){
let z=.35+j*4.3;rod(gilt,0,6.4,z,.027,1.71)
for(let k=0;k<2;k++){
let ring=hoop(gilt,0,5.43+.47*k,z,.63+.34*k,.065);ring.rotation.x=PI/2
for(let n=0;n<14;n++){let a=n*PI/7,x=(.63+.34*k)*cos(a),Z=z+(.63+.34*k)*sin(a)
bar(gilt,[0,6.47,z],[x,5.43+.47*k,Z],.015)
rod(cream,x,5.54+.47*k,Z,.046,.33);sphere(trim,x,5.85+.47*k,Z,.08,.15,.08)
mesh(new T.OctahedronGeometry(.076),cream,x,5.27+.47*k,Z).scale.y=2.73}}}
})
fuse(walls)
for(let i of [-1,1])for(let j=0;j<2;j++)for(let n=-2;n<=2;n++){
let m=sphere(0xffedb5,i*(1.68+j*1.66)+n*.184,2.95-.08*Math.abs(n),-2.51+j*3.35,.043,.115,.043)
m.material.emissive.set(0xffb526);lamps.push(m)}
throne=group(()=>{
block(navy,0,2.18,-3.77,1.62,1.99,.27)
let round=rod(navy,0,3.14,-3.77,.82,.27);round.rotation.x=PI/2
hoop(gilt,0,3.12,-3.59,.84,.081);hoop(trim,0,3.12,-3.56,.68,.022)
for(let i=0;i<22;i++)sphere(trim,.764*cos(PI*i/11),3.12+.764*sin(PI*i/11),-3.54,.038)
star(0,3.34,-3.52,.32)
for(let i of [-1,1]){
rod(gilt,i*.84,2.15,-3.7,.089,2.12)
rod(gilt,i*.89,1.15,-2.94,.087,1.37)
block(gold,i*.89,1.8,-3.34,.193,.14,.96)
sphere(trim,i*.89,1.82,-2.87,.163,.141,.182)
for(let y of [.57,1.13,1.62])rod(trim,i*.89,y,-2.94,.127,.074)}
block(0x233663,0,1.29,-3.31,1.83,.26,.95);block(gilt,0,1.13,-3.31,1.92,.109,1.05)
for(let i=-5;i<=5;i++)sphere(trim,.15*i,1.3,-2.82,.031)})
cage=group(()=>{
let frame=group(()=>{
for(let y of [.19,2.66]){block(ink,0,y,0,2.12,.18,1.68);block(0x786955,0,y+.04,0,2.19,.059,1.79)
for(let i=-6;i<=6;i++)sphere(0xb39465,i*.16,y,.895,.041)}
for(let i of [-1,1]){
for(let n=-4;n<=4;n++)rod(0x383947,i,1.37,n*.201,.048,2.56)
for(let n of [-1,1]){rod(ink,i,1.41,n*.83,.084,2.76)
for(let y of [.38,2.49])rod(0xab8150,i,y,n*.83,.104,.11)}
for(let n=0;n<3;n++)bar(0x4a4b51,[i,2.72,.82*(n-1)],[0,3.09,0],.042)}
for(let n=-4;n<=4;n++)rod(0x41414a,n*.21,1.39,-.81,.044,2.53)
hoop(0x9c7d52,0,3.21,0,.17,.047)})
door=group(()=>{
for(let i=0;i<9;i++)rod(0x434047,.11+.213*i,1.43,0,.05,2.34)
for(let y of [.36,1.4,2.47])block(ink,.958,y,0,1.91,.083,.089)
block(gilt,1.67,1.42,.09,.38,.45,.12);sphere(ink,1.67,1.47,.16,.064);block(ink,1.67,1.39,.16,.05,.106,.026)})
door.position.set(-.96,0,.838)})
})
function hall(j,u,v){
switchSet('hall');sun.position.set(-3.24,6.44,4.2);sun.intensity=2.71
torch.position.set(1.58,2.65,-1.8);torch.intensity=6+.29*sin(t*9)
lamps.forEach((m,k)=>m.scale.y=.11+.017*sin(17*t+k))
cage.visible=j===20
if(j===19)view(-1.48+2.42*u,4.64-2.14*v,12.41-4.17*u,0,2.57,-3)
if(j===20){let f=Math.max(0,1-7*u*u);cage.position.set(.03,3.87*f+.158*Math.max(0,sin((u-.38)*25))*(1-v),.73);cage.rotation.y=.69-.94*v
door.rotation.y=-1.24*(1-ease((u-.32)/.14))-.17*Math.sin(36*u)*Math.max(0,1-u)
view(1.06-u,1.06+.55*v,8.71-2.24*v,0,1.58,.73)}
if(j===23){view(1.47-1.94*u,3.54-.68*v,7.61-2.89*v,0,2.21,-3)
lead(0,.42,-2.71,1.36,0,0,true)}
}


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
function cannon(x,z,i){
let a=group(()=>{
block(0x4b5030,.19,.46,0,2.04,.23,.55)
for(let k of [-1,1])wheel(0,.57,.45*k,.525)
let m=mesh(new T.CylinderGeometry(.18,.24,1.99,16),0x39362b,-.39,.94,0);m.rotation.z=1.41
sphere(0x403931,.57,.8,0,.24)
for(let j of [-1.32,-.18,.32])rod(0x796341,j,.94-.16*(j+.39),0,.231,.086).rotation.z=1.41})
a.position.set(x,0,z);a.rotation.y=i>0?-1.98:-1.18}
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
for(let j=0;j<5;j++){cannon(i*(2.29+j*.49),-.32-j*2.17,i)}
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



