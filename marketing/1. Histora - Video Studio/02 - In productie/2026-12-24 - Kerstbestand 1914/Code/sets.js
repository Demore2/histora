// The front near Ploegsteert, December 1914, and a London street in August. One world for all front shots:
// British trench at z>-1.2 (floor -3.3, fire step -1.75), ground level 0, German parapet at z=-42.
import {T,scene,put,reach,bake,fire,puffs,E,B,C,group,join,rod,gold,ink,std,V,sin,cos,PI,max,min,abs,floor,hypot,mix,rand} from './lib.js'
import {surf,landMat,pines,waterMat,sky as mkSky,NOISE,fbm2,makeGrass,rng,sm,cl} from './env.js'
import {buildTree,barkMaterial} from '../QA/nature.mjs'
import * as K from './costumes.js'
export const set=()=>{let g=group(scene);g.visible=false;return g}
export const stone=(c,{w=0,h=.7,rough=.85,chip=1}={})=>surf(c,`vec2 u=abs(n.y)>.6?wP.xz:vec2(abs(n.z)>.5?wP.x:wP.z,wP.y);float j=0.,id=.5;
 ${w?`{float row=floor(u.y/${h.toFixed(3)});vec2 q=vec2(u.x/${w.toFixed(3)}+.5*mod(row,2.),u.y/${h.toFixed(3)});vec2 f=fract(q),e=min(f,1.-f)*vec2(${w.toFixed(3)},${h.toFixed(3)});float bw=${min(.05,h*.12).toFixed(3)};j=(1.-smoothstep(bw*.3,bw,min(e.x,e.y)))*(1.-smoothstep(.02,.1,px));id=h13(vec3(floor(q),3.));}`:''}
 float a=fb(wP*1.3,px*1.3,5),b=fb(wP*7.,px*7.,4);diffuseColor.rgb*=(.74+.3*a+.2*b)*(.8+.4*id)*(1.-.5*j);
 vec3 q=wP*6.;float b0=fb(q,px*6.,4);vec3 g=vec3(fb(q+vec3(.2,0,0),px*6.,4)-b0,fb(q+vec3(0,.2,0),px*6.,4)-b0,fb(q+vec3(0,0,.2),px*6.,4)-b0)/.2;g-=dot(g,n)*n;gN=normalize(n-g*.28*${chip.toFixed(2)});gR=roughness;`,{roughness:rough,k:c})
const rime=k=>k?`{float fr=smoothstep(.25,.75,n.y+.5*(fb(wP*5.,px*5.,4)-.5))*${k.toFixed(2)};diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.92,1.),fr);}`:''
export const wood=(c,ax='x',pl=.42,fr=0)=>surf(c,`float L=oP.${ax},S=oP.${ax=='x'?'z':'x'};float id=floor(S/${pl.toFixed(2)}),e=abs(fract(S/${pl.toFixed(2)})-.5);float gr=fb(vec3(L*.9+id*9.,S*16.,oP.y*16.+id),px*8.,5);diffuseColor.rgb*=(.55+.75*gr)*(.8+.4*h13(vec3(id,2.,5.)))*(1.-.7*smoothstep(.455,.49,e));gR=.7+.2*gr;${rime(fr)}`,{roughness:.8,k:c+ax})
export const cloth=(c)=>surf(c,`float f=fb(vec3(oP.x*5.,oP.y*1.2,oP.z*5.),px*4.,4);diffuseColor.rgb*=.72+.5*f;gN=normalize(n+vec3(f-.5,0.,.5-f)*.5);`,{k:c})
const burlap=fr=>surf(0xb39a6c,`float wv=sin(oP.x*150.)*sin(oP.y*150.)*(1.-smoothstep(.004,.02,px)),d=fb(wP*2.2,px*2.2,5),k=h13(floor(wP*vec3(1.05,3.1,1.7)));diffuseColor.rgb*=(.5+.62*d)*(.78+.4*k)*(1.+.14*wv);float m=smoothstep(.55,.72,fb(wP*1.1+4.,px,4));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.09,.055),m*.6);float b0=fb(wP*9.,px*9.,3);gN=normalize(n+.35*vec3(fb(wP*9.+vec3(1.,0.,0.),px*9.,3)-b0,0.,b0-.5));${rime(fr)}`,{k:fr})
// frosted world on Christmas, wet mud before: swap materials
let swaps=[];const two=(m,a,b)=>{swaps.push([m,a,b]);return m};export const frost=on=>{for(let [m,a,b] of swaps)m.material=on?b:a}
let bagA=burlap(0),bagB=burlap(.85),bagG=(()=>{let g=new T.BoxGeometry(1,1,1,10,6,8),p=g.attributes.position,v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).multiplyScalar(2);let l=(abs(v.x)**4+abs(v.y)**3+abs(v.z)**4)**.25;v.multiplyScalar(.5/max(.001,l));p.setXYZ(i,v.x,v.y,v.z)}g.deleteAttribute('uv');let n=g.attributes.normal;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.set(Math.sign(v.x)*abs(v.x*2)**3,Math.sign(v.y)*abs(v.y*2)**2,Math.sign(v.z)*abs(v.z*2)**3).normalize();n.setXYZ(i,v.x,v.y,v.z)}return g})()
export const inst=(p,geo,mat,L,shadow=true)=>{let m=new T.InstancedMesh(geo,mat,L.length),o=new T.Object3D;L.forEach(([x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx],i)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.set(sx,sy,sz);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.castShadow=shadow;m.receiveShadow=true;m.frustumCulled=false;p.add(m);return m}
export const bags=(p,x0,x1,z,y,rows,cols=2,q=r=>0)=>{let L=[];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)for(let x=x0+(r%2)*.45;x<x1;x+=.92)L.push([x+(rand()-.5)*.08,y+.16+r*.29+(rand()-.5)*.04+q(x),z-c*.52+(rand()-.5)*.1,(rand()-.5)*.14,(rand()-.5)*.16,(rand()-.5)*.12,.98,.37,.6]);return two(inst(p,bagG,bagA,L),bagA,bagB)}

