from pathlib import Path
src=Path('Code/life.js').read_text(encoding='utf8')
src=src[:src.rindex('if(i%3==0){')]
src=src[:src.index('const cards=')]+src[src.index('let stage='):]
src=src.replace("from './rig.js'","from './rig21.js'")
rig=Path('Code/rig.js').read_text(encoding='utf8').replace('function face(other)', 'moods.push([.18,.047,.89,.092,0,.03,.021,.022])\nfunction face(other)')
Path('Code/rig21.js').write_text(rig,encoding='utf8')
src=src.replace('let t=Math.max(0,i/30)','let t=i<75?2+i/50:1+i/30')
src=src.replace("ride(shade,1.43,-13,1.39,2,.07+.013*sin(t*3))","ride(shade,n==0?-2.56+4.9*i/75:1.43,-13,1.39,2,n==0?i/21:.07+.013*sin(t*3))")
a=src.index(' pose(boy,-.391');b=src.index('if(n==1){',a)
src=src[:a]+""" let sec=i/30,k=i/75,pull=Math.pow(sin(PI*(sec+.04)*1.12),6)
 pose(boy,-.25,0,.12,3,'idle',sec*.44)
 boy.head.rotation.set(.052-.14*pull,-.19+.23*sin(4*sec),-.14*pull)
 boy.body.rotation.z=.066*sin(5*sec)
 collar.position.y=.73+.086*pull;collar.rotation.z=.067*sin(sec*8)
 for(let l of boy.limbs){
 let H=l.palm.position,J=l.elbow.position
 H.set(.83*l.i,.69+.086*pull+l.i*collar.rotation.z,.63);J.set(.84*l.i,.22+.14*pull,.35)
 join(l.upper,v(.348*l.i,.657,0),J);join(l.lower,J,H);join(l.cuff,J.clone().lerp(H,.78),H)
 }
 view(0,2.38,7.23-1.6*k,-.05+.079*k,.005)
}else{collar.position.y=.73;collar.rotation.z=0}
"""+src[b:]
src=src.replace('pose(K,0,0,-.11,second?2:9,\'idle\',t*.43)',"pose(K,0,0,-.11,12,'idle',t*.43);K.face.draw(12,0,.019*sin(d*2))").replace('K.head.rotation.x=.25-.44*s((d-1.35)/1.2)','K.head.rotation.x=.12-.31*s((d-.73)/1.03)')
src=src.replace("pose(oldK,0,0,.25,second?11:6,'idle',t*.25)","pose(oldK,0,0,.25,0,'idle',t*.25);oldK.face.draw(0,s((d-1.13)/1.62),0)")
src=src.replace('0,.65,0,.34,.32,.32','0,.63,0,.332,.234,.357').replace('i*.24,.89,0,.105','i*.217,.806,-.03,.057').replace('i*.14,.69,.261,.052','i*.14,.68,.29,.042').replace('0,.52,.256,.19,.121,.11','0,.54,.29,.178,.099,.149').replace('0,.58,.357,.06)','0,.588,.422,.054);for(let i of [-1,1])B(animal,0xfff9df,i*.032,.458,.412,.055,.116,.039)')
src=src.replace('lights.push(E(f,m,rand()*.56-.28,.26,rand()*.45-.23,.113,.39,.136))',"""let x1=rand()*.56-.28,z1=rand()*.45-.23
 if(p==stage[1]||p==stage[13]){
 let geom=new T.ConeGeometry(1,1,10,9),pos=geom.attributes.position
 for(let k=0;k<pos.count;k++){
 let a=pos.getY(k)+.5
 pos.setX(k,pos.getX(k)*(.63+sin(PI*a)*.69)+a*a*.43)
 pos.setZ(k,pos.getZ(k)*(.63+sin(PI*a)*.69))
 }
 m.color.setHex([0xff7020,0xffb32a,0xffe994][i%3])
 let o=new T.Mesh(geom,m);o.position.set(x1,.22,z1);o.scale.set(.112,.48,.107);f.add(o);lights.push(o)
 }else lights.push(E(f,m,x1,.26,z1,.113,.39,.136))""")
src=src.replace('o.scale.y=.35+.17*sin(t*9+j*14);o.position.y=o.scale.y*.78',"""if(n==1||n==13){
 o.scale.y=(.54+.148*sin(13*t+j*4)+.083*sin(22*t+j))*(j%3==2?.59:1)
 o.position.y=.48*o.scale.y;o.rotation.z=.22*sin(t*9+j*.63)+.113*sin(19*t)
 }else{o.scale.y=.35+.17*sin(t*9+j*14);o.position.y=o.scale.y*.78}""")
src=src.replace('R.render(scene,cam);ctx.drawImage(R.domElement,0,0)',"""let full=[0,1,3,8,13].includes(n)
 R.setScissorTest(!full)
 if(full)R.render(scene,cam)
 else{
 R.setScissor(0,1472,1080,448);R.render(scene,cam)
 R.setScissor(0,336,1080,336);R.shadowMap.autoUpdate=false;R.render(scene,cam);R.shadowMap.autoUpdate=true
 }
 ctx.drawImage(R.domElement,0,0)""")
src+="""
if(n==1||n==13){
 let f=fires.find(({f})=>f.parent===stage[n]).f
 let pt=f.localToWorld(v(0,.27,0)).project(cam)
 ctx.globalCompositeOperation='screen'
 haze(540*(1+pt.x),960*(1-pt.y),264,'rgba(255,131,18,',(.41+.059*sin(t*15))*f.scale.x)
 ctx.globalCompositeOperation='source-over'
}
if(full)return cv.toDataURL('image/jpeg',.98)
if(!window.strip){window.strip=document.createElement('canvas');strip.width=1080;strip.height=784}
let c=strip.getContext('2d')
c.drawImage(cv,0,0,1080,448,0,0,1080,448);c.drawImage(cv,0,1248,1080,336,0,448,1080,336)
return strip.toDataURL('image/jpeg',.98)
}
"""
Path('Code/rev21.js').write_text(src,encoding='utf8')
run=Path('Code/life.cjs').read_text(encoding='utf8').replace("life.html","rev21.html").replace("life.js","rev21.js")
run=run[:run.index('fs.writeFileSync(i<0')]+"""fs.writeFileSync('../QA/v21/b'+String(i).padStart(4,'0')+'.jpg',Buffer.from(data.split(',')[1],'base64'))
"""+run[run.index('if(i%60==0)'):]
Path('Code/rev21.cjs').write_text(run,encoding='utf8')



