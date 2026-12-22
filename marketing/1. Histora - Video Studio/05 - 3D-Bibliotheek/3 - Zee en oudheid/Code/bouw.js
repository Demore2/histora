// Gereedschap voor de bibliotheek: vormen met afgeronde randen, materialen, samenvoegen tot weinig meshes, inktlijn, rook, vuur en water.
// Werkwijze: maak losse vormen in een groep, zet bewegende delen in los(...), roep aan het eind klaar(root) aan.
import * as T from './three.module.js'
import {ink,gold,metal as METAAL} from './rig.js'
import {NOISE,time} from './env.js'
export {T,ink,gold,time}
export const {sin,cos,PI,max,min,abs,floor,exp,hypot,sqrt,sign,atan2}=Math,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
export const cl=x=>min(1,max(0,x)),mix=(a,b,k)=>a+(b-a)*k,sm=(a,b,x)=>{let t=cl((x-a)/(b-a));return t*t*(3-2*t)}
export const zaad=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}

// ---------- materialen ----------
// soort + kleur. hout(c,plank): plankbreedte 0 = een massieve balk. De nerf loopt langs de langste kant.
export const hout=(c=0x9a6846,pl=0)=>({k:'hout',c,pl}),staal=c=>({k:'staal',c}),verf=c=>({k:'verf',c}),doek=c=>({k:'doek',c}),huid=c=>({k:'huid',c}),touw=(c=0xb39a6c)=>({k:'touw',c}),brons=(c=0xc98a45)=>({k:'metaal',c}),ijzer=(c=0x5b5f6b)=>({k:'metaal',c}),glas=(c=0xffffff)=>({k:'glas',c})
const FR={
 hout:`float pl=vG.w,id=0.,e=0.,j2=0.;if(pl>.01){float q=P.y/pl;id=floor(q);float f=.5-abs(fract(q)-.5);float ww=max(.022,px*.7);e=(1.-smoothstep(ww*.4,ww*1.5,f*pl))*min(1.,.05/max(px,.001)*1.2);float q2=P.x/8.3+id*.37+vG.z*0.;j2=floor(q2);float g=.5-abs(fract(q2)-.5);e=max(e,(1.-smoothstep(ww*.4,ww*1.5,g*8.3))*.8*step(px,.12));}
  float gr=fb(vec3(P.x*.6+id*9.3+j2*3.,P.y*7.+P.x*.25,P.z*7.+id),px*6.,5),kn=fb(vec3(P.x*1.6+id*5.,P.y*3.,P.z*3.+id),px*3.,3);gr=mix(.5,gr,1.-.6*smoothstep(.01,.05,px));D*=(.66+.62*gr)*(.84+.32*h13(vec3(id,j2,5.)))*(1.-.6*e)*(1.-.3*smoothstep(.64,.74,kn));gH=.045*fb(vec3(P.x*.5+id*9.,P.y*4.,P.z*4.+id),px*4.,2)-e*.05;gR=.72+.2*gr;`,
 staal:`float a=fb(P*.45,px*.45,4),b=fb(P*3.1,px*3.1,3),r=smoothstep(.56,.74,fb(vec3(P.x*1.3+P.z*.9,P.y*.16,P.z*1.3-P.x*.4)+7.,px*1.3,4));float s1=.5-abs(fract(P.z/4.7)-.5),s2=.5-abs(fract(P.y/2.35+.3)-.5),w=max(.02,px*.8);float sn=max((1.-smoothstep(w*.3,w*1.3,s1*4.7)),(1.-smoothstep(w*.3,w*1.3,s2*2.35)))*min(1.,.05/max(px,.001));
  D*=(.84+.26*a+.08*b)*(1.-.2*sn);D=mix(D,D*vec3(.78,.62,.52),r*.42);gH=-sn*.02;gR=.55+.25*a+.2*r;`,
 verf:`float a=fb(P*.8,px*.8,4),b=fb(P*4.,px*4.,3);D*=.88+.16*a+.08*b;gR=.6+.2*b;`,
 doek:`float f=fb(vec3(P.x*2.4,P.y*.6,P.z*2.4),px*2.4,4);D*=.76+.44*f;gH=f*.12;gR=.95;`,
 huid:`float f=fb(P*1.1,px*1.1,4),h=fb(vec3(P.x*7.,P.y*2.2,P.z*7.),px*7.,4),q=smoothstep(.52,.58,fb(P*.8+4.,px,3));D*=.66+.6*h;D=mix(D,D*vec3(1.35,1.3,1.2),q*.55);D*=.8+.36*f;gH=h*.05;gR=.92;`,
 touw:`float s=sin(P.x*24.+P.y*18.)*.5+.5;s=mix(s,.5,smoothstep(.04,.14,px));D*=.62+.5*s;gH=s*.02;gR=.95;`,
 metaal:`float a=fb(P*1.6,px*1.6,4);D*=.74+.45*a;gR=roughness+.22*(a-.4);`,
 zeil:`float w=max(.014,px*.7),f=.5-abs(fract(P.x/1.55)-.5),s=(1.-smoothstep(w*.4,w*1.6,f*1.55))*min(1.,.06/max(px,.001)),a=fb(vec3(P.xy*.35,1.),px*.35,4),b=fb(vec3(P.x*6.,P.y*2.,3.),px*6.,3);D*=(.8+.26*a+.1*b)*(1.-.2*s);gH=-s*.02;gR=.95;`,
 mat:`gR=.92;`}
