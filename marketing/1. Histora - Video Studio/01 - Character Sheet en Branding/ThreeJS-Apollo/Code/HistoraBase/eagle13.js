M.clear()
const coal='#161b27',al='#c8cbd0',honey='#dc862a',ivory='#fff4d8'
let glitter=canvas(512,512);g=glitter.getContext('2d')
rect('#c67921',0,0,512,512)
for(let i=0;i<10000;i++){let x=rand()*512,y=rand()*512,a=rand()*6.28,r=rand()*39
p(['#ffcc64','#ffefad','#974812','#ed9c33','#5b2916'][i%5],[x,y,x+r*cos(a),y+r*sin(a),x+6*cos(a+2),y+6*sin(a+2)])}
let film=new T.CanvasTexture(glitter);film.colorSpace=T.SRGBColorSpace
let gilt=new T.MeshStandardMaterial({map:film,bumpMap:film,bumpScale:.035,roughness:.48})
let strut=(A,a,b,r=.04,c=al)=>rod(A,c,a,b,r)
let block=(c,x,y,z,w,h,d)=>box(M,c,x,y,z,w,h,d)
let ring=(c,y,r,s,h,n=32)=>tube(M,c,0,y,0,r,s,h,n)
ring(coal,1.93,2.14,2.14,1.59,8).rotation.y=PI/8
ring(coal,2.78,1.68,1.86,.19,8)
for(let k=0;k<8;k++){
let A=new T.Group();A.rotation.y=k*PI/4;M.add(A)
for(let i of [-1,1]){
box(A,gilt,i*.415,1.94,1.99,.806,1.49,.136)
for(let y of [1.24,2.64])box(A,honey,i*.409,y,2.061,.8,.04,.05)
box(A,coal,i*.824,1.93,2.062,.047,1.5,.04)
}
box(A,coal,0,2.64,2.09,1.58,.15,.06)
if(k%2===0){
tube(A,honey,0,.1,4.27,.28,.6,.16,32);tube(A,coal,0,.035,4.27,.61,.58,.053,32)
strut(A,[0,.15,4.27],[0,2.5,2.15],.11,al)
strut(A,[0,1.18,3.34],[0,2.52,2.12],.193,gilt)
for(let u of [.25,.42,.78,.96])strut(A,[0,.15+2.35*u,4.27-2.12*u],[0,.21+2.35*u,4.22-2.12*u],u<.42?.133:.21,coal)
for(let i of [-1,1]){
strut(A,[i*1.41,1.22,1.54],[0,.64,3.82],.074,honey)
strut(A,[i*1.41,1.22,1.54],[0,2.59,2.2],.06,al)
strut(A,[i*.96,1.04,2.25],[0,1.16,3.36],.035,coal)
}
}}
ring(coal,.78,.38,.71,.88);ring(al,.35,.72,.72,.065)
for(let i=0;i<8;i++)ring(coal,.42+i*.087,.69-i*.032,.71-i*.032,.03)
block(coal,0,4.02,-.6,3.29,2.35,2.24)
block(al,0,4.28,-1.62,2.62,1.99,.48)
block(al,0,5.25,-.17,1.79,.65,1.95)
ring(coal,5.65,.65,.66,.23)
ring(al,5.81,.68,.68,.11)
let pod=tube(M,al,0,4.24,1.03,1.56,1.56,1.66,8);pod.rotation.x=PI/2;pod.rotateY(PI/8)
function plate(c,z,xy){let shape=new T.Shape();xy.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();let m=mesh(M,new T.ShapeGeometry(shape),c,0,0,z);m.material.side=T.DoubleSide}
for(let i of [-1,1]){
let wing=tube(M,i>0?coal:'#9399a1',i*1.61,4.11,-.11,.69,.76,1.66,10);wing.rotation.x=PI/2
block(coal,i*1.53,3.48,.29,.88,1.08,1.34)
block(al,i*1.51,4.91,.37,.45,.69,1.42).rotation.z=i*.22
plate('#838b99',1.875,[[i*.16,4.03],[i*1.41,4.14],[i*1.38,4.94],[i*.52,5.37]])
plate(coal,1.89,[[i*.26,4.94],[i*1.29,4.94],[i*1.24,4.18],[i*.92,4.23]])
plate('#244356',1.9,[[i*.39,4.88],[i*1.22,4.88],[i*1.18,4.26],[i*.95,4.31]])
plate('#6393ad',1.91,[[i*.5,4.86],[i*1.11,4.86],[i*.78,4.62],[i*.66,4.69]])
block(ivory,i*.91,5.075,1.99,1.11,.065,.37).rotation.z=i*.015
block(coal,i*1.11,3.66,1.89,.43,.65,.09)
for(let n=0;n<6;n++)block(al,i*1.11,3.43+n*.091,1.95,.38,.023,.04)
block(coal,i*2.03,4.88,.75,.45,.48,.56)
for(let s of [-1,1]){
tube(M,coal,i*2.03,4.88+s*.384,.15+s*.054,.15-s*.054,.31)
strut(M,[i*2.03,4.88,.74],[i*2.03,4.88,.74+s*.53],.12,coal)
}
strut(M,[i*.98,5.25,.04],[i*1.69,6.62,.24],.032)
tube(M,ivory,i*1.69,6.62,.24,.14,.12,.15)
strut(M,[i*.36,2.87,2.32],[i*.36,.56,4.4],.044)
}
block(coal,0,3.52,1.91,1.21,1.15,.12);block(ivory,0,3.52,1.99,1.08,1.03,.08);block(al,0,3.51,2.04,.93,.87,.04)
for(let i of [-1,1])block(coal,i*.38,3.49,2.08,.04,.19,.05)
block(gilt,0,2.89,2.17,1.52,.13,1.14)
for(let i=0;i<10;i++)strut(M,[-.39,2.77-i*.24,2.41+i*.216],[.39,2.77-i*.24,2.41+i*.216],.037)
let flag=new T.Group();flag.rotation.y=-PI/4;M.add(flag)
for(let j=0;j<13;j++)box(flag,j%2?ivory:'#ba252a',0,2.39-j*.049,2.09,1.17,.05,.024)
box(flag,'#223b70',-.326,2.245,2.12,.52,.345,.034)
for(let i=0;i<24;i++)box(flag,white,-.54+i%6*.084,2.12+Math.floor(i/6)*.078,2.15,.028,.026,.01)
let bowl=new T.Group();M.add(bowl);bowl.position.set(-.86,5.91,.77);bowl.rotation.x=1.04;bowl.rotation.z=.39
let dish13=mesh(bowl,new T.SphereGeometry(.64,32,12,0,PI*2,PI/2,PI/2),ivory,0,0,0);dish13.scale.y=.39;dish13.material.side=T.DoubleSide
for(let i=0;i<3;i++)strut(bowl,[.59*cos(i*2.094),0,.59*sin(i*2.094)],[0,.41,0],.017,coal)
tube(bowl,coal,0,.41,0,.07,.07,.11)
strut(M,[-.86,5.33,.68],[-.86,5.88,.77],.044)
let probes=[0,PI,PI/2].map(a=>strut(M,[4.27*cos(a),0,4.27*sin(a)],[4.27*cos(a),-1.7,4.27*sin(a)],.022))
for(let i of [-1,1]){
strut(M,[i*.19,5.03,1.94],[i*1.32,5.03,1.94],.03)
strut(M,[i*.22,4.99,1.93],[i*.92,4.19,1.93],.026)
strut(M,[i*1.34,4.96,1.91],[i*1.34,4.07,1.91],.026)
strut(M,[i*.69,3.98,1.92],[i*.69,3.07,1.92],.027)
for(let n=0;n<6;n++)block(coal,i*.6,3.14+n*.14,2,.026,.026,.04)
block(al,i*1.76,3.75,1.12,.42,1.25,.17)
strut(M,[i*1.82,3.12,1.26],[i*1.82,4.37,1.26],.042,coal)
block(white,i*1.66,4.39,1.29,.49,.11,.08)
}
let jet=new T.Group();M.add(jet);jet.position.y=.33
for(let i=0;i<6;i++){
let geom=new T.CylinderGeometry(.56-i*.046,.95-i*.18,1,32,8,true)
let m=mesh(jet,geom,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;void main(){gl_FragColor=vec4(mix(vec3(1.,.29,.04),vec3(.76,.88,1.),pow(v.y,4.)),.34*v.y*v.y);}'}),0,-.5,0)
m.castShadow=false;m.scale.y=1-i*.061;m.position.y=-m.scale.y*.5}
let fire=new T.PointLight('#ff8c40',6,5);M.add(fire);fire.position.y=-.3
let spray=[],dt=new T.CanvasTexture(dust)
for(let i=0;i<125;i++){let s=new T.Sprite(new T.SpriteMaterial({map:dt,transparent:true,depthWrite:false}));S.add(s);spray.push(s)}
function flight(q,Y,X,j){
for(let m of probes){m.scale.y=Math.min(1,Y/1.7);m.position.y=-.85*m.scale.y}
jet.scale.y=Math.min(Y+.3,4.6+.24*sin(q*37));jet.visible=q<58.67;fire.intensity=jet.visible?7+sin(q*44):0
for(let [i,s] of spray.entries()){s.visible=M.visible&&q<59.8&&j!==0
let f=(i*.618+q*.96)%1,r=f*9,a=i*17.41,x=X+r*cos(a),z=r*sin(a)
s.position.set(x,height(x,z)+.13+sin(PI*f)*(.21+i%6*.09),z);s.scale.set(1.6+f*4,.44+f*.79,1);s.material.opacity=(1-f)*Math.min(1,5/Y)*(1-E(58.65,59.78))}
}

