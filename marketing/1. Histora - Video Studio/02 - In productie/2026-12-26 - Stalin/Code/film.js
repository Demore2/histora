// What if you were Stalin? 56,5 s, 1695 frames. frame(i) draws one finished frame, text included.
import {T,scene,cam,R,light,shot,actor,put,reach,fall,burn,burst,puffs,E,B,C,group,std,sun,fill,rim,key,V,sin,cos,PI,max,min,abs,floor,exp,hypot,cl,s,mix,rand,setPost,render} from './lib.js'
import * as K from './costumes.js'
import * as Z from './sets.js'
import * as O from './oorlog.js'
import {campaign} from './motion.js'
const {sky}=Z
O.oog.cam=cam
// linksboven: alleen jaartal, aantal of kort feit. onderin: een hele zin die zonder linksboven klopt
export const cards=[
 [0, 'you rule', '29 years', '1/6 of all land', 'What if you were|*Stalin?'],
 [2.5, 'born', '1878', 'Gori, Georgia', 'your father drinks|and he *beats you'],
 [5.5, 'age', '15', 'Tiflis, 1894', 'you train to be a priest,|but you read *Marx'],
 [9, 'the robbery', '~40 dead', 'Tiflis, 1907', 'your gang attacks|a bank’s money *coach'],
 [12, 'exile', '1913', 'Siberia', 'you now call yourself Stalin,|the man of *steel'],
 [14.5, 'new job', '1922', 'General Secretary', 'it’s a dull desk job, but you|decide who gets *power'],
 [17, 'Lenin is dying', '1922', 'December', 'he dictates a secret letter|about *you'],
 [20, 'Lenin’s verdict', '“too rude”', 'January 1923', 'he asks the party|to *replace you'],
 [22.5, 'Lenin is dead', '1924', 'May', 'the party buries his letter|and you keep your *job'],
 [25, 'farms', '1928', 'your new plan', 'you take their land|and even their *cow'],
 [27.5, 'famine', 'millions dead', '1932-33', 'your trucks take the grain|and the villages *starve'],
 [31.5, 'Moscow', '3 a.m.', '1937', 'a black car stops outside|and nobody dares to *breathe'],
 [35, 'the Great Terror', '1937-38', 'mass arrests', 'your police knock|and take their *father'],
 [37.5, 'shot', '~680,000', 'official count', 'you sign long lists|of people who must *die'],
 [40.5, 'your police chief', 'shot, 1940', 'Yezhov', 'then you erase him|from the *photo'],
 [43, 'the Gulag', '~18 million', '1930-1953', 'you send people away|to work in labour *camps'],
 [45.5, '22 June', '1941', 'Hitler attacks', 'you get warnings for months,|but you don’t *listen'],
 [48, 'the war', '~27 million', 'Soviet dead', 'you win the war,|but millions never come *home'],
 [50.5, 'age', '74', 'March 1953', 'you collapse alone|behind your own *door'],
 [52, 'the wait', 'hours', 'March 1953', 'your guards hear nothing,|but they’re too scared to *knock']]
const END=56.5
let view=(x,y,h,a=0,el=0,z=0,roll=0,fov=42)=>{let D=h/(2*Math.tan(fov*PI/360));shot(x+D*sin(a)*cos(el),y+D*sin(el),z+D*cos(a)*cos(el),x,y,z,fov,roll)}

// ---------- cast ----------
const A=(c,k=1)=>actor(c,k)
let kid=A(K.boy,.72),sem=A(K.semin,.92),koba=A(K.koba),exi=A(K.exile),me=A(K.boss()),mar=A(K.marshal),old=A(K.old)
let pa=A(K.father,1.08),ma=A(K.mother,.96),monk=A(K.monk,1.04),len=A(K.lenin,.98),lad=A(K.lady,.95),tro=A(K.trotsky)
let sp=[0,1,2,3].map(n=>A(K.suit(n))),nk=[0,1,2].map(n=>A(K.nkvd(n))),chief=A(K.chief,.94),gd=[0,1].map(n=>A(K.guard(n)))
let pz=[0,1,2,3,4,5].map(n=>A(K.peasant(n))),girl=A(K.peasant(3),.66),boy2=A(K.boy,.62)
let all=[kid,sem,koba,exi,me,mar,old,pa,ma,monk,len,lad,tro,...sp,...nk,chief,...gd,...pz,girl,boy2]
let shade=o=>{o.traverse(q=>{if(q.isMesh)q.castShadow=true});return o}
let lantern=shade(group(monk.limbs[1].palm));{C(lantern,0x3a3a40,0,-.12,0,.05,.16,.1);C(lantern,new T.MeshBasicMaterial({color:new T.Color(4,2.4,.8)}),0,-.32,0,.12,.12,.28);C(lantern,0x3a3a40,0,-.5,0,.17,.17,.08)}
let bk=Z.book(sem.body),pap=Z.card(exi.body,1.45,.9,Z.sigTex),readP=Z.card(sp[0].body,.85,1.1,Z.testament),hammer=null
let letterH=Z.card(lad.body,.55,.7,Z.testament)
let case1=Z.suitcase(pz[0].limbs[0].palm),case2=Z.suitcase(scene),toy=Z.toy(girl.body),case3=Z.suitcase(tro.limbs[0].palm)
for(let c of [case1,case3])c.position.set(0,-.42,.05)
let capH=group(pz[1].body,0,.66,.76);{E(capH,0x7a6c46,0,.08,0,.36,.22,.32,.07);C(capH,0x9a8a68,0,-.04,0,.38,.38,.14);E(capH,0xc92a2a,0,.02,.36,.05)}
let vis=[capH,bk,pap,readP,letterH,case1,case2,toy,case3]
let W=(r,i,x,y,z,mode=1)=>{r.body.updateWorldMatrix(true,false);let p=r.body.worldToLocal(V(x,y,z));reach(r,i,p.x,p.y,p.z,mode)}
let look=(r,y,x=0)=>{r.head.rotation.y+=y;r.head.rotation.x+=x}
let shake=(k,t)=>{cam.position.x+=k*sin(t*61);cam.position.y+=k*.8*sin(t*47+1)}
let sit=(r,x,z,yaw,mood,y=0)=>{put(r,x,z,yaw,mood,'sit',.9,y);for(let l of r.limbs)for(let k of ['thigh','shin','boot','knee'])l[k].visible=false}

