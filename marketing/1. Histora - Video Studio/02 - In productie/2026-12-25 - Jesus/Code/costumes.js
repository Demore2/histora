// Judea and Galilee, c. 5 BC - AD 30, plus a crowd of today. Same base rig, only clothes change.
import * as T from './three.module.js'
import {E,B,C,group,gold,ink} from './rig.js'
import {beard} from './beard.js'
const {sin,cos,PI,abs,max,min}=Math
export const linen=0xf1e6cc,brick=0xb5412c,brickD=0x8f3022,hairC=0x603936
// open shells: veils, headcloths, long hair. type is renamed so bake() keeps the real shape
const shell=(h,g,c,k=1.028)=>{g.type='shell';let m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:1,side:T.DoubleSide}));h.add(m);let o=new T.Mesh(g,new T.MeshBasicMaterial({color:ink,side:T.BackSide}));o.scale.setScalar(k);m.add(o);return m}
export const veil=(h,c,{open=.98,len=1.15,band=0,R=1.13,low=.72}={})=>{let g=group(h)
 shell(g,new T.SphereGeometry(R,28,10,0,2*PI,0,.86),c);shell(g,new T.SphereGeometry(R,28,14,PI/2+open,2*PI-2*open,.8,1.05),c)
 let d=shell(g,new T.CylinderGeometry(R*.965,R*low,len,26,3,true,open,2*PI-2*open),c);d.position.y=-.28-len/2
 if(band)C(g,band,0,.62,0,R*.86,R*.95,.17,1,.03);return g}
export const turban=(h,c,d)=>{let g=group(h);E(g,c,0,.72,-.05,1.08,.66,1.08,.03);for(let k=0;k<3;k++){let m=new T.Mesh(new T.TorusGeometry(1.0-.09*k,.17,10,30),new T.MeshStandardMaterial({color:k%2?d:c,roughness:1}));m.geometry.type='shell';m.rotation.x=PI/2+.12*(k-1);m.position.y=.58+.2*k;g.add(m)}return g}
// shoulder-long hair behind and beside the face
export const long=(h,c=hairC,len=1)=>{shell(h,new T.SphereGeometry(1.075,28,12,PI/2+1.28,2*PI-2.56,.5,1.35),c,1.02)
 for(let k=0;k<2;k++)for(let i=0;i<=12;i++){let a=1.22+(i/12)*(2*PI-2.44),l=(.62-.12*k)*len;E(h,c,(1.03-.05*k)*sin(a),-.42-.3*k*len,(1.0-.05*k)*cos(a)-.03,.17,l,.15,.05).rotation.set(.1*cos(a),a,0)}}
export const robe=(o,c,{d=c,belt=0x7a5638,w=.6,len=.98}={})=>{let {body:p,cloth:q,C}=o;C(p,c,0,.42,0,.35,.45,.86,.85,.045);C(q,c,0,-len/2+.16,0,.44,w,len,.88,.04);C(q,d,0,-len+.22,0,w-.012,w+.012,.1,.88);C(p,belt,0,.17,0,.465,.47,.1,.87)}
const mantle=(o,c,d)=>{let {body:p,cloth:q,B,E}=o
 for(let i=-6;i<=6;i++)B(p,i%2?c:d,i*.083,.08,-.45-.02*cos(i),.098,1.5,.07).rotation.set(.13,0,i*.03)
 E(p,c,.3,.79,-.02,.27,.15,.33,.05);for(let i=0;i<9;i++){let u=i/8,x=.33-.72*u,y=.76-.64*u,z=.39+.06*sin(u*PI);for(let k=0;k<2;k++){let b=B(p,k?d:c,x-.045+.09*k,y+.03-.1*k,z-.012*k-.05*abs(u-.5),.19,.17,.07);b.rotation.z=.72}}
 for(let i=0;i<4;i++)B(q,i%2?d:c,-.3-.05*i,-.22,.4-.09*i,.1,.72,.07).rotation.y=-.3-.2*i}
