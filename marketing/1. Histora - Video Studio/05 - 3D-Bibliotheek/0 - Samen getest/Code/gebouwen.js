// Gebouwen op schaal van het poppetje (3,74 hoog, hoofd 2,1 breed). Voorkant +Z, onderkant y=0, midden van de plattegrond op x=z=0.
// Elke functie geeft een THREE.Group terug met .maat {b,h,d,voor}, .licht(0..1) en de bewegende delen als functies.
import {waterMat} from './env.js'
import {bouw,puin,pluim,V,sin,cos,tan,PI,max,min,abs,floor,ceil,round,hypot,sqrt,sign,cl,zacht,mix,tint,rng,ruis,GOUD,INK,T,time} from './bouwdoos-gebouwen.js'
const RUIT=0x2c3b50,ROET=0x2c2422

// ---------- gedeelde onderdelen ----------
const rij=(n,b)=>Array.from({length:n},(_,i)=>(i-(n-1)/2)*b)
// raam in een gat van de muur (voorvlak z=0). stijl: schuif | lood | staal | rooster | fabriek
function raam(k,g,stijl='schuif',{kl=0xf2ead9,diep=.2,tape=false,gordijn=0xe9dcc6}={}){
 let {x,y,w,h,boog=0}=g,heel=k.heel(x-w/2-.3,y+h+.2)&&k.heel(x+w/2+.3,y+h+.2),R=!!k.R;if(R&&!heel)return
 if(R){kl=tint(kl,-.62);if(k.r()<.35)return}
 let z=-diep,t=stijl=='staal'?.09:.15,hh=h-boog,M=stijl=='lood'||stijl=='rooster'?'hout':'verf'
 for(let j of [-1,1])k.blok(M,kl,x+j*(w/2-t/2),y+hh/2,z,t,hh,.16)
 k.blok(M,kl,x,y+t/2,z,w-t,t,.17);if(!boog)k.blok(M,kl,x,y+h-t/2,z,w-t,t,.17);else{k.blok(M,kl,x,y+hh,z,w-t,t*.8,.13);let P=[];for(let i=0;i<=12;i++){let a=i/12*PI;P.push(V(x+(w/2-t/2)*cos(a),y+hh+(boog-t/2)*sin(a),z))}k.buis(M,kl,P,t*.5,{rond:6,seg:16})}
 if(!R)k.glas(RUIT,x,y+h/2,z-.03,w-t,h-t*.6,{boog:max(0,boog-t*.6)})
 else k.op({x,y:y+hh*.45,z,rz:(k.r()-.5)*.7},()=>k.blok(M,kl,0,0,0,w*.86,t*.7,.1))
 if(R)return
 let H=(yy,b=.07,d=.1)=>k.blok(M,kl,x,yy,z,w-t,b,d),W=(xx,b=.07,d=.1,h0=0,h1=hh)=>k.blok(M,kl,xx,y+(h0+h1)/2,z,b,h1-h0,d)
 if(stijl=='schuif'){H(y+hh*.52,.13,.2);if(w>1.7)W(x);if(boog)W(x,.07,.1,hh,h-t)}
 if(stijl=='staal'){let n=max(1,round(w/1.15));for(let i=1;i<n;i++)W(x-w/2+i*w/n,.09);for(let i=1;i<4;i++)H(y+h*i/4,.05,.08);if(tape)for(let i=0;i<n;i++)for(let q of [-1,1]){let cw=w/n;k.blok('egaal',0xe6dcc0,x-w/2+(i+.5)*cw,y+h/2,z-.008,hypot(cw,h)-.24,.07,.01,{rz:q*Math.atan2(h,cw),r:0,lijn:0})}}
 if(stijl=='fabriek'){let n=max(2,round(w/.85)),m=round(h/.95);for(let i=1;i<n;i++)W(x-w/2+i*w/n,.06,.09,0,h-(boog?boog*(1-sqrt(max(0,1-(2*i/n-1)**2))):0)-.08);for(let i=1;i<m;i++){let yy=y+i*h/m;if(yy<y+hh)H(yy,.05,.08);else{let q=sqrt(max(0,1-((yy-y-hh)/boog)**2));k.blok(M,kl,x,yy,z,(w-t)*q,.05,.08)}}}
 if(stijl=='lood'){W(x,.13,.14);let s=.42;for(let d of [-1,1])for(let c=-h-w;c<h+w;c+=s){let a=[-w/2+t,d*(-w/2+t)+c],b=[w/2-t,d*(w/2-t)+c],lo=-h/2+t,hi=h/2-t;let cut=(p,q)=>{if(p[1]<lo){p=[p[0]+(lo-p[1])/(q[1]-p[1])*(q[0]-p[0]),lo]}if(p[1]>hi){p=[p[0]+(hi-p[1])/(q[1]-p[1])*(q[0]-p[0]),hi]}return p};if(max(a[1],b[1])<=lo||min(a[1],b[1])>=hi)continue;let A=cut(a,b),B=cut(b,a);if(hypot(A[0]-B[0],A[1]-B[1])<.1)continue;k.staaf('metaal',0x565a63,V(x+A[0],y+h/2+A[1],z+.01),V(x+B[0],y+h/2+B[1],z+.01),.017,{seg:5,lijn:0})}}
 if(stijl=='rooster'){for(let i=1;i<4;i++)k.staaf('ijzer',0x3a3438,V(x-w/2+i*w/4,y,z+.06),V(x-w/2+i*w/4,y+h,z+.06),.035);H(y+h/2,.07,.12)}
}
// draaiend deurblad. teken(d,w,h) bouwt het blad met het scharnier links op x=0, voorvlak z=0
function deurblad(k,x,z,y,w,h,kant,teken){let d=k.deel(x,y,z);teken(d,w,h,kant);return q=>{d.g.rotation.y=kant*zacht(q)*1.75}}
const lantaarn=(k,x,y,z,kl=0x25232c,s=1)=>k.op({x,y,z,s},()=>{k.staaf('ijzer',kl,V(0,.75,-.55),V(0,.75,0),.045);k.cil('ijzer',kl,0,.62,0,.05,.27,.2,{seg:6});k.cil('ijzer',kl,0,-.02,0,.19,.12,.08,{seg:6});for(let i=0;i<6;i++){let a=i*PI/3;k.staaf('ijzer',kl,V(.18*cos(a),0,.18*sin(a)),V(.25*cos(a),.55,.25*sin(a)),.02,{seg:5})}for(let i=0;i<4;i++)k.glas(0xd8c79a,.155*sin(i*PI/2),.27,.155*cos(i*PI/2),.3,.46,{ry:i*PI/2,s:.8})})
const schoorsteen=(k,x,y,z,w,h,d,c,{potten=2,mat='baksteen'}={})=>{k.blok(mat,c,x,y+h/2,z,w,h,d,{r:.03});k.blok(mat,tint(c,-.15),x,y+h-.5,z,w+.18,.22,d+.18,{r:.04});k.blok('steen',0xb9a994,x,y+h+.06,z,w+.26,.2,d+.26,{r:.05});for(let i of rij(potten,w/potten))k.draai('dak',0xb5653f,x+i,y+h+.1,z,[[.17,0],[.21,.08],[.15,.2],[.13,.7],[.18,.76],[.18,.84],[.1,.84],[.1,.4],[0,.4]],{seg:14})}
const vloer=(k,x,y,z,w,d,{c=0x7a5a40,dik=.22,gat}={})=>{let n=ceil(w/.6);for(let i=0;i<n;i++){let X=x-w/2+(i+.5)*w/n;if(!gat){k.blok('hout',tint(c,(k.r()-.5)*.2),X,y-dik/2,z,w/n-.015,dik,d,{r:.02,lijn:0});continue}let N=ceil(d/.5),st=null;for(let j=0;j<=N;j++){let Z=z-d/2+j*d/N,ok=j<N&&!gat(X,Z+.25);if(ok&&st==null)st=Z;if(!ok&&st!=null){let e=Z+(k.r()-.5)*.5;if(e-st>.5)k.blok('hout',tint(c,-.35*k.r()),X,y-dik/2,(st+e)/2,w/n-.02,dik,e-st,{r:.02});st=null}}}}
// hoogteveld van een ruïne: twee hoeken blijven hoog, daartussen is het huis ingestort
const instort=(W,D,H,seed,laag=.26)=>{let r=rng(seed*13+5),s=r()<.5?-1:1,o=r()*50;return (x,z)=>{let a=hypot((x-s*W/2)/W,(z-D/2)/D*.75),b=hypot((x+s*W/2)/W,(z+D/2)/D),q=max(1.12-1.35*a,.9-1.5*b);return H*max(laag*(.5+ruis(x*.5+o,z*.5)),q+.34*(ruis(x*.38+o,z*.38+3)-.5))}}
const start=(parent,o,H,W,D)=>{let k=bouw(parent,0,0,0,{seed:o.seed,lijn:o.lijn});if(o.ruine){k.R=instort(W,D,H,o.seed,o.laag)}return k}

