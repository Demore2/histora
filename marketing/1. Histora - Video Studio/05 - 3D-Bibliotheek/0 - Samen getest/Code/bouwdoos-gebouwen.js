// Bouwdoos: gedeeld gereedschap voor gebouwen.js en vervoer.js.
// k=bouw(parent,x,y,z) verzamelt afgeronde onderdelen; k.klaar() smelt ze per materiaal samen (weinig draw calls),
// met kleur per onderdeel, nerf en voegen die met het onderdeel meebewegen, en de inktrand van het poppetje.
import * as T from './three.module.js'
import {NOISE,time} from './env.js'
export {T,time}
export const {sin,cos,tan,PI,max,min,abs,floor,ceil,round,hypot,sqrt,atan2,sign}=Math
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),cl=x=>min(1,max(0,x)),zacht=x=>cl(x)**2*(3-2*cl(x)),mix=(a,b,k)=>a+(b-a)*k
export const INK=0x211c30,GOUD=0xe6b460
export const rng=s=>{let a=(s*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const h2=(x,y)=>{let s=sin(x*127.1+y*311.7)*43758.5453;return s-floor(s)}
export const ruis=(x,y)=>{let i=floor(x),j=floor(y),f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);return mix(mix(h2(i,j),h2(i+1,j),f),mix(h2(i,j+1),h2(i+1,j+1),f),g)}
// kleur lichter/donkerder of naar een andere kleur
export const tint=(c,k,naar=k>0?0xffffff:0x140f1c)=>new T.Color(c).lerp(new T.Color(naar),abs(k)).getHex()

// ---------- materialen ----------
const PRJ='vec2 u=abs(n.y)>.7?p.xz:vec2(abs(n.z)>.5?p.x:p.z,p.y);'
const VUIL='float vy=wP.y+1.4*fb(wP*1.1,px,4);C*=mix(vec3(.58,.52,.47),vec3(1),smoothstep(.1,2.2,vy));'
const f3=x=>x.toFixed(3)
const blokken=(w,h,voeg,diep,mort)=>`${PRJ}float row=floor(u.y/${f3(h)});vec2 q=vec2(u.x/${f3(w)}+.5*mod(row,2.),u.y/${f3(h)});vec2 f=fract(q),e=min(f,1.-f)*vec2(${f3(w)},${f3(h)});float zicht=1.-smoothstep(${f3(h*.18)},${f3(h*.75)},px);float j=(1.-smoothstep(${f3(voeg*.35)},${f3(voeg)},min(e.x,e.y)))*zicht;float id=mix(.5,h13(vec3(floor(q),3.+floor(s*7.))),zicht),id2=mix(.5,h13(vec3(floor(q),9.)),zicht);
 float a=fb(p*1.3+s*9.,px*1.3,5),b=fb(p*8.,px*8.,4);C*=(.72+.28*a+.22*b)*(.76+.44*id)*mix(vec3(1.09,.97,.9),vec3(.93,1.01,1.07),id2);C=mix(C,${mort},j*.8);gB=-j*${f3(diep)}+b*.035+id*.02*zicht;`
const FR={
 steen:(w=1.1,h=.55)=>blokken(w,h,.055,.06,'C*.42')+VUIL,
 baksteen:(w=.52,h=.2)=>blokken(w,h,.026,.025,'vec3(.52,.46,.39)')+VUIL,
 pleister:()=>`${PRJ}float a=fb(p*.55+s*7.,px*.55,5),b=fb(p*6.,px*6.,4),st=fb(vec3(u.x*2.6,u.y*.22,s*5.),px*2.6,4);C*=(.78+.3*a+.12*b)*(.86+.24*st);gB=b*.03+a*.05;${VUIL}`,
 beton:()=>`${PRJ}float r=u.y/.46,e=abs(fract(r)-.5),id=h13(vec3(floor(r),floor(u.x/5.+h13(vec3(floor(r),1.,1.))),2.)),pl=smoothstep(.44,.49,e)*(1.-smoothstep(.05,.3,px));float gr=fb(vec3(u.x*.5,u.y*7.,1.),px*6.,4),a=fb(p*.8,px*.8,5),b=fb(p*9.,px*9.,3),st=fb(vec3(u.x*2.4,u.y*.16,2.),px*2.4,4);C*=(.6+.34*a+.24*gr)*(.86+.26*id)*(1.-.3*pl)*(.72+.52*st);float gat=smoothstep(.73,.78,b)*(1.-smoothstep(.02,.1,px));C*=1.-.4*gat;gB=-pl*.03+gr*.03-gat*.05;${VUIL}`,
 hout:()=>`float a=fb(vec3(p.x*.8+s*40.,p.y*9.,p.z*9.+s*17.),px*7.,5),b=fb(vec3(p.x*2.+s*11.,p.y*34.,p.z*34.),px*30.,3);C*=(.55+.66*a+.2*b)*(.8+.4*s);C=mix(C,C*vec3(1.08,.96,.86),s);gB=(a+.5*b)*.035;gR=.68+.24*a;`,
 verf:()=>`float a=fb(p*2.+s*20.,px*2.,4),b=fb(vec3(p.x*1.2,p.y*20.,p.z*20.),px*16.,3);C*=.84+.2*a+.1*b;gB=b*.012;gR=.5+.2*a;`,
 lak:()=>`float a=fb(p*.9+s*20.,px,4);C*=.9+.2*a;gR=.32;`,
 metaal:()=>`float a=fb(p*2.4+s*20.,px*2.4,5),b=fb(p*13.,px*13.,3);C*=.72+.4*a+.14*b;gB=b*.01;gR=.34+.34*a;`,
 ijzer:()=>`float a=fb(p*1.6+s*20.,px*1.6,5),b=fb(p*11.,px*11.,3);C*=.74+.4*a+.16*b;C=mix(C,vec3(.23,.1,.045),.4*smoothstep(.62,.8,a));gB=b*.02;gR=.55+.3*a;`,
 dak:()=>`float a=fb(p*3.+s*30.,px*3.,4),m=fb(wP*.7,px*.7,4);C*=(.62+.4*a)*(.72+.56*s);C=mix(C,C*vec3(.72,.8,.6),.7*smoothstep(.52,.7,m));gB=a*.03;gR=.72+.2*a;`,
 stof:()=>`float a=fb(p*1.1+s*9.,px*1.1,5),w=sin(p.x*70.)*sin(p.y*70.)*(1.-smoothstep(.006,.03,px));C*=.76+.42*a+.07*w;gB=a*.05;`,
 leer:()=>`float a=fb(p*5.+s*9.,px*5.,5);C*=.68+.58*a;gB=a*.03;gR=.42+.2*a;`,
 puin:()=>`float a=fb(wP*1.4,px*1.4,5),b=fb(wP*7.,px*7.,4);C*=(.52+.56*a+.36*b);gB=b*.12+a*.1;`,
 stro:()=>`float a=fb(vec3(p.x*1.,p.y*26.,p.z*26.)+s*31.,px*24.,4),b=fb(p*1.2+s*3.,px,4);C*=(.5+.62*a+.34*b)*(.82+.36*s);gB=a*.09;`,
 kool:()=>`float a=fb(p*5.+s*20.,px*5.,4);C*=.6+.8*a;gB=a*.1;gR=.3+.5*a;`,
 egaal:()=>''}
const OPT={metaal:{metalness:.75,envMapIntensity:2.6},ijzer:{metalness:.35,envMapIntensity:1.6},lak:{clearcoat:1,clearcoatRoughness:.16,envMapIntensity:1.5},kool:{envMapIntensity:1.6}}
const cache=new Map
function shader(m,frag,extra='',unif){
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,unif)
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aP,aN;attribute float aS;varying vec3 vP,vNl,wP;varying float vS;').replace('#include <project_vertex>','#include <project_vertex>\nvP=aP;vNl=aN;vS=aS;wP=(modelMatrix*vec4(transformed,1.)).xyz;')
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vP,vNl,wP;varying float vS;float gB,gR;${extra}${NOISE}`)
   .replace('#include <color_fragment>',`#include <color_fragment>\n{vec3 p=vP,n=normalize(vNl),C=diffuseColor.rgb;float s=vS,px=length(fwidth(vP));gB=0.;gR=roughness;${frag}diffuseColor.rgb=C;}`)
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;')
   .replace('#include <normal_fragment_maps>','{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(dFdx(gB)*r1+dFdy(gB)*r2);normal=normalize(abs(dt)*normal-gr);}')}
 m.customProgramCacheKey=()=>frag+extra;return m}
