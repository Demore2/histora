// All locations of the film. Built once, shown per scene.
import {T,scene,put,reach,crowd,bake,fire,puffs,E,B,C,group,join,gold,ink,std,V,sin,cos,PI,max,min,abs,floor,exp,hypot,mix,rand} from './lib.js'
import {surf,landMat,massif,ridge,rock,rockGeo,pines,trees,meadow,waterMat,sky as mkSky,flame,NOISE,fbm2,vnoise,groundTex,makeGrass,rng,sm,cl} from './env.js'
import {buildTree,barkMaterial} from '../QA/nature.mjs'
import * as K from './costumes.js'
export const set=()=>{let g=group(scene);g.visible=false;return g}
// ---------- surfaces ----------
// ashlar or marble: joints, chips, stains and veins
export const stone=(c,{w=0,h=.7,vein=0,rough=.85,chip=1}={})=>surf(c,`vec2 u=abs(n.y)>.6?wP.xz:vec2(abs(n.z)>.5?wP.x:wP.z,wP.y);float j=0.,id=.5;
 ${w?`{float row=floor(u.y/${h.toFixed(2)});vec2 q=vec2(u.x/${w.toFixed(2)}+.5*mod(row,2.)+.17*sin(row*7.),u.y/${h.toFixed(2)});vec2 f=fract(q),e=min(f,1.-f)*vec2(${w.toFixed(2)},${h.toFixed(2)});j=1.-smoothstep(.012,.05,min(e.x,e.y)+.02*vn(wP*9.));id=h13(vec3(floor(q),3.));}`:''}
 float a=fb(wP*1.3,px*1.3,5),b=fb(wP*7.,px*7.,4),v=1.-smoothstep(0.,.06,abs(fb(wP*vec3(.9,1.6,.9)+2.*a,px,5)-.5));
 diffuseColor.rgb*=(.74+.3*a+.2*b)*(.86+.28*id)*(1.-.62*j)*(1.-.34*v*${vein.toFixed(2)});diffuseColor.rgb*=mix(vec3(1),vec3(.86,.8,.92),smoothstep(.55,.75,a));
 vec3 q=wP*6.;float b0=fb(q,px*6.,4);vec3 g=vec3(fb(q+vec3(.2,0,0),px*6.,4)-b0,fb(q+vec3(0,.2,0),px*6.,4)-b0,fb(q+vec3(0,0,.2),px*6.,4)-b0)/.2;g-=dot(g,n)*n;gN=normalize(n-g*.32*${chip.toFixed(2)});gR=roughness+.15*j;`,{roughness:rough,k:c})
export const wood=(c,ax='x',pl=.42)=>surf(c,`float L=oP.${ax},S=oP.${ax=='x'?'z':'x'};float id=floor(S/${pl.toFixed(2)}),e=abs(fract(S/${pl.toFixed(2)})-.5);float gr=fb(vec3(L*.9+id*9.,S*16.,oP.y*16.+id),px*8.,5),kn=fb(vec3(L*2.+id*5.,S*4.,id),px*3.,3);
 diffuseColor.rgb*=(.55+.75*gr)*(.8+.4*h13(vec3(id,2.,5.)))*(1.-.7*smoothstep(.455,.49,e))*(1.-.35*smoothstep(.66,.74,kn));gR=.7+.2*gr;`,{roughness:.8,k:c+ax})
export const cloth=(c)=>surf(c,`float f=fb(vec3(oP.x*5.,oP.y*1.2,oP.z*5.),px*4.,4);diffuseColor.rgb*=.72+.5*f;gN=normalize(n+vec3(f-.5,0.,.5-f)*.5);`,{k:c})
let plane=(p,w,h,m,y=0,z=0)=>{let o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.rotation.x=-PI/2;o.position.set(0,y,z);o.receiveShadow=true;p.add(o);return o}
export const spear=(r,i=1,len=4)=>{let g=group(r.limbs[i].palm);C(g,0x5a3a2c,0,.5,0,.035,.035,len,1,.3);C(g,0xcfd6df,0,.5+len/2+.16,0,.005,.09,.42);r.spear=g;return g}
export const shieldOn=r=>{let g=group(r.limbs[0].palm,0,-.05,.13);r.shield=g;C(g,0x8f1f28,0,0,0,.62,.62,1.75,.3,.05);B(g,gold,0,0,.17,.07,1.5,.05);E(g,gold,0,0,.2,.17,.22,.09);for(let j of [-1,1])B(g,gold,j*.25,.0,.165,.32,.05,.03).rotation.z=j*.8}
let T4=[0,1,2,3].map(K.trooper),R2=[0,1].map(K.roman),march={acts:[['walk',.12],['walk',.62],['walk',.37],['walk',.87]],dress:r=>{spear(r);reach(r,1,.6,.3,.38,3)}},legion={acts:[['walk',.12],['walk',.62]],dress:r=>{shieldOn(r);spear(r,1,3.4);reach(r,0,-.3,.12,.72,3);reach(r,1,.68,.2,.25,3)}}

// ---------- skies ----------
export const sky={
 alps:mkSky(scene,{zen:'#3f6fb8',hor:'#dfe3ee',sun:[-.75,.5,-.45],sunCol:'#fff0d8',belly:'#a3aec6',cover:.47,off:[2,5]}),
 storm:mkSky(scene,{zen:'#6f86a8',hor:'#d5dbe8',sun:[-.6,.6,.4],sunCol:'#f2ecec',belly:'#8c98b2',cover:.72,off:[5,3]}),
 gold:mkSky(scene,{zen:'#41619f',hor:'#ffc98a',sunCol:'#ffd59a',belly:'#a87f98',sun:[.3,.2,-1],cover:.5,off:[3,1]}),
 day:mkSky(scene,{zen:'#2f74d0',hor:'#dbe6ea',sun:[-.62,.6,.35],cover:.5,off:[7,2]}),
 dust:mkSky(scene,{zen:'#4f80bd',hor:'#f3dcae',sunCol:'#fff0cf',belly:'#bda994',sun:[-.32,.42,-1],cover:.45,off:[1,8]}),
 dusk:mkSky(scene,{zen:'#4a4f8e',hor:'#ff9f62',sunCol:'#ffb878',belly:'#8a5a80',sun:[.34,.15,-1],cover:.55,off:[6,4]}),
 fogs:mkSky(scene,{zen:'#55776f',hor:'#b9ccb8',sunCol:'#f2f0cc',belly:'#5f7f78',sun:[.28,.34,-1],cover:.66,off:[4,9]}),
 moon:mkSky(scene,{zen:'#0b1230',hor:'#2c3b6c',sunCol:'#9db2ea',belly:'#141c3c',sun:[-.2,.4,-1],cover:.4,off:[8,3],night:true})}

