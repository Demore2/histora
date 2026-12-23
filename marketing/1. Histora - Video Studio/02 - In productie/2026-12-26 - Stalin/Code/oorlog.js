// Pakket 1 "Oorlog": twaalf onderdelen op schaal van het poppetje (1 m = 2,14 eenheden, poppetje = 3,75 hoog).
// Voorkant +Z, onderkant y=0; handwapens hebben hun oorsprong bij de greep. Zie README.md voor opties en maten.
import {T,ink,sin,cos,PI,max,min,abs,floor,hypot,sqrt,sign,exp,atan2,round,V,cl,s,mix,M,G,rng,verf,stof,staal,messing,rubber,hout,doek,glas,donker,lamp,
 rbox,draai,cil,ring,bol,torus,buis,staaf,rond,glad,plaat,cirkel,huid,romp,vleugel,glijd,lijn,m,deel,vak,los,plak,reeks,klink,rups,oog,wolk,kleur,mond,damp} from './bouwdoos.js'
import {reach} from './lib.js'
export {oog,wolk}
const OLIJF=0x5b6040,TAU=2*PI
const spiegel=f=>{f(-1);f(1)}

// ================= hulpjes voor het poppetje =================
// zet een poppetje op een plek van een voertuig, bv. zet(r,jeep.plek.bestuurder). Geef eerst r.pose/put door als je een andere houding wilt
export function zet(r,plek,{act='idle',u=0,mood=9,yaw=0}={}){plek.add(r.root);r.root.visible=true;r.root.rotation.set(0,0,0);r.pose(act,u,yaw,mood);r.root.position.set(0,0,0);for(let k of ['horse','seat','wall','paper'])r.pr[k].visible=false;return r}
// hand i (0 of 1) naar de wereldplek van een object of Vector3
export function grijp(r,i,doel,mode=3,bend){let p=doel.isObject3D?doel.getWorldPosition(V()):doel.clone();r.body.updateWorldMatrix(true,false);r.body.worldToLocal(p);reach(r,i,p.x,p.y,p.z,mode,bend)}
// wapen vast aan het lichaam op (x,y,z), linkerhand (i=0) en rechterhand naar de greep en de voorhand
export function houd(r,w,{x=-.34,y=.62,z=.62,rx=0,ry=0,rz=0,hand=0,twee=true}={}){if(w.parent!==r.body)r.body.add(w);w.position.set(x,y,z);w.rotation.set(rx,ry,rz);r.root.updateMatrixWorld(true);grijp(r,hand,w.plek.greep,3);if(twee&&w.plek.voorhand)grijp(r,1-hand,w.plek.voorhand,3,[.5,-.9,.1])}
const punt=(p,x,y,z)=>{let o=los(new T.Object3D);o.position.set(x,y,z);p.add(o);return o}

// ================= gedeeld: wielen en patronen =================
const band=(p,r,w,{nop=22,velg=.56,verfM,rub,bouten=6,dop=.2})=>{ // band met profielblokken, velg, bouten
 let h=w/2,R=r*.97;m(p,draai([[r*velg,-h*.75],[r*.8,-h],[R*.93,-h*.93],[R,-h*.62],[R,h*.62],[R*.93,h*.93],[r*.8,h],[r*velg,h*.75],[r*velg,-h*.75]],36,'x'),rub)
 for(let i=0;i<nop;i++){let a=i/nop*TAU;for(let j of [-1,1]){let g=vak(p,0,0,0,a+(j>0?PI/nop:0),0,0);m(g,rbox(w*.44,r*.1,r*.135,.012,1),rub,j*w*.24,R,0,0,j*.35,0,.012)}}
 spiegel(j=>{m(p,draai([[0,.0],[dop*r,.0],[dop*r*1.25,-.06*r],[r*velg*.62,-.1*r],[r*velg*.8,-.2*r],[r*velg*.96,-.14*r],[r*velg*1.06,-.06*r],[r*velg*1.06,-.2*r]].map(([a,b])=>[a,b]).reverse(),28,'x'),verfM,j*(h*.72+.02),0,0,0,j<0?PI:0,0,.012)
 m(p,cil(dop*r*.9,.14*r,'x'),verfM,j*(h*.72+.06*r),0,0);for(let i=0;i<bouten;i++){let a=i/bouten*TAU;m(p,cil(.045*r,.07*r,'x',{seg:6}),verfM,j*(h*.72-.02*r),sin(a)*r*velg*.5,cos(a)*r*velg*.5,0,0,0,0)}})}
const wiel=(p,x,y,z,r,w,o)=>{let g=deel(p,x,y,z);band(g,r,w,o);return g}

// kogelprofiel, z = lengterichting
const KOGEL=(r,l)=>[[0,0],[r*.82,0],[r,l*.12],[r,l*.42],[r*.93,l*.6],[r*.74,l*.77],[r*.45,l*.91],[r*.16,l*.985],[0,l]]
const HULS=(r,l,n)=>[[0,.0],[r*.96,0],[r*1.02,l*.02],[r*1.02,l*.05],[r*.84,l*.065],[r*.84,l*.1],[r,l*.12],[r*.96,l*.7],[n,l*.82],[n,l],[n*.84,l],[n*.84,l*.8],[r*.7,l*.68],[0,l*.68]]
// ---- 11. kogels en hulzen ----
// losse scherpe patroon langs +Z, achterkant op z=0. soort: 'geweer' | 'pistool'
export function patroon(parent,{soort='geweer',schaal=1,kleur:k=0xc8743c,hulsKleur=0xd8a24a,rand=.012}={}){let g=new T.Group;parent.add(g);let P=soort=='pistool',r=P?.075:.075,l=P?.26:.63,n=P?.07:.048,kl=P?.2:.33
 lijn(rand/schaal);g.scale.setScalar(schaal);let h=deel(g),b=deel(g,0,0,P?.2:.52);m(h,draai(HULS(r,l,n),28,'z'),messing(hulsKleur));m(h,cil(r*.4,.012,'z'),messing(0xb98a55),0,0,.001,0,0,0,0);m(b,draai(KOGEL(n*.98,kl),28,'z'),messing(k));plak(g);lijn(.03)
 g.kogel=b;g.huls=h;g.lengte=P?.4:.85;let z0=b.position.z
 g.los=k=>{b.position.z=z0+k};return g} // k = afstand die de kogel uit de huls is
// wolk vliegende hulzen: t = seconden sinds het eerste schot
export function hulzen(parent,{aantal=24,tempo=9,soort='geweer',schaal=1,richting=[1,.55,-.15],kracht=5,grond=0,zaad=1}={}){let g=los(new T.Group);parent.add(g);let P=soort=='pistool',geo=draai(HULS(.075,P?.26:.63,P?.07:.048),16,'z');geo.translate(0,0,P?-.13:-.31);let R=reeks(g,geo,messing(),aantal,.012),X=new T.Matrix4,q=new T.Quaternion,e=new T.Euler,S=V(schaal,schaal,schaal),r=rng(zaad),Z=Array.from({length:aantal},()=>Array.from({length:7},r)),d0=V(...richting).normalize()
 g.toon=(t,{van=[0,0,0],n=aantal,duur=1e9}={})=>{let k=0;for(let i=0;i<min(n,aantal);i++){let a=Z[i],u=t-i/tempo;if(u<0||u>duur)continue;let v=kracht*(.8+.45*a[0]),vx=d0.x*v+(a[1]-.5)*1.1,vy=d0.y*v+a[2]*.9,vz=d0.z*v+(a[3]-.5)*1.3,x=van[0],y=van[1],z=van[2],spin=0,vloer=grond+.08*schaal,rest=0,w0=9+8*a[4],hoek=0,na=-1
   for(let b=0;b<4;b++){if(b==1){hoek=spin*w0;na=u}let D=vy*vy+2*G*max(0,y-vloer),T0=(vy+sqrt(D))/G;if(u<T0){x+=vx*u;y+=vy*u-G*u*u/2;z+=vz*u;spin+=u*(b?.6:1);u=-1;break}x+=vx*T0;z+=vz*T0;spin+=T0*(b?.6:1);u-=T0;y=vloer;vy=sqrt(D)*.34;vx*=.5;vz*=.5;if(vy<.5){rest=1;break}}
   {let A=spin*w0;if(na>=0){let doel=(Math.ceil(hoek/PI-.2)+(a[1]>.5?1:0))*PI;A=mix(hoek,doel,s(na/.42))}y=max(y,vloer+.29*schaal*abs(sin(A)));e.set(A,a[5]*6.3+min(spin,.9)*(3+5*a[6]),0,'YXZ')}q.setFromEuler(e);X.compose(V(x,y,z),q,S);R.zet(k++,X)}R.klaar(k)};g.toon(-1);return g}
// slow motion: kogel in de lucht met draaiing, schokgolf en zog. toon(z, draai) verplaatst langs +Z
export function kogelspoor(parent,{schaal=1,kleur:k=0xc8743c}={}){let g=new T.Group;parent.add(g);g.scale.setScalar(schaal);let b=deel(g);lijn(.012);m(b,draai(KOGEL(.12,.62),36,'z'),messing(k));for(let i=0;i<8;i++){let a=i/8*TAU;m(b,rbox(.018,.012,.17,.005,1),messing(0x8e4f28),.119*sin(a),.119*cos(a),.16,0,.22*cos(a),0,0)}plak(g);lijn(.03)
 let U={t:{value:0}},mat=o=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:U,vertexShader:'varying vec2 v;varying vec3 N,W;void main(){v=uv;N=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);W=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',fragmentShader:`varying vec2 v;varying vec3 N,W;uniform float t;void main(){float f=pow(1.-abs(dot(normalize(N),W)),1.6);${o}}`})
 let kegel=(r,l,z,a)=>{let q=los(new T.Mesh(new T.CylinderGeometry(.0,r,l,48,1,true).rotateX(PI/2),mat(`float a=f*${a.toFixed(2)}*smoothstep(0.,.75,v.y)*(.8+.2*sin(v.y*70.-t*30.));gl_FragColor=vec4(vec3(.93,.97,1.),a);`)));q.position.z=z-l/2;q.renderOrder=6;g.add(q)};kegel(1.05,2.1,.68,.75);kegel(.62,1.7,.1,.42)
 let R=[];for(let i=0;i<9;i++){let q=los(new T.Mesh(new T.TorusGeometry(1,.035,8,40),new T.MeshBasicMaterial({color:0xf3f8ff,transparent:true,opacity:.4,depthWrite:false})));q.renderOrder=6;g.add(q);R.push(q)}
 g.kogel=b;g.toon=(z,draaiing=z*2)=>{g.position.z=z;b.rotation.z=draaiing;U.t.value=draaiing*.1;R.forEach((q,i)=>{let u=((i+z*1.3)%9+9)%9/9;q.position.z=-.12-u*3.6;q.scale.setScalar(.1+.2*sqrt(u));q.scale.z=1;q.material.opacity=.42*(1-u)*min(1,u*8)})};g.toon(0);return g}

