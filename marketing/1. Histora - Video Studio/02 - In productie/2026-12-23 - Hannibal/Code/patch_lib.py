s=open('lib.js',encoding='utf-8').read()
a=s.index("export const scene=new T.Scene"); b=s.index("export function shot(")
s=s[:a]+'''export const scene=new T.Scene,cam=new T.PerspectiveCamera(42,9/16,.1,900)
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
'''+s[b:]
s=s.replace("cam.position.set(x,y,z);cam.lookAt(X,Y,Z)}","cam.position.set(x,y,z);cam.lookAt(X,Y,Z);focus=Math.hypot(x-X,y-Y,z-Z)}")
s=s.replace("import {rng} from '../QA/nature.mjs'","import {rng} from '../QA/nature.mjs'\nimport {makePost,flame,time} from './env.js'")
s=s.replace("let r=rig(parent,costume);","let r=rig(parent,costume);faceMats.push(r.face.mat);")
a=s.index("// instanced crowd of tiny soldiers"); b=s.index("let fires=[]")
s=s[:b]+'''// bake: the real figure frozen into one mesh, so every extra is the same doll as the lead. costumes are dealt round-robin.
const lowS=new T.SphereGeometry(1,12,8),lowC=new Map
export function bake(parent,n,costumes,{acts=[['walk',.1],['walk',.6]],mood=9,dress}={}){
 let sets=[];for(let [ci,co] of costumes.entries()){let [act,u]=acts[ci%acts.length],r=rig(scene,co);r.pose=animate(r);put(r,0,0,0,Array.isArray(mood)?mood[ci%mood.length]:mood,act,u);dress?.(r,ci);r.root.updateMatrixWorld(true)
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
'''+s[s.index("export function burst("):]
open('lib.js','w',encoding='utf-8').write(s)
r=open('rig.js',encoding='utf-8').read()
r=r.replace("let a=new T.Mesh(g,c.isMaterial?c:new T.MeshStandardMaterial({color:c,roughness:.92}))","let a=new T.Mesh(g,c.isMaterial?c:metal.has(c)?new T.MeshStandardMaterial({color:c,roughness:.36,metalness:.72,envMapIntensity:3}):new T.MeshStandardMaterial({color:c,roughness:.92}))")
r=r.replace("export function group(","// bronze, gold and iron catch the light; cloth and skin stay matte\nexport const metal=new Set([0xc98a45,0x9c632f,0xdda05a,0xb07a3e,0xd9a64e,0xb07a35,0xe6b460,0x8a8f9a,0x9aa3b0,0xb9c1cc,0xcfd6df])\nexport function group(",1)
open('rig.js','w',encoding='utf-8').write(r)
