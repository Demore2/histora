import * as T from './three.module.js'
import {rig,group,E,B,C,join,rod,ink,gold} from './rig.js'
import {animate,campaign} from './motion.js'
import khan from './khan.js'
import {skyMaterial,makeGrass,makeTerrain,fbm2,rng,groundTex} from '../QA/nature.mjs'
let scene=new T.Scene,cam=new T.PerspectiveCamera(42,9/16,.045,230),R=new T.WebGLRenderer({antialias:true}),gl=R.getContext()
console.log(gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL))
R.setSize(1080,1920);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
let {sin,cos,PI}=Math,v=(...a)=>new T.Vector3(...a),rand=rng(14),cl=x=>Math.min(1,Math.max(0,x)),s=x=>cl(x)**2*(3-2*cl(x))
let sun=new T.DirectionalLight(0xffdfaa,2.1),fill=new T.HemisphereLight(0xe4efff,0xa48ab4,1.8)
sun.position.set(-7,8,-9);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,far:40});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.018
scene.add(sun,fill);scene.fog=new T.FogExp2(0xb4c4cb,.026)
let sky=skyMaterial({zen:'#355576',hor:'#ffe7c0',sun:[-.45,.33,-1],cover:.55})
let dome=new T.Mesh(new T.SphereGeometry(160,32,20),sky);dome.renderOrder=-999;scene.add(dome)
let ground=new T.Mesh(new T.PlaneGeometry(230,230),new T.MeshStandardMaterial({map:groundTex('#968356',['#43392f','#bba067','#7a793d'],43,17)}))
ground.rotation.x=-PI/2;ground.receiveShadow=true;scene.add(ground)
let grass=makeGrass({n:95000,seed:55,place:r=>[(r()-.5)*36,(r()-.69)*34],h:[.06,.32],w:[.009,.032],dry:.63,hue:[.10,.19],shadow:false,tuft:[3,.1]})
let old=grass.material.onBeforeCompile,wind={value:0},travel={value:0}
grass.material.onBeforeCompile=function(a,b){old.call(this,a,b);a.uniforms.clock=wind;a.uniforms.travel=travel;a.vertexShader='uniform float clock, travel;\n'+a.vertexShader.replace('#include <project_vertex>','transformed+=inverse(mat3(instanceMatrix))*vec3(0.,0.,mod(instanceMatrix[3].z+travel+23.,34.)-23.-instanceMatrix[3].z);transformed.x+=position.y*.23*sin(clock+instanceMatrix[3].x*1.7+instanceMatrix[3].z);\n#include <project_vertex>')}
scene.add(grass)
let terrain=makeTerrain(196,240,(x,z)=>Math.max(0,Math.hypot(x,z)-20)*(.07+.44*fbm2(x*.09,z*.09,5))-1,(x,z,y)=>new T.Color(y>13+2*sin(x)?0xfff8ef:y>6?0x615875:0x646446))
scene.add(new T.Mesh(terrain,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide})))
function arrow(p){
 let a=group(p);C(a,0x84472c,0,0,0,.026,.026,1.62);C(a,0x303447,0,-.89,0,.087,0,.21)
 for(let i=0;i<3;i++){let f=group(a);f.rotation.y=i*2.094;B(f,0xd0281f,.061,.639,0,.099,.31,.024,.05).rotation.z=-.23}
 for(let y of [.44,.8])C(a,gold,0,y,0,.034,.034,.055)
 return a
}
function man(n){
 let r=rig(scene,n?{other:true,hat:true,sleeve:0x63514d,trim:0xba8144,dress({head:h,body:p,cloth:q}){
 h.scale.set(.79,1,.91);E(h,ink,0,.48,-.04,1.065,.62,1.03)
 C(h,n==1?0x893629:0x52444a,0,.38,0,1.026,1.055,.16)
 for(let i=0;i<9;i++)E(h,ink,.76+.085*sin(i*3),-.29-i*.2,-.55,.181-i*.008,.18,.16)
 C(h,gold,.75,-1.82,-.55,.12,.12,.12)
 C(p,[0,0x70615b,0x743c32,0x435268,0x706635][n],0,.43,0,.34,.45,.87,.83,.06);C(q,0x483939,0,0,0,.41,.53,.42)
 C(p,ink,0,.18,0,.48,.48,.14,.85);B(p,gold,0,.18,.415,.16,.11,.05)
 B(p,0x442622,0,.53,.335,.116,.84,.052).rotation.z=.76
 if(n==1){let tube=group(p,-.64,.52,-.4);tube.rotation.z=.38;C(tube,0x613321,0,0,0,.21,.17,1.62);for(let i=-1;i<=1;i++)arrow(tube).position.set(i*.132,.62+i*.127,0)}
 else {E(h,0x483536,0,-.67,0,1,.54,.88);E(h,0x554847,0,.76,0,1.12,.52,1.12)}
 }}:khan)
 r.pose=animate(r);r.root.traverse(o=>{if(o.isMesh)o.castShadow=true})
 return r
}
let K=man(0),J=man(1),line=[man(2),man(3),man(4)],A=arrow(scene),bow=group(scene)
for(let i=0;i<16;i++){let pt=i=>v(.38*cos(i*PI/16-PI/2),i*.136-1.09,0);join(rod(bow,0x652e1c,.046),pt(i),pt(i+1))}
C(bow,0xe9d5a9,0,0,0,.008,.008,2.18)
let armour=group(J.body)
for(let i=-2;i<=2;i++)for(let j=0;j<4;j++)B(armour,0x354858,i*.141,.28+.13*j,.395-.028*i*i,.132,.122,.045,.05)
let army=group(scene),ob=new T.Object3D,N=1100,parts=[]
for(let [x,y,z,w,h,d,c,rot=0] of [[0,1.31,0,.48,.58,1.26,0x73432a],[0,1.97,.91,.32,.86,.39,0x815131,.55],[0,2.55,1.51,.3,.29,.62,0x643823,.49],[0,2.28,0,.47,.77,.44,0x314156],[0,3.2,.1,.51,.56,.52,0xc79974],[0,3.54,.1,.57,.32,.59,0x392937],[.48,3,.1,.04,2.52,.04,0x301f25],...[-1,1].flatMap(i=>[-1,1].map(j=>[i*.23,.69,j*.81,.119,.78,.14,0x40252a]))]){
 let m=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshStandardMaterial({color:c}),N);m.frustumCulled=false;army.add(m);parts.push({m,x,y,z,w,h,d,rot})
 for(let i=0;i<N;i++)m.setColorAt(i,new T.Color().setScalar(.42+rand()*1.28))
}
function crowd(t,side){
 for(let i=0;i<N;i++){
 let X=(i%21-10)*2.65+sin(i),Z=-6-((Math.floor(i/21)*4.65-t*(6+sin(i))+600)%120),p=t*10+7*i
 for(let {m,x,y,z,w,h,d,rot} of parts){
 let a=y<1?sin(p+2*z+6*x)*.57:rot
 ob.position.set(X+x,y+.074*sin(p*2),Z+z);ob.scale.set(w,h,d);ob.rotation.x=a;ob.updateMatrix();m.setMatrixAt(i,ob.matrix)
 }}
 army.rotation.y=side?1.18:0;for(let {m} of parts)m.instanceMatrix.needsUpdate=true
}
let cv=document.createElement('canvas');cv.width=1080;cv.height=1920;let ctx=cv.getContext('2d')
function label(str,y,size,col='white',width=855,stroke=16){
 ctx.font='900 '+size+'px Arial';ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=stroke;ctx.strokeStyle='#1C1A16';ctx.shadowColor='#0007';ctx.shadowBlur=14;ctx.shadowOffsetY=9;ctx.strokeText(str,540,y,width);ctx.shadowColor='transparent';ctx.fillStyle=col;ctx.fillText(str,540,y,width)
}
function shot(x,y,z,X,Y,Z){cam.position.set(x,y,z);cam.lookAt(X,Y,Z)}
function pose(r,x,z,a,m,act='idle',u=0){
 r.root.visible=true;r.root.position.set(x,0,z);r.root.rotation.set(0,0,0);r.pose(act,u,a,m)
}
function held(r,i){return r.limbs[i].palm.getWorldPosition(v())}