let kop=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aP;varying vec4 vG;').replace('#include <begin_vertex>','#include <begin_vertex>\nvG=aP;')}
export function patroon(m,k){m.onBeforeCompile=s=>{kop(s)
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec4 vG;float gH=0.,gR=.9;${NOISE}\nvec3 bump(vec3 n,float h){vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition),r1=cross(dy,n),r2=cross(n,dx);float d=dot(dx,r1);return normalize(abs(d)*n-sign(d)*(dFdx(h)*r1+dFdy(h)*r2)*.8);}`)
 .replace('#include <color_fragment>',`#include <color_fragment>\n{vec3 P=vG.xyz,D=diffuseColor.rgb;float px=length(fwidth(P));${FR[k]}gH*=1.-smoothstep(.008,.035,px);diffuseColor.rgb=D;}`)
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(gR,.05,1.);').replace('#include <normal_fragment_maps>','normal=bump(normal,gH);')};m.customProgramCacheKey=()=>'bib-'+k;return m}
let MC={};export function materiaal(k,dubbel=false){let id=k+(dubbel?2:'');return MC[id]??=patroon(new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:k=='metaal'?.36:.9,metalness:k=='metaal'?.72:k=='staal'?.12:0,envMapIntensity:k=='metaal'?3:1,side:dubbel?T.DoubleSide:T.FrontSide}),k)}
const inktM=new T.MeshBasicMaterial({color:ink,side:T.BackSide});inktM.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aL;').replace('#include <project_vertex>',`{vec4 q=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 q=instanceMatrix*q;
 #endif
 float d=-(modelViewMatrix*q).z;transformed+=aL.xyz*min(aL.w,clamp(d*.00125,.011,.075));}\n#include <project_vertex>`)}
let soort=m=>m?.k?m:{k:METAAL.has(m)?'metaal':'mat',c:m}

// ---------- vormen ----------
// lijn = maximale dikte van de inktlijn (0 = geen)
function maak(p,g,m,x=0,y=0,z=0,lijn=.05){m=soort(m);let o=new T.Mesh(g,materiaal(m.k=='glas'?'mat':m.k));o.userData={bib:1,...m,lijn};o.position.set(x,y,z);p.add(o);return o}
export const groep=(p,x=0,y=0,z=0)=>{let g=new T.Group;g.position.set(x,y,z);p.add(g);return g}
export const los=(p,x=0,y=0,z=0)=>{let g=groep(p,x,y,z);g.userData.los=1;return g}
function blokGeo(w,h,d,r,s=3){r=min(r,w/2-1e-4,h/2-1e-4,d/2-1e-4);let g=new T.BoxGeometry(1,1,1,s,s,s),a=g.attributes.position,n=g.attributes.normal,H=[w/2,h/2,d/2],v=V(),q=[0,0,0],dd=s==3?[-1,0,0,1]:[-1,-.414,0,0,.414,1]
 for(let i=0;i<a.count;i++){let L=[a.getX(i),a.getY(i),a.getZ(i)].map(c=>Math.round((c+.5)*s)),e=L.map(c=>dd[c]);v.set(...e);if(v.lengthSq()<.01)v.set(n.getX(i),n.getY(i),n.getZ(i));v.normalize();for(let k=0;k<3;k++)q[k]=(L[k]*2<s?-1:1)*(H[k]-r)+v.getComponent(k)*r;a.setXYZ(i,...q);n.setXYZ(i,v.x,v.y,v.z)}return g}
export const blok=(p,m,x,y,z,w,h,d,r=.06,lijn=.05)=>maak(p,blokGeo(w,h,d,r,r>.25?5:3),m,x,y,z,lijn)
export const bol=(p,m,x,y,z,w,h=w,d=w,lijn=.05)=>maak(p,new T.SphereGeometry(1,20,14).scale(w,h,d),m,x,y,z,lijn)
// draaivorm: punten [straal, hoogte]; scherpe knikken krijgen een kleine afronding
export function draai(p,m,x,y,z,pts,{as='y',seg=24,rond=.04,lijn=.05,sx=1}={}){let L=[];pts.forEach((q,i)=>{let a=pts[i-1],b=pts[i+1];if(!a||!b||!rond)return L.push(new T.Vector2(...q));let da=hypot(a[0]-q[0],a[1]-q[1]),db=hypot(b[0]-q[0],b[1]-q[1]),r=min(rond,da*.4,db*.4);if(r<1e-4)return L.push(new T.Vector2(...q))
  let A=[q[0]+(a[0]-q[0])/da*r,q[1]+(a[1]-q[1])/da*r],B=[q[0]+(b[0]-q[0])/db*r,q[1]+(b[1]-q[1])/db*r];L.push(new T.Vector2(...A),new T.Vector2(q[0]*.5+(A[0]+B[0])*.25,q[1]*.5+(A[1]+B[1])*.25),new T.Vector2(...B))})
 let g=new T.LatheGeometry(L,seg);if(L[0].y>L.at(-1).y){}else{};let vol=L.reduce((s,q,i)=>i?s+(q.y-L[i-1].y)*(q.x+L[i-1].x):0,0);if(vol<0){let I=g.index.array;for(let i=0;i<I.length;i+=3)[I[i],I[i+1]]=[I[i+1],I[i]];let n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i))}
 g.scale(sx,1,1);if(as=='z')g.rotateX(PI/2);if(as=='x')g.rotateZ(-PI/2);return maak(p,g,m,x,y,z,lijn)}
