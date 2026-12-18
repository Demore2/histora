const R=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true}),C=new T.PerspectiveCamera(51,9/16,.04,300),S=new T.Scene(),M=new T.Group(),room=new T.Scene()
R.setSize(1080,1920);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap
S.add(M);S.background=new T.Color('#080b19')
function mesh(P,G,c,x,y,z){let a=new T.Mesh(G,typeof c==='object'?c:new T.MeshStandardMaterial({color:c,roughness:.72}));a.position.set(x,y,z);a.castShadow=a.receiveShadow=true;P.add(a);return a}
const box=(P,c,x,y,z,w,h,d)=>mesh(P,new T.BoxGeometry(w,h,d),c,x,y,z)
const tube=(P,c,x,y,z,r,s,h,n=12)=>mesh(P,new T.CylinderGeometry(r,s,h,n),c,x,y,z)
function rod(P,c,a,b,r){let A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),m=tube(P,c,...A.add(B).multiplyScalar(.5).toArray(),r,r,v.length(),8);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m}
let sun=new T.DirectionalLight('#fff0d6',3.3);sun.position.set(-15,10,6);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:.1,far:65});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.018;S.add(sun,new T.HemisphereLight('#bbcdff','#9f90be',.87))
let gold='#ed9936',dark='#222337',white='#e1e4df',silver='#969eab'
let tex=N.groundTex('#b6b3ae',['#777782','#ebe8db','#474850'],15,24)
let foil=canvas(512,512);g=foil.getContext('2d');rect('#da8024',0,0,512,512)
for(let i=0;i<3200;i++){let x=rand()*512,y=rand()*512;p(['#ffdc72','#fff3ba','#994211','#f8a82f','#ad590d'][i%5],[x,y,x+rand()*55,y+rand()*28,x-20,y+rand()*40])}
let map=new T.CanvasTexture(foil);map.colorSpace=T.SRGBColorSpace
let metal=new T.MeshStandardMaterial({map,roughness:.52})
tube(M,metal,0,1.79,0,2.1,2.1,1.55,8).rotation.y=PI/8
tube(M,dark,0,.81,0,.35,.69,.92)
tube(M,silver,0,.39,0,.68,.7,.08)
box(M,dark,0,2.64,0,2.6,.18,2.8)
tube(M,white,0,3.8,.74,1.51,1.51,2,8).rotation.x=PI/2
box(M,silver,0,3.93,-.88,2.95,2.42,1.58)
box(M,white,0,4.92,0,1.64,.8,1.6)
tube(M,dark,0,5.38,0,.52,.52,.2)
for(let i of [-1,1]){
box(M,dark,i*.8,4.13,1.75,.97,.76,.1).rotation.z=i*.19
box(M,'#334d66',i*.8,4.13,1.81,.8,.58,.05).rotation.z=i*.19
box(M,white,i*.8,4.52,1.88,1.12,.11,.44).rotation.z=i*.19
mesh(M,new T.SphereGeometry(.83,12,10),i>0?dark:silver,i*1.52,3.73,-.08)
box(M,dark,i*1.78,4.3,.5,.5,.65,.7)
for(let j of [-1,1])tube(M,silver,i*1.8,4.3+j*.46,.55,.18,.1,.33,8)
rod(M,silver,[i,4.9,0],[i*1.5,6.12,0],.035)
tube(M,white,i*1.5,6.12,0,.18,.15,.13)
rod(M,silver,[i*.37,2.98,2.07],[i*.37,.6,3.64],.045)
}
box(M,white,0,3.21,1.78,1.1,1,.1);box(M,silver,0,3.2,1.86,.89,.82,.09);box(M,metal,0,2.68,2,1.2,.15,1)
for(let i=0;i<10;i++)rod(M,white,[-.37,2.7-i*.23,2.26+i*.152],[.37,2.7-i*.23,2.26+i*.152],.036)
for(let i=0;i<4;i++){let A=new T.Group();A.rotation.y=i*PI/2;M.add(A)
tube(A,gold,0,.1,3.85,.22,.52,.19)
rod(A,white,[0,.15,3.85],[0,2.41,2],.109)
rod(A,metal,[0,1.18,3],[0,2.41,2],.21)
for(let j of [-1,1]){rod(A,gold,[j*1.26,1.22,1.55],[0,.58,3.49],.076);rod(A,white,[j*1.26,1.22,1.55],[0,2.41,2],.045)}
}
let probe=rod(M,white,[3.85,0,0],[3.85,-1.7,0],.025)
let dish=mesh(M,new T.SphereGeometry(.72,24,12,0,2*PI,0,1.24),white,-.69,5.71,.85);dish.scale.y=.35;dish.rotation.x=-.8;dish.material.side=T.DoubleSide
rod(M,dark,[-.69,5.71,.85],[-.69,5.1,1.58],.04)
let craters=Array.from({length:75},()=>[rand()*74-37,rand()*65-50,rand()*3+.6]);craters.push([-10,-3,6])
function height(x,z){let y=.21*sin(x*.85)*cos(z*.7)+.12*sin(z*2+x)+.06*cos(x*3+z*4)+.8*sin(x*.21)*sin(z*.19)
for(let [a,b,r] of craters){let d=Math.hypot(x-a,z-b)/r;if(d<1.4)y+=r*(d<1?.57*d*d-.42:.15*((1.4-d)/.4)**2)}
return y*ease((Math.hypot(x,z)-4.5)/4)}
let land=mesh(S,N.makeTerrain(130,458,height,()=>new T.Color().setScalar(.65+rand()*.35)),new T.MeshStandardMaterial({map:tex,vertexColors:true,bumpMap:tex,bumpScale:.21}),0,0,0);land.castShadow=false
let stone=new T.DodecahedronGeometry(1,0)
for(let i=0;i<420;i++){let x=rand()*46-27,z=rand()*35-24,r=rand()**3*.68+.055;if(Math.hypot(x,z)<5)continue
let a=mesh(S,stone,i%2?'#817e80':'#666473',x,height(x,z),z);a.scale.set(r*1.5,r,r*1.3);a.rotation.set(rand(),rand(),rand())}
for(let i=0;i<16;i++){let x=rand()*9-16,z=rand()*6-5,a=mesh(S,stone,'#979294',x,height(x,z),z);a.scale.set(1.32,1.19,1.14);a.rotation.set(rand(),rand(),rand())}
function ease(v){return Math.min(1,Math.max(0,v))**2*(3-2*Math.min(1,Math.max(0,v)))}
let glow=c=>new T.MeshBasicMaterial({color:c})
room.background=new T.Color('#101831');room.fog=new T.FogExp2('#233456',.046)
room.add(new T.HemisphereLight('#ffe4ca','#7771c4',1.25))
let lamp=new T.PointLight('#ffbb7a',100);lamp.position.set(-4,6,-3);room.add(lamp)
for(let z=-19;z<4;z+=4){
for(let i=-4;i<=4;i++){
let x=i*3.1;box(room,'#415468',x,1.1,z,3,2.2,1.7);box(room,dark,x,1.72,z+.87,2.86,1.15,.12)
box(room,glow('#136377'),x-.4,1.72,z+.96,1.55,.91,.08)
for(let j=0;j<6;j++){box(room,glow('#83e0d4'),x-1+rand()*.28,1.4+j*.12,z+1.02,rand()*.69+.5,.026,.03);box(room,glow(j%2?gold:'#f64c2a'),x+.62+j%3*.25,1.52+Math.floor(j/3)*.35,z+1,.14,.15,.04)}
if(z<0){mesh(room,new T.SphereGeometry(.42,12,10),dark,x+.64,2.33,z+1.7);box(room,'#8796aa',x+.64,1.48,z+1.7,1,1.1,.61)}
if(i%2===0)box(room,glow('#ffe0b6'),x,6,z,3.7,.12,1.1)}
}
box(room,'#28324a',0,6.3,-8,32,.34,31)
function oldFrame(q){t=q;g=ctx;R.render(S,C);g.drawImage(R.domElement,0,0);return out.toDataURL('image/jpeg',.94)}