// ---------- lighting ----------
const L={
 square:{bg:'#dcb8a8',fog:.011,sun:['#ffd2a0',3.0,-7,6,5],fill:['#b4c0ff','#8f7a80',1.2],rim:['#ffc490',2.8,5,5,-8],box:22,post:{ap:6,bloom:.3,ray:.3,rayCol:'#ffcf9a'}},
 home:{bg:'#3a2618',fog:.006,sun:['#ffd09a',2.2,6,7,6],fill:['#a890b0','#5a3a28',1.0],rim:['#ffb060',2.0,5,6,-3],box:12,lvl:.82,env:.3,post:{ap:6,bloom:.3,expo:1.08}},
 cell:{bg:'#141a34',fog:.004,sun:['#a8bcff',1.6,-6,8,5],fill:['#6a74c8','#2a2038',.9],rim:['#9db4ff',2.0,-4,5,2],box:12,lvl:.68,env:.2,post:{ap:6,bloom:.45,expo:1.14}},
 tiflis:{bg:'#f1d8ac',fog:.008,sun:['#ffe6b8',3.6,-6,8,6],fill:['#b0c4ff','#a07c58',1.1],rim:['#ffdca0',2.2,6,5,-8],box:20,post:{ap:6,bloom:.24}},
 siber:{bg:'#1b2850',fog:.01,sun:['#a9bcff',1.9,-5,7,4],fill:['#5a6ad8','#3a3458',1.0],rim:['#b8c8ff',2.4,4,6,-8],lvl:.66,env:.2,box:18,post:{ap:6,bloom:.45,expo:1.14}},
 office:{bg:'#2a1c18',fog:.004,sun:['#ffd8a8',2.2,-5,8,7],fill:['#9a90c0','#4a3020',.95],rim:['#8fa4f0',1.8,4,6,-2],box:11,lvl:.8,env:.3,post:{ap:6,bloom:.36,expo:1.08}},
 gorki:{bg:'#b9b8c8',fog:.004,sun:['#e8ecff',2.4,-6,7,6],fill:['#b4c0ee','#7a6050',1.1],rim:['#ffd8a0',1.8,5,5,-3],box:12,lvl:.9,env:.35,post:{ap:6,bloom:.26}},
 hall:{bg:'#c9a47c',fog:.012,sun:['#ffe6c0',3.0,-5,9,8],fill:['#b8b4e8','#7a4a38',1.05],rim:['#ffcf98',2.4,5,7,-7],box:18,lvl:.88,post:{ap:6,bloom:.22}},
 field:{bg:'#e8b98c',fog:.009,sun:['#ffd09a',3.0,-6,5,6],fill:['#a8b0ee','#7a6448',1.05],rim:['#ffb470',3.2,5,4,-9],box:18,post:{ap:6,bloom:.28}},
 hunger:{bg:'#b4b9c4',fog:.012,sun:['#e0e8f4',2.0,-4,6,7],fill:['#a8b4d4','#5a4c48',1.0],rim:['#eef2ff',1.6,5,6,-8],box:14,lvl:.82,env:.35,post:{ap:6,bloom:.16,sat:.82}},
 night:{bg:'#1a2444',fog:.01,sun:['#9db4ff',1.7,-5,7,6],fill:['#4a5ac0','#241c38',.85],rim:['#a8bcff',2.2,3,7,-8],lvl:.62,env:.2,box:18,post:{ap:6,bloom:.5,expo:1.14}},
 flat:{bg:'#10162e',fog:.003,sun:['#8fa6ee',1.5,-6,7,6],fill:['#6470b8','#2a1c28',.9],rim:['#ffb060',1.4,0,4,-2],box:11,lvl:.64,env:.2,post:{ap:6,bloom:.45,expo:1.14}},
 canal:{bg:'#cdd2da',fog:.006,sun:['#fff2dc',3.2,-5,7,6],fill:['#aab8e8','#7a7064',1.15],rim:['#ffe6c0',2.0,6,5,-8],box:15,post:{ap:5,bloom:.18,sat:.5}},
 camp:{bg:'#9aa4b8',fog:.02,sun:['#e4ecff',2.2,-6,6,4],fill:['#9aaae0','#55525e',1.05],rim:['#ffd8b0',2.2,5,5,-9],box:20,lvl:.85,env:.3,post:{ap:6,bloom:.22,sat:.85}},
 war:{bg:'#c4805c',fog:.014,sun:['#ffb880',2.8,5,4,6],fill:['#8a90d0','#5a4448',1.1],rim:['#ff9a52',3.4,-4,4,-9],box:20,lvl:.9,post:{ap:6,bloom:.34,sat:.95}},
 graves:{bg:'#b8c0d0',fog:.022,sun:['#eef2fa',2.3,-5,7,5],fill:['#a9b8e0','#6a6470',1.15],rim:['#ffd8b8',2.0,5,6,-8],box:16,lvl:.92,post:{ap:6,bloom:.2,sat:.8}},
 dacha:{bg:'#1c1420',fog:.003,sun:['#c8b8ff',1.6,-6,8,7],fill:['#8a70a0','#3a2420',.9],rim:['#ffb060',2.0,6,5,0],box:11,lvl:.7,env:.25,post:{ap:6,bloom:.42,expo:1.12}}}
let lit=(p,at)=>light({...p,at:at||p.at||[0,0,0]})
let glow=(x,y,z,i,col='#ffb060')=>{key.color.set(col);key.position.set(x,y,z);key.intensity=i}

