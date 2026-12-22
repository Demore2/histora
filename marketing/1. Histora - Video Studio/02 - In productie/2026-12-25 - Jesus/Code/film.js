// What if you were Jesus? 56,5 s, 1695 frames. frame(i) draws one finished frame, text included.
import {T,scene,cam,R,light,shot,actor,put as put0,reach,step,fall,burn,burst,puffs,E,B,C,group,join,rod,ink,gold,std,sun,fill,rim,key,V,sin,cos,PI,max,min,abs,floor,exp,hypot,sign,cl,s,mix,rand,setPost,render} from './lib.js'
import * as K from './costumes.js'
import * as Z from './sets.js'
import {donkey,sheep,frond,bird} from './animals.js'
import {ox} from './beasts.js'
import {campaign} from './motion.js'
const {sky}=Z
export const cards=[
 [0,'they cheer','5 days left','Jerusalem, ~AD 30','What if you were|*Jesus?'],
 [2.5,'born','~5 BC','Bethlehem','your first bed is|a *feeding *trough'],
 [5.5,'King Herod','wants you dead','says Matthew','so you flee|to *Egypt'],
 [8,'age ~10','wood and nails','Nazareth','you learn your|father’s *trade'],
 [10.5,'age 12','missing','for 3 days','they find you|in the *temple'],
 [13,'age','~30','River Jordan','you leave your|old *life behind'],
 [15.5,'alone','40 days','in the desert','no food.|no *people'],
 [18,'by the lake','12 people','Galilee','leave it all|to *follow you'],
 [20.5,'one night','a storm','Sea of Galilee','they panic.|you’re *asleep'],
 [22.5,'you say','“be still”','says Mark','and it *is'],
 [24,'thousands','come to listen','on a hill','“love your|*enemies”'],
 [27,'nobody','touches him','skin disease','*you do'],
 [29.5,'Rome','is watching','Passover week','they call you *king.|that gets people killed'],
 [32.5,'the temple','is a market','Jerusalem','you lose|your *temper'],
 [35.5,'last meal','13 people','Thursday night','one of them|*sold you out'],
 [38.5,'midnight','one kiss','Gethsemane','and your friends|*run'],
 [41,'the governor','Pontius Pilate','Rome decides','“are you|a *king?”'],
 [43.5,'you know these','wood and nails','Friday morning','this time|they’re for *you'],
 [46.5,'Friday','age ~33','Golgotha','your mother|*stays'],
 [49.5,'Sunday','the tomb','is open','your followers say:|you’re *alive'],
 [51.5,'today','~2.3 billion','followers','nobody knows your|real *birthday']]
const END=56.5
let view=(x,y,h,a=0,el=0,z=0,roll=0)=>{let D=h/.7677;shot(x+D*sin(a)*cos(el),y+D*sin(el),z+D*cos(a)*cos(el),x,y,z,42,roll)}

// ---------- cast ----------
let me=donkey(actor(K.jesus)),pris=actor(K.prisoner),kid=actor(K.boy,.74),babe=actor(K.baby,.36),mary=donkey(actor(K.mary(0)),0x46608f),maryO=actor(K.mary(1)),jos=actor(K.joseph),john=actor(K.john),lep=actor(K.leper),pil=actor(K.pilate)
let rom=[0,1,2,3].map(n=>actor(K.roman(n))),tea=[0,1,2].map(n=>actor(K.teacher(n))),judas=actor(K.judas),wom=actor(K.folk(1)),wom2=actor(K.folk(5))
let D=[...[0,1,2,3,4,5].map(n=>actor(K.fisher(n))),...[6,2,4,0,3].map(n=>actor(K.folk(n))),judas]
let all=[me,pris,kid,babe,mary,maryO,jos,john,lep,pil,...rom,...tea,wom,wom2,...D]
let shade=o=>{o.traverse(q=>{if(q.isMesh)q.castShadow=true});return o}
let ox1=ox(Z.stable,0x8a5638);ox1.root.visible=true
babe.limbs.forEach(l=>{for(let k of ['palm','thigh','shin','boot','upper','lower','knee','elbow','cuff'])l[k].visible=false})
let hammer=shade(group(kid.limbs[1].palm));C(hammer,0x8a5a36,0,.2,0,.045,.05,.95,1,.1);B(hammer,0x8a8f9a,0,.68,.02,.2,.22,.5,.05)
let nailB=[-1.1,-.4,.95,1.6].map(x=>{let g=group(Z.bench,x,1.5,.02);C(g,0x5a5f6a,0,.14,0,.026,.012,.3);C(g,0x5a5f6a,0,.3,0,.07,.07,.035);return g})
let staff=r=>{let g=shade(group(r.limbs[1].palm));C(g,0x7a5230,0,.35,0,.05,.06,4.6,1,.12);return g},stJ=staff(jos),stD=staff(D[0])
let spears=rom.map(r=>{let g=shade(group(r.limbs[1].palm));C(g,0x5a3a2c,0,.5,0,.035,.035,4,1,.3);C(g,0xcfd6df,0,2.66,0,.005,.09,.42);return g})
let shields=rom.map(r=>{let g=shade(group(r.limbs[0].palm,0,-.05,.13));C(g,0x8f1f28,0,0,0,.62,.62,1.75,.3,.05);B(g,gold,0,0,.17,.07,1.5,.05);E(g,gold,0,0,.2,.17,.22,.09);return g})
let rope=shade(group(pris.body));{for(let k=0;k<3;k++){let m=new T.Mesh(new T.TorusGeometry(.15,.035,8,18),std(0xc9a868));m.position.set(0,.2+.055*k,.6);m.rotation.x=PI/2;m.scale.x=1.35;rope.add(m)}}
let beamP=shade(group(pris.body));{let w=Z.wood(0x7a5234,'x',.4);B(beamP,w,0,0,0,4.6,.42,.38,.03);for(let j of [-1,1])for(let k=0;k<2;k++)C(beamP,0xc9a868,j*(1.05+.1*k),0,0,.3,.3,.07).rotation.z=PI/2}
let purse=shade(group(judas.limbs[0].palm));{E(purse,0x7a4a2a,0,-.24,.05,.24,.27,.2,.06);C(purse,0x7a4a2a,0,.03,.05,.15,.07,.14,1,.06);C(purse,0xe6b460,0,-.02,.05,.1,.1,.05);for(let i=0;i<4;i++)C(purse,0xdfe6ee,(i-1.5)*.07,.12,.05+.03*(i%2),.08,.08,.025).rotation.set(1.2,i,0)}
let jarW=Z.jar(scene,0,0,0,.75),cushT=shade(group(scene))
let vis=[hammer,stJ,stD,...spears,...shields,rope,beamP,purse,jarW,cushT,Z.bigStar,Z.pillow]
let petals=Array.from({length:34},(_,i)=>{let o=frond(scene,.24+rand()*.2);o.userData.p=[rand(),rand(),rand(),rand()];return o}),pt=scene
let toss=(t,x,z,w=5)=>petals.forEach((o,i)=>{let [a,b,c,d]=o.userData.p,u=(t*.32+b)%1;o.visible=true;o.position.set(x+(a<.5?-1:1)*(1.1+w*abs(a*2-1))+.3*sin(t*2+d*9),.2+6.5*(1-u)+1.4*sin(u*PI),z+(c-.5)*10);o.rotation.set(t*2*(d+.4)+i,t*1.4+i*2,t*(c+.5)+i)})
// weather
let rainG=new T.BufferGeometry,RN=520,rp=new Float32Array(RN*6);rainG.setAttribute('position',new T.BufferAttribute(rp,3));let rain=new T.LineSegments(rainG,new T.LineBasicMaterial({color:0xdfe8ee,transparent:true,opacity:.4}));rain.frustumCulled=false;scene.add(rain);let RS=Array.from({length:RN},()=>[rand(),rand(),rand()])
let pour=(t,z0=4)=>{rain.visible=true;RS.forEach(([a,b,c],i)=>{let x=(a-.5)*15,y=8.5-((b+t*1.6)%1)*12;rp.set([x,y,z0-c*12,x-.22,y+.62,z0-c*12],i*6)});rainG.attributes.position.needsUpdate=true}
let fl=group(scene),flakes=Array.from({length:300},()=>{let o=E(fl,new T.MeshBasicMaterial({color:0xf4f8ff,transparent:true,opacity:.9}),0,0,0,.012+rand()**3*.035);o.userData.p=[rand(),rand(),rand(),rand()];return o})
let snowfall=(t,x,y,z,w=8)=>{fl.visible=true;flakes.forEach(o=>{let [a,b,c,d]=o.userData.p;o.position.set(x+w*(((a+t*.02*(.5+d))%1)*2-1),y+w*1.1*(1-2*((b+t*(.05+.05*c))%1)),z+w*(c*2-1)+.2*sin(t*2+d*9))})}
// long robes: the skirt gives way to the stride
let put=(r,x,z,yaw,mood,act='idle',u=0,y=0)=>{let kn=act=='kneel';put0(r,x,z,yaw,mood,kn?'idle':act,kn?.2:u,y);if(kn)campaign(r,'kneel',1);if(r!=kid&&!rom.includes(r)&&(act=='walk'||act=='run'))r.cloth.scale.set(1.04,act=='run'?.8:.95,1.3);for(let l of r.limbs)for(let k of ['thigh','shin','boot','knee'])l[k].visible=r!=babe&&(act!='sit'||rom.includes(r));return r}
let W=(r,i,x,y,z,mode=1)=>{r.body.updateWorldMatrix(true,false);let p=r.body.worldToLocal(V(x,y,z));reach(r,i,p.x,p.y,p.z,mode)}
let shake=(k,t)=>{cam.position.x+=k*sin(t*61);cam.position.y+=k*.8*sin(t*47+1)}
let look=(r,y,x=0)=>{r.head.rotation.y+=y;r.head.rotation.x+=x}
let ride=(r,x,z,yaw,mood,u,y=0)=>{put(r,x,z,yaw,mood,'ride',u,y);r.cloth.scale.set(1,.62,1)}
let armed=(r,k=1)=>{let n=rom.indexOf(r);spears[n].visible=true;reach(r,1,.62,.3,.38,3);if(k){shields[n].visible=true;reach(r,0,-.36,.14,.72,3)}}

