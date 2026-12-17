let card,seaMesh,mirror,ashGroup,skyDome,flames,dir=[-.145,.24,-1],light,trees
function surface(geo,mat,parent=S){
let m=new T.Mesh(geo,mat);parent.add(m);m.castShadow=m.receiveShadow=true;return m}
function outside(n){
let bounce=new T.DirectionalLight('#fff0df',n===1?2.45:1.8);bounce.position.set(-6,8,3);S.add(bounce)
let sea=n===2,hor=sea?'#ffbf90':'#ffe3bd'
S.fog=new T.FogExp2(hor,sea?.006:.008)
skyDome=new T.Mesh(new T.SphereGeometry(88,36,22),N.skyMaterial({zen:sea?'#364775':'#346aa0',hor,sun:dir,cover:.46,belly:'#9b92a6',sunCol:'#ffedcc'}))
skyDome.renderOrder=-999;S.add(skyDome)
let orb=new T.Mesh(ball,new T.MeshBasicMaterial({color:new T.Color(8,5,2),fog:false}));orb.position.set(...dir).multiplyScalar(59);orb.scale.setScalar(1.22);S.add(orb)
let H=(x,z)=>-1.6+Math.max(0,10-Math.hypot(x-4,z+34)*.57)*(1+.25*N.fbm2(x*.45,z*.45))+Math.max(0,-z-10)*.055+1.9*N.fbm2(x*.2,z*.2)
let land=N.makeTerrain(92,184,H,(x,z,y)=>new T.Color(y>6?'#72636b':y>3?'#596042':'#85924a').multiplyScalar(.47+N.fbm2(x*.5,z*.5)))
let ground=surface(land,new T.MeshStandardMaterial({vertexColors:true,map:N.groundTex('#dedbc1',['#8e994e','#d6ba80'],28,20)}));ground.castShadow=false
if(sea){
ground.position.y=-1
for(let j=0;j<68;j++){
let x=rand()*22-11,z=-13-rand()*8,y=Math.max(.08,H(x,z)-1),h=.44+rand()*.77
item(j%3?'#dda872':'#bc6d42',x,y+h/2-.2,z,1.1,h+.4,.85)
for(let s of [-1,1]){
item('#954026',x+s*.31,y+h+.09,z,.7,.095,1).rotation.z=-s*.32
item('#49333a',x+s*.23,y+h-.24,z+.43,.115,.22,.02)}
}
}
let f=N.FOLIAGE.mediterranean
if(!trees){
let q=N.buildTree({...N.OLIVE,leafCol:f.leaf,shade:f.shade,sun:dir})
trees=new T.Group()
surface(q.wood,N.barkMaterial('#786452','#342426','#a68456'),trees)
surface(q.leaves,N.leafMaterial('olive',f,dir),trees)
surface(q.cores,N.coreMaterial(f,dir),trees)}
for(let j=0;j<5;j++){let tree=trees.clone(),x=(j%2?1:-1)*(sea?5+j:1.55+j*.25),z=sea?-12-j:-4-j*2
tree.position.set(x,sea?H(x,z)-1:0,z);tree.rotation.y=j;tree.scale.setScalar(sea?.69:.58);S.add(tree)}
if(!sea)S.add(N.makeGrass({n:2900,seed:87,place:r=>[(r()>.5?1:-1)*(1.22+r()*.5),2-r()*12],yAt:()=>0,h:[.05,.23],w:[.009,.018],tuft:[14,.061]}))
ashGroup=new T.Group();S.add(ashGroup);ashGroup.position.set(4,sea?9:10,-34)
let geo=new T.IcosahedronGeometry(1,9),pos=geo.attributes.position
for(let j=0;j<pos.count;j++){let a=new T.Vector3().fromBufferAttribute(pos,j),r=.76+.54*N.fbm2(a.x*4+a.z*2,a.y*5-a.z*3,5);pos.setXYZ(j,a.x*r,a.y*r,a.z*r)}
geo.computeVertexNormals()
for(let j=0;j<180;j++){
let u=j/180,r=.39+rand()*(.6+1.32*u),w=.74+u*.88+6.85*u**5
let m=item(j%2?'#62535c':'#766364',(rand()-.5)*w*2-2*u*u,7.25*u+rand()*.65-1.2*u**9,(rand()-.5)*w,r,r*.79,r,geo,ashGroup);m.position.x*=.8;m.rotation.y=rand()*6;m.castShadow=false;m.material.color.multiplyScalar(.47+rand()*.63);m.material.roughness=1}
}
function water(){
mirror=new T.WebGLRenderTarget(540,960,{type:T.HalfFloatType})
seaMesh=new T.Mesh(new T.PlaneGeometry(60,60,280,280).rotateX(-Math.PI/2))
waterMat(seaMesh,mirror,waves);seaMesh.material.uniforms.sunlight.value.set(...dir);S.add(seaMesh)
}
function finish(n,i){
if(n!==3){skyDome.position.copy(C.position);ashGroup.rotation.y=0.12+.004*t;ashGroup.scale.y=sceneNo<=6?.35+.82*E(12.92,14.75):1.1;ashGroup.scale.x=sceneNo<=6?.26+.92*E(14.55,16.9):1.15}
if(n===2){
if(card)S.remove(card);let cam=C.clone(),d=C.getWorldDirection(new T.Vector3());cam.position.y*=-1;d.y*=-1;cam.lookAt(d.add(cam.position));seaMesh.visible=false;R.setRenderTarget(mirror);R.render(S,cam);R.setRenderTarget(null);seaMesh.visible=true}
if(card){S.remove(card);card.traverse(o=>o.geometry?.dispose())}if(show){
L.setCardLights([{dir,col:'#ffcd84',cardCol:'#ffe6b4',i:2.4,rim:n?.7:1.28},{pos:fire.position.toArray(),col:'#ff9c46',cardCol:'#ffd9b1',i:fire.intensity,rim:.5}],{amb:'#fff6ef',ambI:.44,at:[0,1.58,0],level:1.55})
card=L.LitCard({id:'baker',tex:hero.tex,base:base,w:1.8*size,h:2.7*size,roll:lean,yOff:0,cam:C.position.toArray(),texPx:[720,1080]});S.add(card)}
L.LightPost({fd:focus,ap:2.35,bloom:n===1?.2:.34,probe:n===3?[.4,1.5,1.2]:undefined,pkey:'scene'+n,floors:['tile'],floorY:n===0||n===3?.782:0,expo:n===3?1.94:n===1?1.46:1})
post({gl:R,scene:S,camera:C})
}
function loaves(dead){
const g=new T.SphereGeometry(1,144,48),a=g.attributes.position,colors=[]
for(let j=0;j<a.count;j++){
let x=a.getX(j),y=a.getY(j),z=a.getZ(j),q=Math.atan2(z,x),r=Math.hypot(x,z),cut=Math.pow(Math.abs(Math.cos(q*4)),24)
let grain=N.fbm2(x*19+y*9,z*19,5),noise=(grain-.5)*(dead?.14:.053)
let b=(1-.065*cut-.04*Math.exp(-y*y*190)+noise),h=y+noise-(y>0?.27*cut*r+.23*(1-r)**6:0)
a.setXYZ(j,x*b,h,z*b)
let c=new T.Color(dead?'#24232b':y>.18?'#db9048':'#a44f25')
c.multiplyScalar((.35+grain*1.35)*(1-.62*cut*r));colors.push(c.r,c.g,c.b)}
g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals()
let mat=new T.MeshStandardMaterial({vertexColors:true,bumpMap:grain,bumpScale:.035,roughness:.89})
for(let j=0;j<4;j++)for(let i=-2;i<=2;i++){
let x=i*.56+j%2*.16,z=2.31-j*.505
let m=item(mat,x,.893,z,.271,.112,.247,g);m.rotation.y=rand()*.55
let shadow=item(new T.MeshBasicMaterial({color:'#1a0e38',transparent:true,opacity:.6}),x,.784,z,.275,.001,.251,ball);shadow.castShadow=false}
if(dead){
for(let i=0;i<320;i++){let r=rand()**3*.07+.003,x=rand()*1.7-.85,z=rand()*1.66+.98;if(z>2.56||Math.abs(x)>.64||z<1.38)item(i%2?'#675958':'#95816a',x,.788,z,r,r*.75,r,stone)}
for(let j=0;j<8;j++)for(let k=-4;k<=4;k++)item(j%2?'#473136':'#533633',k*.32+(j%2)*.16,.83+j*.156,.44,.312,.149,.22)
fire.position.set(-.32,1.51,1.72);fire.intensity=3.35
let lamp=new T.MeshStandardMaterial({color:'#bf8342',metalness:.78,roughness:.26})
for(let y of [1.32,1.68])item(lamp,-.32,y,1.72,.127,.045,.127,ball)
for(let x of [-.42,-.22])item(lamp,x,1.5,1.72,.015,.35,.015)
item(lamp,-.32,1.97,1.72,.015,.6,.015)
item(new T.MeshBasicMaterial({color:new T.Color(14,5,1)}),-.32,1.48,1.72,.036,.105,.036,ball)
}else{
for(let j=0;j<100;j++){let x=(j%2?1:-1)*(.51+rand()*.24)
item(new T.MeshBasicMaterial({color:new T.Color(3+rand()*5,.22+rand(),.04)}),x,.805+rand()*.037,1.75+rand()*.88,.04,.021,.036,stone)}
}
}
function decor(){
for(let s of [-1,1]){
for(let j=0;j<6;j++){
let z=-.6-j*3
for(let h of [.22,.85,.94])item('#e4b174',s*1.83,h,z,.04,.04,2.7)
for(let x of [1.69,1.79]){item('#dbb785',x*s,.135,z,.37,.27,.39);item('#eee1ba',x*s,1.23,z,.13,2.08,.14)}
for(let k=-4;k<=4;k++){
let m=item(k%2?'#b9523c':'#f6d695',s*1.44,2.26,z+k*.28,.95,.056,.282);m.rotation.z=s*.38
item(k%2?'#a23f36':'#e6c591',s*.994,2.018,z+k*.28,.04,.16,.28)}
for(let k=-2;k<=2;k++)item('#75503a',s*1.86,1.25,z+.9+k*.125,.05,1.95,.11)
}
}
}

