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
function actor(shock,J,F){
const rise=Math.min(1,F*2),breath=sin(t*5),talk=sin(t*18)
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
g=art.getContext('2d');g.clearRect(0,0,1200,1440);g.lineJoin=g.lineCap='round'
let q=t*16,u=stationary?0:sin(q),hip=-78-9*u*u,run=!shock,hero=true,up=false,down=false,back=false,id=0,sp=false,rom=false,pull=false
at(600,1350,4)
for(let i of [-1,1]){
let a=i*u,b=stationary?0:i*cos(q),x=i*(20+6*a),y=-Math.max(0,29*b)-5*Math.max(0,a),k=shock?1:1+.18*a
l(K,12,i*12,hip,i*(21+9*a),hip*.54-9*a,x,y-9)
at(x,y,k,-.09*i)
p('#443940',[-10,-29,9,-29,9,-14,16,-10,17,-3,13,-2,-10,-2],4)
l('#a48669',3,-7,-24,7,-24);l(K,5,-11,-3,15,-3);end()
}
at(4*u,hip+2*breath,1,.045*u+lean)
p('#757755',[-28,-86,28,-86,36,-1,-36,-1],5)
p(grad(-70,0,'#adb5b1','#59626b'),[-29,-73,28,-73,31,-12,-30,-12],4)
for(let i of [-1,1]){
l('#34333b',7,i*22,-80,i*18,-10);o('#dec798',i*19,-24,2,2)
let x=i*(49+7*u),y=-32+i*u*12
if(J===5&&i<0){x=-47+37*rise;y=-20-20*rise}
if([14,15].includes(J)){x=i*(36-16*rise);y=-50+24*rise}
if(J===34){x=i*28;y=-18}
if(J===37){x=i*(52+15*rise);y=-38-24*rise}
if(J===38&&i<0){x=-10;y=-72}
if(J>=40&&i===1){x=59;y=-33+38*(J===40?rise:1)}
if(J>=41&&i<0){x=-73;y=-17-13*(J===41?rise:1)+3*breath;at(x-5,y-11,1,-.15);p(K,[-16,-30,16,-30,16,30,-16,30],3);rect("#ef7126",-13,-25,26,47);g.font="bold 24px Georgia";g.fillStyle="white";g.textAlign="center";g.fillText("H",0,6);end()}
l(K,14,i*28,-62,i*52,-34,x,y)
if(i===1&&J<34&&J!==14&&J!==15){
at(x,y,1,-.28+.07*u)
l(K,12,0,-52,0,79);l('#b77a48',6,0,-52,0,79)
p('#697582',[-18,68,18,68,17,100,0,107,-17,100],4);l('#c7d2ca',3,-14,97,0,103,14,97);l(K,3,0,68,0,90);end()}
o('#493f3b',x,y,10,11,4)
if(J===5&&i<0)l(K,8,x,y,x+10,y-11);if(J>=40&&i===1)l(K,8,x,y,x-5,y+21)
}
if(!crew){if(J<41)p(O,[-30,-79,-90,-95+9*u,-80,-79,-110,-68+9*u,-64,-56,-19,-70],4)
p(O,[-35,-89,38,-84,26,-67,-4,-57,-34,-72],4)}
at(1,-134+2*u,1,tilt+.032*u+.025*breath)
o('#fff2ed',0,0,65,58,5)
if(!back){
if(sp||id===4)p(sp?'#3a2531':'#713935',[-63,-1,-39,26,0,22,46,26,63,4,50,45,17,68,-26,61,-56,37],4)
for(let i of [-1,1]){
let X=i*26+2+look*.33,Y=4+dy*.43,H=open+.7*breath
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
g.beginPath();g.moveTo(-16,31);g.quadraticCurveTo(0,37,17,29);g.quadraticCurveTo(0,51+6*talk,-16,31);paint('#ab4e4b',3)
if(J===42)l(K,3,-17,30,-15,33)}
if(J===25||J===27){o('#a3d8ea',-49,19+9*F,4,8,2)}
}
if(rom){o('#c24437',-13,-58,45,29,4);p('#c1bba8',[-69,2,-63,-41,-34,-65,17,-68,55,-48,68,-13,-37,-11,-41,38,-60,28],5);l('#f4d28e',7,-66,-12,66,-16)}
else if(id===2||id===4){p('#81482b',[-63,-8,-63,-39,-44,-61,18,-65,56,-42,62,-21,23,-34,-30,-24],4)}
else{p(hero?'#633436':sp?'#342634':'#54312b',[-62,6,-78,-24,-59,-20,-73,-55,-40,-49,-51,-79,-13,-66,10,-86,53,-70,38,-64,74,-44,55,-32,62,-19,16,-32,-17,-24,-38,-34],5);p('#ffffff24',[-58,-48,-32,-44,-40,-64,-11,-55,9,-70,38,-67,2,-58,-19,-42])}
if(crew){o(['#625546','#545c54','#796446','#51535b'][jRole],0,-45,76,40,4);l(K,9,-73,-13,73,-13)}
if(!shock&&J!==34){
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
const cuts=[
[0,'Why give you a shovel'],[1.14,'and just forty seconds?'],[3,'Well, they tried a robot first.'],[5.34,'It drove straight into the hole'],[6.85,'it was supposed to fill.'],[8.45,'So now you’re the robot.'],
[10.55,'Chernobyl, 1986.'],[12.95,'The explosion blew chunks'],[14.18,'of radioactive graphite'],[15.8,'onto the roof next door.'],[17.58,'The radiation knocked out'],[18.95,'the robots’ electronics.'],[20.62,'On your part of the roof,'],[21.98,'your crew gets forty seconds.'],
[24.09,'So you strap sheets of lead'],[25.72,'over your uniform.'],[27.23,'The door swings open.'],[28.6,'You run.'],[29.52,'See that black chunk'],[30.52,'by your boot?'],[31.36,'Get it on the shovel.'],[32.45,'Now turn and heave it'],[33.91,'back into the wrecked reactor.'],[35.6,'You reach for another one.'],[36.98,'That’s the siren.'],[38,'Run!'],
[38.82,'You barely make it'],[39.58,'through the door'],[40.31,'before the next man'],[41.28,'runs past you.'],[42.22,'Then another.'],[43.04,'Then another.'],
[44.32,'Photographer Igor Kostin'],[45.86,'was up there too.'],[47,'He said the men got'],[47.87,'a certificate'],[48.83,'and a hundred rubles each.'],[50.38,'And who got the credit,'],[51.58,'according to Kostin?'],[52.73,'The robots.'],[53.79,'Comment HISTORY'],[54.64,'and I’ll send you'],[55.43,'the Histora link.'],[56.8,'']]
let jRole=0,crew=false,stationary=false
const debris=obj(stone,0x22232c,0,0,0)
const copy=bot.clone();s.add(copy)
function draw(frame){
const time=frame/30,j=cuts.findIndex(c=>c[0]>time)-1,dt=time-cuts[j][0],f=dt/(cuts[j+1][0]-cuts[j][0]),e=f*f*(3-2*f)
t=time;jRole=j-28;crew=j>=28&&j<=31;stationary=[5,14,15,32,33,34,37,38,40,41,42].includes(j)
let robot=[2,3,4,10,11,39].includes(j),pov=[20,21,23].includes(j),close=[5,37,38,40,41,42].includes(j)
bot.visible=robot;copy.visible=j===39;bot.rotation.set(0,0,0)
boy.visible=!robot&&!pov&&![6,7,8,9,12,13,16,22,24,32,33,35,36].includes(j)
shadow.visible=boy.visible||robot
if(boy.visible){actor(close,j,f);tex.needsUpdate=true}
let z=boy.position.z=3*(dt%3)-6
boy.position.x=shadow.position.x=0;shadow.scale.set(1,1,1);shadow.position.z=z
debris.visible=[7,8,9,18,19,20,22,23].includes(j)
if(j===20&&f>.55)debris.visible=false;debris.position.set(.32,.13,1);debris.scale.set(.2,.15,.25);debris.rotation.set(.1,.3,0)
if(j===0)view(.13-.18*t,.21+.06*t,z+2.73-.09*t,.24,.31,z)
else if(j===1){z=boy.position.z=shadow.position.z=3*t-6;view(-.53+.47*dt,1.09+.25*dt,z+4.55-.38*dt,0,1.42,z)}
else if(robot){
let h=(time-3)/3.85;rollers.forEach(m=>m.rotation.x=h*11)
bot.position.set(0,.01,2.4+3.45*h);shadow.position.z=bot.position.z;shadow.scale.set(1.7,2,1)
if(j===2)view(2.6-.82*h,2.84+.3*h,bot.position.z+4.95,0,.37,bot.position.z+.45)
if(j===3)view(-1.6+f,1.5+f,bot.position.z+4.7,0,.32,bot.position.z+.48)
if(j===4){bot.position.set(0,-4*e*e,5.85+1.68*e);bot.rotation.x=e*2.35;shadow.visible=false;view(1.4,4.7,9.7,0,-1.2*e,6.6)}
if(j===10||j===11){bot.position.set(0,.01,1);shadow.position.z=1;bot.rotation.y=.18*sin(dt*12)*(1-f);view(j===10?1.8-f:-.44,1.55, j===10?4.7:3.26+.2*f,0,1.1,1)}
if(j===39){bot.position.set(-1.12,.04,1);copy.position.set(1.12,.04,1);shadow.visible=false;view(.4-f,1.3,11.4-f,0,.98,1)}
}else if(j===12)view(-1.5+f,4.2,5,0,.2,-4);else if(j===6)view(6-4*f,8-3*f,16-4*f,0,j===6?4:1,-6)
else if(j>=7&&j<=9){let a=(time-12.95)/4.63;debris.position.set(.32,8*sin(a*PI)+.14,8-7*a);debris.rotation.x=a*14;view(j===7?2:j===8?-1:-.32,1+debris.position.y,debris.position.z+2.45,0,debris.position.y,debris.position.z)}
else if(j===13||j===16||j===24)view(.2,1.68,-7+3*f,0,1,5)
else if(crew){let h=j===28?f*.48:j===29?.48+f*.52:f;let d=[1,-1,1,-1][jRole];boy.position.x=shadow.position.x=d*(h*h*1.65-.25);view(-d*.64,1.27+.26*d,z+5.4-2.85*h,0,1.45,z)}else if(j===18||j===19){boy.position.z=shadow.position.z=.42;view(j===18?.83:-.12,.4+f*.23,3.2-.34*f,.21,.33,1)}
else if(j===22){debris.position.set(0,1.3+sin(f*PI)*.5-4*f*f,5.6+3*f);debris.rotation.x=8*f;view(1,2.3,4.6,0,debris.position.y,7+f)}
else if(pov){if(j===21)view(.1,1.67,5.1,0,.05,8.2);else view(.2,1.4,2.25,.25,.07,1)}
else if(stationary){boy.position.z=shadow.position.z=1;let y=j===14||j===15?1.14:j>=40?1.58:1.88;view(.32*sin(time*1.5),y, j===14?2.82:j===15?3.5:j===38?3.89:j>=40?6.1-(time-53.79)*.18:4.7-.35*f,0,y,1)}
else {let x=.42*sin(j*3.8);view(x+.25*f,1+.28*cos(j),z+(j===25?3.87:j===27?3.95:4.92)-.47*f,0,1.36,z)}
g=ctx;rect(grad(0,1150,'#527084','#a7b9bf','#ffdaa5','#fdf1d1'),0,0,1080,1920)
for(let j=0;j<18;j++){let x=540+600*sin(j*27),y=100+j*32;let glow=g.createRadialGradient(0,0,0,0,0,460);glow.addColorStop(0,'#fff2dc28');glow.addColorStop(1,'#e1e2eb00');at(x,y,1,0,.22);rect(glow,-460,-460,920,920);end()}
r.render(s,cam);g.drawImage(r.domElement,0,0)
if(pov){
at(j===21?710-320*e:j===23?270:730,j===21?1350-420*e:1770-430*e,2.7,j===21?-.48+e:j===23?.52:-.5)
l(K,41,0,310,0,-80);l('#b26e41',29,0,310,0,-80)
p('#67747f',[-85,-178,0,-200,85,-178,73,-50,-73,-50],7)
if(j===21||j===20&&f>.55){p('#242434',[-61,-154,-31,-203,29,-208,57,-151,30,-92,-33,-100],5)
p('#454651',[-61,-154,-31,-203,29,-208,7,-158],3)}
o('#60493e',10,149,42,45,7);l(K,60,28,160,119,330);end()}
g.lineJoin=g.lineCap='round'
if(j>=40){at(530,214,1+.03*sin(dt*2));g.font='900 105px Arial';g.textAlign='center';g.fillStyle='#ff892d';g.lineWidth=16;g.strokeStyle=K;g.strokeText('Histora',0,0);g.fillText('Histora',0,0);end()}
if(j===10||j===11){
for(let i=0;i<8;i++){let x=380+300*sin(i*3),y=820+280*cos(i*2)-230*f;o('#e0d9ca25',x,y,35+90*f,52+99*f)}
}
if(j===13){
at(540,800,1)
o('#16212bea',0,0,323,323,14,'#e4d7ba')
for(let k=0;k<60;k++){let a=k*PI/30;l(k<40?'#ff9337':'#747881',k%5?5:12,sin(a)*260,-cos(a)*260,sin(a)*295,-cos(a)*295)}
l(O,10,0,0,235*sin(4.19*e),-235*cos(4.19*e))
g.fillStyle='white';g.font='900 160px Arial';g.textAlign='center';g.fillText('40s',0,55);end()}
if([16,26,27].includes(j)){
let x=j===16?980-980*e:j===26?50:0
rect('#353e45',0,0,x,1920);rect('#9b886c',x,0,21,1920)
if(j===16){rect('#252932',x-115,770,96,44);o('#a39988',x-90,790,26,26)}
rect('#22232c',996,0,84,1920);rect('#33303a',0,0,1080,110)}
if(j===24){
let gl=g.createRadialGradient(540,790,70,540,790,820);gl.addColorStop(0,'#ffb241');gl.addColorStop(1,'#fb180000');rect(gl,0,0,1080,1920)
o('#a23224',540,803,235,290,13);rect('#a23224',305,787,470,281)
o('#ffb960',540+123*sin(dt*7),801,89,209);rect(K,264,1031,552,94)
for(let i=0;i<5;i++)l('#753d37',16,304,762+i*60,774,762+i*60)}
if(j===32||j===33){
rect('#14213455',0,0,1080,1920)
for(let x of [100,968])for(let y of [420,1290])l('#faf6ea',8,x+(x<500?108:-108),y,x,y,x,y+(y<600?108:-108))
l('#fff2d6',4,495,857,585,857);l('#fff2d6',4,540,812,540,902)
if(j===33&&f<.23)rect('rgba(255,255,255,'+(.65-2.8*f)+')',0,0,1080,1920)}
if(j===35||j===36){
at(540,912+(j===35?450*(1-e):0),1,.09-.19*e)
rect('#f3e5bf',-358,-454,716,908);g.strokeStyle='#9e553e';g.lineWidth=7;g.strokeRect(-330,-425,660,850)
g.textAlign='center';g.font='bold 69px Georgia';g.fillStyle='#594134';g.fillText('Certificate',0,-209)
for(let k=0;k<6;k++)rect('#a69476',-230,-100+44*k,450-70*(k%2),7)
o(null,157,256,89,89,11,'#aa4634');o('#aa4634',157,256,56,56)
if(j===36){at(-50,122+430*(1-e),1,-.23);rect('#a99983',-336,-144,672,288);rect('#dbb897',-316,-124,632,248);g.fillStyle='#67403f';g.font='900 150px Georgia';g.fillText('100',0,50);end()}
end()}
if(j===39){
for(let x of [300,780]){at(x,820+e*240,.92,.07*sin(8*f));l('#992f2b',42,-70,-158,0,0,70,-158);o('#ffbe3a',0,0,69,69,8,'#844522');o(null,0,0,48,48,6,'#ffe989');end()}}
let v=g.createRadialGradient(540,870,380,540,870,1190);v.addColorStop(0,'#20163100');v.addColorStop(1,'#130f2677');rect(v,0,0,1080,1920)
let str=cuts[j][1],lines=[str]
if(str.length>19){let a=str.split(' '),idx=1;for(let i=1;i<a.length;i++)if(Math.abs(a.slice(0,i).join(' ').length-str.length/2)<Math.abs(a.slice(0,idx).join(' ').length-str.length/2))idx=i
lines=[a.slice(0,idx).join(' '),a.slice(idx).join(' ')]}
g.textAlign='center';g.font='900 82px Arial';g.lineWidth=17;g.strokeStyle='#171422'
lines.forEach((v,n)=>{let y=1485-(lines.length-1-n)*92;g.strokeText(v,510,y,850);g.fillStyle=/forty|HISTORY|The robots|Run!|Histora/.test(v)?'#ff963c':'white';g.fillText(v,510,y,850)})
return out.toDataURL('image/jpeg',.965).split(',')[1]
}
