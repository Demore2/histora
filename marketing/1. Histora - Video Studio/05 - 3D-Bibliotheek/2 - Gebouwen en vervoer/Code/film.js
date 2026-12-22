// Demofilm zonder geluid: alles wat beweegt. Render: bash film.sh
import {T,scene,light,shot,render,R,actor,put,reach,burn,mix,s as zs,puffs,burst} from './lib.js'
import * as K from './costumes.js'
import * as G from './gebouwen.js'
import * as Q from './vervoer.js'
import {sky,surf,trees} from './env.js'
const {sin,cos,PI,min,max}=Math,cl=x=>min(1,max(0,x))
let dagL=sky(scene,{zen:'#4f8fdc',hor:'#f3e6cf',sun:[-.55,.55,.6],cover:.42,off:[7,2]}),hemel=sun=>sky(scene,{zen:'#081028',hor:'#24345f',sunCol:'#9db2ea',belly:'#141c3c',sun,cover:.3,off:[8,3],night:true}),nachtA=hemel([.09,.42,-1]),nachtB=hemel([.72,.40,-1]) // maan per shot in vrije lucht
let grond=new T.Mesh(new T.PlaneGeometry(900,900),surf(0x8f9a5c,`float a=fb(wP*.22,px*.22,5),b=fb(wP*4.,px*4.,4),c=fb(wP*.05+3.,px,3);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.33,.19),smoothstep(.42,.62,a));diffuseColor.rgb*=.6+.35*b+.3*c;`,{k:'gras'}));grond.rotation.x=-PI/2;grond.receiveShadow=true;scene.add(grond)
let bos=new T.Group;scene.add(bos);{let r=(i,k)=>{let v=sin(i*12.98+k*78.2)*43758.5;return v-Math.floor(v)};trees(bos,Array.from({length:130},(_,i)=>{let a=r(i,1)*6.28,d=75+r(i,2)*90;return [cos(a)*d,-.2,sin(a)*d,1.7+r(i,3)*1.5]}))}
let zand=new T.Mesh(new T.PlaneGeometry(11,900),surf(0xa88d64,`float a=fb(wP*.8,px*.8,5),b=fb(wP*6.,px*6.,4);diffuseColor.rgb*=.62+.4*a+.24*b;`,{k:'weg'}));zand.rotation.x=-PI/2;zand.position.y=.012;zand.receiveShadow=true;scene.add(zand)
let man=actor(K.civ(0)),vrouw=actor(K.mother),off=actor(K.officer),pop=[man,vrouw,off],stof=puffs(scene,24,0xcdb48c)
let dag=(b,at)=>{dagL.visible=true;nachtA.visible=nachtB.visible=false;light({bg:'#dfe0d2',fog:.0016,sun:['#ffe6bd',3.6,-5,8,6],fill:['#b9caff','#7d7a56',1.2],rim:['#ffe0b0',1.3,6,6,-8],box:b,at,env:.4,post:{ap:0,bloom:.16}})}
let nacht=(b,at,l=nachtA)=>{dagL.visible=false;nachtA.visible=l==nachtA;nachtB.visible=l==nachtB;light({bg:'#141d3a',fog:.003,sun:['#8fa8ea',1.5,-5,8,3],fill:['#4a5f9e','#241d2c',.75],rim:['#9db4ff',1.2,6,6,-8],box:b,at,env:.12,post:{ap:0,bloom:.45}})}
let zit=(r,g,p,m)=>{g.add(r.root);put(r,p.x,p.z,p.yaw??0,m,'sit',.9,p.y)},loop=(r,x,z,yaw,d,y=0,m=1)=>put(r,x,z,yaw,m,'walk',d/1.324,y),huis=(f,o,az0,uit=0)=>({d:1.9,maak:()=>f(scene,o),f:(g,t)=>{let q=g.deurMidden,w=cl((t-.65)/1.2);dag(20,[0,0,q.z]);g.deur(t*1.5);g.rook?.(t+5);loop(vrouw,q.x,q.z-3.0+2.9*w,0,2.9*w,q.y||.1);let h=g.maat.h;shot(az0+t*.8,5+h*.12,q.z+h*1.25+9-t*1.0,q.x*.5,h*.43,0,36)}}),ruine=(f,o)=>({d:1.5,maak:()=>f(scene,o),f:(g,t)=>{dag(20,[0,0,0]);let a=-.75+t*.35,h=g.maat.h,d=h*1.1+17;shot(d*sin(a),h*.75+3,d*cos(a),0,h*.4,0,36)}})
let S=[
 {n:'Castle',d:5.4,maak:()=>G.kasteel(scene),f:(g,t)=>{dag(34,[0,0,12]);let q=cl(t/2.6);g.ophaalbrug(1-zs(q));g.valhek(zs((t-1.3)/1.5));g.vaandels(t);burst(stof,t-2.55,0,1.7,31.5,{size:1.5,spread:4,rise:.8});let d=max(0,t-2.6)*2.6;if(t>1.5)loop(off,-.2,20.6+d,0,d,1.72,2);let e=zs(t/5.4);shot(mix(17,9,e),mix(9,5.5,e),mix(62,46,e),0,mix(9.5,6,e),20,38)}},
 huis(G.romeinsHuis,{},-7),huis(G.vakwerkhuis,{},8),huis(G.stadshuis1900,{},-8),huis(G.huisJaren40,{},7),
 ruine(G.romeinsHuisRuine,{}),ruine(G.vakwerkhuisRuine,{}),ruine(G.stadshuis1900Ruine,{}),ruine(G.huisJaren40Ruine,{}),
 {n:'Bunker',d:3,maak:()=>G.bunker(scene),f:(g,t)=>{dag(18,[0,0,2]);g.wapen(.5*sin(t*2.2),-.04);put(off,1.75,3.0,.3*sin(t*2.2),9,'idle',t*.3,.12);shot(8-t*2,4.6,18-t*1.4,.3,2.9,4,40)}},
 {n:'Factory',d:4,maak:()=>G.fabriek(scene),f:(g,t)=>{t>2.6?nacht(30,[0,0,0]):dag(30,[0,0,0]);g.licht(cl((t-2.6)*3));g.rook(t+20);g.deur(cl(t/1.6));let w=max(0,t-.8)*1.3;loop(man,g.deurMidden.x,6.5+w,0,w);shot(17-t*1.5,8,46-t*1.6,0,12.5,0,42)}},
 {n:'Car',d:4.4,weg:1,maak:()=>Q.auto(scene),f:(g,t)=>{let v=min(t,2.7),a=t<2.7?9*v-9*v*v/5.4:9*2.7/2,X=-a*.0;g.position.set(0,0,-10+a);g.rij(a);g.stuur(t<2.7?.35*sin(t*2.3):0);g.portier((t-3)/1,1);dag(16,[0,0,g.position.z]);zit(man,g,g.zit[0],1);for(let i of [0,1])reach(man,i,i?.44:-.44,.72,.62,3);zit(off,g,g.zit[1],2);shot(11.5,4.4,9.5+a*.25,0,2.5,g.position.z+.5,40)}},
 {n:'Steam',d:6.2,spoor:1,maak:()=>Q.stoomtrein(scene,{spoor:190}),f:(g,t)=>{let a=1.55*t*t;g.rijd(a);let z=g.loc.position.z,vs=3.1*t;dag(28,[0,0,z]);g.stoom(t+10,{snelheid:vs*.8,sissen:cl(1.6-t)});g.loc.add(off.root);put(off,1.3,-7.4,.5,2,'idle',t*.3,3.45);zit(man,g.wagons[0],g.wagons[0].zit[2],1);if(t<3.1)shot(17-t*1.2,4,z+19,0,4.6,z-1,42);else shot(15,2.6+.3*(t-3.1),z+2.5-(t-3.1)*1.2,0,3.3,z+1.2-(t-3.1)*1.0,42)}},
 {n:'Cart',d:3.4,weg:1,maak:()=>Q.paardEnWagen(scene),f:(g,t)=>{let a=t*3.4;g.position.z=a-6;g.rij(a);g.stuur(.12*sin(t*1.6));dag(16,[0,0,a-5]);zit(man,g,g.zit[0],1);for(let i of [0,1])reach(man,i,i?.24:-.24,.3,.55,3);shot(15,4.2,a+6.5,0,3,a-4.2,42)}},
 {n:'Coach',d:4,weg:1,maak:()=>Q.koets(scene),f:(g,t)=>{let v=min(t,2.4),a=4.6*v-4.6*v*v/4.8;g.position.z=a-7;g.rij(a,cl((2.4-t)*2.5+.0));g.portier((t-2.6)/.9,1);dag(18,[0,0,a-5]);zit(man,g,g.zit[0],1);for(let i of [0,1])reach(man,i,i?.24:-.24,.3,.55,3);g.kast.add(off.root);put(off,1.04,-1.45,0,2,'sit',.9,2.55);shot(18,5.2,a+2.5-t,0,3.9,a-5,42)}},
 {n:'Yurt',d:2.4,maak:()=>G.joert(scene),f:(g,t)=>{dag(18,[0,0,2]);g.deur(t*1.4);g.rook(t+6);let w=cl((t-.7)/1.6)*3.2;loop(vrouw,0,g.deurMidden.z-2.6+w,0,w,.14);shot(-7+t,5,20-t,0,4,0,42)}},
 {n:'Street',d:3.4,maak:()=>G.straat(scene,[[G.stadshuis1900,{breedte:8,erker:false,kleur:0xc89a68,deur:0x8c2f33}],[G.stadshuis1900,{}],[G.stadshuis1900,{breedte:12.5,verdiepingen:4,kleur:0x7f4038,deur:0x2f4a7c}],[G.stadshuis1900,{verdiepingen:2,kleur:0xd8c9a8,deur:0x2a2a30,dak:0x6a4a42}],[G.stadshuis1900,{breedte:9,verdiepingen:3,kleur:0x9a6a4a,deur:0x3f6b52}]]),f:(g,t)=>{t<1.2?dag(34,[0,0,0]):nacht(34,[0,0,0],nachtB);g.licht(cl((t-1.5)*1.5));g.huizen.forEach((h,i)=>h.rook?.(t+i*2+9));shot(-22+t*5,8,48-t,0,11.5,0,46)}}]
