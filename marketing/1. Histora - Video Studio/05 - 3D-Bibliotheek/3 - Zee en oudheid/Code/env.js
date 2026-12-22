// Environment kit: linear HDR post (light kit), eroded mountains, per-pixel rock/snow/ice, grass and trees from the nature kit, water, skies, flames.
import * as T from './three.module.js'
import {skyMaterial,makeGrass,makeFlowers,fbm2,vnoise,groundTex,rng,buildTree,leafMaterial,coreMaterial,barkMaterial,FOLIAGE} from '../QA/nature.mjs'
const {sin,cos,PI,max,min,abs,floor,hypot,sqrt}=Math,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
export const cl=x=>min(1,max(0,x)),sm=(a,b,x)=>{let t=cl((x-a)/(b-a));return t*t*(3-2*t)}
export const time={value:0}
export const NOISE=`
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
const mat3 RM=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
float fb(vec3 p,float px,int n){float s=0.,a=.5;for(int i=0;i<8;i++){if(i>=n)break;float k=1.-smoothstep(.35,.9,px);s+=a*mix(.5,vn(p),k);p=RM*p*2.03+vec3(1.7,9.2,3.1);px*=2.03;a*=.5;}return s;}
float rid(vec3 p,float px,int n){float s=0.,a=.5;for(int i=0;i<8;i++){if(i>=n)break;float k=1.-smoothstep(.35,.9,px);float q=1.-abs(2.*vn(p)-1.);s+=a*mix(.5,q*q,k);p=RM*p*2.07+vec3(4.7,1.2,7.1);px*=2.07;a*=.5;}return s;}`

