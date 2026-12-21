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
let army=group(scene),ob=new T.Object3D,N=540,parts=[]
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

window.frame=(i,test)=>{
let t=Math.max(0,i/30),u=t%3/3
for(let r of [K,J,...line])r.root.visible=false
armour.visible=t>=38;army.visible=false;bow.visible=A.visible=false;wind.value=2*t
K.root.add(K.pr.horse);K.pr.horse.position.set(0,0,0);K.pr.horse.rotation.set(0,0,0);if(t<3){scene.add(K.pr.horse);
 pose(K,0,0,.13,4,'startle',.39);campaign(K,'fall',cl(t/1.66));K.pr.horse.rotation.set(.24+.53*s(t),1.04,1.26*s(t/1.36),"YXZ");K.pr.horse.position.set(-.28-.9*s(t),.1+.26*s(t),-.86)
 K.head.rotation.y=-.14;K.head.rotation.z+=.31*s(t)
 if(t<1.5)shot(.3,3.8,13.5-t, .45,5.24-t*t*1.48,0)
 else shot(4,1.42,7.85-t*.37,2.62,2.57,0)
 A.visible=true;A.rotation.set(.1,.2,-1.47);A.position.set(.9+t*12,3.86-t,1.7)
}else if(t<6){
 pose(K,0,0,-.32,9,'point',.12+.55*u);campaign(K,'rise',u*2)
 army.visible=true;crowd(t,true)
 K.head.rotation.z+=.24*(1-u);if(t<4.5)shot(3.2,1.2,8.5,2.5-2.5*s(u*2),1.3+u*2,0)
 else shot(-3,.74,9-u,0,2,0)

}else if(t<9){
 pose(K,0,0,-.17,5);campaign(K,'pickup',u)
 A.visible=true;A.position.copy(held(K,1));A.rotation.set(0,0,1.56-.99*s(u))
 let {x,y,z}=A.position
 if(t<7.5)shot(x+.9,y+.53,z+2.55,x,y+.07,z)
 else shot(1.1,1.84,7.07-.75*u,.13,2.04,0)
}else if(t<18){
 let step=s((t-15)/1.44)
 pose(J,0,step*1.95,-.12,t<12?8:t<15?3:9,t>=15&&t<16.44?'walk':'idle',step*1.47)
 J.head.rotation.x=.45*s((t-10)*3)-.47*s((t-12)/2)+.066*sin(6*t)
 bow.visible=true;bow.position.copy(held(J,1));bow.rotation.set(0,.27,-.23)
 line.forEach((r,j)=>{pose(r,[-2.25,2.24,4.52][j],-.14*j,.05,8,'idle',t*.35+j*.21);r.head.rotation.x=.62*s((t-10-.06*j)*4);r.head.rotation.y=(j?-1:1)*.81*step;r.head.rotation.x*=1-step})
 if(t<12)shot(3.1-5*u,3.55,10-1.4*u,2.8-4*u,2,0)
 else if(t<13.5)shot(-2.2,2.11,2.55,-.77,2.06,0)
 else if(t<15)shot(-1.5+u,2.72,4.53-u,-.17,2.64,0)
 else if(t<16.5)shot(2.6,.57,10.6,0,1.8,step)
 else {pose(K,0,5,PI,4);shot(-1.5,2.31,.43,0,2.58,5);J.root.visible=bow.visible=false}
}else if(t<38){
 let knee=s((t-21)/2),draw=t<21?.81*s((t-18)/2):.81+.19*s((t-31)/4)
 pose(K,-1.49,0,1.03,t<24?5:t<31?7:9,'draw',draw)
 pose(J,1.49,0,-1.05,t<21?3:t<35?8:1)
 campaign(J,'kneel',knee*(1-s((t-35)/2)))
 J.head.rotation.x=.43*knee-.74*s((t-23)/2)+.21*s((t-35)/2)
 K.head.rotation.x=.23*knee-.2*s((t-35)/2)
 K.head.rotation.y=-.35+.31*sin((t-28)*1.9)
 if(t>=19.5&&t<35.5){
let blade=K.pr.sword,amt=s((t-19.5)/1.32)*(1-s((t-35)/.5))
blade.quaternion.slerp(new T.Quaternion().setFromUnitVectors(v(0,1,0),v(-.22,.16+1.6*s((t-31)/4),1).normalize()),amt)
blade.scale.y=1+.38*amt
}else K.pr.sword.scale.y=1
if(t>=35){campaign(K,'sheathe',s((t-35)/1.36));K.root.rotation.y=1.03}
 if(t>=36){
 let q=s((t-36)/1.23);campaign(K,'pass',q);campaign(J,'offer',q)
 K.root.position.x+=.56*q;J.root.position.x-=.56*q
 }
 bow.visible=t<35;bow.position.copy(held(J,1));bow.rotation.set(.1,.4,1.54*knee);bow.position.y+=knee*(.095-bow.position.y)
 A.visible=true;A.position.copy(held(K,0));A.rotation.set(0,0,-.43)
 if(t>=36.5){A.position.lerpVectors(held(K,1),held(J,0),s((t-37.05)/.7));A.rotation.z=.24}
 if(t<19.5){let a=(t-18)*.94-.77;shot(11*sin(a),.77,11*cos(a),0,1.94,0)}
 else if(t<21)shot(1.45,1.17,4.92,-.29,1.34,.04)
 else if(t<22.5)shot(-1.1,1,6.35,1.44,1.65,0)
 else if(t<24)shot(1.8,.46,4.3,1.42,.82,.26)
 else if(t<25.5)shot(1.06,2.39,2.52,-1.49,2.63,0)
 else if(t<27)shot(-1.08,2.53,2.45,1.65,2.04,0)
 else if(t<28)shot(1.03,1.68,3.8,-.85,1.85,-.37)
 else if(t<29.5)shot(-.32,1.76,4.69,-1.11,1.56,.36)
 else if(t<31)shot(1.64,2.13,3.27,-1.42,2.62,0)
 else if(t<33)shot(2.3-(t-31),1.02,11.8,0,1.88,0)
 else if(t<35)shot(1.37,1.04,5.4,-1.13,2.27,-.24)
 else if(t<36.5)shot(.3,1.34,4.02,-1.05,1.4,-.23)
 else shot(0,2.41,7.86-(t-36.5)*.8,0,1.89,0)
}else if(t<42){
 let a=t*1.62
 for(let [r,x] of [[K,-1.46],[J,1.46]]){
 pose(r,x,0,0,2,'ride',a);campaign(r,'gallop',a);a+=.38
 r.head.rotation.y=-x*.22*sin(t*2)
 }
 army.visible=true;crowd(t,false)
 if(t<40)shot(5.3-2.6*(t-38),4.3,15.4,0,2.86,0)
 else shot(16.7,2.1,7.2-(t-40)*1.8,1.44,2.67,.42)
}else{
 pose(K,0,0,.32,7,'idle',t*.29);K.head.rotation.y=-.32*s(t-42);K.head.rotation.z=.15*s(t-43)
 if(t<44.5)shot(.42,2.67,6.47-.43*(t-42),0,2.56,0)
 else{
 let q=(t-44.5)/1.5
 K.root.visible=false;A.visible=true;A.rotation.set(-1.38,0,.12)
 A.position.set(.9*q,1.68+.46*sin(q*PI),-15+21*q)
 shot(.9*q+2.55*(1-q),1.85+.44*sin(q*PI),A.position.z+2.31-1.42*q**5,A.position.x,A.position.y,A.position.z)
 }
}
grass.position.z=0;travel.value=t>=38&&t<42?-(t-40)*9.2:0
ground.material.map.offset.y=t>=38&&t<42?-(t-40)*9.2*17/230:0
let warm=s((t-34.75)/1.54)
sky.uniforms.uOff.value.x=t*.012;sky.uniforms.uHor.value.lerpVectors(v(1,.92,.84),v(1,.68,.26),warm)
scene.fog.color.set(0xb4c4cb).lerp(new T.Color(0xffcb89),warm)
sun.intensity=2.1+warm*1.6
R.render(scene,cam);ctx.drawImage(R.domElement,0,0)
if(t>1.1&&t<6||t>=38&&t<42){
let hit=t<3,fade=hit?sin(PI*(t-1.1)/1.9):.52
for(let n=0;n<62;n++){
 let k=(n*.717+t*.64)%1,x=540+sin(n*45)*659+k*104,y=(hit?1270:1150)+cos(n*35)*115-k*236,r=75+154*k
 let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(226,188,135,'+(.24*fade*sin(k*PI))+')');g.addColorStop(1,'#e1be8500');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
}}
let grade=ctx.createRadialGradient(540,884,255,540,884,1190);grade.addColorStop(0,'#180d2900');grade.addColorStop(1,'#130e28a8');ctx.fillStyle=grade;ctx.fillRect(0,0,1080,1920)
ctx.fillStyle=warm?'#ff8b1121':'#28406a12';ctx.fillRect(0,0,1080,1920)
if(test>=0){
if(t<3){label('— GENGHIS KHAN —',218,54,'white',880,24);label('WHO SHOT',365,125,'white',880,24);label('MY HORSE?',535,164,'#EE7A3E',880,24)}
else{
let [,a,b]=[[0,'Someone shot','your horse.'],[3,'You win the','battle anyway.'],[6,'Now you want','a name.'],[9,'Who fired it?'],[12,'He could','stay quiet.'],[15,'But he steps up','and admits it.'],[18,'You could kill him','right here.'],[21,'Spare him and','he’ll ride for you.'],[24],[28,'Enemies hide it.','He didn’t.'],[31,'Comment HISTORY','for Genghis Khan’s story.'],[35,'You spare him','and name him Jebe.'],[38,'He becomes one of','your top generals.'],[42,'Would you have','spared him?'],[45]].reverse().find(([n])=>t>=n)
if(t>=3&&t<6)label('then still called Temüjin',242,58)
if(a)label(a,t>=38&&t<42?312:b?1354:1432,t>=31&&t<35?83:94)
if(b)label(b,t>=38&&t<42?418:1456,t>=31&&t<35?70:94,t>=35&&t<42?'#EE7A3E':'white')
}}
return cv.toDataURL(i<0?'image/png':'image/jpeg',.95)
}



