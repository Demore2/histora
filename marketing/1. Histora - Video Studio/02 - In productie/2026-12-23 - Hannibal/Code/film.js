// What if you were Hannibal? 56,5 s, 1695 frames. frame(i) draws one finished frame, text included.
import {T,scene,cam,R,light,shot,actor,put,reach,step,fall,mount,free,crowd,fire,burn,puffs,burst,E,B,C,group,join,rod,ink,gold,std,sun,fill,rim,key,V,sin,cos,PI,max,min,abs,floor,exp,hypot,sign,cl,s,mix,rand} from './lib.js'
import {elephant,ox} from './beasts.js'
import * as K from './costumes.js'
import {pass,passCrowd,temple,altar,embers,camp,campCrowd,foot,river,rw,bankCrowd,raft,splash,drops,spray,ledge,rocksF,pebbles,snowPuff,ledgeCrowd,top,topCrowd,marsh,mw,mist,night,nh,far,farP,sneak,dustN,cannae,RN,CN,romans,punic,romB,romT,punB,flags,dustC,senate,ringM,ringP,basket,bk,rome,wall,guard,romeCrowd,zama,dustZ,sea,sw,ship,ship2,mkJar,jars,shards,seaSplash,jarDust,room,shade,table,candle,cup,sky,sets,spear,shieldOn} from './sets.js'
import {setPost,render,faceMats} from './lib.js'
import {viper} from './beasts.js'
export const cards=[
 [0,"Rome's worst",'nightmare','218 BC','What if you were|*Hannibal?'],
 [2.5,'age','9','Carthage, c. 237 BC','your father makes you|swear to *hate|Rome'],
 [6.5,'age','26','Spain, 221 BC','the army picks *you'],
 [9.5,"Rome's navy",'rules the sea','218 BC','so you take|the *mountains'],
 [12.5,'first','a wide river','the Rhône','one elephant|*panics'],
 [16,'the Alps','~15 days','late autumn','rocks above you,|*ice below you'],
 [20,'your army','~26,000','of 46,000 at the Rhône','you lose *thousands|to reach Italy'],
 [22.5,'one eye','goes blind','marshes, 217 BC','an infection.|you *keep marching'],
 [26,'surrounded','2,000 oxen','217 BC','you set fire to|their *horns'],
 [29.5,'that night','you escape','217 BC','Rome chases|the *cows'],
 [32,'Rome sends','~80,000 men','Cannae, 216 BC','their *biggest|army ever'],
 [34.5,'you have','~50,000','Cannae, 216 BC','you let them push in,|then *close the trap'],
 [38.5,'the dead','~50,000','in one day','you send home|their gold *rings'],
 [41,'Rome','at the gates','211 BC','but the walls|*hold'],
 [44,'Zama','202 BC','14 years later','your own elephants|turn. you *lose'],
 [47,'in exile','clay jars','a battle at sea','you throw jars|full of live *snakes'],
 [49.5,'age','~64','Bithynia, c. 183 BC','Rome finds you.|you take *poison'],
 [52.5,'your oath','kept','for life','you never forgave *Rome']]
const END=56.5
let view=(x,y,h,a=0,el=0,z=0,roll=0)=>{let D=h/.7677;shot(x+D*sin(a)*cos(el),y+D*sin(el),z+D*cos(a)*cos(el),x,y,z,42,roll)}

// ---------- cast ----------
let boy=actor(K.boy,.64),dad=actor(K.father),H1=actor(K.young(1)),H=actor(K.young(2)),old=actor(K.aged)
let men=[0,1,2,3].map(n=>actor(K.trooper(n))),grk=[0,1,2].map(n=>actor(K.greek(n))),rom=[0,1,2,3,4,5].map(n=>actor(K.roman(n)))
let el=[elephant(scene),elephant(scene,{saddle:false}),elephant(scene,{cloth:0x24706c}),elephant(scene,{cloth:0x9b4a2c}),elephant(scene,{saddle:false})]
let cows=Array.from({length:11},(_,i)=>ox(scene,[0x7c4a33,0x94603f,0x5d3a30,0xa8794f][i%4]))
rom.forEach(shieldOn)
men.forEach((r,i)=>{if(i!=3)spear(r)});rom.forEach((r,i)=>{if(i<4)spear(r,1,3.4)})
let hornF=cows.map((o,i)=>o.horns.map((h,j)=>{C(h,0x5a3a26,0,-.04,0,.1,.08,.26);for(let k=0;k<7;k++)C(h,0x8a633d,.08*sin(k*.9),.04,.08*cos(k*.9),.02,.02,.26);return fire(h,0,.06,0,.66,i<3&&j==0?14:0)}))
let torch=group(H.limbs[1].palm);C(torch,0x6b4a30,0,.25,0,.05,.045,.95);C(torch,0x8a633d,0,.75,0,.12,.09,.25);fire(torch,0,.8,0,.6,9)
// snow drifts past the lens: soft, out-of-focus near flakes and fine far ones
let fl=group(scene),flakes=Array.from({length:520},(_,i)=>{let o=E(fl,new T.MeshBasicMaterial({color:0xf4f8ff,transparent:true,opacity:.9}),0,0,0,.01+rand()**3*.03);o.userData.p=[rand(),rand(),rand(),rand()];return o})
let snowfall=(t,x,y,z,w=9,wind=2.4)=>{fl.visible=true;flakes.forEach(o=>{let [a,b,c,d]=o.userData.p;o.position.set(x+w*(((a+t*wind*(.05+.05*d))%1)*2-1),y+w*1.1*(1-2*((b+t*(.11+.09*c))%1)),z+w*(c*2-1.1)+.2*sin(t*3+d*9))})}
let horns=rom.slice(4).map(r=>{let g=group(r.head,0,-.52,.98);let c=new T.CatmullRomCurve3([V(0,0,0),V(.05,-.02,.4),V(.45,.05,.62),V(.95,.55,.5),V(1.0,1.25,.4),V(.55,1.75,.5),V(-.02,1.75,.75)]);let br=new T.MeshStandardMaterial({color:0xe6b04a,metalness:.7,roughness:.42,envMapIntensity:1.2});g.add(new T.Mesh(new T.TubeGeometry(c,50,.065,10),br));let b=C(g,new T.MeshStandardMaterial({color:0x9a6420,metalness:.3,roughness:.75}),-.12,1.74,.86,.36,.07,.42);b.rotation.set(1.2,0,.6);g.visible=false;return {g,b}})
let bigRing=group(scene);{let m=new T.Mesh(new T.TorusGeometry(.13,.035,12,28),new T.MeshStandardMaterial({color:0xffc04a,metalness:.9,roughness:.22,envMapIntensity:3}));bigRing.add(m);E(bigRing,new T.MeshPhysicalMaterial({color:0x8c1f32,roughness:.05,clearcoat:1,envMapIntensity:4}),0,.16,0,.085,.06,.07,.1)}
let handJar=mkJar(scene)
let snakes=[['#8a7a4a','#4a3a22','#2a2014','#e2d8b0'],['#b08a50','#6b4426','#3a2414','#efe0b8'],['#5c6450','#2c3024','#14160f','#cfd2ae'],['#a58a62','#59402a','#2c1e14','#eadfc0'],['#6f6a3c','#33301a','#17150c','#d8d2a0'],['#9a6a44','#4c2a1c','#26140e','#ecd6b4']].map((c,i)=>viper(sea,c,i%3))
// world-space reach: hand i of figure r at point p
let reachW=(r,i,x,y,z,mode=1)=>{r.body.updateWorldMatrix(true,false);let p=r.body.worldToLocal(V(x,y,z));reach(r,i,p.x,p.y,p.z,mode)}

