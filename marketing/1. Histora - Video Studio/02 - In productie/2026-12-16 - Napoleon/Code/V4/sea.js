let fabric=canvas(256,256);g=fabric.getContext('2d');rect('#fff4d6',0,0,256,256)
for(let k=0;k<9;k++){rect('#62421e45',k*32,0,2,256);rect('#fffef3',k*32+2,0,1,256)}
for(let k=0;k<4200;k++)rect('#684c2d13',rand()*256,rand()*256,2,1)
let cloth=new T.CanvasTexture(fabric);cloth.colorSpace=T.SRGBColorSpace
function fuse(root){
let xyz=[],rgb=[],tmp=new T.Vector3(),v=new T.Color()
root.updateMatrixWorld(true)
const inv=root.matrixWorld.clone().invert()
root.traverse(o=>{if(!o.isMesh)return
let a=o.geometry.attributes.position,index=o.geometry.index,mat=inv.clone().multiply(o.matrixWorld)
for(let i=0;i<(index?index.count:a.count);i++){
let k=index?index.getX(i):i
tmp.fromBufferAttribute(a,k).applyMatrix4(mat)
xyz.push(tmp.x,tmp.y,tmp.z);v.copy(o.material.color)
if(o.geometry.attributes.color)v.multiply(new T.Color().fromBufferAttribute(o.geometry.attributes.color,k))
rgb.push(v.r,v.g,v.b)}})
let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.computeVertexNormals()
let obj=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true}))
obj.castShadow=obj.receiveShadow=true;root.clear();root.add(obj);return obj}
function model(key){
let [vs,fs]=coasts[key],points=[],colors=[]
for(let [a,b,c,h] of fs){let col=new T.Color(h)
for(let i of [a,b,c]){points.push(...vs[i]);colors.push(col.r,col.g,col.b)}}
let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
let m=mesh(geo,0xffffff,0,0,0);m.material.side=T.DoubleSide;m.material.vertexColors=true;return m}
function skyArt(dusk){
let c=canvas(1350,2160);g=c.getContext('2d')
rect(dusk?grad(0,1420,'#383559','#af6972','#ffb066','#ffd494'):grad(0,1290,'#23538a','#518eb9','#accece','#ffe8b5'),0,0,1350,2160)
for(let j=0;j<24;j++){
let x=rand()*1640-160,y=rand()*840+100,r=rand()*96+44
for(let k=0;k<37;k++){let d=rand()*2-1,h=(1-d*d)*r,px=x+2*r*d,py=y-h*rand()*.78,sz=r*(.19+rand()*.58)
let a=g.createRadialGradient(px,py,0,px,py,sz)
a.addColorStop(0,dusk?'#ffdab533':'#fff9e833');a.addColorStop(.72,dusk?'#fdd4c11c':'#fff4d925');a.addColorStop(1,'#ffffff00')
o(a,px,py,sz,sz*.77)}}
let x=dusk?989:335,y=dusk?466:487
let a=g.createRadialGradient(x,y,0,x,y,553);a.addColorStop(0,'#fffdd1');a.addColorStop(.11,'#ffecaca8');a.addColorStop(.4,'#ffca684d');a.addColorStop(1,'#ffcb6100');rect(a,0,0,c.width,c.height);o('#fffce3',x,y,53,53)
let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex}
const skies=[skyArt(false),skyArt(true)],mirror=new T.WebGLRenderTarget(540,960),refCam=camera.clone()
let sailorLight=new T.DirectionalLight(0xffdfb5,1.67);sailorLight.position.set(-6,4,4);let ship,water,isle,helena,quay,wake=[],coastFlags=[],sails=[],shipFlag,shadowCanvas
function coastalTown(dark){
let stage=group(()=>{
let obj=model(dark?'Jamestown':'Portoferraio')
let down=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0))
function height(x,z){down.ray.origin.set(x,18,z);let a=down.intersectObject(obj,false);return a.length?a[0].point.y:-1}
let cluster=group(()=>{
if(dark){
for(let i=-3;i<=3;i++){
let x=i*.41,z=-1.85-.15*Math.abs(i),y=.29+.13*Math.abs(i)
block(0xe4be86,x,y,z,.39,y*2,.53)
for(let k of [-1,1])block(0x71423a,x,2*y+.04,z+k*.14,.43,.045,.36).rotation.x=.47*k
for(let k of [-1,1])block(ink,x+k*.087,2*y-.144,z+.273,.075,.144,.02)}
block(0x937759,0,.1,-1.34,3.8,.28,.48)
}
for(let n=0;n<75;n++){
let x=rand()*11-5.5,z=-rand()*3.92-.55,y=height(x,z)
if(y<.08||dark&&Math.abs(x)<1.9)continue
let h=.34+.65*rand()
for(let k=0;k<3;k++){
let m=mesh(rock,[0x173e2e,0x2a5534,0x606f35][k],x+.044*sin(k+n),y+h*(.12+k*.24),z+.21)
m.scale.set(.132+.046*cos(n),h*.46,.14)}
}
for(let j=0;j<(dark?7:5);j++)for(let i=-6;i<=6;i++){
let x=i*.76+rand()*.22,z=-.76-j*.67-.14*rand()
if(dark&&(Math.abs(i)>1||j<2))continue
let y=height(x,z);if(y<.03||y>3.1)continue
let h=.42+rand()*.59,w=.48+rand()*.23
block([0xfacb89,0xe89c70,0xf5dfb6,0xc57854,0xf7cb9e][Math.floor(rand()*5)],x,y+h/2-.24,z,w,h+.48,.61)
for(let k of [-1,1])block(dark?0x614c48:[0x953c24,0xb8522f,0x79301e][j%3],x,y+h+.083,z+.16*k,w+.08,.061,.428).rotation.x=.54*k
for(let n of [-1,1])for(let f of [0,.28]){if(f>.2&&h<.65)continue
for(let side of [-1,1])block(0x34615a,x+w*.24*n+side*.073,y+h-.17-f,z+.317,.031,.176,.024);block(0x32353a,x+w*.24*n,y+h-.17-f,z+.309,.105,.17,.023)
block(0xffdfb1,x+w*.24*n,y+h-.261-f,z+.317,.139,.028,.04)}
if(i%3===0)block(0xc8916f,x+.16,y+h+.18,z,.09,.43,.105)}
if(!dark){
for(let i=0;i<9;i++){
let x=-4.5+.55*i,y=height(x,-3.96)
block(0xb08552,x,y-.16,-3.96,.6,1.56,.74)
for(let k=0;k<3;k++)block(0xe4bc81,x-.22+.204*k,y+.7,-3.71,.15,.23,.17)}
for(let x of [-4.6,-2.31,.1]){let y=height(x,-3.96)
rod(0xb99365,x,y,-3.96,.42,2.1);rod(0xe5bd8b,x,y+1,-3.96,.48,.21);for(let n=0;n<10;n++)block(0xd0a76e,x+.4*cos(n*.628),y+1.17,-3.96+.4*sin(n*.628),.18,.19,.16)}
}
for(let j=0;j<155;j++){
let x=rand()*22-11,z=-rand()*8-.45,y=height(x,z)
if(y<.2||Math.abs(x)<(dark?1.1:4.7)&&z> -4.7||dark&&y<4.4)continue
let h=rand()*.62+.4
rod(0x442d1e,x,y+.14,z,.041,h*.78)
for(let k=0;k<3;k++){
let m=mesh(rock,[0x224531,0x335731,0x667834][k],x+(k-1)*.067,y+h*(.4+k*.21),z)
m.scale.set(.16+.075*sin(j),h*.39,.18)}}
for(let j=0;j<143;j++){
let x=rand()*25-12.5,z=rand()*4-2,y=height(x,z)
if(y>.37||y<-.63)continue
let m=mesh(rock,[0x463336,0x684d43,0x735944][j%3],x,y,z);m.scale.set(.35+rand()*.47,.11+rand()*.36,.42);m.rotation.y=j}
})
fuse(cluster)
if(!dark)banner(-2.31,height(-2.31,-3.96)+2.21,-3.96,.64)
})
stage.position.set(dark?-.7:.22,0,-8.4)
return stage}
makeStage('sea',()=>{world.add(sailorLight);
let surface=new T.PlaneGeometry(134,126,300,300);surface.rotateX(-PI/2);water=mesh(surface,0x224466,0,0,0);water.castShadow=false
isle=coastalTown(false);helena=coastalTown(true)
quay=group(()=>{
block(0x917463,.5,.13,-3.94,23,1.08,3.8)
for(let i=-7;i<=7;i++){let x=i*1.5
rod(0x62442e,x,.33,-2.03,.12,1.81);rod(0x30282a,x,1.11,-2.03,.13,.14)
for(let j=0;j<4;j++)block(j%2?0xa38d70:0x9b7f5e,x+(j%2)*.34,.1+j*.16,-2.025,1.48,.152,.09)}
for(let i=-3;i<=3;i++){let a=group(()=>house(0,0,2.59+rand(),3.5,i%2?0xc57952:0xf0cd91));a.position.set(i*3.54,.56,-6.27)}
banner(-2.8,4.23,-3,1.4)})
ship=group(()=>{
let hull=group(()=>{
model('Brig')
for(let k of [-1,1])for(let j=-10;j<=10;j++){
let x=j*.249,w=(1-Math.abs(x/2.84)**3)**.61*(.65-.073*x/2.84),h=.21*(x/2.6)**2+.035*cos(x/2.6*5)
block(0x513026,x,.904+h,k*w*.86,.036,.225,.043)
if(j<10)bar(0xd5a36d,[x,1+h,k*w*.86],[x+.249,1+.21*((x+.249)/2.6)**2+.035*cos((x+.249)/2.6*5),k*((1-Math.abs((x+.249)/2.84)**3)**.61*(.65-.073*(x+.249)/2.84))*.86],.024)
if(j%2===0&&Math.abs(j)<9){block(0x151825,x,.422+h,k*w*.994,.132,.107,.04);block(gold,x,.49+h,k*w*.995,.17,.017,.041)}}
block(0x533024,-1.84,1,0,.81,.56,.81)
block(0xa67247,-1.84,1.31,0,.96,.092,.97)
for(let j=-2;j<3;j++){block(0xffcf6d,-1.84+j*.138,1.14,.42,.093,.149,.04)}
bar(0x62391f,[1.52,.74,0],[3.82,1.51,0],.052)
for(let x of [-.94,1.07]){
let H=x<0?4.95:4.47
rod(0x563325,x,H/2+.37,0,.054,H-.62)
for(let k of [-1,1]){
for(let i=-2;i<=2;i++)bar(0x453731,[x+i*.133,1,k*.5],[x,3.24,0],.009)
for(let i=0;i<12;i++){let h=i*.18,w=.26*(1-h/2.25);bar(0x544331,[x-w,1+h,k*.5*(1-h/2.25)],[x+w,1+h,k*.5*(1-h/2.25)],.009)}}
rod(0x4d3021,x,3.22,0,.21,.105)
for(let j=0;j<3;j++){
let w=1.81-j*.32,y=H-.28-j*.93
bar(0x513321,[x-w*.53,y,-.29],[x+w*.53,y,.29],.026)
}}
for(let [a,b] of [[[-2.63,1.19,0],[-.94,4.91,0]],[[-.94,4.91,0],[1.07,4.41,0]],[[1.07,4.41,0],[3.78,1.5,0]],[[1.07,3.23,0],[3.77,1.49,0]],[[1.07,4.31,0],[2.67,1.21,0]],[[-.94,3.23,0],[-2.68,1.15,0]]])bar(0x42353a,a,b,.012)
});fuse(hull)
for(let x of [-.94,1.07]){
let H=x<0?4.95:4.47
for(let j=0;j<3;j++){
let w=1.81-j*.32,y=H-.28-j*.93
let geo=new T.PlaneGeometry(w,.84,20,10),p=geo.attributes.position
for(let i=0;i<p.count;i++){
let a=p.getX(i)/w,b=.5-p.getY(i)/.84
p.setXYZ(i,a*w*(1-.12*b),-.84*b+.11*b*(1-4*a*a),.57*a+sin(PI*b)*.23+.01*cos(44*a))}
geo.computeVertexNormals()
let m=mesh(geo,0xffefd2,x,y,0);m.material.side=T.DoubleSide;m.material.map=cloth;sails.push(m)
}}
let tri=new T.BufferGeometry();tri.setAttribute('position',new T.Float32BufferAttribute([1.37,3.86,.02,3.47,1.58,.04,2.16,1.63,.02],3));tri.computeVertexNormals();let jib=mesh(tri,0xfff0cc,0,0,0);jib.material.side=T.DoubleSide
banner(-2.27,2.65,-.13,.77)
})
for(let i=0;i<75;i++){let m=mesh(rock,0xfffedd,0,0,0);m.castShadow=false;m.material=new T.MeshBasicMaterial({color:0xc2f4f3,transparent:true,opacity:.58});wake.push(m)}
})
const oceanTex=new T.DataTexture(new Float32Array(144*144),144,144,T.RedFormat,T.FloatType)
oceanTex.wrapS=oceanTex.wrapT=T.RepeatWrapping
oceanTex.magFilter=oceanTex.minFilter=T.LinearFilter
water.material=new T.ShaderMaterial({uniforms:{center:{value:new T.Vector2()},sunlight:{value:new T.Vector3()},floating:{value:0},t:{value:0},waves:{value:oceanTex},reflection:{value:mirror.texture}},vertexShader:`
uniform sampler2D waves; varying vec3 p;varying vec3 norm;
float h(vec2 u){u+=.19*vec2(sin(u.y*2.+u.x),cos(u.x*2.));return texture2D(waves,u/38.+.5/144.).r+.43*texture2D(waves,u.yx/11.).r;}
void main(){
p=position;
vec2 x=vec2(.26,0.);
p.y=h(p.xz);
norm=normalize(vec3(h(p.xz-x)-h(p.xz+x),.52,h(p.xz-x.yx)-h(p.xz+x.yx)));
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
fragmentShader:`uniform vec2 center; uniform vec3 sunlight;uniform float floating; uniform float t; uniform sampler2D reflection; varying vec3 p;varying vec3 norm;
void main(){
vec2 u=p.xz-center;
float hull=length(u/vec2(2.44,.75));
if(hull<.64&&floating>.5)discard;
vec3 V=normalize(cameraPosition-p);
float d=length(cameraPosition-p);
vec3 N=normalize(norm+vec3(.07*sin(u.x*14.+sin(u.y*8.)+4.*sin(u.x*2.+t+u.y)+t*2.),0.,.06*sin(u.y*21.+sin(u.x*5.)+5.*sin(u.y*2.+u.x+t)-t*3.))*exp(-d*.034));
vec3 R=reflect(-V,N);
float fres=pow(1.-clamp(dot(N,V),0.,1.),3.);
vec3 sun=normalize(sunlight);
float light=dot(N,sun);
vec3 col=mix(vec3(.016,.11,.21),vec3(.11,.57,.59),smoothstep(-.4,.95,light+p.y*.64));
col+=vec3(.15,.26,.4)*fres;
vec2 uv=gl_FragCoord.xy/vec2(1080.,1920.);
uv.y=1.-uv.y;
vec4 refl=texture2D(reflection,clamp(uv+N.xz*vec2(.12,.32)+p.y*.028,.001,.999));
col=mix(col,pow(max(vec3(.001),refl.rgb),vec3(.454)),refl.a*(.28+.54*fres));
col+=vec3(.24,.39,.49)*pow(max(0.,dot(R,normalize(vec3(-.2,.72,.69)))),34.);float l=max(0.,dot(R,sun));
col+=vec3(1.,.84,.49)*(pow(l,95.)*.67+pow(l,460.));
col*=.49+.51*smoothstep(.72,1.65,hull);
col+=vec3(.26,.55,.57)*smoothstep(.15,.36,p.y)*exp(-abs(hull-1.)*7.);
gl_FragColor=vec4(mix(col,vec3(.76,.83,.88),smoothstep(12.,56.,d)),1.);}`})
function sea(j,u,v){
switchSet('sea')
let dusk=j===29
flags.forEach(f=>{if(f.parent===ship)f.visible=!dusk});ship.visible=j!==3;isle.visible=j<6;helena.visible=dusk;quay.visible=j===6
world.background=skies[+dusk];world.fog.density=.026;world.fog.color.set(dusk?0xe1a27f:0xc2d7db)
sun.position.set(dusk?4:-4,5.5,-7);sun.intensity=dusk?2.36:3.34;sun.color.set(dusk?0xffa35c:0xffe6b2)
oceanTex.image.data=oceanData;oceanTex.needsUpdate=true
function wave(x,z){return oceanData[(Math.round(z*144/38)+288)%144*144+(Math.round(x*144/38)+288)%144]}
let x=(t-8.5)*.81,z=.2*sin(t*.4)
if(dusk){x=-1.02+2.21*u;z=.4-u*1.1}
let un=water.material.uniforms;un.center.value.set(x,z);un.t.value=t;un.sunlight.value.set(dusk?.18:-.19,.41,-1)
ship.position.set(x,wave(x,z),z);ship.rotation.set((wave(x,z-.6)-wave(x,z+.6))*.52,dusk?.42:.12,(wave(x+1.8,z)-wave(x-1.8,z))/3.6)
for(let [k,m] of wake.entries()){let h=(k*.21+t*1.26)%5.1,X=x+2.36-h,Z=z+(k%2?1:-1)*(.23+.35*Math.sqrt(h)+.05*sin(k*2))-.12*(X-x);m.visible=j!==3;m.position.set(X,wave(X,Z)+.047,Z);m.scale.set(.066+.066*sin(k*127+t*6),.017,.06);m.material.opacity=.6-.112*h}
if(j===2)view(-5.43+u*3,5.4-u*2.6,18.28-u*2.35,-1.69,2.32,-3)
if(j===3)view(3.76-3.05*u,4.48-.94*u,4.21-u*1.24,-.8,2.33,-10)
if(j===4)view(x+5.44-u*3.7,2.14+.52*u,16.53-u*.36,x+.51,2.19,z)
if(j===5)view(x-.24+u*1.42,1.67+.34*u,4.87-.65*u,x-.03,1.49,z)
if(j===6)view(x+4.46-.9*u,4.38-1.2*u,16.36,x+.48,2.14,z)
if(dusk)view(-3.27+3.38*u,3.65+1.14*u,15.92+2.94*u,-.48+.85*u,2.6,-4)
lead(-.08,.72,.23,.483,0,0,false,true)
}
function mirrorPass(){
let point=new T.Vector3();camera.getWorldDirection(point);point.add(camera.position);point.y*=-1
refCam.position.copy(camera.position);refCam.position.y*=-1;refCam.lookAt(point)
water.visible=false;let bg=world.background;world.background=null;renderer.setClearColor(0,0);renderer.setRenderTarget(mirror);renderer.render(world,refCam);renderer.setRenderTarget(null);world.background=bg;water.visible=true;renderer.setClearColor(0,1)}




