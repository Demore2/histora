import {join,group,E,C,B,ink,gold} from './rig.js'
import {Vector3 as V} from './three.module.js'
import {props} from './props.js'
const {sin,cos,PI:P,sqrt,max,min}=Math,T=2*P
function smooth(x){x=min(1,max(0,x));return x*x*(3-2*x)}
export function animate(r){
 let {root,body,head,limbs,cloth,face}=r,pr=props(root)
 let sheath=group(root)
 C(sheath,0x44303a,0,-.452,0,.074,.061,.92,.68,.054)
 for(let y of [-.03,-.91])C(sheath,gold,0,y,0,.08,.08,.058,.8)
 sheath.position.set(.526,.988,-.143);sheath.rotation.set(.89,0,-.34)
 return function pose(action='idle',u=0,yaw=0,mood=null,still=false){
 let run=action=='run',walk=run||action=='walk',sit=action=='sit',ride=action=='ride',shock=action=='startle',turn=action=='turn',point=action=='point',draw=action=='draw',letter=action=='letter',vest=action=='vest'
 let t=T*u,breathe=still?0:sin(t),hit=shock?smooth((u-.17)*9)*(1-.75*smooth((u-.52)*2.1)):0
 let q=point?(still?1:smooth((u-.13)*3.9)*(1-smooth((u-.76)*4.3))):0
 let sitting=sit?smooth((u-.12)*2.1):0,spin=turn?smooth((u-.11)*1.31):0
 let pull=draw?smooth((u-.16)*2.32):0,raise=draw?smooth((u-.6)*3.1):0
 let hip=.951+(walk?(run?.087:.042)*(-cos(2*t-.38)):ride? .051*breathe:.017*breathe)-.342*sitting-.122*hit-(run?.069:0)
 if(ride)hip=1.873+(still?0:.065*sin(t*2))
 let tilt=(run?.195:walk?.046:.011*breathe)-.16*hit+.173*sin(sitting*P)+(ride?.051:0)
 root.rotation.y=yaw+spin*T
 body.position.set(walk?.033*sin(t):0,hip,0);body.rotation.set(tilt,walk?.078*sin(t):0,walk?.028*sin(t):-.038*q)
 cloth.rotation.x=(walk?.095*sin(t):.036*breathe)+sitting*.19
 cloth.rotation.z=walk?.063*cos(t):0
 head.rotation.set(-tilt*.72-.069*hit+.045*sitting,turn?.47*sin(spin*T):q*.46+.023*breathe,shock?-.116*hit:-.034*breathe)
 face.draw(mood??(hit>.3?4:q>.2||run||draw?9:ride?2:sitting>.7?11:0),still||shock?0:max(0,1-Math.abs((u%1)-.68)*23),q*.038)
 for(let [k,on] of Object.entries({horse:ride,seat:sit,sword:draw,paper:letter,wall:point&&still}))pr[k].visible=on
 sheath.visible=draw
 pr.ride(t,still?0:1);pr.paper.position.set(.019,1.177,.547);pr.paper.rotation.z=.137
 let direction=new V(0,-1,0).applyEuler(sheath.rotation).lerp(new V(.76,.65,0),raise)
 direction.x+=1.38*sin(P*raise)
 pr.sword.quaternion.setFromUnitVectors(new V(0,1,0),direction.normalize())
 let grip=new V(.526,.988,-.143).add(new V(0,.159+pull*.919,0).applyEuler(sheath.rotation))
 // Tilt the extracted blade up from the line of the scabbard.
 if(raise)grip.lerp(new V(.979,1.624,.397),raise)
 pr.sword.position.copy(grip)
 for(let l of limbs){
 let {i,palm,thigh,shin,knee,boot,hands,elbow,upper,lower,cuff}=l
 let a=((u+(i>0?.5:0))%1+1)%1,stance=run?.348:.5,stride=run?.39:.331
 let k=max(0,(a-stance)/(1-stance)),lift=sin(P*k)
 let z=walk?stride*(a<stance?1-2*a/stance:-cos(P*k)):0
 let A=new V(i*.168+body.position.x,hip,0)
 let F=new V(i*(.235+(ride?.287:0)+hit*.093),.096+(walk?lift*(run?.358:.153):0),z+.615*sitting)
 if(ride)F.set(.493*i,hip-.681,.123)
 if(turn){F.y+=.117*Math.abs(sin(spin*P*4));F.z=.112*i*sin(spin*P*4)}
 let K=A.clone().lerp(F,.5),v=F.clone().sub(A),bend=sqrt(max(0,(walk||ride||sit?.47:.431)**2-v.lengthSq()/4))
 K.addScaledVector(new V(0,v.z,-v.y).normalize(),bend)
 knee.position.copy(K);join(thigh,A,K);join(shin,K,F);boot.position.copy(F)
 boot.rotation.set(walk?lift*(run?1.06:.48)*(1-k):0,i*.133,0)
 let S=new V(i*.348,.657,0),H=new V(i*(.644+hit*.391),.022+.02*breathe+hit*.932,.098+hit*.26)
 let swing=i*cos(t)
 if(walk)H.set(i*(.593+(run?.045:0)),.112+(run?.19:.076)*swing*swing+.139*(run?1:0),swing*(run?.646:.451)+.083)
 if(sit)H.lerp(new V(i*.429,.056,.512),sitting)
 if(ride)H.set(i*.237,.296,.612)
 if(vest&&i<0)H.set(-.018,.364,.438)
 if(letter)H.set(i*.298,i<0?.429:.288,.594)
 if(point&&i>0)H.lerp(new V(1.111,.606,.206),q)
 if(draw&&i>0)H.copy(grip).sub(body.position)
 let J=S.clone().lerp(H,.5),factor=sqrt(max(0,.384**2-S.distanceToSquared(H)/4))
 let axis=H.clone().sub(S).normalize(),dir=new V(i*.686,-.72,-.44)
 if(vest||letter||ride)dir.set(i*1.27,-.72,.091)
 dir.addScaledVector(axis,-axis.dot(dir)).normalize();J.addScaledVector(dir,factor)
 if(J.z<.319&&Math.abs(J.x)<.486)J.x=i*.486
 join(upper,S,J);join(lower,J,H);join(cuff,J.clone().lerp(H,.779),H)
 elbow.position.copy(J);palm.position.copy(H)
 let mode=q>.36&&i>0?2:draw&&i>0||ride||letter?3:hit>.26?0:1
 hands.forEach((v,n)=>v.visible=mode===n)
 palm.rotation.set(0,0,mode==2?-1.48:mode==0?-i*.59:P)
 }
 }
}