// ---------- lighting presets ----------
const VS='#8c98ff',VG='#6a588c'
const L={
 snow:{bg:'#cfd8ea',fog:.0042,sun:['#ffe6c4',3.6,-7.5,5,1.2],fill:['#a9bcff','#8478b4',1.25],rim:['#ffc58a',1.8,8,6,-9],box:15,post:{ap:7,bloom:.16}},
 temple:{bg:'#1c2048',fog:.012,sun:['#8fa8f5',1.15,-6,9,4],fill:['#5258e8','#3a2470',.75],rim:['#8fa8f5',1.6,-5,7,-7],lvl:.62,env:.2,post:{ap:9,bloom:.42,expo:1.15}},
 gold:{bg:'#f7c890',fog:.0042,sun:['#ffbe78',3.6,6,5,3.4],fill:['#b9b4ff','#8a6480',1.0],rim:['#ffb35e',3.2,3,3,-9],post:{ap:8,bloom:.3,ray:.5,rayCol:'#ffb45e'}},
 green:{bg:'#c6d8ea',fog:.0017,sun:['#fff0d2',3.7,-7,7,4.2],fill:['#a9beff','#6d7a4e',1.05],rim:['#ffe6bc',1.5,7,6,-8],box:24,post:{ap:2.2,bloom:.14}},
 river:{bg:'#cfe0ea',fog:.0032,sun:['#fff0d6',3.6,-7,7,4.4],fill:['#a9c0ff','#5e8088',1.05],rim:['#ffe6c0',1.4,7,6,-8],box:22,post:{ap:7,bloom:.16}},
 ledge:{bg:'#cbd6ea',fog:.0055,sun:['#ffe6c0',4,-9,8,6],fill:['#9fb2f5','#6a6096',1.0],rim:['#ffd0a0',1.2,9,4,5],box:22,post:{ap:6,bloom:.16}},
 dawn:{bg:'#ffdcb0',fog:.0024,sun:['#ffcf92',3.7,6,5,1.5],fill:['#a8b4ff','#8a72a4',1.15],rim:['#ffc27c',3.2,2,4,-9],post:{ap:7,bloom:.26,ray:.45,rayCol:'#ffc070'}},
 marsh:{bg:'#a9bfaa',fog:.021,sun:['#f0f2d2',2.5,4,8,-5],fill:['#a5c4c8','#4a5a58',1.05],rim:['#fff0b8',2.4,4,6,-8],lvl:.88,post:{ap:9,bloom:.26,ray:.55,rayCol:'#dfe6b4'}},
 night:{bg:'#27355f',fog:.0085,sun:['#9db4ff',2.1,-4,8,-5.5],fill:['#4a5ad0','#2a2048',.85],rim:['#a8bcff',2.6,-4,7,-9],lvl:.6,env:.18,box:18,post:{ap:8,bloom:.42,expo:1.12,ray:.16,rayCol:'#8fa8ff'}},
 dust:{bg:'#f0d8a8',fog:.0042,sun:['#fff0cc',3.7,-8,8,5],fill:['#b4b8ff','#93705c',1.0],rim:['#ffdca0',1.8,3,6,-8],box:24,post:{ap:7,bloom:.18}},
 senate:{bg:'#3a2440',fog:.008,sun:['#ffd9a0',3.3,7,8,5],fill:['#7a7cf0','#5a3450',.75],rim:['#ffb673',1.4,6,5,-5],lvl:.85,env:.5,post:{ap:9,bloom:.3}},
 dusk:{bg:'#ffa66c',fog:.0052,sun:['#ff9f5c',3.4,6,3.6,3],fill:['#9a92ff','#7a4c78',.95],rim:['#ff9a52',3.6,3,3,-9],lvl:.92,box:20,post:{ap:8,bloom:.34,ray:.6,rayCol:'#ff9850'}},
 sea:{bg:'#c9deec',fog:.0024,sun:['#fff2d8',3.7,-7,8,5],fill:['#a4c0ff','#4a7898',1.05],rim:['#ffe6c0',1.4,7,6,-8],box:18,post:{ap:7,bloom:.16}},
 room:{bg:'#140d1c',fog:.02,sun:['#7f8ce8',.8,-5,8,6],fill:['#5258e8','#3a2048',.55],rim:['#ff9d4a',2.8,3,3,-6],lvl:.72,env:.2,post:{ap:10,bloom:.4,expo:1.12}}}

let all=[boy,dad,H1,H,old,...men,...grk,...rom]
let ele=(k,x,z,yaw,t,o={},y=0)=>{let e=el[k];e.root.visible=true;e.root.position.set(x,y,z);e.root.rotation.set(0,yaw,0);e.pose(t,o);return e}
let cow=(k,x,z,yaw,t,run=1,nod=0,y=0,lit=true)=>{let o=cows[k];o.root.visible=true;o.root.position.set(x,y,z);o.root.rotation.set(0,yaw,0);o.pose(t,run,nod);hornF[k].forEach(f=>f.visible=lit);return o}
let blinkAt=(d,a)=>abs(d-a)<.07
let shake=(k,t)=>{cam.position.x+=k*sin(t*61);cam.position.y+=k*.8*sin(t*47+1);}