const snowy={rock:'#7b7684',rock2:'#3b3848',warm:'#8f7f78',slope:.6}
let boulders=(p,n,m,at,s0=.4,s1=1.4)=>{for(let i=0;i<n;i++){let [x,z,y=0]=at(i),s=s0+(s1-s0)*rand()**2;rock(p,x,y-s*.25,z,s,m,floor(rand()*99))}}

// 0 + 17: snow pass between real peaks
export const pass=set()
let pm=massif(430,430,(x,z)=>{let a=abs(x+2.5*sin(z*.045)-.4*sm(-20,-120,z)*20);return sm(5,30,a)*(5+58*ridge(x*.0125+4.3,z*.0125+2.2))+sm(-45,-190,z)*sm(150,20,a)*70*ridge(x*.011+9,z*.011+3)*1.1+sm(-70,-240,z)*46+.35*fbm2(x*.25,z*.25)-.17},{z:-165,drops:120000,seed:4,keep:(x,z)=>(1-sm(5,17,abs(x+2.5*sin(z*.045))))*(1-sm(-60,-110,z))})
pm.mesh(pass,landMat({...snowy,line:-9,slope:.66}))
let py=(x,z)=>pm.at(x,z);pines(pass,Array.from({length:120},(_,i)=>{let x=(i%2?1:-1)*(6+rand()**1.4*34),z=4-rand()*95;return [x,py(x,z)-.2,z,3.2+rand()*4.2]}).filter(q=>q[1]<26&&(abs(q[0])>11||q[2]<-9)),1)
boulders(pass,34,landMat({...snowy,line:-9,slope:.72}),i=>{let x=(i%2?1:-1)*(4.9+rand()*7),z=5-rand()*46;return [x,z,py(x,z)]},.35,1.7)
// trodden snow: drifts, a beaten track and round elephant prints, in real relief
{let g=new T.PlaneGeometry(26,46,330,560);g.rotateX(-PI/2);let p=g.attributes.position,pr=[];for(let k=0;k<4;k++){let cx=[0,-3.4,3.6,.4][k];for(let i=0;i<40;i++)for(let j of [-1,1])pr.push([cx+j*.55+.2*(rand()-.5)+(k==3?1.2:0),14-i*1.05-j*.26-k*.3+.2*rand(),.3+.06*rand()])}
 let bin=new Map;for(let q of pr)for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){let key=(floor(q[0])+a)+','+(floor(q[1])+b);(bin.get(key)||bin.set(key,[]).get(key)).push(q)}
 for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getZ(i)-8,e=min(sm(13,10,abs(x)),sm(-31,-26,z)),t=1-sm(3.2,6,abs(x)),y=.34*(fbm2(x*.35+4,z*.2+2)-.45)*(1-.6*t)+.5*sm(3.5,8,abs(x))*fbm2(x*.3,z*.3+7)+.09*(fbm2(x*2.6,z*2.6)-.5)+.05*t*(vnoise(x*6,z*5)-.5);
  for(let [a,b,r] of bin.get(floor(x)+','+floor(z))||[]){let d=hypot(x-a,z-b)/r;if(d<1.5)y+=d<1?-.13*(1-d**5):.045*sin((d-1)*2*PI)}
  p.setY(i,py(x,z)*(1-0)+.06+y*e-.5*(1-e));p.setZ(i,z)}
 g.computeVertexNormals();let o=new T.Mesh(g,landMat({...snowy,line:-9,slope:.2}));o.receiveShadow=true;pass.add(o)}
export const passCrowd=bake(pass,80,T4,march);for(let i=0;i<80;i++)passCrowd.set(i,(i%5-2)*1.5+rand()*.5-.4*floor(i/5)*.2,py(0,-19-floor(i/5)*2.4),-19-floor(i/5)*2.4-rand(),0)

// 1: altar at night
export const temple=set();plane(temple,60,60,stone(0x9a8296,{w:1.7,h:1.7,rough:.5}))
let mar=stone(0xc3aaa0,{vein:.7}),mar2=stone(0xa98d8c,{vein:.4})
for(let j=0;j<5;j++)for(let i=-3;i<=3;i++){if(j&&abs(i)<2)continue;let x=i*2.9,z=-4.6-j*3;C(temple,mar,x,3.6,z,.42,.52,7.2);for(let k=0;k<14;k++){let a=k*.4488;C(temple,mar2,x+.47*sin(a),3.6,z+.47*cos(a),.05,.055,6.9)}B(temple,mar,x,.2,z,1.35,.4,1.35);B(temple,mar,x,7.2,z,1.5,.5,1.5)}
B(temple,mar2,0,8,-4.6,26,1.3,1.8);for(let i=-10;i<=10;i++)B(temple,i%2?0x64306f:0xc98a45,i*1.1,8,-3.65,.5,.6,.1)
{let hz=massif(260,160,(x,z)=>-9+30*ridge(x*.012+2,z*.012)*sm(-40,-110,z),{z:-110,drops:16000,seed:9});hz.mesh(temple,landMat({rock:'#5c5870',rock2:'#2c2a40',grass:'#46603c',gtop:14}))}
export const altar=group(temple,.25,0,0);let al=stone(0xcdb6a8,{vein:.5});B(altar,al,0,.16,0,1.9,.32,1.5,.02);B(altar,al,0,.52,0,1.5,.5,1.1,.02);B(altar,al,0,.83,0,1.75,.16,1.35,.02);for(let i=-2;i<=2;i++)E(altar,0x9c632f,i*.3,.52,.56,.09,.15,.04)
altar.scale.z=.72;C(temple,0x9c632f,.78,1.0,.05,.36,.22,.2,1,.04);fire(temple,.78,1.0,.05,.74,9);export const step1=B(temple,al,-1.47,.17,.12,1.5,.34,1.5,.02)
for(let j of [-1,1]){C(temple,0x8b5a30,j*3.3,1.3,-2.6,.06,.1,2.6);C(temple,0x9c632f,j*3.3,2.7,-2.6,.4,.16,.3);fire(temple,j*3.3,2.78,-2.6,.85,9)}
export const embers=Array.from({length:46},()=>{let o=E(temple,new T.MeshBasicMaterial({color:new T.Color(4,1.5,.3)}),0,0,0,.014);o.userData.p=[rand(),rand(),rand()];return o})

