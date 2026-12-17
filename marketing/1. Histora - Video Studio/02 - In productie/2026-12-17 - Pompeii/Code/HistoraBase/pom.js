const R=new T.WebGLRenderer({antialias:true}),C=new T.PerspectiveCamera(50,9/16,.05,100)
R.setSize(1080,1920);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
let grain,S,last=-1,hero,rocks,boat,fire,cloud
const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(1,20,12),stone=new T.DodecahedronGeometry(1)
function item(col,x,y,z,w,h,d,geo=cube,parent=S){
let m=new T.Mesh(geo,col.isMaterial?col:new T.MeshStandardMaterial({color:col,roughness:.82,map:grain}))
m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);m.castShadow=m.receiveShadow=true;return m}
function build(n){
seed=77;S=new T.Scene();rocks=[];let sea=n===2,street=n===1,dead=n===3
let noise=canvas(256,256);g=noise.getContext('2d');rect('#ffffff',0,0,256,256);for(let i=0;i<18000;i++)rect('#613d2533',rand()*256,rand()*256,rand()*3,rand()*3)
grain=new T.CanvasTexture(noise);grain.colorSpace=T.SRGBColorSpace
let sky=canvas(1080,1920);g=sky.getContext('2d')
rect(grad(0,1150,'#27445e','#87a6ad','#ffd49c','#be745c'),0,0,1080,1920)
let glow=g.createRadialGradient(299,455,40,299,455,410)
glow.addColorStop(0,'#fff8cb');glow.addColorStop(.15,'#ffcb83af');glow.addColorStop(1,'#ff984000')
rect(glow,0,0,1080,1050);o('#fffad8',299,455,43,43)
for(let i=0;i<350;i++)o('#ffe0ba13',rand()*1080,550+rand()*380,15+rand()*130,rand()*13)
for(let j=0;j<3;j++){
let pts=[0,1250];for(let x=0;x<=1100;x+=8)pts.push(x,950+j*66-245*Math.exp(-((x-705)**2)/86000)+sin(x*.012)*21+rand()*10)
p(['#997678','#745e65','#534c58'][j],pts.concat([1100,1250]))}
for(let i=0;i<750;i++){
let a=rand(),x=696+60*sin(a*5)+(rand()-.5)*(45+155*a+560*a**6),y=735-540*a
let r=12+rand()*(26+54*a)
o(grad(y-r,y+r,'#a98070','#594e58','#363648'),x,y,r,r*.87)}
S.background=new T.CanvasTexture(sky);S.background.colorSpace=T.SRGBColorSpace
S.fog=new T.FogExp2('#edb18b',sea?.035:street?.058:.032)
S.add(new T.HemisphereLight(dead?0x9ca6c8:0xffe6cd,0x816c9d,dead?.56:1.04))
let sun=new T.DirectionalLight(0xffda99,dead?.4:2.1);sun.position.set(-4,7,-5);S.add(sun);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6});sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0004
fire=new T.PointLight(dead?0xffdb9c:0xff8430,6,6);fire.position.set(-.65,1.3,2.55);S.add(fire)
if(sea){
item('#245364',0,-.15,-7,50,.28,40)
for(let i=0;i<1100;i++){let x=rand()*18-9;item(Math.abs(x+2)<rand()*1.7?'#ffc588':rand()<.5?'#52838b':'#19394a',x,rand()*.05,-rand()*14+3,rand()*.64,.025,.085,ball)}
boat=new T.Group();S.add(boat)
let part=(...a)=>item(...a,cube,boat)
for(let i=-16;i<=16;i++){let x=i*.135,y=(i/16)**6;part('#673326',x,.26+y*.38,0,.142,.47,.74-.51*y);part('#c89956',x,.49+y*.38,0,.142,.06,.77-.51*y);if(Math.abs(i)<13&&i%2===0){part('#ddb67d',x,.2,.77,.041,.045,1.35).rotation.x=.39;item('#9f3921',x,.57,.36,.13,.13,.045,ball,boat);item('#e4aa59',x,.57,.41,.054,.054,.025,ball,boat)}}
part('#49252a',0,1.38,0,.075,2.55,.075);part('#593832',0,2.42,0,2.78,.066,.075)
for(let i=-12;i<=12;i++)part(i%6?'#ebd4a3':'#ad4533',i*.102,1.73,.18-.001*i*i,.104,1.31,.044)
for(let j of [-1,1]){
part('#452628',j*.83,1.58,0,.022,2.61,.022).rotation.z=j*.69
part('#773323',j*2.15,1.02,0,.14,.74,.29).rotation.z=-j*.28
item('#e4aa59',j*2.25,1.39,0,.1,.1,.1,ball,boat)}
boat.rotation.y=-.48
let far=boat.clone();far.position.set(-3,0,-7);S.add(far);return}
for(let j=0;j<27;j++)for(let i=-5;i<=5;i++)item(['#926e60','#87685c','#80665e'][Math.floor(rand()*3)],i*.71+j%2*.35,-.07,3-j*.54,.7,.14,.53)
for(let side of [-1,1])for(let i=0;i<7;i++){
let z=-2-i*3.1,x=side*3.8,h=2.3+rand()*1.8
item(i%2?'#dca978':'#eed0a6',x,h/2,z,3.8,h,3.09)
item('#973e30',x,.51,z,3.84,1,3.09)
item('#422937',side*1.86,1,z,.1,2,1.05)
for(let j=-6;j<=6;j++)item(j%2?'#a44728':'#cb6342',x,h,z+j*.24,4.6,.15,.23).rotation.z=side*.19
for(let k of [-1,1]){item('#dfb483',side*1.72,h*.45,z+k, .18,h*.9,.18);item('#8e5337',side*1.72,h*.85,z+k,.29,.15,.29)}
item('#593429',side*1.79,h*.85,z,.5,.18,3.12)}
if(!dead){
let c=canvas(720,1080),tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
let m=item(new T.MeshBasicMaterial({map:tex,alphaTest:.4}),0,1.35,0,1.8,2.7,1,new T.PlaneGeometry())
hero={c,tex,m,id:0}}
if(street){fire.intensity=0;for(let i=0;i<210;i++){let r=.025+rand()*.074;let m=item(rand()<.6?'#9c8881':'#574852',rand()*3.8-1.9,r,rand()*6-4,r,r*.83,r,stone);m.rotation.set(rand(),rand(),rand());if(i%3===0)m.position.y+=rand()*4}return}
item('#562c29',0,.392,1.84,4,.78,1.74)
for(let side of [-1,1]){item('#64322c',side*1.43,1.3,1,1,3,1.55)
for(let i=0;i<10;i++)item('#8c4030',side*.99,i*.21,1.85,.33,.2,1.15)}
for(let i=0;i<=24;i++){let a=PI*i/24;item(i%2?'#76332a':'#904631',cos(a),1.69+sin(a),1.83,.38,.127,1.2).rotation.z=a}
item('#371d24',0,3.31,1.74,4,1.53,1.2)
if(dead)item('#362936',0,1,-.3,6,6,.2)
for(let j=0;j<3;j++)for(let i=-2;i<=2;i++){
let x=i*.56+j%2*.19,z=2.32-j*.51
item(dead?'#271f25':'#a54b1b',x,.855,z,.272,.096,.251,ball)
for(let k=0;k<8;k++){let a=k*PI/4;item(dead?'#2a252c':'#e69a46',x+.134*cos(a),.904,z+.134*sin(a),.141,.063,.098,ball).rotation.y=-a}}
}
function shot(i){
let n=i>=300?3:i>=200?2:i>=150?1:0
if(n!==last){build(n);last=n}
t=i/30;let u=t/5
C.position.set(-.11+.22*u,1.36,4.28-.37*u);C.lookAt(0,1.39,0)
if(n===0&&i>=94){C.position.set(.14-.17*u,1.58,2.96-.19*u);C.lookAt(0,1.61,0)}
if(n===1){C.position.set(.55,.65,3.8);C.lookAt(0,1.45,0)}
if(n===2){C.position.set(.35,1.75,10.55);C.lookAt(0,1.45,0)}
if(n===3){C.position.set(0,1.46,4.14);C.lookAt(0,1.14,1.9)}
if(n===0||n===1){override=n===1?16:-1;pose(hero,n?'run':'line')}
if(n===0)fire.intensity=5+.35*sin(t*9)+.25*sin(t*16)
R.render(S,C);ctx.drawImage(R.domElement,0,0)
if(n===0||n===3){let dead=n===3;
for(let j=0;j<68;j++){let x=540+540*sin(j*77)+sin(t+j)*42,y=1850-((j*111+t*(55+j))%1600);ctx.fillStyle=dead?'#ffebcc56':'#ffce845a';ctx.beginPath();ctx.arc(x,y,1+j%4,0,7);ctx.fill()}
let glow=ctx.createRadialGradient(0,1230,10,0,1230,600);glow.addColorStop(0,dead?'#ffcd8525':'#ff761353');glow.addColorStop(1,'#ff760000');ctx.fillStyle=glow;ctx.fillRect(0,0,1080,1920)}
let v=ctx.createRadialGradient(540,950,360,540,950,1120);v.addColorStop(0,'#21152d00');v.addColorStop(1,'#190e2199');ctx.fillStyle=v;ctx.fillRect(0,0,1080,1920)
if(i<150){
let line=i<23?'Would you stay':i<48?'in Pompeii':i<68?'for 81 loaves':i<94?'of bread?':i<106?'':i<130?"You’re a baker’s":i<145?'apprentice.':''
ctx.font='900 78px Arial';ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=17;ctx.strokeStyle='#1e1522';ctx.strokeText(line,520,1415);ctx.fillStyle=i>=23&&i<68?'#ff9b43':'white';ctx.fillText(line,520,1415)
}
return out.toDataURL('image/jpeg',.95)}


