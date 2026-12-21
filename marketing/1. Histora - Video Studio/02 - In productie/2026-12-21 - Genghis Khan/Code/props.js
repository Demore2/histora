import {E,C,B,poly,group,ink,gold,white,rod,join} from './rig.js'
import {Vector3 as V} from './three.module.js'
export function props(root){
 let seat=group(root),horse=group(root),sword=group(root),paper=group(root),wall=group(root),wood=0x6a3d31,hide=0x995137
 B(seat,wood,0,.54,-.208,.76,.12,.536,.05)
 for(let i of [-1,1])for(let j of [-1,1])B(seat,wood,i*.28,.246,j*.19-.208,.078,.494,.078,.06)
 B(paper,white,0,0,0,.736,.47,.035,.04)
 for(let i of [-1,1])B(paper,0xba9b70,.142*i,0,.024,.016,.54,.008).rotation.z=i*.55
 E(paper,0xab2826,0,0,.036,.064,.064,.018)
 for(let j=0;j<5;j++)for(let i=0;i<3;i++)if(j<4||i!=1)B(wall,0xb5a18a,1.52+.22*j+.081*(i%2),.142+i*.285,-.84,.215,.28,.39,.02)
 for(let i=0;i<3;i++)B(wall,0xb5a18a,1.52+.44*i,1,-.84,.215,.28,.39,.02)
 C(sword,wood,0,0,0,.038,.038,.35,1,.12)
 E(sword,gold,0,-.179,0,.067);B(sword,gold,0,.155,0,.412,.055,.098,.1)
 poly(sword,0xdbe4ec,[[-.067,.18],[-.046, .938],[0,1.066],[.065,.938],[.067,.18]],-.021,.042,.024)
 poly(sword,0x899aae,[[0,.18],[0,1.066],[.065,.938],[.067,.18]],.022,.003,0)
 let trunk=group(horse),neck=group(trunk,0,1.52,.645)
 E(trunk,hide,0,1.272,0,.401,.469,1.084,.046)
 E(trunk,0x2a5458,0,1.52,0,.447,.232,.598,.055)
 E(trunk,wood,0,1.701,0,.395,.103,.504,.07)
 E(neck,hide,0,.272,.355,.268,.692,.37,.045).rotation.x=.511
 E(neck,ink,0,.433,.148,.221,.713,.188).rotation.x=.473
 E(neck,hide,0,.745,.775,.247,.251,.521,.048).rotation.x=.49
 E(neck,wood,0,.525,1.174,.187,.178,.207,.05)
 E(trunk,ink,0,.96,-1.088,.173,.659,.155).rotation.x=.337
 let feet=[],reins=[]
 for(let i of [-1,1]){
 E(neck,hide,.14*i,1.021,.572,.063,.193,.085,.081).rotation.z=-i*.29
 E(neck,ink,.218*i,.811,.804,.046,.054,.051)
 E(neck,white,.255*i,.83,.814,.015)
 E(neck,ink,.111*i,.557,1.326,.025,.031,.023)
 E(neck,wood,.218*i,.677,.854,.033,.036,.418).rotation.x=.485
 reins.push(rod(trunk,wood,.018))
 for(let j of [-1,1]){
 let a=group(horse,i*.218,1.29,j*.739)
 E(a,hide,0,-.239,0,.139,.423,.172,.051)
 C(a,wood,0,-.861,0,.089,.057,.688,1,.073)
 C(a,ink,0,-1.218,.023,.085,.115,.141,1.32)
 feet.push([a,i,j])
 }}
 function ride(t,amount){
 trunk.position.y=amount*.045*Math.sin(t*2);neck.rotation.x=amount*.084*Math.sin(t*2+.6)
 for(let [a,i,j] of feet)a.rotation.x=amount*i*j*.433*Math.sin(t)
 for(let [idx,r] of reins.entries())join(r,new V((idx?1:-1)*.233,2.117,.605),new V((idx?1:-1)*.209,2.04,1.803))
 }
 return {feet,trunk,neck,seat,horse,sword,paper,wall,ride}
}



