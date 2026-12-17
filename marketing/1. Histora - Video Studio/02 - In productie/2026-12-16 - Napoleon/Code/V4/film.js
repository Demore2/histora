const cuts3=[0,2.13,4.8,6.42,7.87,10.2,11.6,12.77,14.15,16,17.73,19.2,20.86,21.9,23.37,25.35,26.38,27.55,29,30.55,32.67,35.1,36.88,38.06,39.9,41.65,42.96,44.68,46.05,47.15,49.2,51.29,52.89,54.2,55.93,57,1804/30]
const lines=[
[0,"You're supposed"],[.88,"to stop Napoleon."],[2.25,"So why is he walking"],[3.44,"straight at you?"],[4.53,''],[4.88,"It's 1815."],[6.48,"They gave him"],[7.02,"an island."],[7.95,"Apparently,"],[8.65,"they should've"],[9.2,"kept the boats."],[10.27,"He's escaped"],[10.93,"from Elba,"],[11.62,"landed in France,"],[12.72,"and now your"],[13.39,"regiment is"],[14.12,"blocking the road"],[15,"to Paris."],[16.02,"Then, as the"],[16.85,"story goes,"],[17.78,"Napoleon opens"],[18.75,"his coat"],[19.3,"and dares you"],[20,"to shoot him."],[20.86,""],[21.12,"Would you?"],[21.84,""],[22.02,"Nobody fires."],[23.43,"The man next to you"],[24.35,"starts cheering."],[25.46,"So do you."],[26.36,"And just like that,"],[27.49,"you're marching"],[28.18,"to Paris"],[28.87,"with the man"],[29.55,"you came to arrest."],[30.64,"Marshal Ney"],[31.38,"promises the king"],[32.35,"he'll bring Napoleon"],[33.42,"back in an"],[34,"iron cage."],[35.18,"Then Ney"],[35.84,"joins you too."],[37,"The king flees."],[38.08,"Napoleon's back"],[39,"on the throne."],[40.03,"You picked"],[40.61,"the winning side."],[41.58,""],[41.79,"For three months."],[42.91,""],[43.05,"Then comes"],[43.68,"Waterloo."],[44.81,"By nightfall,"],[45.56,"you're running"],[46.28,"for your life."],[47.26,"Napoleon gets"],[48.12,"another island."],[49.28,"But every time"],[50.07,"you close your eyes,"],[51.35,"you're back"],[51.86,"on that road."],[52.93,"His coat opens."],[54.31,"Knowing what"],[55,"comes next..."],[55.84,""],[56.04,"would you shoot?"],[56.91,""],[57.09,"Comment HISTORY"],[58.06,"and I'll send you"],[58.87,"the link to Histora."]]
function label(s,y,size,color='white',limit=912){
g.textAlign='center';g.lineJoin='round';g.font='1000 '+size+'px Arial Black, Arial';g.lineWidth=15;g.strokeStyle=K;g.strokeText(s,533,y,limit);g.fillStyle=color;g.fillText(s,533,y,limit)}
function draw(time,j){
emperor.visible=false;t=time;let u=(time-cuts3[j])/(cuts3[j+1]-cuts3[j]),v=ease(u),z=0,mode='line',bob=sin(10*t)*.034
sun.position.set(-5,6,-6);switchSet('road')
switch(j){
case 0:view(-.91+.58*u,1.48-.46*u,5.25-2.03*u,0,1.08);break
case 1:view(.28-.43*u,1.21+.18*u,2.46-.87*u,0,1.31);break
case 7:view(1.48-.96*u,.38+.33*u,3.98-u,.18,1.16);break
case 8:view(-2.2+1.9*u,4.7-2.4*u,8.8-u*2.7,0,.61,-1.62);break
case 9:view(-.44+.48*u,1.73,2.2-.29*u,-.08,1.34);break
case 10:view(.03,1.52+bob,6.8-3.4*u,0,1.02);break
case 11:view(.14-.14*u,1.37,.99-.25*u,.161,1.34,0,.04);break
case 12:view(.03,1.44,1.56-.19*v,0,1.32);break
case 13:view(-.43-.13*u,.95,3.8-1.79*v,0,1.13+.2*v);break
case 14:mode='cheer';view(.36,1.25,1.91,.73+.27*v,1.35,-.73);break
case 15:mode='cheer';view(-.19,1.06,2.1+1.82*u,0,1.23);break
case 16:mode='walk';z=(time-27.5)*.99;view(-.28,.21,1.78+z,0,.35,z);break
case 17:mode='walk';z=(time-27.5)*.99;view(-1.32+u,.95,4.92+z,0,1.07,z);break
case 18:mode='walk';z=(time-27.5)*.99;view(.77-u,.93,2.57+z,0,1.31,z);break
case 31:view(-.91+.58*u,1.48-.46*u,5.25-2.03*u,0,1.08);break
case 32:view(-.11,1.35,2.14-.41*u,0,1.34);break
case 33:view(-.33+.36*u,1.74-.37*u,2.74-.75*u,0,1.32);break
case 34:view(0,1.37,1.25-.09*u,0,1.38);break
case 35:mode='end';view(-.32+.41*u,1.17,3.71+.62*u,0,1.08);break
default:[mode,z]=otherView(j,u,v)
}
if([1,9,10,32].includes(j))mode="none";cast(mode,z);roadScene(j,u,v);if(others.sea.visible)mirrorPass();renderer.render(world,camera);g=ctx;g.drawImage(renderer.domElement,0,0)
let vign=g.createRadialGradient(530,870,420,530,870,1160);vign.addColorStop(0,'#25182400');vign.addColorStop(1,'#18132994');rect(vign,0,0,1080,1920)
if(j===11){
let r=445-42*v;g.beginPath();g.rect(0,0,1080,1920);g.arc(540,923,r,0,2*PI,true);g.fillStyle='#101221';g.fill('evenodd')
for(let k=0;k<6;k++)o(null,540,923,r+5+k*31,r+5+k*31,k===0?10:4,k===0?'#78707a':'#242536')}
if(j===30||j===31){let h=(E(50.65,51.18)-E(51.34,51.69))*965;rect('#14141e',0,0,1080,h);rect('#14141e',0,1920-h,1080,h)}
if(false){for(let i of [-1,1]){
at(540+550*v*i,1040+404*v,i,.36*v*i,1)
p('#565a63',[0,0,555,218,573,1120,-42,1020],10)
p('#939497',[0,0,411,139,220,263,275,330,-17,618],10)
l('#c7b9a2',5,4,26,372,144,191,257)
for(let k=0;k<3;k++){o('#ba894c',76,648+143*k,32,31,7);o('#f7ce80',66,637+143*k,10,8)}
end()}}
reverseView(j,u,v);if(typeof polish==='function')polish(j,u,v)
if(t<3){label('NAPOLEON',289,139,O);label('1815',386,87)}
if(j===8){label('LAFFREY',290,96);label('7 MARCH 1815',372,59,O)}
if(j===35){label('HISTORA',307,122,O)}
let [start,s]=lines.findLast(x=>x[0]<=t)
if(s)label(s,1483,77+3*sin(PI*ease((t-start)/.19)),[21.12,34,41.79,43.68,56.04,57.09].includes(start)?O:'white',893)
return out.toDataURL('image/jpeg',.945)}

