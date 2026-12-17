let cage,throne,door,lamps=[],torch=new T.PointLight(0xffbf55,12,8),canopy
function hoop(c,x,y,z,r,w){let m=mesh(new T.TorusGeometry(r,w,6,36),c,x,y,z);return m}
function star(x,y,z,r){
let path=new T.Shape()
for(let i=0;i<10;i++){let a=PI*i/5,b=r*(i%2?.45:1);path.lineTo(b*sin(a),b*cos(a))}
let m=mesh(new T.ShapeGeometry(path),0xffcf5a,x,y,z);m.material.side=T.DoubleSide}
makeStage('hall',()=>{
world.add(torch)
let lit=new T.DirectionalLight(0xffdaae,1.3);lit.position.set(6,5,-2);world.add(lit)
let navy=0x17224a,ruby=0x872532,gilt=0xe5ae42,trim=0xffd77a
let walls=group(()=>{
block(0x653123,0,-.17,0,13,.25,28)
for(let k=-13;k<=15;k++)for(let i=-6;i<=6;i++)block([0x995632,0x854324,0xa65f32][(k+i+60)%3],i*.98,-.056,k*.51,.972,.106,.5)
block(0x9b192a,0,.009,1,3.8,.02,22)
for(let i of [-1,1]){
for(let x of [1.46,1.53,1.81])block(gilt,x*i,.023,1,.034,.01,22)
for(let j=-15;j<=16;j++){let m=block(gold,1.67*i,.022,j*.49,.14,.012,.14);m.rotation.y=.78}
block(0x634232,5.91*i,4,0,.25,8,19)
for(let j=-2;j<4;j++){let z=j*3.13
let panel=group(()=>{
block(0xead8a9,0,3.98,0,2.77,7.88,.18)
for(let y of [1.12,1.28,5.91,6.27,7.44])block(gilt,0,y,.17,2.93,.11,.21)
block(navy,0,3.58,.13,2.12,4.07,.19)
for(let k of [-1,1])block(gilt,1.07*k,3.58,.25,.081,4.25,.04)
for(let y of [1.48,5.68])block(gilt,0,y,.25,2.18,.08,.04)
hoop(gilt,0,3.55,.29,.68,.057);star(0,3.55,.34,.51)
});panel.position.set(i*5.7,0,z);panel.rotation.y=-i*PI/2
rod(0xf4dca4,i*4.74,3.45,z,.34,6.9)
for(let y of [.22,.44,.69,5.95,6.23,6.58])rod(y===.44?navy:gilt,i*4.74,y,z,.48,.16)
for(let k=0;k<12;k++)rod(0xae8051,i*4.74+.34*cos(k*PI/6),3.37,z+.34*sin(k*PI/6),.022,5.22)
}}
block(0xf2da9c,0,7.14,0,11.67,.31,22)
for(let n=-5;n<=5;n++)for(let j=-4;j<=4;j++){block(0x76452f,n*1.07,6.92,j*2,.99,.14,1.92);block(gilt,n*1.07,6.83,j*2,.82,.055,1.71)}
block(0x2a1a2c,0,3.44,-6.69,13,7.1,.4)
for(let n=-10;n<11;n++){let x=n*.49
rod(Math.abs(x)<2?navy:ruby,x,3.31,-6.34+.1*cos(n),.315,6.64)
for(let j=0;j<9;j++)if(Math.abs(x)<1.9)star(x,.88+.56*j,-5.93,.053)}
block(navy,0,5.55,-4.48,4.37,.55,3.65)
for(let y of [5.29,5.71,5.86])block(gilt,0,y,-4.48,4.57,.087,3.78)
for(let i=-30;i<=30;i++)rod(trim,i*.071,5.17,-2.61,.021,.22+.06*cos(i*.57))
for(let i of [-1,1]){
for(let n=0;n<6;n++){
let m=rod(n%2?0x981c2d:0x731329,i*(2.08+n*.142),2.75,-3.69-.09*cos(n),.205,5.36);m.rotation.z=i*.033
let swag=mesh(new T.TorusGeometry(1.52+n*.078,.096,6,28,PI*.76),n===5?gilt:ruby,1.64*i,6.12,-2.47)
swag.rotation.z=PI*1.12;swag.scale.y=.74}
block(gilt,i*2.45,2.29,-3.57,1.11,.16,.55)
for(let j=0;j<2;j++){let x=i*(1.68+j*1.66),z=-2.51+j*3.35
rod(gilt,x,1.33,z,.067,2.64);rod(gold,x,.14,z,.31,.26)
for(let n=-2;n<=2;n++){
bar(gilt,[x,1.98,z],[x+n*.184,2.48-.08*Math.abs(n),z],.034)
rod(cream,x+n*.184,2.67-.08*Math.abs(n),z,.042,.38)
}}}
for(let n=0;n<4;n++){block(0x85172a,0,.062+.123*n,-3.74,4.69-n*.37,.123,3.76-.38*n);block(gilt,0,.12+.123*n,-1.85-.19*n,4.72-n*.37,.039,.037)}
for(let j=0;j<2;j++){
let z=.35+j*4.3;rod(gilt,0,6.4,z,.027,1.71)
for(let k=0;k<2;k++){
let ring=hoop(gilt,0,5.43+.47*k,z,.63+.34*k,.065);ring.rotation.x=PI/2
for(let n=0;n<14;n++){let a=n*PI/7,x=(.63+.34*k)*cos(a),Z=z+(.63+.34*k)*sin(a)
bar(gilt,[0,6.47,z],[x,5.43+.47*k,Z],.015)
rod(cream,x,5.54+.47*k,Z,.046,.33);sphere(trim,x,5.85+.47*k,Z,.08,.15,.08)
mesh(new T.OctahedronGeometry(.076),cream,x,5.27+.47*k,Z).scale.y=2.73}}}
})
fuse(walls)
for(let i of [-1,1])for(let j=0;j<2;j++)for(let n=-2;n<=2;n++){
let m=sphere(0xffedb5,i*(1.68+j*1.66)+n*.184,2.95-.08*Math.abs(n),-2.51+j*3.35,.043,.115,.043)
m.material.emissive.set(0xffb526);lamps.push(m)}
throne=group(()=>{
block(navy,0,2.18,-3.77,1.62,1.99,.27)
let round=rod(navy,0,3.14,-3.77,.82,.27);round.rotation.x=PI/2
hoop(gilt,0,3.12,-3.59,.84,.081);hoop(trim,0,3.12,-3.56,.68,.022)
for(let i=0;i<22;i++)sphere(trim,.764*cos(PI*i/11),3.12+.764*sin(PI*i/11),-3.54,.038)
star(0,3.34,-3.52,.32)
for(let i of [-1,1]){
rod(gilt,i*.84,2.15,-3.7,.089,2.12)
rod(gilt,i*.89,1.15,-2.94,.087,1.37)
block(gold,i*.89,1.8,-3.34,.193,.14,.96)
sphere(trim,i*.89,1.82,-2.87,.163,.141,.182)
for(let y of [.57,1.13,1.62])rod(trim,i*.89,y,-2.94,.127,.074)}
block(0x233663,0,1.29,-3.31,1.83,.26,.95);block(gilt,0,1.13,-3.31,1.92,.109,1.05)
for(let i=-5;i<=5;i++)sphere(trim,.15*i,1.3,-2.82,.031)})
cage=group(()=>{
let frame=group(()=>{
for(let y of [.19,2.66]){block(ink,0,y,0,2.12,.18,1.68);block(0x786955,0,y+.04,0,2.19,.059,1.79)
for(let i=-6;i<=6;i++)sphere(0xb39465,i*.16,y,.895,.041)}
for(let i of [-1,1]){
for(let n=-4;n<=4;n++)rod(0x383947,i,1.37,n*.201,.048,2.56)
for(let n of [-1,1]){rod(ink,i,1.41,n*.83,.084,2.76)
for(let y of [.38,2.49])rod(0xab8150,i,y,n*.83,.104,.11)}
for(let n=0;n<3;n++)bar(0x4a4b51,[i,2.72,.82*(n-1)],[0,3.09,0],.042)}
for(let n=-4;n<=4;n++)rod(0x41414a,n*.21,1.39,-.81,.044,2.53)
hoop(0x9c7d52,0,3.21,0,.17,.047)})
door=group(()=>{
for(let i=0;i<9;i++)rod(0x434047,.11+.213*i,1.43,0,.05,2.34)
for(let y of [.36,1.4,2.47])block(ink,.958,y,0,1.91,.083,.089)
block(gilt,1.67,1.42,.09,.38,.45,.12);sphere(ink,1.67,1.47,.16,.064);block(ink,1.67,1.39,.16,.05,.106,.026)})
door.position.set(-.96,0,.838)})
})
function hall(j,u,v){
switchSet('hall');sun.position.set(-3.24,6.44,4.2);sun.intensity=2.71
torch.position.set(1.58,2.65,-1.8);torch.intensity=6+.29*sin(t*9)
lamps.forEach((m,k)=>m.scale.y=.11+.017*sin(17*t+k))
cage.visible=j===20
if(j===19)view(-1.48+2.42*u,4.64-2.14*v,12.41-4.17*u,0,2.57,-3)
if(j===20){let f=Math.max(0,1-7*u*u);cage.position.set(.03,3.87*f+.158*Math.max(0,sin((u-.38)*25))*(1-v),.73);cage.rotation.y=.69-.94*v
door.rotation.y=-1.24*(1-ease((u-.32)/.14))-.17*Math.sin(36*u)*Math.max(0,1-u)
view(1.06-u,1.06+.55*v,8.71-2.24*v,0,1.58,.73)}
if(j===23){view(1.47-1.94*u,3.54-.68*v,7.61-2.89*v,0,2.21,-3)
lead(0,.42,-2.71,1.36,0,0,true)}
}