// ================= 1. Tank WO2 (M4 Sherman) =================
export function tank(parent,{kleur:k=OLIJF,ster=true,luik=false}={}){lijn(.034)
 let g=new T.Group;parent.add(g);let st=ster?[{as:'x',u:-1.2,v:3.05,r:.62,kant:0}]:[],P=verf(k,{modder:2.5,sterren:st}),PT=verf(k,{sterren:ster?[{as:'x',u:-.9,v:.75,r:.5}]:[]}),W=verf(k,{modder:1.2}),S=staal(0x3f424a,.5),SL=staal(0x5b5650,.55),rub=rubber(),dk=doek(0x8d7d54),hz=hout(0x8a6236)
 // onderbak en bovenbouw
 m(g,plaat([[-6.05,2.3],[-5.7,1.0],[4.6,.92],[5.9,1.5],[6.0,2.45],[4.4,2.7]],3.7,{as:'x',b:.08}),P)
 m(g,cil(.74,3.75,'x',{b:.1,seg:32}),P,0,1.72,5.35);for(let x of [-.95,.95])m(g,ring(.8,.12,.14,'x'),P,x,1.72,5.35)
 m(g,plaat([[-6.0,2.42],[-6.12,3.45],[-3.0,3.92],[3.35,3.95],[5.55,2.42]],5.55,{as:'x',b:.09}),P)
 spiegel(j=>{m(g,rbox(1.0,.07,2.3,.03),P,j*2.32,2.66,5.1,.0);m(g,rbox(1.0,.07,.62,.03),P,j*2.32,2.55,6.48,.42);m(g,rbox(.05,.3,2.6,.02),P,j*2.8,2.52,5.0)
  // koplampen met beugel
  m(g,draai([[0,-.12],[.1,-.1],[.17,.02],[.17,.1],[0,.1]],18,'z'),P,j*2.0,2.96,5.32);m(g,cil(.14,.03,'z'),lamp(),j*2.0,2.96,5.43,0,0,0,0);for(let d of [-.2,.2])m(g,buis([[j*2+d,2.55,5.45],[j*2+d,3.0,5.62],[j*2+d,3.3,5.35],[j*2+d,3.25,5.0]],.022),P,0,0,0,0,0,0,.012)
  // luiken bestuurder en schutter
  m(g,cil(.56,.13,'y',{seg:32}),P,j*1.25,4.0,2.55);m(g,rbox(.5,.2,.2,.05),P,j*1.25,4.12,2.55);m(g,rbox(.36,.1,.03,.01),glas(0x6fb0c0,.8),j*1.25,4.14,2.66);m(g,cil(.05,.5,'x'),P,j*1.25,4.02,1.98)
  m(g,torus(.16,.045,'z'),P,j*2.3,3.62,4.05,.5);m(g,torus(.17,.05,'x'),S,j*1.2,1.4,6.12)
  m(g,rbox(.7,.4,1.1,.08),P,j*2.2,4.0,-4.3);m(g,cil(.05,.05,'y'),P,j*2.2,4.21,-4.0)})
 // rupsschakels als extra pantser op de neus
 for(let x of [-.9,.0,.9])for(let i=0;i<3;i++){let u=i*.36;m(g,rbox(.8,.31,.13,.04),SL,x,2.83+u*.57,5.24-u*.82,-.62);m(g,rbox(.5,.08,.09,.02),SL,x,2.87+u*.57,5.32-u*.82,-.62,0,0,.015)}
 m(g,bol(.3,20,12),P,-1.45,2.95,4.62);m(g,staaf([-1.45,2.95,4.7],[-1.45,3.05,5.5],.05,.065),S);m(g,cil(.09,.4,'z'),S,-1.45,3.0,5.1)
 // motordek: roosters, uitlaten, gereedschap, sleepkabel
 for(let i=0;i<11;i++)m(g,rbox(2.5,.07,.11,.02),S,0,3.86-.03*i*.6+.06,-3.1-i*.22,.15,0,0,.012);spiegel(j=>{m(g,rbox(.1,.13,2.6,.03),P,j*1.32,3.77,-4.2,.15*0+.14);m(g,cil(.17,.8,'z'),SL,j*.95,2.85,-6.25);m(g,cil(.13,.05,'z'),donker,j*.95,2.85,-6.65,0,0,0,0)})
 m(g,buis([[2.45,3.98,1.4],[2.62,3.98,-1],[2.55,3.96,-2.6],[2.35,3.9,-3.2]],.055),SL);m(g,buis([[2.3,3.98,1.4],[2.46,3.98,-1],[2.4,3.96,-2.4],[2.2,3.9,-3.1]],.055),SL)
 {let q=vak(g,-2.4,4.0,-1.3);m(q,cil(.045,2.0,'z'),hz,0,.05,0,0,0,0,.018);m(q,plaat([[-.19,0],[.19,0],[.19,.42],[0,.6],[-.19,.42]],.05,{as:'y',r:.06}),S,0,.05,1.0,0,0,0,.018);m(q,cil(.045,1.5,'z'),hz,.32,.05,-.2,0,0,0,.018);m(q,rbox(.12,.12,.5,.03),S,.32,.07,.6,0,PI/2,0,.018);for(let z of [-.6,.5])m(q,rbox(.62,.05,.09,.02),P,.14,.1,z,0,0,0,.01)}
 // achterwand
 for(let i=0;i<4;i++)m(g,rbox(.62,.5,.07,.03),P,-1.05+i*.7,2.95,-6.12,.09,0,0,.018);m(g,rbox(3.2,.75,.8,.1),P,0,3.95,-5.75);for(let x of [-1,1])m(g,rbox(.14,.78,.84,.03),SL,x,3.95,-5.75,0,0,0,.012);{let r=m(g,cil(.3,3.4,'x',{b:.12}),dk,0,4.52,-5.7);for(let x of [-1.1,1.1])m(g,ring(.325,.04,.12,'x'),hout(0x5a3a26),x,4.52,-5.7,0,0,0,.01)}
 let nag=[];spiegel(j=>{for(let i=0;i<15;i++)nag.push([j*2.79,2.55,-5.6+i*.76]);for(let i=0;i<8;i++)nag.push([j*2.79,3.74,-2.8+i*.8])});klink(g,P,nag,.05)
 // onderstel: 3 draaistellen per kant
 let RW=[],SP=[],SETS=[]
 const rw=(p,x,y,z,r)=>{let w=deel(p,x,y,z);m(w,draai([[r*.74,-.36],[r*.95,-.36],[r,-.3],[r,.3],[r*.95,.36],[r*.74,.36],[r*.74,-.36]],30,'x'),rub);for(let j of [-1,1]){m(w,draai([[0,.1],[.13,.1],[.15,.02],[r*.52,-.06],[r*.74,.03],[r*.76,.0],[r*.76,-.1]].reverse(),26,'x'),W,j*.3,0,0,0,j<0?PI:0,0,.012);for(let i=0;i<6;i++){let a=i/6*TAU;m(w,cil(.075,.03,'x',{seg:10}),donker,j*.28,sin(a)*r*.47,cos(a)*r*.47,0,0,0,0)}}w.r=r;RW.push(w);return w}
 const tand=(p,x,y,z)=>{let w=deel(p,x,y,z),n=13,T0=[];for(let i=0;i<n*4;i++){let a=i/(n*4)*TAU,r=[.86,.86,.7,.7][i%4];T0.push([r*cos(a),r*sin(a)])}for(let j of [-1,1]){m(w,plaat(T0,.09,{as:'x',gaten:Array.from({length:6},(_,i)=>cirkel(.11,12,.42*cos(i*PI/3),.42*sin(i*PI/3)))}),SL,j*.34,0,0,0,0,0,.02);m(w,ring(.62,.12,.09,'x'),W,j*.4,0,0,0,0,0,.012)}m(w,cil(.56,.62,'x'),W);m(w,cil(.24,.98,'x'),W);w.r=.78;SP.push(w);return w}
 spiegel(j=>{let x=j*2.3
  for(let z of [-3.05,-.1,2.85]){rw(g,x,.72,z-.7,.54);rw(g,x,.72,z+.7,.54);let b=vak(g,x,0,z);m(b,plaat([[-.42,2.1],[.42,2.1],[.5,1.35],[.25,1.0],[-.25,1.0],[-.5,1.35]],.5,{as:'x',b:.05}),W);spiegel(q=>{m(b,plaat([[0,.95],[q*.75,.62],[q*.82,.8],[q*.2,1.25],[0,1.25]],.86,{as:'x',b:.04}),W);for(let h=0;h<4;h++)m(b,ring(.17,.06,.07,'y'),S,j*.0+.0,1.2+h*.12,q*.28,0,0,0,.01)});let rol=deel(b,0,2.0,-.05);m(rol,cil(.2,.62,'x'),SL);rol.r=.2;RW.push(rol);m(b,rbox(.72,.14,.3,.04),W,0,1.72,0)}
  tand(g,x,1.62,5.1)
  let id=deel(g,x,1.32,-5.15);m(id,draai([[.5,-.3],[.62,-.3],[.66,-.24],[.66,.24],[.62,.3],[.5,.3],[.5,-.3]],30,'x'),SL);for(let q of [-1,1]){m(id,cil(.16,.1,'x'),W,q*.26);for(let i=0;i<6;i++){let a=i/6*TAU;m(id,staaf([q*.24,.12*sin(a),.12*cos(a)],[q*.24,.54*sin(a),.54*cos(a)],.075,.06),W,0,0,0,0,0,0,.012)}}m(id,cil(.09,.9,'x'),S);id.r=.66;RW.push(id)
  let D=.085,pad=[];for(let i=0;i<=12;i++){let a=-PI*.62+i/12*PI*1.12;pad.push([5.1+(.8+D)*cos(a),1.62+(.8+D)*sin(a)])}pad=pad.reverse();for(let z of [2.8,-.15,-3.1])pad.unshift();let boog=[...pad.map(p=>p)] // voorwiel: van boven naar onder
  let onder=[[3.6,.11],[2.15,.09],[.6,.09],[-.8,.09],[-2.35,.09],[-3.75,.1]],ach=[];for(let i=0;i<=10;i++){let a=-PI*.40-i/10*PI*1.08;ach.push([-5.15+(.66+D)*cos(a),1.32+(.66+D)*sin(a)])}let boven=[];for(let [a,b] of [[-4.4,-3.1],[-3.1,-.15],[-.15,2.8],[2.8,4.6]])for(let i=0;i<5;i++){let u=i/5;boven.push([mix(a,b,u),2.27-.16*sin(u*PI)+(a<-4?-.18*(1-u):0)+(b>4?.22*u:0)])}
  let geo=voegGeo([rbox(.98,.12,.27,.035,1),[rbox(.72,.07,.1,.02,1),0,.08,0],[rbox(.1,.15,.29,.03,1),.47,0,.0],[rbox(.1,.15,.29,.03,1),-.47,0,0]])
  SETS.push(rups(g,[...boog,...onder,...ach,...boven],x,geo,new T.MeshStandardMaterial({color:0x55504c,metalness:.45,roughness:.6,envMapIntensity:1.8}),.33,.018))})
 // koepel
 let kp=deel(g,0,3.93,.35),el=(rx,fr,br,y,e=2.3)=>Array.from({length:44},(_,i)=>{let a=i/44*TAU,S0=sin(a),C0=cos(a);return V(rx*sign(S0)*abs(S0)**(2/e),y,(C0>0?fr:br)*sign(C0)*abs(C0)**(2/e))})
 m(kp,cil(1.72,.12,'y',{seg:44}),S,0,.02,-.05)
 m(kp,huid([el(1.62,1.55,1.75,.04),el(1.8,1.75,2.15,.22),el(1.9,1.86,2.5,.5),el(1.84,1.78,2.58,.85),el(1.68,1.52,2.45,1.15),el(1.42,1.2,2.15,1.38),el(1.05,.85,1.7,1.5),el(.5,.4,.8,1.54)]),PT)
 let cu=vak(kp,-.72,1.44,-.45);m(cu,ring(.86,.2,.34,'y',36),PT,0,.02,0);m(cu,cil(.67,.04,'y'),donker,0,.12,0,0,0,0,0);for(let i=0;i<6;i++){let a=i/6*TAU+.3;m(cu,rbox(.3,.09,.04,.015),glas(0x6fb0c0,.85),.87*sin(a),.06,.87*cos(a),0,a,0)}
 let lk=[-1,1].map(q=>{let d=deel(cu,q*.68,.2,0);m(d,plaat([[0,-.66],[-q*.32,-.6],[-q*.58,-.34],[-q*.67,0],[-q*.58,.34],[-q*.32,.6],[0,.66]],.1,{as:'y',b:.03}),PT);m(d,torus(.12,.025,'y'),S,-q*.35,.08,0,0,0,0,.01);return d})
 {let q=vak(kp,.75,1.5,-.35);m(q,cil(.52,.12,'y',{seg:32}),PT);m(q,rbox(.42,.2,.18,.05),PT,0,.12,.1);m(q,torus(.1,.025,'z'),S,0,.12,-.28,0,0,0,.01)}
 m(kp,cil(.17,.28,'y'),PT,1.1,1.42,-1.35);m(kp,buis([[1.35,1.2,-1.6],[1.36,2.6,-1.65],[1.42,4.1,-1.9]],.022),S,0,0,0,0,0,0,.012);m(kp,rbox(1.9,.5,.5,.1),dk,0,.85,-2.75);for(let x of [-.6,.6])m(kp,rbox(.08,.54,.54,.02),hout(0x5a3a26),x,.85,-2.75,0,0,0,.01)
 spiegel(j=>m(kp,torus(.14,.04,'x'),PT,j*1.62,1.0,.75,0,0,j*.5));m(kp,rbox(.5,.5,.1,.04),PT,1.78,.72,.45,0,PI/2-.12)
 // loop met schild; schuift terug bij een schot
 let lp=deel(kp,0,.74,1.45);m(lp,cil(.62,2.1,'x',{b:.12,seg:32}),PT,0,0,-.05);m(lp,rbox(2.15,1.16,.42,.18,3),PT,0,0,.42);m(lp,cil(.1,.12,'z'),donker,-.62,.12,.62,0,0,0,0);m(lp,cil(.07,.5,'z'),S,.66,.02,.78)
 let bu=deel(lp,0,0,.5);m(bu,draai([[0,0],[.36,0],[.38,.3],[.3,.62],[.235,.75],[.215,2.4],[.175,2.5],[.15,4.55],[.185,4.6],[.2,4.75],[.2,5.0],[.17,5.06],[.115,5.06],[.115,4.7],[0,4.7]],30,'z'),PT)
 let top=punt(bu,0,0,5.1),vuur=mond(top,1.7),rook=wolk(top,26)
 plak(g);lijn(.03)
 let ro=0;g.rij=q=>{SETS.forEach(r=>r.set(q));RW.forEach(w=>w.rotation.x=q/w.r);SP.forEach(w=>w.rotation.x=q/.86)}
 g.koepel=h=>{kp.rotation.y=h};g.loop=h=>{lp.rotation.x=-h}
 g.luik=q=>{lk[0].rotation.z=2.0*cl(q);lk[1].rotation.z=-2.0*cl(q)}
 g.schot=t=>{let q=t<0?0:t<.05?t/.05:max(0,1-(t-.05)/.5);bu.position.z=.5-.62*s(q);vuur.toon(t/.09,.37);rook.toon(damp(t,3,26,{maat:1.5,duur:1.9,ver:3.2}))}
 g.wielen=RW;g.plek={commandant:punt(kp,-.72,.62,-.45),monding:top};g.luik(luik?1:0);g.schot(-1);return g}
// kleine vormen samenvoegen tot een schakel (alleen verschuiven)
function voegGeo(L){let g0=new T.Group;for(let q of L){let [a,x,y,z]=Array.isArray(q)?q:[q,0,0,0];g0.add(new T.Mesh(a,VG)).children.at(-1).position.set(x,y,z)}g0.children.forEach(c=>c.userData.o=0);plak(g0);return g0.children[0].geometry}
const VG=new T.MeshBasicMaterial

// ================= 2. Tank WO1 (Mark IV) =================
export function tankWO1(parent,{kleur:k=0x7c7050,balk=true}={}){lijn(.034)
 let g=new T.Group;parent.add(g);let P=verf(k,{modder:3.4,stofK:.45}),S=staal(0x3f424a,.5),SL=staal(0x5a5048,.6),nag=[]
 let om=rond([[-4.6,.17,2.2],[2.6,.17,3.4],[8.25,2.95,1.1],[8.35,4.15,.75],[6.7,4.98,1.0],[.2,4.86,2.5],[-7.9,2.95,1.0],[-8.35,1.75,.8]],1,9),kl=(e)=>{let c=om.length;return om.map((p,i)=>{let a=om[(i+c-1)%c],b=om[(i+1)%c],x=b[0]-a[0],y=b[1]-a[1],l=hypot(x,y)||1;return [p[0]-y/l*e,p[1]+x/l*e]})}
 // om loopt tegen de klok in: onderkant naar voren; de rupsband wil hem andersom
 let SETS=[],W=[]
 spiegel(j=>{let x=j*2.55
  m(g,plaat(kl(.12),1.02,{as:'x',b:.06}),P,x);let rail=kl(.02);m(g,plaat(kl(.03),1.2,{as:'x',b:.03,gaten:[kl(.42)]}),P,x)
  for(let i=0;i<9;i++){let z=-5.6+i*1.42,y0=z<-3?1.0+(-3-z)*.32:z>3.4?.95+(z-3.4)*.55:.75,y1=z<0?4.3+z*.23:4.4;if(z<7.4){nag.push(...Array.from({length:8},(_,q)=>[j*3.09,mix(y0,y1,q/7),z-.09]),...Array.from({length:8},(_,q)=>[j*3.09,mix(y0,y1,q/7),z+.13]));m(g,rbox(.03,y1-y0,.05,.01,1),P,j*3.08,(y0+y1)/2,z+.02,0,0,0,.012)}}
  // tandwiel achter, spanwiel voor
  for(let [z,y,r] of [[-7.35,2.2,.62],[7.3,3.72,.62]]){let w=deel(g,x+j*.06,y,z);m(w,cil(r,1.22,'x',{seg:30}),SL);m(w,cil(.2,1.36,'x'),S);for(let i=0;i<6;i++){let a=i/6*TAU;for(let q of [-1,1])m(w,cil(.1,.04,'x',{seg:10}),donker,q*.61,.4*sin(a),.4*cos(a),0,0,0,0)}w.r=r+.15;W.push(w)}
  let geo=voegGeo([rbox(1.24,.09,.41,.03,1),[rbox(1.24,.13,.08,.025,1),0,.06,-.15],[rbox(.2,.12,.3,.02,1),.35,-.07,0],[rbox(.2,.12,.3,.02,1),-.35,-.07,0]])
  SETS.push(rups(g,kl(-.09).slice().reverse(),x,geo,new T.MeshStandardMaterial({color:0x5d534a,metalness:.4,roughness:.68,envMapIntensity:1.6}),.43,.02))})
 // romp tussen de rupsen
 m(g,plaat(rond([[-7.2,1.7],[-4.4,.75],[3.2,.75],[6.4,2.35],[6.9,3.4],[5.9,4.55],[-1.0,4.62],[-6.9,3.1]],.25),4.05,{as:'x',b:.06}),P)
 // voorste cabine met kijkluiken
 let cb=vak(g,0,0,0);m(cb,plaat(rond([[3.6,4.4],[3.75,5.55],[5.65,5.6],[6.35,4.55],[6.75,3.6],[5.8,3.5]],.12),3.3,{as:'x',b:.06}),P);let lu=spiegelDelen(j=>{let d=deel(cb,j*.78,5.42,5.86);m(d,rbox(.98,.62,.1,.05),P,0,-.3,.0);m(d,cil(.05,1.0,'x'),S,0,0,0);m(d,rbox(.5,.06,.03,.01),donker,0,-.26,.06,0,0,0,0);d.rotation.x=-.56;return d});m(cb,rbox(.9,.5,.04,.01),donker,-.78,5.17,5.92,-.56,0,0,0);m(cb,rbox(.9,.5,.04,.01),donker,.78,5.17,5.92,-.56,0,0,0)
 for(let x of [-1.5,1.5])for(let i=0;i<6;i++)nag.push([x,5.55-i*.2,5.72+i*.135]);for(let i=0;i<9;i++)nag.push([-1.5+i*.375,5.63,5.5],[-1.5+i*.375,5.62,3.9],[-1.8+i*.45,2.75,6.72])
 {let b=vak(cb,0,4.15,6.55);m(b,bol(.34),P);m(b,cil(.13,1.0,'z'),S,0,0,.6);m(b,cil(.05,.3,'z'),S,0,0,1.15)}
 // dakluik, uitlaat, achterste kap
 m(g,ring(.8,.16,.3,'y',30),P,0,4.72,.9);m(g,cil(.66,.04,'y'),donker,0,4.8,.9,0,0,0,0);let lk=deel(g,0,4.9,.12);m(lk,cil(.74,.1,'y',{seg:30}),P,0,0,.78);m(lk,cil(.05,.9,'x'),S)
 m(g,cil(.3,2.6,'z',{b:.12}),SL,.95,4.72,-2.4,.23);m(g,buis([[.95,4.98,-1.1],[.95,5.15,-.7],[.95,4.8,-.45]],.12),SL);m(g,buis([[.95,4.35,-3.6],[.95,3.9,-4.9],[.95,3.2,-6.6]],.1),SL)
 m(g,rbox(1.5,.35,1.1,.08),P,-.7,4.35,-2.4,.23);m(g,plaat([[-7.1,1.6],[-8.0,2.0],[-8.0,2.9],[-6.6,3.35]],3.2,{as:'x',b:.06}),P)
 // rails met bevrijdingsbalk
 let bk=deel(g,0,0,0);if(balk){spiegel(j=>{m(g,buis([[j*2.55,3.55,-7.0],[j*2.55,5.75,-1],[j*2.55,6.05,4.6],[j*2.55,5.0,7.2]],.07,{seg:6}),S);for(let [z,a,b] of [[-4.2,4.0,4.75],[-.6,4.9,5.8],[3.2,5.0,6.02]])m(g,staaf([j*2.55,a,z],[j*2.55,b,z],.05),S)});m(bk,rbox(6.7,.52,.62,.08),hout(0x7a5636,'x',.6));for(let x of [-2.55,2.55])m(bk,rbox(.2,.6,.7,.03),S,x);bk.position.set(0,5.95,-.6);bk.rotation.x=-.28}
 // erkers met 6-ponder
 let KN=[]
 spiegel(j=>{let q=vak(g,j*3.05,0,0);m(q,plaat([[0,-1.9],[j*1.2,-1.0],[j*1.35,.7],[j*.95,1.55],[0,2.15]],2.25,{as:'y',b:.06,}),P,0,2.55,1.0);m(q,plaat([[0,-1.6],[j*.9,-.8],[j*1.05,.7],[0,1.8]],.5,{as:'y',b:.05}),P,0,1.28,1.0)
  for(let i=0;i<7;i++){nag.push([j*(3.05+1.27+.02*i),3.55-0*i,.15+i*.23]);nag.push([j*(3.05+1.27+.02*i),1.6,.15+i*.23])}for(let i=0;i<6;i++)nag.push([j*4.42,1.6+i*.38,1.62]);m(q,rbox(.06,1.35,.75,.03),P,j*1.31,2.6,-.12,0,j*.09);m(q,rbox(.05,.08,.3,.02),donker,j*1.35,2.95,-.12,0,j*.09,0,0)
  let kn=deel(q,j*.72,2.62,2.55);m(kn,cil(.72,1.75,'y',{seg:30,b:.08}),P);let lp=deel(kn,0,0,.35);m(lp,rbox(.62,.7,.62,.12),P,0,0,.25);let bu=deel(lp,0,.04,.5);m(bu,draai([[0,0],[.26,0],[.26,.5],[.19,.6],[.17,1.9],[.13,2.0],[.12,2.95],[.15,3.0],[.15,3.15],[.08,3.15],[.08,2.9],[0,2.9]],24,'z'),S);kn.lp=lp;kn.bu=bu;kn.top=punt(bu,0,0,3.2);kn.vuur=mond(kn.top,1.15);kn.rook=wolk(kn.top,18);KN.push(kn)})
 klink(g,P,nag,.055);spiegel(j=>m(g,torus(.24,.07,'x'),S,j*1.2,2.3,6.9))
 plak(g);lijn(.03)
 g.rij=q=>{SETS.forEach(r=>r.set(q));W.forEach(w=>w.rotation.x=q/w.r)}
 g.kanon=(kant,h,v=0)=>{let n=KN[kant];n.rotation.y=h;n.lp.rotation.x=-v} // kant 0 = -X, 1 = +X
 g.schot=(kant,t)=>{let n=KN[kant],q=t<0?0:t<.05?t/.05:max(0,1-(t-.05)/.4);n.bu.position.z=.5-.45*s(q);n.vuur.toon(t/.08,.2+kant*.4);n.rook.toon(damp(t,7+kant,18,{maat:1.1,duur:1.6}))}
 g.kijkluik=q=>lu.forEach(d=>d.rotation.x=-.56-1.5*cl(q));g.luik=q=>{lk.rotation.x=-1.9*cl(q)};g.balk=bk
 g.plek={commandant:punt(g,0,3.92,.9)};g.schot(0,-1);g.schot(1,-1);return g}