// 2: camp in Spain
export const camp=set(),dry={rock:'#b08a5c',rock2:'#8a6642',warm:'#c9a878',grass:'#a08a40',grass2:'#c2a552',strata:.25}
let cm=massif(420,300,(x,z)=>max(0,hypot(x,z+10)-48)*.1*(.4+fbm2(x*.02,z*.02))+sm(-70,-190,z)*64*ridge(x*.012+1,z*.012+7)+.2*fbm2(x*.2,z*.2)-.1,{z:-130,drops:70000,seed:8});cm.mesh(camp,landMat({...dry,gtop:30}))
meadow(camp,{yAt:cm.at,z:11,r:22,k:.55,hue:[.12,.18],sat:[.42,.6],lig:[.34,.52],dry:.4,seed:3,avoid:(x,z)=>hypot(x,z)<1.9})
let warmRock=landMat({rock:'#a88a70',rock2:'#5f493e',warm:'#c4a07a',scale:1.4});rock(camp,0,.15,0,1.62,warmRock,2);rock(camp,1.5,-.1,.4,.95,warmRock,4);rock(camp,-1.5,-.2,.3,1.05,warmRock,5)
let cheer={acts:[['idle',.2],['idle',.6]],mood:[1,2,1,1],dress:(r,i)=>{spear(r);reach(r,1,.62,.75+.1*(i%2),.35,3);reach(r,0,-.65,.55+.2*(i%3),.35,0)}}
export const campCrowd=bake(camp,300,T4,cheer)
for(let i=0;i<14;i++){let r=2.4+rand(),x=(i%2?1:-1)*(9+rand()*26),z=-34-rand()*24,g=group(camp,x,cm.at(x,z),z);C(g,cloth(0xeadbb8),0,r*.45,0,r*1.0,r*1.06,r*.9,1,.02);C(g,cloth([0x64306f,0xb0602f,0x2f6f6c][i%3]),0,r*1.35,0,.02,r*1.2,r*.95,1,.02)}
trees(camp,Array.from({length:18},()=>{let x=(rand()-.5)*120,z=-60-rand()*40;return [x,cm.at(x,z)-.2,z,.9+rand()*.7]}),{fol:'mediterranean',olive:true,sun:[.3,.3,-1]})

// 3: foot of the Alps
export const foot=set();let fm=massif(620,470,(x,z)=>{let d=-z;let v=0,wx=x+26*(fbm2(x*.017+3,z*.017)-.5)+9*(fbm2(x*.06,z*.06+5)-.5),wz=z+26*(fbm2(x*.017,z*.017+9)-.5)+9*(fbm2(x*.06+7,z*.06)-.5)
 for(let [px,pz,h,r] of [[-26,-255,118,120],[58,-275,102,115],[-112,-270,98,115],[128,-255,84,100],[14,-205,56,66],[-72,-195,50,66],[82,-190,44,62],[-160,-230,70,90]]){let q=hypot(wx-px,(wz-pz)*1.05)/r,a=Math.atan2(wz-pz,wx-px),k=h*max(0,1-q)**1.12*(1+.2*sin(a*5+px)*min(1,q*2));v=max(v,k)+.18*min(v,k)}
 return .8*(fbm2(x*.05,z*.05)-.5)*sm(8,40,hypot(x,z))+sm(34,120,d)*(9*fbm2(x*.018,z*.018)+3)+v+sm(12,50,v)*16*(ridge(x*.03,z*.03)-.4)},{z:-230,drops:190000,seed:6})
fm.mesh(foot,landMat({rock:'#8d8a94',rock2:'#47465a',warm:'#a08f80',line:47,soft:13,slope:.56,grass:'#3f6f1c',grass2:'#6f9632',gtop:25,strata:.45}))
meadow(foot,{yAt:fm.at,z:12.5,r:30,k:1.15,flowers:420,seed:5});pines(foot,Array.from({length:210},(_,i)=>{let x=(rand()-.5)*150,z=-30-rand()**.8*80;if(abs(x)<7&&z>-55)x+=16*(x<0?-1:1);return [x,fm.at(x,z)-.2,z,4.5+rand()*5]}).filter(q=>q[1]<24),0)
trees(foot,[[-10,0,-17,1.25],[12.5,0,-21,1.45],[-17,0,-28,1.5],[19,0,-34,1.4],[-26,0,-38,1.5]].map(([x,y,z,s])=>[x,fm.at(x,z)-.15,z,s]),{sun:[-.62,.6,.35]})
boulders(foot,16,landMat({rock:'#8d8a94',rock2:'#55535f',line:900,scale:1.5}),i=>{let x=(i%2?1:-1)*(5+rand()*14),z=-4-rand()*22;return [x,z,fm.at(x,z)]},.3,1.3)

// water surface with real waves
export const water=(p,size,seg,mat,amp=.16)=>{let g=new T.PlaneGeometry(size,size,seg,seg);g.rotateX(-PI/2);let m=new T.Mesh(g,mat);m.receiveShadow=true;p.add(m);let a=g.attributes.position,b=a.clone(),h=(x,z,t)=>amp*(sin(x*.55+t*1.7)+.8*sin(z*.72-t*1.3+x*.3)+.45*sin((x+z)*1.3+t*2.3))
 return {m,h,up(t){for(let i=0;i<a.count;i++)a.setY(i,h(b.getX(i),b.getZ(i),t));a.needsUpdate=true;g.computeVertexNormals()}}}