// ---------- post: SSAO, depth of field, bloom, light shafts, hue-keeping tone curve ----------
export function makePost(R,w=1080,h=1920){
 const HF=T.HalfFloatType,rt=(a,b,o={})=>new T.WebGLRenderTarget(floor(a),floor(b),{type:HF,depthBuffer:false,...o})
 const QV='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',mk=(f,u)=>new T.ShaderMaterial({vertexShader:QV,fragmentShader:'varying vec2 vUv;'+f,uniforms:Object.fromEntries(Object.entries(u).map(([k,v])=>[k,{value:v}])),depthTest:false,depthWrite:false,toneMapped:false})
 let main=rt(w,h,{samples:4,depthBuffer:true,depthTexture:new T.DepthTexture(w,h)}),comp=rt(w,h),dof=rt(w,h),ao=rt(w/2,h/2),ao2=rt(w/2,h/2),D=[],U=[],N=6
 for(let i=0;i<N;i++){D.push(rt(w/2**(i+1),h/2**(i+1)));U.push(rt(w/2**(i+1),h/2**(i+1)))}
 const LIN='float lin(float d){float z=d*2.-1.;return 2.*near*far/(far+near-z*(far-near));}'
 const mAO=mk(`uniform sampler2D t;uniform float near,far,ky;uniform vec2 res;${LIN}
 vec3 P(vec2 u){float z=lin(texture2D(t,u).x);return vec3((u*2.-1.)*vec2(ky*${(w/h).toFixed(5)},ky)*z,-z);}
 void main(){vec3 p=P(vUv);if(-p.z>110.){gl_FragColor=vec4(1);return;}vec2 e=1./res;vec3 a=P(vUv+vec2(e.x,0))-p,b=p-P(vUv-vec2(e.x,0)),c=P(vUv+vec2(0,e.y))-p,d=p-P(vUv-vec2(0,e.y));
 vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));float r0=min(.55-p.z*.018,1.6),s=0.,ph=6.283*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 for(int i=0;i<18;i++){float k=(float(i)+.5)/18.,an=ph+float(i)*2.4;vec2 o=vec2(cos(an),sin(an))*k*r0/(-p.z*ky)*vec2(${(h/w).toFixed(5)},1.)*.5;vec3 q=P(vUv+o)-p;float l=length(q);s+=max(0.,dot(q/max(l,1e-4),n)-.12)*(1.-smoothstep(r0*.6,r0*1.6,l));}
 gl_FragColor=vec4(vec3(clamp(1.-s/18.*2.3,0.,1.)),1.);}`,{t:null,near:.1,far:900,ky:.4,res:new T.Vector2(w/2,h/2)})
 const mABl=mk(`uniform sampler2D t;uniform vec2 px;void main(){float s=0.;for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++)s+=texture2D(t,vUv+vec2(i,j)*px).x;gl_FragColor=vec4(vec3(s/25.),1.);}`,{t:null,px:new T.Vector2(2/w,2/h)})
 const mComp=mk(`uniform sampler2D t,a;uniform float k;void main(){vec3 c=texture2D(t,vUv).rgb;float o=texture2D(a,vUv).x;gl_FragColor=vec4(c*mix(vec3(1),mix(vec3(.30,.24,.42),vec3(1),o),k),1.);}`,{t:null,a:null,k:.8})
 const mDof=mk(`uniform sampler2D tCol,tDep;uniform vec2 res;uniform float near,far,fd,ap;vec3 cap(vec3 c){float m=max(c.r,max(c.g,c.b));return m>16.?c*16./m:c;}${LIN}
 float coc(float z){float a=abs(z-fd)/max(z,1e-4);return min(ap*max(0.,a-.12),ap*.9);}
 void main(){float zc=lin(texture2D(tDep,vUv).x),cc=coc(zc);vec3 col=cap(texture2D(tCol,vUv).rgb);float tot=1.,rad=.9,ang=0.,mR=ap*.9;
 for(int i=0;i<160;i++){if(rad>=mR)break;vec2 tc=vUv+vec2(cos(ang),sin(ang))*rad/res;vec3 sc=cap(texture2D(tCol,tc).rgb);float zs=lin(texture2D(tDep,tc).x),cs=coc(zs);if(zs>zc)cs=clamp(cs,0.,cc*2.);float m=smoothstep(rad-.5,rad+.5,cs);col+=mix(col/tot,sc,m);tot+=1.;ang+=2.39996323;rad+=1.1/rad;}
 gl_FragColor=vec4(col/tot,1.);}`,{tCol:null,tDep:null,res:new T.Vector2(w,h),near:.1,far:900,fd:8,ap:7})
 const mPre=mk(`uniform sampler2D t;void main(){vec3 c=texture2D(t,vUv).rgb;float m=max(c.r,max(c.g,c.b));gl_FragColor=vec4(min(c,vec3(12.))*(.008+smoothstep(1.05,2.,m)),1.);}`,{t:null})
 const mDown=mk(`uniform sampler2D t;uniform vec2 px;vec3 s(float x,float y){return texture2D(t,vUv+vec2(x,y)*px).rgb;}void main(){gl_FragColor=vec4(s(0.,0.)*.125+(s(-2.,2.)+s(2.,2.)+s(-2.,-2.)+s(2.,-2.))*.03125+(s(0.,2.)+s(-2.,0.)+s(2.,0.)+s(0.,-2.))*.0625+(s(-1.,1.)+s(1.,1.)+s(-1.,-1.)+s(1.,-1.))*.125,1.);}`,{t:null,px:new T.Vector2})
 const mUp=mk(`uniform sampler2D t,b;uniform vec2 px;void main(){vec3 c=vec3(0);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)c+=(i==0?2.:1.)*(j==0?2.:1.)*texture2D(t,vUv+vec2(i,j)*px).rgb;gl_FragColor=vec4(texture2D(b,vUv).rgb*.8+c/16.,1.);}`,{t:null,b:null,px:new T.Vector2})
 const mFin=mk(`uniform sampler2D t,b,dep;uniform float bk,expo,ray,sat;uniform vec2 sp;uniform vec3 rc;
 void main(){vec3 c=texture2D(t,vUv).rgb*expo+texture2D(b,vUv).rgb*bk;
 if(ray>.001){float s=0.,j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));for(int i=0;i<40;i++){vec2 u=mix(vUv,sp,(float(i)+j)/40.*.92);if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)continue;s+=smoothstep(.9995,1.,texture2D(dep,u).x)*(1.-float(i)/60.);}float d=length((vUv-sp)*vec2(${(w/h).toFixed(5)},1.));c+=rc*ray*pow(s/40.,1.6)*exp(-d*1.5);}
 float l=max(dot(c,vec3(.2126,.7152,.0722)),1e-5),l2=.18*pow(l/.18,1.16);c*=l2/l;c=max(vec3(0),mix(vec3(l2),c,sat));float sh=1.-smoothstep(0.,.16,l2);c+=sh*vec3(.0045,.003,.0095);
 float p=max(c.r,max(c.g,c.b)),s=.78;if(p>s){float q=1.-s,np=1.-q*q/(p+q-s);c*=np/p;float g=1.-1./(.06*(p-np)+1.);c=mix(c,vec3(np),g);}
 vec2 v=vUv-.5;c*=1.-.26*smoothstep(.28,.75,length(v*vec2(.9,1.)));c=mix(c*12.92,1.055*pow(max(c,vec3(0)),vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c,1.);}`,{t:null,b:null,dep:null,bk:.3,expo:1,ray:0,sat:1.2,sp:new T.Vector2,rc:new T.Color})
 let quad=new T.Mesh(new T.PlaneGeometry(2,2)),qs=new T.Scene,qc=new T.OrthographicCamera(-1,1,1,-1,0,1);quad.frustumCulled=false;qs.add(quad)
 let pass=(m,o,t)=>{for(let k in o)m.uniforms[k].value=o[k];quad.material=m;R.setRenderTarget(t);R.render(qs,qc)}
 return (scene,cam,{fd=8,ap=7,bloom=.3,expo=1,ray=0,rayCol='#ffe0b0',sunDir=null,sat=1.2,aoK=.8}={})=>{
  R.setRenderTarget(main);R.clear();R.render(scene,cam);let n=cam.near,f=cam.far,ky=Math.tan(cam.fov*PI/360)
  pass(mAO,{t:main.depthTexture,near:n,far:f,ky},ao);pass(mABl,{t:ao.texture},ao2);pass(mComp,{t:main.texture,a:ao2.texture,k:aoK},comp)
  pass(mDof,{tCol:comp.texture,tDep:main.depthTexture,near:n,far:f,fd,ap},dof);pass(mPre,{t:dof.texture},D[0])
  for(let i=1;i<N;i++){mDown.uniforms.px.value.set(1/D[i-1].width,1/D[i-1].height);pass(mDown,{t:D[i-1].texture},D[i])}
  let up=D[N-1];for(let i=N-2;i>=0;i--){mUp.uniforms.px.value.set(1/up.width,1/up.height);pass(mUp,{t:up.texture,b:D[i].texture},U[i]);up=U[i]}
  if(sunDir&&ray){let q=V(...sunDir).normalize().multiplyScalar(200).add(cam.position),front=q.clone().sub(cam.position).dot(cam.getWorldDirection(V()))>0;q.project(cam);mFin.uniforms.sp.value.set(q.x*.5+.5,q.y*.5+.5);if(!front)ray=0;mFin.uniforms.rc.value.set(rayCol)}else ray=0
  pass(mFin,{t:dof.texture,b:up.texture,dep:main.depthTexture,bk:bloom,expo,ray,sat},null)}
}

