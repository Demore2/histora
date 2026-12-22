// Elephant and ox in the Histora look. Both face +z, feet on y=0.
import * as T from './three.module.js'
import {E,C,B,group,join,rod,ink,gold} from './rig.js'
import {surf} from './env.js'
const {sin,cos,PI,max,min}=Math,V=(x,y,z)=>new T.Vector3(x,y,z)
// skin with folds, mottling and dust; coat with hair strokes and patches
const skin=c=>surf(c,`float m=fb(oP*2.1,px*2.,4),w=fb(vec3(oP.x*3.,oP.y*9.,oP.z*3.)+3.*m,px*8.,4),f=1.-smoothstep(0.,.16,abs(fb(vec3(oP.x*2.,oP.y*7.,oP.z*2.)+2.*w,px*7.,3)-.5));diffuseColor.rgb*=(.88+.24*m)*(1.-.15*f);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.12,.97,.86),smoothstep(.4,.8,m)*.6);vec3 q=oP*vec3(4.,11.,4.);float a=fb(q,px*8.,3);gN=normalize(n+vec3(a-.5,.6*(w-.5),.5-a)*.6);gR=.82;`,{k:'el'+c})
const coat=(c,patch)=>surf(c,`float h=fb(vec3(oP.x*16.,oP.y*5.,oP.z*9.)+2.*vn(oP*3.),px*12.,4),p=smoothstep(.54,.6,fb(oP*1.35+${(patch*7).toFixed(1)},px,3));diffuseColor.rgb*=.62+.75*h;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.52,.38)*(.75+.5*h),p*${patch.toFixed(2)});diffuseColor.rgb*=mix(.62,1.,smoothstep(-.5,.1,oP.y));gN=normalize(n+vec3(h-.5,.2*(h-.5),.5-h)*.55);gR=.8;`,{k:'ox'+c+patch})
const hide=skin(0x9a93a2),dark=skin(0x7b7486),pink=0xc79a9c,ivory=0xfff0d2,purple=0x5d2a68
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
 let m=new T.Mesh(g,Object.assign(skin(0x9a93a2),{side:T.DoubleSide}));m.scale.x=i;e.add(m)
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
 let N=20,trunk=[];for(let k=0;k<N;k++){let r=.285-.0098*k;trunk.push(E(head,k%2?hide:dark,0,0,0,r,r*.9,r,.07))}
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
// loft: a smooth body from cross-sections [z, y, half width, half height]
function loft(p,mat,S,out=0,n=28){let mk=(grow)=>{let P=[],I=[];for(let [z,y,w,h] of S)for(let j=0;j<=n;j++){let a=j/n*2*PI;P.push((w+grow)*sin(a),y+(h+grow)*cos(a),z)}for(let i=0;i<S.length-1;i++)for(let j=0;j<n;j++){let a=i*(n+1)+j,b=a+n+1;I.push(a,b,a+1,b,b+1,a+1)}let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();let N=g.attributes.normal;for(let i=0;i<S.length;i++){let a=i*(n+1),b=a+n,v=V(N.getX(a)+N.getX(b),N.getY(a)+N.getY(b),N.getZ(a)+N.getZ(b)).normalize();N.setXYZ(a,v.x,v.y,v.z);N.setXYZ(b,v.x,v.y,v.z)}return g}
 let m=new T.Mesh(mk(0),mat);p.add(m);if(out)p.add(new T.Mesh(mk(out),new T.MeshBasicMaterial({color:ink,side:T.BackSide})));return m}
