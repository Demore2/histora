// quick look at animals and faces
import {T,scene,cam,light,shot,actor,put,render,R,fill} from './lib.js'
import {elephant,ox,viper} from './beasts.js'
import * as K from './costumes.js'
import {sky,foot} from './sets.js'
let g=new T.Mesh(new T.PlaneGeometry(90,90),new T.MeshStandardMaterial({color:0xb09a72}));g.rotation.x=-Math.PI/2;g.receiveShadow=true;scene.add(g)
let o=[ox(scene),ox(scene,0x94603f),ox(scene,0x5d3a30)],e=elephant(scene),v=[['#8a7a4a','#4a3a22','#2a2014','#e2d8b0'],['#b08a50','#6b4426','#3a2414','#efe0b8'],['#5c6450','#2c3024','#14160f','#cfd2ae']].map((c,i)=>viper(scene,c,i)),a=[K.young(2),K.greek(0),K.greek(1),K.greek(2)].map(c=>actor(c))
window.frame=i=>{light({bg:'#cfd9e6',fog:.004,sun:['#fff0d8',3,6,10,8],fill:['#8c98ff','#6a588c',1],rim:['#ffd9b0',1,-5,5,-6],post:{bloom:.14}})
 o.forEach((q,k)=>{q.root.position.set((k-1)*2.4,0,k==1?1:0);q.root.rotation.y=[.5,-.2,-1.2][k];q.pose(k*.2+.1,.4)});e.root.position.set(0,0,-6)
 v.forEach((q,k)=>{q.g.position.set((k-1)*.9,0,3.2);q.g.rotation.y=[.4,0,-.7][k];q.pose(1+k,k==1?1:k*.4)});a.forEach((r,k)=>put(r,(k-1.5)*2.3,-1.5,[.1,0,0,-.2][k],k?0:9));a.forEach(r=>r.root.position.y+=0)
 if(i==0)shot(0,2.2,10,0,1.6,0);if(i==1)shot(0,1.1,6.0,0,.3,3,40);if(i==2){a.forEach((r,k)=>put(r,(k-1.5)*2.3,3,0,k?0:9));shot(0,1.7,13,0,1.8,0,42)}
 render();return R.domElement.toDataURL('image/jpeg',.92)}