// ---------- skies ----------
export const sky={
 london:mkSky(scene,{zen:'#3f7fd0',hor:'#f2e2c4',sun:[-.62,.6,.35],cover:.42,off:[7,2]}),
 rain:mkSky(scene,{zen:'#5a6470',hor:'#aeb4b4',sun:[-.3,.6,-.6],sunCol:'#d8dcdc',belly:'#5d666f',cover:.85,off:[5,3]}),
 moon:mkSky(scene,{zen:'#081028',hor:'#24345f',sunCol:'#9db2ea',belly:'#141c3c',sun:[-.17,.33,-1],cover:.3,off:[8,3],night:true}),
 moonB:mkSky(scene,{zen:'#081028',hor:'#24345f',sunCol:'#9db2ea',belly:'#141c3c',sun:[.2,.42,1],cover:.35,off:[2,7],night:true}),
 dawn:mkSky(scene,{zen:'#7d9cd0',hor:'#ffd9b0',sunCol:'#ffdcae',belly:'#c9a8b4',sun:[-.22,.16,1],cover:.45,off:[3,1]}),
 dawnN:mkSky(scene,{zen:'#7fa2d4',hor:'#f6dcc4',sunCol:'#ffe2bc',belly:'#b9b0c4',sun:[.5,.2,-.8],cover:.4,off:[1,5]}),
 day:mkSky(scene,{zen:'#5f94d8',hor:'#e6e8ea',sunCol:'#fff0d4',sun:[-.6,.34,-.7],cover:.45,off:[7,2]}),
 dusk:mkSky(scene,{zen:'#4a4f8e',hor:'#ff9f62',sunCol:'#ffb878',belly:'#8a5a80',sun:[.3,.09,-1],cover:.5,off:[6,4]}),
 grey:mkSky(scene,{zen:'#7c8698',hor:'#ccd0d6',sunCol:'#eceef2',belly:'#838c9c',sun:[-.4,.5,-.6],cover:.8,off:[4,9]})}

