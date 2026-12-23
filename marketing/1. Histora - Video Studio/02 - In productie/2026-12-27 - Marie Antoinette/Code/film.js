// What if you were Marie Antoinette? 56,5 s, 1695 frames. frame(i) draws one finished frame, text included.
import {T,scene,cam,R,light,shot,actor,put,reach,step,join,burn,E,B,C,group,std,fill,V,sin,cos,PI,max,min,abs,floor,cl,s,mix,render} from './lib.js'
import * as K from './costumes.js'
import * as Z from './sets.js'
const {sky}=Z
// linksboven: alleen jaartal, aantal of kort feit. onderin: een hele zin die zonder linksboven klopt
export const cards=[
 [0, 'queen of France', '18 years', '1774-1792', 'What if you were|*Marie *Antoinette?'],
 [2.5, 'born', '1755', 'Vienna', 'you are the fifteenth|of sixteen *children'],
 [5, 'age', '14', 'April 1770', 'you leave home forever,|and even your *dog stays behind'],
 [8, 'your husband', '15', 'Versailles, 1770', 'you marry a shy boy|who loves making *locks'],
 [11, 'your age', '18', 'May 1774', 'the old king dies,|and you are suddenly *queen'],
 [14, 'your hair', '3 feet', 'high fashion', 'your hair towers high while|France runs short of *bread'],
 [17, 'diamonds', '~2 million', 'livres, 1785', 'someone buys a necklace|in *your name'],
 [20.5, 'the trial', '1786', 'Paris', 'it was a trick, but France|still blames *you'],
 [23.5, 'first written', '~1765', 'when you were 9', 'you probably never said|“let them eat *cake”'],
 [27, '5 October', '1789', 'the bread march', 'thousands of hungry women|march to your *palace'],
 [30, 'the balcony', '6 October', '1789', 'you face the angry crowd|and *bow to them'],
 [33, 'escape', 'midnight', 'June 1791', 'you slip away at night,|dressed as a *governess'],
 [37, 'Varennes', '21 June', '1791', 'a man recognizes the king,|and you are *caught'],
 [40, 'the ride back', '4 days', 'to Paris', 'one story says your hair|turns completely *white'],
 [42.5, 'January', '1793', 'the Temple prison', 'your husband is executed|and you are a *widow'],
 [45.5, 'your son', '8', 'July 1793', 'guards take your boy|away from *you'],
 [48.5, '16 October', '1793', 'Paris', 'your hair is cut off and|you ride in an open *cart'],
 [51.5, 'age', '37', 'your last words', 'you step on your executioner’s|foot and say *sorry']]
const END=56.5
let view=(x,y,h,a=0,el=0,z=0,roll=0,fov=42)=>{let D=h/(2*Math.tan(fov*PI/360));shot(x+D*sin(a)*cos(el),y+D*sin(el),z+D*cos(a)*cos(el),x,y,z,fov,roll)}

// ---------- cast ----------
const A=(c,k=1)=>actor(c,k)
let me=A(K.queen),kid=A(K.child,.66),teen=A(K.teen,.82),bride=A(K.bride,.84),young=A(K.young,.93),tow=A(K.towering),pink=A(K.queenPink),simple=A(K.simple),gov=A(K.governess),white=A(K.grey),wid=A(K.widow),end=A(K.last)
let ma=A(K.theresa,1.02),sis=[A(K.sister(0),.6),A(K.sister(1),.76)],dau=A(K.dauphin,.88),king=A(K.dauphin,.95),court=[0,1,2,3].map(n=>A(n%2?K.lady(n):K.courtier(n))),sty=A(K.stylist,.98),bal=A(K.balconyQueen)
let card_=A(K.cardinal),look_=A(K.lookalike),crk=A(K.crook),wri=A(K.writer),wm=[0,1,4].map(n=>A(K.woman(n))),pkid=A(K.woman(3),.62)
let son=A(K.prince,.66),dtr=A(K.princess,.8),post=A(K.postmaster,1.02),men=[0,1,2,3].map(n=>A(n%2?K.guard(n):K.rebel(n+2))),gd=[0,1].map(n=>A(K.guard(n),1.03)),head=A(K.headsman,1.04)
let all=[me,kid,teen,bride,young,tow,pink,simple,gov,white,wid,end,ma,...sis,dau,king,...court,sty,card_,look_,crk,wri,bal,...wm,pkid,son,dtr,post,...men,...gd,head]