// ---------- per-pixel ground: rock with strata and cracks, snow on ledges, grass in the valleys ----------
let col=c=>new T.Color(c)
export function landMat({rock='#6f6a72',rock2='#4a4654',warm='#8d7c6c',snow='#f2f6ff',line=1e5,soft=10,snowK=1,slope=.62,grass=null,grass2='#5f8a34',gtop=0,scale=1,bump=1,wet=0,strata=1,glint=1}={}){
 let m=new T.MeshStandardMaterial({color:0xffffff,roughness:.95,metalness:0})
 let U={cR:col(rock),cR2:col(rock2),cW:col(warm),cS:col(snow),cG:col(grass||'#000'),cG2:col(grass2),q:new T.Vector4(line,soft,slope,grass?gtop:-1e4),q2:new T.Vector4(scale,bump,strata,glint),sK:snowK}
 m.onBeforeCompile=s=>{for(let k in U)s.uniforms[k]={value:U[k]}
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP,wN;').replace('#include <project_vertex>',`#include <project_vertex>
  {mat4 M=modelMatrix;
  #ifdef USE_INSTANCING
  M=modelMatrix*instanceMatrix;
  #endif
  wP=(M*vec4(transformed,1.)).xyz;wN=normalize(mat3(M)*objectNormal);}`)
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 wP,wN;uniform vec3 cR,cR2,cW,cS,cG,cG2;uniform vec4 q,q2;uniform float sK;${NOISE}
  vec3 gN;float gSnow,gGrass;float gR;
  float hgt(vec3 p,float px){vec3 w=p+2.2*(vec3(vn(p*.21),vn(p*.21+7.),vn(p*.21+13.))-.5);return .40*rid(w*vec3(.5,.8,.5),px*.8,6)+.27*rid(w*vec3(1.05,.32,1.05)+9.,px*1.05,5)+.33*fb(w*1.7,px*1.7,5);}`)
  .replace('#include <map_fragment>',`{vec3 p=wP*q2.x;float px=length(fwidth(p));vec3 n=normalize(wN);
   float e=max(.03,px*1.2),h0=hgt(p,px);vec3 g=vec3(hgt(p+vec3(e,0,0),px)-h0,hgt(p+vec3(0,e,0),px)-h0,hgt(p+vec3(0,0,e),px)-h0)/e;g-=dot(g,n)*n;
   vec3 nr=normalize(n-g*.62*q2.y);
   float lo=fb(wP*.05,0.,4),mi=fb(wP*.35,px*.35,4);
   float st=sin((wP.y*1.15+wP.x*.22+5.*fb(wP*.13,0.,3))*2.2)*.5+.5;st=mix(.5,st*st,q2.z*(1.-smoothstep(.6,2.5,px)));
   vec3 r=mix(cR2,cR,smoothstep(.2,.75,h0*.9+st*.22));r=mix(r,cW,smoothstep(.45,.72,lo+.25*(st-.5))*.6);r*=.72+.62*smoothstep(.12,.7,h0);
   gSnow=smoothstep(q.z-.13,q.z+.13,nr.y*.45+n.y*.55+.34*(mi-.5)+.05*(h0-.5))*smoothstep(q.x-q.y,q.x+q.y,wP.y+q.y*1.4*(lo-.5)*2.)*sK;
   float gk=smoothstep(.62,.8,n.y+.25*(mi-.5))*(1.-smoothstep(q.w-9.,q.w+9.,wP.y+22.*(lo-.5)));gGrass=gk*step(-9e3,q.w);
   vec3 gc=mix(cG,cG2,smoothstep(.3,.7,fb(wP*.6,px*.6,4)))*(.72+.56*fb(wP*5.,px*5.,3));
   vec3 sc=cS*(.93+.1*fb(wP*2.5,px*2.5,3));
   vec3 c=mix(r,gc,gGrass);c=mix(c,sc,gSnow);diffuseColor.rgb*=c;
   vec3 w2=wP*vec3(1.1,2.,1.7);float s0=fb(w2,px,4);vec3 sg=vec3(fb(w2+vec3(.12,0,0),px,4)-s0,0.,fb(w2+vec3(0,0,.12),px,4)-s0)/.12;
   vec3 ns=normalize(n-sg*.34*(1.-smoothstep(.3,1.2,px)));
   gN=normalize(mix(mix(nr,normalize(n*1.6+nr),gGrass),ns,gSnow));gR=mix(.88,.62,gSnow);
   float spk=step(.9965,h13(floor(wP*38.)))*gSnow*q2.w*(1.-smoothstep(.02,.07,px));diffuseColor.rgb+=spk*.8;}`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(gN,0.)).xyz);')
 };m.customProgramCacheKey=()=>'land';return m}