const times=[0,3.5,7,10.5,14,17,21,25,29,33,37,41,45,49,52.5,56.5]
const cards=[
['FUTURE EMPEROR','A PRISONER','What if you were','Genghis *Khan?'],
['AGE','9','Your father','is *poisoned.'],
['AGE','9','Your own clan','*abandons you.'],
['FOOD','ROOTS & FISH','You dig for food','to stay *alive.'],
['TEENAGER','CAPTURED','Rivals lock you in','a wooden *collar.'],
['GUARDS','1','You hit the guard','with it and *run.'],
['YOUR WIFE','KIDNAPPED','So you come back','with an *army.'],
['AN ARCHER','SHOOTS YOUR HORSE','You make him','a *general.'],
['1206','RULER OF THE STEPPE','You rule as','Genghis *Khan.'],
['1215','ZHONGDU','You take the city','now called *Beijing.'],
['THE SHAH','KILLS YOUR ENVOY','Big *mistake.',''],
['WHAT HAPPENS','NEXT?','Comment *HISTORY and','I’ll send you his full story.'],
['HIS EMPIRE','GONE','Cities fall.','*Countless people die.'],
['1227','AGE ~65','You die. Nobody','knows exactly *how.'],
['YOUR GRAVE','STILL MISSING','Nearly 800 years later,','they’re still *looking.']]
let stage=Array.from({length:15},()=>group(scene)),wood=0x663821,red=0xa43524,cream=0xffe6ae,blue=0x1e5266
function segment(p,c,a,b,r){return join(rod(p,c,r),v(...a),v(...b))}
function simple(age){
 let actor=rig(scene,{hat:false,sleeve:age==0?0x9a482f:blue,trim:gold,dress({head:h,body:p,cloth:q,poly}){
 let col=age==0?0xa64a2c:blue
 C(p,col,0,.4,0,.34,.45,.86,.83,.05);C(q,col,0,0,0,.42,.53,.42,.85,.05)
 C(p,age?red:wood,0,.17,0,.47,.47,.14,.86);B(p,gold,0,.18,.41,.13,.09,.03)
 B(p,cream,-.07,.58,.31,.05,.65,.045).rotation.z=-.66
 if(age==0)h.scale.setScalar(1.11)
 if(age==2)for(let i of [-1,1])poly(h,ink,[[0,-.415],[.17*i,-.41],[.31*i,-.55],[.13*i,-.46],[0,-.445]],.78,.13)
 }})
 actor.pose=animate(actor);actor.root.scale.setScalar([.64,.86,1][age]);return actor
}
let kid=simple(0),boy=simple(1),youth=simple(2),oldK=man(0),shade=man(0),wife=simple(1)
for(let o of oldK.head.children)if(o.material&&[0x392329,0x603936].includes(o.material.color.getHex()))o.material.color.setHex(0xfff5dc)
let cap=group(K.head)
for(let o of [...K.head.children])if(o!==cap&&o.position.y>.76&&o.material&&!o.material.map)cap.add(o)
let shMat=new T.MeshBasicMaterial({color:0x211c31,fog:false})
shade.root.traverse(o=>{if(o.isMesh)o.material=shMat})
let collar=group(boy.body,0,.73,0),sides=[]
for(let j of [-1,1]){
 let part=group(collar);sides.push(part)
 B(part,0x94552c,0,0,0,2.95,.28,.59,.034)
 for(let i of [-1,1]){
 B(part,0x343139,i*1.16,0,0,.19,.319,.615)
 E(part,gold,i*1.16,0,.31,.048)
 }
 for(let i=0;i<18;i++)B(part,i%2?0x643619:0xb97543,rand()*2.5-1.25,rand()*.23-.115,.296,.12+rand()*.46,.007,.008)
}
let ridge=group(scene)
E(ridge,shMat,0,-2.62,-13,19,3.6,6)
let pool=stage[5],water=B(pool,new T.MeshPhongMaterial({color:0x235773,specular:0x9cbfee,shininess:22}),0,0,0,45,.1,45)
let waves=[]
for(let i=0;i<75;i++)waves.push(E(pool,i%3?0x507896:0x95bfd0,(rand()-.5)*12,0,rand()*8-4,.07+rand()*.47,.012,.021))
let staff=[]
function flag(p,x,z,c,h=6){
 let a=group(p,x,0,z);C(a,wood,0,h/2,0,.055,.071,h);E(a,gold,0,h,0,.114)
 let cloth=group(a,0,h-.25,0)
 B(cloth,c,.54,-1,0,1.08,2,.044)
 for(let i=0;i<6;i++)B(cloth,c,i*.18+.09,-2.16,0,.118,.41,.045)
 E(cloth,gold,.54,-.74,.043,.31,.31,.035)
 B(cloth,gold,.54,-1.37,.043,.07,.8,.046)
 staff.push([cloth,x])
}
for(let j of [8,9,11])for(let i=0;i<28;i++)flag(stage[j],(i%2?1:-1)*(2.2+rand()*12),-2-rand()*18,j==8?0xfffbde:j==9?red:blue,4+rand()*5)
let platform=stage[8]
for(let i=0;i<3;i++)C(platform,i==2?red:wood,0,-.47+i*.18,0,3.8-.51*i,3.8-.51*i,.2)
let prints=[]
for(let i=0;i<22;i++)prints.push(E(stage[14],0x34282b,.42*(i%2?1:-1)+.46*sin(i),.021,3-i*.71,.18,.034,.23))
let fires=[]
function fire(p,x,y,z,size){
 let f=group(p,x,y,z);f.scale.setScalar(size)
 let lights=[]
 for(let i=0;i<10;i++){
 let m=new T.MeshBasicMaterial({color:i%2?0xff8a26:0xffeab3})
 lights.push(E(f,m,rand()*.56-.28,.26,rand()*.45-.23,.113,.39,.136))
 }
 let l=new T.PointLight(0xff8730,15,12);f.add(l);l.position.y=.85;fires.push({f,l,lights,size})
 return f
}
for(let j of [4,5])for(let i of [-1,1])for(let k=0;k<5;k++){
 let x=i*(1.9+k*1.03),z=-1.9-k*1.55
 C(stage[j],wood,x,1.45,z,.069,.083,2.9);C(stage[j],ink,x,2.8,z,.21,.115,.39);fire(stage[j],x,2.97,z,.68)
}
let gers=[]
function ger(p,x,z,size){
 let a=group(p,x,0,z);a.scale.setScalar(size)
 C(a,cream,0,1.23,0,2.9,3,2.46);C(a,0xe6bf8c,0,3,0,.62,3.06,1.15)
 for(let y of [.23,1.94,2.33])C(a,red,0,y,0,3.01,3.01,.095)
 B(a,wood,0,1,3,1.28,2,.11);B(a,red,0,1,3.07,1.02,1.8,.05)
}
for(let i=0;i<20;i++)ger(stage[2],(rand()-.5)*49,-9-rand()*21,.85+rand()*.49)
let wagons=[]
for(let i=0;i<6;i++){
 let a=group(stage[2]);wagons.push(a)
 B(a,wood,0,1,0,2.37,.4,3.02)
 E(a,0xebd2a4,0,1.57,0,1.22,1.21,1.52)
 for(let j of [-1,1]){
 let wheel=group(a,j*1.25,.78,0)
 for(let k=0;k<12;k++){
 let angle=k*PI/6
 segment(wheel,wood,[0,0,0],[0,.78*cos(angle),.78*sin(angle)],.044)
 segment(wheel,ink,[0,.78*cos(angle),.78*sin(angle)],[0,.78*cos(angle+PI/6),.78*sin(angle+PI/6)],.08)
 }
 }
}
let snow=stage[3],animal=group(snow)
B(snow,0xe4f3fa,0,-.06,0,105,.13,105).receiveShadow=true
for(let i=0;i<75;i++)E(snow,0xe2eff5,rand()*28-14,0,rand()*14-14,1+rand()*2,rand()*.48,1.24)
E(snow,wood,1.02,.04,.4,.47,.05,.38)
E(animal,wood,0,.24,0,.28,.49,.25);E(animal,0xb37445,0,.65,0,.34,.32,.32)
for(let i of [-1,1]){E(animal,wood,i*.24,.89,0,.105);E(animal,ink,i*.14,.69,.261,.052)}
E(animal,cream,0,.52,.256,.19,.121,.11);E(animal,ink,0,.58,.357,.06)
let root=group(kid.limbs[1].palm)
C(root,0xc58245,0,-.13,0,.081,.013,.32);for(let i of [-1,1])E(root,0x5c832a,.048*i,.085,0,.052,.13,.027).rotation.z=-i*.5