// ================= 1. Romeins huis (domus) =================
export function romeinsHuis(parent,{kleur=0xeedfc2,sokkel=0xa63d2c,dak=0xc46c42,deur=0x6b3f2a,luifel=0xb5402e,breedte=16,diepte=16,verdiepingen=1,winkel=breedte>=14,ruine=false,seed=1,lijn=.03}={}){
 let W=breedte,D=diepte,h0=6.3,h=h0+(verdiepingen-1)*4.7,o={seed,ruine,lijn},k=start(parent,o,h,W,D),g=k.g,vl=3.9,dx=winkel?-W*.16:0,R=ruine
 let dg={x:dx,y:0,w:2.7,h:4.7},gaten=[dg],shop=winkel&&{x:W/2-3.1,y:0,w:4,h:4.2},ram=[]
 if(shop)gaten.push(shop)
 for(let x of [-W/2+1.7,...(shop?[]:[W/2-1.7])])ram.push({x,y:3.6,w:.95,h:1.15});for(let f=1;f<verdiepingen;f++)for(let x of rij(max(2,round(W/4)),W/max(2,round(W/4))))ram.push({x,y:h0+(f-1)*4.7+1.4,w:1.15,h:1.7})
 let wand=(w,G)=>{k.muur('pleister',kleur,{w,h,d:.55,gaten:G,kern:'steen:.8:.34',kc:0xa98f70});let sok=1.55,L=[[-w/2,w/2]];for(let q of G)if(q.y<sok)L=L.flatMap(([a,b])=>q.x-q.w/2-.02>a&&q.x<b?[[a,q.x-q.w/2],[q.x+q.w/2,b]]:[[a,b]]);for(let [a,b] of L){k.blok('pleister',sokkel,(a+b)/2,sok/2,.0,b-a,sok,.12,{r:.03,lijn:.5});k.blok('pleister',0x2b2226,(a+b)/2,sok+.06,0,b-a,.13,.15,{r:.02})}}
 let zij=[{x:0,y:3.7,w:.8,h:1},{x:-D*.3,y:3.7,w:.8,h:1},{x:D*.3,y:3.7,w:.8,h:1}]
 k.op({z:D/2},()=>{wand(W,[...gaten,...ram]);for(let q of ram){raam(k,q,'rooster',{kl:0x6a4a34,diep:.25});if(k.heel(q.x,q.y+q.h,.6))k.blok('steen:9:9',0xd8c6a4,q.x,q.y-.1,.04,q.w+.3,.18,.3)}})
 k.op({z:-D/2,ry:PI},()=>wand(W,[]));for(let s of [-1,1])k.op({x:s*W/2,ry:s*PI/2},()=>{wand(D-.02,zij);for(let q of zij)raam(k,q,'rooster',{kl:0x6a4a34,diep:.25})})
 // vloer, stoep, binnenmuren rond het atrium
 k.blok('steen:1.3:1.3',0xb9a68a,0,.04,0,W+.9,.1,D+.9,{r:.03,lijn:0});let iw=W-2*vl,id=D-2*vl,bh=h-.9
 let bin=(w,G)=>k.muur('pleister',tint(kleur,-.06,0xc98a50),{w,h:bh,d:.35,gaten:G,kern:'steen:.8:.34',kc:0xa98f70}),dq=w=>[{x:0,y:0,w:2.6,h:4.4},...(w>7?[-1,1].map(j=>({x:j*(w/2-1.1),y:0,w:1.5,h:3.8})):[])]
 k.op({z:id/2,ry:PI},()=>bin(iw,[{x:-dx,y:0,w:2.7,h:4.6}]));k.op({z:-id/2},()=>bin(iw,dq(iw)));for(let s of [-1,1])k.op({x:s*iw/2,ry:-s*PI/2},()=>bin(id,dq(id)))
 for(let s of [-1,1])k.op({x:dx+s*1.75,z:D/2-vl/2-.3,ry:-s*PI/2},()=>bin(vl-.4,[]))
 // atrium: zuilen met basement en kapiteel, regenbak
 let ov=1.55,cx=iw/2-ov,cz=id/2-ov
 for(let a of [-1,1])for(let b of [-1,1]){let X=a*cx,Z=b*cz,T0=R?min(k.R(X,Z)*(.7+k.r()),h-1.1):h-1.35;k.cil('steen:9:9',0xe8dcc4,X,.2,Z,.36,.42,.24);let H=max(1.2,T0);k.draai('pleister',0xb5442f,X,.3,Z,[[.3,0],[.3,H*.36]],{seg:18});k.draai('steen:9:9',0xefe5d0,X,.3,Z,[[0,0],[.29,0],[.285,H*.4],[.24,H-.3],[0,H-.3]],{seg:18});if(!R||H>h-2)k.op({x:X,y:H,z:Z},()=>{k.cil('steen:9:9',0xefe5d0,0,.05,0,.4,.25,.24);k.blok('steen:9:9',0xefe5d0,0,.24,0,.84,.18,.84)})}
 if(!R)for(let s of [-1,1]){k.blok('hout',0x5b3a28,0,h-.95,s*cz,2*cx+.9,.36,.4);k.blok('hout',0x5b3a28,s*cx,h-.95,0,.4,.34,2*cz+.9)}
 for(let s of [-1,1]){k.blok('steen:9:9',0xd9cbb0,0,.2,s*(cz-.35),2*cx-.4,.28,.35);k.blok('steen:9:9',0xd9cbb0,s*(cx-.35),.2,0,.35,.28,2*cz-.4)}k.blok('lak',R?0x5c4c3c:0x3d7f8c,0,.12,0,2*cx-.9,.08,2*cz-.9,{lijn:0})
 // ingang: pilasters, kroonlijst en fronton
 k.op({z:D/2},()=>{let P=0xe9dcc0;for(let j of [-1,1]){let X=dx+j*1.72;if(!k.heel(X,4))continue;k.blok('steen:9:9',P,X,.22,.14,.82,.44,.5);k.blok('pleister',sokkel,X,2.5,.1,.62,4.2,.34);for(let q of [-.18,0,.18])k.blok('pleister',tint(sokkel,-.25),X+q,2.6,.275,.05,3.8,.02,{lijn:0});k.blok('steen:9:9',P,X,4.72,.14,.86,.3,.5);k.blok('steen:9:9',P,X,4.5,.12,.74,.12,.42)}
  if(k.heel(dx-2,5.4)&&k.heel(dx+2,5.4)){k.blok('steen:9:9',P,dx,5.02,.12,4.5,.34,.5);k.blok('pleister',0x2f5f78,dx,5.26,.1,4.2,.16,.4);k.vorm('steen:9:9',P,[[dx-2.4,5.34],[dx+2.4,5.34],[dx,6.25]],.62,{z:.4});}
  if(!R)k.op({z:.42},()=>{k.vorm('pleister',sokkel,[[dx-1.6,5.46],[dx+1.6,5.46],[dx,6.04]],.1);k.cil('metaal',0xc98a45,dx,5.66,.02,.15,.15,.06,{as:'z'})})
  k.blok('steen:9:9',0xcdbb9a,dx,.1,.3,3.2,.2,1.1)})
 g.deur=()=>g;g.deurMidden=V(dx,0,D/2)
 if(!R){let bl=[-1,1].map(s=>deurblad(k,dx+s*1.33,D/2-.2,.1,1.32,4.5,-s,(d,w,h,ka)=>{d.blok('hout',deur,ka*w/2,h/2,-.08,w-.02,h,.16);for(let r=0;r<3;r++){let y=.85+r*1.42;d.blok('hout',tint(deur,-.25),ka*w/2,y,.01,w*.72,1.12,.06);d.blok('hout',tint(deur,.12),ka*w/2,y,.03,w*.52,.86,.06);for(let a of [-1,1])for(let b of [-1,1])d.bol('metaal',0xd9a64e,ka*w/2+a*w*.41,y+b*.63,.01,.05)}d.ring('metaal',0xd9a64e,ka*(w-.22),2.25,.1,.13,.028)}));g.deur=q=>{bl.forEach(f=>f(q));return g}}
 // winkel: toonbank met kruiken, luifel, luik
 if(shop)k.op({z:D/2},()=>{let S=shop;k.blok('pleister',0xb5442f,S.x+.55,.75,-.45,2.7,1.5,.9);k.blok('steen:9:9',0xe5dcc8,S.x+.55,1.56,-.45,2.85,.16,1.02);if(!R)for(let i of [-1,0,1]){let X=S.x+.55+i*.85;k.draai('dak',[0xb9683f,0xd08a55,0xa85a38][i+1],X,1.6,-.45,[[0,0],[.13,0],[.29,.3],[.26,.55],[.13,.7],[.13,.84],[.19,.9],[.1,.9],[.1,.7]],{seg:18});for(let s of [-1,1])k.buis('dak',0xb9683f,[V(X+s*.13,2.4,-.45),V(X+s*.32,2.36,-.45),V(X+s*.26,2.08,-.45)],.03,{seg:10})}
  k.blok('hout',0x5b3a28,S.x,S.h+.1,.02,S.w+.5,.32,.3);if(!R){let N=10,M=8,P=[];for(let i=0;i<=N*2;i++){let row=[];for(let j=0;j<=M;j++){let u=i/(N*2),v=j/M;row.push([S.x-2.3+4.6*u,S.h+.34-1.05*v-.16*sin(v*PI)*(.6+.4*cos(u*4*PI)),.12+2.1*v])}P.push(row)}for(let i=0;i<N;i++)k.net('stof',i%2?luifel:0xf0e4cc,P.slice(i*2,i*2+3),{om:true,lijn:0});for(let i=0;i<N;i++)k.net('stof',i%2?luifel:0xf0e4cc,P.slice(i*2,i*2+3).map(r=>r.map(q=>[q[0],q[1]-.05,q[2]])),{lijn:0});for(let i=0;i<N;i++)k.vorm('stof',i%2?luifel:0xf0e4cc,[[S.x-2.3+i*.46,0],[S.x-1.84+i*.46,0],[S.x-1.9+i*.46,-.3],[S.x-2.07+i*.46,-.4],[S.x-2.24+i*.46,-.3]].map(([a,b])=>[a,b+S.h-.7]),.05,{lijn:0,z:0})
   for(let s of [-1,1]){k.staaf('hout',0x5b3a28,V(S.x+s*2.2,S.h-.74,2.2),V(S.x+s*2.2,S.h-2.0,.06),.05);k.staaf('hout',0x5b3a28,V(S.x+s*2.2,S.h-.74,2.2),V(S.x+s*2.2,S.h+.2,.1),.05)}k.staaf('hout',0x5b3a28,V(S.x-2.3,S.h-.72,2.2),V(S.x+2.3,S.h-.72,2.2),.05)}})
 // balkon op de verdieping
 if(verdiepingen>1&&!R)k.op({z:D/2},()=>{let y=h0+.35,B=0x6a4630;for(let x of rij(ceil(W/2.2),W/ceil(W/2.2)))k.blok('hout',B,x,y-.18,.75,.2,.24,1.9);k.op({x:0,z:.85},()=>{for(let i=0;i<4;i++)k.blok('hout',tint(B,.1),0,y,-.55+i*.42,W-.3,.12,.4)});for(let x of rij(ceil(W/.55),(W-.5)/ceil(W/.55)))k.blok('hout',B,x,y+.6,1.62,.07,1.1,.07);k.blok('hout',B,0,y+1.18,1.62,W-.3,.12,.14)})
 if(!R)for(let j of [-1,1])lantaarn(k,dx+j*2.45,3.5,D/2+.6,0x5a3a28,.9)
 // dak: schilddak als ring met open atrium
 let a=.36,ee=.75,na=1.95,bu=na+ee,bi=vl+ov-.1-na,yn=h+bu*tan(a)-.12,E=[[0,1],[PI/2,0],[PI,1],[-PI/2,0]]
 if(!R){for(let [ry,f] of E){let L=f?W:D,P=f?D:W,lb=bu/cos(a),li=bi/cos(a);k.op({ry},()=>{k.dak(dak,{x:-L/2-ee,y:yn-bu*tan(a),z:P/2+ee,helling:a,b:L+2*ee,l:lb,soort:'romeins',tw:.62,th:.78,x0:v=>v*cos(a),x1:v=>L+2*ee-v*cos(a)})
   let il=L-2*(na+bi);k.dak(dak,{x:-il/2,y:yn-bi*tan(a),z:-(P/2-na-bi),ry:PI,helling:a,b:il,l:li,soort:'romeins',tw:.62,th:.78,x0:v=>-v*cos(a),x1:v=>il+v*cos(a)})
   for(let i=0,n=round((L-2*na)/.62);i<n;i++)k.op({x:-L/2+na+(i+.5)*(L-2*na)/n,y:yn+.13,z:P/2-na},()=>k.cil('dak',tint(dak,(k.r()-.5)*.25),0,0,0,.2,.24,.66,{as:'x',seg:12,lijn:.6}))
   for(let i=0,n=round((L+2*ee)/.62);i<n;i++)k.op({x:-L/2-ee+(i+.5)*(L+2*ee)/n,y:yn-bu*tan(a)+.2,z:P/2+ee+.03},()=>k.vorm('dak',tint(dak,.1),[[-.15,-.13],[.15,-.13],[.17,.08],[0,.27],[-.17,.08]],.07,{lijn:.6}))
   k.balk('dak',tint(dak,-.1),V(-L/2-ee,yn-bu*tan(a)+.16,P/2+ee),V(-L/2+na,yn+.12,P/2-na),.42,.24);k.blok('hout',0x5b3a28,0,yn-bu*tan(a)-.1,P/2+ee-.12,L+2*ee-.2,.2,.14)})}}
 else{ruineRest(k,W,D,h,dak,'romeins',[[W*.12,D*.18,W*.24,1.7],[-W*.2,-D*.2,W*.22,1.5],[dx+4.4,D/2+1.0,2.2,.8]],[0xb3654a,0xa98f70,0xc9b592])}
 return k.klaar()}
function ruineRest(k,W,D,h,dak,soort,hopen,kleuren,o={}){puin(k,hopen,{kleuren,...o});let r=k.r;for(let i=0;i<46;i++){let q=hopen[i%hopen.length],a=r()*6.28,d=q[2]*(.3+r()*.9);k.blok('dak',tint(dak,(r()-.6)*.4),q[0]+cos(a)*d,.12+max(0,1-(d/q[2])**2)*q[3]*.8,q[1]+sin(a)*d,.42,.07,.55,{rx:(r()-.5),ry:r()*6,rz:(r()-.5)})}}