function otherView(j,u,v){
if(j<7||j===29)sea(j,u,v)
else if(j===19||j===20||j===23)hall(j,u,v)
else return land(j,u,v)
wind();return ['none',0]}
function polish(j,u,v){
if(j===25)rect('rgba(48,38,86,'+(.34*v)+')',0,0,1080,1920)
if(j===26||j===27||j===28||j===30){
let a=g.createLinearGradient(0,0,0,1920);a.addColorStop(0,'#2c214585');a.addColorStop(.55,'#8e3f2508');a.addColorStop(1,'#130d29a1');rect(a,0,0,1080,1920)
for(let k=0;k<156;k++){let x=(k*347.41+2240-217*t%2240)%1140,y=(k*789.25+t*(1132+k%8*117))%1950;l('#ffe9cf55',1.8,x,y,x-5,y+29)}
for(let k=0;k<44;k++){let x=(k*401+t*84)%1100,y=1900-((k*287+155*t)%1970);o('#ffa55dbb',x,y,1.8,3.6)}
if(j===26)rect('rgba(255,176,77,'+(.22*Math.exp(-90*(t-43.72)**2))+')',0,0,1080,1920)}
if(j===2)label('ELBA',309,110,O)
if(j===6)label('FRANCE',309,105,O)
if(j===19)label('MARSHAL NEY',302,82)
if(j===29)label('ST HELENA',312,98,O)
if(j===24)label('PARIS',298,102,O)
if(j===26){label('WATERLOO',322,110,O);label('18 JUNE 1815',414,63)}
}




