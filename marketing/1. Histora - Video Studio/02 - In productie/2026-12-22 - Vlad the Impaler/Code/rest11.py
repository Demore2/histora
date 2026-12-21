from pathlib import Path
p=Path('film11.js');s=p.read_text()
def rep(a,b):
 global s
 assert a in s,a
 s=s.replace(a,b)
def block(a,b,v):
 global s
 i=s.index(a);s=s[:i]+v+'\n'+s[s.index(b,i):]
rep('ride(M,0,2.2','M.root.scale.setScalar(.54);ride(M,-.44,2.2')
rep('let cover=i','M.root.scale.setScalar(1);let cover=i')
rep('14-2*k,0,3.54','14-1.6*k,0,2.96')
rep('6+15*k,12-11*k,0,2.6,-7-12*k','4.5+11*k,14-10*k,0,2.6,-10-15*k')
rep('scene.fog.density=.027','scene.fog.density=.021')
rep('1.82,3.92-.64*k','1.74,4.14-.41*k')
rep('let guests=', 'for(let j of [-1,1])B(feast,wood,j*2.52,.38,2,.19,.76,.64);let guests=')
rep('0,2.27,11.44-.95*u','0,2.07,11.85-.88*u')
rep("import suit,{cap} from './vlad.js'","import suit,{cap,curls,prison} from './vlad11.js'")
rep('mehmed,suit(3)','mehmed,prison')
rep('let gate=gates',"""
let father=actor({hat:true,sleeve:0x29544f,trim:gold,dress({head:h,body:p,cloth:q}){
 C(p,0x18443e,0,.4,0,.42,.53,.87)
 C(q,0x18443e,0,0,0,.5,.61,.49)
 C(h,0x164941,0,.91,0,.89,1.08,.93);C(h,0x492b25,0,.63,0,1.135,1.135,.3)
 for(let i=0;i<10;i++){let a=i*PI/5;C(h,gold,1.02*cos(a),1.17,1.02*sin(a),.024,.112,.47)}
 C(h,gold,0,.95,0,1.05,1.092,.15)
 E(h,0x4b2f27,0,-.8,.33,.79,.51,.63)
 for(let j of [-1,1])E(h,0x37242a,j*.21,-.415,.904,.27,.078,.073)
}})
let cloak=group(father.body,0,.81,-.43)
for(let i=-8;i<=8;i++)B(cloak,i%2?0x67102a:0x83192c,i*.079,-.89,-.29,.108,1.99,.1).rotation.set(.4,0,i*.022)
B(cloak,gold,0,-1.78,-.67,1.59,.091,.13)
let gate=gates""")
rep('V,M,old,...men','V,M,old,father,...men')
rep('ride(men[0],0,1-d*4.9,PI,9,d)',"""let turn=s(d*3.1)*(1-s((d-.7)*2.1))
 ride(father,0,1-d*4.6,PI-.6*turn,3,d)
 father.head.rotation.y-=1.62*turn;father.head.rotation.x+=.12*turn
 cloak.rotation.x=.19+.12*sin(10*d)""")