let naam=['Kasteel','Romeins huis','Vakwerkhuis','Stadshuis 1900','Huis jaren 40','Ruïne: Romeins huis','Ruïne: vakwerkhuis','Ruïne: stadshuis','Ruïne: huis jaren 40','Bunker','Fabriek','Auto','Stoomtrein','Paard en wagen','Koets','Joert','Straat, dag en nacht'],nu=null,ni=-1
S.forEach((q,i)=>{q.a=i?S[i-1].b:0;q.b=q.a+Math.round(q.d*30)})
window.TOTAAL=S[S.length-1].b;window.NAMEN=S.map((q,i)=>[naam[i],q.a,q.b])
window.frame=i=>{let k=S.findIndex(q=>i<q.b),q=S[k],t=(i-q.a)/30;for(let r of pop){r.root.visible=false}
 if(k!=ni){for(let r of pop)scene.add(r.root);if(nu){scene.remove(nu);nu.traverse(o=>{if(o.isMesh)o.geometry.dispose()})}nu=q.maak();ni=k}
 for(let r of pop)if(r.root.parent!==scene)scene.add(r.root);for(let o of stof)o.visible=false;zand.visible=!!q.weg;burn(t);q.f(nu,t);render();return R.domElement.toDataURL('image/jpeg',.93)}
window.klaar=1
