const cuts=[[5,1,13,"Street push","grin"],[6.42,0,10,"Oven rack in","paddle"],[8.29,0,4,"Face arc left","counts two"],[10.52,0,5,"Crust macro tilt","smoke"],[11.48,1,3,"Sky whip","summit"],[13.01,2,6,"Summit rise","cloud"],[14.64,2,0,"Bay pullback","pine canopy"],[17.45,1,18,"Boots low","impact"],[19.35,1,18,"Hand follow","lift"],[20.48,1,14,"Reaction close","weigh"],[22.62,0,23,"Reverse oven","reach"],[24.45,1,0,"Roof tiles","knock"],[26.27,1,0,"Ridge pan","second hit"],[27.24,1,0,"Rafters tilt","sag"],[29.55,1,17,"Paddle fall","recoil"],[30.91,1,16,"Run tracking","sprint"],[32.26,2,0,"Fleet wide","oars"],[33.36,2,23,"Deck portrait","Pliny"],[34.97,2,0,"Ship turn","rescue"],[37.28,2,1,"Night coast","Pliny"],[39.38,2,8,"Dawn shore","collapse"],[40.61,2,19,"Beach close","still"],[41.99,2,0,"Mountain","surge"],[44.26,1,0,"Empty street","ash"],[46.17,3,0,"Ash dissolve","buried"],[48.36,3,0,"Bar lift","door"],[50.15,3,0,"Reveal","lamp"],[53.04,3,0,"Charred crust","charcoal"],[54.52,2,20,"Road survivor","look back"],[55.6,3,0,"Oven pullback","bread"],[57,2,21,"Silent close","nod"],[60.5,0,0,"End",""]],caps=[[5.04,"It's 79 AD,"],[6.26,"and you've just"],[7.18,"loaded the oven."],[8.39,"Now there are"],[9,"two things smoking."],[10.65,"Your oven."],[11.54,"and Mount Vesuvius."],[13.1,"A cloud"],[13.66,"shoots up,"],[14.66,"then spreads out"],[15.62,"like the branches"],[16.28,"of a pine tree."],[17.6,"A stone"],[18.16,"lands at your feet."],[19.55,"You pick it up."],[20.46,"It's so light,"],[21.3,"you barely feel it."],[22.78,"So you go"],[23.42,"back for the bread."],[24.59,"One stone"],[25.22,"hits the roof,"],[26.38,"then another."],[27.32,"Then the whole"],[27.94,"roof starts to"],[28.9,"sag."],[29.69,"You drop"],[30.06,"your bread paddle"],[30.82,"and run"],[31.34,"for the sea."],[32.4,"Across the bay,"],[33.4,"Admiral Pliny"],[34.14,"is sailing"],[34.66,"straight toward"],[35.52,"the eruption"],[36.02,"to rescue people."],[37.46,"That night,"],[38.24,"he's in Stabiae."],[39.51,"The next morning,"],[40.62,"he dies"],[40.98,"on the beach."],[42.06,"A wave of"],[42.82,"scorching ash"],[43.88,"and gas"],[44.5,"sweeps through"],[45.32,"Pompeii."],[46.36,"Nearly 18"],[47.22,"centuries later,"],[48.5,"excavators"],[49.02,"open your oven."],[50.34,"All 81"],[51.18,"loaves are"],[51.92,"still inside."],[53.23,"Burned to charcoal."],[54.66,"You left."],[55.76,"The bread stayed."],[57.16,"Comment HISTORY"],[58.14,"and I'll send you"],[58.64,"the link"],[58.92,"to Histora."]]
let sceneNo,base,size,lean,focus,show,sunLight,farShip,props=[],roof=[],stones=[],paddle,door,shore,front,smallRock,nightLight
function reset(n){
build(n);last=n
props=[];roof=[];stones=[];front=new T.Group();S.add(front)
if(n===1){
smallRock=item('#ad9684',-.46,.09,.05,.107,.09,.097,stone)
for(let a=-10;a<=10;a++){
let row=new T.Group();S.add(row);row.position.x=a*.222
for(let j=0;j<8;j++){
let m=item((a+j)%3?'#ae4726':'#cc6436',0,3+j*.066,-j*.31,.22,.087,.33,cube,row);m.rotation.x=.21
let ridge=item('#db7143',.098,3.053+j*.066,-j*.31,.042,.044,.177,ball,row);ridge.rotation.x=.21}
item('#562c23',0,2.88,-1.02,.216,.2,2.39,cube,row).rotation.x=.21;roof.push(row)}
for(let j=0;j<155;j++){let r=.04+rand()*.082;stones.push([item(j%2?'#8f807a':'#d7c1aa',0,0,0,r,r*.79,r,stone),j===0?-.2:j===1?.37:rand()*3-1.5,j<2?-.77:rand()*-2,j===0?25.32:j===1?26.66:27.41+rand()*1.26,r])}
paddle=new T.Group();S.add(paddle)
item('#b56a35',0,.19,0,.074,1.12,.071,cube,paddle)
item('#e29852',0,.91,0,.37,.548,.059,cube,paddle)
for(let i of [-1,1])item('#aa5935',i*.102,.91,.032,.013,.412,.012,cube,paddle)
}
if(n===1)pumice()
if(n===2){
let c=canvas(720,1080),tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;hero={c,tex,m:boat,id:0}
shore=new T.Group();S.add(shore)
item('#ae8156',0,.022,3.5,14,.54,7,cube,shore).rotation.x=-.088
for(let j=0;j<160;j++){let r=rand()*.067;item('#644036',rand()*6-3,.12+rand()*.03,1.4+rand()*.6,r,r,r,stone,shore)}
nightLight=new T.Group();S.add(nightLight)
item('#713820',-.84,.85,1.5,.071,1.45,.07,cube,nightLight)
item('#47313a',-.84,1.53,1.5,.16,.18,.16,cube,nightLight)
item(new T.MeshBasicMaterial({color:new T.Color(14,4,.2)}),-.84,1.72,1.5,.082,.21,.08,ball,nightLight)
}
if(n===3){
door=new T.Group();S.add(door);door.position.set(-.83,1.52,2.68)
for(let j=0;j<10;j++)item(j%2?'#4b3836':'#433438',.084+j*.167,0,0,.166,1.58,.052,cube,door)
for(let j of [-1,1]){item('#241d29',.84,j*.42,.056,1.68,.083,.061,cube,door)
for(let k=0;k<8;k++)item('#936744',.1+.205*k,j*.42,.096,.026,.026,.02,ball,door)}
item('#ae7d47',1.33,0,.11,.08,.28,.09,cube,door)
}
}
function move(cam,look){C.position.set(...cam);C.lookAt(...look);focus=C.position.distanceTo(new T.Vector3(...look))}
function shot(i){
t=i/30;sceneNo=cuts.findLastIndex(x=>x[0]<=t);let j=sceneNo,[start,n,mood]=cuts[Math.max(0,j)],u=(t-start)/(cuts[j+1][0]-start),v=ease(u)
if(i<150){n=0;j=-1;sceneNo=-1}
if(n!==last)reset(n)
base=[0,0,0];size=1;lean=0;show=[0,1,2,7,8,9,10,14,15,17,19,20,21,28,30].includes(j)
let mode='line';override=mood;front.visible=j===22||j===23
if(n===0){fire.intensity=1.77+.21*sin(11*t)}
if(n===1){
let hit=j>=11&&j<=13
for(let [m,r,a] of rocks){m.visible=(j===14&&a>.45||j===15||j===23||j===28||j===30)
let fall=(t*1.35+a)%1;m.position.y=r+(a<.45&&j<=15?4*(1-fall*fall):0);if(a<.45&&j===15&&Math.abs(m.position.x)<.64)m.visible=false;m.rotation.y=t*a}
for(let row of roof){row.visible=hit;row.position.y=-.64*E(28.24,29.52)*Math.exp(-(row.position.x**2)*1.62);row.rotation.z=1.65*row.position.x*Math.exp(-1.62*row.position.x*row.position.x)*E(28.24,29.52)}
for(let [m,x,z,at,r] of stones){m.visible=hit&&t>at-.56;let dt=t-at
m.position.set(x,3.05-.21*z+r+(dt<0?-dt*5:Math.max(0,dt*1.4-6*dt*dt))-.64*E(28.24,29.52)*Math.exp(-x*x*1.62),z);m.rotation.x=Math.min(0,dt)*6}
paddle.visible=j===14||j===15
let fall=E(29.95,30.55);paddle.position.set(.46+.15*fall,.94-.89*fall+.1*sin(fall*PI),-.07+.36*fall);paddle.rotation.set(-1.57*fall,0,-.18+.16*fall)
smallRock.visible=(j===7||j===8)&&t<19.78
let dt=t-18.33;smallRock.position.y=.091+(dt<0?-dt*3.8:Math.max(0,dt*1.84-5*dt*dt));smallRock.rotation.z=Math.min(dt,.36)*7
}
if(n===2){
let shoreShot=j>=19&&j<=21||j>=28
shore.visible=shoreShot;nightLight.visible=j===19
nightLight.scale.y=1+.022*sin(26*t)
boat.visible=farShip.visible=j>=16&&j<=21||j>=28
boat.position.set(j>=28?-3.41:shoreShot?-1.4:.35*(t-34),0,j>=28?-9.2:shoreShot?-6:-(t-34)*.35)
boat.rotation.y=shoreShot?-.8:-.49+.15*(t-34)
let data=window.waves
let h=(x,z)=>data[((Math.round(z*144/38)+288)%144)*144+(Math.round(x*144/38)+288)%144]
let {x,z}=boat.position
boat.position.y=h(x,z)*.82;boat.rotation.z=(h(x+2,z)-h(x-2,z))*.22;boat.rotation.x=(h(x,z-.6)-h(x,z+.6))*.3
farShip.position.y=h(-4,-8);farShip.rotation.z=.035*sin(t*4)
for(let m of boat.children)if(m.scale.z===1.35){m.rotation.x=.41+.095*sin(t*4);m.rotation.y=.35*cos(t*4)}
let U=seaMesh.material.uniforms;U.waves.value.image.data.set(data);U.waves.value.needsUpdate=true;U.t.value=t;U.center.value.set(x,z)
fire.position.set(-.84,1.77,1.56);fire.intensity=j===19?4:0
sunLight.intensity=j===19?.16:4.2
skyDome.material.uniforms.uZen.value.set(...(j===19?[.05,.05,.22]:[.22,.28,.46]));skyDome.material.uniforms.uHor.value.set(...(j===19?[.16,.16,.31]:[1,.76,.58]))
}
if(n===3){door.visible=j<=25;door.rotation.y=-1.67*E(48.72,50.08);door.children.at(-1).rotation.z=1.55*E(47.62,48.5);fire.intensity=j<=25?3.5:3.35; if(j<=25){fire.position.set(.36,1.95,3.56).lerp(new T.Vector3(-.32,1.51,1.72),E(49.52,50.14))}else fire.position.set(-.32,1.51,1.72)}
switch(j){
case -1:show=true;override=-1;fire.intensity=1.65+.14*sin(t*9)+.25*sin(t*16);u=t/5
if(i<94)move([-.23+.54*u,1.235+.22*u,4.45-.83*u],[0,1.39,0]);else move([-.87+.83*u,1.70,3.35-.47*u],[0,1.59,0]);focus=C.position.z;break
case 0:move([-.84+u,1,4.7-u],[0,1.22,0]);break
case 1:move([.27-.44*u,1.86,3.8-.35*u],[0,1.22,1.12]);break
case 2:move([.48-u*.64,1.48,2.77-.22*u],[0,1.55,0]);if(u>.58)override=12;break
case 3:move([.36-.4*u,1.29,3.12],[0,.91,2.12]);break
case 4:move([.18,1.54,1.6],[3,9+4*v,-33]);break
case 5:move([4-u*2,4.3,-13],[4,10+4*u,-34]);break
case 6:move([3-4*u,6,-13+10*u],[3,13.3,-34]);break
case 7:move([-.52+.31*u,.46,1.96],[ -.26,.35-.11*v,0]);break
case 8:move([-.84,.5+u,1.6+.7*u],[-.41,.2+.97*E(19.77,20.44),0]);break
case 9:move([-.62+.51*u,1.46,2.57],[ -.17,1.39,0]);if(u>.52)override=12;break
case 10:move([.4-.43*u,1.25,4.31-.82*u],[0,1.38,.55]);break
case 11:move([-1.13+.65*u,3.88,1.31],[-.18,3.34,-.77]);break
case 12:move([1.62-.5*u,4.21,.69],[.36,3.36,-.77]);break
case 13:move([-.5+.69*u,5.25,2.57],[0,3.25-.56*v,-.82]);break
case 14:mode='idle';move([1.27,1.2+.65*v,3.04],[.43,1.06-.83*v,-.04]);break
case 15:mode='run';base=[-.1,0,2.4*u];paddle.visible=false;move([-.6+.78*u,.78,4.39+1.69*u],[0,1.12,base[2]]);break
case 16:move([1.57-1.6*u,2.7-u,11.86-u],[0,1.38,0]);break
case 17:mode='idle';size=.32;base=[boat.position.x+.24,.48+boat.position.y,boat.position.z+.45];move([base[0]-.21+.35*u,1.04,base[2]+1.25],[base[0],.93+boat.position.y,base[2]]);break
case 18:move([-.23-2*u,1.61+u,10.6-1.7*u],[0,1.31,-.36]);break
case 19:mode='idle';base=[.1,.14,1.48];lean=.11*v;move([.5-.92*u,1.12,6.9-.76*u],[0,1.77,1.46]);break
case 20:mode='idle';base=[.04,.14,1.48];lean=1.31*v;move([-.51-1.11*u,1.58,6.96],[.1-1.31*v,1.26-.6*v,1.46]);break
case 21:mode='idle';base=[.04,.14,1.48];lean=1.31+.02*v;move([-1.85+1.6*u,1.48+.92*v,4.48+.7*u],[-1.28,.48+.84*v,1.46]);break
case 22:front.position.set(1,6.34-7.5*v,-30+23*v);front.scale.set(1,1.22,1);move([-2+u,4.35,1.4],[2,9-9*u,-30]);break
case 23:front.position.set(0,.1,-17+20*v);front.scale.set(1,1.6,1);move([.32-.55*u,1,1.5+u],[0,1.5,-4]);break
case 24:fire.position.set(-1.22+1.72*v,1.95,3.56);move([-.45+.87*u,.92+.62*v,5.63-1.43*u],[.07+.31*u,1.37+.16*u,2.68]);break
case 25:move([.38-.24*u,1.54+.24*v,4.2+.35*v],[.38-.38*u,1.53-.28*v,2.68-.76*v]);break
case 26:case 27:{
let a=E(50.15,54.52)
move([.14-.21*a,1.78-.41*a,4.55-1.49*a],[0,1.25-.33*a,1.92+.36*a])
fire.intensity=3.1+.36*sin(t*6)+.16*sin(t*15)
break}
case 28:mode='walk';base=[.14,.022+.27/cos(.088)+Math.tan(.088)*(1.62+.63*u-3.5)-.006,1.62+.63*u];move([-.75+.65*u,1.43,6.95],[0,1.55,1.77]);break
case 29:move([.32-.28*u,1.36,3.34+.85*u],[0,1.08,1.98]);break
case 30:mode='idle';base=[0,.022+.27/cos(.088)+Math.tan(.088)*(1.68-3.5)-.006,1.68];override=u<.29?1:21;move([.49-.74*u,1.53,5.53-.69*u],[0,1.74,1.68]);break}
if(show)pose(hero,mode)
finish(n,i);ctx.drawImage(R.domElement,0,0)
let gain=i<150?(i>=94?4:32-24*i/94):n===3?(j<26?28+21*E(49.57,50.15):49):n===1?(j===4?10:29):n===2?(j===19?0:20):12
let a=ctx.getImageData(0,0,1080,1920),px=a.data,lut=Array.from({length:256},(_,i)=>gain*Math.min(1,i/(n===3?39:55))*Math.min(1,(255-i)/140))
for(let q=0;q<px.length;q+=4){let y=(px[q]*77+px[q+1]*150+px[q+2]*29)>>8,h=lut[y];px[q]+=h;px[q+1]+=h;px[q+2]+=h}
ctx.putImageData(a,0,0)
if(j===19){ctx.fillStyle='#100e4344';ctx.fillRect(0,0,1080,1920);let night=ctx.createLinearGradient(0,0,0,1260);night.addColorStop(0,'#100d3277');night.addColorStop(.68,'#170d4770');night.addColorStop(1,'#0c114000');ctx.fillStyle=night;ctx.fillRect(0,0,1080,1260)}
let shade=ctx.createRadialGradient(540,950,370,540,950,1120);shade.addColorStop(0,'#21152d00');shade.addColorStop(1,'#190e2199');ctx.fillStyle=shade;ctx.fillRect(0,0,1080,1920)
for(let k=0;k<75;k++){let x=540+540*sin(k*77)+sin(t+k)*42,y=1850-((k*111+t*(55+k))%1600);ctx.fillStyle=n===0?'#ffce845a':'#ffe6c64a';ctx.beginPath();ctx.arc(x,y,1+k%4,0,7);ctx.fill()}
sparks()
if(j===24||j===25){for(let k=0;k<88;k++){let a=t-46.29-(k%14)*.156;if(a<0||a>1.3)continue;let x=540+440*sin(k*2.8)+a*47*cos(k),y=224+55*cos(k*8)+a*a*1515;ctx.fillStyle=k%2?'#e1ba8c84':'#c6976391';ctx.beginPath();ctx.ellipse(x,y,k%4+1,3+k%6,a,0,7);ctx.fill()}}
if(j===3||j===24){for(let k=0;k<42;k++){let p=(t*.48+k*.087)%1,x=540+sin(k*4+p*4)*(j===3?215:300),y=j===3?1300-1230*p:1850*p,r=j===3?185*p+80:640;let m=ctx.createRadialGradient(x,y,1,x,y,r);m.addColorStop(0,j===3?'#fff5e75a':'#80696646');m.addColorStop(1,'#71635900');ctx.globalAlpha=j===3?.79:j===22?.39*E(42.4,44):j===23?.2+.8*E(45.21,45.81):1-E(46.17,46.56);ctx.fillStyle=m;ctx.fillRect(x-r,y-r,2*r,2*r)}ctx.globalAlpha=1}
function title(str,y,sz,col){ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=sz*.21;ctx.strokeStyle='#1e1522';ctx.font='900 '+sz+'px Arial';ctx.strokeText(str,517,y,884);ctx.fillStyle=col;ctx.fillText(str,517,y,884)}
let line=caps.findLast(x=>x[0]<=t+.045)?.[1];if([[8.11,8.34],[10.4,10.6],[11.39,11.49],[12.84,13.05],[17.31,17.55],[19.31,19.5],[22.53,22.73],[24.33,24.54],[26.19,26.33],[27.16,27.28],[29.5,29.64],[32.17,32.35],[37.18,37.4],[39.24,39.46],[41.86,42.01],[46.05,46.31],[50.05,50.29],[52.98,53.18],[54.42,54.61],[55.49,55.71],[56.89,57.11]].some(([x,y])=>t>=x&&t<y))line=''
if(i<150)line=i<23?'Would you stay':i<48?'in Pompeii':i<68?'for 81 loaves':i<94?'of bread?':i<106?'':i<130?"You’re a baker’s":i<145?'apprentice.':''
if(j===30)line=t<57.07?'':t<58.02?'Read the full story':t<59.17?'in Histora.':'Link in bio.'
if(i<150){
ctx.save()
ctx.lineJoin='round';ctx.textAlign='center'
function label(line,y,size,color){
ctx.font='1000 '+size+'px Arial Black, Arial';ctx.lineWidth=28;ctx.strokeStyle='#251829';ctx.shadowColor='#180e1cce';ctx.shadowBlur=22;ctx.shadowOffsetY=12
ctx.strokeText(line,540,y,898);ctx.fillStyle=color;ctx.shadowColor='transparent';ctx.fillText(line,540,y,898)}
label('POMPEII',424,174,'#FFF1DC')
label('81 LOAVES',1490,152,'#ff9944')
ctx.restore();return out.toDataURL('image/png')}
if(line)title(line,1415,78,/Link in bio|81|79|Histora|Vesuvius|Pompeii|charcoal/.test(line)?'#ff9b43':'white')

if(t>=35.1&&t<37.13)title('Follow for daily history',354,82,'#fff5d5')
return out.toDataURL('image/jpeg',.955)}
