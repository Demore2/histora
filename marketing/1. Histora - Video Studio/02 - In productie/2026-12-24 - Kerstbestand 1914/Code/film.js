// What if you were a soldier in 1914? 56,5 s, 1695 frames. frame(i) draws one finished frame, text included.
import {T,scene,cam,R,light,shot,actor,put,reach,step,fall,burn,burst,puffs,E,B,C,group,join,rod,ink,gold,std,sun,fill,rim,key,V,sin,cos,PI,max,min,abs,floor,exp,hypot,sign,cl,s,mix,rand,setPost,render} from './lib.js'
import * as K from './costumes.js'
import {front,h,back,brit,FL,ST,bilge,shelfB,lamp,frost,mist,fogRoll,xmas,dots,graves,football,looseCap,crate,sign as board,sheetFlag,dirt,smoke,breathP,snowP,flash,rifle,rat,crowdT,crowdG,lineT,lineG,london,cheer,column,sky,sets} from './sets.js'
export const cards=[
 [0,'no man’s land','no rifle','25 December 1914','What if you were|a *soldier in *1914?'],
 [2.5,'age','19','London, August 1914','“you’ll be home|by *Christmas”'],
 [5.5,'by December','a wet ditch','Belgium','mud, cold water|and *rats'],
 [8,'the enemy','~100 yards','away','you lift your *head'],
 [10.5,'24 December','the guns stop','Christmas Eve','and then you see|*lights'],
 [14,'across the wire','a song','“Stille Nacht”','you *know|that tune'],
 [17,'your side','sings back','in English','same song,|other *trench'],
 [19.5,'Christmas morning','empty hands','25 December','a German|*climbs out'],
 [21.5,'your rifle','is loaded','25 December','nobody *shoots'],
 [23,'you leave','your rifle','behind','and climb out *too'],
 [26,'halfway','you meet','no man’s land','for one day,|no *war'],
 [29.5,'first','the dead','there is time now','you bury them|*together'],
 [32.5,'then','you swap','hats and buttons','he gets your|mum’s *scarf'],
 [35.5,'one soldier','opens a shop','cut and shave','the enemy|gets a *haircut'],
 [38,'someone','finds a ball','Christmas Day','no teams,|no *score'],
 [43,'then','it gets dark','Christmas night','he walks back.|so do *you'],
 [45.5,'next morning','3 shots','into the air','both sides *salute.|the war is back on'],
 [49,'your orders','shoot','26 December','but you know|that *scarf'],
 [52,'home by Christmas?','3 more','1915, 1916, 1917','the war lasts|until *1918']]
const END=56.5
let view=(x,y,h,a=0,el=0,z=0,roll=0)=>{let D=h/.7677;shot(x+D*sin(a)*cos(el),y+D*sin(el),z+D*cos(a)*cos(el),x,y,z,42,roll)}

// ---------- cast ----------
let me=actor({...K.tommy(5,false)}),fr=actor({...K.german(0,false)}),mum=actor(K.mother,.93),off=actor(K.officer),goff=actor(K.gofficer)
let men=[0,1,2,3,4].map(n=>actor(K.tommy(n))),ger=[1,2,3,4,5].map(n=>actor(K.german(n)))
let shade=o=>{o.traverse(q=>{if(q.isMesh)q.castShadow=true});return o}
me.cap=shade(K.cap(me.head));me.fz=shade(K.field(me.head));me.scarf=shade(K.scarf(me.body));fr.fz=shade(K.field(fr.head));fr.cap=shade(K.cap(fr.head));fr.scarf=shade(K.scarf(fr.body));fr.helm=shade(K.spiked(fr.head))
let apron=group(men[0].body);{let m=0xf2ede0;B(apron,m,0,.32,.43,.56,.8,.05,.04);B(apron,m,0,-.2,.5,.66,.5,.05,.04)}shade(apron)
let bib=group(fr.body);bib.visible=false
let bibG=ger.map(r=>{let g=group(r.body);C(g,0xf4f0e6,0,.58,.03,.44,.74,.62,.95,.05);g.visible=false;return shade(g)})
let guns=[me,...men].map(r=>{let g=rifle(r.body);g.visible=false;r.gun=g;return g});ger.forEach(r=>{r.gun=rifle(r.body);r.gun.visible=false});let prop=rifle(front),prop2=rifle(front)
let R1=rat(front),R2=rat(front);R1.scale.setScalar(1.25)
let flagA=sheetFlag(['MERRY','CHRISTMAS']),flagB=sheetFlag(['THANK YOU'])
let pistol=group(off.limbs[1].palm);{B(pistol,0x2c2e36,0,.1,.0,.1,.24,.12,.06);B(pistol,0x3c4048,0,.27,.02,.08,.3,.09,.06)}shade(pistol)
let scis=group(men[0].limbs[1].palm);{for(let j of [-1,1]){let m=B(scis,0xcfd6df,j*.05,.28,.02,.045,.5,.03,.1);m.rotation.z=j*.16;m.name='b';let t=new T.Mesh(new T.TorusGeometry(.075,.022,8,18),new T.MeshStandardMaterial({color:0xcfd6df,metalness:.7,roughness:.3}));t.position.set(j*.08,-.03,.02);scis.add(t)}}
let clip=group(me.limbs[1].palm);{for(let j of [-1,1]){let m=B(clip,0x3c4048,j*.045,-.1,.02,.05,.34,.05,.08);m.rotation.z=-j*.16;let q=B(clip,0x8f2f2a,j*.03,.16,.02,.05,.2,.05,.08);q.rotation.z=j*.12}}
let button=group(front);C(button,0xe6b460,0,0,0,.1,.1,.04).rotation.x=PI/2;C(button,0xc98a45,0,0,.02,.06,.06,.03).rotation.x=PI/2
let hairs=Array.from({length:26},()=>{let o=B(front,0x8a5a2c,0,0,0,.09,.02,.02);o.userData.p=[rand(),rand(),rand()];return o})
let spade=group(men[2].body);{let a=C(spade,0x9a724a,0,0,0,.04,.04,1.7,1,.2);B(spade,0x8a8f9a,0,-1.0,0,.34,.42,.05,.05)}
let biscuit=group(me.limbs[1].palm);B(biscuit,0xd9a95f,0,.12,.03,.3,.3,.06,.06);for(let i=0;i<9;i++)E(biscuit,0x8a5f2c,(i%3-1)*.08,.12+(floor(i/3)-1)*.08,.065,.012)
let sight=group(cam);scene.add(cam)
{let m=new T.MeshBasicMaterial({color:0x17151c}),g=new T.MeshStandardMaterial({color:0x2a2c34,roughness:.5});let r=new T.Mesh(new T.TorusGeometry(.0,.0,4,4),m);let post=B(sight,m,0,-.115,-1.5,.014,.1,.02);B(sight,g,0,-.19,-1.5,.06,.07,.1);for(let j of [-1,1]){let q=B(sight,g,j*.05,-.125,-1.5,.012,.13,.06);q.rotation.z=-j*.3}{let b=C(sight,g,0,-.245,-1.0,.022,.036,1.1);b.rotation.x=PI/2-.03;B(sight,0x7a4a2a,0,-.40,-1.0,.085,.22,.9)}}
// weather: rain streaks and snow
let rainG=new T.BufferGeometry,RN=420,rp=new Float32Array(RN*6);rainG.setAttribute('position',new T.BufferAttribute(rp,3));let rain=new T.LineSegments(rainG,new T.LineBasicMaterial({color:0xdfe8ee,transparent:true,opacity:.42}));rain.frustumCulled=false;scene.add(rain);let RS=Array.from({length:RN},()=>[rand(),rand(),rand()])
let pour=t=>{rain.visible=true;RS.forEach(([a,b,c],i)=>{let x=(a-.5)*11,y=5.5-((b+t*1.5)%1)*10,z=-4+c*9;rp.set([cam.position.x+x,y-1,z,cam.position.x+x+.05,y-.45,z],i*6)});rainG.attributes.position.needsUpdate=true}
let fl=group(scene),flakes=Array.from({length:380},()=>{let o=E(fl,new T.MeshBasicMaterial({color:0xf4f8ff,transparent:true,opacity:.9}),0,0,0,.012+rand()**3*.032);o.userData.p=[rand(),rand(),rand(),rand()];return o})
let snowfall=(t,x,y,z,w=8)=>{fl.visible=true;flakes.forEach(o=>{let [a,b,c,d]=o.userData.p;o.position.set(x+w*(((a+t*.02*(.5+d))%1)*2-1),y+w*1.1*(1-2*((b+t*(.05+.05*c))%1)),z+w*(c*2-1)+.2*sin(t*2+d*9))})}
let W=(r,i,x,y,z,mode=1)=>{r.body.updateWorldMatrix(true,false);let p=r.body.worldToLocal(V(x,y,z));reach(r,i,p.x,p.y,p.z,mode)}
let bn=0,breath=(r,t,ph=0,rate=.62,k=1)=>{r.head.updateWorldMatrix(true,false);let p=r.head.localToWorld(V(0,-.62,1.2)),f=r.head.localToWorld(V(0,-.6,2.3)).sub(p);for(let i=0;i<3;i++){let o=breathP[(bn++)%breathP.length],u=((t*rate+ph)%1)*1.5-i*.09;o.visible=u>0&&u<1;if(!o.visible)continue;o.position.set(p.x+f.x*u*.9,p.y+f.y*u*.6+.35*u*u+i*.05,p.z+f.z*u*.9);o.scale.setScalar((.18+.75*u)*k);o.material.opacity=(r.face.sing!=1?.2:.4)*(1-u)**1.3*s(u*(r.face.sing!=1?1.6:4))}}
let hands=(r,y=1.02,q=0)=>{reach(r,0,-.98,y+.04*sin(q),.34,0);reach(r,1,.98,y+.04*cos(q*1.1),.34,0)}
let aim=(r,t=0,up=0)=>{r.gun.visible=true;r.gun.position.set(.3,.98+up,.95);r.gun.rotation.set(-.02+up*.1,-.06,0);reach(r,1,.42,.84+up,.62,3);reach(r,0,.16,.86+up,.8,3);r.head.rotation.z-=.1}
let G=(x,z)=>h(x,z)+.02

