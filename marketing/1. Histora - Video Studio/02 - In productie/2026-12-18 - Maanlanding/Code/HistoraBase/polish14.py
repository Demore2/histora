from pathlib import Path
p=Path('world14.js')
s=p.read_text(encoding='utf8')
s=s.replace("4.7-2.1*u","4.1-1.6*u").replace("6.7,30,endShot?-1.16:-3.05,endShot?2.7:5.1","6.7,32,endShot?-1.16:-3.61,endShot?2.7:5.62").replace("324,1190-24*u,3.91+.14*u","292,1180-24*u,3.66+.115*u").replace("at(759,1214,1,-.027)","at(799,1214,.88,-.027)")
s=s.replace("if(j===15)","if(j===15)").replace("if(j===24)Y=645","if(j===24)Y=604;if(j===15)Y=597").replace("if(j===31)Y=hy-152","if(j===31)Y=Math.max(266,hy-165)").replace("x=172-u*16","x=172-u*13").replace("j===0||j===33?180:141","j===0||j===33?182:132")
s=s.replace("if(j===33)Y=705","if(j===33)Y=696").replace("if(j===0)Y=716","if(j===0)Y=709")
s=s.replace("2:[-3+2*v,6.65,7,0,3.8,-13]","2:[-3+2*v,5.45,7,0,4.35,-13]").replace("3-u,5,5,0,4,-19","3-u,4.65,4,0,4,-19").replace("233,1145,4.6","jBack===17?810:233,1145,jBack===17?-4.3:4.6").replace("function back14(u){","function back14(u,jBack){").replace("at(jBack===17?810:233,1145,jBack===17?-4.3:4.6,.03+.035*sin(t*4))","at(jBack===17?810:233,1145,jBack===17?-4.3:4.6,.03+.035*sin(t*4),4.6)").replace("back14(u);","back14(u,j);")
s=s.replace("5-u:6.4-1.3*u","5-u:6.4-1.3*u").replace("6.4-1.3*u","7.2-2.1*u").replace("-13+4*u","-12.5+3.45*u").replace("5-16*u","8.2-15.5*u").replace("a?2.16-2.6*u:-1.9","a?2.16-2.6*u:-1.1").replace("a?9:5.2","a?9:6.2")
s=s.replace("let r=PI*Math.min(1,u*1.018)-1.51","let r=PI*(frameIndex-1012)/53-1.51")
s=s.replace("view(S,19.5*sin(r),1.6+.5*sin(u*PI),19.5*cos(r),0,Y+1.68,0)","""for(let [n,d] of grains14.entries()){
let a=n*2.39,f=(n*.6453+t*.84)%1,rad=.77+f*7.9,x=rad*cos(a),z=rad*sin(a)
d.position.set(x,height(x,z)+.02+(.08+n%9*.043)*sin(f*PI),z);d.rotation.y=-a;d.scale.set(.09+f*.23,.013,.012);d.visible=true}
view(S,20.2*sin(r),1.8+.6*sin(u*PI),20.2*cos(r),0,Y+1.68,0)
for(let d of grains14)d.visible=false""")
s+="""
let grains14=Array.from({length:190},(_,i)=>{let d=box(S,glow(i%2?'#b0a99d':'#e0dbca'),0,0,0,1,1,1);d.castShadow=false;d.visible=false;return d})
"""
p.write_text(s,encoding='utf8')

