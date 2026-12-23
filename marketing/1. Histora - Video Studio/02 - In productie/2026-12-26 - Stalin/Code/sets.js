// All locations. Every set is its own group at the origin; only one is visible per shot.
import {T,scene,reach,bake,fire,puffs,E,B,C,group,join,rod,gold,ink,std,V,sin,cos,PI,max,min,abs,floor,hypot,mix,rand} from './lib.js'
import {surf,pines,sky as mkSky} from './env.js'
import * as K from './costumes.js'
import * as G from './gebouwen.js'
import * as Q from './vervoer.js'
import * as O from './oorlog.js'
export const sets=[]
const set=()=>{let g=group(scene);g.visible=false;sets.push(g);return g}
const shade=o=>{o.traverse(q=>{if(q.isMesh)q.castShadow=q.receiveShadow=true});return o}
export const stone=(c,{w=0,h=.7,chip=1}={})=>surf(c,`vec2 u=abs(n.y)>.6?wP.xz:vec2(abs(n.z)>.5?wP.x:wP.z,wP.y);float j=0.,id=.5;
 ${w?`{float row=floor(u.y/${h.toFixed(3)});vec2 q=vec2(u.x/${w.toFixed(3)}+.5*mod(row,2.),u.y/${h.toFixed(3)});vec2 f=fract(q),e=min(f,1.-f)*vec2(${w.toFixed(3)},${h.toFixed(3)});float bw=${Math.min(.05,h*.12).toFixed(3)};j=(1.-smoothstep(bw*.3,bw,min(e.x,e.y)))*(1.-smoothstep(.02,.1,px));id=h13(vec3(floor(q),3.));}`:''}
 float a=fb(wP*1.3,px*1.3,5),b=fb(wP*7.,px*7.,4);diffuseColor.rgb*=(.74+.3*a+.2*b)*(.8+.4*id)*(1.-.5*j);gR=roughness;`,{roughness:.85,k:c+'s'+w+h})
export const wood=(c,ax='x',pl=.42)=>surf(c,`float L=oP.${ax},S=oP.${ax=='x'?'z':'x'};float id=floor(S/${pl.toFixed(2)}),e=abs(fract(S/${pl.toFixed(2)})-.5);float gr=fb(vec3(L*.9+id*9.,S*16.,oP.y*16.+id),px*8.,5);diffuseColor.rgb*=(.6+.7*gr)*(.82+.36*h13(vec3(id,2.,5.)))*(1.-.6*smoothstep(.455,.49,e));gR=.7+.2*gr;`,{roughness:.8,k:c+ax+pl})
const planks=(c,w=.9)=>surf(c,`float id=floor((wP.x+40.)/${w.toFixed(2)}),e=abs(fract((wP.x+40.)/${w.toFixed(2)})-.5);float gr=fb(vec3(wP.x*14.,wP.y*.8+id*7.,wP.z*14.),px*6.,5);diffuseColor.rgb*=(.62+.65*gr)*(.82+.36*h13(vec3(id,1.,3.)))*(1.-.6*smoothstep(.46,.495,e));`,{roughness:.85,k:c+'p'})
const snowM=surf(0xdfe6f2,`diffuseColor.rgb*=.86+.22*fb(wP*.7,px*.7,5)+.08*fb(wP*6.,px*6.,3);float s0=fb(wP*2.,px*2.,4);gN=normalize(n+.5*vec3(fb(wP*2.+vec3(.3,0,0),px*2.,4)-s0,0.,fb(wP*2.+vec3(0,0,.3),px*2.,4)-s0));`,{roughness:.8,k:'snow'})
const floorP=(p,m,w=80,d=80,z=-20,y=0)=>{let q=new T.Mesh(new T.PlaneGeometry(w,d),m);q.rotation.x=-PI/2;q.position.set(0,y,z);q.receiveShadow=true;p.add(q);return q}
const canvasT=(w,h,draw)=>{let cv=document.createElement('canvas');cv.width=w;cv.height=h;let c=cv.getContext('2d'),t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.redraw=()=>{c.clearRect(0,0,w,h);draw(c);t.needsUpdate=true};t.redraw();document.fonts.ready.then(t.redraw);return t}
export const card=(p,w,h,tex,o={})=>{let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex,roughness:1,side:T.DoubleSide,...o}));p.add(m);return m}
const paperTex=(lines,{big,head}={})=>canvasT(512,680,c=>{c.fillStyle='#efe6cf';c.fillRect(0,0,512,680);c.fillStyle='#2a1c14';c.textAlign='center';if(head){c.font='800 44px Mont';c.fillText(head,256,80)}for(let i=0;i<lines;i++){c.fillRect(56,130+i*34,300+((i*137)%110),7)}if(big){c.font='900 72px Mont';c.fillStyle='#8f1f1f';c.fillText(big,256,610)}})
const lampM=c=>new T.MeshBasicMaterial({color:new T.Color(...c)})
export const lamp=(p,x,y,z,shadeC=0x2f6b4f)=>{let g=group(p,x,y,z);C(g,0xb07a35,0,.05,0,.34,.38,.1);C(g,0xb07a35,0,.55,0,.05,.05,1);C(g,shadeC,0,1.1,0,.28,.62,.42,1,.04);E(g,lampM([4,2.6,1.1]),0,.92,0,.18);return g}
export const candle=(p,x,y,z)=>{let g=group(p,x,y,z);C(g,0xf1e6c8,0,.22,0,.09,.1,.44);C(g,0xb07a35,0,0,0,.24,.26,.06);fire(g,0,.46,0,.2,0);return g}
export const snowfl=group(scene);const flakes=Array.from({length:420},()=>{let o=E(snowfl,new T.MeshBasicMaterial({color:0xf4f8ff,transparent:true,opacity:.9}),0,0,0,.014+rand()**3*.03);o.userData.p=[rand(),rand(),rand(),rand()];return o})
export const snowfall=(t,x,y,z,w=9)=>{snowfl.visible=true;flakes.forEach(o=>{let [a,b,c,d]=o.userData.p;o.position.set(x+w*(((a+t*.025*(.5+d))%1)*2-1),y+w*1.1*(1-2*((b+t*(.07+.06*c))%1)),z+w*(c*2-1)+.2*sin(t*2+d*9))})}
export const sky={
 parade:mkSky(scene,{zen:'#5f74a8',hor:'#ffc9a0',sunCol:'#ffd9a8',belly:'#9a7f98',sun:[-.5,.18,-1],cover:.5,off:[3,1]}),
 day:mkSky(scene,{zen:'#4f86cc',hor:'#f2dfbe',sunCol:'#fff0d4',sun:[-.6,.4,-.7],cover:.42,off:[7,2]}),
 night:mkSky(scene,{zen:'#081028',hor:'#2c3a68',sunCol:'#9db2ea',belly:'#141c3c',sun:[-.25,.3,-1],cover:.3,off:[8,3],night:true}),
 grey:mkSky(scene,{zen:'#66707f',hor:'#c6c4c2',sunCol:'#eceef2',belly:'#737b8a',sun:[-.4,.4,-.6],cover:.82,off:[4,9]}),
 war:mkSky(scene,{zen:'#4a3f55',hor:'#e58a52',sunCol:'#ffb070',belly:'#57404a',sun:[.35,.12,-1],cover:.68,off:[6,4]}),
 field:mkSky(scene,{zen:'#6a7fa8',hor:'#f0b584',sunCol:'#ffd09a',belly:'#8a7488',sun:[.45,.16,-1],cover:.55,off:[1,5]})}