// ---------- lighting presets ----------
const L={
 london:{bg:'#ecdcc4',fog:.0045,sun:['#ffe9c2',3.7,-5,8,5],fill:['#b4c4ff','#93745c',1.1],rim:['#ffdca4',1.8,6,6,-8],box:22,at:[0,0,-6],post:{ap:7,bloom:.2}},
 rain:{bg:'#8d9498',fog:.013,sun:['#dfe8ee',1.9,-4,9,5],fill:['#a9bccc','#5b4a3c',1.15],rim:['#dfeaf2',1.9,4,7,-8],lvl:.86,env:.4,box:13,post:{ap:7,bloom:.18,sat:1.12}},
 night:{bg:'#1a2748',fog:.0075,sun:['#9db4ff',1.7,-3,7,-7],fill:['#4a5ad0','#2a2048',.75],rim:['#a8bcff',2.2,-3,7,-9],lvl:.6,env:.2,box:16,post:{ap:7,bloom:.5,expo:1.14}},
 nightB:{bg:'#1a2748',fog:.0075,sun:['#9db4ff',1.5,4,8,8],fill:['#4a5ad0','#2a2048',.75],rim:['#a8bcff',2.2,3,7,9],lvl:.6,env:.2,box:16,post:{ap:7,bloom:.5,expo:1.14}},
 dawn:{bg:'#f2d8c6',fog:.013,sun:['#ffd6a0',2.9,-6,3.4,-5],fill:['#b4c2ff','#a08a94',1.25],rim:['#ffc88a',3.4,-3,4,9],box:15,post:{ap:7,bloom:.28,ray:.34,rayCol:'#ffcf96'}},
 dawnN:{bg:'#eedccf',fog:.012,sun:['#ffe0b0',3.0,-6,5,5],fill:['#b4c2ff','#a08a94',1.2],rim:['#ffd49c',2.8,5,4,-9],box:18,post:{ap:7,bloom:.24}},
 day:{bg:'#dde4ec',fog:.0085,sun:['#fff0d2',3.5,-6,6,5],fill:['#a9beff','#8a7c78',1.1],rim:['#ffe6bc',2.0,6,5,-8],box:17,post:{ap:6,bloom:.18}},
 grey:{bg:'#c3c9d2',fog:.013,sun:['#eef2fa',2.3,-5,8,5],fill:['#a9b8dc','#7a6e6c',1.2],rim:['#f2f4ff',1.9,5,6,-8],box:15,lvl:.92,post:{ap:7,bloom:.18,sat:1.05}},
 dusk:{bg:'#f0a07a',fog:.0085,sun:['#ffbf8a',2.3,-6,4,4],fill:['#94a0ff','#6a5a80',1.0],rim:['#ff9a52',3.6,3,3,-9],lvl:.9,box:16,post:{ap:7,bloom:.34,ray:.5,rayCol:'#ff9850'}}}
let lit=(p,at)=>light({...p,at:at||p.at||[0,0,0]})
let all=[me,fr,mum,off,goff,...men,...ger]
let lines=(tz=-2.05,on=true,gy=-1.5)=>{lineT.ms.concat(lineG.ms).forEach(m=>m.visible=on);for(let i=0;i<30;i++){lineT.set(i,(i-14.5)*1.95+(i%3)*.3+(abs((i-14.5)*1.95+(i%3)*.3)<2.4?60:0),ST-.25+(i%4)*.12,-.35,PI,1);lineG.set(i,(i-14.5)*1.6+(i%3)*.25,gy+(i%4)*.12,-43.5,0,1)}lineT.done();lineG.done()}
let shake=(k,t)=>{cam.position.x+=k*sin(t*61);cam.position.y+=k*.8*sin(t*47+1)}