export const cil=(p,m,x,y,z,r1,r2,h,{seg=20,as='y',rond=.05,lijn=.05,sx=1}={})=>draai(p,m,x,y,z,[[0,-h/2],[r2,-h/2],[r1,h/2],[0,h/2]],{as,seg,rond,lijn,sx})
export const wielring=(p,m,x,y,z,R,r,{as='x',lijn=.05,seg=28,boog=2*PI}={})=>{let g=new T.TorusGeometry(R,r,8,seg,boog);if(as=='x')g.rotateY(PI/2);if(as=='y')g.rotateX(PI/2);return maak(p,g,m,x,y,z,lijn)}
const OP=V(0,1,0);export function staaf(p,m,a,b,r,r2=r,{seg=8,lijn=.04}={}){a=V(...a);b=V(...b);let d=b.clone().sub(a),g=new T.CylinderGeometry(r2,r,d.length(),seg),o=maak(p,g,m,0,0,0,lijn);o.position.lerpVectors(a,b,.5);o.quaternion.setFromUnitVectors(OP,d.normalize());return o}
export function buis(p,m,pts,r,{seg=0,rseg=8,dicht=false,lijn=.04,taps}={}){let c=new T.CatmullRomCurve3(pts.map(q=>V(...q)),dicht,'centripetal'),n=seg||pts.length*5,g=new T.TubeGeometry(c,n,r,rseg,dicht);if(taps){let a=g.attributes.position;for(let i=0;i<=n;i++){let q=c.getPointAt(i/n),k=taps(i/n);for(let j=0;j<=rseg;j++){let o=i*(rseg+1)+j;a.setXYZ(o,q.x+(a.getX(o)-q.x)*k,q.y+(a.getY(o)-q.y)*k,q.z+(a.getZ(o)-q.z)*k)}}}
 let o=maak(p,g,m,0,0,0,lijn);if(!dicht&&!taps)for(let e of [0,1]){let q=c.getPointAt(e);maak(p,new T.SphereGeometry(r*.99,rseg,5),m,q.x,q.y,q.z,lijn)}return o}
// plaat: omtrek in [a,b], dikte d. vlak: 'xy' (dikte langs z), 'zy' (langs x), 'xz' (langs y)
export function plaat(p,m,x,y,z,pts,d,{vlak='xy',rond=.05,lijn=.05,gaten=[],glad=6}={}){let s=pts instanceof T.Shape?pts:new T.Shape(pts.map(q=>new T.Vector2(...q)));for(let h of gaten)s.holes.push(new T.Path(h.map(q=>new T.Vector2(...q))))
 let r=min(rond,d*.45),g=new T.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:r>.004,bevelSize:r,bevelOffset:-r,bevelThickness:r,bevelSegments:2,curveSegments:glad});g.translate(0,0,-(d-2*r)/2);if(vlak=='zy')g.applyMatrix4(new T.Matrix4().set(0,0,1,0, 0,1,0,0, 1,0,0,0, 0,0,0,1)),draaiOm(g);if(vlak=='xz')g.rotateX(PI/2).scale(1,1,1);return maak(p,g,m,x,y,z,lijn)}
function draaiOm(g){if(!g.index){let n=g.attributes.position.count;g.setIndex([...Array(n).keys()])}let I=g.index.array;for(let i=0;i<I.length;i+=3)[I[i],I[i+1]]=[I[i+1],I[i]];return g}
// vlak uit een formule f(u,v)->[x,y,z]; ap(u,v)->[langs,dwars] voor de nerf; kl(u,v,punt)->kleur
export function vel(p,m,f,nu,nv,{ap,kl,lijn=0,om=false,dubbel=false,glad=false,x=0,y=0,z=0}={}){let P=[],G=[],K=[],I=[],c=new T.Color;m=soort(m);for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){let u=i/nu,v=j/nv,q=f(u,v);P.push(...q);if(ap){let a=ap(u,v,q);G.push(a[0],a[1],a[2]||0,m.pl||0)}if(kl){c.set(kl(u,v,q));K.push(c.r,c.g,c.b)}}
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){let a=i*(nv+1)+j,b=a+nv+1;om?I.push(a,b,a+1,b,b+1,a+1):I.push(a,a+1,b,b,a+1,b+1)}
 let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));if(ap)g.setAttribute('aP',new T.Float32BufferAttribute(G,4));if(kl)g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);g.computeVertexNormals();if(glad){let n=g.attributes.normal,e=.004,a=V(),b=V(),q=V(),k=0;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++,k++){let u=min(1-e,max(e,i/nu)),v=min(1-e,max(e,j/nv));a.set(...f(u+e,v)).sub(q.set(...f(u-e,v)));b.set(...f(u,v+e)).sub(q.set(...f(u,v-e)));om?q.crossVectors(a,b):q.crossVectors(b,a);if(q.lengthSq()>1e-14){q.normalize();n.setXYZ(k,q.x,q.y,q.z)}}}let o=maak(p,g,m,x,y,z,lijn);o.userData.dubbel=dubbel;return o}
// aanvullen van de kenmerken die de materialen nodig hebben
function vul(g,m,nerf=null){let n=g.attributes.position.count,a=g.attributes.position;if(!g.attributes.aP){let A=new Float32Array(n*4);if(m.k=='hout'||m.k=='touw'){g.computeBoundingBox();let s=g.boundingBox.getSize(V()).toArray(),o=[0,1,2].sort((i,j)=>s[j]-s[i]),z=nerf??((s[0]*7.3+s[1]*3.1+s[2]*5.7)%9);for(let i=0;i<n;i++){let q=[a.getX(i),a.getY(i),a.getZ(i)];A.set([q[o[0]]+z,q[o[1]]+(m.pl||0)*50.5*0+s[o[1]]/2,q[o[2]]+z,m.pl||0],i*4)}}else for(let i=0;i<n;i++)A.set([a.getX(i),a.getY(i),a.getZ(i),0],i*4);g.setAttribute('aP',new T.BufferAttribute(A,4))}
 if(!g.attributes.color){let c=new T.Color(m.c),C=new Float32Array(n*3);for(let i=0;i<n;i++)C.set([c.r,c.g,c.b],i*3);g.setAttribute('color',new T.BufferAttribute(C,3))}return g}
