import * as T from './three.module.js'
import {rig,names,group,hand,C,gold} from './rig.js'
import {animate} from './motion.js'
import base from './base.js'
import khan from './khan.js'
import napoleon from './napoleon.js'
import orange from './orange.js'
import mehmed from './mehmed.js'
const suits=[base,khan,napoleon,orange,mehmed],labels=['Histora','Genghis Khan','Napoleon','William of Orange','Mehmed II']
let scene=new T.Scene,cam=new T.OrthographicCamera(-1,1,1,-1,.1,60),gl=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
gl.setClearColor(0,0)
scene.add(new T.HemisphereLight(0xfffaf7,0xcac1e4,2.13))
for(let [x,y,z,c,a] of [[-5,8,5,0xffebce,1.76],[4,4,-4,0xffcc88,2.1]]){
 let l=new T.DirectionalLight(c,a);l.position.set(x,y,z);scene.add(l)}
let models=suits.map(s=>{let m=rig(scene,s);m.pose=animate(m);return m})
let hands=[0,1,2,3].map(i=>{let p=group(scene);hand(p,i);if(i==3)C(p,gold,0,0,.066,.027,.027,.423);return p})
let cv=document.createElement('canvas'),c=cv.getContext('2d')
let ref=new Image;ref.src='../../Character-sheet.jpg';await ref.decode()
function background(w,h){
 cv.width=w;cv.height=h
 let grad=c.createLinearGradient(0,0,w,h);grad.addColorStop(0,'#fcf6e8');grad.addColorStop(1,'#e1d7c6');c.fillStyle=grad;c.fillRect(0,0,w,h)
}
function type(s,x,y,size,align='center',color='#282535',font='bold Arial'){
 c.font=font.replace(' ', ' '+size+'px ');c.fillStyle=color;c.textAlign=align;c.fillText(s,x,y)
}
function rule(y,x=68,w=cv.width-136){c.fillStyle='#b9ac98';c.fillRect(x,y,w,2)}
function header(s,n){type('HISTORA',72,94,52,'left','#ad4a21','bold Georgia');type(s,cv.width/2,98,61,'center','#272332','bold Georgia');type('CHARACTER STUDY   /   0'+n,cv.width-72,90,25,'right');rule(136)}
function shadow(x,y,w,h){
 c.save();c.translate(x,y);c.scale(w,h);let g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'#34233155');g.addColorStop(1,'#34233100');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}
function render(w,h,x,y,span,target=0,cx=0){
 if(gl.domElement.width!=w||gl.domElement.height!=h)gl.setSize(w,h)
 cam.left=-(cam.right=span*w/h/2);cam.bottom=-(cam.top=span/2);cam.position.set(cx,target,15);cam.updateProjectionMatrix();gl.render(scene,cam)
 c.drawImage(gl.domElement,x-w/2,y-h/2)
}
function show(idx){models.forEach((v,j)=>v.root.visible=j==idx);hands.forEach((v,j)=>v.visible=idx==j+5)}
function figure(idx,action,u,yaw,x,foot,w,h,span,mood=null,still=true,cx=0){
 show(idx);models[idx].pose(action,u,yaw,mood,still)
 let r=h/span;shadow(x-cx*r,foot,r*(action=='ride'?1.61:.913),r*.116);render(w,h,x,foot-h/2+.102*r,span,span/2-.102,cx)
}
function basis(){
 background(2560,2440);header('The time traveller',1)
 ;['Front','Three-quarter','Profile','Back'].forEach((s,j)=>{
 let x=365+j*606;figure(0,'idle',0,[0,.72,1.571,Math.PI][j],x,866,580,720,4.14,0);type(s,x,926,33)})
 rule(971)
 names.forEach((s,j)=>{
 let x=265+j%6*406,y=1182+Math.floor(j/6)*438;show(0);models[0].pose('idle',0,0,j,true)
 render(384,392,x,y,2.39,2.724);type(s,x,y+229,31)})
 rule(1875)
 ;['Open','Fist','Point','Grip'].forEach((s,j)=>{
 show(5+j);let x=365+j*606;hands[j].rotation.y=j==3?.56:-.26
 render(480,404,x,2111,.528,.038);type(s,x,2360,34)})
 return cv.toDataURL()
}
function people(){
 background(3280,2620);header('One face, four lives',2)
 let xs=[287,827,1367,1907,2447,2987]
 c.drawImage(ref,24,96,272,424,65,194,449,700)
 type('Original drawing',xs[0],966,36)
 for(let j=0;j<5;j++){
 figure(j,'idle',0,0,xs[j+1],889,532,734,4.58,j==0?3:0);type(labels[j],xs[j+1],966,38)}
 rule(1023)
 for(let j=1;j<=4;j++){
 let x=471+(j-1)*780
 type(labels[j],x,1114,45,'center','#963e1f','bold Georgia')
 for(let i=0;i<2;i++)figure(j,'idle',0,[.72,1.571][i],x-187+i*372,1655,372,533,4.58,0)
 let action=['','ride','vest','letter','point'][j]
 figure(j,action,0,[0,1.18,.34,-.24,.43][j],x,2458,770,748,j==1?5.67:4.7,[0,9,2,7,9][j],true,j==1?.38:j==4?.43:0)
 type(['','In the saddle','Hand in waistcoat','The letter','At the city walls'][j],x,2543,33)
 }
 return cv.toDataURL()
}
window.studio={basis,people,figure,background,cv,c,rule,type,labels,shadow}



