let astronaut=0
function headset(){
if(astronaut){
let a=astronaut===1
p(a?'#805232':'#977865',a?[-59,7,-66,-21,-57,-45,-18,-64,21,-67,50,-51,63,-29,59,3,49,-7,42,-30,29,-43,3,-40,-29,-36,-46,-26,-51,2]:[-65,4,-66,-30,-44,-49,-22,-53,-44,-29,-53,2],4)
if(a){l('#bd8754',3,-53,-32,-21,-50,20,-57);l('#b3784c',2,-40,-31,-14,-44,17,-51);l('#744233',3,28,-51,43,-35,50,-19);l('#b98162',2,-23,-27,20,-30);l('#c29778',2,-20,29,-28,37);l('#c29778',2,20,29,28,37)}
if(!a){for(let i=-3;i<=3;i++)l('#a48875',3,i*6,-57+Math.abs(i),i*6+5,-61+Math.abs(i))}
if(!a)p('#977865',[64,4,66,-30,44,-49,22,-53,44,-29,53,2],4)
l('#bb9277',1.8,-13,-23,10,-24);l('#bb9277',2,-4,13,2,17,6,14)
}else{g.beginPath();g.arc(0,-6,72,PI,2*PI);paint(null,7,K)}
for(let i of [-1,1]){o(K,i*65,3,11,22);o('#536680',i*68,3,6,15)}
l(K,4,66,9,57,38,27,42);o('#454355',27,42,10,5,3)}
function person(x,y,s,J,A=0){
g=sheet.getContext('2d');g.clearRect(0,0,1080,1920);g.lineJoin=g.lineCap='round';astronaut=A
let b=sin(t*3),rel=E(64.4,65.9)
at(x+13*b,y+s*(130+rel*15),s,.032*b)
for(let i of [-1,1]){
let a=i>0&&!A?(1-E(1.45,2.1)+E(3.6,4.45)-E(7.4,8.3)+E(31,32)-E(36,37)+E(46,47)-E(50,51)):0
let X=i*(64+6*b),Y=4-121*a+4*b
l(K,30,i*24,-52,i*57,-22,X,Y);l(A?'#c5ceda':'#98b7cf',22,i*24,-52,i*57,-22,X,Y);o(A?'#a1aabe':'#ffddbf',X,Y,13,14,4)}
p(grad(-70,40,'#ffffff','#9eb1c5'),[-41,-76,40,-76,49,60,-49,60],5)
if(A){o('#17233d',0,-70,52,15,4);l(A===1?'#3764aa':'#963536',4,-40,-64,0,-58,40,-64);o('#225091',-23,-28,14,14,2);l('#ff5133',2,-33,-18,-12,-36);for(let i of [-1,1])o('#264b6e',i*19,9,9,9,3)}
else{p('#dd662c',[0,-66,10,-52,5,-45,10,15,0,26,-9,15,-5,-45,-10,-52],3);rect('#325678',14,-34,22,29);rect('#fff4e2',17,-29,16,16)}
face(J)
if(A===1&&t<30){
let h=sin(t*3)*12
l(K,29,-31,-47,-55,-12,-30+h,-34);l('#e8e6e2',20,-31,-47,-55,-12,-30+h,-34)
l(K,13,-24,42,-30+h,-51);o('#343548',-30+h,-50,9,11,2);o('#e04c40',-30+h,-56,4,3)
o('#e0e1dc',-30+h,-31,13,14,3);for(let z=0;z<3;z++)l('#66657c',1.6,-40+h,-36+z*5,-27+h,-36+z*5)}
end();lit(A)}
function label(str,x,y,size,c='#fff',w=865,edge=0){g.font='900 '+size+'px Arial';g.textAlign='center';g.lineJoin='round';if(edge){g.lineWidth=edge;g.strokeStyle='#161527';g.strokeText(str,x,y,w)}g.fillStyle=c;g.fillText(str,x,y,w)}
function panel(type,u){
at(540,823,.95+.09*u,-.065+.09*u)
for(let i=-3;i<=3;i++)for(let j=-4;j<=4;j++){rect('#191f2c',i*275-132,j*224-107,264,214);o('#8796aa',i*275,j*224,38,38,9);o('#222537',i*275,j*224,29,29);l('#fff2d6',7,i*275,j*224,i*275+17*sin(i+j+t),j*224-18)}
rect('#323f51',-415,-505,830,1010);rect('#111723',-385,-475,770,950)
for(let i of [-1,1])for(let j of [-1,1]){o(silver,i*361,j*449,12,12);l(K,5,i*361-6,j*449,i*361+6,j*449)}
if(type===0||type===1){
let green='#85ffc0'
label('VERB       NOUN',0,-337,52,green)
label(type?'06        68':'05        09',0,-213,114,green)
for(let i=0;i<3;i++){rect('#284340',-331,-164+i*145,662,7);g.shadowColor=green;g.shadowBlur=22;label(type?'+'+String(Math.floor(12471-t*222+i*184)).padStart(5,'0'):i?'00000':'01202',0,-48+i*145,119,green);g.shadowBlur=0}
label(type?'GUIDANCE':'PROG',0,375,69,type?green:'#ff9943')}
else{
let c=(type===2?t<30.52:t<55.52)?'#555861':type===2?'#ff4328':'#62caff';label(type===2?'DESCENT':'LUNAR',0,-285,80)
g.shadowColor=c;g.shadowBlur=45+26*sin(t*9);rect(c,-305,-166,610,302);g.shadowBlur=0
label(type===2?'DES QTY':'CONTACT',0,22,109,K,565)
label(type===2?'PROPELLANT':'SURFACE',0,327,68)}
end()}
function paper(u){
at(530,950,1+.11*u,-.13)
rect('#bd8d56',-489,-628,978,1256);rect('#fff1cd',-459,-600,918,1200)
for(let i=0;i<11;i++)l('#8eabbb',3,-450,-398+i*88,450,-398+i*88)
label('APOLLO 11   /   GUIDANCE',0,-476,54,K);label('1202',-199,-227,111,K)
let path=[];for(let i=0;i<=36;i++){let a=.67+i*.14;path.push(-129+104*cos(a),53-128*sin(a))}path.push(-28,57,-126,57);for(let i=0;i<=36;i++)path.push(129-86*cos(i*.175),53+127*sin(i*.175))
let b=E(15.33,15.78),n=Math.floor(E(15.79,17.94)*(path.length/2-1))*2
let lift=E(17.92,18.22)
l('#163459',19,...path.slice(0,Math.min(n+2,78)))
if(n>=80)l('#163459',19,...path.slice(78,n+2))
if(t>=64){
let f=E(64.14,65.13),a=-.7+6.46*f,pts=[]
for(let i=0;i<110;i++){let b=-.7+(a+.7)*i/109;pts.push(320*cos(b),46+209*sin(b))}
l('#c4422c',14,...pts);at(320*cos(a)+180*(1-E(64,64.14)+E(65.14,65.32)),46+209*sin(a),1,.59+.075*sin(t*6))
}else at(path[n]+375*(1-b)+155*lift,path[n+1]+366*(1-b)-195*lift,1,.59+sin(t*7)*.04)
l(K,52,0,-48,0,-568);l('#f8a52a',36,0,-48,0,-568);p('#ffdf9a',[0,0,-24,-48,24,-48],5);o(K,0,0,8,7)
l(K,146,78,-143,1176,376);l('#ffc398',126,78,-143,1176,376);l(K,189,315,-40,1120,392);l('#b1c8de',165,315,-40,1120,392);o('#ffdec1',27,-145,78,95,9);o('#ffc398',-9,-117,50,33,7);end();end()}