// ---------- eroded heightfield ----------
export function massif(size,seg,fn,{drops=90000,seed=4,z=0,keep}={}){
 let N=seg+1,H=new Float32Array(N*N),cell=size/seg,r=rng(seed);for(let j=0;j<N;j++)for(let i=0;i<N;i++)H[j*N+i]=fn(i*cell-size/2,j*cell-size/2+z)/cell
 let H0=H.slice();let br=[];for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){let w=max(0,2.6-hypot(x,y));if(w)br.push([x,y,w])}let bs=br.reduce((a,b)=>a+b[2],0);br.forEach(b=>b[2]/=bs)
 for(let d=0;d<drops;d++){let x=2+r()*(N-5),y=2+r()*(N-5),dx=0,dy=0,sp=1,wa=1,se=0
  for(let k=0;k<42;k++){let i=floor(x),j=floor(y),u=x-i,v=y-j,o=j*N+i,a=H[o],b=H[o+1],c=H[o+N],e=H[o+N+1],gx=(b-a)*(1-v)+(e-c)*v,gy=(c-a)*(1-u)+(e-b)*u,h=a*(1-u)*(1-v)+b*u*(1-v)+c*(1-u)*v+e*u*v
   dx=dx*.08-gx*.92;dy=dy*.08-gy*.92;let l=hypot(dx,dy);if(l<1e-4)break;dx/=l;dy/=l;x+=dx;y+=dy;if(x<3||y<3||x>N-5||y>N-5)break
   let I=floor(x),J=floor(y),U=x-I,W=y-J,O=J*N+I,nh=H[O]*(1-U)*(1-W)+H[O+1]*U*(1-W)+H[O+N]*(1-U)*W+H[O+N+1]*U*W,dh=nh-h,cap=max(-dh*sp*wa*4,.01)
   if(se>cap||dh>0){let q=dh>0?min(dh,se):(se-cap)*.3;se-=q;H[o]+=q*(1-u)*(1-v);H[o+1]+=q*u*(1-v);H[o+N]+=q*(1-u)*v;H[o+N+1]+=q*u*v}
   else{let q=min((cap-se)*.2,-dh);se+=q;for(let [bx,by,w] of br)H[o+by*N+bx]-=q*w}
   sp=min(3.5,sqrt(max(.01,sp*sp-dh*4)));wa*=.985}}
 // talus: slopes steeper than rock can hold slide down, then one light smoothing pass
 for(let it=0;it<9;it++)for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){let o=j*N+i;for(let d of [1,-1,N,-N]){let q=H[o]-H[o+d]-1.55;if(q>0){H[o]-=q*.24;H[o+d]+=q*.24}}}
 {let B=H.slice();for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){let o=j*N+i;H[o]=B[o]*.4+.1*(B[o-1]+B[o+1]+B[o-N]+B[o+N])+.05*(B[o-N-1]+B[o-N+1]+B[o+N-1]+B[o+N+1])}}
 // where people stand the ground keeps its designed height: erosion silts valleys up by metres
 if(keep)for(let j=0;j<N;j++)for(let i=0;i<N;i++){let o=j*N+i,w=keep(i*cell-size/2,j*cell-size/2+z);H[o]+=(H0[o]-H[o])*w}
 for(let i=0;i<N*N;i++)H[i]*=cell
 let g=new T.PlaneGeometry(size,size,seg,seg);g.rotateX(-PI/2);let p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,H[i]);g.computeVertexNormals()
 let at=(x,zz)=>{let u=(x+size/2)/cell,v=(zz-z+size/2)/cell,i=min(N-2,max(0,floor(u))),j=min(N-2,max(0,floor(v)));u=cl(u-i);v=cl(v-j);let o=j*N+i;return H[o]*(1-u)*(1-v)+H[o+1]*u*(1-v)+H[o+N]*(1-u)*v+H[o+N+1]*u*v}
 if(typeof location!='undefined'&&location.hash.includes('dbg'))console.log('GROUND',seed,[[0,3],[0,0],[0,-8],[3,-8],[0,-20],[0,-35]].map(q=>at(...q).toFixed(2)).join())
 return {g,at,mesh(p,mat){let m=new T.Mesh(g,mat);m.position.z=z;m.receiveShadow=m.castShadow=true;p.add(m);return m}}}