// ---------- klaar: voeg per bewegende groep alles samen, met inktlijn ----------
let teller=0
export function klaar(root,{schaduw=true,glasM=null}={}){root.updateMatrixWorld(true);let groepen=[root];root.traverse(o=>{if(o!=root&&o.userData.los)groepen.push(o)})
 for(let G of groepen){let bak={},rand={P:[],L:[],I:[]},weg=[],inv=G.matrixWorld.clone().invert(),v=V(),w=V(),M=new T.Matrix4,N3=new T.Matrix3
  let loop=o=>{for(let k of o.children){if(k.userData.los)continue;if(k.isMesh&&k.userData.bib)weg.push(k);loop(k)}};loop(G)
  for(let o of weg){let u=o.userData,g=vul(o.geometry,u,teller++%23*1.37),id=u.k+(u.dubbel?2:''),b=bak[id]??={P:[],N:[],C:[],A:[],I:[],k:u.k,d:u.dubbel},a=g.attributes,n=a.position.count,s=b.P.length/3;M.multiplyMatrices(inv,o.matrixWorld);N3.getNormalMatrix(M);let fl=M.determinant()<0,wereld=!['hout','touw','doek'].includes(u.k)
   let W=new Float32Array(n*3),Nn=new Float32Array(n*3);for(let i=0;i<n;i++){v.fromBufferAttribute(a.position,i).applyMatrix4(M);w.fromBufferAttribute(a.normal,i).applyMatrix3(N3).normalize();W.set([v.x,v.y,v.z],i*3);Nn.set([w.x,w.y,w.z],i*3);b.P.push(v.x,v.y,v.z);b.N.push(w.x,w.y,w.z);b.C.push(a.color.getX(i),a.color.getY(i),a.color.getZ(i));wereld?b.A.push(v.x,v.y,v.z,0):b.A.push(a.aP.getX(i),a.aP.getY(i),a.aP.getZ(i),a.aP.getW(i))}
   let ix=g.index?g.index.array:[...Array(n).keys()];for(let i=0;i<ix.length;i+=3)fl?b.I.push(s+ix[i+1],s+ix[i],s+ix[i+2]):b.I.push(s+ix[i],s+ix[i+1],s+ix[i+2])
   if(u.lijn){let m=new Map,sr=rand.P.length/3,id2=new Array(n);for(let i=0;i<n;i++){let key=W.slice(i*3,i*3+3).map(q=>Math.round(q*2e3)).join(),q=m.get(key);if(!q)m.set(key,q=[m.size,0,0,0,i]);q[1]+=Nn[i*3];q[2]+=Nn[i*3+1];q[3]+=Nn[i*3+2];id2[i]=q[0]}
    for(let [,x,y,z,i] of m.values()){let l=hypot(x,y,z)||1;rand.P.push(W[i*3],W[i*3+1],W[i*3+2]);rand.L.push(x/l,y/l,z/l,u.lijn)}for(let i=0;i<ix.length;i+=3){let A=id2[ix[i]],B=id2[ix[i+1]],C=id2[ix[i+2]];if(A==B||B==C||A==C)continue;fl?rand.I.push(sr+B,sr+A,sr+C):rand.I.push(sr+A,sr+B,sr+C)}}
   o.parent.remove(o)}
  for(let b of Object.values(bak)){let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(b.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.N,3));g.setAttribute('color',new T.Float32BufferAttribute(b.C,3));g.setAttribute('aP',new T.Float32BufferAttribute(b.A,4));g.setIndex(b.I);let m=new T.Mesh(g,b.k=='glas'?glasM||raamM():materiaal(b.k,b.d));m.castShadow=schaduw&&b.k!='glas';m.receiveShadow=true;G.add(m)}
  if(rand.I.length){let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(rand.P,3));g.setAttribute('aL',new T.Float32BufferAttribute(rand.L,4));g.setIndex(rand.I);g.computeBoundingSphere();let m=new T.Mesh(g,inktM);m.userData.inkt=1;G.add(m)}}
 return root}