// ---------- Red Square, winter ----------
export const square=set(),banners=[];{floorP(square,stone(0x8d8890,{w:.9,h:.6}),160,160,-40);floorP(square,snowM,160,30,-36,.02)
 let brick=stone(0x9c3f36,{w:.7,h:.32}),cream=stone(0xe8ddc6,{w:.8,h:.5}),green=stone(0x3f7a68,{w:.5,h:.4})
 B(square,brick,0,4.5,-34,90,9,2);for(let i=-30;i<=30;i++){B(square,brick,i*1.45,9.4,-34,.8,.9,2);for(let j of [-1,1])B(square,brick,i*1.45+j*.26,10.05,-34,.26,.45,2)}B(square,snowM,0,9.02,-33.4,90,.12,1)
 let tw=group(square,-5.5,0,-35);B(tw,brick,0,9,0,6,18,5);B(tw,cream,0,18.3,0,6.6,.7,5.6);B(tw,brick,0,21,0,4.6,5,4);let f=C(tw,0x1f1d26,0,21,2.05,1.5,1.5,.12);f.rotation.x=PI/2;let h1=B(tw,gold,0,21.45,2.14,.12,.95,.05),h2=B(tw,gold,.32,21,2.14,.62,.12,.05);B(tw,cream,0,23.8,0,5,.6,4.4);C(tw,brick,0,25.6,0,1.7,1.9,3);C(tw,green,0,30,0,.12,2.0,6);let star=group(tw,0,33.6,0);for(let k=0;k<5;k++){let a=k*PI*.4,s=C(star,lampM([3,.35,.25]),sin(a)*.55,cos(a)*.55,0,.01,.28,1.1);s.rotation.z=-a}E(star,lampM([3,.35,.25]),0,0,0,.36,.36,.16);shade(tw)
 let tw2=group(square,16,0,-36);B(tw2,brick,0,7,0,5,14,4);C(tw2,green,0,18,0,.1,3.6,8).rotation.y=PI/4;shade(tw2)
 let red=new T.MeshStandardMaterial({color:0xc22525,roughness:.85,side:T.DoubleSide});for(let [x,z,H] of [[-4.6,-12,7],[4.8,-13,7.4],[-7,-24,8],[7.2,-25,8],[-10,-32.6,9],[9.6,-32.6,9]]){C(square,0x4a3a2c,x,H/2,z,.07,.09,H);let q=new T.Mesh(new T.PlaneGeometry(2.4,1.5,16,6),red);q.position.set(x+1.2,H-.8,z);q.castShadow=true;square.add(q);q.userData.b=q.geometry.attributes.position.clone();banners.push(q)}}
export const wave=t=>banners.forEach((q,i)=>{let a=q.geometry.attributes.position,b=q.userData.b;for(let k=0;k<a.count;k++){let x=b.getX(k)+1.2;a.setZ(k,.16*x*sin(x*2.6-t*7+i))}a.needsUpdate=true;q.geometry.computeVertexNormals()})
export const march=bake(square,48,[0,1,2,3,4].map(K.soldier),{acts:[['walk',.12],['walk',.62],['walk',.37],['walk',.87]],mood:[9,9,0,9,9]})