// ================= 2. Middeleeuws vakwerkhuis =================
export function vakwerkhuis(parent,{kleur=0xeedcb4,hout=0x4d3226,dak=0xa8523a,luik=0x3f6b52,deur=0x6d4128,steen=0x9b8f84,breedte=9.6,diepte=11,verdiepingen=3,ruine=false,seed=1,lijn=.03}={}){
 let W=breedte,D=diepte,n=verdiepingen,h0=5.2,hv=4.5,ov=.5,H=h0+(n-1)*hv,o={ruine,seed,lijn,laag:.3},k=start(parent,o,H*1.15+2,W,D),g=k.g,R=ruine,r=k.r
 let zf=f=>D/2+f*ov,wf=f=>W+f*.0,he=.96,nok=(W/2+.55)*tan(he),B=(a,b,w=.36,d=.34)=>{let c=hout;if(R){let N=16,op=i=>{let p=a.clone().lerp(b,i/N);return k.top(p.x)>p.y-.35},best=[0,-1],st=null;for(let i=0;i<=N+1;i++){let o=i<=N&&op(i);if(o&&st==null)st=i;if(!o&&st!=null){if(i-1-st>best[1]-best[0])best=[st,i-1];st=null}}if(best[1]-best[0]<3)return;let u=best[0]/N,v=min(1,(best[1]+(best[1]<N?1+r():0))/N),A=a.clone().lerp(b,u);b=a.clone().lerp(b,v);a=A;c=tint(hout,v<1||u>0?-.6:-.25)}k.balk('hout',tint(c,(r()-.5)*.14),a,b,w,d)}
 // stijl- en regelwerk op een wand: vakken met schoren, ramen blijven vrij
 let vak=(w,h,G,nv,{kruis=true,y0=0}={})=>{let xs=rij(nv+1,(w-.36)/nv),z=.1;for(let x of xs)if(!G.some(q=>abs(x-q.x)<q.w/2-.02))B(V(x,y0,z),V(x,y0+h,z));B(V(-w/2,y0+.18,z+.04),V(w/2,y0+.18,z+.04),.38,.4);B(V(-w/2,y0+h-.18,z+.04),V(w/2,y0+h-.18,z+.04),.38,.4)
  let ym=y0+1.45;for(let i=0;i<nv;i++){let a=xs[i],b=xs[i+1],q=G.find(q=>q.x>a&&q.x<b);if(q&&q.y<.5+y0)continue;B(V(a,ym-.12,z),V(b,ym-.12,z),.26,.3);if(q){B(V(a,q.y+q.h+.12,z),V(b,q.y+q.h+.12,z),.24,.3);if(kruis){B(V(a+.1,y0+.35,z-.03),V(b-.1,ym-.25,z-.03),.22,.24);B(V(b-.1,y0+.35,z-.05),V(a+.1,ym-.25,z-.05),.22,.24)}}
   else if(i==0||i==nv-1||r()<.4){let s=i==0?1:i==nv-1?-1:r()<.5?1:-1;let [p,e]=s>0?[a,b]:[b,a];let P=[V(e-s*.12,y0+.35,z-.03),V(mix(e,p,.62),y0+h*.5,z-.03),V(p+s*.12,y0+h-.4,z-.03)];if(!R)for(let j=0;j<2;j++)B(P[j],P[j+1].clone().addScaledVector(P[j+1].clone().sub(P[j]).normalize(),.1),.26,.26);else B(P[0],P[2],.26,.26)}}}
 // begane grond: natuursteen met deur en raam
 let deurX=-W*.24,dg={x:deurX,y:.0,w:2.6,h:4.55,boog:1.0},rg={x:W*.22,y:1.55,w:2.9,h:2.1},st=`steen:.95:.46`
 k.blok('steen:1.2:1.2',0x84796e,0,.05,.1,W+.7,.12,D+.9,{lijn:0,r:.03})
 k.op({z:D/2},()=>{k.muur(st,steen,{w:W,h:h0,d:.55,gaten:[dg,rg],kern:st,kc:tint(steen,-.12)});raam(k,rg,'lood',{kl:0x5a3b2a});if(k.heel(rg.x,3.6)){k.blok('steen:9:9',tint(steen,.2),rg.x,rg.y-.12,.08,rg.w+.5,.24,.45);k.blok('hout',hout,rg.x,rg.y+rg.h+.16,.03,rg.w+.6,.34,.3)}
  // boogstenen rond de deur
  if(k.heel(deurX,5))for(let i=0;i<9;i++){let a=(i+.5)/9*PI,c=cos(a)*1.52,s=sin(a)*1.22;k.op({x:deurX+c,y:3.55+s,z:.05,rz:a-PI/2},()=>k.blok('steen:9:9',tint(steen,.12+.12*r()),0,0,0,.5,.5,.3))}
  for(let j of [-1,1])for(let i=0;i<5;i++)k.blok('steen:9:9',tint(steen,.1+.12*r()),deurX+j*(1.5+(i%2)*.09),.38+i*.7,.04,.42+(i%2)*.18,.66,.28);k.blok('steen:9:9',tint(steen,.1),deurX,.1,.4,3,.22,1.1)})
 g.deur=()=>g;g.deurMidden=V(deurX,0,D/2);if(!R){let f=deurblad(k,deurX-1.28,D/2-.22,.08,2.56,4.42,1,(d,w,h)=>{let N=6;for(let i=0;i<N;i++){let u=(i+.5)/N,hh=h-1+sqrt(max(0,1-(2*(i<N/2?i/N:(i+1)/N)-1)**2))*1.0;hh=max(h-.96,hh-.02);d.blok('hout',tint(deur,(r()-.5)*.2),u*w,hh/2,-.08,w/N-.015,hh,.15,{r:.03})}for(let y of [.9,3.0]){d.blok('ijzer',0x33303a,w*.44,y,.02,w*.84,.17,.05);d.bol('ijzer',0x33303a,w*.86,y,.02,.14,.14,.04);for(let i=0;i<4;i++)d.bol('ijzer',0x4a4650,.2+i*.5,y,.05,.045)}d.ring('ijzer',0x33303a,w-.3,2.0,.09,.14,.03)});g.deur=q=>{f(q);return g}}
 for(let s of [-1,1])k.op({x:s*W/2,ry:s*PI/2},()=>{let q=[{x:s*D*.12,y:1.8,w:1.3,h:1.7}];k.muur(st,steen,{w:D,h:h0,d:.5,gaten:q,kern:st,kc:tint(steen,-.12)});raam(k,q[0],'lood',{kl:0x5a3b2a})});k.op({z:-D/2,ry:PI},()=>k.muur(st,steen,{w:W,h:h0,d:.5,kern:st,kc:tint(steen,-.12)}))
 if(!R)for(let f=1;f<=n;f++)vloer(k,0,h0+(f-1)*hv+.05,f*ov/2-.2,W-.8,D+(f-1)*ov-.6)
 else vloer(k,0,h0,0,W-.9,D-.9,{gat:(x,z)=>k.R(x,z)<h0+1.2})
 // verdiepingen met overstek
 let nv=max(3,round(W/2.3)),sh=(f)=>{let y=h0+(f-1)*hv,G=[];let cw=(W-.36)/nv;for(let i=0;i<nv;i++)if(nv<4||i!=0&&i!=nv-1||f%2)G.push({x:(i-(nv-1)/2)*cw,y:1.5,w:min(1.45,cw-.55),h:1.95});return [y,G]}
 for(let f=1;f<n;f++){let [y,G]=sh(f),d=D+f*ov,zc=f*ov/2
  k.op({y,z:zf(f)},()=>{k.muur('pleister',kleur,{w:W-.1,h:hv,d:.3,gaten:G,kern:'stro',kc:0xa98a5a});vak(W,hv,G,nv)
   for(let q of G){raam(k,q,'lood',{kl:0x6a4632,diep:.05});if(!R&&(f+round(q.x))%2==0)for(let s of [-1,1])k.op({x:q.x+s*(q.w/2+.04),y:q.y,z:.24,ry:-s*.45},()=>{k.blok('verf',luik,s*.33,q.h/2,0,.62,q.h,.09);for(let u of [.25,.75])k.blok('verf',tint(luik,-.25),s*.33,q.h*u,.06,.6,.14,.05)})
    if(!R&&f==1&&(round(q.x*10+seed)%2)){k.blok('hout',0x6b4730,q.x,q.y-.16,.42,q.w+.1,.34,.4);for(let i=0;i<12;i++){k.bol('stof',tint(0x4f7a3a,(r()-.5)*.3),q.x+(r()-.5)*q.w,q.y+.08+r()*.12,.42+(r()-.5)*.3,.16,.14,.15,{seg:8,lijn:0});if(i<9)k.bol('stof',[0xc8323a,0xf0b840,0xf4efe6][i%3],q.x+(i-4)*q.w/9,q.y+.23+r()*.1,.5+(r()-.5)*.24,.085,.085,.085,{seg:7,lijn:.4})}}}
   // balkkoppen en knieschoren onder het overstek
   for(let x of rij(ceil(W/.95),(W-.4)/(ceil(W/.95)-1)))if(k.heel(x,-.2))k.blok('hout',tint(hout,.08),x,-.12,-.1,.3,.34,.95,{r:.07})
   for(let x of rij(nv+1,(W-.4)/nv))if(k.heel(x,-.4)&&abs(x)<W&&!(f==1&&abs(x-deurX)<1.3))k.buis('hout',hout,[V(x,-.25,.22),V(x,-.62,-.05),V(x,-1.15,-.36)],.13,{seg:8})})
  for(let s of [-1,1])k.op({x:s*W/2,y,z:zc,ry:s*PI/2},()=>{let q=[{x:-s*D*.16,y:1.6,w:1.2,h:1.6}];k.muur('pleister',kleur,{w:d,h:hv,d:.3,gaten:f%2?q:[],kern:'stro',kc:0xa98a5a});if(f%2)raam(k,q[0],'lood',{kl:0x6a4632,diep:.05});vak(d,hv,f%2?q:[],5,{kruis:false})})
  k.op({y,z:-D/2,ry:PI},()=>{k.muur('pleister',kleur,{w:W-.1,h:hv,d:.3,kern:'stro',kc:0xa98a5a});vak(W,hv,[],nv)})}
 // topgevel
 let top=(z,ry,voor)=>k.op({y:H,z,ry},()=>{let a=W/2-.05,hn=(W/2)*tan(he),q=voor?[{x:0,y:1.35,w:1.35,h:1.8}]:[],yl=x=>(W/2-abs(x))*tan(he);k.muur('pleister',kleur,{w:W,h:hn,d:.3,gaten:q,omtrek:[[-a,0],[a,0],[0,hn]],kern:'stro',kc:0xa98a5a});B(V(-W/2,.18,.14),V(W/2,.18,.14),.38,.4);let y2=3.5,b=W/2-y2/tan(he);B(V(-b,y2,.1),V(b,y2,.1),.3,.3);for(let x of voor?[-1.1,1.1,-2.6,2.6]:[-2.4,0,2.4])if(yl(x)>1)B(V(x,.3,.1),V(x,min(yl(x)-.2,abs(x)<1.5?y2:99),.1),.3);for(let s of [-1,1])if(W>7)B(V(s*2.5,.35,.08),V(s*1.15,2.4,.08),.24,.24);B(V(0,y2,.1),V(0,hn-.3,.1),.3);if(q.length){B(V(-1.1,1.22,.1),V(1.1,1.22,.1),.24,.3);B(V(-1.1,3.25,.1),V(1.1,3.25,.1),.24,.3);raam(k,q[0],'lood',{kl:0x6a4632,diep:.05})}})
 top(zf(n-1),0,true);top(-D/2,PI,false)
 let zv=zf(n-1)+.85,za=D/2+.4,dl=zv+za,sl=(W/2+.55)/cos(he),yd=H-.55*tan(he)+.42
 if(!R){for(let s of [-1,1])k.dak(dak,{x:s>0?-zv:-za,y:yd,z:W/2+.55,ry:s*PI/2,helling:he,b:dl,l:sl,soort:'bever',tw:.46,th:.44,dik:.2,onder:hout})
  for(let i=0;i<round(dl/.6);i++)k.cil('dak',tint(dak,(r()-.5)*.3),0,H+nok-.55*tan(he)+.5,zv-(i+.5)*dl/round(dl/.6),.19,.24,.64,{as:'z',seg:12,lijn:.6})
  for(let z of [zv+.02,-za-.02])for(let s of [-1,1])k.balk('hout',hout,V(s*(W/2+.72),yd-.32,z),V(-s*.05,H+nok-.55*tan(he)+.4,z),.42,.14)
  for(let s of [-1,1])for(let q of [.0,.5])k.balk('hout',hout,V(s*mix(W/2,.2,q),H+q*W/2*tan(he)-.12-q*.2,zf(n-1)),V(s*mix(W/2,.2,q),H+q*W/2*tan(he)-.12-q*.2,zv),.22)
  schoorsteen(k,-W*.2,H+2.6,-D*.22,1.25,nok+.2-2.6+1.7,1.25,0x9a6a52,{potten:1});g.rook=pluim(g,-W*.2,H+nok+2.6,-D*.22,{n:14,maat:.5,stijg:.9,leven:5,op:.5,wind:[.35,0]})
  // uithangbord
  k.op({x:W*.36,y:h0-.95,z:D/2+.1},()=>{k.staaf('ijzer',0x2c2a33,V(0,.75,0),V(0,.75,1.5),.045);k.buis('ijzer',0x2c2a33,[V(0,.1,.02),V(0,.2,.5),V(0,.7,1)],.03);for(let z of [.55,1.35])k.staaf('ijzer',0x2c2a33,V(0,.75,z),V(0,.45,z),.02);k.blok('hout',luik,0,.05,.95,.12,.85,1.05);for(let s of [-1,1])k.cil('metaal',GOUD,s*.07,.05,.95,.25,.25,.05,{as:'x'})})
  lantaarn(k,deurX+1.95,3.3,D/2+.62,0x25232c,.9)}
 else{ruineRest(k,W,D,H,dak,'bever',[[W*.1,D*.1,W*.36,1.9],[-W*.22,-D*.22,W*.3,1.6],[W*.35,D/2+1.2,1.9,.8]],[0x9b8f84,0x857a70,0xb06a50],{hout:0x2e2421,balken:8,mat:'steen:9:9',maat:.5});schoorsteen(k,-W*.2,0,-D*.22,1.5,H*.92,1.5,0x8a5e4a,{potten:0})}
 return k.klaar()}

