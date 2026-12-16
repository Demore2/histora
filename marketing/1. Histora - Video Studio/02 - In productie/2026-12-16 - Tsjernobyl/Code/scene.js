const {sin,cos,PI}=Math,K='#19182a',O='#ff7727'
let t,g,seed=77
const rand=()=> (seed=seed*16807%2147483647)/2147483647
function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
const out=canvas(1080,1920),ctx=out.getContext('2d'),art=canvas(1200,1440)
function E(a,b){let q=Math.min(1,Math.max(0,(t-a)/(b-a)));return q*q*(3-2*q)}
function at(x,y,s=1,r=0,h=s){g.save();g.translate(x,y);g.rotate(r);g.scale(s,h)}
function end(){g.restore()}
function paint(f,b,k){if(f){g.fillStyle=f;g.fill()}if(b){g.lineWidth=b;g.strokeStyle=k||K;g.stroke()}}
function p(f,a,b=0,k){g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);if(f)g.closePath();paint(f,b,k)}
function l(k,b,...a){p(null,a,b,k)}
function o(f,x,y,w,h,b=0,k){g.beginPath();g.ellipse(x,y,w,h,0,0,7);paint(f,b,k)}
function rect(f,x,y,w,h){g.fillStyle=f;g.fillRect(x,y,w,h)}
function grad(y,Y,...colors){let a=g.createLinearGradient(0,y,0,Y);colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));return a}
function actor(shock){
g=art.getContext('2d');g.clearRect(0,0,1200,1440);g.lineJoin=g.lineCap='round'
let q=t*16,u=shock?0:sin(q),hip=-78-9*u*u,run=!shock,hero=true,up=false,down=false,back=false,id=0,sp=false,rom=false,pull=false
at(600,1350,4)
for(let i of [-1,1]){
let a=i*u,b=i*cos(q),x=i*(20+6*a),y=-Math.max(0,29*b)-5*Math.max(0,a),k=shock?1:1+.18*a
l(K,12,i*12,hip,i*(21+9*a),hip*.54-9*a,x,y-9)
at(x,y,k,-.09*i)
p('#443940',[-10,-29,9,-29,9,-14,16,-10,17,-3,13,-2,-10,-2],4)
l('#a48669',3,-7,-24,7,-24);l(K,5,-11,-3,15,-3);end()
}
at(4*u,hip,1,.045*u)
p('#757755',[-28,-86,28,-86,36,-1,-36,-1],5)
p(grad(-70,0,'#adb5b1','#59626b'),[-29,-73,28,-73,31,-12,-30,-12],4)
for(let i of [-1,1]){
l('#34333b',7,i*22,-80,i*18,-10);o('#dec798',i*19,-24,2,2)
let x=i*(49+7*u),y=-32+i*u*12
if(shock&&i<0){x=-10;y=-40}
l(K,14,i*28,-62,i*52,-34,x,y)
if(i===1){
at(x,y,1,-.28+.07*u)
l(K,12,0,-52,0,79);l('#b77a48',6,0,-52,0,79)
p('#697582',[-18,68,18,68,17,100,0,107,-17,100],4);l('#c7d2ca',3,-14,97,0,103,14,97);l(K,3,0,68,0,90);end()}
o('#493f3b',x,y,10,11,4)
if(shock&&i<0)l(K,8,x,y,0,-51)
}
p(O,[-30,-79,-90,-95+9*u,-80,-79,-110,-68+9*u,-64,-56,-19,-70],4)
p(O,[-35,-89,38,-84,26,-67,-4,-57,-34,-72],4)
at(1,-134+2*u,1,(up?-.25:down?.16:shock?-.17:0)+.032*u)
o('#fff2ed',0,0,65,58,5)
if(!back){
if(sp||id===4)p(sp?'#3a2531':'#713935',[-63,-1,-39,26,0,22,46,26,63,4,50,45,17,68,-26,61,-56,37],4)
let gaze=up?-9:down?9:0
for(let i of [-1,1]){let X=i*26+6,Y=gaze+5,blink=(t+.3+id*.53)%2.87<.093
if(blink)l(K,4,X-11,Y,X+10,Y)
else{o('white',X,Y,14,19,3);o(K,X+(shock?5:1+3*sin(t*4)),Y+gaze*.64,7.5,12);o('white',X+(shock?8:4+3*sin(t*4)),Y+gaze*.64-6,3,3)}
let b=sp||run||pull?-6:shock?i*9:5
l(K,sp?7:4,X-11,Y-26+i*b,X+10,Y-26-i*b)
if(hero)for(let j of [-1,0,1])o('#b86c51',X+i*13+5*j,Y+21-j*j*3,1.9,1.9)}
if(shock||up||run)o(K,9,34+gaze,7,shock?11:6)
else l(K,4,-3,36+gaze,7,sp||pull?36+gaze:30+gaze,19,36+gaze)
}
if(rom){o('#c24437',-13,-58,45,29,4);p('#c1bba8',[-69,2,-63,-41,-34,-65,17,-68,55,-48,68,-13,-37,-11,-41,38,-60,28],5);l('#f4d28e',7,-66,-12,66,-16)}
else if(id===2||id===4){p('#81482b',[-63,-8,-63,-39,-44,-61,18,-65,56,-42,62,-21,23,-34,-30,-24],4)}
else{p(hero?'#633436':sp?'#342634':'#54312b',[-62,6,-78,-24,-59,-20,-73,-55,-40,-49,-51,-79,-13,-66,10,-86,53,-70,38,-64,74,-44,55,-32,62,-19,16,-32,-17,-24,-38,-34],5);p('#ffffff24',[-58,-48,-32,-44,-40,-64,-11,-55,9,-70,38,-67,2,-58,-19,-42])}
if(!shock){
p('#8b9686',[-33,34,-1,20,34,32,28,54,0,63,-29,51],3)
o('#45495a',2,45,14,14,3);for(let y of [40,45,50])l('#abb4a7',2,-5,y,9,y)
}
end();end();end()
}
const r=new T.WebGLRenderer({antialias:true,alpha:true}),s=new T.Scene(),cam=new T.PerspectiveCamera(49,9/16,.025,90)
r.setSize(1080,1920);s.fog=new T.FogExp2(0xe4c6a9,.048)
s.add(new T.HemisphereLight(0xcbe5ff,0x89767c,1.65))
let sun=new T.DirectionalLight(0xffdb9c,2.7);sun.position.set(-6,5,-3);s.add(sun)
let cube=new T.BoxGeometry(),stone=new T.DodecahedronGeometry(1),bot=new T.Group();s.add(bot)
function obj(geo,col,x,y,z,parent=s){
let m=new T.Mesh(geo,col.isMaterial?col:new T.MeshStandardMaterial({color:col}));m.position.set(x,y,z);parent.add(m);return m}
function box(x,y,z,w,h,d,col,parent,geo=cube){let m=obj(geo,col,x,y,z,parent);m.scale.set(w,h,d);return m}
function cyl(x,y,z,a,h,col,parent){return obj(new T.CylinderGeometry(a,a,h,24),col,x,y,z,parent)}
let floor=canvas(512,512);g=floor.getContext('2d');rect('#817f80',0,0,512,512)
for(let j=0;j<32000;j++)rect(rand()<.5?'#15182930':'#f8e6d52a',rand()*512,rand()*512,rand()*5,rand()*4)
l('#38363f',3,0,0,512,0,512,512)
let map=new T.CanvasTexture(floor);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(10,14)
box(0,-.26,-9,24,.52,30,new T.MeshStandardMaterial({map}))
for(let i=-1;i<=1;i+=2){
box(i*8,-.4,10,10,.8,8,0x52505a)
for(let j=0;j<12;j++){
let x=i*3.1,z=4-j*2.35
box(x,.47,z,.07,.94,.07,0x7d4634)
for(let y of [.48,.91])box(x,y,z,.06,.06,2.36,0x944c35)
if(j%3===0){box(x*1.6,1,z,2.2,2.1,3.8,0x747c82)
for(let k=0;k<8;k++)box(x*1.6,1.2+k*.09,z+1.92,1.8,.047,.08,0x303443)}
}}
for(let j=0;j<16;j++){
let x=j*2-15,h=2+rand()*5
box(x,h/2,-19,2,h,6,0x888684)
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
if(Math.abs(x)<.87||z>4&&Math.abs(x)<1.45)continue
let m=box(x,.32*a,z,a,.76*a,a*1.42,[0x272731,0x494754,0x675e57][j%3],s,stone)
m.rotation.set(rand(),rand()*4,rand())
box(x,.004,z,a*2,.004,a*2.5,0x403e46).rotation.y=m.rotation.y
}
let tex=new T.CanvasTexture(art);tex.colorSpace=T.SRGBColorSpace
let boy=obj(new T.PlaneGeometry(3,3.6),new T.MeshBasicMaterial({map:tex,transparent:true,side:T.DoubleSide}),0,1.572,0)
let shade=canvas(128,128);g=shade.getContext('2d');let gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'#17101cec');gr.addColorStop(1,'#17101c00');rect(gr,0,0,128,128)
let shadow=obj(new T.PlaneGeometry(1.9,1.05),new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false}),0,.01,0);shadow.rotation.x=-PI/2
const yellow=0xc57a25,dark=0x32313a
box(0,.52,0,1.36,.55,1.7,yellow,bot)
box(0,.86,-.2,1.05,.29,.95,0x655b4b,bot)
box(0,1.14,.1,.79,.42,.49,yellow,bot)
for(let i of [-1,1]){
box(i*.705,.29,0,.32,.5,1.87,dark,bot)
for(let j=0;j<13;j++)box(i*.71,.29,j*.15-.9,.36,.56,.056,0x494953,bot)
for(let j=0;j<5;j++)cyl(i*.9,.29,j*.36-.72,.174,.07,0x8e7045,bot).rotation.z=PI/2
cyl(i*.19,1.16,.375,.145,.12,dark,bot).rotation.x=PI/2
cyl(i*.19,1.16,.446,.09,.04,new T.MeshBasicMaterial({color:0xffe399}),bot).rotation.x=PI/2
box(i*.49,.34,1,.1,.13,.69,0x554843,bot)
}
box(0,.3,1.31,1.96,.55,.09,yellow,bot).rotation.x=.19
box(0,.055,1.36,2,.09,.1,dark,bot)
cyl(-.46,1.45,-.49,.018,1.2,dark,bot)
for(let j=0;j<7;j++)box(0,.49+j*.044,.86,.92,.022,.03,dark,bot)

