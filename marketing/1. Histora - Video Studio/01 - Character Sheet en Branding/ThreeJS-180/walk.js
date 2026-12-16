const T=window.THREE,{sin,cos,PI,sqrt}=Math,V=(...a)=>new T.Vector3(...a)
const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,9/16,.025,120),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
r.setSize(1080,1920);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
scene.background=new T.Color(0x87d5ea);scene.fog=new T.FogExp2(0xffe6c8,.041)
const sun=new T.DirectionalLight(0xffe3b5,2.1)
sun.position.set(6,10,4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-7,right:7,bottom:-8,top:8,near:.1,far:36});sun.shadow.normalBias=.012;sun.shadow.bias=-.0002
scene.add(sun,new T.HemisphereLight(0xfff9ff,0xe5b7ad,1.93))
const ink=0x21182e,orange=0xff7222,hair=0x63302a,teal=0x16728a,gold=0xffbc53,white=0xfff3ef
const black=new T.MeshBasicMaterial({color:ink,side:T.BackSide}),mats={},sphere=new T.SphereGeometry(1,32,22),cub=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,14)
function group(parent,x=0,y=0,z=0){let a=new T.Group();a.position.set(x,y,z);parent.add(a);return a}
function mesh(a,geo,col,x,y,z,w=1,h=1,d=1,out=0){
let m=new T.Mesh(geo,typeof col==='object'?col:mats[col]??=(col===ink?new T.MeshBasicMaterial({color:ink}):new T.MeshLambertMaterial({color:col})))
m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=true;m.receiveShadow=true;a.add(m)
if(out){let b=new T.Mesh(geo,black);b.scale.set(1+out/w,1+out/h,1+out/d);m.add(b)}return m}
const oval=(a,...p)=>mesh(a,sphere,...p),box=(a,...p)=>mesh(a,cub,...p),rod=(a,...p)=>mesh(a,cyl,...p)
function span(m,A,B){m.position.lerpVectors(A,B,.5);m.scale.y=A.distanceTo(B);m.quaternion.setFromUnitVectors(V(0,1,0),B.clone().sub(A).normalize())}
function line(a,c,r,A,B){let m=rod(a,c,0,0,0,r,1,r);span(m,A,B);return m}
function arc(a,c,w,...ps){return mesh(a,new T.TubeGeometry(new T.CatmullRomCurve3(ps.map(v=>V(...v))),16,w,8,false),c,0,0,0)}
const boy=group(scene),body=group(boy),head=group(body,0,.996,.016),eyes=[],arms=[],legs=[]
oval(head,white,0,0,0,.523,.477,.485,.021)
const capGeo=new T.SphereGeometry(1,48,20,0,2*PI,0,PI*.56)
const cap=mesh(head,capGeo,hair,0,.025,-.017,.561,.51,.525,.02);cap.rotation.x=-.76
function lock(points,color){
let [a,b,c,d]=points,curve=new T.CatmullRomCurve3(points.map(([x,y,z])=>V(x,y,z))),vs=[],idx=[]
for(let j=0;j<=18;j++){let v=j/18,p=curve.getPoint(v),u=curve.getTangent(v),n=V(-u.y,u.x,0).normalize(),b=u.clone().cross(n).normalize(),w=points[Math.min(2,Math.floor(v*3))][3],f=v*3-Math.min(2,Math.floor(v*3));w=w*(1-f)+points[Math.min(2,Math.floor(v*3))+1][3]*f
for(let i=0;i<20;i++){let h=i*PI/10,Q=p.clone().addScaledVector(n,w*cos(h)).addScaledVector(b,w*sin(h));vs.push(...Q.toArray());let k=j*20+i,L=j*20+(i+1)%20;if(j)idx.push(k-20,L-20,k,L-20,L,k)}}
let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vs,3));geo.setIndex(idx);geo.computeVertexNormals();mesh(head,geo,color,0,0,0,1,1,1,.034)}
lock([[-.35,.20,.14,.12],[-.21,.38,.21,.23],[.09,.49,.21,.175],[.46,.52,.18,.004]],hair)
lock([[-.12,.39,.19,.175],[.12,.38,.27,.15],[.34,.33,.23,.103],[.555,.2,.17,.002]],0x793b2d)
lock([[-.32,.22,.11,.15],[-.33,.366,.12,.16],[-.44,.465,.06,.105],[-.539,.57,.02,.004]],hair)
lock([[.04,.43,.01,.16],[.24,.39,-.02,.16],[.44,.3,-.08,.12],[.59,.18,-.13,.002]],hair)
for(let i of [-1,1]){
oval(head,0xffdac7,.495*i,-.063,-.015,.082,.107,.081,.013)
oval(head,hair,.477*i,.12,.104,.071,.165,.118,.008)
let socket=group(head,i*.192,.008,.445);socket.rotation.y=i*.365
let eye=group(socket);oval(eye,0xffffff,0,0,0,.116,.155,.049,.015)
let pupil=group(eye,0,-.008,.044)
oval(pupil,ink,0,0,0,.063,.098,.021);oval(pupil,0xffffff,.019,.04,.021,.021,.025,.006)
let brow=group(socket,0,.204,-.038);arc(brow,ink,.018,[-.09,0,0],[0,.016,.009],[.09,0,0]);eyes.push({eye,pupil,brow,i})
for(let [x,y] of [[.06,-.177],[.115,-.152],[.146,-.194]])oval(socket,0xb56142,i*x,y,-.027-x*.19,.016,.016,.022)
}
let mouth=arc(head,ink,.015,[-.087,-.227,.422],[0,-.191,.446],[.087,-.227,.422])
let surprise=oval(head,ink,0,-.21,.43,.048,.061,.019)
mesh(body,new T.CylinderGeometry(.168,.247,.57,10),teal,0,.28,0,1,1,.78,.065)
rod(body,0x603333,0,.145,0,.244,.082,.196,.012)
box(body,gold,0,.145,.2,.094,.077,.022,.009)
for(let j of [-1,1])line(body,0xffd69a,.022,V(.126*j,.512,.113),V(.005,.315,.16))
rod(body,orange,0,.546,0,.255,.108,.223,.015)
oval(body,orange,-.153,.54,-.185,.104,.083,.09,.009)
const tails=[]
for(let j=0;j<2;j++){let parent=group(body,-.14,.55,-.19),links=[]
for(let k=0;k<5-j;k++){let a=group(parent);box(a,orange,0,0,-.047,.124-j*.027,.031,.108);parent=group(a,0,0,-.093);links.push(a)}
tails.push(links)}
for(let i of [-1,1]){
let limb=()=>rod(boy,ink,0,0,0,.039,1,.039)
let boot=group(boy);oval(boot,ink,0,.052,.044,.075,.058,.135);oval(boot,0x623936,0,.023,.047,.077,.022,.135)
legs.push({i,boot,thigh:limb(),shin:limb(),knee:oval(boy,ink,0,0,0,.04,.04,.04),strap:rod(boy,0x974930,0,0,0,.048,.057,.048)})
arms.push({i,upper:limb(),lower:limb(),elbow:oval(boy,ink,0,0,0,.041,.041,.041),hand:oval(boy,ink,0,0,0,.062,.071,.058)})}
function pose(t){
let step=t*2.4,phase=step*PI,y=.573-.035*cos(phase*2),travel=(step-6)*.425
boy.position.z=travel;body.position.y=y;body.rotation.set(.046,.13*sin(phase),.045*sin(phase))
let glance=Math.exp(-((t-1.63)**2)/.39)
head.rotation.set(-.04-.18*glance+.024*sin(phase*2),.53*glance-.076*sin(phase),-.12*glance-.023*cos(phase))
for(let {eye,pupil,brow,i} of eyes){eye.scale.y=1-.97*Math.max(0,1-Math.abs(t-.82)/.079,1-Math.abs(t-2.31)/.072);pupil.position.set(.035*glance,.02*glance-.011,.044);brow.position.y=.19+.041*glance;brow.rotation.z=i*(-.29+.59*glance)}
mouth.visible=glance<.53;surprise.visible=!mouth.visible
for(let {i,boot,thigh,shin,knee,strap} of legs){
let f=(step+(i<0?1:0))%2,v=f-1,z=f<1?.2125-f*.425:-.2125+.85*v*v*(3-2*v)-.425*v
boot.position.set(i*.132,f<1?0:.127*sin(PI*v),z);boot.rotation.x=f<1?0:.3*sin(2*PI*v)
let A=V(i*.117,y+.008,0),B=boot.position.clone().add(V(0,.086,0)),D=B.clone().sub(A),C=A.clone().lerp(B,.5).addScaledVector(V(0,D.z,-D.y).normalize(),sqrt(Math.max(0,.28**2-D.lengthSq()/4)))
span(thigh,A,C);span(shin,C,B);knee.position.copy(C);strap.position.lerpVectors(B,C,.26);strap.quaternion.copy(shin.quaternion)}
for(let {i,upper,lower,hand,elbow} of arms){
let a=-i*.76*cos(phase),A=V(i*.193,y+.462,-i*.027*sin(phase)),B=A.clone().add(V(i*.096,-.23*cos(a),.23*sin(a))),C=B.clone().add(V(i*.029,-.236*cos(a+.47),.236*sin(a+.47)))
span(upper,A,B);span(lower,B,C);elbow.position.copy(B);hand.position.copy(C)}
tails.forEach((row,j)=>row.forEach((m,k)=>m.rotation.set((k===0?-.2-j*.57:0)+.105*sin(8*t-k*.85+j),k===0?.61-j*.36:.06*sin(t*6-k),.08*sin(k+t*7))))
let u=t/(149/30),angle=PI*(u-.42*sin(2*PI*u)/(2*PI)),dist=2.49-.19*sin(u*PI);cam.fov=66;cam.updateProjectionMatrix()
cam.position.set(dist*sin(angle),1.32-.43*sin(angle)+.22*u,travel+dist*cos(angle));cam.lookAt(0,1.145,travel);r.render(scene,cam)
let lim=[1,1,-1,-1],mat=new T.Matrix4(),v=new T.Vector3()
boy.traverse(m=>{if(!m.isMesh||!m.visible)return;mat.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(m.matrixWorld);let pos=m.geometry.attributes.position
for(let j=0;j<pos.count;j++){v.fromBufferAttribute(pos,j).applyMatrix4(mat);lim[0]=Math.min(lim[0],v.x);lim[1]=Math.min(lim[1],v.y);lim[2]=Math.max(lim[2],v.x);lim[3]=Math.max(lim[3],v.y)}})
window.bounds.push(lim)
return r.domElement.toDataURL('image/jpeg',.965).split(',')[1]}