// ================= 3. Stadshuis rond 1900 =================
export function stadshuis1900(parent,{kleur=0x9c4f3c,lijst=0xeadfc8,deur=0x1f4a3f,dak=0x4b5160,breedte=9.6,diepte=11,verdiepingen=3,erker=breedte>=9,ruine=false,seed=1,lijn=.03}={}){
 let W=breedte,D=diepte,n=verdiepingen,pl=1.0,h1=5.7,hf=4.9,H=pl+h1+(n-1)*hf,o={ruine,seed,lijn,laag:.3},k=start(parent,o,H*1.1+1,W,D),g=k.g,R=ruine,r=k.r,S='steen:9:9'
 let dx=-W/2+2.35,dg={x:dx,y:pl,w:2.65,h:5.25},ex=W*.22,cols=max(1,round((W-1)/2.9)),xs=rij(cols,(W-.6)/cols),G=[dg],wx=x=>x
 // gaten per verdieping
 let F=[];for(let f=1;f<n;f++){let y=pl+h1+(f-1)*hf;F.push(xs.filter(x=>!(erker&&f==1&&abs(x-ex)<2.9)).map(x=>({x,y:y+1.15,w:1.5,h:f==n-1?2.55:2.9,f})))}
 if(erker)G.push({x:ex,y:pl+.7,w:3,h:4.2},...(n>2?[{x:ex,y:pl+h1+.7,w:3,h:3.4}]:[]));else for(let x of xs)if(x>dx+2)G.push({x,y:pl+1.2,w:1.6,h:3.2,boog:.8,f:0})
 let all=[...G,...F.flat()]
 let muur=(w,ga,m=kleur)=>k.muur('baksteen',m,{w,h:H,d:.5,gaten:ga,kc:tint(kleur,-.15)})
 let latei=(q)=>{let {x,y,w,h}=q;if(!k.heel(x,y+h+.3))return;let b=q.boog;k.blok(S,lijst,x,y-.12,.1,w+.42,.22,.42);for(let s of [-1,1])k.blok(S,lijst,x+s*(w/2-.05),y-.34,.1,.2,.26,.28);if(b){for(let i=0;i<9;i++){let a=(i+.5)/9*PI,R0=w/2+.2;k.op({x:x+R0*cos(a),y:y+h-b+(b+.2)*sin(a),z:.04,rz:a-PI/2},()=>k.blok(S,i==4?tint(lijst,-.08):lijst,0,i==4?.06:0,i==4?.05:0,.34,i==4?.6:.42,.24))}}else{k.blok(S,lijst,x,y+h+.2,.05,w+.5,.42,.26);k.vorm(S,tint(lijst,-.06),[[x-.17,y+h-.04],[x+.17,y+h-.04],[x+.26,y+h+.56],[x-.26,y+h+.56]],.36,{b:.03});if(q.f==1)k.blok(S,lijst,x,y+h+.5,.12,w+.8,.14,.46)}
  for(let s of [-1,1])if(!b)k.blok(S,lijst,x+s*(w/2+.11),y+h/2,.0,.2,h,.16)}
 k.op({z:D/2},()=>{muur(W,all);for(let q of all){if(q==dg||q.w>2)continue;raam(k,q,'schuif');latei(q)}
  // plint, banden, hoekblokken
  let band=(y,h,d,c=lijst,gat=[])=>{let L=[[-W/2-.04,W/2+.04]];for(let [x,w] of gat)L=L.flatMap(([a,b])=>x>a&&x<b?[[a,x-w/2],[x+w/2,b]]:[[a,b]]);for(let [a,b] of L){let N=R?ceil((b-a)/.8):1;for(let i=0;i<N;i++){let x=mix(a,b,(i+.5)/N);if(k.heel(x,y,.1))k.blok(S,c,x,y,.0,(b-a)/N,h,d)}}}
  band(pl/2,pl,.24,0xa39a90,[[dx,2.7]]);band(pl+.05,.14,.34,lijst,[[dx,2.7]]);for(let f=1;f<n;f++)band(pl+h1+(f-1)*hf+.1,.3,.3,lijst,erker&&f==1?[[ex,3.2]]:[])
  for(let s of [-1,1])for(let y=pl+.45,i=0;y<H-.6;y+=.62,i++)if(k.heel(s*(W/2-.3),y))k.blok(S,tint(lijst,-.05*r()),s*(W/2-(i%2?.2:.3)+.03),y,.03,i%2?.44:.64,.56,.2)
  // kroonlijst met klossen
  if(!R){k.blok(S,lijst,0,H-.55,.08,W+.1,.24,.3);k.blok('verf',tint(lijst,-.04),0,H-.1,.24,W+.2,.4,.6);k.blok('verf',lijst,0,H+.22,.42,W+.5,.24,1.02);k.blok('verf',lijst,0,H+.42,.52,W+.66,.16,1.24);let q=round(W/.62);for(let x of rij(q,W/q))k.blok('verf',lijst,x,H-.02,.62,.22,.3,.42,{r:.07})}
  // stoep en ingang
  for(let i=0;i<4;i++)k.blok(S,tint(0xb5aa9c,(r()-.5)*.1),dx,(i+.5)*pl/4,.3+(3-i)*.21,3.3,pl/4,.6+(3-i)*.42,{r:.04})
  for(let s of [-1,1]){let x=dx+s*1.78;if(!k.heel(x,4))continue;k.blok(S,tint(lijst,-.08),x,pl*.5,.36,.62,pl,.74);k.draai(S,lijst,x,pl,.42,[[0,0],[.29,0],[.29,.16],[.23,.26],[.2,2.2],[.18,4.35],[.27,4.45],[.27,4.6],[0,4.6]],{seg:18});k.blok(S,lijst,x,pl+4.7,.42,.62,.2,.62)}
  if(k.heel(dx,7)){k.blok(S,lijst,dx,pl+5.02,.38,4.35,.46,.8);k.blok(S,lijst,dx,pl+5.33,.42,4.65,.17,1.0);if(!R){for(let x of rij(7,.7)){k.draai(S,lijst,dx+x,pl+5.42,.72,[[.05,0],[.11,.16],[.05,.42],[.08,.46]],{seg:8,lijn:.5})}k.blok(S,lijst,dx,pl+5.94,.72,4.5,.13,.24)}}
  let bl=pl+4.12;k.blok('verf',R?ROET:lijst,dx,bl,-.2,2.6,.14,.2);if(!R){k.glas(RUIT,dx,bl+.58,-.24,2.5,1.0,{s:.8});for(let i of [-1,0,1])k.staaf('metaal',GOUD,V(dx,bl+.08,-.2),V(dx+i*.7,bl+1.05,-.2),.03)}})
 g.deur=()=>g;g.deurMidden=V(dx,pl,D/2)
 if(!R){let f=deurblad(k,dx-1.3,D/2-.18,pl+.02,2.6,4.05,1,(d,w,h)=>{d.blok('verf',deur,w/2,h/2,-.09,w-.03,h,.15);for(let i of [0,1])for(let [y,u] of [[.75,1.05],[2.65,2.3]]){let x=w*(i?.73:.27);d.blok('verf',tint(deur,-.3),x,y,-.01,w*.38,u,.05);d.blok('verf',tint(deur,.1),x,y,.01,w*.38-.22,u-.22,.05)}d.blok('metaal',0xd9a64e,w/2,1.55,.03,.7,.17,.04);d.bol('metaal',0xd9a64e,w-.2,1.9,.1,.1);d.ring('metaal',0xd9a64e,w/2,2.75,.07,.16,.035)});g.deur=q=>{f(q);return g};lantaarn(k,dx+2.45,pl+3.2,D/2+.62,0x25232c,.95)}
 // erker over één of twee verdiepingen
 if(erker){let hs=n>2?h1+hf-.55:h1-.5,P=[[-2.0,0],[-1.25,1.25],[1.25,1.25],[2.0,0]],vs=n>2?2:1
  k.op({x:ex,z:D/2},()=>{for(let i=0;i<3;i++){let [a,b]=P[i],[c,d]=P[i+1],w=hypot(c-a,d-b),ry=-Math.atan2(d-b,c-a),q=[];for(let f=0;f<vs;f++)q.push({x:0,y:(f?h1+1.1:1.35+pl),w:i==1?1.75:w-.62,h:f?2.75:3.0});k.op({x:(a+c)/2,z:(b+d)/2,ry},()=>{k.muur('baksteen',kleur,{w:w+.0,h:pl+hs,d:.28,gaten:q.map(z=>({...z,y:z.y})),kc:tint(kleur,-.15)});for(let z of q){raam(k,z,'schuif',{diep:.1});if(k.heel(0,z.y+z.h+.3)){k.blok(S,lijst,0,z.y-.1,.05,w+.05,.2,.3);k.blok(S,lijst,0,z.y+z.h+.16,.03,w+.05,.34,.22)}}k.blok(S,0xa39a90,0,pl/2,.04,w+.06,pl,.2)})}
   if(!R){let Q=[[-2.3,-.1],[-1.42,1.52],[1.42,1.52],[2.3,-.1]];k.op({y:pl+hs+.28,rx:PI/2},()=>k.vorm('verf',lijst,Q,.3));let hy=pl+hs+.3;if(n>2){let L=[[-2.15,.05],[-1.35,1.4],[1.35,1.4],[2.15,.05]];for(let i=0;i<3;i++){let A=V(L[i][0],hy+.95,L[i][1]),B=V(L[i+1][0],hy+.95,L[i+1][1]),l=A.distanceTo(B),N=round(l/.27);k.staaf('ijzer',0x25232c,A,B,.05);k.staaf('ijzer',0x25232c,A.clone().setY(hy+.12),B.clone().setY(hy+.12),.035);for(let j=0;j<=N;j++){let p=A.clone().lerp(B,j/N);k.staaf('ijzer',0x25232c,p,p.clone().setY(hy),j%N?.022:.05,{seg:6,lijn:.5})}}}}})}
 // zij- en achtermuren
 for(let s of [-1,1])k.op({x:s*W/2,ry:s*PI/2},()=>muur(D,[],tint(kleur,-.1)));k.op({z:-D/2,ry:PI},()=>{let q=[];for(let f=0;f<n;f++)for(let x of xs)q.push({x,y:f?pl+h1+(f-1)*hf+1.15:pl+1.2,w:1.4,h:2.5});muur(W,q,tint(kleur,-.1));for(let z of q){raam(k,z,'schuif');if(k.heel(z.x,z.y+z.h+.2)){k.blok(S,lijst,z.x,z.y-.1,.06,z.w+.3,.18,.3);k.blok(S,lijst,z.x,z.y+z.h+.14,.02,z.w+.4,.3,.2)}}})
 if(!R)for(let f=0;f<=n;f++)vloer(k,0,f?pl+h1+(f-1)*hf:pl,0,W-.9,D-.9);else for(let f=0;f<n;f++)vloer(k,0,f?pl+h1+(f-1)*hf:pl,0,W-.9,D-.9,{gat:(x,z)=>k.R(x,z)<(f?pl+h1+(f-1)*hf+2.2:pl)||(f==0&&hypot(x-W*.1,z)<2)})
 if(!R){ // mansardedak
  let a=1.25,hm=3.3,inz=hm/tan(a),e=.35,y0=H+.45,s1=hm/sin(a),W2=W;for(let [ry,z] of [[0,D/2+e],[PI,D/2+.1]])k.dak(dak,{x:-W2/2,y:y0,z,ry,helling:a,b:W2,l:s1,soort:'bever',tw:.42,th:.36,var:.1,dik:.18})
  let zt=D/2+e-inz,zb=D/2+.1-inz,a2=.3,yk=y0+hm,rn=(zt+zb)/2;for(let [ry,z] of [[0,zt+.12],[PI,zb+.12]])k.dak(tint(dak,-.12),{x:-W2/2,y:yk-.02,z,ry,helling:a2,b:W2,l:(rn+.12)/cos(a2),soort:'bever',tw:.5,th:.44,var:.08});k.blok('metaal',0x6a7078,0,yk+.05,zt+.1,W2+.1,.16,.26);k.blok('metaal',0x6a7078,0,yk+rn*tan(a2)+.14,(zt-zb)/2,W2+.1,.16,.4)
  let zl=yk+rn*tan(a2);for(let s of [-1,1]){k.op({x:s*(W/2-.18),ry:PI/2},()=>k.vorm('baksteen',tint(kleur,-.08),[[-D/2-.32,H],[D/2+.1,H],[D/2+.1,y0+.2],[zb+.2,yk+.35],[-(zt-zb)/2,zl+.5],[-zt-.2,yk+.35],[-D/2-.32,y0+.2]],.36,{z:0}))}
  for(let [s,z] of [[1,1.2],[-1,-1.8]])schoorsteen(k,s*(W/2-.36),yk-.3,z,.95,zl-yk+2.4,2.1,tint(kleur,-.05),{potten:1}),schoorsteen(k,s*(W/2-.36),yk,z-.55,.8,.2,.6,kleur,{potten:0})
  for(let x of rij(W>7?2:1,W*.46)){let z=D/2+.12;k.op({x,y:y0+.35,z},()=>{let w=1.9,q={x:0,y:.25,w:1.4,h:2.1,boog:.7};k.muur('verf',lijst,{w,h:2.45,d:.2,gaten:[q]});raam(k,q,'schuif',{diep:.08});for(let s of [-1,1])k.vorm('verf',lijst,[[0,0],[0,2.45],[-1.1,2.45],[-.2,0]],.1),k.blok('dak',dak,s*(w/2-.04),1.25,-.62,.1,2.4,1.1,{r:.02});let P=[];for(let i=0;i<=10;i++){let t=PI-i/10*PI;P.push([1.12*cos(t),2.4+.62*sin(t)])}k.vorm('verf',lijst,P,.3,{});k.op({z:.05},()=>{let N=10,Q=[];for(let i=0;i<=N;i++){let t=i/N*PI;Q.push([0,.12,-1.2].map(zz=>[1.16*cos(t),2.42+.68*sin(t),zz]))}k.net('metaal',0x59606b,Q,{lijn:0});k.buis('verf',lijst,Q.map(q=>V(q[0][0],q[0][1],.02)),.09,{rond:6,seg:18})})})}
  // regenpijp en stoephek
  let pz=D/2+.16;k.staaf('ijzer',0x3b4048,V(W/2-.72,H-.4,pz),V(W/2-.72,.1,pz),.09);for(let y of [2,5,8,11])if(y<H)k.cil('ijzer',0x3b4048,W/2-.72,y,pz,.13,.13,.1);g.rook=pluim(g,W/2-.36,zl+2.9,1.2,{n:14,maat:.55,stijg:1,op:.5,wind:[.4,0]})}
 else ruineRest(k,W,D,H,dak,'bever',[[W*.12,D*.12,W*.36,2.4],[-W*.18,-D*.2,W*.32,2],[W*.16,D/2+2.2,2.8,1.15]],[kleur,tint(kleur,.1),0xb7ab9a],{balken:9})
 return k.klaar()}

// ================= 4. Huis uit de jaren 40 =================
export function huisJaren40(parent,{kleur=0xa35c43,pleister=0xe9dfc9,dak=0x9c4a37,deur=0x2f5c78,kozijn=0xf1ebdc,breedte=12,diepte=10.5,verdiepingen=2,tape=true,ruine=false,seed=1,lijn=.03}={}){
 let W=breedte,D=diepte,n=verdiepingen,h0=5.3,hf=4.4,H=h0+(n-1)*hf+.1,o={ruine,seed,lijn,laag:.3},k=start(parent,o,H*1.15+1,W,D),g=k.g,R=ruine,r=k.r,S='steen:9:9',bx=-W/2+3.1,dx=W/2-2.4
 let dg={x:dx,y:.22,w:2.65,h:4.45,boog:1.32},G0=[dg],G1=[];for(let f=1;f<n;f++){let y=h0+(f-1)*hf;G1.push({x:dx,y:y+1.35,w:1.9,h:2.0});if(W>13.5)G1.push({x:(bx+dx)/2+.2,y:y+1.35,w:1.5,h:2.0})}
 if(W>13.5)G0.push({x:(bx+dx)/2+.2,y:1.6,w:1.5,h:2.1});let bay=[{x:bx,y:.9,w:3.4,h:3.7}];for(let f=1;f<n;f++)bay.push({x:bx,y:h0+(f-1)*hf+.9,w:3.4,h:2.8})
 // één muur: onder baksteen, boven pleister
 let muur=(w,ga)=>{let onder=ga.filter(q=>q.y<h0-.5),boven=ga.filter(q=>q.y>=h0-.5).map(q=>({...q,y:q.y-h0}));k.muur('baksteen',kleur,{w,h:h0,d:.45,gaten:onder,kc:tint(kleur,-.12)});if(n>1)k.op({y:h0},()=>k.muur('pleister',pleister,{w,h:H-h0,d:.45,gaten:boven,kc:tint(kleur,-.05)}));let N=R?ceil(w/.6):round(w/.5);for(let i=0;i<N;i++){let x=-w/2+(i+.5)*w/N;if(k.heel(x,h0,.2))k.blok('baksteen',tint(kleur,-.18+.12*r()),x,h0,.06,w/N-.03,.34,.2,{r:.03,lijn:.7})}}
 let dorpel=q=>{if(k.heel(q.x,q.y+q.h+.2)){k.blok('dak',tint(dak,-.1),q.x,q.y-.09,.08,q.w+.3,.17,.34,{r:.03});if(q.y<h0-.5){let N=round(q.w/.22)+2;for(let x of rij(N,(q.w+.4)/N))k.blok('baksteen',tint(kleur,-.12+.1*r()),q.x+x,q.y+q.h+.24,.03,(q.w+.4)/N-.03,.46,.14,{r:.02,lijn:.5})}}}
 k.op({z:D/2},()=>{muur(W,[...G0,...G1,...bay]);for(let q of [...G0,...G1])if(q!=dg){raam(k,q,'staal',{kl:kozijn,tape});dorpel(q)}
  // portiek: gemetselde boog en verlichte klok
  if(k.heel(dx,5.2,.0)){for(let i=0;i<15;i++){let a=(i+.5)/15*PI;k.op({x:dx+1.56*cos(a),y:dg.y+dg.h-1.32+1.56*sin(a),z:.06,rz:a-PI/2},()=>k.blok('baksteen',tint(kleur,(i%2?-.2:.05)),0,0,0,.29,.5,.26,{r:.03}))}}
  for(let s of [-1,1])for(let i=0;i<5;i++)if(k.heel(dx+s*1.55,i*.6+.6))k.blok('baksteen',tint(kleur,i%2?-.16:.04),dx+s*1.56,.52+i*.62,.06,.5,.58,.26,{r:.03});k.blok(S,0xb0a596,dx,.11,.55,3.3,.22,1.4)})
 g.deur=()=>g;g.deurMidden=V(dx,.22,D/2)
 if(!R){let f=deurblad(k,dx-1.3,D/2-.2,.24,2.6,4.4,1,(d,w,h)=>{let P=[[.02,0],[w-.02,0]];for(let i=0;i<=14;i++){let a=i/14*PI;P.push([w/2+(w/2-.02)*cos(a),h-1.31+1.29*sin(a)])}d.vorm('verf',deur,P,.16);for(let i of [0,1,2])d.blok('verf',tint(deur,-.28),w*(.24+i*.26),1.35,.01,.48,1.9,.04);d.cil('verf',tint(deur,-.3),w/2,3.12,.01,.68,.68,.05,{as:'z',seg:26});for(let i=0;i<7;i++){let a=i/7*PI;let q=[0xd98a2f,0x4f9a7a,0xb8453a,0xe8c65a][i%4]}d.op({x:w/2,y:3.12,z:.045},()=>d.glas(0x54708a,0,0,0,1.05,1.05,{s:.8}));for(let i=0;i<4;i++)d.op({x:w/2,y:3.12,z:.055,rz:i*PI/4},()=>d.blok('verf',kozijn,0,0,0,1.2,.05,.03,{r:0,lijn:.4}));d.ring('verf',kozijn,w/2,3.12,.05,.62,.07);d.blok('metaal',0xd9a64e,w-.3,1.9,.05,.1,.42,.05);d.blok('metaal',0xd9a64e,w/2,2.25,.03,.62,.16,.04)});g.deur=q=>{f(q);return g};lantaarn(k,dx-1.98,3.5,D/2+.5,0x25232c,.75)}
 // ronde erker (vijf vlakken) over alle verdiepingen
 k.op({x:bx,z:D/2},()=>{let N=5,Rr=2.35,P=[];for(let i=0;i<=N;i++){let a=PI*(1-(.12+.76*i/N));P.push([Rr*cos(a),(Rr*sin(a)-Rr*sin(.12*PI))*.92])}let hb=H-.3;for(let i=0;i<N;i++){let [a,b]=P[i],[c,d]=P[i+1],w=hypot(c-a,d-b);k.op({x:(a+c)/2,z:(b+d)/2,ry:-Math.atan2(d-b,c-a)},()=>{for(let f=0;f<n;f++){let y=f?h0+(f-1)*hf:0,q={x:0,y:f?1.3:1.55,w:w-.26,h:f?2.15:2.5},hh=f?(f==n-1?hb-y:hf):h0;k.op({y},()=>{k.muur(f?'dak':'baksteen',f?dak:kleur,{w:w+.02,h:hh,d:.24,gaten:[q],kc:tint(kleur,-.1)});raam(k,q,'staal',{kl:kozijn,diep:.1,tape});if(k.heel(0,q.y+q.h)){k.blok('verf',kozijn,0,q.y-.08,.06,w+.06,.16,.3);k.blok('verf',kozijn,0,q.y+q.h+.09,.04,w+.05,.18,.22)}
    if(f)for(let j=0;j<4;j++)for(let u=0;u<4;u++)if(k.heel(0,j*.3))k.op({x:(u-1.5+(j%2-.5)*.5)*w/4.4,y:.02+j*.3,z:.02},()=>k.vorm('dak',tint(dak,(r()-.5)*.25),[[-w/9,.4],[-w/9,.1],[-w/14,.02],[0,-.02],[w/14,.02],[w/9,.1],[w/9,.4]],.06,{lijn:.5}))})}})}
  if(!R)k.op({y:hb},()=>k.op({rx:PI/2},()=>k.vorm('verf',kozijn,P.map(([a,b])=>[a*1.1,b*1.14+.02]),.24)))})
 for(let s of [-1,1])k.op({x:s*W/2,ry:s*PI/2},()=>{let q=[{x:s*D*.18,y:1.6,w:1.4,h:2},...(n>1?[{x:-s*D*.1,y:h0+1.35,w:1.3,h:1.9}]:[])];muur(D,q);for(let z of q){raam(k,z,'staal',{kl:kozijn,tape});dorpel(z)}});k.op({z:-D/2,ry:PI},()=>{let q=[];for(let f=0;f<n;f++)for(let x of rij(3,W/3.3))q.push({x,y:f?h0+(f-1)*hf+1.35:1.55,w:1.9,h:2.1});muur(W,q);for(let z of q){raam(k,z,'staal',{kl:kozijn,tape});dorpel(z)}})
 if(!R)for(let f=0;f<=n;f++)vloer(k,0,f?h0+(f-1)*hf:.24,0,W-.8,D-.8);else for(let f=0;f<n;f++)vloer(k,0,f?h0+(f-1)*hf:.24,0,W-.8,D-.8,{gat:(x,z)=>k.R(x,z)<(f?h0+(f-1)*hf+1.6:0)||(f==0&&hypot(x,z)<2)})
 if(!R){ // schilddak met overstek, goot en schoorsteen
  let a=.78,e=.75,L=W+2*e,B=D+2*e,rz=B/2,l=rz/cos(a),y=H-.35;for(let ry of [0,PI])k.dak(dak,{x:-L/2,y,z:B/2,ry,helling:a,b:L,l,soort:'golf',tw:.5,th:.62,x0:v=>v*cos(a),x1:v=>L-v*cos(a)});for(let ry of [PI/2,-PI/2])k.dak(dak,{x:-B/2,y,z:L/2,ry,helling:a,b:B,l,soort:'golf',tw:.5,th:.62,x0:v=>v*cos(a),x1:v=>B-v*cos(a)})
  let yn=y+rz*tan(a);for(let s of [-1,1])for(let t of [-1,1]){let A=V(s*L/2,y+.1,t*B/2),C=V(s*(L/2-rz),yn+.12,0),N=round(l*1.2/.6);for(let i=0;i<N;i++){let p=A.clone().lerp(C,i/N),q=A.clone().lerp(C,(i+1.12)/N);k.staaf('dak',tint(dak,(r()-.5)*.25),p,q,.19,{seg:10,lijn:.6})}}let nk=max(1,round((L-B)/.6));for(let i=0;i<nk;i++)k.cil('dak',tint(dak,(r()-.5)*.25),-(L-B)/2+(i+.5)*(L-B)/nk,yn+.1,0,.2,.23,(L-B)/nk+.08,{as:'x',seg:12,lijn:.6})
  k.blok('verf',kozijn,0,y-.12,0,L-.3,.12,B-.3,{lijn:.6});for(let s of [-1,1]){k.staaf('ijzer',0x4a4f55,V(-L/2,y+.02,s*(B/2+.06)),V(L/2,y+.02,s*(B/2+.06)),.13);k.staaf('ijzer',0x4a4f55,V(s*(L/2+.06),y+.02,-B/2),V(s*(L/2+.06),y+.02,B/2),.13)}
  k.staaf('ijzer',0x4a4f55,V(W/2-.35,y,D/2+.18),V(W/2-.35,.1,D/2+.18),.085);k.balk('ijzer',0x4a4f55,V(W/2-.35,y,D/2+.18),V(W/2-.35,y+.05,B/2),.14)
  schoorsteen(k,W*.3,yn-3.4,-.9,1.5,4.9,1.3,kleur,{potten:2});g.rook=pluim(g,W*.3,yn+2.3,-.9,{n:14,maat:.55,stijg:1,op:.5,wind:[.4,0]})}
 else{ruineRest(k,W,D,H,dak,'golf',[[W*.14,D*.1,W*.32,2.1],[-W*.22,-D*.2,W*.28,1.8],[bx+1.2,D/2+2.9,2.4,.9]],[kleur,tint(kleur,.12),pleister],{balken:9});schoorsteen(k,W*.3,0,-.9,1.6,H+3.2,1.4,tint(kleur,-.15),{potten:1})}
 return k.klaar()}