// frame 0 and the closing call share this shot: p runs -2.5 .. 2.5 and the call ends where frame 0 starts
function hook(p){
 lit(L.dawn,[0,0,-19]);frost(true);front.visible=back.visible=sky.dawn.visible=true;fogRoll(p+4,.2);lines(0)
 let z=-17.4-.62*(p+2.5),u=(p+2.5)*.52;me.scarf.visible=me.cap.visible=true
 put(me,0,z,PI,p<.9?3:7,'walk',u,G(0,z));hands(me,.98,p*5);me.head.rotation.y+=.16*sin(p*1.9);breath(me,p+5,.2,.7)
 // two spiked helmets and rifles close to the lens
 for(let [r,x,k] of [[ger[0],-1.62,0],[ger[2],1.66,1]]){put(r,x,-27.2-k*.3,-x*.07,5,'idle',p*.4+k*.4,-1.15);aim(r);r.head.rotation.y=k?.12:-.14}
 let c=mix(0,1,(p+2.5)/5);shot(.25-.4*c,2.35,-32.6+.35*c,0,2.35,z,31)}
const S=[
 d=>hook(d),
 d=>{lit(L.london);london.visible=sky.london.visible=true;let two=d>=1.7
  for(let i=0;i<120;i++){let j=i%2?1:-1,row=floor(i/2)%3,x=j*(6.3+row*1.15),z=2.5-floor(i/6)*1.75-(row%2)*.8;cheer.set(i,x,.24+.25*abs(sin(d*7+i*1.7)),z,-j*(.9-.35*sin(i)),i%5>2?.96:1)}cheer.done()
  london.userData.flags.forEach((f,i)=>{let a=f.geometry.attributes.position;for(let k=0;k<a.count;k++)a.setZ(k,.14*sin(a.getX(k)*2.6-d*7+i)*(1.15+a.getX(k)*(i%2?-1:1))/1.4);a.needsUpdate=true;f.geometry.computeVertexNormals()})
  if(!two){for(let i=0;i<60;i++)column.set(i,-.3+(i%4-1.5)*1.75,.05*abs(sin(d*7+i)),-6-floor(i/4)*2.0+d*1.3,0);column.done()
   put(mum,1.18,.1,-.95,6,'idle',d*.5);put(me,-1.12,0,.72,1,'idle',d*.6);me.cap.visible=true;me.scarf.visible=d>.35;let k=s((d-.1)*3),p=.05*sin(d*13)*(1-s((d-1)*3))
   W(mum,0,mix(.3,-.62,k),mix(1.5,1.62+p,k),mix(.8,.62,k),1);W(mum,1,mix(.9,-.35,k),mix(1.5,1.56-p,k),mix(.9,.72,k),1);mum.head.rotation.x+=.05;me.head.rotation.x+=.05
   view(0,2.35,7.6-.4*d,-.1+.06*d,.03,.2)}
  else{let q=d-1.7;for(let i=0;i<60;i++)column.set(i,(i%4-1.5)*2.1+(floor(i/4)%2)*.25,.05*abs(sin(d*8+i)),-3.6-floor(i/4)*2.2+q*1.5,0);column.done()
   put(me,0,-.9+q*1.5,.03,1,'walk',q*1.1+.1);me.scarf.visible=true;me.cap.visible=true;reach(me,1,.98,1.15+.12*sin(q*12),.3,0);me.head.rotation.y+=.2*sin(q*4)
   put(men[0],-2.05,-1.7+q*1.5,.05,2,'walk',q*1.1+.4);put(men[1],2.05,-1.5+q*1.5,-.05,1,'walk',q*1.1+.7)
   view(0,2.55,9.2-.9*q,.1-.1*q,-.02,.4)}},
 d=>{lit(L.rain,[0,-1.5,0]);frost(false);front.visible=brit.visible=bilge.visible=sky.rain.visible=true;bilge.position.y=FL+.6+.02*sin(d*3);shelfB.visible=true
  put(me,-.35,.55,.12,d<1.05?6:(d<1.9?7:5),'idle',d*.6,FL+.1);me.cap.visible=me.scarf.visible=true;biscuit.visible=d<1.62
  let sh=.03*sin(d*40);reach(me,1,.55+sh,.5,.55,3);reach(me,0,-.36+sh,.3,.5,1);me.head.rotation.z=.05*sin(d*2)
  // the rat comes along the shelf, over his cap, and takes the biscuit
  let hx=me.root.position.x,top=FL+.1+.951+1.73,k1=s(d/.75),k2=cl((d-.75)/.4),k3=s((d-1.45)/.35)
  R1.visible=true;let run=(d<.75||d>1.4)?1:0;R1.legs.forEach((o,i)=>o.position.y=.03+.05*run*max(0,sin(d*40+i*2)));R1.tail.rotation.y=.3*sin(d*14)
  if(d<.75){R1.position.set(mix(3.6,1.35,k1),-.95,-.86);R1.rotation.set(0,-PI/2,0)}else if(k2<1){R1.position.set(mix(1.35,hx+.1,k2),mix(-.95,top+1.17,k2)+1.1*k2*(1-k2)*2,mix(-.86,.55,k2));R1.rotation.set(-.4*(1-2*k2),mix(-PI/2,.5,k2),0)}else{R1.position.set(hx+.1,top+1.15,.55+.05);R1.rotation.set(.1*sin(d*30),mix(.5,.15,k3),0)}
  if(k2>.8&&d<1.45)me.head.rotation.x-=.16;if(d>1.15)me.face.draw(d<1.9?7:5,0,0);if(d>1.6){R1.position.y=top+1.15;let b=.02*sin(d*50);R1.rotation.x=.12+b;looseB.visible=true;looseB.position.set(hx+.17,top+1.4+b,1.12)}
  if(d>1.35&&d<1.62)reach(me,1,.86,mix(.5,1.25,s((d-1.35)*4)),.5,3)
  put(men[3],-2.55,-.1,.45,6,'idle',d*.4+.3,FL+.1);men[3].face.draw(6,1);men[3].head.rotation.x+=.28;men[3].head.rotation.z=-.16;put(men[1],2.9,.15,-.45,8,'idle',d*.5,FL+.1);breath(me,d,.1);breath(men[3],d,.5)
  view(-.05,-.75,8.0-.35*d,-.06+.05*d,.06,.4);pour(d)},
 d=>{lit(L.rain,[0,0,-2]);frost(false);front.visible=back.visible=sky.rain.visible=true;lines(0,false)
  let hit=1.02,a=s((d-.05)*1.7),k=d-hit,dn=k>0?s(k*5):0,pk=k>0?s((d-1.55)*3):0,y=mix(-3.4,ST,a)-1.75*dn+1.72*pk
  put(me,0,-.62,PI,d<.8?9:k<0?0:(pk>.1?3:4),'idle',.2,y);me.scarf.visible=true;me.cap.visible=k<0;reach(me,0,-.62,.72,.45,0);reach(me,1,.62,.72,.45,0);if(pk>.1)me.face.draw(3,0,.09*sin(d*8))
  if(k>0){looseCap.visible=true;let q=min(k,1.25);looseCap.position.set(-.25*q-.02,ST+2.65-.1+3.7*q-4.4*q*q,-.6+.9*q);looseCap.rotation.set(-5.2*q,1.5*q,2.2*q)}
  put(men[2],-2.35,-.5,PI-.15,3,'idle',.3,ST-.5-.9*dn);put(men[4],2.45,-.5,PI+.2,7,'idle',.5,ST-.62-.9*dn)
  burst(dirt,k,.45,.75,-1.9,{size:.75,spread:1.5,rise:1.7,life:.75,op:.95});breath(me,d+.3,.2,.6,k<0?1:0)
  view(0,1.35,6.6-.35*min(d,hit),PI+.12-.06*d,.03,-.9);if(k>0&&k<.3)shake(.06*(1-k/.3),d);pour(d+3)},
 d=>{let two=d>=2;lit(two?L.nightB:L.night,[0,0,-2]);frost(true);front.visible=true;lines(0,false);fogRoll(d,.07);xmas.forEach((g,i)=>g.visible=d>.25+[5,3,7,1,8,4,9,2,6,0,10].indexOf(i)*.14||two)
  if(!two){brit.visible=sky.moon.visible=true;dots.forEach(o=>o.scale.setScalar(.062+.014*sin(d*14+o.position.x*40)));lamp.visible=false
   put(me,-.95,-.5,PI+.05,0,'idle',d*.5,ST+.1);me.scarf.visible=me.cap.visible=true;put(men[2],1.75,-.45,PI-.1,0,'idle',d*.5+.3,ST-.1);put(men[4],-3.0,-.4,PI+.1,0,'idle',d*.5+.6,ST-.2);me.head.rotation.y+=.12*sin(d*2)
   xmas.forEach(g=>g.scale.setScalar(1.75));shot(.45-.1*d,3.3+.05*d,11.5-1.3*d,.25,2.6,-14,21)}
  else{let q=d-2;back.visible=sky.moonB.visible=true;key.color.set('#ffb060');key.position.set(.6,1.5,-7);key.intensity=16*(1+.08*sin(d*19))
   put(me,0,-.62,PI,q<.55?0:7,'idle',d*.5,ST+.1);me.scarf.visible=me.cap.visible=true;me.head.rotation.y+=.22*sin(q*2.2);put(men[2],-2.2,-.5,PI-.2,q<.8?3:0,'idle',d*.5+.3,ST-.05);put(men[4],2.2,-.5,PI+.2,0,'idle',d*.5+.6,ST-.1);if(q>.75){me.head.rotation.y-=.42*s((q-.75)*4);men[2].head.rotation.y+=.5*s((q-.9)*4)}
   breath(me,d,.1);breath(men[2],d,.5);breath(men[4],d,.8);view(0,1.4,6.3-.4*q,PI-.1+.05*q,.02,-.9)}},
 d=>{lit(L.night,[0,0,-41]);frost(true);front.visible=sky.moon.visible=true;fogRoll(d,.06);dots.forEach(o=>o.scale.setScalar(.026+.006*sin(d*14+o.position.x*40)));key.color.set('#ffb060');key.position.set(0,1.9,-38.6);key.intensity=13*(1+.07*sin(d*17));lineT.ms.concat(lineG.ms).forEach(m=>m.visible=false);xmas.forEach((g,i)=>{g.visible=true})
  let P=[[fr,0,-43.5,-.95],[ger[0],-2.45,-43.7,-1.05],[ger[2],2.5,-43.6,-1.0],[ger[1],-4.7,-43.9,-1.2],[ger[3],4.8,-43.9,-1.15]];P.forEach(([r,x,z,y],i)=>{put(r,x,z,-x*.09,13,'idle',d*.45+i*.2,y);r.face.sing=.45+.75*abs(sin(d*4.2+i*.25));r.head.rotation.z=.085*sin(d*3.14+.1*i);r.head.rotation.x-=.09;breath(r,d,i*.2,.8,.8)});fr.fz.visible=true;reach(fr,0,-.34,.36,.55,1);reach(fr,1,.34,.36,.55,1);xmas[5].visible=xmas[4].visible=xmas[6].visible=false
  if(d<1.6)view(0,1.35,9.4-.9*d,.14-.06*d,.0,-42.5);else view(-.1,1.7,6.3-.35*(d-1.6),-.16+.06*(d-1.6),.02,-42.5)},
 d=>{lit(L.night,[0,-1.5,0]);frost(true);front.visible=brit.visible=sky.moon.visible=true;lamp.visible=true;lines(0,false);xmas.forEach(g=>g.visible=true);dots.forEach(o=>o.scale.setScalar(.08));key.color.set('#ffb060');key.position.set(-1.5,-.3,2.6);key.intensity=15*(1+.06*sin(d*15))
  let P=[[me,0,.85,FL+.12],[men[0],-2.05,.1,FL+.15],[men[3],2.1,.15,FL+.15],[men[2],-1.15,-.78,ST-.35],[men[1],1.2,-.8,ST-.3]];P.forEach(([r,x,z,y],i)=>{put(r,x,z,-x*.12,13,'idle',d*.45+i*.17,y);r.face.sing=.45+.75*abs(sin(d*4.2+i*.2));r.head.rotation.z=-.09*sin(d*3.14);r.head.rotation.x-=.07;breath(r,d,i*.23,.8,.8)});me.scarf.visible=me.cap.visible=true
  reach(me,1,.72,.8+.3*sin(d*6.28),.45,0);reach(me,0,-.72,.8+.3*sin(d*6.28),.45,0);view(0,-.3,8.4-.45*d,.1-.07*d,.03,.2)},
 d=>{lit(L.dawnN,[0,0,-38]);frost(true);front.visible=sky.dawnN.visible=true;fogRoll(d,.24);lines(0);for(let i=0;i<30;i++)if(abs((i-14.5)*1.6+(i%3)*.25)<2.2)lineG.set(i,0,-50,0);lineG.done()
  let a=s(d/.75),z=mix(-43.4,-41.5,s((d-.2)/.75)),w=max(0,d-.9);z+=w*.95;let y=mix(-1.6,.62,a);if(z>-41.4)y=mix(.62,G(0,z),s((z+41.4)/.9));put(fr,0,z,0,3,d>.8?'walk':'idle',d*.62,y);fr.fz.visible=true;hands(fr,mix(.6,1.02,a),d*5);breath(fr,d,.1)
  view(0,2.35,9.2-.7*d,.12-.08*d,-.0,-41.2)},
 d=>{lit(L.dawn,[0,0,-2]);frost(true);front.visible=back.visible=sky.dawn.visible=true;fogRoll(d,.14);lines(0,false);let k=s((d-.55)*2.2)
  put(me,0,-.62,PI,d<.55?9:0,'idle',d*.5,ST+.12);me.scarf.visible=me.cap.visible=true;aim(me,d,-.42*k*0);me.gun.rotation.x+=.45*k;me.gun.position.y-=.25*k;me.head.rotation.z+=.1*k;put(men[2],-2.25,-.55,PI-.05,9,'idle',d*.5+.2,ST);aim(men[2]);put(men[3],2.25,-.55,PI+.05,9,'idle',d*.5+.6,ST-.05);aim(men[3]);men[2].head.rotation.y+=.55*s((d-.8)*4);men[3].head.rotation.y-=.55*s((d-.95)*4)
  breath(me,d,.2);breath(men[2],d,.6);breath(men[3],d,.9);view(0,1.35,6.4-.4*d,PI+.1-.06*d,.03,-.9)},
 d=>{let two=d>=1.35;lit(two?{...L.dawnN,fog:.017}:L.dawn,[0,0,two?-7:-2]);frost(true);front.visible=true;lines(0,false)
  if(!two){back.visible=sky.dawn.visible=true;fogRoll(d,.14);let a=s(d/.9),z=mix(-.62,-2.35,s((d-.3)/.8));put(me,0,z,PI,a<.9?9:7,'idle',d,mix(ST+.12,.62,a));me.scarf.visible=me.cap.visible=true;if(d<.75){reach(me,0,-.7,mix(.75,-.15,a),.55,1);reach(me,1,.7,mix(.75,-.15,a),.55,1);step(me,1,.32,mix(.1,.85,s(d*3))*(1-a)+.1,.35)}else hands(me,mix(.1,.95,s((d-.75)*3)),d*5)
   prop.visible=true;prop.position.set(-1.35,.95,-1.35);prop.rotation.set(-1.15,.25,0);put(men[2],-2.6,-.5,PI-.4,4,'idle',d*.5,ST);put(men[3],2.35,-.5,PI+.4,3,'idle',d*.5+.5,ST);breath(me,d,.3);view(0,2.55,9,PI+.16-.08*d,-.02,-1.2)}
  else{let q=d-1.35;sky.dawnN.visible=true;fogRoll(d,.24);let z=-6.4-1.1*q,zf=-22+1.0*q;put(me,.85,z,PI,7,'walk',q*.62,G(0,z));me.scarf.visible=me.cap.visible=true;hands(me,.98,d*5);put(fr,-2.1,zf,0,3,'walk',q*.62+.3,G(0,zf));fr.fz.visible=true;hands(fr,.98,d*4);lineG.ms.forEach(m=>m.visible=true);lines(0);lineT.ms.forEach(m=>m.visible=false)
   shot(1.0-.35*q,4.0+.3*q,4.2-1.2*q,-.1,1.75,-13,34)}},
 d=>{let two=d>=2.1;lit(two?L.day:{...L.dawnN,sun:['#ffdca8',3.3,-4,4,6],fog:.012},[0,0,-20]);frost(true);front.visible=true;(two?sky.day:sky.dawnN).visible=true;fogRoll(d,two?.08:.16);lines(0,false)
  let c=s((d-.15)/.6),grip=d>.75?.08*sin((d-.75)*15)*exp(-(d-.75)*1.6):0,hap=d>1.15;let x=mix(1.8,1.24,s(d/.6)),y0=G(0,-20);me.arm=fr.arm=1.12
  me.scarf.visible=me.cap.visible=fr.fz.visible=true;put(me,-x,-20,.6,hap?1:3,'idle',d*.5,y0);put(fr,x,-20,-.6,hap?1:7,'idle',d*.5+.4,y0);let hy=y0+1.42+grip;W(me,1,mix(-.75,-.04,c),mix(y0+1.0,hy,c),mix(-19.4,-19.72,c),c>.8?3:0);W(fr,0,mix(.75,.05,c),mix(y0+1.0,hy,c),mix(-19.4,-19.68,c),c>.8?3:0);breath(me,d,.1);breath(fr,d,.55)
  if(!two)view(0,2.45,7.3-.65*d,.12-.1*d,.03,-20);else{let q=d-2.1;crowdT.ms.concat(crowdG.ms).forEach(m=>m.visible=true);for(let i=0;i<45;i++){let a=i*2.399,r=3.6+Math.sqrt(i)*2.05,X=cos(a)*r,Z=-20.5-abs(sin(a))*r*1.15,hop=.12*abs(sin(d*5+i));crowdT.set(i,X-.62,G(X,Z)+hop*(i%3==0),Z,PI/2-.55,1);crowdG.set(i,X+.95+.4*sin(i),G(X,Z)+hop*(i%4==0),Z-.1,-PI/2+.55,1)}crowdT.done();crowdG.done();fr.head.rotation.y+=.2;view(0,2.9+.4*q,10+2.4*q,-.12+.08*q,.13+.05*q,-20)}},
 d=>{lit(L.grey,[0,0,-20]);frost(true);front.visible=graves.visible=sky.grey.visible=true;fogRoll(d,.16);lines(0,false)
  let P=[[me,.1,-23.7,.0],[fr,2.2,-23.7,-.15],[men[2],-2.0,-22.5,.35],[men[3],4.6,-23.9,-.2]];P.forEach(([r,x,z,yw],i)=>{put(r,x,z,yw,6,'idle',d*.3+i*.2,G(x,z));r.face.draw(6,i==0&&d<.7?0:1);r.head.rotation.x+=.16+.14*s(d*1.4-i*.12);reach(r,0,-.2,.22,.56,1);reach(r,1,.2,.22,.56,1);breath(r,d,i*.27,.45,.7)});me.scarf.visible=true
  // the last cross goes in: the man with the spade pats the earth
  {let r=men[2],u=(d*1.15)%1,up=s(u*2.2)*(1-s((u-.55)*4));r.face.draw(9,0);r.head.rotation.x-=.1;spade.visible=true;spade.position.set(.42,mix(.0,.45,up),.75);spade.rotation.set(mix(-.5,-1.15,up),0,.35);reach(r,1,.6,mix(.35,.7,up),.5,3);reach(r,0,.2,mix(.0,.4,up),.72,3);burst(dirt,u*.87-.42,-1.75,.6,-21.1,{size:.35,spread:.5,rise:.3,life:.45,op:.95})}
  view(.1,2.55,10.6-.5*d,.06-.05*d,.08,-21.5)},
 d=>{let two=d>=1.4;lit(L.day,[0,0,-20]);frost(true);front.visible=sky.day.visible=true;fogRoll(d,.07);let y0=G(0,-20);lines(0,false);crowdT.ms.concat(crowdG.ms).forEach(m=>m.visible=true);for(let i=0;i<45;i++){let X=(i%9-4)*3.1+sin(i*4),Z=-25-floor(i/9)*3.2;crowdT.set(i,X,G(X,Z),Z,.9,1);crowdG.set(i,X+1.95,G(X,Z),Z,-.9,1)}crowdT.done();crowdG.done()
  if(!two){me.scarf.visible=me.cap.visible=fr.fz.visible=true;clip.visible=d<1.0;let sn=.72;me.arm=1.05;put(me,-1.24,-20,.85,d<sn?9:1,'idle',d*.5,y0);put(fr,1.24,-20,-.7,d<sn?3:1,'idle',d*.5+.3,y0);me.head.rotation.x+=.16;fr.head.rotation.x+=.2*(1-s((d-sn)*4));let k=s(d*2.6);W(me,1,mix(-.5,.42,k),y0+mix(1.1,1.32,k),-19.35,3);W(me,0,-.8,y0+1.2,-19.25,1)
   let q=d-sn;button.visible=true;if(q<0)button.position.set(.63,y0+1.36,-19.42);else button.position.set(.63-1.0*q,y0+1.36+3.2*q-4.4*q*q,-19.3+.55*q);button.rotation.set(q>0?q*14:0,q>0?q*9:0,0);button.scale.setScalar(1.25);view(0,2.35,7.0-.45*d,.05+.04*d,.02,-20)}
  else{let q=d-1.4,put1=s(q*2.4);me.fz.visible=fr.cap.visible=true;fr.scarf.visible=q>.52;me.scarf.visible=q<=.14;scarfL.visible=q>.14&&q<=.52;{let k=s((q-.14)/.38);scarfL.position.set(mix(-1.2,1.2,k),y0+.95+.12*sin(PI*k),-20+.75*sin(PI*k));scarfL.rotation.set(0,mix(.62,-.55,k),0)}put(me,-1.26,-20,.62,q<.5?0:1,'idle',d*.5,y0);put(fr,1.26,-20,-.55,q<.35?4:1,'idle',d*.5+.3,y0);if(q<.95){W(me,1,mix(-.4,.62,put1),y0+1.68,-19.3,1);W(me,0,mix(-.7,.45,put1),y0+1.6,-19.2,1)}else reach(me,1,.72,1.2+.03*sin(d*9),.42,0);if(q>.6){reach(fr,0,-.24,.62,.62,1);reach(fr,1,.24,.6,.62,1);fr.head.rotation.z=.08*sin(q*7);fr.head.rotation.x+=.1}breath(fr,d,.3);view(.05,2.4,7.0-.45*q,-.08+.05*q,.02,-20)}},
 d=>{lit(L.day,[0,0,-20]);frost(true);front.visible=sky.day.visible=true;fogRoll(d,.06);lines(0,false);let y0=G(0,-20),g=ger[0],b=men[0];crate.visible=board.visible=apron.visible=scis.visible=true;crate.position.set(.35,G(.35,-20),-20);board.position.set(1.62,G(1.75,-23)+1.35,-23.4);board.rotation.set(0,-.12,.03);board.scale.setScalar(1.25)
  put(g,.35,-19.75,-.08,d<1?3:d<1.75?4:8,'sit',.75,y0+.22);g.pr.seat.visible=false;bibG[0].visible=true;g.head.children.forEach(o=>{});g.hatG.visible=false;reach(g,0,-.42,.05,.5,1);reach(g,1,.42,.05,.5,1);let sn=sin(d*22);g.head.rotation.z=-.08+.04*sin(d*3)
  b.arm=1.15;put(b,-1.35,-20.7,.55,d<1?9:1,'idle',d*.6,y0+.95);let sx=-.62+.1*sin(d*3),sy=y0+3.05+.1*sin(d*5);W(b,1,sx+.12,sy-.35,-19.75,3);W(b,0,-.42,y0+2.1,-19.6,1);scis.children.forEach(o=>{if(o.name=='b')o.rotation.z=Math.sign(o.position.x)*(.1+.16*abs(sn))});scis.rotation.set(.2,0,-1.1)
  prop2.visible=true;prop2.visible=false;prop2.position.set(1.75,y0+.95,-20.4);prop2.rotation.set(-1.35,.3,.12);spikeLoose.visible=true;spikeLoose.scale.setScalar(.62);spikeLoose.position.set(1.95,y0+.0,-20.5);spikeLoose.rotation.set(.1,-.4,-.14)
  for(let [r,x,m,k] of [[ger[2],3.7,1,0],[men[4],5.6,1,1],[ger[1],-4.6,7,2]])put(r,x,-22.6-k*.3,-x*.12,m,'idle',d*.5+k*.3,G(x,-22.6)+(k<2?.12*abs(sin(d*8+k)):0))
  hairs.forEach((o,i)=>{let [a,q,c]=o.userData.p,t=(d*1.5+a)%1;o.visible=true;o.position.set(-.55+(q-.5)*.5-t*.3,sy-.1-2.2*t*t,-19.5+c*.5+t*.4);o.rotation.set(t*9+i,t*6,i)});breath(g,d,.2);view(0,2.65,8.3-.35*d,.1-.05*d,.04,-20.2)},
 d=>{lit(L.day,[0,0,-20]);frost(true);front.visible=sky.day.visible=football.visible=true;fogRoll(d,.05);lines(0,false)
  crowdT.ms.concat(crowdG.ms).forEach(m=>m.visible=true);for(let i=0;i<45;i++){let sd=i%2?1:-1,X=sd*(8.6+(i%5)*1.3),Z=-16-floor(i/4)*1.75,hop=.28*abs(sin(d*7+i*1.3));if(d>=3.4){X=(i%15-7)*2.0;Z=-31-floor(i/15)*2}crowdT.set(i,X,G(X,Z)+hop*(i%2),Z,-sd*(d>=3.4?0:1.0),1);crowdG.set(i,X+sd*.2+(d>=3.4?1:0),G(X,Z-.9)+hop*(i%3>0),Z-.9,-sd*(d>=3.4?0:1.0),1)}crowdT.done();crowdG.done()
  if(d<1.5){let kt=.92,k=d-kt,z=-22.4+min(d,kt)*1.75,y=G(0,-20);me.fz.visible=true;put(me,-.12,z+max(0,k)*.5,.04,d<.75?9:1,k<0?'run':'idle',d*1.75+.15,G(0,z));if(k>-.22){let a=s((k+.22)*5)*(1-.4*s((k-.15)*4));step(me,1,.2,.2+.62*a,-.35+1.35*a,-.5*a);reach(me,0,-.8,.7,.35,0);reach(me,1,.7,.5,-.45,0);me.body.rotation.x=-.18*a}
   let q=max(0,k);football.position.set(.12+.35*q,G(0,-19.7)+.36+3.2*q-1.1*q*q,-19.72+13.5*q);football.rotation.set(-q*13,0,q*3);put(men[4],-3.1,-22.8+d*1.1,.35,1,'run',d*1.6,G(-3,-22));put(ger[2],2.9,-23+d*1.2,-.3,1,'run',d*1.6+.4,G(3,-22));put(fr,1.95,-25+d*.9,-.1,2,'run',d*1.6+.7,G(2,-24));fr.cap.visible=fr.scarf.visible=true;burst(snowP,k,.1,G(0,-19.7)+.1,-19.6,{size:.6,spread:1,rise:.7,life:.6,op:.6});breath(me,d,.4,1.2);shot(.5-.25*d,1.35,-12.2-.35*d,0,2.2,-20.5,44)}
  else if(d<3.4){let q=d-1.5,bx=-2.6+3.0*q+.5*sin(q*4),bz=-19.4-.4*sin(q*3),by=.36+.42*abs(sin(q*5.2));football.position.set(bx,G(bx,bz)+by,bz);football.rotation.set(0,0,-q*9)
   let run=(r,x,z,yw,ph,m)=>{put(r,x,z,yw,m,'run',q*1.7+ph,G(x,z))};me.fz.visible=true
   run(me,bx-1.35,bz-.25,PI/2-.25,0,1);run(ger[2],bx-3.3,bz-1.5,PI/2-.2,.3,4);run(men[4],bx-4.4,bz+.7,PI/2-.3,.6,1);run(men[2],bx+2.6-q*.7,bz-3.2,-.9,.4,9);run(ger[3],bx-1.6,bz-3.6,PI/2-.5,.8,2)
   // one man meets the ice: a real slip, feet first
   let t0=.6,x0=2.3,z0=-18.5;if(q<t0){put(ger[0],x0+1.5-2.2*q,z0+.1,-PI/2+.25,1,'run',q*1.7+.5,G(x0,z0))}else{fall(ger[0],q-t0,{x:x0+.14,z:z0+.1,y0:G(x0,z0)+.98,up:2.7,dir:[-1.3,.25],spin:-1.42,yaw:-PI/2+.25,floorY:G(x0,z0)+.62,g:10.5});ger[0].hatG.visible=true}burst(snowP,q-t0-.62,x0-1,G(x0,z0)+.1,z0,{size:.8,spread:1.6,rise:.7,life:.7,op:.6})
   breath(me,d,.1,1.2);view(bx*.4+.45,2.55,11-.6*q,-.08+.06*q,.12,-19.8)}
  else{let q=d-3.4,kt=.42,k=q-kt;me.fz.visible=fr.cap.visible=fr.scarf.visible=true
   // caps for goalposts, the German dives, the ball comes past the lens
   put(fr,0,0,0,0);let f=k<-.12?null:1,Y=G(0,-23);if(!f)put(fr,.7,-23,-.05,9,'idle',q,Y);else{let u=k+.12,a=min(1,u/.5);put(fr,.7-.5*s(u*2),-23,-.05,u>.55?6:4,'idle',.3,Y+1.0*sin(PI*min(1,u*1.75))+.32*s(u*2));fr.root.rotation.z=1.2*s(u*2.4);reach(fr,0,-.62,1.3,.35,0);reach(fr,1,-.1,1.3,.4,0);fr.body.rotation.x=.1}
   if(!f){reach(fr,0,-.85,.7,.4,0);reach(fr,1,.85,.7,.4,0)}
   let bq=cl((q-.05)/.62);football.position.set(mix(-.6,-2.05,bq),mix(1.2,2.7,bq)+1.4*bq*(1-bq)*1.5,mix(-14.8,-23.4,bq));if(bq>=1){let u=q-.67;football.position.set(-2.05-.4*u,max(.4,2.7-4.5*u*u),-23.4-5*u)}football.rotation.set(q*9,0,0)
   capA.visible=capB.visible=true;capA.scale.setScalar(.6);capB.scale.setScalar(.6);capA.position.set(-2.35,G(-2.35,-22.6)-.27,-22.6);capB.position.set(2.35,G(2.35,-22.6)-.27,-22.6)
   burst(snowP,k-.42,2,Y+.1,-22.7,{size:.8,spread:1.6,rise:.7,life:.7,op:.6});if(q>.75){let j=q-.75;put(me,1.7,-20.6,-.5,1,'idle',q,G(-2.6,-20)+.6*abs(sin(j*8)));reach(me,0,-.85,1.1,.25,0);reach(me,1,.85,1.1,.25,0)}
   view(0,2.75,10.6-.5*q,.06-.05*q,.05,-22.6)}},
 d=>{lit(L.dusk,[0,0,-14]);frost(true);front.visible=sky.dusk.visible=true;fogRoll(d,.12);lines(0,false);let z=-17.5-d*1.15;fr.cap.visible=fr.scarf.visible=me.fz.visible=true
  put(fr,1.05,z,d<.95?PI:mix(PI,.35,s((d-.95)*3)),1,d<.95||d>2.1?'walk':'idle',d*.62,G(1,z));if(d>1.25){reach(fr,1,.9,1.12+.1*sin(d*11),.3,0)}
  put(me,-1.15,-12.4,d<.5?PI-.5:mix(PI-.5,.42,s((d-1.5)*2.4)),d<1.9?0:6,'idle',d*.5,G(-1,-12.4));if(d>.9&&d<1.75)reach(me,1,.9,1.05+.1*sin(d*11),.3,0);breath(me,d,.2);breath(fr,d,.6)
  crowdG.ms.concat(crowdT.ms).forEach(m=>m.visible=true);for(let i=0;i<45;i++){let X=(i%2?1:-1)*(3.5+(i%7)*2.1),Z=-26-(i%5)*2.2-d*1.0;crowdG.set(i,X,G(X,Z)+.05*abs(sin(d*7+i)),Z,PI,1);crowdT.set(i,0,-60,0)}crowdG.done();crowdT.done()
  view(-.15,2.6,8.4-.4*d,.12-.05*d,.04,-13)},
 d=>{let two=d>=2.1;frost(true);front.visible=true;lines(0,false);if(!two){lit(L.grey,[0,0,-2]);back.visible=sky.dawn.visible=true;fogRoll(d,.14)
   put(off,1.5,-2.2,PI+.08,9,'idle',d*.4,.72);pistol.visible=true;let sh=[.5,1,1.5],n=sh.filter(t=>d>=t).length,l=n?d-sh[n-1]:9,rk=l<.3?exp(-l*12):0;off.arm=1.5;reach(off,1,1.38,1.5+.12*rk,.25,3);pistol.scale.setScalar(1.35);pistol.rotation.set(0,0,PI+.25*rk);reach(off,0,-.45,.25,.45,1);off.head.rotation.x-=.1
   if(l<.1){flash.visible=true;off.limbs[1].palm.updateWorldMatrix(true,false);flash.position.copy(off.limbs[1].palm.localToWorld(V(0,0,0)).add(V(0,.78,.0)));flash.scale.setScalar(2.3-10*l)}off.limbs[1].palm.updateWorldMatrix(true,false);let tp=off.limbs[1].palm.getWorldPosition(V());burst(smoke,l,tp.x,tp.y+.8,tp.z,{size:.8,spread:.6,rise:1.2,life:.7,op:.8})
   flagA.visible=true;flagA.scale.setScalar(.8);flagA.position.set(-1.05,.2,-2.7);flagA.rotation.y=PI;flagA.wave(d);put(me,3.05,-.55,PI+.3,3,'idle',d*.5,ST-.05);me.scarf.visible=false;me.cap.visible=true;put(men[2],-3.5,-.5,PI,3,'idle',.3,ST-.1);breath(off,d,.2)
   shot(.15,2.3,-15.6+.55*d,.15,2.75,-2.3,42);if(rk>.4)shake(.03*rk,d)}
  else{let q=d-2.1;lit(L.grey,[0,0,-41]);sky.grey.visible=true;fogRoll(d,.14);flagB.visible=true;flagB.scale.setScalar(.8);flagB.position.set(-1.0,.2,-41.5);flagB.wave(d);put(goff,1.55,-42,-.1,9,'idle',d*.4,.72);let k=s(q*2.4)*(1-s((q-1)*4));reach(goff,1,mix(.6,.98,s(q*4)),mix(.1,.92,s(q*4)),.62,0);goff.head.rotation.x+=.2*k;goff.body.rotation.x+=.12*k;put(ger[0],-3.6,-43.4,.1,3,'idle',.3,-1.1);put(fr,3.9,-43.5,-.1,6,'idle',.6,-1.1);fr.fz.visible=false;fr.cap.visible=true;fr.scarf.visible=true;breath(goff,d,.3)
   view(-.1,2.7,10-.5*q,.06-.04*q,.0,-41.5)}},
 d=>{let two=d>=1.2;frost(true);front.visible=true;lines(0,false);if(!two){lit(L.grey,[0,0,-2]);back.visible=sky.grey.visible=true;fogRoll(d,.14);put(me,0,-.62,PI,d<.8?14:3,'idle',d*.4,ST+.14);me.cap.visible=true;aim(me);if(d>.8)me.head.rotation.z+=.1;put(men[2],-2.35,-.55,PI,14,'idle',.3,ST);aim(men[2]);put(men[4],2.35,-.55,PI,14,'idle',.7,ST-.05);aim(men[4]);breath(me,d,.3,.9);view(0,1.4,6.1-.65*d,PI+.05-.04*d,.03,-.9)}
  else{let q=d-1.2;lit(L.grey,[0,0,-41]);sky.grey.visible=true;fogRoll(d,.2);sight.visible=true;let up=s(q*1.8);put(fr,.0,-43.4,.0,q<1?6:3,'idle',d*.4,mix(-2.6,-.25,up));fr.cap.visible=false;fr.helm.visible=true;fr.face.draw(q<.95?6:3,0,0);fr.scarf.visible=true;put(ger[0],-3.1,-43.6,0,9,'idle',.4,-1.25);aim(ger[0]);put(ger[2],3.2,-43.6,0,9,'idle',.8,-1.3);aim(ger[2]);breath(fr,d,.1);
   let w=1-.75*s((q-.7)*1.4);view(.16*w*sin(q*3.1)+.02,2.35+.1*w*cos(q*2.3),7.9-1.0*q,0,.01,-42.6);sight.position.set(-.012,-.075,0);setPost({ap:8})}},
 d=>{lit({...L.dusk,bg:'#8a8fae',fog:.012,sun:['#c8d0ff',2.0,-6,5,4],rim:['#ffc6a0',2.0,3,3,-9],post:{ap:7,bloom:.25}},[0,0,-20]);frost(true);front.visible=sky.grey.visible=football.visible=true;fogRoll(d,.16);lines(0,false);football.position.set(.2,G(.2,-19.6)+.33,-19.6);football.rotation.set(.3,.5,.4);looseCap.visible=true;looseCap.position.set(-.95,G(-.95,-19.9)-.42,-19.9);looseCap.rotation.set(.05,2.6,.12);snowfall(d,0,1.5,-21,6)
  shot(-.25+.1*d,1.25+.05*d,-13.6-.4*d,-.1,2.15,-22,38)},
 d=>hook(d-2.5)]