export function materiaal(naam){ // 'steen', 'steen:1.4:.7', 'baksteen', 'hout', ...
 if(!cache.has(naam)){let [k,...a]=naam.split(':');cache.set(naam,shader(new (k=='lak'?T.MeshPhysicalMaterial:T.MeshStandardMaterial)({vertexColors:true,roughness:.9,...OPT[k]}),FR[k](...a.map(Number))))}
 return cache.get(naam)}
// glas per gebouw: uL = licht aan (0..1). Niet elke kamer brandt; sommige branden zwakker.
function glasMat(){let uL={value:0},m=shader(new T.MeshStandardMaterial({vertexColors:true,roughness:.1,envMapIntensity:3.2}),
 'float g=fb(p*.5+s*9.,px,3);C*=.75+.6*g;float kan=step(.3,fract(s*7.31)),gor=smoothstep(.26,.31,abs(vGl.x));vec3 warm=mix(vec3(2.6,1.25,.36),vec3(2.1,.72,.16),.4*fract(s*13.)+.5*smoothstep(-.5,.5,vGl.y));eG=warm*uL*kan*(.55+.5*fract(s*5.7))*(1.-.5*gor)*(.8+.4*g);gR=.1;',
 'uniform float uL;varying vec2 vGl;vec3 eG;',{uL})
 let o=m.onBeforeCompile;m.onBeforeCompile=s=>{o(s);s.vertexShader=s.vertexShader.replace('attribute vec3 aP,aN;','attribute vec3 aP,aN;varying vec2 vGl;').replace('vP=aP;','vP=aP;vGl=uv;');s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=eG;')}
 m.uL=uL;return m}
const randMat=new Map
function rand(d){if(!randMat.has(d)){let m=new T.MeshBasicMaterial({color:INK,side:T.BackSide});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aH;').replace('#include <begin_vertex>',`#include <begin_vertex>\ntransformed+=aH*${d.toFixed(4)}*clamp(length((modelViewMatrix*vec4(position,1.)).xyz)/15.,.75,2.4);`)};m.customProgramCacheKey=()=>'rand'+d;randMat.set(d,m)}return randMat.get(d)}

// ---------- de bouwer ----------
const _v=V(),_n=V(),_c=new T.Color
const M4=({x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1}={})=>new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),V(s,s,s))
class Bouw{
 constructor(p,x=0,y=0,z=0,{lijn=.03,seed=1,ouder}={}){this.g=new T.Group;this.g.position.set(x,y,z);p.add(this.g);this.bak=new Map;this.st=[new T.Matrix4];this.lijn=lijn;this.kind=[];this.ouder=ouder;this.r=ouder?ouder.r:rng(seed);this.seed=seed;this.R=null;this.warp=ouder?.warp;this.glasM=ouder?.glasM??glasMat()}
 get m(){return this.st[this.st.length-1]}
 op(t,fn){this.st.push(this.m.clone().multiply(t.isMatrix4?t:M4(t)));let q=fn();this.st.pop();return q}
 // bewegend deel met eigen draaipunt
 deel(x=0,y=0,z=0,ry=0){let k=new Bouw(this.g,0,0,0,{lijn:this.lijn,ouder:this});this.m.clone().multiply(M4({x,y,z,ry})).decompose(k.g.position,k.g.quaternion,k.g.scale);this.kind.push(k);return k}
 // ruwe geometrie: {p,n,ap,an,h,ix,uv}
 geo(mat,c,q,{lijn=1,s=this.r(),kl}={}){let b=this.bak.get(mat);if(!b)this.bak.set(mat,b={p:[],n:[],ap:[],an:[],h:[],s:[],c:[],uv:[],ix:[]})
  let o=b.p.length/3,m=this.m,N=q.p.length/3,e=m.elements;_c.set(c);let nm=new T.Matrix3().getNormalMatrix(m)
  for(let i=0;i<N;i++){let a=i*3;_v.fromArray(q.p,a).applyMatrix4(m);if(this.warp)this.warp(_v);b.p.push(_v.x,_v.y,_v.z);_n.fromArray(q.n,a).applyMatrix3(nm).normalize();b.n.push(_n.x,_n.y,_n.z)
   if(lijn){_n.fromArray(q.h??q.n,a).applyMatrix3(nm).normalize().multiplyScalar(lijn);b.h.push(_n.x,_n.y,_n.z)}else b.h.push(0,0,0)
   b.ap.push(q.ap[a],q.ap[a+1],q.ap[a+2]);b.an.push(q.an[a],q.an[a+1],q.an[a+2]);b.s.push(s);let f=kl?kl[i]:1;b.c.push(_c.r*f,_c.g*f,_c.b*f);b.uv.push(q.uv?q.uv[i*2]:0,q.uv?q.uv[i*2+1]:0)}
  if(q.ix)for(let i of q.ix)b.ix.push(o+i);else for(let i=0;i<N;i++)b.ix.push(o+i);return this}
 // balk/blok met afgeronde randen. as: hout krijgt nerf langs de langste kant
 blok(mat,c,x,y,z,w,h,d,{r=min(.06,w*.22,h*.22,d*.22),rx=0,ry=0,rz=0,...o}={}){let q=blokGeo(w,h,d,r,mat);return this.op({x,y,z,rx,ry,rz},()=>this.geo(mat,c,q,o))}
 balk(mat,c,a,b,w,d=w,o={}){let l=a.distanceTo(b),y=b.clone().sub(a).normalize(),ref=abs(y.z)>.95?V(1,0,0):V(0,0,1),x=y.clone().cross(ref).normalize(),z=x.clone().cross(y);return this.op(new T.Matrix4().makeBasis(x,y,z).setPosition(a.clone().lerp(b,.5)),()=>this.blok(mat,c,0,0,0,w,l,d,o))}
 // draaivorm rond y (of as x/z): profiel [[r,y],...] van onder naar boven
 draai(mat,c,x,y,z,prof,{as='y',seg=20,rx=0,ry=0,rz=0,...o}={}){if(as=='x')rz-=PI/2;if(as=='z')rx+=PI/2;let q=draaiGeo(prof,seg,mat);return this.op({x,y,z,rx,ry,rz},()=>this.geo(mat,c,q,o))}
 cil(mat,c,x,y,z,r,R,h,{b=min(.05,h*.25,max(r,R)*.25),...o}={}){let H=h/2;return this.draai(mat,c,x,y,z,[[0,-H],[max(0,R-b),-H],[R,-H+b],[r,H-b],[max(0,r-b),H],[0,H]],o)}
 staaf(mat,c,a,b,r,o={}){let l=a.distanceTo(b),q=draaiGeo([[0,-l/2],[r,-l/2],[r,l/2],[0,l/2]],o.seg??(r<.05?6:r<.12?9:14),mat);return this.op(new T.Matrix4().compose(a.clone().lerp(b,.5),new T.Quaternion().setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize()),V(1,1,1)),()=>this.geo(mat,c,q,o))}
 bol(mat,c,x,y,z,w,h=w,d=w,{seg=18,rx=0,ry=0,rz=0,...o}={}){let g=new T.SphereGeometry(1,seg,max(6,seg*.6|0)),p=[...g.attributes.position.array],n=[],K=[w,h,d];for(let i=0;i<p.length;i++){n.push(p[i]/K[i%3]);p[i]*=K[i%3]}return this.op({x,y,z,rx,ry,rz},()=>this.geo(mat,c,{p,n,ap:p,an:n,ix:g.index.array},o))}
 ring(mat,c,x,y,z,R,r,{as='z',boog=2*PI,seg=40,rz=0,...o}={}){let g=new T.TorusGeometry(R,r,8,seg,boog),p=g.attributes.position.array,n=g.attributes.normal.array;return this.op({x,y,z,ry:as=='x'?PI/2:0,rx:as=='y'?PI/2:0,rz},()=>this.geo(mat,c,{p,n,ap:p,an:n,ix:g.index.array},o))}
 buis(mat,c,pts,r,{seg=pts.length*6,rond=8,dicht=false,...o}={}){let g=new T.TubeGeometry(new T.CatmullRomCurve3(pts,dicht),seg,r,rond,dicht),p=g.attributes.position.array,n=g.attributes.normal.array,ap=[];for(let i=0;i<p.length/3;i++){let u=g.attributes.uv;ap.push(u.getX(i)*seg*.3,sin(u.getY(i)*6.28)*r,cos(u.getY(i)*6.28)*r)}return this.geo(mat,c,{p,n,ap,an:n,ix:g.index.array},o)}
 // plat vlak met dikte in XY, voorkant op z=0, dikte naar -z. pts of Shape, gaten = lijst van puntenlijsten
 vorm(mat,c,pts,dik,{gaten=[],b=0,...o}={}){let s=pts.isShape?pts:new T.Shape(pts.map(q=>new T.Vector2(...q)));for(let g of gaten)s.holes.push(new T.Path(g.map(q=>new T.Vector2(...q))))
  let g=new T.ExtrudeGeometry(s,{depth:dik-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:1,curveSegments:14}).translate(0,0,-dik+b),p=[...g.attributes.position.array],n=[...g.attributes.normal.array];return this.geo(mat,c,{p,n,ap:nerf(mat,p),an:n,h:hoekNormalen(p,n)},o)}
 // glad net van punten P[i][j]; sluit = i-richting rond, kap = uiteinden (j=0 en eind) dicht
 net(mat,c,P,{sluit=false,kap=false,om=false,...o}={}){let I=P.length,J=P[0].length,p=[],ix=[];for(let a of P)for(let q of a)p.push(q[0],q[1],q[2]);let F=(a,b,d)=>om?ix.push(a,d,b):ix.push(a,b,d)
  for(let i=0;i<(sluit?I:I-1);i++)for(let j=0;j<J-1;j++){let a=i*J+j,b=((i+1)%I)*J+j;F(a,b,a+1);F(b,b+1,a+1)}
  let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();let n=[...g.attributes.normal.array]
  this.geo(mat,c,{p,n,ap:nerf(mat,p),an:n,ix:[...ix]},o)
  if(kap)for(let j of [0,J-1]){let q=[],mid=V();for(let i=0;i<I;i++)mid.add(V(...P[i][j]));mid.multiplyScalar(1/I);let a=V(...P[0][j]).sub(mid),b=V(...P[floor(I/4)][j]).sub(mid),nn=a.cross(b).normalize();if((j==0)!==om)nn.negate();for(let i=0;i<I;i++){let A=P[i][j],B=P[(i+1)%I][j];(j==0)!==om?q.push(...mid.toArray(),...B,...A):q.push(...mid.toArray(),...A,...B)}let N=[];for(let i=0;i<q.length/3;i++)N.push(...nn.toArray());this.geo(mat,c,{p:q,n:N,ap:q,an:N},{...o,lijn:0})}return this}
 // afgeronde rechthoekige doorsneden langs z: [{z,y,w,h,r}]
 loft(mat,c,D,{seg=5,...o}={}){let L=D.map(({z,y,w,h,r=.3,x=0,rb=r})=>{let q=[];for(let k=0;k<4;k++){let sx=[1,-1,-1,1][k],sy=[1,1,-1,-1][k],R=min(sy>0?r:rb,w/2-.001,h/2-.001);for(let i=0;i<=seg;i++){let a=(k+i/seg)*PI/2;q.push([x+sx*(w/2-R)+R*cos(a),y+sy*(h/2-R)+R*sin(a),z])}}return q}),P=L[0].map((_,i)=>L.map(q=>q[i]));return this.net(mat,c,P,{sluit:true,kap:true,...o})}
 glas(c,x,y,z,w,h,{rx=0,ry=0,rz=0,boog=0,s}={}){let p=[],uv=[],ix=[],K=boog?14:1;for(let i=0;i<=K;i++){let u=i/K-.5,t=boog?h/2-boog+boog*sqrt(max(0,1-4*u*u)):h/2;p.push(u*w,-h/2,0,u*w,t,0);uv.push(u,-.5,u,t/h);if(i<K){let a=i*2;ix.push(a,a+2,a+1,a+2,a+3,a+1)}}let n=p.map((_,i)=>i%3==2?1:0);return this.op({x,y,z,rx,ry,rz},()=>this.geo('glas',c,{p,n,ap:p,an:n,ix,uv},{lijn:0,s}))}
 // ---------- muren ----------
 // hoogte van de ruïne op een punt van de muur (lokale x), oneindig als het huis heel is
 top(x,z=0){if(!this.R)return 1e9;_v.set(x,0,z).applyMatrix4(this.m);return this.R(_v.x,_v.z)-_v.y}
 heel(x,y,marge=.5){return this.top(x)>y+marge}
 // muur in vlak z=0, x gecentreerd, dikte naar -z. omtrek = eigen vorm (gevel). gaten: {x,y,w,h,boog}
 muur(mat,c,{w,h,d=.4,gaten=[],omtrek,kern='baksteen',kc=0x9a5a44,lijn=1}){
  let O=omtrek??[[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]]
  if(!this.R)return this.vorm(mat,c,O,d,{gaten:gaten.map(gatPad),lijn})
  let cs=.3,X0=min(...O.map(q=>q[0])),X1=max(...O.map(q=>q[0])),H=max(...O.map(q=>q[1])),nx=max(1,round((X1-X0)/cs)),ny=ceil(H/cs),cw=(X1-X0)/nx,ch=H/ny,sd=this.r()*99
  let lijnY=x=>{let m=0;for(let i=0,j=O.length-1;i<O.length;j=i++){let [a,b]=O[i],[e,f]=O[j];if(abs(a-e)>1e-6&&x>=min(a,e)-1e-6&&x<=max(a,e)+1e-6)m=max(m,b+(f-b)*(x-a)/(e-a))}return m},binnen=(x,y)=>y-ch*.5<lijnY(x)-.02
  let open=(x,y)=>gaten.some(g=>{let u=abs(x-g.x)/(g.w/2);return u<1&&y>g.y&&y<(g.boog?g.y+g.h-g.boog+g.boog*sqrt(max(0,1-u*u)):g.y+g.h)})
  let soort=[];for(let i=0;i<nx;i++){soort.push([]);for(let j=0;j<ny;j++){let x=X0+(i+.5)*cw,y=(j+.5)*ch;soort[i].push(!binnen(x,y)?0:open(x,y)?1:y<this.top(x)+1.1*(ruis(x*.9+sd,y*.9)-.5)+.5*(ruis(x*3+sd,y*3)-.5)?3:2)}}
  let S=(i,j)=>i<0||j<0||i>=nx||j>=ny?0:soort[i][j],kapot=(i,j)=>{for(let a=-1;a<1;a++)for(let b=-1;b<1;b++)if(S(i+a,j+b)==2)return true;return false}
  let P=(i,j,z)=>{let x=X0+i*cw,y=j*ch,k=kapot(i,j)?1:0;let raakt=0;for(let g of gaten){let dx=x-g.x;if(!k&&abs(abs(dx)-g.w/2)<cw*.55&&y>g.y-.01&&y<g.y+g.h+.01)x=g.x+sign(dx)*g.w/2;if(!k&&abs(dx)<=g.w/2+.02){let ty=g.boog?g.y+g.h-g.boog+g.boog*sqrt(max(0,1-(2*dx/g.w)**2)):g.y+g.h;if(abs(y-ty)<ch*.55)y=ty;else if(g.y>.1&&abs(y-g.y)<ch*.55)y=g.y}}
   y=min(y,lijnY(x));return [x+k*.24*(h2(i+sd,j*3)-.5),y+k*.24*(h2(j+sd,i*5)-.5),z+k*.12*(h2(i*3+sd,j)-.5)]}
  let bak={v:{p:[],n:[],kl:[]},k:{p:[],n:[],kl:[]}},Q=(b,a,n,f)=>{for(let q of [0,1,2,0,2,3]){b.p.push(...a[q]);b.n.push(...n);b.kl.push(f(a[q]))}}
  let roet=q=>{let f=1;for(let g of gaten){let dx=abs(q[0]-g.x)/(g.w*.75),dy=(q[1]-g.y-g.h*.7)/3.2;if(dy>0&&dy<1&&dx<1)f=min(f,1-.72*(1-dy)*(1-dx*dx))}let t=this.top(q[0])-q[1];return f*(t<1?.62+.38*cl(t):1)*(.82+.18*ruis(q[0]*2,q[1]*2))}
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)if(S(i,j)==3){let rauw=0;for(let a=-2;a<=2&&!rauw;a++)for(let b=-2;b<=2;b++)if(S(i+a,j+b)==2&&a*a+b*b<1+4*h2(i+sd,j)){rauw=1;break}
   let F=rauw?bak.k:bak.v,z=rauw?-.05:0,a=(I,J,Z)=>P(I,J,Z)
   Q(F,[a(i,j,z),a(i+1,j,z),a(i+1,j+1,z),a(i,j+1,z)],[0,0,1],roet);Q(F,[a(i+1,j,-d),a(i,j,-d),a(i,j+1,-d),a(i+1,j+1,-d)],[0,0,-1],roet)
   let zij=[[1,0,[1,0,0],[i+1,j],[i+1,j+1]],[-1,0,[-1,0,0],[i,j+1],[i,j]],[0,1,[0,1,0],[i+1,j+1],[i,j+1]],[0,-1,[0,-1,0],[i,j],[i+1,j]]]
   for(let [di,dj,n,A,B] of zij){let t=S(i+di,j+dj);if(t!=3)Q(t==2?bak.k:F,[a(...A,0),a(...A,-d),a(...B,-d),a(...B,0)],n,roet)}}
  for(let [b,m,k] of [[bak.v,mat,c],[bak.k,kern,kc]])if(b.p.length)this.geo(m,k,{p:b.p,n:b.n,ap:b.p,an:b.n,h:hoekNormalen(b.p,b.n)},{kl:b.kl,lijn});return this}
 // dakvlak met echte pannen (eerst ry om het midden, dan x,y,z in die gedraaide richting): lokaal x langs de goot, y omhoog langs de helling. soort 'bever' | 'romeins' | 'golf'
 dak(c,{x=0,y=0,z=0,ry=0,helling=.7,b,l,soort='bever',tw=.46,th=.5,x0=()=>0,x1=()=>b,weg,dik=.14,onder=0x4a3428,var:va=.12,nok=0}){
  let k=this;return k.op({ry},()=>k.op({x,y,z,rx:helling-PI/2},()=>{let r=k.r,N=ceil(l/th),nx=ceil(b/tw)+1,T0=pan(soort,tw,th)
   if(!weg)k.vorm('hout',onder,[[x0(0),0],[x1(0),0],[x1(l),l],[x0(l),l]].filter((q,i,a)=>!i||hypot(q[0]-a[i-1][0],q[1]-a[i-1][1])>.02),dik)
   let xa=min(x0(0),x0(l)),xb=max(x1(0),x1(l));nx=ceil((xb-xa)/tw)+1
   for(let j=0;j<N;j++)for(let i=0;i<nx;i++){let cx=xa+(i+(soort=='bever'?.5*(j%2):.5))*tw,cy=j*th,m=min(cy+th/2,l),L=x0(m),H=x1(m);if(cx+tw/2<L+.03||cx-tw/2>H-.03)continue;if(weg&&weg(cx,cy))continue
    let p=[],dz=(r()-.5)*.02,rt=(r()-.5)*.03;for(let a=0;a<T0.p.length;a+=3){let X=cx+T0.p[a]+rt*T0.p[a+1],Y=min(l+.02,cy+T0.p[a+1]);p.push(min(x1(cl(Y/l)*l),max(x0(cl(Y/l)*l),X)),Y,T0.p[a+2]+dz)}
    k.geo('dak',tint(c,(r()-.5)*2*va),{p,n:T0.n,ap:T0.p,an:T0.n,h:T0.n},{lijn:0})}}))}
 klaar(licht=true){let maak=(mat,b)=>{let g=new T.BufferGeometry,A=(n,a,k)=>g.setAttribute(n,new T.Float32BufferAttribute(a,k));A('position',b.p,3);A('normal',b.n,3);A('aP',b.ap,3);A('aN',b.an,3);A('aH',b.h,3);A('aS',b.s,1);A('color',b.c,3);if(mat=='glas')A('uv',b.uv,2);g.setIndex(b.ix)
   let o=new T.Mesh(g,mat=='glas'?this.glasM:materiaal(mat));o.castShadow=mat!='glas';o.receiveShadow=true;o.name=mat;this.g.add(o)
   if(this.lijn&&mat!='glas'&&mat!='puin'&&mat!='dak'){let q=new T.Mesh(g,rand(this.lijn));q.name='rand';this.g.add(q)}}
  for(let [m,b] of this.bak)maak(m,b);for(let q of this.kind)q.klaar(false);let g=this.g
  if(licht){this.glasM.uL.value=0;g.licht=(k=1)=>{this.glasM.uL.value=k;g.traverse(o=>o.lichtDeel?.(k));return g};let p=g.position.clone(),q=g.rotation.clone(),pr=g.parent;pr?.remove(g);g.position.set(0,0,0);g.rotation.set(0,0,0);g.updateMatrixWorld(true);let B=new T.Box3;g.traverse(o=>{if(o.isMesh&&o.geometry.attributes.aP&&o.name!='rand'){o.geometry.computeBoundingBox();B.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld))}});g.maat={b:+(B.max.x-B.min.x).toFixed(1),h:+B.max.y.toFixed(1),d:+(B.max.z-B.min.z).toFixed(1),voor:+B.max.z.toFixed(2),onder:+B.min.y.toFixed(2)};g.position.copy(p);g.rotation.copy(q);pr?.add(g)}
  this.bak=new Map;return g}
}
export const bouw=(p,x,y,z,o)=>new Bouw(p,x,y,z,o)