// ---------- lighting presets ----------
const L={
 morn:{bg:'#efdcb8',fog:.0035,sun:['#ffedc6',3.7,-6,7,6],fill:['#b0c6ff','#a8845c',1.1],rim:['#ffe2ac',2.0,6,6,-8],box:18,post:{ap:7,bloom:.2}},
 star:{bg:'#26356a',fog:.006,sun:['#a9bcff',1.5,7,6,-5],fill:['#5a6ae0','#3a2a48',.8],rim:['#b8c8ff',2.0,5,6,-8],lvl:.66,env:.2,box:17,post:{ap:7,bloom:.5,expo:1.12}},
 night:{bg:'#24345f',fog:.006,sun:['#a9bcff',1.9,5,8,5],fill:['#5a6ad8','#3a2c48',.85],rim:['#b8c8ff',2.4,-4,6,-8],lvl:.64,env:.2,box:18,post:{ap:7,bloom:.5,expo:1.15}},
 noon:{bg:'#f3ddb0',fog:.007,sun:['#fff0c8',4.0,-3,9,4],fill:['#c8d4ff','#c08c58',1.15],rim:['#fff0c4',2.6,-2,7,-9],box:18,post:{ap:7,bloom:.34,ray:.22,rayCol:'#ffe6b0'}},
 day:{bg:'#dbe7e6',fog:.0035,sun:['#fff2d4',3.6,-6,7,5],fill:['#a9c6ff','#8a8a60',1.1],rim:['#ffeac0',2.0,6,5,-8],box:18,post:{ap:6,bloom:.18}},
 gold:{bg:'#f6cf9c',fog:.007,sun:['#ffdca0',3.0,-5,6,6],fill:['#a8b4ff','#8a7058',1.05],rim:['#ffc070',3.8,4,4,-9],box:16,post:{ap:7,bloom:.32,ray:.4,rayCol:'#ffcf8a'}},
 storm:{bg:'#33404f',fog:.012,sun:['#c4d4e6',1.7,-4,9,6],fill:['#7c94b8','#2a3038',.95],rim:['#cfe0f4',2.4,4,7,-8],lvl:.72,env:.35,box:14,post:{ap:6,bloom:.24,sat:1.1}},
 calm:{bg:'#d99a88',fog:.006,sun:['#ffd4a4',2.4,-5,6,6],fill:['#9aa4f0','#5a4a68',1.0],rim:['#ffb070',3.6,2,3,-9],lvl:.88,box:14,post:{ap:7,bloom:.36,ray:.45,rayCol:'#ffb878'}},
 lamp:{bg:'#2a1c24',fog:.004,sun:['#ffc890',1.3,3,9,5],fill:['#b08078','#4a2c24',.85],rim:['#7f94e8',1.5,0,6,-9],lvl:.72,env:.3,box:13,post:{ap:7,bloom:.42,expo:1.12}},
 hall:{bg:'#e6c6a0',fog:.004,sun:['#ffe8c0',3.3,-6,8,6],fill:['#b4b8ff','#8a6050',1.0],rim:['#ffe0b0',2.0,6,5,-6],box:14,post:{ap:7,bloom:.24}},
 street:{bg:'#dcbf98',fog:.012,sun:['#ffe4b8',3.0,-4,9,4],fill:['#a8b2e8','#7a5c4c',1.0],rim:['#ffe0b0',2.6,3,7,-8],lvl:.92,box:15,post:{ap:7,bloom:.24,sat:1.08}},
 dark:{bg:'#7a4a48',fog:.009,sun:['#ffb088',1.9,-5,5,6],fill:['#7a6a98','#3a2830',.85],rim:['#ff9a62',3.8,1,3,-9],lvl:.76,env:.3,box:16,post:{ap:6,bloom:.32,ray:.5,rayCol:'#ff8a50'}},
 dawn:{bg:'#f6dcba',fog:.006,sun:['#ffe0ac',3.3,-6,5,7],fill:['#b4c8ff','#8f8a60',1.15],rim:['#ffdca0',2.2,5,5,-6],box:15,post:{ap:7,bloom:.34}},
 snow:{bg:'#26356a',fog:.007,sun:['#a9bcff',1.4,6,8,5],fill:['#5a6ae0','#5a4058',.95],rim:['#ffc890',2.4,0,5,-9],lvl:.72,env:.25,box:18,post:{ap:7,bloom:.5,expo:1.14}}}
let lit=(p,at)=>light({...p,at:at||p.at||[0,0,0]})
let water=(t,k)=>Z.lw.up(t,k)