// ---------- the front ----------
export const front=set(),CR=[[-8.5,-9,3.1],[9,-14,3.6],[-10,-22,3.4],[11,-27,3.2],[-7.6,-33,2.4],[7.2,-5.6,1.9],[-15,-14,3.8],[17,-20,4],[-18,-30,4],[16,-35,3.4],[-14,-4.5,2.2],[15,-7,2.4],[5.8,-36.5,1.6]]
export const h=(x,z)=>{let v=.3*(fbm2(x*.34,z*.34)-.5)+.8*(fbm2(x*.07+3,z*.07)-.5)*sm(3,12,abs(x))+.07*(fbm2(x*2.2,z*2.2)-.5);for(let [a,b,r] of CR){let d=hypot(x-a,z-b)/r;if(d<1.7)v+=d<1?-.34*r*(1-d*d)+.13*r*d*d:.13*r*(1-sm(1,1.7,d))}return v*sm(-1.6,-3.2,z)*sm(-41.5,-39.5,z)}
let mudA=landMat({rock:'#6d5640',rock2:'#33271f',warm:'#7f6a4c',strata:.1,scale:1.5,snowK:0}),mudB=landMat({rock:'#8a7864',rock2:'#4d4038',warm:'#94836c',snow:'#e9f0fc',line:-99,slope:1.0,snowK:.92,strata:.1,scale:1.5,glint:1.4}),mk=(p,w,d,sx,sz,cz,fn)=>{let g=new T.PlaneGeometry(w,d,sx,sz);g.rotateX(-PI/2);let a=g.attributes.position;for(let i=0;i<a.count;i++){let z=a.getZ(i)+cz;a.setZ(i,z);a.setY(i,fn(a.getX(i),z))}g.computeVertexNormals();let m=new T.Mesh(g,mudA);m.receiveShadow=true;p.add(m);return two(m,mudA,mudB)}
mk(front,76,40.6,520,300,-21.5,h);mk(front,420,170,120,60,-126.7,(x,z)=>3.4*(fbm2(x*.02,z*.02)-.4)*sm(-46,-75,z)-.02);for(let j of [-1,1])mk(front,170,40.6,90,30,-21.5,(x,z)=>.8*(fbm2(x*.07+3,z*.07)-.5)*sm(-1.6,-6,z)-.03).position.x=j*123
export const back=group(front);mk(back,420,150,160,60,78,(x,z)=>3*(fbm2(x*.02+7,z*.02)-.4)*sm(8,40,z)-.02)
// frozen puddles in the craters
let ice=new T.MeshPhysicalMaterial({color:0xb7cde0,roughness:.12,envMapIntensity:2.6,clearcoat:1}),pud=waterMat({deep:'#3a2c20',shal:'#6b5a44',skyC:'#9aa3a8',foam:0,rough:.1});for(let [a,b,r] of CR){let m=new T.Mesh(new T.CircleGeometry(r*.68,40),pud);m.rotation.x=-PI/2;m.position.set(a,h(a,b)+.17*r,b);m.receiveShadow=true;front.add(m);two(m,pud,ice)}
let tuft=(n,pl,p=front)=>p.add(makeGrass({seed:n,n,tuft:[20,.28],place:pl,yAt:h,h:[.1,.42],w:[.02,.04],hue:[.1,.17],sat:[.22,.4],lig:[.32,.62],bend:.3,dry:.5}))
tuft(26000,r=>{let x=(r()-.5)*44,z=-3.4-r()*35;return fbm2(x*.25,z*.25+4)<.5?null:[x,z]})
// British trench
export const FL=-3.3,ST=-1.75;export const brit=group(front)
mk(brit,60,12,200,60,4.8,(x,z)=>FL+.16*(fbm2(x*.6,z*.6)-.5)-.04)
{let a=wood(0x7a5a3e,'y',.4),b=wood(0x7a5a3e,'y',.4,.4),L=[];for(let i=-34;i<=34;i++)L.push([i*.42,-1.68,-1.28+(rand()-.5)*.05,0,0,(rand()-.5)*.02,.395,3.4,.12]);two(inst(brit,new T.BoxGeometry(),a,L),a,b)
 let c=wood(0x6a4c34,'x',.5),d=wood(0x6a4c34,'x',.5,.35);for(let y of [-.45,-2.3])two(B(brit,c,0,y,-1.16,30,.22,.12),c,d);for(let i=-5;i<=5;i++){let m=C(brit,wood(0x5f4430,'y',.3),i*2.9+1.2,-1.5,-1.02,.1,.11,3.8);m.castShadow=true}
 two(B(brit,c,0,ST-.1,-.72,30,.2,.86),c,d);for(let i=-9;i<=9;i++)B(brit,c,i*1.6,(ST+FL)/2-.1,-.42,.16,ST-FL,.16);for(let k=0;k<3;k++)B(brit,c,0,FL+.3+k*.5,-.5,30,.42,.06)
 let e=wood(0x8a6a48,'x',.3);for(let i=-26;i<=26;i++){B(brit,e,i*.34,FL+.2,2.1,.26,.08,1.7)}for(let j of [1.45,2.75])B(brit,e,0,FL+.13,j,18,.1,.12)
 brit.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true})}