// ---------- hand props ----------
let shade=o=>{o.traverse(q=>{if(q.isMesh)q.castShadow=true});return o}
let lk=Z.lock(dau.body),ky=Z.key(dau.body)
let wig=group(crk.head);K.tower(wig,K.WIG,{feathers:false,tall:.75});shade(wig)
let loot=group(crk.body);{let n=Z.necklace(loot);n.scale.setScalar(.5)}
let rose=shade(group(look_.body));{C(rose,0x3f7a44,0,0,0,.025,.025,.55);E(rose,0xc8203a,0,.34,0,.13,.14,.13,.08)}
let comb=shade(group(sty.limbs[1].palm));B(comb,0xc99a44,0,0,.08,.3,.06,.04)
// the extra tower that keeps growing, with a ship on top
let grow=group(tow.head,0,1.95,-.18),tier=group(grow),ship=group(grow)
{E(tier,K.WIG,0,0,0,.62,.55,.56,.035);E(tier,K.WIG,0,.55,0,.46,.42,.42,.04);for(let k=0;k<6;k++){let a=k*1.05;E(tier,0xf3a0b8,.58*sin(a),.1+.1*(k%3),.52*cos(a),.09)}
 E(ship,0x8a5a34,0,0,0,.8,.24,.34,.05);B(ship,0x6a4028,0,.14,0,1.3,.1,.5,.03);for(let [x,h] of [[-.38,.85],[.1,1.15],[.5,.75]]){C(ship,0x4a3020,x,.18+h/2,0,.025,.025,h);C(ship,0xfffaf0,x+.03,.3+h*.52,.05,0,.3,h*.72,.18,.05)}B(ship,0xc02a30,.22,1.36,0,.22,.13,.02);shade(grow)}
let noteHand=Z.note
let gunM=men.map((r,i)=>{let g=shade(group(r.body));if(i%2){B(g,0x6a4a30,0,-.25,0,.13,1.0,.1,.04);C(g,0x3c4048,0,.75,0,.035,.035,1.2)}else Z.lantern(g);return g})
let shoe=shade(group(end.limbs[1].boot));E(shoe,0xf4efe6,0,0,.07,.15,.1,.22,.07);let shoe2=shade(group(end.limbs[0].boot));E(shoe2,0xf4efe6,0,0,.07,.15,.1,.22,.07)
// hair that turns white on the ride back
let locks=[],blond=new T.Color(K.BLOND),wht=new T.Color(0xf0ece6)
white.head.traverse(o=>{if(o.isMesh&&o.material.color&&o.material.color.getHex()==0xf0ece6)locks.push(o)})
let vis=[lk,ky,wig,loot,rose,comb,...gunM]
let W=(r,i,x,y,z,mode=1)=>{r.body.updateWorldMatrix(true,false);let p=r.body.worldToLocal(V(x,y,z));reach(r,i,p.x,p.y,p.z,mode)}
let foot=(r,i,x,y,z)=>{r.root.updateWorldMatrix(true,false);let l=r.limbs[i],F=r.root.worldToLocal(V(x,y,z)),A=V(l.i*.168,0,0).add(r.body.position),K=A.clone().lerp(F,.5);K.z+=.14;l.knee.position.copy(K);join(l.thigh,A,K);join(l.shin,K,F);l.boot.position.copy(F);l.boot.rotation.set(0,l.i*.13,0)}
let look=(r,y,x=0)=>{r.head.rotation.y+=y;r.head.rotation.x+=x}
let shake=(k,t)=>{cam.position.x+=k*sin(t*61);cam.position.y+=k*.8*sin(t*47+1)}
let kneel=(r,k)=>{r.body.position.y-=.44*k;r.body.rotation.x+=.1*k;r.cloth.scale.y=1-.45*k;r.cloth.scale.x=r.cloth.scale.z=1+.1*k}
let hands=(r,x=.62,y=.14,z=.34,m=1)=>{reach(r,0,-x,y,z,m);reach(r,1,x,y,z,m)}