// ================= 5. Ruïnes en straat =================
export const romeinsHuisRuine=(p,o={})=>romeinsHuis(p,{...o,ruine:true}),vakwerkhuisRuine=(p,o={})=>vakwerkhuis(p,{...o,ruine:true}),stadshuis1900Ruine=(p,o={})=>stadshuis1900(p,{...o,ruine:true}),huisJaren40Ruine=(p,o={})=>huisJaren40(p,{...o,ruine:true})

// Straat: huizen naast elkaar met de gevels op één lijn, langs x, voorkant +Z op z=0. L=[[functie, opties], ...]; tussen = steeg ertussen (standaard zo breed dat de dakranden elkaar niet raken)
export function straat(parent,L,{tussen}={}){let g=new T.Group,x=0,gang={romeinsHuis:1.6,vakwerkhuis:1.5,stadshuis1900:.7,huisJaren40:3};parent.add(g);g.huizen=L.map(([f,o={}],i)=>{let b=o.breedte??{romeinsHuis:16,vakwerkhuis:9.6,stadshuis1900:9.6,huisJaren40:12}[f.name.replace('Ruine','')]??10,d=o.diepte??{romeinsHuis:16,vakwerkhuis:11,stadshuis1900:11,huisJaren40:10.5}[f.name.replace('Ruine','')]??10,h=f(g,{seed:i+1,...o});h.position.set(x+b/2,0,-d/2);x+=b+(tussen??gang[f.name.replace('Ruine','')]??1.5);return h});for(let h of g.huizen)h.position.x-=x/2;g.licht=k=>{g.huizen.forEach(h=>h.licht(k));return g};g.maat={b:+x.toFixed(1),h:max(...g.huizen.map(h=>h.maat.h)),d:max(...g.huizen.map(h=>h.maat.d)),voor:0};return g}