bags(front,-17,17,-1.35,-.02,2,2);bags(front,-17,17,-1.85,.0,1,3)
export const bilge=new T.Mesh(new T.PlaneGeometry(40,12),waterMat({deep:'#2f241a',shal:'#6e5b43',skyC:'#8f999c',foam:.03,rough:.08}));bilge.rotation.x=-PI/2;bilge.position.set(0,FL+.52,5);bilge.receiveShadow=true;brit.add(bilge)
export const shelfB=B(brit,wood(0x8a6a48,'x',.3),1.75,-1.0,-.98,2.1,.09,.5);for(let j of [-.7,.7])B(brit,0x5f4430,1.75+j,-1.2,-1.05,.09,.4,.34);C(brit,0xb8bcc0,2.45,-.79,-.95,.15,.15,.34,1,.04);C(brit,0x8f2f2a,2.12,-.82,-1.0,.13,.13,.28,1,.04)
export const lamp=group(brit,-2.0,-.62,-.9);C(lamp,0x3a3a40,0,.3,0,.05,.2,.12);C(lamp,new T.MeshBasicMaterial({color:new T.Color(3.2,1.7,.55)}),0,.06,0,.11,.11,.3);C(lamp,0x3a3a40,0,-.13,0,.19,.2,.08);for(let i=0;i<4;i++)C(lamp,0x3a3a40,.17*sin(i*1.57),.06,.17*cos(i*1.57),.014,.014,.4)
// wire: crossed pickets with loose coils
let wm=new T.MeshStandardMaterial({color:0x6f625a,metalness:.6,roughness:.5});export const wire=(z,gap)=>{let g=group(front);for(let s of [-1,1])for(let r=0;r<2;r++){let P=[],zz=z+r*.9;for(let k=0;k<=520;k++){let x=s*(gap+k*.032),a=k*.36;P.push(V(x+.08*sin(a*2.3),h(x,zz)+.55+.42*sin(a)+.08*sin(k*.13),zz+.4*cos(a)))}let m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P),1400,.013,4),wm);m.castShadow=true;g.add(m);let B0=[];for(let k=0;k<P.length;k+=5)B0.push([P[k].x,P[k].y,P[k].z,k,k*2,k*3,.016,.13,.016]);inst(g,new T.BoxGeometry(),wm,B0,false);for(let k=0;k<6;k++){let x=s*(gap+k*3);for(let t of [-1,1]){let c=C(g,0x5a4332,x,h(x,zz)+.55,zz,.05,.06,1.7);c.rotation.z=t*.5;c.castShadow=true}}}return g}
export const wireB=wire(-5.2,3.6),wireG=wire(-37.6,4.4)
// German parapet, 40 metres off on screen
bags(front,-22,22,-42,-.02,2,3);bags(front,-22,22,-42.6,.52,1,1)
// shattered trees, a farm and a church behind both lines
let bark=barkMaterial('#4a4440','#1f1c1c','#77706a',5),TG=[5,14,28].map(s=>buildTree({seed:s,trunkH:4.2,trunkR:.36,limbs:6,minY:.9,depth:3,lenK:.74,spread:[.75,.65,.6],up:.14,wobble:.35,trunkWobble:.12,leafR:[.1,.2],cardsPerM2:.01,card:.1,flare:1.2,midClusters:false,fill:0,coreK:.1,cardOut:.1,leafCol:[[.2,.3,.2]]}).wood)
let bare=(p,L)=>{for(let k=0;k<3;k++)inst(p,TG[k],bark,L.filter((_,i)=>i%3==k).map(([x,y,z,s])=>[x,y,z,0,x*7,0,s]))}
bare(front,Array.from({length:70},(_,i)=>{let x=(rand()-.5)*130,z=-54-rand()*38;return [x,-.4,z,1.1+rand()*1.1]}));bare(front,[[-13,-.3,-17,.9],[14.5,-.3,-30,1],[-19,-.3,-34,1.1],[20,-.3,-12,1]]);bare(back,Array.from({length:44},()=>{let x=(rand()-.5)*110,z=22+rand()*40;return [x,-.4,z,1.1+rand()*1.0]}))
for(let [x,z,H] of [[-5.6,-15.5,1.5],[6.4,-21,1.1],[-6.4,-28,1.8]]){let m=C(front,0x40342c,x,h(x,z)+H/2-.1,z,.12,.3,H,1);m.rotation.z=.12*sin(x*9);m.castShadow=true;C(front,0xa98a63,x+.1*H*.0,h(x,z)+H-.12,z,.02,.12,.4)}
let brick=stone(0x9a5a44,{w:.7,h:.3}),slate=stone(0x4c5058,{w:.6,h:.5});let house=(p,x,z,w=9,d=7,H=5,cut=.5)=>{let g=group(p,x,-.4,z);B(g,brick,0,H/2,0,w,H,d);let s=new T.Shape([[-d/2-.4,0],[d/2+.4,0],[0,d*.62]].map(q=>new T.Vector2(...q))),e=new T.ExtrudeGeometry(s,{depth:w*cut,bevelEnabled:false}),m=new T.Mesh(e,slate);m.rotation.y=PI/2;m.position.set(-w/2,H,0);g.add(m);B(g,brick,-w*.3,H+4.2,0,1,3,1);for(let i=-1;i<=1;i++)for(let j of [-1,1])B(g,0x1c1a22,i*w*.3,H*.55,j*d/2,1.1,1.7,.1);return g}
house(front,-17,-70);house(back,-13,40);house(back,17,48,8,6,4.6,.8);{let g=group(front,13,-.5,-84),s=stone(0x8c8680,{w:1.1,h:.6});B(g,s,0,6,0,5,12,5);C(g,slate,0,16,0,.05,3.4,8).rotation.y=PI/4;B(g,s,7,3.6,0,10,7.2,6);for(let j of [-1,1])B(g,0x1c1a22,j*1,9,2.52,.9,2,.1)}
export const mist=Array.from({length:44},()=>{let o=puffs(front,1,0xe6ebf6)[0];o.visible=true;o.userData.b=[rand()*50-25,.2+rand()*1.5,-rand()*46];o.scale.set(12,3,1);return o})
export const fogRoll=(d,op)=>mist.forEach((o,i)=>{let [x,y,z]=o.userData.b;o.visible=op>0;o.position.set(x+sin(d*.25+i)*1.5+d*.5,y,z);o.material.opacity=op;o.material.rotation=0})