// ---------- shots ----------
// frame 0 and the closing call share this shot: p runs -2.5 .. 2.5 and the call ends where frame 0 starts
function hook(p){
 lit(L.square,[0,0,-10]);Z.square.visible=sky.parade.visible=true;Z.wave(p+3);Z.snowfall(p+3,0,4,-6,9)
 let z=-7.2+.95*p
 put(me,0,z,.02*sin(p*3),p>1.5?10:9,'walk',p*.9+.1,0);me.head.rotation.y+=.05*sin(p*2.2)
 for(let i=0;i<48;i++){let j=i%2?1:-1,col=floor(i/2)%3,row=floor(i/6);Z.march.set(i,j*(2.9+col*1.35),.05*abs(sin((p+3)*6.3+row)),-10.5-row*2.2+(p+2.5)*.5,0)}Z.march.done()
 for(let [n,x,dz] of [[0,-1.75,-1.7],[1,1.8,-2.5]]){put(sp[n],x,z+dz,-x*.2,3,'idle',(p+3)*.5+n*.3,0);reach(sp[n],0,-.12,.55+.05*sin(p*17+n),.62,1);reach(sp[n],1,.12,.55-.05*sin(p*17+n),.62,1);look(sp[n],-.2*(x>0?1:-1),.05)}
 view(.0,2.55-.04*p,6.6-.28*p,.06-.02*p,-.03,z+.1)}