export const ridge=(x,z,o=5)=>{x*=.66;z*=.66;let wx=x+.35*(fbm2(x*.9+3,z*.9)-.5),wz=z+.35*(fbm2(x*.9,z*.9+8)-.5),v=0,a=.55,f=1,w=1;for(let i=0;i<o;i++){let n=(1-abs(2*vnoise(wx*f+i*13.7,wz*f-i*7.3)-1))**1.6;n*=w;w=cl(.25+n*1.2);v+=a*n;f*=2.1;a*=.5}return v}

// ---------- rocks: chunks cut by random planes, then weathered ----------
export function rockGeo(seed,cuts=13,det=6){let r=rng(seed),g=new T.IcosahedronGeometry(1,det),p=g.attributes.position,P=Array.from({length:cuts},()=>{let v=V(r()-.5,r()-.5,r()-.5).normalize();return [v,.58+r()*.3]}),m=new Map
 for(let i=0;i<p.count;i++){let v=V().fromBufferAttribute(p,i),k=[v.x,v.y,v.z].map(q=>q.toFixed(4)).join();let R=1.02;for(let [n,d] of P){let c=v.dot(n);if(c>.02)R=min(R,d/c)}R*=1+.05*(fbm2(v.x*4+v.z*3+seed,v.y*4-v.z*2)-.5)+.03*(vnoise(v.x*13+seed,v.y*13+v.z*9)-.5);v.multiplyScalar(R);p.setXYZ(i,v.x,v.y,v.z);let q=m.get(k);q?q.push(i):m.set(k,[i])}
 g.computeVertexNormals();let n=g.attributes.normal;for(let L of m.values()){let s=V();for(let i of L)s.add(V().fromBufferAttribute(n,i));s.normalize();for(let i of L)n.setXYZ(i,s.x,s.y,s.z)}return g}