// ---------- geometrie ----------
const nerf=(mat,p)=>{if(mat!='hout'&&mat!='verf'&&mat!='stro')return p;let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];for(let i=0;i<p.length;i++){a[i%3]=min(a[i%3],p[i]);b[i%3]=max(b[i%3],p[i])}let k=[0,1,2].sort((i,j)=>b[j]-a[j]-b[i]+a[i]),q=new Array(p.length);for(let i=0;i<p.length;i+=3){q[i]=p[i+k[0]];q[i+1]=p[i+k[1]];q[i+2]=p[i+k[2]]}return q}
function hoekNormalen(p,n){let m=new Map,K=i=>`${round(p[i]*200)},${round(p[i+1]*200)},${round(p[i+2]*200)}`;for(let i=0;i<p.length;i+=3){let k=K(i),a=m.get(k);if(!a)m.set(k,a=[]);if(!a.some(q=>q[0]*n[i]+q[1]*n[i+1]+q[2]*n[i+2]>.98))a.push([n[i],n[i+1],n[i+2]])}let h=[];for(let i=0;i<p.length;i+=3){let s=[0,0,0];for(let q of m.get(K(i))){s[0]+=q[0];s[1]+=q[1];s[2]+=q[2]}let l=hypot(...s)||1;h.push(s[0]/l,s[1]/l,s[2]/l)}return h}
const blokC=new Map
function blokGeo(w,h,d,r,mat){let key=[w,h,d,r].map(x=>x.toFixed(3)).join()+(mat=='hout'||mat=='verf'||mat=='stro'?'h':'');if(blokC.has(key))return blokC.get(key);let g,p,n,an
 if(r<=.004){g=new T.BoxGeometry(w,h,d);p=[...g.attributes.position.array];n=[...g.attributes.normal.array]}
 else{g=new T.BoxGeometry(2,2,2,3,3,3);p=[...g.attributes.position.array];n=[];let H=[w/2,h/2,d/2];for(let i=0;i<p.length;i+=3){let q=[0,1,2].map(k=>{let v=p[i+k];return abs(v)>.9?sign(v)*H[k]:sign(v)*(H[k]-r)}),f=q.map((v,k)=>max(-H[k]+r,min(H[k]-r,v))),e=q.map((v,k)=>v-f[k]),l=hypot(...e)||1;for(let k=0;k<3;k++){p[i+k]=f[k]+e[k]/l*r;n.push(e[k]/l)}}}
 an=[...g.attributes.normal.array];let o={p,n,ap:nerf(mat,p),an,h:r<=.004?hoekNormalen(p,n):n,ix:[...g.index.array]};blokC.set(key,o);return o}