function fleet(){
let beam=(c,x,y,z,w,h,d)=>item(c,x,y,z,w,h,d,cube,boat)
let cloth=N.barkTex('#f5dfa4','#be9264','#fff3d4',9)
for(let j=0;j<7;j++){
let x=-1.24+j*.402
beam('#723829',x,.68,0,.19,.29,.145)
item('#cd976e',x,.875,.015,.087,.096,.083,ball,boat)
item('#534245',x,.924,.015,.106,.085,.098,ball,boat)
if(j===6){beam('#9d2c22',x,.794,.03,.245,.37,.15);item('#e4aa59',x,1.02,0,.105,.1,.1,ball,boat)}}
for(let s of [-1,1]){
for(let j=0;j<4;j++)beam('#663526',s*(1.72+j*.099),.78+.15*j,0,.36,.076,.25).rotation.z=s*.48
for(let j=0;j<5;j++)beam('#54332c',s*(.7+j*.055),1.68,.22,.014,2.52,.012).rotation.z=s*(.56+.04*j)
}
beam('#852022',.35,2.68,0,.71,.18,.018)
beam('#783a27',0,2.57,0,.048,.5,.04)
for(let m of boat.children)if(m.scale.y===1.31){m.material.map=cloth;m.material.bumpMap=cloth;m.material.bumpScale=.035}
}