// frame 0 and the closing call share this shot: p runs -2.5 .. 2.5 and the call ends where frame 0 starts
let crowdCity=(t,z0=2)=>{for(let i=0;i<96;i++){let j=i%2?1:-1,r=floor(i/2)%3,x=j*(3.05+r*1.85),z=z0-floor(i/6)*2.15-r*1.05;Z.cheerA.set(i,x,z<-27.5?-60:.02+.2*max(0,sin(t*6.28*(1+.12*(i%4))+i*1.9)),z,-j*(.75-.02*floor(i/6))+.15*sin(i*2),i%4==1?.93:1)}Z.cheerA.done()}
function hook(p){
 lit(L.morn,[0,0,-5]);Z.city.visible=sky.morn.visible=true;let t=p+2.5,z=-9.2+.95*t;crowdCity(t,.8);toss(t,0,-5,3.6)
 ride(me,0,z,.02*sin(t*3),p<1.2?0:6,t*.95);look(me,.22*sin(t*1.7),.02);reach(me,1,.72,.72+.05*sin(t*5),.55,0)
 view(.05-.03*t,3.0,9.3-.4*t,.1-.04*t,.015,z+.4)}
const S=[
 d=>hook(d),
 // 1: the stable
 d=>{let two=d>=1.15;lit(L.star,[0,0,-2]);Z.stable.visible=sky.star.visible=true;Z.bigStar.visible=true;key.color.set('#ffb060');key.position.set(-1.2,3.4,1.4);key.intensity=two?10:12
  Z.bigStar.position.set(3.4,24.5,-60);Z.bigStar.scale.setScalar(1.05+.07*sin(d*7));babe.root.visible=true;ox1.root.position.set(2.75,0,-3.3);ox1.root.rotation.y=-.62;ox1.pose(d*.3,.04,.15+.06*sin(d*3))
  put(mary,-1.95,-.7,.8,1,'kneel',0);put(jos,1.55,-1.7,-.42,two&&d>2.1?11:0,'idle',d*.4+.2);stJ.visible=true;reach(jos,1,.62,.35,.42,3);look(jos,-.1,.22);look(mary,.0,-.12);W(mary,1,-.75,1.72+.05*sin(d*3),.35,1);reach(mary,0,-.3,.3,.55,1)
  put(babe,0,0,0,d%2.4>1.7||d<1.6?11:1,'idle',d*.5);babe.root.rotation.set(-.92,0,0);babe.root.position.set(.12,1.36,.62);babe.root.rotation.z=.05*sin(d*4);babe.face.draw(d>2.0?1:11,d>2.0?0:1,-.03)
  Z.flock.forEach((g,i)=>{g.visible=true;let x=[-4.8,-3.7,4.6,5.5][i],z=[1.9,3.1,2.4,.9][i];g.position.set(x,Z.stable.visible?0:0,z);g.rotation.y=[1.1,1.5,-1.2,-1.4][i];g.walk(d*.25+i,.12)})
  if(!two)view(.35,6.9-.5*d,17.2-1.6*d,.12-.05*d,-.02,-2);else{let q=d-1.15;Z.flock[1].visible=false;view(.02,2.35,6.3-.55*q,-.05+.05*q,.13,-.2)}},
 // 2: the flight
 d=>{lit(L.night,[0,0,-3]);Z.desert.visible=sky.moon.visible=true;let x=-2.3+1.45*d,y=Z.dm.at(x,-1);ride(mary,x,-1,PI/2-.32,d<1.2?3:8,d*1.15,y);look(mary,d>1?-1.0*s((d-1)*3):0,0);reach(mary,0,-.16,.34,.6,1);reach(mary,1,.3,.3,.6,1)
  babe.root.visible=true;put(babe,0,0,0,11,'idle',d*.5);mary.body.updateWorldMatrix(true,false);{let p=mary.body.localToWorld(V(-.12,.42,.66));babe.root.position.copy(p);babe.root.rotation.set(-.15,.55,.32);babe.root.position.y-=.5;babe.root.position.z+=.1;babe.face.draw(11,1)}
  let xj=x+2.5,yj=Z.dm.at(xj,-.6);put(jos,xj,-.6,PI/2-.25,9,'walk',d*.95,yj);stJ.visible=true;reach(jos,1,.6,.42,.5,3);look(jos,-.25+(d>.7&&d<1.9?-1.2*s((d-.7)*4)*(1-s((d-1.5)*4)):0),0)
  for(let k=0;k<3;k++)burst(Z.dust.slice(k*6,k*6+6),((d+k*.3)%.9),x-.6-k*.25,y+.1,-.8,{size:.5,spread:.7,rise:.4,life:.8,op:.28})
  view(.3+.55*d,2.9,11.4-.4*d,.06-.04*d,.02,-1.4)},
 // 3: the workshop
 d=>{lit(L.day,[0,0,-1]);Z.naz.visible=sky.day.visible=true;let hits=[.55,1.2,1.85],n=hits.filter(q=>d>=q).length,ph=0;for(let h of hits)if(d>h-.42&&d<h+.2)ph=d<h?s((d-h+.42)/.24)*(1-s((d-h+.1)/.1)):.0;let hx=.95
  kid.arm=1.12;put(kid,.18,-.98,.06,d>2?1:9,'idle',d*.6,.62);B0.visible=true;hammer.visible=true;hammer.rotation.set(.25,0,1.9-1.5*ph);W(kid,1,hx+.42,2.0+.95*ph,-.36-.2*ph,3);W(kid,0,hx-.52,1.72,-.2,1);look(kid,-.06,.2-.25*ph);nailB[2].position.y=1.5-.075*n
  put(jos,-1.95,-1.35,.42,d<1.9?0:1,'idle',d*.5+.3);look(jos,.2,.2);W(jos,1,-.75,1.66,-.25,1);if(d>1.95)reach(jos,0,-.62,.62+.04*sin(d*8),.5,1);else reach(jos,0,-.4,.1,.5,1)
  let l=n?d-hits[n-1]:9;burst(Z.dust.slice(0,8),l,hx,1.6,-.0,{size:.22,spread:.5,rise:.35,life:.4,op:.7});view(-.35,2.5,7.0-.42*d,.16-.09*d,.06,-.6);if(l<.1)shake(.018,d)},
 // 4: twelve years old in the temple
 d=>{let two=d>=1.45;lit(L.hall,[0,0,-2]);Z.temple.visible=Z.stool.visible=sky.morn.visible=true;Z.tables.forEach(g=>g.visible=false);Z.market.ms.forEach(m=>m.visible=false);Z.stool.position.set(0,0,-3.2)
  put(kid,0,-.9,.05,d<1.5?2:1,'idle',d*.6,.05);reach(kid,1,.62,.75+.16*sin(d*6),.5,2);reach(kid,0,-.66,.55+.12*sin(d*6+1),.5,0);look(kid,.35*sin(d*2.6),-.06)
  let P=[[tea[0],-2.15,-2.0,.62],[tea[1],2.2,-2.0,-.62],[tea[2],0,-4.1,0]];P.forEach(([r,x,z,a],i)=>{put(r,x,z,a,d<.7+i*.2?7:4,'idle',d*.4+i*.3,i==2?.62:0);if(two&&i==0){r.root.position.x=-4.2}look(r,-.1*x,.16);reach(r,i%2,(i%2?1:-1)*.2,.72+.02*sin(d*9),.62,1)})
  if(two){let q=d-1.45,mx=mix(-6.2,-1.95,s(q/.6));put(mary,mx,-.5,PI/2-.55,q<.7?4:11,q<.55?'run':'idle',q*1.7,0);put(jos,mx-1.9,-1.4,PI/2-.7,4,q<.55?'run':'idle',q*1.7+.4,0);reach(mary,0,-.35,.8,.72,0);reach(mary,1,.45,.85,.66,0);if(q>.25){look(kid,-.75*s((q-.25)*5),0);kid.face.draw(4)}view(-.5,2.75,8.9-.4*q,-.1+.05*q,.1,-2.2)}
  else view(0,2.2,7.1-.5*d,.14-.07*d,.05,-1.6)},
 // 5: the river
 d=>{lit(L.gold,[0,0,-2]);Z.jordan.visible=sky.gold.visible=true;Z.jw.up(d,.05);let dn=s((d-.5)*3.2)*(1-s((d-1.15)*4)),t0=.62,t1=1.22,y=-1.0-2.25*dn;put(me,.15,-1.2,.12,d<.6?11:d>1.35?1:11,'idle',d*.4,y);me.body.rotation.x-=.35*dn;reach(me,0,-.2,.45,.55,1);reach(me,1,.2,.45,.55,1);me.face.draw(d>1.5?1:11,d>1.5?0:1)
  put(john,-2.25,-1.55,.75,d<1.3?9:1,'idle',d*.4+.3,-1.0);W(john,1,-.75,2.15-1.5*dn+.7*(d>1.3?s((d-1.3)*4):0),-.8,0);W(john,0,-1.6,1.5-.8*dn,-.35,1);if(d>1.5)reach(john,1,.7,1.12,.35,0);look(john,.1,.12)
  burst(Z.splash.slice(0,14),d-t0,.15,.05,-1.0,{size:.8,spread:1.4,rise:1.0,life:.7,op:.7});burst(Z.splash.slice(14),d-t1,.15,.2,-1.0,{size:.95,spread:1.9,rise:2.0,life:.9,op:.8})
  let k=d-t1;Z.drops.forEach(o=>{let [a,b,c]=o.userData.p,v=1.2+2.2*b,Y=.6+(3.6+3*c)*k-5.5*k*k;o.visible=k>0&&Y>0;o.position.set(.15+cos(a)*v*k,Y,-1.1+sin(a)*v*k)});view(-.55,1.85,7.4-.4*d,.12-.06*d,.04,-1.4)},
 // 6: forty days
 d=>{let two=d>=1.2;lit(L.noon,[0,0,-3]);Z.desert.visible=sky.noon.visible=true;Z.riders.ms.forEach(m=>m.visible=false);Z.torchG.visible=false;let z=-6.5+1.05*d,y=Z.dm.at(0,z);put(me,.0+.12*sin(d*3),z,.1*sin(d*2.2),d<1.6?6:9,'walk',d*.72,y);me.body.rotation.z+=.09*sin(d*4.5);look(me,0,.2*(1-s((d-1.5)*3)));if(d>1.35&&d<2.1)reach(me,1,.36,1.25,.98,1)
  Z.vult.forEach((g,i)=>{let a=d*.55+i*2.1;g.visible=true;g.position.set((two?1.0:0)+6*cos(a),two?9.3+i:9.7+i*.9,-16+5*sin(a));g.rotation.set(0,-a,.35);g.flap(d*5+i*2)})
  burst(Z.dust.slice(0,12),(d*1.2)%1,.0,y+.1,z,{size:.5,spread:.8,rise:.3,life:.9,op:.3});if(!two)view(.3-.2*d,3.3,15.5-1.0*d,.12,-.02,-6);else view(0,2.65,6.9-.5*(d-1.2),-.1+.06*d,.02,z)},
 // 7: the lake
 d=>{lit(L.morn,[0,0,1]);Z.lake.visible=Z.shoreM.visible=sky.day.visible=true;Z.boatA.visible=false;Z.boatB.visible=Z.net.visible=true;Z.lw.m.material=Z.wm;water(d+3,.07);let G=(x,z)=>max(-.45,Z.beach(x,z));Z.boatB.position.set(-2.9,-.32+.05*sin(d*3),-6.2);Z.boatB.rotation.set(0,.5,.03*sin(d*2.4));Z.net.position.set(2.1,G(2.1,2.6)+.02,2.6);Z.net.rotation.y=.4
  let z=2.4+1.15*d;put(me,0,z,0,1,'walk',d*.86,G(0,z));if(d>.35&&d<1.5)reach(me,1,.8,.85+.12*sin(d*9),.45,0);look(me,-.2+.3*s((d-.6)*2),0)
  D.slice(0,11).forEach((r,i)=>{let row=i<2?0:i<5?1:i<8?2:3,n=[2,3,3,3][row],k=[i,i-2,i-5,i-8][row],X=(k-(n-1)/2)*(row?2.25:3.6)+(row%2?.0:.2),sd=sign(X||(i%2?1:-1)),e=s((d-.05-.13*i)/1.15),x=mix(X+sd*(i<4?.4:5.2),X,e),Zz=mix(i<4?-5.2+.3*i:z-3.5-row*1.0,z-1.35-row*1.75,e);put(r,x,Zz,e<.96?-sd*(i<4?.1:.9)*(1-e):0,i%3==1?4:1,e<.96?'run':'walk',d*1.3+i*.23,G(x,Zz))})
  if(d>1.8)put(judas,-3.4,z-3.2,.45,10,'walk',d*.86,G(-3.4,z-3.2));view(.0,2.75+.12*d,8.6+.65*d,.1-.08*d,.09,z-1.0)},
 // 8: the storm
 d=>{lit(L.storm,[0,0,0]);Z.lake.visible=sky.storm.visible=true;Z.boatB.visible=false;Z.boatA.visible=Z.pillow.visible=true;Z.lw.m.material=Z.wmS;water(d*1.35+2,.62);let t=d*1.35+2,bh=Z.lw.h(0,0,t,.62);Z.boatA.position.set(0,bh*.5-.05,0);Z.boatA.rotation.set(.13*sin(t*1.9),.06*sin(t),.17*sin(t*2.3+1))
  let f=[.42,1.38].reduce((q,x)=>max(q,d>x?exp(-(d-x)*13)*(abs(sin(d*70))*.5+.5):0),0);fill.intensity+=4*f;sky.storm.material.uniforms&&0
  let hang=(r,x,z,yaw,m,act='idle',u=0,y=.36)=>{Z.boatA.add(r.root);put(r,x,z,yaw,m,act,u,y)};hang(me,.1,2.2,.08,11,'sit',.9,.1);me.face.draw(11,1);me.head.rotation.z=.32+.05*sin(d*3);me.head.rotation.x=-.05;reach(me,0,-.2,.18,.62,1);reach(me,1,.24,.14,.62,1);me.body.rotation.x=-.12;Z.pillow.position.set(.7,1.4,1.5);Z.pillow.rotation.z=.5
  hang(D[0],-1.45,-.2,.3,4,'idle',d);reach(D[0],0,-.72,1.1+.12*sin(d*15),.3,0);reach(D[0],1,.66,1.0+.12*sin(d*15+1),.4,0);hang(D[1],1.5,-.7,-.3,3,'idle',d);W(D[1],0,Z.boatA.position.x+.08,Z.boatA.position.y+3.2,-.45,3);W(D[1],1,.1,Z.boatA.position.y+2.6,-.45,3);hang(D[2],-.75,-2.7,.1,4,'idle',d);reach(D[2],0,-.75,1.12,.2,0);reach(D[2],1,.75,1.12+.1*sin(d*13),.2,0);hang(D[3],.95,-3.1,-.35,3,'idle',d);[0,1,2,3].forEach(i=>{D[i].body.rotation.z+=.14*sin(t*2.3+i)})
  for(let k=0;k<3;k++)burst(Z.spray.slice(k*16,k*16+16),(d+k*.42)%1.25,k%2?2.6:-2.7,.6,1.0-k,{size:1.1,spread:1.7,rise:2.6,life:1.0,op:.55});pour(d,8);view(.0,2.75-.5*d+.3*sin(t*1.2),9.6-.7*d,.1-.08*d,.19,0,.05*sin(t*1.7))},
 // 9: be still
 d=>{let k=s((d-.45)/.6);lit({...(k<.5?L.storm:L.calm)},[0,0,0]);let mixc=(a,b)=>new T.Color(a).lerp(new T.Color(b),k);scene.fog.color.copy(mixc(L.storm.bg,L.calm.bg));sun.intensity=mix(1.7,2.4,k);sun.color.copy(mixc('#c4d4e6','#ffd4a4'));fill.color.copy(mixc('#7c94b8','#9aa4f0'));rim.color.copy(mixc('#cfe0f4','#ffb070'));setPost({ray:.45*max(0,k*2-1)})
  Z.lake.visible=true;(k<.5?sky.storm:sky.calm).visible=true;Z.boatA.visible=true;Z.boatB.visible=false;let am=mix(.55,.035,k);Z.lw.m.material=k<.5?Z.wmS:Z.wm;water(d+4.7,am);let t=d+4.7;Z.boatA.position.set(0,-.05+.4*Z.lw.h(0,0,t,am),0);Z.boatA.rotation.set(.13*sin(t*1.9)*(1-k),0,.15*sin(t*2.3)*(1-k))
  let hang=(r,x,z,yaw,m)=>{Z.boatA.add(r.root);put(r,x,z,yaw,m,'idle',d*.5,.36)};hang(me,0,1.9,0,d<.9?9:0);let u=s(d*5);reach(me,1,.74,mix(.4,1.12,u),.42,0);reach(me,0,-.74,mix(.4,1.12,u),.42,0)
  hang(D[0],-1.55,-.35,.3,4);hang(D[1],1.6,-.6,-.3,4);hang(D[2],-.6,-2.8,.1,4);hang(D[3],.9,-3.0,-.2,4);D.slice(0,4).forEach((r,i)=>{look(r,(i%2?-1:1)*.35*s((d-.7-.1*i)*4)*(d<1.2?1:-.6),0)});if(k<.4)pour(d+2,8);view(0,3.0,8.8-.55*d,-.05+.03*d,.08,.4)},
 // 10: the hill
 d=>{let two=d>=1.35;lit(L.day,[0,0,two?0:-9]);Z.hill.visible=sky.day.visible=true;let y=1.18
  if(!two){Z.crowdH.ms.forEach(m=>m.visible=true);put(me,0,.1,PI,1,'idle',d*.5,y);reach(me,0,-.76,.86+.05*sin(d*3),.35,0);reach(me,1,.76,.86+.05*cos(d*3),.35,0);shot(.9-.5*d,8.6+.3*d,9.8-.7*d,0,.6,-9,42)}
  else{let q=d-1.35;put(me,0,.1,.06*sin(q*2),q<.7?0:1,'idle',d*.5,y);reach(me,0,-1.0,.3+.3*s(q*3),.4,0);reach(me,1,1.0,.3+.3*s(q*3),.4,0);look(me,.32*sin(q*1.8),.05);Z.crowdH.ms.forEach(m=>m.visible=false);[[D[1],-2.0,-2.3,.4,1],[D[4],2.1,-2.5,-.4,0],[wom,-3.1,1.4,.9,1],[D[8],3.2,1.0,-.9,7]].forEach(([r,x,z,a,m],i)=>{put(r,x,z,a,m,'idle',d*.4+i*.2,Z.hy(x,z));look(r,0,-.08)});view(0,3.3,7.4-.55*q,-.1+.07*q,-.05,.1)}},
 // 11: the outcast
 d=>{lit({...L.street,box:12},[0,0,-1]);Z.alley.visible=sky.day.visible=true;let k=s((d-.75)/.5);let kn=.75;lep.arm=1;put(lep,1.5,-1.2,-.62,d<1.35?3:d<1.9?4:1,'kneel',0);lep.body.position.y-=.0;reach(lep,0,mix(-.6,-.35,k),mix(.75,.35,k),.55,0);reach(lep,1,.3,.4,.55,1);look(lep,-.05,-.12+.1*k)
  let x=mix(-3.0,-1.3,s(d/.75));put(me,x,-1.0,.72,d<.8?6:1,d<.7?'walk':'idle',d*.95,0);me.body.rotation.x+=.18*k;me.arm=1.14;W(me,1,mix(x+.8,.5,k),mix(1.2,1.78,k),mix(-.3,-.42,k),0);if(k>.7)reach(me,0,-.42,.3,.55,1);look(me,.12,.14*k)
  put(D[2],-3.0,-4.0,.55,d<1.1?3:4,'idle',d*.4);reach(D[2],1,.2,.92,.8,1);put(wom2,2.9,-4.4,-.45,3,'idle',d*.4+.4);wom2.root.position.x+=.5*s(d*1.4);reach(wom2,0,-.15,.9,.8,1)
  view(-.1,2.3,7.4-.7*d,-.08+.06*d,.07,-1.1)},
 // 12: Rome watches
 d=>{let two=d>=1.55;lit(L.morn,[0,0,two?-31:-14]);Z.city.visible=sky.morn.visible=true
  if(!two){crowdCity(d+1,4);let z=-6-1.7*d;ride(me,0,z,PI,1,d*.95);reach(me,0,-.72,.95+.08*sin(d*7),.4,0);toss(d,0,-12,3.4)
   for(let [n,x] of [[0,-2.15],[1,2.2]]){put(rom[n],x,-30.4,x<0?.2:-.2,5,'idle',d*.4,14.4);armed(rom[n],0);look(rom[n],0,.3)}
   for(let i=0;i<96;i++){let j=i%2?1:-1,r=floor(i/2)%3;Z.cheerA.set(i,j*(3.05+r*1.85),.02+.2*max(0,sin(d*6.28*(1+.12*(i%4))+i*1.9)),2-floor(i/6)*1.95-r*.95,PI+j*.75,1)}Z.cheerA.done();shot(.5-.25*d,21.2-.3*d,-37.6,0,6.2,-19.5,42)}
  else{let q=d-1.55;let P=[[rom[2],-.05,-29.6,0,q<.6?5:10],[rom[0],-2.35,-30.2,.3,9],[rom[3],2.3,-30.2,-.35,5]];P.forEach(([r,x,z,a,m],i)=>{put(r,x,z,a,m,'idle',d*.5+i*.3,14.2);armed(r,i)});look(rom[2],.32*s((q-.5)*4),.12);look(rom[3],-.45*s((q-.8)*4),0);reach(rom[2],0,-.3,.42,.62,2);view(0,16.7,6.5-.5*q,.08-.05*q,-.04,-29.9)}},
 // 13: the tables
 d=>{lit(L.hall,[0,0,-3]);Z.temple.visible=sky.morn.visible=true;Z.stool.visible=false;Z.tables.forEach(g=>g.visible=true);Z.market.ms.forEach(m=>m.visible=true);for(let i=0;i<40;i++){let r=floor(i/8),x=((i%8)-3.5)*2.3+(r%2),z=-14.5-r*2.2,run=max(0,d-1.0);Z.market.set(i,x*(1+run*.18),.12*abs(sin(d*11+i))*(d>1?1:0),z,-x*.06+(d>1.1?sin(i*7)*.9:0),1)}Z.market.done()
  let t0=.72,k=d-t0,a=k<0?-.12*s((k+.4)/.3):0;if(k>0){let u=min(1,k/.42);a=1.62*u*u*(1.0);if(k>.42)a=1.62-.16*exp(-(k-.42)*7)*abs(sin((k-.42)*16))}let g=Z.tables[0],x0=-.1,zp=-.55;g.position.set(x0,.62*sin(max(0,a))+(k>0?.75*max(0,sin(min(1,k/.42)*PI)):0),zp-.62*cos(a)+.4*max(0,min(k,.5)));g.rotation.set(a,0,.1*sin(max(0,k)*5)*exp(-max(0,k)*3))
  put(me,-.05,-2.55,.0,5,'idle',.3);me.arm=1.05;if(k<0){let y=1.36;W(me,0,-.85,y,-1.72,3);W(me,1,.75,y,-1.72,3);me.body.rotation.x+=.3*s((k+.6)*3)}else{let u=s(k*6)*(1-.55*s((k-.9)*2));reach(me,0,-.62,.3+.85*u,.6,0);reach(me,1,.62,.3+.85*u,.6,0);me.body.rotation.x-=.1*u;me.face.draw(5,0,.03)}
  let o=new T.Object3D;for(let i=0;i<170;i++){let r=(n)=>{let q=sin(i*12.9898+n*78.233)*43758.5453;return q-floor(q)},x=(r(1)-.5)*2.9,z=-1.2+(r(2)-.5)*1.1,y=1.53+.05*floor(r(3)*4);if(k>0){let vx=(r(4)-.5)*3.4+sign(x)*(1.3+1.9*r(9)),vy=2.6+4.4*r(5),vz=1.0+3.6*r(6),gr=12,hit=(vy+Math.sqrt(vy*vy+2*gr*(y-.05)))/gr,a=min(k,hit),b=max(0,k-hit),bn=min(b,.3);x+=vx*(a+.25*(1-exp(-b*4)));z+=vz*(a+.25*(1-exp(-b*4)));y=k<hit?y+vy*a-gr*a*a/2:.05+(b<.3?1.6*bn-5.4*bn*bn:0);o.rotation.set(k<hit?k*(9+8*r(7)):r(7)*.2,i,k<hit?k*(7+6*r(8)):0)}else o.rotation.set(0,i,0);o.position.set(x,max(.05,y),z);o.scale.setScalar(1.0);o.updateMatrix();Z.coins.setMatrixAt(i,o.matrix)}Z.coins.instanceMatrix.needsUpdate=true
  let q=s((k-.02)*3);put(tea[2],-2.45-.9*q,-1.9+.5*q,.65,k<-.1?0:4,'idle',d*.6);if(k>-.05){reach(tea[2],0,-.75,1.05,.3,0);reach(tea[2],1,.72,1.05,.35,0);tea[2].body.rotation.x-=.22*q}put(D[9],2.5+.8*q,-1.9+.4*q,-.6,k<-.05?7:4,'idle',d*.6+.3);if(k>-.0){reach(D[9],0,-.72,1.1,.35,0);reach(D[9],1,.75,1.02,.3,0);D[9].body.rotation.x-=.2*q}
  Z.doves.forEach((b,i)=>{let u=k-.1-i*.05;b.visible=u>0;let sx=(i%2?1:-1);b.position.set(sx*(2.4+.5*(i%3))+sx*u*(.6+.5*(i%4)),1.8+u*(3.2+.7*(i%3)),-3+u*(2.8-.7*(i%4)));b.rotation.set(-.4,sx*.7,0);b.flap(d*32+i)});Z.lambs.forEach((g,i)=>{g.visible=true;let u=max(0,k-.1);g.position.set((i-1)*2.6+(i-1)*u*1.2,.0+.35*abs(sin(u*9+i)),-5.4+u*(4.4-i*.5));g.rotation.y=(i-1)*.35;g.walk(d,k>0?1.4:.1)})
  burst(Z.burstT,k-.42,0,.15,.5,{size:.8,spread:2.2,rise:.7,life:.8,op:.6});view(0,2.65,8.8-.45*d,.1-.06*d,.05,-1.3);if(k>.4&&k<.75)shake(.06*(1-(k-.4)/.35),d)},
 // 14: the last meal
 d=>{let two=d>=1.4;lit(L.lamp,[0,0,-5]);Z.upper.visible=true;key.color.set('#ffb468');key.position.set(0,4.4,two?-6.4:-4);key.intensity=two?15:15;Z.loaf.visible=true
  let zs=-9.75;put(me,0,zs,0,two&&d>2?6:0,'idle',d*.4,.35);let br=s((d-.5)*3);Z.loaf.position.set(0,2.15,zs+.86);W(me,0,-.38,2.1,zs+.82,1);W(me,1,.38,2.1,zs+.82,1);look(me,two?-.42*s((d-1.9)*4)*-1:0,.05)
  D.forEach((r,i)=>{let e=i==11?0:i==0?1:i+0,sd=i==11?1:(i%2?1:-1),n=i==11?0:floor(i/2);if(i%2&&i<11)n=floor(i/2)+1;let z=-8.4+n*2.0,x=sd*2.28;put(r,x,z,-sd*(PI/2-.72),r==judas?(two&&d>2?8:10):[0,7,8,4,6,7][i%6],'sit',.9,.36);look(r,-sd*.3+.12*sin(d*2+i),0);reach(r,0,-.32,.42,.62,1);reach(r,1,.34,.4,.62,i%3?1:0)});
  if(two){let q=d-1.4;judas.root.rotation.y=-.3;judas.root.position.set(1.85,.42,-8.0);D.forEach((r,i)=>{if(i<11&&r.root.position.x>0&&r.root.position.z>-8.2)r.root.visible=false});judas.pose&&0;judas.head.rotation.y=.25-.75*s((q-.75)*4);purse.visible=true;reach(judas,0,-.12,.62+.03*sin(d*14),.64,3);reach(judas,1,.3,.42,.66,1);D[0].root.position.x=-2.5;view(.78,2.7,6.3-.35*q,.05-.03*q,.05,-8.9)}
  else view(.0,2.75-.1*d,10.6-1.2*d,.0,.2,-6.4)},
 // 15: the garden
 d=>{lit(L.night,[0,0,-2]);Z.garden.visible=sky.moon.visible=true;key.color.set('#ff9a48');key.position.set(2.8,3.6,1.2);key.intensity=24*(1+.1*sin(d*23));let c=s(d/.7);put(me,.35,-1.6,-.18,d<.9?0:6,'idle',d*.4,Z.gy(.35,-1.6));let jx=mix(-3.4,-1.95,c);put(judas,jx,-1.35,mix(1.2,1.0,c),d<1?7:8,d<.6?'walk':'idle',d,Z.gy(jx,-1.35));let ln=s((d-.6)*4)*(1-s((d-1.25)*3));judas.body.rotation.z-=.16*ln;W(judas,1,.1,2.0,-1.2,1);look(judas,.2*ln,0);look(me,-.25*s((d-.5)*3),0)
  for(let i=0;i<18;i++){let r=floor(i/6),x=((i%6)-2.5)*2.05+(r%2)*.9,z=-13.5-r*2.1+2.4*d,y=Z.gy(x,z),h=.04*abs(sin(d*9+i));Z.guards.set(i,x,y+h,z,-x*.03,1);Z.gfire[i].position.set(x+.76,y+h+2.88,z+.4)}Z.guards.done();
  // friends bolt past the lens
  [[D[1],1.9,-3.0,1.5,.55,0],[D[2],-1.9,-3.4,-1.7,.75,.3],[D[0],2.9,-4.2,2.0,.95,.6]].forEach(([r,x,z,vx,t0,ph])=>{let u=max(0,d-t0),X=x+vx*u*1.2,Q=z+5.4*u;put(r,X,Q,u>0?Math.atan2(vx,4.5):(x>0?-.5:.5),u>0?4:3,u>0?'run':'idle',u*1.8+ph,Z.gy(X,Q));if(u>0){reach(r,0,-.72,.95+.1*sin(d*16),.4,0);reach(r,1,.72,.95-.1*sin(d*16),.4,0)}});view(.0,2.6,8.1-.55*d,.06-.04*d,.03,-1.6)},
 // 16: Pilate
 d=>{let two=d>=1.35;lit(L.hall,[0,0,-3]);Z.praet.visible=sky.morn.visible=true
  if(!two){put(pil,0,-4.35,0,d<.8?7:9,'sit',.9,1.72);reach(pil,0,-.45,.12,.55,1);let k=s((d-.35)*3);reach(pil,1,mix(.45,.3,k),mix(.12,.55,k),mix(.55,.78,k),k>.5?2:1);pil.body.rotation.x+=.12*k;look(pil,0,.12);put(pris,-1.25,.7,PI+.1,0,'idle',d*.4);pris.cloth.scale.setScalar(1);for(let [n,x] of [[2,-2.75],[3,2.8]]){put(rom[n],x,-1.5,x<0?.2:-.2,9,'idle',d*.4+n,.0);armed(rom[n],1)}shot(1.0-.3*d,4.5,7.6-.6*d,.05,3.15,-3.6,42)}
  else{let q=d-1.35;put(pris,0,0,.03,q<.55?0:9,'idle',d*.4);rope.visible=true;reach(pris,0,-.12,.27,.6,1);reach(pris,1,.12,.27,.6,1);look(pris,0,-.09*s(q*4));for(let [n,x] of [[0,-2.3],[1,2.35]]){put(rom[n],x,-1.0,x<0?.25:-.25,5,'idle',d*.4+n);armed(rom[n],0)}view(0,2.45,6.4-.5*q,-.08+.06*q,-.02,0)}},
 // 17: wood and nails again
 d=>{let two=d>=1.6;lit(L.street,[0,0,-2]);Z.via.visible=sky.morn.visible=true;let z=-6.4+.95*d,st=sin(d*4.6);put(pris,0,z,.04*sin(d*2.3),d<1.7?6:9,'walk',d*.62,0);pris.body.rotation.x+=.24;pris.cloth.rotation.x-=.24;pris.body.rotation.z+=.06*st;look(pris,0,-.1);beamP.visible=true;beamP.position.set(0,.84,-.36);beamP.rotation.set(-.1,0,.05+.03*st);reach(pris,0,-.66,.86,-.1,3,[.6,-.9,.5]);reach(pris,1,.66,.86,-.1,3,[.6,-.9,.5])
  for(let [n,x,dz] of [[0,-1.75,-2.5],[3,1.8,-2.7]]){put(rom[n],x,z+dz,0,n?9:5,'walk',d*.62+n*.3,0);armed(rom[n],1)}
  put(maryO,-2.35,-2.2,.95,6,'idle',d*.4);reach(maryO,0,-.2,.62,.62,1);reach(maryO,1,mix(.2,.72,s((d-.9)*2)),.62,.62,s((d-.9)*2)>.5?0:1);if(two)look(pris,-.5*s((d-1.7)*3)*(1-s((d-2.7)*4)),0);put(D[3],-3.5,-3.1,.95,6,'idle',d*.4+.3)
  burst(Z.dust.slice(0,14),(d*1.1)%1,0,.1,z,{size:.5,spread:1,rise:.3,life:.9,op:.3});if(!two)view(0,2.55,9.4-.6*d,.1-.05*d,.05,z);else view(-.35,2.55,6.6-.25*(d-1.6),-.12+.05*(d-1.6),.03,z)},
 // 18: Golgotha
 d=>{let two=d>=1.7;Z.golg.visible=sky.dark.visible=true;Z.crosses.forEach(g=>g.visible=two);Z.post.visible=false
  if(two){let q=d-1.7;lit(L.dark,[0,0,-20]);Z.watch.ms.forEach(m=>m.visible=true);for(let i=0;i<18;i++){let r=floor(i/9),x=((i%9)-4)*2.3+(r?1.15:0),z=-25-r*2.1;if(abs(x)<1.7)x+=10.5;Z.watch.set(i,x,Z.oy(x,z),z,PI-x*.03,1)}Z.watch.done();put(maryO,-.75,-19.5,PI-.06,6,'idle',d*.3,Z.oy(-.75,-19.5));put(D[3],.95,-19.2,PI+.1,6,'idle',d*.3+.4,Z.oy(.95,-19.2));look(maryO,0,-.25);look(D[3],0,-.2);shot(.3-.15*q,2.6+.1*q,-5.2-.9*q,0,7.4,-30,42)}
  else{lit(L.dark,[0,0,0]);sun.position.set(5,9,14);key.color.set('#ffb088');key.position.set(1.5,3.6,3.2);key.intensity=16;Z.post.position.set(2.05,-.3,2.4);put(maryO,-.75,-.2,.18,6,'idle',d*.3,Z.oy(-.75,-.2));put(D[3],1.35,-.9,-.12,6,'idle',d*.3+.4,Z.oy(1.35,-.9));look(maryO,.12,-.3);look(D[3],-.1,-.26);maryO.head.rotation.z+=.05;reach(maryO,0,-.14,.62,.6,1);reach(maryO,1,.14,.62,.6,1);W(D[3],0,-.15,1.62,-.35,1);reach(D[3],1,.32,.3,.55,1);put(wom2,-2.9,-1.5,.3,6,'idle',d*.3+.6,Z.oy(-2.9,-1.5));wom2.face.draw(6,1);reach(wom2,0,-.15,.8,.7,1);reach(wom2,1,.15,.8,.7,1);view(-.05,2.75,6.9-.4*d,-.04+.04*d,-.02,-.4)}},
 // 19: the tomb
 d=>{lit(L.dawn,[0,0,-3]);Z.tomb.visible=sky.dawn.visible=true;let k=s((d-.05)/.8);Z.slab.position.set(mix(.55,3.75,k),2.3,-4.6);Z.slab.rotation.z=-mix(0,3.2/2.35,k);Z.tlight.l.intensity=34*k;Z.tlight.m.visible=true;setPost({bloom:.3+.12*k});burst(Z.dust.slice(0,16),d-.1,mix(.5,3.4,k),.2,-3.4,{size:.7,spread:1.2,rise:.6,life:1.0,op:.45})
  put(wom,-1.75,-2.0,PI-.62,4,'idle',d*.5,0);put(wom2,1.95,-1.5,PI+.5,4,'idle',d*.5+.3,0);let j=d-.55;if(j<0)reach(wom,1,.3,.5,.6,3);else{reach(wom,0,-.72,.95,.3,0);reach(wom,1,.72,.95,.3,0)}reach(wom2,0,-.12,1.0,.85,1);reach(wom2,1,.7,.8,.35,0);wom.body.rotation.x-=.14*s(j*5);wom2.body.rotation.x-=.12*s(j*5)
  if(d>1.05){wom.root.rotation.y-=2.2*s((d-1.05)*3.2);wom.face.draw(d>1.35?1:4)}if(d>1.25)wom2.root.rotation.y+=2.1*s((d-1.25)*3);jarW.visible=true;jarW.scale.setScalar(.62);if(j<0)jarW.position.set(-1.75,1.15,-2.5);else jarW.position.set(-1.7-.3*min(j,.5),max(.12,1.15+.6*j-6*j*j),-2.5+.9*min(j,.5));jarW.rotation.set(0,0,j>0?min(1.5,j*5):0);view(.05,2.75,9.2-.7*d,.1-.05*d,.05,-2.2)},
 // 20: tonight
 d=>{lit(L.snow,[0,0,-6]);Z.now.visible=sky.star.visible=true;Z.bigStar.visible=true;Z.bigStar.position.set(-5.6,33,-70);Z.bigStar.scale.setScalar(.95+.07*sin(d*7));key.color.set('#ffb060');key.position.set(0,2.4,1.6);key.intensity=17*(1+.05*sin(d*13));snowfall(d,0,4,-5,9);let k=s(d/2.6);shot(.2-.3*k,mix(3.0,6.7,k),mix(5.6,10.2,k),0,mix(2.5,1.8,k),-7,42)},
 d=>hook(d-2.5)]