export const jesus={hat:true,sleeve:linen,trim:0xd8c69a,dress(o){let {head:h}=o;robe(o,linen,{d:0xd8c69a});mantle(o,brick,brickD);beard(h,o,hairC,.62);long(h)}}
export const prisoner={hat:true,sleeve:linen,trim:0xd8c69a,dress(o){robe(o,linen,{d:0xd8c69a});beard(o.head,o,hairC,.62);long(o.head)}}
export const boy={sleeve:linen,dress(o){let {body:p,cloth:q,C}=o;C(p,linen,0,.42,0,.33,.41,.84,.83,.05);C(q,linen,0,-.06,0,.41,.52,.56,.83,.05);C(q,brick,0,-.28,0,.52,.535,.09,.84);C(p,brick,0,.2,0,.42,.42,.11,.84)}}
export const baby={dress(o){let {body:p,E,C}=o;E(p,linen,0,.1,.05,.62,1.05,.55,.05);for(let k=0;k<4;k++){let c=C(p,k%2?brick:0xdccba2,0,-.45+k*.33,.05,.6-.05*abs(k-1.5),.6-.05*abs(k-1.5),.08,.9);c.rotation.z=k%2?.3:-.3}}}
export const mary=(age=0)=>({plain:true,hair:0x3a2620,hat:true,sleeve:0x3f6ea8,trim:linen,dress(o){robe(o,0x3f6ea8,{d:0x2f5587,belt:linen,w:.66});let m=veil(o.head,age?0x9db8d6:0xf0ead8,{len:1.3});if(age)for(let j of [-1,1])for(let k=0;k<2;k++)B(o.head,0x9c7a64,j*(.62+.06*k),-.3-.09*k,.8-.03*k,.12,.018,.02)}})
export const joseph={other:true,hair:0x4a3124,hat:true,sleeve:0x7f7a45,trim:0x5f5a34,dress(o){robe(o,0x7f7a45,{d:0x5f5a34});beard(o.head,o,0x4a3124,.9);veil(o.head,0xd9b777,{band:0x6b4a30,len:.9,R:1.25,low:.86})}}
export const john={other:true,hair:0x2a1c18,hat:true,sleeve:0xa8784a,trim:0x7a5230,dress(o){let {head:h,body:p,cloth:q,E}=o;robe(o,0x9a6c42,{belt:0x4a3024,len:.7,w:.56});for(let k=0;k<3;k++)for(let i=0;i<14;i++){let a=i*.4488+k*.2;E(k<2?p:q,i%2?0xa8784a:0x855a35,(.43+.03*k)*sin(a),k<2?.62-.28*k:-.3,(.38+.03*k)*cos(a),.12,.17,.08)}
 beard(h,o,0x2a1c18,1.6);long(h,0x2a1c18,1.15);for(let i=0;i<26;i++){let a=i*2.4,r=.95*Math.sqrt((i+.5)/26);E(h,0x2a1c18,r*sin(a),1.0-.55*r*r,r*cos(a)*.95-.12,.24,.2,.24,.04)}}}
const P=[0xc9954a,0x7f8a4c,0xb8693f,0xe2cfa6,0x46608f,0x7d4a5e,0x8a6748,0x4b807c],Q=[0xf0e2c2,0xb8693f,0x46608f,0x8a4a3a,0xd9b777,0xe8dcc0,0x4b807c,0xc9954a],H=[0x2a1d1a,0x4a3124,0x1f191d,0x6b4a34,0x8b8078,0x3a2620,0x55402f,0xb9b2ae]
// 0-7: villagers, disciples, pilgrims. women: 1, 5
export const folk=n=>{let w=n%4==1,c=P[n%8],d=Q[n%8],k=H[n%8];return {other:n%3!=0,plain:true,hair:k,hat:true,sleeve:c,trim:d,dress(o){let {head:h}=o;robe(o,c,{d:w?d:c,w:w?.66:.6,belt:n%2?0x5a3a2c:d})
 if(w){veil(h,d,{len:1.25});return}
 beard(h,o,k,[.5,0,1.1,.35,1.5,0,.8,1.2][n%8]);if(n%8==0)veil(h,d,{band:0x5a3a2c,len:.85,R:1.25,low:.86});if(n%8==2)turban(h,d,0xe8dcc0);if(n%8==6)veil(h,d,{band:0x7d4a5e,len:.7,R:1.25,low:.86});if(n%8==4)turban(h,0xf0e2c2,0xd9b777);if(n%8==3){long(h,k,.6)}
 if(n%2==0)for(let i=0;i<4;i++)B(o.body,d,-.24+i*.15,.72-i*.17,.4+.01*i,.2,.2,.05).rotation.z=.72}}}
