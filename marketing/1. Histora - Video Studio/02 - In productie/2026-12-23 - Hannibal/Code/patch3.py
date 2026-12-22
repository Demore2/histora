b=open('beasts.js',encoding='utf-8').read()
b=b.replace("group(head,i*.082,.038,.02);E(e,0x15100f,0,0,0,.032)","group(head,i*.066,.034,.035);E(e,0x15100f,0,0,0,.029)").replace("i*.008,.002,.004,.028)","i*.007,.002,.004,.025)").replace("i*.029,.002,.01,.007,.022,.007)","i*.027,.002,.01,.006,.019,.006)").replace("-i*.004,.026,0,.04,.013,.05)","-i*.004,.024,0,.036,.012,.046)").replace("tg.rotation.x=.2*sin(t*31)","tg.rotation.x=.35+.2*sin(t*31)")
open('beasts.js','w',encoding='utf-8').write(b)
c=open('costumes.js',encoding='utf-8').read()
c=c.replace("for(let i=0;i<9;i++)E(h,0x221a22,1.0*Math.sin(i*.7),.98,.95*Math.cos(i*.7),.26,.2,.26)","for(let i=0;i<14;i++)E(h,0x2a2028,.9*Math.sin(i*.45),.74,.88*Math.cos(i*.45),.24,.17,.24);E(h,0x2a2028,0,.86,0,.8,.34,.8)")
open('costumes.js','w',encoding='utf-8').write(c)
f=open('film.js',encoding='utf-8').read()
i=f.index("let set=()=>"); j=f.index("// ---------- cast ----------"); f=f[:i]+'''let view=(x,y,h,a=0,el=0,z=0,roll=0)=>{let D=h/.7677;shot(x+D*sin(a)*cos(el),y+D*sin(el),z+D*cos(a)*cos(el),x,y,z,42,roll)}

'''+f[j:]
f=f.replace("import {skyMaterial,makeGrass,makeTerrain,makeFlowers,fbm2,vnoise,groundTex,rng} from '../QA/nature.mjs'","import {pass,passCrowd,temple,altar,embers,camp,campCrowd,foot,river,rw,bankCrowd,raft,splash,drops,spray,ledge,rocksF,pebbles,snowPuff,ledgeCrowd,top,topCrowd,marsh,mw,mist,night,nh,far,farP,sneak,dustN,cannae,RN,CN,romans,punic,romB,romT,punB,flags,dustC,senate,ringM,ringP,basket,bk,rome,wall,guard,romeCrowd,zama,dustZ,sea,sw,ship,ship2,mkJar,jars,shards,seaSplash,jarDust,room,shade,table,candle,cup,sky,sets,spear,shieldOn} from './sets.js'\nimport {setPost,render,faceMats} from './lib.js'\nimport {viper} from './beasts.js'")
# cast
f=f.replace("[0,1,2,3,0,1].map(n=>actor(K.trooper(n)))","[0,1,2,3].map(n=>actor(K.trooper(n))),grk=[0,1,2].map(n=>actor(K.greek(n)))")
i=f.index("for(let r of rom){let g="); j=f.index("// ---------- skies ----------")
f=f[:i]+'''rom.forEach(shieldOn)
men.forEach((r,i)=>{if(i!=3)spear(r)});rom.forEach((r,i)=>{if(i<4)spear(r,1,3.4)})
let hornF=cows.map((o,i)=>o.horns.map((h,j)=>{C(h,0x5a3a26,0,-.04,0,.1,.08,.26);for(let k=0;k<7;k++)C(h,0x8a633d,.08*sin(k*.9),.04,.08*cos(k*.9),.02,.02,.26);return fire(h,0,.06,0,.66,i<3&&j==0?14:0)}))
let torch=group(H.limbs[1].palm);C(torch,0x6b4a30,0,.25,0,.05,.045,.95);C(torch,0x8a633d,0,.75,0,.12,.09,.25);fire(torch,0,.8,0,.6,9)
// snow drifts past the lens: soft, out-of-focus near flakes and fine far ones
let fl=group(scene),flakes=Array.from({length:520},(_,i)=>{let o=E(fl,new T.MeshBasicMaterial({color:0xf4f8ff,transparent:true,opacity:.9}),0,0,0,.01+rand()**3*.03);o.userData.p=[rand(),rand(),rand(),rand()];return o})
let snowfall=(t,x,y,z,w=9,wind=2.4)=>{fl.visible=true;flakes.forEach(o=>{let [a,b,c,d]=o.userData.p;o.position.set(x+w*(((a+t*wind*(.05+.05*d))%1)*2-1),y+w*1.1*(1-2*((b+t*(.11+.09*c))%1)),z+w*(c*2-1.1)+.2*sin(t*3+d*9))})}
let horns=rom.slice(4).map(r=>{let g=group(r.head,0,-.52,.98);let c=new T.CatmullRomCurve3([V(0,0,0),V(.05,-.02,.4),V(.45,.05,.62),V(.95,.55,.5),V(1.0,1.25,.4),V(.55,1.75,.5),V(-.02,1.75,.75)]);let br=new T.MeshStandardMaterial({color:0xe6b04a,metalness:.8,roughness:.3,envMapIntensity:3});g.add(new T.Mesh(new T.TubeGeometry(c,50,.065,10),br));let b=C(g,br,-.12,1.74,.86,.36,.07,.42);b.rotation.set(1.2,0,.6);g.visible=false;return {g,b}})
let bigRing=group(scene);{let m=new T.Mesh(new T.TorusGeometry(.13,.035,12,28),new T.MeshStandardMaterial({color:0xffc04a,metalness:.9,roughness:.22,envMapIntensity:3}));bigRing.add(m);E(bigRing,new T.MeshPhysicalMaterial({color:0x8c1f32,roughness:.05,clearcoat:1,envMapIntensity:4}),0,.16,0,.085,.06,.07,.1)}
let handJar=mkJar(scene)
let snakes=[['#8a7a4a','#4a3a22','#2a2014','#e2d8b0'],['#b08a50','#6b4426','#3a2414','#efe0b8'],['#5c6450','#2c3024','#14160f','#cfd2ae'],['#a58a62','#59402a','#2c1e14','#eadfc0'],['#6f6a3c','#33301a','#17150c','#d8d2a0'],['#9a6a44','#4c2a1c','#26140e','#ecd6b4']].map((c,i)=>viper(sea,c,i%3))
// world-space reach: hand i of figure r at point p
let reachW=(r,i,x,y,z,mode=1)=>{r.body.updateWorldMatrix(true,false);let p=r.body.worldToLocal(V(x,y,z));reach(r,i,p.x,p.y,p.z,mode)}

'''+f[f.index("// ---------- lighting presets"):]
# lights
i=f.index("const L={"); j=f.index("let all=[")
f=f[:i]+'''const VS='#8c98ff',VG='#6a588c'
const L={
 snow:{bg:'#cfd8ea',fog:.0042,sun:['#ffe6c4',3.6,-7.5,5,1.2],fill:['#a9bcff','#8478b4',1.25],rim:['#ffc58a',1.8,8,6,-9],box:15,post:{ap:7,bloom:.16}},
 temple:{bg:'#1c2048',fog:.012,sun:['#8fa8f5',1.15,-6,9,4],fill:['#5258e8','#3a2470',.75],rim:['#8fa8f5',1.6,-5,7,-7],lvl:.62,env:.2,post:{ap:9,bloom:.42,expo:1.15}},
 gold:{bg:'#f7c890',fog:.0042,sun:['#ffbe78',3.6,6,5,3.4],fill:['#b9b4ff','#8a6480',1.0],rim:['#ffb35e',3.2,3,3,-9],post:{ap:8,bloom:.3,ray:.5,rayCol:'#ffb45e'}},
 green:{bg:'#c6d8ea',fog:.0022,sun:['#fff0d2',3.7,-7,7,4.2],fill:['#a9beff','#6d7a4e',1.05],rim:['#ffe6bc',1.5,7,6,-8],box:24,post:{ap:6,bloom:.14}},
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

'''+f[j:]
f=f.replace("...men,...rom]","...men,...grk,...rom]")
R=lambda a,b,n=1:(f.count(a)>=1 or print('MIST',a[:70])) and None
def rep(a,b):
    global f
    if a not in f: print('MIST',a[:90]); return
    f=f.replace(a,b)