// ================= 6. Kasteel =================
export function kasteel(parent,{kleur=0xa89c8c,dak=0x4f5a78,vaandel=0xb3262e,hout=0x6b4a34,gracht=true,breedte=46,diepte=40,seed=1,lijn=.035}={}){
 let W=breedte,D=diepte,k=bouw(parent,0,0,0,{seed,lijn}),g=k.g,r=k.r,ST='steen:1.25:.62',S='steen:9:9',y0=gracht?1.5:.0,hm=9.5,vaan=[],pD=D/2
 // kantelen langs een lijn (voorvlak z=0, lokaal), met gang erachter
 let kant=(w,y,d=.8)=>{let n=max(2,round(w/1.9)),b=w/n;k.blok(S,tint(kleur,-.06),0,y+.35,-d/2+.12,w,.7,d+.1,{r:.05});for(let i=0;i<n;i++){let x=-w/2+(i+.5)*b;k.blok(S,tint(kleur,(r()-.5)*.1),x,y+1.25,-d/2+.1,b*.56,1.3,d,{r:.06});k.blok(S,tint(kleur,.1),x,y+1.95,-d/2+.1,b*.62,.2,d+.14,{r:.05})}}
 let sleuf=(x,y,z=0,s=1)=>k.op({x,y,z,s},()=>{k.blok(S,tint(kleur,.12),0,0,-.05,.95,2.1,.22,{r:.06});k.glas(0x14121c,0,0,.075,.24,1.7,{s:.45+.3*r()});k.glas(0x14121c,0,.1,.076,.66,.22,{s:.5})})
 // ronde toren met schuine voet, uitkraging, kantelen en kegeldak
 let toren=(x,z,R,h,{kap=true,naar=0,vl=true}={})=>k.op({x,z},()=>{let sg=32,yb=0;k.draai(ST,kleur,0,yb,0,[[0,0],[R+1.0,0],[R+.62,y0+.6],[R+.12,y0+2.2],[R,y0+3],[R,h-1.1],[0,h-1.1]],{seg:sg});k.draai(S,tint(kleur,.08),0,h*.55,0,[[R-.05,0],[R+.16,.06],[R+.16,.3],[R-.05,.36]],{seg:sg});let Q=R+.62,n=round(2*PI*Q/1.75);for(let i=0;i<n*2;i++){let a=i/(n*2)*2*PI;k.op({ry:a},()=>k.blok(S,tint(kleur,-.1),0,h-1.15,R+.26,.36,.85,.66,{r:.1}))}
  k.draai(ST,kleur,0,h-.8,0,[[R-.2,0],[Q,.1],[Q,1.15],[Q-.55,1.15],[Q-.55,.5],[0,.5]],{seg:sg});for(let i=0;i<n;i++)k.op({ry:(i+.5)/n*2*PI},()=>{k.blok(S,tint(kleur,(r()-.5)*.1),0,h+.95,Q-.28,1.02,1.25,.56,{r:.06});k.blok(S,tint(kleur,.1),0,h+1.62,Q-.28,1.12,.18,.7,{r:.05})})
  for(let i=0;i<3;i++)k.op({ry:naar+(i-1)*.95},()=>sleuf(0,h*(.42+.17*(i%2))+1,R+.02));k.op({ry:naar},()=>sleuf(0,h-3,R+.02,.8))
  if(kap){let rr=Q-.35,hk=R*2.15,N=ceil(hypot(rr,hk)/.62),sl=hypot(rr,hk),al=Math.atan2(hk,rr);k.draai('hout',hout,0,h+.3,0,[[0,0],[R-.35,0],[R-.35,2.4],[0,2.4]],{seg:24});k.draai('dak',tint(dak,-.35),0,h+2.3,0,[[0,-.05],[rr+.3,-.05],[0,hk]],{seg:28});for(let j=0;j<N;j++){let u=j/N,R1=(rr+.42)*(1-u),m=max(5,round(2*PI*R1/.56));for(let i=0;i<m;i++)k.op({y:h+2.22+u*hk,ry:(i+.5*(j%2))/m*2*PI},()=>k.blok('dak',tint(dak,(r()-.5)*.26),0,sl/N*.4,R1-.1,2*PI*R1/m*.96,sl/N*1.25,.09,{rx:-(PI/2-al)+.05,r:.02,lijn:0}))}
   k.staaf('ijzer',0x2c2a33,V(0,h+2+hk,0),V(0,h+5.2+hk,0),.07);k.bol('metaal',GOUD,0,h+2.35+hk,0,.26);if(vl)vaan.push(vlag(k.deel(.06,h+4.4+hk,0),vaandel,2.6,1.2))}})
 let R0=4.1,tx=W/2-R0+.6,tz=D/2-R0+.6,hT=hm+5.2
 toren(-tx,tz,R0,hT,{naar:-.2});toren(tx,tz,R0,hT,{naar:.2});toren(-tx,-tz,R0,hT+1.6,{naar:PI+.5});toren(tx,-tz,R0,hT+1.6,{naar:PI-.5})
 // muren
 let gw=4.9,zx=5.2,wv=(tx-R0+.4)-(zx+2.2)
 let muur=(w,h=hm)=>{k.op({y:0},()=>{k.vorm(ST,kleur,[[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]],2.2);k.vorm(ST,tint(kleur,-.08),[[-w/2,0],[w/2,0],[w/2,y0+.5],[-w/2,y0+.5]],.6,{});k.blok(S,tint(kleur,.08),0,y0+.6,.18,w,.22,.5,{r:.06});k.blok(S,tint(kleur,-.1),0,h-.35,.16,w,.3,.5,{r:.06});let n=round(w/1.1);for(let x of rij(n,w/n))k.blok(S,tint(kleur,-.12),x,h-.75,.14,.32,.55,.46,{r:.08});k.op({z:.34},()=>kant(w,h-.2,.8));k.blok('hout',hout,0,h-.1,-1.4,w,.16,1.5)})}
 for(let s of [-1,1])k.op({x:s*(zx+2.2+wv/2),z:D/2-1.2},()=>{muur(wv);for(let x of rij(2,wv*.42))sleuf(x,y0+4.6,.02)})
 for(let s of [-1,1])k.op({x:s*(W/2-1.2),ry:s*PI/2},()=>{muur(2*tz-2*R0+.8);for(let x of rij(4,(2*tz-2*R0)/4))sleuf(x,y0+4.6,.02)});k.op({z:-D/2+1.2,ry:PI},()=>{muur(2*tx-2*R0+.8);for(let x of rij(5,(2*tx-2*R0)/5))sleuf(x,y0+4.6,.02)})
 // poortgebouw: twee halfronde torens en een hoge boog
 let pz=D/2+1.4,hp=hm+3.6;for(let s of [-1,1])toren(s*zx,pz-1.8,2.65,hp+1.6,{naar:s*.18,vl:s>0})
 let gat={x:0,y:y0,w:gw,h:6.3,boog:gw/2};k.op({z:pz},()=>{k.muur(ST,kleur,{w:2*zx-3.6,h:hp,d:1.0,gaten:[gat]});for(let i=0;i<11;i++){let a=(i+.5)/11*PI;k.op({x:(gw/2+.32)*cos(a),y:y0+6.3-gw/2+(gw/2+.32)*sin(a),z:.06,rz:a-PI/2},()=>k.blok(S,tint(kleur,.1+.1*r()),0,0,0,.78,.74,.36))}for(let s of [-1,1])for(let i=0;i<6;i++)k.blok(S,tint(kleur,.08+.1*r()),s*(gw/2+.24),y0+.34+i*.64,.05,.5+(i%2)*.24,.6,.34)
  let n=6;for(let x of rij(n,1.05))k.blok(S,tint(kleur,-.12),x,hp-.8,.2,.36,.75,.6,{r:.1});k.blok(S,tint(kleur,-.05),0,hp-.3,.3,2*zx-4.2,.3,.8);k.op({z:.6},()=>kant(2*zx-4.4,hp-.2,.8))
  k.vorm(S,tint(kleur,.16),[[-.95,8.1],[-.95,9.6],[.95,9.6],[.95,8.1],[0,7.0]],.2,{b:.04});k.op({z:.12},()=>{k.vorm('verf',vaandel,[[-.75,8.15],[-.75,9.42],[.75,9.42],[.75,8.15],[0,7.25]],.14);k.blok('metaal',GOUD,0,8.5,.03,.22,1.5,.06);k.blok('metaal',GOUD,0,8.85,.03,1.2,.22,.06)})})
 // doorgang achter de poort
 for(let s of [-1,1])k.blok(ST,tint(kleur,-.12),s*(gw/2+.75),hp/2,pz-3.9,1.4,hp,5.9);k.blok(ST,tint(kleur,-.18),0,hp-1.6,pz-3.9,gw+.4,3.1,5.9);k.blok('hout',hout,0,hp+.05,pz-3.9,gw+3,.18,5.7);k.op({z:pz-6.8,ry:PI},()=>k.muur(ST,kleur,{w:2*zx-1.2,h:hp,d:.6,gaten:[{...gat,x:0}]}));k.op({z:pz-6.8,ry:PI},()=>k.op({z:.3},()=>kant(2*zx-1.2,hp-.2,.7)))
 // terrein, brug
 let zb=pz+.05,Lb=8.4,op=gracht?9.2:0;k.blok(ST,tint(kleur,-.14),0,y0/2-.0,0,W-4,max(.12,y0),D-3,{r:.05,lijn:0});k.blok('puin',0xa8926c,0,y0+.03,0,W-4.4,.1,D-3.4,{lijn:0,r:.02});k.blok(ST,tint(kleur,-.1),0,y0/2,pz-2.2,gw+3.4,y0,4.6,{r:.05});k.blok(S,tint(kleur,.05),0,y0-.02,pz-.2,gw+.3,.14,1.0)
 if(gracht){let N=120,ring=(ps,mat,c)=>{let P=[];for(let i=0;i<=N;i++){let a=i/N*2*PI,ca=cos(a),sa=sin(a),q=(abs(ca)**5+abs(sa)**5)**-.2;P.push(ps.map(([o,y])=>[ca*q*(W/2+o),y+(y>.4?.5*(ruis(ca*q*9+9,sa*q*9)-.5):0),sa*q*(D/2+o)]))}k.net(mat,c,P,{lijn:0,om:true})}
  ring([[Lb+7.5,0],[Lb+5.5,.35],[Lb+3.2,1.35],[Lb+1.6,1.5],[Lb+.7,1.25],[Lb-.1,.25],[Lb-.3,-.0]],'puin',0x86915a);let w=[];for(let i=0;i<=N;i++){let a=i/N*2*PI,ca=cos(a),sa=sin(a),q=(abs(ca)**5+abs(sa)**5)**-.2;w.push([[ca*q*(W/2+Lb+.6),.5,sa*q*(D/2+Lb+.6)],[ca*q*(W/2-3),.5,sa*q*(D/2-3)]])}
  {let q=new T.BufferGeometry,p=[],ix=[];for(let [a,b] of w)p.push(...a,...b);for(let i=0;i<N;i++){let a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}q.setAttribute('position',new T.Float32BufferAttribute(p,3));q.setIndex(ix);q.computeVertexNormals();let m=new T.Mesh(q,waterMat({deep:'#142f33',shal:'#2b5854',skyC:'#88a9b2',foam:.0,rough:.08}));m.material.side=T.DoubleSide;m.receiveShadow=true;g.add(m)}let zo=zb+Lb;k.blok(ST,tint(kleur,-.05),0,y0/2+.0,zo+1.2,gw+2.2,y0-.04,2.6,{r:.06});for(let s of [-1,1]){k.blok(ST,kleur,s*(gw/2+.75),y0+.5,zo+1.2,.7,1.1,2.6,{r:.06});k.blok(S,tint(kleur,.1),s*(gw/2+.75),y0+1.14,zo+1.2,.86,.2,2.76)}
  k.op({z:zo+2.4},()=>k.net('puin',0xb09468,[-1,-.6,0,.6,1].map(u=>[[u*(gw/2+.6),y0+.03,0],[u*(gw/2+.8),y0-.25,2.4],[u*(gw/2+1.2),.5,5],[u*(gw/2+1.6),.02,7.2]]),{om:true,lijn:0}))}
 // ophaalbrug: scharniert onderaan de poort, kettingen lopen naar de muur
 let br=k.deel(0,y0+.02,zb),bw=gw+.1;for(let i=0,n=15;i<n;i++)br.blok('hout',tint(hout,(r()-.5)*.24),0,.12,(i+.5)*Lb/n,bw,.2,Lb/n-.03,{r:.03});for(let s of [-1,0,1])br.blok('hout',tint(hout,-.3),s*(bw/2-.35),-.12,Lb/2,.34,.3,Lb-.1);for(let z of [.5,Lb/2,Lb-.4])br.blok('ijzer',0x2f2d36,0,.235,z,bw+.04,.05,.26,{r:.02});for(let s of [-1,1])for(let z of [.5,Lb/2,Lb-.4])br.bol('ijzer',0x4a4650,s*(bw/2-.3),.26,z,.09);for(let s of [-1,1])br.ring('ijzer',0x2f2d36,s*(bw/2-.12),.42,Lb-.4,.2,.05,{as:'x'})
 // ketting: 22 schakels per kant, elke stand opnieuw gelegd
 let schakel=new T.TorusGeometry(.15,.042,6,12).scale(1,1.45,1),km=new T.MeshStandardMaterial({color:0x3a3740,metalness:.7,roughness:.45}),nS=26,kt=new T.InstancedMesh(schakel,km,nS*2);kt.castShadow=true;kt.frustumCulled=false;g.add(kt);let ob=new T.Object3D,kY=y0+7.6,kx=bw/2-.12;for(let s of [-1,1])k.op({x:s*kx,y:kY,z:pz+.06},()=>{k.blok(S,tint(kleur,.12),0,0,0,.7,.8,.24);k.cil('ijzer',0x17151c,0,0,.1,.2,.2,.08,{as:'z'})})
 g.ophaalbrug=q=>{q=cl(q);let a=q*1.47;br.g.rotation.x=-a;let e=V(0,y0+.44*cos(a)+(Lb-.4)*sin(a),zb+(Lb-.4)*cos(a)-.42*sin(a)),b=V(0,kY,pz+.1),l=b.distanceTo(e),dir=b.clone().sub(e).normalize(),st=.36,n=min(nS,ceil(l/st));for(let s of [0,1])for(let i=0;i<nS;i++){if(i<n){let u=i/max(1,n-1)*l,p=e.clone().addScaledVector(dir,min(l,u));ob.position.set((s?1:-1)*kx,p.y-.35*sin(u/l*PI)*(1-q),p.z);ob.quaternion.setFromUnitVectors(V(0,1,0),dir);ob.rotateY(i%2?PI/2:0);ob.scale.setScalar(1)}else ob.scale.setScalar(.0001);ob.updateMatrix();kt.setMatrixAt(s*nS+i,ob.matrix)}kt.instanceMatrix.needsUpdate=true;return g}
 // valhek
 let vh=k.deel(0,y0,pz-1.35),hh=6.5;for(let x of rij(9,gw/9*1.0))vh.blok('hout',tint(hout,-.35),x,hh/2+.1,0,.17,hh,.17),vh.draai('ijzer',0x3a3740,x,.12,0,[[0,-.36],[.1,0],[.1,.1],[0,.1]],{seg:6});for(let y of rij(8,.78))vh.blok('hout',tint(hout,-.3),0,hh/2+.2+y,.08,gw+.2,.16,.12);g.valhek=q=>{vh.g.position.y=y0+zacht(q)*5.0;return g}
 // donjon met schilddak, hoektorentjes en ramen
 let dw=11,dh=19.5;k.op({x:-W*.11,z:-D*.17},()=>{for(let i=0;i<4;i++)k.op({ry:i*PI/2},()=>k.op({z:dw/2},()=>{k.vorm(ST,tint(kleur,.05),[[-dw/2,0],[dw/2,0],[dw/2,dh],[-dw/2,dh]],1);k.vorm(ST,tint(kleur,-.04),[[-dw/2-.4,0],[dw/2+.4,0],[dw/2+.1,y0+2.4],[-dw/2-.1,y0+2.4]],.8,{});for(let s of [-1,1])k.blok(ST,tint(kleur,.02),s*(dw/2-.7),dh/2,.12,1.4,dh,.36);
   for(let y of [y0+7,y0+12.3])for(let x of [-2,2]){let q={x,y,w:1.35,h:2.7,boog:.675};k.op({z:.05},()=>{k.blok(S,tint(kleur,.14),x,y-.12,.05,1.9,.24,.4);for(let j=0;j<7;j++){let a=(j+.5)/7*PI;k.op({x:x+.85*cos(a),y:y+2.02+.85*sin(a),rz:a-PI/2},()=>k.blok(S,tint(kleur,.14+.06*r()),0,0,0,.4,.42,.24))}for(let s of [-1,1])k.blok(S,tint(kleur,.14),x+s*.82,y+1.0,0,.3,2.05,.24);k.glas(0x1a2233,x,y+1.35,.03,1.35,2.7,{boog:.675});k.blok(S,tint(kleur,.1),x,y+1.2,.06,.13,2.4,.1)})}
   for(let x of rij(8,dw/8))k.blok(S,tint(kleur,-.1),x,dh-.85,.2,.4,.8,.7,{r:.1});k.blok(ST,kleur,0,dh-.05,.05,dw+1.1,.95,1.2,{r:.05});k.op({z:.6},()=>kant(dw+1.1,dh+.1,.75))}))
  for(let a of [-1,1])for(let b of [-1,1])k.op({x:a*(dw/2+.15),z:b*(dw/2+.15)},()=>{k.draai(ST,kleur,0,dh-3.4,0,[[0,-1.2],[1.35,0],[1.35,5],[0,5]],{seg:20});k.draai('dak',dak,0,dh+1.5,0,[[0,0],[1.75,0],[0,4]],{seg:20});k.bol('metaal',GOUD,0,dh+5.55,0,.16);k.op({ry:Math.atan2(a,b)},()=>sleuf(0,dh-.9,1.36,.62))})
  let a=.86,e=dw/2-.7;k.blok(ST,tint(kleur,-.05),0,dh+.9,0,2*e,1.8,2*e);for(let i=0;i<4;i++)k.dak(dak,{ry:i*PI/2,x:-e-.4,y:dh+1.7,z:e+.4,helling:a,b:2*e+.8,l:(e+.4)/cos(a),soort:'bever',tw:.56,th:.52,x0:v=>v*cos(a),x1:v=>2*e+.8-v*cos(a),var:.13});let yn=dh+1.7+(e+.4)*tan(a);for(let i=0;i<4;i++){let q=PI/4+i*PI/2,L=(e+.4)*1.414;k.staaf('metaal',0x5d6474,V(L*sin(q),dh+1.85,L*cos(q)),V(0,yn+.15,0),.12,{seg:8})}k.staaf('ijzer',0x2c2a33,V(0,yn,0),V(0,yn+4.6,0),.09);k.bol('metaal',GOUD,0,yn+.3,0,.3);vaan.push(vlag(k.deel(.08,yn+3.6,0),vaandel,3.6,1.7))})
 // woonvleugel met pannendak tegen de rechtermuur
 k.op({x:W/2-7.6,z:-D*.08,ry:-PI/2},()=>{let w=14,d=8,h=y0+7.4,G=[{x:0,y:y0,w:2.7,h:4.7,boog:1.35},...[-4.6,4.6].map(x=>({x,y:y0+2,w:1.6,h:2.8,boog:.8}))];k.op({z:d/2},()=>{k.muur(ST,tint(kleur,.08),{w,h,d:.6,gaten:G});for(let q of G.slice(1))raam(k,q,'lood',{kl:0x5a3b2a});k.blok('hout',tint(hout,-.1),0,y0+2.3,-.3,2.7,4.6,.2)});let a=.9,hn=(d/2)*tan(a);for(let s of [-1,1])k.op({x:s*(w/2-.0),ry:s*PI/2},()=>k.vorm(ST,tint(kleur,.08),[[-d/2,0],[d/2,0],[d/2,h],[0,h+hn],[-d/2,h]],.6));for(let ry of [0,PI])k.dak(0x9a4c38,{ry,x:-w/2-.4,y:h-.45*tan(a)+.2,z:d/2+.45,helling:a,b:w+.8,l:(d/2+.45)/cos(a),tw:.52,th:.5})
  schoorsteen(k,-w*.28,h+1.4,-1.2,1.2,hn+1.6,1.2,tint(kleur,-.05),{potten:0,mat:'steen:.8:.4'})})
 g.vaandels=t=>{vaan.forEach((f,i)=>f(t+i*.7));return g};g.beweeg=(t)=>g.vaandels(t);g.poort={x:0,y:y0,z:pz,breedte:gw,hoogte:6.3};g.deurMidden=V(0,y0,pz+.6)
 k.klaar();g.ophaalbrug(0);g.valhek(1);g.vaandels(0);return g}
// wapperend vaandel aan een stok (+x), geeft f(t)
function vlag(d,c,w,h){let N=16,M=5,geo=new T.PlaneGeometry(w,h,N,M).translate(w/2,0,0),a=geo.attributes.position,b=a.clone(),m=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,side:T.DoubleSide,roughness:.95}));m.castShadow=true;d.g.add(m);for(let i=0;i<b.count;i++){let u=b.getX(i)/w;if(u>.72)b.setX(i,b.getX(i)-w*.5*(u-.72)*(1-abs(b.getY(i))/(h/2))*1.6);b.setY(i,b.getY(i)*(1-.25*u))}
 return t=>{for(let i=0;i<a.count;i++){let x=b.getX(i),y=b.getY(i),u=x/w;a.setXYZ(i,x*(.97-.03*sin(t*5)),y-.22*u*u+.1*u*sin(t*4.2-x*1.3),.32*u*sin(t*6-x*2.4+y*.8))}a.needsUpdate=true;geo.computeVertexNormals()}}

