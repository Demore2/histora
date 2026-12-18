const world=new T.Scene(),camera=new T.PerspectiveCamera(49,9/16,.05,110),renderer=new T.WebGLRenderer({antialias:true})
renderer.setSize(1080,1920)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
world.fog=new T.FogExp2(0xc3bba4,.039)
world.add(new T.HemisphereLight(0xd8e8ff,0xd4aba0,1.18))
let sun=new T.DirectionalLight(0xffdfae,2.2);sun.position.set(-5,6,-6);world.add(sun)
sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.1,far:32});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.012;sun.shadow.bias=-.00015
function mesh(geo,color,x,y,z){let m=new T.Mesh(geo,new T.MeshStandardMaterial({color,flatShading:true}));m.position.set(x,y,z);world.add(m);m.castShadow=m.receiveShadow=true;return m}
let box=new T.BoxGeometry()
function block(c,x,y,z,w,h,d){let m=mesh(box,c,x,y,z);m.scale.set(w,h,d);return m}
let soil=canvas(1536,2048);g=soil.getContext('2d');rect('#98704c',0,0,1536,2048)
for(let j=0;j<2048;j++){
let bend=14*sin(j*.003)+5*sin(j*.009)
for(let i of [-1,1]){
rect('#5d623b',768+i*(445+bend+rand()*65)-(i<0?768:0),j,768,1)
for(let k=0;k<4;k++)rect(['#68463133','#51301b44','#4228144d','#e4bc8250'][k],768+i*(177+bend+rand()*11)+k*11,j,46-k*8,1)}}
for(let j=0;j<148000;j++){
let x=rand()*1536,y=rand()*2048,s=rand()**5
g.fillStyle=j%2?'#36231c30':'#f7d8a134';g.fillRect(x,y,1+12*s,1+6*s)}
let map=new T.CanvasTexture(soil);map.colorSpace=T.SRGBColorSpace;map.wrapT=T.RepeatWrapping;map.repeat.y=5;map.anisotropy=8
let road=mesh(new T.PlaneGeometry(7,46),0xffffff,0,0,-12);road.rotation.x=-PI/2;road.material.map=map;road.castShadow=false
let rock=new T.IcosahedronGeometry(1,0)
for(let j=0;j<480;j++){let x=rand()*5-2.5,z=rand()*13-9,r=.006+rand()**4*.045
let m=mesh(rock,[0x614738,0xc79969,0x806344][j%3],x,0,z);m.scale.set(r*1.6,r*.57,r);m.rotation.y=j}
let verts=[],cols=[]
function tri(a,b,c,hex){verts.push(...a,...b,...c);let v=new T.Color(hex);for(let i=0;i<3;i++)cols.push(v.r,v.g,v.b)}
for(let i of [-1,1]){
block(0x515636,i*6,-.13,-9,6,.25,42)
for(let j=0;j<30;j++){
let x=i*(3.25+rand()*4),z=3-j*.78,h=3+rand()*6
mesh(new T.CylinderGeometry(.035,.18,h,8),0x553b30,x,h/2,z)
for(let k=0;k<12;k++)for(let n=0;n<11;n++){
let a=n*.571+k*2.35+rand()*.28,r=h*(.205-.014*k)*(.7+.4*rand()),y=h*(.26+k*.063)
let pt=(angle,s,dy)=>[x+cos(angle)*s*r,y+dy*r,z+sin(angle)*s*r]
let col=[0x243f38,0x365343,0x42604c,0x507057][Math.min(3,Math.floor(k/5+rand()*1.5))]
for(let f of [-1,1])tri(pt(a,0,.62),pt(a,1,-.28),pt(a+.44*f,.68,-.19),col)
}}
for(let j=0;j<2800;j++){
let x=i*(1.9+rand()*1.5),z=4-rand()*16,h=rand()*.32
tri([x,0,z],[x+.035,0,z],[x+.11*sin(j),h,z+.04],[0x787839,0xb7a050,0x56643c][j%3])}
for(let j=0;j<16;j++){
let z=4-j*1.6
block(0x674b36,i*2.46,.42,z,.13,.9,.13).rotation.z=.08*sin(j)
for(let h of [.3,.68])block(0x966944,i*2.46,h,z,.1,.11,1.61).rotation.x=.023*sin(j)
}}
let forest=new T.BufferGeometry();forest.setAttribute('position',new T.Float32BufferAttribute(verts,3));forest.setAttribute('color',new T.Float32BufferAttribute(cols,3));forest.computeVertexNormals()
let wood=mesh(forest,0xffffff,0,0,0);wood.material.side=T.DoubleSide;wood.material.vertexColors=true
world.background=new T.Color(0x7595ae)
let ridge=new T.PlaneGeometry(64,15,80,20),attr=ridge.attributes.position
for(let j=0;j<attr.count;j++){
let x=attr.getX(j),q=(attr.getY(j)+7.5)/15
attr.setXYZ(j,x,q*(8+2.2*sin(x*.57)+1.4*sin(x*1.6)+rand()*1.3),rand()*1.6+5*(1-q))}
ridge.computeVertexNormals()
let alp=mesh(ridge,0x405277,0,0,-20);alp.castShadow=false
let tones=[]
for(let j=0;j<attr.count;j++){let v=new T.Color(attr.getY(j)>7+rand()*.9?0xfff8ee:0x384f60);tones.push(v.r,v.g,v.b)}
ridge.setAttribute('color',new T.Float32BufferAttribute(tones,3));alp.material.vertexColors=true;alp.material.color.set(0xffffff)
let people=[]
function soldier(x,z,id){
let c=id?canvas(384,576):canvas(960,1440),tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
let m=new T.Mesh(new T.PlaneGeometry(1.6,2.4),new T.MeshBasicMaterial({map:tex,alphaTest:.47,side:T.DoubleSide}))
m.position.set(x,1.2,z);m.castShadow=true;world.add(m)
people.push({id,c,tex,m})}
for(let i=1;i<9;i++)soldier((i%2?1:-1)*(.87+rand()*.43),-.32-i*.54,i)
soldier(0,0,0)

for(let j=0;j<7;j++){
let x=-1.8+j*.56,z=-5+sin(j)*1.6
let geo=new T.PlaneGeometry(1,1,1,1),v=geo.attributes.position
for(let n=0;n<4;n++){let h=v.getY(n)+.5;v.setXYZ(n,x-5*h+v.getX(n)*(.22+.39*(j%3)),6*h,z-6*h)}
let ray=new T.Mesh(geo,new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;void main(){float a=sin(q.x*3.14159)*smoothstep(0.,.33,q.y);gl_FragColor=vec4(1.,.79,.47,a*.135);}'}));world.add(ray)}

