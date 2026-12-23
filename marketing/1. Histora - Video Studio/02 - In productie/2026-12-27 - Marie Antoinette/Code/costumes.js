// France and Austria, 1755-1793. Same base rig, only clothes and hair change.
import {E,B,C,group,gold,ink} from './rig.js'
import * as T from './three.module.js'
const {sin,cos,PI}=Math
export const WIG=0xf3ede2,BLOND=0xd9a94e
const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.9,...o})
const pearl=()=>std(0xfaf4ea,{roughness:.35,emissive:0x555050})
// ---- hair pieces (head group: centre of a sphere with radius 1) ----
const curls=(h,c,n=3)=>{for(let j of [-1,1])for(let k=0;k<n;k++)E(h,c,j*(1.02-.02*k),.18-.36*k,-.18-.05*k,.22,.21,.24,.05)}
const back=(h,c,len=.9)=>E(h,c,0,.1,-.55,.92,len,.62,.035)
export const tower=(h,c=WIG,{feathers=true,tall=1}={})=>{let g=group(h)
 E(g,c,0,1.0,-.12,1.06,.55*tall,.92,.03);E(g,c,0,1.5*tall,-.16,.9,.56*tall,.8,.032);E(g,c,0,2.02*tall,-.2,.68,.5*tall,.62,.035)
 for(let k=0;k<7;k++){let a=(k/6-.5)*2.3;E(g,c,.93*sin(a),.8+.14*cos(a),.66*cos(a)-.02,.21,.2,.2,.05)}
 for(let k=0;k<5;k++){let a=(k/4-.5)*1.9;E(g,c,.7*sin(a),1.45*tall,.55*cos(a)-.1,.18,.17,.17,.05)}
 curls(g,c,3);back(g,c)
 for(let k=0;k<9;k++){let a=(k/8-.5)*2.6;E(g,pearl(),.92*sin(a),1.18*tall,.76*cos(a)-.08,.065)}
 if(feathers){for(let [x,rz,col,l] of [[-.34,.45,0xf2a7b8,.72],[.04,0,0xfff6ee,.95],[.4,-.5,0x9fd0d8,.68]]){let f=group(g,x*.8,2.3*tall,-.15);f.rotation.z=rz;E(f,col,0,l*.62,0,.19,l*.7,.08,.06);E(f,gold,0,l*.6,.075,.022,l*.55,.01)}
  for(let j of [-1,1]){let m=E(g,0xe8869c,j*.2,2.3*tall,.34,.22,.12,.08,.07);m.rotation.z=j*.4}E(g,gold,0,2.3*tall,.42,.09)}
 return g}
const bun=(h,c)=>{E(h,c,0,.95,-.3,.6,.42,.55,.04);curls(h,c,3);back(h,c)}
const ribbon=(h,col,x=.55,y=.95,z=.3)=>{let g=group(h,x,y,z);for(let j of [-1,1]){let m=E(g,col,j*.17,0,0,.2,.12,.07,.07);m.rotation.z=j*.45}E(g,col,0,0,.03,.08)}
const cap=(h,c=0xf6f2ea,band=null)=>{let g=group(h);let m=new T.Mesh(new T.SphereGeometry(1.16,28,14,0,PI*2,0,1.02),std(c,{side:T.DoubleSide}));m.geometry.type='shell';m.rotation.x=-.42;g.add(m);for(let k=0;k<15;k++){let a=k/15*PI*2;E(g,c,1.0*sin(a),.56+.36*cos(a),.0+.98*cos(a)*.62-.06,.17,.15,.17,.05)}E(g,c,0,1.02,-.3,.62,.42,.6,.04);if(band!=null)ribbon(g,band,.5,.98,.62);return g}
const crown=h=>{let g=group(h,0,1.62,.02);C(g,gold,0,0,0,.42,.38,.24,1,.04);for(let k=0;k<8;k++){let a=k/8*PI*2;C(g,gold,.39*sin(a),.23,.39*cos(a),.03,.1,.24,1,.06);E(g,pearl(),.39*sin(a),.38,.39*cos(a),.065)}E(g,0xc22a4a,0,0,.42,.08);return g}
const tricorn=(h,c=0x23202a,trim=gold)=>{let g=group(h,0,.9,-.04);
 for(let [col,r1,r2,hh,y] of [[c,1.38,1.02,.26,.1],[trim,1.41,1.39,.05,.25]]){let m=new T.Mesh(new T.CylinderGeometry(r1,r2,hh,3),std(col));m.position.y=y;g.add(m)}
 E(g,c,0,.3,0,.7,.36,.7,.04);return g}