function spiegelDelen(f){return [f(-1),f(1)]}

// ================= propeller (gedeeld) =================
const blad=(R,w)=>huid([[.12,.5,.16,1.05],[.28,.8,.12,.8],[.5,1,.09,.55],[.75,.92,.06,.38],[.93,.66,.04,.3],[1,.3,.02,.28]].map(([u,b,d,t])=>Array.from({length:12},(_,i)=>{let a=i/12*TAU,x=cos(a)*w*b/2,z=sin(a)*d*w*.8;return V(x*cos(t)-z*sin(t),u*R,x*sin(t)+z*cos(t))})))
function schroef(p,x,y,z,R,n,w,{punt:pt=0xe9b93a,bladM,naaf}){let g=deel(p,x,y,z),bl=deel(g);for(let i=0;i<n;i++){let q=vak(bl,0,0,0,0,0,i/n*TAU);m(q,blad(R,w),bladM)}naaf(g)
 let sch=los(new T.Mesh(new T.CircleGeometry(R,64),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{o:{value:0},h:{value:0},c:{value:new T.Color(pt)}},vertexShader:'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 v;uniform float o,h;uniform vec3 c;void main(){float r=length(v)*2.,a=atan(v.y,v.x)-h;float k=.5+.5*cos(a*${n}.);float d=(.10+.30*pow(k,3.))*smoothstep(.1,.25,r)*smoothstep(1.,.97,r);float t=smoothstep(.93,.945,r);gl_FragColor=vec4(mix(vec3(.05,.05,.06),c*.7,t),d*o*(1.+t*.8));}`})));sch.renderOrder=4;sch.visible=false;g.add(sch)
 // hoek in radialen; waas 0 = losse bladen, 1 = draaiende schijf
 g.zet=(hoek,waas=0)=>{g.rotation.z=-hoek;bl.visible=waas<.6;sch.visible=waas>.15;sch.rotation.z=hoek;let u=sch.material.uniforms;u.o.value=cl(waas*1.3);u.h.value=-hoek*.31}
 g.top=g;return g}
// ================= 3. Jachtvliegtuig WO2 (P-51D) =================
export function jager(parent,{kleur:k=0x9aa3ac,neus=0xd9a02e,staart=0xc0392b,ster=true,strepen=true}={}){lijn(.034)
 let g=new T.Group;parent.add(g);let r=deel(g),D=strepen?[['z',-7.0,-6.55,0xf2eee2],['z',-6.55,-6.1,0x1f1d24],['z',-6.1,-5.65,0xf2eee2],['z',-5.65,-5.2,0x1f1d24],['z',-5.2,-4.75,0xf2eee2]]:[],P=verf(k,{stofK:0,glans:.5,metaal:.22,naad:[['z',1.45],['y',1.1,.014]],banden:D,sterren:ster?[{as:'x',u:-8.0,v:.25,r:.62,cirkel:1,kleur:0xf3efe2}]:[]}),
  VL=verf(k,{stofK:0,glans:.62,metaal:.12,naad:[['x',1.5]],banden:strepen?[['x',4.9,5.3,0xf2eee2],['x',5.3,5.7,0x1f1d24],['x',5.7,6.1,0xf2eee2],['x',-5.3,-4.9,0xf2eee2],['x',-5.7,-5.3,0x1f1d24],['x',-6.1,-5.7,0xf2eee2]]:[],sterren:ster?[{as:'y',u:8.0,v:.1,r:.95,cirkel:1},{as:'y',u:-8.0,v:.1,r:.95,cirkel:1}]:[]}),ST=verf(staart,{stofK:0,glans:.5}),N=verf(neus,{stofK:0,glans:.45}),OL=verf(0x4d5535,{stofK:0}),S=staal(0x33343c,.45),rub=rubber()
 // romp, bovenkant open bij de cockpit
 let SR=[[6.6,0,.98,.98,1.0],[5.2,0,1.12,1.12,1.3],[3.0,0,1.24,1.22,1.6],[.8,0,1.34,1.2,1.85],[-1.6,0,1.36,1.15,1.95],[-4.2,.05,1.2,1.12,1.6,2],[-7.2,.15,.86,.95,.95],[-10.2,.3,.46,.7,.45],[-12.6,.45,.1,.35,.1]],R=romp(SR,{per:8,n:40}),open=(i,j)=>{let a=R[i]?.[j];return a&&a.z<.6&&a.z>-3.3&&(j<7||j>=33)}
 m(r,huid(R,{kies:(i,j)=>!(i>=0&&i<R.length-1&&open(i,j))}),P)
 m(r,plaat([[-3.3,-.4],[.6,-.4],[.6,.55],[-3.3,.55]],1.5,{as:'x'}),donker,0,-.95,0,0,0,0,0);m(r,rbox(1.9,1.0,.12,.05),S,0,.55,.62);for(let x of [-.5,0,.5])m(r,cil(.16,.05,'z'),messing(),x,.65,.54,0,0,0,.01)
 m(r,rbox(1.0,1.5,.16,.08),hout(0x5a3a2a),0,.7,-3.05,-.1)
 m(r,plaat([[.62,.98],[5.8,.86],[5.8,.98],[3,1.235],[.6,1.23]],1.0,{as:'x',b:.05}),OL,0,.02,0,0,0,0,0)
 // kap: ruit voor en druppelkap die naar achteren schuift
 let gl=glas(0xcfe8f0,.17),fr=[];{let a=vak(r);m(a,plaat([[-.95,0],[-.72,1.45],[.72,1.45],[.95,0]].map(([x,y])=>[x,y]),.05,{}),gl,0,1.0,1.05,-.55);for(let q of [-1,1]){m(a,staaf([q*.98,1.0,1.1],[q*.74,2.3,.28],.05),P);m(a,staaf([q*.98,1.0,1.1],[q*1.22,.68,.06],.05),P);m(a,staaf([q*1.22,.68,.06],[q*.74,2.3,.28],.05),P)}m(a,staaf([-.74,2.3,.28],[.74,2.3,.28],.05),P)}
 let kap=deel(r,0,.62,0);{let K=Array.from({length:15},(_,i)=>{let u=i/14,z=mix(.22,-4.9,u),h=2.26*sqrt(max(0,1-((u-.3)/(u<.3?.62:.71))**2))+.02,w=1.24*sqrt(max(.02,1-((u-.28)/(u<.28?.75:.74))**2))+.03;return Array.from({length:28},(_,j)=>{let a=j/27*PI-PI/2;return V(w*sin(a)*(1+.10*cos(a)),max(0,h*cos(a)**.85||0),z)})});let hk=huid(K.map(q=>[...q,...q.slice(1,-1).reverse().map(p=>V(p.x*.98,0,p.z))]),{deksel:false,kies:(i,j)=>j<27});m(kap,hk,gl)
  for(let q of [0]){m(kap,buis(K[q].filter((_,i)=>i%3==0).map(p=>[p.x,p.y,p.z]),.05,{n:40}),P)}for(let j of [0,27])m(kap,buis(K.map(q=>[q[j].x,q[j].y+.02,q[j].z]),.05,{n:30}),P)}
 // vleugels, staart
 spiegel(j=>{m(r,huid(vleugel([[1.0,3.3,-3.1,-1.15,.85],[2.6,2.55,-3.0,-1.02,.78],[6,1.85,-2.5,-.72,.58],[11.2,.75,-1.75,-.27,.32],[11.9,.45,-1.6,-.2,.22],[12.1,.0,-1.3,-.18,.06]].map(q=>[j*q[0],...q.slice(1)]))),VL)
  m(r,huid(vleugel([[.2,-9.0,-11.6,.55,.3],[3.8,-9.55,-11.35,.55,.2],[4.3,-9.9,-11.2,.55,.08]].map(q=>[j*q[0],...q.slice(1)]))),verf(k,{stofK:0,glans:.62,metaal:.12}))
  for(let i=0;i<3;i++)m(r,cil(.075,.7,'z'),S,j*(4.4+i*.42),-.87+i*.04,2.35-i*.09)
  for(let i=0;i<6;i++)m(r,buis([[j*1.08,.42,5.35-i*.42],[j*1.3,.45,5.25-i*.42],[j*1.42,.46,5.02-i*.42]],.085,{n:8}),SOOT,0,0,0,0,0,0,.015)
  m(r,plaat([[j*7.2,-2.0],[j*10.8,-1.55],[j*10.8,-1.52],[j*7.2,-1.96]],.24,{as:'y',b:0}),donker,0,-1.23,0,0,0,j*.0863,0)
  m(r,bol(.1,12,8),lampK(j>0?0xd03a2a:0x2fae5a),j*12.05,-.18,-.4)})
 let staartV=Array.from([[.55,-7.2,-12.3,0,.2],[1.2,-8.6,-12.55,0,.32],[2.2,-9.55,-12.65,0,.3],[3.9,-10.5,-12.6,0,.24],[4.4,-10.9,-12.4,0,.1]]);m(r,huid(vleugel(staartV,'y')),P);m(r,huid(vleugel([[.7,-11.7,-12.95,0,.2],[2.2,-11.9,-13.2,0,.2],[3.9,-11.95,-12.95,0,.16],[4.45,-11.95,-12.55,0,.08]],'y')),ST)
 // luchtinlaat onder de buik
 m(r,huid(romp([[-.6,-2.0,.68,.42,.5,3],[-1.5,-2.05,.78,.5,.62,2.8],[-3.2,-1.95,.8,.6,.55,2.5],[-5.0,-1.6,.62,.5,.4,2.2],[-6.6,-1.1,.3,.3,.2]],{per:5,n:28})),P);m(r,rbox(1.1,.64,.05,.02),donker,0,-2.05,-.57,0,0,0,0);m(r,huid(romp([[6.4,-1.12,.42,.2,.24],[5.4,-1.25,.5,.2,.3],[3.8,-1.45,.4,.2,.2]],{n:20})),P);m(r,cil(.26,.04,'z'),donker,0,-1.14,6.41,0,0,0,0)
 let pr=schroef(r,0,0,6.9,3.6,4,.95,{bladM:verf(0x26262c,{stofK:0}),naaf:q=>m(q,draai([[0,-.35],[.98,-.35],[.99,-.1],[.9,.5],[.68,1.05],[.36,1.45],[0,1.6]],32,'z'),N)})
 // landingsgestel klapt naar binnen
 let po=[-1,1].map(j=>{let d=deel(r,j*3.75,-1.0,1.35);m(d,cil(.14,1.7,'y'),S,0,-.75,0);m(d,cil(.09,1.3,'y'),staal(0xb9bdc4,.25),0,-1.7,0);m(d,rbox(.1,2.1,.95,.04),P,j*.36,-1.15,0);m(d,cil(.07,.5,'x'),S,-j*.12,-2.55,0);let w=deel(d,-j*.12,-2.55,0);band(w,.78,.42,{nop:0,verfM:P,rub,velg:.5});d.w=w;return d})
 let sw=deel(r,0,-.35,-9.2);m(sw,cil(.07,1.0,'y'),S,0,-.4,0);{let w=deel(sw,0,-1.0,-.1);band(w,.34,.2,{nop:0,verfM:P,rub,velg:.5});spiegel(q=>m(sw,rbox(.04,.5,.1,.015),S,q*.15,-.85,-.05))}
 let vuur=[-1,1].flatMap(j=>[0,1,2].map(i=>{let o=mond(punt(r,j*(4.4+i*.42),-.87+i*.04,2.72-i*.09),.55);return o}))
 plak(g);lijn(.03)
 let hoek=atan2(4.33-1.69,1.35+9.3)
 g.propeller=(h,waas=0)=>pr.zet(h,waas);g.motor=t=>pr.zet(t*47,1) // vol toerental
 g.kap=q=>{kap.position.z=-1.9*cl(q)}
 // 1 = op de grond (staart omlaag), 0 = vliegt (recht, wielen in). de onderkant blijft op y=0
 g.gestel=q=>{q=cl(q);let a=-hoek*q;po.forEach((d,i)=>{let j=i?1:-1;d.rotation.z=-j*1.5*(1-q);d.visible=q>.02});sw.visible=q>.02;sw.position.y=-.35+.7*(1-q);staan(r,a,mix(2.55,4.33,q),1.35)}
 g.vuur=t=>vuur.forEach((o,i)=>{let u=t<0?-1:((t*11+i*.37)%1)*2.2;o.toon(u,floor(t*11+i*.37)*.31+i*.17)})
 g.plek={piloot:punt(r,0,-1.07,-1.45),stuur:punt(r,0,.35,-.35)};g.gestel(1);g.propeller(.4);return g}
// kantel r over a rond x en zet het punt (0,-y,z) van r op hoogte 0
const staan=(r,a,y,z)=>{r.rotation.x=a;r.position.y=y*cos(a)+z*sin(a)}
const SOOT=staal(0x4a3d38,.6),lampK=c=>new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.5,roughness:.2})