// 4: Rhône
export const river=set(),rw=water(river,170,150,waterMat({deep:'#1b5a5e',shal:'#4f9d98',skyC:'#c3d9e6',foam:.5}),.11)
let bm=massif(460,340,(x,z)=>{let d=-z;return -1.4+sm(23,33,d)*(2.5+9*fbm2(x*.03+3,z*.03)*sm(34,70,d))+sm(90,220,d)*86*ridge(x*.009+5,z*.009+2)},{z:-180,drops:70000,seed:12});bm.mesh(river,landMat({rock:'#b7a47c',rock2:'#80704f',warm:'#cbb98c',grass:'#4c7a24',grass2:'#86a53a',gtop:40,strata:.2,line:58,soft:14}))
trees(river,Array.from({length:44},(_,i)=>{let x=(rand()-.5)*110,z=-35-rand()*24;return [x,bm.at(x,z)-.15,z,.95+rand()*.75]}),{sun:[-.62,.6,.35]});river.add(makeGrass({seed:3,n:9000,tuft:[16,.35],place:r=>[(r()-.5)*70,-27-r()*7],yAt:bm.at,h:[.6,1.5],w:[.05,.1],hue:[.2,.27],sat:[.5,.7],lig:[.25,.42],bend:.15,shadow:false}))
export const bankCrowd=bake(river,80,T4,march);for(let i=0;i<80;i++){let x=rand()*46-23,z=-31.5-rand()*2.5;bankCrowd.set(i,x,bm.at(x,z)-.05,z,rand()-.5)}
export const raft=group(river);let log=wood(0x9a6846,'y',.3);for(let i=-7;i<=7;i++){let l=C(raft,log,i*.46,0,0,.24,.24,7.4+.3*(i%3),1,.05);l.rotation.x=PI/2}
B(raft,wood(0x9a744e,'x',.5),0,.27,0,6.6,.14,6.4);for(let i=0;i<5;i++)C(raft,0xb59668,(i-2)*1.3,.3,3.55,.05,.05,.5).rotation.x=.3;raft.add(makeGrass({seed:8,n:2600,tuft:[20,.3],place:r=>[(r()-.5)*6,(r()-.5)*5.8],yAt:()=>.33,h:[.06,.2],w:[.03,.05],hue:[.14,.22],sat:[.4,.6],lig:[.3,.45],lean:2.2}))
for(let j of [-1,1])for(let i of [-1,1])C(raft,0x6d4633,i*3.1,.9,j*2.9,.09,.11,1.5,1,.1)
export const splash=puffs(river,46,0xffffff),drops=Array.from({length:110},()=>{let o=E(river,new T.MeshStandardMaterial({color:0xdff4fb,roughness:.05,metalness:.2}),0,0,0,.035+rand()*.07);o.userData.p=[rand()*6.28,rand(),rand()];return o}),spray=puffs(river,16,0xe8f7ff)

// 5: the ledge
export const ledge=set();let cliffM=landMat({rock:'#837d8c',rock2:'#34313f',warm:'#8b776c',line:-99,slope:.6,scale:.9,bump:1.35,strata:1.5})
let cliff=(y0,hgt,top)=>{let g=new T.PlaneGeometry(120,hgt,340,floor(hgt*3)),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i)+y0,c=ridge(x*.07+3,y*.03+y0,3),d=ridge(x*.16+2,y*.11+7,5),shelf=abs(((y*.21+.5*vnoise(x*.12,y*.1)+9)%1)-.5)*2;let q=4.6*c+3*d+1.0*shelf*vnoise(x*.2,y*.2+4)-3.4;let k=top?cl(y/2.6):cl(-(y+.35)/2.4);p.setXYZ(i,x,y,top?-2.5+q*k-y*.13:2.0+q*k*.8+y*.02)}g.computeVertexNormals();let m=new T.Mesh(g,cliffM);m.castShadow=m.receiveShadow=true;ledge.add(m)}
cliff(27,54,true);cliff(-22,44,false)
{let g=new T.PlaneGeometry(120,5.6,420,26);g.rotateX(-PI/2);let p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getZ(i),e=sm(1.7,2.7,z);p.setY(i,.16*fbm2(x*.6,z*.9)-.08+.35*sm(-1.7,-2.6,z)-e*(.5+.22*fbm2(x*2.6,2)));p.setZ(i,z-.35+e*(.6*fbm2(x*.9,4)-.3))}g.computeVertexNormals();let m=new T.Mesh(g,landMat({...snowy,line:-99,slope:.5}));m.receiveShadow=true;ledge.add(m)}
export const iceM=new T.MeshPhysicalMaterial({color:0xa9dcf2,roughness:.06,metalness:0,clearcoat:1,envMapIntensity:3,transparent:true,opacity:.82});let icyM=new T.MeshPhysicalMaterial({color:0xcfeaf8,roughness:.1,envMapIntensity:3.2,transparent:true,opacity:.86,emissive:0x2a5470,emissiveIntensity:.35})
for(let i=0;i<13;i++){let s=new T.Shape,n=14,a0=rand()*6,w=.6+rand()*.7;for(let k=0;k<=n;k++){let a=k/n*2*PI,r=w*(.75+.4*vnoise(cos(a)*2+a0,sin(a)*2));k?s.lineTo(r*1.6*cos(a),r*.6*sin(a)):s.moveTo(r*1.6*cos(a),r*.6*sin(a))}let m=new T.Mesh(new T.ShapeGeometry(s),iceM);m.rotation.x=-PI/2;m.position.set(-16+i*2.6+rand(),.1,rand()*2-.9);m.receiveShadow=true;ledge.add(m)}
// icicles hang from the underside of rock shelves, frozen into the stone
let icicleG=[0,1,2].map(k=>{let L=[];for(let i=0;i<=16;i++){let u=i/16;L.push(new T.Vector2(max(.002,(1-u)**1.25*(1+.16*sin(u*26+k*2))*.5+.02*(1-u)),-u))}return new T.LatheGeometry(L,9)}),shelfM=landMat({rock:'#7a7484',rock2:'#34313f',warm:'#8b776c',line:-99,slope:.55,bump:1.3})
let ray=new T.Raycaster,iceCap=new T.MeshStandardMaterial({color:0xdcecf8,roughness:.35})
export const shelf=(p,x,y,z,w,n,len=1.5)=>{let m=rock(p,x,y,z,1,shelfM,floor(rand()*30));m.rotation.set(0,rand()*6,0);m.rotation.y=(rand()-.5)*.3;m.scale.set(w*.6,.95+rand()*.3,2.5);m.updateWorldMatrix(true,false)
 for(let i=0;i<n*1.6;i++){let u=(i+.5)/n/1.6*2-1,X=x+u*w*.5,Z=z+1.1+rand()*1.1;ray.set(V(X,y-5,Z),V(0,1,0));let h=ray.intersectObject(m,false)[0];if(!h)continue
  let l=len*(.25+rand()**1.5*1.0)*(1-.5*u*u),r=.15+.12*rand(),o=new T.Mesh(icicleG[i%3],icyM);o.position.copy(h.point).y+=.1;o.scale.set(r*1.6,l,r*1.6);o.rotation.set((rand()-.5)*.05,rand()*6,(rand()-.5)*.05);o.castShadow=true;p.add(o)}}
