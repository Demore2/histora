// Architectural details and secondary movement
let stream=group(pool),moon=E(stage[6],new T.MeshBasicMaterial({color:0xffe6c3,fog:false}),-7,13,-41,2.1)
for(let i=0;i<20;i++){
 let g=group(stream,rand()*17-8,0,-1-rand()*6)
 for(let j=0;j<4;j++)segment(g,0x89734e,[.05*j,1.9,0],[.03*j,2.26+rand()*1.23,.12*rand()],.021)
}
let rings=[]
for(let j=0;j<3;j++){
 let a=new T.Mesh(new T.RingGeometry(.983,1,80),new T.MeshBasicMaterial({color:0x90d6f5,transparent:true,side:T.DoubleSide}))
 stream.add(a);a.rotation.x=-PI/2;rings.push(a)
}
for(let j of [1,13]){
 let p=stage[j]
 for(let i=0;i<11;i++){
 let a=-1.52+i*.304
 segment(p,wood,[5.86*sin(a),4.37,-5.86*cos(a)],[0,6,0],.106)
 }
 for(let i=0;i<6;i++){
 let a=group(p,-3+i*1.16,0,-3.45-rand())
 E(a,0x5c3122,0,.4,0,.43,.48,.43)
 C(a,0xba7c42,0,.84,0,.23,.18,.18)
 }
}
for(let i=0;i<17;i++){
 let j=i%2?1:-1
 let g=group(ruins,j*(2.76+rand()),0,-i*1.44)
 B(g,wood,0,1.18,0,.12,2.5,.12).rotation.z=j*.32
 let cloth=B(g,i%2?0xa64b28:0x764034,0,2.43,0,1.92,.09,1.48)
 cloth.rotation.z=j*.29
}
for(let i=0;i<130;i++){
 let g=group(ruins,(rand()-.5)*8,.126,-rand()*36)
 let o=B(g,[0x994532,0x904727,0x653123][i%3],0,0,0,.19+rand()*.45,.09+rand()*.37,.24)
 o.rotation.set(rand()*.6,rand()*6,.23)
}
for(let i of [-1,1]){
 for(let j=0;j<23;j++){
 let x=i*(2.43+j*.55)
 for(let y=0;y<7;y++)B(wall,0x594d46,x+(y%2)*.24,y+.28,-9.95,.016,.54,.04)
 }
 for(let j=0;j<4;j++){
 let g=group(stage[10],i*(1.72+j*.34),0,-2.36-j*1.03)
 C(g,gold,0,1.33,0,.05,.083,2.6);E(g,0xa3341d,0,2.6,0,.25,.44,.25)
 }
}
let dunes=group(ruins)
for(let i=0;i<15;i++)E(dunes,0xac5834,rand()*31-15,0,-38-rand()*13,8,2+rand()*4,5)
for(let j of [2,3,5,6,14]){
 let g=group(stage[j])
 for(let i=0;i<75;i++){
 let a=(rand()-.5)*44,z=-13-rand()*15
 E(g,j==3?0xd4e5e9:0x665b49,a,-.24,z,rand()*1.42,.25+rand()*.85,rand()*.84)
 }
}
let dustTexture=document.createElement('canvas');dustTexture.width=dustTexture.height=256
let dc=dustTexture.getContext('2d')
for(let i=0;i<14000;i++){
 dc.fillStyle=rand()>.5?'#38201119':'#fff1c21c';dc.fillRect(rand()*256,rand()*256,rand()*3,rand()*1.75)
}
let pat=ctx.createPattern(dustTexture,'repeat')
function details(n,t,d,second){
 stream.visible=n==5&&second
 rings.forEach((o,j)=>{let k=(j/3+.57*t)%1;o.scale.setScalar(.91+.76*k);o.position.y=water.position.y+.061;o.material.opacity=.57*(1-k)})
 moon.visible=second
 if(n==6&&second)moon.position.set(-4-41*sin(.67-.43*(d-2)),9,-41*cos(.67-.43*(d-2)))
}