// ---------- lighting ----------
const L={
 gate:{bg:'#f2c4bc',fog:.008,sun:['#ffe0bc',2.3,-6,8,7],fill:['#c8ccff','#b08a80',1.25],rim:['#ffbc90',2.2,5,5,-8],box:20,env:.3,post:{ap:6,bloom:.2,expo:.98}},
 spring:{bg:'#dcf0f4',fog:.007,sun:['#fff0d0',2.3,-6,9,7],fill:['#c4d8ff','#8aa060',1.2],rim:['#ffe4b0',1.8,5,6,-8],box:16,post:{ap:6,bloom:.2,expo:.98}},
 road:{bg:'#f4d8a8',fog:.008,sun:['#ffdca0',2.4,-7,6,6],fill:['#b8c4f4','#8a7a50',1.2],rim:['#ffc478',2.6,5,5,-9],box:18,post:{ap:6,bloom:.22}},
 chapel:{bg:'#e8d4bc',fog:.004,sun:['#ffe8c4',2.0,-5,8,8],fill:['#d0c4f0','#9a6a58',1.15],rim:['#ffc880',1.8,4,6,-4],box:12,lvl:.92,post:{ap:6,bloom:.26,expo:.98}},
 room:{bg:'#cfe4dc',fog:.004,sun:['#fff0d8',2.0,-5,8,8],fill:['#c8d0f4','#8a6450',1.2],rim:['#ffc888',1.8,4,6,-4],box:13,lvl:.92,post:{ap:6,bloom:.24,expo:.98}},
 salon:{bg:'#f4d0d4',fog:.004,sun:['#fff0dc',1.9,-5,8,8],fill:['#d4ccf8','#9a6a60',1.2],rim:['#ffd0a0',1.6,5,6,-4],box:12,lvl:.92,post:{ap:6,bloom:.22,expo:.96}},
 poor:{bg:'#6a6470',fog:.006,sun:['#c8d4f0',1.8,-6,7,6],fill:['#98a4c8','#4a3830',1.0],rim:['#e8e0d8',1.2,5,5,-3],box:11,lvl:.8,env:.25,post:{ap:6,bloom:.16,sat:.78}},
 grove:{bg:'#141c44',fog:.006,sun:['#a8bcff',1.8,-4,8,6],fill:['#6a78c8','#2a2440',1.05],rim:['#ffc070',2.0,-5,4,-2],box:14,lvl:.72,env:.25,post:{ap:6,bloom:.45,expo:1.1}},
 study:{bg:'#241a20',fog:.004,sun:['#ffd0a0',1.5,-4,7,7],fill:['#8a80b0','#4a3020',.9],rim:['#90a8f0',1.6,4,5,-2],box:9,lvl:.72,env:.25,post:{ap:6,bloom:.32,expo:1.06}},
 march:{bg:'#a8aab2',fog:.018,sun:['#e0e4f0',2.2,-5,8,6],fill:['#aab4d0','#5a5048',1.15],rim:['#f0e8e0',1.6,5,5,-8],box:18,lvl:.86,env:.3,post:{ap:6,bloom:.14,sat:.82}},
 dawn:{bg:'#d8c4bc',fog:.008,sun:['#ffe4cc',2.2,-6,7,8],fill:['#b8bce0','#7a6258',1.2],rim:['#ffc4a0',2.0,6,5,-2],box:14,lvl:.9,post:{ap:6,bloom:.2,sat:.88}},
 night:{bg:'#1a2448',fog:.01,sun:['#a4b8ff',1.8,-5,7,7],fill:['#5a6ac0','#2a2038',1.0],rim:['#ffc070',2.4,5,5,-4],lvl:.7,env:.2,box:16,post:{ap:6,bloom:.45,expo:1.12}},
 inside:{bg:'#160e1a',fog:.002,sun:['#c0c8ff',1.6,-5,6,7],fill:['#b4c0dc','#5a5458',1.0],rim:['#ffe8d0',1.0,4,4,3],lvl:.82,env:.25,box:8,post:{ap:5,bloom:.24,expo:1.04}},
 temple:{bg:'#2a2838',fog:.004,sun:['#b8c8f8',1.9,-6,8,6],fill:['#8a90c0','#4a3430',1.0],rim:['#ffb870',1.8,5,4,2],box:11,lvl:.78,env:.2,post:{ap:6,bloom:.3,expo:1.08,sat:.82}},
 paris:{bg:'#b8bcc4',fog:.012,sun:['#f4f0ec',2.2,-5,8,7],fill:['#b4bcd4','#6a605a',1.2],rim:['#ffe4cc',1.6,5,5,-8],box:14,lvl:.9,env:.3,post:{ap:6,bloom:.14,sat:.66}},
 steps:{bg:'#d4d4d8',fog:.012,sun:['#fff4e8',2.1,-5,8,7],fill:['#bcc4dc','#7a6a60',1.2],rim:['#ffdcc0',1.8,5,5,-8],box:10,lvl:.92,env:.3,post:{ap:6,bloom:.16,sat:.7}}}
let lit=(p,at)=>light({...p,at:at||p.at||[0,0,0]})

// ---------- shots ----------
function crowdAt(t,set,n,f){for(let i=0;i<n;i++)set.set(i,...f(i));set.done()}
// frame 0 and the closing call share this shot: p runs -2.5 .. 2.5 and the call ends where frame 0 starts
function hook(p){
 lit(L.gate,[0,0,-3]);Z.gate.visible=sky.versailles.visible=true
 let q=p+2.5,turn=s((p-.55)/.45)*(1-s((p-1.7)/.45))
 put(me,0,.1,.04*sin(p*2),p>.55&&p<1.9?3:7,'idle',p*.4+.3);hands(me,.34,.3,.52);look(me,.55*turn,0)
 crowdAt(p,Z.mob,26,i=>{let row=floor(i/13),c=i%13;return [(c-6)*1.55+row*.75+.12*sin(q*3+i),.1*abs(sin(q*5.2+i*1.7)),-5.4-row*2.0+.14*q,-(c-6)*.06]})
 view(0,3.4-.03*p,9.0-.2*p,.04-.015*p,.02,0)}
