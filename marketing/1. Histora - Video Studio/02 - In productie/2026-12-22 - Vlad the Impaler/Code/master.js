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


import suit,{cap,curls,prison} from './vlad11.js'
import mehmed from './mehmed.js'
const wood=0x613326,wine=0x8c1f32,stone=0x65576a,ivory=0xffe6c1
function actor(costume){
 let r=rig(scene,costume);r.pose=animate(r);r.root.traverse(o=>o.castShadow=true);return r
}
let [boy,bro,teen,V,M,old]=[suit(0),suit(0,0x865434),suit(1),suit(),mehmed,prison].map(actor),men=[2,3,4,2,3,4].map(man)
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

black.fog=false
let outline=new T.Shape()
outline.moveTo(0,4.7)
outline.bezierCurveTo(.58,4.75,.95,4.58,.88,4.29)
outline.lineTo(.98,3.95);outline.lineTo(.82,3.85)
outline.bezierCurveTo(1.1,3.5,.76,3.46,1.08,3.12)
outline.bezierCurveTo(1.32,2.89,.9,2.71,1.28,2.46)
outline.bezierCurveTo(.8,2.56,1.21,2.97,.78,3.06)
outline.bezierCurveTo(.99,2.58,.63,2.52,1.38,2.21)
outline.lineTo(1.28,2.53);outline.quadraticCurveTo(1.88,2.4,1.98,1.84)
outline.lineTo(2.9,0);outline.lineTo(0,0);outline.closePath()
for(let j of [-1,1]){let piece=new T.Mesh(new T.ShapeGeometry(outline),black);piece.scale.x=j;shadow.add(piece)}
black.side=T.DoubleSide

function gates(p,z,c){
 return [-1,1].map(j=>{
 B(p,c,j*5,4,z,5,8,.95);B(p,c,0,7,z,5,3,.95)
 let g=group(p,j*2.5,0,z)
 for(let i=0;i<7;i++)B(g,i%2?wood:0x794634,-j*(i+.5)*.357,2.75,0,.35,5.5,.23)
 for(let y of [.45,2.5,5]){B(g,ink,-j*1.25,y,0,2.5,.19,.28);for(let i=0;i<6;i++)E(g,gold,-j*(i+.5)*.41,y,.16,.046)}
 return g})
}
function doors(pair,u){pair.forEach((g,i)=>g.rotation.y=(i?1:-1)*1.59*u)}

let father=actor({hat:true,sleeve:0x29544f,trim:gold,dress({head:h,body:p,cloth:q}){
 C(p,0x18443e,0,.4,0,.42,.53,.87)
 C(q,0x18443e,0,0,0,.5,.61,.49)
 C(h,0x164941,0,.91,0,.89,1.08,.93);C(h,0x492b25,0,.63,0,1.135,1.135,.3)
 for(let i=0;i<10;i++){let a=i*PI/5;C(h,gold,1.02*cos(a),1.17,1.02*sin(a),.024,.112,.47)}
 C(h,gold,0,.95,0,1.05,1.092,.15)
 E(h,0x4b2f27,0,-.8,.33,.79,.51,.63)
 for(let j of [-1,1])E(h,0x37242a,j*.21,-.415,.904,.27,.078,.073)
}})
let cloak=group(father.body,0,.81,-.43)
for(let i=-8;i<=8;i++)B(cloak,i%2?0x67102a:0x83192c,i*.079,-.89,-.29,.108,1.99,.1).rotation.set(.4,0,i*.022)
B(cloak,gold,0,-1.78,-.67,1.59,.091,.13)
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

let fabric=new T.PlaneGeometry(1.84,1.82,44,40),pos=fabric.attributes.position
for(let i=0;i<pos.count;i++){
 let x=pos.getX(i),z=pos.getY(i)
 pos.setXYZ(i,x*(.81+.35*z)+.14*sin(z*3)-.2,.09+.056*cos(24*x+z*2)+.04*sin(8*x+z)+.035*z,1.14+z+.07*sin(8*x))
}
fabric.computeVertexNormals()
let cape=new T.Mesh(fabric,new T.MeshStandardMaterial({color:0x71061a,side:T.DoubleSide}));marsh.add(cape)
let buckle=new T.Mesh(new T.TorusGeometry(.144,.035,8,24),new T.MeshStandardMaterial({color:gold}));buckle.rotation.x=1.35;buckle.position.set(-.26,.196,.48);marsh.add(buckle)
B(marsh,gold,-.26,.21,.48,.26,.033,.039)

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