let B0=Z.bench

// ---------- text ----------
let cv=document.createElement('canvas');cv.width=1080;cv.height=1920;let c=cv.getContext('2d');const DARK='#1C1A16',OR='#EE7A3E'
let font=(w,z)=>c.font=`${w} ${z}px Mont`,txt=(q,x,y,col,lw)=>{c.lineJoin='round';c.strokeStyle=DARK;c.lineWidth=lw;if(lw)c.strokeText(q,x,y);c.fillStyle=col;c.fillText(q,x,y)}
function hud(t,yt){
 let n=cards.findLastIndex(q=>q[0]<=t+1e-6),[t0,k,v,p,sub]=cards[n],f=round30(t-t0),whole=n==0,a=whole?1:min(1,f/6),lift=whole?0:16*max(0,1-f/9)**2
 let e=s((t-54)/.45)
 if(t>=54){c.globalAlpha=mix(.45,1,e);c.fillStyle='rgba(16,10,26,.74)';c.fillRect(0,0,1080,1920);c.textAlign='center';let L=yt?[['More lives like this in',62,'#fff',0],['HISTORA',178,OR,190],['Link in bio',74,'#fff',300]]:[['Comment',84,'#fff',0],['HISTORY',178,OR,176],['and I’ll send you',62,'#fff',292],['the app',62,'#fff',370]]
  L.forEach(([q,z,col,y],i)=>{let k=s((t-54.1-i*.12)/.35);c.globalAlpha=k;c.letterSpacing='-2px';font(800,z*(i==1?1+.025*sin((t-54)*5):1));txt(q,540,810+y+22*(1-k),col,i==1?22:14)});c.globalAlpha=.85*e;c.letterSpacing='0px';font(700,30);txt('@gethistora',540,1340,'#fff',9);c.textAlign='left';c.globalAlpha=1;return}
 c.textBaseline='alphabetic';c.textAlign='left';c.globalAlpha=a;c.letterSpacing='3px';font(700,27);txt(k.toUpperCase(),76,236,'#fff',9)
 c.letterSpacing='-2px';let z=86;font(800,z);let w=c.measureText(v).width;if(w>640){z=floor(z*640/w);font(800,z)}txt(v,74,320+lift,'#fff',15)
 c.letterSpacing='0px';if(p){font(700,26);let w=c.measureText(p).width;c.fillStyle=OR;c.beginPath();c.roundRect(74,344,w+34,44,22);c.fill();c.fillStyle=DARK;c.fillText(p,91,375)}
 c.globalAlpha=.8;font(700,24);c.textAlign='right';txt('@gethistora',920,236,'#fff',8);c.textAlign='left'
 let lines=sub.split('|');c.letterSpacing='-1px';z=60;font(800,z)
 let sp=c.measureText(' ').width+1,W=l=>l.split(' ').reduce((q,x)=>q+c.measureText(x.replace('*','')).width+sp,-sp),mw=max(...lines.map(W));if(mw>880){z=floor(z*880/mw);font(800,z);sp=c.measureText(' ').width+1}
 let i=0;lines.forEach((l,j)=>{let x=512-W(l)/2,y=1385+j*z*1.22;for(let q of l.split(' ')){let o=q[0]=='*';q=q.replace('*','');c.globalAlpha=whole?1:cl((f-2-i*3)/5);txt(q,x,y+(whole?0:12*(1-cl((f-2-i*3)/6))**2),o?OR:'#fff',13);x+=c.measureText(q).width+sp;i++}});c.globalAlpha=1;c.letterSpacing='0px'}
