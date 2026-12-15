// De vaste pop, zelfde tekencode als reel.html (Titanic v6), met outfits en een vrolijk gezicht.
// pop(g,{x,y,s,outfit,kijk,hoek}) tekent hem met zijn voeten op (x,y). kop(g,...) alleen het hoofd.
const D='#171429'
function maak(g){return{
oval(x,y,w,h,col,b=0){g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fillStyle=col;g.fill();if(b){g.lineWidth=b;g.strokeStyle=D;g.stroke()}},
path(a,col,b=6){g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);if(col){g.closePath();g.fillStyle=col;g.fill()}if(b){g.lineWidth=b;g.strokeStyle=D;g.stroke()}}}}
function hoofd(g,{outfit='titanic',kijk=0,blij=true}){
const{oval,path}=maak(g)
if(outfit==='astronaut'){oval(0,-4,160,154,'#f4f6fb',10);oval(-155,0,20,42,'#c9d0e0',8);oval(155,0,20,42,'#c9d0e0',8);oval(0,-2,139,134,'#2c4a74',7)}
if(outfit==='astronaut')g.scale(.87,.87)
oval(0,0,124,119,'#b3b5ce',10);oval(8,-6,111,108,'#fff5e6')
path([-118,11,-130,-51,-102,-98,-56,-115,-71,-130,2,-124,43,-139,38,-122,91,-101,122,-61,119,-10,86,-30,62,-76,25,-49,-32,-44,-10,-63,-70,-42,-92,9],'#573333',8)
path([-106,-66,-73,-99,-17,-110,-54,-88],'#985539',2)
for(let a of[-1,1]){const X=a*41+14
oval(X,13,22,26,'#fff',6);oval(X+kijk,15,9,12,'#181429');oval(X+kijk-2,10,3.4,3.4,'#fff')
blij?path([X-15,-27+(a>0?-7:0),X,-34+(a>0?-7:0),X+15,-27+(a>0?-7:0)],null,9):path([X-a*20,-28,X+a*14,-18],null,10)
for(let j=0;j<3;j++)oval(X+a*(19+j*8),48+j%2*6,2.7,3,'#ba7458')}
if(blij){g.beginPath();g.moveTo(-14,60);g.quadraticCurveTo(14,90,44,56);g.lineWidth=7;g.strokeStyle=D;g.stroke()}else path([0,72,12,65,21,66,33,71],null,6)
if(outfit==='romein'){
for(let i=-5;i<=5;i++){const a=i*.17;g.save();g.rotate(a);path([-17,-128,-20,-196,0,-206,20,-196,17,-128],i%2?'#d93a22':'#ef4e2b',6);g.restore()}
g.beginPath();g.ellipse(0,-30,134,112,0,Math.PI,0);g.lineTo(134,-18);g.lineTo(-134,-18);g.closePath();g.fillStyle='#e7a93c';g.fill();g.lineWidth=9;g.stroke()
path([-134,-44,134,-44,138,-18,-138,-18],'#ffcb62',8)
for(let a of[-1,1])path([a*136,-18,a*134,50,a*104,88,a*92,40,a*104,-18],'#e7a93c',8)}
if(outfit==='loopgraaf'){
g.beginPath();g.ellipse(0,-42,130,108,0,Math.PI,0);g.closePath();g.fillStyle='#6f7a4a';g.fill();g.lineWidth=9;g.strokeStyle=D;g.stroke()
oval(0,-42,166,21,'#828e58',9);path([-76,-96,-34,-122,10,-126],null,5)}
if(outfit==='astronaut'){g.save();g.globalAlpha=.55;g.lineWidth=11;g.strokeStyle='#fff';g.beginPath();g.ellipse(0,-2,122,117,0,3.5,4.25);g.stroke();g.restore()}
}
function sjaal(g,w=0){const{path}=maak(g)
path([-20,-112,-84,-84+w,-122,-66+w,-92,-58+w,-84,-38+w,-8,-83],'#ed561d',6);path([-56,-128,48,-133,55,-98,10,-87,-51,-101],'#ff812a',7)}
function pop(g,{x,y,s=1,outfit='titanic',kijk=0,hoek=0,armen=[.25,-.25],blij=true}){
const{oval,path}=maak(g);g.save();g.translate(x,y);g.scale(s,s);g.rotate(hoek);g.lineJoin=g.lineCap='round'
const been=outfit==='astronaut'?'#e4e8f2':D
for(const a of[-1,1]){path([0,-129,a*24,-72,a*28,-12],null,outfit==='astronaut'?34:17);if(outfit==='astronaut'){g.strokeStyle=been;g.lineWidth=21;g.beginPath();g.moveTo(a*8,-118);g.lineTo(a*24,-72);g.lineTo(a*28,-14);g.stroke()}
oval(a*31,-9,outfit==='astronaut'?27:22,outfit==='astronaut'?12:9,outfit==='astronaut'?'#c9d0e0':D,outfit==='astronaut'?7:3)}
g.translate(0,-129)
const arm=(side,h)=>{g.save();g.translate(side*45,-100);g.rotate(-h);const B=side*26
path([0,0,side*10,50,B,88],null,outfit==='astronaut'?32:18)
if(outfit==='astronaut'){g.strokeStyle='#e4e8f2';g.lineWidth=19;g.beginPath();g.moveTo(0,0);g.lineTo(side*10,50);g.lineTo(B,86);g.stroke()}
oval(B,91,14,14,outfit==='astronaut'?'#ed561d':D,outfit==='astronaut'?6:0);g.restore()}
arm(1,armen[1])
const kleur={titanic:'#176382',romein:'#b3392c',loopgraaf:'#77794c',astronaut:'#f4f6fb'}[outfit]
path([-42,-122,40,-122,60,1,10,11,-54,5],kleur,8)
if(outfit==='titanic'){path([-42,-104,-23,-73,-30,-70,5,-29,-11,-115],'#3c91a0',4);path([40,-102,28,-80,35,-73,8,-39,18,-110],'#358697',4);for(const j of[-63,-36,-10])oval(25,j,5,5,'#ffb453',3)}
if(outfit==='romein'){path([-40,-112,39,-112,50,-38,-46,-36],'#e7a93c',6);path([-44,-74,44,-76],null,4);path([0,-110,2,-38],null,4);for(let i=-2;i<3;i++)path([i*21-9,-34,i*21+9,-34,i*22+8,6,i*22-10,6],'#8d4a2d',4)}
if(outfit==='loopgraaf'){path([-50,-34,54,-36,56,-20,-52,-18],'#4a3326',5);oval(3,-27,8,8,'#ffb453',3);for(const a of[-1,1])path([a*25-13,-78,a*25+13,-78,a*25+13,-52,a*25-13,-52],'#8b8d5c',4)}
if(outfit==='astronaut'){path([-26,-72,30,-72,30,-34,-26,-34],'#c9d0e0',5);oval(-12,-53,6,6,'#ed561d',3);oval(5,-53,6,6,'#ffb453',3);oval(20,-53,4,4,'#176382',2)}
sjaal(g);arm(-1,armen[0]);g.translate(7,-217);hoofd(g,{outfit,kijk,blij});g.restore()}
