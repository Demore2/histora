// All locations. Every set is its own group at the origin; only one is visible per shot.
import {T,scene,bake,fire,E,B,C,group,gold,ink,std,V,sin,cos,PI,max,min,abs,floor,mix,rand,reach} from './lib.js'
import {surf,pines,trees,meadow,sky as mkSky} from './env.js'
import * as K from './costumes.js'
import * as G from './gebouwen.js'
import * as Q from './vervoer.js'
export const sets=[]
const set=()=>{let g=group(scene);g.visible=false;sets.push(g);return g}
const shade=o=>{o.traverse(q=>{if(q.isMesh)q.castShadow=q.receiveShadow=true});return o}
export const stone=(c,{w=0,h=.7}={})=>surf(c,`vec2 u=abs(n.y)>.6?wP.xz:vec2(abs(n.z)>.5?wP.x:wP.z,wP.y);float j=0.,id=.5;
 ${w?`{float row=floor(u.y/${h.toFixed(3)});vec2 q=vec2(u.x/${w.toFixed(3)}+.5*mod(row,2.),u.y/${h.toFixed(3)});vec2 f=fract(q),e=min(f,1.-f)*vec2(${w.toFixed(3)},${h.toFixed(3)});float bw=${Math.min(.05,h*.12).toFixed(3)};j=(1.-smoothstep(bw*.3,bw,min(e.x,e.y)))*(1.-smoothstep(.02,.1,px));id=h13(vec3(floor(q),3.));}`:''}
 float a=fb(wP*1.3,px*1.3,5),b=fb(wP*7.,px*7.,4);diffuseColor.rgb*=(.8+.24*a+.14*b)*(.86+.28*id)*(1.-.4*j);gR=roughness;`,{roughness:.85,k:c+'s'+w+h})
export const wood=(c,ax='x',pl=.42)=>surf(c,`float L=oP.${ax},S=oP.${ax=='x'?'z':'x'};float id=floor(S/${pl.toFixed(2)}),e=abs(fract(S/${pl.toFixed(2)})-.5);float gr=fb(vec3(L*.9+id*9.,S*16.,oP.y*16.+id),px*8.,5);diffuseColor.rgb*=(.66+.6*gr)*(.86+.28*h13(vec3(id,2.,5.)))*(1.-.55*smoothstep(.455,.49,e));gR=.6+.2*gr;`,{roughness:.7,k:c+ax+pl})
const chequer=(a,b,s=1.6)=>surf(a,`vec2 q=floor(wP.xz/${s.toFixed(2)});float m=mod(q.x+q.y,2.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${new T.Color(b).toArray().map(v=>v.toFixed(4)).join()}),m);diffuseColor.rgb*=.9+.18*fb(wP*1.5,px*1.5,4);`,{roughness:.45,k:'chq'+a+b})
const floorP=(p,m,w=80,d=80,z=-20,y=0)=>{let q=new T.Mesh(new T.PlaneGeometry(w,d),m);q.rotation.x=-PI/2;q.position.set(0,y,z);q.receiveShadow=true;p.add(q);return q}
const canvasT=(w,h,draw)=>{let cv=document.createElement('canvas');cv.width=w;cv.height=h;let c=cv.getContext('2d'),t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.redraw=()=>{c.clearRect(0,0,w,h);draw(c);t.needsUpdate=true};t.redraw();document.fonts.ready.then(t.redraw);return t}
export const card=(p,w,h,tex,o={})=>{let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex,roughness:1,side:T.DoubleSide,...o}));p.add(m);return m}
const lampM=c=>new T.MeshBasicMaterial({color:new T.Color(...c)})
export const candle=(p,x,y,z,s=1,power=0)=>{let g=group(p,x,y,z);g.scale.setScalar(s);C(g,0xfaf1dc,0,.22,0,.07,.08,.44);C(g,0xd9a64e,0,0,0,.18,.2,.06);fire(g,0,.44,0,.17,power);return g}
const candelabra=(p,x,y,z,h=2.6)=>{let g=group(p,x,y,z);C(g,0xd9a64e,0,h/2,0,.06,.14,h);C(g,0xd9a64e,0,.06,0,.42,.5,.12);for(let [dx,dy] of [[-.5,0],[0,.22],[.5,0]]){B(g,0xd9a64e,dx/2,h-.12,0,abs(dx)+.05,.06,.06);candle(g,dx,h+dy-.08,0,.8)}return shade(g)}
const chandelier=(p,x,y,z)=>{let g=group(p,x,y,z);C(g,0xd9a64e,0,1.4,0,.04,.04,2.8);E(g,0xd9a64e,0,0,0,.3,.42,.3);for(let k=0;k<8;k++){let a=k/8*PI*2;B(g,0xd9a64e,sin(a)*.55,-.05,cos(a)*.55,1.1,.05,.05).rotation.y=a+PI/2;candle(g,sin(a)*1.1,0,cos(a)*1.1,.6);E(g,std(0xeaf4ff,{roughness:.1,metalness:.6,emissive:0x8899aa}),sin(a)*.8,-.35,cos(a)*.8,.07,.16,.07)}return g}
// a panelled French wall: pastel field, gilded frames
const panels=(p,z,col,{n=5,w=4,y=0,H=12}={})=>{B(p,stone(col),0,H/2,z,n*w+w,H,.3);for(let i=0;i<n;i++){let x=(i-(n-1)/2)*w;for(let [y0,h] of [[1.0,1.3],[3.0,4.6]]){let fw=w*.66;for(let [dx,dy,a,b] of [[0,y0,fw,.09],[0,y0+h,fw,.09],[-fw/2,y0+h/2,.09,h],[fw/2,y0+h/2,.09,h]])B(p,gold,x+dx,y+dy,z+.2,a,b,.08);for(let j of [-1,1])for(let k of [0,1])E(p,gold,x+j*fw/2,y+y0+k*h,z+.22,.16,.16,.08)}
  B(p,0xf6ecd6,x+w/2,H/2,z+.18,.34,H,.2);E(p,gold,x+w/2,8.3,z+.34,.3,.3,.1)}B(p,0xf6ecd6,0,.3,z+.3,n*w,.6,.2);B(p,gold,0,8.6,z+.3,n*w+w,.22,.2)}