const S=[
 d=>hook(d),
 // 1 Vienna
 d=>{lit(L.spring,[0,0,-4]);Z.garden.visible=sky.spring.visible=true
  let a=s((d-.15)/1.8);put(kid,.1,.4,-.35+.7*sin(d*2.6),1,'idle',d*1.1,.06*abs(sin(d*5.2)));reach(kid,0,-.95,.62+.14*sin(d*6),.2,0);reach(kid,1,.95,.62-.14*sin(d*6),.2,0)
  put(ma,-1.85,-2.9,.4,1,'idle',d*.4);hands(ma,.3,.35,.5)
  put(sis[0],1.6,-.6,-.5,1,'idle',d*.7+.3);put(sis[1],2.5,-2.2,-.4,11,'idle',d*.5);reach(sis[0],0,-.3,.72+.12*sin(d*13),.6,0);reach(sis[0],1,.3,.72-.12*sin(d*13),.6,0)
  view(0,2.65,9.2-.45*d,.08-.05*d,.09,-.6)},
 // 2 leaving home
 d=>{lit(L.road,[0,0,-4]);Z.road.visible=sky.gold.visible=true
  Z.coach.position.set(3.4,0,-8.5);Z.coach.rotation.y=PI*.6;Z.coach.rij(0);Z.dog.position.set(-1.2,.02,.5);Z.dog.rotation.y=.75;Z.dog.kop.rotation.set(-.12-.1*s((d-1.6)*2),.25*s((d-.4)*2),.22*s((d-1.6)*2))
  let w=s((d-.5)/1.8),back=s((d-1.2)/.35),x=mix(.25,1.05,w),z=mix(-.1,-2.0,w)
  put(teen,x,z,mix(-.5,1.2,s(d/.45))*(1-back)+back*-.55,6,d<1.2?'walk':'idle',d*.9);if(back>0){W(teen,0,x-1.0,1.55,z+.75,0);look(teen,-.1,.08)}
  view(-.1,2.3,7.2-.3*d,.12-.04*d,.11,-.8)},
 // 3 the wedding
 d=>{lit(L.chapel,[0,0,-2]);Z.chapel.visible=true
  let up=s((d-.35)/.4),turn=s((d-1.45)/.35)
  put(bride,-1.1,0,.3,d<1.45?0:7,'idle',d*.4);hands(bride,.3,.38,.5);look(bride,.55*turn,0)
  put(dau,1.2,.05,-.28,d<1.45?7:1,'idle',d*.4+.3);lk.visible=ky.visible=true
  lk.position.set(-.3,mix(.3,.5,up),.72);lk.scale.setScalar(1.15);ky.position.set(.34,mix(.55,.95,up),.68);ky.position.x=.34-.6*s((d-1.0)*2.4);ky.rotation.z=-.9*s((d-1.0)*2.4)+.18*sin(d*9)*s((d-1.5)*3)
  reach(dau,0,-.62,lk.position.y-.06,.62,3);reach(dau,1,ky.position.x+.14,ky.position.y,.66,3);look(dau,0,.16*(1-s((d-2)*3)))
  view(0,2.4,7.7-.35*d,-.04+.03*d,.04,0)},
 // 4 queen
 d=>{lit(L.room,[0,0,-2]);Z.room.visible=true
  let k=s((d-.15)/.5)
  put(young,-.95,.2,.3,d<.95?7:3,'idle',d*.3);kneel(young,k);hands(young,.1,.5,.62,3);look(young,.18*s((d-1.5)*3),.1*k-.14*s((d-1.5)*3))
  put(king,1.0,.15,-.3,d<.95?7:4,'idle',d*.3+.4);kneel(king,k);for(let l of king.limbs){l.knee.visible=l.thigh.visible=l.shin.visible=l.boot.visible=k<.4}hands(king,.1,.45,.62,3);look(king,-.3*s((d-1.5)*3),.1*k)
  let m=s((d-.85)/1.4);for(let [i,x] of [[0,-2.7],[1,0],[2,2.7]]){let r=court[i];put(r,x*mix(i==1?1:2.2,1,m),-6.0,-x*.08,1,m<1?'walk':'idle',d*1.1+i*.3,1.7);r.body.rotation.x+=.34*s((d-1.9-i*.07)*2.4)}
  view(0,2.1,9.6-.4*d,.0,.22,-.8)},
 // 5 the tower of hair / no bread
 d=>{if(d<1.5){lit(L.salon,[0,0,-2]);Z.salon.visible=true;Z.table.visible=false;Z.ladder.visible=true;Z.ladder.position.set(-2.0,0,-1.3);Z.ladder.rotation.y=.5
   let g=s(d/1.3);grow.visible=true;grow.scale.setScalar(.25+.75*g);tier.scale.set(1,.2+.8*g,1);tier.position.y=.05+.35*g;ship.position.y=.35+1.0*g;ship.scale.setScalar(1.35);ship.rotation.z=.07*sin(d*7)*g
   put(tow,.35,0,-.12,d<1.35?2:1,'idle',d*.4);hands(tow,.66,.2,.3);look(tow,.05,-.02)
   put(sty,-2.0,-1.3,.75,9,'idle',d*.5,1.35);comb.visible=true;W(sty,1,-.55,4.55+.12*sin(d*17),-.35,3);look(sty,.1,-.1)
   view(.05,3.9,8.8+.9*g,.06,.0,0)}
  else{let q=d-1.5;lit(L.poor,[0,0,0]);Z.poor.visible=true
   put(wm[0],-.85,-.5,.35,6,'idle',q*.3);put(pkid,.95,-.35,-.35,6,'idle',q*.3+.4);reach(wm[0],0,-.45,.55,.7,0);reach(wm[0],1,.45,.55,.7,0);reach(pkid,0,-.3,.62,.7,1);reach(pkid,1,.3,.62,.7,1);look(wm[0],.1,.2-.25*s((q-.5)*3));look(pkid,0,.12-.22*s((q-.4)*3))
   view(0,2.2,5.9-.4*q,.04,.14,0)}},
 // 6 the necklace
 d=>{lit(L.grove,[0,0,-3]);Z.grove.visible=sky.night.visible=true
  if(d<1.5){Z.caseN.visible=true;Z.caseN.position.set(0,2.75,1.0);Z.caseN.rotation.set(-.08,.22-.26*d,0);Z.stand.visible=true
   view(0,2.6,5.6-.6*d,0,.03,1.0)}
  else{let q=d-1.5,m=s(q/.9)
   put(look_,-1.05,-.5,1.15,10,'idle',q*.4);rose.visible=true;let rx=mix(.35,.75,m);W(look_,1,mix(-.3,.05,m),2.05,-.2,3);rose.position.set(0,0,0);let p=look_.limbs[1].palm.position;rose.position.set(p.x,p.y+.12,p.z);rose.rotation.z=-.5
   put(card_,1.25,-.7,-.75,q<.8?7:1,'idle',q*.4+.3);W(card_,0,.35,mix(1.5,1.95,m),-.3,3);look(card_,.05,.1)
   view(.1,2.75,8.0-.5*q,.02,.07,-.6)}},
 // 7 the trick
 d=>{if(d<1.5){lit(L.grove,[0,0,-3]);Z.grove.visible=sky.night.visible=true
   let u=s((d-.05)/.45);put(crk,0,0,mix(.75,.05,s(d/.3)),d<.75?0:10,'idle',d*.4);wig.visible=true;loot.visible=d>.4
   wig.position.set(mix(0,1.75,u),mix(0,-1.35,u)+.9*sin(u*PI),mix(0,.5,u));wig.rotation.z=-.7*u;wig.scale.setScalar(1-.22*u)
   if(u>0){crk.head.updateWorldMatrix(true,false);let p=crk.head.localToWorld(V(wig.position.x-.15,wig.position.y+.7,wig.position.z));W(crk,1,p.x,p.y,p.z,3)}
   let l=s((d-.45)*3);loot.position.set(-.75,mix(.2,.85,l),.62);reach(crk,0,-.75,mix(.2,1.22,l),.62,3);look(crk,0,.04)
   view(.3,2.85,9.6-.45*d,-.06,.02,0);if(d>.55&&d<.85)shake(.02,d)}
  else{let q=d-1.5;lit(L.grove,[0,0,-3]);Z.grove.visible=sky.night.visible=true
   put(pink,0,0,.05,q<.35?4:6,'idle',q*.3);hands(pink,.4,.42,.55,0);look(pink,.14*sin(q*4)*(q<.9?1:0),.1*s((q-.8)*2))
   Z.papers.forEach((m,i)=>{let [a,b,c,e]=m.userData.r,side=i%2?1:-1,u=(q*(.55+.3*c)+b*1.3+.25)%1.3;m.visible=true;m.position.set(side*(1.65+a*1.5)+.25*sin(q*4+i),6.2-u*5.6,-1.6+e*2.4);m.rotation.set(.5*sin(q*5+i),a*1.2-.6,.6*sin(q*3+i*2))})
   view(0,3.2,7.8-.4*q,.0,.04,0)}},
 // 8 the cake she never offered
 d=>{if(d<2){lit(L.salon,[0,0,0]);Z.salon.visible=true;Z.ladder.visible=false;Z.table.visible=Z.cake.visible=true;Z.table.position.set(1.25,0,.2);Z.table.scale.setScalar(.8)
   let no=s((d-.5)*3);put(pink,-.8,0,.2,d<.5?0:7,'idle',d*.4);reach(pink,0,-.85,mix(.3,.85,no),.45,0);reach(pink,1,.5,mix(.3,.62,no),.75,0);look(pink,.3*sin((d-.5)*10)*no*(d<1.5?1:0),.03)
   view(.1,3.0,8.5-.4*d,.02,.1,0)}
  else{let q=d-2;lit(L.study,[0,0,0]);Z.study.visible=true
   put(wri,0,-.9,.05,d<2.7?9:10,'idle',q*.4);let x=-.25+.5*((q*1.3)%1);Z.quill.position.set(x+.05,1.45,.02+.04*sin(q*19));Z.quill.rotation.set(-.3,0,-.5+.12*sin(q*23));W(wri,1,x+.12,1.72,.38,3);W(wri,0,-.6,1.5,.55,0);look(wri,0,.2)
   view(.05,2.15,5.2-.3*q,.16-.08*q,.2,0)}},
 // 9 the march
 d=>{lit(L.march,[0,0,-6]);Z.march.visible=sky.grey.visible=true;Z.fall_rain(d,-3)
  crowdAt(d,Z.women,24,i=>{let row=floor(i/4),c=i%4;return [(c-1.5)*2.5+(row%2?.9:-.4),.07*abs(sin(d*7+i*1.3)),-6.4-row*3.4+d*1.0,.04*sin(i)]})
  for(let [r,x,z,o] of [[wm[0],-1.45,-3.0,0],[wm[1],1.45,-3.6,.4]]){put(r,x,z+d*.85,-x*.06,5,'walk',d*1.3+o);reach(r,o?0:1,(o?-1:1)*.62,1.35,.5,3)}
  view(0,2.6,9.6-.4*d,.06-.03*d,.13,-2.0)},
 // 10 the bow
 d=>{lit(L.dawn,[0,3,0]);Z.balcony.visible=sky.dawn.visible=true
  let bow=s((d-1.15)/.6)*(1-.25*s((d-2.6)/.4))
  put(bal,0,-1.15,0,d<1.15?3:11,'idle',d*.3,4.12);hands(bal,.3,.42,.5,1);bal.body.rotation.x+=.95*bow;look(bal,.2*sin(d*3)*(d<.9?1:0),.3*bow)
  crowdAt(d,Z.below,14,i=>{let row=floor(i/7),c=i%7;return [(c-3)*1.5+row*.7,.07*abs(sin(d*6*(d<1.6?1:.2)+i*2)),.9+row*1.7,PI+(c-3)*.08,.6]})
  view(0,5.55,11.4-.5*d,.08-.05*d,-.08,-.6)},
 // 11 the escape
 d=>{lit(L.night,[0,0,-3]);Z.street.visible=sky.night.visible=true;Z.escape.position.set(2.2,0,-7.5);Z.escape.rotation.y=PI*.62;Z.escape.rij(0);Z.escape.licht(.6)
  if(d<2){let w=s(d/2.0),x=mix(-.55,.25,w),z=mix(.3,-1.0,w),back=s((d-.75)*3)*(1-s((d-1.55)*3))
   put(gov,x,z,mix(.75,.35,w),3,'walk',d*.85);look(gov,-.85*back,0)
   put(son,x+1.3,z+.15,.6,7,'walk',d*1.3);put(dtr,x-1.35,z+.1,.6,3,'walk',d*1.1+.3);W(gov,1,x+.95,1.5,z+.15,1);reach(son,0,-.55,.75,.2,1)
   view(-.3,2.35,9.0-.4*d,.04,.08,-.6)}
  else{let q=d-2,up=s((q-.95)/.35)
   put(post,-.75,0,.32,q<1.2?9:4,'idle',q*.4);noteHand.visible=true;noteHand.position.set(.75,1.8+.05*up,.9);noteHand.rotation.set(-.08,-.1,.05)
   W(post,1,1.5,1.45,.9,3);reach(post,0,-.55,.45,.45,1);look(post,.42*(1-up)+.75*up*0+.6*up,.16*(1-up))
   view(.1,2.25,6.4-.55*q,-.04,.03,0)}},
 // 12 Varennes
 d=>{lit(L.night,[0,0,-3]);Z.varennes.visible=sky.night.visible=true;Z.stopped.position.set(-.2,0,-7);Z.stopped.rotation.y=PI/2;Z.stopped.rij(0);Z.stopped.licht(.6)
  put(gov,0,.1,0,d<.5?3:d<1.6?4:6,'idle',d*.4);put(son,1.45,.4,-.15,4,'idle',d*.3+.4);put(dtr,-1.5,.35,.15,3,'idle',d*.3+.2);reach(gov,0,-.8,.3,.45,1);reach(gov,1,.8,.15,.45,1)
  look(gov,.3*s((d-.8)*3)-.55*s((d-1.6)*3),0)
  men.forEach((r,i)=>{let j=i<2?-1:1,far=i%2,m=s((d-.1*i)/1.1),x=j*mix(5.5,far?1.2:2.55,m),z=far?-3.0:-1.5,lift=s((d-.7)*2)
   put(r,x,z,-j*(far?.2:.55),i<2?5:9,m<1?'walk':'idle',d*1.2+i*.3,far?1.35:0);gunM[i].visible=true;let hand=j<0?1:0
   if(i%2){reach(r,hand,-j*.55,.55,.55,3);gunM[i].position.set(-j*.55,.55,.55);gunM[i].rotation.set(0,0,j*.25)}else{let y=mix(.6,1.55,lift);reach(r,hand,-j*.55,y,.62,3);gunM[i].position.set(-j*.55,y,.66);gunM[i].rotation.set(0,0,0)}})
  view(0,2.75,11.9-.5*d,.0,.11,-.8)},
 // 13 white hair
 d=>{lit(L.inside,[0,0,0]);Z.window_.visible=sky.gold.visible=true
  Z.outsideTrees.forEach((g,i)=>{g.position.set(9-((i*2.6+d*5)%18),-.2,-9-(i%3))})
  put(white,0,0,.08*sin(d*2),d<.9?6:6,'idle',d*.25+.3,.03*abs(sin(d*11)));hands(white,.25,.25,.55);look(white,-.08+.1*s((d-1.2)*2),.04)
  locks.forEach((o,i)=>{let k=s((d-.25-((i*7)%13)/13*1.1)/.35);o.material.color.copy(blond).lerp(wht,k)})
  view(0,2.55,5.6-.45*d,.0,.02,0);cam.position.x+=.025*sin(d*13)},
 // 14 widow
 d=>{lit(L.temple,[0,0,-1]);Z.temple.visible=true;Z.tdoor.rotation.y=0
  put(wid,0,0,0,d<1.6?6:6,'idle',d*.3);put(son,1.55,.45,-.45,6,'idle',d*.3+.4);put(dtr,-1.6,.35,.45,6,'idle',d*.3+.2);reach(wid,0,-.8,.35,.3,1);reach(wid,1,.8,.12,.3,1);reach(son,0,-.55,.6,.5,1);reach(dtr,1,.5,.55,.45,1)
  look(wid,0,.2*s((d-.4)*1.5)-.18*s((d-2)*2));look(son,-.35,-.22);look(dtr,.3,-.12)
  view(0,2.45,8.0-.5*d,.1-.07*d,.06,0)},
 // 15 the son
 d=>{lit(L.temple,[0,0,-1]);Z.temple.visible=true;let o=s(d/.4);Z.tdoor.rotation.y=1.7*o
  let m=s((d-.55)/2.1),x=mix(.35,.6,m),z=mix(-.2,-2.5,m)
  put(son,x,z,mix(-.9,.0,s((d-.55)*2))*(1-s((d-1.2)*2.6))+(-.55)*s((d-1.2)*2.6),d<.55?3:4,m>0&&m<1?'walk':'idle',d*1.2)
  put(gd[0],x+1.05,z-.3,mix(-.9,PI-.35,s((d-.5)*2.4)),9,m>0&&m<1?'walk':'idle',d*.9);W(gd[0],m>0?0:1,x+.45,1.3,z,3);look(gd[0],.8*s((d-1)*2),0)
  put(gd[1],2.35,-2.6,-.5,9,'idle',d*.3)
  let k=s((d-.4)/.5);put(wid,-1.5,.2,.95,6,'idle',d*.4);kneel(wid,.6*k);W(wid,1,x-.35,1.55,z+.15,0);W(wid,0,x-.55,1.9,z+.45,0);reach(son,0,-.75,1.0,.45,0)
  view(.3,2.45,10.1-.4*d,.1-.05*d,.14,-.8)},
 // 16 the cart
 d=>{lit(L.paris,[0,0,-3]);Z.paris.visible=sky.grey.visible=true
  let x=-.95+.55*d;Z.cart.position.set(x,.03*abs(sin(d*9)),-.6);Z.cart.rotation.y=PI/2;Z.wheels.forEach(w=>w.rotation.x=d*.55);Z.cartHorse.stap(d*.55,1)
  put(end,x-.15,-.45,.12,d<1.8?0:6,'idle',d*.3,1.58+.03*abs(sin(d*9)));reach(end,0,-.2,.2,-.45,3);reach(end,1,.2,.2,-.45,3);look(end,-.05,-.04)
  crowdAt(d,Z.watchers,20,i=>{let row=floor(i/10),c=i%10;return [(c-4.5)*1.9+row*.9,0,-6.6-row*2.2,-(c-4.5)*.05]})
  view(x*.55+.4,3.1,8.6-.3*d,-.1+.05*d,.07,-.6)},
 // 17 the last words
 d=>{lit(L.steps,[0,1,0]);Z.steps.visible=sky.grey.visible=true
  let close=d<1,on=s((d-.2)/.4)
  if(!close)crowdAt(d,Z.afar,18,i=>{let row=floor(i/9),c=i%9;return [(c-4)*2.6+row*1.2,0,-9-row*2.4,-(c-4)*.05]});Z.afar.ms.forEach(m=>m.visible=!close)
  put(head,close?1.2:1.45,0,-.6,close?0:d<1.7?4:7,'idle',d*.3,1.0);put(end,close?-.7:-.85,.05,.6,close?0:8,'idle',d*.3+.3,1.0)
  reach(end,0,-.3,.35,.4,1);reach(end,1,.3,.35,.4,1);reach(head,0,-.55,.2,.25,1);reach(head,1,.55,.2,.25,1)
  if(close){foot(head,0,.35,1.09,.5);let fx=mix(-.15,.33,on);foot(end,1,fx,1.23+.35*(1-on),.52);foot(end,0,-1.0,1.09,.1);view(.25,1.25,2.5-.2*d,.04,.5,.45)}
  else{let q=d-1;look(end,.3*s(q*3),-.04+.14*s((q-.5)*3));look(head,-.3*s((q-.3)*3),.05);view(.3,3.0,7.8-.35*q,.03,.04,0)}},
 d=>hook(d-2.5)]