const draaiC=new Map
function draaiGeo(prof,seg,mat){let key=prof.map(q=>q.map(x=>x.toFixed(3)).join()).join(';')+seg+(mat=='hout'?'h':'');if(draaiC.has(key))return draaiC.get(key)
 let S=[];for(let i=1;i<prof.length;i++){let [a,b]=prof[i-1],[c,d]=prof[i],l=hypot(c-a,d-b);S.push(l<1e-6?null:{a:prof[i-1],b:prof[i],n:[(d-b)/l,-(c-a)/l]})}S=S.filter(Boolean)
 let Rm=max(...prof.map(q=>q[0])),p=[],n=[],ap=[],an=[],ix=[],h=[],lang=prof[prof.length-1][1]-prof[0][1]>Rm*1.4
 let gem=(u,v)=>{if(!v||u[0]*v[0]+u[1]*v[1]<.8)return u;let l=hypot(u[0]+v[0],u[1]+v[1]);return [(u[0]+v[0])/l,(u[1]+v[1])/l]},hoek=(u,v)=>{if(!v)return u;let l=hypot(u[0]+v[0],u[1]+v[1])||1;return [(u[0]+v[0])/l,(u[1]+v[1])/l]}
 S.forEach((s,k)=>{let na=gem(s.n,S[k-1]?.n),nb=gem(s.n,S[k+1]?.n),ha=hoek(s.n,S[k-1]?.n),hb=hoek(s.n,S[k+1]?.n),o=p.length/3,kap=abs(s.n[1])>.75
  for(let i=0;i<=seg;i++){let t=i/seg*2*PI,c=cos(t),z=sin(t);for(let [q,m,hh] of [[s.a,na,ha],[s.b,nb,hb]]){p.push(q[0]*c,q[1],-q[0]*z);n.push(m[0]*c,m[1],-m[0]*z);h.push(hh[0]*c,hh[1],-hh[0]*z)
    if(mat=='hout')lang?ap.push(q[1],q[0]*c,q[0]*z):ap.push(q[0]*c,q[0]*z,q[1]);else kap?ap.push(q[0]*c,q[1],-q[0]*z):ap.push(t*Rm,q[1],0);kap?an.push(0,sign(s.n[1]),0):an.push(0,0,1)}
   if(i<seg){let a=o+i*2;ix.push(a,a+2,a+1,a+2,a+3,a+1)}}})
 let o={p,n,ap,an,ix,h};draaiC.set(key,o);return o}