// ---------- Gori: one room ----------
export const home=set();{floorP(home,wood(0x8a6444,'x',.6),30,20,0);B(home,planks(0xa98a68),0,6,-4.6,22,12,.4);for(let j of [-1,1])B(home,planks(0x8f7256),j*6.4,6,0,.4,12,12)
 let w=group(home,2.6,4.3,-4.35);B(w,lampM([2.2,1.2,.6]),0,0,0,2.0,2.2,.04);for(let [x,y,a,b] of [[0,0,.12,2.3],[0,0,2.1,.12],[-1.05,0,.2,2.45],[1.05,0,.2,2.45],[0,1.15,2.3,.2],[0,-1.15,2.3,.2]])B(w,wood(0x5a3e2a,'y',.3),x,y,.08,a,b,.14)
 for(let k=0;k<2;k++){B(home,wood(0x6a4a30,'x',.3),-3,4.2+k*1.5,-4.25,3,.14,.5);for(let i=0;i<4;i++){E(home,[0x3a2418,0x5a3420,0x241a16,0x6a4024][i],-4.1+i*.72,4.45+k*1.5,-4.2,.28,.17,.22,.06)}}
 let t=group(home,-2.6,0,-1.6);B(t,wood(0x7a5234,'x',.3),0,1.35,0,2.6,.18,1.3,.02);for(let j of [-1,1])for(let k of [-1,1])B(t,0x4a3020,j*1.15,.65,k*.5,.14,1.3,.14);for(let i=0;i<3;i++)E(t,0x3a2418,-.6+i*.5,1.6,.1-i*.12,.36,.16,.2,.06);shade(t);lamp(home,-3.4,1.45,-1.9,0xb8863a);shade(home)}
export const bottle=group(home);C(bottle,0x2f6b3c,0,.34,0,.19,.21,.68,1,.06);C(bottle,0x2f6b3c,0,.82,0,.07,.1,.3,1,.08);C(bottle,0xd9b777,0,.99,0,.08,.08,.07);shade(bottle)

// ---------- Tiflis seminary: a stone cell ----------
export const cell=set();{floorP(cell,stone(0x6f6660,{w:1.4,h:1.0}),30,20,0);let s=stone(0x857a72,{w:1.3,h:.6});B(cell,s,-4.4,6,-3.6,6,12,.5);B(cell,s,3.6,6,-3.6,5.2,12,.5);B(cell,s,-.2,9,-3.6,2.8,6,.5)
 B(cell,wood(0x2f2018,'y',.3),-.2,3,-4.6,2.8,6,.1)
 let w=group(cell,-3.2,6.0,-3.3);B(w,lampM([.35,.55,1.3]),0,0,0,1.3,1.8,.04);let a=C(w,lampM([.35,.55,1.3]),0,.9,0,.65,.65,.04);a.rotation.x=PI/2;for(let x of [-.22,.22])B(w,0x1c1a22,x,.2,.1,.07,2.5,.08);B(w,0x1c1a22,0,0,.1,1.4,.07,.08)
 let t=group(cell,1.7,0,-.6);B(t,wood(0x6a4a30,'x',.3),0,1.2,0,2.0,.16,1.0,.02);for(let j of [-1,1])for(let k of [-1,1])B(t,0x3a281a,j*.85,.58,k*.36,.12,1.16,.12);for(let i=0;i<4;i++)B(t,[0x8f2a2a,0x2a4a6a,0x4a5a32,0x8f2a2a][i],.55,1.36+i*.15,-.1,.7,.14,.5,.04).rotation.y=i*.23;candle(t,-.55,1.3,0);shade(t);shade(cell)}
export const door=group(cell,-1.55,0,-3.3);{B(door,wood(0x5a3a26,'y',.34),1.35,2.6,0,2.7,5.2,.16,.012);for(let y of [1,4.2])B(door,0x2a2a32,1.35,y,.12,2.6,.16,.05);E(door,gold,2.35,2.5,.14,.1);shade(door)}
export const book=p=>{let g=group(p);B(g,0x9a1f22,0,0,-.03,.86,.6,.06,.04);for(let j of [-1,1]){B(g,0xf1e6c8,j*.2,0,.03,.38,.52,.05).rotation.y=-j*.18;for(let k=0;k<5;k++)B(g,0x4a3a30,j*.2,.16-k*.08,.075,.27,.022,.012)}return shade(g)}

// ---------- Tiflis square 1907 ----------
export const tiflis=set();{floorP(tiflis,stone(0xc0a684,{w:.7,h:.5}),120,120,-30)
 let cols=[0xd9b777,0xc8705a,0xe8dcc0,0x9ab0a0];for(let i=0;i<6;i++){let h=G.stadshuis1900(tiflis,{kleur:cols[i%4],breedte:8,verdiepingen:2+(i%2),dak:0x8a4a38,seed:i+2});h.position.set(-21+i*8.4,0,-24-(i%2)*1.2)}
 for(let j of [-1,1])for(let i=0;i<3;i++){let h=G.stadshuis1900(tiflis,{kleur:cols[(i+1+(j>0?1:0))%4],breedte:8,verdiepingen:2,dak:0x8a4a38,seed:i+9});h.position.set(j*15,0,-14+i*9);h.rotation.y=-j*PI/2}}
