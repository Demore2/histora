// Elephant and ox in the Histora look. Both face +z, feet on y=0.
import * as T from './three.module.js'
import {E,C,B,group,join,rod,ink,gold} from './rig.js'
const {sin,cos,PI,max,min}=Math,V=(x,y,z)=>new T.Vector3(x,y,z)
const hide=0x8d8797,dark=0x746d80,pink=0xc79a9c,ivory=0xfff0d2,purple=0x5d2a68
function leg(p,x,y,z,r,c,len,nails){
 let hip=group(p,x,y,z),a=E(hip,c,0,-len*.2,0,r*1.12,len*.42,r*1.22,.05),knee=group(hip,0,-len*.5,0)
 E(knee,c,0,0,0,r*.92,r*.95,r*.94,.05)
 C(knee,c,0,-len*.25,0,r*.84,r*.98,len*.5,1,.06)
 if(nails)for(let i=-1;i<=1;i++)E(knee,ivory,i*r*.52,-len*.46,r*(.94-.16*i*i),r*.2,r*.19,r*.12)
 else C(knee,ink,0,-len*.47,.02,r*.9,r*1.06,len*.12)
 return {hip,knee}
}
export function elephant(parent,{saddle=true,cloth=purple}={}){
 let root=group(parent),body=group(root,0,2.36,0)
 E(body,hide,0,0,0,1.08,1.06,1.55,.03);E(body,hide,0,.34,-.42,.86,.86,1,.0)
 E(body,dark,0,-.4,.05,.93,.74,1.3)
 if(saddle){
 for(let j=-6;j<=6;j++){let a=j*.2;let q=B(body,j%2?cloth:0x7a3a80,1.115*sin(a),1.09*cos(a)+.0,-.06,.235,.05,1.36);q.rotation.z=-a}
 for(let j of [-1,1])for(let i=0;i<7;i++)E(body,gold,j*1.09,.31,-.66+i*.2,.05,.085,.05)
 for(let z of [-.73,.61])for(let j=-6;j<=6;j++){let a=j*.2,q=B(body,gold,1.13*sin(a),1.105*cos(a),z,.235,.06,.075);q.rotation.z=-a}
 }
 let legs=[]
 for(let j of [1,-1])for(let i of [-1,1])legs.push({...leg(root,i*.56,1.72,j*.86,.35,j>0?hide:dark,1.72,true),i,j})
 let tail=group(body,0,.32,-1.5);tail.add(rod(tail,dark,.05));let t0=tail.children.at(-1);join(t0,V(0,0,0),V(0,-.95,-.24));E(tail,ink,0,-1.05,-.27,.07,.17,.07)
 let head=group(body,0,.66,1.42)
 E(head,hide,0,.02,.16,.74,.8,.72,.036)
 for(let i of [-1,1])E(head,hide,i*.27,.51,.12,.41,.4,.46,.045)
 E(head,dark,0,-.42,.42,.42,.34,.4,.04)
 // headdress
 if(saddle){let b=E(head,cloth,0,.44,.31,.4,.42,.46);for(let i=-3;i<=3;i++)E(head,gold,i*.115,.27-.03*Math.abs(i)+.02,.79-.02*i*i,.05);E(head,0x2a9b93,0,.4,.785,.1,.12,.06)}
 let ears=[-1,1].map(i=>{
 let e=group(head,i*.6,.13,-.06)
 let s=new T.Shape();s.moveTo(0,.52);s.bezierCurveTo(.42,.92,1.17,.72,1.14,.12);s.bezierCurveTo(1.12,-.42,.72,-.66,.5,-1.06);s.bezierCurveTo(.32,-.86,.05,-.62,0,-.44);s.closePath()
 let g=new T.ExtrudeGeometry(s,{depth:.055,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,curveSegments:20})
 let m=new T.Mesh(g,new T.MeshStandardMaterial({color:hide,roughness:.95,side:T.DoubleSide}));m.scale.x=i;e.add(m)
 let o=new T.Mesh(g,new T.MeshBasicMaterial({color:ink,side:T.BackSide}));o.scale.set(i*1.06,1.055,1.3);o.position.set(-i*.02,.0,-.012);e.add(o)
 let q=new T.Mesh(new T.ShapeGeometry(s,20),new T.MeshStandardMaterial({color:pink,roughness:1,side:T.DoubleSide}));q.scale.set(i*.74,.74,1);q.position.set(i*.09,-.02,.095);e.add(q)
 return {e,i}})
 let eyes=[-1,1].map(i=>{
 let g=group(head,i*.47,.13,.7);g.rotation.y=i*.52
 E(g,ink,0,0,0,.155,.18,.06);E(g,0xffffff,0,0,.03,.123,.148,.05)
 let pupil=E(g,ink,-i*.03,-.01,.072,.062,.08,.026),glint=E(g,0xffffff,-i*.03+.02,.03,.094,.018)
 let brow=C(g,ink,0,.235,.03,.036,.036,.3);brow.rotation.z=PI/2
 let lid=E(g,dark,0,.0,.038,.14,.165,.062);lid.visible=false
 return {g,pupil,glint,brow,lid,i}})
 let tusks=[-1,1].map(i=>{
 let c=new T.QuadraticBezierCurve3(V(i*.3,-.42,.62),V(i*.42,-.96,1.02),V(i*.36,-.7,1.5))
 for(let [r,m] of [[.092,new T.MeshStandardMaterial({color:ivory,roughness:.5})],[.108,new T.MeshBasicMaterial({color:ink,side:T.BackSide})]]){
 let g=new T.TubeGeometry(c,18,r,10),p=g.attributes.position
 for(let k=0;k<=18;k++){let q=c.getPoint(k/18),f=1-.72*(k/18)**2;for(let j=0;j<=10;j++){let n=k*11+j;p.setXYZ(n,q.x+(p.getX(n)-q.x)*f,q.y+(p.getY(n)-q.y)*f,q.z+(p.getZ(n)-q.z)*f)}}
 head.add(new T.Mesh(g,m))}
 E(head,ivory,i*.36,-.7,1.5,.028)
 })
 let N=20,trunk=[];for(let k=0;k<N;k++){let r=.285-.0098*k;trunk.push(E(head,k%2?hide:0x857f90,0,0,0,r,r*.9,r,.07))}
 let tip=E(head,pink,0,0,0,.075,.055,.075)
 // t: walk phase (1 = one full cycle), amp 0..1.6, curl: -1 hangs, 0 relaxed, 1 raised trumpet, ear: 0 back..1 wide, mood: 0 calm 1 angry 2 scared
 function pose(t=0,{amp=1,curl=0,ear=.35,mood=0,nod=0,look=0,sway=0,blink=0}={}){
 let P=2*PI*t
 for(let {hip,knee,i,j} of legs){
 let a=((t+(j>0?0:.25)+(i>0?.5:0))%1+1)%1,st=.62,k=max(0,(a-st)/(1-st)),sw=a<st?1-2*a/st:-cos(PI*k)
 hip.rotation.x=-sw*.36*min(amp,1.5);knee.rotation.x=amp*sin(PI*k)*.92
 hip.position.y=1.72+(1-cos(sw*.36*min(amp,1.5)))*-1.2+amp*.05*sin(PI*k)
 }
 body.position.y=2.36+amp*.05*cos(P*4)-amp*.04;body.rotation.set(.015*amp*sin(P*2),0,amp*.034*sin(P))
 head.rotation.set(nod+amp*.05*sin(P*2+.8),look,sway-amp*.03*sin(P))
 for(let {e,i} of ears)e.rotation.set(.0,-i*(1.02-.95*ear)-i*.13*sin(P*2+.5)*min(1,.4+amp),i*.05*sin(P*2))
 for(let o of eyes){
 let s=mood==2?1.18:mood==1?.9:1;o.g.scale.set(s,s,1);o.brow.rotation.z=PI/2+o.i*(mood==1?.42:mood==2?-.36:-.08);o.brow.position.y=mood==1?.18:mood==2?.27:.23
 o.lid.visible=blink>.5;o.pupil.scale.set(mood==2?.045:.062,mood==2?.056:.08,.026)}
 let q=V(0,-.2,.76),d=.22
 for(let k=0;k<N;k++){
 let u=k/(N-1),down=.72+.86*min(1,u*2.4)-.95*max(0,u-.72)*3.2,up=1.0-2.95*min(1,u*1.75)+.9*max(0,u-.7)*3
 let c=max(0,min(1,curl)),A=down*(1-c)+up*c,s=.12*sin(P*1+u*2.6)*(1-c)+look*.4*u
 trunk[k].position.copy(q);if(curl<0)A=down+(PI/2-down)*-curl*.8
 let r=d*(1-.42*u)*.78;q.x+=sin(s)*r;q.y-=sin(A)*r;q.z+=cos(A)*r*cos(s)
 }
 tip.position.copy(q);tail.rotation.set(.12+.05*sin(P),0,.36*sin(P*1.0))
 }
 root.traverse(o=>{if(o.isMesh)o.castShadow=true});pose()
 return {root,body,head,legs,pose,back:3.42}
}
export function ox(parent,c=0x7c4a33){
 let root=group(parent),body=group(root,0,1.24,0),d=0x55332c
 E(body,c,0,0,0,.5,.52,.92,.045);E(body,c,0,.25,.5,.44,.45,.5,.05);E(body,d,0,-.2,0,.41,.36,.76)
 let legs=[];for(let j of [1,-1])for(let i of [-1,1])legs.push({...leg(root,i*.27,.95,j*.56,.135,j>0?c:d,.95),i,j})
 let head=group(body,0,.26,.98)
 E(head,c,0,0,.1,.31,.35,.36,.06);E(head,0xe2b999,0,-.2,.38,.22,.18,.19,.06)
 for(let i of [-1,1]){E(head,ink,i*.08,-.18,.565,.03,.04,.02);E(head,c,i*.4,.1,0,.19,.075,.09,.09).rotation.z=i*-.25
 E(head,ink,i*.19,.08,.37,.088,.1,.05);E(head,0xffffff,i*.19,.08,.398,.069,.081,.04);E(head,ink,i*.185,.075,.434,.034,.045,.018)}
 let horns=[-1,1].map(i=>{
 let q=new T.CatmullRomCurve3([V(i*.15,.27,.05),V(i*.42,.34,.08),V(i*.58,.56,.12),V(i*.55,.79,.16)])
 for(let [r,m] of [[.058,new T.MeshStandardMaterial({color:0xe6d0a6})],[.075,new T.MeshBasicMaterial({color:ink,side:T.BackSide})]])head.add(new T.Mesh(new T.TubeGeometry(q,14,r,8),m))
 return group(head,i*.55,.83,.16)})
 let tail=rod(body,ink,.035);join(tail,V(0,.2,-.88),V(0,-.5,-1.12))
 function pose(t=0,run=1,nod=0){
 let P=2*PI*t
 for(let {hip,knee,i,j} of legs){let a=P+(j>0?0:PI*.95)+(i>0?.55:0);hip.rotation.x=-run*.72*sin(a);knee.rotation.x=run*max(0,cos(a))*1.15}
 body.position.y=1.24+run*.1*sin(P+.6);body.rotation.x=run*.1*sin(P);head.rotation.x=nod-run*.14*sin(P)
 }
 root.traverse(o=>{if(o.isMesh)o.castShadow=true});pose()
 return {root,body,head,horns,pose}
}