// ramen die aan en uit kunnen: licht 0..1
export function raamM(k=0){let m=new T.MeshBasicMaterial({vertexColors:true});m.licht=k=>m.color.setRGB(mix(.05,2.3,k),mix(.085,1.35,k),mix(.13,.52,k));m.licht(k);return m}
// zwerm: hetzelfde ding heel vaak (riemen, luiken, kanonnen), elk met eigen stand
export function zwerm(p,bouw,n){let g=new T.Group;bouw(g);klaar(g);let ms=g.children.map(o=>{let m=new T.InstancedMesh(o.geometry,o.material,n);m.castShadow=o.castShadow;m.receiveShadow=true;m.frustumCulled=false;p.add(m);return m}),o=new T.Object3D;return {n,zet(i,x,y,z,rx=0,ry=0,rz=0,s=1){o.position.set(x,y,z);o.rotation.set(rx,ry,rz,'YXZ');o.scale.setScalar(s);o.updateMatrix();for(let m of ms)m.setMatrixAt(i,o.matrix)},klaar(){for(let m of ms)m.instanceMatrix.needsUpdate=true}}}
// losse mesh met een vorm die elk beeld verandert (zeil, vlag)
export function levend(p,m,nu,nv,f,ap,kl){let q=vel(p,m,f,nu,nv,{ap,kl});let g=vul(q.geometry,q.userData),o=new T.Mesh(g,materiaal(m.k,true));p.remove(q);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;p.add(o);o.vorm=f=>{let a=g.attributes.position,n=0;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)a.setXYZ(n++,...f(i/nu,j/nv));a.needsUpdate=true;g.computeVertexNormals()};return o}
// lijn die elk beeld tussen twee punten wordt gespannen
export function lijn(p,c,r){let o=new T.Mesh(vul(new T.CylinderGeometry(r,r,1,7),{k:'touw',c}),materiaal('touw'));o.castShadow=true;p.add(o);o.van=(a,b)=>{let d=b.clone().sub(a);o.position.lerpVectors(a,b,.5);o.scale.y=max(.001,d.length());o.quaternion.setFromUnitVectors(OP,d.normalize());return o};return o}
// ---------- samengestelde kleine delen ----------
export function reling(p,m,pts,{h=1.8,stap=2.2,r=.05,rijen=2}={}){for(let i=1;i<pts.length;i++){let a=V(...pts[i-1]),b=V(...pts[i]),n=max(1,Math.round(a.distanceTo(b)/stap));for(let k=i==1?0:1;k<=n;k++){let q=a.clone().lerp(b,k/n);staaf(p,m,[q.x,q.y,q.z],[q.x,q.y+h,q.z],r*1.15,r*1.15,{seg:6,lijn:0})}for(let j=1;j<=rijen;j++)staaf(p,m,[a.x,a.y+h*j/rijen,a.z],[b.x,b.y+h*j/rijen,b.z],r,r,{seg:6,lijn:j==rijen?.03:0})}}
export function deur(p,x,y,z,yaw,{c=0x8d99a6,b=2.3,h=4.1,rond=true}={}){let g=groep(p,x,y,z);g.rotation.y=yaw;let s=new T.Shape,r=rond?.42:.05,w=b/2;s.moveTo(-w+r,0);s.lineTo(w-r,0);s.quadraticCurveTo(w,0,w,r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,r);s.quadraticCurveTo(-w,0,-w+r,0);let k=new T.Color(c),d=k.clone().multiplyScalar(.72);plaat(g,verf(d.getHex()),0,.12,.02,s,.12,{rond:.03});let q=plaat(g,verf(c),0,.12+h*.045,.1,s,.12,{rond:.04});q.scale.set(.88,.91,1);cil(g,glas(0xc8d8e0),0,h*.74,.17,.3,.3,.08,{as:'z',seg:16,rond:.02});wielring(g,ijzer(0x4a4e58),0,h*.74,.17,.33,.05,{as:'z',seg:16});for(let i of [-1,1])blok(g,ijzer(0x4a4e58),w*.7,h*.5+i*h*.22,.2,.36,.1,.1,.03,.02);blok(g,ijzer(0x4a4e58),-w*.62,h*.48,.22,.14,.5,.14,.05,.02);return g}
export function patrijs(p,x,y,z,yaw,r=.34,c=0x4a4e58,rnd=1){let g=groep(p,x,y,z);g.rotation.y=yaw;wielring(g,verf(c),0,0,.02,r,r*.2,{as:'z',seg:14,lijn:0});let k=.55+.45*rnd,o=cil(g,glas(new T.Color(k,k*(.85+.15*rnd),k*.9).getHex()),0,0,.0,r*.95,r*.95,.06,{as:'z',seg:14,rond:0,lijn:0});return g}
export function raam(p,x,y,z,yaw,w,h,rnd=1,c=0x5a4a40){let g=groep(p,x,y,z);g.rotation.y=yaw;let k=.5+.5*rnd;blok(g,verf(c),0,0,0,w+.18,h+.18,.08,.03,0);blok(g,glas(new T.Color(k,k*.95,k*.9).getHex()),0,0,.04,w,h,.05,.02,0);return g}
export function opdruk(p,tekst,f,{c='#e9eef0',s='rgba(20,22,30,.85)',px=[512,256]}={}){let cv=document.createElement('canvas');[cv.width,cv.height]=px;let g=cv.getContext('2d');g.font=`900 ${px[1]*.92}px Arial`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=s;g.fillText(tekst,px[0]/2+9,px[1]*.55+9);g.fillStyle=c;g.fillText(tekst,px[0]/2,px[1]*.55);let t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
 let P=[],U=[],I=[];for(let i=0;i<=12;i++)for(let j=0;j<=4;j++){P.push(...f(i/12,j/4));U.push(i/12,j/4)}for(let i=0;i<12;i++)for(let j=0;j<4;j++){let a=i*5+j,b=a+5;I.push(a,b,a+1,b,b+1,a+1)}let q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('uv',new T.Float32BufferAttribute(U,2));q.setIndex(I);q.computeVertexNormals();let o=new T.Mesh(q,new T.MeshStandardMaterial({map:t,transparent:true,roughness:.8,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false}));o.receiveShadow=true;p.add(o);return o}