const FH=[0x8b8078,0x2a1d1a,0x9a4e28,0x3a2620,0x1f191d,0x6b4a34],FC=[0x3f7f86,0xc9954a,0x9aa36a,0x7d4a5e,0xc8705a,0x5f7f9a]
export const fisher=n=>({other:n%2==0,plain:true,hair:FH[n],hat:true,sleeve:FC[n],trim:0xf0e2c2,dress(o){let c=FC[n],k=FH[n];robe(o,c,{belt:0xf0e2c2,len:.72,w:.56});if(n!=3)beard(o.head,o,k,[1.25,.6,1,0,.3,1.4][n]);if(n==1)C(o.head,0xb8693f,0,.62,0,1.1,1.1,.2,1,.03)}})
export const judas={other:false,plain:true,hair:0x1c1618,hat:true,sleeve:0xb98f2e,trim:0x5a4a20,dress(o){robe(o,0xb98f2e,{d:0x5a4a20,belt:0x3a2c1c});beard(o.head,o,0x1c1618,.2);veil(o.head,0x5a5a38,{len:.8,open:1.05,R:1.25,low:.86})}}
export const teacher=n=>({other:n!=1,plain:true,hair:[0xe4dfd8,0x8b8078,0x3a2620][n],hat:true,sleeve:[0xf4efe2,0x5d6f8f,0x7a4a48][n],trim:[0x46608f,0xf0e2c2,0xd9b777][n],dress(o){let c=[0xf4efe2,0x5d6f8f,0x7a4a48][n],d=[0x46608f,0xf0e2c2,0xd9b777][n];robe(o,c,{d,w:.66,belt:d});for(let j of [-1,1])for(let k=0;k<3;k++)B(o.body,k%2?c:d,j*.23,.72-.24*k,.4+.015*k,.17,.24,.05);beard(o.head,o,[0xe4dfd8,0x8b8078,0x3a2620][n],1.7);turban(o.head,[0xfaf6ea,0xe8dcc0,0xd9b777][n],d)}})
export const leper={other:true,plain:true,hair:0x4a4038,hat:true,sleeve:0xb9ad95,trim:0xe6dcc4,dress(o){let {body:p,head:h,B,C}=o;robe(o,0xa89a80,{d:0x7d715c,belt:0x7d715c,len:.9});for(let k=0;k<5;k++)C(p,k%2?0xe6dcc4:0xcbbfa5,0,.12+k*.16,0,.45-.025*k,.46-.025*k,.09,.87).rotation.z=.12*(k%2?1:-1);veil(h,0x8f836c,{len:1.1,open:.9});for(let k=0;k<3;k++){let m=C(h,k%2?0xe6dcc4:0xd6cab0,0,.42+.12*k,0,1.06-.06*k,1.08-.05*k,.13);m.rotation.z=.1*(k-1)}for(let [x,y] of [[-.55,-.5],[.62,-.35],[.4,-.68]])E(h,0xc48a72,x,y,.98*Math.sqrt(max(0,1-x*x-y*y)),.09,.07,.05)}}
export const roman=n=>({other:n%2==1,plain:true,hat:true,sleeve:0xb32a32,trim:0x9b6a3a,dress(o){let {head:h,body:p,cloth:q,C,E,B}=o,leather=0x6b3a2a
 C(p,0xb32a32,0,.42,0,.36,.45,.86,.84,.045);C(q,0xb32a32,0,0,0,.45,.54,.44,.84,.045);for(let j=0;j<4;j++)C(p,j%2?0x9aa3b0:0xb9c1cc,0,.35+j*.12,0,.425-j*.012,.435-j*.012,.1,.86);C(p,leather,0,.2,0,.47,.47,.1,.85)
 E(h,0xb9c1cc,0,.66,-.04,1.1,.72,1.1,.035);C(h,0xb07a35,0,.57,-.02,1.13,1.16,.14,.99,.03);for(let j of [-1,1])B(h,0xb9c1cc,j*1.0,.1,.18,.09,.6,.42,.06)
 if(n==2||n==3)for(let i=-3;i<=3;i++)B(h,0xd1303a,i*.15,1.62-.03*i*i,-.05,.14,.66,.2,.08).rotation.z=-i*.16}})
export const pilate={plain:true,hair:0x9a948c,hat:true,sleeve:0xf6f1e6,trim:0x7a2a4a,dress(o){let {body:p,cloth:q,head:h}=o;robe(o,0xf6f1e6,{d:0x7a2a4a,belt:0xf6f1e6,w:.66});for(let i=0;i<9;i++){let u=i/8;let b=B(p,i%3==2?0x7a2a4a:0xece4d2,.34-.74*u,.78-.66*u,.41+.05*sin(u*PI),.24,.2,.08);b.rotation.z=.72}E(p,0xece4d2,.3,.79,-.02,.27,.15,.33,.05)
 for(let i=0;i<13;i++){let a=-1.5+i*.25;E(h,0x9a948c,1.02*sin(a),.55-.1*abs(sin(a)),1.0*cos(a),.17,.13,.12)}for(let j of [-1,1])B(h,0xb98a78,j*.2,-.36,.95,.12,.02,.02).rotation.z=-j*.5}}
// people of today, all with a coat and a candle
export const today=n=>({other:n%2==1,plain:true,hair:[0x33241e,0x1f191d,0xb98a4a,0x2a1d1a,0x8b8078,0x6a3a24][n],hat:true,sleeve:[0xd0453c,0x2f6f8f,0xe0a53a,0x4f7d4a,0x6a4a80,0x3a4456][n],trim:0xf0ead8,dress(o){let {head:h,body:p,cloth:q,C,E,B}=o,c=[0xd0453c,0x2f6f8f,0xe0a53a,0x4f7d4a,0x6a4a80,0x3a4456][n],d=[0xf4efe4,0xe0a53a,0x2f6f8f,0xd0453c,0xf4efe4,0xb5412c][n]
 for(let k=0;k<4;k++)C(p,c,0,.12+k*.22,0,.47-.04*k,.49-.04*k,.23,.88,.04);C(q,c,0,-.08,0,.48,.52,.34,.88,.04);C(p,d,0,.8,0,.46,.52,.2,.95,.04)
 if(n==0||n==3||n==5){E(h,d,0,.62,-.04,1.11,.84,1.11,.03);C(h,n==3?0xf4efe4:c,0,.5,-.02,1.13,1.15,.22,1,.03);E(h,0xf4efe4,0,1.5,-.04,.24)}else if(n==1)veil(h,0xe8c9d0,{len:1});else if(n==4)beard(h,o,0x8b8078,.9);else long(h,0xb98a4a,1)}})