export const gatPad=g=>{let {x,y,w,h,boog}=g,a=w/2;if(!boog)return [[x-a,y],[x-a,y+h],[x+a,y+h],[x+a,y]];let q=[[x-a,y]];for(let i=0;i<=14;i++){let t=PI-i/14*PI;q.push([x+a*cos(t),y+h-boog+boog*sin(t)])}q.push([x+a,y]);return q}
const panC=new Map
function pan(soort,w,h){let key=soort+w+','+h;if(panC.has(key))return panC.get(key);let p=[],n=[],tri=(a,b,c)=>{let u=V(...b).sub(V(...a)).cross(V(...c).sub(V(...a))).normalize();for(let q of [a,b,c]){p.push(...q);n.push(u.x,u.y,u.z)}}
 if(soort=='bever'){let L=h*1.5,a=w/2-.012,pt=[[a,L],[-a,L]];for(let i=0;i<=6;i++){let t=PI+i/6*PI;pt.push([a*cos(t),.16+.16*sin(t)-.02])}let z=y=>.13-.1*(y/L),zb=y=>z(y)-.055;for(let i=1;i<pt.length-1;i++){let f=q=>[q[0],q[1],z(q[1])];tri(f(pt[0]),f(pt[i]),f(pt[i+1]))}for(let i=2;i<pt.length;i++){let A=pt[i],B=pt[(i+1)%pt.length];tri([...A,z(A[1])],[...A,zb(A[1])],[...B,zb(B[1])]);tri([...A,z(A[1])],[...B,zb(B[1])],[...B,z(B[1])])}}
 else{let K=soort=='golf'?8:9,L=h*1.12,f=soort=='golf'?u=>.09+.075*sin(u*2*PI+.6):u=>{let d=abs(u)/.23;return d<1?.07+.2*sqrt(1-d*d):.055+.03*(abs(u)>.47)},Z=(u,y)=>f(u)+.05*(1-y/L),X=soort=='golf'?i=>i/K-.5:i=>[-.5,-.3,-.23,-.19,-.1,.1,.19,.23,.3,.5][i];for(let i=0;i<K;i++){let a=X(i),b=X(i+1),A=[a*w,0,Z(a,0)],B=[b*w,0,Z(b,0)],C=[b*w,L,Z(b,L)],D=[a*w,L,Z(a,L)];tri(A,B,C);tri(A,C,D);tri([a*w,0,-.02],[b*w,0,-.02],B);tri([a*w,0,-.02],B,A)}
  // gladde bolling
  for(let i=0;i<p.length;i+=3)if(n[i+2]>.05&&abs(n[i+1])<.9){let u=p[i]/w,e=.02,s=(f(u+e)-f(u-e))/(2*e*w);if(soort=='golf'||abs(u)<.21){let l=hypot(s,1);n[i]=-s/l;n[i+1]=0;n[i+2]=1/l}}}
 let o={p,n};panC.set(key,o);return o}

