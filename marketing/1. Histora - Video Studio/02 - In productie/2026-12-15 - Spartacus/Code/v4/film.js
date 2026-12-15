function gear(k,i,x,y,u){
at(x,y,1,u*.08)
if((k===1||k===3)&&i<0){
o(K,0,0,36,47);o('#d69b50',0,0,33,44);o(k===1?'#902e32':'#315466',0,0,28,39)
l('#eeb859',4,-22,-9,0,6,22,-9);o('#ffd27d',0,0,10,10,3)}
if(k>=2&&i>0){at(0,0,1,.46+u*.16)
p('#cde1e0',[-7,-9,-7,-75,0,-94,8,-75,7,-9],4);p('#7592a5',[0,-88,6,-74,5,-12,0,-12]);l(K,10,-16,-11,16,-11);l('#eeba65',5,-16,-11,16,-11);o('#d79d49',0,12,5,5,2);end()}
end()}
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:true})
R.setSize(1080,1920);R.shadowMap.enabled=true;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;R.shadowMap.type=T.PCFSoftShadowMap
const world=new T.Scene(),cam=new T.PerspectiveCamera(42,9/16,.2,600),sun=new T.DirectionalLight(0xffe6c1,2.1)
sun.position.set(-36,54,-22);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-45,right:45,top:45,bottom:-45,near:.1,far:170});sun.shadow.bias=-.0003;sun.shadow.normalBias=.04
world.add(sun,new T.HemisphereLight(0xfff6df,0xe1b694,1.42))
const cube=new T.BoxGeometry(),ball=new T.IcosahedronGeometry(1,1),point=new T.ConeGeometry(1,1,7),mats={}
function object(geo,col,x,y,z,w,h,d,shade=true){
let m=new T.Mesh(geo,typeof col==='object'?col:mats[col]??=new T.MeshLambertMaterial({color:col,flatShading:true}))
m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=shade;m.receiveShadow=true;world.add(m);return m}
function box(...a){return object(cube,...a)}
function tex(c){let a=new T.CanvasTexture(c);a.colorSpace=T.SRGBColorSpace;return a}
function canvas(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;return a}
seed=73
let land=canvas(2048,2048),ctx=land.getContext('2d')
ctx.fillStyle='#92a359';ctx.fillRect(0,0,2048,2048)
for(let i=0;i<5000;i++){ctx.fillStyle=['#a5a55242','#657c4740','#c8bc714d'][i%3];ctx.beginPath();ctx.ellipse(rnd()*2048,rnd()*2048,5+90*rnd(),4+34*rnd(),rnd(),0,7);ctx.fill()}
ctx.translate(1024,1024);ctx.scale(10,10);ctx.fillStyle='#bd935f';ctx.fillRect(-18,-16,36,32)
for(let w of [6,4.9]){ctx.strokeStyle=w===6?'#a78552':'#e5bf83';ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(-44,-95);ctx.bezierCurveTo(57,-55,0,-51,0,-16);ctx.lineTo(0,19);ctx.bezierCurveTo(0,37,34,40,9,65);ctx.lineTo(-7,110);ctx.stroke()}
for(let i=0;i<44000;i++){ctx.fillStyle=i%2?'#44252625':'#ffedab38';ctx.fillRect(124*rnd()-62,124*rnd()-62,.08+rnd()*.48,.07+rnd()*.18)}
object(new T.PlaneGeometry(),new T.MeshLambertMaterial({map:tex(land)}),0,0,0,204.8,204.8,1,false).rotation.x=-PI/2
for(let i=0;i<180;i++){
let a=i*2.4,r=95+rnd()*97;object(ball,['#536f5d','#527a72','#65845d'][i%3],r*cos(a),-5,r*sin(a),17+rnd()*29,10+rnd()*26,20,false)}
for(let i=0;i<720;i++){
let x=rnd()*144-72,z=rnd()*144-72;if(Math.abs(x)<28&&z>19&&z<54||Math.abs(x)<21&&Math.abs(z)<21||Math.abs(x)<10&&z<0||x>-8&&x<26&&z>13)continue
let h=1+rnd()*3
box('#603b32',x,h*.29,z,.22,h*.58,.22)
object(ball,['#244f38','#466e39','#678739','#305842'][i%4],x,h*.83,z,h*(i%3?.47:.19),h*(i%3?.46:1),h*.44)}
for(let i=-38;i<=38;i++)for(let d of [-1,1]){
if(Math.abs(i)>6)box(i%2?'#904e31':'#74402c',i*.46,.74,d*16,.422,1.47+.13*rnd(),.34)
box(i%2?'#77402f':'#a05f38',17.6*d,.78,i*.42,.36,1.56,.39)}
for(let x of [-3,3])for(let z of [-16,16]){box('#653d2e',x,1.55,z,.52,3.1,.52);box('#e4aa59',x,3.1,z,.61,.29,.61)}
for(let x of [-14,-8,8,14])for(let z of [-12,-6,0,6,12]){
box('#bd7d4a',x,.48,z,4,1,4.2)
for(let i of [-1,1]){
box(i>0?'#e4b46e':'#ffdf9a',x+i,1.93,z,3.04,.135,4.65).rotation.z=-i*.82
box('#784432',x+i*2.03,.61,z+2.21,.1,1.4,.11)}
for(let i=0;i<16;i++)box('#f2ca88',x,1+i*.133,z,3.75-i*.246>0?3.75-i*.246:.02,.14,4.18,false)
box('#4c2b28',x,.74,z+2.12,1.32,1.5,.04)
box('#934d30',x,3.09,z,.13,.14,4.8)}
const cloths=[]
for(let x of [-4,4])for(let z of [-15,0,15]){
box('#60382b',x,3,z,.14,6,.14);object(ball,'#e5ae49',x,6,z,.24,.31,.24)
let geo=new T.PlaneGeometry(2.6,1.7,14,2),mat=new T.MeshLambertMaterial({color:'#be2525',side:T.DoubleSide})
cloths.push(object(geo,mat,x+1.3,4.99,z,1,1,1))}
function actor(x,z,id,mode,dir,phase,kit,h){
let a=canvas(400,496),save=g;g=a.getContext('2d');g.lineJoin=g.lineCap='round'
if(t>=38&&t<42.65){
at(185,473,-1.23,0,1.23)
let roman=id===3,step=mode==='run'?sin(phase):.39+.16*cos(phase)
for(let d of [-1,1]){let X=d*52*step,Y=-9-(mode==='run'?Math.max(0,cos(phase)*d*27):0);l(K,14,0,-94,14+X*.62,-51+Y*.53,X,Y,X+15,Y)}
at(0,-100,1,roman?0:.19)
p(roman?'#b53a2a':id===0?'#167886':id===1?'#94292b':'#805445',[-33,-69,28,-69,45,19,-46,19],6)
l(K,13,-23,-51,-43,-8);l(K,12,26,-43,49,-12,74,-32)
gear(roman?1:3,-1,-39,-9,step);if(!roman){l(K,13,74,-32,88,-95+step*17);at(88,-95+step*17,1,-.13);gear(2,1,0,0,step);end()}
if(id===0)p(O,[12,-65,-46,-70,-105,-60+step*13,-83,-43,-15,-50],4)
o('#ffead6',0,-117,60,55,5)
o('white',37,-117,12,19,4);o(K,42,-114,7,12);l(K,6,20,-145,49,-133)
if(roman){o('#b42c2c',-18,-180,49,26,4);p('#c1bba8',[-62,-67,-73,-132,-54,-170,1,-184,49,-164,61,-140,-3,-137,-10,-71],5);l('#ffda78',9,-67,-136,64,-139)}
else{p('#59312b',[-51,-76,-76,-144,-60,-139,-67,-180,-33,-166,-19,-199,37,-179,72,-145,22,-151,-15,-126,-24,-87],5);o(K,46,-88,9,7)}
end();end()
}else fig(194,478,1.31,id,mode,dir,phase,kit);g=save
let m=new T.Sprite(new T.SpriteMaterial({map:tex(a),transparent:true,alphaTest:.16,depthWrite:true}))
m.center.set(.485,18/496);m.position.set(x,.04,z);m.scale.set(h*400/352,h*496/352,1);world.add(m);extras.push(m)
extras.push(object(ball,'#735234',x+.31,.018,z+.24,h*.32,.022,h*.16,false))}
let extras=[]
let held;function valley(pos,target,fov,kind){let key=kind==="high"&&pos[1]===155?"cliff":null;if(key&&held===key){g.drawImage(R.domElement,0,0,540,960);return}held=key;
for(let m of extras){world.remove(m);if(m.isSprite){m.material.map.dispose();m.material.dispose()}}extras=[];seed=441
cam.position.set(...pos);cam.lookAt(...target);cam.fov=fov;cam.updateProjectionMatrix()
world.fog=new T.FogExp2(0xc6decc,kind==='high'?.0046:.008)
for(let m of cloths){m.material.color.set(kind==='win'?'#157778':'#be2525');let a=m.geometry.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,.23*sin(a.getX(i)*3-t*5+m.position.z));a.needsUpdate=true;m.geometry.computeVertexNormals()}
if(kind!=='win'){
for(let i=0;i<76;i++){
let x=(i%11-5)*1.43+rnd()*.62,z=19+Math.floor(i/11)*1.82+rnd()*.68
if(kind==='attack'&&i>28)continue
let v=E(40.63+i%4*.13,42.66)
actor(x+v*5,z+v*9,3,v?'run':'',kind==='attack'?-1:i%4?1:-1,t*8+i*1.29,i%3?1:3,2.22+rnd()*.47)}
if(kind!=='attack')for(let i=0;i<16;i++)actor(i%2?18.7:-18.7,-13+3.8*(i>>1),3,'',i%2?1:-1,i,1,2.55)}
if(kind==='attack'||kind==='win'){
for(let i=0;i<15;i++){let f=kind==='win',z=f?18.4-Math.floor(i/5)*3.9:10+E(37.8,42.7)*11-Math.floor(i/4)*1.96
actor(f?(i%5-2)*1.53:(i%4-1.6)*1.36,z+.55*sin(i*7)+.21*cos(i*4),(f&&i===2||!f&&i===0)?0:i===1?1:[2,4,5][i%3],f?'':'run',1,t*(7+i%4*.6)+1.85*i,1+i%4,3.15+rnd()*.43)}}
R.render(world,cam);rect(grad(0,450,'#4e9bb5','#ffdfab'),0,0,540,960);g.drawImage(R.domElement,0,0,540,960)}
function crag(top,right){
seed=126
let shape=[-60,top]
for(let j=0;j<110;j++)shape.push(right+sin(j*.17)*10+sin(j*.62)*4+j*.58+15*sin(j*.094),top+j*10)
shape.push(-60,top+1100)
p(grad(top,top+770,'#b07554','#784942','#453342','#24283b'),shape)
g.save();g.clip()
for(let i=0;i<560;i++){
let x=rnd()*(right+100),y=top+rnd()*1040,h=20+rnd()*290,w=2+rnd()*44
p(i%3?'#261d332d':'#ffc37738',[x,y,x+w,y-29,x+w*.7,y+h*.61,x-16,y+h,x+4,y+h*.49])}
for(let i=0;i<120;i++){
let x=rnd()*(right+70),y=top+rnd()*950
l('#34213141',rnd()*3,x,y,x-5,y+22,x+3,y+28,x-11,y+60)}
for(let j=0;j<170;j++){let x=rnd()*right,y=top+rnd()*826;if(sin(x*.07+y*.04)<.75)continue
for(let k=0;k<8;k++)o(k<4?'#254139':'#62823e',x+32*rnd(),y+10*rnd(),3+rnd()*12,3+rnd()*6)}
end()
p('#545f32',[-5,top-22,right-6,top-14,right,top+6,right*.4,top+16,-4,top+5])
for(let i=0;i<90;i++){let x=rnd()*right;o(i%3?'#819644':'#b8b34f',x,top-7+rnd()*9,3+rnd()*10,rnd()*10)}
}
function cord(x,y,X,Y,sag,w){
let A=[]
for(let j=0;j<=32;j++){let f=j/32;A.push(x+(X-x)*f+sin(PI*f)*(Y-y>70?3:0),y+(Y-y)*f+sin(PI*f)*sag)}
p(null,A,w+2,'#241e22');p(null,A,w,'#626428')
let n=Math.ceil(Math.hypot(X-x,Y-y)/w)
for(let j=0;j<n;j++){let f=j/n,h=Y-y>70?1:0;at(x+(X-x)*f+sin(PI*f)*3*h,y+(Y-y)*f+sin(PI*f)*sag,1,h?-.43:.93);o(j%3?'#b8a14b':'#839340',0,0,w*.32,w*.61);end()}}
function rope(x,y,H,w){
for(let i of [0,1]){
let X=x+w*i;cord(X-17,y-12,X,y+9,4,7)
cord(X,y+5,X+3,H,0,6);o('#554124',X-17,y-12,9,7,2);l('#b39d4c',3,X-22,y-16,X-16,y-7,X-10,y-14)}
for(let j=0;j<(H-y-12)/39;j++){
let Y=y+19+j*39,X=x+4*sin(PI*(Y-y)/(H-y))
cord(X,Y,X+w,Y+sin(j)*3,5+2*cos(j),5)
for(let k of [X,X+w]){o('#807b34',k,Y,5,6,1.5);l('#cfb35a',2,k-4,Y+3,k+4,Y-2)}
if(j%3===0)leaf(X+(j%2?w:0),Y,.41,j%2?1.9:-1.6)}}
function scene(){
if((t>=1.12&&t<1.6)||t>=24&&t<25.46){valley([17+sin(t)*2,154,83],[-6,0,10],50,'high');rect('#ffeabd33',0,0,540,960);crag(642,557);p('#93854a',[-10,668,550,651,550,960,-10,960]);vine(207,319,19,-.25);vine(259,356,16,-.31);l(K,53,-50,847,114,588,237,489);o(K,228,490,40,43);at(335,572,1,-1.03+.23*sin(9*t));l(K,55,0,0,-12,191,-75,350);p('#e4ede3',[-14,-9,-14,-178,0,-221,17,-169,15,-9],6);p('#89a8af',[0,-210,12,-169,10,-10,0,-10]);o(K,0,6,36,39);end();vine(68,790,23,-1.3)}else if(t<1.6||t>=4.6&&t<7.18||t>=24&&t<25.46){
valley([17+sin(t)*2,154,83],[-15,0,19],50,'high')
rect(grad(0,600,'#ffe7ba30','#fff0c359'),0,0,540,960)
let joke=t>=4.6&&t<7.18
at(-48,0);crag(667,399);end()
p('#b39c58',[-5,511,119,542,247,574,346,655,-5,676])
seed=87;for(let i=0;i<64;i++){let x=rnd()*315;o('#556c32',x,660+rnd()*12,rnd()*17,rnd()*7)}
if(joke){fig(130,638,1.44,2,'shock');fig(28,717,1.17,0,'pull')}
else{let z=1.48+.12*E(0,1.5);o('#35233366',119,627,97,15);fig(119,628,z,0,'pull')}
let x=joke?93:287+22*sin(8*t)
vine(x,joke?537:435,11,-.18);if(!joke){let X=x;l(K,17,X-61,440,X,470);o(K,X,470,13,13);at(X,470,1,.92+.4*sin(t*8));p('#ced7ce',[-5,-10,1,-65,11,-47,8,-9],3);end()};vine(48,695,14,-1.43)
for(let i=0;i<7;i++)leaf(306+i*20,960-i*24,2.1,-.6)
}else if(t<4.6||t>=19.06&&t<21.58){
let opening=t<4.6,u=opening?E(1.6,4.6):E(19.06,21.58)
valley(opening?[19-16*u,45-14*u,71-9*u]:[-13+10*u,15,48+2*u],[0,0,opening?11:19],opening?48:51,'guard')
if(opening){txt('3,000',188,76,O);txt('ROMAN SOLDIERS',234,36)}
}else if(t>=7.18&&t<13.8){
let d=t-7.18;hills(d);rect('#c88156',0,187,540,600)
for(let j=0;j<12;j++)for(let i=-1;i<7;i++)rect(j%2?'#deab7c':'#d99d70',i*139-j%2*70-(d*115)%139,190+j*49,136,46)
at(350-115*d,0);rect('#382435',-129,411,258,335);o('#382435',0,411,129,129)
for(let i of [-1,1]){rect('#ffe1ad',i*155-21,225,42,516);rect('#fff1bc',i*155-33,211,66,34)}end()
floor(575)
for(let [x,y,s,id,k,v,b] of [[76,588,1.06,5,4,12,2],[316,597,1.06,2,1,6,4],[445,670,1.29,4,3,-5,1],[52,710,1.33,1,2,-3,4.8],[189,752,1.53,0,0,16,.3]]){
let X=x+v*d;o('#3e27384d',X,y,45*s,7*s);fig(X,y,s,id,'run',1,b+d*(115+v)*PI/(78*s),k)}
txt(t<9.3?'73 BC':'CAPUA',156,50,O)
}else if(t>=16&&t<19.06||t>=21.58&&t<24||t>=25.46&&t<31||t>=33.52&&t<38){
let last=t>=33.52,close=t>=28.88&&!last,show=t>=25.46
valley([20,155,83],[-19,0,6],54,'high')
rect('#ffeabd33',0,0,540,960)
let z=close?1.88:show&&!last?1+.7*(1-E(26.5,28.7)):1
at(220-z*220,close?-327-(t-28.88)*208.68:290-z*290+94*(z-1)*1.5,z)
crag(269,314);floor(879)
if(show){
rope(73,265,879,54);rope(206,265,879,59)
if(close){for(let i of [0]){let y=488+(t-28.88)*111;fig(238,y,.81,i?2:0,'climb',1,y*PI/39)}}
else if(last){let u=E(35.08,36.31);if(t<36.4)fig(234,257,.75,4,'down')
let yy=336+u*508;if(t<36.4){l(K,10,258,154,290,173,295,205);o(K,295,205,7,7);cord(295,205,339,yy,0,4)}
at(339,yy,.8,.08);p('#793c2c',[-31,-29,26,-32,37,29,-35,31],4);l('#e3b471',7,-28,-13,28,-13);gear(2,1,-6,-26,0);o('#a4342c',0,9,26,32,4);o('#ffcd75',0,9,8,8,2);end()
if(t>=36.4){let y=333+337*(t-36.4);fig(237,y,.78,4,'climb',1,y*PI/39)}
fig(54,960,1.01,0,'back')}
else fig(177,255,.57,0,'down')
}else{fig(93,252,.68,1);fig(228,253,.66,0,'down');vine(274,262,8,-.12)}
end()
}else if(t>=38&&t<46.15){
let win=t>=42.65,u=E(38,42.65)
valley(win?[10-14*E(42.65,46.15),15,39]:[40-8*u,23-9*u,11+u*3],[0,0,win?12:14+7*E(40.2,42.5)],win?50:46,win?'win':'attack')
}else if(t>=46.15){valley([13,28,47],[0,0,6],52,'win');rect('#19152e88',0,0,540,960);txt('Histora',310,78);txt(ig?'COMMENT':'FULL STORY',412,43);txt(ig?'HISTORY':'LINK IN BIO',487,63,O)}
else oldScene()
}