const S=[
 d=>hook(d),
 // 1 Gori: the bottle
 d=>{lit(L.home,[0,0,-1]);Z.home.visible=true;glow(-3.2,2.8,-1.2,12);let hit=.9,up=d<hit?s((d-.15)/.5)*(1-s((d-hit+.12)/.12)):0,after=d>hit
  put(pa,-1.35,-.55,.85,5,'idle',d*.5);pa.body.rotation.x+=after?.22:-.1*up
  let bx=after?-2.3:mix(-.55,-.5,up),by=after?1.44:1.6+2.1*up,bz=after?-1.35:.25-.5*up;Z.bottle.visible=true;Z.bottle.position.set(bx,by,bz);Z.bottle.rotation.z=after?0:-.5*up;if(after)W(pa,1,-1.0,1.5,.1,1);else W(pa,1,bx,by+.55,bz,3);if(after)W(pa,0,-2.2,1.55,-.9,0);else reach(pa,0,-.7,.7,.2,0)
  put(kid,1.05,-.1,-.6,after?4:3,'idle',d*.5);if(after){kid.body.position.y-=.18*s((d-hit)*5);kid.body.rotation.x-=.14*s((d-hit)*5);reach(kid,0,-.3,.75,.55,0);reach(kid,1,.35,.85,.5,0)}
  let m=s((d-1.35)/.6);put(ma,mix(3.4,-.05,m),mix(-1.9,-1.55,m),mix(-1.2,-.4,m),m<1?3:9,d>1.35&&d<1.9?'walk':'idle',d*1.3);if(m>.3){reach(ma,0,-.85,.95,.35,0);reach(ma,1,.85,.95,.35,0)}
  view(-.05,2.25,7.2-.5*d,.1-.06*d,.05,-.5);if(d>hit&&d<hit+.3)shake(.05*(1-(d-hit)/.3),d)},
 // 2 seminary
 d=>{let two=d>=1.5;lit(L.cell,[0,0,-1]);Z.cell.visible=true;glow(2.1,1.7,1.5,6+.7*sin(d*17));
  let o=s((d-1.5)/.5);Z.door.rotation.y=-1.9*o
  if(!two){put(sem,.2,-.2,.12,d<.8?0:2,'idle',d*.4);bk.visible=true;bk.position.set(0,.62,.72);bk.rotation.set(-.55,0,0);reach(sem,0,-.42,.55,.66,3);reach(sem,1,.42,.55,.66,3);look(sem,.08*sin(d*5),.24);view(.25,2.35,4.3-.3*d,.12-.05*d,.04,-.2)}
  else{let q=d-1.5,h=s((q-.55)/.35);put(sem,.55,-.3,.35-.55*h,q<.5?4:8,'idle',d*.4);bk.visible=true;bk.position.set(0,mix(.62,.35,h),mix(.72,-.55,h));bk.rotation.set(mix(-.55,0,h),0,0);reach(sem,0,mix(-.42,-.22,h),mix(.55,.3,h),mix(.66,-.5,h),3);reach(sem,1,mix(.42,.22,h),mix(.55,.3,h),mix(.66,-.5,h),3);look(sem,-.5*s(q*4)*(1-h*.6),0)
   let m=s((q-.15)/.8);put(monk,-1.15,mix(-4.6,-2.2,m),.35,q<.8?7:5,m<1?'walk':'idle',q*1.2);reach(monk,1,.55,1.25,.6,3);view(-.15,2.4,7.4-.35*q,-.05,.07,-1.2)}},
 // 3 Tiflis: the coach
 d=>{lit(L.tiflis,[0,0,-4]);Z.tiflis.visible=sky.day.visible=true;let b=1.0,x=-9+7.6*min(d,b+.05);Z.coach.visible=d<b+.12;Z.coach.position.set(x,0,-6);Z.coach.rotation.y=PI/2;Z.coach.rij(x+9)
  Z.boom.position.set(-2,0,-6.5);Z.boom.toon(d-b);Z.bags.forEach((g,i)=>{let u=d-b;g.visible=u>0;let a=i*2.4,v=2+(i%3),y=max(0,1.6+(3+i%3)*u-7*u*u);g.position.set(-1.6+cos(a)*v*min(u,.8),y,-5.2+sin(a)*v*.6*min(u,.8)+i*.2);g.rotation.set(y>0?u*5+i:0,i,y>0?u*3:1.2)})
  Z.coins.visible=d>b;let o=new T.Object3D;for(let i=0;i<140;i++){let u=d-b-(i%9)*.03,r=n=>{let q=sin(i*12.9898+n*78.233)*43758.5453;return q-floor(q)},vx=(r(1)-.5)*7,vz=(r(2)-.2)*6,vy=3+6*r(3),g=11,h=(vy+Math.sqrt(vy*vy+2*g*1.8))/g,a=cl(u/h)*h;o.position.set(-1.4+vx*a,u<0?-5:max(.03,1.8+vy*a-g*a*a/2),-5+vz*a);o.rotation.set(u<h?u*9+i:0,i,u<h?u*7:0);o.updateMatrix();Z.coins.setMatrixAt(i,o.matrix)}Z.coins.instanceMatrix.needsUpdate=true
  for(let [r,x0,z0,dir,n] of [[pz[0],-2.8,-9,-1,0],[pz[1],1.6,-9.5,1,1],[pz[2],3.2,-7,1,2]]){let u=max(0,d-b-.1*n);put(r,x0+dir*u*3,z0,u>0?dir*1.4:-.3*dir,u>0?3:0,u>0?'run':'walk',u>0?u*1.9:d*.8+n*.3)}
  let two=d>=1.5;if(!two){put(koba,1.35,-.9,-.55,10,'idle',d*.4);reach(koba,1,.3,1.42,.72,3);look(koba,-.35*(1-s((d-1)*3))+.45*s((d-1.1)*4),.04);view(.0,2.6,9.0-.3*d,.0,.07,-3)}
  else{let q=d-1.5;put(koba,.15,-.6,.05,10,'idle',d*.4);reach(koba,1,mix(.25,.42,s(q*3)),mix(1.45,1.25,s(q*3)),.72,3);view(.05,2.55,4.6-.25*q,-.14+.06*q,.02,-.5)}
  if(d>b&&d<b+.45)shake(.09*(1-(d-b)/.45),d)},
 // 4 Siberia: a new name
 d=>{let two=d>=1;lit(L.siber,[0,0,-4]);Z.siber.visible=sky.night.visible=true;Z.snowfall(d,0,4,-3,9);glow(2.6,2.2,-5.6,14)
  if(!two){let z=-5.5+1.5*d;put(exi,-.5,z,.12,9,'walk',d*.95);exi.body.rotation.x+=.12;reach(exi,0,-.18,.62,.62,1);view(.2,2.6,9.2-.6*d,.18-.08*d,.05,-4.6)}
  else{let q=d-1,u=s(q*3.2);put(exi,0,-.5,0,q<.7?9:10,'idle',d*.4);pap.visible=true;pap.position.set(0,mix(.1,.66,u),.82);pap.rotation.set(-.1,0,.02*sin(d*4));reach(exi,0,-.72,mix(.1,.66,u),.8,3);reach(exi,1,.72,mix(.1,.66,u),.8,3);view(0,2.3,5.6-.4*q,.0,.03,0)}},
 // 5 the desk job
 d=>{lit(L.office,[0,0,-1]);Z.office.visible=true;Z.desk.visible=Z.stamp.visible=true;Z.sheet.visible=true;glow(-1.7,2.9,.4,9,'#ffc880');Z.winGlow.color.setRGB(.7,.9,1.4)
  let hits=[.45,.95,1.45,1.95],ph=0;for(let h of hits)if(d>h-.4&&d<h+.12)ph=d<h-.1?s((d-h+.4)/.3):1-s((d-h+.1)/.1)
  let sy=1.46+1.0*ph;Z.stamp.position.set(.25,sy,.2);sit(me,0,-1.15,0,d>1.6?10:9,0);me.body.position.y+=.12;W(me,1,.25,sy+.55,.2,3);W(me,0,-.55,1.55,-.05,0);look(me,0,d<1.6?.16:.02)
  Z.files.forEach((f,j)=>f.forEach((o,k)=>o.visible=k<2+d*(5+j)));view(0,2.35,6.3-.4*d,.22-.1*d,.13,-.4)},
 // 6 Lenin dictates / the sealed letter
 d=>{let two=d>=1.5;lit(L.gorki,[0,0,-1]);Z.gorki.visible=true;glow(2.4,2.8,-2,8)
  if(!two){Z.blanket.visible=true;sit(len,-.9,-1.15,.35,d%1.1<.6?7:6,.28);Z.blanket.position.set(-.74,.95,-.42);Z.blanket.scale.set(.92,.9,.9);Z.blanket.rotation.y=.35;let w=.06*sin(d*23);W(len,1,.15+w,2.45+w+.12*sin(d*5),-.2,2);reach(len,0,-.3,.2,.55,1);look(len,.3,-.06+.03*sin(d*9))
   put(lad,1.35,-.3,-.75,d>.9?3:7,'idle',d*.5);letterH.visible=true;letterH.position.set(-.05,.62,.68);letterH.rotation.set(-.7,0,0);reach(lad,0,-.35,.55,.66,3);reach(lad,1,.2+.1*sin(d*17),.7,.72,3);look(lad,0,.14);view(.2,2.3,6.6-.4*d,-.1+.06*d,.1,-.7)}
  else{let q=d-1.5;Z.envelope.visible=true;Z.envelope.position.set(0,2.25,1.6);Z.envelope.rotation.set(-.08,.18-.14*q,.03*sin(d*3));put(lad,0,.55,0,3,'idle',d*.4,0);lad.head.visible=false;W(lad,0,-.72,1.85,1.62,3);W(lad,1,.72,1.85,1.62,3);view(0,2.25,3.5-.65*q,0,.03,1.6)}},
 // 7 the letter is read
 d=>{let two=d>=1;lit(L.hall,[0,0,-4]);Z.hall.visible=true;
  if(!two){Z.lectern.visible=true;Z.lectern.position.set(0,0,-3);put(sp[0],0,-3.75,0,d<.6?0:4,'idle',d*.4);readP.visible=true;readP.position.set(0,1.0,.75);readP.rotation.set(-.25,0,.02*sin(d*25));reach(sp[0],0,-.45,.85,.72,3);reach(sp[0],1,.45,.85,.72,3);look(sp[0],0,.18)
   for(let i=0;i<56;i++){let r=floor(i/8),x=((i%8)-3.5)*2.1+(r%2)*.5;if(abs(x)<2.2)x+=x<0?-2.4:2.4;Z.deleg.set(i,x,0,-5.5-r*1.5,-x*.03)}Z.deleg.done();view(0,2.55,6.6-.5*d,.14-.06*d,.04,-3.4)}
  else{let q=d-1;sit(me,0,-1,0,q<.35?0:q<.8?4:3,0);Z.lectern.visible=false;for(let i=0;i<56;i++){let r=floor(i/8),x=((i%8)-3.5)*1.9+(r%2)*.5;Z.deleg.set(i,x,0,-3.6-r*1.6,-x*.1)}Z.deleg.done();look(me,.28*s((q-.5)*3)-.25*s((q-1.0)*3),0);reach(me,0,-.2,.3,.66,1);reach(me,1,.2,.3,.66,1);view(0,2.55,4.9-.55*q,0,.03,-1)}},
 // 8 kept quiet
 d=>{let two=d>=1.0;lit(L.hall,[0,0,-4]);Z.hall.visible=true
  if(!two){Z.drawer.visible=readP.visible=true;Z.drawer.position.set(0,1.9,0);let u=s((d-.1)/.6),c=s((d-.7)/.25);Z.drawer.position.z=-.9*c;Z.cabinet.visible=true;readP.visible=d<.82;Z.drawer.add(readP);readP.rotation.set(-PI/2,0,.1*(1-u));readP.position.set(0,mix(.9,.14,u),-.5);put(sp[1],0,-3.5,0,10,'idle',d*.4,-.15);W(sp[1],0,-.6,2.2,-1.5-.9*c,3);W(sp[1],1,.6,2.2,-1.5-.9*c,3);view(0,2.35,4.4-.3*d,.0,.34,-.5)}
  else{let q=d-1.0;for(let i=0;i<56;i++){let r=floor(i/8),x=((i%8)-3.5)*1.75+(r%2)*.45;Z.voters.set(i,x,.02*sin(d*6+i),-3.4-r*1.6,-x*.05)}Z.voters.done();put(me,0,-.3,0,q<.5?0:10,'idle',d*.4);reach(me,0,-.45,.28,.5,1);reach(me,1,.45,.28,.5,1);view(0,2.7,6.2-.5*q,.0,.11,-1.2)}},
 // 9 the farms
 d=>{lit(L.field,[0,0,-4]);Z.field.visible=sky.field.visible=true;let dr=max(0,d-1.0)
  Z.truck.position.set(3.6+dr*.8,0,-11-dr*2.2);Z.truck.rotation.y=PI*.82;Z.truck.rij(dr*2.4)
  Z.sacks.forEach((g,i)=>{g.visible=true;g.position.set(2.4+(i%4)*.75-.1*floor(i/4),floor(i/4)*.75,-5.4-.2*(i%3))})
  let x=.8+.42*d;Z.cow.visible=true;Z.cow.position.set(x-1.0,.06*abs(sin(d*8)),-2.3);Z.cow.rotation.y=PI/2-.55
  put(nk[0],x+1.35,-2.1,PI/2-.75,9,'walk',d*.9);W(nk[0],0,x+.5,1.9,-1.7,3)
  put(pz[1],-1.75,-1.5,.5,3,'idle',d*.5);reach(pz[1],0,-.2,1.0,.75,0);reach(pz[1],1,.45,1.05+.08*sin(d*11),.7,0);put(girl,-.45,-.5,.5,6,'idle',d*.5);reach(girl,1,.4,.95,.7,0)
  view(.1,2.35,10.2-.5*d,-.06+.06*d,.12,-1.8)},
 // 10 the famine
 d=>{let two=d>=2;lit(L.hunger,[0,0,-1]);Z.famine.visible=sky.grey.visible=true;Z.snowfall(d,0,4,-9,7);Z.snowfl.visible=true
  Z.grain.visible=true;let tx=-3.2+1.7*d;Z.grain.position.set(tx,0,-13);Z.grain.rotation.y=PI/2;Z.grain.rij(1.7*d)
  put(pz[1],-1.35,-.95,.28,6,'idle',d*.3);put(girl,1.0,-.65,-.25,6,'idle',d*.3+.4,.12);reach(pz[1],0,-.35,.42,.7,1);reach(pz[1],1,.35,.42,.7,1);reach(girl,0,-.3,.5,.72,1);reach(girl,1,.3,.5,.72,1)
  if(!two){let t=s((d-.7)*1.6);look(pz[1],-.55*t,.02);look(girl,0,.2-.2*t);view(0,2.6,7.8-.45*d,.0,.08,-1.2)}
  else{let q=d-2;look(girl,.04*sin(q*2),.22-.26*s((q-.8)*2));girl.face.draw(q>.9?6:7);view(.75,1.95,3.7-.35*q,-.1+.05*q,.12,-.4)}},
 // 11 the black car / the family listens
 d=>{let two=d>=1.5;
  if(!two){lit(L.night,[0,0,-6]);Z.street.visible=sky.night.visible=true;let k=s(d/1.0),x=mix(-11,-.6,1-(1-cl(d/1.0))**2);Z.car.position.set(x,0,-5.2);Z.car.rotation.y=PI/2;Z.car.rij(x+11);Z.car.lampen(1);Z.flats.forEach((h,i)=>h.licht(i==2?.1:.35*(1-s((d-.8-.1*i)*5))))
   glow(x+5.5,1.6,-4.4,26,'#ffe0a0');let q=max(0,d-1.0);if(q>0){put(nk[1],-.9,-3.6+-q*2.6,PI,9,'walk',q*1.3);put(nk[2],.9,-3.3-q*2.4,PI,9,'walk',q*1.3+.4)}view(-.2,4.5,18.5-1.0*d,.0,.07,-6)}
  else{let q=d-1.5;lit(L.flat,[0,0,-1]);Z.flat.visible=true;glow(-.2,.5,-2.5,10);
   put(pz[0],-1.5,-.5,.35,3,'idle',q*.3);put(pz[1],1.35,-.9,-.3,3,'idle',q*.3+.3);put(girl,.45,.2,-.1,4,'idle',q*.3+.6);toy.visible=true;toy.position.set(0,.55,.62);reach(girl,0,-.2,.5,.62,1);reach(girl,1,.2,.5,.62,1)
   let t=s((q-.25)*3);look(pz[0],2.3*t*0+.5*t,0);look(pz[1],-.5*t,0);look(girl,0,-.1*t);pz[0].face.draw(3);reach(pz[1],0,-.6,.72,.45,1);reach(pz[0],1,.5,.6,.5,1);case2.visible=true;case2.position.set(-2.6,.36,-1.7);case2.rotation.y=.3
   for(let j of [-1,1]){let b=Z.feet[j<0?0:1];b.visible=q>.75;b.position.set(j*.45+.15*sin(q*7+j)*(q<1.4?1:0),.05,-3.22)}
   view(-.1,2.2,7.3-.75*q,.04,.1,-.9);if(q>1.45&&q<1.9)shake(.012,d*3)}},
 // 12 the knock was for dad
 d=>{lit(L.flat,[0,0,-1]);Z.flat.visible=Z.outside.visible=true;Z.outside.traverse(o=>{if(o.isMesh)o.material.color.setRGB(.5,.36,.2)});glow(.6,5.2,-2.4,7,'#ffb868');let o=s(d/.45);Z.fdoor.rotation.y=-1.95*o
  put(nk[1],-.6,-3.7,.1,9,'idle',d*.3);put(nk[2],.95,-3.9,-.2,9,'idle',d*.3+.5)
  let w=s((d-.7)/1.6),x=mix(-2.0,.1,w),z=mix(-.5,-3.3,w),turn=s((d-1.5)*3)*(1-s((d-2.2)*4));put(pz[0],x,z,d<.6?.4:mix(PI*.85,.2,turn),6,d>.7&&d<2.3?'walk':'idle',d*.8);case1.visible=true;reach(pz[0],0,-.66,.2,.15,3)
  put(girl,1.1,.1,PI+.55,6,'idle',d*.3);girl.head.rotation.y+=.25;toy.visible=true;toy.position.set(-.55,.12,.3);reach(girl,0,-.6,.25,.3,1);reach(girl,1,.3,.55,.4,0)
  put(pz[1],2.45,-1.0,PI+.9,6,'idle',d*.3+.2);reach(pz[1],0,-.5,1.0,.5,0);view(.05,2.3,7.6-.45*d,.12-.06*d,.1,-1.4)},
 // 13 the lists
 d=>{lit(L.office,[0,0,-1]);Z.office.visible=true;Z.desk.visible=Z.sheet.visible=Z.pen.visible=true;glow(-1.7,2.9,.4,10,'#ffc070');Z.winGlow.color.setRGB(.16,.26,.8)
  let px=-.22+.45*((d*1.6)%1),pz_=-.15+.16*floor(d*1.6);Z.pen.position.set(px,1.47,.05+pz_);Z.pen.rotation.set(-.35,0,-.45+.1*sin(d*26))
  sit(me,0,-1.15,0,d<2?9:0,0);me.body.position.y+=.12;me.body.rotation.x+=.1;W(me,1,px+.2,1.85,.02+pz_,3);W(me,0,-.45,1.52,.15,0);look(me,0,.18-.22*s((d-2.2)*3));if(d>2.3)me.face.draw(0)
  Z.files.forEach((f,j)=>f.forEach((o,k)=>o.visible=k<9+d*(2+j)));let two=d>=1.5;if(!two)view(0,1.75,3.5-.2*d,.1,.52,-.1);else view(0,2.45,6.0-.35*(d-1.5),-.2+.06*d,.08,-.6)},
 // 14 the photo
 d=>{lit(L.canal,[0,0,-2]);Z.canal.visible=sky.grey.visible=true;let gone=d>=1.15
  put(me,gone?-.65:-.65,-1.6,.08,d<1.35?0:d<1.9?7:10,'idle',d*.3);if(!gone){put(chief,.85,-1.5,-.12,1,'idle',d*.3+.4);reach(chief,0,-.25,.45,.6,1);reach(chief,1,.25,.45,.6,1)}
  reach(me,0,-.45,.25,.45,1);reach(me,1,.45,.25,.45,1);let l=s((d-1.45)*3)*(1-s((d-2.05)*4));look(me,.55*l,0);view(.05,2.35,7.5-.25*d,0,.07,-1.5)},
 // 15 the camps
 d=>{lit(L.camp,[0,0,-6]);Z.camp.visible=sky.grey.visible=true;Z.snowfall(d+5,0,4,-4,10)
  for(let i=0;i<44;i++){let c=i%3,r=floor(i/3);Z.gang.set(i,(c-1)*2.7+(r%2?1.0:-.35),.03*abs(sin(d*5+i)),-1.8-r*4.2-c*.9+d*1.15,.04*sin(i))}Z.gang.done()
  put(nk[0],-3.2,-2.2,.75,9,'idle',d*.4);put(nk[1],3.3,-4.5,-.7,9,'idle',d*.4+.3);view(.0,2.5+.3*d,10.5+1.3*d,.14-.08*d,.2+.05*d,-3.8)},
 // 16 warnings
 d=>{lit(L.office,[0,0,-1]);Z.office.visible=true;Z.desk.visible=Z.calendar.visible=true;glow(-1.7,2.9,.4,9,'#ffc880');let hit=1.55,f=d>hit?exp(-(d-hit)*3.2):0
  Z.winGlow.color.setRGB(.16+3.6*f+(d>hit?.9:0),.26+1.4*f+(d>hit?.3:0),.8-(d>hit?.6:0));if(d>hit){fill.intensity+=1.6*f;glow(2.6,4.6,-3.2,9+40*f,'#ff7a30')}
  Z.files.forEach(f=>f.forEach((o,k)=>o.visible=k<5))
  put(me,0,-1.2,0,d<hit?10:4,'idle',d*.4);let t=d>hit?s((d-hit-.15)*4):0;look(me,-.8*t,-.08*t);me.body.rotation.y+=-.3*t
  let tos=[.25,.75,1.15];Z.telegrams.forEach((g,i)=>{if(i>2){g.visible=false;return}let u=d-tos[i];g.visible=true;if(u<0){g.position.set(.5,1.75+.03*i,.2);g.rotation.set(-1.45,0,i*.3)}else{let v=min(u,1.1);g.position.set(.5+(1.6+.4*i)*v,max(.05,2.1+2.2*v-4.2*v*v),.3+.7*v);g.rotation.set(-1.45+v*5,v*3,i)}})
  let k=tos.findIndex(x=>d>x-.22&&d<x+.08);if(d<hit){if(k>=0){let u=(d-tos[k]+.22)/.3;W(me,1,mix(.5,1.3,u),mix(1.85,2.9,u),mix(.1,.2,u),0)}else W(me,1,.6,1.75,.05,1);reach(me,0,-.45,.55,.6,1)}
  view(0,2.75,7.4-.45*d,.05,.06,-1.2);if(d>hit&&d<hit+.5)shake(.07*(1-(d-hit)/.5),d)},
 // 17 the war
 d=>{let two=d>=1.5;
  if(!two){lit(L.war,[0,0,-6]);Z.war.visible=sky.war.visible=true;Z.snowfall(d,0,4,-6,10)
   Z.tanks.forEach((g,i)=>{g.position.set(i?7:-6.5,0,-12-i*4+d*2.2);g.rotation.y=i?-.25:.3;g.rij(d*2.2);g.schot(d-(i?.95:.35))})
   for(let i=0;i<26;i++){let c=i%4,r=floor(i/4);Z.troops.set(i,(c-1.5)*1.7+.4*sin(i*3),.1*abs(sin(d*11+i)),-11-r*2.6+d*3.4+.8*sin(i*1.7),.05*sin(i*2))}Z.troops.done()
   Z.booms.forEach((b,i)=>{b.position.set([-7,8,1][i],0,[-17,-14,-26][i]);b.toon(d-[.1,.55,.8][i]+0)});view(0,3.0,11.5-.8*d,.1-.1*d,.14,-8);if(d>.15&&d<.5)shake(.06,d)}
  else{let q=d-1.5;lit(L.graves,[0,0,-6]);Z.graves.visible=sky.grey.visible=true;Z.snowfall(d,0,4,-6,10);put(pz[1],-.35,-4.6,.12,6,'idle',d*.3);pz[1].face.draw(6,q>.55?1:0);put(boy2,1.2,-4.3,-.3,6,'idle',d*.3+.4);capH.visible=true;reach(pz[1],0,-.2,.62,.68,3);reach(pz[1],1,.2,.62,.68,3);look(pz[1],0,.2);view(.15,2.5+.6*q,6.4+1.6*q,.05,.1+.08*q,-4.8)}},
 // 18 the fall
 d=>{lit(L.dacha,[0,0,-1]);Z.bedroom.visible=true;glow(2.7,2.7,-2.4,13)
  let t0=.45,cp=d-t0;Z.cup.visible=true
  if(d<t0){put(old,0,-.4,0,d<.15?0:4,'idle',d*.5);reach(old,1,.45,.75,.55,3);reach(old,0,-.2,.6,.45,1);old.body.rotation.z+=.25*s(d/t0);Z.cup.position.set(.5,1.85,.2);Z.cup.rotation.set(0,0,0)}
  else{fall(old,d-t0,{x:.5,z:-.3,y0:.95,up:.4,dir:[-.3,.1],spin:-1.45,yaw:1.57,mood:4,floorY:.6});if(d-t0>.5){old.face.draw(11,1);old.head.rotation.y+=-.9}let u=min(cp,.5);Z.cup.position.set(.5+1.6*u,max(.17,1.85+1.0*u-9*u*u),.2+.9*u);Z.cup.rotation.set(0,0,-min(1.6,cp*5))}
  view(-.3,1.9,7.8-.35*d,.04,.36,-.3);if(d>t0+.35&&d<t0+.6)shake(.04*(1-(d-t0-.35)/.25),d)},
 // 19 nobody knocks
 d=>{lit(L.dacha,[0,0,-2]);Z.dacha.visible=true;glow(3.2,3.0,-1.4,14);Z.hands[0].rotation.z=-d*2.4-1;Z.hands[1].rotation.z=-d*9
  put(gd[0],-1.25,-1.9,1.15,3,'idle',d*.3);put(gd[1],1.35,-1.5,-1.25,d<1?7:3,'idle',d*.3+.4)
  let u=s((d-.1)*3),b=s((d-.95)*2.6);W(gd[0],1,mix(-.3,-.55,0)+.12*b,mix(1.5,3.0,u)-1.5*b,mix(-2.3,-2.85,u)+.9*b,1);look(gd[0],.55*b,0);gd[0].root.rotation.y+=.35*b;reach(gd[1],0,-.2,.55,.55,1);reach(gd[1],1,.2,.55,.55,1);look(gd[1],.2*b,.05)
  view(.05,2.6,9.0-.5*d,-.05,.06,-2)},
 d=>hook(d-2.5)]