B(feast,wood,0,.67,-1.39,3.1,1.35,1.66);for(let j of [-1,1])B(feast,wood,j*2.52,.38,2,.19,.76,.64);
let candles=[]
for(let j of [-1,1]){
 let x=j*.92
 C(feast,gold,x,1.04,2.52,.073,.15,.18)
 C(feast,ivory,x,1.28,2.52,.067,.075,.36)
 let flame=C(feast,new T.MeshBasicMaterial({color:0xffe599}),x,1.57,2.52,.003,.065,.23)
 let light=new T.PointLight(0xff912e,7,5);light.position.set(x,1.68,2.59);feast.add(light)
 candles.push({light,flame})
}
let bounce=new T.PointLight(0xffa442,10,5);bounce.position.set(-.6,3.54,.56);feast.add(bounce)
let guests=[0x1b7473,0x97263b,0x5c4688].map((c,j)=>{
 let a=actor({other:j==1,hat:true,sleeve:c,trim:gold,dress({head:h,body:p,cloth:q}){
 C(p,c,0,.4,0,.39,.5,.9);C(q,c,0,0,0,.48,.55,.42)
 C(p,gold,0,.61,0,.44,.45,.07)
 h.scale.set(1-j*.07,1,.95)
 C(h,c,0,.92,0,[.86,.24,1.04][j],1.08,[.58,1.38,.84][j])
 C(h,j===2?ivory:gold,0,.57,0,1.12,1.11,.16)
 E(h,gold,0,.72,1.09,.12)
 if(j===0)for(let k of [-1,1])E(h,0x8c4a26,k*.51,-.71,.48,.28,.45,.19).rotation.z=k*.61
 if(j===2)for(let k of [-1,1])E(h,0x544849,k*.24,-.41,.92,.29,.05,.06).rotation.z=k*.17
 }})
 a.root.scale.setScalar(.76);feast.add(a.root);return a
})
B(feast,wood,0,.83,2,6,.23,1.23)
for(let i=-1;i<=1;i++){let x=i*1.74;C(feast,ivory,x,.97,2,.36,.25,.07);E(feast,i?wine:0xe9a24b,x,1.1,2,.19,.12,.15);C(feast,gold,x+.53,1.18,2,.11,.056,.45)}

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

let stakes=sets[12],prng=rng(621)
let spikes=new T.InstancedMesh(new T.CylinderGeometry(.124,.163,1,7),new T.MeshBasicMaterial({color:0x100e1a}),7200)
let tips=new T.InstancedMesh(new T.ConeGeometry(.124,1,7),spikes.material,7200)
for(let i=0;i<7200;i++){
 let row=Math.floor(i/90),j=i%90,x=(j-44.5)*1.28+prng()*.75-.375,z=-row*1.14+prng()*.61,h=3+prng()*4.1,w=.65+prng()*.78
 if(row<7&&Math.abs(x)<2.1)x+=Math.sign(x)*1.47
 let m=new T.Matrix4().makeRotationZ((prng()-.5)*.136).setPosition(x,0,z)
 spikes.setMatrixAt(i,m.clone().multiply(new T.Matrix4().makeScale(w,h,w).setPosition(0,h/2,0)))
 tips.setMatrixAt(i,m.multiply(new T.Matrix4().makeScale(w,.82,w).setPosition(0,h+.407,0)))
}
stakes.add(spikes,tips)