// ---------- romp: spanten van spiegel (u=0) naar boeg (u=1), t = 0 bij het boord en 1 bij de kiel ----------
export function romp({zs,zb,B,top,kiel,a,b=()=>.5,vorm=(w,t,u)=>w}){let f=(u,t,s=1,uit=0)=>[s*max(0,vorm(B(u)*Math.pow(max(0,1-t**a(u)),b(u)),t,u)+uit),mix(top(u),kiel(u),t),mix(zs(t),zb(t),u)],tv=(u,y)=>cl((top(u)-y)/(top(u)-kiel(u)))
 let uz=(z,y)=>{let l=0,h=1;for(let i=0;i<26;i++){let m=(l+h)/2;f(m,tv(m,y))[2]<z?l=m:h=m}return (l+h)/2},r={f,tv,uz,top,breed:(z,y,uit=0)=>f(uz(z,y),tv(uz(z,y),y),1,uit)[0]}
 r.zij=(z,y,s,uit=0)=>{let w=r.breed(z,y,uit),d=(r.breed(z+.2,y)-r.breed(z-.2,y))/.4;return {p:[s*w,y,z],yaw:atan2(s,-d),w}}
 r.huid=(p,m,{nu=90,nv=26,kl,uit=0,binnen=false,t0=0,t1=1,u0=0,u1=1,lijn=.06,schaal=1}={})=>{for(let s of [-1,1])vel(p,m,(u,t)=>f(mix(u0,u1,u),mix(t0,t1,t),s,uit),nu,nv,{ap:(u,t,q)=>[q[2],t*(t1-t0)*schaal+(s>0?.31:0),s],kl:kl&&((u,t,q)=>kl(q[1],q[2],mix(u0,u1,u))),om:(s>0)!=binnen,lijn:binnen?0:lijn,dubbel:binnen})}
 // banden = [[ondergrens y of (u)=>y, kleur], ...] van boord naar kiel; laatste grens null
 r.banden=(p,m,L,{nu=90,nv=26,uit=0,lijn=.06,schaal=1}={})=>{let vor=u=>0;for(let [y,c] of L){let a=vor,b=y==null?()=>1:u=>max(a(u),tv(u,typeof y=='function'?y(u):y)),n=max(3,Math.round(nv*(b(.5)-a(.5))));vor=b;for(let s of [-1,1])vel(p,{...m,c},(u,t)=>f(u,mix(a(u),b(u),t),s,uit),nu,n,{ap:(u,t,q)=>[q[2],mix(a(u),b(u),t)*schaal+(s>0?.31:0),s],om:s>0,lijn,glad:true})}}
 r.steven=(p,m,rad,{t0=0,t1=1,uit=.02,u=1}={})=>buis(p,m,Array.from({length:13},(_,i)=>{let q=f(u,mix(t0,t1,i/12));return [0,q[1],q[2]+uit*(u?1:-1)]}),rad)
 r.dek=(p,m,yd,{u0=0,u1=1,nu=60,uit=-.05,nv=6}={})=>vel(p,m,(u,v)=>{u=mix(u0,u1,u);let y=yd(u),q=f(u,tv(u,y),1,uit);return [mix(-q[0],q[0],v),y,q[2]]},nu,nv,{ap:(u,v,q)=>[q[2],q[0]+40,0],om:true})
 r.rand=(p,m,rad,{u0=0,u1=1,dy=0,uit=0,n=40,yy}={})=>{for(let s of [-1,1])buis(p,m,Array.from({length:n+1},(_,i)=>{let u=mix(u0,u1,i/n),q=f(u,yy?tv(u,yy(u)):0,s,uit);return [q[0],q[1]+dy,q[2]]}),rad,{seg:n*2})}
 r.lijn=(n=32)=>{let z0=f(0,tv(0,0))[2],z1=f(1,tv(1,0))[2];return {z0,z1,w:Array.from({length:n},(_,i)=>r.breed(mix(z0,z1,i/(n-1)),0))}}
 return r}