let looseB=group(front);B(looseB,0xd9a95f,0,0,0,.3,.3,.06,.06)
let spikeLoose=group(front);shade(K.spiked(group(spikeLoose,0,-.2,0)));let capA=group(front),capB=group(front);shade(K.cap(capA));shade(K.field(capB))
ger.forEach(r=>{r.hatG=r.head.children.filter(o=>o.isGroup).pop()})
let scarfL=group(front);shade(K.scarf(scarfL));let props=[scarfL,football,looseCap,crate,board,graves,flagA,flagB,flash,prop,prop2,R1,R2,button,looseB,spikeLoose,capA,capB,lamp,...hairs,...xmas]

// ---------- text ----------
let cv=document.createElement('canvas');cv.width=1080;cv.height=1920;let c=cv.getContext('2d');const DARK='#1C1A16',OR='#EE7A3E'
let font=(w,z)=>c.font=`${w} ${z}px Mont`,txt=(q,x,y,col,lw)=>{c.lineJoin='round';c.strokeStyle=DARK;c.lineWidth=lw;if(lw)c.strokeText(q,x,y);c.fillStyle=col;c.fillText(q,x,y)}
function hud(t,yt){
 let n=cards.findLastIndex(q=>q[0]<=t+1e-6),[t0,k,v,p,sub]=cards[n],f=round30(t-t0),whole=n==0,a=whole?1:min(1,f/6),lift=whole?0:16*max(0,1-f/9)**2
 let e=s((t-54)/.45)
 if(t>=54){c.globalAlpha=mix(.45,1,e);c.fillStyle='rgba(16,10,26,.74)';c.fillRect(0,0,1080,1920);c.textAlign='center';let L=yt?[['The full story is in',62,'#fff',0],['HISTORA',178,OR,190],['Link in bio',74,'#fff',300]]:[['Comment',84,'#fff',0],['HISTORY',178,OR,176],['and I’ll send you',62,'#fff',292],['the full story',62,'#fff',370]]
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
// signs were drawn before the font arrived: draw them again
for(let g of [flagA,flagB,board])g.traverse(o=>{if(o.material?.map?.redraw){o.material.map.redraw();o.material.map.needsUpdate=true}})

function draw(t){
 for(let g of sets)g.visible=false;for(let k in sky)sky[k].visible=false;for(let r of all){r.root.visible=false;r.body.scale.setScalar(1);r.face.sing=1;if(r.gun)r.gun.visible=false;if(r.hatG)r.hatG.visible=true}
 fr.helm.visible=false;for(let r of all)r.arm=0;xmas.forEach(g=>g.scale.setScalar(1));for(let r of [me,fr])r.cap.visible=r.fz.visible=r.scarf.visible=false;for(let o of props)o.visible=false;for(let o of [apron,scis,clip,pistol,biscuit,spade,sight,rain,fl,back,brit,bilge,...bibG])o.visible=false;shelfB.visible=true
 for(let l of [crowdT,crowdG,lineT,lineG])l.ms.forEach(m=>m.visible=false);for(let l of [dirt,smoke,breathP,snowP])l.forEach(o=>o.visible=false);bn=0;fogRoll(0,0)
 let n=t>=54?S.length-1:cards.findLastIndex(q=>q[0]<=t+1e-6);burn(t);S[n](t-(t>=54?54:cards[n][0]));for(let k in sky)sky[k].position.copy(cam.position)
 render(Object.values(sky).find(q=>q.visible));c.globalAlpha=1;c.drawImage(R.domElement,0,0)
 let g=c.createLinearGradient(0,0,0,470);g.addColorStop(0,'#140c2a4d');g.addColorStop(1,'#140c2a00');c.fillStyle=g;c.fillRect(0,0,1080,470)
 return n}
window.frame=(i,arg)=>{
 if(i==9999){ // cover: title inside y 320-1600
  draw(27.55);view(0,3.35,8.6,.04,.03,-20);fr.face.draw(1,0);me.face.draw(1,0);render(sky.dawnN);c.drawImage(R.domElement,0,0)
  let g=c.createLinearGradient(0,150,0,800);g.addColorStop(0,'#140c2aaa');g.addColorStop(1,'#140c2a00');c.fillStyle=g;c.fillRect(0,0,1080,800)
  c.textAlign='center';c.textBaseline='alphabetic';for(let [q,y,col,z] of [['WHAT IF YOU WERE',430,'#fff',104],['A SOLDIER',570,OR,158],['IN 1914?',710,OR,158]]){c.font=`900 ${z}px Mont`;c.shadowColor='#0008';c.shadowBlur=16;c.shadowOffsetY=9;c.lineJoin='round';c.lineWidth=26;c.strokeStyle=DARK;c.strokeText(q,540,y,940);c.shadowColor='transparent';c.fillStyle=col;c.fillText(q,540,y,940)}
  return cv.toDataURL('image/png')}
 draw(i/30);if(arg!='clean')hud(i/30,arg=='yt');return cv.toDataURL('image/jpeg',.96)}
