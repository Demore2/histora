const world=new T.Scene(),camera=new T.PerspectiveCamera(49,9/16,.05,110),renderer=new T.WebGLRenderer({antialias:true})
renderer.setSize(1080,1920)
world.fog=new T.FogExp2(0xffe6bc,.046)
world.add(new T.HemisphereLight(0xfff3d9,0x92778a,2))
let sun=new T.DirectionalLight(0xffdeaa,2.1);sun.position.set(-6,5,-3);world.add(sun)
function mesh(geo,color,x,y,z){let m=new T.Mesh(geo,new T.MeshStandardMaterial({color,flatShading:true}));m.position.set(x,y,z);world.add(m);return m}
let box=new T.BoxGeometry()
function block(c,x,y,z,w,h,d){let m=mesh(box,c,x,y,z);m.scale.set(w,h,d);return m}
block(0xaa7953,0,-.11,-8,16,.2,70)
for(let i of [-1,1]){
block(0x697246,i*6,-.08,-8,7,.2,70)
for(let j=0;j<52;j++){
let x=i*(3+rand()*6),z=5-j*.6,h=2+rand()*6
block(0x49332b,x,h/2,z,.17,h,.17)
for(let k=0;k<4;k++)mesh(new T.ConeGeometry(h*(.23-.031*k),h*.51,7),[0x243f38,0x335144,0x445e49,0x537051][k],x,h*(.42+.16*k),z)
}
for(let j=0;j<20;j++){
let z=4-j*1.6
block(0x654032,i*2.35,.43,z,.12,.87,.13).rotation.z=.15*sin(j)
for(let h of [.3,.7])block(0x79523a,i*2.35,h,z,.09,.1,1.61)
}}
for(let i=0;i<380;i++)block(i%2?0x825c40:0xc79568,rand()*5-2.5,-.009,6-rand()*16,.02+rand()*.1,.01,rand()*.24)
let sky=canvas(1080,1920);g=sky.getContext('2d')
rect(grad(0,970,'#386680','#9ac1c9','#ffdaab','#ffb76c'),0,0,1080,1920)
for(let j=0;j<3;j++)for(let x=-100;x<1200;x+=130){
let y=400+115*j+rand()*180
p(['#889da8','#677e89','#586972'][j],[x-490,1100,x-85,y+80,x,y,x+72,y+58,x+340,1100])
p('#ffeacb',[x-85,y+80,x,y,x+72,y+58,x+18,y+34,x-9,y+52,x-6,y+23])}
world.background=new T.CanvasTexture(sky)
let people=[]
function soldier(x,z,id){
let c=canvas(960,1440),tex=new T.CanvasTexture(c),m=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false}))
m.center.set(.5,0);m.scale.set(1.6,2.4,1);m.position.set(x,0,z);world.add(m)
let s=mesh(new T.CircleGeometry(1,32),0x785038,x+.08,.003,z+.11);s.rotation.x=-PI/2;s.scale.set(.34,.39,1)
people.push({id,c,tex,m})}
for(let i=1;i<9;i++)soldier((i%2?1:-1)*(.73+rand()*.45),-.32-i*.44,i)
soldier(0,0,0)
function pose({id,c,tex,m}){
let crew=id>0,hero=!crew,jRole=id%4,back=false,rom=false,sp=false,F=t%1,rise=1,breath=sin(t*5+id),joy=t>20&&t<40,panic=t>40,J=joy?41:panic?25:t<2?34:5
if(crew){J=joy&&id%2?40:panic?34:id%2?37:38;breath=sin(t*3+id)};let look=crew?-Math.sign(m.position.x)*5:5-10*E(.4,.68)+6*E(1.4,1.7)+4*E(2.6,2.85)-5*E(3.2,3.54),dy=panic?-4:3-6*E(1,2),open=joy?12:15+5*E(1,2),brow=joy?-3:6,tilt=.055*breath+.16*E(2,2.8)-.25*E(3,3.8)
g=c.getContext('2d');g.clearRect(0,0,960,1440);g.lineJoin=g.lineCap='round'
at(480,1436,4)
for(let i of [-1,1]){l(K,12,i*12,-76,i*24,-38,i*28,-7,i*39,-6);l('#544047',10,i*25,-29,i*28,-9)}
at(0,-73,1+.03*sin(id),.04*breath)
for(let i of [-1,1]){
let a=joy&&(!crew||id%2)?-118:panic?-83*i-38:-6-57*E(.74+id*.25,1.5+id*.25)*(i===1?1:.1)+breath*4
let X=i*(joy?84:panic?63:48),Y=-34+a*.25
if(crew)Y+=id%3*3;l(K,22,i*22,-65,X,Y,X+i*11,a)
l('#224475',14,i*22,-65,X,Y,X+i*11,a)
o('#cc3a29',X+i*10,a-3,11,7,3);o('#ffe0bd',X+i*11,a,10,10,4)}
p('#18345b',[-34,-79,33,-79,39,10,-39,10],5)
for(let i of [-1,1]){l('#f8ebd3',10,i*28,-70,-i*22,-5);l('#dc4934',8,i*36,-62,i*20,-69);o('#ffcb58',i*16,-21,3,3)}
l(K,12,-33,-7,34,-7);rect('#f3bc55',-7,-13,14,12)
if(hero){p(O,[-20,-76,-108,-88+8*breath,-91,-71,-110,-57,-60,-54,-20,-65],4);p(O,[-36,-85,39,-85,25,-63,-4,-54,-32,-67],4)}
at(0,-130+2*breath,1,tilt)
/*face*/
if(crew){p('#232942',[-70,-27,-76,-121,75,-121,68,-27],5);l('#f2bd55',6,-69,-109,68,-109);l(K,12,-70,-25,70,-25);o('#e5b452',0,-57,14,18,3);o('#bb3228',47,-123,15,16,3)}
end();end();end();tex.needsUpdate=true}
function draw(time){
t=time
if(t>40){
world.fog.color.set(0x978888);world.background=new T.Color(0x998686);sun.color.set(0xff8653)
for(let obj of world.children)if(obj.isMesh && obj.position.y>.01)obj.visible=false
for(let i=0;i<55;i++){let x=rand()*18-9,z=-3-rand()*12
mesh(new T.IcosahedronGeometry(.4+rand()*1.5,1),i%3?0x524e57:0x928787,x,rand()*3,z)}
}
let wide=t<2.1||t>20,dist=wide?3.95-.68*(t%3):1.84-.15*(t-2.1)
camera.position.set(wide?-.54+.35*(t%3):.23-.14*(t-2.1),wide?.74:1.26,dist)
if(t>40)camera.position.set(-1.1,1.9,2.38);if(t===24)camera.position.set(.9,.26,2.98);camera.lookAt(0,wide?1.12:1.34,0);if(t>40)camera.rotateZ(.18)
people.forEach(pose);renderer.render(world,camera)
g=ctx;g.drawImage(renderer.domElement,0,0)
let vign=g.createRadialGradient(530,870,380,530,870,1150);vign.addColorStop(0,'#25182400');vign.addColorStop(1,'#181329aa');rect(vign,0,0,1080,1920)
let light=g.createRadialGradient(50,530,0,50,530,650);light.addColorStop(0,'#ffdc9766');light.addColorStop(1,'#ffdd9900');rect(light,0,0,1080,1920)
function label(s,y,size,color='white'){g.textAlign='center';g.lineJoin='round';g.font='1000 '+size+'px Arial Black, Arial';g.lineWidth=15;g.strokeStyle=K;g.strokeText(s,540,y,960);g.fillStyle=color;g.fillText(s,540,y,960)}
if(t<3){label('NAPOLEON',289,139,O);label('1815',386,87)}
if(t>40)for(let i=0;i<120;i++){let x=rand()*1080,y=rand()*1920;l("#ffeedd55",2,x,y,x-13,y+38)};if(t>=5&&t<5)label("It\x27s 1815.",1490,81);if(t<4.48)label(t<.94?"You're supposed":t<2.1?'to stop Napoleon.':t<3.36?'So why is he walking':'straight at you?',1490,81)
return out.toDataURL('image/jpeg',.95)}



