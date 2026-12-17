// 48 kHz mono effects stem. All gains relative to the measured narration.
const fs=require('fs'),R=48000,N=Math.round(56.8*R),a=new Float64Array(N),tau=Math.PI*2
let seed=385
const random=()=> (seed=seed*16807%2147483647)/2147483647
const sin=Math.sin,expo=Math.exp
function event(start,len,fn){
 let phase=0,low=0,high=0,rumble=0
 for(let k=0;k<Math.floor(len*R);k++){
 let t=k/R,n=random()*2-1;low+=(n-low)*.042;high+=(n-high)*.22;rumble+=(n-rumble)*.009
 let i=Math.round(start*R)+k
 if(i>=0&&i<N)a[i]+=Math.min(1,t*280,(len-t)*100)*fn(t,low,high-low,rumble,hz=>sin(phase+=tau*hz/R))
 }}
function hit(t,g,f=94,tail=.21){
 event(t,tail*3,(x,l,h,r,w)=>g*expo(-3.7*x/tail)*(.44*w(f*(1+.48*expo(-x*58)))+1.9*l+.37*h*expo(-23*x)))
}
function rustle(t,g,len){event(t,len,(x,l,h)=>g*(l+.41*h)*sin(Math.PI*x/len)**1.4*(.77+.23*sin(45*x)))}
function metal(t,g,f,tail=.55){
 hit(t,g*.81,103,.17)
 for(let [b,m] of [[1,.42],[1.54,.19],[2.67,.11],[3.14,.055]])event(t,tail,(x,l,h)=>g*m*expo(-6*x/tail)*sin(tau*f*b*x))
}
function run(arr,g){
 arr.forEach((v,k)=>{
 let z=g*(.75+random()*.29)
 hit(v,z,66+35*random(),.146+.067*random())
 rustle(v-.048,z*.53,.118)
 rustle(v+.034,z*.66,.10+.08*random())
 if(k%3===0)hit(v+.065,z*.23,145,.08)
 })}