let cup=group(stage[1]),letter=group(stage[10])
C(cup,0xbd7c2d,0,0,0,.209,.154,.4);C(cup,ink,0,.201,0,.178,.177,.012)
for(let y of [-.16,.14])C(cup,gold,0,y,0,.215,.215,.03)
B(letter,cream,0,0,0,.8,1.05,.037);E(letter,red,0,-.23,.035,.15,.15,.04)
for(let i=0;i<5;i++)B(letter,wood,0,.09+i*.07,.021,.54,.016,.01)
for(let j of [1,10,13]){
 let p=stage[j],hall=j==10
 B(p,wood,0,6.13,0,19,.14,18);B(p,hall?0x493850:0x45231c,0,0,0,26,.046,27).receiveShadow=true
 for(let k=0;k<5;k++)B(p,[red,gold,ink,0xba7134,0x76262a][k],0,.028+k*.003,0,5.3-k*.22,.004,12-k*.22)
 for(let i=0;i<19;i++)for(let d of [-1,1])B(p,0xe39c51,d*1.97,.047,i*.59-5,.24,.009,.24).rotation.y=.785
 for(let i=-9;i<=9;i++){
 let a=i*.198,x=6*sin(a),z=-6*cos(a),wall=group(p,x,0,z);wall.rotation.y=-a
 B(wall,hall?0x234454:0x966147,0,3,-.25,1.35,7,.28)
 for(let d of [-1,1])for(let n=0;n<6;n++)B(wall,wood,0,.55+n,.03,.058,1.78,.07).rotation.z=d*.75
 C(wall,hall?0xa56c29:wood,.59,3,0,.079,.084,6)
 for(let y of [.36,3.8,4.24])B(wall,red,0,y,.07,1.41,.2,.08)
 if(i%3==0){B(wall,hall?0x932724:0x762839,0,2.63,.19,1.13,2.84,.058)
 for(let n=0;n<3;n++)B(wall,gold,0,1.8+n*.77,.23,.49,.49,.03).rotation.z=PI/4}
 }
 if(hall)for(let i of [-1,1])for(let k=0;k<3;k++){
 C(p,0x184158,2.68*i,3,-2*k,.34,.47,6)
 for(let y of [.33,.68,4.36])C(p,gold,2.68*i,y,-2*k,.48,.48,.18)
 fire(p,1.91*i,1.74,-2*k,.55);C(p,wood,1.91*i,.85,-2*k,.087,.16,1.73)
 }else{
 let x=j==1?-1.26:1.55
 for(let i=0;i<7;i++)E(p,wood,x,.13,.36,.15,.13,.62).rotation.y=i*.91
 fire(p,x,.27,.39,1.22)
 }
}
function building(p,x,z,w,h,china){
 let a=group(p,x,0,z),brick=china?0x625d56:0xb76a41
 B(a,brick,0,h/2,0,w,h,w*.66)
 for(let i=0;i<6;i++)B(a,brick,w*(i/6-.42),h+.22,w*.31,w*.1,.59,.29)
 for(let i of [-1,0,1]){B(a,ink,i*w*.29,h*.68,w*.333,w*.084,.84,.05);E(a,ink,i*w*.29,h*.68+.41,w*.333,w*.042,.19,.038)}
 if(china){
 B(a,red,0,h+.94,0,w*.87,1.87,w*.66)
 for(let i=-3;i<=3;i++)B(a,wood,i*w*.129,h+.94,w*.346,.117,2,.141)
 for(let i of [-1,1])B(a,0x293841,0,h+2.35,i*w*.22,w*1.23,.21,w*.58).rotation.x=i*.44
 for(let i of [-1,1])E(a,red,i*w*.45,h+1.54,w*.39,.3,.49,.3)
 }else if(rand()>.33)E(a,0x247076,0,h,0,w*.42,w*.43,w*.34)
}
let wall=stage[9]
for(let i of [-1,1]){
 B(wall,0x827264,10.8*i,3.5,-11,17,7,2)
 for(let k=0;k<26;k++)B(wall,0x827264,i*(2.5+k*.64),7.27,-10.26,.41,.72,.44)
 for(let k=0;k<14;k++)B(wall,0x635654,10.8*i,k*.5,-9.98,17,.039,.08)
 building(wall,i*6,-10,5.3,8,true)
 let door=group(wall,2.32*i,0,-9.82);gers.push(door)
 B(door,red,-1.16*i,2.82,0,2.32,5.64,.26)
 for(let n=0;n<6;n++)for(let m=0;m<3;m++)E(door,gold,-i*(.43+.71*m),.69+.86*n,.16,.07)
}
building(wall,0,-13,7.8,6,true)
B(wall,ink,0,2.8,-10.35,4.61,5.6,.15)
let ruins=stage[12]
for(let i of [-1,1])for(let n=0;n<13;n++)building(ruins,i*(5.2+rand()*2),-4.3*n,4+rand()*1.7,3+rand()*6,false)
for(let i=0;i<82;i++)B(ruins,0x964628,rand()*13-6.5,.12,-rand()*25,.49,.37,.45).rotation.y=rand()*6
for(let d of [-1,1]){
 let x=2.8*d
 C(ruins,0xb2623e,x,6.6,-32,.75,1.36,13.2)
 for(let y of [8,11.8,12.5])C(ruins,0x266065,x,y,-32,1.24,1.15,.42)
 E(ruins,0x276d69,x,13.33,-32,.92,1.53,.92)
}
B(ruins,0xcd925c,0,-.04,0,140,.19,140).receiveShadow=true
let particles=[]
for(let i=0;i<290;i++)particles.push([rand(),rand(),rand(),rand()])
let hood=group(wife.head)
E(hood,0x9c2026,0,.65,0,1.05,.57,1.03)
C(hood,gold,0,.51,0,1.04,1.04,.09)
for(let i of [-1,1])for(let j=0;j<7;j++)E(hood,ink,i*.826,-.21-j*.21,.19,.145,.16,.124)
let actors=[kid,boy,youth,K,oldK,shade,J,wife,...line]
for(let i of [-1,1]){
 for(let j=0;j<4;j++)E(oldK.head,0xe8e4de,i*(.88+.02*j),.34-.18*j,.39,.11,.21,.08)
 E(oldK.head,0xfff6e4,.19*i,-.445,.865,.21,.055,.062).rotation.z=-i*.22
}
for(let r of actors)r.root.traverse(o=>{if(o.isMesh)o.castShadow=true})
let tones=[
[0x384766,0xffac76,0xe59768,2,1.7],[0x261730,0x864533,0xffab5f,.5,1.1],
[0x54637b,0xc0caca,0xe4eeff,1.23,1.79],[0x6989b8,0xf5f8ff,0xd1e8ff,2,2.09],
[0x090d24,0x3c3453,0x798de4,.59,1.09],[0x09193e,0x395b83,0x9baeff,1.6,1.26],
[0x1d1b51,0xd57968,0xff9268,2,1.4],[0x435873,0xc5c8cb,0xe6e5ec,2,1.7],
[0x256882,0xffb33e,0xffbd66,3.1,2.1],[0x526d7f,0xf3cb98,0xffdc99,2.7,1.66],
[0x382848,0x946454,0xffae63,1.33,1.26],[0x1c4866,0xe4c68c,0xf1dbb5,2,2],
[0x552738,0xff7134,0xff8e47,3,1.52],[0x241527,0x754836,0xda8058,.27,.85],
[0x36435b,0xffa662,0xf1996d,1.93,1.6]]
function tone(n,d){
 let [zen,hor,col,I,F]=tones[n]
 let z=new T.Color(zen),h=new T.Color(hor)
 sky.uniforms.uZen.value.copy(v(z.r,z.g,z.b));sky.uniforms.uHor.value.copy(v(h.r,h.g,h.b))
 sky.uniforms.uBelly.value.copy(v(h.r*.48,h.g*.55,h.b*.72))
 sky.uniforms.uSun.value.set(-.32+n*.036,.23,-1).normalize()
 scene.fog.color.copy(h).lerp(z,.32);scene.fog.density=n==12?.018:n==8?.014:.023
 sun.color.set(col);sun.intensity=I;sun.position.set(n%2?7:-6,4+n%4,-8)
 fill.intensity=F;fill.color.set(n==5?0x83aaff:n==1||n==13?0xffba87:0xe6f1ff)
 if(n==13)fill.intensity*=1-.81*s((d-2)/1.33)
}
function view(x,y,h,a=.0,el=0,z=0){
 let D=h/ .7677
 shot(x+D*sin(a)*cos(el),y+D*sin(el),z+D*cos(a)*cos(el),x,y,z)
}
function ride(r,x,z,a,m,t){
 pose(r,x,z,a,m,'ride',t*1.62);campaign(r,'gallop',t*1.62)
}

