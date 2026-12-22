// Testpagina: node qa.cjs <naam,naam> [beelden]
import {T,scene,cam,light,shot,render,setPost,actor,put,burn,V,puffs} from './lib.js'
import * as K from './costumes.js'
import * as G from './gebouwen.js'
import * as Q from './vervoer.js'
import {sky,surf} from './env.js'
import {poses} from './qa-poses.js'
let lucht=sky(scene,{zen:'#5b95dc',hor:'#f1e6d2',sun:[-.55,.55,.6],cover:.35,off:[7,2]}),nachtL=sky(scene,{zen:'#081028',hor:'#24345f',sunCol:'#9db2ea',belly:'#141c3c',sun:[-.17,.33,-1],cover:.3,off:[8,3],night:true})
let grond=new T.Mesh(new T.PlaneGeometry(600,600),surf(0xa8987c,`float a=fb(wP*.35,px*.35,5),b=fb(wP*5.,px*5.,4);diffuseColor.rgb*=.66+.36*a+.22*b;`,{k:'g'}));grond.rotation.x=-Math.PI/2;grond.receiveShadow=true;scene.add(grond)
window.G_=G;window.Q_=Q;let alles={...G,...Q},man=actor(K.civ(0)),man2=actor(K.mother),man3=actor(K.officer),nu=null,naamNu=''
let dag=(b,az)=>{lucht.visible=true;nachtL.visible=false;light({bg:'#e9dcc6',fog:.0012,sun:['#ffe6bd',3.6,-5,8,6],fill:['#b9caff','#93785e',1.25],rim:['#ffe0b0',1.3,6,6,-8],box:b,at:[0,0,0],env:.4,post:{ap:0,bloom:.16}})}
let nacht=b=>{lucht.visible=false;nachtL.visible=true;light({bg:'#141d3a',fog:.004,sun:['#8fa8ea',1.5,-5,8,3],fill:['#4a5f9e','#241d2c',.75],rim:['#9db4ff',1.2,6,6,-8],box:b,at:[0,0,0],env:.12,post:{ap:0,bloom:.5}})}
const weg=g=>{scene.remove(g);g.traverse(o=>{if(o.isMesh)o.geometry.dispose()})}
window.beeld=(naam,view,t=0)=>{
 let P=poses[naam]??{},fn=P.maak??(p=>alles[naam](p,P.opt??{}))
 if(naam!=naamNu){if(nu)weg(nu);nu=fn(scene);naamNu=naam;console.log(naam,JSON.stringify(nu.maat))}
 for(let m of [man,man2,man3]){m.root.visible=false;m.root.scale.setScalar(1)}
 let m=nu.maat,s=Math.max(m.b,m.d,m.h),[az,el,z,ty=.46]={voor:[0,.1,1],zij:[Math.PI/2,.12,1],achter:[Math.PI+.7,.42,1.08],pop:[-.3,.12,1],nacht:[.45,.14,1],boven:[.5,.9,1.1]}[view]??[.6,.2,1]
 view=='nacht'?nacht(s*.95):dag(s*.95);nu.licht?.(view=='nacht'?1:0);nu.lampen?.(view=='nacht'?1:0);burn(t);P.beweeg?.(nu,t,view)
 // passend kader
 let fov=30,asp=cam.aspect,bw=Math.abs(m.b*Math.cos(az))+Math.abs(m.d*Math.sin(az)),bd=Math.abs(m.d*Math.cos(az))+Math.abs(m.b*Math.sin(az)),hh=m.h+bd*Math.sin(el)*.6,k=Math.tan(fov/2*Math.PI/180),d=Math.max(hh/2/k,bw/2/k/asp)*1.06*z+bd*.42,c=[0,m.h*ty,0]
 if((view=='pop'||view=='nacht')&&!P.kader?.[view]){let q=nu.deurMidden??V(0,0,m.voor);put(man,q.x+3.4,q.z+2.2,.1,1,'idle',.2);put(man2,q.x-.1,q.z-.25+.0,0,2,'idle',.5,q.y);nu.deur?.(1);if(view=='pop'){c=[q.x+1.3,2.9,q.z];d=20}else nu.deur?.(0),man2.root.visible=false}else if(!P.beweeg)nu.deur?.(0)
 let kd=P.kader?.[view];if(kd){az=kd.az??az;el=kd.el??el;d=kd.d??d;c=kd.c??c;fov=kd.fov??fov}
 P.poppen?.(nu,view,{put,man,man2,man3,t,scene})
 if(view=='held'){ // overzichtsvel: schuin, met een pop ernaast als maat
  let ru=naam.includes('Ruine'),q=nu.deurMidden,wagen=!!nu.rij;if(ru)az=-.55;if(man.root.parent!==scene)scene.add(man.root)
  c[2]=(m.voor-m.d/2)*.8;d*={kasteel:.7,romeinsHuis:.86,romeinsHuisRuine:.86,bunker:.85,stoomtrein:1.06,koets:1.1}[naam]??1;if(!wagen)c[1]-=m.h*.05
  wagen?put(man,m.b/2+2.2,m.d>30?m.voor-9:1.5,.5,1,'idle',.2):ru?put(man,(q?.x??0)-3.6,m.voor-2.6,az*.6,1,'idle',.2):put(man,naam=='bunker'?4.5:(q?.x??0)-3.5,m.voor+(naam=='kasteel'?-3:1.2),az*.6,1,'idle',.2)}
 shot(c[0]+d*Math.sin(az)*Math.cos(el),c[1]+d*Math.sin(el),c[2]+d*Math.cos(az)*Math.cos(el),...c,fov);render();return document.querySelector('canvas')?.toDataURL('image/jpeg',.92)??R0()}
import {R} from './lib.js';const R0=()=>R.domElement.toDataURL('image/jpeg',.92)
window.klaar=1