for(let [x,y,w,n,l] of [[-11,7.6,4.6,13,1.8],[-4.6,9.9,4.2,12,2.3],[2.6,8.1,5.2,15,2],[9.4,10.6,4.6,12,2.2],[15.6,7.8,4,10,1.7],[-17,10.4,5,12,2.2],[6,14.6,5,13,2.6],[-8,15.2,5.4,13,2.4],[-2.5,5.9,2.4,8,1.1]])shelf(ledge,x,y,-3.1-y*.05,w,n,l)
let boulderM=landMat({rock:'#8b8593',rock2:'#3e3a49',warm:'#93806f',slope:.86,snowK:.75,scale:2.1,bump:1.4})
export const rocksF=Array.from({length:9},(_,i)=>rock(ledge,0,0,0,.5+rand()*.75,boulderM,i)),pebbles=Array.from({length:60},(_,i)=>rock(ledge,0,-50,0,.05+rand()*.13,boulderM,i)),snowPuff=puffs(ledge,60,0xffffff)
massif(420,260,(x,z)=>-60+95*ridge(x*.0115+7,z*.0115)*sm(18,60,z)-30*sm(60,10,z),{z:215,drops:60000,seed:15}).mesh(ledge,landMat({...snowy,line:-40}))
{let m=massif(420,300,(x,z)=>-75+120*ridge(x*.0115+2,z*.0115+4),{z:0,drops:70000,seed:19}).mesh(ledge,landMat({...snowy,line:-40}));m.position.set(-265,0,60)}
export const ledgeCrowd=bake(ledge,40,T4,march)

// 6: first sight of Italy
export const top=set();let tm=massif(260,330,(x,z)=>-sm(-3.5,-24,z)*34+sm(7,30,abs(x))*30*ridge(x*.025+2,z*.025)*sm(-34,-8,z)+sm(45,130,z)*62*ridge(x*.014+6,z*.014+2)+.3*fbm2(x*.6,z*.6)-.15,{z:0,drops:50000,seed:21,keep:(x,z)=>(1-sm(9,20,abs(x)))*sm(-14,-6,z)});tm.mesh(top,landMat({...snowy,line:-14,grass:'#5a7a34',gtop:-24}))
{let it=massif(1150,380,(x,z)=>-36+9*fbm2(x*.012,z*.012)+sm(-420,-800,z)*85*ridge(x*.005,z*.005+3),{z:-560,drops:24000,seed:22}),g=it.g,p=g.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getZ(i),f=vnoise(floor((x+6*vnoise(x*.03,z*.03))/22)*3.1,floor(z/17)*7.7),k=new T.Color([0x6f9a35,0xa3ae3e,0x4f7d30,0xc9b45a,0x86a83c][floor(f*5)]).lerp(new T.Color(0x35602c),sm(.52,.7,fbm2(x*.02,z*.02))*.8);c.set([k.r,k.g,k.b],i*3)}g.setAttribute('color',new T.BufferAttribute(c,3));it.mesh(top,new T.MeshStandardMaterial({vertexColors:true,roughness:1}))
 let tr=new T.InstancedMesh(rockGeo(5,26,6),surf(0x4a7434,'float f=fb(wP*2.4,px*2.4,4);diffuseColor.rgb*=.35+1.2*f;gN=normalize(n+vec3(f-.5,.3,.5-f)*1.4);'),2600),o=new T.Object3D;for(let i=0;i<2600;i++){let z=-58-rand()**1.35*420,x=(rand()-.5)*(80-z*.9);if(fbm2(x*.02,z*.02)<.45)x+=9;o.position.set(x,it.at(x,z)+1,z);o.scale.set(1.0+rand()*1.3,1.2+rand()*1.3,1.0+rand()*1.3);o.updateMatrix();tr.setMatrixAt(i,o.matrix)}tr.castShadow=true;tr.frustumCulled=false;top.add(tr)
 let P=[],N=44;for(let i=0;i<=N;i++){let z=-52-i*11,x=30*sin(i*.26)+10+12*sin(i*.61),w=4+i*.09;for(let s of [-1,1])P.push(x+s*w,it.at(x,z)+1.1,z)}let I=[];for(let i=0;i<N;i++)I.push(2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2);let q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setIndex(I);q.computeVertexNormals();top.add(new T.Mesh(q,waterMat({deep:'#4d8fae',shal:'#a8d3e2',skyC:'#fff0d0',foam:0})))}
export const topCrowd=bake(top,34,T4,{...march,mood:[6,3,8,7]});boulders(top,14,landMat({...snowy,slope:.72}),i=>{let x=(i%2?1:-1)*(3.6+rand()*4),z=1-rand()*4;return [x,z,tm.at(x,z)]},.4,1.3)

// 7: marsh
export const marsh=set(),mw=water(marsh,130,130,waterMat({deep:'#1c2f26',shal:'#4a6550',skyC:'#a9bfa4',foam:.05,rough:.08}),.035);let reed=(n,pl,h,seed)=>marsh.add(makeGrass({seed,n,tuft:[22,.34],place:pl,h,w:[.03,.065],hue:[.15,.24],sat:[.35,.55],lig:[.22,.42],bend:.1,dry:.12}))
reed(26000,r=>{let x=(r()-.5)*30,z=9-r()*30;return abs(x)<2.3||fbm2(x*.3,z*.3+4)<.47?null:[x,z]},[.7,2.2],9);reed(16000,r=>{let x=(r()-.5)*90,z=-20-r()*36;return fbm2(x*.14,z*.14)<.42?null:[x,z]},[1.6,3.4],10)
{let bark=barkMaterial('#4a463e','#1c1a18','#6f6a5c',5),G=[5,14,28].map(s=>buildTree({seed:s,trunkH:4.2,trunkR:.42,limbs:6,minY:.9,depth:3,lenK:.74,spread:[.8,.7,.6],up:.05,wobble:.4,trunkWobble:.16,leafR:[.1,.2],cardsPerM2:.01,card:.1,flare:1.2,midClusters:false,fill:0,coreK:.1,cardOut:.1,leafCol:[[.2,.3,.2]]}).wood)
 for(let i=0;i<24;i++){let x=(i%2?1:-1)*(5+rand()*22),z=-3-rand()*32,m=new T.Mesh(G[i%3],bark);m.position.set(x,-.3,z);m.rotation.y=rand()*6;m.scale.setScalar(1.0+rand()*.7);m.castShadow=true;marsh.add(m)}
 for(let i=0;i<16;i++){let x=(i%2?1:-1)*(3.2+rand()*10),z=2-rand()*22,s=.7+rand()*1.2;let m=E(marsh,landMat({rock:'#4c4a38',rock2:'#26261e',grass:'#4f6a2c',grass2:'#7a8a3c',gtop:9}),x,-.12*s,z,1.5*s,.38*s,1.1*s);m.receiveShadow=true}}
export const mist=Array.from({length:30},()=>{let o=puffs(marsh,1,0xcfdcc6)[0];o.visible=true;o.material.opacity=.16;o.userData.b=[rand()*34-17,.4+rand()*1.3,-rand()*26+1];o.scale.set(10,2.6,1);o.material.rotation=0;return o})