// ================= 7. Betonnen bunker =================
export function bunker(parent,{kleur=0xa3a29a,gras=0x6f7a45,breedte=15,diepte=11,wapen=true,seed=1,lijn=.035}={}){
 let W=breedte,D=diepte,k=bouw(parent,0,0,0,{seed,lijn}),g=k.g,r=k.r,H=5.3,dw=1.5,sy=2.35,sh=1.15,sw=5.2
 // voormuur in drie trappen: het schietgat loopt naar buiten wijder open
 k.op({z:D/2},()=>{let st=[[sw+2.4,sh+1.5,.5],[sw+1.2,sh+.8,.5],[sw,sh,.6]],z=0;for(let [w,h,d] of st){k.op({z:-z},()=>k.vorm('beton',kleur,[[-W/2+1.4,0],[W/2-1.4,0],[W/2-1.4,H],[-W/2+1.4,H]],d,{gaten:[[[-w/2,sy-(h-sh)*.38],[w/2,sy-(h-sh)*.38],[w/2,sy+sh+(h-sh)*.62],[-w/2,sy+sh+(h-sh)*.62]]],lijn:z?0:1}));z+=d}})
 // afgeronde hoeken en zijmuren
 for(let s of [-1,1]){k.op({x:s*(W/2-1.42),z:D/2-1.42},()=>k.draai('beton',kleur,0,0,0,[[0,0],[1.42,0],[1.42,H],[0,H]],{seg:36}));k.blok('beton',kleur,s*(W/2-dw/2),H/2,-.7,dw,H,D-1.4,{r:.04})}
 let dg={x:-2.6,y:.12,w:2.7,h:4.35};k.op({z:-D/2,ry:PI},()=>k.muur('beton',kleur,{w:W-2*dw+.1,h:H,d:dw,gaten:[{...dg,y:0}]}))
 k.blok('beton',tint(kleur,-.2),0,.06,0,W-1,.12,D-1,{lijn:0})
 // dakplaat: afgeronde plattegrond met schuine kraag
 let rr=(w,d,q)=>{let P=[];for(let [sx,sz,a0] of [[1,1,0],[-1,1,PI/2],[-1,-1,PI],[1,-1,1.5*PI]])for(let i=0;i<=8;i++){let a=a0+i/8*PI/2;P.push([sx*(w/2-q)+q*cos(a),sz*(d/2-q)+q*sin(a)])}return P},L=[[W+1.0,D+1.0,H],[W+1.3,D+1.3,H+.14],[W+1.3,D+1.3,H+.75],[W+.7,D+.7,H+1.2],[W-1.2,D-1.2,H+1.55],[W-4,D-4,H+1.72],[.6,.6,H+1.75]],PP=L.map(([w,d,y])=>rr(w,d,min(2,w/2-.01,d/2-.01)).map(([x,z])=>[x,y,z]))
 k.net('beton',tint(kleur,.04),PP[0].map((_,i)=>PP.map(q=>q[i])),{sluit:true,om:true});k.op({y:H+.01,rx:PI/2},()=>k.vorm('beton',tint(kleur,-.1),rr(W+.9,D+.9,1.9),.1,{lijn:0}))
 // regenrand, hijsogen, ventilatie, periscoop
 k.blok('beton',tint(kleur,-.08),0,sy+sh+1.02,D/2+.12,sw+3.2,.22,.4,{r:.05})
 for(let [x,z] of [[-W*.3,-1],[W*.3,-1],[-W*.3,D*.28],[W*.3,D*.28]])k.buis('ijzer',0x5a4a44,[V(x-.25,H+1.45,z),V(x-.22,H+1.95,z),V(x+.22,H+1.95,z),V(x+.25,H+1.45,z)],.06,{seg:14})
 for(let x of [-3.4,-2.2])k.op({x,y:H+1.5,z:-D*.18},()=>{k.cil('ijzer',0x4d5148,0,.55,0,.24,.24,1.2);k.draai('ijzer',0x4d5148,0,1.2,0,[[0,-.05],[.46,-.05],[.42,.12],[0,.34]],{seg:18})});k.cil('ijzer',0x4d5148,2.6,H+1.85,-.4,.55,.7,.6);k.op({x:2.6,y:H+2.2,z:-.4},()=>{k.bol('ijzer',0x565b50,0,-.05,0,.55,.4,.55);k.glas(0x1a2233,0,.08,.5,.5,.12,{s:.7})})
 // stalen deur met wiel aan de achterkant
 g.deurMidden=V(-dg.x,.12,-D/2);let d=k.deel(-dg.x+1.33,.14,-D/2+.35,PI);d.op({},()=>{d.blok('ijzer',0x4f5a4c,1.33,2.15,-.12,2.6,4.28,.24,{r:.06});for(let y of [.7,2.15,3.6])d.blok('ijzer',0x434d41,1.33,y,.03,2.4,.24,.1);for(let y of [.7,3.6])d.cil('ijzer',0x33382f,.06,y,.05,.13,.13,.6);d.ring('ijzer',0x2c2f2a,1.75,2.15,.2,.34,.05);for(let i=0;i<3;i++)d.op({x:1.75,y:2.15,z:.2,rz:i*PI/3},()=>d.blok('ijzer',0x2c2f2a,0,0,0,.66,.05,.05));for(let x of [.25,2.4])for(let y of [.3,1.4,2.9,4.0])d.bol('ijzer',0x3a4137,x,y,.02,.055)});g.deur=q=>{d.g.rotation.y=PI+zacht(q)*1.8;return g}
 for(let s of [-1,1])k.op({x:-dg.x+s*1.6,z:-D/2-.05},()=>k.blok('beton',tint(kleur,.08),0,2.25,0,.36,4.5,.3));k.blok('beton',tint(kleur,.08),-dg.x,4.62,-D/2-.05,3.6,.34,.4)
 // machinegeweer in het schietgat, draait
 if(wapen){let m=k.deel(.0,sy+.42,D/2-1.5),c=0x34363c;m.cil('ijzer',c,0,.02,1.15,.13,.13,1.5,{as:'z',seg:14});for(let i=0;i<9;i++)m.cil('ijzer',0x24262b,0,.02,.55+i*.15,.145,.145,.05,{as:'z',seg:14,lijn:0});m.cil('ijzer',c,0,.02,2.05,.05,.05,.5,{as:'z'});m.cil('ijzer',c,0,.02,2.3,.09,.07,.18,{as:'z'});m.blok('ijzer',c,0,0,0,.26,.34,1.0);m.blok('ijzer',0x4d5148,0,.12,.5,1.5,1.0,.08,{r:.04});m.blok('hout',0x6a4a34,0,-.06,-.75,.16,.3,.5);g.wapen=(h,v=0)=>{m.g.rotation.set(-v,h,0);return g};k.blok('ijzer',0x3a3d38,0,(sy+.1)/2,D/2-1.75,.3,sy-.1,.3)}
 // aarden wal en zandzakken
 for(let s of [-1,1]){let P=[],N=26;for(let i=0;i<=N;i++){let u=i/N,z=mix(D/2-.2,-D/2+.6,u),h=3.9*sin(PI*min(1,u*.86+.13))**.7;P.push([0,.15,.35,.6,.8,1].map((v,j)=>[s*(W/2-.15+v*(4.2+.8*sin(u*7))),j==5?0:max(0,h*(1-v**1.35)+.35*(ruis(z*1.1+s,v*5)-.5)),z*(1+.1*v)]))}k.net('puin',gras,P,{om:s>0,lijn:0});for(let i=0;i<150;i++){let u=r(),v=r(),q=P[floor(u*N)][min(4,floor(v*5))];k.op({x:q[0]+(r()-.5)*.6,y:q[1]-.05,z:q[2]+(r()-.5)*.5,ry:r()*6},()=>{for(let j=0;j<3;j++)k.draai('stof',tint(gras,(r()-.4)*.5),(r()-.5)*.2,0,(r()-.5)*.2,[[0,0],[.05,0],[0,.35+.3*r()]],{seg:4,rx:(r()-.5)*.8,rz:(r()-.5)*.8,lijn:0})})}
  for(let rij_=0;rij_<4;rij_++)for(let i=0;i<4-(rij_>>1);i++)k.net('stof',tint(0xb59d70,(r()-.5)*.2),zak(s*(W/2-.6+i*1.0+(rij_%2)*.45),.2+rij_*.34,D/2+.62+(r()-.5)*.1,(r()-.5)*.25),{sluit:true,kap:true,om:true})}
 g.schietgat={x:0,y:sy+sh/2,z:D/2,breedte:sw,hoogte:sh};return k.klaar()}
const zak=(x,y,z,ry,w=1.05,h=.36,d=.62)=>{let P=[],N=12,M=9;for(let i=0;i<N;i++){let a=i/N*2*PI,row=[];for(let j=0;j<=M;j++){let u=j/M*2-1,f=(1-abs(u)**5*.75),px=u*w/2,py=sin(a)*h/2*f*(abs(sin(a))>.6?.94:1),pz=cos(a)*d/2*f;row.push([x+px*cos(ry)+pz*sin(ry),y+py,z-px*sin(ry)+pz*cos(ry)])}P.push(row)}return P}

// ================= 8. Fabriek =================
export function fabriek(parent,{kleur=0x9a4f3b,lijst=0xd9c8ab,dak=0x585f6c,poort=0x3f5d57,breedte=32,diepte=18,schoorstenen=2,seed=1,lijn=.035}={}){
 let W=breedte,D=diepte,k=bouw(parent,0,0,0,{seed,lijn}),g=k.g,r=k.r,S='steen:9:9',tw=8.4,hw=W-tw,n=max(2,round(hw/5.9)),sw=hw/n,h=8.2,hz=3.6,x0=-W/2+tw,rook=[]
 // hal met zaagtanddak: verticale glaskant links, schuin dakvlak naar rechts
 let gev=[[0,0],[hw,0],[hw,h]];for(let i=n-1;i>=0;i--)gev.push([(i+.06)*sw,h+hz],[i*sw+.0,h+hz],[i*sw,h]);let gat=[],mid=x0+sw*(n-1.5+.0)
 for(let i=0;i<n;i++)i==n-2?gat.push({x:(i+.5)*sw,y:0,w:4.4,h:5.6,boog:1.2}):gat.push({x:(i+.5)*sw,y:1.5,w:3.4,h:5.2,boog:1.1})
 for(let [z,ry] of [[D/2,0],[-D/2,PI]])k.op({z,ry},()=>k.op({x:ry?-x0:x0},()=>{let m=ry?-1:1,O=gev.map(([a,b])=>[m*a,b]),G=gat.map(q=>({...q,x:m*q.x,...(ry&&q.y==0?{y:1.5,w:3.4,h:5.2,boog:1.1}:{})}));if(ry)O.reverse();k.muur('baksteen',kleur,{w:hw,h,d:.6,gaten:G,omtrek:O});for(let q of G){if(q.y)raam(k,q,'fabriek',{kl:0x3b4a48});let R1=q.w/2,b=q.boog,N=11;for(let i=0;i<N;i++){let a=(i+.5)/N*PI;k.op({x:q.x+(R1+.2)*cos(a),y:q.y+q.h-b+(b+.2)*sin(a),z:.06,rz:Math.atan2(sin(a)*R1,cos(a)*b)-PI/2},()=>k.blok('baksteen',i%2?tint(kleur,-.25):lijst,0,0,0,q.w*.17,.5,.26,{r:.03}))}if(q.y)k.blok(S,lijst,q.x,q.y-.12,.1,q.w+.5,.24,.45)}
   for(let i=0;i<=n;i++){let X=m*(i*sw),hh=h+(i<n?hz*.0:0);k.blok('baksteen',tint(kleur,-.08),X+(i==0?m*.3:i==n?-m*.3:0),h/2,.12,.8,h,.34);k.blok(S,lijst,X+(i==0?m*.3:i==n?-m*.3:0),h-.1,.14,.98,.3,.44)}
   for(let [a,b] of ry?[[0,hw]]:[[0,(n-1.5)*sw-2.25],[(n-1.5)*sw+2.25,hw]])k.blok('baksteen',tint(kleur,-.25),m*(a+b)/2,.45,.03,b-a,.9,.14,{lijn:.6});for(let i=0;i<n;i++){let a=V(m*(i+.05)*sw,h+hz+.12,.02),b=V(m*(i+1)*sw,h+.12,.02);k.balk(S,lijst,a,b,.28,.5);k.cil(S,lijst,m*(i+.26)*sw,h+1.25,.02,.62,.62,.2,{as:'z',seg:24});k.op({x:m*(i+.26)*sw,y:h+1.25,z:.14},()=>k.glas(0x2c3b50,0,0,0,.8,.8,{boog:.4}))}}))
 for(let i=0;i<n;i++)k.op({x:x0+i*sw},()=>{k.op({ry:-PI/2},()=>{let N=round(D/2.2),bb=(D-.6)/N;k.blok('verf',0x3b4a48,0,h+.25,-.1,D-.4,.5,.3);k.blok('verf',0x3b4a48,0,h+hz-.15,-.1,D-.4,.3,.3);for(let j=0;j<N;j++){let X=-D/2+.3+(j+.5)*bb;k.glas(0x5d7790,X,h+hz/2+.1,-.08,bb,hz-.6);for(let u of [0,1/3,2/3])k.blok('verf',0x3b4a48,X-bb/2+u*bb,h+hz/2+.1,-.04,u?.06:.13,hz-.6,.12);k.blok('verf',0x3b4a48,X,h+hz/2+.1,-.04,bb,.07,.1)}});
  k.op({ry:PI/2},()=>{let l=hypot(sw,hz),a=Math.atan2(hz,sw);k.op({x:-D/2+.05,y:h+.05,z:sw,rx:a-PI/2},()=>{k.vorm('ijzer',dak,[[0,0],[D-.1,0],[D-.1,l],[0,l]],.16);for(let j=0;j<=round(D/.75);j++)k.blok('ijzer',tint(dak,.1),j*(D-.1)/round(D/.75),l/2,.05,.09,l,.1,{r:.03,lijn:0})})})})
 k.op({x:W/2,ry:PI/2},()=>{let G=rij(3,D/3.2).map(x=>({x,y:1.5,w:3.2,h:5,boog:1}));k.muur('baksteen',kleur,{w:D,h,d:.6,gaten:G});for(let q of G){raam(k,q,'fabriek',{kl:0x3b4a48});k.blok(S,lijst,q.x,q.y-.12,.1,q.w+.5,.24,.45)}k.blok(S,lijst,0,h+.05,.05,D+.3,.34,.7)})
 k.op({x:x0+.1,ry:-PI/2},()=>k.muur('baksteen',kleur,{w:D,h:h+.1,d:.5}));k.blok('beton',0x8d877c,x0+hw/2,.05,0,hw-.6,.1,D-.8,{lijn:0})
 // schuifpoort op rail
 let gx=x0+(n-1.5)*sw;k.blok('ijzer',0x2f3338,gx+1.4,6.15,D/2+.36,8.6,.16,.2);let deuren=[-1,1].map(s=>{let d=k.deel(gx+s*1.14,.1,D/2+.36);for(let i=0;i<6;i++)d.blok('verf',tint(poort,(r()-.5)*.14),-0.95+i*.38,2.9,0,.36,5.7,.12,{r:.03});for(let y of [.5,2.9,5.3])d.blok('verf',tint(poort,-.2),0,y,.1,2.24,.3,.1);d.balk('verf',tint(poort,-.2),V(-s*1.0,.6,.09),V(s*1.0,2.8,.09),.24,.08);d.balk('verf',tint(poort,-.2),V(-s*1.0,3.0,.09),V(s*1.0,5.2,.09),.24,.08);for(let x of [-.7,.7])d.cil('ijzer',0x2f3338,x,5.98,.06,.17,.17,.1,{as:'z'});return d});g.deur=q=>{deuren.forEach((d,i)=>{d.g.position.x=gx+(i?1:-1)*(1.14+zacht(q)*2.2)});return g};g.deurMidden=V(gx,0,D/2)
 // kantoortoren met klok
 let ht=15.4,cx=-W/2+tw/2,dd=9;k.op({x:cx,z:D/2-dd/2+.9},()=>{let G=[{x:0,y:.0,w:2.7,h:4.9,boog:1.35},...[6.2].flatMap(y=>[-2.1,2.1].map(x=>({x,y,w:1.7,h:3.2,boog:.85})))];for(let i=0;i<4;i++)k.op({ry:i*PI/2},()=>k.op({z:i%2?tw/2:dd/2},()=>{let w=i%2?dd:tw,gg=i==0?G:i==2?[]:[{x:0,y:1.8,w:1.7,h:3.2,boog:.85},{x:0,y:6.2,w:1.7,h:3.2,boog:.85}];k.muur('baksteen',kleur,{w,h:ht,d:.5,gaten:gg});for(let q of gg){if(q.y){raam(k,q,'fabriek',{kl:0x3b4a48});k.blok(S,lijst,q.x,q.y-.12,.1,q.w+.4,.24,.4)}let b=q.boog;for(let j=0;j<9;j++){let a=(j+.5)/9*PI;k.op({x:q.x+(q.w/2+.18)*cos(a),y:q.y+q.h-b+(b+.18)*sin(a),z:.05,rz:a-PI/2},()=>k.blok('baksteen',j%2?tint(kleur,-.25):lijst,0,0,0,q.w*.19,.42,.24,{r:.03}))}}for(let s of [-1,1])k.blok('baksteen',tint(kleur,-.08),s*(w/2-.4),ht/2,.1,.8,ht,.3);k.blok(S,lijst,0,10.6,.08,w+.1,.3,.34);k.blok(S,lijst,0,ht+.1,.2,w+.9,.36,.9);k.blok(S,lijst,0,ht-.35,.1,w+.4,.24,.5);for(let x of rij(round(w/.8),w/round(w/.8)))k.blok('baksteen',tint(kleur,-.2),x,ht-.8,.1,.3,.6,.4,{r:.05});
   if(i<2||i==3)k.op({y:12.75,z:.06},()=>{k.cil(S,lijst,0,0,0,1.55,1.55,.3,{as:'z',seg:36});k.cil('egaal',0xf6eeda,0,0,.12,1.3,1.3,.12,{as:'z',seg:36});for(let u=0;u<12;u++)k.op({rz:u*PI/6,z:.19},()=>k.blok('egaal',INK,0,1.08,0,u%3?.05:.1,.24,.02,{r:0,lijn:0}));k.op({z:.21,rz:-.5},()=>k.blok('egaal',INK,0,.3,0,.12,.75,.03,{lijn:0}));k.op({z:.23,rz:1.9},()=>k.blok('egaal',INK,0,.42,0,.08,1.05,.03,{lijn:0}))})}))
  let a=.95,L=tw+1.4,B=dd+1.4,l=(min(L,B)/2)/cos(a);for(let i=0;i<4;i++){let b=i%2?B:L,z=(i%2?L:B)/2;k.dak(dak,{ry:i*PI/2,x:-b/2,y:ht+.25,z,helling:Math.atan2(5,z),b,l:hypot(5,z),x0:v=>v/hypot(5,z)*b/2,x1:v=>b-v/hypot(5,z)*b/2,tw:.5,th:.46,var:.1})}k.staaf('ijzer',0x2f3338,V(0,ht+5,0),V(0,ht+8,0),.07);k.bol('metaal',GOUD,0,ht+5.4,0,.24)
  k.blok(S,0xb0a596,0,.1,dd/2+.5,4,.2,1.4);k.blok('verf',poort,-.66,2.4,dd/2-.3,1.28,4.6,.14);k.blok('verf',poort,.66,2.4,dd/2-.3,1.28,4.6,.14);for(let s of [-1,1])for(let [y,q] of [[1.1,1.4],[3.1,1.9]])k.blok('verf',tint(poort,-.25),s*.66,y,dd/2-.22,.85,q,.05);k.blok(S,lijst,0,5.3,dd/2+.4,3.9,.24,1.0);lantaarn(k,2.2,3.4,dd/2+.62,0x25232c,.95)})
 // schoorstenen: taps, met banden en kroon
 for(let i=0;i<schoorstenen;i++){let X=x0+sw*(n*.36)+i*6.2-(schoorstenen-1)*.6,Z=-D/2-2.6,Hc=30-i*4;k.op({x:X,z:Z},()=>{k.blok('baksteen',tint(kleur,-.1),0,2.4,0,4.4,4.8,4.4,{r:.05});k.blok(S,lijst,0,4.9,0,4.7,.34,4.7);k.draai('baksteen',kleur,0,5,0,[[0,0],[1.85,0],[1.15,Hc-6.4],[1.2,Hc-6.2],[1.5,Hc-5.7],[1.5,Hc-5.1],[1.32,Hc-5],[.95,Hc-5],[.95,Hc-7],[0,Hc-7]],{seg:28});for(let q=0;q<6;q++){let y=(q+.6)*(Hc-7)/6,R=mix(1.85,1.15,y/(Hc-6.4));k.draai('ijzer',0x3f3a3c,0,5+y,0,[[R-.05,-.11],[R+.06,-.1],[R+.05,.1],[R-.05,.11]],{seg:28,lijn:.6})}for(let q=0;q<2;q++){let y=Hc-8.4+q*1.0,R=mix(1.85,1.15,y/(Hc-6.4));k.draai('baksteen',lijst,0,5+y,0,[[R-.05,-.2],[R+.05,-.2],[R+.04,.2],[R-.05,.2]],{seg:28,lijn:.6})}for(let q=0;q<(Hc-7)/.8;q++){let y=q*.8,R=mix(1.85,1.15,y/(Hc-6.4));k.blok('ijzer',0x3f3a3c,0,5.3+y,R+.14,.5,.06,.06,{r:.01,lijn:.5})}});rook.push(pluim(g,X,Hc+.1,Z,{n:34,maat:2.1,stijg:1.7,leven:7,op:.85,kleur:0x8a8684,wind:[1.6,.2]}))}
 // leiding, vaten en kisten
 k.buis('ijzer',0x5a5e5c,[V(W/2-2.2,.1,D/2+.7),V(W/2-2.2,3,D/2+.7),V(W/2-2.2,7,D/2+.75),V(W/2-2.2,8.3,D/2+.3)],.16,{seg:24});for(let y of [1.5,4.5,7])k.cil('ijzer',0x45494a,W/2-2.2,y,D/2+.7,.23,.23,.14);for(let [x,z,c] of [[W/2-3.6,D/2+1.3,0x3f5d57],[W/2-4.7,D/2+1.15,0x8a3d2c],[W/2-4.1,D/2+2.2,0x3f5d57]])k.op({x,z},()=>{k.draai('verf',c,0,0,0,[[0,0],[.48,0],[.5,.05],[.5,.5],[.54,.55],[.5,.6],[.5,1.0],[.54,1.05],[.5,1.1],[.5,1.5],[.46,1.55],[0,1.5]],{seg:22})});for(let [x,y,z,s,a] of [[x0+1.7,0,D/2+1.5,1.4,.2],[x0+3.2,0,D/2+1.3,1.2,-.15],[x0+2.2,1.42,D/2+1.4,1.05,.5]])k.op({x,y,z,ry:a},()=>{for(let i=0;i<4;i++)k.blok('hout',tint(0xa07a50,(r()-.5)*.2),0,s*(i+.5)/4,0,s,s/4-.03,s);for(let u of [-1,1])for(let v of [-1,1])k.blok('hout',0x80603e,u*s*.47,s/2,v*s*.47,.16,s+.02,.16)})
 g.rook=(t,o)=>{rook.forEach((f,i)=>f(t+i*2.3,o));return g};g.beweeg=t=>g.rook(t);return k.klaar()}