const liberty=h=>{let g=group(h);E(g,0xc02a30,0,.72,-.08,1.1,.62,1.1,.035);E(g,0xc02a30,.45,1.2,-.3,.5,.4,.5,.05).rotation.z=-.6;cockade(g,-.55,.82,.9)}
const cockade=(p,x,y,z)=>{E(p,0x2a4ea0,x,y,z,.19,.19,.05);E(p,0xf6f2ea,x,y,z+.035,.13,.13,.04);E(p,0xc02a30,x,y,z+.06,.07,.07,.04)}
// ---- clothes (body group: origin at the hips, floor at -.95) ----
const gown=(o,c,trim,{w=1.22,bottom=-.93,front=null,bows=true}={})=>{let {body:p,cloth:q}=o,h=.2-bottom
 C(p,c,0,.45,0,.34,.33,.82,.82,.045)
 C(q,c,0,bottom+h/2,0,.34,w,h,.8,.035)
 C(q,trim,0,bottom+.07,0,w-.02,w+.01,.09,.8)
 C(q,trim,0,bottom+.34,0,w-.24*(w-.34)-.0,w-.18*(w-.34),.045,.8)
 if(front!=null){let m=C(q,front,0,bottom+h/2,.015,.2,w*.5,h*.985,1);m.position.z=.0;m.scale.z=(w*.8+.02)/(w*.5)}
 C(p,trim,0,.19,0,.355,.36,.09,.84)
 C(p,trim,0,.84,0,.31,.37,.08,.84,.02)
 if(bows)for(let k=0;k<3;k++){let y=.36+k*.15;for(let j of [-1,1])E(p,trim,j*.05,y,.29+.0,.065,.035,.025).rotation.z=j*.4}}
const pearls=p=>{for(let k=0;k<11;k++){let a=(k/10-.5)*2.4;E(p,pearl(),.37*sin(a),.9-.11*cos(a),.33*cos(a),.045)}}
const dress=(hair,c,trim,extra,opt={})=>({hair,gown:!opt.legs,hat:true,plain:!!opt.plain,other:opt.other,sleeve:c,trim,dress(o){gown(o,c,trim,opt);extra?.(o)}})

// Marie through her life
export const child=dress(BLOND,0xf3b6c4,0xfff1e6,({head:h})=>{bun(h,BLOND);ribbon(h,0x8ec6d8,.6,.95,.35)},{w:.9,front:0xfbe0e4})
export const teen=dress(BLOND,0x8fb8d8,0xfaf3e6,({head:h,body:p})=>{bun(h,BLOND);ribbon(h,0xf3b6c4,-.55,1.0,.35);pearls(p)},{w:1.05,front:0xdbeaf4})
export const bride=dress(0xeadfc8,0xf7efdc,0xd9b366,({head:h,body:p})=>{tower(h,0xeadfc8,{feathers:false,tall:.55});E(h,gold,0,1.3,.5,.09);pearls(p)},{w:1.18,front:0xfff9ec})
export const young=dress(WIG,0xe98aa4,0xf7d98a,({head:h,body:p})=>{tower(h,WIG,{feathers:false,tall:.62});crown(h).position.y=1.45;pearls(p)},{w:1.25,front:0xf8d4de})
export const queen=dress(WIG,0x7fc4cc,0xf4d27a,({head:h,body:p})=>{tower(h,WIG);pearls(p)},{w:1.3,front:0xf6ecd6})
export const queenPink=dress(WIG,0xeea0b4,0xf7d98a,({head:h,body:p})=>{tower(h,WIG);pearls(p)},{w:1.3,front:0xfbe6ea})
export const simple=dress(0xe6dccb,0xf6f1e8,0xcbb38a,({head:h})=>{tower(h,0xe6dccb,{feathers:false,tall:.6});ribbon(h,0x8fb8d8,.6,1.3,.45)},{w:1.05,bows:false})
export const governess=dress(0xc9a96a,0x7d6c66,0xd9d0c0,({head:h})=>{curls(h,0xc9a96a,2);back(h,0xc9a96a);cap(h,0xe9e2d4,0x5a4a48)},{w:.9,bows:false})
export const grey=dress(0xf0ece6,0x7d6c66,0xd9d0c0,({head:h})=>{curls(h,0xf0ece6,3);back(h,0xf0ece6,1.0)},{w:.9,bows:false})
export const widow=dress(0xe6e2dc,0x1f1c24,0xe9e4da,({head:h})=>{back(h,0xe6e2dc);cap(h,0xefebe2,0x1f1c24)},{w:.92,bows:false})
export const last=dress(0xece8e2,0xf2eee6,0xd6d0c4,({head:h})=>{for(let j of [-1,1])E(h,0xece8e2,j*.96,.12,-.1,.14,.3,.24,.05);cap(h,0xfaf8f2)},{w:.68,bottom:-.7,bows:false,legs:true})

