import * as T from './three.module.js'
import {rig,group,E,B,C,join,rod,ink,gold} from './rig21.js'
import {animate,campaign} from './motion.js'
import khan from './khan.js'
import {skyMaterial,makeGrass,makeTerrain,fbm2,rng,groundTex} from '../QA/nature.mjs'
let scene=new T.Scene,cam=new T.PerspectiveCamera(42,9/16,.045,230),R=new T.WebGLRenderer({antialias:true}),gl=R.getContext()
console.log(gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL))
R.setSize(1080,1920);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
let {sin,cos,PI}=Math,v=(...a)=>new T.Vector3(...a),rand=rng(14),cl=x=>Math.min(1,Math.max(0,x)),s=x=>cl(x)**2*(3-2*cl(x))
let sun=new T.DirectionalLight(0xffdfaa,2.1),fill=new T.HemisphereLight(0xe4efff,0xa48ab4,1.8)
sun.position.set(-7,8,-9);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,far:40});sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.018
scene.add(sun,fill);scene.fog=new T.FogExp2(0xb4c4cb,.026)
let ground=new T.Mesh(new T.PlaneGeometry(230,230),new T.MeshStandardMaterial({map:groundTex('#968356',['#43392f','#bba067','#7a793d'],43,17)}))
ground.rotation.x=-PI/2;ground.receiveShadow=true;scene.add(ground)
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
function shot(x,y,z,X,Y,Z){cam.position.set(x,y,z);cam.lookAt(X,Y,Z)}
function pose(r,x,z,a,m,act='idle',u=0){
 r.root.visible=true;r.root.position.set(x,0,z);r.root.rotation.set(0,0,0);r.pose(act,u,a,m)
}
function held(r,i){return r.limbs[i].palm.getWorldPosition(v())}
let fires=[]
function fire(p,x,y,z,size){
 let f=group(p,x,y,z);f.scale.setScalar(size)
 let lights=[]
 for(let i=0;i<10;i++){
 let m=new T.MeshBasicMaterial({color:i%2?0xff8a26:0xffeab3})
 let x1=rand()*.56-.28,z1=rand()*.45-.23
 if(true){
 let geom=new T.ConeGeometry(1,1,10,9),pos=geom.attributes.position
 for(let k=0;k<pos.count;k++){
 let a=pos.getY(k)+.5
 pos.setX(k,pos.getX(k)*(.63+sin(PI*a)*.69)+a*a*.43)
 pos.setZ(k,pos.getZ(k)*(.63+sin(PI*a)*.69))
 }
 m.color.setHex([0xff7020,0xffb32a,0xffe994][i%3])
 let o=new T.Mesh(geom,m);o.position.set(x1,.22,z1);o.scale.set(.112,.48,.107);f.add(o);lights.push(o)
 }else lights.push(E(f,m,x1,.26,z1,.113,.39,.136))
 }
 let l=new T.PointLight(0xff8730,15,12);f.add(l);l.position.y=.85;fires.push({f,l,lights,size})
 return f
}
function view(x,y,h,a=.0,el=0,z=0){
 let D=h/ .7677
 shot(x+D*sin(a)*cos(el),y+D*sin(el),z+D*cos(a)*cos(el),x,y,z)
}
function ride(r,x,z,a,m,t){
 pose(r,x,z,a,m,'ride',t*1.62);campaign(r,'gallop',t*1.62)
}