rep('9.6-2*u','11.15-1.04*u')
rep('n==11?3.74:3','n==11?3.74:3.34')
block(' doors(entry','\n}',"""
 doors(entry,s(d*1.35));pose(V,0,-2.14+1.78*d,.07,9,'walk',d*.88)
 V.head.rotation.x-=.113;V.face.draw(9,0,-.04+.07*u)
 if(d<1.5){
 scene.background=scene.fog.color.setHex(0xe0f3ff);scene.fog.density=.035
 view(0,2.29,8.52-d,.04,.015,0)
 }else view(0,2.68,6.32-.33*(d-1.5),-.21+.38*u,.03,V.root.position.z)
""")
rep('R.render(scene,cam);',"""if(n===5&&d<1.5){
 V.root.traverse(o=>{if(o.isMesh){o.userData.orig=o.material;o.material=black}})
}
R.render(scene,cam);
if(n===5&&d<1.5)V.root.traverse(o=>{if(o.isMesh)o.material=o.userData.orig})
""")
rep('old.head.children.forEach(o=>{if(o.position.y<-.6&&Math.abs(o.position.x)>.8)o.scale.y=.23+.37*u})',"""old.head.userData.locks.forEach((o,j)=>{let level=s((u-.29)*12)+s((u-.62)*12);o.scale.y=.84+.24*level;o.material.color.setHex(0x30202a).lerp(new T.Color(j%2?0x919099:0x635f69),level*.48)})""")
rep('B(desk,0x263957,0,3,-2.14,10,8,.1)','let flash=B(desk,new T.MeshBasicMaterial({color:0xb1d1ff}),0,3,-2.14,10,8,.1)')
block('let bat=group','const starts=',"""
let bat=group(desk),wings=[]
E(bat,black,0,0,0,.086,.16,.067)
for(let j of [-1,1]){
 let wing=group(bat);wings.push(wing)
 let shape=new T.Shape()
 shape.moveTo(0,0);shape.quadraticCurveTo(.31,.41,.69,.32)
 shape.quadraticCurveTo(.55,.21,.56,.05);shape.quadraticCurveTo(.4,.13,.31,-.057)
 shape.quadraticCurveTo(.21,.036,.11,-.16);shape.lineTo(0,-.095);shape.closePath()
 let m=new T.Mesh(new T.ShapeGeometry(shape),black);m.scale.x=j;wing.add(m)
 C(bat,black,j*.044,.16,0,.004,.046,.128)
}
""")
rep('bat.position.set(-1.52+3.1*d,2.62+.2*sin(t*6),-1.64);bat.scale.y=sin(t*22)',"""bat.position.set(-1.57+3.28*d,2.82+.09*sin(t*7),-1.56)
 flash.material.color.setHex(0x749bd4).lerp(new T.Color(0xfaffff),Math.exp(-((d-.36)**2)*165)+.48*Math.exp(-((d-.56)**2)*227))
 wings.forEach((a,j)=>a.rotation.z=(j?1:-1)*.84*sin(22*d))""")
rep('2.21-1.11*s(d/1.7),5.41-.72*u,-.17+.28*u,.19+1.04*s(d/2),.34','2.21-1.11*s(d/1.7),5.41-.52*u,-.17+.23*u,.19+1.04*s(d/2),.37+.59*s(d/1.6)')
rep('B(desk,wood,0,1,0,8,.13,4)','B(desk,wood,0,1,0,8,.13,9)')
p.write_text(s)
q=Path('vlad.js').read_text()
q="import * as T from './three.module.js'\n"+q[:q.index(' for(let k=0;k<3;k++)')] + """
 curls(h,j)
 }}
}})
export function curls(h,j){
 let locks=h.userData.locks??=[]
 for(let k=0;k<6;k++){
 let points=[]
 for(let i=0;i<=22;i++){
 let t=i/22,a=t*8.6+k*1.7
 points.push(new T.Vector3(j*(.926+.09*Math.sin(a)+.11*t-.028*k),.45-t*(1.85+.22*Math.sin(2*k)),.34-.18*k+.077*Math.cos(a)))
 }
 let tube=new T.TubeGeometry(new T.CatmullRomCurve3(points),36,.118,8,false)
 let o=new T.Mesh(tube,new T.MeshStandardMaterial({color:[0x36202a,0x4b2c2d,0x241925][k%3]}));h.add(o);locks.push(o)
 }}
export const prison={hat:false,sleeve:0x988b74,trim:0x62584d,dress({head:h,body:p,cloth:q,C,E,B}){
 C(p,0xa29580,0,.4,0,.35,.47,.86,.89);C(q,0x887968,0,0,0,.46,.54,.43,.9)
 B(p,0x66544a,0,.63,.338,.043,.31,.06)
 for(let j of [-1,1]){
 curls(h,j)
 for(let k=0;k<21;k++){
 let x=j*(.035+k%7*.092),y=-.74+.044*Math.floor(k/7)+x*x*.31
 E(h,0x4c3738,x,y,Math.sqrt(1-x*x-y*y),.015,.032,.016)
 }
 }
}}
"""
Path('vlad11.js').write_text(q)
