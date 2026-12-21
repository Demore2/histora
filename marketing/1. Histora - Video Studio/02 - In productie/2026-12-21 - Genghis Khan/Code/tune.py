p='Code/film.js'
f=open(p,encoding='utf8').read().replace('A.position.y-=.36*(1-s(u));','').replace('if(t<1.5){label','if(t<3){label').replace('2.62,.68','2.62,1.96').replace('if(t>=36){A.position','if(t>=36.5){A.position').replace('if(t>=35){campaign',"""if(t>=19.5&&t<35.5){
let blade=K.pr.sword,amt=s((t-19.5)/1.32)*(1-s((t-35)/.5))
blade.quaternion.slerp(new T.Quaternion().setFromUnitVectors(v(0,1,0),v(-.22,.16+1.6*s((t-31)/4),1).normalize()),amt)
blade.scale.y=1+.38*amt
}else K.pr.sword.scale.y=1
if(t>=35){campaign""").replace('let a=t*1.62','let a=t*1.62').replace('else shot(4.2-(t-40),2.65,8.7,1.4,3.07,0)','else shot(14.4,2.1,5.1-(t-40)*1.8,1.44,2.67,0)').replace('let warm=',"""grass.position.z=t>=38&&t<42?-(t-40)*9.2:0
ground.material.map.offset.y=t>=38&&t<42?-(t-40)*9.2*17/230:0
let warm=""").replace('A.rotation.set(-1.57,0,.05)','A.rotation.set(-1.38,0,.12)').replace('.9*q+.34*(1-q),2.01+.44*sin(q*PI),A.position.z+3.36-2.37*q**5','.9*q+2.55*(1-q),1.85+.44*sin(q*PI),A.position.z+2.31-1.42*q**5').replace('for the full Khan story.','for Genghis Khan’s story.').replace('if(t>=3&&t<6)label','if(t>=3&&t<6)label').replace('if(t<4.5)shot','K.head.rotation.z+=.24*(1-u);if(t<4.5)shot')
f=f.replace('let K=man(0)', 'let K=man(0)').replace('let army=',"""let armour=group(J.body)
for(let i=-2;i<=2;i++)for(let j=0;j<4;j++)B(armour,0x354858,i*.141,.28+.13*j,.395-.028*i*i,.132,.122,.045,.05)
let army=""").replace('army.visible=false','armour.visible=t>=38;army.visible=false')
open(p,'w',encoding='utf8').write(f)
p='Code/motion.js'
f=open(p,encoding='utf8').read().replace(' join(l.upper',' if(act=="pickup")H.y-=.34*(1-smooth(u))\n join(l.upper')
open(p,'w',encoding='utf8').write(f)