let smooth=(S,k=4)=>{let c=new T.CatmullRomCurve3(S.map(q=>V(q[1],q[2],q[3]))),z=new T.CatmullRomCurve3(S.map(q=>V(q[0],0,0))),N=(S.length-1)*k,o=[];for(let i=0;i<=N;i++){let a=c.getPoint(i/N),b=z.getPoint(i/N);o.push([b.x,a.x,max(.004,a.y),max(.004,a.z)])}return o}
let oxN=0
export function ox(parent,c=0x7c4a33){
 let root=group(parent),body=group(root,0,1.24,0),pt=[.0,.9,.35,0,.75][oxN++%5],fur=coat(c,pt),low=coat(0x55332c,0),muz=0xd9ab8e
 loft(body,fur,smooth([[-1.06,.2,.02,.02],[-1.02,.18,.26,.3],[-.84,.13,.43,.47],[-.55,.07,.45,.5],[-.15,-.03,.51,.54],[.22,.03,.5,.57],[.5,.15,.45,.58],[.72,.22,.35,.47],[.92,.27,.26,.35],[1.06,.28,.2,.24]]),.028)
 for(let i of [-1,1]){E(body,fur,i*.3,.02,.42,.2,.42,.27);E(body,fur,i*.29,.0,-.62,.21,.42,.3)}
 E(body,fur,0,-.24,.74,.085,.34,.24);E(body,fur,0,.6,.42,.2,.16,.34);for(let i=-3;i<=3;i++)E(body,low,i*.05,.66-.02*i*i,.62+.05*(i%2),.06,.13,.08).rotation.x=.5
 let legs=[];for(let j of [1,-1])for(let i of [-1,1]){let hip=group(root,i*.28,.98,j*.56),a=E(hip,fur,0,-.12,j<0?-.04:.02,.17,.36,.21,.04),knee=group(hip,0,-.46,0);E(knee,fur,0,0,0,.115,.13,.12,.05);C(knee,j>0?fur:low,0,-.2,0,.082,.1,.42,1,.07);E(knee,low,0,-.38,-.01,.105,.07,.115);for(let k of [-1,1])E(knee,0x241b22,k*.05,-.46,.035,.058,.062,.12);legs.push({hip,knee,i,j})}
 let head=group(body,0,.3,1.0)
 loft(head,fur,smooth([[-.2,.0,.16,.18],[-.08,.05,.27,.3],[.1,.05,.29,.3],[.27,-.03,.235,.25],[.42,-.12,.185,.19],[.56,-.17,.19,.175],[.66,-.18,.12,.11],[.69,-.18,.01,.01]]),.024)
 loft(head,new T.MeshStandardMaterial({color:muz,roughness:.45}),smooth([[.5,-.17,.193,.178],[.58,-.175,.196,.18],[.68,-.185,.13,.115],[.71,-.185,.01,.01]]))
 for(let i of [-1,1]){E(head,0x3a1f22,i*.085,-.135,.68,.036,.048,.026);let e=group(head,i*.36,.17,.0);e.rotation.set(.25,0,i*-.32);E(e,fur,i*.12,0,0,.21,.085,.06,.09);E(e,0xc98f7c,i*.13,-.012,.035,.15,.05,.035)
 let g=group(head,i*.215,.13,.245);g.rotation.y=i*.55;E(g,ink,0,0,0,.098,.108,.06);E(g,0xffffff,0,0,.03,.078,.088,.045);E(g,ink,-i*.012,-.006,.066,.042,.054,.02);E(g,0xffffff,-i*.012+.014,.02,.082,.013);let l=E(g,fur,0,.062,.022,.112,.062,.075);l.rotation.z=i*-.25}
 let sm=new T.Mesh(new T.TorusGeometry(.085,.011,6,14,PI*.8),new T.MeshBasicMaterial({color:ink}));sm.position.set(0,-.2,.675);sm.rotation.z=PI*1.1;head.add(sm)
 for(let i=0;i<13;i++){let a=(i-6)*.075;E(head,low,a,.27-.35*a*a-.05*(i%2),.17+.03*(i%3),.052,.135,.06).rotation.set(-.55,0,a*1.6)}
 let horns=[-1,1].map(i=>{let q=new T.CatmullRomCurve3([V(i*.16,.25,.02),V(i*.42,.31,.03),V(i*.68,.42,.1),V(i*.8,.68,.17),V(i*.74,.95,.16)]),M=26
 for(let ol of [0,1]){let g=new T.TubeGeometry(q,M,ol?.092:.074,12),p=g.attributes.position,cc=new Float32Array(p.count*3);for(let k=0;k<=M;k++){let u=k/M,f=1-.72*u**1.6+(k<5?.12:0)*(k%2),o=q.getPoint(u),kc=new T.Color(0xe9d8b0).lerp(new T.Color(0x3a2a2a),max(0,u*1.7-.75)).multiplyScalar(k%2?1:.9);for(let j=0;j<=12;j++){let n=k*13+j;p.setXYZ(n,o.x+(p.getX(n)-o.x)*f,o.y+(p.getY(n)-o.y)*f,o.z+(p.getZ(n)-o.z)*f);cc.set([kc.r,kc.g,kc.b],n*3)}}g.setAttribute('color',new T.BufferAttribute(cc,3));head.add(new T.Mesh(g,ol?new T.MeshBasicMaterial({color:ink,side:T.BackSide}):new T.MeshStandardMaterial({vertexColors:true,roughness:.4})))}
 return group(head,i*.74,.97,.16)})
 let tail=group(body,0,.3,-1.0),tr=rod(tail,low,.032);join(tr,V(0,0,0),V(0,-.72,-.16));E(tail,0x2a1c20,0,-.86,-.19,.075,.2,.075)
 function pose(t=0,run=1,nod=0){
 let P=2*PI*t
 for(let {hip,knee,i,j} of legs){let a=P+(j>0?0:PI*.95)+(i>0?.55:0);hip.rotation.x=-run*.72*sin(a);knee.rotation.x=run*max(0,cos(a))*1.15}
 body.position.y=1.24+run*.1*sin(P+.6);body.rotation.x=run*.1*sin(P);head.rotation.x=nod-run*.14*sin(P);tail.rotation.set(-.25*run-.1,0,.35*sin(P))
 }
 root.traverse(o=>{if(o.isMesh)o.castShadow=true});pose()
 return {root,body,head,horns,pose}
}
// snake: one continuous scaled body, wedge head, slit eyes, forked tongue. pose(t, rear 0..1)
export function viper(parent,[base,mark,edge,belly],kind=0){
 let g=group(parent),W=256,Hh=2048,mk=(bump)=>{let c=document.createElement('canvas');c.width=W;c.height=Hh;let x=c.getContext('2d');x.fillStyle=bump?'#555':base;x.fillRect(0,0,W,Hh)
  if(!bump){for(let i=0;i<30;i++){let y=(i+.5)*Hh/30,cx=128;x.fillStyle=edge;let D=(k,col)=>{x.fillStyle=col;x.beginPath();if(kind==1){let s=i%2?14:-14;x.ellipse(cx+s,y,34*k,30*k,0,0,7)}else if(kind==2){x.rect(cx-62*k,y-17*k,124*k,34*k)}else{x.moveTo(cx,y-44*k);x.lineTo(cx+46*k,y);x.lineTo(cx,y+44*k);x.lineTo(cx-46*k,y)}x.fill()};D(1.22,edge);D(1,mark);if(kind==0)D(.45,base);for(let s of [28,228]){x.fillStyle=mark;x.beginPath();x.ellipse(s,y+34,11,17,0,0,7);x.fill()}}let l=x.createLinearGradient(0,0,W,0);l.addColorStop(0,belly);l.addColorStop(.1,belly);l.addColorStop(.2,belly+'00');l.addColorStop(.8,belly+'00');l.addColorStop(.9,belly);l.addColorStop(1,belly);x.fillStyle=l;x.fillRect(0,0,W,Hh)}
  for(let j=0;j<205;j++)for(let i=0;i<22;i++){let X=(i+(j%2)*.5)*W/22,Y=j*10;x.beginPath();x.ellipse(X,Y,5.4,6.6,0,0,7);if(bump){let q=x.createRadialGradient(X,Y-1,0,X,Y,7);q.addColorStop(0,'#fff');q.addColorStop(1,'#222');x.fillStyle=q;x.fill()}else{x.strokeStyle='rgba(20,14,10,.42)';x.lineWidth=1.5;x.stroke();x.fillStyle='rgba(255,250,220,.10)';x.beginPath();x.ellipse(X-1,Y-2,2.2,3,0,0,7);x.fill()}}
  let t=new T.CanvasTexture(c);if(!bump)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
 let mat=new T.MeshPhysicalMaterial({map:mk(false),bumpMap:mk(true),bumpScale:2.2,roughness:.42,clearcoat:.35,clearcoatRoughness:.35,envMapIntensity:1.4}),N=96,M=16,geo=new T.BufferGeometry,P=new Float32Array((N+1)*(M+1)*3),uv=[],I=[]
 for(let i=0;i<=N;i++)for(let j=0;j<=M;j++)uv.push(j/M,1-i/N);for(let i=0;i<N;i++)for(let j=0;j<M;j++){let a=i*(M+1)+j,b=a+M+1;I.push(a,a+1,b,b,a+1,b+1)}
 geo.setAttribute('position',new T.BufferAttribute(P,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(I);let m=new T.Mesh(geo,mat);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;g.add(m)
 let L=2.5,head=group(g),eye=[-1,1].map(i=>{let e=group(head,i*.066,.034,.035);E(e,0x15100f,0,0,0,.029);E(e,new T.MeshStandardMaterial({color:0xf0b030,emissive:0x7a4a00,roughness:.15}),i*.007,.002,.004,.025);E(e,0x0a0708,i*.027,.002,.01,.006,.019,.006);let b=E(e,new T.MeshStandardMaterial({color:mark,roughness:.7}),-i*.004,.024,0,.036,.012,.046);b.rotation.z=i*.35;return e})
 for(let i of [-1,1])E(head,0x15100f,i*.028,.012,.148,.007,.007,.005);let tg=group(head,0,-.022,.15),tm=new T.MeshStandardMaterial({color:0xc01828,roughness:.3});B(tg,tm,0,0,.06,.014,.007,.12);for(let i of [-1,1]){let q=B(tg,tm,i*.018,.004,.14,.009,.006,.07);q.rotation.y=i*.5}
 let R=s=>{let u=s/L;if(s<.3){let k=s/.3;return k<.12?.03+.045*Math.sqrt(k/.12):k<.55?.075+.028*sin((k-.12)/.43*PI*.62):.1-.046*Math.min(1,(k-.55)/.4)}return (.054+.036*sin(Math.min(1,(s-.3)/1.0)*PI/2))*(1-max(0,(u-.5)/.5)**1.7)+.003}
 let pose=(t,rear=0,am=1)=>{let q=s=>{let u=max(0,1-s/.95),lift=rear*(1-Math.cos(u*PI))/2;return V(am*(.2*sin(s*4.6-t*5.2)*min(1,s*1.3+.12)+.05*sin(t*3.1)*lift),R(max(s,.32))*.86+.72*lift,-s*.8+rear*(.34*u*u-.3*sin(u*PI)))}
  let pts=[];for(let i=0;i<=N;i++)pts.push(q(L*(i/N)**1.15));for(let i=0;i<=N;i++){let a=pts[max(0,i-1)],b=pts[min(N,i+1)],d=a.clone().sub(b).normalize(),sd=V(0,1,0).cross(d);if(sd.length()<.05)sd.set(1,0,0);sd.normalize();let up=d.clone().cross(sd),s=L*(i/N)**1.15,r=R(s),fl=s<.3?.62:.9;if(i==0)r=.002
   for(let j=0;j<=M;j++){let A=PI+j/M*2*PI,o=(i*(M+1)+j)*3,p=pts[i];P[o]=p.x+sd.x*r*sin(A)+up.x*r*fl*cos(A);P[o+1]=p.y+sd.y*r*sin(A)+up.y*r*fl*cos(A);P[o+2]=p.z+sd.z*r*sin(A)+up.z*r*fl*cos(A)}
   if(i==0){let X=q(.12),D=q(0).sub(q(.2)).normalize();head.position.copy(X);head.quaternion.setFromRotationMatrix(new T.Matrix4().lookAt(D,V(),V(0,1,0)))}}
  geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();tg.visible=sin(t*13)>-.2;tg.scale.z=.6+.5*abs(sin(t*13));tg.rotation.x=.35+.2*sin(t*31)}
 return {g,pose}}
const {abs}=Math
