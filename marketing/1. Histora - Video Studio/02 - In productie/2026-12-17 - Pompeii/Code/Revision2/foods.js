function bake(dead){
let geom=new T.SphereGeometry(1,240,64),a=geom.attributes.position,cols=[]
for(let j=0;j<a.count;j++){
let x=a.getX(j),y=a.getY(j),z=a.getZ(j),q=Math.atan2(z,x),r=Math.hypot(x,z)
let top=Math.max(y,0),d=Math.abs(sin(4*q))*r,score=Math.exp(-d*d*42)*N.S(-.04,.4,y)
let h=Math.sign(y)*Math.abs(y)**.7*(y<0?.74:1)-.15*score
let rim=Math.exp(-((y+.095)**2)*150)
let shape=1-.052*rim-.015*score+.009*sin(q*5)
a.setXYZ(j,x*shape,h,z*shape)
let noise=N.fbm2(x*12+y*21,z*12,5)
let c=new T.Color(dead?'#222129':'#a44b14')
c.lerp(new T.Color(dead?'#303137':'#e79b47'),N.S(.04,.69,y))
c.lerp(new T.Color(dead?'#14151c':'#ffce83'),score)
c.multiplyScalar((.76+.51*noise)*(1-.49*rim))
if(!dead&&y>.3)c.lerp(new T.Color('#ffebc1'),.46*N.S(.51,.8,noise))
cols.push(c.r,c.g,c.b)}
geom.setAttribute('color',new T.Float32BufferAttribute(cols,3));geom.computeVertexNormals()
let tex=canvas(1024,512),g=tex.getContext('2d'),rng=N.rng(78);g.fillStyle='white';g.fillRect(0,0,1024,512)
for(let j=0;j<62000;j++){g.fillStyle=j%5?'#8f623320':'#54382247';g.fillRect(rng()*1024,rng()*512,1+rng()*2,rng()*2)}
for(let j=0;j<11000;j++){
let x=rng()*1024,y=rng()*512;g.fillStyle=dead?'#211d2269':'#89461451'
g.beginPath();g.ellipse(x,y,.5+rng()*2,rng()*1.7,0,0,7);g.fill()}
if(dead){
for(let j=0;j<570;j++){
let x=rng()*1024,y=rng()*512,a=rng()*PI*2
g.beginPath();g.moveTo(x,y)
for(let k=0;k<11;k++){x+=cos(a)*rng()*6;y+=sin(a)*rng()*5;a+=(rng()-.5)*1.6;g.lineTo(x,y)}
g.strokeStyle='#271f23ac';g.lineWidth=.6+rng()*1.7;g.stroke()}}
let crumb=new T.CanvasTexture(tex);crumb.colorSpace=T.SRGBColorSpace
let mat=new T.MeshStandardMaterial({vertexColors:true,bumpMap:crumb,map:crumb,bumpScale:dead?.009:.004,roughness:.92})
for(let j=0;j<4;j++)for(let i=-2;i<=2;i++){
let x=i*.56+j%2*.16,z=2.31-j*.505
let m=item(mat,x,.871,z,.257,.117,.235,geom);m.rotation.y=.18+rand()*.6
let shadow=item(new T.MeshBasicMaterial({color:'#1a0e38',transparent:true,opacity:.6}),x,.784,z,.26,.001,.23,ball);shadow.castShadow=false
}}
function pumice(){
let c=canvas(512,512),g=c.getContext('2d'),r=N.rng(7)
g.fillStyle='#f8edd3';g.fillRect(0,0,512,512)
for(let j=0;j<10500;j++){
let x=r()*512,y=r()*512,s=1+r()**4*7
g.fillStyle='#fff9ec';g.beginPath();g.ellipse(x,y+s*.42,s,s*.8,0,0,7);g.fill()
g.fillStyle=j%3?'#ae958389':'#786554a1';g.beginPath();g.ellipse(x,y,s,s*.8,0,0,7);g.fill()}
let tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace
let mat=new T.MeshStandardMaterial({map:tx,bumpMap:tx,bumpScale:.007,roughness:1})
let geom=new T.IcosahedronGeometry(1,3),a=geom.attributes.position
for(let k=0;k<a.count;k++){let x=a.getX(k),y=a.getY(k),z=a.getZ(k),f=.75+.52*N.fbm2(x*5+y,z*5+y*3)
a.setXYZ(k,x*f,y*f,z*f)}geom.computeVertexNormals()
for(let m of [smallRock,...rocks.map(x=>x[0]),...stones.map(x=>x[0])]){m.material=mat;m.geometry=geom}
}