// candle trees along the German line
export const xmas=Array.from({length:11},(_,i)=>{let x=(i-5)*2.55+(i%2?.3:-.2),H=i%2?2.3:2.7,g=group(front,x,.42,-41.7);pines(g,[[0,-.2,0,H]],.5);C(g,0x5f4430,0,0,0,.2,.24,.3);for(let k=0;k<13;k++){let u=(k+.5)/13,a=k*2.4,r=.33*H*(1-u)**.85+.03,y=(.16+u*.76)*H-.36*r;C(g,0xf6ecd4,r*sin(a),y+.04,r*cos(a),.028,.028,.13);fire(g,r*sin(a),y+.1,r*cos(a),.11,0);let b=E(g,new T.MeshBasicMaterial({color:new T.Color(5,2.6,.8)}),r*sin(a),y+.16,r*cos(a),.03);b.name='dot'}if(i%3==1){let l=new T.PointLight(0xffa04a,9,9);l.position.set(0,1.3,1.2);g.add(l)}return g})
export const dots=xmas.flatMap(g=>g.children.filter(o=>o.name=='dot'))

// crosses, ball, crate, barber
export const graves=group(front,0,0,-20);for(let [x,z] of [[-2.7,-1.6],[0,-2.1],[2.7,-1.6],[-5.6,-7.4],[-1.9,-7.9],[1.9,-7.9],[5.6,-7.4]]){let y=h(x,z-20),m=E(graves,mudA,x,y-.02,z+.75,.62,.34,1.15);m.castShadow=m.receiveShadow=true;let g=group(graves,x,y,z-.45);g.rotation.z=.05*sin(x*7);let w=wood(0xa07c54,'y',.3,.25);B(g,w,0,.75,0,.17,1.7,.1,.05);B(g,w,0,1.08,.02,.95,.17,.1,.05);g.traverse(o=>{o.castShadow=true})}
export const football=group(front);{let m=surf(0x8a5f3a,`vec3 q=normalize(oP);vec3 a=abs(q);vec2 u=a.x>a.y&&a.x>a.z?q.yz/a.x:a.y>a.z?q.zx/a.y:q.xy/a.z;float l=1.-smoothstep(.02,.05,abs(abs(u.x)-.36));l=max(l,1.-smoothstep(.03,.07,1.-max(abs(u.x),abs(u.y))));float s=fb(oP*9.,px*9.,4);diffuseColor.rgb*=(.5+.75*s)*(1.-.78*l);gR=.7+.2*s;`,{k:'ball'});E(football,m,0,0,0,.34,.34,.34,.05);for(let i=-2;i<=2;i++)B(football,0xe9d8b0,i*.04,.0,.335,.016,.1,.02)}
export const looseCap=group(front);K.cap(looseCap).position.set(0,-.85,0);looseCap.scale.setScalar(.92)
export const crate=group(front);{let w=wood(0xa07c54,'x',.24,.2);B(crate,w,0,.4,0,1.15,.8,.9,.02);for(let j of [-1,1])for(let k of [-1,1])B(crate,0x7a5a3e,j*.5,.4,k*.46,.12,.84,.05)}
export const sign=group(front);{let cv=document.createElement('canvas');cv.width=768;cv.height=384;let c=cv.getContext('2d'),dr=()=>{c.fillStyle='#c7a676';c.fillRect(0,0,768,384);for(let i=0;i<160;i++){c.fillStyle=`rgba(80,50,25,${.05+.08*rand()})`;c.fillRect(0,rand()*384,768,1+rand()*4)}c.fillStyle='#2a1c14';c.textAlign='center';c.font='900 112px Mont,Arial Black';c.fillText('BARBER',384,170);c.font='800 66px Mont,Arial';c.fillText('no man’s land',384,285)};dr();let t=new T.CanvasTexture(cv);t.redraw=dr;t.colorSpace=T.SRGBColorSpace;C(sign,0x6a4c34,0,1.1,-.07,.07,.08,3.4,1,.1);let m=new T.Mesh(new T.PlaneGeometry(2.1,1.05),new T.MeshStandardMaterial({map:t,roughness:.9}));m.position.set(0,2.35,.06);B(sign,0x6a4c34,0,2.35,0,2.18,1.13,.08);sign.add(m)}
export const sheetFlag=(txt)=>{let g=group(front),cv=document.createElement('canvas');cv.width=1024;cv.height=512;let c=cv.getContext('2d'),dr=()=>{c.fillStyle='#efe8d8';c.fillRect(0,0,1024,512);for(let i=0;i<240;i++){c.fillStyle=`rgba(120,95,60,${.02+.04*rand()})`;c.beginPath();c.ellipse(rand()*1024,rand()*512,20+rand()*90,8+rand()*40,rand()*3,0,7);c.fill()}c.fillStyle='#1f1a20';c.textAlign='center';c.textBaseline='middle';c.font='900 176px Mont';txt.forEach((q,i)=>c.fillText(q,512,256+(i-(txt.length-1)/2)*190,960))};dr();let t=new T.CanvasTexture(cv);t.redraw=dr;t.colorSpace=T.SRGBColorSpace
 let geo=new T.PlaneGeometry(3.7,1.85,40,16),m=new T.Mesh(geo,new T.MeshStandardMaterial({map:t,side:T.DoubleSide,roughness:1}));m.castShadow=true;m.position.y=2.7;g.add(m);for(let j of [-1,1]){let s=C(g,0x6a4c34,j*1.88,1.7,0,.05,.06,3.9,1,.15);s.castShadow=true}let b=geo.attributes.position.clone();g.wave=t=>{let a=geo.attributes.position;for(let i=0;i<a.count;i++){let x=b.getX(i),y=b.getY(i),e=1-(x/1.85)**2;a.setZ(i,e*(.16*sin(x*2.2-t*6)+.1*sin(y*2+x*3-t*8)));a.setY(i,y-.12*e)}a.needsUpdate=true;geo.computeVertexNormals()};return g}
