// December 1914. No steel helmets yet: soft caps, spiked leather helmets, wool. Same base rig, only clothes change.
import {group,E,B,C,gold,ink} from './rig.js'
import * as T from './three.module.js'
const khaki=0x8c7a4a,khakiD=0x6f6039,web=0xb9a877,leather=0x5a3626,grey=0x7f8a80,greyD=0x646e66,red=0xb3262e
export const stache=(h,c,k=1,y=-.4)=>{for(let j of [-1,1]){E(h,c,j*.17,y,.93,.21*k,.085*k,.09).rotation.z=-j*.22;E(h,c,j*.35*k,y-.035,.87,.11*k,.06*k,.07).rotation.z=j*.35}}
export const beard=(h,c)=>{for(let k=0;k<4;k++)for(let i=-6;i<=6;i++){let a=(i+(k%2)*.5)*.24,y=-.55-.12*k+.045*Math.abs(i),q=Math.sqrt(Math.max(0,1-y*y));E(h,c,1.0*q*Math.sin(a),y,1.0*q*Math.cos(a),.14,.125,.1).rotation.y=a}for(let i=-3;i<=3;i++)E(h,c,i*.13,-.95,.42,.13,.14,.17)}
// hats go on any head and can be taken off again
export const cap=h=>{let g=group(h);C(g,khaki,0,.92,-.05,1.27,1.12,.3,1,.03);E(g,khaki,0,1.07,-.05,1.26,.13,1.26);C(g,khakiD,0,.66,-.03,1.1,1.1,.26,1,.03);let p=E(g,0x3b2a22,0,.55,.98,.66,.07,.42,.05);p.rotation.x=.32;C(g,leather,0,.6,-.0,1.115,1.115,.07);E(g,gold,0,.76,1.1,.12,.14,.05);return g}
export const field=h=>{let g=group(h);C(g,grey,0,.92,-.04,1.06,1.1,.4,1,.03);E(g,grey,0,1.11,-.04,1.05,.17,1.05);C(g,red,0,.66,-.03,1.11,1.11,.2,1,.03);E(g,0xf2f2f2,0,.93,1.08,.1,.1,.04);E(g,0x222222,0,.93,1.11,.05,.05,.03);return g}
export const spiked=h=>{let g=group(h);let lea=new T.MeshStandardMaterial({color:0x2a2a30,roughness:.38,envMapIntensity:1.6});E(g,lea,0,.64,-.04,1.11,.84,1.11,.03);C(g,0x1e1e24,0,.57,-.02,1.14,1.17,.09,1,.03);E(g,0x1e1e24,0,.52,1.0,.62,.06,.34,.05).rotation.x=.34;E(g,gold,0,.93,1.0,.3,.24,.07).rotation.x=-.3;C(g,gold,0,1.5,-.04,.13,.24,.12);C(g,gold,0,1.83,-.04,.012,.1,.62,1,.05);return g}
export const wool=(h,c)=>{let g=group(h);E(g,c,0,.6,-.04,1.12,.86,1.12,.03);C(g,c,0,.52,-.02,1.14,1.16,.24,1,.03);return g}
// the red scarf mother knits: it travels through the whole film
export const scarf=b=>{let g=group(b),m=new T.MeshStandardMaterial({color:0xd0212c,roughness:1}),d=0xf3e3c4;C(g,m,0,.79,.02,.5,.58,.27,.95,.05);C(g,m,0,.68,.03,.56,.54,.12,.95,.03);let t=group(g,.2,.62,.5);t.rotation.set(-.12,0,.1);B(t,m,0,-.26,0,.27,.62,.09,.07);for(let k of [-.36,-.46])B(t,d,0,k,.004,.275,.045,.095);for(let i=-2;i<=2;i++)B(t,m,i*.055,-.61,0,.032,.12,.05);let u=group(g,-.02,.6,.52);u.rotation.set(-.1,0,-.16);B(u,m,0,-.17,0,.25,.42,.08,.07);B(u,d,0,-.28,.004,.255,.045,.085);return g}
const tunic=(o,c,d,belt)=>{let {body:p,cloth:q,C,B,E}=o;C(p,c,0,.42,0,.36,.46,.86,.85,.045);C(q,c,0,-.02,0,.46,.54,.42,.85,.045);C(p,belt,0,.17,0,.475,.475,.11,.86);for(let j of [-1,1]){B(p,d,j*.19,.5,.37,.2,.17,.05,.04);B(p,d,j*.19,.57,.385,.21,.06,.05)}}
export const tommy=(n,hat=true)=>({plain:n<5,hair:[0x3a2a24,undefined,0xa05a2c,0x2f2322,0xc79a52][n],other:n%3==1,hat:true,sleeve:khaki,trim:khakiD,dress(o){let {head:h,body:p,C,B,E}=o
 tunic(o,khaki,khakiD,web);for(let j of [-1,1]){B(p,web,j*.24,.52,.375,.07,.74,.06);for(let k=0;k<2;k++)B(p,web,j*(.2+k*.15),.24,.42-k*.05,.13,.17,.1,.05)}B(p,gold,0,.17,.42,.13,.1,.04)
 for(let k=0;k<3;k++)E(p,gold,0,.38+k*.14,.4-.01*k,.03,.03,.02)
 if(n==0)stache(h,0x6b3f24);if(n==2)stache(h,0xa8642f,1.25);if(n==3){beard(h,0x4b3022);stache(h,0x4b3022)}
 if(hat){if(n==4)wool(h,0x7a6a45);else cap(h)}}})