export const sky={
 versailles:mkSky(scene,{zen:'#6f8fd0',hor:'#ffd3c2',sunCol:'#ffe4c0',belly:'#c79ac0',sun:[-.5,.2,-1],cover:.5,off:[2,6]}),
 spring:mkSky(scene,{zen:'#4f97dc',hor:'#e4f4f4',sunCol:'#fff4da',sun:[-.6,.45,-.7],cover:.4,off:[5,1]}),
 gold:mkSky(scene,{zen:'#6a86c0',hor:'#ffdc9c',sunCol:'#ffd890',belly:'#b08a90',sun:[.45,.16,-1],cover:.5,off:[1,5]}),
 night:mkSky(scene,{zen:'#0a1234',hor:'#35406e',sunCol:'#aebcf0',belly:'#161e44',sun:[.25,.34,-1],cover:.28,off:[8,3],night:true}),
 grey:mkSky(scene,{zen:'#5f6878',hor:'#bcbab8',sunCol:'#e6e8ee',belly:'#6c7482',sun:[-.4,.4,-.6],cover:.86,off:[4,9]}),
 dawn:mkSky(scene,{zen:'#8a94ac',hor:'#e8d4c4',sunCol:'#ffe8d0',belly:'#9a909c',sun:[-.3,.14,-1],cover:.62,off:[9,2]})}

// ---------- the golden gate of Versailles (frame 0) ----------
const facade=(p,x,y,z,w=46)=>{let g=group(p,x,y,z),cream=stone(0xf0dcb8,{w:1.2,h:.6}),roof=stone(0x6c7c9c,{w:.6,h:.3});B(g,cream,0,5,0,w,10,3);B(g,0xf8ecd4,0,10.1,.1,w+.6,.4,3.4);B(g,roof,0,11.4,0,w-1,2.2,2.6);B(g,gold,0,12.55,0,w-1,.16,2.7);B(g,cream,0,6,.4,10,12,3);let f=B(g,0xf8ecd4,0,12.6,1.2,7.4,7.4,.5);f.scale.set(7,.0001,.5)
 let glass=lampM([1.25,.85,.5]);for(let row=0;row<2;row++)for(let i=-10;i<=10;i++){let wx=i*w/22,wy=2.6+row*4.4,wz=abs(wx)<5?1.92:1.52;B(g,0x8a7a6a,wx,wy,wz,1.0,2.6,.08);B(g,glass,wx,wy,wz+.06,.76,2.34,.04);B(g,0xf8ecd4,wx,wy,wz+.1,.08,2.34,.04);B(g,0xf8ecd4,wx,wy+1.55,wz+.05,1.25,.2,.2)}
 for(let i=-10;i<=10;i+=2)E(g,gold,i*w/22+1,13,0,.3,.5,.3);return g}
export const gate=set();{floorP(gate,stone(0xcdb598,{w:.8,h:.55}),120,120,-30)
 facade(gate,0,0,-34)
 let iron=std(0x2c3a5a,{roughness:.4,metalness:.6}),au=std(0xe9b955,{roughness:.3,metalness:.75,emissive:0x2a1c00}),Z=-3.6
 for(let i=-20;i<=20;i++){let x=i*.52;if(abs(abs(x)-5.2)<.6)continue;let H=3.7+.5*cos(i*.35);C(gate,iron,x,H/2,Z,.045,.05,H);E(gate,au,x,H+.16,Z,.09,.24,.09);E(gate,au,x,H-.18,Z,.085)}
 for(let y of [.5,3.0])B(gate,au,0,y,Z,21,.1,.1)
 for(let j of [-1,1]){let x=j*5.2;B(gate,stone(0xf0dcb8,{w:.9,h:.5}),x,2.4,Z,1.0,4.8,1.0);B(gate,0xf8ecd4,x,4.9,Z,1.3,.25,1.3);E(gate,au,x,5.45,Z,.45,.5,.45);E(gate,au,x,6.05,Z,.16,.3,.16)}
 shade(gate)}
export const mob=bake(gate,26,[K.rebel(0),K.woman(0),K.rebel(1),K.woman(1),K.rebel(3),K.woman(3),K.rebel(4)],{acts:[['idle',.2],['idle',.6]],mood:[5,5,4,5,5,4,5],dress:(r,i)=>{let j=i%2?1:-1;reach(r,j>0?1:0,j*.72,1.45,.3,3);let g=group(r.body,j*.72,1.45,.3);if(i%3==0){C(g,0x6a4a30,0,.35,0,.05,.05,1.6);E(g,lampM([3.2,1.5,.35]),0,1.28,0,.17,.3,.17)}else{C(g,0x6a4a30,0,.6,0,.045,.045,2.4);C(g,0x8a8f9a,0,1.98,0,0.005,.11,.4)}}})

