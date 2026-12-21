from pathlib import Path
s=Path('dracula.js').read_text()
def block(a,b,v):
 global s
 i=s.index(a);s=s[:i]+v+'\n'+s[s.index(b,i):]
def rep(a,b):
 global s
 assert a in s,a
 s=s.replace(a,b)
block('let stakes=', 'let jail=',"""
let stakes=sets[12],prng=rng(621)
let spikes=new T.InstancedMesh(new T.CylinderGeometry(.124,.163,1,7),new T.MeshBasicMaterial({color:0x100e1a}),7200)
let tips=new T.InstancedMesh(new T.ConeGeometry(.124,1,7),spikes.material,7200)
for(let i=0;i<7200;i++){
 let row=Math.floor(i/90),j=i%90,x=(j-44.5)*1.28+prng()*.75-.375,z=-row*1.14+prng()*.61,h=3+prng()*4.1,w=.65+prng()*.78
 if(row<7&&Math.abs(x)<2.1)x+=Math.sign(x)*1.47
 let m=new T.Matrix4().makeRotationZ((prng()-.5)*.136).setPosition(x,0,z)
 spikes.setMatrixAt(i,m.clone().multiply(new T.Matrix4().makeScale(w,h,w).setPosition(0,h/2,0)))
 tips.setMatrixAt(i,m.multiply(new T.Matrix4().makeScale(w,.82,w).setPosition(0,h+.407,0)))
}
stakes.add(spikes,tips)
""")
block('if(n==12)view','if(n==13)',"""
if(n==12){
 let k=d%2/2
 scene.fog.density=.027;scene.fog.color.setHex(0xb9c6d6);scene.background=scene.fog.color
 ride(M,0,2.2,PI-.08,6,.01*d)
 if(d<2)shot(-1.32+1.55*k,2.52+.67*k,14-2*k,0,3.54,-6)
 else shot(1.7-3*k,6+15*k,12-11*k,0,2.6,-7-12*k)
}
""")
block('E(shadow,black','function gates',"""
black.fog=false
let outline=new T.Shape()
outline.moveTo(0,4.7)
outline.bezierCurveTo(.58,4.75,.95,4.58,.88,4.29)
outline.lineTo(.98,3.95);outline.lineTo(.82,3.85)
outline.bezierCurveTo(1.1,3.5,.76,3.46,1.08,3.12)
outline.bezierCurveTo(1.32,2.89,.9,2.71,1.28,2.46)
outline.bezierCurveTo(.8,2.56,1.21,2.97,.78,3.06)
outline.bezierCurveTo(.99,2.58,.63,2.52,1.38,2.21)
outline.lineTo(1.28,2.53);outline.quadraticCurveTo(1.88,2.4,1.98,1.84)
outline.lineTo(2.9,0);outline.lineTo(0,0);outline.closePath()
for(let j of [-1,1]){let piece=new T.Mesh(new T.ShapeGeometry(outline),black);piece.scale.x=j;shadow.add(piece)}
black.side=T.DoubleSide
""")
block(' shadow.scale.setScalar','\n}',"""
 shadow.scale.setScalar(child?.83+.26*u:1.28-.25*u);shadow.position.set(child?.96-.17*u:1.23-.37*u,child?.22:1,-3.52+(child?0:.75*sin(u*PI)))
 view(0,child?2.08:cover?3.42:2.9,child?5- .62*u:cover?6.73:7.08-.65*u,.036-.047*u,-.035)""")