let RG;export function rock(p,x,y,z,s,mat,seed=0){RG??=[1,2,3,4,5,6].map(i=>rockGeo(i*17,11+i%4,14));let m=new T.Mesh(RG[seed%6],mat);m.position.set(x,y,z);m.scale.set(s,s*(.8+.1*(seed%3)),s);m.rotation.set(seed*1.7,seed*2.9,seed*.6);m.castShadow=m.receiveShadow=true;p.add(m);return m}

// ---------- conifers: thousands of needles on drooping branches ----------
function pineGeo(seed){let r=rng(seed),P=[],N=[],C=[],I=[];let tri=(a,b,c,n,k0,k1)=>{let o=P.length/3;for(let v of [a,b,c]){P.push(v.x,v.y,v.z);N.push(n.x,n.y,n.z)}C.push(...k0,...k0,...k1);I.push(o,o+1,o+2)}
 let bark=[.1,.055,.035];for(let i=0;i<7;i++){let a=i/7*2*PI,b=(i+1)/7*2*PI;tri(V(.03*cos(a),0,.03*sin(a)),V(.03*cos(b),0,.03*sin(b)),V(0,.98,0),V(cos(a),.1,sin(a)),bark,bark)}
 for(let k=0;k<92;k++){let u=(k+.5)/92,y=.13+u*.84,L=.27*(1-u)**.82*(.75+r()*.45)+.012,a=k*2.4+r()*.5,droop=.42+.35*(1-u),D=V(cos(a),0,sin(a)),S=V(-sin(a),0,cos(a)),pt=q=>D.clone().multiplyScalar(L*q).add(V(0,y-L*droop*q*q+.1*L*q,0))
  let n=8+floor(L*62);for(let j=0;j<n;j++){let q=.12+.88*j/n,c=pt(q);for(let sd of [-1,1]){let l=L*(.17+.3*(1-q))*(.75+r()*.5)+.007,t=c.clone().addScaledVector(D,l*.75).addScaledVector(S,sd*l*.8).add(V(0,-l*(.28+.3*r()),0)),w=.0052+.006*(1-u),lum=(.55+.6*q)*(.75+.5*r()),nn=V(D.x*.55,.85,D.z*.55).addScaledVector(S,sd*.25).normalize()
   tri(c.clone().addScaledVector(D,-w*1.6),c.clone().addScaledVector(D,w*1.6),t,nn,[.018*lum,.05*lum,.028*lum],[.06*lum,.16*lum,.065*lum])}}}
 let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);return g}