// ---------- rook en stoom ----------
const pufTex=(()=>{let L=[];return k=>{if(!L.length)for(let q=0;q<3;q++){let c=document.createElement('canvas');c.width=c.height=256;let g=c.getContext('2d'),r=rng(q+5);for(let i=0;i<130;i++){let a=r()*6.28,d=84*r()**.6,R=(14+34*r())*(1-d/190),x=128+cos(a)*d,y=128+sin(a)*d,l=round(150+100*cl(.5-(y-128)/170+.15*(r()-.5))),e=g.createRadialGradient(x,y,0,x,y,R);e.addColorStop(0,`rgba(${l},${l},${min(255,l+6)},.34)`);e.addColorStop(1,`rgba(${l},${l},${l},0)`);g.fillStyle=e;g.fillRect(x-R,y-R,2*R,2*R)}let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;L.push(t)}return L[k%3]}})()
// doorlopende pluim: geeft f(t,{wind:[x,z],kracht}) terug. t in seconden, zelfde t = zelfde beeld
export function pluim(parent,x,y,z,{n=26,kleur=0xd8d4d2,maat=1,stijg=3,leven=5,op=.75,wind=[.6,0],stoot=0}={}){let g=new T.Group;g.position.set(x,y,z);parent.add(g);let r=rng(n*7+round(x*10)+3),P=Array.from({length:n},(_,i)=>{let s=new T.Sprite(new T.SpriteMaterial({map:pufTex(i),color:kleur,transparent:true,depthWrite:false,rotation:r()*6.28}));s.q=[r(),r(),r(),r()];s.renderOrder=4;s.raycast=()=>{};g.add(s);return s})
 let f=(t,{wind:w=wind,kracht=1}={})=>{P.forEach((s,i)=>{let [a,b,c,d]=s.q,ph=t/leven+i/n,u=ph-floor(ph),e=1-(1-u)**1.7;s.position.set(w[0]*leven*u*(.6+.8*u)+(a-.5)*maat*1.5*e,stijg*leven*(.72*e+.1*u)*(.85+.3*b),w[1]*leven*u*(.6+.8*u)+(c-.5)*maat*1.5*e);s.scale.setScalar(maat*(.75+3.1*e*(.7+.5*d)));s.material.opacity=op*kracht*min(1,u*9)*(1-u)**1.25*(stoot?.55+.45*sin(ph*n*stoot)**2:1);s.material.rotation=s.q[0]*6.28+t*.25*(b-.5)});return g};f(0);return f}
