S.background=null
R.shadowMap.type=T.PCFSoftShadowMap
sun.position.set(-32,9,10);sun.intensity=5.1;sun.shadow.normalBias=.027;sun.shadow.bias=-.00015
Object.assign(sun.shadow.camera,{left:-27,right:27,top:26,bottom:-26,near:.1,far:90});sun.shadow.camera.updateProjectionMatrix()
S.children.find(x=>x.isHemisphereLight).intensity=1.46
let rim14=new T.DirectionalLight('#9fcaff',1.22);rim14.position.set(1,1,-3);S.add(rim14)
land.castShadow=true;land.material.bumpScale=.29
function field14(x,y,z){return sin(x*4.3+y*3.1)*cos(z*5.4-y*2.7)+.48*cos(9.7*x-4.1*z)*sin(11*y+3*x)+.22*cos(19*z+17*x)*sin(21*y-13*x)+.09*sin(46*x-41*y+32*z)}
let normal14=canvas(512,512),rough14=canvas(512,512),gg=normal14.getContext('2d'),rr=rough14.getContext('2d'),nn=gg.createImageData(512,512),mm=rr.createImageData(512,512)
for(let i=0;i<512*512;i++){
let x=i%512/42,y=Math.floor(i/512)/42,f=field14(x,y,1),h=rand()
nn.data.set([128+57*(f-field14(x+.06,y,1))+69*(h-.5),128+57*(f-field14(x,y+.06,1))+74*(rand()-.5),241,255],i*4)
let r=176+48*h+26*f;mm.data.set([r,r,r,255],i*4)}
gg.putImageData(nn,0,0);rr.putImageData(mm,0,0)
const normals=new T.CanvasTexture(normal14),roughness=new T.CanvasTexture(rough14)
function rock14(n,detail){
let geo=new T.IcosahedronGeometry(1,detail),a=geo.attributes.position,cols=[]
let list=new Map()
for(let i=0;i<a.count;i++){
let x=a.getX(i),y=a.getY(i),z=a.getZ(i),noise=field14(x+n,y,z)
let d=(1+.14*noise)/Math.pow(x**4+y**4+z**4,.088)
a.setXYZ(i,x*d,y*d,z*d);let c=.73+.15*noise+.08*sin(12*y+3*x);cols.push(c,c,c)
let key=[x,y,z].map(v=>Math.round(v*10000)).join()
if(!list.has(key))list.set(key,[]);list.get(key).push(i)}
geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals()
let b=geo.attributes.normal
for(let ids of list.values()){let v=new T.Vector3();for(let i of ids)v.add(new T.Vector3().fromBufferAttribute(b,i));v.normalize();for(let i of ids)b.setXYZ(i,v.x,v.y,v.z)}
return geo}
let stones14=Array.from({length:9},(_,i)=>rock14(i,i<4?3:16))
let k14=0
for(let m of S.children)if(m.geometry===stone){
m.geometry=stones14[m.scale.x>1?4+k14%5:k14%4]
m.material=new T.MeshStandardMaterial({color:['#beb9b2','#94929a','#aaa7a2'][k14++%3],vertexColors:true,normalMap:normals,roughnessMap:roughness,roughness:.98})
m.position.y=height(m.position.x,m.position.z)+m.scale.y*.13}
let earthCanvas=canvas(512,512),ec=earthCanvas.getContext('2d')
ec.beginPath();ec.arc(256,256,225,0,7);ec.clip();ec.drawImage(earthPhoto,0,0,512,512)
let stars14=Array.from({length:170},()=>[rand()*1110,rand()*1150,.5+rand()*1.14,rand()*.63])
function sky14(j,u,x,y,z,a,b,c){
let hy=960+2010*(b-y)/Math.hypot(a-x,c-z)
rect(grad(0,1410,'#090e22','#141d38','#33476b'),0,0,1080,1920)
for(let [sx,sy,r,op] of stars14){g.globalAlpha=op;o('#e4eeff',sx-u*16,sy,r,r)}
g.globalAlpha=1
if([0,3,6,15,21,24,29,31,33].includes(j)){
let Y=Math.min(hy-181,890),x=172-u*13,sz=j===0||j===33?182:132
if(j===0)Y=709
if(j===33)Y=696
if(j===24)Y=604;if(j===15)Y=597
if(j===6)Y=660
if(j===31)Y=Math.max(266,hy-165)
if(j===3)Y=606
if(j===29)Y=678
g.shadowColor='#69bfff';g.shadowBlur=28;g.drawImage(earthCanvas,x-sz*.56,Y-sz*.56,sz*1.12,sz*1.12);g.shadowBlur=0;g.shadowColor='transparent'
}}
room.fog.density=.019
room.children.find(x=>x.isHemisphereLight).intensity=2.35
room.children.filter(x=>x.position.y>=6&&x.isMesh).forEach(m=>m.position.y+=3.4)
box(room,'#415468',0,-.12,-6,39,.2,48)
box(room,'#3b4e6a',0,4.42,-20.3,36,10,.4)
let map14=canvas(1440,630),trajectory=new T.CanvasTexture(map14);trajectory.colorSpace=T.SRGBColorSpace
for(let x of [-10.2,0,10.2]){
box(room,coal,x,5.75,-19.94,9.98,4.56,.31)
box(room,new T.MeshBasicMaterial({map:trajectory}),x,5.75,-19.73,9.64,4.21,.08)}
for(let i=-1;i<=1;i++)for(let z=-17;z<6;z+=8){
let spot=new T.PointLight(i===0?'#99eaff':'#ffd89c',47,12);spot.position.set(i*6,5.75,z);room.add(spot)
box(room,'#c4d2da',i*6,7.53,z,4.2,.22,1.3);box(room,glow('#fff7d4'),i*6,7.36,z,4.08,.12,1.18)}
function track14(u){
g=map14.getContext('2d')
rect('#122740',0,0,1440,630)
for(let i=0;i<30;i++)l('#2f516a',2,50*i,0,50*i,630)
for(let i=0;i<13;i++)l('#2f516a',2,0,50*i,1440,50*i)
o('#71869b',890,1310,1110,910,5,'#c6def4')
let coords=[];for(let i=0;i<1280;i+=4)coords.push(i+65,170+i*i*.000147)
l('#ffb761',9,...coords);let x=160+u*975;o('#fff',x+65,170+x*x*.000147,21,21,7,'#ec792f')
label('APOLLO 11   /   POWERED DESCENT',720,91,57,'#fff',1280)
label('EAGLE',x+60,117+x*x*.000147,41,'#a2efec')
label('TRANQUILITY',840,548,50,'#fff')
trajectory.needsUpdate=true;g=ctx}
function back14(u,jBack){
at(jBack===17?810:233,1145,jBack===17?-4.3:4.6,.03+.035*sin(t*4),4.6)
p('#cfdfec',[-53,85,-41,19,37,17,59,84,78,191,-82,191],5)
p('#693b35',[-64,10,-70,-27,-48,-56,-60,-72,-23,-67,12,-86,63,-55,74,-12,62,26,38,53,5,45,-8,55,-42,45],6)
p('#975740',[-54,-37,-20,-62,-25,-51,10,-72,45,-53,7,-58,-17,-41])
g.beginPath();g.arc(0,-3,69,PI,2*PI);paint(null,9,K)
for(let i of [-1,1]){o(K,i*65,3,14,24);o('#7392ad',i*67,3,9,18)}
l(K,4,-66,18,-51,78,-70,127,-54,191);end()}
function office14(j,u,v,J){
track14(u)
let cams={2:[-3+2*v,5.45,7,0,4.35,-13],4:[2,2.4,5+u,0,4.1,-13],5:[-1+v,4,-5,0,4.31,-19],16:[-3,2.5,4.6,1,5.7,-16],17:[3-u,4.65,4,0,4,-19],20:[1,3,4,0,5,-11],22:[4-1.6*v,4.8,4,0,3.7,-14],23:[0,3,4.5,-1,4.55,-17]}
view(room,...(cams[j]||cams[2]))
if(j===5||j===17){back14(u,j);return}
let [x,y,s]=({2:[719,1097,2.35],4:[472,820,5.7],16:[665,868,4.57],20:[475,810,5.1],22:[351,990,3.6],23:[525,935,4.11]})[j]
person(x+22*sin(t*2),y,s+.24*v,j===4&&u>.55?22:J)
let desk=j===2?1360:1445
at(0,desk,1,j===16?-.065:0);rect(grad(0,500,'#718aa2','#233450'),-100,0,1300,620);rect('#d7e3de',0,0,1200,12)
for(let i=0;i<11;i++){rect('#27334a',23+i*95,62,85,44);rect(i%4?'#64aea9':'#f59848',29+i*95,68,73,28)}
label('GUIDANCE',540,240,74,'#c9dae9');end()}
function window14(j,u){
let a=j===10,shake=.015*sin(t*50)+.009*cos(t*33),x=a?-12.4+u*1.5:-12.5+3.45*u,z=a?9-5*u:8.2-15.5*u,y=(a?7-1.5*u:7.2-2.1*u)+shake
view(S,x,y,z,x+(a?.9:1.5)+shake,a?2.16-2.6*u:-1.1,z-(a?9:6.2))
at(540,950,1,shake*.32)
let path=[-487,-512,470,-718,451,-467,-201,557,-480,537]
g.beginPath();g.rect(-650,-1150,1300,2300)
for(let i=0;i<path.length;i+=2)g.lineTo(path[i],path[i+1])
g.closePath();g.fillStyle=grad(-960,944,'#56647e','#222d43','#465976');g.fill('evenodd')
for(let [c,w] of [[K,89],['#8192a3',58],['#142039',31]])l(c,w,...path,-487,-512)
for(let i=0;i<12;i++){let x=435-i*52,y=-389+i*82;o('#a4b8c2',x+45,y+25,10,10,3);l(K,3,x+39,y+25,x+51,y+25)}
for(let i=0;i<7;i++){l('#fff9dc',3,-254,-321+i*76,-82,-321+i*76);label(String(27+i),-299,-310+i*76,34,'#fff9dc',80,3)}
for(let i=0;i<6;i++){o('#101827',-426+175*i,741,67,67,6);o('#657384',-426+175*i,741,42,42,4);l('#eee4b0',6,-426+175*i,741,-407+175*i,708)}
end()}
function arc14(u,Y){
let r=PI*(frameIndex-1012)/54-1.51
for(let [n,d] of grains14.entries()){
let a=n*2.39,f=(n*.6453+t*.84)%1,rad=.77+f*7.9,x=rad*cos(a),z=rad*sin(a)
d.position.set(x,height(x,z)+.02+(.08+n%9*.043)*sin(f*PI),z);d.rotation.y=-a;d.scale.set(.09+f*.23,.013,.012);d.visible=true}
view(S,20.2*sin(r),1.8+.6*sin(u*PI),20.2*cos(r),0,Y+1.68,0)
for(let d of grains14)d.visible=false}
function opening14(u,endShot){
let h=endShot?0:4.1-1.6*u
M.visible=true;M.position.set(0,h,0);M.rotation.set(0,-.38,0);flight(endShot?66:t,h,0,endShot?33:0)
view(S,-8+2*u,6.7,32,endShot?-1.16:-3.61,endShot?2.7:5.62,0)
if(endShot)return
person(319,1180-24*u,3.65+.08*u,17)
rect(grad(1740,1920,"#596c85","#202b40"),0,1740,1080,180);rect("#9eabb7",0,1740,1080,10);for(let n=0;n<10;n++)rect(n%3?"#27374e":"#c8793f",n*110+18,1790,76,34);at(814,1214,.85,-.027);rect('#778596',-257,-89,514,178);rect('#182032',-248,-80,496,160)
g.shadowColor='#ff6033';g.shadowBlur=21;label('ALARM 1202',0,23,72,'#ff8157',453);g.shadowBlur=0;g.shadowColor='transparent';end()}


let grains14=Array.from({length:190},(_,i)=>{let d=box(S,glow(i%2?'#b0a99d':'#e0dbca'),0,0,0,1,1,1);d.castShadow=false;d.visible=false;return d})

