// Proef: onderdelen uit alle drie de pakketten in een scene, op 1080 x 1920, met de gewone lib/env/rig van een video.
// node render.cjs samen.js ../QA/beelden 0,30,60 0   (0-89 straat, 90-179 strand, 180-269 kasteel)
import {T,scene,cam,R,light,shot,actor,put,render} from './lib.js'
import {time,surf,sky,trees} from './env.js'
import * as O from './oorlog.js'
import * as G from './gebouwen.js'
import * as Q from './vervoer.js'
import * as Z from './zee.js'
import * as A from './oudheid.js'
import * as K from './costumes.js'
const {sin,cos,PI}=Math,set=()=>{let g=new T.Group;g.visible=false;scene.add(g);return g}
O.oog.cam=cam;scene.add(cam)
const lucht=sky(scene,{zen:'#4f8fdc',hor:'#f3e6cf',sun:[-.55,.55,.6],cover:.42,off:[7,2]});lucht.visible=true
const vlak=(p,c,k,w=900,d=900)=>{let m=new T.Mesh(new T.PlaneGeometry(w,d),surf(c,`float a=fb(wP*.3,px*.3,5),b=fb(wP*4.,px*4.,4);diffuseColor.rgb*=.6+.4*a+.3*b;`,{k}));m.rotation.x=-PI/2;m.receiveShadow=true;p.add(m);return m}
const zet=(g,x,z,yaw=0,y=0)=>{g.position.set(x,y,z);g.rotation.y=yaw;return g}
// 1: straat in puin
const straat=set();vlak(straat,0x9a8a74,'straat')
const links=G.straat(straat,[[G.stadshuis1900Ruine,{}],[G.stadshuis1900,{seed:3}],[G.huisJaren40Ruine,{}]]);zet(links,-10,-20,PI/2)
const rechts=G.straat(straat,[[G.huisJaren40,{}],[G.vakwerkhuisRuine,{}],[G.stadshuis1900Ruine,{seed:5}]]);zet(rechts,11,-20,-PI/2)
const tank=zet(O.tank(straat),-2.6,-12),auto=zet(Q.auto(straat),5.6,-19,.2),jeep=zet(O.jeep(straat),5.4,-3,-.15),knal=zet(O.explosie(straat),2,-46),jager=zet(O.jager(straat),0,-40,0,30)
// 2: strand
const strand=set(),zand=vlak(strand,0xd8b47c,'zand',400,160);zand.rotation.x=-PI/2-.095;zand.position.set(0,80*.095-1.3,80)
const zee=Z.zeewater(strand),boot=Z.landingsboot(strand),schip=Z.oorlogsschip(strand),bunker=zet(G.bunker(strand),20,40,PI+.5,2.5),truck=zet(O.truck(strand),-10,31,PI-.5,1.65);truck.rotation.x=.095
// 3: beleg
const beleg=set();vlak(beleg,0x8f9a5c,'gras');const kasteel=G.kasteel(beleg),kat=zet(A.katapult(beleg),-7,62,PI),toren=zet(A.belegeringstoren(beleg),17,46,PI),wagen=zet(Q.paardEnWagen(beleg),7,69,PI-.5)
trees(beleg,Array.from({length:50},(_,i)=>{let a=i*2.4,d=90+(i*37%60);return [cos(a)*d,-.2,sin(a)*d-20,2.4]}))
const S=[0,1,2].map(n=>actor(O.kostuum.soldaat(n))),B=[actor(K.civ(0)),actor(K.civ(2))]
const dag=(b,at)=>light({bg:'#dfe0d2',fog:.0016,sun:['#ffe6bd',3.6,-5,8,6],fill:['#b9caff','#7d7a56',1.2],rim:['#ffe0b0',1.3,6,6,-8],box:b,at,env:.4,post:{ap:0,bloom:.16}})
window.frame=i=>{let k=Math.floor(i/90),t=(i%90)/30;time.value=t;[straat,strand,beleg].forEach((g,n)=>g.visible=n==k);[...S,...B].forEach(r=>{if(r.root.parent!==scene)scene.add(r.root);r.root.visible=false})
 if(k==0){dag(30,[0,0,-10]);tank.position.z=-12+2*t;tank.rij(2*t);tank.koepel(.35*sin(t));tank.schot(t-1.9);jeep.rij(0);auto.stuur(.2);knal.toon(t-.7);jager.position.z=-60+22*t;jager.gestel(0);jager.motor(t)
  tank.luik(1);O.zet(S[1],tank.plek.commandant,{mood:9});put(S[0],-6.6,6,.5,9,'idle',t*.4);put(B[0],2.6,3.4,-.5,4,'idle',t*.4);shot(.4,6.5,30-t,.4,9,-10,50)}
 if(k==1){dag(46,[0,3,14]);zee.U.am.value=.085;zee.U.ks.value.set(13.6,.095,1);zee.drijf(boot,0,0,0,{k:.6});zee.drijf(schip,-26,-62,.9);zee.schepen([{o:boot,snelheid:.05},{o:schip,snelheid:.5}]);boot.klep(1);schip.richten(null,0,0);schip.radar(t);schip.rook(t+9)
  S.forEach((r,n)=>{let z=17+n*3.6+t*3,x=[-2,2.2,0][n];put(r,x,z,0,5,'run',(t*3/2.24)%1+n*.3,(z-13.6)*.095)});shot(5,9,48,-2,4.5,2,50)}
 if(k==2){dag(60,[0,8,30]);kasteel.ophaalbrug(1);kasteel.vaandels(t);t<1.2?kat.span(1):kat.gooi(t-1.2);toren.rijd(t);toren.vaan(t);wagen.rij(t*2);put(B[0],-2.6,68,PI+.4,9,'point',.4);put(B[1],1,71,PI-.2,2,'idle',t*.4);shot(3-t,12,104,1,14,30,50)}
 render(lucht);return R.domElement.toDataURL('image/jpeg',.93)}
