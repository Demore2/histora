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
const ochre=0xc37a27,iron=0x34363d
function pipe(points,radius,color,group=s){
return obj(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a))),20,radius,8,false),color,0,0,0,group)}
function drum(x,y,z,r,h,c,axis='z',group=bot){
let m=cyl(x,y,z,r,h,c,group);m.rotation[axis==='z'?'x':'z']=PI/2;return m}
function dome(x,y,z,w,h,d,c){return box(x,y,z,w,h,d,c,bot,new T.SphereGeometry(1,32,20))}
const brass=new T.MeshStandardMaterial({color:0xe69d38,metalness:.28,roughness:.48})
drum(0,.57,0,.52,1.43,brass)
dome(0,.59,.68,.52,.49,.24,ochre)
for(let z of [-.68,-.46,.34,.65])drum(0,.57,z,.535,.042,iron)
cyl(0,1.05,0,.31,.16,iron,bot)
dome(0,1.13,0,.46,.39,.45,brass)
cyl(0,1.14,0,.465,.05,iron,bot)
const rollers=[]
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
box(x,.32+sign*.30*cos(a),sign*(u<1.36?u-.68:.68+.30*sin(a)),.374,.041,.067,0x48464a,bot).rotation.x=a}
for(let j=0;j<3;j++)drum(i*.48,.71,-.37+j*.2,.069,.17,iron,'x')
let xx=i*.184
drum(xx,1.23,.38,.16,.22,iron)
drum(xx,1.23,.505,.135,.04,0xc0ad83)
drum(xx,1.23,.535,.108,.031,new T.MeshBasicMaterial({color:0xffdc94}))
dome(xx-.04,1.27,.56,.035,.035,.01,0xffffff)
pipe([[i*.39,.79,-.56],[i*.58,.97,-.21],[i*.57,.91,.35],[i*.41,.69,.78]],.035,iron,bot)
pipe([[i*.42,.4,.51],[i*.45,.45,.92],[i*.62,.26,1.22]],.069,0x76604a,bot)
}
for(let j=0;j<10;j++)box(0,.41+j*.032,.912,.49,.019,.04,iron,bot)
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
if(Math.abs(x)<.84)continue
let a=.03+rand()*.067
box(x,.03,z,a,.04,a*2,0x4a4543,s,stone).rotation.y=rand()*6}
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
let h=(i-87)/63;rollers.forEach(m=>m.rotation.x=h*11)
bot.position.set(0,.01,2.4+3.18*h);shadow.position.z=bot.position.z;shadow.scale.set(1.7,2,1)
if(i===155){bot.position.z=5.86;bot.rotation.x=.45}
view(2.8-.82*h,2.84+.3*h,bot.position.z+4.65,0,.37,bot.position.z+.45)
}else if(close){boy.position.z=shadow.position.z=1;view(.18,1.91,4.52,0,1.87,1)}
else view(.1,1.67,5.1,0,.05,8.2)
g=ctx;rect(grad(0,1150,'#527084','#a7b9bf','#ffdaa5','#fdf1d1'),0,0,1080,1920)
for(let j=0;j<18;j++){let x=540+600*sin(j*27),y=100+j*32;let glow=g.createRadialGradient(0,0,0,0,0,460);glow.addColorStop(0,'#fff2dc28');glow.addColorStop(1,'#e1e2eb00');at(x,y,1,0,.22);rect(glow,-460,-460,920,920);end()}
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
