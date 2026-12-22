// Hannibal at four ages plus the people around him. Same base rig, only clothes change.
import * as T from './three.module.js'
const purple=0x64306f,violet=0x4b2358,linen=0xf0e2c4,bronze=0xc98a45,leather=0x6b3a2a,beardC=0x3a2320
// one closed shell from ear to ear and under the chin, with rows of curls on it: no bare jaw from any side
export function beard(h,{E},c=beardC,full=1){
 let sm=(a,b,x)=>{let t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)},top=a=>-.69+.12*sm(.25,.6,a)+.62*sm(.62,1.35,a),dir=(a,y,R)=>{let q=Math.sqrt(Math.max(0,1-y*y));return [R*q*Math.sin(a),R*y,R*q*Math.cos(a)]}
 let P=[],I=[],n=52,m=12;for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){let a=(i/n*2-1)*1.95,t=top(Math.abs(a)),y=t+(-.995-t)*j/m;P.push(...dir(a,y,1.05+.05*Math.sin(j/m*Math.PI)*full))}
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){let a=i*(m+1)+j,b=a+m+1;I.push(a,a+1,b,b,a+1,b+1)}
 let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();let o=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:1,side:T.DoubleSide}));o.castShadow=true;h.add(o)
 for(let k=0;k<4;k++)for(let i=-8;i<=8;i++){let a=(i+(k%2)*.5)*.215,t=top(Math.abs(a)),y=t+(-.93-t)*(k+.15)/3.4,[X,Y,Z]=dir(a,y,1.07);if(Math.abs(a)>1.85)continue;let e=E(h,c,X,Y-.02,Z,.135,.13,.1);e.rotation.y=a}
 for(let i=-3;i<=3;i++)E(h,c,i*.15,-.9-.13*full+.03*i*i,.62,.13,.2*full,.16)
 for(let j of [-1,1])E(h,c,j*.17,-.4,.915,.185,.05,.06).rotation.z=-j*.2
}
export function helmet(h,{E,C,B},c=bronze,crest=0xf3ead6){
 E(h,c,0,.62,-.05,1.1,.86,1.1,.035)
 C(h,0x9c632f,0,.63,-.03,1.13,1.15,.17,.99,.03)
 E(h,0x9c632f,0,.68,1.06,.16,.2,.09);E(h,0x2a9b93,0,.68,1.14,.08,.1,.05)
 for(let j of [-1,1])B(h,c,j*1.02,.12,.12,.1,.75,.5,.06).rotation.z=j*-.06
 for(let i=0;i<13;i++){let a=-1.0+i*.215;B(h,crest,0,.62+1.13*Math.cos(a),-.05-1.13*Math.sin(a)*1.02,.2,.52,.27,.07).rotation.x=-a}
}
function cloak(p,{B,E},c=purple){
 for(let i=-6;i<=6;i++)B(p,i%2?c:violet,i*.082,.12,-.44-.02*Math.cos(i),.096,1.42,.07).rotation.set(.17,0,i*.03)
 for(let j of [-1,1])E(p,c,j*.3,.8,-.05,.24,.13,.31,.05);E(p,0xe6b460,-.27,.76,.27,.085)
}
export const boy={sleeve:linen,dress(o){let {body:p,cloth:q,C}=o
 C(p,linen,0,.42,0,.33,.41,.84,.83,.05);C(q,linen,0,0,0,.41,.52,.44,.83,.05);C(q,purple,0,-.16,0,.525,.54,.09,.84);C(p,purple,0,.2,0,.42,.42,.1,.84)}}
export const young=(age=1)=>({hat:true,sleeve:linen,trim:bronze,dress(o){
 let {head:h,body:p,cloth:q,C,B,E,gold}=o
 C(p,linen,0,.42,0,.37,.45,.86,.84,.045)
 C(p,bronze,0,.56,0,.4,.44,.42,.86,.03);for(let j of [-1,1])E(p,0xdda05a,j*.15,.62,.33,.15,.13,.08);C(p,0x9c632f,0,.33,0,.455,.455,.06,.86)
 C(p,leather,0,.16,0,.47,.47,.13,.86);B(p,gold,0,.16,.42,.17,.13,.04)
 for(let i=0;i<16;i++){let a=i*.3927;let s=B(q,i%2?linen:0xd9c49a,.47*Math.sin(a),-.06,.41*Math.cos(a),.16,.42,.045,.04);s.rotation.y=a;let e=B(q,purple,.475*Math.sin(a),-.24,.415*Math.cos(a),.162,.05,.05);e.rotation.y=a}
 cloak(p,o);if(age>0)helmet(h,o);if(age>1)beard(h,o,beardC,.9)
}})
export const aged={hat:false,sleeve:0x6d5a66,trim:0x4a3a48,dress(o){let {head:h,body:p,cloth:q,C,B}=o
 C(p,0x79656f,0,.42,0,.37,.46,.87,.86,.045);C(q,0x79656f,0,-.02,0,.46,.6,.6,.88,.045);C(p,leather,0,.14,0,.47,.47,.09,.87)
 for(let i=0;i<5;i++)B(p,purple,-.2+i*.1,.72-i*.13,.37+.01*i,.2,.2,.05).rotation.z=.7
 beard(h,o,0xb9b2ae,1.15);h.traverse(m=>{if(m.isMesh&&m.material.color.getHex()==0x603936)m.material.color.setHex(0x9b9296)})}}