let seed=191;function rand(){return (seed=seed*16807%2147483647)/2147483647}
const stone=0xffdaa4,red=0xb84730,cream=0xffe6bc
box(scene,0x806355,0,-.175,0,22,.29,70)
for(let i=-22;i<=22;i++)for(let j=-4;j<=4;j++){
let x=j*.92+(i%2)*.46
box(scene,[0xdab58d,0xc49b7b,0xe3c4a0,0xcfa88a,0xd3af92][Math.floor(rand()*5)],x,-.065,i*.574,.907,.13,.561)}
function column(x,z,h){
let a=group(scene,x,0,z)
box(a,stone,0,.174,0,.87,.348,.87)
for(let [y,w,d] of [[.39,.436,.13],[.52,.38,.16],[h-.52,.354,.14],[h-.36,.408,.18]])rod(a,cream,0,y,0,w,d,w)
mesh(a,new T.CylinderGeometry(.278,.34,h-1,18),stone,0,h/2,0)
for(let i=0;i<12;i++){let b=i*PI/6;line(a,cream,.028,V(.33*cos(b),.6,.33*sin(b)),V(.27*cos(b),h-.6,.27*sin(b)))}
box(a,stone,0,h-.154,0,.93,.315,.93)}
function jar(x,z,s){
let a=group(scene,x,.11,z);a.scale.setScalar(s)
mesh(a,new T.LatheGeometry([[.12,0],[.19,.1],[.29,.49],[.26,.61],[.135,.69],[.129,.78],[.16,.81],[.16,.86],[.1,.86],[.09,.72]].map(v=>new T.Vector2(...v)),18),0xb74a27,0,0,0)
for(let i of [-1,1])mesh(a,new T.TorusGeometry(.124,.032,8,18),0xab4c2b,i*.215,.667,0,.78,1.3,1)
rod(a,stone,0,.55,0,.289,.047,.289)}
for(let side of [-1,1]){
let x=side*3.48
box(scene,0xd1a47c,side*5,.017,0,4,.2,35)
for(let j=-6;j<=6;j++){
let z=j*2.85;column(x,z,3.98)
let w=side*6.28,h=5.1+rand()*2.2
box(scene,[0xf1ba85,0xd47852,0xffcf89,0xe59866][j+6&3],w,h/2,z,1.4,h,2.85)
box(scene,red,w,h,z,1.9,.26,3)
box(scene,0x412d32,side*5.56,1.4,z,.15,2.7,1.35)
box(scene,0x523335,side*5.56,4.95,z,.15,1.42,.91)
if(j%2===0){jar(side*3.15,z+.71,1);jar(side*3.28,z+1.26,.7)}
else{
for(let k=-3;k<=3;k++)box(scene,k%2?red:cream,side*4.29,2.53,z+k*.34,2.68,.083,.34).rotation.z=side*.28
box(scene,0x7d3e2e,side*3.77,.53,z,1.22,.84,2.12)
for(let a=0;a<36;a++)oval(scene,a%3?0xff911e:0xb83324,side*(3.28+rand()*.83),1+rand()*.11,z+rand()*1.85-.92,.108,.103,.108)}
}
for(let [y,h,w,col] of [[4.13,.37,1,cream],[4.4,.22,1.14,red],[4.64,.26,1.24,stone]])box(scene,col,x,y,0,w,h,35)}
for(let s of [-1,1]){
let Z=12*s
for(let i of [-1,1]){box(scene,stone,3*i,2.9,Z,2,5.8,1.8);column(2.65*i,Z-s*1.17,4.91)}
for(let i=0;i<=24;i++){let a=PI*i/24;box(scene,i%2?stone:cream,2.37*cos(a),3+2.37*sin(a),Z,.78,.307,1.81).rotation.z=a}
box(scene,stone,0,6,Z,8.5,1.21,2.24);box(scene,red,0,6.65,Z,8.76,.18,2.43)
for(let i=-7;i<=7;i++){let h=2+rand()*6;box(scene,i%2?stone:0xd98657,i*2,h/2,Z*1.85,2,h,2);box(scene,red,i*2,h,Z*1.85,2.3,.24,2.3)}}
for(let z of [-8,-3.9,4.3,8]){
let A=[];for(let i=-5;i<=5;i++){let x=i*.67,y=3.48+x*x*.053;A.push([x,y,z]);let flag=mesh(scene,new T.ConeGeometry(.238,.48,3),[teal,red,gold][(i+5)%3],x,y-.23,z);flag.rotation.z=PI;flag.scale.z=.12}
arc(scene,0x773f34,.015,...A)}
window.frame=pose




