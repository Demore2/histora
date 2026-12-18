const {sin,cos,PI}=Math,K='#19182a',O='#ff7727'
let t,g,seed=77
const rand=()=> (seed=seed*16807%2147483647)/2147483647
function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
const out=canvas(1080,1920),ctx=out.getContext('2d');let art=canvas(1200,1440),identity=-1,pace=1
function E(a,b){let q=Math.min(1,Math.max(0,(t-a)/(b-a)));return q*q*(3-2*q)}
function at(x,y,s=1,r=0,h=s){g.save();g.translate(x,y);g.rotate(r);g.scale(s,h)}
function end(){g.restore()}
function paint(f,b,k){if(f){g.fillStyle=f;g.fill()}if(b){g.lineWidth=b;g.strokeStyle=k||K;g.stroke()}}
function p(f,a,b=0,k){g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);if(f)g.closePath();paint(f,b,k)}
function l(k,b,...a){p(null,a,b,k)}
function o(f,x,y,w,h,b=0,k){g.beginPath();g.ellipse(x,y,w,h,0,0,7);paint(f,b,k)}
function rect(f,x,y,w,h){g.fillStyle=f;g.fillRect(x,y,w,h)}
function grad(y,Y,...colors){let a=g.createLinearGradient(0,y,0,Y);colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));return a}
