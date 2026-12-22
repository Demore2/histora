exec(open('patch4.py',encoding='utf-8').read().split("ed('env.js'")[0])
ed('env.js',[
("return .62*rid(vec3(w.x*.55,w.y*.95,w.z*.55),px*.95,6)+.38*fb(w*1.9,px*1.9,5);","return .40*rid(w*vec3(.5,.8,.5),px*.8,6)+.27*rid(w*vec3(1.05,.32,1.05)+9.,px*1.05,5)+.33*fb(w*1.7,px*1.7,5);"),
("normalize(n-g*.75*q2.y)","normalize(n-g*.62*q2.y)"),
])
ed('sets.js',[
("return .8*(fbm2(x*.05,z*.05)-.5)*sm(8,40,hypot(x,z))+sm(34,110,d)*(13*fbm2(x*.018,z*.018)+7)+sm(88,250,d)*(150*ridge(x*.0085+1.3,z*.0085+6.1)+34)*(.62+.38*sm(150,20,abs(x+12)))}",
"""let v=0,wx=x+26*(fbm2(x*.017+3,z*.017)-.5)+9*(fbm2(x*.06,z*.06+5)-.5),wz=z+26*(fbm2(x*.017,z*.017+9)-.5)+9*(fbm2(x*.06+7,z*.06)-.5)
 for(let [px,pz,h,r] of [[-26,-255,118,120],[58,-275,102,115],[-112,-270,98,115],[128,-255,84,100],[14,-205,56,66],[-72,-195,50,66],[82,-190,44,62],[-160,-230,70,90]]){let q=hypot(wx-px,(wz-pz)*1.05)/r,a=Math.atan2(wz-pz,wx-px),k=h*max(0,1-q)**1.12*(1+.2*sin(a*5+px)*min(1,q*2));v=max(v,k)+.18*min(v,k)}
 return .8*(fbm2(x*.05,z*.05)-.5)*sm(8,40,hypot(x,z))+sm(34,120,d)*(9*fbm2(x*.018,z*.018)+3)+v+sm(12,50,v)*16*(ridge(x*.03,z*.03)-.4)}"""),
("line:62,soft:16,slope:.6,grass:'#3f6f1c',grass2:'#79a032',gtop:36","line:47,soft:13,slope:.56,grass:'#3f6f1c',grass2:'#6f9632',gtop:25"),
(".filter(q=>q[1]<34),0)",".filter(q=>q[1]<24),0)"),
("o.position.copy(h.point).y+=.06","o.position.copy(h.point).y+=.1"),("E(p,icyM,X,h.point.y+.02,Z,r*1.3,.09,r*1.3)","E(p,iceCap,X,h.point.y+.07,Z,.24+.1*rand(),.13,.26)"),
("let ray=new T.Raycaster","let ray=new T.Raycaster,iceCap=new T.MeshStandardMaterial({color:0xdcecf8,roughness:.35})"),
("rock:'#c9ab70',rock2:'#a58450',warm:'#d8bd86',grass:'#a99142',grass2:'#c9ac5c'","rock:'#b59f7c',rock2:'#8d7858',warm:'#c4b08c',grass:'#948a58',grass2:'#b3a270'"),
("fire(temple,.78,1.0,.05,.74,22)","fire(temple,.78,1.0,.05,.74,9)"),
])
ed('beasts.js',[("(.74+.5*m)*(1.-.3*f)","(.88+.24*m)*(1.-.15*f)"),("smoothstep(.4,.7,m));vec3 q=oP","smoothstep(.4,.8,m)*.6);vec3 q=oP")])
ed('film.js',[
("ledgeCrowd.set(i,-26.6+g*6.05+(i%5)*.95+w*1.5,.08+.08*abs(sin(w*9+i)),-.25+.75*(i%2),PI/2,.92)","i<14?ledgeCrowd.set(i,[-16.8,-10.7,-4.5,1.6,7.8,14,20][i>>1]+(i%2?.62:-.62)+w*1.5,.08+.08*abs(sin(w*9+i)),i%2?.35:-.1,PI/2):ledgeCrowd.set(i,0,-90,0)"),
("key.intensity=13+2.2*sin(d*17)","key.intensity=7+1.2*sin(d*17)"),
("if(z>(l?2.2:5.2))continue","if(z>(l?2.2:5.2)||z>2&&abs(rr*sin(a))<1.5)continue"),
("0,2.15,-3,50);shake(.022,d)","0,2.15,-3,50);shake(.022,d);setPost({fd:7.5,ap:5})"),
])