// 8 + 9: burning oxen under the moon
export const night=set();let nm=massif(300,300,(x,z)=>sm(-14,-46,z)*13*(.45+fbm2(x*.03,z*.03))+sm(12,34,abs(x))*8*fbm2(x*.05,z*.05+4)+sm(-60,-130,z)*62*ridge(x*.014+5,z*.014+1)+.3*fbm2(x*.3,z*.3)-.15,{z:-90,drops:60000,seed:31});nm.mesh(night,landMat({rock:'#8a8792',rock2:'#45434f',grass:'#4f6b34',grass2:'#75833e',gtop:30,strata:.5}))
export const nh=(x,z)=>nm.at(x,z);meadow(night,{yAt:nh,z:11,r:22,k:.8,hue:[.17,.24],sat:[.35,.55],lig:[.28,.42],dry:.12,seed:15});trees(night,Array.from({length:26},(_,i)=>{let x=(i%2?1:-1)*(9+rand()*42),z=-16-rand()*40;return [x,nh(x,z)-.2,z,.95+rand()*.6]}),{fol:'mediterranean',olive:true,sun:[-.3,.5,-1]})
boulders(night,14,landMat({rock:'#8a8792',rock2:'#45434f',scale:1.6}),i=>{let x=(i%2?1:-1)*(4.5+rand()*9),z=-3-rand()*16;return [x,z,nh(x,z)]},.3,1.1)
export const far=new T.InstancedMesh(new T.SphereGeometry(.1,6,5).scale(1,1.7,1),new T.MeshBasicMaterial({color:new T.Color(5,1.7,.3)}),340),farP=Array.from({length:340},()=>[(rand()-.5)*46,-16-rand()*34,rand()]);night.add(far);far.frustumCulled=false
export const sneak=bake(night,26,T4,{...march,mood:9}),dustN=puffs(night,30,0x6d5648)

// 10-11: Cannae
export const cannae=set();let km=massif(620,300,(x,z)=>max(0,hypot(x,z)-90)*.03*(fbm2(x*.012,z*.012)+.2)+sm(-150,-300,z)*60*ridge(x*.008+3,z*.008)+sm(20,60,hypot(x,z))*.8*fbm2(x*.05,z*.05),{z:-90,drops:50000,seed:41});km.mesh(cannae,landMat({rock:'#b59f7c',rock2:'#8d7858',warm:'#c4b08c',grass:'#948a58',grass2:'#b3a270',gtop:60,strata:.1}))
meadow(cannae,{z:19,r:30,k:.85,hue:[.12,.17],sat:[.4,.6],lig:[.38,.56],dry:.5,seed:44,h:.8});trees(cannae,Array.from({length:40},(_,i)=>{let a=-PI/2+(rand()-.5)*2.2,d=95+rand()*50,x=cos(a)*d,z=sin(a)*d;return [x,km.at(x,z)-.3,z,1.3+rand()*.9]}),{fol:'mediterranean',olive:true})
export const RN=1500,CN=900,romans=crowd(cannae,RN,{tunic:0xc4303a,metal:0xe0b058,shield:0x9c1f2b,crest:0xd8343f,spear:true}),punic=crowd(cannae,CN,{tunic:0x2f7f7b,metal:0xd9c9a0,shield:0xf3e6c4,spear:false})
export const romB=bake(cannae,360,R2,{...legion,mood:[9,9]}),romT=bake(cannae,40,R2,{acts:[['idle',.2],['idle',.7]],mood:[3,4],dress:legion.dress}),punB=bake(cannae,150,T4,{acts:[['walk',.12],['walk',.62]],mood:[9,5,5,9],dress:r=>{spear(r);r.limbs;reach(r,1,.42,.12,.7,3);r.spear.rotation.set(1.25,0,0);let g=group(r.limbs[0].palm,0,0,.12);C(g,0xf3e6c4,0,0,0,.62,.62,.1,1,.05).rotation.x=PI/2;C(g,0x64306f,0,0,.06,.4,.4,.05).rotation.x=PI/2;E(g,0xc98a45,0,0,.1,.15,.15,.09);reach(r,0,-.35,.2,.7,3)}})
export const flags=Array.from({length:9},()=>{let g=group(cannae);C(g,0x5a3a2c,0,2.7,0,.05,.05,5.4);B(g,cloth(0xb32a32),0,4.7,0,1.15,1.2,.05);B(g,gold,0,5.35,0,1.5,.09,.09);E(g,gold,0,5.65,0,.2,.26,.1);E(g,gold,0,4.72,.04,.24,.24,.03);E(g,0xb32a32,0,4.72,.06,.14,.14,.03);B(g,gold,0,4.2,.04,1.0,.06,.02);return g}),dustC=puffs(cannae,60,0xf0dcae)

// 12: Carthage's senate house
export const senate=set();plane(senate,30,30,stone(0xd8c8c4,{w:2.2,h:2.2,vein:.9,rough:.22,chip:.12}));let sc=stone(0xead6c6,{vein:.8}),sb=stone(0xc4a49c,{w:1.6,h:.7})
for(let i=-3;i<=3;i++){C(senate,sc,i*2.7,4,-6,.46,.56,8,1,.02);for(let k=0;k<14;k++){let a=k*.4488;C(senate,sc,i*2.7+.5*sin(a),4,-6+.5*cos(a),.05,.055,7.6)}B(senate,sc,i*2.7,.25,-6,1.4,.5,1.4);if(i<3)B(senate,cloth(0x6a2a48),i*2.7+1.35,4.6,-7.4,1.9,6.4,.1)}B(senate,sb,0,5,-8.4,40,14,.3);for(let i=0;i<3;i++)B(senate,sc,0,.2+i*.4,-3.6-i*.9,16,.4,.9)
for(let j of [-1,1]){C(senate,0x8b5a30,j*2.9,1.3,-2.9,.06,.1,2.6);C(senate,0x9c632f,j*2.9,2.7,-2.9,.4,.16,.3);fire(senate,j*2.9,2.78,-2.9,.85,9)}
const RGN=620;export const ringM=new T.InstancedMesh(new T.TorusGeometry(.1,.034,10,20),new T.MeshStandardMaterial({color:0xffc04a,metalness:1,roughness:.2,envMapIntensity:3.6}),RGN);ringM.castShadow=true;ringM.frustumCulled=false;senate.add(ringM)
export const ringP=Array.from({length:RGN},(_,i)=>{let k=i/RGN,rr=Math.sqrt(rand())*1.55,a=rand()*6.28;return {t:.05+k*1.75,a,r:rr,y:max(.04,(1-rr/1.6)*1.05*k**.6*(.75+.35*rand())),s:rand()*6,v:rand()}})
export const basket=group(senate);C(basket,0xa06a3c,0,0,0,.62,.42,.8,1,.04);for(let i=0;i<4;i++)C(basket,i%2?0x8a5530:0xc28a50,0,-.3+i*.2,0,.5+i*.055,.47+i*.055,.1);export const bk=C(basket,new T.MeshStandardMaterial({color:0xffc04a,metalness:.9,roughness:.3}),0,.37,0,.55,.55,.06)

