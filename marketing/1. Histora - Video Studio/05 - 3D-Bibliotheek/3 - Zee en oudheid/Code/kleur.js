// controle: elk onderdeel met andere opties. node render.cjs kleur.js <uitmap> 0 12
import './liggend.js'
import {T,scene,R,render} from './lib.js'
import {lucht,vloer,zee,pas,leeg,dag} from './lab.js'
import * as Z from './zee.js'
import * as O from './oudheid.js'
const M=[()=>Z.oorlogsschip(scene,{kleur:0x5d7f9a,dek:0x8a6a4a,nummer:'17'}),()=>Z.onderzeeer(scene,{kleur:0x3f5f52,onder:0x7a2f2f}),()=>Z.torpedo(scene,{kleur:0x9aa56a,kop:0x3a3a44}),()=>Z.landingsboot(scene,{kleur:0x6f8a5a,nummer:'3'}),()=>Z.stoomschip(scene,{kleur:0x2f5a4a,schoorsteen:0xb8322e,wit:0xe8dcc0}),()=>Z.sloep(scene,{kleur:0x4f8a5a,bies:0xd9a040,paren:3}),()=>Z.zeilschip(scene,{kleur:0xf0e6d0,romp:0x5a2f2a,zeil:0xd8c8a8,vlag:[0xc23a36,0xf4ecdc,0x2f5da8]}),()=>Z.galei(scene,{kleur:0x2f5f9a,zeil:0xe8e0c8,romp:0x5a4a3a}),()=>O.katapult(scene,{kleur:0x6a5a4a,steen:0x4a4a52}),()=>O.belegeringstoren(scene,{kleur:0x6a5040,huidkleur:0x8a5a3a,vaan:0x2f5f9a}),()=>O.stormram(scene,{kleur:0x6a5a4a,huidkleur:0x7a6a5a}),()=>O.strijdwagen(scene,{kleur:0x2f5f9a,paarden:[0x3a3036,0xc89a6a],manen:[0x1a1418,0xf0e0c0]})]
const D=[3.6,4.2,1.3,2,4.8,1.2,4.6,2,0,0,0,0];let v=null
window.frame=i=>{leeg();if(v)v.visible=false;v=M[i]();v.position.y=D[i];zee.m.visible=false;vloer.visible=true;lucht.dag.visible=true;dag({box:60,at:[0,8,0]});pas(v,[.7,.24,.75]);render(lucht.dag);return R.domElement.toDataURL('image/jpeg',.9)}