export const coach=Q.koets(tiflis,{kleur:0x2f4a34,sier:0x35553c,paarden:2,gordijn:0x1d2a1e})
export const bags=Array.from({length:7},()=>{let g=group(tiflis);E(g,0xb39a6c,0,.3,0,.34,.36,.3,.06);C(g,0x8a7048,0,.68,0,.16,.09,.2,1,.08);return shade(g)})
export const coins=(()=>{let m=new T.InstancedMesh(new T.CylinderGeometry(.11,.11,.035,16),new T.MeshStandardMaterial({color:0xe6b460,metalness:.8,roughness:.3}),140);m.castShadow=true;m.frustumCulled=false;tiflis.add(m);return m})()
export const boom=O.explosie(tiflis,{maat:.7,aarde:0x9a7a5a,zaad:5})

// ---------- Siberia ----------
export const siber=set();{floorP(siber,snowM,200,160,-50)
 let L=[];for(let i=0;i<90;i++){let x=(rand()-.5)*70,z=-9-rand()*50;if(abs(x)<4&&z>-22)continue;L.push([x,-.1,z,3.5+rand()*5])}pines(siber,L,.75)
 let h=group(siber,4.6,0,-9);h.rotation.y=-.35;let log=wood(0x6a4a34,'x',.3);for(let k=0;k<7;k++){let a=C(h,log,0,.25+k*.46,2,.26,.26,6);a.rotation.z=PI/2;for(let j of [-1,1]){let b=C(h,log,j*2.8,.48+k*.46,0,.26,.26,4.6);b.rotation.x=PI/2}}for(let j of [-1,1]){let r=B(h,snowM,0,4.2,j*1.25,6.8,.3,3.1,.008);r.rotation.x=j*.62}B(h,lampM([3,1.7,.6]),-.9,1.8,2.28,1.1,.95,.05);B(h,0x3a281a,-.9,1.8,2.33,.09,.95,.05);B(h,0x3a281a,-.9,1.8,2.33,1.1,.09,.05);B(h,0x3a281a,1.5,1.35,2.28,1.3,2.7,.08);shade(h)
 for(let i=0;i<40;i++){let x=(rand()-.5)*30,z=rand()*-20+3;E(siber,snowM,x,-.12,z,.6+rand()*1.6,.2+rand()*.3,.6+rand()*1.2)}}
export const sigTex=canvasT(640,400,c=>{c.fillStyle='#efe4c8';c.fillRect(0,0,640,400);c.fillStyle='#2a1c14';for(let i=0;i<4;i++)c.fillRect(50,50+i*42,380+((i*97)%160),9);c.textAlign='center';c.font='900 130px Mont';c.fillText('STALIN',320,330)})

// ---------- offices (party desk, night 1941, signing) ----------
export const office=set();export let winGlow,calTex,calMonth='22';{floorP(office,wood(0x6a4630,'x',.7),30,20,0);let w=wood(0x6d4a34,'y',.8);B(office,w,0,6,-4.6,20,12,.3);B(office,wood(0x55382a,'x',.5),0,1.1,-4.38,20,2.2,.1);for(let i=-6;i<=6;i++)B(office,0x3f2a1e,i*1.5,6.5,-4.4,.12,9,.1)
 let win=group(office,2.6,5.2,-4.3);winGlow=new T.MeshBasicMaterial({color:new T.Color(.2,.35,.9)});B(win,winGlow,0,0,0,2.2,3,.04);for(let [x,y,a,b] of [[0,0,.1,3],[0,0,2.2,.1],[-1.15,0,.2,3.2],[1.15,0,.2,3.2],[0,1.55,2.5,.2],[0,-1.55,2.5,.2]])B(win,0x2a1a12,x,y,.08,a,b,.12);for(let j of [-1,1])B(win,0x8f1f28,j*1.65,-.1,.15,.7,3.8,.2,.02)
 calTex=canvasT(256,300,c=>{c.fillStyle='#f4eedc';c.fillRect(0,0,256,300);c.fillStyle='#b3262e';c.fillRect(0,0,256,74);c.fillStyle='#fff';c.textAlign='center';c.font='800 44px Mont';c.fillText('JUNE',128,53);c.fillStyle='#1c1a16';c.font='900 130px Mont';c.fillText('22',128,215);c.font='700 40px Mont';c.fillText('1941',128,272)});shade(office)}
export const calendar=card(office,1.25,1.46,calTex);calendar.position.set(-1.95,3.85,-4.3)
export const desk=group(office);{B(desk,wood(0x4a2c1e,'x',.4),0,1.3,0,4.4,.2,1.6,.015);B(desk,0x2f4a34,0,1.415,0,3.4,.03,1.2);B(desk,wood(0x55341f,'x',.4),0,.65,.66,4.1,1.1,.12,.012);for(let j of [-1,1])B(desk,wood(0x55341f,'x',.4),j*1.9,.65,0,.5,1.3,1.4,.012);shade(desk)}
export const dlamp=lamp(desk,-1.75,1.42,-.1)
export const files=[-1.25,1.4,1.95].map((x,i)=>Array.from({length:16},(_,k)=>{let o=B(desk,k%3==0?0xc99a5a:0xefe4c8,x+.05*sin(k*7),1.46+k*.085,-.15+.04*cos(k*5),.62,.075,.8,.03);o.rotation.y=.12*sin(k*3+i);return o}))
export const stamp=group(desk);C(stamp,0x3a2418,0,.34,0,.07,.1,.36);E(stamp,0x3a2418,0,.56,0,.13);C(stamp,0x8f1f1f,0,.08,0,.18,.2,.16);shade(stamp)
export const sheet=card(desk,.9,1.15,paperTex(14,{head:'LIST'}));sheet.rotation.x=-PI/2;sheet.position.set(.05,1.44,.1)
export const telegrams=Array.from({length:5},(_,i)=>card(office,.62,.82,paperTex(9,{big:'URGENT'})))
export const pen=group(desk);C(pen,0x1c1a22,0,.3,0,.05,.05,.6);C(pen,gold,0,-.02,0,.04,.005,.1);shade(pen)

