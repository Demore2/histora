// Proeflokaal: node render.cjs lab.js <uitmap> 0 <n> 1 '<onderdeel>:<reeks>'   reeksen: stand (voor/zij/achter/poppetje), beweeg, water
import './liggend.js'
import {T,scene,cam,R,light,shot,actor,put,render,reach,step,std,setPost,V,sin,cos,PI,max,min,abs,mix,s as sm01} from './lib.js'
import * as K from './costumes.js'
import {sky as mkSky,time,surf} from './env.js'
import * as Z from './zee.js'
import * as O from './oudheid.js'
export const lucht={dag:mkSky(scene,{zen:'#2f74d0',hor:'#dbe6ea',sun:[-.62,.6,.35],cover:.5,off:[7,2]}),avond:mkSky(scene,{zen:'#2a2f66',hor:'#e08a5a',sunCol:'#ffb070',belly:'#6d4a70',sun:[1,.17,-.35],cover:.5,off:[6,4]})}
export const vloer=new T.Mesh(new T.PlaneGeometry(900,900),surf(0xcdb089,`float a=fb(wP*.35,px*.35,5),b=fb(wP*3.,px*3.,4);diffuseColor.rgb*=.78+.3*a+.14*b;`,{k:'vl'}));vloer.rotation.x=-PI/2;vloer.receiveShadow=true;scene.add(vloer)
export const pop=[K.trooper(0),K.greek(1),K.trooper(3),K.roman(0),K.roman(1),K.greek(0)].map(c=>actor(c))
export const naarHand=(r,i,p,mode=3)=>{r.body.updateWorldMatrix(true,false);let q=r.body.worldToLocal(p.clone());if(globalThis.MEET){let d=V((i?1:-1)*.348,.657,0).distanceTo(q);console.log('GREEP',i,q.x.toFixed(2),q.y.toFixed(2),q.z.toFixed(2),'te ver',(d-.83).toFixed(2))}reach(r,i,q.x,q.y,q.z,mode)}
export const zee=Z.zeewater(scene,{maat:520,seg:260,amp:.17})
export const maakN={oorlogsschip:p=>Z.oorlogsschip(p),onderzeeer:p=>Z.onderzeeer(p),torpedo:p=>Z.torpedo(p),landingsboot:p=>Z.landingsboot(p),stoomschip:p=>Z.stoomschip(p),sloep:p=>Z.sloep(p),zeilschip:p=>Z.zeilschip(p),galei:p=>Z.galei(p),katapult:p=>O.katapult(p),belegeringstoren:p=>O.belegeringstoren(p),stormram:p=>O.stormram(p),strijdwagen:p=>O.strijdwagen(p)}
// midden y, halve lengte, halve breedte, hoogte, diepgang (om het schip op het droge te zetten)
export const maat={oorlogsschip:[72,32,3.6],onderzeeer:[54,13.5,4.2],torpedo:[14,1.4,1.3],landingsboot:[23,8,2],stoomschip:[132,50,4.8],sloep:[16,3.5,1.2],zeilschip:[92,67,4.6],galei:[52,26,2],katapult:[12,11,0],belegeringstoren:[14,32,0],stormram:[19,12,0],strijdwagen:[13,5.6,0]}
// camera die het hele voorwerp precies in beeld zet: richting dir, marge m
const bx=new T.Box3;export const pas=(o,dir,f=30,m=.92)=>{o.updateWorldMatrix(true,true);bx.makeEmpty();o.traverse(q=>{if(q.isMesh&&!q.isInstancedMesh&&!q.userData.inkt&&q.visible){q.geometry.computeBoundingBox();bx.union(q.geometry.boundingBox.clone().applyMatrix4(q.matrixWorld))}});let c=bx.getCenter(V()),d=V(...dir).normalize(),r=V(0,1,0).cross(d).normalize(),u=d.clone().cross(r),t=Math.tan(f*PI/360),a=cam.aspect,D=0,P=[];for(let i=0;i<8;i++)P.push(V(i&1?bx.max.x:bx.min.x,i&2?bx.max.y:bx.min.y,i&4?bx.max.z:bx.min.z).sub(c));for(let p of P)D=max(D,p.dot(d)+max(abs(p.dot(u))/t,abs(p.dot(r))/t/a)*m);let p=c.clone().addScaledVector(d,D);p.y=max(p.y,.6);shot(p.x,p.y,p.z,c.x,c.y,c.z,f)}
let S={};export const ding=n=>S[n]??=maakN[n](scene)
export const dag=(o={})=>light({bg:'#cfdeea',fog:.0009,sun:['#fff0d8',3.3,-6,7,5],fill:['#b9d2f4','#a08a78',1.35],rim:['#ffe6c4',1.2,6,5,-6],box:o.box||14,at:o.at||[0,0,0],env:.45,post:{bloom:.16,ap:2.5,...o.post}})
export const leeg=()=>{for(let k in S)S[k].visible=false;pop.forEach(r=>{if(r.root.parent!==scene)scene.add(r.root);r.root.visible=false});lucht.dag.visible=lucht.avond.visible=false}
let klaarLicht=(n)=>{let [L,H]=maat[n],b=max(L,H)*.62+3;return b}
window.frame=(i,arg='sloep:stand')=>{let [n,reeks,extra]=arg.split(':'),[L,H,D]=maat[n],o=ding(n);leeg();o.visible=true;o.rotation.set(0,0,0);o.position.set(0,D,0);time.value=i*.25;lucht.dag.visible=true;let nat=reeks=='water';vloer.visible=!nat;zee.m.visible=nat;dag({box:klaarLicht(n),at:[0,H*.3,0]})
 if(reeks=='stand'){if(o.zeilen)o.zeilen(1,1)
  if(i==0)pas(o,[0,.06,1]);if(i==1)pas(o,[1,.07,0]);if(i==2)pas(o,[-.72,.42,-.8]);if(i==4)pas(o,[.7,.24,.75])
  if(i==3){if(o.val)o.val(9);let p=o.plek||{},c=Object.values(p).flatMap(q=>Array.isArray(q[0])?q:[q]).filter(q=>q.length==3).slice(0,6);c.forEach((q,k)=>{o.updateMatrixWorld(true);let w=o.localToWorld(V(...q));put(pop[k],w.x,w.z,[.3,-.4,.2,-.2,.5,-.3][k],k?0:1,'idle',.2,w.y)});put(pop[5],L>20?14:L*.4+3,L>20?L*.3:1,.4,1);let q=c[0]||[0,0,0],w=o.localToWorld(V(...q));shot(w.x+12,w.y+7,w.z+15,w.x,w.y+1.6,w.z,40)}}
 if(reeks=='water'){let yaw=.0;zee.drijf(o,0,0,yaw);zee.schepen([{o,snelheid:.8}]);o.zeilen?.(1,i);let d=L*.62;if(i==0)shot(d*.8,H*.35+3,d*1.0,0,H*.28,0,38);if(i==1)shot(-d,H*.6+4,-d*.9,0,H*.2,0,38);if(i==2)shot(d*.45,2.2+L*.02,L*.75,0,H*.25,L*.1,40);if(i==3)shot(3,L*.75,-L*.1,0,0,0,50)}
 render(lucht.dag);return R.domElement.toDataURL('image/jpeg',.92)}