// Architectural details and secondary movement
let stream=group(pool),moon=E(stage[6],new T.MeshBasicMaterial({color:0xffe6c3,fog:false}),-7,13,-41,2.1)
for(let i=0;i<20;i++){
 let g=group(stream,rand()*17-8,0,-1-rand()*6)
 for(let j=0;j<4;j++)segment(g,0x89734e,[.05*j,1.9,0],[.03*j,2.26+rand()*1.23,.12*rand()],.021)
}
let rings=[]
for(let j=0;j<3;j++){
 let a=new T.Mesh(new T.RingGeometry(.983,1,80),new T.MeshBasicMaterial({color:0x90d6f5,transparent:true,side:T.DoubleSide}))
 stream.add(a);a.rotation.x=-PI/2;rings.push(a)
}
for(let j of [1,13]){
 let p=stage[j]
 for(let i=0;i<11;i++){
 let a=-1.52+i*.304
 segment(p,wood,[5.86*sin(a),4.37,-5.86*cos(a)],[0,6,0],.106)
 }
 for(let i=0;i<6;i++){
 let a=group(p,-3+i*1.16,0,-3.45-rand())
 E(a,0x5c3122,0,.4,0,.43,.48,.43)
 C(a,0xba7c42,0,.84,0,.23,.18,.18)
 }
}
for(let i=0;i<17;i++){
 let j=i%2?1:-1
 let g=group(ruins,j*(2.76+rand()),0,-i*1.44)
 B(g,wood,0,1.18,0,.12,2.5,.12).rotation.z=j*.32
 let cloth=B(g,i%2?0xa64b28:0x764034,0,2.43,0,1.92,.09,1.48)
 cloth.rotation.z=j*.29
}
for(let i=0;i<130;i++){
 let g=group(ruins,(rand()-.5)*8,.126,-rand()*36)
 let o=B(g,[0x994532,0x904727,0x653123][i%3],0,0,0,.19+rand()*.45,.09+rand()*.37,.24)
 o.rotation.set(rand()*.6,rand()*6,.23)
}
for(let i of [-1,1]){
 for(let j=0;j<23;j++){
 let x=i*(2.43+j*.55)
 for(let y=0;y<7;y++)B(wall,0x594d46,x+(y%2)*.24,y+.28,-9.95,.016,.54,.04)
 }
 for(let j=0;j<4;j++){
 let g=group(stage[10],i*(1.72+j*.34),0,-2.36-j*1.03)
 C(g,gold,0,1.33,0,.05,.083,2.6);E(g,0xa3341d,0,2.6,0,.25,.44,.25)
 }
}
let dunes=group(ruins)
for(let i=0;i<15;i++)E(dunes,0xac5834,rand()*31-15,0,-38-rand()*13,8,2+rand()*4,5)
for(let j of [2,3,5,6,14]){
 let g=group(stage[j])
 for(let i=0;i<75;i++){
 let a=(rand()-.5)*44,z=-13-rand()*15
 E(g,j==3?0xd4e5e9:0x665b49,a,-.24,z,rand()*1.42,.25+rand()*.85,rand()*.84)
 }
}
let dustTexture=document.createElement('canvas');dustTexture.width=dustTexture.height=256
let dc=dustTexture.getContext('2d')
for(let i=0;i<14000;i++){
 dc.fillStyle=rand()>.5?'#38201119':'#fff1c21c';dc.fillRect(rand()*256,rand()*256,rand()*3,rand()*1.75)
}
let pat=ctx.createPattern(dustTexture,'repeat')
function details(n,t,d,second){
 stream.visible=n==5&&second
 rings.forEach((o,j)=>{let k=(j/3+.57*t)%1;o.scale.setScalar(.91+.76*k);o.position.y=water.position.y+.061;o.material.opacity=.57*(1-k)})
 moon.visible=second
 if(n==6&&second)moon.position.set(-4-41*sin(.67-.43*(d-2)),9,-41*cos(.67-.43*(d-2)))
}