// starting time of every shot
const ST=[0,2.5,5,8,11,14,17,20.5,23.5,27,30,33,37,40,42.5,45.5,48.5,51.5,54]

// ---------- text ----------
let cv=document.createElement('canvas');cv.width=1080;cv.height=1920;let c=cv.getContext('2d');const DARK='#1C1A16',OR='#EE7A3E'
let font=(w,z)=>c.font=`${w} ${z}px Mont`,txt=(q,x,y,col,lw)=>{c.lineJoin='round';c.strokeStyle=DARK;c.lineWidth=lw;if(lw)c.strokeText(q,x,y);c.fillStyle=col;c.fillText(q,x,y)}
function hud(t,yt){
 let n=cards.findLastIndex(q=>q[0]<=t+1e-6),[t0,k,v,p,sub]=cards[n],f=Math.round((t-t0)*30),whole=n==0,a=whole?1:min(1,f/6),lift=whole?0:16*max(0,1-f/9)**2
 let e=s((t-54)/.45)
 if(t>=54){c.globalAlpha=mix(.45,1,e);c.fillStyle='rgba(16,10,26,.74)';c.fillRect(0,0,1080,1920);c.textAlign='center';let Ls=yt?[['Her full story is in',68,'#fff',0],['HISTORA',178,OR,190],['Link in bio',74,'#fff',300]]:[['Comment',84,'#fff',0],['HISTORY',178,OR,176],['and I’ll send you',62,'#fff',292],['her full story',62,'#fff',370]]
  Ls.forEach(([q,z,col,y],i)=>{let k=s((t-54.1-i*.12)/.35);c.globalAlpha=k;c.letterSpacing='-2px';font(800,z*(i==1?1+.025*sin((t-54)*5):1));txt(q,540,810+y+22*(1-k),col,i==1?22:14)});c.globalAlpha=.85*e;c.letterSpacing='0px';font(700,30);txt('@gethistora',540,1340,'#fff',9);c.textAlign='left';c.globalAlpha=1;return}
 c.textBaseline='alphabetic';c.textAlign='left';c.globalAlpha=a;c.letterSpacing='3px';font(700,27);txt(k.toUpperCase(),76,236,'#fff',9)
 c.letterSpacing='-2px';let z=86;font(800,z);let w=c.measureText(v).width;if(w>640){z=floor(z*640/w);font(800,z)}txt(v,74,320+lift,'#fff',15)
 c.letterSpacing='0px';if(p){font(700,26);let w=c.measureText(p).width;c.fillStyle=OR;c.beginPath();c.roundRect(74,344,w+34,44,22);c.fill();c.fillStyle=DARK;c.fillText(p,91,375)}
 c.globalAlpha=.8;font(700,24);c.textAlign='right';txt('@gethistora',920,236,'#fff',8);c.textAlign='left'
 let lines=sub.split('|');c.letterSpacing='-1px';z=60;font(800,z)
 let sw=c.measureText(' ').width+1,Wd=l=>l.split(' ').reduce((q,x)=>q+c.measureText(x.replace('*','')).width+sw,-sw),mw=max(...lines.map(Wd));if(mw>880){z=floor(z*880/mw);font(800,z);sw=c.measureText(' ').width+1}
 let i=0;lines.forEach((l,j)=>{let x=512-Wd(l)/2,y=1385+j*z*1.22;for(let q of l.split(' ')){let o=q.includes('*');q=q.replace('*','');c.globalAlpha=whole?1:cl((f-1-i*2)/5);txt(q,x,y+(whole?0:12*(1-cl((f-1-i*2)/6))**2),o?OR:'#fff',13);x+=c.measureText(q).width+sw;i++}});c.globalAlpha=1;c.letterSpacing='0px'}