// starting time of every shot
const ST=[0,2.5,5.5,9,12,14.5,17,20,22.5,25,27.5,31.5,35,37.5,40.5,43,45.5,48,50.5,52,54]

// ---------- text ----------
let cv=document.createElement('canvas');cv.width=1080;cv.height=1920;let c=cv.getContext('2d');const DARK='#1C1A16',OR='#EE7A3E'
let font=(w,z)=>c.font=`${w} ${z}px Mont`,txt=(q,x,y,col,lw)=>{c.lineJoin='round';c.strokeStyle=DARK;c.lineWidth=lw;if(lw)c.strokeText(q,x,y);c.fillStyle=col;c.fillText(q,x,y)}
function hud(t,yt){
 let n=cards.findLastIndex(q=>q[0]<=t+1e-6),[t0,k,v,p,sub]=cards[n],f=Math.round((t-t0)*30),whole=n==0,a=whole?1:min(1,f/6),lift=whole?0:16*max(0,1-f/9)**2
 let e=s((t-54)/.45)
 if(t>=54){c.globalAlpha=mix(.45,1,e);c.fillStyle='rgba(16,10,26,.74)';c.fillRect(0,0,1080,1920);c.textAlign='center';let Ls=yt?[['His full story is in',68,'#fff',0],['HISTORA',178,OR,190],['Link in bio',74,'#fff',300]]:[['Comment',84,'#fff',0],['HISTORY',178,OR,176],['and I’ll send you',62,'#fff',292],['his full story',62,'#fff',370]]
  Ls.forEach(([q,z,col,y],i)=>{let k=s((t-54.1-i*.12)/.35);c.globalAlpha=k;c.letterSpacing='-2px';font(800,z*(i==1?1+.025*sin((t-54)*5):1));txt(q,540,810+y+22*(1-k),col,i==1?22:14)});c.globalAlpha=.85*e;c.letterSpacing='0px';font(700,30);txt('@gethistora',540,1340,'#fff',9);c.textAlign='left';c.globalAlpha=1;return}
 c.textBaseline='alphabetic';c.textAlign='left';c.globalAlpha=a;c.letterSpacing='3px';font(700,27);txt(k.toUpperCase(),76,236,'#fff',9)
 c.letterSpacing='-2px';let z=86;font(800,z);let w=c.measureText(v).width;if(w>640){z=floor(z*640/w);font(800,z)}txt(v,74,320+lift,'#fff',15)
 c.letterSpacing='0px';if(p){font(700,26);let w=c.measureText(p).width;c.fillStyle=OR;c.beginPath();c.roundRect(74,344,w+34,44,22);c.fill();c.fillStyle=DARK;c.fillText(p,91,375)}
 c.globalAlpha=.8;font(700,24);c.textAlign='right';txt('@gethistora',920,236,'#fff',8);c.textAlign='left'
 let lines=sub.split('|');c.letterSpacing='-1px';z=60;font(800,z)
 let sw=c.measureText(' ').width+1,Wd=l=>l.split(' ').reduce((q,x)=>q+c.measureText(x.replace('*','')).width+sw,-sw),mw=max(...lines.map(Wd));if(mw>880){z=floor(z*880/mw);font(800,z);sw=c.measureText(' ').width+1}
 let i=0;lines.forEach((l,j)=>{let x=512-Wd(l)/2,y=1385+j*z*1.22;for(let q of l.split(' ')){let o=q.includes('*');q=q.replace('*','');c.globalAlpha=whole?1:cl((f-1-i*2)/5);txt(q,x,y+(whole?0:12*(1-cl((f-1-i*2)/6))**2),o?OR:'#fff',13);x+=c.measureText(q).width+sw;i++}});c.globalAlpha=1;c.letterSpacing='0px'}