let round30=x=>Math.round(x*30)
await new FontFace('Mont','url(Montserrat.ttf)',{weight:'100 900'}).load().then(f=>document.fonts.add(f))

let n0=t=>cards.findLastIndex(q=>q[0]<=t+1e-6)
function draw(t){
 for(let g of Z.sets)g.visible=false;for(let k in sky)sky[k].visible=false;for(let r of all){if(r.root.parent!==scene)scene.add(r.root);r.root.visible=false;r.root.scale.setScalar(r==kid?.74:r==babe?.36:r==maryO?.96:1);r.body.scale.setScalar(1);r.cloth.scale.setScalar(1);r.face.sing=1;r.arm=0}
 for(let o of vis)o.visible=false;for(let o of petals)o.visible=false;rain.visible=fl.visible=false;for(let g of [...Z.flock,...Z.vult,...Z.doves,...Z.lambs])g.visible=false;Z.cheerA.ms.forEach(m=>m.visible=true);Z.watch.ms.forEach(m=>m.visible=false)
 Z.coins.visible=n0(t)==13;for(let l of [Z.dust,Z.burstT,Z.splash,Z.spray,Z.drops])l.forEach(o=>o.visible=false);ox1.root.visible=true;Z.riders.ms.forEach(m=>m.visible=true);Z.torchG.visible=true
 let n=t>=54?S.length-1:cards.findLastIndex(q=>q[0]<=t+1e-6);burn(t);S[n](t-(t>=54?54:cards[n][0]));for(let k in sky)sky[k].position.copy(cam.position)
 render(Object.values(sky).find(q=>q.visible));c.globalAlpha=1;c.drawImage(R.domElement,0,0)
 let g=c.createLinearGradient(0,0,0,470);g.addColorStop(0,'#140c2a4d');g.addColorStop(1,'#140c2a00');c.fillStyle=g;c.fillRect(0,0,1080,470);return n}
window.frame=(i,arg)=>{
 if(i==9999){draw(1.0);let z=-9.2+.95;me.face.draw(1,0);look(me,-.1,0);view(0,4.05,9.6,.05,.02,z+.4);render(sky.morn);c.drawImage(R.domElement,0,0)
  let g=c.createLinearGradient(0,150,0,800);g.addColorStop(0,'#140c2aaa');g.addColorStop(1,'#140c2a00');c.fillStyle=g;c.fillRect(0,0,1080,800)
  c.textAlign='center';c.textBaseline='alphabetic';for(let [q,y,col,z] of [['WHAT IF YOU WERE',430,'#fff',104],['JESUS?',640,OR,230]]){c.font=`900 ${z}px Mont`;c.shadowColor='#0008';c.shadowBlur=16;c.shadowOffsetY=9;c.lineJoin='round';c.lineWidth=26;c.strokeStyle=DARK;c.strokeText(q,540,y,940);c.shadowColor='transparent';c.fillStyle=col;c.fillText(q,540,y,940)}
  return cv.toDataURL('image/png')}
 draw(i/30);if(arg!='clean')hud(i/30,arg=='yt');return cv.toDataURL('image/jpeg',.96)}