await new FontFace('Mont','url(Montserrat.ttf)',{weight:'100 900'}).load().then(f=>document.fonts.add(f))
Z.kingNote.redraw()

function reset(){
 for(let g of Z.sets)g.visible=false;for(let k in sky)sky[k].visible=false;for(let r of all){r.root.visible=false;r.head.visible=true;r.body.scale.setScalar(1);r.cloth.scale.setScalar(1)}
 for(let o of vis)o.visible=false;Z.rain.visible=false;Z.caseN.visible=false;Z.stand.visible=false;Z.note.visible=false;Z.papers.forEach(m=>m.visible=false);Z.doorL.rotation.y=Z.doorR.rotation.y=0
 for(let l of king.limbs)for(let k of ['thigh','shin','boot','knee'])l[k].visible=true}
function paint(){for(let k in sky)sky[k].position.copy(cam.position);render(Object.values(sky).find(q=>q.visible));c.globalAlpha=1;c.drawImage(R.domElement,0,0)}
function draw(t){
 reset();let n=t>=54?18:ST.findLastIndex(q=>q<=t+1e-6);burn(t);S[n](t-(t>=54?54:ST[n]));paint()
 let g=c.createLinearGradient(0,0,0,470);g.addColorStop(0,'#140c2a77');g.addColorStop(1,'#140c2a00');c.fillStyle=g;c.fillRect(0,0,1080,470)
 let b=c.createLinearGradient(0,1240,0,1560);b.addColorStop(0,'#140c2a00');b.addColorStop(.5,'#140c2a55');b.addColorStop(1,'#140c2a00');c.fillStyle=b;c.fillRect(0,1240,1080,320)
 // the flash of the trick
 if(n==7){let d=t-ST[n];if(d>=.5&&d<.65){c.fillStyle=`rgba(255,248,230,${.14*(1-(d-.5)/.15)})`;c.fillRect(0,0,1080,1920)}}
 return n}
window.frame=(i,arg)=>{
 if(i==9999){reset();burn(.6);hook(-1.9);me.head.rotation.set(.02,0,0);me.face.draw(9);view(0,2.9,11,0,0,0);paint()
  let g=c.createLinearGradient(0,150,0,760);g.addColorStop(0,'#140c2acc');g.addColorStop(1,'#140c2a00');c.fillStyle=g;c.fillRect(0,0,1080,760)
  c.textAlign='center';c.textBaseline='alphabetic';for(let [q,y,col,z] of [['WHAT IF YOU WERE',420,'#fff',96],['MARIE',1410,OR,200],['ANTOINETTE?',1585,OR,200]]){c.font=`900 ${z}px Mont`;c.shadowColor='#0008';c.shadowBlur=16;c.shadowOffsetY=9;c.lineJoin='round';c.lineWidth=26;c.strokeStyle=DARK;c.strokeText(q,540,y,960);c.shadowColor='transparent';c.fillStyle=col;c.fillText(q,540,y,960)}
  return cv.toDataURL('image/png')}
 draw(i/30);if(arg!='clean')hud(i/30,arg=='yt');return cv.toDataURL('image/jpeg',.96)}
