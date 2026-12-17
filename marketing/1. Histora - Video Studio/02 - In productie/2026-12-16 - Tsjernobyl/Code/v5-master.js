const {sin,cos,PI}=Math,K='#19182a',O='#ff7727'
let t,g,seed=77
const rand=()=> (seed=seed*16807%2147483647)/2147483647
function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
const out=canvas(1080,1920),ctx=out.getContext('2d');let art=canvas(1200,1440),identity=-1,pace=1
function E(a,b){let q=Math.min(1,Math.max(0,(t-a)/(b-a)));return q*q*(3-2*q)}
function at(x,y,s=1,r=0,h=s){g.save();g.translate(x,y);g.rotate(r);g.scale(s,h)}
function end(){g.restore()}
function paint(f,b,k){if(f){g.fillStyle=f;g.fill()}if(b){g.lineWidth=b;g.strokeStyle=k||K;g.stroke()}}
function p(f,a,b=0,k){g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);if(f)g.closePath();paint(f,b,k)}
function l(k,b,...a){p(null,a,b,k)}
function o(f,x,y,w,h,b=0,k){g.beginPath();g.ellipse(x,y,w,h,0,0,7);paint(f,b,k)}
function rect(f,x,y,w,h){g.fillStyle=f;g.fillRect(x,y,w,h)}
function grad(y,Y,...colors){let a=g.createLinearGradient(0,y,0,Y);colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));return a}
let povMin=Infinity,minClear=Infinity,grips=0,rear=false;function actor(shock,J,F){
const rise=J===14?F*.62:J===15?.62+.38*Math.min(1,F*1.6):Math.min(1,F*2),breath=sin(t*5),talk=sin(t*18)
let [look,dy,open,brow,tilt,lean]=({
1:[-5+9*rise,-2,18,5,.06-.16*rise,.06],
5:[6-8*rise,5*rise,16+6*rise,8,-.25*rise,-.08*rise],
14:[-2,6,12,-6,.12,.1],
15:[0,5-5*rise,11+3*rise,-7,.16-.17*rise,.12-.11*rise],
17:[-2,-1,14,-8,.09,.13],
18:[3,7,17,5,.18,.1],19:[4,7,18,6,.22,.11],
25:[-5+6*rise,-4,22,8,-.18,.12],
26:[5,-2,17,-6,.2,.17],27:[-6,1,11,5,-.17,-.13],
28:[-4,2,15,-5,.09,.13],29:[-4,1,14,-4,.1,.13],
30:[5,-2,19,6,-.12,-.1],31:[0,1,12,-6,.13,.09],
34:[-3,6,12,5,.18,.13],
37:[-6+3*rise,0,14,-3,-.08-.12*rise,-.07],
38:[5,-3,10,0,.1,.04],
40:[5-5*rise,2,13,1,-.12+.15*rise,.03],
41:[0,0,17,3,.04+.06*breath,.02],
42:[0,0,16,2,-.08+.07*rise,0]
})[J]||[0,0,17,2,0,0]
if(identity>=0){
 const gl=sin(2.4*t+identity)
 tilt*=.36;lean*=.45;tilt+=gl*.056;look=gl*3
 dy=identity%2?2:-2;open+=cos(identity)*1.6
}
g=art.getContext('2d');g.clearRect(0,0,1200,1440);g.lineJoin=g.lineCap='round'
let q=t*16,u=stationary?0:pace*sin(q),hip=-78-9*u*u,run=!shock,hero=true,up=false,down=false,back=false,id=0,sp=false,rom=false,pull=false
at(600,1350,4)
for(let i of [-1,1]){
let a=i*u,b=stationary?0:pace*i*cos(q),x=i*(20+6*a),y=-Math.max(0,29*b)-5*Math.max(0,a),k=shock?1:1+.18*a
l(K,12,i*12,hip,i*(21+9*a),hip*.54-9*a,x,y-9)
at(x,y,k,-.09*i)
p('#443940',[-10,-29,9,-29,9,-14,16,-10,17,-3,13,-2,-10,-2],4)
l('#a48669',3,-7,-24,7,-24);l(K,5,-11,-3,15,-3);end()
}
at(4*u,hip+2*breath,1,.045*u+lean)
p(crew?['#795e47','#6e755c','#596875','#666449'][jRole]:'#757755',[-28,-86,28,-86,36,-1,-36,-1],5)
p(grad(-70,0,'#adb5b1','#59626b'),[-29,-73,28,-73,31,-12,-30,-12],4)
for(let i of [-1,1]){
p('#515746',[i*21,-74,i*40,-71,i*45,-48,i*26,-45],3)
l('#b9b29a',2,i*29,-64,i*38,-65)
p('#676c62',[i*4,-47,i*19,-47,i*18,-24,i*5,-24],1.6);l(K,2,i*4,-41,i*19,-41);o('#d4c393',i*12,-38,1.8,1.8)
l('#34333b',7,i*22,-80,i*18,-10);o('#dec798',i*19,-24,2,2)
l('#44382f',7,-31,-10,31,-10);rect('#c2a466',-7,-14,14,8)
let x=i*(49+7*u),y=-32+i*u*12
const carrying=i===1&&(J<18&&J!==14&&J!==15||J>=28&&J<=31)
const angle=-.31+.078*u
if(carrying){
 const m=g.getTransform()
 const lowest=Math.max(...[[0,107],[17,100],[-17,100]].map(([X,Y])=>m.b*(X*cos(angle)-Y*sin(angle))+m.d*(X*sin(angle)+Y*cos(angle))))+10
 const limit=(1304-m.f-m.b*x-lowest)/m.d
 y=Math.min(y-13,limit)
 minClear=Math.min(minClear,(1350-(m.f+m.b*x+m.d*y+lowest))/400-.026)
 grips++
}
if(J===5&&i<0){x=-47+37*rise;y=-20-20*rise}
if([14,15].includes(J)){
 x=i*(22+5*sin(PI*rise));y=-59+35*rise
 l('#342d32',6,i*22,-67,x,y);l('#b1a28b',1.8,i*20,-67,x-2*i,y)
 rect('#c6bc9a',x-6,y-9,12,6)
}
if(J===34){x=i*28;y=-18}
if(J===37){x=i*(52+15*rise);y=-38-24*rise}
if(J===38&&i<0){x=-10;y=-72}
if(J>=40&&i===1){x=46;y=-21}
if(J>=41&&i<0){x=-60;y=-30-35*(J===41?rise:1)}
l(K,14,i*28,-62,i*52,-34,x,y)
if(carrying){
at(x,y,1,angle)
l(K,12,0,-52,0,79);l('#b77a48',6,0,-52,0,79)
p('#697582',[-18,68,18,68,17,100,0,107,-17,100],4);p('#8a9da7',[-15,71,-4,71,-4,100,-13,96]);l('#c7d2ca',3,-14,97,0,103,14,97);l(K,3,0,68,0,90);end()}
o('#493f3b',x,y,10,11,4)
if(J===5&&i<0)l(K,8,x,y,x+10,y-11);
}
if(J>=34)for(let k=0;k<38;k++)o('#261e273b',22*sin(k*27),-26+18*cos(k*8),1+k%3,1+k%2)
if(!crew&&J<=5){if(J<=5)p(O,[-30,-79,-90,-95+9*u,-80,-79,-110,-68+9*u,-64,-56,-19,-70],4)
p(O,[-35,-89,38,-84,26,-67,-4,-57,-34,-72],4)}
if(rear){p('#595f56',[-29,-75,29,-75,29,-15,-29,-15],3);l('#2e3036',6,-21,-73,20,-16);l('#2e3036',6,21,-73,-20,-16)}
at(1,-134+2*u,1,tilt+.032*u+.025*breath)
o(crew?['#ffe2ca','#eac3a1','#f3d9bd','#e7b996'][jRole]:'#fff2ed',0,0,65,58,5)
if(!back){
if(sp||id===4)p(sp?'#3a2531':'#713935',[-63,-1,-39,26,0,22,46,26,63,4,50,45,17,68,-26,61,-56,37],4)
for(let i of [-1,1]){
let X=i*(crew?23+2*jRole:26)+2+look*.33,Y=4+dy*.43,H=open+.7*breath
let blink=(t+.3)%2.87<.076||J===42&&i===1&&F>.25&&F<.6||J===34&&F<.28
if(blink)l(K,4,X-12,Y+2,X,Y-2,X+12,Y+2)
else{
o('white',X,Y,14,H,3)
let a=X+look,b=Y+dy*.59
o(K,a,b,J===25?5:7,Math.min(11,H*.58))
o('white',a+3,b-4,2.7,2.7)}
let by=Y-H-8+(J===37||J===38?i*6:0)
l(K,4.4,X-11,by-i*brow,X+11,by+i*brow)
if(!crew)for(let k of [-1,0,1])o('#b86c51',X+i*12+5*k,25-k*k*3,1.8,1.8)}
if(J===5)o(K,5,35,6+rise*2,4+rise*7)
if(J===34)l(K,4,-13,39,0,34,13,39)
if(J===37)l(K,4,-12,36,3,33,13,34)
if(J===38)l(K,4,-13,35,7,35,13,39)
if(J>=40){
 for(let k=0;k<18;k++)o('#6c514744',-39+10*sin(k*27),20+5*cos(k*5),1+k%3,1+k%2)
g.beginPath();g.moveTo(-14,32);g.quadraticCurveTo(1,44,16,30);paint(null,3.8)
if(J===42)l(K,3,-17,30,-15,33)}
if(J===25||J===27){o('#a3d8ea',-49,19+9*F,4,8,2)}
}
if(rom){o('#c24437',-13,-58,45,29,4);p('#c1bba8',[-69,2,-63,-41,-34,-65,17,-68,55,-48,68,-13,-37,-11,-41,38,-60,28],5);l('#f4d28e',7,-66,-12,66,-16)}
else if(id===2||id===4){p('#81482b',[-63,-8,-63,-39,-44,-61,18,-65,56,-42,62,-21,23,-34,-30,-24],4)}
else{p(hero?'#633436':sp?'#342634':'#54312b',[-62,6,-78,-24,-59,-20,-73,-55,-40,-49,-51,-79,-13,-66,10,-86,53,-70,38,-64,74,-44,55,-32,62,-19,16,-32,-17,-24,-38,-34],5);p('#ffffff24',[-58,-48,-32,-44,-40,-64,-11,-55,9,-70,38,-67,2,-58,-19,-42])}
if(crew){o(['#625546','#545c54','#796446','#51535b'][jRole],0,-54,74,40,4);l(K,8,-73,-17,73,-17)
if(identity>=0){
 let hue=['#cbb582','#989d8b','#dadbad','#9fab9d'][jRole]
 l(hue,4,-56,-38,-45,-56,-18,-68)
 if(identity%3===0){l('#323038',6,-57,-9,-41,39);l('#323038',6,57,-9,41,39)}
 if(identity%3===1){for(let i of [-1,1])o('#53679a33',i*25,5,21,21,3);l(K,4,-6,5,6,5)}
 if(identity%3===2){l('#413634',14,-65,-29,65,-29);o('#d8b97c',4,-30,10,9,3)}
}}
if(!shock&&J!==34&&!rear){
p('#8b9686',[-33,34,-1,20,34,32,28,54,0,63,-29,51],3)
o('#45495a',2,45,14,14,3);for(let y of [40,45,50])l('#abb4a7',2,-5,y,9,y)
}
if(rear){o('#47312f',0,-2,66,61,4);o('#636654',0,-23,76,62,4);p('#777b62',[-74,-14,0,-22,74,-14,78,3,0,-2,-78,3],4);l('#b3ab87',3,-61,-20,-52,-45,-23,-67)}
end();end();end()
}
const r=new T.WebGLRenderer({antialias:true,alpha:true}),s=new T.Scene(),cam=new T.PerspectiveCamera(49,9/16,.09,76)
r.setSize(1080,1920);s.fog=new T.FogExp2(0xe4c6a9,.048)
s.add(new T.HemisphereLight(0xcbe5ff,0x89767c,1.65))
let sun=new T.DirectionalLight(0xffdb9c,2.7);sun.position.set(-6,5,-3);s.add(sun)
let cube=new T.BoxGeometry(),stone=new T.DodecahedronGeometry(1),bot=new T.Group();s.add(bot)
function obj(geo,col,x,y,z,parent=s){
let m=new T.Mesh(geo,col.isMaterial?col:new T.MeshStandardMaterial({color:col}));m.position.set(x,y,z);parent.add(m);return m}
function box(x,y,z,w,h,d,col,parent,geo=cube){let m=obj(geo,col,x,y,z,parent);m.scale.set(w,h,d);return m}
function cyl(x,y,z,a,h,col,parent){return obj(new T.CylinderGeometry(a,a,h,24),col,x,y,z,parent)}
function fractured(n){
let a=new T.IcosahedronGeometry(1,1),v=a.attributes.position
for(let k=0;k<v.count;k++){let x=v.getX(k),y=v.getY(k),z=v.getZ(k),w=.84+.16*sin(23*x+11*y+3*z+n)+.095*cos(n+21*z-13*y)
v.setXYZ(k,x*w+.21*y,Math.min(.62,y*w),z*w-.17*x)}
a.computeVertexNormals();return a}
const chunks=Array.from({length:13},(_,i)=>fractured(i))
function grain(col){
let a=canvas(256,256);g=a.getContext('2d');rect(col,0,0,256,256)
for(let k=0;k<18000;k++)rect(rand()>.42?'#0c0f1b45':'#d9d4c533',rand()*256,rand()*256,rand()*3,rand()*3)
let m=new T.CanvasTexture(a);m.colorSpace=T.SRGBColorSpace
return new T.MeshStandardMaterial({map:m,bumpMap:m,bumpScale:.018,roughness:.89})}
const gravel=['#25272c','#6a6967','#494444','#393941'].map(grain)
let floor=canvas(512,512);g=floor.getContext('2d');rect('#817f80',0,0,512,512)
for(let j=0;j<32000;j++)rect(rand()<.5?'#15182930':'#f8e6d52a',rand()*512,rand()*512,rand()*5,rand()*4)
l('#38363f',3,0,0,512,0,512,512)
let map=new T.CanvasTexture(floor);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(10,14)
box(0,-.26,-9,24,.52,30,new T.MeshStandardMaterial({map}))
for(let i=-1;i<=1;i+=2){
box(i*8,-.403,10,10,.8,8,0x52505a)
for(let j=0;j<12;j++){
let x=i*3.1,z=4-j*2.35
box(x,.47,z,.07,.94,.07,0x7d4634)
for(let y of [.48,.91])box(x,y,z,.06,.06,2.36,0x944c35)
if(j%3===0){box(x*1.6,1,z,2.2,2.1,3.8,0x747c82)
for(let k=0;k<8;k++)box(x*1.6,1.2+k*.09,z+1.92,1.8,.047,.08,0x303443)}
}}
for(let j=0;j<16;j++){
let x=j*2-15,h=2+rand()*5
box(x,h/2,-19,2,h,6,0x81858a)
box(x,h+.04,-19,2.1,.11,6.1,0x474f55)
for(let d of [-.68,0,.68])box(x+d,h-1.22,-15.91,.052,2.44,.095,0x787777)
if(j%2===0){cyl(x,h+.43,-17,.26,.82,0x535e63);cyl(x,h+.84,-17,.32,.073,0x33394a)}
for(let k=0;k<4;k++)box(x,h-.5-k*.52,-15.98,1.86,.34,.06,0x323d49)
}
for(let j=0;j<12;j++){
cyl(-2.2,1.5*j,-12,.71,1.5,j%2?0xa94431:0xe1d8bd)
cyl(-2.2,1.5*j+.72,-12,.93,.1,0x474351)
}
for(let i of [-1,1])for(let j=0;j<9;j++){
box(-2.2+i*1.1,9,-12,.09,18,.1,0x533f39)
box(-2.2,1+j*2,-11.2,.09,3,.1,0x584341).rotation.z=i*.82}
for(let j=0;j<490;j++){
let x=(rand()-.5)*8,z=6-rand()*19,a=.025+rand()**3*.36
if((z> -13&&z< -1.6&&Math.abs(x)<2.33)||Math.abs(x)<.87||z>4&&Math.abs(x)<1.45)continue
let m=box(x,.32*a,z,a,.76*a,a*1.42,gravel[j%4],s,chunks[j%13])
m.rotation.set(rand(),rand()*4,rand())
box(x,.003,z,a*1.14,.002,a*1.48,0x444146,s,new T.CylinderGeometry(1,1,1,10)).rotation.y=m.rotation.y
}
let tex=new T.CanvasTexture(art);tex.colorSpace=T.SRGBColorSpace
let boy=obj(new T.PlaneGeometry(3,3.6),new T.MeshBasicMaterial({map:tex,transparent:true,side:T.DoubleSide}),0,1.572,0)
let shade=canvas(128,128);g=shade.getContext('2d');let gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'#17101cec');gr.addColorStop(1,'#17101c00');rect(gr,0,0,128,128)
let shadow=obj(new T.PlaneGeometry(1.9,1.05),new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false}),0,.01,0);shadow.rotation.x=-PI/2
const ochre=0x6a6655,iron=0x34363d
function pipe(points,radius,color,group=s){
return obj(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a))),20,radius,8,false),color,0,0,0,group)}
function drum(x,y,z,r,h,c,axis='z',group=bot){
let m=cyl(x,y,z,r,h,c,group);m.rotation[axis==='z'?'x':'z']=PI/2;return m}
function dome(x,y,z,w,h,d,c){return box(x,y,z,w,h,d,c,bot,new T.SphereGeometry(1,32,20))}
const lamps=new T.MeshBasicMaterial({color:0xffe6b2});const brass=new T.MeshStandardMaterial({color:0x867653,metalness:.28,roughness:.48})
box(0,.52,-.04,1.22,.47,1.61,brass,bot)
box(0,.79,-.25,1.07,.23,.96,0x585947,bot)
for(let k=0;k<11;k++)box(0,.917,-.67+k*.073,.86,.036,.032,iron,bot)
box(0,.67,.49,1.2,.26,.56,brass,bot).rotation.x=.26
cyl(-.2,.99,-.14,.135,.32,iron,bot)
box(-.2,1.215,-.04,.47,.29,.57,0x44483e,bot)
drum(-.2,1.2,.268,.127,.1,iron);drum(-.2,1.2,.33,.093,.03,0x18283a)
drum(-.223,1.228,.35,.027,.02,0xc0e2e4)
box(-.2,1.377,0,.54,.04,.68,brass,bot)
for(let k=0;k<8;k++)drum(-.51+k*.145,.61,.794,.018,.02,0xaca599)
for(let i of [-1,1]){
box(i*.69,.687,0,.42,.072,1.91,brass,bot)
box(i*.69,.735,.68,.38,.034,.077,0xd18c35,bot)
drum(i*.44,.651,.8,.087,.1,iron);drum(i*.44,.651,.858,.061,.022,lamps)
}
const rollers=[],links=[]
for(let i of [-1,1]){
let x=i*.67
for(let j of [-1,1])drum(x,.313,j*.68,.29,.34,iron,'x')
box(x,.315,0,.34,.58,1.36,iron,bot)
for(let j=0;j<5;j++){
let z=j*.34-.68,a=j===0||j===4?.232:.156
drum(i*.852,.30,z,a,.044,0x948370,'x')
drum(i*.883,.30,z,a*.74,.035,iron,'x')
drum(i*.91,.30,z,a*.38,.044,ochre,'x')
rollers.push(box(i*.94,.30,z,.018,.034,a*.65,0xe3bd79,bot))}
for(let k=0;k<36;k++){
let u=k/18*(1.36+Math.PI*.30),sign=u<2.302?1:-1;u%=1.36+Math.PI*.30
let a=Math.max(0,u-1.36)/.3
links.push([box(x,.32+sign*.30*cos(a),sign*(u<1.36?u-.68:.68+.30*sin(a)),.374,.041,.067,0x48464a,bot),k])}
for(let j=0;j<3;j++)drum(i*.48,.71,-.37+j*.2,.069,.17,iron,'x')
pipe([[i*.39,.79,-.56],[i*.58,.97,-.21],[i*.57,.91,.35],[i*.41,.69,.78]],.035,iron,bot)
pipe([[i*.42,.4,.51],[i*.45,.45,.92],[i*.62,.26,1.22]],.069,0x76604a,bot)
}
for(let j=0;j<6;j++)box(0,.38+j*.032,.774,.49,.019,.04,iron,bot)
for(let j=0;j<12;j++){let a=(j-5.5)*.084
box(0,.33+.63*sin(a),1.81-.63*cos(a),1.94,.063,.065,j===0||j===11?iron:brass,bot).rotation.x=a}
for(let j=-5;j<=5;j++)drum(j*.169,.12,1.282,.019,.06,iron)
pipe([[-.31,1.19,-.25],[-.37,1.62,-.3],[-.48,1.96,-.48]],.014,iron,bot)
dome(-.48,1.96,-.48,.045,.045,.045,0xca4826)
// Roof service runs, cross-braced gantries and distant stacks
for(let i of [-1,1]){
for(let j=0;j<3;j++)pipe([[i*(2.62+.14*j),.16,-16],[i*(2.62+.14*j),.16,-5],[i*(2.62+.14*j),.16,2],[i*2.7,.1,3.8]],.061,j===1?0x885036:0x626671)
for(let j=0;j<7;j++){
let x=i*(4+rand()*12),z=-13-rand()*12,h=5+rand()*9
cyl(x,h/2,z,.24,h,0x545e69);for(let n=0;n<3;n++)cyl(x,h-n*.6,z,.26,.23,0xba6849)
}
for(let j=0;j<12;j++){
let x=i*2.5,z=-12+j*1.35
box(x,.16,z,.08,.32,.11,iron)
box(i*2.77,.27,z,.65,.06,.08,iron)
}}
for(let j=0;j<7;j++){
let y=2.5*j+1
cyl(-2.2,y,-12,1.16,.087,iron,s)
for(let k=0;k<12;k++)cyl(-2.2+1.12*cos(k*PI/6),y+.21,-12+1.12*sin(k*PI/6),.022,.42,iron,s)
obj(new T.TorusGeometry(1.12,.025,5,36),iron,-2.2,y+.43,-12).rotation.x=PI/2
}
for(let j=0;j<110;j++){
let x=(rand()-.5)*5,z=rand()*15-10
if(Math.abs(x)<.84||z< -1.6)continue
let a=.03+rand()*.067
box(x,.03,z,a,.04,a*2,0x4a4543,s,stone).rotation.y=rand()*6}
box(0,-.32,6.041,6,.61,.079,0x39383a)
box(0,-2.40,5.975,6,3.8,.05,0x1e1b21)
const voidMat=new T.MeshBasicMaterial({color:0x100f16,fog:false,side:T.DoubleSide})
box(0,-10,9,12,.2,12,voidMat)
for(let i of [-1,1]){box(i*3.13,-5.2,9,.2,10,7,voidMat);box(0,-5.36,9+i*3.12,6.4,10,.2,voidMat)}
for(let j=0;j<20;j++){
let x=j*1.6-15,h=2+rand()*5,z=17+rand()*9
box(x,h/2,z,1.68,h,3,gravel[1])
box(x,h+.049,z,1.737,.113,3.17,0x4c5560)
for(let d of [-.59,0,.59])box(x+d,h-1.18,z-1.59,.05,2.23,.09,0x858484)
let ductHeight=.23+.17*cos(j*2.7)
if(j%3){box(x,h+ductHeight,z,1.1,ductHeight*2,1.76,0x647178);box(x,h+ductHeight*2+.05,z,1.21,.1,1.81,0x42454a)}
if(j%4===0)pipe([[x-.55,h,z-1],[x-.55,h+1.03,z-1],[x-.34,h+1.29,z-1],[x+1.76,h+1.29,z-1]],.091,0x525a60)
for(let k=0;k<4;k++)box(x,h-.41-k*.46,z-1.54,1.45,.23,.09,0x31343b)
if(j%4===0)cyl(x,h,z,.19,7,0x724d40)}
for(let i of [-1,1]){
for(let j=0;j<5;j++)box(i*(3.52+rand()),1.2,8+rand()*6,.22,4+rand()*3,.21,iron).rotation.z=i*(rand()-.5)
pipe([[i*3,.1,5.4],[i*3.2,2,7.3],[i*3.4,2.1,10]],.14,0x565960)
}
box(0,-2.16,12,6,4,.3,gravel[2])
for(let j of [-1,1]){
box(j*3,-2,9,.24,4,6,0x28232b)
for(let k=0;k<8;k++)box(j*2.9,-k*.42,9,.34,.12,6,0x473535)

}
for(let k=0;k<29;k++){
let x=rand()*5.8-2.9,y=-.13-rand()*.55,z=6.26+rand()*.41
pipe([[x,y,5.9],[x+.03,y,6.16],[x-.04,y-.03,z],[x+.09,y-rand()*.53,z+.17]],.014+rand()*.014,0x505054)
box(x,-.29,6,.22,.21,.23,gravel[1],s,chunks[k%13])}
for(let k=0;k<7;k++)box(k%2?-2.65:2.65,-1.7-k*1.36,8,.13,.19,4,iron).rotation.x=.22*k-.65
function view(x,y,z,a,b,c){cam.position.set(x,y,z);cam.lookAt(a,b,c)}
const cuts=[
[0,'Why give you a shovel'],[1.14,'and just forty seconds?'],[3,'Well, they tried a robot first.'],[5.34,'It drove straight into the hole'],[6.85,'it was supposed to fill.'],[8.45,'So now you’re the robot.'],
[10.55,'Chernobyl, 1986.'],[12.95,'The explosion blew chunks'],[14.18,'of radioactive graphite'],[15.8,'onto the roof next door.'],[17.58,'The radiation knocked out'],[18.95,'the robots’ electronics.'],[20.62,'On your part of the roof,'],[21.98,'your crew gets forty seconds.'],
[24.09,'So you strap sheets of lead'],[25.72,'over your uniform.'],[27.23,'The door swings open.'],[28.6,'You run.'],[29.52,'See that black chunk'],[30.52,'by your boot?'],[31.36,'Get it on the shovel.'],[32.45,'Now turn and heave it'],[33.91,'back into the wrecked reactor.'],[35.6,'You reach for another one.'],[36.98,'That’s the siren.'],[38,'Run!'],
[38.82,'You barely make it'],[39.58,'through the door'],[40.31,'before the next man'],[41.28,'runs past you.'],[42.22,'Then another.'],[43.04,'Then another.'],
[44.32,'Photographer Igor Kostin'],[45.86,'was up there too.'],[47,'He said the men got'],[47.87,'a certificate'],[48.83,'and a hundred rubles each.'],[50.38,'And who got the credit,'],[51.58,'according to Kostin?'],[52.73,'The robots.'],[53.79,'Comment HISTORY'],[54.64,'and I’ll send you'],[55.43,'the Histora link.'],[56.8,'']]
let jRole=0,crew=false,stationary=false
const debris=obj(chunks[3],gravel[0],0,0,0)
const hall=new T.Group(),leaf=new T.Group(),tool=new T.Group(),beacon=new T.Group(),watch=new T.Group(),prize=new T.Group()
s.add(hall,tool,beacon,watch,prize);hall.add(leaf)
let pale=grain('#b3b0a1'),green=grain('#426765'),steel=new T.MeshStandardMaterial({color:0x9ca6ad,metalness:.27,roughness:.43})
for(let i of [-1,1]){
box(i*2.35,1.98,-4.95,1.62,4,.28,pale,hall)
box(i*2.35,.76,-5.11,1.62,1.52,.07,green,hall)
box(i*1.54,1.82,-5.1,.14,3.64,.35,iron,hall)
box(i*2.02,2,-9,.19,4,7.88,pale,hall)
box(i*1.91,.78,-9,.08,1.56,7.88,green,hall)
box(i*1.85,.13,-9,.08,.23,7.88,iron,hall)
for(let k=0;k<3;k++)pipe([[i*(1.71-.15*k),3.7,-12],[i*(1.71-.15*k),3.7,-6.1],[i*1.78,3.4-k*.14,-5.47],[i*1.78,.11,-5.47]],.053,k===0?0x864432:steel,hall)
for(let k=0;k<9;k++)box(i*1.46,.032,-5.31-k*.48,.096,.016,.39,0xd3a138,hall)}
box(0,3.89,-9,4,.12,8,green,hall)
box(0,3.64,-5,3.26,.36,.38,iron,hall)
box(0,.01,-9,4,.023,7.95,grain('#484d53'),hall)
for(let k=0;k<3;k++){
box(0,3.75,-6.4-k*2,.7,.14,1.56,iron,hall)
box(0,3.67,-6.4-k*2,.56,.05,1.44,new T.MeshBasicMaterial({color:0xfff0cc}),hall)}
leaf.position.set(-1.48,0,-4.93)
const paintSteel=canvas(768,896);g=paintSteel.getContext('2d')
let steelGrad=g.createLinearGradient(0,0,768,194)
;['#4b5964','#85949a','#6a7c84','#a7b0b0','#596a72'].forEach((col,k)=>steelGrad.addColorStop(k/4,col))
rect(steelGrad,0,0,768,896)
for(let k=0;k<11000;k++)rect(k%2?'#ffffff0d':'#15192412',rand()*768,rand()*896,rand()*94,.65)
for(let k=0;k<680;k++)rect('#4136344a',rand()*768,895-rand()**3*168,rand()*7,rand()*3)
let brushed=new T.CanvasTexture(paintSteel);brushed.colorSpace=T.SRGBColorSpace
const skin=new T.MeshStandardMaterial({map:brushed,metalness:.27,roughness:.43})
const rim=new T.MeshStandardMaterial({color:0x445661,metalness:.34,roughness:.45})
const chrome=new T.MeshStandardMaterial({color:0xc2cbce,metalness:.42,roughness:.34})
box(1.48,1.74,0,2.96,3.43,.17,skin,leaf)
for(let dir of [-1,1]){
for(let x of [.087,2.873])box(x,1.74,dir*.102,.148,3.415,.056,rim,leaf)
for(let y of [.12,3.35])box(1.48,y,dir*.102,2.68,.145,.056,rim,leaf)
for(let y of [.82,2.44]){
let mid=1.48,ht=y<1?1.06:1.43
box(mid,y,dir*.1,2.29,ht,.036,rim,leaf)
box(mid,y,dir*.122,2.20,ht-.09,.02,skin,leaf)
box(mid,y+ht/2,dir*.13,2.27,.022,.028,steel,leaf)
for(let i of [-1,1])box(mid+i*1.14,y,dir*.13,.023,ht,.028,steel,leaf)}
for(let x of [.09,2.87])for(let n=0;n<10;n++)drum(x,.21+.334*n,dir*.14,.024,.027,chrome,'z',leaf)
box(1.48,.21,.139*dir,2.65,.21,.031,steel,leaf)
}
for(let y of [.41,1.69,3.02]){
box(.168,y,-.149,.38,.16,.07,rim,leaf)
cyl(0,y,-.142,.079,.35,chrome,leaf)
for(let k of [-1,1])cyl(0,y+k*.166,-.142,.088,.044,iron,leaf)}
box(2.57,1.537,-.122,.224,.348,.099,rim,leaf)
drum(2.57,1.57,-.2,.09,.121,chrome,'z',leaf)
const handle=new T.Group();leaf.add(handle);handle.position.set(2.57,1.57,-.257)
drum(-.248,0,0,.048,.502,chrome,'x',handle)
drum(-.258,0,0,.054,.352,iron,'x',handle)
for(let k of [0,-.496])box(k,0,0,.05,.05,.05,chrome,handle,new T.SphereGeometry(1,16,12))
box(1.48,2.45,-.151,1.02,.52,.039,iron,leaf)
for(let x of [1.01,1.95])for(let y of [2.242,2.66])drum(x,y,-.183,.017,.024,chrome,'z',leaf)
for(let n=0;n<7;n++)box(.48+n*.31,1.528,-.097,.215,.05,.012,0xc89032,leaf)
function decal(text,w,h,parent,x,y,z,fg='#ede5cb',bg='#253034'){
let a=canvas(768,256);g=a.getContext('2d');rect(bg,0,0,768,256);g.fillStyle=fg;g.textAlign='center';g.font='bold 164px Arial';g.fillText(text,384,183,720)
let m=new T.CanvasTexture(a);m.colorSpace=T.SRGBColorSpace
return obj(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:m}),x,y,z,parent)}
decal('03',.68,.44,leaf,1.48,2.45,-.174).rotation.y=PI
decal('07',.33,.16,bot,.11,.665,.809)
const hero2=boy.clone(),backArt=canvas(1200,1440),backTex=new T.CanvasTexture(backArt)
backTex.colorSpace=T.SRGBColorSpace;hero2.material=boy.material.clone();hero2.material.map=backTex;s.add(hero2)
let secondShade=shadow.clone();s.add(secondShade)
const lamp=new T.PointLight(0xffcca1,13,6);lamp.position.set(.5,2.9,-6.55);hall.add(lamp)
// Local +Z points toward the lip of the shovel
const blade=new T.BufferGeometry(),verts=[],idx=[]
for(let v=0;v<=10;v++)for(let u=0;u<=16;u++){
let x=u/8-1,q=v/10
verts.push(.39*x*(.86+.14*q),.136*x*x*(1-.82*q)+.038*(1-q),.84*q-.071*x*x*q)
let a=v*17+u;if(u*v)idx.push(a-18,a-1,a,a-18,a,a-17)}
blade.setAttribute('position',new T.Float32BufferAttribute(verts,3));blade.setIndex(idx);blade.computeVertexNormals();steel.side=T.DoubleSide
obj(blade,steel,0,0,0,tool)
for(let i of [-1,1])pipe([[i*.336,.16,0],[i*.362,.10,.41],[i*.39,.024,.77]],.015,iron,tool)
pipe([[0,.067,.37],[0,.105,0],[0,.17,-.37]],.057,iron,tool)
pipe([[0,.15,-.27],[0,.27,-.99],[0,.42,-1.92]],.049,0x915837,tool)
for(let i of [-1,1])pipe([[0,.4,-1.86],[i*.13,.43,-2],[i*.13,.46,-2.14]],.025,iron,tool)
box(0,.46,-2.14,.32,.067,.063,0x554036,tool)
for(let d of [.63,1.52]){
box(0,.12+d*.16,-d,.126,.112,.176,0x443b32,tool,new T.SphereGeometry(1,20,16))
for(let k=0;k<4;k++)drum(.012,.19+d*.16,-d+.059*k-.092,.038,.19,0x675542,'x',tool)
pipe([[.07,.15+d*.16,-d],[d<1?-.3:.34,.17,-d-.21],[d<1?-.65:.64,.02,-d-.52]],.105,0x535846,tool)}
const red=new T.MeshStandardMaterial({color:0xca3015,emissive:0xff3305})
cyl(0,0,0,.37,.11,iron,beacon);cyl(0,.31,0,.264,.51,red,beacon)
box(0,.56,0,.266,.21,.266,red,beacon,new T.SphereGeometry(1,24,16))
for(let i=0;i<8;i++)pipe([[.31*cos(i*.785),.04,.31*sin(i*.785)],[.31*cos(i*.785),.6,.31*sin(i*.785)],[.23*cos(i*.785),.75,.23*sin(i*.785)],[0,.8,0]],.013,iron,beacon)
for(let h of [.22,.52])obj(new T.TorusGeometry(.31,.016,8,32),iron,0,h,0,beacon).rotation.x=PI/2
beacon.position.set(1.61,2.62,-4.69);box(0,-.1,-.16,.85,.1,.79,iron,beacon)
const flash=new T.PointLight(0xff511b,4,4);flash.position.set(0,.55,.41);beacon.add(flash)
// Engraved stopwatch
let dial=canvas(1024,1024);g=dial.getContext('2d');rect('#efead8',0,0,1024,1024);at(512,512)
for(let i=0;i<300;i++){let a=i*PI/150,w=i%25?i%5?2:4:8,r=i%25?i%5?452:438:415
l(i>=200?'#ab422b':'#292e38',w,sin(a)*r,-cos(a)*r,sin(a)*473,-cos(a)*473)
if(i%25===0){g.font='bold 57px Georgia';g.textAlign='center';g.fillStyle=i===200?'#b04321':K;g.fillText(i/5||60,362*sin(a),-362*cos(a)+20)}}
g.fillStyle='#414046';g.font='bold 44px Georgia';g.textAlign='center';g.fillText('SECONDS',0,-171)
for(let a=0;a<60;a++){let b=a*PI/30;l(K,2,80*sin(b),176-80*cos(b),91*sin(b),176-91*cos(b))}
l(K,6,0,176,49,133);end()
let dtm=new T.CanvasTexture(dial);dtm.colorSpace=T.SRGBColorSpace
drum(0,0,0,.72,.23,steel,'z',watch)
obj(new T.CircleGeometry(.659,96),new T.MeshBasicMaterial({map:dtm}),0,0,.124,watch)
obj(new T.TorusGeometry(.675,.043,12,80),steel,0,0,.121,watch)
cyl(0,.8,0,.076,.25,iron,watch);cyl(0,.932,0,.108,.088,steel,watch)
obj(new T.TorusGeometry(.194,.026,10,40),steel,0,.89,-.04,watch)
const hand=new T.Group();watch.add(hand)
box(0,.232,.145,.013,.674,.012,0xb02c17,hand)
drum(0,0,.165,.041,.046,iron,'z',watch)
watch.position.set(0,1.57,1)
const gold=new T.MeshStandardMaterial({color:0xeab551,roughness:.27,metalness:.37})
for(let a of [-1,1]){
let group=new T.Group();prize.add(group);group.position.set(a*1.09,.68,2.44)
for(let i of [-1,1]){
let strap=box(i*.19,.48,-.17,.155,.86,.036,0x8e2220,group);strap.rotation.z=-i*.5;strap.rotation.x=-.48
let trim=box(i*.235,.48,-.147,.018,.86,.033,gold,group);trim.rotation.copy(strap.rotation)}
drum(0,0,0,.316,.057,gold,'z',group)
obj(new T.TorusGeometry(.282,.016,8,58),gold,0,0,.037,group)
let star=new T.Shape()
for(let k=0;k<10;k++){let a=k*PI/5,r=k%2?.103:.227;star[k?'lineTo':'moveTo'](r*sin(a),r*cos(a))}
obj(new T.ExtrudeGeometry(star,{depth:.027,bevelSize:.011,bevelThickness:.012,bevelSegments:2}),0xab3421,0,0,.042,group)
for(let k=0;k<30;k++)drum(.25*sin(k*PI/15),.25*cos(k*PI/15),.036,.009,.012,gold,'z',group)
}
const extra=debris.clone();s.add(extra)
let dust=Array.from({length:37},(_,n)=>box(0,0,0,.026+rand()*.05,.03,.063,gravel[n%4],s,chunks[n%13]))
const bounce=new T.PointLight(0xffbf89,0,5);s.add(bounce)
const smudge=shadow.clone();s.add(smudge)
const secondBotShadow=shadow.clone();s.add(secondBotShadow)

