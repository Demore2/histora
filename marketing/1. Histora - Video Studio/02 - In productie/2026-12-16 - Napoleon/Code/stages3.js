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
let ship,water,isle,fort,wake=[],seaRock=[]
function swell(x,z){return .077*sin(2*x+1.6*t+.38*z)+.045*cos(3*z-1.7*t)+.028*sin(4*x-1.3*z-t)}
makeStage('sea',()=>{
water=mesh(new T.PlaneGeometry(58,52,154,163),0x226887,0,0,-4);water.rotation.x=-PI/2;water.castShadow=false;water.material.roughness=.34
isle=group(()=>{
for(let j=0;j<62;j++){let a=rand()*6.28,r=rand()*3.24
let m=mesh(rock,[0x93664b,0x645053,0x584439][j%3],cos(a)*r,0,sin(a)*r*.69);m.scale.set(.4+rand()*1.23,.32+(3.5-r)*.74,.65+rand());m.rotation.y=a}
sphere(0x6a813a,0,1.1,0,2.88,.8,1.85)
fort=group(()=>{
for(let j=0;j<14;j++){let x=rand()*3-1.5,z=rand()*1.5-.75,h=rand()*.65+.46
block([0xc37d48,0xecc88a,0xe4aa74][j%3],x,1.65+h/2,z,.57,h+.36,.58)
mesh(new T.ConeGeometry(.51,.32,4),0x9d372b,x,1.99+h,z).rotation.y=.785
for(let k of [-.14,.14])block(ink,x+k,1.68+h,z+.3,.085,.19,.02)}
rod(0xe4d6b3,.14,2.57,.25,.34,1.55);rod(0xa64131,.14,3.04,.25,.35,.29);rod(ink,.14,3.39,.25,.29,.26);sphere(0xffeab7,.14,3.57,.25,.18);banner(-.56,3.7,.3,.57)})
for(let j=0;j<19;j++){let x=rand()*4-2,z=rand()+.48;mesh(new T.ConeGeometry(.13,.75+rand()*.53,7),0x27483a,x,1.98-.15*Math.abs(x),z)}
});isle.position.set(-1.3,0,-5.7)
ship=group(()=>{
for(let [cy,ww,hh,cc] of [[.13,.97,.29,0x562e20],[.29,1.04,.07,0xd78e40],[.38,1.08,.12,0x332333],[.46,1.09,.04,0xffcd83]]){
let m=mesh(new T.CylinderGeometry(ww,ww-.08,hh,14),cc,0,cy,0);m.scale.z=.35}
for(let x of [-.43,.25]){
rod(0x492c21,x,1.23,0,.03,1.77)
for(let j=0;j<2;j++){let y=1.09+.54*j,w=j?.56:.71
let sail=new T.PlaneGeometry(w,.51,10,5),p=sail.attributes.position
for(let k=0;k<p.count;k++)p.setZ(k,.14*cos(5.4*p.getY(k))+.23*p.getX(k))
sail.computeVertexNormals();let m=mesh(sail,0xffefd0,x,y,0);m.material.side=T.DoubleSide
block(0x4c3023,x,y+.27,0,w+.09,.035,.038)}
bar(0x59402a,[x,2,0],[x-.62,.45,0],.012)}
bar(0x432d24,[.32,.37,0],[1.41,.7,0],.032);banner(.25,2.21,0,.26)})
for(let i=0;i<136;i++){let m=block(i%4?0x93d9ce:0xffeeca,rand()*17-8,0,rand()*13-5,.04+rand()*.35,.015,.037);m.castShadow=false;seaRock.push(m)}
for(let i=0;i<34;i++){let m=block(0xbde9dd,0,0,0,.29,.022,.066);m.castShadow=false;wake.push(m)}
})
function sea(j,u,v){
switchSet('sea')
port.visible=j===6;isle.visible=j!==6;let dusk=j===29
world.background.set(dusk?0xe8a274:0x90d4e5);world.fog.color.set(dusk?0xe8a274:0x90d4e5);world.fog.density=.056
sun.position.set(-4,7,3);sun.intensity=dusk?1.44:2.56
water.material.color.set(dusk?0x31445d:0x20728a)
let p=water.geometry.attributes.position
for(let i=0;i<p.count;i++)p.setZ(i,swell(p.getX(i),-p.getY(i)-4));p.needsUpdate=true;water.geometry.computeVertexNormals()
for(let m of seaRock)m.position.y=swell(m.position.x,m.position.z)+.007
let x=-1.52+(t-4.8)*.48,z=.12+sin(t*.6)*.41
if(dusk){x=-1;z=.52}
ship.position.set(x,swell(x,z),z);ship.rotation.set(.08*sin(2*t),-.19,.063*sin(t*2.7))
wake.forEach((m,k)=>{let r=(k*.135+t*1.04)%2.3,a=x-.58-r,b=z+(k%2?1:-1)*(.18+r*.27)-r*.15;m.position.set(a,swell(a,b)+.026,b);m.scale.x=.33-r*.13})
fort.visible=!dusk;isle.scale.y=dusk?1.84:1
if(j===2)view(-4+u*3,5.7-u*2.3,9.3-3*u,-.82,1.05,-3)
if(j===3)view(1.5-u*2,3.8,-.25+u,-1.3,2.34,-5.7)
if(j===4)view(x+1.9-2.2*u,1.26+.26*v,z+4.8-.9*v,x,1,z)
if(j===5)view(x-2+1.3*u,2.42+u,3.8+u,x-.1,1,z)
if(j===6)view(2.94-.96*u,2.43-.45*u,6.42,x-.2,1.49,z)
if(dusk)view(1.3+1.4*u,3.6+u*2,8.9+u*2,-1.1,1.6,-4)
}
let cage,crown,throne
makeStage('hall',()=>{
block(0x6e3526,0,-.11,0,18,.2,25);block(0x6e1625,0,.002,0,3.8,.02,20)
for(let i of [-1,1]){block(gold,i*1.79,.019,0,.076,.02,20);for(let z=-6;z<4;z+=2.5){
rod(0xe3bc86,2.8*i,3,z,.29,6)
for(let y of [.23,.58,4.96,5.3])rod(gold,2.8*i,y,z,.41,.19)}}
block(0x423045,0,3,-7,14,8,.35)
for(let i=-16;i<=16;i++){rod(i%3?0x831729:0x5d1822,i*.32,3,-6+.2*cos(i),.25,8)}
for(let j=0;j<3;j++)block(0x8a2731,0,.08+j*.16,-3.6,4-j*.42,.16,3-j*.4)
throne=group(()=>{
block(0x64112b,0,2,-3.6,1.74,2.61,.3);block(0xac2231,0,1.1,-3,1.86,.34,1.5)
for(let i of [-1,1]){bar(gold,[i*.9,.48,-3.6],[i*.9,3.5,-3.6],.11);sphere(gold,i*.9,3.59,-3.6,.16)
bar(gold,[i*.9,.48,-2.36],[i*.9,1.6,-2.36],.095);block(gold,i*.9,1.62,-2.94,.19,.17,1.4)}
for(let j=0;j<5;j++)for(let i=0;i<5;i++)sphere(gold,(j-2)*.31,1.65+.32*i,-3.44,.038)
block(gold,0,3.37,-3.6,1.94,.17,.32);sphere(gold,0,3.55,-3.6,.52,.33,.15)})
crown=group(()=>{
rod(red,0,.21,0,.45,.37)
for(let h of [.05,.36])rod(gold,0,h,0,.51,.092)
for(let i=0;i<10;i++){let a=i*PI/5,x=.47*cos(a),z=.47*sin(a)
mesh(new T.ConeGeometry(.17,.34,5),gold,x,.52,z);sphere(i%2?0xa51229:0x2d5a77,x,.205,z,.069);sphere(gold,x,.69,z,.044)}})
cage=group(()=>{
for(let y of [.12,2.66]){block(ink,0,y,0,2.13,.2,1.77);block(0x797478,0,y+.045,0,2.16,.038,1.8)}
for(let i of [-1,1])for(let n=-4;n<=4;n++){rod(0x30333e,n*.248,1.36,i*.81,.05,2.55);rod(0x30333e,i,1.36,n*.175,.05,2.55)}
block(0xb58036,0,1.28,.9,.42,.49,.11);sphere(ink,0,1.3,.96,.08)
for(let i of [-1,1])bar(0x30333e,[i,.1,0],[i,2.6,.65],.055)})
})
function hall(j,u,v){
switchSet('hall');sun.position.set(-2,6,3);sun.intensity=2.84
cage.visible=j===20;crown.visible=j!==20
crown.position.set(0,1.3+(j===23?1.91*(1-ease(u*1.73))+.13*Math.abs(sin(14*u))*(1-u):0),-2.95);crown.rotation.y=t*1.8
if(j===19)view(-1.51+2.67*u,2.52,1.17-u*1.44,0,1.87,-3)
if(j===20){cage.position.y=3.7*Math.max(0,1-7*u*u)+.13*Math.max(0,sin((u-.38)*23))*(1-v);cage.rotation.y=.77-.95*v;view(.88-u,.86+.53*v,6.51-2.16*v,0,1.39)}
if(j===23)view(.7-.86*u,1.56,2.45-1.56*u,0,2.08-.31*v,-3)
}
let town,coach,wheels=[],smoke=[],field,fan,port
function house(x,z,h,w,color){
block(color,x,h*.5,z,w,h,2.4)
block(0xdac6a0,x,h,z,w+.14,.18,2.6)
block(0xa48665,x,.28,z,w+.06,.57,2.51)
let r=mesh(new T.CylinderGeometry(.63,1,1.14,4),0x36394a,x,h+.58,z);r.scale.set(.73*w,1,1.81);r.rotation.y=.785
block(0x9b6551,x+.22*w,h+1.02,z-.4,.38,1.34,.41)
for(let i=0;i<3;i++)for(let y=1.09;y<h-.39;y+=1.38){
let X=x+w*(i-1)*.293
block(0xf1dabb,X,y,z+1.22,.7,1.02,.08)
block(i===0&&y<2?0xa95939:0x344055,X,y,z+1.277,.53,.88,.04)
block(0x9b815b,X,y,z+1.315,.04,.89,.06);block(0x9b815b,X,y+.03,z+1.32,.56,.05,.05)
block(0xd1ad7f,X,y-.54,z+1.31,.84,.105,.23)}}
function wheel(x,y,z,r){
let m=group(()=>{
let a=mesh(new T.TorusGeometry(r,.052,6,24),0x231e21,0,0,0)
for(let j=0;j<7;j++)block(0x644438,0,0,0,r*2,.054,.072).rotation.z=j*PI/7
sphere(gold,0,0,0,.108)})
m.position.set(x,y,z);return m}
makeStage('city',()=>{
block(0x90725e,0,-.16,-4,40,.3,32)
for(let j=-13;j<=8;j++)for(let i=-9;i<=9;i++){
let m=block([0x897362,0x897365,0xa08a70,0x786357][Math.floor(rand()*4)],.66*i+.31*(j%2),-.048,j*.38,.642,.094,.36)}
for(let j=-4;j<=4;j++){house(3.55*j,-8,4.3+rand()*2.9,3.54,[0xce9265,0xe9cc98,0xb8805d][(j+6)%3])}
for(let i of [-1,1]){
for(let j=0;j<4;j++){let h=group(()=>house(0,0,4.7+rand()*2,3.58,j%2?0xbe845a:0xdfbc88));h.position.set(i*4.74,0,3-j*3.6);h.rotation.y=-i*PI/2}
for(let j=0;j<3;j++){let x=i*2.88,z=-4+j*3
rod(ink,x,1.38,z,.052,2.8);rod(ink,x,.3,z,.145,.6);block(0xf7ca69,x,2.98,z,.31,.52,.33);mesh(new T.ConeGeometry(.37,.34,4),ink,x,3.41,z);banner(x,4.2,z,1.25)}}
banner(-1.28,4.82,-3,1.94)
coach=group(()=>{
block(0x481e27,0,1.07,0,2.47,.76,1.36)
block(0x9a2930,0,1.73,0,2.13,1.04,1.28)
for(let i of [-1,1]){block(0x202334,i*.49,1.75,.65,.76,.72,.05);block(gold,i*.93,1.75,.7,.066,.99,.06)
for(let k of [-1,1])wheels.push(wheel(i*.88,.56,.78*k,.53))}
block(ink,0,2.32,0,2.55,.2,1.58);block(gold,0,1.29,.715,2.38,.1,.06);sphere(gold,0,1,.696,.28,.16,.04)
for(let i of [-1,1]){block(0x553735,.17,2.66,0,1.01,.5,.75);block(gold,i*.18,2.66,.38,.04,.5,.03)}})
})
port=group(()=>{
block(0x8e6854,0,.01,-3.3,18,.77,4.4)
for(let i=-5;i<=5;i++){rod(0x77533a,i*1.27,.28,-1.13,.14,1.58);rod(0x342f2b,i*1.27,.84,-1.13,.15,.13)}
for(let j=-3;j<=3;j++)house(3.54*j,-5.7,2.62+rand()*1.57,3.5,j%2?0xe5b579:0xd08b53)
banner(-1.06,2.93,-1.28,.97)})
others.sea.add(port)
function cannon(x,z,i){
let a=group(()=>{
block(0x4b5030,.19,.46,0,2.04,.23,.55)
for(let k of [-1,1])wheel(0,.57,.45*k,.525)
let m=mesh(new T.CylinderGeometry(.18,.24,1.99,16),0x39362b,-.39,.94,0);m.rotation.z=1.41
sphere(0x403931,.57,.8,0,.24)
for(let j of [-1.32,-.18,.32])rod(0x796341,j,.94-.16*(j+.39),0,.231,.086).rotation.z=1.41})
a.position.set(x,0,z);a.rotation.y=i>0?-1.98:-1.18}
let cloud=canvas(256,256);g=cloud.getContext('2d')
for(let k=0;k<69;k++){let x=74+rand()*108,y=74+rand()*108,r=16+rand()*53
let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,'#ffffff82');a.addColorStop(1,'#ffffff00');rect(a,0,0,256,256)}
let cloudTex=new T.CanvasTexture(cloud)
makeStage('field',()=>{
let m=block(0x60472c,0,-.11,-3,58,.21,46);m.material.map=map
for(let j=0;j<260;j++){
let x=rand()*22-11,z=rand()*19-14
let a=mesh(rock,[0x412f26,0x615034,0x78633f][j%3],x,0,z);a.scale.set(.25,.04+rand()*.04,.13)}
for(let i of [-1,1]){
for(let j=0;j<5;j++){cannon(i*(2.29+j*.49),-.32-j*2.17,i)}
for(let j=0;j<9;j++){let a=mesh(rock,0x393e34,i*(rand()*9+5),.44,-17+rand()*6);a.scale.set(6,1+rand()*4,5)}
for(let j=0;j<35;j++){
let m=new T.Sprite(new T.SpriteMaterial({map:cloudTex,color:j%2?0x281e28:0x9f8268,transparent:true,opacity:.54,depthWrite:false}));world.add(m)
smoke.push([m,i*(1.6+rand()*8),rand()*6,-7-rand()*9,rand()])}}
for(let j=-2;j<3;j++)house(j*3,-16,j===1?6.6:2.9,3.1,0x714832)
banner(-1.7,3.88,-4.88,1.5)
for(let j=0;j<12;j++){let a=mesh(rock,0xe76823,rand()*12-6,1,-9-rand()*4);a.material.emissive.set(0xfb4a09);a.scale.set(.35,.8,.42)}
})
function land(j,u,v){
if(j<26){switchSet('city');sun.position.set(-3,6,2);sun.intensity=2.7
coach.visible=j===22;wind()
if(j===21){view(.82-1.42*u,.57+.8*u,5.47-1.8*v,0,1.47);return ['cheer',0]}
if(j===22){coach.position.set(-3.9+7.82*u,.035*sin(u*38),-.21);for(let m of wheels)m.rotation.z=-u*7.82/.53;view(-1.6+3*u,1.24,5.1,-1.76+3.5*u,1.2);return ['none',0]}
if(j===24){view(-.96+.77*u,.83,4.17-1.81*u,0,1.31);return ['salute',0]}
view(.11-.14*u,1.39,1.87-.42*u,0,1.36,0,-.05*v);return ['rest',0]}
switchSet('field');world.background.set(0xcc8662);world.fog.color.set(0x916659);world.fog.density=.047
sun.position.set(3,4,-3);sun.color.set(0xff9f62);sun.intensity=1.32+.38*sin(7*t)
for(let [m,x,y,z,f] of smoke){m.position.set(x+sin(t*.72+f*7),y+.63*sin(t*.71+z),z);m.scale.setScalar(5.29+.87*sin(t+f*4))}
wind()
if(j===26){view(-2.51+2.7*u,5.65-3.54*v,15.2-6.1*v,0,.68,-2,.052*(1-v));return ['rest',0]}
if(j===30){view(-.61+.56*u,1.2,2.39-.99*v,0,1.36);return ['rest',0]}
let z=(t-45.28)*2.65
if(j===27)view(1.09-u,.74+.058*sin(t*16),z+4.81-1.31*u,0,1.04,z,-.11+.024*sin(t*13))
else view(-.57+.41*u,1.07+.042*sin(t*16),z+2.84-.35*u,0,1.31,z,.092+.018*sin(t*13))
return ['run',z]}



