const valley=new T.Group();world.add(valley)
for(let obj of [...world.children])if(!obj.isLight&&obj!==valley&&!people.some(a=>a.m===obj))valley.add(obj)
for(let i=1;i<=8;i++)soldier((i%2?1:-1)*(.87+rand()*1.04),-4.9-i*.53,i+8)
people.sort((a,b)=>b.id-a.id)
for(let a of people){a.origin=a.m.position.clone();a.m.geometry.translate(0,1.2,0);a.m.position.y=0}
let others={}
function switchSet(name){
valley.visible=name==='road'
for(let k in others)others[k].visible=name===k
world.background=new T.Color(0x7595ae);world.fog.color.set(0xc3bba4);world.fog.density=.039;sun.color.set(0xffdfae);sun.intensity=2.2}
function view(x,y,z,cx,cy,cz=0,roll=0){
camera.position.set(x,y,z);camera.lookAt(cx,cy,cz);camera.rotateZ(roll);camera.updateMatrixWorld()}
function cast(mode='line',offset=0){
for(let a of people){
let {id,m,origin}=a
m.visible=mode!=='none'&&(!id||id<=(16))
if(!m.visible)continue
m.position.set(origin.x,0,origin.z+offset);if(others.city?.visible&&origin.z< -5.6)m.visible=false
m.rotation.y=Math.atan2(camera.position.x-m.position.x,camera.position.z-m.position.z)*.76
let scale=id?.87+(id%5)*.043:1;m.scale.setScalar(scale)
pose(a,mode==='salute'&&id?'cheer':mode==='end'&&id?'rest':mode)
}}
function makeStage(name,fn){
let root=new T.Group();others[name]=root
let old=world.add;world.add=m=>root.add(m);fn(root);world.add=old;world.add(root);root.visible=false}
function group(fn){
let root=new T.Group(),old=world.add;world.add=m=>root.add(m);fn(root);world.add=old;world.add(root);return root}
function sphere(col,x,y,z,w,h=w,d=w){let m=mesh(new T.SphereGeometry(1,14,9),col,x,y,z);m.scale.set(w,h,d);return m}
function rod(col,x,y,z,r,h){return mesh(new T.CylinderGeometry(r,r,h,12),col,x,y,z)}
function bar(col,a,b,r){
let A=new T.Vector3(...a),B=new T.Vector3(...b),C=A.clone().lerp(B,.5),m=rod(col,C.x,C.y,C.z,r,A.distanceTo(B));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());return m}
let gold=0xe7a342,ink=0x202431,cream=0xffe6bc,red=0x97262a
let flags=[]
function banner(x,y,z,s=1){
rod(0x513322,x,y*.5,z,.031*s,y);sphere(gold,x,y,z,.069*s)
let geo=new T.PlaneGeometry(1.38,.88,18,3);geo.translate(.69,-.44,0)
let colors=[]
for(let j=0;j<geo.attributes.position.count;j++){let v=new T.Color([0x16387e,0xffeee0,0xc5272d][Math.min(2,Math.floor(geo.attributes.position.getX(j)/.46))]);colors.push(v.r,v.g,v.b)}
geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));let m=mesh(geo,0xffffff,x,y-.08*s,z)
m.material.side=T.DoubleSide;m.material.vertexColors=true;m.scale.setScalar(s);flags.push(m)}
function wind(){for(let m of flags){let p=m.geometry.attributes.position
for(let i=0;i<p.count;i++){let x=p.getX(i);p.setZ(i,x*.19*sin(x*6-t*6+m.position.x))}
p.needsUpdate=true;m.geometry.computeVertexNormals()}}