// ---------- Vienna: the palace garden ----------
export const garden=set();{floorP(garden,surf(0x79a94e,`diffuseColor.rgb*=.78+.4*fb(wP*.8,px*.8,5);`,{roughness:1,k:'lawn'}),160,160,-50);floorP(garden,stone(0xe6d4b4,{w:.5,h:.4}),5,30,-6,.02)
 facade(garden,0,0,-38,40)
 let hedge=surf(0x3f7a44,`diffuseColor.rgb*=.6+.8*fb(wP*6.,px*6.,4);`,{roughness:1,k:'hedge'})
 for(let j of [-1,1]){for(let i=0;i<5;i++){B(garden,hedge,j*(5.4+i*.2),.7,-3-i*5,2.2,1.4,3.4);E(garden,hedge,j*4.4,2.2,-5.5-i*5,.6,1.6,.6)}
  for(let i=0;i<70;i++){let x=j*(2.9+rand()*1.3),z=1-rand()*18;E(garden,0x4f8a44,x,.14,z,.2,.18,.2);E(garden,[0xf3a0b8,0xfff1d0,0xf4d060,0xc9a0e8][i%4],x,.34,z,.12)}}
 let f=group(garden,0,0,-13),m=stone(0xf2ead8);C(f,m,0,.35,0,2.6,2.8,.7);C(f,lampM([.55,.85,1.0]),0,.72,0,2.35,2.35,.05);C(f,m,0,1.4,0,.28,.4,1.8);C(f,m,0,2.3,0,1.0,.4,.3);for(let k=0;k<20;k++){let a=k*.9,r=.4+(k%5)*.22;E(f,lampM([1.3,1.55,1.7]),sin(a)*r,2.9-((k%5)*.3),cos(a)*r,.05,.12,.05)}shade(garden)}

// ---------- the road to France ----------
const pug=p=>{let g=group(p),c=0xd9b07a,d=0x3a2a24;E(g,c,0,.55,-.1,.36,.36,.52,.05);for(let j of [-1,1])for(let k of [-1,1])C(g,c,j*.2,.18,-.1+k*.32,.09,.08,.36,1,.07);let h=group(g,0,1.02,.34);E(h,c,0,0,0,.38,.35,.34,.05);E(h,d,0,-.1,.27,.2,.15,.12);for(let j of [-1,1]){E(h,d,j*.34,.14,0,.12,.2,.1,.06);E(h,0xfffaf0,j*.15,.07,.29,.085);E(h,ink,j*.15,.06,.36,.052)}E(h,ink,0,-.03,.4,.06,.045,.04);E(g,c,0,.9,-.6,.1,.18,.1,.08);C(g,0xc02a4a,0,.78,.26,.2,.22,.1);g.kop=h;return shade(g)}
export const road=set();{floorP(road,surf(0x8f9a58,`diffuseColor.rgb*=.75+.45*fb(wP*.7,px*.7,5);`,{roughness:1,k:'verge'}),200,200,-60);floorP(road,stone(0xc3a57c,{w:.6,h:.4}),9,120,-30,.015)
 let water=surf(0x5d95b0,`diffuseColor.rgb*=.8+.4*fb(vec3(wP.x*.4,wP.z*2.,0.),px*2.,4);`,{roughness:.2,k:'rijn'});floorP(road,water,200,14,-30,.04)
 let tr=[];for(let i=0;i<46;i++){let x=(rand()-.5)*60,z=-40-rand()*26;tr.push([x,0,z,4+rand()*4])}for(let [x,z] of [[-11,-9],[12,-13],[-14,-19],[10,-22]])tr.push([x,0,z,6]);pines(road,tr,0)
 let t=group(road,-6.2,0,-12);let a=C(t,0xf4ecd8,0,1.6,0,2.4,2.4,3.2,1,.02);for(let k=0;k<10;k++){let q=k/10*PI*2;B(t,0x4a6ab8,sin(q)*2.41,1.6,cos(q)*2.41,.5,3.2,.04).rotation.y=q}C(t,0xc84a5a,0,4.0,0,.05,2.8,1.6,1,.02);E(t,gold,0,4.95,0,.18,.3,.18);shade(t);shade(road)}
export const coach=Q.koets(road,{kleur:0xb9d4dc,sier:0xe6c46a,wiel:0xd9b060,gordijn:0xc06a80,paarden:2})
export const dog=pug(road)