// ---------- Gorki: Lenin's room, and the envelope ----------
export const gorki=set();{floorP(gorki,wood(0x8a6a4a,'x',.6),30,20,0);B(gorki,planks(0xc9c0a4,1.3),0,6,-4.6,20,12,.3)
 let win=group(gorki,-2.4,5,-4.35);B(win,lampM([1.1,1.35,1.9]),0,0,0,2.6,3.6,.04);for(let [x,y,a,b] of [[0,0,.1,3.6],[0,.4,2.6,.1],[-1.35,0,.2,3.8],[1.35,0,.2,3.8],[0,1.85,2.9,.2],[0,-1.85,2.9,.2]])B(win,0xf1ebdd,x,y,.08,a,b,.12)
 let c=group(gorki,-.9,0,-1.2);let red=0x6a3a3a;B(c,red,0,.85,0,2.1,.5,1.6,.03);B(c,red,0,2.3,-.75,2.1,2.6,.4,.03);for(let j of [-1,1]){B(c,red,j*1.12,1.45,0,.36,.8,1.6,.04);B(c,0x3a281a,j*.9,.3,.6,.18,.6,.18)}shade(c);lamp(gorki,2.5,1.5,-2.6,0xd9a64e);B(gorki,wood(0x5a3a26,'x',.3),2.5,.75,-2.6,1.2,1.5,.9,.02);shade(gorki)}
export const blanket=group(gorki);E(blanket,0x7a4a44,0,-.02,0,.98,.3,.72,.045);{let f=group(blanket,0,-.5,.6);f.rotation.x=-.12;B(f,0x7a4a44,0,0,0,1.8,1.05,.16,.045);for(let k of [-.6,0,.6])B(f,0xd8c7a0,k,0,.085,.07,1.05,.02);for(let k of [-.3,.12])B(f,0x3e5a55,0,k,.09,1.8,.1,.02);for(let k=-6;k<7;k++)C(f,0xd8c7a0,k*.14,-.58,0,.025,.02,.16)}shade(blanket)
export const envelope=group(gorki);{B(envelope,0xe8d9b0,0,0,0,1.5,.95,.07,.03);for(let j of [-1,1]){let m=B(envelope,0xbfa878,j*.36,.22,.05,.9,.035,.02);m.rotation.z=-j*.56}C(envelope,0x9a1a1a,0,-.04,.07,.2,.2,.07,1,.08).rotation.x=PI/2;C(envelope,0xc22a2a,0,-.04,.12,.11,.11,.04).rotation.x=PI/2;shade(envelope)}

// ---------- party congress ----------
export const hall=set();{floorP(hall,wood(0x8a5a3a,'x',.8),60,50,-10);B(hall,planks(0xc9b08a,1.6),0,9,-18,40,18,.4)
 let red=new T.MeshStandardMaterial({color:0xa81f24,roughness:1});for(let j of [-1,1]){B(hall,red,j*7.5,9,-17.6,3,14,.2);for(let i=0;i<3;i++)C(hall,stone(0xe8ddc6,{w:1,h:1.5}),j*(11+i*.2),6,-15+i*6,.6,.7,12)}shade(hall)}
export const lectern=group(hall);B(lectern,wood(0x6a3a24,'y',.3),0,.85,0,1.5,1.7,.8,.02);B(lectern,gold,0,1.72,0,1.6,.1,.9);shade(lectern)
export const deleg=bake(hall,56,[0,1,2,3,4,5,6,7].map(K.suit),{acts:[['idle',.2],['idle',.6]],mood:[0,7,0,5,0,7,9,0],dress:(r,i)=>{}})
export const voters=bake(hall,56,[0,1,2,3,4,5,6,7].map(K.suit),{acts:[['idle',.2],['idle',.6]],mood:[1,0,1,7,0,1,0,1],dress:(r,i)=>{reach(r,i%2,(i%2?1:-1)*.62,1.42,.2,0)}})
export const testament=paperTex(12,{big:'STALIN'})
export const cabinet=group(hall);B(cabinet,wood(0x55301e,'x',.3),0,.92,-.95,2.3,1.84,1.2,.02);shade(cabinet)
export const drawer=group(hall);{B(drawer,wood(0x6a3a24,'x',.3),0,0,-.5,1.8,.1,1.4,.02);for(let j of [-1,1])B(drawer,wood(0x6a3a24,'x',.3),j*.9,.18,-.5,.1,.36,1.4,.02);B(drawer,wood(0x7a462c,'x',.3),0,.18,.22,2.0,.55,.14,.02);E(drawer,gold,0,.18,.34,.12);shade(drawer)}