// family and court
export const theresa=dress(0x8d8580,0x2a2630,0xb9a88a,({head:h,body:p})=>{tower(h,0x8d8580,{feathers:false,tall:.5});B(h,0x17151c,0,1.3,-.45,1.3,.5,.3,.04);E(p,gold,0,.6,.32,.07)},{w:1.3,plain:true})
export const sister=n=>dress([0x8a5a34,0xc9883a][n],[0xb9d8a8,0xc9b4e4][n],0xfff1e6,({head:h})=>{bun(h,[0x8a5a34,0xc9883a][n])},{w:.9,plain:true,other:false})
const coat=(o,c,d,belt,{len=.5,w=.56,buttons=true}={})=>{let {body:p,cloth:q}=o;C(p,c,0,.42,0,.36,.45,.86,.85,.045);C(q,c,0,-len/2+.19,0,.46,w,len,.85,.045);C(p,belt,0,.17,0,.475,.475,.1,.86);C(p,d,0,.83,0,.33,.38,.1,.9,.03);if(buttons)for(let k=0;k<4;k++)E(p,gold,0,.3+k*.13,.41-.012*k,.034,.034,.022)}
const jabot=p=>{for(let k=0;k<3;k++)E(p,0xfaf6ee,0,.74-k*.09,.37+.01*k,.13-.025*k,.065,.06)}
const manWig=(h,c)=>{E(h,c,0,.86,.0,.92,.42,.9,.03);E(h,c,.12,.93,.5,.56,.24,.4,.045).rotation.z=-.16;for(let j of [-1,1])for(let k=0;k<2;k++){let m=E(h,c,j*1.0,.14-.3*k,-.06,.2,.17,.3,.05)}E(h,c,0,.05,-.78,.6,.75,.5,.03);E(h,0x1c1a22,0,-.55,-1.0,.3,.16,.14,.05)}
const man=(hair,c,d,belt,extra,opt={})=>({plain:true,other:opt.other,hair,hat:true,sleeve:c,trim:d,dress(o){coat(o,c,d,belt,opt);extra?.(o)}})
export const dauphin=man(0x9a7a55,0x3d64a8,0xf4d27a,0xf6ecd6,({head:h,body:p,B})=>{manWig(h,0xbfc3cf);jabot(p)})
export const courtier=n=>man([WIG,0xc9beac,0x6a4a34][n%3],[0x8a6ab8,0x4f8a6a,0xb04a5a,0xc99a4a][n%4],0xf6ecd6,0x3a2a30,({head:h,body:p})=>{manWig(h,[WIG,0xc9beac,0x6a4a34][n%3]);jabot(p)},{other:n%4==1,len:.62})
export const lady=n=>dress([0xc9beac,0x6a4a34,0x2e2320][n%3],[0xc9b4e4,0xb9d8a8,0xf4c9a0,0x9fb8e8][n%4],0xfff1e6,({head:h})=>{tower(h,[0xc9beac,0x6a4a34,0x2e2320][n%3],{feathers:false,tall:.45})},{w:1.05,plain:true,other:n%3==2})
export const stylist=man(0x2e2320,0x6a3a6a,0xf6ecd6,0x3a2030,({head:h,body:p,B})=>{manWig(h,0x2e2320);jabot(p);let m=E(h,0x2a1a14,0,-.52,.97,.3,.05,.05);B(p,0xf6ecd6,0,.0,.45,.55,.5,.04,.03)},{buttons:false})
export const cardinal={plain:true,hair:0x6a5a50,hat:true,sleeve:0xb3202a,trim:0xf6ecd6,gown:true,dress(o){let {head:h,body:p}=o;gown(o,0xb3202a,0xf6ecd6,{w:.85,bows:false});E(h,0xb3202a,0,.92,-.05,.9,.4,.9,.04);E(p,gold,0,.55,.33,.08,.12,.04);B(p,gold,0,.55,.35,.2,.045,.03)}}
export const crook={plain:true,hair:0x1c1418,hat:true,gown:true,sleeve:0xf1ead8,trim:0x7a2a4a,dress(o){let {head:h}=o;gown(o,0xf1ead8,0x7a2a4a,{w:1.05});bun(h,0x1c1418);ribbon(h,0x7a2a4a,.6,1.0,.3)}}
export const lookalike={plain:true,hair:WIG,hat:true,gown:true,sleeve:0x2c2a44,trim:0xf1ead8,dress(o){let {head:h}=o;gown(o,0x2c2a44,0x6a6488,{w:1.2,bows:false});tower(h,WIG,{feathers:false,tall:.75})}}
export const writer=man(0x8a8078,0x5a4434,0xf1ead8,0x3a2a20,({head:h,body:p})=>{manWig(h,0xd2d5de);jabot(p)})

