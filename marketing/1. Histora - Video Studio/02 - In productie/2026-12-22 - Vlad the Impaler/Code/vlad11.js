import * as T from './three.module.js'
export function cap(h,{C,E,B,gold}){
 C(h,0xb31627,0,.98,0,1.04,1.115,.73,1,.035)
 E(h,0x961326,0,1.32,0,1.05,.23,1.05)
 for(let y of [.64,.83])C(h,gold,0,y,0,1.13,1.13,.052)
 for(let i=0;i<38;i++)E(h,0xffefd7,1.12*Math.sin(i*.16535),.735,1.12*Math.cos(i*.16535),.076)
 for(let i=0;i<4;i++)B(h,gold,0,1,1.144,.097,.64,.06).rotation.z=i*.785
 E(h,0x147572,0,1,1.2,.116,.14,.08)
}
export default (age=2,color=age?0xaa192b:0x326676)=>({hat:age>0,sleeve:color,trim:0xe9b864,dress(o){
 let {head:h,body:p,cloth:q,C,E,B,gold,ink}=o
 C(p,color,0,.43,0,.37,.45,.86,.87,.045);C(q,color,0,0,0,.448,.55,.49,.87,.04)
 C(p,ink,0,.14,0,.46,.46,.14,.9);B(p,gold,0,.14,.42,.18,.11,.033)
 for(let i=0;i<5;i++)B(p,gold,0,.27+i*.107,.363,.27,.026,.05)
 if(!age)return
 cap(h,o)
 for(let j of [-1,1]){
 for(let i=0;i<7;i++)E(p,0xb78054,j*(.28+i*.025),.36+i*.077,.3,.117,.127,.121)
 E(h,0x301f25,j*.216,-.421,.924,.262,age==1?.034:.072,.078).rotation.z=-j*.245
 if(age>1){
 E(h,0x301f25,j*.437,-.55,.852,.072,.16,.061).rotation.z=j*.41

 curls(h,j)
 }}
}})
export function curls(h,j){
 let locks=h.userData.locks??=[]
 for(let k=0;k<6;k++){
 let points=[]
 for(let i=0;i<=22;i++){
 let t=i/22,a=t*(11.7+k*.82)+k*1.52+j*.35
 points.push(new T.Vector3(j*(.926+.114*Math.sin(a)+.11*t-.028*k),.45-t*(1.85+.22*Math.sin(2*k)),.34-.18*k+.077*Math.cos(a)))
 }
 let tube=new T.TubeGeometry(new T.CatmullRomCurve3(points),40,.096,8,false)
 let o=new T.Mesh(tube,new T.MeshStandardMaterial({color:[0x36202a,0x4b2c2d,0x241925][k%3]}));h.add(o);locks.push(o)
 }}
export const prison={hat:false,sleeve:0x988b74,trim:0x62584d,dress({head:h,body:p,cloth:q,C,E,B}){
 C(p,0xa29580,0,.4,0,.35,.47,.86,.89);C(q,0x887968,0,0,0,.46,.54,.43,.9)
 B(p,0x66544a,0,.63,.338,.043,.31,.06)
 for(let j of [-1,1]){
 curls(h,j)
 for(let k=0;k<21;k++){
 let x=j*(.035+k%7*.092),y=-.79+.06*Math.floor(k/7)+x*x*.31
 E(h,0x4c3738,x,y,Math.sqrt(1-x*x-y*y),.013,.022,.015)
 }
 }
}}