function snowPass(p,k,blind){ // p: walk phase, k: 0 far .. 1 close
 light(L.snow);pass.visible=sky.alps.visible=true
 let e=ele(0,0,0,.0+.03*sin(p*3),p,{ear:.55+.25*sin(p*5),curl:.1+.12*sin(p*2.2),mood:0,look:.06*sin(p*2)})
 H.face.blind=blind;mount(H,e,{mood:9,u:p,look:.1*sin(p*1.7),nod:.1})
 ele(2,-3.5,-7.6,.05,p+.3,{ear:.3});ele(3,3.7,-9.6,-.04,p+.6,{ear:.4});mount(men[0],el[2],{mood:7,u:p+.3});mount(men[1],el[3],{mood:0,u:p+.6})
 passCrowd.ms.forEach((m,i)=>m.position.y=.09*abs(sin(p*6+(i>>1)*1.6)))
 view(0,mix(4.35,4.45,k),mix(12.6,9.9,k),mix(.3,.02,k),mix(-.02,-.035,k),.6)
 cam.position.y=max(cam.position.y,1.1);snowfall(p*1.8,cam.position.x*.6,4,cam.position.z*.55,8)
}
const S=[
 d=>{snowPass(d*.52,.62+.38*d/2.5,false)},
 d=>{light(L.temple);temple.visible=sky.moon.visible=true;let two=d>=2,r=s((d-.35)*1.6),q=.03*sin(d*5)
  // he takes the boy's wrist and holds the hand above the altar: no arm ever touches the stone
  put(boy,-1.02,.3,two?.5:.72,two?(d<2.8?3:9):7,'idle',.2,.34);put(dad,.38,-.86,two?-.42:-.36,d<1.1?9:0,'idle',.2,0)
  let hx=mix(-.62,-.36,r),hy=mix(1.12,1.5,r)+q*.4,hz=mix(.3,-.08,r);reachW(boy,1,hx,hy,hz,r>.5?0:1);reachW(dad,0,mix(-.1,hx+.03,s((d-.1)*2.4)),mix(1.3,hy-.09,s((d-.1)*2.4)),mix(-.35,hz-.02,s((d-.1)*2.4)),1)
  dad.head.rotation.x+=.24;dad.head.rotation.y-=two?.1:.14;boy.head.rotation.x+=two?-.2*s((d-2.2)*2):-.1;boy.head.rotation.y+=two?-.2*s((d-2.7)*2):.1
  embers.forEach(o=>{let [a,b,c]=o.userData.p,k=(a+d*(.25+.3*b))%1;o.position.set(.78+(c-.5)*(1+k*2)+.2*sin(d*3+a*9),1.3+k*4.6,(b-.5)*1.2);o.visible=k<.95})
  key.color.set('#ff9c48');key.position.set(1.0,2.3,1.6);key.intensity=7+1.2*sin(d*17);rim.position.set(-5,7,-7)
  if(!two)view(-.2,1.95,8.3-.35*d,-.06+.04*d,.06);else view(-.42,1.95,5.7-.35*(d-2),-.1+.04*(d-2),.1,.1)},
 d=>{light(L.gold);camp.visible=sky.gold.visible=true
  let u=d<1.5?.34+.2*d:.62+.33*s((d-1.5)*1.6);put(H1,0,0,d<1.5?-.1:.12,d<1.5?9:(d<2.1?9:1),'draw',min(u,.98),1.33)
  if(d>=1.5)H1.head.rotation.x-=.08
  let j=x=>.38*abs(sin(d*7.5+x*2.3))
  for(let i=0;i<300;i++){let x=(i%20-9.5)*1.75+.35*sin(i*7),z=-5-floor(i/20)*1.95;campCrowd.set(i,x,j(i)+floor(i/20)*.42,z,.0,1)}campCrowd.done()
  men.slice(0,4).forEach((r,i)=>{let x=[-2.95,3.0,-2.5,2.6][i],z=[.6,.4,-3,-3.2][i];put(r,x,z,PI*0-sign(x)*.55,1,'idle',d+i*.2,j(i*1.7)*.7);let w=.55+.3*sin(d*9+i);reach(r,1,.62,w+.35,.35,3);reach(r,0,-.65,w+.2,.35,0)})
  if(d<1.5)view(0,3.55,10.6-.6*d,.16-.08*d,.03);else view(.3,3.95,8.6-.6*(d-1.5),-.2+.08*(d-1.5),-.08)},
 d=>{light(L.green);foot.visible=sky.day.visible=true
  if(d<1.5){put(H,-.9,1.2,PI+.12,9,'walk',d*.9);H.root.position.z=1.9-d*.9;ele(0,2.7,.2-d*.8,PI-.06,d*.5,{ear:.5});men.slice(0,3).forEach((r,i)=>put(r,-3.2-i*.4+(i==2?6.6+1.2:0),-1.2-i*1.4-d*.8,PI,0,'walk',d*.9+i*.3))
   let k=s(d/1.5);shot(.2,3.3+.9*k,11.4,0,mix(3.9,9.6,k),-9,mix(42,48,k))}
  else{let q=d-1.5;put(H,0,0,.05,q<.45?0:9,'idle',q*.5);H.head.rotation.x-=.22*(1-s(q*1.5));H.head.rotation.y+=.05
   ele(1,2.1,-3.8,-.35,.1,{amp:.1,mood:2,ear:.8,curl:.2,look:-.2});put(men[0],-1.75,-1.1,.35,q<.7?7:3,'idle',q);put(men[2],1.95,-1.25,-.3,q<.6?3:7,'idle',q+.4)
   men[0].head.rotation.y+=.7*s((q-.35)*4);men[2].head.rotation.y-=.75*s((q-.35)*4);men[2].head.rotation.x-=.15
   view(.05,2.75,7.4-.5*q,-.07+.05*q,-.05)}},
 d=>{light(L.river);river.visible=sky.day.visible=true;rw.up(d);let two=d>=2,hit=1.72
  let rk=.05*sin(d*3.4)+(d>1&&!two?-.16*s((d-1)*3)*(1-s((d-1.5)*2.2)):0);raft.position.set(two?2.1:0,.12,two?-8.5:0);raft.rotation.set(.02*sin(d*2.6),two?.25:.12,rk)
  let y=.45,e
  if(!two){let a=max(0,d-1.05),z=0;e=ele(1,.55+(a?2.9*a+.4*a*a:0),-.2+a*.7,-.35+a*.75,d*(a?1.5:.7),{amp:a?1.2:.28,mood:2,ear:.95+.05*sin(d*20),curl:s((d-.35)*2.2),nod:-.14*s(d*2),look:.25*sin(d*9)*(a?0:1)})
   e.root.position.y=.45+(a?3.6*a-7.2*a*a:0);e.root.rotation.z=-.62*s(a*1.6)-rk*.5*0+(a?0:rk);e.root.rotation.x=-.2*sin(min(PI,a*4.5))}
  else{let q=d-2;e=ele(1,-.95+.3*q,-.6+.75*q,.16,d*1.1,{amp:.8,mood:q<.5?2:0,ear:.55+.2*sin(d*5),curl:.98,nod:-.3,blink:blinkAt(q,.75)?1:0},-2.42+.08*sin(d*4))}
  put(H,two?1.35:-1.75,two?-7.2:1.15,two?.0:.75,two?1:(d<1?0:4),d>1.05&&!two?'startle':'idle',!two?min(.5,.17+(d-1.05)):d,.42);if(two)reach(H,1,.7,.95,.35,0)
  if(!two){H.head.rotation.y+=d>1.1?.35:0;put(men[1],-2.5,-1.7,.9,d<1?7:4,'idle',d,.42);H.root.rotation.z=men[1].root.rotation.z=rk}
  burst(splash,two?d-2+.5:d-hit,two?-.6:4.0,.1,two?.5:.6,two?{size:1.2,spread:2,rise:1,op:.35}:{size:3.1,spread:2.8,rise:4.4,life:.95,op:.95})
  drops.forEach(o=>{let [a,b,c]=o.userData.p,k=d-hit;o.visible=k>0&&k<1&&!two;if(o.visible)o.position.set(3.9+cos(a)*(1+3*b)*k*1.8,(4+5*c)*k-8*k*k,.6+sin(a)*(1+3*b)*k*1.4)})
  if(two){let tp=V();e.body.updateWorldMatrix(true,true);e.root.traverse(o=>{});let hd=e.head.children;tp.setFromMatrixPosition(hd[hd.length-1].matrixWorld);spray.forEach((o,i)=>{let k=((d*1.7+i/16)%1);o.visible=d-2>.35;o.position.set(tp.x+.35*k*sin(i*2.4),tp.y+1.7*k-1.1*k*k,tp.z+.35*k*cos(i*2.4));o.scale.setScalar(.16+k*.5);o.material.opacity=.7*(1-k)})}else spray.forEach(o=>o.visible=false)
  if(!two)view(.1+2.5*s((d-.95)*1.5),2.75,10.9+.6*s((d-.95)*1.5),-.16+.05*d,.1);else view(.05,1.25,8.7-.5*(d-2),.05,.1,.0)},
 d=>{light(d<2?L.ledge:{...L.ledge,fog:.011,box:14});ledge.visible=sky.storm.visible=true
  if(d<2){let w=d*.55
   ele(0,-1.6+w*1.5,.15,PI/2,w,{ear:.3});mount(H,el[0],{mood:9,u:w});ele(2,-7.6+w*1.5,.05,PI/2,w+.4,{ear:.25});ele(1,4.7+w*1.5,.1,PI/2,w+.7,{ear:.3});ele(3,10.8+w*1.5,.1,PI/2,w+.2,{ear:.3})
   for(let i=0;i<40;i++){let g=floor(i/5);i<14?ledgeCrowd.set(i,[-16.8,-10.7,-4.5,1.6,7.8,14,20][i>>1]+(i%2?.62:-.62)+w*1.5,.08+.08*abs(sin(w*9+i)),i%2?.35:-.1,PI/2):ledgeCrowd.set(i,0,-90,0)}ledgeCrowd.done()
   rocksF.forEach((o,i)=>{let t0=-.55+i*.24,k=d-t0,x=[2.4,-4.5,6,-.2,-8,3.6,-3,8,.8][i],y0=21,hitT=Math.sqrt((y0-.6)/7);o.visible=k>0;if(k<hitT)o.position.set(x,y0-7*k*k,1.6+.3*sin(i));else{let b=k-hitT;o.position.set(x+b*sin(i*3)*2,.6+4.6*b-9*b*b,1.9+b*5.5)}o.rotation.set(k*5+i,k*3,k*2)})
   pebbles.forEach((o,i)=>{let j=i%9,k=d-(-.55+j*.24)-Math.sqrt(20.4/7),x=[2.4,-4.5,6,-.2,-8,3.6,-3,8,.8][j],a=i*2.4;o.visible=k>0&&k<1.3;o.position.set(x+cos(a)*k*(1.5+i%4),.4+(2.5+i%5)*k-7*k*k,1.7+k*(1+i%3));o.rotation.set(k*9+i,k*7,0)})
   let k=(d-1.15+0)%3;burst(snowPuff,d-1.18,2.4,.4,1.8,{size:2.6,spread:3,rise:2.2,life:1.1,op:.85})
   view(.9-.3*d,1.9-.35*d,20.5-2.6*d,.3-.2*d,.1);snowfall(d,cam.position.x*.7,cam.position.y,cam.position.z*.6,11,3)}
  else{let q=d-2;ledgeCrowd.ms.forEach(m=>m.visible=false);rocksF.forEach(o=>o.visible=false);pebbles.forEach(o=>o.visible=false)
   // the elephant sees him fall, brakes and leans back; it never reaches him
   let st=s(q/.75),go=.55*st;ele(0,-8.55+go,.2,PI/2,go*.9,{amp:1-.95*s((q-.45)*3),ear:q>.5?.98:.4,mood:q>.5?2:0,curl:s((q-.5)*3)*.8+.05,nod:-.12*s((q-.5)*4)});el[0].body.rotation.x-=.07*s((q-.5)*5)*(1-.5*s((q-1)*2));mount(H,el[0],{mood:q<.55?9:4,u:.1,nod:.16})
   let r=men[1],t0=.42;if(q<t0)put(r,-2.9+q*1.6,.25,PI/2-.05,7,'walk',q*1.5,.03);else fall(r,q-t0,{x:-2.23,z:.25,y0:.98,up:2.5,dir:[1.75,.12],spin:-1.32,yaw:PI/2-.05,floorY:.55,g:10.5})
   r.spear.visible=q<t0;put(men[0],-4.6+.35*st,-1.15,PI/2,q<.6?0:4,q<.6?'walk':'startle',q<.6?q*.7:.3)
   burst(snowPuff,q-1.0,-.8,.15,.3,{size:.9,spread:1.9,rise:.8,life:.7,op:.6})
   shot(7.2-.25*q,3.3,2.7,-4.6,2.75,-.35,49);if(q>1&&q<1.3)shake(.03*(1.3-q)*3,d);snowfall(d,2,3,0,6,4)}},
 d=>{light({...L.dawn,fog:.0035,bg:'#e9c6b8',sun:['#ffd2a4',3.0,-6,5,3],post:{...L.dawn.post,ap:3,bloom:.1,ray:0}});top.visible=true;sky.gold.visible=true
  if(d<1.5){put(H,-.1,0,.06,d<.75?6:3,'walk',d*.55);H.head.rotation.x+=.2-.24*s((d-.6)*2);H.head.rotation.z=.06*sin(d*4)
   for(let i=0;i<34;i++){let z=-3.2-i*1.05;topCrowd.set(i,(i%2?1:-1)*(1.5+.5*sin(i*5))+.4*sin(i),0,5-z,PI,.96,0)}topCrowd.done();topCrowd.ms.forEach(m=>m.visible=true)
   put(men[0],-1.85,-1.7,.12,6,'walk',d*.5+.3);put(men[3],1.7,-2.2,-.1,8,'walk',d*.5);top.rotation.y=PI;top.position.z=5
   view(0,2.75,7.6-.4*d,.06-.06*d,-.02);snowfall(d,0,3,1,6,1.6)}
  else{let q=d-1.5;top.rotation.y=0;top.position.z=0;topCrowd.ms.forEach(m=>m.visible=false);light({...L.dawn,fog:.0021,bg:'#ffdcae',sun:['#ffd9a0',3.8,6,6,-3]})
   put(H,-.75,-.3,PI-.35,1,'idle',q);H.head.rotation.y+=.2;ele(0,2.35,-.2,PI-.25,.1,{amp:.1,ear:.7,curl:.75*s(q*2)})
   view(.35,2.9+.2*q,9.8-.7*q,.05,.13)}},
 d=>{light(L.marsh);marsh.visible=sky.fogs.visible=true;mw.up(d*.8);let two=d>=1.5
  mist.forEach((o,i)=>{let [x,y,z]=o.userData.b;o.position.set(x+sin(d*.3+i)*1.5+d*.4,y,z)})
  if(!two){ele(0,.1+.05*sin(d*2),0,.12,d*.42,{amp:.7,ear:.3,curl:.05,blink:blinkAt(d,.6)},-.85);mount(H,el[0],{mood:6,u:d*.42,nod:.16+.05*sin(d*3),look:.1*sin(d*2)});H.head.rotation.z=.16*sin(d*2.4);H.face.draw(6,.62,0)
   put(men[2],-2.9,-2.5,.2,6,'walk',d*.5,-.75);put(men[0],2.95,-3.6,-.1,6,'walk',d*.5+.4,-.75);view(0,3.65,10.9-.6*d,.18-.1*d,-.02)}
  else{let q=d-1.5;ele(0,0,0,.05,.63+q*.42,{amp:.6,ear:.3,curl:0},-.85);mount(H,el[0],{mood:6,u:.63+q*.42,nod:.12-.2*s((q-.7)*2)});let shut=q<.85;H.face.blind=!shut;H.face.draw(q<.85?6:9,shut?1:0,shut?0:.03*sin(q*5));H.head.rotation.z=shut?.1*sin(q*9)*(1-q):0
   key.color.set('#ffe0a8');key.position.set(2,6,4.5);key.intensity=22;view(0,4.4,6.7-.45*q,.1-.07*q,-.02,.6)}},
 d=>{light(L.night);night.visible=sky.moon.visible=true;sneak.ms.forEach(m=>m.visible=false);H.face.blind=true;let two=d>=2;farUpd(d,two?1:.0)
  if(!two){let lit=d>.72;key.color.set('#ff9a4a');key.position.set(.3,3.4,2.4);key.intensity=lit?14:7
   put(H,-1.05,-.1,.42,lit?10:9,'idle',d*.5);let k=s(d*1.7)*(1-.6*s((d-.9)*3));reach(H,1,mix(.6,.72,k),mix(.3,.62,k),.5,3);torch.visible=true;torch.rotation.z=PI-.5*k;H.head.rotation.y+=.12*s((d-1)*3)
   let o=cow(0,1.05,.35,-.5,.02,.05,-.1+.1*sin(d*2),0,lit);o.root.scale.setScalar(1.22);if(lit)o.head.rotation.x=-.32*s((d-.8)*5);cow(1,2.7,-2.2,-.6,.1,.05,0,0,d>1.25);cow(2,-3.1,-2.6,.5,.2,.05,.1,0,d>1.5);put(men[3],.35,-2.6,.1,1,'idle',d)
   view(.05,2.5,7.6-.45*d,.07-.05*d,.02)}
  else{let q=d-2;torch.visible=false;cows.forEach((_,i)=>{let row=floor(i/3),x=((i%3)-1)*2.1+(row%2?.9:-.2)+.3*sin(i*4);cow(i,x*(1+row*.12),-1.5-row*3.4+q*5.2,.12*sin(i*3),q*2.3+i*.27,1,0,nh(x,-1-row*3.4)*.5)})
   burst(dustN,.35+q*.5,0,.2,1,{size:2.6,spread:5,rise:1,life:2.2,op:.3});key.color.set('#ff9a4a');key.position.set(0,3,4);key.intensity=13
   shot(.4-.3*q,1.25,8.6,0,2.15,-3,50);shake(.022,d);setPost({fd:7.5,ap:5})}},
 d=>{light(L.night);night.visible=sky.moon.visible=true;sneak.ms.forEach(m=>m.visible=true);farUpd(d+3,1);let o=cow(0,1.55,.8,-.62,.02,.06,.05*sin(d*7),.05,true);o.root.scale.setScalar(1.22)
  rom.slice(0,2).forEach((r,i)=>{let k=s(d*2.4),x=mix(-4.6,-.75,k)-i*1.25;put(r,x+(i?-.05:0),i?-1.5:.0,mix(1.2,.55,k),d<.5?9:d<1.2+.2*i?4:7,d<.42?'run':'idle',d<.42?d*2:d);r.shield.visible=false;r.spear.visible=true;reach(r,1,.62,.35,.4,3);r.head.rotation.y+=d>.6?.28:0;r.head.rotation.x+=d>.6?.1:0;if(i==0&&d>1.35)r.head.rotation.y-=.9*s((d-1.35)*4);if(i==1&&d>1.45)r.head.rotation.y+=.45*s((d-1.45)*4)})
  cow(1,3.1,-2.7,-1.1,.1,.05,.12,0,true);cow(2,-3.6,-4.8,1.2,.1,.05,0,0,true)
  for(let i=0;i<26;i++){let x=-15+i*.95+d*1.9;sneak.set(i,x,nh(x,-19)+.08*abs(sin(d*8+i)),-19,PI/2,.95,.12)}sneak.done()
  key.color.set('#ff9a4a');key.position.set(.3,3.2,3.2);key.intensity=13;view(-.2,2.3,8.9-.4*d,-.06+.05*d,.035)},
 d=>{light({...L.dust,box:24});cannae.visible=sky.dust.visible=true;helms(0xe0b058,0xd9c9a0);punic.ms.forEach(m=>m.visible=false);romans.ms.forEach(m=>m.visible=true);romT.ms.forEach(m=>m.visible=false);punB.ms.forEach(m=>m.visible=false)
  let z=d*1.5;rom.slice(0,5).forEach((r,i)=>{let x=(i-2)*1.72;put(r,x,z-abs(i-2)*.35,0,9,'walk',d*1.0+(i%2)*.02);reach(r,0,-.3,.12,.72,3);r.shield.visible=true;if(i<4)reach(r,1,.68,.2,.25,3)})
  for(let i=0;i<RN;i++){let c=i%50,w=floor(i/50),x=(c-24.5)*1.55+floor(c/10)*.9-1.8,y=.1*abs(sin(d*PI*2)),Z=z-3.1-w*1.75;if(w<12&&abs(c-24.5)<15){romB.set((w*30+c-10),x,y,Z,0);romans.set(i,0,-60,0)}else romans.set(i,x,y,Z,0)}romans.done();romB.done();romB.ms.forEach(m=>m.visible=true)
  flags.forEach((g,i)=>{g.visible=true;g.position.set((i-4)*5.2+1.1,0,z-5.4-(i%3)*3);g.rotation.z=.05*sin(d*5+i)})
  burst(dustC,.5+d*.4,0,.1,z+1,{size:3,spread:11,rise:.8,life:2.8,op:.35});let k=s(d/2.5);shot(mix(-.6,.6,k),mix(2.1,10.5,k),z+mix(9.6,15.5,k),0,mix(3,3.3,k),z-mix(3,16,k),44)},
 d=>{light({...L.dust,box:34,fog:.0012,post:{ap:0,bloom:.12}});cannae.visible=true;romB.ms.forEach(m=>m.visible=false);romans.ms.forEach(m=>m.visible=true);punic.ms.forEach(m=>m.visible=true);romT.ms.forEach(m=>m.visible=false);punB.ms.forEach(m=>m.visible=false)
  if(d<2.5){helms(0xc22b36,0xf6ecd2);flags.forEach(g=>g.visible=false);let k=s((d-.1)/1.5),w=s((d-.95)/1.35),Z=.46
   for(let i=0;i<RN;i++){let c=i%30,r=floor(i/30),x=(c-14.5)*.62*(1-.27*w),b=5.4*k*cos(x/9.2*1.35)*(r<25?max(0,1-(25-r)/34):1);romans.set(i,x+.06*sin(i*3+d*12)*w,0,(r-25)*.62*(1-.16*w)+b-2.4,w*(c<4?-1.3:c>25?1.3:r<4?PI:0),Z)}
   let n=0;for(let l=0;l<5;l++)for(let i=0;i<60;i++){let u=i/59*2-1;punic.set(n++,u*11.4*(1-.12*w),0,mix(17.2-4.6*(1-u*u),13.0+5.6*(1-u*u)-3.2*w*u*u,k)+l*.72,PI,Z+.03)}
   for(let sd of [-1,1])for(let l=0;l<5;l++)for(let i=0;i<34;i++)punic.set(n++,sd*(mix(12.6,8.0,w)+l*.72),0,mix(15.5-i*.36,12.2-i*.76,w),sd*-PI/2*w+PI*(1-w),Z+.03)
   for(let l=0;l<4;l++)for(let i=0;i<50;i++){let u=i/49*2-1,q=s((d-1.05)/.95);punic.set(n++,mix(sign(u||1)*15+u*2,u*10.4,q),0,mix(-22-l,-16.6-l*.78+1.5*u*u,q),0,Z+.05)}
   for(;n<CN;n++)punic.set(n,0,-50,0);romans.done();punic.done();burst(dustC,d-1.0,0,1,0,{size:5,spread:13,rise:1,life:2.4,op:.22})
   let D=80-9*d;cam.fov=42;cam.updateProjectionMatrix();cam.up.set(sin(.16-.1*d),0,-cos(.16-.1*d));cam.position.set(0,D,1.5);cam.lookAt(0,0,.5)}
  else{let q=d-2.5,c=s(q*1.05);light(L.dust);sky.dust.visible=true;flags.forEach((g,i)=>{g.visible=i<3;g.position.set((i-1)*2.6+.6,0,-2.9-i%2);g.rotation.z=.12*sin(q*6+i)})
   ;[0,1,2,3,4].forEach(i=>{let r=rom[i],x=[-1.75,.05,1.8,-.95,1.0][i]*(1-.08*c),z=[.5,1.15,.45,-1.0,-1.1][i];put(r,x,z,[-.5,.1,.55,-.2,.25][i]+.15*sin(q*5+i),[3,4,3,4,3][i],'idle',q*2);r.head.rotation.y+=.45*sin(q*6+i*2);r.shield.visible=i!=1;if(i!=1)reach(r,0,-.4,.2,.65,3);if(r.spear){r.spear.visible=true;reach(r,1,.62,.2,.4,3)}})
   romans.ms.forEach(m=>m.visible=false);punic.ms.forEach(m=>m.visible=false);romT.ms.forEach(m=>m.visible=true);punB.ms.forEach(m=>m.visible=true)
   for(let i=0;i<40;i++){let a=i*2.4,rr=1.3+Math.sqrt(i)*.42;romT.set(i,rr*sin(a)*1.1,.05*sin(q*9+i),-3.4+rr*cos(a)*.62,a,1)}romT.done()
   // the ring: the same figures at the same size, shields up, stepping in
   let n=0;for(let l=0;l<4;l++){let N=[22,28,34,40][l];for(let i=0;i<N;i++){let a=i/N*2*PI+l*.12,rr=mix(7.6,5.35,c)+l*1.75,z=rr*cos(a)*.98-.9;if(z>(l?2.2:5.2)||z>2&&abs(rr*sin(a))<1.5)continue;punB.set(n++,rr*sin(a),.07*abs(sin(q*10+i)),z,a+PI,1)}}for(;n<150;n++)punB.set(n,0,-60,0);punB.done()
   burst(dustC,.6+q*.6,0,.2,0,{size:2.6,spread:6,rise:.8,life:2.6,op:.22});view(0,1.5,12.8-1.2*q,.1-.12*q,.56);shake(.012,d)}},
 d=>{light(L.senate);senate.visible=true;let tilt=s(d*2.2)
  put(men[2],-1.35,-1.0,.62,9,'idle',d*.5);men[2].spear.visible=false;reach(men[2],1,.7,.62,.62,3);reach(men[2],0,.1,.42,.78,3);basket.position.set(-.32,2.05+.1*sin(d*9)*tilt,-.12);basket.rotation.set(.35*tilt,0,-1.95*tilt);bk.visible=d<1.6
  put(old,1.75,-1.9,-.32,d<.8?7:4,'idle',d);old.head.rotation.x+=.22;reach(old,0,-.55,.75*s((d-.7)*3)+.1,.5,0)
  let o=new T.Object3D;ringP.forEach((p,i)=>{let k=d-p.t,x=.35+p.r*cos(p.a),z=.45+p.r*sin(p.a)*.8;if(k<0)o.position.set(0,-9,0);else{let T0=.52,q=min(1,k/T0),b=max(0,k-T0);o.position.set(mix(.22,x,q),q<1?mix(2.05,p.y,q*q):p.y+max(0,1.1*b-5.5*b*b)*p.v,mix(0,z,q));let w=q<1?k*14:T0*14;o.rotation.set(q<1&&b<.2?p.s+w:PI/2+.45*sin(p.s),p.s,p.s*.3)}o.updateMatrix();ringM.setMatrixAt(i,o.matrix)});ringM.instanceMatrix.needsUpdate=true
  key.color.set('#ffd08a');key.position.set(.4,2.4,2.2);key.intensity=9;view(.1,2.15,7.9-.7*d,.05-.05*d,.12+.03*d,.0)},
 d=>{light(L.dusk);rome.visible=sky.dusk.visible=true;H.face.blind=true
  if(d<1.5){put(H,-.35,0,PI+.1,9,'ride',d*.12);H.head.rotation.y+=.12;for(let i=0;i<40;i++)romeCrowd.set(i,(i%2?1:-1)*(2.7+(i%10>>1)*1.35),0,-.5-floor(i/10)*2,PI);romeCrowd.done();romeCrowd.ms.forEach(m=>m.visible=true);view(0,5.2+.3*d,13.6-1.2*d,.06,.03)}
  else{let q=d-1.5;romeCrowd.ms.forEach(m=>m.visible=true);for(let i=0;i<40;i++)romeCrowd.set(i,(i%2?1:-1)*(2.4+(i%10>>1)*1.35),0,-3-floor(i/10)*2,0);romeCrowd.done();rome.rotation.y=0
   put(H,0,0,.12-.1*q,q<.8?9:6,'ride',.2+q*.1);H.head.rotation.x+=-.12+.3*s((q-.75)*2.5);H.head.rotation.y-=.1;wall.visible=false;view(0,3.95,7.8-.5*q,-.1+.07*q,-.03)}
  wall.visible=d<1.5;guard.ms.forEach(m=>m.visible=d<1.5)},
 d=>{light({...L.dust,bg:'#f5cf98',sun:['#ffe0ae',3.8,-8,7,4],box:20,post:{ap:7,bloom:.22,ray:.4,rayCol:'#ffd08a'}});zama.visible=sky.dust.visible=true
  if(d<1){horns.forEach((h,i)=>{h.g.visible=true;let r=rom[4+i],p=1+.2*max(0,sin(d*20+i));put(r,i?1.3:-1.35,i?-.7:.2,i?-.28:.2,5,'idle',d);h.b.scale.set(p,p,p);r.shield.visible=false;reach(r,1,.6,.72,.62,3);reach(r,0,-.55,.55,.6,3);r.head.rotation.x-=.12;r.body.scale.setScalar(1+.02*sin(d*20))});view(.05,2.9,8.7-.7*d,.1-.1*d,-.04)}
  else{let q=d-1;H.face.blind=true;[0,1,2,3,4].forEach(k=>{let x=[1.35,-2.9,4.3,-5.6,7.4][k],z=[-10.5,-12.5,-15,-19,-21][k]+q*6.6;ele(k,x*(1-.05*q),z,.06*sin(k*3),q*1.35+k*.23,{amp:1.45,ear:1,curl:.55+.4*sin(q*6+k),mood:2,look:.12*sin(q*8+k)})})
   let t=s((q-.45)*4);put(H,-.55+.0*q,mix(1.0,1.0+3.2*max(0,q-.7),1),mix(PI,.12,t),q<.7?9:4,q>.75?'run':q>.4?'startle':'idle',q>.75?q*2.1:.3)
   burst(dustZ,.5+q*.55,0,.2,-13+q*6.4,{size:4.2,spread:9,rise:2,life:2.6,op:.4});view(.1,3.3,11.2-.2*q,.03,.05,1.0+2.4*max(0,q-.8));shake(.012+.016*q,d)}},
 d=>{light(L.sea);sea.visible=sky.day.visible=true;sw.up(d+3);let by=sw.h(0,0,d+3)*.5+.1,two=d>=1;jars.forEach(g=>g.visible=false);snakes.forEach(q=>q.g.visible=false);shards.forEach(o=>o.visible=false)
  if(!two){ // your own deck: you throw the first jar
   ship2.position.set(0,by,0);ship2.rotation.set(0,.12,.02*sin(d*2));ship.position.set(6.5,.1,-27);ship.rotation.set(0,-.4,0)
   let u=s(d*1.6),th=s((d-.62)*5);old.face.blind=true;put(old,.1,.75,.05+.25*th,d<.55?10:9,'idle',.2,by+.95);old.body.rotation.x+=-.12*u+.34*th
   let JY=by+.95+1.42-.34*u,JZ=1.72-.1*u; // held low in front of the chest, then slung out over the rail
   if(d<.7){let w=.03*sin(d*40)*u;handJar.visible=true;handJar.position.set(.1+w,JY,JZ);handJar.rotation.set(.3*u,.3,w*3);reachW(old,1,.46,JY-.02,JZ-.12,3);reachW(old,0,-.26,JY-.02,JZ-.12,3)}
   else{let k=d-.7;handJar.visible=true;handJar.position.set(.1+3.2*k,JY+7.5*k-9*k*k,JZ+13*k);handJar.rotation.set(-k*11,0,k*5);reachW(old,1,.7,JY+.85*s(k*9),1.55,0);reachW(old,0,-.45,JY+.7*s(k*9),1.55,0)}
   men.slice(0,3).forEach((r,i)=>{r.spear.visible=false;put(r,[-1.75,1.95,-3.4][i],[-.5,-.75,-.2][i],[.3,-.35,.5][i],d<.7?9:1,'idle',d,by+.95);if(i==1){let g=jars[0];g.visible=true;reachW(r,0,1.55,by+1.95,.05,3);reachW(r,1,2.3,by+1.95,.05,3);g.position.set(1.93,by+2.1,.12);g.rotation.set(0,.4,0)}else reach(r,1,.62,.5+.5*s((d-.7)*5),.4,3)})
   view(.1,2.75+by,8.2-.45*d,-.14+.1*d,.03,.4);return}
  let q=d-1;ship.position.set(0,by,0);ship.rotation.set(0,.12,.02*sin(d*2));ship2.position.set(-6.2,.1*sin(d*2),-17);ship2.rotation.set(0,.5,0)
  old.face.blind=true;put(old,-4.6,-15.4,.35,1,'idle',d,1.1);reach(old,1,.6,1.0+.1*sin(d*12),.3,3)
  let land=[.15,.4,.6,.8,1.05],at=[[-.5,.75],[2.0,-.1],[-2.5,.3],[1.2,.95],[.5,-.75]]
  jars.forEach((g,i)=>{let k=q-land[i]+.85;g.visible=k>0&&k<.85;let u=k/.85,[x,z]=at[i];g.position.set(mix(x-4,x,u),by+1.2+4.2*u*(1-u)*1.9+(1-u)*2.6,mix(z-11,z,u));g.rotation.set(-k*7,k*3,k*9)})
  shards.forEach((o,i)=>{let j=i%5,k=q-land[j],[a,b,c]=o.userData.p,[x,z]=at[j];o.visible=k>0;if(k>0){let f=min(k,.5);o.position.set(x+cos(a)*(.5+1.7*b)*f*1.6,by+.96+max(0,(1.6+3.2*c)*f-8.2*f*f),z+sin(a)*(.4+1.2*b)*f*1.3);o.rotation.set(f*14*b+a,f*9,f*11*c)}})
  burst(jarDust,q-.15,at[0][0],by+1.2,at[0][1],{size:.8,spread:1.2,rise:.6,life:.6,op:.4})
  snakes.forEach((v,i)=>{let j=i%5,k=q-land[j]-.02;if(k<0)return;let [x,z]=at[j],yaw=[.15,-.75,.8,-.25,.35,.55][i];v.g.visible=true;let m=.45*s(k*2)+.35*k;v.g.position.set(x+sin(yaw)*m+(i==5?-1.4:0),by+.905,z+cos(yaw)*m*.6);v.g.rotation.y=yaw;v.g.scale.setScalar(.4+1.3*s(k*4));v.pose(d*1.3+i*1.7,[.95,.25,.9,0,.5,0][i]*s(k*2.6),.8)})
  let t0=.82,[g0,g1,g2]=grk;if(q<t0)put(g0,-1.35,-.35,.35,q<.2?7:4,q>.22?'startle':'idle',q>.22?min(.5,.17+(q-.22)):.2,by+.95);else{fall(g0,q-t0,{x:-1.35,z:-.3,y0:by+1.95,up:3.9,dir:[-.7,-3.6],spin:-1.8,yaw:.15,floorY:-1.6,g:10.5});reach(g0,0,-.7,1.1,.2,0)}
  let hop=max(0,q-.42);put(g1,.95,-1.35,-.05,q<.4?0:4,q>.42?'startle':'idle',q>.42?.45:.2,by+.95+(hop?.42*abs(sin(hop*8.5)):0));put(g2,2.95,-.65,-.45,q<.5?7:3,q>.65?'run':'idle',q>.65?q*2.2:.3,by+.95);if(q>.65)g2.root.rotation.y+=.7*sin(q*6)
  burst(seaSplash,q-t0-.5,-1.8,.4,-3.9,{size:1.1,spread:1.5,rise:2.8,life:.8,op:.75});view(.1,1.62+by,10.0-.5*q,.1-.08*q,.27,.3)},
 d=>{light(L.room);room.visible=true;old.face.blind=true;let dead=s((d-2.3)/.65);put(old,-.35,0,.14,d<.9?0:d<1.7?6:11,'sit',.75);old.pr.seat.visible=false
  old.head.rotation.x+=.1+.12*s((d-.5)*2)*(1-s((d-1.5)*2))+.1*dead;old.head.rotation.y+=d<.6?.55*(1-s((d-.3)*4)):0;reach(old,1,.5,.42,.78,3);reach(old,0,-.45,.24,.8,1)
  old.limbs[1].palm.add(bigRing);bigRing.visible=true;bigRing.position.set(0,-.13,.1);bigRing.rotation.set(.2,.3*sin(d*2),PI)
  shade.forEach((g,i)=>{let a=s((d-.15-i*.22)*2.5);g.position.x=mix(3.9,1.1+i*.75,a);g.position.y=.05*abs(sin(d*8+i))*(a<1?1:0)})
  key.color.set('#ffb468');key.position.set(-1.6,2.6,3.4);key.intensity=7*(1-dead*.96);rim.intensity*=1-.6*dead;fill.intensity*=1-.45*dead;candle.scale.setScalar(.36*(1-.97*dead));candle.visible=dead<.92
  view(.15,1.98,7.4-.5*d,-.06+.04*d,.06)},
 d=>{snowPass((d-4)*.52+0,mix(0,.62,s(d/4)),true)}]