// ---------- the chapel ----------
const glassT=canvasT(256,640,c=>{const P=['#d8506a','#f0c050','#4a8ad0','#59b08a','#9a6ac8','#f4e8c0'];c.fillStyle='#2a2030';c.fillRect(0,0,256,640);for(let y=0;y<12;y++)for(let x=0;x<5;x++){c.fillStyle=P[(x*3+y*5)%6];c.fillRect(6+x*50,6+y*53,44,47)}c.strokeStyle='#2a2030';c.lineWidth=10;c.beginPath();c.arc(128,170,95,0,7);c.stroke();c.fillStyle='#fff4c8';c.beginPath();c.arc(128,170,56,0,7);c.fill()})
export const chapel=set();{floorP(chapel,chequer(0xf4ead8,0xa8707c,1.5),60,50,-10);panels(chapel,-9,0xf2e6d2,{n:5,w:4.4})
 for(let x of [-4.4,0,4.4]){let m=new T.Mesh(new T.PlaneGeometry(2.2,5.4),new T.MeshBasicMaterial({map:glassT,color:new T.Color(1.15,1.15,1.15)}));m.position.set(x,5.2,-8.6);chapel.add(m)}
 floorP(chapel,std(0x9a2a44),3.4,20,-2,.02)
 for(let j of [-1,1]){candelabra(chapel,j*3.0,0,-3.4,3.0);C(chapel,stone(0xf6ecd6),j*6.4,5,-5,.6,.7,10);E(chapel,gold,j*6.4,9.8,-5,.85,.4,.85)}shade(chapel)}
export const lock=p=>{let g=group(p);B(g,0xc99a44,0,0,0,.55,.48,.2,.06);let t=new T.Mesh(new T.TorusGeometry(.18,.055,10,20,PI),std(0x9aa3b0,{metalness:.7,roughness:.35}));t.position.y=.24;g.add(t);E(g,ink,0,.02,.11,.055,.055,.02);B(g,ink,0,-.07,.11,.035,.12,.02);return shade(g)}
export const key=p=>{let g=group(p),m=std(0x8a92a4,{metalness:.8,roughness:.3});let t=new T.Mesh(new T.TorusGeometry(.14,.045,10,20),m);g.add(t);B(g,m,0,-.38,0,.07,.5,.07);B(g,m,.1,-.58,0,.16,.07,.07);B(g,m,.08,-.45,0,.12,.06,.07);return shade(g)}

// ---------- state apartment ----------
export const room=set();export let doorL,doorR;{floorP(room,wood(0xa9764a,'x',.55),60,40,0);let dais=stone(0xf0e2cc,{w:1.4,h:.5});B(room,dais,0,.85,-6.1,12,1.7,1.4,.01);B(room,dais,0,.55,-5.25,12,1.1,.35);B(room,dais,0,.28,-4.9,12,.56,.35);B(room,0x9a2a44,0,.87,-5.2,2.6,1.74,.5);panels(room,-7,0xbcd8d0,{n:6,w:4.2})
 B(room,lampM([1.15,.9,.6]),0,3.3,-6.78,3.0,6.4,.05);for(let j of [-1,1]){let d=group(room,j*1.55,0,-6.6);B(d,0xf6ecd6,-j*.77,3.3,0,1.52,6.4,.14,.01);for(let y of [1.6,4.6]){B(d,gold,-j*.77,y,.09,1.0,2.2,.04);B(d,0xf6ecd6,-j*.77,y,.11,.84,2.04,.04)}E(d,gold,-j*1.36,3.2,.2,.12);shade(d);if(j<0)doorL=d;else doorR=d}
 chandelier(room,-3.6,7.4,-3.5);chandelier(room,3.6,7.4,-3.5);for(let j of [-1,1])candelabra(room,j*4.4,0,-4.6,3.2);shade(room)}

// ---------- the dressing room ----------
export const salon=set();{floorP(salon,wood(0xa9764a,'x',.55),60,40,0);panels(salon,-6,0xf1c6cc,{n:6,w:3.8})
 let mir=group(salon,-3.5,5.0,-5.6);B(mir,gold,0,0,0,3.0,4.6,.16,.02);B(mir,std(0xb8d4e4,{metalness:.9,roughness:.08,emissive:0x223344}),0,0,.1,2.55,4.15,.05);for(let k of [-1,1])E(mir,gold,0,k*2.35,.1,.5,.3,.14)
 let t=group(salon,-3.5,0,-3.8);B(t,0xf6ecd6,0,1.5,0,2.6,.18,1.0,.02);B(t,gold,0,1.38,.46,2.5,.08,.08);for(let j of [-1,1])for(let k of [-1,1])C(t,gold,j*1.15,.72,k*.36,.07,.04,1.44);for(let [x,c,h] of [[-.8,0xf3a0b8,.45],[-.4,0x9fd0d8,.3],[.7,0xc9a0e8,.55]]){C(t,c,x,1.6+h/2,0,.12,.16,h,1,.08);E(t,gold,x,1.66+h,0,.08)}shade(t)
 chandelier(salon,3.2,8.0,-3);shade(salon)}
export const ladder=group(salon);{for(let j of [-1,1]){let m=B(ladder,0xa9764a,j*.55,1.6,0,.13,3.3,.13,.05)}for(let k=0;k<7;k++)B(ladder,0xa9764a,0,.25+k*.45,0,1.1,.09,.3,.03);shade(ladder)}
export const table=group(salon);{C(table,0xf6ecd6,0,1.42,0,1.25,1.25,.14,1,.02);C(table,0xf3b6c4,0,.74,0,1.18,1.42,1.36,1,.02);C(table,gold,0,1.36,0,1.27,1.27,.06);shade(table)}
export const cake=group(table,0,1.5,0);{let tiers=[[.92,.5,0xfbe3e8],[.66,.46,0xfff2da],[.42,.42,0xf6b8c8]],y=0;for(let [r,h,c] of tiers){C(cake,c,0,y+h/2,0,r,r,h,1,.015);for(let k=0;k<Math.round(r*18);k++){let a=k/Math.round(r*18)*PI*2;E(cake,0xfffaf2,sin(a)*r,y+h,cos(a)*r,.09);E(cake,0xd9406a,sin(a+.2)*r*1.01,y+h*.45,cos(a+.2)*r*1.01,.055)}y+=h}E(cake,0xc8203a,0,y+.14,0,.17);shade(cake)}