export const father={hat:true,sleeve:0x74412f,trim:bronze,dress(o){let {head:h,body:p,cloth:q,C}=o
 C(p,0x7f2f36,0,.42,0,.42,.52,.88,.86,.045);C(p,bronze,0,.55,0,.45,.5,.46,.87,.03);C(q,0x7f2f36,0,0,0,.52,.6,.46,.86,.045);C(p,leather,0,.17,0,.53,.53,.12,.86)
 cloak(p,o,0x7d2b38);helmet(h,o,0xb07a3e,0x2a2230);beard(h,o,0x241920,1.5)}}
// n varies tunic, headgear and beard for Hannibal's mixed army
export const trooper=n=>({other:n%2==1,hat:true,sleeve:[0x3f7f7b,0xb56a3a,0x6d7f4a,0xcdb98c][n%4],trim:leather,dress(o){
 let {head:h,body:p,cloth:q,C,E,B,gold}=o,c=[0x2f6f6c,0xb0602f,0x5f7341,0xd8c69a][n%4]
 C(p,c,0,.42,0,.36,.45,.86,.84,.045);C(q,c,0,0,0,.45,.54,.44,.84,.045);C(p,leather,0,.17,0,.47,.47,.11,.85)
 B(p,leather,0,.5,.38,.12,.86,.05).rotation.z=.7
 if(n%4==0){C(h,0xa9783f,0,.8,-.03,.55,1.12,.62,1,.035);E(h,0xa9783f,0,1.12,-.03,.5,.24,.5)}
 if(n%4==1){C(h,0xe8dcc0,0,.6,0,1.1,1.1,.22,1,.03)}
 if(n%4==2){E(h,0x8a8f9a,0,.66,-.04,1.1,.74,1.09,.035);for(let j of [-1,1])C(h,0xf1e3bf,j*.86,1.32,-.05,.01,.11,.62).rotation.z=-j*.5}
 if(n%4==3){E(h,0x58442f,0,.62,-.06,1.12,.7,1.1,.035);for(let i=0;i<16;i++)E(h,0x6b553c,1.08*Math.sin(i*.3927),.52,1.08*Math.cos(i*.3927)-.03,.17,.16,.17)}
 if(n>1)beard(h,o,[0x2a1d20,0x3a2320,0xa8642f,0x55402f][n%4],.6)
}})
export const roman=n=>({other:n%2==1,hat:true,sleeve:0xb32a32,trim:0x9b6a3a,dress(o){
 let {head:h,body:p,cloth:q,C,E,B}=o
 C(p,0xb32a32,0,.42,0,.36,.45,.86,.84,.045);C(q,0xb32a32,0,0,0,.45,.54,.44,.84,.045)
 for(let j=0;j<4;j++)C(p,j%2?0x9aa3b0:0xb9c1cc,0,.35+j*.12,0,.425-j*.012,.435-j*.012,.1,.86)
 C(p,leather,0,.2,0,.47,.47,.1,.85)
 E(h,0xd9a64e,0,.66,-.04,1.1,.72,1.1,.035);C(h,0xb07a35,0,.57,-.02,1.13,1.16,.14,.99,.03)
 for(let j of [-1,1])B(h,0xd9a64e,j*1.0,.1,.18,.09,.6,.42,.06)
 for(let i=-2;i<=2;i++)B(h,0xd1303a,i*.13,1.62-.04*i*i,-.05,.12,.72,.2,.08).rotation.z=-i*.16
}})

// sailors of the enemy fleet: three clearly different people
export const greek=n=>({other:n==1,hat:true,sleeve:[0x3565a0,0xf0e6d2,0xa8482f][n],trim:0x9c632f,dress(o){
 let {head:h,body:p,cloth:q,C,E,B,gold}=o,c=[0x3565a0,0xf0e6d2,0xa8482f][n],d=[0xf0e6d2,0x3565a0,0xe0b87a][n]
 C(p,c,0,.42,0,.36,.45,.86,.84,.045);C(q,c,0,0,0,.45,.54,.44,.84,.045);C(q,d,0,-.17,0,.545,.555,.07,.85);C(p,leather,0,.17,0,.47,.47,.11,.85)
 if(n==0){E(h,0x9c2f3a,0,.62,-.04,1.1,.78,1.1,.035);E(h,0x9c2f3a,0,1.32,.22,.34,.34,.4,.05);C(h,0x7a2230,0,.56,-.02,1.13,1.16,.12,.99,.03);beard(h,o,0x8a5a2c,.5)}
 if(n==1){C(h,d,0,.6,0,1.1,1.1,.16,1,.03);for(let i=0;i<14;i++)E(h,0x2a2028,.9*Math.sin(i*.45),.74,.88*Math.cos(i*.45),.24,.17,.24);E(h,0x2a2028,0,.86,0,.8,.34,.8)}
 if(n==2){C(h,0xd9cbb0,0,1.02,-.05,.28,1.06,.95,1,.035);E(h,0xd9cbb0,0,1.5,-.05,.29,.17,.29);C(h,0xc4b394,0,.58,-.03,1.12,1.14,.14,1,.03);beard(h,o,0x1f191d,1.3)}
}})