export const dirt=puffs(front,34,0x8a6f52),smoke=puffs(front,26,0xf0ece6),breathP=puffs(front,60,0xf4f7ff),snowP=puffs(front,26,0xf4f7ff)
export const flash=group(front);{let m=new T.MeshBasicMaterial({color:new T.Color(9,5,1.6)});E(flash,m,0,0,0,.16);for(let i=0;i<6;i++){let c=C(flash,m,.22*sin(i*1.05),.22*cos(i*1.05),0,.005,.06,.4);c.rotation.z=-i*1.05}}
export const rifle=(p,frostd)=>{let g=group(p),w=0x7a4a2a,s=0x3c4048;let st=B(g,w,0,-.1,-.55,.13,.24,.62,.05);st.rotation.x=-.2;B(g,w,0,0,.2,.13,.16,1.0,.05);B(g,w,0,.02,1.1,.1,.12,.95,.05);let b=C(g,s,0,.05,1.05,.033,.033,1.5);b.rotation.x=PI/2;let n=C(g,s,0,.03,1.72,.055,.055,.1);n.rotation.x=PI/2;B(g,s,0,.13,1.68,.02,.09,.03);B(g,s,0,.14,.32,.07,.07,.1);B(g,s,.1,.02,-.02,.12,.05,.05);B(g,s,0,-.16,.12,.08,.16,.2);g.traverse(o=>o.castShadow=true);return g}
export const rat=p=>{let g=group(p),c=0x5a4a44;E(g,c,0,.17,-.05,.16,.15,.29,.06);E(g,c,0,.2,.25,.11,.1,.17,.07);E(g,0xe39a94,0,.19,.42,.03);for(let j of [-1,1]){E(g,0xd99a90,j*.09,.31,.18,.065,.075,.025,.12);E(g,0x0c0a10,j*.075,.235,.33,.024)}g.legs=[-1,1].flatMap(j=>[.16,-.2].map(z=>E(g,0xd99a90,j*.1,.03,z,.03,.05,.055)));let t=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(0,.13,-.3),V(.05,.08,-.5),V(-.05,.12,-.68),V(.03,.2,-.85)]),20,.022,6),std(0xd99a90));g.add(t);g.tail=t;g.traverse(o=>o.castShadow=true);return g}