export const german=(n,hat=true)=>({plain:true,hair:[0xdba94a,0x7a4a26,undefined,0x241c22,0xc98a3a,0xe0bd72][n],other:n%3==2,hat:true,sleeve:grey,trim:n%2?greyD:red,dress(o){let {head:h,body:p,C,B,E}=o
 tunic(o,grey,greyD,leather);B(p,gold,0,.17,.42,.15,.12,.04);C(p,red,0,.8,0,.37,.39,.09,.9)
 for(let k=0;k<4;k++)E(p,gold,0,.3+k*.13,.41-.012*k,.036,.036,.025)
 if(n==0){stache(h,0xd9a03c,1.35)}if(n==1){beard(h,0x8a5a2c);stache(h,0x8a5a2c)}if(n==3)stache(h,0x2a2024,1.1);if(n==4)beard(h,0xc98a3a)
 if(n==0){for(let j of [-1,1]){let m=new T.Mesh(new T.TorusGeometry(.245,.026,10,30),new T.MeshStandardMaterial({color:0xc9a24a,metalness:.7,roughness:.3}));m.position.set(j*.33,-.1,.985);m.rotation.y=j*.32;h.add(m)}B(h,gold,0,-.08,1.06,.17,.03,.03)}
 if(hat)(n%2?spiked:field)(h)}})
export const officer={plain:true,hair:0x33241e,hat:true,sleeve:0x7d6c40,trim:0x5c4e2e,dress(o){let {head:h,body:p,cloth:q,C,B}=o;tunic(o,0x7d6c40,0x5c4e2e,leather);C(q,0x7d6c40,0,-.12,0,.5,.62,.5,.86,.04);B(p,leather,0,.52,.4,.09,.92,.04).rotation.z=.6;cap(h);stache(h,0x4a2f20,1.2)}}
export const gofficer={plain:true,hair:0x55402f,hat:true,sleeve:0x6d776f,trim:0x2a2a30,dress(o){let {head:h,body:p,cloth:q,C}=o;tunic(o,0x6d776f,0x515a53,leather);C(q,0x6d776f,0,-.12,0,.5,.62,.5,.86,.04);spiked(h);stache(h,0x55402f,1.5)}}
export const mother={plain:true,hat:false,sleeve:0x4a5f86,trim:0xf2e6cf,dress(o){let {head:h,body:p,cloth:q,C,E,B}=o
 C(p,0x4a5f86,0,.42,0,.33,.38,.86,.85,.045);C(p,0xf4ead6,0,.78,0,.36,.42,.14,.9,.03);C(q,0x4a5f86,0,-.33,0,.38,.72,1.15,.9,.04);C(q,0xf4ead6,0,-.3,.09,.3,.6,.98,.9,.02);C(p,0x33446a,0,.1,0,.4,.4,.1,.88)
 E(h,0x8b8078,0,.98,-.42,.44,.4,.44,.05);h.traverse(m=>{if(m.isMesh&&m.material.color.getHex()==0x603936)m.material.color.setHex(0x8b8078)})}}
export const civ=n=>({plain:true,hair:[0x33241e,0xb98a4a,undefined,0x6a3a24,0x8a4a2a][n],other:n==2,hat:true,sleeve:[0x3d4456,0xc7a878,0x5d4a3c,0x9a4a5a,0x6f8a78][n],trim:0xf0e6d2,dress(o){let {head:h,body:p,cloth:q,C,E,B}=o,c=[0x3d4456,0xc7a878,0x5d4a3c,0x9a4a5a,0x6f8a78][n],w=n>2
 C(p,c,0,.42,0,.34,.42,.86,.85,.045);C(q,c,0,w?-.33:0,0,.4,w?.7:.5,w?1.1:.42,.88,.04);if(!w)B(p,0xf4ead6,0,.62,.36,.2,.34,.05)
 if(n==0){E(h,0x23232b,0,.66,-.04,1.08,.84,1.08,.03);C(h,0x23232b,0,.56,-.02,1.36,1.36,.08,1,.03);stache(h,0x5b3a26,1.1)}
 if(n==1){C(h,0xe8d6a0,0,.86,-.03,1.04,1.06,.42,1,.03);C(h,0xe8d6a0,0,.62,-.02,1.42,1.42,.07,1,.03);C(h,0x2f4f8f,0,.74,-.03,1.075,1.075,.16)}
 if(n==2){E(h,0x6b5a4a,0,.76,.02,1.2,.42,1.24,.03);E(h,0x5b4b3d,0,.55,.95,.6,.07,.4,.04)}
 if(w){let k=n==3?0xf4ead6:0xc78a54;C(h,k,0,.72,-.03,1.62,1.62,.08,1,.03);C(h,k,0,.9,-.05,.95,1.06,.4,1,.03);for(let i=0;i<7;i++)E(h,[0xd0212c,0xf2c14e,0xffffff][i%3],1.02*Math.sin(i*.42-1.2),.86,1.02*Math.cos(i*.42-1.2),.17)}}})