// the people
const PC=[0x8a5a44,0x6a6a80,0x6a7a52,0x9a4a40,0x54687a,0x9a8458],HR=[0x2a1d1a,0x6b4a34,0x8b8078,0x1f191d,0xb98a4a,0x55402f]
export const woman=n=>({plain:true,other:n%4==2,hair:HR[n%6],hat:true,gown:true,sleeve:PC[n%6],trim:0xd9cdb2,dress(o){let {head:h,body:p,C}=o;gown(o,PC[n%6],0xc9bda4,{w:.8,bows:false});C(p,0xe9e2d0,0,.66,0,.37,.42,.22,.86,.03);cap(h,[0xefe9da,0xc02a30,0xd9b777][n%3]);if(n%2)cockade(p,.18,.62,.42)}})
export const rebel=n=>man(HR[(n+1)%6],PC[(n+3)%6],0xd9cdb2,0xc02a30,({head:h,body:p})=>{if(n%2)liberty(h);else{tricorn(h,0x2a2230,0xc9bda4);cockade(h,-.4,1.05,.82)}cockade(p,.2,.6,.43)},{other:n%3==1,len:.45,buttons:false})
export const guard=n=>man(HR[n*2%6],0x2a4490,0xc02a30,0xf1ead8,({head:h,body:p,B,C,E})=>{C(h,0x1f1d28,0,1.22,-.05,.72,.84,.72,1,.035);C(h,0xf1ead8,0,.9,-.05,.93,.93,.08);C(h,0x1f1d28,0,.83,-.05,1.12,1.12,.06,1,.04);cockade(h,0,1.22,.76);E(h,0xc02a30,0,1.82,0,.17,.3,.17,.07);for(let j of [-1,1])B(p,0xf1ead8,0,.45,.43,.09,.9,.03).rotation.z=j*.6},{other:n==1})
export const postmaster=man(0x55302a,0x6a5236,0xc9b595,0x2a1c14,({head:h})=>{tricorn(h,0x2a1c14,0x8a6a44);for(let j of [-1,1])E(h,0x55302a,j*.94,-.2,.05,.14,.34,.3,.05)},{len:.75,w:.64})
export const headsman=man(0x2a1d1a,0x34303a,0xb9b0a0,0x1c1a20,({head:h,C,body:p})=>{C(h,0x1f1d26,0,.98,-.04,1.25,1.25,.09,1,.05);C(h,0x1f1d26,0,1.42,-.04,.6,.72,.85,1,.035);jabot(p)},{len:.7,buttons:false})
export const prince=man(0xe0b860,0xc04a5a,0xf6ecd6,0x3a2a30,({head:h,body:p})=>{E(h,0xe0b860,0,.85,.05,.86,.42,.86,.035);for(let j of [-1,1])E(h,0xe0b860,j*.95,.05,-.1,.18,.4,.32,.05);jabot(p)},{buttons:false})
export const princess=dress(0xb98a4a,0x9a7ab8,0xf1ead8,({head:h})=>{bun(h,0xb98a4a)},{w:.85,plain:true})
export const towering=dress(WIG,0xeea0b4,0xf7d98a,({head:h,body:p})=>{tower(h,WIG,{feathers:false,tall:.85});pearls(p)},{w:1.3,front:0xfbe6ea})
export const balconyQueen=dress(WIG,0xe98aa4,0xf7d98a,({head:h,body:p})=>{tower(h,WIG,{feathers:false,tall:.55});pearls(p)},{w:1.25,front:0xf8d4de})
