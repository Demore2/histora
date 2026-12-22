exec(open('patch4.py',encoding='utf-8').read().split("ed('env.js'")[0])
ed('env.js',[
("p=p*2.03+vec3(1.7,9.2,3.1);px*=2.03;","p=RM*p*2.03+vec3(1.7,9.2,3.1);px*=2.03;"),("p=p*2.07+vec3(4.7,1.2,7.1);","p=RM*p*2.07+vec3(4.7,1.2,7.1);"),
("float fb(vec3 p,float px,int n)","const mat3 RM=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64);\nfloat fb(vec3 p,float px,int n)"),
])
s=open('costumes.js',encoding='utf-8').read()
i=s.index("export function beard("); j=s.index("export function helmet(")
s=s[:i]+'''// one closed shell from ear to ear and under the chin, with rows of curls on it: no bare jaw from any side
export function beard(h,{E},c=beardC,full=1){
 let sm=(a,b,x)=>{let t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)},top=a=>-.69+.12*sm(.25,.6,a)+.62*sm(.62,1.35,a),dir=(a,y,R)=>{let q=Math.sqrt(Math.max(0,1-y*y));return [R*q*Math.sin(a),R*y,R*q*Math.cos(a)]}
 let P=[],I=[],n=52,m=12;for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){let a=(i/n*2-1)*1.95,t=top(Math.abs(a)),y=t+(-.995-t)*j/m;P.push(...dir(a,y,1.05+.05*Math.sin(j/m*Math.PI)*full))}
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){let a=i*(m+1)+j,b=a+m+1;I.push(a,a+1,b,b,a+1,b+1)}
 let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();let o=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:1,side:T.DoubleSide}));o.castShadow=true;h.add(o)
 for(let k=0;k<4;k++)for(let i=-8;i<=8;i++){let a=(i+(k%2)*.5)*.215,t=top(Math.abs(a)),y=t+(-.93-t)*(k+.15)/3.4,[X,Y,Z]=dir(a,y,1.07);if(Math.abs(a)>1.85)continue;let e=E(h,c,X,Y-.02,Z,.135,.13,.1);e.rotation.y=a}
 for(let i=-3;i<=3;i++)E(h,c,i*.15,-.9-.13*full+.03*i*i,.62,.13,.2*full,.16)
 for(let j of [-1,1])E(h,c,j*.17,-.4,.915,.185,.05,.06).rotation.z=-j*.2
}
'''+s[j:]
open('costumes.js','w',encoding='utf-8').write(s)
ed('sets.js',[
(";E(p,iceCap,X,h.point.y+.07,Z,.24+.1*rand(),.13,.26)",""),
("e*(.55+.5*vnoise(x*1.6,2)));p.setZ(i,z-.35+e*(.7*vnoise(x*1.1,4)-.3))","e*(.5+.22*fbm2(x*2.6,2)));p.setZ(i,z-.35+e*(.6*fbm2(x*.9,4)-.3))"),
("gtop:25,strata:1.1","gtop:25,strata:.45"),
("for(let j of [-1,1])for(let i=0;i<3;i++){let r=C(ship","for(let j of [-1])for(let i=0;i<3;i++){let r=C(ship"),
("dress:r=>spear(r)}","dress:r=>{spear(r);reach(r,1,.6,.3,.38,3)}}"),
("new T.Color(1.9,.72,.2)","new T.Color(1.15,.42,.11)"),("1.4,.1,.36,15)","1.4,.1,.36,3.5)"),
("export const passCrowd=","console.log('PY',[0,-19,-25,-31,-40,-50].map(z=>py(0,z).toFixed(1)).join());export const passCrowd="),
])
s=open('film.js',encoding='utf-8').read()
s=s.replace("green:{bg:'#c6d8ea',fog:.0022","green:{bg:'#c6d8ea',fog:.0017").replace("box:24,post:{ap:6,bloom:.14}}","box:24,post:{ap:2.2,bloom:.14}}")
s=s.replace("let u=s(d*1.6),th=s((d-.62)*5);put(old,.1,.75,.05+.25*th,d<.55?10:9,'idle',.2,by+.95);old.face.blind=true;","let u=s(d*1.6),th=s((d-.62)*5);old.face.blind=true;put(old,.1,.75,.05+.25*th,d<.55?10:9,'idle',.2,by+.95);")
i=s.index("   if(d<.74){let hy"); j=s.index("   men.slice(0,3).forEach((r,i)=>{r.spear.visible=false")
s=s[:i]+'''   let JY=by+.95+1.42-.34*u,JZ=1.72-.1*u; // held low in front of the chest, then slung out over the rail
   if(d<.7){let w=.03*sin(d*40)*u;handJar.visible=true;handJar.position.set(.1+w,JY,JZ);handJar.rotation.set(.3*u,.3,w*3);reachW(old,1,.46,JY-.02,JZ-.12,3);reachW(old,0,-.26,JY-.02,JZ-.12,3)}
   else{let k=d-.7;handJar.visible=true;handJar.position.set(.1+3.2*k,JY+7.5*k-9*k*k,JZ+13*k);handJar.rotation.set(-k*11,0,k*5);reachW(old,1,.7,JY+.85*s(k*9),1.55,0);reachW(old,0,-.45,JY+.7*s(k*9),1.55,0)}
'''+s[j:]
s=s.replace("put(old,-4.6,-15.4,.35,1,'idle',d,1.1);reach(old,1,.6,1.0+.1*sin(d*12),.3,3);old.face.blind=true","old.face.blind=true;put(old,-4.6,-15.4,.35,1,'idle',d,1.1);reach(old,1,.6,1.0+.1*sin(d*12),.3,3)")
s=s.replace("dir:[-2.6,1.2],spin:1.7,yaw:-.7,floorY:-1.6","dir:[-.7,-3.6],spin:-1.8,yaw:.15,floorY:-1.6").replace("up:4.2,dir:[-.7","up:3.9,dir:[-.7")
s=s.replace("burst(seaSplash,q-t0-.62,-3.1,.25,1.6,{size:1.2,spread:1.4,rise:2.4,life:.8,op:.6});view(.2,2.35+by,9.4-.5*q,.1-.08*q,.2,.3)","burst(seaSplash,q-t0-.5,-1.8,.4,-3.9,{size:1.1,spread:1.5,rise:2.8,life:.8,op:.75});view(.1,1.62+by,10.0-.5*q,.1-.08*q,.27,.3)")
s=s.replace("setScalar(.35+.75*s(k*4))","setScalar(.4+1.3*s(k*4))").replace("land=[.15,.4,.6,.8,1.05],at=[[-.55,1.35],[2.0,-.2],[-2.2,.7],[1.3,1.45],[.4,-1.3]]","land=[.15,.4,.6,.8,1.05],at=[[-.5,.75],[2.0,-.1],[-2.5,.3],[1.2,.95],[.5,-.75]]")
s=s.replace("key.position.set(-1.1,2.6,2.6);key.intensity=11*(1-dead*.96)","key.position.set(-1.6,2.6,3.4);key.intensity=7*(1-dead*.96)")
open('film.js','w',encoding='utf-8').write(s)