import suit,{cap} from './vlad.js'
import mehmed from './mehmed.js'
const wood=0x613326,wine=0x8c1f32,stone=0x65576a,ivory=0xffe6c1
function actor(costume){
 let r=rig(scene,costume);r.pose=animate(r);r.root.traverse(o=>o.castShadow=true);return r
}
let [boy,bro,teen,V,M,old]=[suit(0),suit(0,0x865434),suit(1),suit(),mehmed,suit(3)].map(actor),men=[2,3,4,2,3,4].map(man)
boy.root.scale.setScalar(.68);bro.root.scale.setScalar(.49);teen.root.scale.setScalar(.84)
let sets=Array.from({length:17},()=>group(scene))
function bricks(p,z,c,w=7){
 for(let j=0;j<14;j++)for(let i=-w;i<=w;i++)B(p,new T.Color(c).multiplyScalar(.7+rand()*.45),i*1.36+(j%2)*.68,j*.69+.34,z,1.35,.68,.5+rand()*.07).receiveShadow=true
}
function hall(p,back=true){
 if(back)bricks(p,-4,stone)
 for(let j of [-1,1])for(let i=0;i<5;i++){
 let x=j*3.1,z=4-i*2.7
 B(p,stone,x*1.25,4,z,1,8,2.7)
 C(p,stone,x,4,z,.39,.5,8)
 for(let y of [.23,.61,4.7,5.1])C(p,y==.61?gold:stone,x,y,z,.61,.62,.27)
 B(p,wine,x*.93,4.1,z-.5,.91,4,.09)
 if(i==2){C(p,wood,j*2.15,2,z,.085,.085,2);C(p,gold,j*2.15,3,z,.29,.12,.43);fire(p,j*2.15,3.2,z,.86)}
 }
 B(p,wine,0,.013,0,3,.02,15).receiveShadow=true
 for(let j of [-1,1])B(p,gold,j*1.39,.026,0,.05,.01,15)
}
let H=sets[0];hall(H)
let shadow=group(H,1,0,-3.53),black=new T.MeshBasicMaterial({color:0x171326})
E(shadow,black,0,3,0,1.12,1.32,.08);C(shadow,black,0,1.1,0,.69,1.83,2.54,.06)
B(shadow,black,0,4,0,2.22,.81,.1)
for(let j of [-1,1])E(shadow,black,j*.37,2.57,.14,.53,.105,.05).rotation.z=-j*.4
E(shadow,new T.MeshBasicMaterial({color:0x493448}),.01,2.6,.096,.93,.58,.02)
function gates(p,z,c){
 return [-1,1].map(j=>{
 B(p,c,j*5,4,z,5,8,.95);B(p,c,0,7,z,5,3,.95)
 let g=group(p,j*2.5,0,z)
 for(let i=0;i<7;i++)B(g,i%2?wood:0x794634,-j*(i+.5)*.357,2.75,0,.35,5.5,.23)
 for(let y of [.45,2.5,5]){B(g,ink,-j*1.25,y,0,2.5,.19,.28);for(let i=0;i<6;i++)E(g,gold,-j*(i+.5)*.41,y,.16,.046)}
 return g})
}
function doors(pair,u){pair.forEach((g,i)=>g.rotation.y=(i?1:-1)*1.59*u)}
let gate=gates(sets[1],-3,0xd9975b),entry=gates(sets[5],-1,stone),banquet=gates(sets[6],-3,stone)
for(let j of [-1,1])for(let i=0;i<8;i++){
 let x=j*4,z=6-i*2
 C(sets[1],ivory,x,3,z,.32,.4,6);B(sets[1],0xcf7742,x,6,z,1.2,.7,2)
}
let marsh=sets[2]
for(let i=0;i<90;i++){
 let x=rand()*32-16,z=-3-rand()*20
 C(marsh,ink,x,4,z,.086,.34,9).rotation.z=rand()*.28
 for(let j of [-1,1])C(marsh,ink,x+j*.6,3+rand()*2,z,.01,.14,3).rotation.z=-j*.57
}
for(let i=0;i<17;i++)E(marsh,wine,-.56+i*.071,.058,1+sin(i)*.08,.12,.067,.78-rand()*.15)
let grave=sets[3],soil=group(grave)
for(let i=0;i<180;i++){let x=rand()*2-1,z=rand()*3-1.5;E(soil,rand()>.5?0x57382b:0x795742,x,.49-.27*x*x-.13*z*z,z,.25,.16,.22)}
let shovel=group(grave,.3,.43,0);B(shovel,0x798795,0,.23,0,.49,.59,.08);C(shovel,wood,0,1.29,0,.052,.059,1.74);B(shovel,wood,0,2.2,0,.51,.1,.11)
let throne=group(sets[4]);hall(sets[4]);B(throne,wine,0,2,-.91,2.62,4,.32)
B(throne,wood,0,.31,-.27,2.66,.56,1.48)
for(let j of [-1,1]){
 B(throne,gold,j*1.29,2,-.89,.16,4.4,.4);E(throne,gold,j*1.29,4.27,-.89,.23)
 B(throne,wood,j*1.16,.63,-.18,.27,1.23,1.58)
}
for(let i=-5;i<=5;i++)C(throne,gold,i*.217,4,-.91,.013,.21,1.44-.14*Math.abs(i))
let hat=group(sets[4]);cap(hat,{C,E,B,gold})
let feast=sets[6];hall(feast,false)
B(feast,wood,0,1,3,1.92,.17,6)
for(let i=0;i<6;i++){let x=i%2?.62:-.62,z=1+Math.floor(i/2)*1.75;C(feast,ivory,x,1.11,z,.28,.22,.07);E(feast,i%2?wine:0xe9a24b,x,1.24,z,.19,.12,.15);C(feast,gold,x*.6,1.32,z+.41,.11,.056,.45)}
let army=sets[8],night=sets[9],tents=[]
for(let p of [army,night]){
 for(let i=0;i<66;i++){
 let x=(i%2?1:-1)*(3.85+4*(i%6>>1)),z=4-4*Math.floor(i/6),a=group(p,x,0,z)
 C(a,i%3?ivory:wine,0,1,0,1.36,1.7,2)
 C(a,i%3?wine:ivory,0,2.58,0,.014,1.7,1.2)
 C(a,gold,0,3.23,0,.026,.032,.7)
 if(p===night&&i<12)tents.push(a)
 }
}
for(let j of [-1,1])for(let z of [1,-4,-9])fire(night,j*1.78,1,z,1.32)
B(army,0x368499,0,.024,-12,74,.04,6)
let tent=sets[10];hall(tent,false);B(tent,wine,0,3,-4,11,7,.1)
for(let i=-12;i<=12;i++)C(tent,i%4?wine:gold,i*.39,3,-3.8,.22,.24,7)
let stakes=sets[12],spikes=new T.InstancedMesh(new T.CylinderGeometry(.02,.12,1,6),new T.MeshBasicMaterial({color:0x242338}),2200)
for(let i=0;i<2200;i++){let h=2+rand()*4;spikes.setMatrixAt(i,new T.Matrix4().makeScale(1,h,1).setPosition(rand()*68-34,h/2,-14-rand()*52))}
stakes.add(spikes)
let jail=sets[13];bricks(jail,-1.7,0x4a5569)
for(let i=-4;i<=4;i++)C(jail,ink,i*1.31+.64,3,1.32,.057,.063,6)
let marks=[];for(let i=0;i<30;i++)marks.push(B(jail,ivory,.23+i%10*.177,3.72-Math.floor(i/10)*.46,-1.38,.034,.33,.017))
let rat=group(jail);E(rat,ink,0,.16,0,.26,.17,.13);E(rat,stone,-.21,.23,0,.14);E(rat,ivory,-.27,.26,.1,.029);E(rat,stone,-.16,.36,.07,.07)
let snowhat=group(sets[14],0,-.52,1);cap(snowhat,{C,E,B,gold});snowhat.rotation.z=-.19
let chest=group(sets[14]);B(chest,wood,0,0,0,1.44,.78,.85)
for(let j of [-1,1])B(chest,gold,j*.48,0,0,.08,.8,.88)
let flakes=group(scene),particles=[]
for(let i=0;i<450;i++)particles.push(E(flakes,ivory,rand()*14-7,rand()*10,rand()*12-8,.009+rand()*.021))
let cv=document.createElement('canvas');cv.width=1080;cv.height=1920;let ctx=cv.getContext('2d')
let desk=sets[15];B(desk,wood,0,1,0,8,.13,4)
for(let i=-4;i<=4;i++)B(desk,wood,i*.81,3,-2,.062,6,.1)
B(desk,wood,0,3,-2,8,.08,.14)
C(desk,ivory,-1.24,1.56,0,.11,.12,1);fire(desk,-1.24,2.04,0,.37)
let paper=document.createElement('canvas');paper.width=1024;paper.height=1024
let pc=paper.getContext('2d'),tex=new T.CanvasTexture(paper),page=new T.Mesh(new T.PlaneGeometry(2.12,2.12),new T.MeshStandardMaterial({map:tex}))
desk.add(page);page.position.set(0,1.09,.36);page.rotation.x=-PI/2
let pen=group(desk);C(pen,ink,0,.63,0,.053,.021,1.26);C(pen,gold,0,.12,0,.043,0,.24);pen.rotation.z=-.69
B(desk,0x263957,0,3,-2.14,10,8,.1);let rain=Array.from({length:135},()=>B(desk,0x697b92,rand()*6-3,0,-2.07,.009,.16,.01));let bat=group(desk);for(let j of [-1,1])E(bat,ink,j*.18,0,0,.245,.09,.04).rotation.z=j*.41
const starts=[0,2.5,6.5,9.5,12.5,16.5,20.5,22.5,24.5,28.5,31,33,36,40,43.5,47,51.5,55.5]
let sky=new T.Mesh(new T.SphereGeometry(160,32,20),skyMaterial({zen:'#355576',hor:'#ffe7c0',sun:[-.45,.33,-1],cover:.55}));sky.renderOrder=-999;sky.material.depthWrite=false;scene.add(sky)
let terrain=makeTerrain(196,120,(x,z)=>Math.max(0,Math.hypot(x,z)-14)*(.07+.44*fbm2(x*.09,z*.09,5))-1,(x,z,y)=>new T.Color(y>9?0xfff8ef:y>6?0x615875:0x646446))
scene.add(new T.Mesh(terrain,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide})))
let rim=new T.DirectionalLight(0xffcd94,1.3);rim.position.set(3,5,4);scene.add(rim)
let snow=new T.MeshStandardMaterial({color:0xb8ccdf}),earth=ground.material
window.frame=(i,test)=>{
let cover=i===1665,t=cover?53:i/30,n=starts.findLastIndex(x=>x<=t),d=t-starts[n],u=d/(starts[n+1]-starts[n]),day=[1,8].includes(n),cold=[5,14].includes(n)
sets.forEach((g,j)=>g.visible=j===(n==16?0:n==7?6:n))
for(let r of [boy,bro,teen,V,M,old,...men])r.root.visible=false
sky.visible=day
scene.background=scene.fog.color.setHex(day?0xffdeb4:n==12?0xabbccc:n==11?0x8397aa:n==14?0xcb8893:n==5?0x849ac1:n==3?0x98a7af:0x263552)
scene.fog.density=day?.032:n==12?.037:n==11||n==2?.071:.052
fill.intensity=day?2:cold?1.52:1.04;sun.intensity=day?3:1.54;rim.intensity=day?1.3:.87
rim.color.setHex([2,9,13,15].includes(n)?0xb1cdff:0xffdbaa)
ground.material=cold?snow:earth;earth.color.setHex(day?0xffffff:n==2?0x5679ac:0x9a8b94)
flakes.visible=cold
if(cold)particles.forEach((o,j)=>{o.position.y=9-(j*.331+t*2)%9;o.position.x=7-(j*.767+t*2.7)%14})
for(let {f,l,lights} of fires){
 l.intensity=10+2*sin(17*t)+sin(27*t)
 lights.forEach((o,j)=>{o.scale.y=(.54+.148*sin(13*t+j*4)+.083*sin(22*t+j))*(j%3==2?.59:1)
 o.position.y=.48*o.scale.y;o.rotation.z=.22*sin(t*9+j*.63)+.113*sin(19*t)})
}
if(n==0||n==16){
 let child=!n,r=child?boy:V
 pose(r,cover?-.12:-.39,0,.14-.34*u,child?6:9,'idle',d*.63)
 r.head.rotation.x+=.12*cos(d*2);r.head.rotation.y+=.21*sin(d*2)
 shadow.scale.setScalar(child?1.04+.29*u:1.45-.41*u);shadow.position.set(1.05+.28*sin(t*2),0,-3.53+(!child?1.46*sin(u*PI):0))
 view(0,child?1.87:cover?3.42:2.69,child?4.71-1.11*u:cover?6.73:6.7-1.34*u,.1-.19*u,-.07)
}
if(n==1){
 doors(gate,1-s((d-1.16)*2.1))
 ride(men[0],0,1-d*4.9,PI,9,d)
 pose(boy,-.57,3.8,PI-.18,6,'idle',d)
 pose(bro,.54,3.8,PI+.29,3,'idle',d*.6)
 if(d<2)view(0,2,10-.91*d,.08,.17,2)
 else{boy.root.rotation.y=PI+.53*s(d-2);bro.root.rotation.y=PI-.7*s(d-2);view(0,1.29,4.96-.19*(d-2),PI+.09*(d-3),.19,3.8)}
}
if(n==2){
 let r=men[1];ride(r,.31,-.85,.45,9,.03*d);for(let o of r.root.children)o.visible=o===r.pr.horse
 r.pr.neck.rotation.x=.24+.13*sin(t*2);rim.intensity=1.6;view(0,1.47,6.21-u,-.38+.59*u,.22)
}else for(let r of men){for(let o of r.root.children)o.visible=true}
if(n==3){soil.scale.y=1+.22*Math.exp(-((d-1.91)**2)*47);shovel.rotation.z=-.37+.08*sin(d*3);shovel.position.y=1.2-.84*s(d*1.35);view(.23,1.06,4.3-u,.62-u,.43)}
if(n==4){
 let fall=s((d-1.49)*1.8),run=s((d-2.44)/1.56)
 throne.rotation.x=-.96*fall
 pose(teen,-run*2.77,fall*.67+run*3,-.74*fall,d<1.46?1:4,d<2.4?'sit':'run',d<2.4?d*.66:d*1.7)
 teen.pr.seat.visible=false;teen.body.rotation.z+=.48*fall*(1-run)
 hat.visible=d>1.55;hat.position.set( .22+.97*fall,2.03*(1-fall)+.78,.23+.92*fall);hat.rotation.z=-(d-1.55)*4
 teen.head.children.forEach(o=>{if(o.position.y>=.63&&o.position.y<1.55&&o!==teen.head.children[0])o.visible=!hat.visible})
 view(-1.7*run,1.89,6.8+.65*fall,.13-.48*run,.09,run*2.4)
}
if(n==5){
 doors(entry,s(.26+d*1.26));pose(V,0,-2.14+1.78*d,.07,2,'walk',d*.88);V.head.rotation.x-=.164;V.face.draw(12,0,-.045+.08*u);V.head.children.forEach(o=>{if(Math.abs(o.position.y+.421)<.002)o.rotation.z=.16*Math.sign(o.position.x)})
 view(0,2.36,7.8-1.87*u,-.21+.38*u,.03,V.root.position.z)
}
if(n==6||n==7){V.head.children.forEach(o=>{if(Math.abs(o.position.y+.421)<.002)o.rotation.z=-.245*Math.sign(o.position.x)})
 let shut=n==7?s(d*2.25):0
 doors(banquet,1-shut);pose(V,0,-.87,-.08,9,'idle',d*.7)
 men.forEach((r,j)=>{let a=j%2?1:-1;pose(r,a*1.64,.94+Math.floor(j/2)*1.71,-a*(1.41+1.19*shut),shut?4:1,'sit',1+t*.47);r.head.rotation.x+=.09*sin(t*6+j)})
 if(n==6)view(0,1.44,11.87-2.2*u,.15-.27*u,.64,2.1)
 else view(0,2.28,10.5-4.1*u,-.09,.095,-.2)
}
if([8,9,10,11].includes(n)){
 let r=n==8||n==11?M:V,z=n==9?-6+4*d:n==8?-6+2.6*d:n==10?-1+1.2*d:-2+2*s(d*.74)
 ride(r,0,z,n==8?.09:0,n==10?4:n==11?6:9,n==11?Math.min(d,.96)*.49:t)
 r.head.rotation.x-=n==11?.34*s(d*.68):0;r.head.rotation.y+=n==10?.43*sin(d*3):.16*sin(t*2)
 if(n!==10)men.forEach((a,j)=>ride(a,(j%2?1:-1)*(1.43+j*.16),z-2.8-j*.65,0,n==11?6:9,n==11?Math.min(d,1)*.52:t+j*.19))
 tents.forEach((a,j)=>a.rotation.z=(j%2?1:-1)*s(d-.37-j*.11))
 if(n==8&&d<2)view(0,2,22-3*d,.65-.46*d,.62,z)
 else view(0,n==10?4.14:n==11?3.74:3,n==10?6.34-u:n==11?8.3-1.35*u:9.6-2*u,.26-.46*u,n==11?-.13:.06,z)
}
if(n==12)view(0,2.77,17+10*u,-.46+.95*u,.12+.46*u,-11)
if(n==13){pose(old,0,0,-.25+.35*u,3,'idle',d*.46);old.head.rotation.x+=.33*u;old.head.children.forEach(o=>{if(o.position.y<-.6&&Math.abs(o.position.x)>.8)o.scale.y=.23+.37*u});marks.forEach((a,j)=>a.visible=j<30*u);rat.position.x=1.21-.56*u;rat.rotation.z=.08*sin(t*7);view(0,1.93,7.44-1.18*u,.032-.06*u,.05)}
if(n==14){let z=-2-d*3;ride(men[2],.54,z,PI,9,t);chest.position.set(.54,2.48+.07*sin(10*t),z+1.12);view(0,.69,6.11-1.44*u,.29-.48*u,.11,1)}
if(n==15){
 let k=s((d-1)/2.75)
 rain.forEach((a,i)=>a.position.y=6-(i*.357+t*5)%6);bat.position.set(-1.52+3.1*d,2.62+.2*sin(t*6),-1.64);bat.scale.y=sin(t*22)
 pc.fillStyle='#ffdfa8';pc.fillRect(0,0,1024,1024);pc.fillStyle='#361a24';pc.font='italic bold 227px Georgia';pc.save();pc.beginPath();pc.rect(0,0,90+860*k,1024);pc.clip();pc.fillText('Dracula',89,516,850);pc.restore();tex.needsUpdate=true
 pen.position.set(-.88+1.79*k,1.1+.42*s(d-3.8),.29+.09*sin(k*57))
 view(0,2.21-1.11*s(d/1.7),5.41-.72*u,-.17+.28*u,.19+1.04*s(d/2),.34)
}
R.render(scene,cam);ctx.drawImage(R.domElement,0,0)
let grade=ctx.createRadialGradient(540,913,282,540,913,1196);grade.addColorStop(0,'#1d103000');grade.addColorStop(1,'#0e0924bb');ctx.fillStyle=grade;ctx.fillRect(0,0,1080,1920)
if(cover){
 ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=24;ctx.strokeStyle='#1C1A16'
 for(let [str,y,c,sz] of [['WHAT IF YOU WERE',460,'white',125],['THE REAL DRACULA?',618,'#EE7A3E',145]]){
 ctx.font='900 '+sz+'px Arial';ctx.shadowColor='#0007';ctx.shadowBlur=14;ctx.shadowOffsetY=9;ctx.strokeText(str,540,y,880);ctx.shadowColor='transparent';ctx.fillStyle=c;ctx.fillText(str,540,y,880)}
 return cv.toDataURL()
}
return cv.toDataURL('image/jpeg',.965)
}