await new FontFace('Mont','url(Montserrat.ttf)',{weight:'100 900'}).load().then(f=>document.fonts.add(f))
for(let t of [Z.sigTex,Z.testament,Z.calTex])t.redraw()

function draw(t){
 for(let g of Z.sets)g.visible=false;for(let k in sky)sky[k].visible=false;for(let r of all){if(r.root.parent!==scene)scene.add(r.root);r.root.visible=false;r.head.visible=true;r.body.scale.setScalar(1);r.cloth.scale.setScalar(1);r.arm=0;for(let l of r.limbs)for(let k of ['thigh','shin','boot','knee'])l[k].visible=true}
 for(let o of vis)o.visible=false;Z.snowfl.visible=false
 for(let o of [Z.bottle,Z.stamp,Z.sheet,Z.pen,Z.desk,Z.calendar,Z.blanket,Z.envelope,Z.lectern,Z.drawer,Z.cabinet,Z.cow,Z.grain,Z.cup,Z.outside,...Z.feet])o.visible=false
 Z.telegrams.forEach(g=>g.visible=false);Z.fdoor.rotation.y=0;Z.door.rotation.y=0;scene.add(readP);sp[0].body.add(readP)
 let n=t>=54?20:ST.findLastIndex(q=>q<=t+1e-6);burn(t);S[n](t-(t>=54?54:ST[n]));for(let k in sky)sky[k].position.copy(cam.position)
 render(Object.values(sky).find(q=>q.visible));c.globalAlpha=1;c.drawImage(R.domElement,0,0)
 let g=c.createLinearGradient(0,0,0,470);g.addColorStop(0,'#140c2a66');g.addColorStop(1,'#140c2a00');c.fillStyle=g;c.fillRect(0,0,1080,470)
 let b=c.createLinearGradient(0,1240,0,1560);b.addColorStop(0,'#140c2a00');b.addColorStop(.5,'#140c2a44');b.addColorStop(1,'#140c2a00');c.fillStyle=b;c.fillRect(0,1240,1080,320)
 // the canal shot is a photograph: white print border, a flash when it is taken
 if(n==14){let d=t-ST[n];c.strokeStyle='#f1ead8';c.lineWidth=26;c.strokeRect(36,450,1008,800);if(d>.5&&d<.75){c.fillStyle=`rgba(255,255,255,${1-(d-.5)/.25})`;c.fillRect(0,0,1080,1920)}if(d>=1.15&&d<1.32){c.fillStyle=`rgba(255,250,235,${.8*(1-(d-1.15)/.17)})`;c.fillRect(36,450,1008,800)}}
 return n}