// ---------- the village: 1928 field and the winter of 1933 ----------
export const field=set();{floorP(field,surf(0x9a7c4a,`diffuseColor.rgb*=.7+.5*fb(wP*.6,px*.6,5)+.2*sin(wP.x*5.)*(1.-smoothstep(.05,.2,px));`,{roughness:1,k:'field'}),200,200,-60)
 for(let [x,z,s] of [[-9,-18,1],[8,-22,2],[-2,-34,3],[17,-30,4],[-19,-32,5]]){let h=G.vakwerkhuis(field,{verdiepingen:1,kleur:0xd9c8a0,dak:0x9a7a42,seed:s});h.position.set(x,0,z)}}
export const truck=O.truck(field,{ster:false,huif:false,kleur:0x5a5f48})
export const sacks=Array.from({length:11},()=>{let g=group(field);E(g,0xc2a46a,0,.45,0,.55,.55,.42,.05);C(g,0x8a7048,0,.98,0,.2,.1,.24,1,.08);return shade(g)})
export const cow=(()=>{let g=group(field);E(g,0xe8e0d0,0,1.5,0,.9,.8,1.5,.045);for(let [x,y,z] of [[.75,1.7,.4],[-.7,1.4,-.6],[.6,1.3,-.9]])E(g,0x4a342a,x,y,z,.28,.34,.4);for(let j of [-1,1])for(let k of [-1,1])C(g,0xd9d0c0,j*.5,.55,k*.9,.17,.13,1.1,1,.06);E(g,0xe8e0d0,0,2.15,1.6,.55,.55,.6,.06);E(g,0xe39a94,0,1.9,2.08,.34,.26,.2);for(let j of [-1,1]){E(g,0x1c1a22,j*.24,2.3,2.1,.07);C(g,0xd9c8a0,j*.42,2.7,1.5,.02,.09,.45).rotation.z=-j*.7;E(g,0x4a342a,j*.64,2.3,1.45,.26,.1,.14)}return shade(g)})()
export const famine=set();{floorP(famine,wood(0x6a5a4a,'x',.6),30,9,.5);floorP(famine,snowM,160,120,-64,-.02)
 let w=planks(0x8a7a68,.7);B(famine,w,-3.9,6,-3.8,3.8,12,.3);B(famine,w,3.9,6,-3.8,3.8,12,.3);B(famine,w,0,.85,-3.8,4,1.7,.3);B(famine,w,0,9.6,-3.8,4,5,.3)
 for(let [x,y,a,b] of [[0,4.4,.14,5.4],[0,4.4,4,.14],[-2,4.4,.24,5.6],[2,4.4,.24,5.6],[0,7.1,4.2,.24],[0,1.75,4.4,.3]])B(famine,wood(0x4a3426,'y',.3),x,y,-3.6,a,b,.2,.02)
 let h=G.vakwerkhuis(famine,{verdiepingen:1,kleur:0x9a9488,dak:0x6a6068,hout:0x3a2c24,seed:8});h.position.set(-5.5,0,-26)
 let t=group(famine,0,0,.1);B(t,wood(0x7a5a40,'x',.3),0,1.2,0,3.2,.16,1.3,.02);for(let j of [-1,1])for(let k of [-1,1])B(t,0x3a2a1c,j*1.45,.58,k*.5,.14,1.16,.14);for(let x of [-.75,.75]){C(t,0x8a5a3a,x,1.38,.15,.4,.22,.2,1,.06);C(t,0x2a1c14,x,1.485,.15,.33,.33,.02)}shade(t);shade(famine)}
export const grain=O.truck(famine,{ster:false,huif:false,kleur:0x3f4438})
export const gsacks=Array.from({length:8},(_,i)=>{let g=group(grain);E(g,0xd9b878,(i%2-.5)*1.5,3.6+.5*(i%3==0),-1.4-floor(i/2)*1.1,.75,.65,.65,.05);return shade(g)})

// ---------- night street and the flat (1937) ----------
export const street=set();{floorP(street,stone(0x4a4a58,{w:.6,h:.4}),120,120,-30)}
export const flats=[];for(let i=0;i<5;i++){let h=G.stadshuis1900(street,{kleur:[0x6a5a60,0x5a5a6a,0x7a6258][i%3],breedte:9,verdiepingen:4,seed:i+4,dak:0x2a2c38});h.position.set(-20+i*9.6,0,-13);flats.push(h)}
export const car=Q.auto(street,{kleur:0x1b1b22,spatbord:0x101014,bekleding:0x3a2020,kenteken:'M 37'})
export const flat=set();{floorP(flat,wood(0x6a4c36,'x',.5),20,14,0);let w=planks(0x7f9088,1.1);B(flat,w,-4.1,6,-3.4,4.2,12,.3);B(flat,w,3.9,6,-3.4,4.6,12,.3);B(flat,w,-.2,8.9,-3.4,3.6,6.2,.3)
 let fr=wood(0x4a3426,'y',.3);for(let x of [-2.0,1.6])B(flat,fr,x,2.95,-3.25,.24,5.9,.2,.02);B(flat,fr,-.2,5.95,-3.25,3.84,.24,.2,.02);B(flat,lampM([3.2,2.2,.9]),-.2,.04,-3.3,3.4,.07,.04);shade(flat)}
