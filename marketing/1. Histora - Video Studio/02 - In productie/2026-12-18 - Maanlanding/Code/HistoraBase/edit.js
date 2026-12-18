const caps=[[0,'Would you abort'],[.93,'the Moon landing'],[1.9,'after FIVE'],[2.54,'computer alarms?'],[3.61,"Imagine you’re in"],[4.54,'Mission Control.'],[5.7,'You hear…'],[6.45,'1202.'],[7.81,'Great.'],[8.32,'A number.'],[9.15,"Eagle’s computer"],[10.31,'is overloaded.'],[11.36,'But it drops'],[12.16,'less important jobs'],[13.28,'and keeps guiding'],[14.02,'the lander.'],[15.07,'You grab a pencil'],[16.1,'and write down'],[16.78,"Houston’s answer."],[17.86,'GO.'],[18.64,'Then Neil Armstrong'],[19.96,'spots the landing site.'],[21.63,'Boulders.'],[22.48,'Some nearly'],[23.18,'TEN FEET across.'],[24.81,'He steers Eagle'],[25.8,'past the crater'],[26.69,'by hand.'],[27.44,'The computer still'],[28.45,'controls the throttle.'],[29.91,'Now, the low fuel'],[31.04,'light comes on.'],[32.23,'Houston calls…'],[33.25,'60 SECONDS.'],[34.71,'Until the tank runs dry?'],[36.27,'No.'],[36.86,'Until a decision'],[37.88,'called BINGO.'],[39.21,'At Bingo,'],[39.83,"if Armstrong can’t land"],[41.16,'within 20 seconds,'],[42.73,'he has to ABORT.'],[44.17,'Dust blows'],[45,'across the surface.'],[46.4,'30 SECONDS.'],[47.74,'Comment HISTORY'],[48.77,"and I’ll send you"],[49.38,'the full story'],[50,'of the Moon landing.'],[51.36,'Nine seconds after'],[52.56,'the thirty-second call,'],[53.88,'Buzz Aldrin'],[54.73,'reports contact.'],[55.96,'A probe has'],[56.72,'touched the Moon.'],[58.1,'Eagle settles'],[59,'onto the surface.'],[60.23,'“Houston,'],[60.97,'Tranquility Base here.'],[62.49,'The Eagle has landed.”'],[64,'Back in Houston,'],[65.13,'you finally breathe out.']]
const cuts=[0,2.13,3.61,5.75,7.8,9.15,11.36,13.3,15.07,18.64,20.05,21.64,24.8,27.42,29.9,32.23,34.71,36.86,39.22,41.08,42.71,44.17,46.4,47.74,49.46,51.36,53.87,55.36,56.04,58.1,60.23,62.48,64,66.8]
let dust=canvas(256,128);g=dust.getContext('2d');g.scale(1,.5);let dg=g.createRadialGradient(128,128,0,128,128,128);dg.addColorStop(0,'#e1d8ce45');dg.addColorStop(1,'#e3dbd200');rect(dg,0,0,256,256)
function view(scene,x,y,z,a,b,c){C.position.set(x,y,z);C.lookAt(a,b,c);R.render(scene,C);g.drawImage(R.domElement,0,0)}
function frame(q){
g=ctx;g.shadowColor="transparent";g.shadowBlur=g.shadowOffsetY=0;t=q;g.lineJoin=g.lineCap='round';let j=Math.min(32,cuts.findLastIndex(a=>a<=q)),u=(q-cuts[j])/(cuts[j+1]-cuts[j]),v=ease(u)
let X=0,Y=0
if(j<9){X=-6+q*.17;Y=9-q*.18}
else if(j<14){X=-18+1.84*(q-18.64);Y=6-.24*(q-18.64)}
else Y=3.63-.073*(q-29.9)-1.78*E(56,58.76)
Y=Math.max(0,Y);M.position.set(X,Y,0);M.rotation.z=j===12?-.12+.11*v:j===0?.12-.09*v:0
probe.scale.y=Math.min(1,Y/1.7);probe.position.y=-.85*probe.scale.y
let indoor=[2,4,8,15,16,17,20,22,23,32].includes(j)
if(indoor){
view(room,1.2*sin(j)+v*1.6,2.7+.3*v,6,-1.4*cos(j),3.12,-6)
let J=({2:5,4:25,15:3,16:14,17:18,20:16,22:17,23:20,32:21})[j]
if(j===8)paper(u)
else if(j===15||j===22) radio(j,u)
else{
person(530+55*sin(j),j===23?944:823,(j===4||j===16||j===22?6:j===32?5.1:4.15)+.43*v,j===32?(u<.36?19:10):j===4&&u>.55?22:J)
rect(grad(1445,1920,'#465c72','#192334'),-50,1445,1200,515);rect('#9bafbf',0,1445,1080,13)
for(let i=0;i<11;i++)rect(i%4?'#152135':'#e88644',32+i*95,1515,77,32)
label('GUIDANCE',540,1700,78,'#acbdcc')
}}
else if([1,5,6,13,14,27].includes(j)){
rect(grad(0,1920,'#535866','#12192c'),0,0,1080,1920)
if(j===6||j===13) circuits(j,u);else panel(j===14?2:j===27?3:j===13||j===6?1:0,u)
if(j===5){let f=j===5?u:1-u;at(530,715,1,-.04);rect('#282a38',-349,-499,698,171);label(j===5?'OVERLOAD':'GUIDANCE',0,-385,65,j===5?'#ff8b4e':'#8ff5d8');end()}
}
else{
let A=[9,19,26,30].includes(j),pov=j===10
M.visible=!A&&!pov&&j!==11
if(A||pov){if(pov)view(S,-12.5+u,6-u,4-u,-10.4+.85*u,.85,-1.7);else view(S,X,6,4,X+1,0,-6-u*3);p('#253042',[0,0,1080,0,1080,336,0,565]);p('#182130',[0,0,180,0,61,1920,0,1920]);p('#364253',[1080,0,930,0,1010,1920,1080,1920]);l('#c7dbea',20,8,560,1066,330)
if(A)person(530+60*sin(j),838,4.7+v*.54,j===26?6:j===30?10:j===19?7:0,j===26?2:1)
else for(let k=-4;k<=4;k++){l('#ededda',4,421,930+k*86,659,930+k*86);label(String(30+k),720,945+k*86,41,'#fff',90,4)}
rect('#182132',0,1460,1080,460);for(let i=0;i<8;i++){o('#65748a',66+136*i,1570,50,53,7);o(i%3?'#1a283e':'#ed9936',66+136*i,1570,34,36)}label(j===26?'ALDRIN':pov?'LPD':'ARMSTRONG',540,1750,60,'#a4b9c9')
}else if(j===3)view(S,X-4.1+u,Y+4.5,7.4-u,X,Y+3.73,1);else if(j===11)view(S,-14.5+3.1*u,3.6-v*1.42,5.6-u*1.81,-10.3+.64*u,.96,-1.6)
else if(j===28)view(S,6.6-u,1,2.65,3.85,.54,0)
else if(j===25)view(S,5.3,1.29,6-u,3.55,1.6,0)
else if(j===21)view(S,-4+u,1,8,0,1.4,0)
else if(j===12)view(S,X-9+5*u,13,17,X,Y+2.55,0)
else if(j===7)view(S,X+7,17,16-u*2,X,Y+2.8,0)
else if(j===18)view(S,10-3*u,6,14,0,4,0)
else if(j===24)view(S,-8+3*u,7,16,0,4,0)
else if(j===29)view(S,-7+3*u,1.19,14,0,2.4,0)
else if(j===31)view(S,6+3*u,4+4*u,14+2*u,0,2.8,0)
else view(S,X-5+3*u,Y+6,17.8-u,X,Y+3.52,0)
if(j>=21&&j<=29&&!A&&j!==27){
g.globalAlpha=(1-E(58.6,59.42))*(j===28?.22:.68)
for(let i=0;i<36;i++){let f=(q*1.5+i*.117)%1;g.drawImage(dust,540+(i%2?1:-1)*f*841-360,1010+sin(i*82)*120+f*145,720,84+68*cos(i))}
g.globalAlpha=1}
}
let vign=g.createRadialGradient(540,950,341,540,954,1150);vign.addColorStop(0,'#1b102000');vign.addColorStop(1,'#130d20b0');rect(vign,0,0,1080,1920)
if(j===0){
for(let [s,k] of [['— APOLLO 11 —','label'],['GO OR','top'],['ABORT?','bottom']]){
let a=style[k];g.font=style.fontWeight+' '+a.size+'px '+style.fontFamily;g.textAlign='center';g.strokeStyle=style.outline;g.lineWidth=k==='label'?10:24;g.shadowColor=style.shadow.color;g.shadowBlur=14;g.shadowOffsetY=9;g.strokeText(s,540,a.baseline,880);g.shadowColor='transparent';g.fillStyle=a.fill;g.fillText(s,540,a.baseline,880)}
}
if(j===1||j===5){let x=j===1?528:550;g.shadowColor='#ff6332';g.shadowBlur=44;g.globalAlpha=.7+.3*sin(t*9);label('PROGRAM ALARM',x,244,64,'#ff8156',840,13);g.globalAlpha=1;g.shadowBlur=0;g.shadowColor='transparent'}
if(j===23||j===24){label('COMMENT',525,310,88,'white',855,17);label('HISTORY',525,458,154,'#ee7a3e',850,23)}
let sub=caps.findLast(a=>a[0]<=q)[1]
if(q>.09&&q<66.6)label(sub,511,1407,74,/[A-Z]{2}|\d/.test(sub)?'#ff9555':'#fff',850,14)
return out.toDataURL('image/jpeg',.946)}