// ================= 4. Bommenwerper (B-17G) =================
export function bommenwerper(parent,{kleur:k=0x6b7046,buik=0x8b9095,staart=null,ster=true}={}){lijn(.05);staart??=k;
 let g=new T.Group;parent.add(g);let r=deel(g),o={stofK:0,glans:.6},P=verf(k,{...o,naad:[['z',2.6],['y',1.7,.016]],banden:[],sterren:ster?[{as:'x',u:-15.2,v:.35,r:1.05,cirkel:1}]:[]}),VL=verf(k,{...o,naad:[['x',2.4]],sterren:ster?[{as:'y',u:25.5,v:.3,r:1.9,cirkel:1},{as:'y',u:-25.5,v:.3,r:1.9,cirkel:1}]:[]}),PK=verf(k,o),ST=verf(staart,o),S=staal(0x33343c,.45),rub=rubber(),gl=glas(0xcfe8f0,.2),KAP=staal(0x7f7568,.45),BI=verf(0x6f7a48,o),W=verf(0xb9b9b4,o)
 let SR=[[15.0,-.1,1.55,1.5,1.55],[13.2,0,2.1,1.95,2.1],[10.8,0,2.38,2.4,2.45],[8,0,2.48,2.6,2.6],[3,0,2.48,2.62,2.62],[-3.6,0,2.46,2.55,2.6],[-9,.05,2.3,2.35,2.2],[-15,.3,1.75,1.95,1.5],[-22,.7,1.05,1.35,.95],[-28.5,1.05,.6,.85,.55],[-30.6,1.15,.5,.6,.45]],R=romp(SR,{per:9,n:48})
 const luikgat=(i,j)=>{let a=R[i]?.[j];return a&&i<R.length-1&&a.z<2.67&&a.z>-3.2&&j>=19&&j<29},dakgat=(i,j)=>{let a=R[i]?.[j];return a&&i<R.length-1&&a.z<10.3&&a.z>7.0&&(j<7||j>=41)}
 m(r,huid(R,{kies:(i,j)=>!luikgat(i,j)&&!dakgat(i,j)}),P)
 // bommenruim met rekken en zes bommen
 m(r,rbox(3.2,.1,6.1,.03),BI,0,1.7,-.27,0,0,0,0);for(let j of [-1,1]){m(r,rbox(.1,4.0,6.1,.03),BI,j*1.62,-.2,-.27,0,0,0,0);for(let i=0;i<7;i++)m(r,rbox(.14,3.6,.12,.03),BI,j*1.54,-.1,-3.0+i*.92,0,0,0,.02)}for(let z of [2.75,-3.28])m(r,rbox(3.2,3.9,.1,.03),BI,0,-.25,z,0,0,0,0);for(let z of [-1.2,.7])m(r,rbox(.24,3.6,.16,.04),S,0,-.1,z,0,0,0,.02)
 let lu=[-1,1].map(j=>{let hoek=j>0?19:29,e=R.find(q=>q[0].z<2.67),h=e[hoek],d=deel(r,h.x,h.y,0);let geo=huid(R,{kies:(i,q)=>luikgat(i,q)&&(j>0?q<24:q>=24)});geo.translate(-h.x,-h.y,0);let P2=verf(k,o);P2.side=T.DoubleSide;m(d,geo,P2);for(let z of [2.2,-.2,-2.7])m(d,rbox(.08,.1,.4,.02),S,0,0,z,0,0,0,.015);return d})
 let BO=[];for(let i=0;i<6;i++){let j=i%2?1:-1,b=vliegtuigbom(r,{ingebed:true,lijnDikte:.03});b.position.set(j*.74,-1.62+floor(i/2)*1.12,-.55);b.userData.p=b.position.clone();BO.push(b)}lijn(.05)
 // glazen neus met ribben, kinkoepel
 m(r,huid(romp([[14.98,-.1,1.52,1.47,1.52],[16.1,-.12,1.22,1.2,1.22],[16.9,-.14,.62,.62,.62],[17.1,-.15,.08,.08,.08]],{n:32})),gl);for(let i=0;i<8;i++){let a=i/8*TAU;m(r,buis([[1.53*sin(a),-.1+1.5*cos(a),15.0],[1.24*sin(a),-.12+1.22*cos(a),16.1],[.62*sin(a),-.14+.62*cos(a),16.88]],.045),PK,0,0,0,0,0,0,.02)}m(r,ring(1.6,.14,.16,'z',40),PK,0,-.1,15.0);m(r,ring(1.27,.08,.08,'z',40),PK,0,-.12,16.1,0,0,0,.02);m(r,cil(.4,.05,'z'),PK,0,-.15,17.0);m(r,plaat(cirkel(1.4,24),.05),donker,0,-.1,14.5,0,0,0,0)
 let kin=deel(r,0,-2.05,14.1);m(kin,bol(.95,24,16).scale(1.05,.62,1.15),PK);spiegel(j=>m(kin,staaf([j*.4,-.05,.6],[j*.4,-.1,2.5],.075,.1),S));
 spiegel(j=>{for(let z of [13.1,12.1])m(r,rbox(.06,.8,.62,.05),RUIT,j*2.16-(z>13?j*.05:-j*.1),.35,z,0,j*.12,0,.02);m(r,rbox(.3,.4,.5,.1),PK,j*2.2,-.6,12.9);m(r,staaf([j*2.3,-.6,13],[j*2.75,-.65,14.8],.07,.08),S)
  // zijschutters
  m(r,rbox(.1,1.3,1.9,.05),donker,j*2.12,.55,-10.6,0,-j*.06,0,.03);m(r,staaf([j*2.0,.4,-10.3],[j*3.5,.55,-8.9],.075,.1),S)})
 // cockpit: open dak met glaskap, twee stoelen
 m(r,rbox(4.3,.2,3.6,.05),BI,0,.55,8.6,0,0,0,0);m(r,rbox(3.5,1.1,.16,.05),S,0,1.75,10.2);for(let i=0;i<7;i++)m(r,cil(.19,.05,'z'),messing(),-1.2+i*.4,1.85+.2*(i%2),10.1,0,0,0,.015);for(let j of [-1,1])m(r,rbox(1.3,1.9,.25,.1),hout(0x5a3a2a),j*1.13,1.7,6.95);m(r,rbox(4.6,2.6,.12,.04),BI,0,1.9,6.7,0,0,0,0)
 let top=3.3,vb=[[2.42,1.35],[2.36,2.6],[2.2,4.35],[1.7,4.82]],post=(a,b,q=.075)=>m(r,staaf(a,b,q),PK,0,0,0,0,0,0,.03);
 m(r,huid(romp([[8.6,4.5,2.2,.42,.12,3],[7,4.5,2.25,.45,.12,3],[6.4,4.2,2.15,.45,.6,3],[5.85,3.1,1.95,.5,.9,2.6],[5.6,2.6,1.6,.2,.6,2.4]],{n:36})),PK)
 spiegel(j=>{post([j*2.38,2.0,10.6],[j*2.05,4.5,8.9]);post([j*2.42,2.0,8.75],[j*2.2,4.45,8.65]);post([j*2.42,1.9,7.0],[j*2.2,4.4,7.0]);post([j*2.38,2.0,10.6],[j*2.44,2.0,7],.07);m(r,plaat([[-10.6,2.0],[-8.9,4.5],[-7.0,4.45],[-7.0,1.95]].map(([a,b])=>[-a,b]),.04,{as:'x',b:0}),gl,j*2.28,0,0,0,0,j*.075,0)
  m(r,huid([0,1].map(i=>[[j*2.3,1.2],[j*2.44,2.0],[j*2.38,2.0],[j*2.2,1.2]].map(([x,y])=>V(x,y,i?6.7:10.7)))),PK)})
 post([0,2.55,11.0],[0,4.55,8.95]);post([-2.38,2.0,10.6],[0,2.55,11.0]);post([2.38,2.0,10.6],[0,2.55,11.0]);post([-2.05,4.5,8.9],[2.05,4.5,8.9]);for(let j of [-1,1])m(r,VLAK([[0,2.55,11],[j*2.38,2,10.6],[j*2.05,4.5,8.9],[0,4.55,8.95]]),gl,0,0,0,0,0,0,0);m(r,huid(Array.from({length:25},(_,i)=>{let u=i/12-1,a=Math.abs(u),x=2.42*u,y=2.6-.57*a,z=11.04-.42*a;return[V(x,y,z),V(2.12*sin(1.2*u),1.8*cos(1.2*u)-.12,11.95-1.1*a*a),V(2.0*u,y-1.2,10.9-.5*a),V(x*.97,y-.04,z-.14)]})),PK)
 // rug- en buikkoepel, staartschutter
 let koepel=(y,z,sg)=>{let q=deel(r,0,y,z);m(q,ring(1.3,.3,.3,'y',36),PK,0,0,0);m(q,bol(1.12,28,18).scale(1,sg>0?.95:1,1),sg>0?gl:PK,0,sg*.15,0);if(sg>0){for(let i=0;i<4;i++)m(q,torus(1.12,.04,'z',8,24,PI),PK,0,.15,0,0,i*PI/4,0,.02);m(q,rbox(1.2,.6,1.0,.1),S,0,.2,0)}else{m(q,cil(.5,.1,'z'),RUIT,0,-.35,1.02,.25);m(q,torus(1.12,.03,'x',8,40),S,0,-.15,0,0,0,0,.015)}let w=deel(q,0,sg*.45,.5);spiegel(j=>m(w,staaf([j*.45,0,0],[j*.45,0,2.6],.085,.1),S));q.w=w;return q}
 let rug=koepel(2.75,4.1,1),bui=koepel(-2.55,-6.2,-1);m(r,huid(romp([[-30.2,1.25,.78,.95,.6,2.5],[-31.4,1.25,.74,.9,.55,2.5],[-32.3,1.1,.45,.4,.4]],{n:28})),PK);spiegel(j=>{m(r,rbox(.06,.55,.7,.04),RUIT,j*.77,1.75,-30.9);m(r,staaf([j*.22,1.05,-32],[j*.22,1.0,-33.8],.07,.09),S)})
 // vleugels, motoren
 spiegel(j=>{m(r,huid(vleugel([[1.9,6.9,-5.6,-1.2,2.0],[5,6.3,-5.4,-.95,1.85],[16,4.1,-4.35,-.05,1.35],[30,1.45,-2.95,1.05,.7],[32.4,.75,-2.7,1.23,.48],[33.5,-.1,-2.2,1.32,.22],[33.9,-1.0,-1.5,1.34,.05]].map(q=>[j*q[0],...q.slice(1)]))),VL)
  m(r,huid(vleugel(glijd([[.4,-23.2,-29.3,1.2,.7],[9,-24.6,-28.8,1.3,.5],[12.4,-25.3,-28.55,1.35,.34],[13.6,-26.1,-28.2,1.36,.18],[14,-27.0,-27.5,1.36,.04]]).map(q=>[j*q[0],...q.slice(1)]))),PK);m(r,rbox(9,.12,.06,.02),donker,j*24,.68,-2.05,0,-j*.09,j*.083,0);m(r,bol(.16,12,8),lampK(j>0?0xd03a2a:0x2fae5a),j*33.4,1.35,-.4)})
 let V0=[[1.2,-15.5,-28,0,.25],[2.4,-18.8,-29.2,0,.5],[3.8,-22.0,-29.7,0,.62],[6,-23.9,-29.9,0,.6],[9.2,-25.3,-29.8,0,.5],[10.6,-26.3,-29.4,0,.3],[11.0,-27.2,-28.8,0,.08]];m(r,huid(vleugel(glijd(V0),'y')),ST);m(r,rbox(.06,7.2,.06,.02),donker,.0,6.0,-28.2,0,0,0,0)
 let PR=[-18,-9,9,18].map((x,i)=>{let y=-.95+(abs(x)-5)*.082,z=abs(x)>10?3.7:5.3,q=vak(r,x,y+.1,0);m(q,huid(romp([[z+2.2,0,1.42,1.42,1.42],[z+1.2,0,1.6,1.6,1.6],[z-.6,0,1.5,1.5,1.5],[z-3.5,.1,1.35,1.2,1.3],[z-7,.15,.8,.6,.6]],{n:36})),PK)
  m(q,ring(1.5,.3,.5,'z',40),KAP,0,0,z+2.35);m(q,cil(1.25,.1,'z'),donker,0,0,z+2.1,0,0,0,0);for(let c=0;c<9;c++){let a=c/9*TAU;m(q,cil(.23,.85,'y'),S,sin(a)*.72,cos(a)*.72,z+2.28,0,0,-a,.02);for(let h=0;h<4;h++)m(q,ring(.29,.08,.05,'y',16),KAP,sin(a)*(.5+h*.16),cos(a)*(.5+h*.16),z+2.28,0,0,-a,0)}m(q,cil(.42,.5,'z',{b:.12}),PK,0,0,z+2.55);m(q,rbox(.7,.35,1.4,.1),SOOT,0,-1.55,z-1.6);m(q,cil(.16,1.2,'z'),SOOT,(x>0?-1:1)*1.42,-.5,z-.8)
  return schroef(r,x,y+.1,z+3.0,3.6,3,1.0,{bladM:verf(0x26262c,o),naaf:n=>m(n,draai([[0,-.3],[.34,-.3],[.4,0],[.3,.45],[0,.6]],24,'z'),S)})})
 // landingsgestel
 let gst=[-1,1].map(j=>{let d=deel(r,j*9,-1.2,5.2);m(d,cil(.24,2.6,'y'),S,j*.75,-1.3,0);m(d,cil(.17,2.4,'y'),staal(0xb9bdc4,.25),j*.75,-3.0,0);m(d,staaf([j*.75,-2.6,0],[j*.6,.2,-2.6],.12),S);m(d,cil(.14,1.1,'x'),S,j*.3,-4.15,0);let w=deel(d,0,-4.15,0);band(w,1.55,.95,{nop:0,verfM:PK,rub,velg:.5,bouten:8});d.w=w;return d})
 let sw=deel(r,0,-.3,-23);m(sw,cil(.13,1.6,'y'),S,0,-.5,0);{let w=deel(sw,0,-1.35,-.15);band(w,.62,.4,{nop:0,verfM:PK,rub,velg:.5})}
 plak(g);lijn(.03)
 let H=6.9,hoek=atan2(H-2.27,5.2+23.15)
 g.propellers=(h,waas=0)=>PR.forEach((p,i)=>p.zet(h+i*.7,waas));g.motor=t=>PR.forEach((p,i)=>p.zet(t*41+i,1))
 g.luiken=q=>{lu[0].rotation.z=1.0*0-1.75*cl(q);lu[1].rotation.z=1.75*cl(q)}
 g.gestel=q=>{q=cl(q);gst.forEach(d=>{d.rotation.x=1.45*(1-q);d.visible=q>.03});sw.visible=q>.03;staan(r,-hoek*q,mix(3.9,H,q),5.2)}
 g.rug=(h,v=0)=>{rug.rotation.y=h;rug.w.rotation.x=-v};g.buik=(h,v=0)=>{bui.rotation.y=h;bui.w.rotation.x=v}
 // t = seconden sinds de eerste bom loslaat; onderste eerst, tussenpoos in s
 g.bommen=(t,tussen=.22)=>BO.forEach((b,i)=>{let u=max(0,t-i*tussen);b.position.copy(b.userData.p);b.position.y-=G*u*u/2;b.position.z-=.9*u*u;b.rotation.x=min(1.2,.32*u*u);b.visible=b.position.y>-400;b.vaan(u*12)})
 g.bom=BO;g.plek={piloot:punt(r,1.05,.42,8.05),copiloot:punt(r,-1.05,.42,8.05)};g.luiken(0);g.rug(0,.5);g.gestel(1);g.propellers(.3);return g}
const RUIT=new T.MeshStandardMaterial({color:0x2c4450,roughness:.1,envMapIntensity:3.5})
const VLAK=P=>{let q=P.map(p=>V(...p)),g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute([0,1,2,0,2,3].flatMap(i=>q[i].toArray()),3));g.setIndex([0,1,2,3,4,5]);g.computeVertexNormals();return g}

