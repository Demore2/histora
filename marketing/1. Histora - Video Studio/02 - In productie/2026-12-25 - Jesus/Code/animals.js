// donkey (restyled horse of the rig), sheep, dove, vulture, palm frond
import * as T from './three.module.js'
import {E,C,B,group,ink} from './rig.js'
const {sin,cos,PI,abs}=Math
export function donkey(r,blanket=0xb8693f){let m={0x995137:0x9b928c,0x2a5458:blanket,0x6a3d31:0x5c4a40};r.pr.horse.traverse(o=>{if(!o.isMesh)return;let h=o.material.color.getHex();if(h in m)o.material.color.setHex(m[h])
 if(abs(o.scale.y-.193)<.001){o.scale.set(.085,.4,.075);o.position.y=1.24;o.position.x*=1.35}if(abs(o.scale.x-.187)<.001)o.material.color.setHex(0xe4dbd0);o.castShadow=true});return r}
export function sheep(p,s=1,dark=false){let g=group(p),b=group(g),w=dark?0x6a5a50:0xf2ead8,f=dark?0x2f2624:0x4a3c38;g.scale.setScalar(s);for(let i=0;i<34;i++){let a=i*2.4,y=1-2*(i+.5)/34,q=Math.sqrt(1-y*y);E(b,w,.42*q*cos(a),.95+.4*y,.68*q*sin(a),.21,.2,.21,.05)}E(b,w,0,.95,0,.4,.38,.64)
 let h=group(b,0,1.2,.78);E(h,f,0,0,.1,.2,.22,.31,.06);for(let i=0;i<5;i++)E(h,w,(i-2)*.09,.2,-.02,.11,.1,.13,.05);for(let j of [-1,1]){E(h,f,j*.27,.06,-.02,.14,.055,.08,.08);E(h,0xffffff,j*.12,.06,.33,.065,.075,.04);E(h,ink,j*.12,.055,.36,.035,.045,.03)}
 let L=[-1,1].flatMap(j=>[-1,1].map(k=>{let l=group(g,j*.22,.62,k*.36);C(l,f,0,-.3,0,.07,.06,.62,1,.06);l.p=(j*k>0?0:PI);return l}));g.walk=(t,k=1)=>{L.forEach(l=>l.rotation.x=.5*k*sin(t*9+l.p));b.position.y=.04*k*abs(sin(t*9));h.rotation.x=.12*sin(t*3)};g.head=h;g.traverse(o=>{if(o.isMesh)o.castShadow=true});g.visible=false;return g}
const tri=(P,...v)=>P.push(...v.flat())
export function frondGeo(n=17,L=1){let P=[];let at=u=>[0,L*(1.0*u-.12*u*u),L*(-.0+.55*u*u)];for(let i=0;i<n;i++){let u=.12+.86*i/n,a=at(u),b=at(u+.045),l=L*.42*sin(PI*(.12+.8*u))**.7;for(let s of [-1,1])tri(P,a,b,[s*l,a[1]+l*.55,a[2]-l*.25+.0])}for(let i=0;i<8;i++){let a=at(i/8),b=at((i+1)/8),w=.018*L;tri(P,[-w,a[1],a[2]],[w,a[1],a[2]],b,[0,a[1],a[2]-w],[0,a[1],a[2]+w],b)}
 let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.computeVertexNormals();return g}
export const frondMat=new T.MeshStandardMaterial({color:0x4c7a34,roughness:.8,side:T.DoubleSide})
let FG;export function frond(p,s=1.9,c){FG??=frondGeo();let m=new T.Mesh(FG,c?new T.MeshStandardMaterial({color:c,roughness:.8,side:T.DoubleSide}):frondMat);m.scale.setScalar(s);m.castShadow=true;p.add(m);return m}
export function bird(p,c=0xf6f2ea,s=1){let g=group(p);g.scale.setScalar(s);E(g,c,0,0,0,.12,.12,.27,.07);E(g,c,0,.1,.27,.1,.1,.11,.07);C(g,0xd98a3a,0,.09,.41,.0,.03,.1).rotation.x=PI/2;for(let j of [-1,1])E(g,ink,j*.07,.13,.33,.02);let s1=new T.Shape([[0,.14],[.35,.17],[.78,.0],[.4,-.12],[0,-.16]].map(q=>new T.Vector2(...q))),wg=new T.ShapeGeometry(s1);wg.rotateX(-PI/2)
 let W=[-1,1].map(j=>{let q=group(g,j*.06,.05,0),m=new T.Mesh(wg,new T.MeshStandardMaterial({color:c,side:T.DoubleSide,roughness:1}));m.scale.x=j;m.castShadow=true;q.add(m);return [q,j]});g.flap=t=>W.forEach(([q,j])=>q.rotation.z=j*(.25+.75*sin(t)));g.flap(0);g.visible=false;return g}