const copy=bot.clone();s.add(copy)
// The camera turns back into the corridor. Each new gap propagates down the line.
const fileLine=new T.Group();s.add(fileLine)
const fellows=Array.from({length:7},(_,i)=>{
 const surface=canvas(1200,1440),m=new T.CanvasTexture(surface);m.colorSpace=T.SRGBColorSpace
 const unit=boy.clone();unit.material=boy.material.clone();unit.material.map=m
 let foot=shadow.clone();fileLine.add(unit,foot)
 return {surface,m,unit,foot}
})
const interior=new T.Group();s.add(interior)
for(let i of [-1,1]){
 box(i*2,2,-16,.18,4,6.3,green,interior)
 box(i*1.88,1.51,-12,.07,.07,12,steel,interior)
 for(let k=0;k<6;k++){
 let z=-6-k*1.92
 box(1.795*i,2.44,z,.12,.42,.29,iron,interior)
 box(1.725*i,2.44,z,.051,.32,.19,new T.MeshBasicMaterial({color:0xf9dda2}),interior)
 pipe([[1.84*i,2.44,z],[1.84*i,3.21,z],[1.72*i,3.47,z-.2]],.025,0x353942,interior)
 }}
box(0,.01,-15.99,4,.023,6.06,green,interior)
box(0,2,-18.96,4,4,.16,green,interior)
box(0,3.9,-16,4,.2,6.4,iron,interior)
for(let k=0;k<6;k++){
 box(0,3.69,-6.2-k*1.98,3.82,.095,.086,iron,interior)
 box(0,3.6,-6.2-k*1.98,1.19,.058,.141,new T.MeshBasicMaterial({color:0xffe6bc}),interior)
}
function march(time){
 const saved=art;crew=true;rear=false
 const u=time-42.22
 for(let i=0;i<fellows.length;i++){
  const {unit,foot,m,surface}=fellows[i]
  let age=u-.82*i,delay=i*.066,step=Math.max(0,Math.min(1,(u-delay)*1.76)),step2=Math.max(0,Math.min(1,(u-delay-.82)*1.76))
  let advance=(step*step*(3-2*step)+step2*step2*(3-2*step2))
  let z=-6.63-i*1.67+1.67*advance+Math.max(0,age-.12)*2.62
  let x=-.59+i*.163+.1*sin(2*i+u)+.04*Math.max(0,age)
  unit.visible=foot.visible=z< -1.42
  if(!unit.visible)continue
  art=surface;identity=i;jRole=i%4;stationary=false
  pace=.17+.83*Math.max(0,Math.min(1,(age+.21)*2.7),sin(PI*step)*.54,sin(PI*step2)*.54)
  t=time+.17*i
  actor(false,28+(i%4),step)
  m.needsUpdate=true
  let scale=[.89,.83,.94,.86,.87,.93,.84][i]
  unit.scale.set(scale*(1+.064*cos(i*3)),scale,1);unit.position.set(x,1.572*scale+.02,z)
  foot.position.set(x,.039,z);foot.scale.set(.94,.94,1)
  unit.material.color.setScalar(.91-i*.056)
 }
 art=saved;identity=-1;pace=1;t=time;crew=false
}
const negative=canvas(1080,1920)
function countdown(seconds,progress,x,y,size,alarm=false){
 at(x,y,size)
 const tone=alarm?'#ff643c':'#ffa33e'
 g.shadowColor='#080c18a8';g.shadowBlur=17;g.shadowOffsetY=6
 o('#171d28ed',0,0,124,124,4,'#eadebf')
 g.shadowBlur=0;g.shadowOffsetY=0
 for(let i=0;i<60;i++){
  let a=PI*i/30,r=i%5?103:96
  l(i/60<progress?tone:'#57616b',i%5?4:7,r*sin(a),-r*cos(a),113*sin(a),-113*cos(a))}
 g.fillStyle=alarm?tone:'#fff9e7';g.font='900 102px Arial';g.textAlign='center'
 g.fillText(String(seconds).padStart(2,'0'),0,22)
 g.font='bold 26px Arial';g.fillStyle=tone;g.fillText('SECONDS',0,62)
 end()
}
function photograph(time){
 let shutter=45.8666667,dt=time-shutter
 if(dt<0){
 rect('#091b3026',0,0,1080,1920)
 for(let x of [100,958])for(let y of [376,1292])l('#faf6ea',7,x+(x<500?108:-108),y,x,y,x,y+(y<600?108:-108))
 o(null,531,844,82,82,3,'#fff6dd9e')
 l('#fff2d6',4,495,844,568,844);l('#fff2d6',4,531,808,531,879)
 return
 }
 const a=negative.getContext('2d')
 a.filter='grayscale(100%) contrast(115%) sepia(15%)'
 a.drawImage(out,0,0);a.filter='none'
 rect(grad(0,1920,'#262732','#544943','#191821'),0,0,1080,1920)
 for(let i=0;i<2;i++){
  at(540,844,1,i===0?.146:-.202)
  rect(i===0?'#ab9e85':'#d2c4ac',-498,-501,996,1098)
  rect('#262326',-478,-477,956,1002);end()
 }
 const k=Math.min(1,dt*4.2),e=k*k*(3-2*k)
 at(540,844,1-.118*e,-.045*e)
 rect('#eee6ce',-548,-569,1096,1166)
 g.drawImage(negative,20,278,1040,1110,-520,-543,1040,1110)
 end()
 if(dt<.13)rect('rgba(255,249,228,'+(.82*(1-dt/.13))+')',0,0,1080,1920)
}