let jail=sets[13];bricks(jail,-1.7,0x4a5569)
for(let i=-4;i<=4;i++)C(jail,ink,i*1.83+.915,3,1.32,.057,.063,6)
let marks=[];for(let i=0;i<30;i++)marks.push(B(jail,ivory,.23+i%10*.177,3.72-Math.floor(i/10)*.46,-1.38,.034,.33,.017))
let rat=group(jail);E(rat,ink,0,.16,0,.26,.17,.13);E(rat,stone,-.21,.23,0,.14);E(rat,ivory,-.27,.26,.1,.029);E(rat,stone,-.16,.36,.07,.07)
let snowhat=group(sets[14],0,-.52,1);cap(snowhat,{C,E,B,gold});snowhat.rotation.z=-.19
let chest=group(sets[14]);B(chest,wood,0,0,0,1.44,.78,.85)
for(let j of [-1,1])B(chest,gold,j*.48,0,0,.08,.8,.88)
let flakes=group(scene),particles=[]
for(let i=0;i<450;i++)particles.push(E(flakes,ivory,rand()*14-7,rand()*10,rand()*12-8,.009+rand()*.021))
let cv=document.createElement('canvas');cv.width=1080;cv.height=1920;let ctx=cv.getContext('2d')
let desk=sets[15];B(desk,wood,0,1,0,8,.13,9)
for(let i=-4;i<=4;i++)B(desk,wood,i*.81,3,-2,.062,6,.1)
B(desk,wood,0,3,-2,8,.08,.14)
C(desk,ivory,-1.24,1.56,0,.11,.12,1);fire(desk,-1.24,2.04,0,.37)
let paper=document.createElement('canvas');paper.width=1024;paper.height=1024
let pc=paper.getContext('2d'),tex=new T.CanvasTexture(paper),page=new T.Mesh(new T.PlaneGeometry(2.12,2.12),new T.MeshStandardMaterial({map:tex}))
desk.add(page);page.position.set(0,1.09,.36);page.rotation.x=-PI/2
let pen=group(desk);C(pen,ink,0,.63,0,.053,.021,1.26);C(pen,gold,0,.12,0,.043,0,.24);pen.rotation.z=-.69
let flash=B(desk,new T.MeshBasicMaterial({color:0xb1d1ff}),0,3,-2.14,10,8,.1);let rain=Array.from({length:135},()=>B(desk,0x697b92,rand()*6-3,0,-2.07,.009,.16,.01));
let bat=group(desk),wings=[]
E(bat,black,0,0,0,.086,.16,.067)
for(let j of [-1,1]){
 let wing=group(bat);wings.push(wing)
 let shape=new T.Shape()
 shape.moveTo(0,0);shape.quadraticCurveTo(.31,.41,.69,.32)
 shape.quadraticCurveTo(.55,.21,.56,.05);shape.quadraticCurveTo(.4,.13,.31,-.057)
 shape.quadraticCurveTo(.21,.036,.11,-.16);shape.lineTo(0,-.095);shape.closePath()
 let m=new T.Mesh(new T.ShapeGeometry(shape),black);m.scale.x=j;wing.add(m)
 C(bat,black,j*.044,.16,0,.004,.046,.128)
}

const starts=[0,2.5,6.5,9.5,12.5,16.5,20.5,22.5,24.5,28.5,31,33,36,40,43.5,47,51.5,55.5]
let sky=new T.Mesh(new T.SphereGeometry(160,32,20),skyMaterial({zen:'#355576',hor:'#ffe7c0',sun:[-.45,.33,-1],cover:.55}));sky.renderOrder=-999;sky.material.depthWrite=false;scene.add(sky)
let terrain=makeTerrain(196,120,(x,z)=>Math.max(0,Math.hypot(x,z)-14)*(.07+.44*fbm2(x*.09,z*.09,5))-1,(x,z,y)=>new T.Color(y>9?0xfff8ef:y>6?0x615875:0x646446))
scene.add(new T.Mesh(terrain,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide})))
let rim=new T.DirectionalLight(0xffcd94,1.3);rim.position.set(3,5,4);scene.add(rim)
let snow=new T.MeshStandardMaterial({color:0xb8ccdf}),earth=ground.material
window.frame=(i,test)=>{
M.root.scale.setScalar(1);let cover=i===1665,t=cover?53:i/30,n=starts.findLastIndex(x=>x<=t),d=t-starts[n],u=d/(starts[n+1]-starts[n]),day=[1,8].includes(n),cold=[5,14].includes(n)
sets.forEach((g,j)=>g.visible=j===(n==16?0:n==7?6:n))
for(let r of [boy,bro,teen,V,M,old,father,...men])r.root.visible=false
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
 pose(r,cover?-.12:child?-.32:-.43,0,.14-.34*u,child?6:9,'idle',d*.63)
 r.head.rotation.x+=.12*cos(d*2);r.head.rotation.y+=.21*sin(d*2)

 shadow.scale.setScalar(child?.83+.26*u:1.28-.25*u);shadow.position.set(child?.96-.17*u:1.23-.37*u,child?.22:1,-3.52+(child?0:.75*sin(u*PI)))
 view(0,child?2.08:cover?3.42:2.9,child?5- .62*u:cover?6.73:7.08-.65*u,.036-.047*u,-.035)

}
if(n==1){
 doors(gate,1-s((d-1.16)*2.1))
 let turn=s(d*3.1)*(1-s((d-.7)*2.1))
 ride(father,0,1-d*4.6,PI-.6*turn,3,d)
 father.head.rotation.y-=1.62*turn;father.head.rotation.x+=.12*turn
 cloak.rotation.x=.19+.12*sin(10*d)
 pose(boy,-.57,3.8,PI-.18,6,'idle',d)
 pose(bro,.54,3.8,PI+.29,3,'idle',d*.6)
 if(d<2)view(0,2.52,10.8-.91*d,.04,.17,2)
 else{boy.root.rotation.y=PI+.53*s(d-2);bro.root.rotation.y=PI-.7*s(d-2);view(0,1.29,4.96-.19*(d-2),PI+.09*(d-3),.19,3.8)}
}
if(n==2&&d<1.5){
 let r=men[1];ride(r,.31,-.85,.45,9,.03*d);for(let o of r.root.children)o.visible=o===r.pr.horse
 r.pr.neck.rotation.x=.24+.13*sin(t*2);rim.intensity=1.6;view(0,1.47,6.21-u,-.38+.59*u,.22)
}else for(let r of men){for(let o of r.root.children)o.visible=true}
if(n==3&&d<1.5){soil.scale.y=1+.22*Math.exp(-((d-1.12)**2)*47);shovel.rotation.z=-.37+.08*sin(d*3);shovel.position.y=1.2-.84*s(d*1.35);view(.23,1.06,4.3-u,.62-u,.43)}