// ---------- an empty table in Paris ----------
export const poor=set();{floorP(poor,wood(0x6a5a4a,'x',.6),30,20,0);B(poor,stone(0x8f857c,{w:1.1,h:.6}),0,6,-4,20,12,.3)
 let w=group(poor,-2.4,5,-3.8);B(w,lampM([.7,.8,1.0]),0,0,0,1.6,2.0,.04);for(let [x,y,a,b] of [[0,0,.12,2],[0,0,1.6,.12],[-.82,0,.16,2.1],[.82,0,.16,2.1],[0,1.02,1.8,.16],[0,-1.02,1.8,.16]])B(w,0x4a3426,x,y,.08,a,b,.12)
 let t=group(poor,0,0,.5);B(t,wood(0x7a5a40,'x',.3),0,1.2,0,3.4,.16,1.3,.02);for(let j of [-1,1])for(let k of [-1,1])B(t,0x3a2a1c,j*1.55,.58,k*.5,.14,1.16,.14)
 C(t,0xa9784a,0,1.42,.15,.62,.46,.3,1,.05);C(t,0x3a2618,0,1.58,.15,.55,.55,.02);for(let [x,z] of [[.9,.4],[1.15,.2],[-.95,.35]])E(t,0xc99a5a,x,1.31,z,.05,.035,.05);shade(t);shade(poor)}

// ---------- the grove at night ----------
export const grove=set();{floorP(grove,stone(0x5a5a72,{w:.6,h:.5}),80,60,-10)
 let hedge=surf(0x2c5a40,`diffuseColor.rgb*=.55+.9*fb(wP*5.,px*5.,4);`,{roughness:1,k:'nhedge'});B(grove,hedge,-7,2.6,-7,9,5.2,1.4);B(grove,hedge,7,2.6,-7,9,5.2,1.4)
 let tr=[];for(let i=0;i<26;i++)tr.push([(rand()-.5)*44,0,-13-rand()*12,6+rand()*5]);pines(grove,tr,0)
 let l=group(grove,-3.3,0,-3);C(l,0x1c1a26,0,2,0,.07,.11,4);B(l,lampM([4,2.6,1.0]),0,4.3,0,.42,.6,.42);C(l,0x1c1a26,0,4.75,0,.02,.4,.32);for(let [x,z] of [[3.6,-3.2]]){let u=group(grove,x,0,z),m=stone(0xd8d4e4);B(u,m,0,.7,0,.9,1.4,.9);E(u,m,0,1.8,0,.55,.5,.55);C(u,m,0,2.3,0,.5,.2,.2);shade(u)}shade(grove)}
export const necklace=p=>{let g=group(p),m=std(0xeaf6ff,{metalness:.65,roughness:.06,emissive:0x6a8aaa}),au=std(0xe9b955,{metalness:.8,roughness:.3});
 for(let k=0;k<=34;k++){let a=(k/34)*PI*2;let x=.82*sin(a),y=-.56*cos(a);let q=new T.Mesh(new T.OctahedronGeometry(.088),m);q.position.set(x,y,0);q.rotation.set(k,k*.7,0);g.add(q)}
 for(let [x,y,s] of [[0,-.82,.2],[-.3,-.74,.12],[.3,-.74,.12],[0,-1.16,.15],[-.52,-.66,.1],[.52,-.66,.1]]){let q=new T.Mesh(new T.OctahedronGeometry(s),m);q.position.set(x,y,.02);q.rotation.z=PI/4;g.add(q);let t=new T.Mesh(new T.TorusGeometry(s*.9,.018,6,18),au);t.position.copy(q.position);g.add(t)}
 return g}
export const caseN=group(grove);export const gems=necklace(caseN);{B(caseN,0x4a1a3a,0,-.18,-.2,2.4,2.3,.12,.02);B(caseN,gold,0,-.18,-.27,2.55,2.45,.05)}
export const stand=group(grove,0,0,1.0);{let m=stone(0xd8d4e4);B(stand,m,0,.55,-.25,1.5,1.1,.8,.02);B(stand,m,0,1.18,-.25,1.8,.18,1.0,.02);shade(stand)}
export const papers=Array.from({length:26},(_,i)=>{let m=card(grove,.52,.66,canvasT(128,160,c=>{c.fillStyle='#f1e8d0';c.fillRect(0,0,128,160);c.fillStyle='#8f1f2a';c.fillRect(20,18,88,18);c.fillStyle='#3a2a24';for(let k=0;k<7;k++)c.fillRect(16,52+k*14,60+((k*47+i*13)%38),5)}));m.userData.r=[rand(),rand(),rand(),rand()];return m})