export const feet=[0,1].map(()=>B(flat,std(0x05050a),0,.05,-3.2,.34,.12,.05));
export const fdoor=group(flat,-1.9,0,-3.3);{B(fdoor,wood(0x5f4030,'y',.34),1.7,2.9,0,3.4,5.8,.14,.01);for(let y of [1.5,4.2])B(fdoor,0x4a3022,1.7,y,.1,2.4,1.7,.05,.02);E(fdoor,gold,2.95,2.7,.16,.12);shade(fdoor)}
export const outside=group(flat,0,0,-4.4);B(outside,lampM([1.5,1.0,.45]),-.2,3,-1,4.4,6.4,.1);
export const suitcase=p=>{let g=group(p);B(g,0x7a4a2a,0,0,0,.95,.66,.3,.05);for(let j of [-1,1])B(g,0x3a2414,j*.25,0,0,.09,.7,.34);let t=new T.Mesh(new T.TorusGeometry(.18,.035,8,18,PI),std(0x3a2414));t.position.y=.34;g.add(t);return shade(g)}
export const toy=p=>{let g=group(p),c=0xb07a48;E(g,c,0,0,0,.2,.24,.16,.06);E(g,c,0,.3,0,.18,.17,.15,.07);for(let j of [-1,1]){E(g,c,j*.13,.45,0,.07,.07,.04,.1);E(g,c,j*.2,.04,.04,.07,.15,.07);E(g,c,j*.11,-.23,.06,.08,.12,.08);E(g,ink,j*.06,.33,.14,.025)}return shade(g)}

// ---------- the canal photo ----------
export const canal=set();{floorP(canal,stone(0xb0a898,{w:1.2,h:.8}),40,14,2);let water=surf(0x3f6478,`diffuseColor.rgb*=.75+.5*fb(vec3(wP.x*.6,wP.z*2.5,0.),px*2.,4);`,{roughness:.25,k:'canal'});floorP(canal,water,200,60,-35,-.35)
 B(canal,stone(0x8d857a,{w:1,h:.5}),0,-.2,-5,60,.5,.6);floorP(canal,stone(0x9a9488,{w:2,h:1}),200,60,-95,.2);for(let i=-7;i<=7;i++){C(canal,0x4a4a52,i*2.4,.75,-4.6,.09,.11,1.5,1,.1)}B(canal,0x4a4a52,0,1.5,-4.6,34,.14,.14);shade(canal);pines(canal,Array.from({length:40},(_,i)=>[-48+i*2.5+rand(),0,-72-rand()*14,4+rand()*3]),0)}

// ---------- the camps ----------
export const camp=set();{floorP(camp,snowM,200,200,-60)
 let w=wood(0x55412f,'y',.3);for(let [x,z] of [[-6.6,-13],[9,-27]]){let t=group(camp,x,0,z);for(let j of [-1,1])for(let k of [-1,1]){let m=B(t,w,j*1.2,3.4,k*1.2,.28,6.9,.28);m.rotation.z=j*.05}B(t,w,0,6.8,0,3.6,.3,3.6,.02);for(let j of [-1,1]){B(t,w,j*1.7,7.5,0,.14,1.1,3.4);B(t,w,0,7.5,j*1.7,3.4,1.1,.14)}for(let j of [-1,1])for(let k of [-1,1])B(t,w,j*1.6,8.1,k*1.6,.16,2.4,.16);let r=C(t,snowM,0,9.8,0,.1,2.9,1.3);r.rotation.y=PI/4;E(t,lampM([4,3.2,1.6]),.9,7.7,1.7,.26);shade(t)}
 for(let [x,z] of [[-1,-30],[-13,-33],[14,-40],[3,-46]]){B(camp,w,x,1.6,z,9,3.2,5,.01);for(let j of [-1,1]){let r=B(camp,snowM,x,3.9,z+j*1.4,9.6,.3,3.3);r.rotation.x=j*.5}for(let i=-1;i<=1;i++)B(camp,lampM([2.2,1.3,.5]),x+i*2.6,1.7,z+2.56,.8,.7,.04)}
 let wm=new T.MeshStandardMaterial({color:0x2c2830,metalness:.6,roughness:.5});for(let z of [2.6,-8.5]){for(let i=-9;i<=9;i++){let x=i*1.7+(z>0?.85:0);if(z>0&&abs(x)<2.6)continue;B(camp,w,x,1.6,z,.18,3.3,.18,.04)}for(let y of [.7,1.55,2.4,3.1]){for(let j of [-1,1]){if(z<0&&j<0)continue;}let P=[];for(let k=0;k<=240;k++){let x=-15+k*.125;P.push(V(x,y+.05*sin(k*.9),z+.04*sin(k*1.7)))}let segs=z>0?[P.filter(p=>p.x<-2.6),P.filter(p=>p.x>2.6)]:[P];for(let S of segs){let m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(S),220,.018,4),wm);m.castShadow=true;camp.add(m);for(let k=3;k<S.length;k+=6)for(let j of [-1,1]){let b=B(camp,0x2c2830,S[k].x,S[k].y,S[k].z,.16,.025,.025);b.rotation.z=j*.8}}}}}
export const gang=bake(camp,44,[0,1,2,3,4,5].map(K.prisoner),{acts:[['walk',.12],['walk',.62],['walk',.37],['walk',.87]],mood:[6,6,3,6,7,6],dress:r=>{r.body.rotation.x+=.18}})

