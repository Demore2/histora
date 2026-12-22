import {T,scene,cam,R,light,shot,actor,put,mount,B,std,group,fall,V} from './lib.js'
import {elephant,ox} from './beasts.js'
import * as K from './costumes.js'
let g=new T.Mesh(new T.PlaneGeometry(90,90),std(0xcdb089));g.rotation.x=-Math.PI/2;g.receiveShadow=true;scene.add(g)
let e=elephant(scene),e2=elephant(scene,{saddle:false}),o=ox(scene),H=actor(K.young(2))
let cast=[K.boy,K.young(1),K.young(2),K.aged,K.father,K.trooper(0),K.trooper(1),K.trooper(2),K.trooper(3),K.roman(0),K.roman(1)].map(c=>actor(c))
let F=actor(K.roman(0))
window.frame=i=>{
 light({bg:'#cfd9e6',fog:.004,sun:['#fff0d8',3,6,10,8],fill:['#e6eeff','#a88f98',1.7],rim:['#ffd9b0',1,-5,5,-6]})
 cast.forEach(r=>r.root.visible=false);F.root.visible=false;o.root.visible=e2.root.visible=e.root.visible=false
 if(i<4){e.root.visible=e2.root.visible=o.root.visible=true;e.root.position.set(-1.9,0,0);e.root.rotation.y=[0,.6,1.57,.2][i];e.pose(i*.27,{curl:[0,.3,0,1][i],ear:[.4,.2,.6,1][i],mood:[0,1,0,2][i]});mount(H,e,{mood:9});H.face.blind=i>1
 e2.root.position.set(2.6,0,-1);e2.root.rotation.y=-1.57;e2.pose(i*.2+.1,{curl:-1,ear:.1});o.root.position.set(1.7,0,2.6);o.root.rotation.y=[0,-.7,1.57,0][i];o.pose(i*.2,1);shot(0,3.2,17,0,2.6,0)}
 else if(i<6){cast.forEach((r,j)=>{put(r,(j%4-1.5)*2.4,-Math.floor(j/4)*.1,.1,j%5,'idle',.2,3.6*(2-Math.floor(j/4))-.8);if(i==5)r.root.rotation.y=2.4});cast[2].face.blind=true;shot(0,4.2,19,0,4.2,0)}
 else {fall(F,(i-6)*.11,{x:-1.4,z:0,y0:3.2,up:1.5,dir:[1.8,.3],spin:-1.6,yaw:-.7});shot(0,2.2,10,0,1.9,0)}
 R.render(scene,cam);return R.domElement.toDataURL('image/jpeg',.9)}
