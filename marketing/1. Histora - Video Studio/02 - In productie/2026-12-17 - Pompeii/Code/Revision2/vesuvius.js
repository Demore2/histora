let puffs,flow,flash,crater,cloudData,meshAsh,smokeClock,impact
function slope(x,z){
let dx=x-4,dz=z+34,r=Math.hypot(dx,dz),az=Math.atan2(dx,dz)
let rr=r+(.51*sin(az*5)+.17*sin(az*9))*N.S(1.35,5,r)
let ridges=Math.abs(sin(az*13+2.6*N.fbm2(x*.54,z*.54)))**.6
let striae=Math.abs(sin(az*36+rr*.45+4*N.fbm2(x*.9,z*.9)))
let foot=1-N.S(8,17,r)
let h=10.6-.61*Math.max(rr,1.56)-1.44*Math.max(0,1.34-r)
h+=foot*(.27+.73*N.S(1.6,6,r))*(.96*(ridges-.64)+.37*(striae-.5)+.57*(N.fbm2(x*2,z*2)-.5))
return Math.max(-1.6+1.9*N.fbm2(x*.2,z*.2),h+N.fbm2(x*.26,z*.26)*.96)
}
function rockface(x,z,y){
let forest=N.fbm2(x*1.1,z*1.1),f=N.fbm2(x*4.4,z*4.4)
let color=new T.Color(forest>.52?'#395423':'#78953c')
let stone=new T.Color(f>.48?'#897166':'#6e5f62')
return color.lerp(stone,N.S(4.1,7.3,y+forest*1.22)).multiplyScalar(.24+f*1.17)
}
function vapor(sea){
if(!cloudData)cloudData=Array.from({length:8},(_,k)=>{
let tx=new T.DataTexture(window.fumes.subarray(k*65536,(k+1)*65536),128,128)
tx.magFilter=T.LinearFilter;tx.minFilter=T.LinearMipmapLinearFilter;tx.generateMipmaps=true;tx.needsUpdate=true;return tx})
puffs=[];flow=[];let rng=N.rng(542),unit=new T.PlaneGeometry()
for(let k=0;k<166;k++){
let mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{cell:{value:cloudData[k%8]},heat:{value:0},grey:{value:1},opacity:{value:1},turn:{value:0},bolt:{value:0}},vertexShader:`
varying vec2 v;
void main(){v=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));gl_Position=projectionMatrix*p;}`,
fragmentShader:`// LKCARD linear radiance
uniform sampler2D cell;
uniform float grey,heat,turn,opacity,bolt;
varying vec2 v;
void main(){
vec2 p=v-.5;
float a=turn*(1.-dot(p,p)*2.);
vec2 st=mat2(cos(a),-sin(a),sin(a),cos(a))*p+.5;
vec4 d=texture2D(cell,st);
if(d.a<.004)discard;
vec3 c=mix(vec3(.032,.029,.045),vec3(.69,.61,.535),d.r*d.r*.82+d.r*.18)*grey;
c+=vec3(1.,.207,.034)*heat*pow(d.g,3.8)+bolt*vec3(.61,.71,1.);
gl_FragColor=vec4(c,d.a*opacity);
}`})
let m=new T.Mesh(unit,mat);m.frustumCulled=false;S.add(m)
let o={m,u:mat.uniforms,a:rng(),b:rng(),c:rng(),k}
if(k<94)puffs.push(o);else flow.push(o)}
crater=new T.PointLight(0xff5414,0,9);crater.position.set(4,sea?9.8:10.8,-33);S.add(crater)
}
function erupt(n){
const j=sceneNo,night=j===19,sea=n===2
let time=t,high=j<0?4+t*.6:j<5?3.5:3.5+4.4*E(13.01,14.74),spread=j<0?2.45:j<5?1.54:1.55+5.25*E(14.55,16.98)
let summit=sea?8.88:9.87
flash=night?Math.max(0,1-Math.abs(t-37.83)*11,1-Math.abs(t-38.08)*21,1-Math.abs(t-38.86)*18):0
crater.intensity=night?286+42*sin(16*t):j>=22?76:38
for(let {m,u,a,b,c,k} of puffs){
let cap=k>=53,h=cap?(k-53)/41:((k/53+t*.185)%1)
let radius=cap?1.63+1.06*b+.16*spread:.9+h*1.66+.6*c
let x=cap?(h-.5)*spread*2.15+.38*sin(1.7*t+19*a):(.38+h*.92)*sin(a*25+h*5+t*.34)
let y=cap?high+1.84*(b-.5)+.44*sin(t*1.55+16*c)-5.8*(h-.5)**2:h*high
let z=cap?(c-.5)*3:(b-.5)*1.8
m.position.set(4+x-y*.117,summit+y,-34+z)
m.scale.set(radius*1.72,radius*1.55,1)
u.turn.value=.29*sin(t*1.65+c*27)+.14*(a-.5)
u.opacity.value=cap?.86:.93*N.S(0,.086,h)*(1-N.S(.8,1,h))
u.grey.value=(night?.21:.73)*(.64+.46*c)
u.heat.value=(night?8.3:j>=22?1.48:.54)*Math.exp(-y*.42)
u.bolt.value=flash*.68*Math.exp(-.34*Math.abs(x))*(.28+.72*c)
}
let surge=j===22||j===23
for(let {m,u,a,b,c,k} of flow){
m.visible=surge;if(!surge)continue
let street=j===23,progress=street?(t-44.26)/1.91:(t-41.99)/2.27
let travel=street?-18+20.4*progress:-32+22*progress
let col=(k-94)%12,row=Math.floor((k-94)/12)
let z=travel-row*(street?.82:1.02)+.82*(a-.5)+.34*sin(t*5+col)
let x=street?(col-5.5)*.49+(a-.5)*.36:3+(col-5.5)*(.71+progress*1.22)+(b-.5)*1.55
let cycle=progress*8+row*.91+col*1.73
let r=(street?1.78:2.55)*(1+.23*sin(cycle)+.48*c+.084*row)
let y=street?.27+.44*b+row*.46:Math.max(.4,slope(x,z)-.94)+.36*row
m.position.set(x,y+.35*sin(cycle)+r*.14,z)
m.scale.set(r*1.6,r*1.72,1)
u.turn.value=.64*sin(cycle)+.31*cos(cycle*.5)
u.heat.value=(row===0?2.8:.82)*(.8+.24*sin(t*8+k))
u.grey.value=.57+.48*a;u.opacity.value=.89
}
}
function sparks(){
if(sceneNo===19){
let p=new T.Vector3(4,9,-34).project(C),x=540+p.x*540,y=960-p.y*960
ctx.save();ctx.globalCompositeOperation="screen"
let a=ctx.createRadialGradient(x,y,0,x,y,220+14*sin(16*t));a.addColorStop(0,'#ff6303ef');a.addColorStop(.38,'#ff43019a');a.addColorStop(1,'#e6300000');ctx.fillStyle=a;ctx.fillRect(0,0,1080,1920);ctx.restore()}
if(sceneNo===19&&flash>.02){
let p=new T.Vector3(4,9,-34).project(C),x=540+p.x*540,y=960-p.y*960
ctx.save();ctx.globalAlpha=flash;ctx.shadowColor='#bea4ff';ctx.shadowBlur=26;ctx.lineWidth=6;ctx.strokeStyle='#fff5ff'
let rng=N.rng(t<38?245:51),side=t<38?1:-1;for(let k=0;k<19;k++){let a=x,b=y;x+=side*(8+rng()*69-33);y-=12+rng()*12;ctx.lineWidth=3.8+rng()*3;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(x,y);ctx.stroke();if(k%6===2){ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y);for(let z=1;z<6;z++)ctx.lineTo(x-side*(z*15+rng()*29),y-z*12);ctx.stroke()}}ctx.restore()}
if(sceneNo===22||sceneNo===23){
let u=sceneNo===22?E(42.08,44.26):E(44.28,46.17)
ctx.save();ctx.globalCompositeOperation='screen'
for(let k=0;k<142;k++){
let p=(t*1.4+k*.618)%1,x=540+655*sin(72*k+t*.85)+90*sin(8*p+k),y=sceneNo===23?910+470*(1-p)+sin(k*81)*421:805+410*u+sin(k*67)*225-190*p
ctx.fillStyle='rgba(255,137,44,'+(u*sin(PI*p)*.95)+')';ctx.beginPath();ctx.ellipse(x,y,1+k%4,2+k%8,.75,0,7);ctx.fill()}
ctx.restore()}}