// ---------- extras: same doll, baked ----------
let T5=[0,1,2,3,4].map(n=>K.tommy(n)),G5=[0,1,2,3,4].map(n=>K.german(n))
export const crowdT=bake(front,45,T5,{acts:[['idle',.2],['walk',.12],['idle',.6],['walk',.62],['idle',.4]],mood:[1,2,1,11,1]}),crowdG=bake(front,45,G5,{acts:[['walk',.12],['idle',.2],['walk',.62],['idle',.6],['idle',.4]],mood:[1,1,2,1,11]})
export const lineT=bake(front,30,T5,{acts:[['idle',.2],['idle',.6]],mood:[7,3,9,3,7]}),lineG=bake(front,30,G5,{acts:[['idle',.2],['idle',.6]],mood:[13,1,13,13,1]})

// ---------- London, August 1914 ----------
export const london=set();{let road=new T.Mesh(new T.PlaneGeometry(120,140),stone(0x8f8579,{w:.62,h:.42,rough:.75}));road.rotation.x=-PI/2;road.position.z=-40;road.receiveShadow=true;london.add(road)
 let curb=stone(0xc4b8a6,{w:1.6,h:1.6});for(let j of [-1,1])B(london,curb,j*9,.12,-40,7,.24,140)
 let br=[0xa8553c,0xc48a5a,0x8d4a3a,0xb9704c].map(c=>stone(c,{w:.56,h:.24,chip:.5})),wh=stone(0xf0e6d4,{}),gl=new T.MeshStandardMaterial({color:0x34455a,roughness:.12,envMapIntensity:3}),dr=[0x2f5f4a,0x8c2f33,0x2f4a7c,0x3a2a2a]
 for(let j of [-1,1])for(let i=0;i<11;i++){let z=4-i*7,H=11+(i*3+j)%3,x=j*12.6,g=group(london,x,0,z);g.rotation.y=-j*PI/2;B(g,br[(i+(j>0?2:0))%4],0,H/2,-2.4,7,H,5);B(g,wh,0,H+.15,-2.2,7.1,.5,5.3);for(let f=0;f<3;f++)for(let k of [-1,1]){let y=2.7+f*3.2;if(f==0&&k<0){B(g,dr[(i*3+j+4)%4],-1.9,1.75,.12,1.5,3.1,.16);B(g,wh,-1.9,3.5,.16,2.0,.4,.4);continue}B(g,wh,k*1.8,y,.1,1.75,2.3,.14);B(g,gl,k*1.8,y,.16,1.4,1.95,.08);B(g,wh,k*1.8,y,.21,.07,1.95,.05);B(g,wh,k*1.8,y,.21,1.4,.07,.05);B(g,wh,k*1.8,y-1.25,.25,1.95,.16,.35)}for(let k=0;k<2;k++)B(g,br[2],-2.4+k*4.8,H+1.4,-2.6,1.2,2.2,1)
  g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true})}
 // clock tower at the end of the street
 let t=group(london,-1.5,0,-92),ts=stone(0xd8b984,{w:1.2,h:.7});B(t,ts,0,15,0,7,30,7);B(t,ts,0,33,0,8,7,8);let fc=C(t,new T.MeshBasicMaterial({color:0xfff6dc}),0,33,4.1,2.7,2.7,.2);fc.rotation.x=PI/2;for(let [a,l] of [[.5,1.7],[-1.9,2.3]]){let m=B(t,0x1c1a22,sin(a)*l/2,33+cos(a)*l/2,4.3,.25,l,.1);m.rotation.z=-a}C(t,stone(0x59636c,{w:.8,h:.6}),0,41.5,0,.2,5.6,10).rotation.y=PI/4
 let cv=document.createElement('canvas');cv.width=512;cv.height=300;let c=cv.getContext('2d');c.fillStyle='#1f3a7a';c.fillRect(0,0,512,300);let X=(w,col,o=0)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(0,o);c.lineTo(512,300+o);c.moveTo(512,-o);c.lineTo(0,300-o);c.stroke()};X(62,'#f4efe4');X(22,'#c4242f',8);c.fillStyle='#f4efe4';c.fillRect(206,0,100,300);c.fillRect(0,100,512,100);c.fillStyle='#c4242f';c.fillRect(226,0,60,300);c.fillRect(0,120,512,60);let jt=new T.CanvasTexture(cv);jt.colorSpace=T.SRGBColorSpace;let jm=new T.MeshStandardMaterial({map:jt,side:T.DoubleSide,roughness:1})
 london.userData.flags=[];for(let i=0;i<9;i++){let j=i%2?1:-1,g=group(london,j*9.9,6.6+(i%3)*.8,1-i*6);let p=C(g,0x8a6a48,-j*.8,.7,0,.04,.05,2.6);p.rotation.z=j*.8;let f=new T.Mesh(new T.PlaneGeometry(2.3,1.35,12,6),jm);f.position.set(-j*1.6,.55,0);f.castShadow=true;g.add(f);london.userData.flags.push(f)}
 let tri=new T.Shape([new T.Vector2(-.24,0),new T.Vector2(.24,0),new T.Vector2(0,-.6)]),tg=new T.ShapeGeometry(tri);[0xc4242f,0xf4efe4,0x1f3a7a].forEach((col,q)=>{let L=[];for(let s=0;s<8;s++)for(let k=0;k<28;k++)if((k+s)%3==q){let u=k/27*2-1;L.push([u*9.8,7.8+s*.1-1.5*(1-u*u),-2-s*6.4,0,0,(u)*.25])}inst(london,tg,new T.MeshStandardMaterial({color:col,side:T.DoubleSide,roughness:1}),L)})}
export const cheer=bake(london,120,[0,1,2,3,4].map(K.civ),{acts:[['idle',.2],['idle',.6]],mood:[1,1,2,1,1],dress:(r,i)=>{reach(r,1,.72,1.0+.1*(i%2),.35,0);if(i%2)reach(r,0,-.72,.95,.35,0)}}),column=bake(london,60,[0,1,2,3,0].map(n=>K.tommy(n)),{acts:[['walk',.12],['walk',.62],['walk',.37],['walk',.87]],mood:[1,9,2,1,1],dress:r=>{let g=rifle(r.body);g.position.set(.5,.62,-.1);g.rotation.x=-1.15;reach(r,1,.5,.3,.45,3)}})
export const sets=[front,london]