event(0,56.8,(t,l,h,r)=>{
 let level=t<3?.129:t<8.5?.083:t<24?.069:t<27?.036:t<38?.116:t<40?.09:t<44?.035:t<52?.047:.018
 return .67*level*(1+.3*sin(1.6*t)+.2*sin(3.43*t))*(r+.33*l+.032*h)
})
run([.032,.221,.427,.617,.829,1.016,1.216,1.413,1.61,1.82,2.01,2.227,2.405,2.604,2.81],.079)
metal(.72,.021,431);rustle(.96,.04,.5);metal(2.26,.018,367)
function motor(start,dur,level){
 event(start,dur,(x,l,h,r,w)=>{
 let f=57+10*sin(x*2)+6*x
 return level*Math.min(1,x*7,(dur-x)*6)*(.25*w(f)+.53*l+.25*h+.19*sin(tau*(117*x+3*sin(5*x))))*(.83+.17*sin(59*x))
 })
 for(let t=0;t<dur-.1;t+=.135+.025*random())metal(start+t,.009+random()*.008,265+random()*85,.115)
}
motor(3.03,3.98,.061);metal(6.78,.061,181)
event(6.97,1,(t,l,h,r,w)=>sin(Math.PI*t)*(.012*w(330-240*t)+.11*l))
hit(8.027,.23,48,.65);metal(8.074,.155,160,1.19);metal(8.21,.042,388,.46)
for(let i=0;i<8;i++)hit(8.1+random()*.35,.021,189+random()*119,.14)
rustle(9.03,.057,.33)
hit(12.99,.148,56,1.4);event(13,2.8,(t,l,h,r)=>.24*(r+.37*l)*expo(-t))
rustle(14.55,.085,.89);hit(16.38,.118,103,.28);metal(16.415,.037,254,.25);hit(16.72,.048,154,.12);hit(17.04,.024,145,.08)
motor(17.6,1.63,.036);metal(19.2,.037,345,.27);rustle(19.27,.1,.132)
for(let i=0;i<5;i++)metal(22.13+i*.397,.023,634,.082)
rustle(24.07,.089,.51);metal(24.54,.044,266);rustle(25.47,.07,.63);metal(26.19,.037,299)
metal(27.27,.154,183,.27)
event(27.44,.78,(x,l,h,r,w)=>sin(x/.78*Math.PI)*(.036*w(193+55*sin(6*x)+6*sin(37*x))+.069*l))
metal(28.31,.089,151,.37);hit(28.32,.155,83,.4)
run([28.61,28.814,29.011,29.208,29.427],.069)
rustle(29.48,.06,.24)
event(31.62,.65,(x,l,h)=>.208*(l+.55*h)*sin(Math.PI*x/.65)*(.6+.4*sin(82*x)))
metal(32.04,.127,344);hit(32.19,.051,131)
rustle(33.18,.107,.63);rustle(33.76,.08,.51);hit(35.12,.148,62,.42);metal(35.17,.029,239)
rustle(36.03,.05,.54)
// Rounded emergency wail with a short ramp and a muffled tail indoors
event(36.95,4.12,(x,l,h,r,w)=>{
 let amp=.037*Math.min(1,x*5)*expo(-Math.max(0,x-1.6)*1.23)
 let wave=w(314+93*sin(4.5*x-1.23)+28*Math.min(1,x*2))
 return amp*(wave+.15*(2*wave*wave-1))*(.8+.2*sin(5*x))
})
run([38.09,38.29,38.51,38.69,38.91,39.12],.037)
run([39.31,39.5,39.704,39.91,40.11,40.31,40.52,40.71],.087)
rustle(40.48,.083,.46);run([40.85,41.05,41.27,41.45,41.65,41.88,42.22,42.41,42.61,42.79,43.04,43.24,43.46,43.64],.045)
for(const when of [.035,1,2,35.63,36.03]){hit(when,.04,380,.058);metal(when,.018,665,.069)}
rustle(42.32,.052,.48);rustle(43.27,.048,.52)
hit(45.862,.069,213,.078);metal(45.884,.078,354,.11);hit(45.944,.065,160,.12);rustle(46.015,.064,.23)
rustle(47.91,.083,.32);rustle(48.93,.066,.24);hit(49.18,.052,99)
metal(53.22,.079,524,.53);metal(53.262,.046,664,.49)
rustle(54.18,.031,.42)
for(let [start,end,rate] of [[13.4,20.44,6],[28.7,31.36,9],[31.36,34.9,14],[35.6,36.82,21]]){
 for(let q=start;q<end;q+=.018- Math.log(random())/rate)
 event(q,.018,(x,l,h)=>.32*h*expo(-180*x))
}
for(let q of [.22,.615,1.016,28.71,28.92,29.13,29.36,30.54,38.3,38.7]){
 for(let k=0;k<12;k++)event(q+.074*random(),.033,(x,l,h)=>.047*(l+h)*expo(-92*x))
}
metal(31.67,.036,472,.29);metal(32.76,.031,341,.26);metal(36.17,.032,509,.18)
for(let [s0,d,f0] of [[0,8.5,73.42],[8.2,12.5,65.41],[20.4,9,73.42],[29.1,6.1,77.78],[35.55,8.7,73.42],[44.1,8.5,65.41],[52.75,4,73.42]])
 event(s0,d,(x,l,h,r,w)=>.014*Math.min(1,x*3,(d-x)*3)*(.64+.25*sin(x*5))*(w(f0)+.58*sin(tau*x*f0*1.501)+.23*sin(tau*x*f0*3)))
const out=Buffer.alloc(N*2)
for(let i=0;i<N;i++)out.writeInt16LE(Math.round(32767*.29*Math.tanh((a[i]+.095*(a[i-3707]||0)+.057*(a[i-6771]||0))/.29)*Math.min(1,i/410,(N-i)/17500)),2*i)
fs.writeFileSync('Tests/fx-v5.raw',out)

