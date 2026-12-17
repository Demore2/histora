const moods=[
// gaze, rise, height, brow, skew, tilt, mouth, width
[3,-2,14,-5,1,-.08,'set',12],[-5,1,16,5,0,.1,'worry',12],[0,0,9,-6,0,-.045,'set',14],[4,-4,20,7,0,-.12,'o',6],
[-5,1,12,-2,7,.14,'side',12],[2,4,15,7,2,.17,'worry',11],[0,-3,20,2,1,-.09,'gasp',10],[5,0,13,1,7,.11,'grit',13],
[0,3,9,5,0,-.15,'worry',9],[-6,-2,18,5,3,-.08,'o',5],[3,-1,15,1,2,.06,'smile',13],[0,-4,13,-1,0,-.13,'laugh',18],
[-2,1,11,-4,3,.12,'smirk',12],[4,-2,13,-4,1,-.1,'grin',17],[-2,0,14,1,-5,.14,'side',14],[0,0,20,6,0,0,'o',8],
[-4,-3,18,6,-3,.15,'grit',16],[4,2,19,7,1,-.17,'gasp',14],[0,4,12,6,1,.19,'worry',14],[0,0,1,5,0,.09,'set',11],
[0,-2,16,5,0,-.02,'worry',13],[0,0,15,1,0,.05,'smile',14],[-4,3,9,-2,4,-.07,'smirk',10],[0,-2,17,-4,0,-.1,'grit',14],
[0,0,18,0,0,0,'o',4],[4,-1,10,3,-3,-.14,'side',9],[0,-3,12,2,1,.13,'smile',10],[1,1,16,6,-1,.15,'gasp',6]]
const cues=[[0,0],[.62,1],[1.55,2],[2.28,3],[3.14,4],[4,5],[12.72,0],[13.5,23],[14.5,2],[15.4,1],[16.18,4],[17.31,9],[17.95,6],[19.1,7],[20.24,2],[20.92,8],[21.4,27],[21.93,19],[22.34,5],[23.36,9],[24.4,14],[25.27,10],[25.7,11],[26.6,13],[27.73,12],[29,22],[29.8,13],[35.16,4],[35.8,10],[36.3,11],[39.88,12],[40.46,13],[41.18,11],[41.72,14],[42.28,15],[43,23],[44.21,16],[45.25,17],[46.3,6],[49.17,18],[50.3,8],[50.82,19],[51.53,1],[52.4,5],[52.94,24],[53.72,27],[54.48,18],[55.28,20],[56.19,2],[56.61,20],[57.21,26],[58,21],[59.04,10],[59.68,21]]
let override=-1
function ease(x){x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
function pose({id,c,tex,m},mode='line'){
let crew=id>0,hero=!crew,jRole=id%4,b=sin(t*4.2+id*2),phase=(mode==='run'?15:9)*t+id*2.7
let march=mode==='walk'||mode==='run',run=mode==='run',wave=mode==='cheer',ready=mode==='line',v=march?sin(phase):0
let n=Math.max(0,cues.findLastIndex(x=>x[0]<=t)),J=override>=0?override:cues[n][1],prev=cues[Math.max(0,n-1)][1],u=override>=0?1:E(cues[n][0],cues[n][0]+.145)
if(crew){J=wave?[11,13,10][id%3]:run?[16,17,7,23][jRole]:march?[12,0,13][id%3]:[1,2,4,0,7,9][id%6];u=1}
let [look,dy,H,brow,skew,tilt,mouth,w]=moods[J].map((x,i)=>i<6?x*u+(1-u)*moods[prev][i]:x)
let blink=(t+.42*id+.53)%3.73;if(!crew&&t>55.6&&t<57)blink=2
tilt+=.032*b+.058*v;look+=.66*sin(t*3+id);if(crew)look=-Math.sign(m.position.x)*3+2*b
let jump=wave?Math.max(0,sin(phase*.66))**2*16:0
g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.lineJoin=g.lineCap='round'
at(c.width/2,c.height-2,c.width/240)
let hip=-75-6*v*v-2*b-jump
for(let i of [-1,1]){
let lift=march?Math.max(0,i*cos(phase))*(run?35:20):0
let x=i*(26+5*v),y=-9-lift-jump
l(K,13,i*12,hip,i*21+v*10,hip*.53-7*i*v,x,y-6)
let pitch=march?Math.max(0,i*cos(phase))*sin(phase)*.91*i:0;at(x,y,i*(1+.11*v*i),pitch,1)
p('#483942',[-9,-23,8,-23,8,-8,15,-5,16,4,11,7,-9,7],4);l('#96715b',3,-7,-20,7,-20);l(K,4,-9,7,15,7);end()}
at(4*v,hip,1+.018*sin(id),.029*b+.066*v+(run?.07:0))
let hands=[]
for(let i of [-1,1]){
let cheer=wave?ease((t-(t<30?23.53+(!crew?1.86:id*.105):t<38?35.21:39.88))*3):0
if(override>=0&&wave)cheer=1
let y=-10+3*b-(i>0?8:0),x=i*54,ex=i*46,ey=-37
if(ready&&i===1){x=79;y=-22-17*E(.2,1.3)+10*E(20,22);ex=48;ey=-22}
if(ready&&i<0){let a=E(1,2)-E(3.2,4.4)+E(16,17)-E(18,19);y-=a*42;ex-=a*7;x-=18*a}
if(march){x=i*(46+9*v);y=-21+(run?40:21)*i*v-(run?24:0);ey=-33+9*i*v;ex=i*57}
if(wave){x=i*(54+cheer*(26+10*b));y-=cheer*(103+12*b+4*i);ey-=cheer*45;ex=i*(46+25*cheer)}
if(mode==='end'&&i<0){let a=E(57.28,57.88)-E(59.3,59.95);x-=27*a;y-=a*(73+7*sin(t*13));ex-=13*a;ey-=a*14}
if(mode==='salute'&&i>0){let a=E(39.88,40.55)-E(41.55,42.27);x+=13*a;y-=a*112;ex+=40*a;ey-=32*a}
l(K,22,i*22,-65,ex,ey,x,y);l('#234477',14,i*22,-65,ex,ey,x,y)
let h=Math.atan2(y-ey,x-ex)
at(x,y,1,h);p('#c03629',[-19,-10,-6,-10,-6,10,-19,10],3);end()
if(i===1&&ready){let a=y,X=x-11,breath=b
/*decor*/
}
hands.push([x,y])}
p('#18345b',[-34,-79,33,-79,39,10,-39,10],5)
p('#cb3733',[-19,-78,0,-38,19,-78],3)
for(let i of [-1,1]){l('#f4e3bf',10,i*28,-70,-i*22,-5);l('#dc4934',8,i*36,-62,i*20,-69);o('#ffcb58',i*16,-21,3,3)}
l(K,12,-33,-7,34,-7);rect('#f3bc55',-7,-13,14,12)
at(0,-130+1.6*b,1,tilt)
o(crew?['#ffe2ca','#eac3a1','#f3d9bd','#d19771'][jRole]:'#fff2ed',0,0,65,58,5)
if(crew&&jRole===2)p('#6c3e33',[-63,1,-40,30,0,24,46,26,63,4,50,45,17,62,-26,56,-56,37],4)
for(let i of [-1,1]){
let X=i*(crew?23+2*jRole:26)+look*.42,Y=4+dy*.43,h=H+.45*b
let shut=H<3||blink<.077&&override<0||J===11
if(shut)l(K,4,X-12,Y+2,X,Y+(J===11?-5:6),X+12,Y+2)
else{
o('white',X,Y,14,h,3);let a=X+look,d=Y+dy*.6
o(K,a,d,J===15?4.8:7,Math.min(11,h*.58));o('white',a+2,d-3,2.4,2.4)}
let by=Y-Math.max(h,9)-8+i*skew
l(K,4.5,X-11,by-i*brow,X+11,by+i*brow)
if(!crew)for(let k of [-1,0,1])o('#b86c51',X+i*12+5*k,25-k*k*3,1.8,1.8)}
at(look*.6,35)
if(mouth==='o'||mouth==='gasp'){o(K,0,0,w,mouth==='gasp'?10:w*1.1);if(mouth==='gasp')o('#d66a6c',0,5,w*.61,3)}
else if(['grit','laugh','grin'].includes(mouth)){
g.beginPath();g.moveTo(-w,-4);g.quadraticCurveTo(0,mouth==='grit'?-11:2,w,-4);g.quadraticCurveTo(1,mouth==='grit'?8:22,-w,-4);paint(mouth==='laugh'?K:'white',3)
if(mouth==='laugh')o('#e57e76',0,5,8,2.8)}
else{let h=mouth==='smile'?12:mouth==='worry'?-11:mouth==='smirk'?7:0
g.beginPath();g.moveTo(-w,1);g.quadraticCurveTo(0,h,w,mouth==='smirk'?-6:mouth==='side'?6:1);paint(null,4)}
end()
if(J===16||J===7)o('#a3d8ea',-48,17+4*b,4,7,2)
if(!crew){p('#633436',[-62,6,-78,-24,-59,-20,-73,-55,-40,-49,-51,-79,-13,-66,10,-86,53,-70,38,-64,74,-44,55,-32,62,-19,16,-32,-17,-24,-38,-34],5);p('#ffffff24',[-58,-48,-32,-44,-40,-64,-11,-55,9,-70,38,-67,2,-58,-19,-42])}
else{p('#232942',[-70,-27,-76,-115,75,-115,68,-27],5);l('#f2bd55',6,-69,-104,68,-104);l(K,12,-70,-25,70,-25);o('#e5b452',0,-57,14,18,3);o(jRole===1?'#e6dabb':'#bb3228',47,-116,15,16,3);if(jRole===1)for(let i of [-1,1])o('#644539',i*11,29,13,5,2)}
end()
for(let [x,y] of hands){o('#ffe0bd',x,y,10,10,4);for(let k of [-3,2])l('#ba7962',1.5,x-1,y+k,x+7,y+k-1)}
end();end();g.globalCompositeOperation="source-atop";let shade=g.createLinearGradient(0,0,c.width,0);shade.addColorStop(0,"#ffc77436");shade.addColorStop(.4,"#ffe5bb08");shade.addColorStop(1,"#171e4b45");rect(shade,0,0,c.width,c.height);g.globalCompositeOperation="source-over";tex.needsUpdate=true}
function reactions(){
let sheet=canvas(7*200,4*265),d=sheet.getContext('2d')
d.fillStyle='#ccc4a8';d.fillRect(0,0,sheet.width,sheet.height)
for(let j=0;j<28;j++){override=j;t=j*.41;let a=people.at(-1);pose(a,[10,11,13].includes(j)?'cheer':j===17?'run':'line')
d.drawImage(a.c,0,145,960,1060,j%7*200,Math.floor(j/7)*265,204,238)
d.fillStyle=K;d.font='bold 17px Arial';d.fillText(j+1,j%7*200+90,Math.floor(j/7)*265+255)}
override=-1;return sheet.toDataURL('image/jpeg',.95)}