rep(" pass.children[0].position.x=0\n","")
rep("passCrowd.ms.forEach(m=>m.position.y=.09*abs(sin(p*6)))","passCrowd.ms.forEach((m,i)=>m.position.y=.09*abs(sin(p*6+(i>>1)*1.6)))")
rep("light({...L.snow,box:13})","light(L.snow)")
# scene 1: father guides the boy's hand above the altar
i=f.index(" d=>{light(L.temple)"); j=f.index(" d=>{light(L.gold)")
f=f[:i]+''' d=>{light(L.temple);temple.visible=sky.moon.visible=true;let two=d>=2,r=s((d-.35)*1.6),q=.03*sin(d*5)
  put(boy,-1.42,.36,two?.75:.85,two?(d<2.8?3:9):7,'idle',.2,.34);put(dad,-1.62,-.86,two?.42:.5,d<1.1?9:0,'idle',.2,0)
  let hx=mix(-.98,-.6,r),hy=mix(1.12,1.66,r)+q*.4,hz=mix(.42,.2,r);reachW(boy,1,hx,hy,hz,r>.5?0:1);reachW(dad,1,hx-.1,hy-.08,hz-.12,1);reachW(dad,0,-2.1,1.15,.1,0)
  dad.head.rotation.x+=.24-.1*r;dad.head.rotation.y+=two?0:.12*sin(d*2);boy.head.rotation.x+=two?-.22*s((d-2.2)*2):.1;boy.head.rotation.y+=two?-.35*s((d-2.7)*2):-.3*(1-r)
  embers.forEach(o=>{let [a,b,c]=o.userData.p,k=(a+d*(.25+.3*b))%1;o.position.set(.67+(c-.5)*(1+k*2)+.2*sin(d*3+a*9),1.3+k*4.6,(b-.5)*1.2);o.visible=k<.95})
  key.color.set('#ff9c48');key.position.set(.75,2.2,1.3);key.intensity=17+2.2*sin(d*17);rim.position.set(-5,7,-7)
  if(!two)view(-.42,2.0,8.5-.35*d,.02+.05*d,.05);else view(-.95,1.98,5.5-.3*(d-2),.14-.05*(d-2),.03,.1)},
'''+f[j:]
rep("(d<1.5?9:(d<2.1?9:1),'draw',min(u,.98),1.33)","(d<1.5?9:(d<2.1?9:1),'draw',min(u,.98),1.33)") if "(d<1.5?9:(d<2.1?9:1),'draw',min(u,.98),1.33)" in f else None
rep("campCrowd.set(i,x,j(i)+floor(i/20)*.42+.5,z,.0)}campCrowd.done()","campCrowd.set(i,x,j(i)+floor(i/20)*.42,z,.0,1)}campCrowd.done()")
i=f.index("  for(let i=0;i<200;i++){let x=(i%20-9.7)"); j=f.index("\n",i); f=f[:i]+f[j+1:]
rep("for(let i=0;i<260;i++){let x=(i%20-9.5)*1.5+.3*sin(i*7),z=-5-floor(i/20)*1.7","for(let i=0;i<300;i++){let x=(i%20-9.5)*1.75+.35*sin(i*7),z=-5-floor(i/20)*1.95")
rep("men[2],1.95,-1.25,-.3","men[2],1.95,-1.25,-.3")
# river: feet of the raft world stays, crowd on bank
rep("light(d<2?L.ledge:{...L.ledge,fog:.03,box:12});ledge.visible=true;sky.alps.visible=d<2","light(d<2?L.ledge:{...L.ledge,fog:.011,box:14});ledge.visible=sky.storm.visible=true")
rep("ledgeCrowd.set(i,-26+g*6.05+(i%5)*.62+w*1.5+(g>3?.0:0)-.2,.05+.08*abs(sin(w*9+i)),.1+.5*(i%2),PI/2)","ledgeCrowd.set(i,-26.6+g*6.05+(i%5)*.95+w*1.5,.08+.08*abs(sin(w*9+i)),-.25+.75*(i%2),PI/2,.92)")
rep("o.rotation.set(k*5+i,k*3,k*2)})","o.rotation.set(k*5+i,k*3,k*2)})\n   pebbles.forEach((o,i)=>{let j=i%9,k=d-(-.55+j*.24)-Math.sqrt(20.4/7),x=[2.4,-4.5,6,-.2,-8,3.6,-3,8,.8][j],a=i*2.4;o.visible=k>0&&k<1.3;o.position.set(x+cos(a)*k*(1.5+i%4),.4+(2.5+i%5)*k-7*k*k,1.7+k*(1+i%3));o.rotation.set(k*9+i,k*7,0)})")
rep("rocksF.forEach(o=>o.visible=false)\n   ele(0,-6.9+q*.75,.35,PI/2,q*.6,{ear:q>.55?.95:.4,mood:q>.5?2:0,curl:q>.6?.35:.1});mount(H,el[0],{mood:q<.55?9:4,u:q*.6,nod:.16})","rocksF.forEach(o=>o.visible=false);pebbles.forEach(o=>o.visible=false)\n   // the elephant sees him fall, brakes and leans back; it never reaches him\n   let st=s(q/.75),go=.55*st;ele(0,-8.55+go,.2,PI/2,go*.9,{amp:1-.95*s((q-.45)*3),ear:q>.5?.98:.4,mood:q>.5?2:0,curl:s((q-.5)*3)*.8+.05,nod:-.12*s((q-.5)*4)});el[0].body.rotation.x-=.07*s((q-.5)*5)*(1-.5*s((q-1)*2));mount(H,el[0],{mood:q<.55?9:4,u:.1,nod:.16})")
rep("put(men[0],-4.9+q*.5,-1.0,PI/2,q<.6?0:4,'walk',q*.7)","put(men[0],-4.6+.35*st,-1.15,PI/2,q<.6?0:4,q<.6?'walk':'startle',q<.6?q*.7:.3)")
rep("shot(7.7-.25*q,3.9,1.35,-3.6,3.05,-.1,51)","shot(7.2-.25*q,3.3,2.7,-4.6,2.75,-.35,49)")
rep("(d<1.5?sky.alps:sky.gold).visible=true\n","sky.gold.visible=true\n")
rep("light({...L.dawn,fog:.0013,bg:'#fbe6c4',sun:['#ffe0b0',3.2,6,7,5]})","light({...L.dawn,fog:.0021,bg:'#ffdcae',sun:['#ffd9a0',3.8,6,6,-3]})")
rep("light(L.marsh);marsh.visible=true","light(L.marsh);marsh.visible=sky.fogs.visible=true")
f=f.replace("light(L.night);night.visible=true","light(L.night);night.visible=sky.moon.visible=true")
rep("o.root.scale.setScalar(1.22);if(lit)","o.root.scale.setScalar(1.22);if(lit)")
rep("rom.slice(0,2).forEach((r,i)=>{let k=s(d*2.4)","rom.slice(0,2).forEach((r,i)=>{let k=s(d*2.4)")
# Cannae: near rows are the real figure
rep("for(let i=0;i<RN;i++){let c=i%50,w=floor(i/50);romans.set(i,(c-24.5)*1.55+floor(c/10)*.9-1.8,.1*abs(sin(d*PI*2+w*.0)),z-3.1-w*1.75,0)}romans.done()","for(let i=0;i<RN;i++){let c=i%50,w=floor(i/50),x=(c-24.5)*1.55+floor(c/10)*.9-1.8,y=.1*abs(sin(d*PI*2)),Z=z-3.1-w*1.75;if(w<12&&abs(c-24.5)<15){romB.set((w*30+c-10),x,y,Z,0);romans.set(i,0,-60,0)}else romans.set(i,x,y,Z,0)}romans.done();romB.done();romB.ms.forEach(m=>m.visible=true)")
rep("light({...L.dust,box:34,fog:.002});cannae.visible=true;","light({...L.dust,box:34,fog:.0012,post:{ap:0,bloom:.12}});cannae.visible=true;romB.ms.forEach(m=>m.visible=false);")
i=f.index("  else{let q=d-2.5;light(L.dust);flags"); j=f.index(" d=>{light(L.senate)")
f=f[:i]+'''  else{let q=d-2.5,c=s(q*1.05);light(L.dust);sky.dust.visible=true;flags.forEach((g,i)=>{g.visible=i<3;g.position.set((i-1)*2.6+.6,0,-2.9-i%2);g.rotation.z=.12*sin(q*6+i)})
   ;[0,1,2,3,4].forEach(i=>{let r=rom[i],x=[-1.75,.05,1.8,-.95,1.0][i]*(1-.08*c),z=[.5,1.15,.45,-1.0,-1.1][i];put(r,x,z,[-.5,.1,.55,-.2,.25][i]+.15*sin(q*5+i),[3,4,3,4,3][i],'idle',q*2);r.head.rotation.y+=.45*sin(q*6+i*2);r.shield.visible=i!=1;if(i!=1)reach(r,0,-.4,.2,.65,3);if(r.spear){r.spear.visible=true;reach(r,1,.62,.2,.4,3)}})
   romans.ms.forEach(m=>m.visible=false);punic.ms.forEach(m=>m.visible=false);romT.ms.forEach(m=>m.visible=true);punB.ms.forEach(m=>m.visible=true)
   for(let i=0;i<40;i++){let a=i*2.4,rr=1.3+Math.sqrt(i)*.42;romT.set(i,rr*sin(a)*1.1,.05*sin(q*9+i),-3.4+rr*cos(a)*.62,a,1)}romT.done()
   // the ring: the same figures at the same size, shields up, stepping in
   let n=0;for(let l=0;l<4;l++){let N=[22,28,34,40][l];for(let i=0;i<N;i++){let a=i/N*2*PI+l*.12,rr=mix(7.6,5.35,c)+l*1.75,z=rr*cos(a)*.98-.9;punB.set(n++,rr*sin(a),.07*abs(sin(q*10+i)),z,a+PI,1)}}for(;n<150;n++)punB.set(n,0,-60,0);punB.done()
   burst(dustC,.6+q*.6,0,.2,0,{size:2.6,spread:6,rise:.8,life:2.6,op:.22});view(0,1.35,13.6-1.2*q,.1-.12*q,.5);shake(.012,d)}},
'''+f[j:]
rep("punic.ms.forEach(m=>m.visible=false);romans.ms.forEach(m=>m.visible=true)\n","punic.ms.forEach(m=>m.visible=false);romans.ms.forEach(m=>m.visible=true);romT.ms.forEach(m=>m.visible=false);punB.ms.forEach(m=>m.visible=false)\n")
rep("punic.ms.forEach(m=>m.visible=true)\n","punic.ms.forEach(m=>m.visible=true);romT.ms.forEach(m=>m.visible=false);punB.ms.forEach(m=>m.visible=false)\n")
rep("rome.visible=sky.gold.visible=true","rome.visible=sky.dusk.visible=true")
rep("light({...L.dust,bg:'#f5cf98',sun:['#ffe6bc',3.3,-8,11,7],box:18})","light({...L.dust,bg:'#f5cf98',sun:['#ffe0ae',3.8,-8,7,4],box:20,post:{ap:7,bloom:.22,ray:.4,rayCol:'#ffd08a'}})")
# sea: Hannibal throws, then the enemy deck
i=f.index(" d=>{light(L.sea)"); j=f.index(" d=>{light(L.room)")
f=f[:i]+''' d=>{light(L.sea);sea.visible=sky.day.visible=true;sw.up(d+3);let by=sw.h(0,0,d+3)*.5+.1,two=d>=1;jars.forEach(g=>g.visible=false);snakes.forEach(q=>q.g.visible=false);shards.forEach(o=>o.visible=false)
  if(!two){ // your own deck: you throw the first jar
   ship2.position.set(0,by,0);ship2.rotation.set(0,.12,.02*sin(d*2));ship.position.set(6.5,.1,-27);ship.rotation.set(0,-.4,0)
   let u=s(d*1.6),th=s((d-.62)*5);put(old,.1,.75,.05+.25*th,d<.55?10:9,'idle',.2,by+.95);old.face.blind=true;old.body.rotation.x+=-.12*u+.34*th
   if(d<.74){let hy=by+.95+mix(1.5,2.75,u),hz=1.35-.3*u;reachW(old,1,.62,hy,hz,3);reachW(old,0,-.42,hy,hz,3);handJar.visible=true;handJar.position.set(.1,hy+.12,hz+.12);handJar.rotation.set(.1*sin(d*20),0,.12*sin(d*13))}
   else{let k=d-.74;reachW(old,1,.75,by+2.5,1.9,0);reachW(old,0,-.55,by+2.35,1.9,0);handJar.visible=true;handJar.position.set(.1+1.8*k,by+3.7+3.2*k-5*k*k,1.5+17*k);handJar.rotation.set(k*9,0,k*4)}
   men.slice(0,3).forEach((r,i)=>{r.spear.visible=false;put(r,[-1.75,1.95,-3.4][i],[-.5,-.75,-.2][i],[.3,-.35,.5][i],d<.7?9:1,'idle',d,by+.95);if(i==1){let g=jars[0];g.visible=true;reachW(r,0,1.55,by+1.95,.05,3);reachW(r,1,2.3,by+1.95,.05,3);g.position.set(1.93,by+2.1,.12);g.rotation.set(0,.4,0)}else reach(r,1,.62,.5+.5*s((d-.7)*5),.4,3)})
   view(.1,2.75+by,8.2-.45*d,-.14+.1*d,.03,.4);return}
  let q=d-1;ship.position.set(0,by,0);ship.rotation.set(0,.12,.02*sin(d*2));ship2.position.set(-6.2,.1*sin(d*2),-17);ship2.rotation.set(0,.5,0)
  put(old,-4.6,-15.4,.35,1,'idle',d,1.1);reach(old,1,.6,1.0+.1*sin(d*12),.3,3);old.face.blind=true
  let land=[.15,.4,.6,.8,1.05],at=[[-.55,1.35],[2.0,-.2],[-2.2,.7],[1.3,1.45],[.4,-1.3]]
  jars.forEach((g,i)=>{let k=q-land[i]+.85;g.visible=k>0&&k<.85;let u=k/.85,[x,z]=at[i];g.position.set(mix(x-4,x,u),by+1.2+4.2*u*(1-u)*1.9+(1-u)*2.6,mix(z-11,z,u));g.rotation.set(-k*7,k*3,k*9)})
  shards.forEach((o,i)=>{let j=i%5,k=q-land[j],[a,b,c]=o.userData.p,[x,z]=at[j];o.visible=k>0;if(k>0){let f=min(k,.5);o.position.set(x+cos(a)*(.5+1.7*b)*f*1.6,by+.96+max(0,(1.6+3.2*c)*f-8.2*f*f),z+sin(a)*(.4+1.2*b)*f*1.3);o.rotation.set(f*14*b+a,f*9,f*11*c)}})
  burst(jarDust,q-.15,at[0][0],by+1.2,at[0][1],{size:.8,spread:1.2,rise:.6,life:.6,op:.4})
  snakes.forEach((v,i)=>{let j=i%5,k=q-land[j]-.02;if(k<0)return;let [x,z]=at[j],yaw=[.15,-.75,.8,-.25,.35,.55][i];v.g.visible=true;let m=.45*s(k*2)+.35*k;v.g.position.set(x+sin(yaw)*m+(i==5?-1.4:0),by+.905,z+cos(yaw)*m*.6);v.g.rotation.y=yaw;v.g.scale.setScalar(.35+.75*s(k*4));v.pose(d*1.3+i*1.7,[.95,.25,.9,0,.5,0][i]*s(k*2.6),.8)})
  let t0=.82,[g0,g1,g2]=grk;if(q<t0)put(g0,-1.35,-.35,.35,q<.2?7:4,q>.22?'startle':'idle',q>.22?min(.5,.17+(q-.22)):.2,by+.95);else{fall(g0,q-t0,{x:-1.35,z:-.3,y0:by+1.95,up:4.2,dir:[-2.6,1.2],spin:1.7,yaw:-.7,floorY:-1.6,g:10.5});reach(g0,0,-.7,1.1,.2,0)}
  let hop=max(0,q-.42);put(g1,.95,-1.35,-.05,q<.4?0:4,q>.42?'startle':'idle',q>.42?.45:.2,by+.95+(hop?.42*abs(sin(hop*8.5)):0));put(g2,2.95,-.65,-.45,q<.5?7:3,q>.65?'run':'idle',q>.65?q*2.2:.3,by+.95);if(q>.65)g2.root.rotation.y+=.7*sin(q*6)
  burst(seaSplash,q-t0-.62,-3.1,.25,1.6,{size:1.2,spread:1.4,rise:2.4,life:.8,op:.6});view(.2,2.35+by,9.4-.5*q,.1-.08*q,.2,.3)},
'''+f[j:]
rep("light(L.room);room.visible=true","light(L.room);room.visible=true;old.face.blind=true")
rep("candle.children.at(-1).visible=dead<.9","candle.visible=dead<.92")
# text
rep(" [52.5,'your oath','kept','for life','Comment *HISTORY|and I’ll send you his full story']]"," [52.5,'your oath','kept','for life','you never forgave *Rome']]")
rep("[47,'in exile','clay jars','a battle at sea','full of live *snakes']","[47,'in exile','clay jars','a battle at sea','you throw jars|full of live *snakes']")
rep(" if(yt&&n==cards.length-1)sub='His full story is|in *Histora. Link in bio'\n",''' let e=s((t-54)/.45) // last 2.5 s: the picture goes dark, one clear call
 if(e>0){c.globalAlpha=e;c.fillStyle='rgba(16,10,26,.74)';c.fillRect(0,0,1080,1920);c.textAlign='center';let L=yt?[['His full story is in',62,'#fff',0],['HISTORA',178,OR,190],['Link in bio',74,'#fff',300]]:[['Comment',84,'#fff',0],['HISTORY',178,OR,176],['and I’ll send you',62,'#fff',292],['his full story',62,'#fff',370]]
  L.forEach(([q,z,col,y],i)=>{let k=s((t-54.1-i*.12)/.35);c.globalAlpha=k;c.letterSpacing='-2px';font(800,z*(i==1?1+.025*sin((t-54)*5):1));txt(q,540,810+y+22*(1-k),col,i==1?22:14)});c.globalAlpha=.85*e;c.letterSpacing='0px';font(700,30);txt('@gethistora',540,1340,'#fff',9);c.textAlign='left';c.globalAlpha=1;return}
''')
rep("z=n==cards.length-1?53:60;font(800,z)","z=60;font(800,z)")
rep("whole=n==0||n==cards.length-1","whole=n==0")
rep("R.render(scene,cam);c.globalAlpha=1;c.drawImage(R.domElement,0,0)\n let g=c.createRadialGradient(540,900,420,540,900,1250);g.addColorStop(0,'#1d103000');g.addColorStop(1,'#140c2a88');c.fillStyle=g;c.fillRect(0,0,1080,1920)\n g=c.createLinearGradient(0,0,0,470);g.addColorStop(0,'#140c2a66')","render(Object.values(sky).find(q=>q.visible));c.globalAlpha=1;c.drawImage(R.domElement,0,0)\n let g=c.createLinearGradient(0,0,0,470);g.addColorStop(0,'#140c2a4d')")
rep("draw(1.9);light(L.snow);view(0,4.75,8.6,.1,-.05,.6);cam.position.y=max(cam.position.y,1);R.render(scene,cam)","draw(1.9);view(0,4.75,8.6,.1,-.05,.6);cam.position.y=max(cam.position.y,1);sky.alps.position.copy(cam.position);render(sky.alps)")
rep("bigRing.visible=false;","bigRing.visible=handJar.visible=false;old.face.blind=false;pebbles.forEach(o=>o.visible=false);")
i=f.index("const sets=["); j=f.index("\n",i); f=f[:i]+f[j+1:]
open('film.js','w',encoding='utf-8').write(f)