// ---------- war: a ruined city, then the markers ----------
export const war=set();{floorP(war,snowM,200,200,-60)
 for(let [f,x,z,ry,s] of [[G.stadshuis1900Ruine,-11,-18,.3,2],[G.huisJaren40Ruine,9,-20,-.35,3],[G.stadshuis1900Ruine,0,-34,0,4],[G.vakwerkhuisRuine,-17,-34,.2,5],[G.huisJaren40Ruine,17,-36,-.2,6],[G.stadshuis1900Ruine,-13.5,-7,1.1,7]]){let h=f(war,{seed:s});h.position.set(x,0,z);h.rotation.y=ry}}
export const tanks=[0,1].map(i=>O.tank(war,{ster:false,kleur:0x56603e}))
export const booms=[0,1,2].map(i=>O.explosie(war,{maat:[1.0,.8,1.2][i],aarde:0x6a5a4a,zaad:3+i,licht:i<1}))
export const troops=bake(war,26,[0,1,2,3,4].map(K.soldier),{acts:[['run',.1],['run',.35],['run',.6],['run',.85]],mood:[9,5,4,9,5],dress:r=>{let g=group(r.body);B(g,0x7a4a2a,0,0,0,.14,.16,1.5,.05);C(g,0x3c4048,0,.04,1.05,.035,.035,.8).rotation.x=PI/2;g.position.set(.2,.45,.55);g.rotation.y=-.5;reach(r,1,.42,.36,.42,3);reach(r,0,-.05,.45,.75,3)}})
export const graves=set();{floorP(graves,snowM,200,200,-60)
 let w=wood(0x8a6a48,'y',.3),cap=0x7a6c46;for(let r=0;r<14;r++)for(let i=-6;i<=6;i++){let x=i*2.3+(r%2)*1.1+.2*sin(i*r),z=-4-r*3.1;if(abs(x)<1.3&&z>-14)continue;let g=group(graves,x,0,z);g.rotation.z=.07*sin(x*5+z);B(g,w,0,.75,0,.2,1.6,.14,.05);let c=group(g,0,1.62,0);E(c,cap,0,0,0,.34,.24,.34,.06);C(c,0x9a8a68,0,-.04,0,.36,.36,.12);E(c,0xc92a2a,0,.02,.35,.05);E(g,snowM,0,0,.4,.6,.16,.9);if(r<6)shade(g)}
 pines(graves,Array.from({length:30},(_,i)=>[-30+i*2.1,0,-52-rand()*8,3+rand()*3]),.6)}

// ---------- the dacha, 1953 ----------
export const dacha=set();{floorP(dacha,wood(0x6a4630,'x',.6),30,22,0);floorP(dacha,std(0x7a2a2e),3.6,14,2,.01);let w=wood(0x8a6444,'y',.9);B(dacha,w,-5,6,-3.2,6.4,12,.4);B(dacha,w,5,6,-3.2,6.4,12,.4);B(dacha,w,0,9.2,-3.2,3.6,6,.4)
 let fr=wood(0x3f2a1c,'y',.3);for(let x of [-1.85,1.85])B(dacha,fr,x,3.15,-3.0,.3,6.3,.2,.02);B(dacha,fr,0,6.35,-3.0,4,.3,.2,.02);shade(dacha)}
export const ddoor=group(dacha,-1.7,0,-3.1);{B(ddoor,wood(0x6a4430,'y',.4),1.7,3.1,0,3.4,6.2,.14,.008);for(let y of [1.6,4.5])B(ddoor,0x553524,1.7,y,.1,2.4,1.9,.05,.02);E(ddoor,gold,2.95,2.9,.16,.12);shade(ddoor)}
export const clock=group(dacha,-3.1,5.0,-2.9);{let f=C(clock,0xf4eedc,0,0,0,.72,.72,.1,1,.08);f.rotation.x=PI/2;for(let i=0;i<12;i++){let a=i*PI/6;E(clock,ink,sin(a)*.6,cos(a)*.6,.07,.03)}shade(clock)}
export const hands=[.38,.56].map(l=>{let g=group(clock,0,0,.09);B(g,0x1c1a22,0,l/2,0,.06,l,.03);return g});lamp(dacha,3.4,2.0,-2.3,0xd9a64e);B(dacha,wood(0x4a2c1e,'x',.3),3.4,1.0,-2.3,1.2,2,.8,.02)
export const bedroom=set();{floorP(bedroom,wood(0x6a4630,'x',.6),30,20,0);B(bedroom,planks(0x6a7a6a,1.2),0,6,-4.2,20,12,.3);B(bedroom,std(0x8a3038),0,.03,-.3,5,.05,3.6)
 let s=group(bedroom,-.3,0,-3.1);B(s,0x3f5a48,0,.8,0,4.6,.6,1.4,.02);B(s,0x3f5a48,0,1.9,-.6,4.6,1.8,.35,.02);for(let j of [-1,1])B(s,0x3f5a48,j*2.35,1.3,0,.4,1.0,1.4,.03);shade(s);lamp(bedroom,2.8,1.4,-2.8);B(bedroom,wood(0x4a2c1e,'x',.3),2.8,.7,-2.8,1.1,1.4,.9,.02);shade(bedroom)}
export const cup=group(bedroom);C(cup,0xf1ebdd,0,0,0,.2,.16,.32,1,.08);shade(cup)