rep('cover?-.12:-.39','cover?-.12:child?-.32:-.43')
block('for(let i=0;i<17;i++)E(marsh','let grave',"""
let fabric=new T.PlaneGeometry(1.84,1.82,44,40),pos=fabric.attributes.position
for(let i=0;i<pos.count;i++){
 let x=pos.getX(i),z=pos.getY(i)
 pos.setXYZ(i,x*(.81+.35*z)+.14*sin(z*3)-.2,.09+.056*cos(24*x+z*2)+.04*sin(8*x+z)+.035*z,1.14+z+.07*sin(8*x))
}
fabric.computeVertexNormals()
let cape=new T.Mesh(fabric,new T.MeshStandardMaterial({color:0x71061a,side:T.DoubleSide}));marsh.add(cape)
let buckle=new T.Mesh(new T.TorusGeometry(.144,.035,8,24),new T.MeshStandardMaterial({color:gold}));buckle.rotation.x=1.35;buckle.position.set(-.26,.196,.48);marsh.add(buckle)
B(marsh,gold,-.26,.21,.48,.26,.033,.039)
""")
rep('if(n==2){','if(n==2&&d<1.5){')
rep('if(n==3){','if(n==3&&d<1.5){')
rep('d-1.91','d-1.12')
rep('if(n==4){',"""
if((n==2||n==3)&&d>=1.5){
 let k=(d-1.5)/1.5,q=s(k*1.8)
 sets[n].visible=false;H.visible=true;shadow.visible=false
 pose(boy,0,0,(n==2?-.4:.35)*(1-q),n==2?(k<.19?3:4):(k<.52?3:9),n==2?'startle':'idle',k*.8)
 boy.head.rotation.x+=n==2?.2-.38*q:.34-.48*s(k)
 boy.head.rotation.z+=.14*(1-q)
 view(0,1.82,3.92-.64*k,n==2?.12:-.13,.05)
}else shadow.visible=true
if(n==4){""")
block('B(feast,wood','let army=',"""
let guests=[0x1b7473,0x97263b,0x5c4688].map((c,j)=>{
 let a=actor({other:j==1,hat:true,sleeve:c,trim:gold,dress({head:h,body:p,cloth:q}){
 C(p,c,0,.4,0,.39,.5,.9);C(q,c,0,0,0,.48,.55,.42)
 C(p,gold,0,.61,0,.44,.45,.07)
 h.scale.set(1-j*.07,1,.95)
 C(h,c,0,.92,0,[.86,.24,1.04][j],1.08,[.58,1.38,.84][j])
 C(h,j===2?ivory:gold,0,.57,0,1.12,1.11,.16)
 E(h,gold,0,.72,1.09,.12)
 if(j===0)for(let k of [-1,1])E(h,0x8c4a26,k*.51,-.71,.48,.28,.45,.19).rotation.z=k*.61
 if(j===2)for(let k of [-1,1])E(h,0x544849,k*.24,-.41,.92,.29,.05,.06).rotation.z=k*.17
 }})
 a.root.scale.setScalar(.76);feast.add(a.root);return a
})
B(feast,wood,0,.83,2,6,.23,1.23)
for(let i=-1;i<=1;i++){let x=i*1.74;C(feast,ivory,x,.97,2,.36,.25,.07);E(feast,i?wine:0xe9a24b,x,1.1,2,.19,.12,.15);C(feast,gold,x+.53,1.18,2,.11,.056,.45)}
""")
block(' doors(banquet','\n}',"""
 doors(banquet,1-shut);pose(V,0,-1.34,-.08,9,'idle',d*.7);V.root.position.y=1.36
 B
 guests.forEach((r,j)=>{
 let k=s((d-.32-.05*j)*2.1)*(n==7?1:0)
 pose(r,(j-1)*1.75,1.13,(1-j)*.22+(j==2?-1:1)*k*(j==1?2.62:2.13),k?4:1,'sit',1+t*.47)
 r.head.rotation.x+=k*-.39+(1-k)*(.13*sin(t*9+j)-.12)
 r.head.rotation.z+=.12*cos(t*6+j)*(1-k)
 r.body.position.y+=.084*sin(t*11+j)*(1-k)
 })
 view(0,2.27,11.44-.95*u,n==6?-.215+.32*u:.1-.18*u,.12,.5)""".replace(' B\n',''))
rep('let guests=', 'B(feast,wood,0,.67,-1.39,3.1,1.35,1.66);let guests=')
Path('film11.js').write_text(s)