// ---------- a writer's desk ----------
export const study=set();{floorP(study,wood(0x5a3e2c,'x',.6),30,20,0);B(study,planks(0x7a5a48),0,6,-4,20,12,.3)
 for(let k=0;k<3;k++){B(study,wood(0x4a2c1e,'x',.3),-2.6,3+k*1.4,-3.7,3,.14,.5);for(let i=0;i<9;i++)B(study,[0x8f2a2a,0x2a4a6a,0x4a5a32,0xa9784a][(i+k)%4],-3.9+i*.32,3.52+k*1.4,-3.7,.24,.9-((i*7+k)%3)*.12,.4,.03)}
 shade(study)}
function planks(c,w=.9){return surf(c,`float id=floor((wP.x+40.)/${w.toFixed(2)}),e=abs(fract((wP.x+40.)/${w.toFixed(2)})-.5);float gr=fb(vec3(wP.x*14.,wP.y*.8+id*7.,wP.z*14.),px*6.,5);diffuseColor.rgb*=(.68+.55*gr)*(.86+.28*h13(vec3(id,1.,3.)))*(1.-.55*smoothstep(.46,.495,e));`,{roughness:.85,k:c+'p'+w})}
export const desk=group(study,0,0,.3);{B(desk,wood(0x6a4630,'x',.3),0,1.3,0,3.4,.18,1.4,.015);B(desk,wood(0x55341f,'x',.3),0,.62,.6,3.1,1.2,.1,.01);candle(desk,-1.25,1.42,0,1.3);C(desk,0x1c1a26,1.1,1.55,.1,.14,.18,.3,1,.08);shade(desk)}
export const sheet=card(desk,1.0,1.25,canvasT(400,500,c=>{c.fillStyle='#f1e8d0';c.fillRect(0,0,400,500);c.fillStyle='#3a2a24';for(let k=0;k<12;k++)c.fillRect(40,50+k*34,240+((k*83)%90),6)}));sheet.rotation.x=-PI/2;sheet.position.set(.05,1.405,.05)
export const quill=group(desk);{let f=E(quill,0xfaf6ee,0,.5,0,.1,.5,.04,.08);C(quill,0x3a2a24,0,0,0,.02,.02,.2);shade(quill)}

// ---------- the march, in the rain ----------
export const march=set();{floorP(march,surf(0x7a6a5a,`diffuseColor.rgb*=.65+.6*fb(wP*.9,px*.9,5);float pl=smoothstep(.56,.62,fb(wP*.35,px*.35,4));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.22,.26,.34),pl);gR=mix(.95,.12,pl);`,{roughness:.9,k:'mud'}),200,200,-60)
 facade(march,0,0,-62,40)
 let tr=[];for(let i=0;i<30;i++){let j=i%2?1:-1;tr.push([j*(9+rand()*14),0,-4-rand()*40,5+rand()*3])}pines(march,tr,0)}
export const women=bake(march,24,[0,1,2,3,4,5,6].map(K.woman),{acts:[['walk',.12],['walk',.62],['walk',.37],['walk',.87]],mood:[5,9,5,5,9,5,4],dress:(r,i)=>{let j=i%2?1:-1,a=j>0?1:0;reach(r,a,j*.7,1.0,.45,3);let g=group(r.body,j*.7,1.0,.45);g.rotation.z=-j*.18;C(g,0x6a4a30,0,.55,0,.05,.05,2.3);if(i%3==0){B(g,0x5a5f6a,0,1.75,0,.55,.09,.09,.04);for(let k=-2;k<=2;k++)B(g,0x5a5f6a,k*.12,1.62,0,.045,.26,.045)}else if(i%3==1){E(g,0xc99a5a,0,1.75,0,.2,.45,.14,.06)}else C(g,0x8a8f9a,0,1.82,0,.005,.11,.4)}})
export const rain=group(scene);const drops=Array.from({length:520},()=>{let m=B(rain,new T.MeshBasicMaterial({color:0xcfd8ea,transparent:true,opacity:.34}),0,0,0,.014,.55,.014);m.userData.p=[rand(),rand(),rand()];m.rotation.z=.12;return m})
export const fall_rain=(t,z=-6)=>{rain.visible=true;drops.forEach(o=>{let [a,b,c]=o.userData.p,y=((b-t*1.6-c*.3)%1+1)%1;o.position.set((a*2-1)*11+y*1.4,y*13,z+(c*2-1)*10)})}

// ---------- the balcony ----------
export const balcony=set();{floorP(balcony,stone(0xb8a890,{w:.8,h:.55}),120,120,-30)
 let cream=stone(0xf0dcb8,{w:1.3,h:.65});B(balcony,cream,0,8,-3.2,30,16,.6)
 for(let x of [-7,0,7]){let wy=x?9.6:7.7;B(balcony,0x8a7a6a,x,wy,-2.85,3.0,5.6,.1);B(balcony,lampM([.5,.36,.26]),x,wy,-2.78,2.5,5.1,.06);B(balcony,0xf8ecd4,x,wy,-2.72,.12,5.1,.05);B(balcony,0xf8ecd4,x,wy+3.1,-2.7,3.6,.4,.5);for(let j of [-1,1])B(balcony,0xf8ecd4,x+j*1.65,wy,-2.7,.35,5.8,.3);if(x)for(let j of [-1,1])B(balcony,0xc84a5a,x+j*1.1,wy,-2.68,.5,5.0,.1)}
 B(balcony,0xf8ecd4,0,3.9,-1.55,8.6,.45,3.0,.01);for(let j of [-1,1]){let c=B(balcony,cream,j*3.3,3.1,-2.3,.6,1.3,1.2,.02)}
 for(let i=-10;i<=10;i++){let x=i*.4;E(balcony,0xf8ecd4,x,4.45,-.2,.11,.3,.11,.08);E(balcony,0xf8ecd4,x,4.78,-.2,.08)}B(balcony,0xf8ecd4,0,4.98,-.2,8.6,.18,.34,.03);B(balcony,gold,0,3.72,-.02,8.6,.08,.06);shade(balcony)}