// ---------- rook, stof en mondingsvuur ----------
const PT=[];function wolkTex(){if(PT.length)return PT;let r=zaad(5);for(let k=0;k<4;k++){let c=document.createElement('canvas');c.width=c.height=256;let g=c.getContext('2d');for(let i=0;i<170;i++){let a=r()*6.28,d=84*r()**.6,q=(10+34*r())*(1-d/150),x=128+cos(a)*d,y=128+sin(a)*d,l=floor(190+65*cl(.9-(y-70)/190+.2*(r()-.5))),G=g.createRadialGradient(x,y,0,x,y,q);G.addColorStop(0,`rgba(${l},${l},${l},${.18+.16*r()})`);G.addColorStop(1,`rgba(${l},${l},${l},0)`);g.fillStyle=G;g.fillRect(x-q,y-q,2*q,2*q)}let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;PT.push(t)}return PT}
export function wolken(p,n,c,s=3){let r=zaad(s),t=wolkTex();return Array.from({length:n},(_,i)=>{let o=new T.Sprite(new T.SpriteMaterial({map:t[i%4],color:c,transparent:true,depthWrite:false,rotation:r()*6.28}));o.userData.r=[r(),r(),r(),r()];o.visible=false;p.add(o);return o})}
// doorlopende rookpluim: wind = verplaatsing over de hele levensduur
export function pluim(p,{n=30,c=0x8d8790,plek=[0,0,0],wind=[0,8,-26],r=[1.2,6],leven=5,dicht=.75,s=3}={}){let L=wolken(p,n,c,s);return t=>L.forEach((o,i)=>{let [a,b,d,e]=o.userData.r,k=((t/leven+i/n)%1+1)%1,q=k**.85;o.visible=true;o.position.set(plek[0]+wind[0]*q+(a-.5)*r[1]*.8*k,plek[1]+wind[1]*(1-(1-k)**1.8)+(b-.5)*r[1]*.5*k,plek[2]+wind[2]*q+(d-.5)*r[1]*.5*k);o.scale.setScalar(mix(r[0],r[1],k**.7)*(.8+.4*e)*1.6);o.material.rotation=e*6.28+k*(a-.5)*2;o.material.opacity=dicht*sm(0,.05,k)*(1-k)**1.3})}
export function stoot(L,t,x,y,z,{r=1,uit=1.6,op=.8,leven=1.1,dicht=.7,dir=[0,0,0]}={}){L.forEach(o=>{let [a,b,c,d]=o.userData.r,k=t/(leven*(.6+.6*b));o.visible=t>0&&k<1;if(!o.visible)return;let q=1-(1-k)**2.4,A=a*2*PI;o.position.set(x+cos(A)*uit*c*q+dir[0]*q*(.4+b),y+op*d*q+dir[1]*q*(.4+b),z+sin(A)*uit*c*q+dir[2]*q*(.4+b));o.scale.setScalar(r*(.4+q*(.8+b)));o.material.opacity=dicht*(1-k)**1.4})}
const vuurM=[[3.6,2.6,1.2],[4.2,1.5,.28]].map(c=>new T.MeshBasicMaterial({color:new T.Color(...c),transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}))
// mondingsvuur langs +z vanaf de monding; zet(t) met t = seconden na het schot
export function mondingsvuur(p,s=1,licht=true){let g=groep(p),f=groep(g),r=zaad(11);for(let k=0;k<2;k++)for(let i=0;i<9;i++){let a=i*2.4+k,h=(k?1.6:2.6)*(.6+.8*r())*s*(i==0?1.5:1),q=new T.Mesh(new T.ConeGeometry(.34*s*(k?1.3:.7),h,7).rotateX(PI/2).translate(0,0,h*.5),vuurM[k]);q.rotation.set(-sin(a)*(i?.62:0),cos(a)*(i?.62:0),0);f.add(q)}let b=new T.Mesh(new T.SphereGeometry(.55*s,12,8),vuurM[0]);f.add(b);f.visible=false
 let L=licht?new T.PointLight(0xffa050,0,26*s):null;if(L){g.add(L);L.position.z=1.5*s}let W=wolken(g,16,0xd9d2cc,floor(s*8)+6);return {g,zet(t){let k=t>=0&&t<.15?1-t/.15:0;f.visible=k>0;f.scale.set(.6+.6*k,.6+.6*k,1.25-.5*k);if(L)L.intensity=k*160*s;stoot(W,t,0,0,.8*s,{r:2.5*s,uit:1.5*s,op:1.5*s,leven:2.6,dicht:.8,dir:[0,.4*s,3.6*s]})}}}
export const terugslag=t=>t<0?0:t<.05?t/.05:exp(-(t-.05)*4.5)