box(0,-.35,6.01,6,.71,.05,0x312c34)
box(0,-2.2,6,6,4,.1,0x1e1b21)
box(0,-4,9,7,.2,6,0x15141c)
box(0,-2,12,6,4,.3,0x262632)
for(let j of [-1,1]){
box(j*3,-2,9,.24,4,6,0x28232b)
for(let k=0;k<8;k++)box(j*2.9,-k*.42,9,.34,.12,6,0x473535)
for(let k=0;k<10;k++)box(j*(1+rand()*2),-.4-rand()*3,7+rand()*4,.18,.22,4,0x42343b).rotation.y=rand()*2
}
for(let j=0;j<18;j++)box(rand()*6-3,-.48,6.17,.063,.07,rand()*1.14,0x56372e).rotation.x=rand()
function view(x,y,z,a,b,c){cam.position.set(x,y,z);cam.lookAt(a,b,c)}
function draw(i){
t=i/30;let robot=i>=87&&i<=155,pov=i===170,close=i===160
bot.visible=robot;boy.visible=!robot&&!pov;shadow.visible=!pov
if(boy.visible){actor(close);tex.needsUpdate=true}
let z=boy.position.z=3*t-6
shadow.scale.set(1,1,1);shadow.position.z=z
if(i<42)view(.13-.18*t,.21+.06*t,z+2.73-.09*t,.24,.31,z)
else if(i<87)view(-.53+.47*(t-1.4),1.09+.25*(t-1.4),z+4.55-.38*(t-1.4),0,1.42,z)
else if(robot){
let h=(i-87)/63
bot.position.set(0,.01,2.4+3.18*h);shadow.position.z=bot.position.z;shadow.scale.set(1.7,2,1)
if(i===155){bot.position.z=5.86;bot.rotation.x=.45}
view(2.8-.82*h,2.84+.3*h,bot.position.z+4.65,0,.37,bot.position.z+.45)
}else if(close){boy.position.z=shadow.position.z=1;view(.18,1.91,4.52,0,1.87,1)}
else view(.1,1.67,5.1,0,.05,8.2)
g=ctx;rect(grad(0,1150,'#527084','#a7b9bf','#ffdaa5','#fdf1d1'),0,0,1080,1920)
r.render(s,cam);g.drawImage(r.domElement,0,0)
if(pov){
at(710,1380,3,-.48)
l(K,41,0,310,0,-80);l('#b26e41',29,0,310,0,-80)
p('#67747f',[-85,-178,0,-200,85,-178,73,-50,-73,-50],7)
p('#242434',[-61,-154,-31,-203,29,-208,57,-151,30,-92,-33,-100],5)
p('#454651',[-61,-154,-31,-203,29,-208,7,-158],3)
o('#60493e',10,149,42,45,7);l(K,60,28,160,119,330);end()}
let v=g.createRadialGradient(540,870,380,540,870,1190);v.addColorStop(0,'#20163100');v.addColorStop(1,'#130f2677');rect(v,0,0,1080,1920)
return out.toDataURL('image/jpeg',.965).split(',')[1]
}