// puin: hopen steen met balken. L=[[x,z,straal,hoogte],...]
export function puin(k,L,{kleuren=[0x9a5a44,0xb06a50,0x8f8578],grond=0x7d6a5c,n=90,maat=.42,balken=5,hout=0x3a2c28,mat='baksteen'}={}){let r=k.r;for(let [x,z,R,H] of L){let hh=(a,b)=>{let d=hypot(a-x,b-z)/R;return max(0,H*(1-d*d)*(.62+.76*ruis(a*1.3+x,b*1.3+z)))},P=[],N=18;for(let i=0;i<=N;i++){P.push([]);for(let j=0;j<=N;j++){let a=(i/N*2-1),b=(j/N*2-1),u=a*sqrt(1-b*b/2)*R,v=b*sqrt(1-a*a/2)*R;P[i].push([x+u,hh(x+u,z+v)+.004,z+v])}}k.net('puin',grond,P,{om:true,lijn:0})
  for(let i=0;i<n;i++){let a=r()*6.28,d=R*1.12*r()**.62,X=x+cos(a)*d,Z=z+sin(a)*d,s=maat*(.55+.9*r()**2),y=hh(X,Z);let c=kleuren[floor(r()*kleuren.length)];k.blok(r()<.75?mat:'pleister',c,X,y+s*.14,Z,s*1.25,s*.55,s*.7,{rx:(r()-.5)*1.3*min(1,y*2),ry:r()*6,rz:(r()-.5)*1.3*min(1,y*2),r:s*.09})}
  for(let i=0;i<balken;i++){let a=r()*6.28,l=R*(.8+r()*.9),X=x+(r()-.5)*R*1.3,Z=z+(r()-.5)*R*1.3,y=hh(X,Z),w=.13+r()*.13;k.balk('hout',tint(hout,r()*.28,0x8a6a50),V(X-cos(a)*l*.4,max(.1,y*.4),Z-sin(a)*l*.4),V(X+cos(a)*l*.6,y+.25+r()**2*H*1.2,Z+sin(a)*l*.6),w,w*1.15)}}}