window.frame=(i,test)=>{
let t=Math.max(0,i/30),n=times.findLastIndex(b=>b<=t),d=t-times[n],u=d/(times[n+1]-times[n]),second=d>=([2,1.5,2,2,1.5,2.5,2,2,2,2,2,2,2,2,2][n])
stage.forEach((g,j)=>g.visible=j==n)
actors.forEach(r=>{r.root.visible=false;r.pr.horse.position.set(0,0,0);r.pr.horse.rotation.set(0,0,0)})
youth.root.add(youth.pr.horse)
A.visible=bow.visible=army.visible=armour.visible=false;collar.visible=true
grass.visible=![1,3,10,12,13].includes(n);wind.value=2*t;travel.value=0;ground.material.map.offset.y=0
sky.uniforms.uOff.value.x=t*.012;tone(n,d)
K.head.visible=true;cap.position.y=0;root.visible=n==3
sides.forEach((p,k)=>p.position.z=(k?1:-1)*.31)
for(let [f,x] of staff)f.rotation.y=.57*sin(t*4+x)
for(let {f,l,lights,size} of fires){
 let power=n==13?1-s((d-1.6)/1.52):1
 f.scale.setScalar(size*power);l.intensity=power*(13+2*sin(17*t)+sin(27*t))
 lights.forEach((o,j)=>{o.scale.y=.35+.17*sin(t*9+j*14);o.position.y=o.scale.y*.78})
}
ridge.visible=n==0||n==14&&second
if(n==0||n==14&&second){
 ride(shade,1.43,-13,1.39,2,.07+.013*sin(t*3))
 shade.root.position.y=.94;shade.root.scale.setScalar(.94)
}
if(n==0){
 pose(boy,-.391,0,.12,3,'idle',d*.42);boy.head.rotation.y=-.12+.32*s(d-1.32);boy.head.rotation.x=-.19*s(d-1.6)
 if(second)view(0,2.09,6.56-.34*(d-2),-.036,.018)
 else view(0,2.99,5.69-.25*u,-.011,.019)
}
if(n==1){
 pose(kid,.33,0,-.28,4,'idle',t*.31);kid.head.rotation.x=.46*s(d*1.6)
 let k=s(d/1.76)
 cup.position.set(-1.28+1.4*k,.22+1.31*(1-cl(d/.73)**2)+.18*Math.abs(sin(12*d))*cl(1.36-d),1.01-.55*k)
 cup.rotation.set(1.57*s(d*2),0,-k*7)
 if(!second)view(cup.position.x,.49+cup.position.y*.67,2.86,.22,.11,.73)
 else view(.06,1.31,4.28-.35*u,-.26,.04)
}
if(n==2){
 let k=Math.min(d,2.46)
 pose(kid,0,2.42-k*1.433,PI,d>2.46?6:3,d>2.46?'idle':'run',k/.348)
 wagons.forEach((a,i)=>{a.rotation.y=-.71;a.position.set((i%2?1:-1)*(1.69+i*.41),0,-2.14-i*2.7-d*2.27);a.children.slice(2).forEach(w=>w.rotation.x=-t*2.9)})
 if(!second)view(-.14,1.54,8.52,.23+u*.57,.21,kid.root.position.z)
 else{kid.root.rotation.y=PI+.53;view(0,1.29,4.42-.27*u,PI+.78,.04,kid.root.position.z);kid.head.rotation.x=.33*s(d-2.37)}
}
if(n==3){
 pose(kid,-.61,0,.72,second?7:9,'idle',t)
 campaign(kid,'pickup',cl(d/1.61));kid.head.rotation.x=.46-.16*s(d-1.6);kid.head.rotation.y=.38*s(d-1.5)
 animal.position.set(1.02,-1.13+1.34*s((d-.77)*2.22)*(1-s((d-2.91)*4)),.4);animal.rotation.y=-1.05
 if(!second)view(.06,1.04,5.47,.11,.17)
 else view(.075,1.13,5.63,-.06,.07,.17)
}
if(n==4){
 pose(boy,0,0,-.19,second?4:3,'idle',t*.33)
 sides.forEach((p,j)=>p.position.z=(j?1:-1)*(.31+1.78*(1-s((d-.76)*1.78))))
 boy.head.rotation.z=.12*sin(30*d)*cl(2-d)
 if(!second)view(0,1.62,5.88,.8-.6*u,.48)
 else view(.04,2.12,4.48-.36*u,-.19,0)
}
if(n==5){
 let guard=line[0],strike=s((d-.26)*2.65),fall=s((d-.64)*1.85)
 if(d<2.5){
 water.visible=false;waves.forEach(o=>o.visible=false)
 pose(boy,-.81,Math.max(0,d-1.03)*6.46,1.71-2.13*strike+.42*s(d-1),9,d>1?'run':'idle',d/.348)
 pose(guard,.99+.64*fall,.03,-.94,fall?4:0)
 guard.root.rotation.z=-1.32*fall;guard.root.position.y=.56*fall-.66*(1-fall)
 if(d<1)view(.04,1.88,7.88,.39-.58*d,.06)
 else view(-.81,1.68,6.95,-.91+.49*(d-1),.015,boy.root.position.z)
 }else{
 pose(boy,0,0,.01,3,'idle',t*.52)
 water.visible=true;waves.forEach(o=>o.visible=true);water.position.y=1.99+.047*sin(5*t)
 waves.forEach((o,j)=>{o.position.y=water.position.y+.053;o.scale.x=.22+.14*sin(t*3+j)})
 boy.head.rotation.y=.33*sin(t*4)
 view(0,2.34,3.41-.34*(d-2.5),-.09,.05)
 }
}
if(n==6){
 if(!second){
 pose(wife,0,d*1.91,-.52,3,'run',t/.45);wife.head.rotation.y=.96
 for(let j of [-1,1])pose(line[j+1],j*1.78,d*1.91+.18,-.11,5,'run',t/.44+j*.1)
 view(0,2,8.28,.33,.06,d*1.91)
 }else{
 tone(5,d);ride(youth,0,0,.04,9,t);army.visible=true;crowd(t,false)
 view(0,3.21,12.36-(d-2)*.77,.67-.43*(d-2),.069)
 }
}
if(n==7){
 if(!second){
 let f=cl(d/1.67)
 pose(youth,0,0,.13,4,'startle',.39);scene.add(youth.pr.horse);campaign(youth,'fall',f)
 youth.pr.horse.rotation.set(.24+.53*s(d),1.04,1.26*s(f),"YXZ");youth.pr.horse.position.set(-.28-.9*s(d),.1+.26*s(d),-.86)
 A.visible=true;A.rotation.set(.1,.2,-1.47);A.position.set(.9+d*12,3.86-d,1.7)
 if(d<1)view(.46,4.62-d*d*1.81,10.25,.04)
 else view(2.4,2.77-1.41*s((d-1)*2.47),7.14,-.18,.03)
 }else{
 ride(youth,-1.46,0,0,2,t);ride(J,1.46,0,0,2,t+.28);armour.visible=true
 youth.head.rotation.y=.4;J.head.rotation.y=-.36
 army.visible=true;crowd(t,false);view(0,3.27,11.44,.55-.34*(d-2),0)
 }
}
if(n==8){
 let k=s((d-.27)/1.47)
 pose(K,0,0,-.11,second?2:9,'idle',t*.43)
 cap.position.y=.45*(1-k);K.head.rotation.x=.25-.44*s((d-1.35)/1.2)
 K.head.rotation.y=.27*sin(d*1.46)
 for(let l of K.limbs){
 let k=1-s((d-1.26)/.71),H=l.palm.position,J=l.elbow.position
 H.lerp(v(l.i*.968,2.28+.28*(1-s(d)),.35),k);J.lerp(v(l.i*1.04,1.27,.12),k)
 join(l.upper,v(.348*l.i,.657,0),J);join(l.lower,J,H);join(l.cuff,J.clone().lerp(H,.78),H)
 }
 army.visible=true;crowd(.8,false)
 if(!second)view(0,2.45,7.88-1.37*k,.29-.18*d,-.06)
 else view(0,2.05,9.24+(d-2)*1.6,-.62+.54*(d-2),.04+.15*(d-2))
}
if(n==9){
 for(let [j,r] of [[-1,line[0]],[1,line[1]]])ride(r,j*2.17,-2.14-2.27*d,PI,9,t+j*.22)
 gers.forEach((g,j)=>g.rotation.y=(j?1:-1)*1.38*s(d/2))
 if(!second){
 ride(K,0,0,PI,9,t);view(0,5.4,16.3-1.28*d,.21-.18*d,.12)
 }else{
 pose(K,0,-4,.42,2,'point',.41);view(0,2.61,7.64+.73*(d-2),-.41+.18*(d-2),-.14,-4)
 }
}
if(n==10){
 pose(K,0,0,-.18,5,'idle',t*.33)
 K.head.visible=second;K.head.rotation.x=.49-.53*s((d-1.67)/1.61);K.head.rotation.y=.18*s(d-1.85)
 let drop=s(d/1.4)
 letter.position.set(.67-.37*drop,1.31-1.22*drop,.26+.97*drop);letter.rotation.set(-1.56*drop,.37*drop,drop*.76)
 if(!second)view(.43,.36+.7*(1-drop),2.68,-.26,.28,1)
 else view(0,2.6,6.44-.5*(d-2),.06,.02)
}
if(n==11){
 let q=s(d/1.83)
 ride(K,0,0,.24,9,41+Math.max(0,d-1.57))
 K.body.position.x=-1.36*(1-q);K.body.position.y-=1.51*(1-q)
 for(let l of K.limbs)for(let o of [l.boot,l.knee,l.thigh,l.shin]){o.position.x-=1.36*(1-q);o.position.y-=1.31*(1-q)}
 army.visible=true;crowd(t,false)
 if(!second)view(-.76+.74*q,2.79,9.98,-.87,-.05)
 else view(.13,3.11,11+(d-2)*1.31,1.42-.51*(d-2),.041+.078*(d-2))
}
if(n==12){
 if(!second){ride(K,0,-d*3,PI,9,t);view(0,3.44,11.06,.19,.16,-d*3)}
 else view(0,3.16,9.3,-.08,-.13,-13-(d-2)*4)
}
if(n==13){
 pose(oldK,0,0,.25,second?11:6,'idle',t*.25)
 campaign(oldK,'kneel',s((d-.31)/1.84));oldK.body.rotation.x+=.14+.09*u;oldK.head.rotation.x=-.24+.24*u;oldK.head.rotation.z=-.34*u
 if(!second)view(.02,2,7.74,-.13,.14)
 else view(.28,1.52,6.44,.55,-.075,.85)
}
if(n==14){
 prints.forEach((o,j)=>o.position.y=.008-.083*s((d-.03*j)/1.85))
 grass.visible=second
 if(!second)view(0,.29,5.07,-.19,.71,1-2*d)
 else view(0,2.99,7.23-.77*(d-2),-.011,.019)
}
if(n==6&&second||n==7&&second||n==11&&second){
 travel.value=-9.2*(d-2);ground.material.map.offset.y=travel.value*17/230
}
details(n,t,d,second);R.render(scene,cam);ctx.drawImage(R.domElement,0,0)

function haze(x,y,r,col,a){
 let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+a+')');g.addColorStop(1,col+'0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
}
if([0,8,11,14,12].includes(n))haze(771,615,623,'rgba(255,182,76,',.35)
if([1,4,10,13].includes(n))haze(n==1?178:903,1200,612,'rgba(255,112,23,',n==13?.53*(1-s((d-1.6)/1.52)):.31)
particles.forEach(([a,b,c,e],j)=>{
 if(n==3){ctx.fillStyle='#ffffffbb';ctx.beginPath();ctx.arc((a*1080+77*t)%1080,(b*1920+189*t)%1920,1+3*c,0,7);ctx.fill()}
 if(j<45){
 let k=(a+t*.41)%1
 if(n==9||n==12)haze((j%2?862:18)+c*202+111*k,938-750*k,109+k*146,'rgba(47,37,48,',.096*sin(k*PI))
 if([2,6,7,11,12,14].includes(n))haze(b*1320-120+127*k,1505-267*k-136*e,54+231*k,'rgba(224,175,117,',.14*sin(k*PI))
 }
})
let grade=ctx.createRadialGradient(540,913,282,540,913,1196);grade.addColorStop(0,'#1d103000');grade.addColorStop(1,'#0e0924aa');ctx.fillStyle=grade;ctx.fillRect(0,0,1080,1920)
ctx.globalAlpha=.31;ctx.fillStyle=pat;ctx.fillRect(0,0,1080,1920);ctx.globalAlpha=1;if(i%3==0){
 if(!window.sil){window.sil=document.createElement("canvas");sil.width=270;sil.height=480}
 sil.getContext("2d").drawImage(cv,0,0,270,480)
}
if(test>=0){
 let [a,b,c,e]=cards[n]
 function row(str,y){
 let clean=str.replace('*',''),size=94
 ctx.font='900 '+size+'px Arial';size*=Math.min(1,856/ctx.measureText(clean).width)
 ctx.font='900 '+size+'px Arial'
 let x=540-ctx.measureText(clean).width/2
 ctx.textAlign='left';ctx.lineJoin='round';ctx.lineWidth=16;ctx.strokeStyle='#1C1A16';ctx.shadowColor='#0008';ctx.shadowBlur=12;ctx.shadowOffsetY=8;ctx.strokeText(clean,x,y);ctx.shadowColor='transparent'
 for(let w of str.split(' ')){ctx.fillStyle=w[0]=='*'?'#EE7A3E':'white';w=w.replace('*','');ctx.fillText(w,x,y);x+=ctx.measureText(w+' ').width}
 }
 if(n==0&&!second){
 label('WHAT IF YOU WERE',293,109,'white',892,22);label('GENGHIS KHAN?',439,139,'#EE7A3E',892,22)
 }else{
 ctx.save();if(n==1&&!second)ctx.translate(-251,0);label(a,222,58,'white',819,15);label(b,362,b.length>13?91:123,'#EE7A3E',864,19);ctx.restore()
 row(c,e?1388:1447);if(e)row(e,1491)
 }
}
return cv.toDataURL(i<0?'image/png':'image/jpeg',.95)
}




