// Shared stage: renderer, light presets, actors, limbs, falls, crowds, fire, dust.
import * as T from './three.module.js'
import {rig,group,E,B,C,join,rod,ink,gold} from './rig.js'
import {animate} from './motion.js'
import {rng} from '../QA/nature.mjs'
import {makePost,flame,time} from './env.js'
export {T,rig,group,E,B,C,join,rod,ink,gold}
export const {sin,cos,PI,max,min,abs,floor,exp,hypot,sign}=Math,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
export const cl=x=>min(1,max(0,x)),s=x=>cl(x)**2*(3-2*cl(x)),mix=(a,b,k)=>a+(b-a)*k,rand=rng(23)
export const scene=new T.Scene,cam=new T.PerspectiveCamera(42,9/16,.1,900)
export const R=new T.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});R.setSize(1080,1920);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
const post=makePost(R)
export const sun=new T.DirectionalLight(0xffffff,3),fill=new T.HemisphereLight(0xffffff,0x887799,1.5),rim=new T.DirectionalLight(0xffffff,1),key=new T.PointLight(0xffc890,0,14)
sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.normalBias=.035;sun.shadow.bias=-.0003;sun.shadow.radius=2.5
scene.add(sun,sun.target,fill,rim,rim.target,key);scene.fog=new T.FogExp2(0xffffff,.02)
// studio probe for bronze and gold: warm window, violet floor
{let e=new T.Scene,q=new T.Mesh(new T.SphereGeometry(5,24,16),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 d;void main(){vec3 n=normalize(d);vec3 c=mix(vec3(.16,.1,.13),vec3(.55,.68,.95),smoothstep(-.1,.7,n.y));c+=vec3(5.,4.2,3.)*smoothstep(.72,.9,dot(n,normalize(vec3(-.6,.6,.6))))+vec3(1.6,1.,.7)*smoothstep(.8,.95,dot(n,normalize(vec3(.8,.25,.4))));gl_FragColor=vec4(c,1.);}'}));e.add(q)
 scene.environment=new T.PMREMGenerator(R).fromScene(e).texture}
export let faces=[],faceMats=[],P={}
export function light({bg,fog=.02,sun:[sc,si,sx,sy,sz],fill:[f1,f2,fi],rim:[rc,ri,rx,ry,rz],at=[0,0,0],box=11,lvl=1,env=.35,post:po={}}){
 scene.background=(scene.fog.color.set(bg)).clone();scene.fog.density=fog
 let d=V(sx,sy,sz).normalize().multiplyScalar(60);sun.color.set(sc);sun.intensity=si;sun.position.set(d.x+at[0],d.y+at[1],d.z+at[2]);sun.target.position.set(...at)
 Object.assign(sun.shadow.camera,{left:-box,right:box,top:box,bottom:-box,near:2,far:140});sun.shadow.camera.updateProjectionMatrix()
 fill.color.set(f1);fill.groundColor.set(f2);fill.intensity=fi;scene.environmentIntensity=env
 rim.color.set(rc);rim.intensity=ri;rim.position.set(rx+at[0],ry+at[1],rz+at[2]);rim.target.position.set(...at);key.intensity=0;P={...po};for(let m of faceMats)m.emissiveIntensity=.62*lvl
}
export const setPost=o=>Object.assign(P,o)
export function render(sk){if(P.fd==null){P.fd=focus}post(scene,cam,{...P,sunDir:P.ray?(P.raySun||sk?.sun):null})}
let focus=8
export function shot(x,y,z,X,Y,Z,fov=42,roll=0){cam.fov=fov;cam.updateProjectionMatrix();cam.up.set(sin(roll),cos(roll),0);cam.position.set(x,y,z);cam.lookAt(X,Y,Z);focus=Math.hypot(x-X,y-Y,z-Z)}
export const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.95,...o})
export const legs=(r,on)=>{for(let l of r.limbs)for(let k of ["thigh","shin","boot","knee"])l[k].visible=on}
export function actor(costume,scale=1,parent=scene){
 let r=rig(parent,costume);legs(r,!costume.gown);faceMats.push(r.face.mat);r.pose=animate(r);r.root.scale.setScalar(scale);r.root.traverse(o=>{if(o.isMesh)o.castShadow=true});r.root.visible=false;return r
}
export function put(r,x,z,yaw,mood,act='idle',u=0,y=0){
 r.root.visible=true;r.root.rotation.set(0,0,0);r.pose(act,u,yaw,mood);r.root.position.set(x,y,z)
 for(let k of ['horse','seat','wall','paper'])if(k!='horse'||act!='ride')r.pr[k].visible=false
 return r
}
// reach: place hand i (0 = canvas left) at a point in body space
export function reach(r,i,x,y,z,mode=1,bend=[.6,-.7,-.4]){
 let l=r.limbs[i],S=V(l.i*.348,.657,0),H=V(x,y,z),d=S.distanceTo(H),L=r.arm||.83
 if(d>L)H.lerpVectors(S,H,L/d);d=min(d,L)
 let J=S.clone().lerp(H,.5),ax=H.clone().sub(S).normalize(),q=V(l.i*bend[0],bend[1],bend[2]);q.addScaledVector(ax,-ax.dot(q)).normalize();J.addScaledVector(q,Math.sqrt(max(0,.42**2-(d/2)**2)))
 join(l.upper,S,J);join(l.lower,J,H);join(l.cuff,J.clone().lerp(H,.78),H);l.elbow.position.copy(J);l.palm.position.copy(H)
 l.hands.forEach((h,n)=>h.visible=n===mode);l.palm.rotation.set(0,0,mode==2?(l.i>0?-1.48:1.48):mode==0?-l.i*.4:PI)
}
// step: place foot i at a point in root space (hip follows body)
export function step(r,i,x,y,z,pitch=0,yaw=null){
 let l=r.limbs[i],A=V(l.i*.168,0,0).applyEuler(r.body.rotation).add(r.body.position),F=V(x,y,z),d=A.distanceTo(F),L=.94
 if(d>L)F.lerpVectors(A,F,L/d);d=min(d,L)
 let K=A.clone().lerp(F,.5),ax=F.clone().sub(A).normalize(),q=V(l.i*.25,0,1);q.addScaledVector(ax,-ax.dot(q)).normalize();K.addScaledVector(q,Math.sqrt(max(0,.475**2-(d/2)**2)))
 l.knee.position.copy(K);join(l.thigh,A,K);join(l.shin,K,F);l.boot.position.copy(F);l.boot.rotation.set(pitch,yaw??l.i*.13,0)
}
// A real fall: ballistic arc, tumble round the centre of mass, trailing limbs, impact squash, a bounce, then rest.
// t in seconds since losing balance. dir = travel per second [x,z]. y0 = start height, up = launch speed, floor height of the resting body.
export function fall(r,t,{x=0,z=0,y0=1,up=1.2,dir=[1,0],spin=1.5,yaw=0,mood=4,floorY=.55,g=11}){
 t=max(0,t);let hit=(up+Math.sqrt(up*up+2*g*max(0,y0-floorY)))/g,a=min(t,hit),b=max(0,t-hit),hop=min(b,.3),slide=b>0?(1-exp(-b*5))*.2:0
 put(r,0,0,0,b>.35?6:mood,'idle',.2)
 let y=t<hit?y0+up*a-g*a*a/2:floorY+(hop<.3?1.05*hop-3.5*hop*hop:0)
 let ang=spin*s(a/hit*.92+.04)*.94+(b>0?spin*.06*s(b*4):0)
 r.root.position.set(x+dir[0]*(a+slide),y,z+dir[1]*(a+slide));r.root.rotation.set(0,yaw,0)
 r.body.position.set(0,0,0);r.body.rotation.set(ang,0,.25*sin(ang));let sq=b>0?.2*exp(-b*9)*cos(b*26):0
 r.body.scale.set(1+sq*.5,1-sq,1+sq*.5)
 let w=t<hit?1:exp(-b*6),f=9*t
 r.head.rotation.set(-.5*w+(b>0?.3*exp(-b*7)*sin(b*20):0),.12*sin(f)*w,.22*sin(f*.7)*w)
 for(let i of [0,1]){let j=i?1:-1
 reach(r,i,j*(.72+.12*w*sin(f+i*2)),.55+.55*w*cos(f*.8+i*2.4),.2+.35*w*sin(f+i*3),0)
 let q=V(j*(.22+.1*w),-.62+.12*w*sin(f+i*PI),.16+.42*w*sin(f*.9+i*2.6)).applyEuler(r.body.rotation);step(r,i,q.x,q.y,q.z,ang)}
 return {hit,b}
}
export function mount(r,e,{yaw=0,mood=0,u=0,z=.42,look=0,nod=0}={}){
 if(r.root.parent!==e.body)e.body.add(r.root)
 put(r,0,z,yaw,mood,'ride',u,-.79);r.pr.horse.visible=false
 r.head.rotation.y+=look;r.head.rotation.x+=nod
 for(let i of [0,1]){let j=i?1:-1;step(r,i,j*1.0,1.25,.42,.1)}
}
export function free(r){if(r.root.parent!==scene)scene.add(r.root)}
// instanced crowd of tiny soldiers, one colour set. set(i,x,y,z,yaw,scale)
export function crowd(parent,n,{tunic,metal,shield,crest,spear=false,skin=0xf2dcbc}){
 let geo={body:new T.CylinderGeometry(.34,.5,1.25,8).translate(0,.85,0),head:new T.SphereGeometry(.62,12,9).translate(0,1.95,0),helm:new T.SphereGeometry(.68,12,7,0,PI*2,0,PI*.5).translate(0,2.02,0)}
 if(crest)geo.crest=new T.BoxGeometry(.7,.42,.16).translate(0,2.78,0)
 if(shield)geo.shield=new T.BoxGeometry(.8,1.25,.1).translate(0,.95,.52)
 if(spear)geo.spear=new T.CylinderGeometry(.035,.035,4.1,5).translate(.62,2.1,.1)
 let col={body:tunic,head:skin,helm:metal,crest,shield,spear:0x4a3128},ms=Object.entries(geo).map(([k,g])=>{let m=new T.InstancedMesh(g,std(col[k]),n);m.castShadow=k!='spear';m.receiveShadow=true;m.frustumCulled=false;parent.add(m);return m})
 let o=new T.Object3D
 return {ms,n,set(i,x,y,z,yaw=0,sc=1,lean=0){o.position.set(x,y,z);o.rotation.set(lean,yaw,0,'YXZ');o.scale.setScalar(sc);o.updateMatrix();for(let m of ms)m.setMatrixAt(i,o.matrix)},done(){for(let m of ms)m.instanceMatrix.needsUpdate=true}}
}
// bake: the real figure frozen into one mesh, so every extra is the same doll as the lead. costumes are dealt round-robin.
const lowS=new T.SphereGeometry(1,12,8),lowC=new Map
export function bake(parent,n,costumes,{acts=[['walk',.1],['walk',.6]],mood=9,dress}={}){
 let sets=[];for(let [ci,co] of costumes.entries()){let [act,u]=acts[ci%acts.length],r=rig(scene,co);r.pose=animate(r);put(r,0,0,0,Array.isArray(mood)?mood[ci%mood.length]:mood,act,u);legs(r,!co.gown);dress?.(r,ci);r.root.updateMatrixWorld(true)
  let P=[],N=[],C=[],I=[],hm=null,c=new T.Color,v=V();r.root.traverseVisible(o=>{if(!o.isMesh)return;if(o.material.map){hm={g:o.geometry.clone().applyMatrix4(o.matrixWorld),m:o.material};return}
   let g=o.geometry,q=g.parameters,m=o.material,sc=o.getWorldScale(V());if(g.type=='SphereGeometry'&&max(sc.x,sc.y)<.8)g=lowS;else if(g.type=='CylinderGeometry'&&q.radialSegments>14){let k=[q.radiusTop,q.radiusBottom,q.height].join();if(!lowC.has(k))lowC.set(k,new T.CylinderGeometry(q.radiusTop,q.radiusBottom,q.height,14));g=lowC.get(k)}
   let p=g.attributes.position,nn=g.attributes.normal,b=P.length/3,nm=new T.Matrix3().getNormalMatrix(o.matrixWorld),fl=m.side==T.BackSide;c.copy(m.color)
   for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);P.push(v.x,v.y,v.z);v.fromBufferAttribute(nn,i).applyMatrix3(nm).normalize();fl?N.push(-v.x,-v.y,-v.z):N.push(v.x,v.y,v.z);C.push(c.r,c.g,c.b)}
   let ix=g.index?g.index.array:Array.from({length:p.count},(_,i)=>i);for(let i=0;i<ix.length;i+=3)fl?I.push(b+ix[i],b+ix[i+2],b+ix[i+1]):I.push(b+ix[i],b+ix[i+1],b+ix[i+2])})
  let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);r.root.visible=false;scene.remove(r.root);faceMats.push(hm.m)
  let k=Math.ceil(n/costumes.length),ms=[new T.InstancedMesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.8}),k),new T.InstancedMesh(hm.g,hm.m,k)];ms.forEach(m=>{m.castShadow=m.receiveShadow=true;m.frustumCulled=false;parent.add(m)});sets.push(ms)}
 let o=new T.Object3D,K=costumes.length,ms=sets.flat();o.position.set(0,-900,0);o.updateMatrix();for(let m of ms)for(let i=0;i<m.count;i++)m.setMatrixAt(i,o.matrix)
 return {ms,n,set(i,x,y,z,yaw=0,sc=1,lean=0){o.position.set(x,y,z);o.rotation.set(lean,yaw,0,'YXZ');o.scale.setScalar(sc);o.updateMatrix();for(let m of sets[i%K])m.setMatrixAt(floor(i/K),o.matrix)},done(){for(let m of ms)m.instanceMatrix.needsUpdate=true}}
}
let fires=[]
export function fire(p,x,y,z,size,power=12,n=10){
 let f=group(p,x,y,z);f.scale.setScalar(size);let a=flame(f,1,rand()*50),b=flame(f,.72,rand()*50);b.position.set(.12,0,.05)
 let l=power?new T.PointLight(0xff8a35,power,16*Math.sqrt(size)):null;if(l){f.add(l);l.position.y=.9}
 fires.push({l,power,ph:rand()*9});return f
}
export function burn(t){time.value=t;for(let {l,power,ph} of fires)if(l)l.intensity=power*(1+.16*sin(17*t+ph)+.1*sin(27*t+ph*2))}
// soft puffs (dust, snow spray, splash)
const puffTex=[0,1,2].map(k=>{let c=document.createElement('canvas');c.width=c.height=256;let g=c.getContext('2d');for(let i=0;i<150;i++){let a=rand()*6.28,d=88*rand()**.6,r=(10+34*rand())*(1-d/150),x=128+cos(a)*d,y=128+sin(a)*d,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(255,255,255,${.16+.14*rand()})`);q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}return new T.CanvasTexture(c)})
export function puffs(p,n,c){return Array.from({length:n},(_,i)=>{let o=new T.Sprite(new T.SpriteMaterial({map:puffTex[i%3],color:c,transparent:true,depthWrite:false,rotation:rand()*6.28}));o.userData.r=[rand(),rand(),rand(),rand()];p.add(o);o.visible=false;return o})}
export function burst(ps,t,x,y,z,{size=1,spread=1.6,rise=.8,life=1.1,op=.7}={}){ps.forEach(o=>{let [a,b,c,d]=o.userData.r,k=t/(life*(.6+.6*b));o.visible=t>0&&k<1;if(!o.visible)return;let q=1-(1-k)**2.4,A=a*2*PI;o.position.set(x+cos(A)*spread*c*q,y+rise*d*q,z+sin(A)*spread*c*q*.7);o.scale.setScalar(size*(.4+q*(.7+b)));o.material.opacity=op*(1-k)**1.4})}