let helms=(a,b)=>{romans.ms[2].material.color.setHex(a);punic.ms[2].material.color.setHex(b)}
function farUpd(t,on){far.visible=on>0;if(!on)return;let o=new T.Object3D;farP.forEach(([x,z,r],i)=>{let X=((x+t*(1.2+r)+23+46)%46)-23;o.position.set(X,nh(X,z)+1.25+.15*abs(sin(t*8+r*9)),z);o.scale.setScalar(.75+.35*sin(t*14+r*20));o.updateMatrix();far.setMatrixAt(i,o.matrix)});far.instanceMatrix.needsUpdate=true}

// ---------- text ----------
let cv=document.createElement('canvas');cv.width=1080;cv.height=1920;let c=cv.getContext('2d');const DARK='#1C1A16',OR='#EE7A3E'
let font=(w,z)=>c.font=`${w} ${z}px Mont`,txt=(q,x,y,col,lw)=>{c.lineJoin='round';c.strokeStyle=DARK;c.lineWidth=lw;if(lw)c.strokeText(q,x,y);c.fillStyle=col;c.fillText(q,x,y)}
function hud(t,yt){
 let n=cards.findLastIndex(q=>q[0]<=t+1e-6),[t0,k,v,p,sub]=cards[n],f=round30(t-t0),whole=n==0,a=whole?1:min(1,f/6),lift=whole?0:16*max(0,1-f/9)**2
 let e=s((t-54)/.45) // last 2.5 s: the picture goes dark, one clear call
 if(e>0){c.globalAlpha=e;c.fillStyle='rgba(16,10,26,.74)';c.fillRect(0,0,1080,1920);c.textAlign='center';let L=yt?[['His full story is in',62,'#fff',0],['HISTORA',178,OR,190],['Link in bio',74,'#fff',300]]:[['Comment',84,'#fff',0],['HISTORY',178,OR,176],['and I’ll send you',62,'#fff',292],['his full story',62,'#fff',370]]
  L.forEach(([q,z,col,y],i)=>{let k=s((t-54.1-i*.12)/.35);c.globalAlpha=k;c.letterSpacing='-2px';font(800,z*(i==1?1+.025*sin((t-54)*5):1));txt(q,540,810+y+22*(1-k),col,i==1?22:14)});c.globalAlpha=.85*e;c.letterSpacing='0px';font(700,30);txt('@gethistora',540,1340,'#fff',9);c.textAlign='left';c.globalAlpha=1;return}
 c.textBaseline='alphabetic';c.textAlign='left';c.globalAlpha=a;c.letterSpacing='3px';font(700,27);txt(k.toUpperCase(),76,236,'#fff',9)
 c.letterSpacing='-2px';let z=86;font(800,z);let w=c.measureText(v).width;if(w>640){z=floor(z*640/w);font(800,z)}txt(v,74,320+lift,'#fff',15)
 c.letterSpacing='0px';if(p){font(700,26);let w=c.measureText(p).width;c.fillStyle=OR;c.beginPath();c.roundRect(74,344,w+34,44,22);c.fill();c.fillStyle=DARK;c.fillText(p,91,375)}
 c.globalAlpha=.8;font(700,24);c.textAlign='right';txt('@gethistora',920,236,'#fff',8);c.textAlign='left'
 let lines=sub.replace('hate|Rome','hate Rome').split('|');c.letterSpacing='-1px';z=60;font(800,z)
 let sp=c.measureText(' ').width+1,W=l=>l.split(' ').reduce((q,x)=>q+c.measureText(x.replace('*','')).width+sp,-sp),mw=max(...lines.map(W));if(mw>880){z=floor(z*880/mw);font(800,z);sp=c.measureText(' ').width+1}
 let i=0;lines.forEach((l,j)=>{let x=512-W(l)/2,y=1385+j*z*1.22;for(let q of l.split(' ')){let o=q[0]=='*';q=q.replace('*','');c.globalAlpha=whole?1:cl((f-2-i*3)/5);txt(q,x,y+(whole?0:12*(1-cl((f-2-i*3)/6))**2),o?OR:'#fff',13);x+=c.measureText(q).width+sp;i++}});c.globalAlpha=1;c.letterSpacing='0px'}