// 13: walls of Rome at sunset
export const rome=set();let rm=massif(460,280,(x,z)=>sm(-30,-70,z)*(10+12*fbm2(x*.02,z*.02))+sm(-120,-230,z)*58*ridge(x*.01+4,z*.01)+.4*fbm2(x*.1,z*.1)*sm(6,20,hypot(x,z))-.1,{z:-140,drops:40000,seed:51});rm.mesh(rome,landMat({rock:'#a89070',rock2:'#6f5c48',grass:'#6f7f32',grass2:'#a0974a',gtop:60,strata:.2}))
export const wall=group(rome,0,0,-34);let ash=stone(0xd3a88a,{w:1.5,h:.72}),tile=surf(0xb3563c,`float r=sin(atan(oP.x,oP.z)*0.+(oP.x+oP.z)*16.)*.5+.5;diffuseColor.rgb*=.6+.35*r+.4*fb(wP*2.,px,3);`,{k:'tile'})
B(wall,ash,0,4,0,120,8,2.4);for(let i=-9;i<=9;i++){for(let j=0;j<3;j++)B(wall,ash,i*6-2+j*2,8.5,.8,1.1,1.2,.7);if(i%3==0){B(wall,ash,i*6,5.8,.7,4,11.6,4);for(let j=-1;j<=1;j++)B(wall,ash,i*6+j*1.4,12,2.4,.8,.9,.6);C(wall,tile,i*6,12.9,.7,.1,3.1,2)}}
B(wall,wood(0x6a4030,'y',.6),0,2.9,2.78,3,5.8,.2);for(let y of [1,2.9,4.8])B(wall,0x8a8f9a,0,y,2.9,3,.14,.05)
for(let i=0;i<46;i++){let x=rand()*96-48,h=2+rand()*4,z=-10-rand()*30,b=stone([0xe0bfa0,0xd2a78b,0xe9d0b4][i%3],{w:1.2,h:.6}),y=8+rand()*2-z*.1;B(wall,b,x,y,z,3+rand()*4,h*2,4);let g=C(wall,tile,x,y+h+.7,z,.1,3.4,1.5);g.rotation.y=PI/4;for(let k=0;k<2;k++)B(wall,new T.MeshBasicMaterial({color:new T.Color(2.4,1.2,.4)}),x-.8+k*1.5,y+h*.55,z+2.03,.35,.6,.04)}
{let t=group(wall,9,17,-28),q=stone(0xf0e0cb,{vein:.3});B(t,q,0,0,0,11,1.4,7);for(let i=-3;i<=3;i++)C(t,q,i*1.6,3,3,.36,.42,5);B(t,q,0,3,0,9,5,4);B(t,q,0,5.7,0,12,.8,8);let r=C(t,tile,0,7,0,.1,6.4,2.2);r.scale.z=.6}
export const guard=bake(rome,30,R2,{...legion,acts:[['idle',.2],['idle',.6]]});for(let i=0;i<30;i++)guard.set(i,(i-14.5)*2.7,8,-33.6,0,1)
meadow(rome,{yAt:rm.at,z:14,r:26,k:.8,hue:[.14,.22],sat:[.45,.65],lig:[.32,.48],dry:.25,seed:33,flowers:150});trees(rome,Array.from({length:20},(_,i)=>{let x=(i%2?1:-1)*(8+rand()*40),z=-14-rand()*14;return [x,rm.at(x,z)-.15,z,.9+rand()*.7]}),{fol:'mediterranean',olive:true,sun:[.34,.15,-1]})
export const romeCrowd=bake(rome,40,T4,{...march,acts:[['idle',.2],['idle',.7]]})

// 14: Zama
export const zama=set();let zm=massif(560,330,(x,z)=>.7*sin(x*.09+2*fbm2(x*.02,z*.02))*sm(16,50,hypot(x,z+6))+sm(-90,-220,z)*70*ridge(x*.009+6,z*.009+2)+max(0,abs(x)-60)*.08,{z:-150,drops:60000,seed:61});zm.mesh(zama,landMat({rock:'#d8a066',rock2:'#a56a40',warm:'#e8bd84',grass:'#c08f50',grass2:'#dcae6a',gtop:20,strata:1.2}));meadow(zama,{yAt:zm.at,z:12,r:26,k:.28,hue:[.1,.16],sat:[.35,.5],lig:[.4,.55],dry:.5,seed:62})
export const zR=bake(zama,240,R2,legion);for(let i=0;i<240;i++)zR.set(i,(i%30-14.5)*1.55+floor((i%30)/6)*1.8-3.6,zm.at(0,-31-floor(i/30)*1.9),-31-floor(i/30)*1.9,0);boulders(zama,12,landMat({rock:'#c08a5c',rock2:'#7f5236',warm:'#dcab78'}),i=>{let x=(i%2?1:-1)*(6+rand()*12),z=-4-rand()*20;return [x,z,zm.at(x,z)]},.3,1.2);export const dustZ=puffs(zama,70,0xf3d3a0)

