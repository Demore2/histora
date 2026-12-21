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
 for(let k=0;k<3;k++)for(let i=0;i<7;i++)E(h,age==3&&k==0?0x817176:0x36212a,j*(.937+.058*Math.sin(i*2+k)),.24-i*.226,.24-.33*k,.171,.235,.22)
 }}
}})