// ---------- water: echte golven, schuim rond de romp, hekgolf; open boten lopen niet vol ----------
const MAXS=3,NC=32
export function zeewater(parent,{maat=420,seg=230,amp=.17,deep='#0b4668',shal='#2b8fa8',lucht='#bfd9ec',schuim=.5,ruw=.12}={}){
 let k=c=>new T.Color(c),U={cD:{value:k(deep)},cS:{value:k(shal)},cK:{value:k(lucht)},fo:{value:schuim},am:{value:amp},tm:time,ks:{value:new T.Vector3()},nS:{value:0},iM:{value:Array.from({length:MAXS},()=>new T.Matrix4)},sA:{value:Array.from({length:MAXS},()=>new T.Vector4)},cw:{value:new Float32Array(MAXS*NC)}}
 let g=new T.PlaneGeometry(maat,maat,seg,seg);g.rotateX(-PI/2);let a=g.attributes.position;for(let i=0;i<a.count;i++){let s=x=>x*(.35+.65*min(1,abs(x)/(maat/2)));a.setX(i,s(a.getX(i)));a.setZ(i,s(a.getZ(i)))}
 let m=new T.MeshStandardMaterial({color:0xffffff,roughness:ruw});const GOLF=`float golf(vec2 p){float t=tm;return am*(sin(p.x*.55+t*1.7)+.8*sin(p.y*.72-t*1.3+p.x*.3)+.45*sin((p.x+p.y)*1.3+t*2.3)+1.1*sin(p.x*.15+p.y*.19+t*.9));}`
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nvarying vec3 wP;uniform float tm,am;${GOLF}`).replace('#include <begin_vertex>','vec3 transformed=position;{vec2 w=(modelMatrix*vec4(position,1.)).xz;transformed.y+=golf(w);}').replace('#include <project_vertex>','#include <project_vertex>\nwP=(modelMatrix*vec4(transformed,1.)).xyz;')
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 wP;uniform vec3 cD,cS,cK;uniform float fo,tm,am;uniform vec3 ks;uniform int nS;uniform mat4 iM[${MAXS}];uniform vec4 sA[${MAXS}];uniform float cw[${MAXS*NC}];${NOISE}${GOLF}
 vec3 wn;float ff,gF,gS;float hh(vec2 p,float px){return fb(vec3(p*.55,tm*.5),px*.55,3)+.6*fb(vec3(p*1.6+vec2(tm*.5,-tm*.3),tm*.9),px*1.6,4);}`)
 .replace('#include <map_fragment>',`{vec2 q=wP.xz;float px=length(fwidth(q)),e=.05+px*.6,a=hh(q,px);vec2 g=vec2(hh(q+vec2(e,0),px)-a,hh(q+vec2(0,e),px)-a)/e;vec2 G=vec2(golf(q+vec2(.1,0.))-golf(q),golf(q+vec2(0.,.1))-golf(q))/.1;vec3 v=normalize(cameraPosition-wP);wn=normalize(vec3(-g.x*.5-G.x,1.,-g.y*.5-G.y));ff=pow(1.-max(dot(wn,v),0.),4.);
 gF=smoothstep(.62,.8,fb(vec3(q*1.1,tm*.35),px*1.1,5)+.3*(a-.75)+.12*(golf(q)/max(am,.01)-1.2))*fo;gS=1.;
 for(int i=0;i<${MAXS};i++){if(i>=nS)break;vec3 l=(iM[i]*vec4(wP,1.)).xyz;float z0=sA[i].x,z1=sA[i].y,sp=sA[i].z,zz=(l.z-z0)/(z1-z0),c=clamp(zz,0.,1.)*${(NC-1).toFixed(1)};int j=int(floor(c));int j2=min(j+1,${NC-1});float w=mix(cw[i*${NC}+j],cw[i*${NC}+j2],fract(c));float dz=max(0.,max(z0-l.z,l.z-z1)),d=dz>0.?length(vec2(dz,max(0.,abs(l.x)-w))):abs(l.x)-w;
  if(sA[i].w>.5&&dz<=0.&&d<-.1)discard;
  float L=z1-z0,s=max(0.,z1-l.z),n=fb(vec3(l.x*.9,(l.z+tm*sp*3.)*.55,tm*.4),px*.9,5),n2=fb(vec3(l.x*2.6,(l.z+tm*sp*3.)*1.7,tm*.7),px*2.6,4);
  float w1=.16+.1*sp+sp*min(1.5,.028*L)*smoothstep(-.02*L,.015*L,s)*exp(-s/(L*.07))+sp*.55*smoothstep(0.,.25*L,s);float f=smoothstep(w1,0.,d)*smoothstep(.34,.56,n2+.25*smoothstep(w1,0.,d));
  float vb=abs(abs(l.x)-(.25+s*.27)),bw=.3+.045*s;f=max(f,sp*smoothstep(bw,0.,vb)*step(l.z,z1+.4)*exp(-s/(L*.55))*smoothstep(.4,.62,n+.12)*step(0.,d));
  float b=max(0.,z0-l.z),hw=cw[i*${NC}+3]*.9+.35+b*.07;f=max(f,sp*step(l.z,z0+.3)*smoothstep(hw,hw*.35,abs(l.x))*exp(-b/(L*.75))*smoothstep(.36,.6,n*.6+n2*.5));
  f*=mix(.12+.3*smoothstep(.5,.7,n),1.,smoothstep(-1.1,-.12,d));gF=max(gF,clamp(f*1.15,0.,1.));gS*=1.-.55*exp(-max(d,0.)*1.1/(1.+.02*L));}
 if(ks.z>.5){float n=fb(vec3(q*.9,tm*.25),px*.9,4),d=wP.y-(q.y-ks.x)*ks.y+.16*sin(tm*1.1+n*5.);gF=max(gF,smoothstep(.62,.12,d+.5*(n-.5))*smoothstep(.3,.5,n+.45*smoothstep(.4,.1,d)));gF=max(gF,.8*smoothstep(.09,0.,abs(d-.95-.35*sin(tm*.7+q.x*.12)))*smoothstep(.42,.6,n));}diffuseColor.rgb*=mix(mix(cD,cS,smoothstep(.45,1.1,a))*gS,vec3(.95),gF);ff*=1.-gF;}`)
 .replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(wn,0.)).xyz);').replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,.9,gF);').replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,cK*mix(.45,1.,gS),clamp(ff*.85+.04*(1.-gF),0.,.8));\n#include <opaque_fragment>')};m.customProgramCacheKey=()=>'bibzee'
 let o=new T.Mesh(g,m);o.receiveShadow=true;o.frustumCulled=false;parent.add(o);let S=[]
 let h=(x,z,t=time.value)=>U.am.value*(sin(x*.55+t*1.7)+.8*sin(z*.72-t*1.3+x*.3)+.45*sin((x+z)*1.3+t*2.3)+1.1*sin(x*.15+z*.19+t*.9))
 return {m:o,h,U,
  // schip(en) aanmelden: snelheid 0..1 bepaalt het schuim. Elk beeld opnieuw aanroepen na het verplaatsen.
  schepen(L){U.nS.value=min(MAXS,L.length);L.slice(0,MAXS).forEach(({o,snelheid=0},i)=>{let r=o.waterlijn;o.updateWorldMatrix(true,false);U.iM.value[i].copy(o.matrixWorld).invert();U.sA.value[i].set(r.z0,r.z1,snelheid,r.open?1:0);r.w.forEach((w,j)=>U.cw.value[i*NC+j]=w)})},
  // laat een schip meedeinen op de golven
  drijf(o,x,z,yaw=0,{k=1,L=null}={}){let r=o.waterlijn,l=L||(r.z1-r.z0)*.36,b=max(...r.w)*.8,c=cos(yaw),s=sin(yaw),p=(a,d)=>h(x+s*a+c*d,z+c*a-s*d),v=p(l,0),a=p(-l,0),q=p(0,b),w=p(0,-b),y=(v+a+q+w)/4;o.position.set(x,y*k,z);o.rotation.set(-atan2(v-a,2*l)*k,yaw,atan2(q-w,2*b)*k*.6,'YXZ');return y}}}
