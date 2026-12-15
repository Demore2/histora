const c=document.querySelector('canvas'),g=c.getContext('2d',{alpha:false}),{sin,cos,PI}=Math,K='#211a31',O='#ff832f',W='#fff2d6',B='#62383a'
let t,seed
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function E(a,b){let q=Math.min(1,Math.max(0,(t-a)/(b-a)));return q*q*(3-2*q)}
function at(x,y,s=1,r=0,h=s){g.save();g.translate(x,y);g.rotate(r);g.scale(s,h)}
function end(){g.restore()}
function paint(f,b,k){if(f){g.fillStyle=f;g.fill()}if(b){g.lineWidth=b;g.strokeStyle=k||K;g.stroke()}}
function p(f,a,b=0,k){g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);if(f)g.closePath();paint(f,b,k)}
function l(k,b,...a){p(null,a,b,k)}
function o(f,x,y,w,h,b=0,k){g.beginPath();g.ellipse(x,y,w,h,0,0,7);paint(f,b,k)}
function rect(f,x,y,w,h){g.fillStyle=f;g.fillRect(x,y,w,h)}
function grad(y,Y,...colors){let a=g.createLinearGradient(0,y,0,Y);colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));return a}
function txt(str,y,size,col=W,max=440,x=262){g.font='900 '+size+'px "Arial Black",Arial';g.textAlign='center';g.lineWidth=size*.19;g.strokeStyle='#191528';g.fillStyle=col;g.strokeText(str,x,y,max);g.fillText(str,x,y,max)}
function flag(x,y,s){at(x,y,s);l('#5a4143',5,0,0,0,-156);o('#ffd273',0,-157,7,9,2);let j=sin(5*t+x)*7;p('#ae3937',[0,-146,39,-143+j,79,-139,65,-116+j,81,-93,40,-99+j,0,-96],3);l('#ffca69',4,19,-130,34,-112+j,47,-130);end()}
function vArm(i,q){let h=(q/PI+(i<0?1:0))%2;return h<1?1-2*h:-Math.cos((h-1)*PI)} function fig(x,y,s,id=0,m='',dir=1,phase=0){
let hero=id===0,sp=id===1,rom=id===3,back=m==='back'||m==='climb',run=m==='run',cl=m==='climb',pull=m==='pull',up=m==='up',down=m==='down'||pull,shock=m==='shock',q=run?phase:cl?phase:t*3+id,u=sin(q),a=pull?sin(t*8):0
at(x,y,s*dir,0,s)
let hip=-75+(run?6*cos(q*2):cl?3*cos(q*2):pull?16+a*6:2*u)
for(let i of [-1,1]){
let h=(q/PI+(i<0?1:0))%2,v=h<1?1-2*h:-cos((h-1)*PI),X=run?39*v:cl?i*27:i*28,Y=run&&h>1?-30*sin((h-1)*PI):cl?-25-26*v:0
l(K,12,i*12,hip,X*.52+13+(cl?i*15:0),(hip+Y)/2-5,X,Y-7,X+11,Y-6)
l('#85503a',4,X-4,Y-17,X+5,Y-17)}
at(0,hip,1,pull?.23+.085*a:run?.18:down?.15:.025*u)
let cloth=['#218992','#a23937','#d39748','#ad3532','#596975','#76915a'][id]
p(cloth,[-28,-83,28,-83,42,3,6,9,-38,3],5)
p('#16172c40',[-25,-71,-10,-14,31,1,1,6,-34,1])
p('#fce0ac',[-24,-78,-8,-83,32,-35,31,-22],3)
p('#744038',[-32,-32,33,-32,35,-19,-34,-19],4);o('#ffc567',5,-25,7,7,2)
for(let i of [-1,1]){
let X=pull?82+15*a:cl?i*31:run?i*56*u:i*44,Y=pull?-75+i*13:cl?-145+26*vArm(i,q):run?-50:-11
l(K,12,i*25,-63,(X+i*49)/2,Y/2-16,X,Y);o(K,X,Y,8,8)}
if(hero){p(O,[-30,-79,-75,-86+8*u,-66,-69,-93,-58+10*u,-56,-51+6*u,-19,-70],4);p(O,[-35,-89,38,-84,26,-67,-4,-57,-34,-72],4)}
at(1,-134+2*u,1,(up?-.25:down?.16:shock?-.17:0)+.032*u)
o('#fff2ed',0,0,65,58,5)
if(!back){
if(sp||id===4)p(sp?'#3a2531':'#713935',[-63,-1,-39,26,0,22,46,26,63,4,50,45,17,68,-26,61,-56,37],4)
let gaze=up?-9:down?9:0
for(let i of [-1,1]){let X=i*26+6,Y=gaze+5,blink=(t+id*.53)%2.87<.093
if(blink)l(K,4,X-11,Y,X+10,Y)
else{o('white',X,Y,14,19,3);o(K,X+5,Y+gaze*.64,7.5,12);o('white',X+8,Y+gaze*.64-6,3,3)}
let b=sp||run||pull?-6:shock?i*9:5
l(K,sp?7:4,X-11,Y-26+i*b,X+10,Y-26-i*b)
if(hero)for(let j of [-1,0,1])o('#b86c51',X+i*13+5*j,Y+21-j*j*3,1.9,1.9)}
if(shock||up||run)o(K,9,34+gaze,7,shock?11:6)
else l(K,4,-3,36+gaze,7,sp||pull?36+gaze:30+gaze,19,36+gaze)
}
if(rom){o('#c24437',-13,-58,45,29,4);p('#c1bba8',[-69,2,-63,-41,-34,-65,17,-68,55,-48,68,-13,-37,-11,-41,38,-60,28],5);l('#f4d28e',7,-66,-12,66,-16)}
else if(id===2||id===4){p('#81482b',[-63,-8,-63,-39,-44,-61,18,-65,56,-42,62,-21,23,-34,-30,-24],4)}
else{p(hero?'#633436':sp?'#342634':'#54312b',[-62,6,-78,-24,-59,-20,-73,-55,-40,-49,-51,-79,-13,-66,10,-86,53,-70,38,-64,74,-44,55,-32,62,-19,16,-32,-17,-24,-38,-34],5);p('#ffffff24',[-58,-48,-32,-44,-40,-64,-11,-55,9,-70,38,-67,2,-58,-19,-42])}
if(back&&!rom){o('#533036',0,-6,62,59);p('#613438',[-56,7,-51,-25,54,-26,57,9,38,38,-16,48])}
end();end();end()}
function hills(d=0){
seed=21;rect(grad(0,580,'#337e9b','#9fd2ce','#ffe8ae'),-600,-400,1750,1700)
o('#fff0bc',397-d*.1,215,75,75)
for(let i=0;i<24;i++)o('#fff9dc70',rnd()*830-150+t*1.6%48,140+rnd()*150,25+rnd()*85,3+rnd()*13)
for(let j=0;j<4;j++){
let A=[-500,1150];for(let i=-16;i<35;i++)A.push(i*30-d*(j+1)*.14,345+j*57+45*sin(i*.27+j*7)+rnd()*23)
p(['#87a69e','#648e87','#497c6d','#346659'][j],[...A,1000,1150])}
rect(grad(520,970,'#98a963','#c9ae68','#69783e'),-500,520,1600,790)
p('#eac58b',[-280,540,145,570,390,630,65,704,450,990,757,960,158,712,450,628,157,562])
for(let i=0;i<300;i++){let x=rnd()*900-190,y=rnd()*510+526;o('#4a623739',x,y,rnd()*18,1+rnd()*3)}
for(let i=0;i<72;i++){let x=rnd()*850-150,y=535+rnd()*30;tree(x,y,.16+rnd()*.36)}
}
function tree(x,y,s){at(x,y,s);o('#273e394d',7,0,15,4);l('#553838',4,0,0,0,-37);o('#264d44',0,-41,11,38);o('#547443',5,-45,6,31);end()}
function camp(x,y,s,empty=false){at(x,y,s)
p('#c69a62',[0,-94,231,-18,0,111,-232,17],2,'#785445')
for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){if(!i||!j)continue;let X=i*48+j*34,Y=j*20-i*14;at(X,Y,.86)
o('#422e3540',4,5,39,9);p('#f7d798',[-31,0,-13,-36,12,-44,37,-9,9,8],2,'#694137');p('#ad6343',[-13,-36,9,8,37,-9,12,-44]);p('#452a36',[-20,2,-12,-23,-5,4]);end()}
if(!empty)flag(-3,19,.74)
for(let j=-1;j<=1;j+=2)for(let i=0;i<43;i++){let X=i*5*j,Y=110-i*2.08;l('#754337',4,X,Y,X,Y-20)}
end()}
function leaf(x,y,s,r){at(x,y,s,r);p('#498345',[0,0,-21,-8,-26,-30,-12,-24,0,-46,10,-24,26,-30,19,-7],2,'#22453a');l('#a9c45e',2,0,0,0,-31);end()}
function vine(x,y,n,r){at(x,y,1,r);let A=[];for(let i=0;i<=n;i++)A.push(12*sin(i*.85),i*22);p(null,A,9,'#433337');p(null,A,4,'#a5a347');for(let i=1;i<n;i+=2)leaf(A[2*i],i*22,1.2,i%4===1?-1.4:1.6);end()}
function floor(y){rect(grad(y,y+270,'#dfb26f','#996244','#513746'),-400,y,1400,800);seed=73;for(let i=0;i<160;i++)o('#542d3433',rnd()*830-130,y+4+rnd()*265,rnd()*18,2+rnd()*4)}
function rock(){seed=52;rect('#52394a',-620,-80,880,1460)
for(let j=-2;j<14;j++)for(let i=-3;i<2;i++){let x=i*140+15*sin(j+i),y=j*103,h=rnd()*44
p(['#885252','#a66a56','#774551','#634151'][Math.floor(rnd()*4)],[x-11,y,x+129,y-21,x+148,y+56,x+94,y+119,x+3,y+99],3,'#493044')
p('#ffc37a63',[x+129,y-21,x+148,y+56,x+94,y+119,x+114-h,y+69])}
rect('#698340',-560,-18,833,25);for(let i=0;i<20;i++)leaf(270-i*27,1,1.3,sin(i*22))}
function ladder(n){for(let x of [295,357]){l('#342637',11,x,0,x,n);l('#c49653',5,x,0,x,n)}
for(let j=0;j<n;j+=48){l('#342637',11,286,j,365,j);l('#d1b369',5,286,j,365,j);if(j%144===0)leaf(355,j,.65,1.8)}}
function scene(){
hills(t*1.6)
if(t<1.6||t>=4.6&&t<7.18||t>=24&&t<25.46){
let joke=t>=4.6&&t<7.18,z=t>=24?1.12:1+.08*E(0,1.6)
at(270-270*z,500-500*z,z)
camp(386,567,.53);floor(645)
if(joke){fig(364,660,1.78,2,'shock',-1);fig(48,725,1.72,0,'pull');vine(219+22*sin(t*8),550,10,-.27)}
else{vine(445,330,16,.22);o('#401c324d',194,682,154,18);fig(184,684,2.1,0,'pull');vine(397+29*sin(t*8),461+22*sin(8*t),13,-.25)}
vine(18,760,13,-1.34);vine(494,788,14,.12);end()
}else if(t<4.6||t>=19.06&&t<21.58||t>=42.65){
let outro=t>=42.65,z=t<4.6?1.54-.57*E(1.6,4.52):outro?1-.19*E(42.65,46.1):1.17+.24*E(19,21.6)
at(270-270*z,502-530*z,z)
p("#e9bb78",[-120,486,15,466,180,471,231,498,192,531,291,554,228,576,142,534,186,500,165,490,15,482]);camp(280,573,.94,outro)
if(!outro){for(let j=0;j<6;j++)for(let i=0;i<13;i++)fig(12+i*32+j*8,697+j*32-i*4,.23+j*.014,3,'',-1)
flag(175,792,1.4);flag(409,724,1.24)}
else{for(let i=0;i<8;i++)fig(174+i*34,656-12*cos(i),.29,[2,4,1,0,5,2,4,5][i])}
end()
if(t<4.6){txt('3,000',270,89,O);txt('ROMAN SOLDIERS',318,37)}
if(outro){at(-151,239,.91);rock();ladder(507);p("#807445",[-220,505,312,505,680,550,1200,1150,-100,1150]);end();vine(531,-12,14,.16)
if(t>=46.15){rect('#171b3066',0,0,540,960);txt('Histora',310,78);txt(ig?'COMMENT':'FULL STORY',412,43);txt(ig?'HISTORY':'LINK IN BIO',487,63,O)}}
}else if(t<13.8){
let d=(t-7.18)*106
rect('#b37b60',0,190,540,550)
for(let j=0;j<11;j++)for(let i=-1;i<6;i++)rect(j%2?'#ce9471':'#d99f79',i*139-j%2*70-d%139,193+j*52,136,49)
at(537-d,0);rect('#432d38',-129,411,258,335);o('#432d38',0,411,129,129);for(let i of [-1,1]){rect('#ffe1ad',i*155-21,225,42,516);rect('#fff1bc',i*155-33,211,66,34)}end()
floor(689);for(let i=0;i<5;i++){let x=535-i*169+d*.19;fig(x,706,1.43,[2,4,1,5,2][i],'run',1,d/39+i)}
let x=101+d*.41;o('#37253855',x,747,95,16);fig(x,747,2.04,0,'run',1,d/39)
txt(t<9.3?'73 BC':'CAPUA',124,49,O)
}else if(t<16||t>=31&&t<33.52){
floor(t>=31&&t<32.65?648:668)
if(t<16){fig(120,748,1.87);fig(354,739,1.86,1);txt('SPARTACUS',164,43,O)}
else if(t<32.65){at(-500,-710+63*E(31,31.43),3);fig(251,435,1.95);end();for(let i=1;i<16;i++)o('#ffe4b074',250+sin(i)*156,665-E(31,32.4)*i*7,4,3)}
else fig(246,786,2.40,0,'up')
}else if(t<19.06||t>=21.58&&t<24||t>=25.46&&t<31||t>=33.52&&t<38){
let high=t<19.06,wide=t>=21.58&&t<24,drop=t>=25.46&&t<28.88,last=t>=33.52
let z=high?.91:wide?.71:drop?1.52-.92*E(26.55,28.76):last?.75:1.75
let y=high?521-248*E(18,19.05):wide?292-54*E(21.6,23.95):drop?501-290*E(26.55,28.76):last?251:-206-(t-28.88)*210
camp(418,625,.46);if(drop){floor(y+z*1095)}
at(223-252*z,y,z);rock()
if(high||wide){fig(112,0,1.06,1);fig(217,0,.92,0,'down');vine(239,0,9,-.15)}
else{
let n=drop?Math.max(1,1110*E(26.27,28.77)):1110
if(n>5){ladder(n);if(drop||last){at(-143,0,.81);ladder(n/.81);end()}}
if(last){
let f=E(35.1,36.4);if(t<36.43)fig(223,0,.85,4,'down')
let yy=22+803*f;l('#684435',5,245,-41,408,yy);o('#814937',408,yy,37,48,4);l('#efd196',7,375,yy,441,yy)
if(t>=36.43){let h=119+(t-36.43)*482;fig(325,h,.87,4,'climb',1,h/48*PI)}
}else if(drop)fig(201,0,.92,0,'down')
else for(let i=-1;i<3;i++){let h=510+(t-28.88)*124+i*288;fig(326,h,.91,i===0?0:2,'climb',1,h/48*PI)}}
end()
if(high&&t<18.07)txt('MOUNT VESUVIUS',176,42)
if(last){floor(895);fig(53,954,1.5,0,'back')}
}else{
camp(255,591,1.25,t>41.5);floor(656)
for(let i=0;i<5;i++){let h=Math.max(0,t-39.41-i*.16);fig(-90+210*h-i*53,657+i*9,1.04,[0,1,2,4,5][i],'run',1,h*5.2)}
for(let i=0;i<3;i++){let h=Math.max(0,t-40.7-i*.15);fig(140+i*158+330*h,759+i*18,1.74,3,h?'run':t>40?'shock':'',t>40&&!h?-1:1,h*4.86)}
}
}
function frame(time){
t=time;g.setTransform(2,0,0,2,0,0);g.lineCap=g.lineJoin='round';scene()
let v=g.createRadialGradient(264,450,228,264,475,579);v.addColorStop(0,'#1a112100');v.addColorStop(1,'#130f2c70');rect(v,0,0,540,960)
rect(grad(630,954,'#100c2200','#130e28b0'),0,630,540,340)
for(let i=0;i<28;i++)o('#ffefad70',(i*223+14*t)%540,920-(i*137+t*19)%905,1+i%3*.42,1.6)
let line=sub.findLast(x=>x[0]<=t)?.[1]||''
let words=line.split(' '),j=1
while(j<words.length&&words.slice(0,j+1).join(' ').length<=18)j++
let lines=[words.slice(0,j).join(' '),words.slice(j).join(' ')].filter(Boolean)
lines.forEach((s,i)=>txt(s,743+i*41,35,/vines|thousand|HISTORY|bio|ladders|only path|straight drop|another|seventy/i.test(s)?O:'white',423,251))
return c.toDataURL('image/jpeg',.962).split(',')[1]
}