window.frame=(i,arg)=>{
 if(i==9999){draw(.6);for(let o of [me,...sp])o.root.visible=false;for(let k of ['thigh','shin'])0;let z=-6;put(me,0,z,0,9,'idle',.3);me.head.rotation.x=.04;view(0,3.15,6.2,.0,-.09,z);Z.snowfall(2.2,0,4,-5,8);render(sky.parade);c.drawImage(R.domElement,0,0)
  let g=c.createLinearGradient(0,150,0,800);g.addColorStop(0,'#140c2abb');g.addColorStop(1,'#140c2a00');c.fillStyle=g;c.fillRect(0,0,1080,800)
  c.textAlign='center';c.textBaseline='alphabetic';for(let [q,y,col,z] of [['WHAT IF YOU WERE',440,'#fff',104],['STALIN?',660,OR,230]]){c.font=`900 ${z}px Mont`;c.shadowColor='#0008';c.shadowBlur=16;c.shadowOffsetY=9;c.lineJoin='round';c.lineWidth=26;c.strokeStyle=DARK;c.strokeText(q,540,y,940);c.shadowColor='transparent';c.fillStyle=col;c.fillText(q,540,y,940)}
  return cv.toDataURL('image/png')}
 draw(i/30);if(arg!='clean')hud(i/30,arg=='yt');return cv.toDataURL('image/jpeg',.96)}