if((n==2||n==3)&&d>=1.5){
 let k=(d-1.5)/1.5,q=s(k*1.8)
 sets[n].visible=false;H.visible=true;shadow.visible=false
 pose(boy,0,0,(n==2?-.4:.35)*(1-q),n==2?(k<.19?3:4):(k<.52?3:9),n==2?'startle':'idle',k*.8)
 boy.head.rotation.x+=n==2?.2-.38*q:.34-.48*s(k)
 boy.head.rotation.z+=.14*(1-q)
 view(0,1.74,4.14-.41*k,n==2?.12:-.13,.05)
}else shadow.visible=true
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

 doors(entry,s(d*1.35));pose(V,0,-2.14+1.78*d,.07,9,'walk',d*.88)
 V.head.rotation.x-=.113;V.face.draw(9,0,-.04+.07*u)
 if(d<1.5){
 scene.background=scene.fog.color.setHex(0xe0f3ff);scene.fog.density=.035
 view(0,2.29,8.52-d,.04,.015,0)
 }else view(0,2.68,6.32-.33*(d-1.5),-.21+.38*u,.03,V.root.position.z)


}
if(n==6||n==7){V.head.children.forEach(o=>{if(Math.abs(o.position.y+.421)<.002)o.rotation.z=-.245*Math.sign(o.position.x)})
 let shut=n==7?s(d*2.25):0


 candles.forEach(({light,flame},k)=>{let f=1+.088*sin(17*t+k)+.048*sin(27*t);light.intensity=8*f;flame.scale.y=f;flame.rotation.z=.16*sin(t*11+k)})
 bounce.intensity=12+sin(17*t)
 doors(banquet,1-shut);pose(V,0,-1.34,-.08,9,'idle',d*.7);V.root.position.y=1.36
 guests.forEach((r,j)=>{
 let k=s((d-.32-.05*j)*2.1)*(n==7?1:0)
 pose(r,(j-1)*1.75,1.13,(1-j)*.22+(j==2?-1:1)*k*(j==1?2.62:2.13),k?4:1,'sit',1+t*.47)
 r.head.rotation.x+=k*-.39+(1-k)*(.13*sin(t*9+j)-.12)
 r.head.rotation.z+=.12*cos(t*6+j)*(1-k)
 r.body.position.y+=.084*sin(t*11+j)*(1-k)
 })
 view(0,2.07,11.85-.88*u,n==6?-.215+.32*u:.1-.18*u,.12,.5)

}
if([8,9,10,11].includes(n)){
 let r=n==8||n==11?M:V,z=n==9?-6+4*d:n==8?-6+2.6*d:n==10?-1+1.2*d:-2+2*s(d*.74)
 ride(r,0,z,n==8?.09:0,n==10?4:n==11?6:9,n==11?Math.min(d,.96)*.49:t)
 r.head.rotation.x-=n==11?.34*s(d*.68):0;r.head.rotation.y+=n==10?.43*sin(d*3):.16*sin(t*2)
 if(n!==10)men.forEach((a,j)=>ride(a,(j%2?1:-1)*(1.43+j*.16),z-2.8-j*.65,0,n==11?6:9,n==11?Math.min(d,1)*.52:t+j*.19))
 tents.forEach((a,j)=>a.rotation.z=(j%2?1:-1)*s(d-.37-j*.11))
 if(n==8&&d<2)view(0,2,22-3*d,.65-.46*d,.62,z)
 else view(0,n==10?4.14:n==11?3.74:3.34,n==10?6.34-u:n==11?8.3-1.35*u:11.15-1.04*u,.26-.46*u,n==11?-.13:.06,z)
}