// 15: ships
export const sea=set(),sw=water(sea,260,190,waterMat({deep:'#0b4668',shal:'#2b8fa8',skyC:'#bfd9ec',foam:.55}),.17)
for(let [x,z,s] of [[-60,-170,1],[70,-210,1.3]]){let m=massif(130,110,(a,b)=>-8+38*ridge(a*.02+x,b*.02)*sm(62,16,hypot(a,b)*1.0),{drops:12000,seed:71+x}).mesh(sea,landMat({rock:'#a99578',rock2:'#6b5a48',grass:'#5f7a36',gtop:20}));m.position.set(x,0,z);m.scale.set(s,s,s)}
let mkShip=(c1,c2,hull)=>{let ship=group(sea),sh=new T.Shape();sh.moveTo(-9,0);sh.quadraticCurveTo(-8,2.6,0,2.6);sh.quadraticCurveTo(8,2.6,10,0);sh.quadraticCurveTo(8,-2.6,0,-2.6);sh.quadraticCurveTo(-8,-2.6,-9,0)
 for(let [d,k,mt,y] of [[2,1,wood(hull,'y',.34),.7],[.35,1.03,0x9c632f,.86],[.3,.97,wood(0xc08a58,'x',.42),.9]]){let g=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false,curveSegments:24});g.rotateX(PI/2);let m=new T.Mesh(g,mt.isMaterial?mt:std(mt));m.scale.set(k,1,k);m.position.y=y;m.castShadow=m.receiveShadow=true;ship.add(m)}
 C(ship,wood(0x6b4330,'y',.2),-1.8,5.4,-1,.12,.17,9,1,.04);let sail=new T.PlaneGeometry(6,4.6,24,18),p=sail.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,.9*cos(p.getX(i)/6*PI)*cos(p.getY(i)/4.6*PI*.9));sail.computeVertexNormals()
 let cv=document.createElement('canvas');cv.width=512;cv.height=392;let g=cv.getContext('2d');for(let i=0;i<8;i++){g.fillStyle=i%2?c1:c2;g.fillRect(i*64,0,64,392)}for(let i=0;i<900;i++){g.fillStyle=`rgba(${i%2?'60,40,30':'255,250,235'},.05)`;g.fillRect(rand()*512,rand()*392,40+rand()*60,2)}g.strokeStyle='rgba(60,40,30,.35)';g.lineWidth=2;for(let y=1;y<5;y++){g.beginPath();g.moveTo(0,y*78);g.lineTo(512,y*78);g.stroke()}let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;let sm1=new T.Mesh(sail,new T.MeshStandardMaterial({map:tx,side:T.DoubleSide,roughness:1}));sm1.position.set(-1.8,6.9,-1);sm1.castShadow=true;ship.add(sm1);let y=C(ship,0x6b4330,-1.8,9.2,-1.0,.09,.09,6.6);y.rotation.z=PI/2
 for(let j of [-1])for(let i=0;i<3;i++){let r=C(ship,0x4a3128,0,0,0,.022,.022,1);join(r,V(-1.8,9.6,-1),V(-6+i*5,1,j*2.1))}
 for(let i=-6;i<=6;i++)for(let j of [-1,1]){let q=2.45*(1-(i/7.6)**4);C(ship,0x9c632f,i*1.25,1.2,j*q,.05,.05,.65);if(j<0||hull!=0x8a5539)E(ship,i%2?0xb0302f:0xe0c690,i*1.25,.72,j*(q+.22),.42,.42,.1,.05)}return ship}
export const ship=mkShip('#2f6fa0','#f4ead2',0x8a5539),ship2=mkShip('#64306f','#e8d7b4',0x5d3a2c)
export const mkJar=p=>{let g=group(p),cl1=new T.MeshStandardMaterial({color:0xb85f36,roughness:.7});E(g,cl1,0,0,0,.36,.44,.36,.05);C(g,cl1,0,-.42,0,.2,.13,.14,1,.07);C(g,0xa3552f,0,.47,0,.2,.15,.2,1,.07);C(g,0xe8c79a,0,.1,0,.365,.365,.09);C(g,0x3a2320,0,.24,0,.34,.345,.03);for(let j of [-1,1]){let h=new T.Mesh(new T.TorusGeometry(.14,.035,8,16),std(0xa3552f));h.position.set(j*.3,.33,0);g.add(h)}g.traverse(o=>o.castShadow=true);return g}
export const jars=[0,1,2,3,4].map(()=>mkJar(sea)),shards=Array.from({length:60},(_,i)=>{let g=new T.SphereGeometry(.36+rand()*.05,5,4,rand()*6,.35+rand()*.5,.6+rand(),.3+rand()*.4);g.center();let o=new T.Mesh(g,new T.MeshStandardMaterial({color:i%3?0xb85f36:0x7d3f26,roughness:.8,side:T.DoubleSide}));o.castShadow=true;sea.add(o);o.userData.p=[rand()*6.28,rand(),rand()];return o})
export const seaSplash=puffs(sea,30,0xffffff),jarDust=puffs(sea,40,0xd9a982)

// 16: the last room
export const room=set();plane(room,20,20,stone(0x7d6272,{w:1.3,h:1.3,rough:.6}));let rw1=stone(0x8d7080,{w:1.5,h:.68});B(room,rw1,-6.9,4,-3.4,14.2,9,.4);B(room,rw1,6.9,4,-3.4,6.6,9,.4);B(room,rw1,1.9,7.1,-3.4,3.5,3.2,.4);for(let j of [-1,1])B(room,wood(0x5a3a2c,'y',.3),1.9+j*1.78,2.8,-3.2,.24,5.6,.3);B(room,wood(0x5a3a2c,'x',.3),1.9,5.5,-3.2,3.9,.3,.32)
B(room,new T.MeshBasicMaterial({color:new T.Color(1.15,.42,.11)}),1.9,2.6,-4.1,3.4,5.6,.1);for(let i=0;i<4;i++){let w=wood(0x4b3026,'x',.4);B(room,w,-6+i*4,7.6,0,.35,.4,9)}
{let sh=wood(0x5a3a2c,'x',.3);B(room,sh,-3.2,3.6,-3.05,2.2,.12,.5);for(let i=0;i<5;i++)C(room,[0xb85f36,0x9c632f,0x7d6a5a][i%3],-4+i*.42,3.88,-3.05,.1,.15,.36+.1*(i%2));let sc1=cloth(0x4b2358);B(room,sc1,-3.3,1.6,-3.15,1.9,2.6,.05)}
export const shade=[0,1,2].map(i=>{let g=group(room,1.2+i*.72,0,-3.75),m=new T.MeshBasicMaterial({color:0x0c0710});C(g,m,0,.95,0,.3,.42,1.9);E(g,m,0,2.25,0,.42,.45,.1);E(g,m,0,2.45,0,.47,.36,.1);B(g,m,0,2.95,0,.62,.3,.1);C(g,m,.42,2.2,0,.03,.03,4.2);C(g,m,.42,4.45,0,.0,.09,.4);return g})
export const table=group(room,0,0,1.25);let tw=wood(0x7d5038,'x',.3);B(table,tw,0,.98,0,3.2,.14,1.2,.02);for(let i of [-1,1])B(table,tw,i*1.35,.48,0,.16,.95,.9);C(table,0xf2e3c2,-1.05,1.22,.1,.1,.11,.36);export const candle=fire(table,-1.05,1.4,.1,.36,3.5);C(table,0x9c632f,-1.05,1.07,.1,.26,.2,.06)
export const cup=group(table,.85,1.05,.12);C(cup,0xc98a45,0,.2,0,.17,.1,.26,1,.05);C(cup,0xc98a45,0,.03,0,.12,.15,.05)
export const sets=[pass,temple,camp,foot,river,ledge,top,marsh,night,cannae,senate,rome,zama,sea,room]