let PG;export function pines(p,list,snow=0){PG??=[3,8,21].map(pineGeo);let mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.95,side:T.DoubleSide});mat.onBeforeCompile=s=>{s.uniforms.sn={value:snow};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 oP;').replace('#include <begin_vertex>','#include <begin_vertex>\noP=position;')
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nuniform float sn;varying vec3 oP;${NOISE}`).replace('#include <color_fragment>','#include <color_fragment>\n{float k=smoothstep(.42,.6,vn(oP*vec3(26.,40.,26.))*.6+.4*vn(oP*9.))*step(.1,oP.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.93,1.),k*sn);}').replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;','float faceDirection=1.;')}
 for(let v=0;v<3;v++){let L=list.filter((_,i)=>i%3==v);if(!L.length)continue;let m=new T.InstancedMesh(PG[v],mat,L.length),o=new T.Object3D;L.forEach(([x,y,z,h],i)=>{o.position.set(x,y,z);o.rotation.set(0,i*1.9+v,0);o.scale.set(h*1.05,h,h*1.05);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;p.add(m)}}

// ---------- broadleaf trees (nature kit) ----------
export function trees(p,list,{fol='summer',sun=[.5,.7,.5],olive=false}={}){let f=FOLIAGE[fol],kind=olive?'olive':'round',lm=leafMaterial(kind,f,sun),cm=coreMaterial(f,sun,3,9),bm=barkMaterial('#5A5048','#2A221E','#8A8076',3)
 let G=[21,33,47].map((sd,i)=>buildTree({seed:sd,trunkH:olive?1.7:2.4,trunkR:olive?.26:.27,limbs:5,minY:.9,depth:2,lenK:.75,spread:[.72,.6,.55],up:.16,wobble:.25,trunkWobble:olive?.2:.05,leafR:[1.05,1.55],cardsPerM2:9,card:.42,flare:.8,midClusters:true,fill:12,coreK:.82,cardOut:.55,leafCol:f.leaf,shade:f.shade}))
 for(let v=0;v<3;v++){let L=list.filter((_,i)=>i%3==v);if(!L.length)continue;for(let [g,mt] of [[G[v].cores,cm],[G[v].wood,bm],[G[v].leaves,lm]]){let m=new T.InstancedMesh(g,mt,L.length),o=new T.Object3D;L.forEach(([x,y,z,s],i)=>{o.position.set(x,y,z);o.rotation.set(0,0,0);o.scale.setScalar(s);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;p.add(m)}}}

// ---------- meadow: painted lawn plus tufts, scatter and flowers (nature kit) ----------
export function meadow(p,{yAt=()=>0,x=0,z=6,r=26,k=1,hue=[.215,.275],sat=[.62,.85],lig=[.3,.47],dry=0,h=1,seed=1,flowers=0,avoid=()=>false,half=1.05}={}){
 let sec=(r0,r1,pw)=>q=>{let d=r0+(r1-r0)*q()**pw,a=PI+(q()-.5)*2*half;return [x+sin(a)*d,z+cos(a)*d]},pat=(f,s,t)=>q=>{let c=f(q);return fbm2(c[0]*s+7.1,c[1]*s-3.3,3)>t&&!avoid(...c)?c:null},o={yAt,hue,sat,lig,dry}
 p.add(makeGrass({...o,seed,n:floor(46000*k),tuft:[26,.09],place:pat(sec(1,r*.55,1.1),1.1,.47),h:[.13*h,.4*h],w:[.016,.03]}),makeGrass({...o,seed:seed+9,n:floor(26000*k),place:pat(sec(1,r*.7,1.2),1,0),h:[.04*h,.11*h],w:[.018,.034]}),makeGrass({...o,seed:seed+20,n:floor(52000*k),tuft:[18,.16],place:pat(sec(r*.45,r*1.7,1.3),.45,.45),h:[.14*h,.34*h],w:[.035,.06],shadow:false}))
 if(flowers)for(let [i,c] of ['#ffd84a','#ffffff','#c98be0'].entries())p.add(makeFlowers(floor(flowers/3),seed+40+i,q=>pat(sec(2,r*.8,1.2),.6,.52)(q)||[0,-999],c,.045,yAt,[.12,.32]))}

// ---------- water ----------
export function waterMat({deep='#0d4a5c',shal='#2f93a6',skyC='#bcd6e8',foam=.35,rough=.12}={}){let m=new T.MeshStandardMaterial({color:0xffffff,roughness:rough,metalness:0}),U={cD:col(deep),cS:col(shal),cK:col(skyC),fo:foam}
 m.onBeforeCompile=s=>{for(let k in U)s.uniforms[k]={value:U[k]};s.uniforms.tm=time;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP;').replace('#include <project_vertex>','#include <project_vertex>\nwP=(modelMatrix*vec4(transformed,1.)).xyz;')
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 wP;uniform vec3 cD,cS,cK;uniform float fo,tm;${NOISE}\nvec3 wn;float ff;float hh(vec2 p,float px){return fb(vec3(p*.55,tm*.5),px*.55,3)+.6*fb(vec3(p*1.6+vec2(tm*.5,-tm*.3),tm*.9),px*1.6,4);}`)
  .replace('#include <map_fragment>',`{float px=length(fwidth(wP.xz)),e=.05+px*.6,a=hh(wP.xz,px);vec2 g=vec2(hh(wP.xz+vec2(e,0),px)-a,hh(wP.xz+vec2(0,e),px)-a)/e;vec3 v=normalize(cameraPosition-wP);wn=normalize(vec3(-g.x*.55,1.,-g.y*.55));ff=pow(1.-max(dot(wn,v),0.),4.);
   float f=smoothstep(.62,.8,fb(vec3(wP.xz*1.4,tm*.35),px*1.4,5)+.35*(a-.75))*fo;diffuseColor.rgb*=mix(mix(cD,cS,smoothstep(.45,1.1,a)),vec3(.95),f);}`)
  .replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(wn,0.)).xyz);').replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,cK,clamp(ff*.85+.04,0.,.8));\n#include <opaque_fragment>')};return m}