let round30=x=>Math.round(x*30)
await new FontFace('Mont','url(Montserrat.ttf)',{weight:'100 900'}).load().then(f=>document.fonts.add(f))

function draw(t){
 for(let g of sets)g.visible=false;for(let k in sky)sky[k].visible=false;for(let r of all){r.root.visible=false;free(r);if(r.spear)r.spear.visible=true;if(r.shield)r.shield.visible=true;r.body.scale.setScalar(1)}
 for(let e of el)e.root.visible=false;for(let o of cows){o.root.visible=false;o.root.scale.setScalar(1)}fl.visible=false;torch.visible=false;bigRing.visible=handJar.visible=false;old.face.blind=false;pebbles.forEach(o=>o.visible=false);horns.forEach(h=>h.g.visible=false);H.face.blind=false;top.rotation.y=0;top.position.z=0;ledgeCrowd.ms.forEach(m=>m.visible=true)
 let n=cards.findLastIndex(q=>q[0]<=t+1e-6);burn(t);S[n](t-cards[n][0]);for(let k in sky)sky[k].position.copy(cam.position)
 render(Object.values(sky).find(q=>q.visible));c.globalAlpha=1;c.drawImage(R.domElement,0,0)
 let g=c.createLinearGradient(0,0,0,470);g.addColorStop(0,'#140c2a4d');g.addColorStop(1,'#140c2a00');c.fillStyle=g;c.fillRect(0,0,1080,470)
 return n}
window.frame=(i,arg)=>{
 if(i==9999){ // cover: title inside y 320-1600
  draw(1.9);view(0,4.75,8.6,.1,-.05,.6);cam.position.y=max(cam.position.y,1);sky.alps.position.copy(cam.position);render(sky.alps);c.drawImage(R.domElement,0,0)
  let g=c.createLinearGradient(0,150,0,760);g.addColorStop(0,'#140c2a99');g.addColorStop(1,'#140c2a00');c.fillStyle=g;c.fillRect(0,0,1080,760)
  c.textAlign='center';c.textBaseline='alphabetic';for(let [q,y,col,z] of [['WHAT IF YOU WERE',445,'#fff',104],['HANNIBAL?',605,OR,168]]){c.font=`900 ${z}px Mont`;c.shadowColor='#0008';c.shadowBlur=16;c.shadowOffsetY=9;c.lineJoin='round';c.lineWidth=26;c.strokeStyle=DARK;c.strokeText(q,540,y,940);c.shadowColor='transparent';c.fillStyle=col;c.fillText(q,540,y,940)}
  return cv.toDataURL('image/png')}
 draw(i/30);if(arg!='clean')hud(i/30,arg=='yt');return cv.toDataURL('image/jpeg',.96)}
