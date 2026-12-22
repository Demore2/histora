import re
# surf -> env.js
s=open('sets.js',encoding='utf-8').read(); a=s.index("let surf=("); b=s.index("// ashlar or marble"); f=s[a:b]
s=s[:a]+s[b:]; s=s.replace("import {landMat,","import {surf,landMat,"); open('sets.js','w',encoding='utf-8').write(s)
e=open('env.js',encoding='utf-8').read(); e+="// standard material with a colour/normal snippet: oP object space (scaled), wP world, n normal, px pixel size\nexport "+f.replace("let surf","const surf"); open('env.js','w',encoding='utf-8').write(e)
# costumes
c=open('costumes.js',encoding='utf-8').read()
c=c.replace("export function beard(h,{E},c=beardC,full=1){","export function beard(h,{E},c=beardC,full=1){\n // the shell wraps under the chin, so no bare skin shows below the curls\n {let m=new T.Mesh(new T.SphereGeometry(1.055,28,12,-.25,Math.PI+.5,Math.PI*.735,Math.PI*.265),new T.MeshStandardMaterial({color:c,roughness:1}));m.castShadow=true;h.add(m);for(let k=0;k<3;k++)for(let i=-5+k;i<=5-k;i++){let a=i*.21,y=-.8-.1*k,r=Math.sqrt(1-y*y)*1.02;E(h,c,r*Math.sin(a),y-.03,r*Math.cos(a),.13,.15,.1)}}")
c=c.replace("-.66+.33*(1-Math.cos(a))*1.55","-.74+.33*(1-Math.cos(a))*1.6")
c+='''
// sailors of the enemy fleet: three clearly different people
export const greek=n=>({other:n==1,hat:true,sleeve:[0x3565a0,0xf0e6d2,0xa8482f][n],trim:0x9c632f,dress(o){
 let {head:h,body:p,cloth:q,C,E,B,gold}=o,c=[0x3565a0,0xf0e6d2,0xa8482f][n],d=[0xf0e6d2,0x3565a0,0xe0b87a][n]
 C(p,c,0,.42,0,.36,.45,.86,.84,.045);C(q,c,0,0,0,.45,.54,.44,.84,.045);C(q,d,0,-.17,0,.545,.555,.07,.85);C(p,leather,0,.17,0,.47,.47,.11,.85)
 if(n==0){E(h,0xc98a45,0,.62,-.04,1.1,.78,1.1,.035);E(h,0xc98a45,0,1.32,.22,.34,.34,.4,.05);C(h,0x9c632f,0,.56,-.02,1.13,1.16,.12,.99,.03);beard(h,o,0x8a5a2c,.5)}
 if(n==1){C(h,d,0,.6,0,1.1,1.1,.16,1,.03);for(let i=0;i<9;i++)E(h,0x221a22,1.0*Math.sin(i*.7),.98,.95*Math.cos(i*.7),.26,.2,.26)}
 if(n==2){C(h,0xd9cbb0,0,1.02,-.05,.28,1.06,.95,1,.035);E(h,0xd9cbb0,0,1.5,-.05,.29,.17,.29);C(h,0xc4b394,0,.58,-.03,1.12,1.14,.14,1,.03);beard(h,o,0x1f191d,1.3)}
}})
'''
open('costumes.js','w',encoding='utf-8').write(c)
# beasts
b=open('beasts.js',encoding='utf-8').read()
b=b.replace("const hide=0x8d8797,dark=0x746d80,","""// skin with folds, mottling and dust; coat with hair strokes and patches
const skin=c=>surf(c,`float m=fb(oP*2.1,px*2.,4),w=fb(vec3(oP.x*3.,oP.y*9.,oP.z*3.)+3.*m,px*8.,4),f=1.-smoothstep(0.,.16,abs(fb(vec3(oP.x*2.,oP.y*7.,oP.z*2.)+2.*w,px*7.,3)-.5));diffuseColor.rgb*=(.74+.5*m)*(1.-.3*f);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.12,.97,.86),smoothstep(.4,.7,m));vec3 q=oP*vec3(4.,11.,4.);float a=fb(q,px*8.,3);gN=normalize(n+vec3(a-.5,.6*(w-.5),.5-a)*.6);gR=.82;`,{k:'el'+c})
const coat=(c,patch)=>surf(c,`float h=fb(vec3(oP.x*16.,oP.y*5.,oP.z*9.)+2.*vn(oP*3.),px*12.,4),p=smoothstep(.54,.6,fb(oP*1.35+${(patch*7).toFixed(1)},px,3));diffuseColor.rgb*=.62+.75*h;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.52,.38)*(.75+.5*h),p*${patch.toFixed(2)});diffuseColor.rgb*=mix(.62,1.,smoothstep(-.5,.1,oP.y));gN=normalize(n+vec3(h-.5,.2*(h-.5),.5-h)*.55);gR=.8;`,{k:'ox'+c+patch})
const hide=skin(0x9a93a2),dark=skin(0x7b7486),""")
b=b.replace("import {E,C,B,group,join,rod,ink,gold} from './rig.js'","import {E,C,B,group,join,rod,ink,gold} from './rig.js'\nimport {surf} from './env.js'")
b=b.replace("new T.MeshStandardMaterial({color:hide,roughness:.95,side:T.DoubleSide})","Object.assign(skin(0x9a93a2),{side:T.DoubleSide})").replace("k%2?hide:0x857f90","k%2?hide:dark")
i=b.index("export function ox(")
b=b[:i]+'''// loft: a smooth body from cross-sections [z, y, half width, half height]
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
 let L=2.5,head=group(g),eye=[-1,1].map(i=>{let e=group(head,i*.082,.038,.02);E(e,0x15100f,0,0,0,.032);E(e,new T.MeshStandardMaterial({color:0xf0b030,emissive:0x7a4a00,roughness:.15}),i*.008,.002,.004,.028);E(e,0x0a0708,i*.029,.002,.01,.007,.022,.007);let b=E(e,new T.MeshStandardMaterial({color:mark,roughness:.7}),-i*.004,.026,0,.04,.013,.05);b.rotation.z=i*.35;return e})
 for(let i of [-1,1])E(head,0x15100f,i*.028,.012,.148,.007,.007,.005);let tg=group(head,0,-.022,.15),tm=new T.MeshStandardMaterial({color:0xc01828,roughness:.3});B(tg,tm,0,0,.06,.014,.007,.12);for(let i of [-1,1]){let q=B(tg,tm,i*.018,.004,.14,.009,.006,.07);q.rotation.y=i*.5}
 let R=s=>{let u=s/L;if(s<.3){let k=s/.3;return k<.12?.03+.045*Math.sqrt(k/.12):k<.55?.075+.028*sin((k-.12)/.43*PI*.62):.1-.046*Math.min(1,(k-.55)/.4)}return (.054+.036*sin(Math.min(1,(s-.3)/1.0)*PI/2))*(1-max(0,(u-.5)/.5)**1.7)+.003}
 let pose=(t,rear=0,am=1)=>{let q=s=>{let u=max(0,1-s/.95),lift=rear*(1-Math.cos(u*PI))/2;return V(am*(.2*sin(s*4.6-t*5.2)*min(1,s*1.3+.12)+.05*sin(t*3.1)*lift),R(max(s,.32))*.86+.72*lift,-s*.8+rear*(.34*u*u-.3*sin(u*PI)))}
  let pts=[];for(let i=0;i<=N;i++)pts.push(q(L*(i/N)**1.15));for(let i=0;i<=N;i++){let a=pts[max(0,i-1)],b=pts[min(N,i+1)],d=a.clone().sub(b).normalize(),sd=V(0,1,0).cross(d);if(sd.length()<.05)sd.set(1,0,0);sd.normalize();let up=d.clone().cross(sd),s=L*(i/N)**1.15,r=R(s),fl=s<.3?.62:.9;if(i==0)r=.002
   for(let j=0;j<=M;j++){let A=PI+j/M*2*PI,o=(i*(M+1)+j)*3,p=pts[i];P[o]=p.x+sd.x*r*sin(A)+up.x*r*fl*cos(A);P[o+1]=p.y+sd.y*r*sin(A)+up.y*r*fl*cos(A);P[o+2]=p.z+sd.z*r*sin(A)+up.z*r*fl*cos(A)}
   if(i==0){let X=q(.12),D=q(0).sub(q(.2)).normalize();head.position.copy(X);head.quaternion.setFromRotationMatrix(new T.Matrix4().lookAt(D,V(),V(0,1,0)))}}
  geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();tg.visible=sin(t*13)>-.2;tg.scale.z=.6+.5*abs(sin(t*13));tg.rotation.x=.2*sin(t*31)}
 return {g,pose}}
const {abs}=Math
'''
open('beasts.js','w',encoding='utf-8').write(b)
