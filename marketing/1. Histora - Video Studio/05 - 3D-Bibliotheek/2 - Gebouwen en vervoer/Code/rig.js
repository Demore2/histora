import * as T from './three.module.js'
export const ink=0x211c30, gold=0xe6b460, brown=0x603936, white=0xfff5df
const {sin,cos,sqrt,PI:P}=Math,V=(...a)=>new T.Vector3(...a),up=V(0,1,0)
// bronze, gold and iron catch the light; cloth and skin stay matte
export const metal=new Set([0xc98a45,0x9c632f,0xdda05a,0xb07a3e,0xd9a64e,0xb07a35,0xe6b460,0x8a8f9a,0x9aa3b0,0xb9c1cc,0xcfd6df])
export function group(p,x=0,y=0,z=0){let a=new T.Group;p.add(a);a.position.set(x,y,z);return a}
function mesh(p,g,c,x,y,z,b){
 let a=new T.Mesh(g,c.isMaterial?c:metal.has(c)?new T.MeshStandardMaterial({color:c,roughness:.36,metalness:.72,envMapIntensity:3}):new T.MeshStandardMaterial({color:c,roughness:.92}));p.add(a);a.position.set(x,y,z)
 if(b){let o=new T.Mesh(g,new T.MeshBasicMaterial({side:T.BackSide,color:ink}));o.scale.set(1+b,1+b,1+b);a.add(o)}
 return a
}
const ball=new T.SphereGeometry(1,24,16),cube=new T.BoxGeometry()
export function E(p,c,x,y,z,w,h=w,d=w,b=0){let a=mesh(p,ball,c,x,y,z,b);a.scale.set(w,h,d);return a}
export function B(p,c,x,y,z,w,h,d,b=0){let a=mesh(p,cube,c,x,y,z,b);a.scale.set(w,h,d);return a}
export function C(p,c,x,y,z,r,R,h,d=1,b=0){let a=mesh(p,new T.CylinderGeometry(r,R,h,36),c,x,y,z,b);a.scale.z=d;return a}
export function rod(p,c,r,b=0){return C(p,c,0,0,0,r,r,1,1,b)}
export function join(o,a,b){let v=b.clone().sub(a);o.position.lerpVectors(a,b,.5);o.scale.y=v.length();o.quaternion.setFromUnitVectors(up,v.normalize());return o}
export function poly(p,c,pts,z,d,b=.02){let s=new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y)));let g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.computeBoundingBox();let m=g.boundingBox.getCenter(V());g.center();return mesh(p,g,c,m.x,m.y,z+m.z,b)}
export function hand(p,type){
 let a=group(p); E(a,ink,0,0,0,.082,.092,.063)
 for(let i=0;i<4;i++){let open=type==0||type==2&&i==0;let f=E(a,ink,(i-1.5)*(type==0?.052:.036),open?.107:.055,.018,.024,open?.092-i*.008:.043,.032);f.rotation.z=type==0?(1.5-i)*.21:0}
 E(a,ink,-.075,.012,.059,.038,.076,.036).rotation.z=type==0?.88:-.45
 return a
}
export const names=['Neutral','Happy','Proud','Afraid','Startled','Angry','Sad','Uncertain','Guilty','Determined','Sly','Relieved']
// brow height, outer rise, aperture, smile, opening, gaze, gaze height, asymmetry
const moods=[[.21,.01,1,0,0,0,0,0],[.25,-.03,.86,.21,.08,.03,0,0],[.23,-.025,.73,.126,0,.04,.038,.03],[.28,-.075,1.15,-.13,.08,-.06,-.03,0],[.32,-.015,1.22,0,.18,0,.025,0],[.14,.095,.8,-.12,.055,0,0,0],[.18,-.086,.81,-.15,0,0,-.06,0],[.23,-.025,.91,-.055,0,.06,.035,.086],[.19,-.06,.92,-.04,.024,-.062,-.064,-.025],[.18,.047,.94,-.008,0,.054,.017,0],[.16,.06,.68,.095,.01,.063,0,.042],[.24,-.043,.08,.13,.025,0,0,0]]
moods.push([.18,.047,.89,.092,0,.03,.021,.022])
moods.push([.27,-.05,.62,0,.1,0,.02,0]) // 13: singing
moods.push([.17,.05,.8,-.02,0,0,0,0]) // 14: aiming, one eye shut
function face(other){
 let api={blind:false,sing:1,plain:other}
 let cv=document.createElement('canvas');cv.width=1536;cv.height=768
 let ctx=cv.getContext('2d'),tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace
 let last=''
 function draw(k,blink=0,gaze=0){
 let key=[k,blink,gaze,api.blind,api.sing].join();if(key==last)return;last=key
 let [y,r,h,s,o,g,j,t]=moods[k],c=ctx
 c.setTransform(244.46,0,0,-244.46,384,384);c.fillStyle=other?'#dfab83':'#fff4df';c.fillRect(-2,-2,7,4)
 let dark='#211b2e'
 function dot(x,y,w,h,col){c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fillStyle=col;c.fill()}
 function line(w,x,y,m,n,u,v){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(m,n,u,v);c.strokeStyle=dark;c.lineCap='round';c.lineWidth=w;c.stroke()}
 for(let i of [-1,1]){
 let x=i*(other?.385:.34),a=y+t*i,H=h*(1-blink)*(other?.154:.218)
 line(.071,x-.157*i,a-r,x,a+.026,x+.157*i,a+r)
 if(api.blind&&i<0){line(.052,x-.17,-.13,x,-.2,x+.17,-.13);line(.034,x-.1,-.2,x-.12,-.25,x-.13,-.28);line(.034,x+.09,-.2,x+.11,-.25,x+.12,-.28);c.lineCap='round';c.strokeStyle='#b5664f';c.lineWidth=.036;c.beginPath();c.moveTo(x-.07,.13);c.lineTo(x+.06,-.4);c.stroke()}
 else if(H>.04&&!(k==14&&i<0)){dot(x,-.103,.207,H+.022,dark);dot(x,-.103,.164,H-.017,'white')
 let X=x+g+gaze,Y=-.107+j;dot(X,Y,.059,Math.min(.091,H*.7),dark);dot(X-.017,Y+.032,.016,.02,'white')}
 else line(.047,x-.16,-.09,x,-.16,x+.16,-.09)
 if(!api.plain)for(let [u,v] of [[.61,-.37],[.72,-.34],[.69,-.43]])dot(i*u,v,.022,.021,'#af6543')
 }
 if(k==4||k==13)dot(0,-.55,k==13?.12:.102,.136*(k==13?api.sing:1),dark)
 else {let a=-.55+s*.36;line(.05,-.164,a,0,a-s,.164,a+t);if(o)line(.041,-.16,a,0,a-s-o,.16,a+t)}
 tex.needsUpdate=true
 }
 return Object.assign(api,{draw,mat:new T.MeshStandardMaterial({map:tex,color:0xbcbcc4,emissive:0xcccccc,emissiveMap:tex,roughness:1})})
}
function hair(p,hat){
 // sculpted cap with angular fringe
 let edge=[[-P,-.34],[-2,-.25],[-1.35,-.04],[-.98,-.05],[-.79,.36],[-.37,.51],[-.368,.395],[.08,.41],[.45,.64],[.72,.24],[1.22,.02],[1.55,-.15],[2,-.32],[P,-.34]]
 let pts=[],idx=[],N=16
 function point(u,v,R){return [R*sin(u)*cos(v),R*sin(v),R*cos(u)*cos(v)]}
 let prev
 for(let l=1;l<edge.length;l++){
 let [a,b]=edge[l-1],[x,y]=edge[l]
 for(let j=0;j<=8;j++){
 let u=a+(x-a)*j/8,v=b+(y-b)*j/8,base=pts.length/3
 for(let n=0;n<=N;n++){
 pts.push(...point(u,v+(P/2-v)*n/N,1.055))
 if(n&&base){let q=base+n;idx.push(q-N-2,q-1,q,q-N-2,q,q-N-1)}
 }
 let cur=V(...point(u,v,1.055));if(prev&&prev.distanceTo(cur)>.0001)join(rod(p,ink,.028),prev,cur);prev=cur
 }}
 let geo=new T.BufferGeometry;geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(idx);geo.computeVertexNormals()
 mesh(p,geo,p.userData.hair??(p.userData.other?ink:brown),0,0,0,.032)
 if(!hat){poly(p,0xad6540,[[-.713,.553],[-.489,.775],[-.27,.817]],.641,.022,0)}
}
export function rig(parent,suit){
 let root=group(parent),body=group(root),head=group(body,0,1.73),f=face(suit.other)
 E(head,f.mat,0,0,0,1,1,1,.047);head.userData.other=suit.other;head.userData.hair=suit.hair;f.plain=suit.other||suit.plain;hair(head,suit.hat)
 let cloth=group(body);suit.dress({head,body,cloth,E,C,B,poly,group,ink,gold,white,brown})
 let limbs=[-1,1].map(i=>{
 let arm=group(body),leg=group(root),palm=group(arm),hands=[0,1,2,3].map(k=>hand(palm,k))
 let thigh=rod(leg,ink,.066),shin=rod(leg,ink,.067),boot=group(leg)
 E(boot,ink,0,-.026,.061,.117,.069,.184)
 if(suit.hat)C(boot,0x38252a,0,.084,0,.09,.078,.199,1,.09)
 let upper=rod(arm,suit.sleeve||ink,suit.hat?.091:.065,.095),lower=rod(arm,suit.sleeve||ink,suit.hat?.083:.063,.085)
 let cuff=rod(arm,suit.trim||ink,suit.hat?.092:.066)
 let knee=E(leg,ink,0,0,0,.068),elbow=E(arm,suit.sleeve||ink,0,0,0,suit.hat?.094:.067)
 return {i,palm,hands,thigh,shin,boot,upper,lower,knee,elbow,cuff}
 })
 return {root,body,head,limbs,cloth,face:f}
}