export const below=bake(balcony,14,[K.rebel(0),K.woman(1),K.rebel(1),K.woman(3),K.rebel(2),K.woman(2),K.rebel(5)],{acts:[['idle',.2],['idle',.6]],mood:5,dress:(r,i)=>{let j=i%2?1:-1;reach(r,j>0?1:0,j*.75,1.5,.2,3);let g=group(r.body,j*.75,1.5,.2);C(g,0x6a4a30,0,.45,0,.045,.045,2.0);if(i%3==0)E(g,lampM([3.2,1.5,.35]),0,1.5,0,.16,.28,.16);else C(g,0x8a8f9a,0,1.6,0,.005,.1,.36)}})

// ---------- night street in Paris ----------
export const street=set();{floorP(street,stone(0x55566c,{w:.6,h:.4}),120,120,-30)
 for(let i=0;i<5;i++){let h=G.stadshuis1900(street,{kleur:[0x6a5a70,0x56607a,0x74606a][i%3],breedte:9,verdiepingen:3,seed:i+14,dak:0x2a2c40});h.position.set(-20+i*9.6,0,-15)}
 let l=group(street,3.6,0,-1.6);C(l,0x17151f,0,2.3,0,.07,.12,4.6);B(l,lampM([4,2.5,.9]),0,4.85,0,.4,.6,.4);C(l,0x17151f,0,5.3,0,.02,.4,.3);shade(street)}
export const escape=Q.koets(street,{kleur:0x2c4434,sier:0x3a5440,wiel:0x3a2c24,gordijn:0x1d2a1e,paarden:2})
export const kingNote=canvasT(640,400,c=>{c.fillStyle='#e9e0c4';c.fillRect(0,0,640,400);c.strokeStyle='#3a4a6a';c.lineWidth=14;c.strokeRect(18,18,604,364);c.fillStyle='#2a3450';c.font='900 70px Mont';c.textAlign='left';c.fillText('50',44,100);c.font='700 34px Mont';c.fillText('ASSIGNAT',44,330);c.beginPath();c.arc(430,205,128,0,7);c.fillStyle='#cfc4a0';c.fill();c.stroke();
 // the king in profile: wig, curl, long nose, blue coat
 c.fillStyle='#2a3450';c.beginPath();c.moveTo(372,322);c.quadraticCurveTo(385,268,420,262);c.lineTo(466,262);c.quadraticCurveTo(505,272,512,322);c.fill();c.beginPath();c.arc(432,190,62,0,7);c.fill();c.beginPath();c.moveTo(482,166);c.quadraticCurveTo(522,212,508,218);c.lineTo(486,220);c.quadraticCurveTo(494,250,470,252);c.lineTo(450,240);c.fill();c.beginPath();c.arc(376,200,26,0,7);c.arc(372,240,20,0,7);c.fill();c.fillStyle='#e9e0c4';c.beginPath();c.arc(470,180,7,0,7);c.fill()})
export const note=card(street,1.7,1.06,kingNote,{emissive:0x444038})

// ---------- Varennes ----------
export const varennes=set();{floorP(varennes,stone(0x5a5668,{w:.5,h:.4}),100,100,-30)
 for(let [x,z,ry,s] of [[-10,-13,.35,3],[0,-17,0,5],[10,-13,-.35,7]]){let h=G.vakwerkhuis(varennes,{verdiepingen:1,kleur:0x9a8a78,dak:0x5a3a44,seed:s});h.position.set(x,0,z);h.rotation.y=ry}shade(varennes)}
export const stopped=Q.koets(varennes,{kleur:0x2c4434,sier:0x3a5440,wiel:0x3a2c24,gordijn:0x1d2a1e,paarden:2})
export const lantern=p=>{let g=group(p);C(g,0x2a2a32,0,-.05,0,.14,.18,.08);B(g,lampM([4.2,2.4,.7]),0,-.28,0,.24,.34,.24);C(g,0x2a2a32,0,-.5,0,.19,.16,.08);return g}

// ---------- the coach window on the ride back ----------
export const window_=set();{let red=std(0x6a2a3a),dark=std(0x2a1a24)
 // inside: a padded back wall with a window, road outside
 B(window_,dark,-3.7,3,-1.9,4,14,.3);B(window_,dark,3.7,3,-1.9,4,14,.3);B(window_,dark,0,-1.6,-1.9,3.6,5.2,.3);B(window_,dark,0,7.6,-1.9,3.6,5.2,.3)
 for(let j of [-1,1]){B(window_,gold,j*1.82,3,-1.7,.14,4.3,.1);B(window_,red,j*2.15,3,-1.6,.5,4.6,.18,.02)}for(let y of [.98,5.02])B(window_,gold,0,y,-1.7,3.8,.14,.1)
 for(let i=-5;i<=5;i++)for(let k=-3;k<=0;k++)E(window_,gold,i*.6+(k%2)*.3,.35+k*.6,-1.72,.05)}