// ---------- skies ----------
export function sky(scene,p){let m=skyMaterial({scale:1,...p}),night=p.night?1:0
 let f=m.fragmentShader.replace('void main(){','void kitMain(){')
 if(night)f=f.replace('mix(uBelly, mix(uZen, vec3(1.0), 0.6)','mix(uBelly, mix(uZen, uSunCol, 0.28)').replace('pow(sd, 900.0) * 1.2','0.0').replace('uSunCol * lit * ph','uSunCol * .55 * lit * ph')
 m.fragmentShader=f+`\nvoid main(){kitMain();vec3 k=clamp(gl_FragColor.rgb,0.,1.);k=mix(k/12.92,pow((k+.055)/1.055,vec3(2.4)),step(.04045,k));vec3 d=normalize(vDir);
 ${night?`float cloud=smoothstep(.02,.16,dot(k,vec3(.33)));vec3 c=d*190.;vec3 i=floor(c);float r=h3(i);float s=smoothstep(.42,.0,length(fract(c)-.5))*step(.984,r)*(.4+1.6*fract(r*91.));k+=vec3(.8,.88,1.)*s*(1.-cloud)*smoothstep(.02,.3,d.y);
 float sd=acos(clamp(dot(d,uSun),-1.,1.));vec3 X=normalize(cross(uSun,vec3(0,1,0))),Y=cross(X,uSun);vec2 q=vec2(dot(d,X),dot(d,Y))/.075;float disc=smoothstep(1.,.96,length(q));float mar=smoothstep(.42,.62,fbm(vec3(q*1.7+4.,.5),4));k=mix(k,vec3(2.3,2.35,2.2)*(1.-.42*mar)*(1.-.25*dot(q,q)),disc);k+=vec3(.32,.42,.75)*(exp(-sd*9.)*.55+exp(-sd*2.6)*.16);`
 :`float sd=max(dot(d,uSun),0.);k+=pow(uSunCol,vec3(2.2))*(pow(sd,1400.)*9.+pow(sd,90.)*.5+pow(sd,10.)*.14);`}gl_FragColor=vec4(k,1.);}`
 let o=new T.Mesh(new T.SphereGeometry(700,32,20),m);o.renderOrder=-999;o.visible=false;o.frustumCulled=false;o.sun=p.sun;scene.add(o);return o}

// ---------- flames: noise-shaped billboards that glow ----------
export function flame(p,size,seed){let m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{tm:time,sd:{value:seed},on:{value:1}},vertexShader:'varying vec2 v;void main(){v=uv;vec4 c=modelMatrix*vec4(0.,0.,0.,1.);float s=length(modelMatrix[1].xyz);vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec3 w=c.xyz+r*position.x*s+vec3(0.,1.,0.)*(position.y)*s;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
 fragmentShader:`varying vec2 v;uniform float tm,sd,on;${NOISE}void main(){vec2 p=vec2((v.x-.5)*2.,v.y);float n=fb(vec3(p.x*1.7+sd,p.y*2.1-tm*2.3,sd+tm*.7),0.,5),n2=fb(vec3(p.x*4.+sd,p.y*4.2-tm*4.2,sd*2.+tm),0.,4);p.x+=(n-.5)*1.15*p.y+(n2-.5)*.35*p.y;
 float w=.62*pow(max(0.,1.-p.y),.62)*smoothstep(-.03,.16,p.y);float d=w-abs(p.x)-(n2-.45)*.42*(.25+p.y);float a=smoothstep(0.,.13,d),k=clamp(d*1.55+.1*(1.-p.y)-.25*(n2-.5),0.,1.);vec3 c=mix(vec3(.95,.09,.008),vec3(1.7,.46,.03),smoothstep(.05,.42,k));c=mix(c,vec3(2.3,1.35,.36),smoothstep(.42,.95,k));a*=smoothstep(1.,.7,v.y)*on;gl_FragColor=vec4(c*a,a*.8);}`})
 let o=new T.Mesh(new T.PlaneGeometry(1.5,1.9).translate(0,.78,0),m);o.scale.setScalar(size);o.renderOrder=5;p.add(o);return o}
export {makeGrass,makeFlowers,fbm2,vnoise,groundTex,rng}
// standard material with a colour/normal snippet: oP object space (scaled), wP world, n normal, px pixel size
export const surf=(c,frag,o={})=>{let {k:_k='',...q}=o,m=new T.MeshStandardMaterial({color:c,roughness:.9,...q});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP,wN,oP;').replace('#include <project_vertex>','#include <project_vertex>\n{vec3 k=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));oP=position*k;wP=(modelMatrix*vec4(transformed,1.)).xyz;wN=normalize(mat3(modelMatrix)*objectNormal);}')
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 wP,wN,oP;vec3 gN;float gR;${NOISE}`).replace('#include <map_fragment>',`{vec3 n=normalize(wN);float px=length(fwidth(wP));gN=n;gR=roughness;${frag}}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(gN,0.)).xyz);')};m.customProgramCacheKey=()=>frag;return m}
