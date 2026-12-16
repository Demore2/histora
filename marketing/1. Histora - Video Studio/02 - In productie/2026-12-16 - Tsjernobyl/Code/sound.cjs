const fs=require('fs'),N=48000,b=Buffer.alloc(N*5*2)
let low=0,mid=0,seed=5
for(let i=0;i<5*N;i++){
let t=i/N,n=(seed=seed*16807%2147483647)/1073741824-1
low+=.019*(n-low);mid+=.19*(n-mid)
let a=.46*low*(1+.3*Math.sin(5*t))
if(t<2.9){
let d=(t+.001)%(Math.PI/16)
a+=(.18*Math.sin(360*d+2*Math.sin(49*d))+.27*mid+.32*low)*Math.exp(-24*d)*Math.min(1,d*190)*(.78+.21*Math.cos(16*t))+.035*n*Math.exp(-42*d)
if(Math.cos(16*t)>0)a+=.029*n*Math.sin(16*t)**4
}else{
let u=t-2.9,q=620*u+12*Math.sin(5*u)
a+=Math.min(1,u*10)*(.029*Math.sin(q)+.017*Math.sin(q*3)+.009*Math.sin(5*q)+.15*mid*Math.exp(-50*(u%.084)))
}
b.writeInt16LE(32000*a*Math.min(1,t*100,(5-t)*15),2*i)
}
fs.writeFileSync('Tests/foley.raw',b)