export const outsideTrees=Array.from({length:8},(_,i)=>{let g=group(window_);C(g,0x2a2436,0,.6,0,.1,.16,1.8);E(g,0x34304a,0,2.1,0,.8,1.2,.5);g.scale.setScalar(.9);return g})

// ---------- the Temple tower ----------
export const temple=set();export let tdoor;{floorP(temple,stone(0x6c6470,{w:1.2,h:.9}),30,20,0);let s=stone(0x8a8088,{w:1.4,h:.7});B(temple,s,-4.3,6,-3.6,6,12,.5);B(temple,s,4.6,6,-3.6,4.6,12,.5);B(temple,s,.45,8.9,-3.6,3.6,6.2,.5)
 let w=group(temple,-2.7,4.7,-3.25);B(w,lampM([.5,.68,1.2]),0,0,0,1.4,1.8,.04);let a=C(w,lampM([.5,.68,1.2]),0,.9,0,.7,.7,.04);a.rotation.x=PI/2;for(let x of [-.35,0,.35])B(w,0x1c1a22,x,.2,.1,.08,2.6,.08);B(w,0x1c1a22,0,0,.1,1.5,.08,.08)
 B(temple,lampM([.75,.52,.28]),.45,2.9,-4.3,3.4,5.8,.05)
 tdoor=group(temple,-1.3,0,-3.35);B(tdoor,wood(0x5a3a26,'y',.34),1.75,2.9,0,3.5,5.8,.16,.012);for(let y of [1.1,4.6])B(tdoor,0x2a2a32,1.75,y,.12,3.4,.18,.05);E(tdoor,0x8a8f9a,3.0,2.7,.14,.12);shade(tdoor)
 let t=group(temple,3.0,0,-1.8);B(t,wood(0x6a4a30,'x',.3),0,1.2,0,1.4,.14,.9,.02);for(let j of [-1,1])for(let k of [-1,1])B(t,0x3a281a,j*.58,.58,k*.34,.1,1.16,.1);candle(t,0,1.28,0,1.1);shade(t);shade(temple)}

// ---------- Paris, the last morning ----------
export const paris=set();{floorP(paris,stone(0x8a8684,{w:.6,h:.4}),120,120,-30)
 for(let j of [-1,1])for(let i=0;i<5;i++){let h=G.stadshuis1900(paris,{kleur:[0x8a8078,0x7a7a84,0x948a80][(i+(j>0))%3],breedte:8,verdiepingen:3,seed:i+21+(j>0?3:0),dak:0x55545e});h.position.set(j*11.5,0,2-i*8.4);h.rotation.y=-j*PI/2}}
export const watchers=bake(paris,20,[K.rebel(0),K.woman(0),K.woman(4),K.rebel(3),K.woman(5),K.rebel(2),K.woman(2)],{acts:[['idle',.2],['idle',.6]],mood:[0,7,6,5,7,0,6]})
export const cart=group(paris);export let cartHorse,wheels=[];{let w=wood(0x6a4a34,'x',.3);B(cart,w,0,1.45,0,2.7,.2,3.4,.015);for(let j of [-1,1]){B(cart,w,j*1.33,2.15,0,.12,.14,3.4,.03);for(let k=-3;k<=3;k++)B(cart,w,j*1.33,1.8,k*.52,.1,.66,.1,.04);let wl=group(cart,j*1.62,1.05,-.2);let t=new T.Mesh(new T.TorusGeometry(1.0,.11,10,36),std(0x4a3226));t.rotation.y=PI/2;wl.add(t);for(let k=0;k<6;k++)B(wl,0x6a4a34,0,0,0,.1,1.95,.1).rotation.x=k*PI/6;C(wl,0x2a1c14,0,0,0,.2,.2,.34).rotation.z=PI/2;wheels.push(wl);B(cart,w,j*.75,1.45,3.0,.14,.16,2.8,.03)}
 cartHorse=Q.paard(cart,{kleur:0x6a5a50,seed:5});cartHorse.position.set(0,0,4.6);shade(cart)}

// ---------- the last steps: no machine, only the wooden stairs ----------
export const steps=set();{floorP(steps,stone(0x8d8986,{w:.6,h:.4}),120,120,-30);floorP(steps,wood(0x8a6a50,'x',.6),9,6,-.8,1.0)
 let w=wood(0x7a5a42,'x',.5);B(steps,w,0,.5,-.8,9,1.0,6,.008);for(let k=1;k<=2;k++)B(steps,w,0,.5-k*.17,2.2+k*.55,4,1.0-k*.34,.6,.02)
 for(let j of [-1,1]){for(let i=0;i<3;i++)B(steps,w,j*4.3,1.9,1.8-i*2.4,.2,1.8,.2,.03);B(steps,w,j*4.3,2.8,-.6,.2,.16,5.2,.03)}
 for(let i=0;i<9;i++){let h=G.stadshuis1900(steps,{kleur:[0x8a8078,0x7a7a84,0x948a80][i%3],breedte:8,verdiepingen:3,seed:i+31,dak:0x55545e});h.position.set(-32+i*8,0,-30)}shade(steps)}
export const afar=bake(steps,18,[K.woman(0),K.rebel(1),K.woman(3),K.rebel(2),K.woman(5),K.rebel(4)],{acts:[['idle',.2],['idle',.6]],mood:[0,7,6,0,7,6]})