// ================= 12b. Joert =================
export function joert(parent,{kleur=0xeee2c8,band=0xb5372c,deur=0xc8622c,rook=true,seed=1,lijn=.035}={}){
 let k=bouw(parent,0,0,0,{seed,lijn}),g=k.g,r=k.r,R=6,h=4.9,ht=3.1,Rk=1.25,N=48,dw=2.65,dh=4.35,ha=Math.asin((dw/2+.12)/R)
 // wand met deuropening (vilt), licht bol en met plooien
 let wand=(Rr,mat,c,y0,y1,om,li=1)=>{let P=[];for(let i=0;i<=N;i++){let a=ha+i/N*(2*PI-2*ha);P.push(Array.from({length:7},(_,j)=>{let v=j/6,q=Rr*(1+.018*sin(v*PI))+.04*sin(a*9+v*2)*(om?0:1);return [q*sin(a),mix(y0,y1,v),q*cos(a)]}))}k.net(mat,c,P,{om,lijn:li})}
 wand(R,'stof',kleur,0,h,false);wand(R-.22,'stof',tint(kleur,-.25,0x8a6a48),0,h,true,0);let bo=(y,R1=R)=>[-1,1].map(s=>[s*sin(ha)*R1,cos(ha)*R1])
 k.op({z:cos(ha)*R},()=>{k.vorm('stof',kleur,[[-dw/2-.14,dh+.1],[dw/2+.14,dh+.1],[dw/2+.14,h],[-dw/2-.14,h]],.24)})
 // dak in twee vilten lagen
 let kegel=(Ra,ya,Rb,yb,c,om,li=1,bol_=.35)=>{let P=[];for(let i=0;i<=64;i++){let a=i/64*2*PI;P.push(Array.from({length:9},(_,j)=>{let v=j/8,q=mix(Ra,Rb,v);return [q*sin(a),mix(ya,yb,v)+bol_*sin(v*PI)+.03*sin(a*16)*sin(v*PI),q*cos(a)]}))}k.net('stof',c,P,{om,lijn:li})};kegel(R+.22,h-.12,Rk,h+ht,tint(kleur,.05),false);kegel(R+.1,h-.2,Rk,h+ht-.2,tint(kleur,-.3,0x8a6a48),true,0);k.draai('stof',tint(kleur,-.08),0,h-.32,0,[[R-.05,0],[R+.2,.0],[R+.26,.12],[R+.22,.26],[R-.05,.26]],{seg:56})
 // stofranden met zigzag en touwen
 for(let [y,b] of [[.32,.5],[h-.75,.36]]){let P=[];for(let i=0;i<=N;i++){let a=ha+.01+i/N*(2*PI-2*ha-.02),q=R*(1+.018*sin(y/h*PI))+.07;P.push([[q*sin(a),y-b/2,q*cos(a)],[q*sin(a),y+b/2,q*cos(a)]])}k.net('stof',band,P,{lijn:0})}
 for(let i=0,n=44;i<n;i++){let a=ha+.05+(i+.5)/n*(2*PI-2*ha-.1),q=R*1.012+.12;k.op({x:q*sin(a),y:h-.75,z:q*cos(a),ry:a,rz:0},()=>k.op({rz:PI/4},()=>k.blok('metaal',GOUD,0,0,0,.2,.2,.03,{lijn:.4})))}
 for(let y of [1.75,2.9]){let P=[];for(let i=0;i<=40;i++){let a=ha+i/40*(2*PI-2*ha),q=R*(1+.018*sin(y/h*PI))+.07;P.push(V(q*sin(a),y+.04*sin(i*1.3),q*cos(a)))}k.buis('stof',0x7a5a3c,P,.055,{seg:120,rond:6})}
 for(let i=0;i<14;i++){let a=(i+.5)/14*2*PI,P=[];for(let j=0;j<=6;j++){let v=j/6,q=mix(R+.24,Rk+.1,v);P.push(V(q*sin(a),mix(h-.12,h+ht,v)+.35*sin(v*PI)+.05,q*cos(a)))}P.unshift(V((R+.2)*sin(a),h-1.1,(R+.2)*cos(a)));if(!(abs(sin(a))<.3&&cos(a)>0))k.buis('stof',0x7a5a3c,P,.045,{rond:6,seg:26})}
 // kroon (toono) met spaken en kachelpijp
 let yk=h+ht;k.ring('hout',deur,0,yk+.08,0,Rk,.16,{as:'y'});k.ring('hout',tint(deur,-.2),0,yk+.3,0,Rk*.55,.09,{as:'y'});for(let i=0;i<8;i++){let a=i/8*2*PI;k.buis('hout',tint(deur,-.1),[V(Rk*sin(a),yk+.1,Rk*cos(a)),V(Rk*.55*sin(a),yk+.32,Rk*.55*cos(a)),V(0,yk+.42,0)],.06,{rond:6,seg:10})}
 k.net('stof',tint(kleur,-.05),Array.from({length:13},(_,i)=>{let a=PI*.5+i/12*PI;return [[1.35*sin(a),yk+.12,1.35*cos(a)],[.7*sin(a),yk+.42,.7*cos(a)],[.1*sin(a),yk+.55,.1*cos(a)]]}),{lijn:0})
 k.cil('ijzer',0x3a3638,.35,yk+.6,.35,.2,.2,2.4);k.draai('ijzer',0x3a3638,.35,yk+1.85,.35,[[0,0],[.38,0],[0,.3]],{seg:16})
 // deur met kozijn en ornament
 let zd=cos(ha)*R+.06;k.op({z:zd},()=>{for(let s of [-1,1]){k.blok('hout',tint(deur,-.25),s*(dw/2+.08),dh/2+.05,-.05,.3,dh+.1,.42);for(let y=.4;y<dh;y+=.62)k.op({x:s*(dw/2+.08),y,z:.17,rz:PI/4},()=>k.blok('verf',GOUD,0,0,0,.15,.15,.04,{lijn:.4}))}k.blok('hout',tint(deur,-.25),0,dh+.14,-.05,dw+.5,.32,.46);k.blok('hout',tint(deur,-.35),0,.08,.05,dw+.4,.16,.7)})
 let d=k.deel(-dw/2+.08,.16,zd-.1);d.blok('hout',deur,dw/2-.08,dh/2-.06,-.06,dw-.18,dh-.14,.16);for(let [y,q] of [[.75,1.0],[2.1,1.25],[3.45,1.0]]){d.blok('verf',0x2f6f78,dw/2-.08,y,.04,dw*.68,q,.06);d.op({x:dw/2-.08,y,z:.08,rz:PI/4},()=>{d.blok('verf',GOUD,0,0,0,q*.48,q*.48,.05);d.blok('verf',band,0,0,.03,q*.28,q*.28,.05)})}d.ring('metaal',0xd9a64e,dw-.45,2.1,.1,.13,.03);g.deur=q=>{d.g.rotation.y=-zacht(q)*1.75;return g};g.deurMidden=V(0,.1,zd)
 // binnen: vloer, tapijt, dakstokken, haard, bedkisten
 k.cil('hout',0x8a6846,0,.06,0,R-.2,R-.2,.12,{seg:48,lijn:0});k.cil('stof',0xa3362c,0,.14,0,3.4,3.4,.06,{seg:40});k.cil('stof',0xe0b45c,0,.16,0,2.9,2.9,.06,{seg:40,lijn:0});k.cil('stof',0x7d2a2a,0,.18,0,2.6,2.6,.06,{seg:40,lijn:0});for(let i=0;i<30;i++){let a=i/30*2*PI;k.staaf('hout',deur,V((R-.35)*sin(a),h-.25,(R-.35)*cos(a)),V(Rk*sin(a),yk-.05,Rk*cos(a)),.05,{seg:6,lijn:0})}for(let i=0;i<40;i++)for(let s of [-1,1]){let a=ha+.12+i/40*(2*PI-2*ha-.24),b=a+s*.45;if(b<ha||b>2*PI-ha)continue;k.staaf('hout',0xa9713f,V((R-.34)*sin(a),.2,(R-.34)*cos(a)),V((R-.34)*sin(b),h-.3,(R-.34)*cos(b)),.035,{seg:5,lijn:0})}k.draai('ijzer',0x3a3638,.35,.2,.35,[[0,0],[.7,0],[.8,.6],[.6,1.2],[.2,1.3],[.2,yk],[0,yk]],{seg:18});for(let s of [-1,1]){k.op({x:s*4,z:-1.4,ry:-s*1.2},()=>{k.blok('hout',0xb5502c,0,.5,0,3.2,.9,1.3);k.blok('verf',0x2f6f78,0,.55,.66,2.8,.5,.05);k.blok('stof',0xd9b98a,0,1.05,0,3.1,.24,1.25)})}
 if(rook)g.rook=pluim(g,.35,yk+2.1,.35,{n:16,maat:.6,stijg:1,leven:5,op:.55,wind:[.4,0]});return k.klaar()}