// ================= 5. Vliegtuigbom en explosie =================
export function vliegtuigbom(parent,{kleur:k=0x5c6438,band:bd=0xe3b23a,ingebed=false,lijnDikte=.022}={}){lijn(lijnDikte)
 let g=new T.Group;parent.add(g);let b=deel(g),y=ingebed?0:.5,P=verf(k,{stofK:.12,glans:.5,schaal:1.6,banden:[['z',1.02,1.12,bd],['z',-.82,-.72,bd]]}),S=staal(0x5a5c62,.45)
 b.position.y=y;m(b,draai([[0,1.72],[.13,1.72],[.17,1.62],[.3,1.42],[.4,1.12],[.43,.8],[.43,-.45],[.39,-.85],[.27,-1.25],[.15,-1.5],[0,-1.5]],32,'z'),P)
 let v=deel(b,0,0,1.8);m(v,cil(.075,.2,'z'),S,0,0,-.02);for(let i=0;i<4;i++){let q=vak(v,0,0,.06,0,0,i*PI/2);m(q,rbox(.07,.16,.02,.008,1),S,0,.11,0,0,.6,0,.01)}
 // doosstaart
 for(let i=0;i<4;i++){let q=vak(b,0,0,0,0,0,i*PI/2+PI/4);m(q,plaat([[-1.0,.3],[-1.55,.5],[-2.02,.5],[-2.02,.05],[-1.45,.1]],.035,{as:'x',b:.008}),P,0,0,0,0,0,0,.015)}for(let i=0;i<4;i++){let q=vak(b,0,0,0,0,0,i*PI/2);m(q,rbox(.74,.035,.42,.01,1),P,0,.355,-1.8,0,0,0,.015)}
 for(let z of [-.32,.55])m(b,torus(.085,.028,'x'),S,0,.45,z,0,0,0,.012);m(b,ring(.437,.03,.05,'z',32),S,0,0,1.3-.2,0,0,0,.0);plak(g);lijn(.03)
 g.vaan=h=>{v.rotation.z=h};g.romp=b;g.lengte=3.9
 // val van hoogte h: t in s. geeft true zodra hij de grond raakt
 g.val=(t,{h=30,vz=5,x=0,z=0}={})=>{let T0=sqrt(2*h/G),u=min(max(0,t),T0);g.position.set(x,h-G*u*u/2,z+vz*(u-T0));g.rotation.x=atan2(G*u,max(.5,vz))*.96*s(u/T0*2.2+.12);v.rotation.z=u*30;g.visible=t<T0;return t>=T0};g.valtijd=(h=30)=>sqrt(2*h/G);return g}