if(n==12){
 let k=d%2/2
 scene.fog.density=.021;scene.fog.color.setHex(0xb9c6d6);scene.background=scene.fog.color
 M.root.scale.setScalar(.54);ride(M,-1.63,2.2,PI-.08,6,.01*d)
 if(d<2)shot(-1.32+1.55*k,2.52+.67*k,14-1.6*k,0,2.42,-6)
 else shot(-.38-1.0*k,4.5+11*k,14-10*k,0,2.24,-10-15*k)
}

if(n==13){pose(old,0,0,-.25+.35*u,3,'idle',d*.46);old.head.rotation.x+=.33*u;old.head.userData.locks.forEach((o,j)=>{let level=s((u-.29)*12)+s((u-.62)*12);o.scale.y=.84+.24*level;o.material.color.setHex(0x382630).lerp(new T.Color(j%2?0xbfb8be:0x635f69),level*.48)});marks.forEach((a,j)=>a.visible=j<30*u);rat.position.x=1.21-.56*u;rat.rotation.z=.08*sin(t*7);view(0,1.93,7.44-1.18*u,.032-.06*u,.05)}
if(n==14){let z=-2-d*3;ride(men[2],.54,z,PI,9,t);chest.position.set(.54,2.48+.07*sin(10*t),z+1.12);view(0,.69,6.11-1.44*u,.29-.48*u,.11,1)}
if(n==15){
 let k=s((d-1)/2.75)
 rain.forEach((a,i)=>a.position.y=6-(i*.357+t*5)%6);bat.position.set(-1.57+3.28*d,2.56+.09*sin(t*7),-1.56)
 flash.material.color.setHex(0x749bd4).lerp(new T.Color(0xfaffff),Math.exp(-((d-.36)**2)*165)+.48*Math.exp(-((d-.56)**2)*227))
 wings.forEach((a,j)=>a.rotation.z=(j?1:-1)*.84*sin(22*d))
 pc.fillStyle='#ffdfa8';pc.fillRect(0,0,1024,1024);pc.fillStyle='#361a24';pc.font='italic bold 227px Georgia';pc.save();pc.beginPath();pc.rect(0,0,90+860*k,1024);pc.clip();pc.fillText('Dracula',89,516,850);pc.restore();tex.needsUpdate=true
 pen.position.set(-.88+1.79*k,1.1+.42*s(d-3.8),.29+.09*sin(k*57))
 view(0,1.74-.64*s(d/1.7),6.21-1.32*s(d/1.65),-.17+.23*u,.19+1.04*s(d/2),1.16-.2*s(d/1.6))
}
if(n===5&&d<1.5){
 V.root.traverse(o=>{if(o.isMesh){o.userData.orig=o.material;o.material=black}})
}
R.render(scene,cam);
if(n===5&&d<1.5)V.root.traverse(o=>{if(o.isMesh)o.material=o.userData.orig})
ctx.drawImage(R.domElement,0,0)
let grade=ctx.createRadialGradient(540,913,282,540,913,1196);grade.addColorStop(0,'#1d103000');grade.addColorStop(1,'#0e0924bb');ctx.fillStyle=grade;ctx.fillRect(0,0,1080,1920)
if(cover){
 ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=24;ctx.strokeStyle='#1C1A16'
 for(let [str,y,c,sz] of [['WHAT IF YOU WERE',460,'white',125],['THE REAL DRACULA?',618,'#EE7A3E',145]]){
 ctx.font='900 '+sz+'px Arial';ctx.shadowColor='#0007';ctx.shadowBlur=14;ctx.shadowOffsetY=9;ctx.strokeText(str,540,y,880);ctx.shadowColor='transparent';ctx.fillStyle=c;ctx.fillText(str,540,y,880)}
 return cv.toDataURL()
}
return cv.toDataURL('image/jpeg',.965)
}