const furnace=new T.Group();s.add(furnace)
const coal=new T.MeshStandardMaterial({color:0x50201e,emissive:0x671a09})
for(let n=0;n<65;n++){
 let x=2.65*sin(n*71),z=7+1.6*cos(n*9),y=-2.2-1.6*Math.abs(sin(n))
 let m=box(x,y,z,.22+(n%4)*.17,.23,.55,n%6?gravel[n%4]:coal,furnace)
 m.rotation.set(n*.31,n*2,n*.6)
}
for(let n=0;n<14;n++){
 let x=1.42*(n%2?1:-1),z=6+n*.19
 pipe([[x,-2,z],[x*.86,-.58,z],[x*.63,-.44-.34*sin(n),z+.21]],.036,0x854632,furnace)
}
const coreLight=new T.PointLight(0xff501b,24,7);coreLight.position.set(.1,-.77,7);furnace.add(coreLight)
const edgeLight=new T.DirectionalLight(0xff975e,1.45);edgeLight.position.set(4,3,-4);s.add(edgeLight)
boy.material.fog=false
boy.material.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n float rim=1.-texture2D(map,vMapUv+vec2(.004,.003)).a; diffuseColor.rgb+=vec3(.78,.28,.09)*rim;')
}

const rim5=new T.PointLight(0xffaf69,1.8,2.4);s.add(rim5)
for(let i=0;i<18;i++){
 let x=-2.9+i*.34,h=.15+.66*Math.abs(sin(i*27))
 box(x,-1.28,11.67,.31,2.42,.23,gravel[i%4],furnace)
 box(x,-.35-h,11.5,.27,.12,.19,iron,furnace)
 if(i%3===0)pipe([[x,-2,11.39],[x,-h,11.39],[x+.23,-h*.64,11.13]],.07,0x775044,furnace)
}
for(let n=0;n<100;n++){
 let x=2.7*sin(n*14),z=8.95+2.35*sin(n*18.72),w=.1+.39*Math.abs(sin(n*15))
 let stone5=obj(chunks[n%3],n%7?gravel[n%4]:coal,x,-3.3+sin(n)*.91,z,furnace)
 stone5.scale.set(w,w*.72,w*1.41);stone5.rotation.set(n,2*n,4*n)
}
let gas=canvas(256,256),gc=gas.getContext('2d')
let smokeSeed=432
for(let d=0;d<6;d++){
 let n=5<<d,b=canvas(n,n),bc=b.getContext('2d')
 for(let x=0;x<n;x++)for(let y=0;y<n;y++){
 smokeSeed=smokeSeed*16807%2147483647
 bc.fillStyle='rgba(255,255,255,'+Math.pow(smokeSeed/2147483647,3)+')';bc.fillRect(x,y,1,1)
 }
 gc.globalAlpha=.78*Math.pow(.61,d);gc.drawImage(b,0,0,256,256)
}
gc.globalAlpha=1;gc.globalCompositeOperation='destination-in'
let fade5=gc.createRadialGradient(128,128,4,128,128,128)
fade5.addColorStop(0,'white');fade5.addColorStop(1,'transparent');gc.fillStyle=fade5;gc.fillRect(0,0,256,256)
const gasMap=new T.CanvasTexture(gas)
const plumes=Array.from({length:27},(_,i)=>{
 const m=new T.Sprite(new T.SpriteMaterial({map:gasMap,transparent:true,opacity:.35,color:i%3?0xa9a4a8:0xff9f65,depthWrite:false}))
 s.add(m);return m
})
const darkRock=gravel[0].clone()
darkRock.color.setHex(0x827d8d)
darkRock.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>', 'float edge5=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.); outgoingLight+=vec3(.115,.039,.018)*edge5*edge5;\n#include <opaque_fragment>')
}
function effects5(time,j,f){
 debris.material=j===22||j===21||j===20?darkRock:gravel[0]
 rim5.visible=debris.visible&&j!==23
 rim5.position.copy(debris.position);rim5.position.x-=.33;rim5.position.y+=.21;rim5.position.z+=j>=20?.36:-.36
 rim5.intensity=j===22?1.27:.66
 plumes.forEach((m,k)=>{
 let a=(time*.24+k*.618)%1,near=k<16
 m.visible=near?furnace.visible:!hall.visible
 m.position.set(near?1.7*sin(k*29)+a*.8:-3+7*sin(k*13)+3*a,near?-1.31+4*a:1+5*a,near?7.4+1.66*cos(k*17):-9+2*cos(k))
 m.scale.setScalar((near?1.5:5)*(1+a));m.material.rotation=k+a*.84
 m.material.opacity=(near?.39:.35)*sin(PI*a)
 })
 if(j===22)view(.89-.64*f,2.91-.63*f,3.03+3.46*f,0,1.05+2.87*f-10.6*f*f,5.01+4*f)
}
function draw(frame){
const time=frame/30,j=cuts.findIndex(c=>c[0]>time)-1,dt=time-cuts[j][0],f=dt/(cuts[j+1][0]-cuts[j][0]),e=f*f*(3-2*f)
identity=-1;pace=1;rear=j===17||j===16;t=time;jRole=j-28;crew=j>=28&&j<=31;stationary=[5,14,15,18,19,32,33,34,37,38,40,41,42].includes(j)
let robot=[2,3,4,10,11,39].includes(j),pov=[20,21,23].includes(j),close=[5,37,38,40,41,42].includes(j)
lamps.color.setHex(0xffe6b2);bot.visible=robot;copy.visible=j===39;bot.rotation.set(0,0,0)
boy.visible=!robot&&!pov&&![6,7,8,9,12,13,16,22,24,32,33,35,36].includes(j)
shadow.visible=boy.visible||robot
if(boy.visible){actor(close,j,f);tex.needsUpdate=true}
let z=boy.position.z=3*(dt%3)-6
boy.position.x=shadow.position.x=0;shadow.scale.set(1,1,1);shadow.position.z=z
debris.visible=[7,8,9,18,19,20,22,23].includes(j)
if(j===20&&f>.55)debris.visible=false;debris.position.set(.32,.13,1);debris.scale.set(.2,.15,.25);debris.rotation.set(.1,.3,0)
if(j===0)view(.13-.18*t,.21+.06*t,z+2.73-.09*t,.24,.31,z)
else if(j===1){z=boy.position.z=shadow.position.z=3*t-6;view(-.53+.47*dt,1.09+.25*dt,z+5.52-.31*dt,0,1.75,z)}
else if(robot){
let h=(time-3)/3.85;rollers.forEach(m=>m.rotation.x=h*11)
bot.position.set(0,.01,2.4+3.45*h);shadow.position.z=bot.position.z;shadow.scale.set(1.7,2,1)
if(j===2)view(2.6-.82*h,2.84+.3*h,bot.position.z+4.95,0,.37,bot.position.z+.45)
if(j===3)view(-1.6+f,1.5+f,bot.position.z+4.7,0,.32,bot.position.z+.48)
if(j===4){let a=f*1.6;bot.position.set(0,-8.6*a*a,5.85+2.12*a);bot.rotation.x=a*3.1;bot.rotation.z=-.42*a;shadow.visible=false;view(1.38-.6*e,4.4-.88*e,9.78,0,-2.62*e,6.65+.65*e)}
if(j===10||j===11){
let stop=E(18.9,19.32);bot.position.set(0,.01,.28+Math.min(1,(time-17.58)*.72));shadow.position.z=bot.position.z
bot.rotation.y=(.08+.18*stop)*sin(dt*9)*(1-stop)
lamps.color.setHex(time>19.38||time>18.91&&time<19.1?0x23252a:0xffe6b2)
if(j===10)view(1.68-f,1.45,4.96,0,.89,bot.position.z)
else view(-.56+.26*f,1.16,4.14-.31*f,0,.77,1.38)
}
if(j===39){bot.position.set(-1.12,.04,1);copy.position.set(1.12,.04,1);shadow.visible=false;view(.4-f,1.3,11.4-f,0,.98,1)}
}else if(j===12)view(-1.5+f,4.2,5,0,.2,-4);else if(j===6)view(6-4*f,8-3*f,16-4*f,0,j===6?4:1,-6)
else if(j>=7&&j<=9){
const a=Math.min(1,(time-12.95)/3.43),b=Math.max(0,time-16.38)
let y=.14+5.25*4*a*(1-a)+.42*Math.abs(sin(b*9))*Math.exp(-b*4)
debris.position.set(.32,y,8-7*a-.37*(1-Math.exp(-b*5)));debris.rotation.x=10*a+.64*(1-Math.exp(-b*5))
if(j===7)view(2.38,4.1,11.62,0,y+.04,6)
else if(j===8)view(-1.07,y+.6,debris.position.z+2.32,0,y,debris.position.z)
else view(.18,.37+Math.max(0,y-.39)*.42,3.51-.68*f,.29,.27+Math.max(0,y-.3),debris.position.z)
}
else if(j===13||j===16||j===24)view(.2,1.68,-7+3*f,0,1,5)
else if(crew){let h=j===28?f*.48:j===29?.48+f*.52:f;let d=[1,-1,1,-1][jRole];boy.position.x=shadow.position.x=d*(h*h*1.65-.25);view(-d*.64,1.27+.26*d,z+5.4-2.85*h,0,1.45,z)}else if(j===18||j===19){boy.position.z=shadow.position.z=.42;view(j===18?.83:-.12,.4+f*.23,3.2-.34*f,.21,.33,1)}
else if(j===22){debris.position.set(0,1.3+sin(f*PI)*.5-4*f*f,5.6+3*f);debris.rotation.x=8*f;view(1,2.3,4.6,0,debris.position.y,7+f)}
else if(pov){if(j===21)view(.1,1.67,5.1,0,.05,8.2);else view(.2,1.4,2.25,.25,.07,1)}
else if(stationary){boy.position.z=shadow.position.z=1;let y=j===14||j===15?1.14:j>=40?1.58:1.88;view(.32*sin(time*1.5),y, j===14?2.82:j===15?3.5:j===38?3.89:j>=40?6.1-(time-53.79)*.18:4.7-.35*f,0,y,1)}
else {let x=.42*sin(j*3.8);view(x+.25*f,1+.28*cos(j),z+(j===25?3.87:j===27?3.95:4.92)-.47*f,0,1.36,z)}
for(let [m,k] of links){
let u=(k/18*(1.36+Math.PI*.30)+(j>=2&&j<=4?(time-3)*.89:0))%(2.72+PI*.60),sign=u<2.302?1:-1;u%=1.36+Math.PI*.30
let a=Math.max(0,u-1.36)/.3;m.position.y=.32+sign*.3*cos(a);m.position.z=sign*(u<1.36?u-.68:.68+.3*sin(a));m.rotation.x=a}
dust.forEach((m,k)=>{m.visible=j===4||j===22||j===9&&time>16.38;if(j===9&&m.visible){let b=time-16.38;m.scale.setScalar(.012+.021*(k%5)/5);m.position.set(.32+(.14+b)*sin(k*27)*1.3,Math.max(.02,.08+b*(1.9+cos(k))-5*b*b),1+(.09+b)*cos(k*8)*1.34);m.rotation.x=b*k}else if(m.visible){let a=Math.max(0,f-.016*k);m.position.set(sin(k*272)*(.42+a),.02+a*(1+sin(k*37))-16*a*a,6.12+a*(1.64+cos(k)));m.rotation.x=a*k}})
bounce.intensity=j===22?11:j===39?6:0;bounce.position.set(1.6,j===22?-.2:2, j===22?7:4)
smudge.visible=j>=18&&j<=20||j===9;smudge.position.set(.32,.008,j===9?debris.position.z:3.54);smudge.scale.set(.36,.6,1)
if(j===20)smudge.visible=f<.6
secondBotShadow.visible=j===39
hall.visible=j===16||j===17||j>=24&&j<=31
tool.visible=j>=20&&j<=23;watch.visible=j===13;prize.visible=j===39
hero2.visible=secondShade.visible=j>=28&&j<=29
beacon.visible=hall.visible;red.emissiveIntensity=j>=24?1.06+.75*sin(time*9):.12;flash.intensity=j>=24?4+3.4*sin(time*9):0
handle.rotation.z=j===16?.39*sin(PI*Math.min(1,f*2.7)):0;leaf.rotation.y=-1.71*(j===16?E(27.4,28.49):1)
boy.rotation.y=0;boy.scale.setScalar(1)
extra.visible=j>=18&&j<=23;extra.position.set(-.7,.125,4.19);extra.scale.set(.18,.15,.25)
if(j===13){watch.rotation.set(.16-.23*f,-.36+.44*f,-.21+.18*e);hand.rotation.z=-PI*2*(39+Math.min(1,f*3))/60
view(.09,1.52,4.83-.39*e,0,1.48,1)}
if(j===16){view(.34-.34*f,1.58+.04*sin(dt*7),-11.45+5.41*e,0,1.54,1)}
if(j===17){
 const distance=(f<.67?f:.67+(f-.67)*(1-(f-.67)/.66))/.835
 boy.position.z=shadow.position.z=-3.34+5.93*distance
 pace=1-E(29.15,29.52);actor(false,17,f);tex.needsUpdate=true
 view(-.14+.24*f,1.19,-8.38+6.21*distance,0,1.34,boy.position.z)}
if(j===18||j===19){
boy.position.z=shadow.position.z=2.63;debris.position.set(.32,.134,3.54)
view(j===18?.96:-.38,.69-.21*f,j===18?5.79:5.17,.23,j===18?.18:.23,3.38)}
if(tool.visible){
let scoop=Math.min(1,Math.max(0,(time-31.36)/1.09)),lift=Math.max(0,(scoop-.59)/.41),turn=Math.min(1,Math.max(0,(time-32.45)/1.46))
let a=turn*turn*(3-2*turn),u=Math.max(0,(turn-.71)/.29)
tool.position.set(.32-.41*a,.016+.53*lift+.66*a,2.1+.98*scoop+.77*a)
tool.rotation.set(.007-.297*lift-.31*a+.76*u,-.15*sin(a*PI),.12*sin(a*PI))
debris.visible=true;debris.scale.set(.2,.15,.25)
if(scoop<.59)debris.position.set(.32,.134,3.54)
else{debris.position.copy(tool.localToWorld(new T.Vector3(0,.154,.83-.36*lift+.4*u)));debris.rotation.copy(tool.rotation)}
if(j===20)view(.66,1.58+.14*f,1.25+.17*f,.31,.16+.52*lift,3.5)
if(j===21)view(.78+.14*a,1.96+.64*a,1.42-.24*a,.26-.25*a,.77+.47*a,3.81+1.18*a)
if(j===22){
tool.visible=false;debris.position.set(-.09+.13*f,1.29+3.69*f-14*f*f,4.72+4.4*f);debris.rotation.x=.3+f*10
view(.89-.46*f,2.91,3.03+2.42*f,0,1.05+2.87*f-10.6*f*f,5.01+4*f)}
if(j===23){debris.visible=false;tool.position.set(-.6,.41-.39*e,2.29+.97*e);tool.rotation.set(-.17+.174*e,-.12,0);view(-.42,1.65,2.12,-.66,.08,4.17)}
}
if(tool.visible){
 let low=new T.Box3().setFromObject(tool,true).min.y
 tool.position.y+=Math.max(0,.009-low)
 povMin=Math.min(povMin,new T.Box3().setFromObject(tool,true).min.y)
}
if(j===24)view(1.11,2.68,-3.15-.25*f,1.61,2.96,-4.69)
const photo=j===32||j===33
interior.visible=hall.visible||photo
fileLine.visible=j===30||j===31
if(photo){
 hall.visible=true;hero2.visible=secondShade.visible=boy.visible=shadow.visible=true
 beacon.visible=true;leaf.rotation.y=-1.71
 t=40.31+Math.min(1.54666667,time-44.32)*.345;flash.intensity=2.3;red.emissiveIntensity=.9
 stationary=false
}
if(j>=25&&j<=29||photo){
let a=(t-38)/2.31
boy.position.z=shadow.position.z=4.05-9.87*a;boy.rotation.y=PI
boy.position.x=shadow.position.x=.17+.47*Math.min(1,a)
view(-.17+.23*a,1.36,-12.1+.36*a,0,1.51,-4.8)
if(j>=28){
let b=(t-40.31)/1.91
crew=false;actor(false,27,b);tex.needsUpdate=true
boy.position.set(.69+1.11*b,1.572,-5.82-3.1*b+(photo?1.7*(1-b/.28):0));shadow.position.set(boy.position.x,.01,boy.position.z)
rear=true;crew=true;jRole=0
let held=art.getContext('2d').getImageData(0,0,1200,1440)
actor(false,28,b);let tmp=backArt.getContext('2d');tmp.clearRect(0,0,1200,1440);tmp.drawImage(art,0,0);art.getContext('2d').putImageData(held,0,0);backTex.needsUpdate=true
hero2.position.set(-1.01+.73*b,1.572,-7.42+7.82*b-(photo?1.16*(1-b/.28):0));secondShade.position.set(hero2.position.x,.01,hero2.position.z)
if(photo)view(.78-b*1.6,1.55,-14.12-.68*b,.05+.61*b,1.21,-6.12);else view(-.21,1.47,-11.74+.61*b,0,1.39,-5)
}}
if(fileLine.visible){
 boy.visible=shadow.visible=false;beacon.visible=false
 march(time)
 let a=(time-42.22)/2.1
 view(1.41-.56*a,3.38-.63*a,-1.92-.42*a,-.58,1.31,-8.51)
}
if(j===39){bot.position.x=-1.09;copy.position.x=1.09;shadow.visible=true;shadow.position.set(-1.09,.01,1);secondBotShadow.position.set(1.09,.01,1);secondBotShadow.scale.copy(shadow.scale);prize.position.y=1.9*(1-Math.min(1,e*1.8))+.05*Math.abs(sin(12*f))*(1-f);view(.31-.7*f,1.34,11.44-.86*f,0,.68,1)}
g=ctx;rect(grad(0,1150,'#527084','#a7b9bf','#ffdaa5','#fdf1d1'),0,0,1080,1920)
for(let j=0;j<18;j++){let x=540+600*sin(j*27),y=100+j*32;let glow=g.createRadialGradient(0,0,0,0,0,460);glow.addColorStop(0,'#fff2dc28');glow.addColorStop(1,'#e1e2eb00');at(x,y,1,0,.22);rect(glow,-460,-460,920,920);end()}

furnace.visible=[3,4,7,8,20,21,22,23].includes(j)
coreLight.intensity=15+2*sin(14*time)
sun.intensity=hall.visible?1.95:3.1
s.fog.density=hall.visible?.038:.031
if(j===22||j===21)bounce.color.setHex(0xff682f)
else bounce.color.setHex(0xffbf89)
if(j===21){bounce.position.set(0,.63,5);bounce.intensity=4}
if(j===23)view(-.42+.16*e,1.65-.22*e,2.12+.18*e,-.66,.08,4.17)
effects5(time,j,f);r.render(s,cam);g.drawImage(r.domElement,0,0)
g.lineJoin=g.lineCap='round'

if(j===11&&time>19.38){
for(let i=0;i<5;i++){let x=405+83*sin(i*3),y=790+80*cos(i*2)-235*f;o('#d1d1cb0b',x,y,19+72*f,25+72*f)}
}
if(photo)photograph(time)

if(time>=35.6&&time<38)countdown(time<36.01?2:time<36.98?1:0,Math.max(0,(36.98-time)/2),227,287,1.02+.044*cos(time*11),true)
if(j===35||j===36){
at(540,912+(j===35?450*(1-e):0),1,.09-.19*e)
rect('#f3e5bf',-358,-454,716,908);g.strokeStyle='#9e553e';g.lineWidth=7;g.strokeRect(-330,-425,660,850)
g.textAlign='center';g.font='bold 69px Georgia';g.fillStyle='#594134';g.fillText('Certificate',0,-209)
for(let k=0;k<6;k++)rect('#a69476',-230,-100+44*k,450-70*(k%2),7)
o(null,157,256,89,89,11,'#aa4634');o('#aa4634',157,256,56,56)
if(j===36){at(-50,122+430*(1-e),1,-.23);rect('#a99983',-336,-144,672,288);rect('#dbb897',-316,-124,632,248);g.fillStyle='#67403f';g.font='900 150px Georgia';g.fillText('100',0,50);end()}
end()}
let v=g.createRadialGradient(540,870,380,540,870,1190);v.addColorStop(0,'#20163100');v.addColorStop(1,'#130f2677');rect(v,0,0,1080,1920)
return out.toDataURL('image/jpeg',.965).split(',')[1]
}