// explosie op de grond. toon(t) met t in seconden sinds de klap. maat 1 = een bom van 250 kg: vuurbal van ongeveer 9 breed
export function explosie(parent,{maat=1,aarde=0x6b523a,licht=true,zaad=3}={}){let g=los(new T.Group);parent.add(g);g.scale.setScalar(maat);let W=wolk(g,190,true),r=rng(zaad),Z=Array.from({length:190},()=>Array.from({length:7},r)),A=kleur(aarde),R0=[.10,.09,.09],ST=kleur(0xa8906e)
 let KL=reeks(g,new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({color:aarde,roughness:1,flatShading:true}),46,.06),X=new T.Matrix4,q=new T.Quaternion,e=new T.Euler
 let kr=los(new T.Mesh(new T.CircleGeometry(4.6,48).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{o:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float o;void main(){float r=length(v),a=atan(v.y,v.x);float e=.74+.07*sin(a*5.+1.)+.05*sin(a*9.+2.)+.03*sin(a*17.);gl_FragColor=vec4(.035,.025,.018,(1.-smoothstep(e*.3,e,r))*o);}'})));kr.position.y=.04;kr.renderOrder=2;g.add(kr)
 let fl=los(new T.Mesh(bol(1,24,16),new T.MeshBasicMaterial({color:new T.Color(9,6.4,3.2),transparent:true,depthWrite:false,fog:false})));fl.renderOrder=8;g.add(fl)
 let li=licht?new T.PointLight(0xffa04a,0,60*maat,1.6):null;if(li){li.position.y=3;g.add(li)}
 g.toon=t=>{g.visible=t>=0;if(t<0)return;fl.visible=t<.1;fl.scale.setScalar(.8+34*t);fl.material.opacity=1-t/.1;kr.material.uniforms.o.value=.8*cl(t*8);if(li)li.intensity=t<1.4?900*maat*exp(-t*5.5):0
  let L=[],uit=(k,p)=>1-exp(-k*p)
  for(let i=0;i<190;i++){let [a,b,c,d,h,n,w]=Z[i],an=a*TAU
   if(i<62){ // vuurbal die in zwarte rook verandert
    let u=uit(t,7),el=.15+.85*b,R=3.6*Math.cbrt(c),top=3.1*uit(t,1.1)*(.4+.9*d)+1.5*t*(.3+d*.7),life=t/(3.6+2*h),heat=cl(1.15-t*(1.0+1.25*n));if(life>=1)continue
    L.push({x:cos(an)*R*u*sqrt(1-(el-.3)**2*.6)*(1+.2*t),y:.5+R*el*u*1.15+top,z:sin(an)*R*u*sqrt(1-(el-.3)**2*.6)*(1+.2*t),r:(.7+1.35*u+.75*t**.7)*(.75+.6*n),z0:i*1.7,e:.02+.95*life**1.3,h:heat,a:min(1,t*40)*(1-life)**.6,c:R0.map((q0,j)=>mix(q0,[.28,.26,.25][j],cl(life*1.3))),w:(w-.5)*t*.8})}
   else if(i<112){ // stofring over de grond
    let u=uit(t,2.6),R=(5.5+4.5*b)*u,life=t/(2.6+1.8*c);if(life>=1)continue;L.push({x:cos(an)*R,y:.5+(.5+1.2*d)*u+.25*t,z:sin(an)*R,r:(.6+1.9*u)*(.7+.6*h),z0:i*2.3,e:.12+.85*life,h:0,a:.85*min(1,t*14)*(1-life),c:ST,w:(w-.5)*t})}
   else if(i<172){ // opgeworpen aarde: stralen omhoog
    let k=floor((i-112)/10),q0=Z[k+3],aa=(k+.4*q0[0])/6*TAU,til=.2+.42*q0[1],v0=(30+14*q0[2])*(.35+.65*((i-112)%10+1)/10),y=v0*cos(til)*t*exp(-t*.35)-G*.42*t*t,x=v0*sin(til)*(1-exp(-t*1.4))/1.4,life=t/(1.5+.7*b);if(life>=1||y<-.6)continue
    L.push({x:cos(aa)*x+(a-.5)*.5,y:.3+y,z:sin(aa)*x+(d-.5)*.5,r:(.35+1.15*uit(t,2.4))*(.65+.6*h),z0:i*3.1,e:.16+.8*life,h:cl(.75-t*5)*(1-((i-112)%10)/12),a:min(1,t*30)*(1-life)**.8,c:A.map(q=>q*1.05),w:(w-.5)*2*t})}
   else{let life=t/7;if(life>=1)continue;L.push({x:(a-.5)*2.2+.35*t*(b-.2),y:1+(2.4*c+1.1)*t,z:(d-.5)*2,r:.8+1.0*t**.7,z0:i,e:.25+.7*life,h:0,a:.75*cl(t*1.2-.4)*(1-life),c:[.2,.18,.18],w:(w-.5)*t*.5})}}
  W.toon(L);let n=0;for(let i=0;i<46;i++){let [a,b,c,d,h,o,w]=Z[i+60],an=a*TAU,v0=9+15*b,til=.25+.75*c,vy=v0*cos(til),vr=v0*sin(til)*.75,T0=2*vy/G,u=min(t,T0);if(t>5)continue;let gr=.09+.2*d*d;e.set(u*(4+9*h),u*7*o,u*5*w);q.setFromEuler(e);X.compose(V(cos(an)*vr*u,max(gr*.5,vy*u-G*u*u/2+.2),sin(an)*vr*u),q,V(gr,gr*(.7+.5*o),gr*(.7+.5*w)));KL.zet(n++,X)}KL.klaar(n);KL.L.forEach(o=>o.visible=t>.02)};g.toon(-1);return g}

// ================= 6. Legertruck (GMC CCKW) =================
export function truck(parent,{kleur:k=OLIJF,huif=true,huifKleur=0x8f8558,ster=true}={}){lijn(.032)
 let g=new T.Group;parent.add(g);let P=verf(k,{modder:2.0,sterren:ster?[{as:'x',u:.95,v:2.75,r:.42},{as:'y',u:0,v:4.3,r:.55,cirkel:1}]:[]}),S=staal(0x3b3c42,.5),rub=rubber(),hz=hout(0x7c6a42,'z',.8),dk=doek(huifKleur),gl=glas(0xcfe3e6,.16),WO={verfM:P,rub,nop:20,velg:.52}
 // chassis, bumper met lier, treeplanken, tank
 spiegel(j=>{m(g,rbox(.2,.42,13.2,.05),S,j*.85,1.62,-.7);m(g,rbox(.62,.14,2.6,.04),P,j*2.0,1.55,1.05);m(g,rbox(.5,.32,.12,.04),P,j*.85,1.5,6.9)});m(g,rbox(4.4,.52,.26,.07),P,0,1.55,7.05);m(g,cil(.26,1.3,'x'),S,0,1.72,6.55);m(g,cil(.2,.95,'x'),hout(0x9a7a4a,'x',3),0,1.72,6.55,0,0,0,0);spiegel(j=>m(g,cil(.4,.09,'x'),P,j*.68,1.72,6.55));m(g,cil(.42,1.7,'z',{b:.08}),P,-1.75,1.55,-1.15);m(g,cil(.12,8,'z'),S,0,1.25,.2);for(let z of [4.4,-3.3,-5.7]){m(g,cil(.17,3.4,'x'),S,0,1,z);m(g,bol(.42,20,14),S,z>0?-.35:0,1,z);spiegel(j=>m(g,plaat([[-1.05,0],[1.05,0],[.7,-.16],[0,-.28],[-.7,-.16]],.3,{as:'x',b:.03}),S,j*1.05,1.48,z))}
 // motorkap en grille
 m(g,huid(romp([[6.02,2.75,1.12,.62,.95,5],[5.6,2.78,1.18,.78,1.0,4.5],[4,2.85,1.32,.88,1.05,4.2],[2.55,2.95,1.62,.95,1.1,4]],{n:40})),P);m(g,rbox(.06,.05,3.3,.02),S,0,3.72,4.2,.045,0,0,.012)
 m(g,rbox(2.3,1.75,.12,.1),donker,0,2.65,6.02);for(let i=0;i<11;i++)m(g,cil(.045,1.72,'y',{seg:10}),P,-1.0+i*.2,2.65,6.14,0,0,0,.018);for(let y of [1.82,3.48])m(g,rbox(2.35,.14,.2,.05),P,0,y,6.12);for(let y of [2.4,2.95])m(g,rbox(2.2,.07,.08,.02),P,0,y,6.2,0,0,0,.012)
 spiegel(j=>{for(let i=0;i<9;i++)m(g,rbox(.05,.55,.1,.02),donker,j*(1.27+i*.028),2.8,5.2-i*.24,0,-j*.12,.0,.0)
  // spatbord: gebogen plaat over het voorwiel
  let bg=[];for(let i=0;i<=12;i++){let u=i/12;{let a=mix(.02,.86,u)*PI;bg.push([4.4+1.42*cos(a)-(u>.8?(u-.8)*2.4:0),1.28+1.2*sin(a)**.8])}}m(g,plaat([...bg,...bg.slice().reverse().map(([z,y])=>[z,y-.1])],1.12,{as:'x',b:.03}),P,j*1.78);m(g,rbox(.1,.3,.1,.03),P,j*1.75,2.72,5.45);m(g,draai([[0,-.2],[.16,-.18],[.27,.04],[.27,.12],[0,.12]],24,'z'),P,j*1.75,2.98,5.45);m(g,cil(.22,.03,'z'),lamp(),j*1.75,2.98,5.58,0,0,0,0)
  // cabine: deur, stijlen, dak
  m(g,rbox(.14,1.62,2.85,.05),P,j*2.18,2.62,.95);m(g,rbox(.03,.03,2.5,.01),donker,j*2.26,3.2,1.0,0,0,0,0);m(g,rbox(.03,1.3,.03,.01),donker,j*2.26,2.6,2.28,0,0,0,0);m(g,rbox(.03,1.3,.03,.01),donker,j*2.26,2.6,-.26,0,0,0,0);m(g,cil(.035,.3,'z'),S,j*2.3,3.05,.4,0,0,0,.012)
  m(g,staaf([j*2.15,3.4,2.42],[j*2.02,5.32,1.72],.085),P);m(g,rbox(.16,2.1,.3,.05),P,j*2.12,4.4,-.55);m(g,plaat([[-.42,3.4],[2.32,3.4],[1.68,5.25],[-.42,5.25]],.03,{as:'x',b:0}),gl,j*2.1,0,0,0,0,0,0);m(g,staaf([j*2.3,3.6,2.2],[j*2.75,3.7,2.35],.03),S);m(g,cil(.22,.05,'z'),S,j*2.85,3.85,2.35)})
 m(g,rbox(4.4,.2,3.1,.05),S,0,1.92,.9);m(g,rbox(4.35,1.7,.1,.04),P,0,2.75,-.66);m(g,rbox(1.3,1.9,.1,.04),P,-1.5,4.3,-.66);m(g,rbox(1.3,1.9,.1,.04),P,1.5,4.3,-.66);m(g,rbox(1.9,.55,.1,.04),P,0,5.0,-.66);m(g,rbox(1.9,.95,.1,.04),P,0,3.7,-.66)
 m(g,rbox(4.3,.5,.3,.08),P,0,3.2,2.45);for(let x of [.6,1.15,1.7])m(g,cil(.17,.05,'z'),messing(),x,3.28,2.28,0,0,0,.012)
 m(g,VLAK([[-2.12,3.4,2.42],[2.12,3.4,2.42],[2.0,5.3,1.72],[-2.0,5.3,1.72]]),gl,0,0,0,0,0,0,0);m(g,staaf([0,3.4,2.44],[0,5.3,1.74],.05),P);m(g,staaf([-2.1,3.42,2.44],[2.1,3.42,2.44],.07),P);for(let x of [-1,1])m(g,staaf([x*1.2,5.2,1.82],[x*.7,4.3,2.14],.022),S,0,0,0,0,0,0,.01)
 m(g,huid(romp([[1.98,5.3,2.05,.12,.06,4],[1.6,5.34,2.18,.3,.1,4],[.5,5.36,2.22,.42,.1,4],[-.62,5.34,2.18,.32,.1,4],[-.78,5.3,2.1,.1,.06,4]],{n:40})),P)
 m(g,rbox(3.9,.36,1.35,.12),hout(0x5d4a34),0,2.26,.4);m(g,rbox(3.9,1.35,.3,.12),hout(0x5d4a34),0,2.95,-.42)
 m(g,staaf([.86,2.0,2.3],[.86,3.22,1.62],.05),S);let sr=deel(g,.86,3.25,1.6);sr.rotation.x=-.98;{let q=deel(sr);m(q,torus(.52,.045,'y',10,36),donker);for(let i=0;i<3;i++)m(q,staaf([0,0,0],[.5*sin(i*TAU/3),0,.5*cos(i*TAU/3)],.025),S,0,0,0,0,0,0,.01);m(q,cil(.09,.08,'y'),S);sr.r=q}
 // laadbak
 m(g,rbox(4.7,.2,6.5,.05),hz,0,2.42,-4.1);for(let z of [-1.5,-3.2,-4.9,-6.6])m(g,rbox(4.5,.24,.2,.04),S,0,2.2,z);m(g,rbox(4.7,1.0,.14,.05),P,0,3.0,-.9)
 spiegel(j=>{m(g,rbox(.12,.85,6.5,.04),P,j*2.32,2.9,-4.1);for(let i=0;i<7;i++)m(g,rbox(.12,1.5,.14,.03),P,j*2.42,3.05,-1.15-i*.98);for(let y of [3.55,3.85])m(g,rbox(.1,.2,6.4,.03),hz,j*2.36,y,-4.1);m(g,rbox(.62,.1,6.0,.03),hz,j*1.95,3.25,-4.1);m(g,rbox(1.25,.1,3.6,.03),P,j*1.85,2.22,-4.5,0,0,0,.0);m(g,cil(.12,.05,'z'),lampK(0xb02a20),j*1.8,2.0,-7.42);m(g,rbox(.95,.8,.06,.02),rub,j*1.75,1.45,-7.1,-.05)})
 let kl=deel(g,0,2.5,-7.38);m(kl,rbox(4.7,1.05,.14,.05),P,0,.5,0);for(let x of [-1.6,0,1.6])m(kl,rbox(.14,1.05,.08,.02),P,x,.5,-.1);m(kl,rbox(1.4,.1,.05,.02),S,0,.2,-.12,0,0,0,.012)
 let H=deel(g);if(huif){let n=33,bg=(z,zak)=>{let q=[];for(let i=0;i<n;i++){let u=i/(n-1)*2-1,a=abs(u),x,y;if(a>.62){let t=(1-a)/.38;x=sign(u)*2.42;y=mix(3.72,5.55,t)}else{let t=u/.62*PI/2;x=2.42*sin(t)**1*(1);y=5.55+1.05*cos(t)}let i0=zak*(a>.62?.5+.5*sin((1-a)/.38*PI):1);q.push(V(x*(1-.03*i0),y-(a<.62?.13*i0:0),z))}return q},R=[],N=36;for(let i=0;i<=N;i++){let z=mix(-1.0,-7.35,i/N),p=(i/N*5)%1;R.push(bg(z,sin(p*PI)**.7||0))}
  m(H,huid(R.map(q=>[...q,...q.slice().reverse().map(p=>V(p.x*.985,p.y-.04,p.z))]),{deksel:false}),dk);for(let i=0;i<=5;i++){let z=mix(-1.05,-7.3,i/5);m(H,buis(bg(z,0).filter((_,i)=>i%2==0).map(p=>[p.x*1.005,p.y+.015,p.z]),.04,{n:60}),dk,0,0,0,0,0,0,.0)}
  m(H,plaat([[-2.4,3.7],[2.4,3.7],[2.4,5.55],...Array.from({length:13},(_,i)=>{let t=PI/2-i/12*PI;return [2.4*sin(t),5.55+1.02*cos(t)]}),[-2.4,5.55]],.05,{b:.01}),dk,0,0,-1.03)
  spiegel(j=>{let q=[];for(let i=0;i<8;i++)q.push([[j*(2.38-.02*i),3.75],[j*2.38,5.5],[j*1.5,6.3],[j*(1.25-.05*sin(i*2)),5.4],[j*(1.75+.06*sin(i*2.5)),4.4]]);m(H,huid([0,1].map(i=>[[2.4,3.72],[2.4,5.5],[1.7,6.25],[.7,6.5],[1.35,5.6],[1.85,4.9],[1.95,4.2],[1.9,3.72]].map(([x,y],h)=>V(j*x,y,-7.3-i*.09-(h>3?.12*sin(h*2.1):0))))),dk);m(H,ring(.17,.06,.14,'y'),hout(0x5a3a26),j*2.02,4.6,-7.42,0,0,0,.01);for(let i=0;i<7;i++)m(H,staaf([j*2.46,3.85,-1.4-i*.95],[j*2.5,3.35,-1.25-i*.95],.022),hout(0xb09a68),0,0,0,0,0,0,.008)})}
 let ST=[],W=[],stuurW=[];spiegel(j=>{let p=deel(g,j*1.78,1,4.4),w=deel(p);band(w,1,.56,WO);W.push(w);stuurW.push(p);for(let z of [-3.3,-5.7]){let w=deel(g,j*1.72,1,z);for(let q of [-1,1]){let v=vak(w,q*.31);band(v,1,.52,{...WO,nop:18,bouten:q==j?6:0})}W.push(w)}})
 plak(g);lijn(.03);let R0=1.03
 g.rij=q=>W.forEach(w=>w.rotation.x=q/R0);g.stuur=h=>{stuurW.forEach(p=>p.rotation.y=h);sr.r.rotation.y=h*4};g.klep=q=>{kl.rotation.x=-PI*.98*cl(q)*.52};g.huif=H
 // rijden met vering: s = afstand, dan veert de bak licht mee
 g.plek={bestuurder:punt(g,.86,1.84,.72),passagier:punt(g,-.86,1.84,.72),laadbak:punt(g,0,2.52,-4.2),stuurL:punt(sr.r,.48,0,-.12),stuurR:punt(sr.r,-.48,0,-.12)};return g}

// ================= 7. Jeep (Willys MB) =================
export function jeep(parent,{kleur:k=OLIJF,ster=true,mg=false}={}){lijn(.028)
 let g=new T.Group;parent.add(g);let P=verf(k,{modder:1.35,sterren:ster?[{as:'y',u:0,v:1.95,r:.58,cirkel:1}]:[]}),S=staal(0x3b3c42,.5),rub=rubber(),dk=doek(0x8a8156),gl=glas(0xcfe3e6,.15),WO={verfM:P,rub,nop:20,velg:.55,bouten:5}
 spiegel(j=>m(g,rbox(.16,.24,6.6,.04),S,j*.85,.92,-.05));m(g,rbox(3.6,.34,.18,.05),P,0,1.0,3.72);{let q=m(g,cil(.24,1.9,'x',{b:.06}),hout(0xa58752,'x',5),0,1.0,3.8);for(let i=0;i<13;i++)m(g,torus(.235,.035,'x',8,22),hout(0xa58752,'y',5),-.85+i*.142,1.0,3.8,0,0,0,.008)}
 for(let z of [2.2,-2.15]){m(g,cil(.12,3.1,'x'),S,0,.8,z);m(g,bol(.27,18,12),S,z>0?-.4:0,.8,z);spiegel(j=>m(g,plaat([[-.8,0],[.8,0],[.5,-.12],[0,-.2],[-.5,-.12]],.2,{as:'x',b:.02}),S,j*1.0,.98,z))}
 // motorkap, grille met sleuven, koplampen
 m(g,huid(romp([[3.2,1.62,1.42,.58,.52,7],[2.4,1.66,1.5,.64,.55,7],[1.2,1.72,1.66,.68,.6,7],[.72,1.74,1.74,.68,.6,7]],{n:44})),P)
 let rg=[];for(let i=0;i<9;i++){let x=-.56+i*.14;rg.push(rond([[x-.036,1.22],[x+.036,1.22],[x+.036,1.98],[x-.036,1.98]],.034,3))}m(g,plaat(rond([[-1.46,1.0],[1.46,1.0],[1.46,2.0],[1.3,2.22],[-1.3,2.22],[-1.46,2.0]],.12),.12,{gaten:rg,b:.02}),P,0,0,3.27);m(g,rbox(1.5,.95,.04,.01),donker,0,1.6,3.2,0,0,0,0)
 spiegel(j=>{m(g,ring(.29,.06,.12,'z',28),P,j*1.05,1.72,3.33);m(g,bol(.24,20,12).scale(1,1,.4),lamp(),j*1.05,1.72,3.34,0,0,0,0);m(g,cil(.09,.05,'z'),lampK(0xd98a2a),j*1.05,1.26,3.35,0,0,0,.012)
  // vlakke spatborden
  m(g,plaat([[3.15,1.62],[3.15,1.72],[1.1,1.72],[.78,1.05],[.78,.95],[.9,.95],[1.2,1.62]],.78,{as:'x',b:.03,r:.05}),P,j*1.83);m(g,rbox(.06,.2,1.9,.02),P,j*2.19,1.58,2.15)
  // zijkant met instap
  m(g,plaat(rond([[.75,.95],[.75,2.36],[.5,2.38],[.32,1.75],[.1,1.3],[-1.0,1.3],[-1.22,1.6],[-1.3,2.12],[-3.35,2.12],[-3.35,1.25],[-3.05,1.25,.5],[-2.95,1.72,.5],[-1.35,1.72,.5],[-1.22,.95]],.1),.1,{as:'x',b:.025}),P,j*2.2);m(g,rbox(.62,.07,2.1,.03),P,j*1.95,1.72,-2.2);m(g,rbox(.06,.8,2.1,.02),P,j*1.64,1.35,-2.15)
  m(g,buis([[j*2.27,2.0,-1.45],[j*2.35,2.0,-1.6],[j*2.35,2.0,-2.1],[j*2.27,2.0,-2.25]],.03),S,0,0,0,0,0,0,.01);m(g,bol(.09,10,8),lampK(0xb02a20),j*1.9,1.45,-3.42)})
 m(g,rbox(4.4,.1,4.2,.03),S,0,.95,-1.25);m(g,rbox(4.4,1.2,.1,.03),P,0,1.55,-3.36);m(g,rbox(4.35,.55,.12,.04),P,0,2.1,.74);for(let x of [-.4,-.13,.13,.4])m(g,cil(.11,.04,'z'),messing(),x,2.14,.66,0,0,0,.01);m(g,rbox(3.3,.1,1.9,.03),P,0,1.3,-2.35,0,0,0,0)
 // schep en bijl aan de linkerkant
 m(g,cil(.04,2.0,'z'),hout(0x9a7444),2.32,1.18,-.3,0,0,0,.014);m(g,plaat([[-.17,0],[.17,0],[.17,.36],[0,.5],[-.17,.36]],.04,{as:'y',r:.05}),S,2.32,1.18,.65,0,0,PI/2,.014)
 // stoelen, stuur, voorruit
 for(let j of [1,-1]){m(g,rbox(1.35,.26,1.15,.11),dk,j*1.12,1.28,-.72);m(g,rbox(1.35,1.0,.22,.1),dk,j*1.12,1.95,-1.38,-.14);m(g,buis([[j*1.12-.66,1.0,-1.15],[j*1.12-.66,2.2,-1.5],[j*1.12-.45,2.5,-1.55],[j*1.12+.45,2.5,-1.55],[j*1.12+.66,2.2,-1.5],[j*1.12+.66,1.0,-1.15]],.04),P,0,0,0,0,0,0,.015)}m(g,rbox(3.2,.24,.8,.1),dk,0,1.62,-2.75);m(g,rbox(3.2,.7,.2,.09),dk,0,2.05,-3.18)
 m(g,staaf([1.12,1.35,1.0],[1.12,2.22,.12],.045),S);let sr=deel(g,1.12,2.25,.1);sr.rotation.x=-.8;{let q=deel(sr);m(q,torus(.5,.042,'y',10,36),donker);for(let i=0;i<3;i++)m(q,staaf([0,0,0],[.48*sin(i*TAU/3),0,.48*cos(i*TAU/3)],.024),S,0,0,0,0,0,0,.01);m(q,cil(.08,.07,'y'),S);sr.r=q}for(let x of [.12,-.08])m(g,staaf([x,1.0,.2],[x,1.75,.0],.025),S,0,0,0,0,0,0,.01)
 let vr=deel(g,0,2.36,.78);{let H=2.05;m(vr,plaat(rond([[-2.1,0],[2.1,0],[2.0,H],[-2.0,H]],.16),.1,{b:.025,gaten:[-1,1].map(j=>rond([[j*.09,.36],[j*1.96,.36],[j*1.88,H-.12],[j*.09,H-.12]],.1))}),P);m(vr,plaat([[-1.98,.34],[1.98,.34],[1.9,H-.1],[-1.9,H-.1]],.02,{b:0}),gl,0,0,0,0,0,0,0);for(let j of [-1,1]){m(vr,staaf([j*.9,H-.12,.07],[j*1.25,1.1,.07],.018),S,0,0,0,0,0,0,.008);m(vr,rbox(.14,.2,.16,.04),S,j*1.7,.02,0,0,0,0,.012)}vr.rotation.x=-.1}
 // reservewiel en jerrycan achterop
 {let w=vak(g,-.95,1.75,-3.68,0,PI/2,0);band(w,.78,.42,{...WO,nop:18})}{let q=vak(g,1.25,1.72,-3.68);m(q,rbox(.82,1.05,.4,.09),P);m(q,plaat([[-.3,-.36],[.3,.36],[.24,.4],[-.36,-.32]],.44,{b:.02}),P,0,0,0,0,0,0,.01);m(q,plaat([[.3,-.36],[-.3,.36],[-.24,.4],[.36,-.32]],.44,{b:.02}),P,0,0,0,0,0,0,.01);for(let x of [-.16,0,.16])m(q,rbox(.05,.2,.3,.02),P,x,.6,0,0,0,0,.012);m(q,cil(.1,.12,'y'),S,.3,.56,0)}
 m(g,buis([[-2.1,2.05,-3.3],[-2.12,4.6,-3.4],[-2.18,6.6,-3.7]],.02),S,0,0,0,0,0,0,.01)
 let W=[],st=[];for(let j of [-1,1]){let p=deel(g,j*1.78,.8,2.2),w=deel(p);band(w,.79,.46,WO);W.push(w);st.push(p);let a=deel(g,j*1.84,.8,-2.15);band(a,.79,.46,WO);W.push(a)}
 plak(g);lijn(.03);g.rij=q=>W.forEach(w=>w.rotation.x=q/.815);g.stuur=h=>{st.forEach(p=>p.rotation.y=h);sr.r.rotation.y=h*4};g.voorruit=q=>{vr.rotation.x=-.1+1.62*cl(q)} // 1 = platgeklapt op de motorkap
 g.plek={bestuurder:punt(g,1.24,.86,-.86),passagier:punt(g,-1.24,.86,-.86),stuurL:punt(sr.r,.46,0,-.12),stuurR:punt(sr.r,-.46,0,-.12)};return g}

// ================= 8. Sniper met richtkijker (Springfield M1903A4) =================
export function sniper(parent,{kleur:k=0x7c4826,riem=true}={}){lijn(.014)
 let g=new T.Group;parent.add(g);let r=deel(g),H=hout(k,'z',2.2),S=staal(0x3a3c44,.38),Z=staal(0x24252b,.35)
 // kolf uit één stuk: doorsneden langs z
 let D=[[-1.02,-.17,.062,.13,.17,3],[-1.0,-.17,.07,.14,.18,3],[-.7,-.105,.066,.12,.15,2.6],[-.38,-.03,.058,.095,.1,2.3],[-.12,-.0,.052,.075,.075,2.2],[.05,.035,.06,.062,.075,2.5],[.2,.06,.076,.055,.085,3],[.5,.06,.074,.055,.075,2.8],[.95,.075,.06,.05,.055,2.4],[1.28,.09,.052,.04,.042,2.2]];m(r,huid(romp(D,{per:5,n:24})),H);m(r,rbox(.142,.325,.035,.014),S,0,-.185,-1.025)
 m(r,rbox(.118,.07,.62,.025),S,0,.125,.2);m(r,draai([[0,0],[.06,0],[.058,.2],[.042,.38],[.036,1.12],[0,1.12]],22,'z'),S,0,.145,.5);m(r,cil(.05,.05,'z'),S,0,.145,1.3);m(r,cil(.048,.05,'z'),S,0,.1,.98);m(r,rbox(.018,.075,.05,.006),S,0,.2,1.56);m(r,cil(.02,.01,'z'),donker,0,.145,1.622,0,0,0,0)
 // beugel, trekker, magazijnplaat
 m(r,buis([[0,-.02,.3],[0,-.11,.27],[0,-.125,.17],[0,-.1,.08],[0,-.03,.05]],.013),S,0,0,0,0,0,0,.008);m(r,rbox(.07,.03,.28,.012),S,0,-.015,.42);let tr=deel(r,0,.02,.18);m(tr,buis([[0,0,0],[0,-.05,.012],[0,-.1,.035]],.012),S,0,0,0,0,0,0,.006)
 // grendel: rechts van de schutter (-x)
 let gr=deel(r,0,.145,.02);m(gr,cil(.036,.36,'z'),staal(0xb4b8c0,.22),0,0,-.02);m(gr,cil(.046,.1,'z'),S,0,0,-.19);m(gr,staaf([-.02,0,.05],[-.15,-.045,.03],.015),staal(0xb4b8c0,.22),0,0,0,0,0,0,.008);m(gr,bol(.032,14,10),staal(0xb4b8c0,.22),-.17,-.055,.028)
 // richtkijker
 let ky=vak(r,0,.31,.28);m(ky,draai([[0,-.42],[.058,-.42],[.064,-.4],[.064,-.3],[.04,-.24],[.036,.22],[.05,.3],[.066,.36],[.066,.5],[.058,.52],[0,.52]],28,'z'),Z);m(ky,cil(.056,.008,'z'),RUIT,0,0,.522,0,0,0,0);m(ky,cil(.052,.008,'z'),RUIT,0,0,-.424,0,0,0,0);m(ky,cil(.034,.07,'y'),Z,0,.055,.0);m(ky,cil(.034,.07,'x'),Z,-.055,0,.0);m(ky,rbox(.08,.05,.09,.012),Z);for(let z of [-.14,.17]){m(ky,ring(.052,.014,.045,'z',24),S,0,0,z,0,0,0,.008);m(ky,rbox(.05,.11,.05,.012),S,0,-.085,z,0,0,0,.008)}
 if(riem)m(r,huid(Array.from({length:19},(_,i)=>{let u=i/18,z=mix(-.72,.96,u),y=mix(-.24,.03,u)-.2*sin(u*PI);return [V(-.028,y,z),V(.028,y,z),V(.028,y-.012,z),V(-.028,y-.012,z)]})),doek(0x8a7a4c));for(let [y,z] of [[-.25,-.73],[.03,.97]])m(r,torus(.03,.008,'z',8,16),S,0,y,z,0,0,0,.005)
 let top=punt(r,0,.145,1.64),vuur=mond(top,.5),rook=wolk(top,14);plak(g);lijn(.03)
 g.grendel=q=>{let a=q<=0||q>=1?0:q<.2?q/.2:q>.8?(1-q)/.2:1,b=q<=.2||q>=.8?0:q<.45?(q-.2)/.25:q>.55?(.8-q)/.25:1;gr.rotation.z=-1.15*s(a);gr.position.z=.02-.3*s(b)}
 g.schot=t=>{let q=t<0?0:t<.04?t/.04:exp(-(t-.04)*9);r.position.set(0,.03*q,-.13*q);r.rotation.x=-.075*q;tr.rotation.x=t>-.12&&t<.15?.3:0;vuur.toon(t/.07,.11);rook.toon(damp(t,11,14,{maat:.5,duur:1.1,ver:2.6}))}
 g.plek={greep:punt(r,0,-.0,-.1),voorhand:punt(r,0,.0,.78),kijker:punt(r,0,.31,-.2),monding:top,uitwerp:punt(r,-.08,.18,.2)};g.schot(-1);return g}
// beeld door het vizier: masker met dradenkruis voor de camera. zoom = beeldhoek in graden. stijl 'kruis' of 'paal'
export function vizier(cam,{zoom=9,stijl='kruis',vulling=.9,beeld=9/16}={}){let g=los(new T.Group);cam.add(g);if(!cam.parent)console.warn('vizier: voeg de camera toe aan de scene (scene.add(cam))');let U={r:{value:vulling},a:{value:beeld},st:{value:stijl=='paal'?1:0},sc:{value:new T.Vector2}}
 let q=los(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:U,vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,-1.,1.);}',fragmentShader:`varying vec2 v;uniform float r,a,st;uniform vec2 sc;void main(){vec2 p=vec2(v.x,v.y/a)/r;float d=length(p),e=fwidth(p.x);
  float ma=smoothstep(1.,1.-e*3.,d);float sch=smoothstep(.62,1.02,length(p+sc));vec2 b=abs(p);float dun=.0026,dik=.017;float k=0.;
  if(st<.5){k=max(k,1.-smoothstep(dun,dun+e,b.x));k=max(k,1.-smoothstep(dun,dun+e,b.y));k=max(k,(1.-smoothstep(dik,dik+e,b.x))*smoothstep(.42,.42+e,b.y));k=max(k,(1.-smoothstep(dik,dik+e,b.y))*smoothstep(.42,.42+e,b.x));for(int i=1;i<4;i++){float y=float(i)*.1;k=max(k,(1.-smoothstep(.003,.003+e,abs(-p.y-y)))*(1.-smoothstep(.03,.03+e,b.x)));}}
  else{k=max(k,(1.-smoothstep(dik,dik+e,b.y))*smoothstep(.16,.16+e,b.x));float w=dik*1.3*smoothstep(.0,.1,-p.y);k=max(k,step(p.y,0.)*(1.-smoothstep(w,w+e,b.x)));}
  float gl=.5*smoothstep(.985,.955,d)*smoothstep(.93,.955,d);vec3 c=mix(vec3(.10,.13,.12)*gl,vec3(.012,.011,.014),max(k,0.));float al=max(k,sch*.94);c=mix(vec3(.012,.011,.014),vec3(.10,.12,.13)*gl*4.*(1.-k),step(.001,gl)*.5);al=max(al,gl*.55);if(d>1.)c=vec3(.006,.005,.008);gl_FragColor=vec4(c,max(al,1.-ma));}`})));q.frustumCulled=false;q.renderOrder=999;g.add(q)
 g.zoom=zoom;g.aan=(x=true)=>{g.visible=x};
 // ademhaling: verschuif je mikpunt met deze [x,y] (in graden) en geef dezelfde t, dan beweegt de rand mee. schok = 1 vlak na een schot
 g.adem=(t,schok=0)=>{let x=.11*sin(t*1.3)+.05*sin(t*2.9+1),y=.14*sin(t*1.05+.6)+.04*sin(t*3.7)+.9*schok;U.sc.value.set(-x*.4,-y*.4-.25*schok);return [x,y]};g.visible=false;return g}

// ================= 9. Machinegeweer op statief (Vickers) =================
export function machinegeweer(parent,{kleur:k=0x55603a,hoogte=1.55,kist=true}={}){lijn(.02)
 let g=new T.Group;parent.add(g);let P=verf(k,{stofK:.2,schaal:2}),S=staal(0x3a3c44,.4),MS=messing(0xb98d45),H=hout(0x6b3a22,'y',3)
 // statief
 let vt=[[-1.15,1.25],[1.15,1.25],[0,-1.75]];m(g,cil(.17,.62,'y',{R:.24}),P,0,hoogte-.62,0);m(g,cil(.27,.09,'y'),MS,0,hoogte-.32,0);for(let [x,z] of vt){let a=[x*.12,hoogte-.78,z*.1],b=[x,.1,z];m(g,staaf(a,b,.065,.09),P);m(g,cil(.15,.09,'y'),P,x,.05,z);m(g,bol(.11,14,10),P,...b);m(g,cil(.13,.12,'x'),MS,a[0]*1.6,a[1]-.02,a[2]*1.6,0,atan2(-z,x),0,.012);m(g,cil(.022,.34,'y'),S,a[0]*3.2,a[1]+.02,a[2]*3.2,0,0,x*.5,.01)}
 let dr=deel(g,0,hoogte,0),kp=deel(dr),gw=deel(kp);m(dr,rbox(.34,.26,.3,.06),MS,0,-.17,0)
 if(kist){let q=vak(g,0,0,-2.02),h=hout(0x8a6a42,'x',.9);m(q,rbox(1.25,.52,.8,.03),h,0,.27,0);for(let y of [.12,.42])for(let z of [-.42,.42])m(q,rbox(1.3,.12,.05,.015),h,0,y,z,0,0,0,.014);spiegel(j=>m(q,rbox(.07,.5,.86,.02),S,j*.45,.275,0,0,0,0,.012))}
 // hoogteboog met wiel
 m(kp,buis([[0,-.2,.05],[0,-.42,-.25],[0,-.66,-.62]],.06),MS);let hw=deel(kp,0,-.72,-.68);m(hw,torus(.15,.024,'y'),MS,0,0,0,0,0,0,.012);for(let i=0;i<4;i++)m(hw,staaf([0,0,0],[.14*sin(i*PI/2),0,.14*cos(i*PI/2)],.014),MS,0,0,0,0,0,0,.008)
 // kast, koelmantel met ribbels, terugslagversterker
 m(gw,rbox(.3,.5,1.35,.04),S,0,.06,-.28);m(gw,rbox(.31,.09,1.2,.03),S,0,.335,-.3);for(let z of [.2,-.1,-.45,-.8])spiegel(j=>m(gw,cil(.035,.03,'x',{seg:10}),S,j*.155,.12,z,0,0,0,.008));m(gw,rbox(.05,.3,.32,.02),S,-.18,.02,-.62);m(gw,cil(.03,.24,'y'),S,-.2,.08,-.42,.5,0,0,.01)
 {let N=48,R=[];for(let i=0;i<=1;i++)R.push(Array.from({length:N},(_,j)=>{let a=j/N*TAU,q=.205+.012*cos(a*16);return V(q*sin(a),q*cos(a),i?1.98:.46)}));m(gw,huid(R),P,0,.08,0)}m(gw,cil(.235,.12,'z',{seg:32}),P,0,.08,.45);m(gw,cil(.235,.12,'z',{seg:32}),P,0,.08,1.98);m(gw,draai([[0,0],[.075,0],[.075,.1],[.13,.14],[.13,.36],[.1,.4],[.05,.4],[.05,.3],[0,.3]],22,'z'),S,0,.08,2.03);for(let i=0;i<6;i++){let a=i/6*TAU;m(gw,rbox(.03,.03,.12,.008,1),donker,.13*sin(a),.08+.13*cos(a),2.28,0,0,-a,0)}m(gw,cil(.05,.1,'y'),MS,0,.32,.62);m(gw,cil(.035,.14,'y'),MS,.12,-.16,1.8);m(gw,rbox(.03,.12,.05,.01),S,0,.35,1.95)
 // waterslang naar de condensorbus
 m(g,buis([[.12,hoogte-.12,1.8],[.2,hoogte-.5,1.95],[.75,.35,2.0],[1.25,.1,1.6],[1.6,.3,1.25],[1.62,.72,1.15]],.045,{n:60}),rubber(),0,0,0,0,0,0,.015);m(g,rbox(.5,.68,.32,.07),P,1.75,.35,1.15);m(g,cil(.09,.06,'y'),MS,1.62,.72,1.15);m(g,buis([[1.6,.7,1.15],[1.6,.85,1.15],[1.9,.85,1.15],[1.9,.7,1.15]],.02),S,0,0,0,0,0,0,.01)
 // vizier en handgrepen
 let vz=vak(gw,0,.38,-.5);m(vz,rbox(.12,.05,.2,.015),S);m(vz,rbox(.1,.34,.025,.01),S,0,.17,-.06,.1);m(vz,rbox(.13,.03,.04,.01),MS,0,.24,-.05,0,0,0,.008);m(gw,rbox(.42,.07,.1,.02),S,0,.2,-1.0);m(gw,rbox(.42,.07,.1,.02),S,0,-.14,-1.0);spiegel(j=>m(gw,draai([[0,-.17],[.04,-.17],[.055,-.06],[.055,.06],[.04,.17],[0,.17]],18,'y'),H,j*.17,.03,-1.02));m(gw,rbox(.1,.1,.05,.02),S,0,.14,-1.02)
 // toevoerblok en patroonband: van de kist (−x) door het blok naar +x
 m(gw,rbox(.44,.17,.34,.03),MS,0,.21,.18);let by=hoogte+.215;m(g,rbox(.62,.62,1.0,.04),P,-1.45,.33,.18);m(g,rbox(.5,.05,.88,.02),donker,-1.45,.64,.18,0,0,0,0);m(g,rbox(.66,.06,1.04,.02),P,-1.8,.82,.18,0,0,1.1);m(g,buis([[-1.45,.45,.72],[-1.3,.52,.76],[-1.6,.52,.76],[-1.45,.45,.72]],.015),S,0,0,0,0,0,0,.008)
 let B=[[-1.62,.45],[-1.5,.62],[-1.32,.95],[-1.02,1.22],[-.7,by-.12],[-.42,by-.01],[-.2,by],[.22,by],[.4,by-.05],[.55,by-.28],[.62,by-.65],[.66,by-1.1],[.72,.12],[.95,.05],[1.25,.05]],cv=new T.CatmullRomCurve3(B.map(p=>V(p[0],p[1],0)),false,'centripetal'),L=cv.getLength(),st=.118,N=floor(L/st),qs=.7
 let hu=draai(HULS(.052,.42,.034),16,'z').translate(0,0,-.2),ko=draai(KOGEL(.033,.21),14,'z').translate(0,0,.19),A=reeks(g,hu,messing(),N,.01),K=reeks(g,ko,messing(0xc8743c),N,.008),C=reeks(g,rbox(.122,.118,.17,.03,1),doek(0xb6a878),N,.01),X=new T.Matrix4,o=new T.Object3D
 cv.arcLengthDivisions=600;cv.updateArcLengths();let uit=0;{let b=1e9;for(let i=0;i<=400;i++){let d=abs(cv.getPointAt(i/400).x)+(cv.getPointAt(i/400).y<by-.05?9:0);if(d<b){b=d;uit=i/400}}}
 g.band=n=>{let a=0,c=0;for(let i=0;i<N;i++){let u=((i+(n%1+1)%1)*st)/L;if(u>=1)continue;let p=cv.getPointAt(u),q=cv.getTangentAt(u);o.position.set(p.x,p.y,.18);o.rotation.set(0,0,atan2(q.y,q.x));o.scale.set(1,u>uit?.32:1,1);o.updateMatrix();C.zet(c++,o.matrix);if(u<uit){o.scale.set(1,1,1);o.updateMatrix();A.zet(a,o.matrix);K.zet(a++,o.matrix)}}C.klaar(c);A.klaar(a);K.klaar(a)}
 let top=punt(gw,0,.08,2.45),vuur=mond(top,1.45),rook=wolk(top,30),H0=hulzen(g,{aantal:40,tempo:8,schaal:.72,richting:[.25,-.4,.5],kracht:1.6,zaad:4});plak(g);lijn(.03)
 g.richt=(h,v=0)=>{dr.rotation.y=h;kp.rotation.x=-v;hw.rotation.y=v*30}
 // t = seconden sinds het eerste schot, duur = lengte van de vuurstoot. 8 schoten per seconde
 g.vuur=(t,duur=1e9)=>{let a=t>=0&&t<duur,n=max(0,min(t,duur))*8,u=n%1;g.band(floor(n)+s(cl(u*2.4))*(a?1:0));gw.position.z=a?-.055*(1-s(u*1.8)):0;gw.position.y=a?.008*sin(floor(n)*2.4):0;vuur.toon(a?u*2.6:-1,(floor(n)*.377)%1);let L=[];for(let i=max(0,floor(n)-9);i<=floor(n)&&t>=0;i++)L.push(...damp(t-i/8,i*7+3,3,{maat:.6,duur:1.3,ver:3,a:.3}));rook.toon(L);H0.toon(t,{van:[.05,hoogte-.22,.2],n:min(40,floor(min(t,duur)*8)+1)})}
 g.plek={greepL:punt(gw,.17,.03,-1.02),greepR:punt(gw,-.17,.03,-1.02),greep:punt(gw,-.17,.03,-1.02),voorhand:punt(gw,.17,.03,-1.02),monding:top,schutter:punt(g,0,0,-1.95)};g.band(0);g.vuur(-1);return g}

// ================= 10. Pistool en handgranaat =================
export function pistool(parent,{kleur:k=0x4b4e58,greep=0x7a4226}={}){lijn(.0085)
 let g=new T.Group;parent.add(g);let r=deel(g),S=staal(k,.36),Z=staal(0xaeb2ba,.25),H=hout(greep,'y',5)
 // frame met greep: zijaanzicht [z,y]
 m(r,plaat(rond([[-.115,.115],[-.15,.135],[-.165,.1],[-.1,.06],[-.075,-.02],[-.125,-.235],[-.115,-.25],[.012,-.25],[.03,-.235],[.075,.0],[.085,.085],[.44,.085],[.44,.13],[-.115,.13]],.012),.074,{as:'x',b:.016}),S)
 m(r,buis([[0,.09,.215],[0,.02,.225],[0,-.012,.18],[0,-.012,.11],[0,.01,.075]],.011),S,0,0,0,0,0,0,.006);let tr=deel(r,0,.075,.115);m(tr,plaat(rond([[0,0],[.022,0],[.03,-.055],[.02,-.06],[.0,-.03]],.008),.03,{as:'x',b:.006}),Z,0,0,0,0,0,0,.005)
 spiegel(j=>{m(r,plaat(rond([[-.072,.045],[.052,.045],[.05,.0],[.004,-.205],[-.103,-.205],[-.058,-.02]],.014),.022,{as:'x',b:.007}),H,j*.042,0,0,0,0,0,.006);for(let [z,y] of [[-.012,.02],[-.045,-.17]])m(r,cil(.011,.008,'x',{seg:12}),Z,j*.055,y,z,0,0,0,0)})
 m(r,rbox(.056,.02,.125,.008),S,0,-.255,-.052);m(r,rbox(.012,.02,.09,.005),S,.043,.1,.06,0,0,0,.005);m(r,cil(.024,.62,'z'),Z,0,.18,.135);m(r,cil(.012,.004,'z'),donker,0,.18,.4455,0,0,0,0)
 let ha=deel(r,0,.13,-.135);m(ha,plaat(rond([[-.012,-.01],[.015,-.01],[.012,.045],[-.02,.07],[-.04,.062],[-.018,.035]],.008),.022,{as:'x',b:.005}),S,0,0,0,0,0,0,.006)
 // slede met uitwerpopening en richels
 let sl=deel(r);m(sl,plaat(rond([[-.15,.135],[.435,.135],[.44,.2],[.425,.225],[-.14,.225],[-.152,.2]],.012),.078,{as:'x',b:.018}),S);for(let i=0;i<8;i++)spiegel(j=>m(sl,rbox(.006,.06,.006,.002,1),donker,j*.0385,.18,-.125+i*.012,0,0,0,0));m(sl,rbox(.03,.03,.1,.006),Z,-.028,.205,.13,0,0,0,0);m(sl,rbox(.012,.022,.03,.004),S,0,.235,.4,0,0,0,.005);m(sl,rbox(.04,.022,.03,.005),S,0,.235,-.115,0,0,0,.005)
 let mz=deel(r);let top=punt(r,0,.18,.46),vuur=mond(top,.46),rook=wolk(top,12),H0=hulzen(g,{aantal:8,tempo:4,soort:'pistool',schaal:.42,richting:[-1,.9,-.15],kracht:3.4,grond:-3,zaad:9});plak(g);lijn(.03)
 g.slede=q=>{sl.position.z=-.13*cl(q);ha.rotation.x=.0-.75*cl(q*2)}
 g.schot=t=>{let q=t<0?0:t<.035?t/.035:exp(-(t-.035)*10),b=t<0?0:t<.03?t/.03:max(0,1-(t-.05)/.07);g.slede(min(1,b));ha.rotation.x=t<-.02?-.7:t<0?0:-.7*s(t*20);r.rotation.x=-.34*q;r.position.set(0,.02*q,-.05*q);tr.rotation.x=t>-.1&&t<.12?.35:0;vuur.toon(t/.065,.43);rook.toon(damp(t-.03,17,12,{maat:.26,duur:.9,ver:2.6,a:.55}));H0.toon(t,{van:[-.05,.21,.12],n:1})}
 g.hulzen=H0;g.plek={greep:punt(r,0,-.09,-.03),monding:top};g.schot(-1);g.slede(0);return g}
export function handgranaat(parent,{kleur:k=0x55602f,band:bd=0xe3b23a}={}){lijn(.012)
 let g=new T.Group;parent.add(g);let r=deel(g),P=verf(k,{stofK:.12,schaal:5,glans:.5}),S=staal(0x8f9198,.35)
 // ei met blokjes: groeven in de doorsnede
 let n=96,R=[],h=44;for(let i=0;i<=h;i++){let u=i/h,y=mix(-.17,.12,u),e=sqrt(max(0,1-((y+.022)/.153)**2)),gy=abs(((u*5+.0)%1)-.5)*2,rij=gy>.8?(gy-.8)/.2:0;let b=.128*max(.12,e**.8);R.push(Array.from({length:n},(_,j)=>{let a=j/n*TAU,gx=abs((j/n*8)%1-.5)*2,ko=gx>.8?(gx-.8)/.2:0,d=max(rij,ko)*.02*min(1,e*1.4),q=b-d;return V(q*sin(a),y,q*cos(a))}))}m(r,huid(R),P);m(r,cil(.062,.05,'y'),verf(bd,{stofK:0}),0,.125,0);m(r,cil(.05,.012,'y'),P,0,-.17,0)
 m(r,cil(.044,.06,'y'),S,0,.172,0);m(r,rbox(.07,.045,.09,.012),S,0,.205,.005);spiegel(j=>m(r,rbox(.012,.05,.07,.005),S,j*.038,.215,.035,0,0,0,.005))
 let hf=deel(r,0,.225,-.035);m(hf,huid([[0,.012,-.0],[0,.016,.05],[0,.0,.105],[0,-.06,.14],[0,-.16,.168],[0,-.27,.172],[0,-.33,.16]].map(([x,y,z],i,L)=>{let q=L[min(L.length-1,i+1)],p=L[max(0,i-1)],dy=q[1]-p[1],dz=q[2]-p[2],l=hypot(dy,dz),w=i>4?.02:.026;return [V(-w,y,z),V(w,y,z),V(w,y+dz/l*.01,z-dy/l*.01),V(-w,y+dz/l*.01,z-dy/l*.01)]})),S,0,0,0,0,0,0,.007)
 let pi=deel(r,0,.215,.055);m(pi,cil(.008,.115,'x',{seg:10}),S,0,0,0,0,0,0,.005);let ri=deel(pi,.062,0,0);m(ri,torus(.062,.0075,'x',8,30),S,0,-.058,0,0,0,0,.006)
 let W=wolk(g,16);plak(g);lijn(.03);let p0=pi.position.clone(),h0=hf.position.clone()
 // pin(q): 0 = erin, 1 = eruit en opzij. ring: beweegt mee
 g.pin=q=>{q=cl(q);pi.position.copy(p0);pi.position.x+=.34*s(q);pi.position.y+=.05*sin(q*PI);ri.rotation.z=1.25*s(q*2);ri.rotation.x=.4*sin(q*9);pi.rotation.y=-.35*s(q)}
 g.pinDeel=pi
 // hendel(t): springt weg t seconden na het loslaten; daarna rookt de ontsteker
 g.hendel=t=>{hf.position.copy(h0);hf.rotation.set(0,0,0);hf.visible=t<1.2;if(t>0){let u=t;hf.position.y+=2.6*u-G*u*u/2*.6;hf.position.z+=1.6*u;hf.rotation.x=-u*14}let L=[];if(t>0)for(let i=0;i<14;i++){let u=((t*1.3+i/14)%1);if(t*1.3<1-i/14&&t<.8&&u>t*1.3)continue;L.push({x:.05*sin(i*4+u*3),y:.25+u*.55,z:.05*cos(i*3+u*2),r:.05+.16*u,z0:i*2,e:.2+.7*u,h:0,a:.55*(1-u),c:[.75,.74,.7]})}W.toon(L)}
 g.romp=r;g.plek={greep:punt(r,-.075,-.06,.0),ring:punt(ri,.05,-.11,0)};g.pin(0);g.hendel(-1);return g}

// ================= 12. Veldkanon (QF 18-ponder) =================
export function veldkanon(parent,{kleur:k=0x6f7046,schild=true}={}){lijn(.03)
 let g=new T.Group;parent.add(g);let P=verf(k,{modder:1.0,stofK:.35}),S=staal(0x3f4148,.42),H=hout(0x8a6a42,'y',1),YZ=staal(0x57534e,.55),MS=messing(0xb98d45)
 let W=[];spiegel(j=>{let w=deel(g,j*1.72,1.52,0),h=w;m(w,ring(1.52,.06,.26,'x',56),YZ);m(w,ring(1.46,.19,.22,'x',56),verf(k,{stofK:.2}));for(let i=0;i<12;i++){let a=i/12*TAU;m(w,staaf([j*.05,.2*sin(a),.2*cos(a)],[0,1.3*sin(a),1.3*cos(a)],.058,.08),verfSpaak(k),0,0,0,0,0,0,.02)}m(w,cil(.3,.3,'x'),S);m(w,cil(.17,.62,'x'),S,j*.08);m(w,cil(.2,.1,'x'),MS,j*.4);for(let i=0;i<6;i++){let a=(i+.5)/6*TAU;m(w,cil(.035,.05,'x',{seg:8}),S,j*.17,.24*sin(a),.24*cos(a),0,0,0,0)}W.push(w)})
 m(g,cil(.13,3.3,'x'),S,0,1.52,0)
 // affuit: buis naar achteren met spade en handgreep
 m(g,draai([[0,0],[.3,0],[.3,.8],[.24,3.4],[.19,6.2],[0,6.2]],26,'z'),P,0,1.45,.35,PI-.185);m(g,plaat(rond([[-6.2,.5],[-5.2,.72],[-5.3,.3],[-5.95,.12]],.08),.5,{as:'x',b:.04}),P);m(g,plaat(rond([[-.62,.5],[.62,.5],[.62,-.1],[.32,-.42],[-.32,-.42],[-.62,-.1]],.1),.09,{b:.025}),S,0,.12,-6.12,.5);spiegel(j=>m(g,plaat([[-6.15,.5],[-5.7,.5],[-6.1,.05]],.05,{as:'x',b:.012}),P,j*.34));m(g,buis([[-.45,.72,-5.6],[-.5,1.0,-5.75],[.5,1.0,-5.75],[.45,.72,-5.6]],.045),S);m(g,torus(.2,.06,'x'),S,0,.6,-6.35);m(g,rbox(.5,.4,1.1,.08),P,0,1.45,-1.0,-.185);for(let z of [-2.4,-4.2])m(g,ring(.3,.05,.12,'z'),S,0,1.46+(z)*.187+.06,z,-.185)
 // zitjes voor de bediening
 spiegel(j=>{m(g,staaf([j*.3,1.25,-1.3],[j*.95,1.35,-1.6],.045),S);m(g,cil(.32,.09,'y',{b:.04}),hout(0x6b4a30,'x',1.4),j*.98,1.42,-1.62)})
 let dr=deel(g,0,1.95,.05),el=deel(dr);spiegel(j=>m(dr,plaat([[-.45,-.6],[.35,-.6],[.22,.16],[-.22,.16]],.1,{as:'x',r:.08}),P,j*.36));m(dr,cil(.09,1.0,'x'),S);m(g,cil(.34,.3,'y'),S,0,1.62,.05)
 if(schild){let sg=vak(dr,0,0,.62,-.1);let gt=rond([[-.42,-.42],[.42,-.42],[.42,.78],[-.42,.78]],.1);m(sg,plaat(rond([[-1.38,-.75],[1.38,-.75],[1.38,1.25],[1.1,1.62],[-1.1,1.62],[-1.38,1.25]],.12),.08,{gaten:[gt,rond([[-.95,.72],[-.6,.72],[-.6,.95],[-.95,.95]],.04)],b:.02}),P);m(sg,plaat(rond([[-1.1,-1.25],[1.1,-1.25],[1.3,-.75],[-1.3,-.75]],.05),.07,{b:.015}),P,0,0,-.03,.12);let n=[];for(let i=0;i<8;i++)n.push([-1.27+i*.363,1.1-(i==0||i==7?.12:0),.05],[-1.27+i*.363,-.65,.05]);for(let i=0;i<5;i++)n.push([-1.28,-.3+i*.32,.05],[1.28,-.3+i*.32,.05]);klink(sg,P,n,.04);spiegel(j=>m(sg,staaf([j*.95,-.3,-.04],[j*.55,-.5,-1.1],.035),S))}
 // wieg, loop en terugslagrem erboven
 m(el,rbox(.62,.28,2.6,.08),P,0,-.24,.35);let lp=deel(el);m(lp,draai([[0,-1.3],[.27,-1.3],[.3,-1.2],[.3,-.5],[.26,-.4],[.24,.9],[.19,1.05],[.155,3.9],[.18,4.0],[.19,4.25],[.17,4.3],[.095,4.3],[.095,3.9],[0,3.9]],32,'z'),S,0,.06,0);for(let z of [.0,1.2,-.7])m(lp,ring(.31,.07,.12,'z'),S,0,.06,z)
 m(el,cil(.2,2.7,'z',{b:.05}),P,0,.5,.75);m(el,cil(.215,.1,'z'),MS,0,.5,2.05);m(el,cil(.13,.3,'z'),S,0,.5,2.2);for(let z of [-.45,.6,1.7])m(el,rbox(.3,.34,.14,.04),P,0,.3,z);m(lp,rbox(.16,.5,.2,.04),S,0,.32,-1.1);m(lp,cil(.06,.5,'z'),staal(0xb9bdc4,.22),0,.5,-.85)
 let bl=deel(lp,-.24,.06,-1.32);m(bl,cil(.23,.2,'z'),staal(0x9a9ea8,.28),.24,0,-.05);m(bl,cil(.045,.4,'y'),S,.0,0,0);m(bl,staaf([.05,0,-.15],[-.22,-.12,-.2],.035),S);m(bl,bol(.06,12,8),MS,-.24,-.13,-.2);m(lp,cil(.13,.03,'z'),donker,0,.06,-1.3,0,0,0,0)
 // richtkijker en handwielen
 m(dr,staaf([.55,.1,-.1],[.55,.85,-.1],.045),S);m(dr,rbox(.14,.18,.3,.04),S,.55,.9,-.1);let hw=[[.55,-.25,-.55],[-.55,-.25,-.55]].map(([x,y,z])=>{let w=deel(dr,x,y,z);m(w,torus(.26,.032,'x',8,28),MS,0,0,0,0,0,0,.014);for(let i=0;i<4;i++)m(w,staaf([0,0,0],[0,.25*sin(i*PI/2),.25*cos(i*PI/2)],.02),MS,0,0,0,0,0,0,.01);m(w,cil(.035,.16,'x'),H,sign(x)*.1,.2,.12,0,0,0,.01);return w})
 let top=punt(lp,0,.06,4.32),vuur=mond(top,2.1),rook=wolk(top,34),stf=wolk(g,24,true);plak(g);lijn(.03)
 g.rij=q=>W.forEach(w=>w.rotation.x=q/1.52);g.richt=(h,v=0)=>{dr.rotation.y=h;el.rotation.x=-v;hw[0].rotation.x=v*12;hw[1].rotation.x=h*16}
 g.sluit=q=>{bl.rotation.y=-1.9*cl(q)} // 0 = dicht, 1 = open
 // loop schiet 0,9 terug in de wieg en komt langzaam naar voren
 g.schot=t=>{let q=t<0?0:t<.07?s(t/.07*.5+.5)*2-1:1-s((t-.1)/.85);lp.position.z=-.92*max(0,q);let k=t<0?0:exp(-t*9)*sin(min(1,t*22)*PI/2);g.schok.position.set(0,0,0);g.schokwaarde=k;vuur.toon(t/.1,.61);rook.toon(damp(t,23,34,{maat:1.9,duur:2.3,ver:3.4}))
  let L=[],r=rng(41);for(let i=0;i<24;i++){let [a,b,c,d]=[r(),r(),r(),r()],u=t/(1.2+.8*b);if(t<=0||u>=1)continue;let e=1-exp(-t*4);L.push({x:(i%2?1:-1)*(1.7+1.3*c*e),y:.2+.8*d*e,z:(a-.5)*3+1.8*e*(i%3-.6),r:.35+.9*e,z0:i*2.1,e:.25+.7*u,h:0,a:.55*(1-u),c:kleur(0xa8906e)})}stf.toon(L)}
 g.schok=new T.Group;g.plek={monding:top,richter:punt(g,.98,.92,-1.7),lader:punt(g,-1.5,0,-2.0)};g.schot(-1);return g}
const verfSpaak=c=>verf(c,{stofK:.15,schaal:2})

// ================= kostuums voor hetzelfde poppetje =================
const jas=(o,c,d,belt)=>{let {body:p,cloth:q,C,B}=o;C(p,c,0,.42,0,.36,.46,.86,.85,.045);C(q,c,0,-.02,0,.46,.54,.42,.85,.045);C(p,belt,0,.17,0,.475,.475,.11,.86);for(let j of [-1,1]){B(p,d,j*.19,.5,.37,.2,.17,.05,.04);B(p,d,j*.19,.57,.385,.21,.06,.05)}}
export const helmWO2=(h,c=0x59603a)=>{let q=new T.Group;h.add(q);let V2=verf(c,{stofK:.1,schaal:1.4});lijn(.04);m(q,draai([[1.21,.36],[1.15,.5],[1.12,.75],[1.0,1.1],[.7,1.38],[.34,1.5],[0,1.53],[0,1.45],[.98,.8],[1.08,.45],[1.21,.36]],44,'y').scale(1,1,1.03),V2,0,0,-.05);lijn(.03);plak(q);return q}
export const kostuum={
 soldaat:(n=0)=>({plain:n>0,hair:[undefined,0x2f2322,0xc79a52,0xa05a2c][n%4],other:n%3==2,hat:true,sleeve:0x857a4e,trim:0x6a6140,dress(o){jas(o,0x857a4e,0x6a6140,0xa59868);for(let j of [-1,1]){o.B(o.body,0xa59868,j*.26,.52,.375,.07,.74,.06);o.B(o.body,0xa59868,j*.26,.22,.42,.17,.19,.1,.05)}helmWO2(o.head)}}),
 sluip:()=>({plain:true,hair:0x3a2a24,hat:true,sleeve:0x5f6a40,trim:0x4c5534,dress(o){jas(o,0x5f6a40,0x4c5534,0x4a3a2a);let h=o.head;o.C(h,0x6b7048,0,.72,-.03,1.12,1.14,.42,1,.03);o.E(h,0x6b7048,0,.98,-.05,1.14,.3,1.14);let q=o.E(h,0x5a5f3c,0,.56,.98,.66,.07,.42,.05);q.rotation.x=.3}}),
 piloot:()=>({plain:false,hat:true,sleeve:0x6b432a,trim:0xc9b188,dress(o){let {head:h,body:p,C,E,B}=o,le=0x5d3a26;jas(o,0x6b432a,0x54331f,0x3b2a22);C(p,0xd9c49a,0,.8,0,.38,.44,.16,.95,.04);
  let q=new T.Group;h.add(q);lijn(.035);m(q,draai([[1.09,-.12],[1.12,.1],[1.1,.35],[.9,.78],[.5,1.06],[0,1.15]],40,'y'),stof(le,'float a=fb(oQ*4.,px*4.,4);diffuseColor.rgb*=.75+.45*a;',{roughness:.55}),0,.02,-.09,-.42);spiegel(j=>{m(q,cil(.3,.14,'x',{b:.05}),stof(0x46291a,'',{}),j*1.06,-.12,-.1);let r=m(q,torus(.27,.06,'z',10,28),staal(0x8a8f9a,.3),j*.33,.74,.86,-.62,j*.3,0);m(q,cil(.26,.05,'z'),glas(0x9fd0dc,.7),j*.33,.74,.86,-.62,j*.3,0)});m(q,torus(1.09,.05,'y',8,40),stof(0x2b2622,''),0,.56,-.12,-.16);lijn(.03);plak(q)}})}