const timeline=[
 ['idle','Breathing',60],['walk','Walk',90],['run','Run',90],['turn','Turn',60],['point','Point',60],['startle','Startle',60],['sit','Sit down',60],['ride','Ride',75],['draw','Draw sword',75],
 ...labels.slice(1).map((s,j)=>['walk',s,60,j+1])]
window.frame=i=>{
 let n=0,f=i
 while(f>=timeline[n][2])f-=timeline[n++][2]
 let [a,title,len,j=0]=timeline[n],u=f/len,isGait=a=='walk'||a=='run',side=isGait&&!j&&f>=45
 let time=isGait?u*(j?2:a=='run'?6:4):a=='ride'?u*3:u
 let yaw=isGait?(j?.28+1.245*(.5-.5*Math.cos(Math.PI*u)):side?Math.PI/2:0):({turn:0,ride:1.04,draw:.344,point:.25,startle:-.335,sit:1.055,idle:.32})[a]
 background(1080,1920)
 let g=c.createRadialGradient(414,675,35,529,807,1190)
 g.addColorStop(0,'#fff9e9');g.addColorStop(1,'#c6b7a4');c.fillStyle=g;c.fillRect(0,0,1080,1920)
 c.fillStyle='#5942320c';c.fillRect(0,1370,1080,550)
 let span=a=='ride'?6.62:j?5.06:4.58,unit=1270/span
 if(isGait){
 let rate=a=='run'?.78/.348:1.324
 c.save();c.translate(540,1530);c.scale(1,.17);c.rotate(yaw);c.fillStyle='#70523637'
 for(let k=-15;k<16;k++){
 let z=(k-(time*rate)%1)*unit
 for(let s of [-1,1])c.fillRect(s*unit*.86-21,z,42,10)
 }c.restore()
 }
 type('HISTORA',66,104,43,'left','#9c4725','bold Georgia')
 type('MOTION STUDY     /     01',1014,101,25,'right')
 rule(150)
 type(j?'COSTUME IN MOTION':'BASE MODEL',540,261,27,'center','#77462f')
 figure(j,a,time,yaw,540,1530,1080,1270,span,null,false,a=='ride'?.42:a=='draw'?.336:0)
 type(title,540,1694,78,'center','#282535','bold Georgia')
 type(isGait?(j?'Walk cycle':side?'Profile':'Front view'):'Movement   '+String(n+1).padStart(2,'0'),540,1768,32)
 for(let b=0;b<13;b++){c.fillStyle=b==n?'#ac4e25':'#afa18f';c.fillRect(68+73*b,1844,65,7)}
 return cv.toDataURL('image/jpeg',.965)
}


