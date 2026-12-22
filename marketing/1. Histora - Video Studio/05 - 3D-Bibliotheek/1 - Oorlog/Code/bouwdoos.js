// Bouwdoos voor de 3D-bibliotheek: afgeronde vormen, verf, gelijkmatige contour, rupsband, rook en mondingsvuur.
// Alles wat je met m() neerzet wordt door plak() per bewegend deel samengevoegd tot een paar meshes.
import * as T from './three.module.js'
import {ink} from './rig.js'
import {NOISE,time} from './env.js'
export {T,ink,time}
export const {sin,cos,PI,max,min,abs,floor,hypot,sqrt,sign,exp,atan2,round}=Math
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),cl=x=>min(1,max(0,x)),s=x=>cl(x)**2*(3-2*cl(x)),mix=(a,b,k)=>a+(b-a)*k
export const M=2.14 // 1 meter = 2,14 eenheden: het poppetje is 3,75 hoog en stelt iemand van 1,75 m voor
export const G=21   // zwaartekracht in eenheden per s² (9,81 x M)
const rng=z=>{let a=z*7919+13;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export {rng}

// ---------- materialen ----------
const STER=`float ster5(vec2 p,float r){const vec2 a=vec2(.809017,-.587785),b=vec2(-.809017,-.587785);p.x=abs(p.x);p-=2.*max(dot(a,p),0.)*a;p-=2.*max(dot(b,p),0.)*b;p.x=abs(p.x);p.y-=r;vec2 c=.4*vec2(-a.y,a.x)-vec2(0.,1.);float h=clamp(dot(p,c)/dot(c,c),0.,r);return length(p-c*h)*sign(p.y*c.x-p.x*c.y);}`
// oQ = plek in het bewegende deel (verf zwemt dus niet mee), oN = normaal in het deel, n = wereldnormaal
export function stof(c,frag,o={}){let m=new T.MeshStandardMaterial({color:c,roughness:.8,...o});m.onBeforeCompile=q=>{
 q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP,wN,oQ,oN;').replace('#include <project_vertex>',`#include <project_vertex>
 {mat4 K=modelMatrix;
 #ifdef USE_INSTANCING
 K=modelMatrix*instanceMatrix;
 #endif
 oQ=position;oN=normal;wP=(K*vec4(transformed,1.)).xyz;wN=normalize(mat3(K)*objectNormal);}`)
 q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 wP,wN,oQ,oN;vec3 gN;float gR;${NOISE}${STER}`).replace('#include <map_fragment>',`{vec3 n=normalize(wN)*(gl_FrontFacing?1.:-1.);float px=length(fwidth(oQ));gN=n;gR=roughness;${frag}}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(gN,0.)).xyz);')};m.customProgramCacheKey=()=>frag;return m}
const f=x=>Number(x).toFixed(3),rgb=c=>{let q=new T.Color(c);return `vec3(${f(q.r)},${f(q.g)},${f(q.b)})`}
// verf: vlekkerig, modder tot hoogte `modder`, stof op vlakke delen, `sterren` geprojecteerd, `naad` = plaatnaden om de zoveel eenheden
export function verf(c,{modder=0,stofK=.3,sterren=[],naad=[],banden=[],glans=.66,metaal=0,schaal=1}={}){
 let g=`float a=fb(oQ*${f(1.1*schaal)},px*${f(1.1*schaal)},4),b=fb(oQ*${f(7*schaal)},px*${f(7*schaal)},3);diffuseColor.rgb*=.8+.26*a+.16*b;gR=roughness+.22*(b-.5);`
 for(let [as,d,w=.022] of naad)g+=`{float e=abs(fract(oQ.${as}/${f(d)})-.5)*${f(d)};diffuseColor.rgb*=1.-.26*(1.-smoothstep(${f(w)},${f(w)}+px*1.5,e))*(1.-smoothstep(.05,.25,px));}`
 for(let [as,a,b,k] of banden)g+=`if(oQ.${as}>${f(a)}&&oQ.${as}<${f(b)})diffuseColor.rgb=${rgb(k)}*(.8+.3*b);`
 for(let {as='x',u=0,v=0,r=1,kant=0,cirkel=0,kleur=0xf3efe2} of sterren){let uv=as=='x'?'oQ.zy':as=='y'?'oQ.xz':'oQ.xy'
  g+=`{vec2 p=${uv}-vec2(${f(u)},${f(v)});float d=ster5(p,${f(r)});${cirkel?`float l=length(p);d=min(d,abs(l-${f(r*1.2)})-${f(r*.075)});`:''}float k=(1.-smoothstep(-px,px,d))*${kant?`step(.25,oN.${as}*${f(kant)})`:`step(.25,abs(oN.${as}))`}*(.72+.28*smoothstep(.3,.5,b+.1*a));diffuseColor.rgb=mix(diffuseColor.rgb,${rgb(kleur)}*(.85+.2*a),k);}`}
 g+=`float du=smoothstep(.5,.95,n.y)*smoothstep(.35,.7,a)*${f(stofK)};diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.37,.25),du);`
 if(modder)g+=`float mo=smoothstep(${f(modder)},${f(modder*.25)},oQ.y+1.5*(a-.5)+.4*(b-.5))*.75;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.14,.085)*(.7+.6*b),mo);gR=mix(gR,.96,mo);`
 return stof(c,g,{roughness:glans,metalness:metaal,envMapIntensity:metaal?2.4:1})}
export const staal=(c=0x4a4e58,r=.42)=>new T.MeshStandardMaterial({color:c,metalness:.62,roughness:r,envMapIntensity:2.6})
export const messing=(c=0xd8a24a)=>new T.MeshStandardMaterial({color:c,metalness:.78,roughness:.28,envMapIntensity:3.2})
export const rubber=()=>stof(0x2b292d,`float a=fb(oQ*5.,px*5.,4);diffuseColor.rgb*=.75+.5*a;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.22,.17,.12),smoothstep(.45,.75,a)*.45);`,{roughness:.95})
export const hout=(c=0x8a5530,as='z',k=1)=>stof(c,`float L=oQ.${as};vec3 q=oQ*${f(14*k)};q.${as}=L*${f(1.3*k)};float g=fb(q,px*${f(9*k)},5);diffuseColor.rgb*=.55+.85*g;gR=.5+.35*g;`,{roughness:.6})
export const doek=c=>stof(c,`float a=fb(oQ*vec3(1.6,.9,1.6),px*1.6,4),b=fb(oQ*6.,px*6.,3);diffuseColor.rgb*=.72+.36*a+.16*b;float q0=fb(oQ*vec3(2.2,1.,2.2),px*2.2,3);gN=normalize(n+vec3(fb(oQ*vec3(2.2,1.,2.2)+vec3(.15,0.,0.),px*2.2,3)-q0,0.,fb(oQ*vec3(2.2,1.,2.2)+vec3(0.,0.,.15),px*2.2,3)-q0)*1.5);`,{roughness:.98,side:T.DoubleSide})
export const glas=(c=0xbfe0ea,o=.2)=>new T.MeshPhysicalMaterial({color:c,transparent:true,opacity:o,roughness:.06,envMapIntensity:4,side:T.DoubleSide,depthWrite:false})
export const donker=new T.MeshStandardMaterial({color:0x1b1920,roughness:1,side:T.DoubleSide})
export const lamp=()=>new T.MeshStandardMaterial({color:0xfff3d0,emissive:0xffe2a0,emissiveIntensity:.35,roughness:.15,envMapIntensity:3})

// ---------- vormen ----------
export function rbox(w,h,d,r=.06,k=2){r=min(r,w/2-1e-4,h/2-1e-4,d/2-1e-4);let n=2*k+1,g=new T.BoxGeometry(2,2,2,n,n,n),p=g.attributes.position,q=g.attributes.normal,H=[w/2-r,h/2-r,d/2-r]
 for(let i=0;i<p.count;i++){let a=[p.getX(i),p.getY(i),p.getZ(i)],e=a.map(x=>sign(x)*max(0,(abs(x)-1/n)/(1-1/n))),l=hypot(...e);e=e.map(x=>x/l);q.setXYZ(i,...e);p.setXYZ(i,...a.map((x,j)=>sign(x)*H[j]+e[j]*r))}return g}
const richt=(g,as)=>as=='z'?g.rotateX(PI/2):as=='x'?g.rotateZ(-PI/2):g
// draaivorm uit [straal, hoogte] met scherpe randen waar het profiel knikt
export function draai(P,seg=28,as='y',boog=2*PI){P=P.filter((p,i)=>!i||hypot(p[0]-P[i-1][0],p[1]-P[i-1][1])>1e-5);let A=0;for(let i=1;i<P.length;i++)A+=(P[i][0]+P[i-1][0])/2*(P[i][1]-P[i-1][1]);if(A<0)P=P.slice().reverse()
 let N=P.slice(1).map((p,i)=>{let a=p[0]-P[i][0],b=p[1]-P[i][1],l=hypot(a,b);return [b/l,-a/l]}),pos=[],nor=[],ix=[],av=(a,b)=>{if(!b||a[0]*b[0]+a[1]*b[1]<.78)return a;let x=a[0]+b[0],y=a[1]+b[1],l=hypot(x,y);return [x/l,y/l]}
 N.forEach((n,i)=>{let a=P[i],b=P[i+1],na=av(n,N[i-1]),nb=av(n,N[i+1]),o=pos.length/3;for(let j=0;j<=seg;j++){let t=j/seg*boog,S=sin(t),C=cos(t);pos.push(a[0]*S,a[1],a[0]*C,b[0]*S,b[1],b[0]*C);nor.push(na[0]*S,na[1],na[0]*C,nb[0]*S,nb[1],nb[0]*C);if(j<seg){let k=o+j*2;ix.push(k,k+2,k+1,k+1,k+2,k+3)}}})
 let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(ix);return richt(g,as)}
// cilinder met afgeschuinde randen
export const cil=(r,h,as='y',{R=r,b=min(.04,r*.3,h*.3),seg=24}={})=>draai([[0,-h/2],[R-b,-h/2],[R,-h/2+b],[r,h/2-b],[r-b,h/2],[0,h/2]],seg,as)
export const ring=(r,d,h,as='y',seg=28)=>{let b=min(d,h)*.2;return draai([[r-d,-h/2],[r-b,-h/2],[r,-h/2+b],[r,h/2-b],[r-b,h/2],[r-d+b,h/2],[r-d,h/2-b],[r-d,-h/2]],seg,as)}
export const bol=(r,a=20,b=14)=>new T.SphereGeometry(r,a,b)
export const torus=(R,r,as='z',a=10,b=32,boog=2*PI)=>{let g=new T.TorusGeometry(R,r,a,b,boog);return as=='y'?g.rotateX(PI/2):as=='x'?g.rotateY(PI/2):g}
export const buis=(P,r,{n=P.length*8,seg=8,dicht=false,recht=false}={})=>{let C=P.map(p=>V(...p)),c;if(recht){c=new T.CurvePath;for(let i=1;i<C.length;i++)c.add(new T.LineCurve3(C[i-1],C[i]))}else c=new T.CatmullRomCurve3(C,dicht,'centripetal');return new T.TubeGeometry(c,n,r,seg,dicht)}
// staaf van a naar b
export const staaf=(a,b,r,R=r)=>{let A=V(...a),d=V(...b).sub(A),l=d.length(),g=cil(R,l,'y',{R:r,seg:12});g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));let c=A.addScaledVector(d,l/2);return g.translate(c.x,c.y,c.z)}
export function rond(P,r=.2,k=5){let o=[];P.forEach((p,i)=>{let a=P[(i+P.length-1)%P.length],b=P[(i+1)%P.length],R=p[2]??r,u=[a[0]-p[0],a[1]-p[1]],v=[b[0]-p[0],b[1]-p[1]],lu=hypot(...u),lv=hypot(...v),q=min(R,lu*.48,lv*.48);if(q<1e-3){o.push([p[0],p[1]]);return}
 let A=[p[0]+u[0]/lu*q,p[1]+u[1]/lu*q],B=[p[0]+v[0]/lv*q,p[1]+v[1]/lv*q];for(let j=0;j<=k;j++){let t=j/k;o.push([(1-t)**2*A[0]+2*t*(1-t)*p[0]+t*t*B[0],(1-t)**2*A[1]+2*t*(1-t)*p[1]+t*t*B[1]])}});return o}
const kl=(x,y,z)=>round(x*2e3)+'_'+round(y*2e3)+'_'+round(z*2e3)
export function glad(g,hoek=.6){g=g.index?g.toNonIndexed():g;g.computeVertexNormals();let p=g.attributes.position,n=g.attributes.normal,D=new Map,c=cos(hoek),N=new Float32Array(p.count*3),O=new Float32Array(p.count),a0=V(),b0=V(),c0=V();for(let i=0;i<p.count;i+=3){a0.fromBufferAttribute(p,i);b0.fromBufferAttribute(p,i+1).sub(a0);c0.fromBufferAttribute(p,i+2).sub(a0);O[i]=O[i+1]=O[i+2]=b0.cross(c0).length()}for(let i=0;i<p.count;i++){let k=kl(p.getX(i),p.getY(i),p.getZ(i)),q=D.get(k);q?q.push(i):D.set(k,[i])}
 for(let L of D.values())for(let i of L){let x=0,y=0,z=0,a=n.getX(i),b=n.getY(i),d=n.getZ(i);for(let j of L){let u=n.getX(j),v=n.getY(j),w=n.getZ(j);if(a*u+b*v+d*w>c){x+=u*O[j];y+=v*O[j];z+=w*O[j]}}let l=hypot(x,y,z)||1;N.set([x/l,y/l,z/l],i*3)}g.setAttribute('normal',new T.BufferAttribute(N,3));return g}
// plaat uit een omtrek. as 'z': omtrek [x,y], dikte langs z. as 'x': omtrek [z,y] (zijaanzicht), dikte langs x. as 'y': omtrek [x,z], dikte langs y
export function plaat(P,d,{b=min(.04,d*.3),gaten=[],as='z',r=0}={}){let sh=new T.Shape((r?rond(P,r):P).map(p=>new T.Vector2(p[0],p[1])));for(let h of gaten)sh.holes.push(new T.Path(h.map(p=>new T.Vector2(p[0],p[1]))))
 let g=glad(new T.ExtrudeGeometry(sh,{depth:d-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:2,curveSegments:10}).translate(0,0,-d/2+b));return as=='x'?g.rotateY(-PI/2):as=='y'?g.rotateX(PI/2):g}
export const cirkel=(r,n=20,x=0,y=0)=>Array.from({length:n},(_,i)=>[x+r*cos(i/n*2*PI),y+r*sin(i/n*2*PI)])
// huid over ringen van punten (gesloten rondom). kies(i,j) laat vlakken weg of juist over
export function huid(R,{kies,deksel=true}={}){let n=R[0].length,pos=[],ix=[],W=[];for(let r of R)for(let p of r)pos.push(p.x,p.y,p.z)
 for(let i=0;i<R.length-1;i++)for(let j=0;j<n;j++){let a=i*n+j,b=i*n+(j+1)%n,c=a+n,d=b+n;W.push([i,j,a,b,d,c])}
 let vol=0,P=k=>V(pos[k*3],pos[k*3+1],pos[k*3+2]),mid=V();for(let r of R)for(let p of r)mid.add(p);mid.divideScalar(R.length*n);for(let w of W){let a=P(w[2]).sub(mid),b=P(w[3]).sub(mid),c=P(w[4]).sub(mid);vol+=a.dot(b.cross(c))}
 let fl=vol<0,T3=[];for(let [i,j,a,b,d,c] of W){let q=fl?[a,d,b,a,c,d]:[a,b,d,a,d,c];ix.push(...q);T3.push([i,j,q])}
 if(deksel)for(let e of [0,R.length-1]){let c=V();for(let p of R[e])c.add(p);c.divideScalar(n);let k=pos.length/3;pos.push(c.x,c.y,c.z);for(let j=0;j<n;j++){let a=e*n+j,b=e*n+(j+1)%n,o=(e==0)!=fl;let q=o?[k,b,a]:[k,a,b];ix.push(...q);T3.push([e?R.length:-1,j,q])}}
 let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();if(kies)g.setIndex(T3.filter(([i,j])=>kies(i,j)).flatMap(q=>q[2]));return g}
const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)
// romp: doorsneden [z, y-midden, halve breedte, omhoog, omlaag, hoekigheid(2=ellips)]. geeft ringen terug
export function romp(S,{per=6,n=36}={}){let out=[],m=S[0].length;for(let i=0;i<S.length-1;i++)for(let k=0;k<(i==S.length-2?per+1:per);k++){let t=k/per,q=[];for(let c=0;c<6;c++){let v=j=>S[min(S.length-1,max(0,j))][c]??2;q.push(cr(v(i-1),v(i),v(i+1),v(i+2),t))}q[0]=mix(S[i][0],S[i+1][0],t);out.push(q)}
 return out.map(([z,y,w,u,d,e])=>Array.from({length:n},(_,j)=>{let a=j/n*2*PI,S=sin(a),C=cos(a),k=2/e;return V(max(.001,w)*sign(S)*abs(S)**k,y+max(.001,C>0?u:d)*sign(C)*abs(C)**k,z)}))}
// vleugel: doorsneden [x, neus-z, staart-z, y, dikte]
const PROF=[[0,0],[.02,.32],[.07,.6],[.18,.9],[.34,1],[.55,.82],[.78,.46],[1,.05]]
export const vleugel=(S,as='x')=>S.map(([x,a,b,y,d])=>[...PROF.map(([u,v])=>[u,v*.56]),...PROF.slice(1,-1).reverse().map(([u,v])=>[u,-v*.44])].map(([u,v])=>as=='x'?V(x,y+v*d,mix(a,b,u)):V(y+v*d,x,mix(a,b,u))))

// vloeiend tussen vleugeldoorsneden
export const glijd=(S,per=4)=>S.slice(0,-1).flatMap((_,i)=>Array.from({length:per},(_,k)=>S[0].map((_,c)=>{let v=j=>S[min(S.length-1,max(0,j))][c];return c?cr(v(i-1),v(i),v(i+1),v(i+2),k/per):mix(v(i),v(i+1),k/per)}))).concat([S[S.length-1]])

// ---------- opbouw ----------
let dikte=.03;export const lijn=d=>{dikte=d}
export const m=(p,g,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0,o=dikte)=>{let a=new T.Mesh(g,mat);a.position.set(x,y,z);a.rotation.set(rx,ry,rz);a.userData.o=mat.transparent?0:o;p.add(a);return a}
export const deel=(p,x=0,y=0,z=0)=>{let g=new T.Group;g.userData.deel=true;g.position.set(x,y,z);p.add(g);return g}
export const vak=(p,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{let g=new T.Group;g.position.set(x,y,z);g.rotation.set(rx,ry,rz);p.add(g);return g}
export const los=o=>{o.userData.los=true;return o}
function buiten(g){if(g.userData.sn)return g.userData.sn;let p=g.attributes.position,n=g.attributes.normal,D=new Map;for(let i=0;i<p.count;i++){let k=kl(p.getX(i),p.getY(i),p.getZ(i)),v=[n.getX(i),n.getY(i),n.getZ(i)],q=D.get(k);if(!q)D.set(k,q=[]);if(!q.some(u=>u[0]*v[0]+u[1]*v[1]+u[2]*v[2]>.97))q.push(v)}
 let o=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){let q=D.get(kl(p.getX(i),p.getY(i),p.getZ(i))),x=0,y=0,z=0;for(let v of q){x+=v[0];y+=v[1];z+=v[2]}let l=hypot(x,y,z);if(l<.1){[x,y,z]=[n.getX(i),n.getY(i),n.getZ(i)];l=1}o.set([x/l,y/l,z/l],i*3)}return g.userData.sn=o}
export const contour=new T.MeshBasicMaterial({color:ink,side:T.BackSide});contour.onBeforeCompile=q=>{q.vertexShader='attribute vec3 sn;\n'+q.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position+sn;')};contour.customProgramCacheKey=()=>'contour'
function voeg(L,metSn){let n=0,k=0;for(let l of L){n+=l.g.attributes.position.count;k+=l.g.index?l.g.index.count:l.g.attributes.position.count}
 let P=new Float32Array(n*3),N=new Float32Array(n*3),I=new Uint32Array(k),b=0,c=0,v=V(),nm=new T.Matrix3
 for(let {g,w,o} of L){let p=g.attributes.position,q=metSn?buiten(g):g.attributes.normal.array,fl=w.determinant()<0;nm.getNormalMatrix(w)
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(w);P.set([v.x,v.y,v.z],(b+i)*3);v.set(q[i*3],q[i*3+1],q[i*3+2]).applyMatrix3(nm).normalize();if(metSn)v.multiplyScalar(o);N.set([v.x,v.y,v.z],(b+i)*3)}
  let m=g.index?g.index.count:p.count,ix=i=>b+(g.index?g.index.array[i]:i);for(let i=0;i<m;i+=3){I[c++]=ix(i);I[c++]=ix(fl?i+2:i+1);I[c++]=ix(fl?i+1:i+2)}b+=p.count}
 let g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute(metSn?'sn':'normal',new T.BufferAttribute(N,3));g.setIndex(new T.BufferAttribute(I,1));return g}
export function plak(root){root.updateMatrixWorld(true);let D=[];root.traverse(o=>{if(o===root||o.userData.deel)D.push(o)})
 for(let d of D){let inv=d.matrixWorld.clone().invert(),L=[],ga=o=>{for(let c of o.children){if(c.userData.deel||c.userData.los)continue;if(c.isMesh)L.push(c);ga(c)}};ga(d);if(!L.length)continue
  let B=new Map,O=[];for(let c of L){let e={g:c.geometry,w:inv.clone().multiply(c.matrixWorld),o:c.userData.o};if(!B.has(c.material))B.set(c.material,[]);B.get(c.material).push(e);if(e.o)O.push(e)}
  for(let c of L)c.removeFromParent();for(let [mat,E] of B){let a=los(new T.Mesh(voeg(E),mat));a.castShadow=a.receiveShadow=!mat.transparent;if(mat.transparent)a.renderOrder=3;d.add(a)}
  if(O.length){let a=los(new T.Mesh(voeg(O,true),contour));d.add(a)}}
 return root}
// veel dezelfde kleine dingen (klinknagels, schakels): zet(i, Matrix4)
export function reeks(p,g,mat,n,o=dikte){let a=los(new T.InstancedMesh(g,mat,n)),L=[a];a.castShadow=a.receiveShadow=true;if(o){let q=new T.BufferGeometry;q.setAttribute('position',g.attributes.position);q.setAttribute('sn',new T.BufferAttribute(buiten(g).map(x=>x*o),3));if(g.index)q.setIndex(g.index);L.push(los(new T.InstancedMesh(q,contour,n)))}
 for(let a of L){a.frustumCulled=false;p.add(a)}return {zet(i,m4){for(let a of L)a.setMatrixAt(i,m4)},klaar(k=n){for(let a of L){a.count=k;a.instanceMatrix.needsUpdate=true}},L}}
export const klink=(p,mat,P,r=.045)=>{let R=reeks(p,new T.SphereGeometry(r,7,5),mat,P.length,0),o=new T.Matrix4;P.forEach((q,i)=>R.zet(i,o.makeTranslation(...q)));R.klaar()}
// rupsband: pad = [[z,y],...] gesloten, onderkant loopt naar achteren. set(s) = gereden afstand
export function rups(p,pad,x,geo,mat,steek,o=dikte){let Q=[...pad,pad[0]],L=[0];for(let i=1;i<Q.length;i++)L.push(L[i-1]+hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));let tot=L[L.length-1],n=round(tot/steek),R=reeks(p,geo,mat,n,o),X=new T.Matrix4
 let at=q=>{q=((q%tot)+tot)%tot;let a=0,b=L.length-1;while(b-a>1){let c=a+b>>1;L[c]<=q?a=c:b=c}let t=(q-L[a])/(L[b]-L[a]);return [mix(Q[a][0],Q[b][0],t),mix(Q[a][1],Q[b][1],t)]}
 let h=tot/n*.5,set=q=>{for(let i=0;i<n;i++){let e=i*tot/n+q,a=at(e-h),b=at(e+h),l=hypot(b[0]-a[0],b[1]-a[1])||1,tz=(b[0]-a[0])/l,ty=(b[1]-a[1])/l,c=[(a[0]+b[0])/2,(a[1]+b[1])/2];X.set(1,0,0,x, 0,tz,ty,c[1], 0,-ty,tz,c[0], 0,0,0,1);R.zet(i,X)}R.klaar()};set(0);return {set,lengte:tot,n}}

// ---------- rook, stof en vuur: belichte wolkjes die sorteren op diepte ----------
export const oog={cam:null} // zet hier je camera in, dan sorteert de rook goed
export function wolk(p,n=80,grond=false){ // grond: wolkjes vervagen waar ze y=0 raken
 let g=new T.InstancedBufferGeometry,q=new T.PlaneGeometry(2,2),A={};g.index=q.index;g.setAttribute('position',q.attributes.position);for(let [k,d] of [['iP',4],['iA',4],['iC',4]]){A[k]=new T.InstancedBufferAttribute(new Float32Array(n*d),d);A[k].setUsage(T.DynamicDrawUsage);g.setAttribute(k,A[k])}
 let mat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{zd:{value:V(0,1,0)},zc:{value:V(1,1,1)},ac:{value:V(1,1,1)},fc:{value:V()},fd:{value:0},gr:{value:grond?1:0}},
  vertexShader:`attribute vec4 iP,iA,iC;varying vec2 v;varying vec4 a,c;varying float D,Y;void main(){v=position.xy;a=iA;c=iC;Y=iP.y/iP.w+position.y;float s=iP.w*length(modelMatrix[0].xyz);vec4 q=modelViewMatrix*vec4(iP.xyz,1.);q.xy+=position.xy*s;q.z+=s*.35;D=-q.z;gl_Position=projectionMatrix*q;}`,
  // a = zaad, erosie 0..1, hitte 0..1, dekking
  fragmentShader:`varying vec2 v;varying vec4 a,c;varying float D,Y;uniform vec3 zd,zc,ac,fc;uniform float fd,gr;${NOISE}
  void main(){float r=length(v);if(r>1.)discard;float t=a.x+c.w;mat2 R=mat2(cos(t),sin(t),-sin(t),cos(t));vec2 p=R*v;vec3 q=vec3(p*1.5+a.x*7.,a.x*3.+a.y*1.6);float n=fb(q,0.,5),e=.12,nx=fb(q+vec3(e,0.,0.),0.,4)-n,ny=fb(q+vec3(0.,e,0.),0.,4)-n;vec2 g=transpose(R)*vec2(nx,ny)/e;
  float d=(1.-r*r)*1.25-.15+(n-.5)*1.7-a.y*1.35;float al=smoothstep(0.,.42,d)*smoothstep(1.,.82,r)*a.w;al*=mix(1.,smoothstep(-.05,.5,Y),gr);if(al<.004)discard;
  vec3 N=normalize(vec3(v*1.05-g*.9,sqrt(max(.05,1.-r*r))));vec3 L=normalize((viewMatrix*vec4(zd,0.)).xyz);float l=dot(N,L);
  vec3 k=c.rgb*(ac*(.75+.35*(viewMatrix*vec4(0.,1.,0.,0.)).y*N.y)+zc*(.5+.5*l)*(.35+.65*smoothstep(-.4,.9,l))*.42)*(.7+.6*n);
  float h=a.z*clamp(.3+d*.7+(n-.45)*3.4,0.,1.5);vec3 fi=mix(vec3(.35,.02,.002),vec3(1.25,.2,.008),smoothstep(.1,.45,h));fi=mix(fi,vec3(1.9,.72,.05),smoothstep(.45,.85,h));fi=mix(fi,vec3(2.6,1.7,.5),smoothstep(.95,1.4,h));k=mix(k,fi,smoothstep(.06,.3,h));
  float fo=1.-exp(-fd*fd*D*D);k=mix(k,fc,fo);gl_FragColor=vec4(k*al,al);}`})
 let o=los(new T.Mesh(g,mat));o.frustumCulled=false;o.renderOrder=6;o.visible=false;p.add(o);let U=mat.uniforms
 o.onBeforeRender=(r,sc)=>{for(let l of sc.children){if(l.isDirectionalLight&&l.castShadow){U.zd.value.copy(l.position).sub(l.target.position).normalize();U.zc.value.set(l.color.r,l.color.g,l.color.b).multiplyScalar(l.intensity)}else if(l.isHemisphereLight)U.ac.value.set(l.color.r,l.color.g,l.color.b).lerp(V(l.groundColor.r,l.groundColor.g,l.groundColor.b),.35).multiplyScalar(l.intensity*.34)}if(sc.fog){U.fc.value.set(sc.fog.color.r,sc.fog.color.g,sc.fog.color.b);U.fd.value=sc.fog.density||0}mat.uniformsNeedUpdate=true}
 let w=V();return {o,n,toon(L){L=L.filter(q=>q.a>.004&&q.r>0).slice(0,n);o.visible=L.length>0;if(!L.length){g.instanceCount=0;return}if(oog.cam){o.updateWorldMatrix(true,false);for(let q of L)q.D=w.set(q.x,q.y,q.z).applyMatrix4(o.matrixWorld).distanceTo(oog.cam.position);L.sort((a,b)=>b.D-a.D)}
  L.forEach((q,i)=>{let c=q.c||[.6,.6,.6];A.iP.setXYZW(i,q.x,q.y,q.z,q.r);A.iA.setXYZW(i,q.z0||0,q.e||0,q.h||0,q.a);A.iC.setXYZW(i,c[0],c[1],c[2],q.w||0)});for(let k in A)A[k].needsUpdate=true;g.instanceCount=L.length}}}
export const kleur=c=>{let q=new T.Color(c);return [q.r,q.g,q.b]}
// mondingsvuur langs +Z. toon(k,zaad): k 0..1 is de levensduur, daarbuiten is het uit
export function mond(p,maat=1,{ster=true}={}){let g=los(new T.Group);p.add(g);g.scale.setScalar(maat);let U={k:{value:0},z:{value:0}},fr=k=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:U,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 v;uniform float k,z;${NOISE}void main(){${k}}`})
 let A=fr(`float u=v.y,x=abs(v.x-.5)*2.;float n=fb(vec3((v.x-.5)*5.,u*4.-k*3.,z*9.),0.,4);float w=(.16+.75*pow(u,.55))*(1.-smoothstep(.45,1.,u))+.05;float d=w*(.65+.8*n)-x;float a=smoothstep(0.,.3,d)*(1.-smoothstep(.35,1.,u+.5*(n-.5)))*(1.-k*k);vec3 c=mix(vec3(2.6,.45,.03),vec3(8.,4.6,1.4),smoothstep(.12,.55,d+.25*(1.-u)));gl_FragColor=vec4(c*a,1.);`)
 let B=fr(`vec2 p=(v-.5)*2.;float r=length(p),t=atan(p.y,p.x)+z*6.28;float w=.32+.34*pow(abs(cos(t*2.5)),3.)+.25*(vn(vec3(cos(t)*3.,sin(t)*3.,z*20.))-.5);float a=(1.-smoothstep(w*.35,w,r))*(1.-k*k);gl_FragColor=vec4(mix(vec3(3.,.6,.05),vec3(9.,5.6,2.),1.-smoothstep(0.,w*.7,r))*a,1.);`)
 let pg=new T.PlaneGeometry(1.1,2.2).rotateX(PI/2).translate(0,0,1.05);for(let i=0;i<3;i++){let q=los(new T.Mesh(pg,A));q.rotation.z=i*PI/3;q.renderOrder=7;g.add(q)}if(ster){let q=los(new T.Mesh(new T.PlaneGeometry(2,2),B));q.position.z=.12;q.renderOrder=7;g.add(q)}
 g.visible=false;return {g,toon(k,zaad=0){g.visible=k>=0&&k<1;U.k.value=cl(k);U.z.value=zaad;g.rotation.z=zaad*6.28}}}
// kruitdamp uit een loop: puffs die uitwaaieren langs +Z
export const damp=(t,zaad,n,{maat=1,duur=1.4,ver=3,c=[.72,.7,.66],stijg=.5,a=.8}={})=>{let r=rng(zaad+5),L=[];for(let i=0;i<n;i++){let [p,q,u,w,h]=[r(),r(),r(),r(),r()],k=t/(duur*(.55+.6*q)),e=1-(1-cl(k))**3;if(t<=0||k>=1)continue;L.push({x:(p-.5)*maat*(.3+1.7*e),y:(w-.5)*maat*(.3+1.4*e)+stijg*maat*k*k,z:maat*ver*(.1+.9*u)*e,r:maat*(.25+.85*e*(.6+.6*h)),z0:p*9+i,e:.1+.75*k,h:cl(.8-t*9)*(1-u*.5),a:a*(1-k)**.8,c,w:(p-.5)*k})}return L}
