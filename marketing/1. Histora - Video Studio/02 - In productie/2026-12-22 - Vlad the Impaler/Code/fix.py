p='Code/film.js'
f=open(p,encoding='utf8').read()
for a,b in [
("new T.Color('#ffedda'),new T.Color('#ffad43')","v(1,.92,.84),v(1,.68,.26)"),('+144)%120','+600)%120'),('4.35-t*t*1.14','5.24-t*t*1.48'),('3.33-t','3.86-t'),('if(t<3){label','if(t<1.5){label'),('if(t<6)label','if(t>=3&&t<6)label'),("[[3,'You","[[0,'Someone shot','your horse.'],[3,'You"),('shot(4,1.42,6.8-t*.37,2.62,1.02','shot(4,1.42,7.85-t*.37,2.62,.68'),('1.7,1.84,5.96-.83*u,.13,2.24','1.1,1.84,7.07-.75*u,.13,2.04'),('1.3,2.39,1.84','1.06,2.39,2.52'),('-1.48,2.81,1.79','-1.08,2.53,2.45'),('1.3,1.68,2.7','1.03,1.68,3.8'),('2.8,1.04,4.15','1.37,1.04,5.4'),('5.49-.55','6.47-.43'),('3.9-2*(t-38),3.7,14','5.3-2.6*(t-38),4.3,15.4'),('-.32,1.76,3.69','-.32,1.76,4.69'),('K.head.rotation.y=-.28*sin((t-28)*1.9)','K.head.rotation.y=-.35+.31*sin((t-28)*1.9)'),('t<24?5:t<31?7:9','t<24?5:t<31?7:9'),('t<35?8:11','t<35?8:1'),('K.root.position.x+=.59*q;J.root.position.x-=.59*q','K.root.position.x+=.39*q;J.root.position.x-=.39*q'),('A.position.copy(held(K,1));A.rotation','A.position.copy(held(K,1));A.position.y-=.36*(1-s(u));A.rotation'),('1.52-1.09*s(u)','1.56-.99*s(u)'),('t>=31&&t<35?76','t>=31&&t<35?83'),('Comment HISTORY for','Comment HISTORY'),('the full Genghis Khan story.','for the full Khan story.'),('let grade=',"""if(t>1.1&&t<6||t>=38&&t<42){
let hit=t<3,fade=hit?sin(PI*(t-1.1)/1.9):.52
for(let n=0;n<62;n++){
 let k=(n*.717+t*.64)%1,x=540+sin(n*45)*659+k*104,y=(hit?1270:1150)+cos(n*35)*115-k*236,r=75+154*k
 let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(226,188,135,'+(.24*fade*sin(k*PI))+')');g.addColorStop(1,'#e1be8500');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
}}
let grade=""")]:f=f.replace(a,b)
open(p,'w',encoding='utf8').write(f)

