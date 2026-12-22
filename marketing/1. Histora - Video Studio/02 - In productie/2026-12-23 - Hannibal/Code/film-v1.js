// What if you were Hannibal? 56,5 s, 1695 frames. frame(i) draws one finished frame, text included.
import {T,scene,cam,R,light,shot,actor,put,reach,step,fall,mount,free,crowd,fire,burn,puffs,burst,E,B,C,group,join,rod,ink,gold,std,sun,fill,rim,key,V,sin,cos,PI,max,min,abs,floor,exp,hypot,sign,cl,s,mix,rand} from './lib.js'
import {elephant,ox} from './beasts.js'
import * as K from './costumes.js'
import {skyMaterial,makeGrass,makeTerrain,makeFlowers,fbm2,vnoise,groundTex,rng} from '../QA/nature.mjs'
export const cards=[
 [0,"Rome's worst",'nightmare','218 BC','What if you were|*Hannibal?'],
 [2.5,'age','9','Carthage, c. 237 BC','your father makes you|swear to *hate|Rome'],
 [6.5,'age','26','Spain, 221 BC','the army picks *you'],
 [9.5,"Rome's navy",'rules the sea','218 BC','so you take|the *mountains'],
 [12.5,'first','a wide river','the Rhône','one elephant|*panics'],
 [16,'the Alps','~15 days','late autumn','rocks above you,|*ice below you'],
 [20,'your army','~26,000','of 46,000 at the Rhône','you lose *thousands|to reach Italy'],
 [22.5,'one eye','goes blind','marshes, 217 BC','an infection.|you *keep marching'],
 [26,'surrounded','2,000 oxen','217 BC','you set fire to|their *horns'],
 [29.5,'that night','you escape','217 BC','Rome chases|the *cows'],
 [32,'Rome sends','~80,000 men','Cannae, 216 BC','their *biggest|army ever'],
 [34.5,'you have','~50,000','Cannae, 216 BC','you let them push in,|then *close the trap'],
 [38.5,'the dead','~50,000','in one day','you send home|their gold *rings'],
 [41,'Rome','at the gates','211 BC','but the walls|*hold'],
 [44,'Zama','202 BC','14 years later','your own elephants|turn. you *lose'],
 [47,'in exile','clay jars','a battle at sea','full of live *snakes'],
 [49.5,'age','~64','Bithynia, c. 183 BC','Rome finds you.|you take *poison'],
 [52.5,'your oath','kept','for life','Comment *HISTORY|and I’ll send you his full story']]
const END=56.5
let set=()=>{let g=group(scene);g.visible=false;return g}
let view=(x,y,h,a=0,el=0,z=0,roll=0)=>{let D=h/.7677;shot(x+D*sin(a)*cos(el),y+D*sin(el),z+D*cos(a)*cos(el),x,y,z,42,roll)}
let plane=(p,w,h,mat,y=0,z=0)=>{let m=new T.Mesh(new T.PlaneGeometry(w,h),mat);m.rotation.x=-PI/2;m.position.set(0,y,z);m.receiveShadow=true;p.add(m);return m}
let tex=(base,cols,seed,rep)=>{let t=groundTex(base,cols,seed,rep);return new T.MeshStandardMaterial({map:t,roughness:1})}

// ---------- cast ----------
let boy=actor(K.boy,.64),dad=actor(K.father),H1=actor(K.young(1)),H=actor(K.young(2)),old=actor(K.aged)
let men=[0,1,2,3,0,1].map(n=>actor(K.trooper(n))),rom=[0,1,2,3,4,5].map(n=>actor(K.roman(n)))
let el=[elephant(scene),elephant(scene,{saddle:false}),elephant(scene,{cloth:0x24706c}),elephant(scene,{cloth:0x9b4a2c}),elephant(scene,{saddle:false})]
let cows=Array.from({length:11},(_,i)=>ox(scene,[0x7c4a33,0x94603f,0x5d3a30,0xa8794f][i%4]))
for(let r of rom){let g=group(r.limbs[0].palm,0,-.05,.13);r.shield=g;C(g,0x8f1f28,0,0,0,.62,.62,1.75,.3,.05);B(g,gold,0,0,.17,.07,1.5,.05);E(g,gold,0,0,.2,.17,.22,.09);for(let j of [-1,1])B(g,gold,j*.25,.0,.165,.32,.05,.03).rotation.z=j*.8}
let spear=(r,i=1,len=4)=>{let g=group(r.limbs[i].palm);C(g,0x5a3a2c,0,.5,0,.035,.035,len,1,.3);C(g,0xcfd6df,0,.5+len/2+.16,0,.005,.09,.42);r.spear=g;return g}
men.forEach((r,i)=>{if(i!=3)spear(r)});rom.forEach((r,i)=>{if(i<4)spear(r,1,3.4)})

// ---------- skies ----------
let skyOf=p=>{let m=new T.Mesh(new T.SphereGeometry(300,32,20),skyMaterial(p));m.renderOrder=-999;m.visible=false;scene.add(m);return m}
let sky={alps:skyOf({zen:'#4d79b8',hor:'#e9dfe4',sun:[-.5,.35,-1],cover:.42}),gold:skyOf({zen:'#4a6fb0',hor:'#ffd9a0',sunCol:'#ffe0b0',belly:'#c79aa6',sun:[.4,.18,-1],cover:.45,off:[3,1]}),day:skyOf({zen:'#3f82d6',hor:'#e4e6de',sun:[.5,.6,-.6],cover:.4,off:[7,2]}),dust:skyOf({zen:'#6d8fbd',hor:'#f3dcae',sunCol:'#fff0cf',belly:'#cdb7a5',sun:[-.4,.4,-1],cover:.35,off:[1,8]})}

// ---------- mountains ----------
let ridge=(x,z,o=5)=>{let v=0,a=.55,f=1;for(let i=0;i<o;i++){v+=a*(1-abs(2*vnoise(x*f+i*13.7,z*f-i*7.3)-1))**1.7;f*=2.07;a*=.47}return v}
let snowRock=(h,line=0,green=false)=>(x,z,y)=>{let e=.8,g=hypot(h(x+e,z)-h(x-e,z),h(x,z+e)-h(x,z-e))/(2*e),n=vnoise(x*.4,z*.4),k=cl((1.45-g+n*.7)*1.6)*cl((y-line)/6+.4+n*.5)
 let rock=new T.Color(0x7d7c92).lerp(new T.Color(0x575871),n);if(green)rock.lerp(new T.Color(0x6f8f4f),cl((line-y)/9+.2)*cl(1.9-g));return rock.lerp(new T.Color(0xf4f7ff),k)}
let terrain=(p,size,seg,h,col,z=0)=>{let m=new T.Mesh(makeTerrain(size,seg,h,col),new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1}));m.position.z=z;m.receiveShadow=true;p.add(m);return m}
let boulderGeo=new T.DodecahedronGeometry(1,1);{let p=boulderGeo.attributes.position;for(let i=0;i<p.count;i++){let v=V().fromBufferAttribute(p,i),k=.8+.35*vnoise(v.x*2+5+v.z,v.y*2+9);p.setXYZ(i,v.x*k,v.y*k,v.z*k)}boulderGeo.computeVertexNormals()}
let boulder=(p,x,y,z,r,c=0x74748a)=>{let m=new T.Mesh(boulderGeo,new T.MeshStandardMaterial({color:c,flatShading:true,roughness:1}));m.scale.setScalar(r);m.position.set(x,y,z);m.rotation.set(rand()*6,rand()*6,rand()*6);m.castShadow=m.receiveShadow=true;p.add(m);return m}
let pine=(p,x,y,z,h,snow)=>{let g=group(p,x,y,z);C(g,0x5a3b33,0,h*.12,0,h*.035,h*.05,h*.26);for(let i=0;i<4;i++){C(g,[0x2f5b4c,0x376a55][i%2],0,h*(.3+i*.18),0,.01,h*(.24-i*.045),h*.3);if(snow)C(g,0xf1f6ff,0,h*(.345+i*.18),0,.0,h*(.165-i*.032),h*.21)}g.traverse(o=>o.castShadow=true);return g}
let tree=(p,x,y,z,h,c=0x5f8a45)=>{let g=group(p,x,y,z);C(g,0x5e4034,0,h*.22,0,h*.03,h*.05,h*.45);for(let i=0;i<6;i++){let a=i*1.05,q=new T.Color(c).multiplyScalar(.8+rand()*.4);E(g,q.getHex(),sin(a)*h*.15*(i>0),h*(.55+.1*(i%3)),cos(a)*h*.13*(i>0),h*.19,h*.17,h*.18)}g.traverse(o=>o.castShadow=true);return g}

let snowMat=tex('#e9f0fb',['#dfe9f8','#f8fbff','#cfdcf0'],5,9)
// 0 + 17: the snow pass
let pass=set(),passH=(x,z)=>{let a=abs(x+1.5*sin(z*.05));return s((a-4.5)/16)*(5+26*ridge(x*.035+4,z*.035+2))+s((-z-60)/40)*34*ridge(x*.03,z*.03+3)*s((60-a)/50+.4)+.25*fbm2(x*.6,z*.6)-.18}
terrain(pass,260,230,passH,snowRock(passH,-9),-60)
for(let i=0;i<26;i++){let x=(i%2?1:-1)*(5.2+rand()*6),z=2-rand()*46;if(i%3)pine(pass,x,passH(x,z+60)-.3,z,3+rand()*3,true);else boulder(pass,x,passH(x,z+60),z,.6+rand()*1.1)}
let passCrowd=crowd(pass,70,{tunic:0x4b7f7b,metal:0xb98848,shield:0x5d2a68,spear:true})
for(let i=0;i<70;i++)passCrowd.set(i,(i%5-2)*1.35+rand()*.5,0,-19-floor(i/5)*2.4-rand(),0)

// flakes follow the camera
let fl=group(scene),flakes=Array.from({length:420},()=>{let o=E(fl,new T.MeshBasicMaterial({color:0xffffff}),0,0,0,.012+rand()*.026);o.userData.p=[rand(),rand(),rand(),rand()];return o})
let snowfall=(t,x,y,z,w=9,wind=2.4)=>{fl.visible=true;flakes.forEach(o=>{let [a,b,c,d]=o.userData.p;o.position.set(x+w*(((a+t*wind*(.05+.05*d))%1)*2-1),y+w*1.1*(1-2*((b+t*(.11+.09*c))%1)),z+w*(c*2-1.1)+.2*sin(t*3+d*9))})}

// 1: altar at night
let temple=set();plane(temple,40,40,tex('#8b7382',['#7c6675','#9a8290','#6d5868'],8,5))
for(let j=0;j<5;j++)for(let i=-3;i<=3;i++){if(j&&abs(i)<2)continue;let x=i*2.6,z=-4.2-j*0-(j?-j*3.0:0);let c=0xb59a92;C(temple,c,x,3.6,z,.42,.5,7.2);for(let k=0;k<9;k++){let a=k*.698;C(temple,0x9b8180,x+.44*sin(a),3.6,z+.44*cos(a),.045,.05,7)}B(temple,c,x,.2,z,1.3,.4,1.3);B(temple,c,x,7.2,z,1.4,.5,1.4)}
B(temple,0xa58a86,0,8,-4.2,22,1.3,1.8);for(let i=-9;i<=9;i++)B(temple,i%2?0x64306f:0xc98a45,i*1.0,8,-3.25,.5,.6,.1)
let altar=group(temple);B(altar,0xb8a097,0,.16,0,1.9,.32,1.5,.02);B(altar,0xcbb3a5,0,.52,0,1.5,.5,1.1,.02);B(altar,0xb8a097,0,.83,0,1.75,.16,1.35,.02)
for(let i=-2;i<=2;i++){E(altar,0x9c632f,i*.3,.52,.56,.09,.15,.04)}
let bowl=C(altar,0x9c632f,.2,1.0,0,.5,.3,.22,1,.04);let altarFire=fire(altar,.2,1.05,0,1.05,26,14)
for(let j of [-1,1]){C(temple,0x8b5a30,j*3.1,1.3,-2.6,.06,.1,2.6);C(temple,0x9c632f,j*3.1,2.7,-2.6,.4,.16,.3);fire(temple,j*3.1,2.8,-2.6,.8,8)}
let embers=Array.from({length:40},()=>{let o=E(temple,new T.MeshBasicMaterial({color:0xffb04a}),0,0,0,.018);o.userData.p=[rand(),rand(),rand()];return o})

// 2: camp in Spain
let camp=set(),campMat=tex('#d9b878',['#c79f5e','#e8cc92','#b88c50'],3,10);plane(camp,200,200,campMat)
let rocks=group(camp);boulder(rocks,0,.1,0,1.75,0xa8876c);boulder(rocks,1.5,-.1,.4,.9,0x9a7a62);boulder(rocks,-1.5,-.2,.3,1,0xb1917a)
let campCrowd=crowd(camp,260,{tunic:0xb0602f,metal:0xc98a45,shield:0x64306f,spear:true}),campCrowd2=crowd(camp,200,{tunic:0x2f6f6c,metal:0x9a7a4a,shield:0xe5d3a6,spear:true,skin:0xd9a378})
let tent=(p,x,z,r,c,c2)=>{let g=group(p,x,0,z);C(g,c,0,r*.45,0,r*1.0,r*1.06,r*.9,1,.02);C(g,c2,0,r*1.35,0,.02,r*1.2,r*.95,1,.02);B(g,0x3a2a33,0,r*.36,r*1.0,r*.42,r*.72,.12);return g}
for(let i=0;i<14;i++)tent(camp,(i%2?1:-1)*(9+rand()*22),-30-rand()*22,2.4+rand(),0xeadbb8,[0x64306f,0xb0602f,0x2f6f6c][i%3])
let hillC=(x,z)=>max(0,hypot(x,z)-55)*(.1+.45*fbm2(x*.03,z*.03,4))-1;terrain(camp,300,90,hillC,(x,z,y)=>new T.Color(y>12?0xb98f7d:0xc9a066).lerp(new T.Color(0x8f7a4a),vnoise(x*.1,z*.1)))

// 3: foot of the Alps
let foot=set(),footH=(x,z)=>s((-z-26)/62)*(16+74*ridge(x*.018+1,z*.018+6))+.6*fbm2(x*.15,z*.15)-.3
terrain(foot,300,250,footH,(()=>{let f=snowRock(footH,26,true);return (x,z,y)=>y<6?new T.Color(0x7d9a52).lerp(new T.Color(0x5f8045),vnoise(x*.3,z*.3)):f(x,z,y)})(),-30)
for(let i=0;i<46;i++){let x=rand()*70-35,z=-14-rand()*36;if(abs(x)<5&&z>-24)continue;pine(foot,x,footH(x,z+30)-.2,z,3+rand()*3.4,false)}
let grassF=makeGrass({seed:5,n:9000,tuft:[9,.35],place:r=>[(r()-.5)*22,8-r()*30],h:[.18,.5],w:[.03,.055],yAt:(x,z)=>footH(x,z+30),hue:[.2,.27],sat:[.4,.6],lig:[.32,.46]});foot.add(grassF)

// water helper
let water=(p,size,seg,c,amp=.16)=>{let g=new T.PlaneGeometry(size,size,seg,seg);g.rotateX(-PI/2);let m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,flatShading:true,roughness:.28,metalness:.08}));m.receiveShadow=true;p.add(m);let a=g.attributes.position,b=a.clone()
 let h=(x,z,t)=>amp*(sin(x*.9+t*2.1)+.8*sin(z*1.15-t*1.6+x*.4)+.5*sin((x+z)*2.1+t*3))
 return {m,h,up(t){for(let i=0;i<a.count;i++)a.setY(i,h(b.getX(i),b.getZ(i),t));a.needsUpdate=true;g.computeVertexNormals()}}}
// 4: Rhône
let river=set(),rw=water(river,90,110,0x3d94ad,.1)
let bankH=(x,z)=>s((-z-24)/10)*(1.6+12*fbm2(x*.05+3,z*.05,4)*s((-z-28)/40))-1.2;terrain(river,220,120,bankH,(x,z,y)=>new T.Color(y<.7?0xd6bf88:0x7f9f55).lerp(new T.Color(0x5e8148),vnoise(x*.2,z*.2)*.6),0)
for(let i=0;i<34;i++){let x=rand()*70-35,z=-34-rand()*20;tree(river,x,bankH(x,z)-.2,z,3.4+rand()*3,[0x5f8a45,0x86973f,0xb58a3c][i%3])}
let bankCrowd=crowd(river,90,{tunic:0xb0602f,metal:0xc98a45,spear:true});for(let i=0;i<90;i++)bankCrowd.set(i,rand()*44-22,bankH(0,-33)-.1,-31.5-rand()*2.5,rand()-.5)
let raft=group(river);for(let i=-7;i<=7;i++){let l=C(raft,i%2?0x8a5a3c:0x9a6846,i*.46,0,0,.24,.24,7.4+.3*(i%3),1,.05);l.rotation.x=PI/2}
B(raft,0x8a6a48,0,.27,0,6.6,.14,6.4);for(let i=0;i<60;i++)E(raft,[0x7a9a4c,0x8f7347,0x6a8a45][i%3],rand()*6.2-3.1,.33,rand()*6-3,.12+rand()*.24,.06+rand()*.07,.16)
for(let j of [-1,1])for(let i of [-1,1])C(raft,0x6d4633,i*3.1,.9,j*2.9,.09,.11,1.5,1,.1)
let splash=puffs(river,46,0xffffff),drops=Array.from({length:70},()=>{let o=E(river,0xd8f2fb,0,0,0,.05+rand()*.08);o.userData.p=[rand()*6.28,rand(),rand()];return o})
let spray=puffs(river,16,0xe8f7ff)

// 5: ledge
let ledge=set(),cliffMat=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1})
let cliff=(y0,hgt,z0)=>{let g=new T.PlaneGeometry(110,hgt,150,floor(hgt*1.5)),p=g.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i)+y0,n=ridge(x*.13+2,y*.045+z0,5),q=n*4.2-2.2;p.setXYZ(i,x+.5*vnoise(x,y),y,z0+(y0>0?-1:1)*0+q*cl(abs(y-(y0>0?0:-.4))/2.2)*(y0>0?1:1)-(y0>0?y*.16:y*.1*-1*-1))
 let k=new T.Color(y0>0?0x8a8098:0x6f6883).lerp(new T.Color(y0>0?0x5b5570:0x464260),vnoise(x*.55,y*.16)).lerp(new T.Color(0xf6f9ff),cl((vnoise(x*.42+3,y*.5+x*.2)-.66)*6)*(y0>0?1:.45));c.set([k.r,k.g,k.b],i*3)}g.setAttribute('color',new T.BufferAttribute(c,3));g.computeVertexNormals();let m=new T.Mesh(g,cliffMat);m.receiveShadow=true;m.castShadow=y0>0;ledge.add(m)}
cliff(26,52,-2.6);cliff(-22,44,1.9)
{let g=new T.PlaneGeometry(110,5.4,160,10);g.rotateX(-PI/2);let p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getZ(i);p.setY(i,.1*fbm2(x*.7,z*.7)-.05-(z>2.3?.5+vnoise(x*2,1)*.4:0));p.setZ(i,z-.35+(z>2.3?.5*vnoise(x*1.3,4)-.25:0))}g.computeVertexNormals();let lt=snowMat.map.clone();lt.repeat.set(34,1.7);lt.needsUpdate=true;let m=new T.Mesh(g,new T.MeshStandardMaterial({map:lt,roughness:1}));m.receiveShadow=true;ledge.add(m)}
let iceM=new T.MeshStandardMaterial({color:0x9fd4ec,roughness:.12,metalness:.15});for(let i=0;i<16;i++){let m=new T.Mesh(new T.CircleGeometry(.5+rand()*.8,9),iceM);m.rotation.x=-PI/2;m.position.set(rand()*26-13,.075,rand()*2.6-1.1);m.scale.x=1.6;ledge.add(m)}
for(let i=0;i<60;i++){let x=rand()*80-40,h=.5+rand()*1.7;C(ledge,0xd6ecf9,x,4+rand()*9-h/2,-1.5+rand()*.7,.13,.0,h)}
let rocksF=Array.from({length:9},(_,i)=>boulder(ledge,0,0,0,.45+rand()*.75)),snowPuff=puffs(ledge,60,0xffffff)
let farH=(x,z)=>-46+58*ridge(x*.022+7,z*.022)+0;terrain(ledge,300,110,farH,snowRock(farH,-20),150)
let ledgeCrowd=crowd(ledge,40,{tunic:0x4b7f7b,metal:0xb98848,shield:0x5d2a68,spear:true})

// 6: first sight of Italy
let top=set(),topH=(x,z)=>-s((-z-3.5)/14)*30+s((abs(x)-7)/20)*26*ridge(x*.04+2,z*.04)*s((z+34)/26)+.18*fbm2(x,z);terrain(top,220,220,topH,snowRock(topH,-7,true),0)
let italy=(x,z)=>-34+7*fbm2(x*.02,z*.02,4);let it=new T.Mesh(makeTerrain(620,120,italy,(x,z,y)=>{let f=vnoise(floor(x/16)*3.1,floor(z/13)*7.7);return new T.Color([0x86a84e,0xa9b457,0x6f9648,0xc9b965][floor(f*4)]).lerp(new T.Color(0x5f8a4a),vnoise(x*.08,z*.08)*.4)}),new T.MeshStandardMaterial({vertexColors:true,roughness:1}));it.position.z=-330;top.add(it)
{let pts=[];for(let i=0;i<=30;i++)pts.push(V(26*sin(i*.32)+8,-28.6,-55-i*13));let g=new T.TubeGeometry(new T.CatmullRomCurve3(pts),120,3.4,6);let m=new T.Mesh(g,new T.MeshBasicMaterial({color:0xcfe9f5}));m.scale.y=1;top.add(m)}
let topCrowd=crowd(top,34,{tunic:0x5d7f7c,metal:0x9a7a50,spear:true});for(let i=0;i<34;i++)topCrowd.set(i,(i%3-1)*1.7+rand(),.0,7+0*i,0)

// 7: marsh
let marsh=set(),mw=water(marsh,80,90,0x3f6158,.05);let reeds=makeGrass({seed:9,n:5200,tuft:[14,.4],place:r=>{let x=(r()-.5)*34,z=9-r()*34;return abs(x)<2.1&&z<12&&r()<.96?null:[x,z]},h:[.8,2.3],w:[.05,.09],hue:[.14,.22],sat:[.25,.45],lig:[.2,.36],bend:.12});marsh.add(reeds)
for(let i=0;i<22;i++){let x=(i%2?1:-1)*(4+rand()*13),z=-4-rand()*24,h=6+rand()*5,g=group(marsh,x,0,z);C(g,0x37414a,0,h/2,0,.08,.34,h);for(let k=0;k<5;k++){let b=group(g,0,h*(.45+k*.11),0);b.rotation.set(0,k*2.2,.95);C(b,0x37414a,0,.9,0,.015,.09,1.9)}}
let mist=Array.from({length:26},()=>{let o=puffs(marsh,1,0xb9cfc4)[0];o.visible=true;o.material.opacity=.13;o.userData.b=[rand()*26-13,.5+rand()*1.4,-rand()*20+3];o.scale.set(9,2.6,1);return o})

// 8 + 9: burning oxen
let night=set(),nh=(x,z)=>s((-z-14)/30)*12*(.5+fbm2(x*.05,z*.05))+.3*fbm2(x*.3,z*.3)-.15+s((abs(x)-12)/20)*8*fbm2(x*.07,z*.07+4);terrain(night,160,150,nh,(x,z,y)=>new T.Color(0x5d6a52).lerp(new T.Color(0x3f4a46),vnoise(x*.4,z*.4)))
let grassN=makeGrass({seed:15,n:6500,tuft:[8,.35],place:r=>[(r()-.5)*24,8-r()*24],h:[.15,.42],w:[.03,.055],yAt:nh,hue:[.14,.2],sat:[.25,.4],lig:[.24,.36]});night.add(grassN)
let hornF=cows.map((o,i)=>o.horns.map((h,j)=>{C(h,0x6b4a30,0,0,0,.12,.09,.34);B(h,0x8a633d,0,.03,0,.2,.06,.2);return fire(h,0,.12,0,.62,i<3&&j==0?14:0,5)}))
let far=new T.InstancedMesh(new T.ConeGeometry(.13,.55,6),new T.MeshBasicMaterial({color:0xffa53a}),340),farP=Array.from({length:340},()=>{let z=-16-rand()*34;return [(rand()-.5)*46,z,rand()]});night.add(far);far.frustumCulled=false
let sneak=crowd(night,26,{tunic:0x232842,metal:0x2c3350,shield:0x1d2036,spear:true,skin:0x3a3f5a})
let torch=group(H.limbs[1].palm);C(torch,0x6b4a30,0,.25,0,.05,.045,.95);C(torch,0x8a633d,0,.75,0,.12,.09,.25);fire(torch,0,.85,0,.55,9,6)
let dustN=puffs(night,30,0xb0846a)

// 10-11: Cannae
let cannae=set();plane(cannae,400,400,tex('#dcc07f',['#cdab66','#ead29a','#bd9a58'],12,26));let hillD=(x,z)=>max(0,hypot(x,z)-95)*(.05+.3*fbm2(x*.02,z*.02,4))-1.5;terrain(cannae,400,90,hillD,(x,z,y)=>new T.Color(0xc4a566).lerp(new T.Color(0x93995a),vnoise(x*.05,z*.05)))
let RN=1500,CN=900,romans=crowd(cannae,RN,{tunic:0xc4303a,metal:0xe0b058,shield:0x9c1f2b,crest:0xd8343f,spear:true}),punic=crowd(cannae,CN,{tunic:0x2f7f7b,metal:0xd9c9a0,shield:0xf3e6c4,spear:false})
let flags=Array.from({length:9},(_,i)=>{let g=group(cannae);C(g,0x5a3a2c,0,2.7,0,.05,.05,5.4);let f=B(g,0xb32a32,0,4.7,0,1.15,1.2,.05);B(g,gold,0,5.35,0,1.5,.09,.09);E(g,gold,0,5.65,0,.2,.26,.1);E(g,gold,0,4.72,.04,.24,.24,.03);E(g,0xb32a32,0,4.72,.06,.14,.14,.03);B(g,gold,0,4.2,.04,1.0,.06,.02);return g}),dustC=puffs(cannae,60,0xf0dcae)

// 12: rings on the floor of Carthage's senate house
let senate=set();plane(senate,30,30,tex('#c9b8b0',['#bba9a2','#d8c9c0','#ab9892'],19,3));for(let i=-4;i<=4;i++){B(senate,0x7b5b72,i*2.4,.012,0,.09,.02,30);B(senate,0x7b5b72,0,.012,i*2.4,30,.02,.09)}
for(let i=-3;i<=3;i++){C(senate,0xe0c9b4,i*2.7,4,-6,.46,.55,8,1,.02);B(senate,0xcdb09e,i*2.7,.25,-6,1.4,.5,1.4)}B(senate,0x6a3a4e,0,4,-8,40,12,.3);for(let i=0;i<3;i++)B(senate,0xb99c90,0,.2+i*.4,-3.6-i*.9,16,.4,.9)
for(let j of [-1,1]){C(senate,0x8b5a30,j*2.6,1.3,-2.9,.06,.1,2.6);C(senate,0x9c632f,j*2.6,2.7,-2.9,.4,.16,.3);fire(senate,j*2.6,2.8,-2.9,.8,9)}
let RGN=620,ringM=new T.InstancedMesh(new T.TorusGeometry(.1,.034,8,16),new T.MeshStandardMaterial({color:0xffc64a,metalness:.55,roughness:.28,emissive:0x6b3d05}),RGN);ringM.castShadow=true;ringM.frustumCulled=false;senate.add(ringM)
let ringP=Array.from({length:RGN},(_,i)=>{let k=i/RGN,rr=Math.sqrt(rand())*1.55,a=rand()*6.28;return {t:.05+k*1.75,a,r:rr,y:max(.04,(1-rr/1.6)*1.05*k**.6*(.75+.35*rand())),s:rand()*6,v:rand()}})
let basket=group(senate);C(basket,0xa06a3c,0,0,0,.62,.42,.8,1,.04);for(let i=0;i<4;i++)C(basket,i%2?0x8a5530:0xc28a50,0,-.3+i*.2,0,.5+i*.055,.47+i*.055,.1);let bk=C(basket,0xffc64a,0,.37,0,.55,.55,.06)

// 13: walls of Rome
let rome=set(),romeG=plane(rome,300,300,tex('#b9a860',['#a4954f','#cbbb77','#8d8547'],21,20));let wall=group(rome,0,0,-34)
for(let i=-9;i<=9;i++){B(wall,0xd1a083,i*6,4,0,6,8,2.4);for(let j=0;j<3;j++)B(wall,0xd9ab8d,i*6-2+j*2,8.5,.8,1.1,1.2,.7);if(i%3==0){B(wall,0xc2917a,i*6,5.8,.7,4,11.6,4);C(wall,0xa5523f,i*6,12.6,.7,.1,3.3,2)}for(let k=0;k<9;k++)B(wall,k%2?0xbb8d76:0xdcb296,i*6+(rand()-.5)*5,rand()*7,1.22,1.2+rand(),.42,.06)}
B(wall,0x6a4030,0,2.9,2.75,3,5.8,.2);for(let i=-2;i<=2;i++)B(wall,0x4e2f28,i*.6,2.9,2.88,.06,5.8,.05)
for(let i=0;i<42;i++){let x=rand()*88-44,h=2+rand()*4,z=-8-rand()*26;B(wall,[0xe0bfa0,0xd2a78b,0xe9d0b4][i%3],x,8+rand()*2-z*.09,z,3+rand()*4,h*2,4);let g=C(wall,0xb35a43,x,8+h+1.7-z*.09,z,.1,3.4,1.5);g.rotation.y=PI/4}
{let t=group(wall,9,16,-26);B(t,0xe9d9c4,0,0,0,11,1.4,7);for(let i=-3;i<=3;i++)C(t,0xf5ead8,i*1.6,3,3,.36,.42,5);B(t,0xe9d9c4,0,5.7,0,12,.8,8);let r=C(t,0xb35a43,0,7,0,.1,6.4,2.2);r.scale.z=.6}
let guard=crowd(rome,30,{tunic:0xc4303a,metal:0xe0b058,shield:0x9c1f2b,crest:0xd8343f,spear:true});for(let i=0;i<30;i++)guard.set(i,(i-14.5)*2.7,7.7,-34.3,0,.9)
rome.add(makeGrass({seed:33,n:7000,tuft:[8,.35],place:r=>[(r()-.5)*26,8-r()*26],h:[.15,.45],w:[.03,.055],hue:[.13,.2],sat:[.35,.5],lig:[.34,.48]}))
let romeCrowd=crowd(rome,40,{tunic:0x2f7f7b,metal:0xc98a45,shield:0x64306f,spear:true})

// 14: Zama
let zama=set();plane(zama,300,300,tex('#e2b270',['#d29a58','#f0c98d','#c48b4b'],25,22));terrain(zama,300,80,hillD,(x,z,y)=>new T.Color(0xd39a62).lerp(new T.Color(0xb87d55),vnoise(x*.06,z*.06)));let zR=crowd(zama,420,{tunic:0xc4303a,metal:0xe0b058,shield:0x9c1f2b,crest:0xd8343f,spear:true});for(let i=0;i<420;i++)zR.set(i,(i%30-14.5)*1.5+floor((i%30)/6)*1.8-3.6,0,-31-floor(i/30)*1.8,0)
let horns=rom.slice(4).map(r=>{let g=group(r.head,0,-.52,.98),pts=[];for(let i=0;i<=20;i++){let a=-.2+i*.225;pts.push(V(.0+.62*(1-cos(a))*1.0,-.62*sin(a)*-1,.16+.05*i*.2))}let c=new T.CatmullRomCurve3([V(0,0,0),V(.05,-.02,.4),V(.45,.05,.62),V(.95,.55,.5),V(1.0,1.25,.4),V(.55,1.75,.5),V(-.02,1.75,.75)]);let m=new T.Mesh(new T.TubeGeometry(c,50,.065,8),new T.MeshStandardMaterial({color:0xe6b04a,metalness:.4,roughness:.35}));g.add(m);let b=C(g,0xe6b04a,-.12,1.74,.86,.36,.07,.42);b.rotation.set(1.2,0,.6);g.visible=false;return {g,b}})
let dustZ=puffs(zama,70,0xf3d3a0)

// 15: snakes at sea
let sea=set(),sw=water(sea,120,130,0x2f86a6,.2);let ship=group(sea);
{let sh=new T.Shape();sh.moveTo(-9,0);sh.quadraticCurveTo(-8,2.6,0,2.6);sh.quadraticCurveTo(8,2.6,10,0);sh.quadraticCurveTo(8,-2.6,0,-2.6);sh.quadraticCurveTo(-8,-2.6,-9,0);for(let [d,k,c] of [[2,1,0x8a5539],[.35,1.03,0xc98a45],[.3,.97,0xb87c50]]){let g=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false,curveSegments:24});g.rotateX(PI/2);let m=new T.Mesh(g,std(c));m.scale.set(k,1,k);m.position.y=c==0x8a5539?.7:c==0xc98a45?.86:.9;m.castShadow=m.receiveShadow=true;ship.add(m)}
 for(let i=-15;i<=15;i++)B(ship,0x80502f,i*.55,.915,0,.035,.02,4.9*(1-(i/19)**4));C(ship,0x6b4330,-1.8,5.4,-1,.12,.17,9,1,.04);let sail=new T.PlaneGeometry(6,4.6,16,12),p=sail.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,-.7*cos(p.getX(i)/6*PI)*cos(p.getY(i)/4.6*PI*.9));sail.computeVertexNormals();let cv=document.createElement('canvas');cv.width=256;cv.height=196;let g=cv.getContext('2d');for(let i=0;i<8;i++){g.fillStyle=i%2?'#2f6fa0':'#f4ead2';g.fillRect(i*32,0,32,196)}let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;let sm=new T.Mesh(sail,new T.MeshStandardMaterial({map:tx,side:T.DoubleSide,roughness:1}));sm.position.set(-1.8,6.9,-1.2);sm.castShadow=true;ship.add(sm);let y=C(ship,0x6b4330,-1.8,9.2,-1.1,.09,.09,6.6);y.rotation.z=PI/2
 for(let i=-6;i<=6;i++)for(let j of [-1,1]){let q=2.45*(1-(i/7.6)**4);C(ship,0xc98a45,i*1.25,1.2,j*q,.05,.05,.65)}}
let ship2=ship.clone();ship2.position.set(-9,0,-34);ship2.rotation.y=.5;sea.add(ship2)
let jar=()=>{let g=group(sea);E(g,0xc06a3c,0,0,0,.36,.44,.36,.05);C(g,0xa3552f,0,.47,0,.2,.15,.2,1,.07);C(g,0xe8c79a,0,.1,0,.365,.365,.09);for(let j of [-1,1]){let h=new T.Mesh(new T.TorusGeometry(.14,.035,6,12),std(0xa3552f));h.position.set(j*.3,.33,0);g.add(h)}return g},jars=[0,1,2,3,4].map(jar)
let shards=Array.from({length:44},()=>{let o=B(sea,rand()>.5?0xc06a3c:0xa3552f,0,0,0,.16+rand()*.12,.05,.12+rand()*.12);o.userData.p=[rand()*6.28,rand(),rand()];return o})
let snake=(c,c2)=>{let g=group(sea),n=22,seg=[];for(let i=0;i<n;i++)seg.push(E(g,i%4<2?c:c2,0,0,0,.085*(1-.6*(i/n)**3),undefined,undefined,.12));let h=E(g,c,0,0,0,.125,.085,.16,.1);for(let j of [-1,1])E(h,0xfff1b0,j*.6,.5,.55,.24,.32,.2),E(h,ink,j*.66,.55,.72,.1,.18,.1);let tg=B(g,0xe0303a,0,0,0,.02,.012,.2);return {g,seg,h,tg}},snakes=[[0x4f8f3e,0x2f5f34],[0xc9a03a,0x6b4a22],[0x7a4a8a,0x4a2b5c],[0x4f8f3e,0xd3c24a],[0xb0502f,0x5c2b20],[0x3f7f7b,0x204a50]].map(c=>snake(...c))
let slither=(k,x,z,yaw,t,y=.93,rear=0)=>{let {g,seg,h,tg}=k;g.visible=true;g.position.set(x,y,z);g.rotation.y=yaw;let q=i=>{let u=i/seg.length;return V(.2*sin(i*.55-t*9)*(.4+u),.08+rear*max(0,1-u*2.6)**1.3*.95,-i*.1+rear*u*.2)};seg.forEach((o,i)=>o.position.copy(q(i)));let a=q(0);h.position.set(a.x,a.y+.02,a.z+.12);h.rotation.y=.3*cos(t*9);tg.visible=sin(t*14)>0;tg.position.set(a.x,a.y,a.z+.34)}
let seaSplash=puffs(sea,30,0xffffff)

// 16: the last room
let room=set();plane(room,20,20,tex('#6b5160',['#5c4553','#7a5f6d','#503c49'],29,3));for(let j=0;j<11;j++)for(let i=-5;i<=5;i++){if(abs(i*1.5+(j%2)*.75-1.9)<1.5&&j<8)continue;B(room,new T.Color(0x7d6270).multiplyScalar(.85+rand()*.3),i*1.5+(j%2)*.75,j*.68+.34,-3.4,1.46,.65,.4).receiveShadow=true}
let doorL=B(room,new T.MeshBasicMaterial({color:0xffb45e}),1.9,2.6,-3.9,3.4,5.6,.1),shade=[0,1,2].map(i=>{let g=group(room,1.2+i*.72,0,-3.3),m=new T.MeshBasicMaterial({color:0x1c1224});C(g,m,0,.95,0,.3,.42,1.9);E(g,m,0,2.25,0,.42,.45,.1);E(g,m,0,2.45,0,.47,.36,.1);B(g,m,0,2.95,0,.62,.3,.1);C(g,m,.42,2.2,0,.03,.03,4.2);C(g,m,.42,4.45,0,.0,.09,.4);return g})
let table=group(room,0,0,1.25);B(table,0x6d4636,0,.98,0,3.2,.14,1.2,.02);for(let i of [-1,1])B(table,0x573629,i*1.35,.48,0,.16,.95,.9);C(table,0xf2e3c2,-1.05,1.22,.1,.1,.11,.36);let candle=fire(table,-1.05,1.4,.1,.36,15,5);C(table,0x9c632f,-1.05,1.07,.1,.26,.2,.06)
let cup=group(table,.85,1.05,.12);C(cup,0xc98a45,0,.2,0,.17,.1,.26,1,.05);C(cup,0xc98a45,0,.03,0,.12,.15,.05)
let bigRing=group(scene);{let m=new T.Mesh(new T.TorusGeometry(.13,.035,10,24),new T.MeshStandardMaterial({color:0xffc64a,metalness:.5,roughness:.3,emissive:0x5a3305}));bigRing.add(m);E(bigRing,0x8c1f32,0,.16,0,.085,.06,.07,.1)}

// ---------- lighting presets ----------
const L={
 snow:{bg:'#c3d0e6',fog:.0135,sun:['#ffe3bd',3.1,-9,9,3],fill:['#cfe0ff','#8d86a8',1.55],rim:['#ffc58a',1.7,8,7,-9]},
 temple:{bg:'#2a2140',fog:.03,sun:['#8fa0e8',.95,-6,10,5],fill:['#8f86c8','#5a3a4a',1.25],rim:['#ff9d55',1.1,4,5,-6]},
 gold:{bg:'#f6cf9c',fog:.0085,sun:['#ffd092',3.4,8,8,6],fill:['#ffe6cf','#a87a78',1.45],rim:['#ffb070',1.5,-7,6,-8]},
 green:{bg:'#cfdcec',fog:.0042,sun:['#fff0d2',3.2,-8,11,6],fill:['#dfeaff','#8a9870',1.45],rim:['#ffe0b0',1.1,7,6,-8],box:16},
 river:{bg:'#d5e4ec',fog:.0065,sun:['#fff0d6',3.1,7,11,7],fill:['#dcebff','#6f98a0',1.5],rim:['#ffe6c0',1.1,-7,6,-8]},
 ledge:{bg:'#c7d3e6',fog:.007,sun:['#ffe9c8',3.4,-13,13,8],fill:['#cfdcff','#76708f',1.25],rim:['#ffd0a0',1.1,9,4,5],box:18},
 dawn:{bg:'#ffe0b8',fog:.0035,sun:['#ffd6a0',3.3,7,8,-3],fill:['#d9e4ff','#9a8aa6',1.75],rim:['#ffcf94',2,-6,6,-9]},
 marsh:{bg:'#7c9c94',fog:.034,sun:['#e4f2dc',2.1,-6,10,6],fill:['#bcd8d2','#566a68',1.6],rim:['#ffe2a8',1.3,6,6,-7]},
 night:{bg:'#2b3560',fog:.017,sun:['#93a9f0',1.35,-7,11,6],fill:['#7f92d6','#4a4058',1.35],rim:['#ffa25e',1.3,6,4,-7],box:14},
 dust:{bg:'#f0d8a8',fog:.0075,sun:['#fff0cc',3.2,-9,12,7],fill:['#fff0dc','#a88a78',1.5],rim:['#ffdca0',1.1,7,6,-8],box:20},
 senate:{bg:'#5a3a50',fog:.02,sun:['#ffd9a8',2.1,-6,10,7],fill:['#e8c8d8','#7a5a60',1.35],rim:['#ffb673',1.1,6,5,-5]},
 dusk:{bg:'#f0a878',fog:.0075,sun:['#ffbd84',3,-10,7,6],fill:['#f0cfd8','#93687a',1.45],rim:['#ff9d6a',1.7,7,5,-9],box:14},
 sea:{bg:'#cfe4ee',fog:.007,sun:['#fff2d8',3.2,8,12,8],fill:['#dcecff','#5f90a8',1.5],rim:['#ffe6c0',1.1,-7,6,-8],box:13},
 room:{bg:'#241a30',fog:.03,sun:['#8c93d8',.7,-5,8,6],fill:['#8d7fb0','#4c3344',1.05],rim:['#ffab5c',1.9,3,4,-6]}}

let all=[boy,dad,H1,H,old,...men,...rom]
let ele=(k,x,z,yaw,t,o={},y=0)=>{let e=el[k];e.root.visible=true;e.root.position.set(x,y,z);e.root.rotation.set(0,yaw,0);e.pose(t,o);return e}
let cow=(k,x,z,yaw,t,run=1,nod=0,y=0,lit=true)=>{let o=cows[k];o.root.visible=true;o.root.position.set(x,y,z);o.root.rotation.set(0,yaw,0);o.pose(t,run,nod);hornF[k].forEach(f=>f.visible=lit);return o}
let blinkAt=(d,a)=>abs(d-a)<.07
let shake=(k,t)=>{cam.position.x+=k*sin(t*61);cam.position.y+=k*.8*sin(t*47+1);}

function snowPass(p,k,blind){ // p: walk phase, k: 0 far .. 1 close
 light({...L.snow,box:13});pass.visible=sky.alps.visible=true
 let e=ele(0,0,0,.0+.03*sin(p*3),p,{ear:.55+.25*sin(p*5),curl:.1+.12*sin(p*2.2),mood:0,look:.06*sin(p*2)})
 H.face.blind=blind;mount(H,e,{mood:9,u:p,look:.1*sin(p*1.7),nod:.1})
 ele(2,-3.5,-7.6,.05,p+.3,{ear:.3});ele(3,3.7,-9.6,-.04,p+.6,{ear:.4});mount(men[0],el[2],{mood:7,u:p+.3});mount(men[1],el[3],{mood:0,u:p+.6})
 passCrowd.ms.forEach(m=>m.position.y=.09*abs(sin(p*6)))
 view(0,mix(4.35,4.45,k),mix(12.6,9.9,k),mix(.3,.02,k),mix(-.02,-.035,k),.6)
 cam.position.y=max(cam.position.y,1.1);snowfall(p*1.8,cam.position.x*.6,4,cam.position.z*.55,8)
 pass.children[0].position.x=0
}
const S=[
 d=>{snowPass(d*.52,.62+.38*d/2.5,false)},
 d=>{light(L.temple);temple.visible=true;let two=d>=2
  put(dad,1.02,-1.35,-.3,d<1.1?9:0,'idle',d*.4);put(boy,-1.18,.32,two?.35:.95,two?(d<2.75?3:9):7,'idle',d*.5)
  let r=s((d-.45)*1.7);reach(boy,1,mix(.55,.62,r),mix(.1,.42,r),mix(.2,.62,r),r>.6?0:1);boy.head.rotation.x+=two?-.16*s((d-2.3)*2):.12-.3*r*0;boy.head.rotation.y+=two?.12-.2*s((d-2.6)*1.6):-.25*(1-r)
  reach(dad,0,-.62,.42+.22*s(d*2),.62,2);dad.head.rotation.y-=.3;dad.head.rotation.x+=.2
  embers.forEach(o=>{let [a,b,c]=o.userData.p,k=(a+d*(.25+.3*b))%1;o.position.set(.2+(c-.5)*(1+k*2)+.2*sin(d*3+a*9),1.2+k*4.5,(b-.5)*1.2);o.visible=k<.95})
  key.color.set('#ffa050');key.position.set(.3,1.9,1.5);key.intensity=11+1.6*sin(d*17)
  if(!two)view(-.12,1.95,7.0-.4*d,-.1+.05*d,.04);else view(-1.02,1.55,4.0-.32*(d-2),.12-.05*(d-2),.02,.3)},
 d=>{light(L.gold);camp.visible=sky.gold.visible=true
  let u=d<1.5?.34+.2*d:.62+.33*s((d-1.5)*1.6);put(H1,0,0,d<1.5?-.1:.12,d<1.5?9:(d<2.1?9:1),'draw',min(u,.98),1.33)
  if(d>=1.5)H1.head.rotation.x-=.08
  let j=x=>.38*abs(sin(d*7.5+x*2.3))
  for(let i=0;i<260;i++){let x=(i%20-9.5)*1.5+.3*sin(i*7),z=-5-floor(i/20)*1.7;campCrowd.set(i,x,j(i)+floor(i/20)*.42+.5,z,.0)}campCrowd.done()
  for(let i=0;i<200;i++){let x=(i%20-9.7)*1.55+.8,z=-5.8-floor(i/20)*2.2;campCrowd2.set(i,x,j(i+.7)+floor(i/20)*.52+.65,z,0)}campCrowd2.done()
  men.slice(0,4).forEach((r,i)=>{let x=[-2.95,3.0,-2.5,2.6][i],z=[.6,.4,-3,-3.2][i];put(r,x,z,PI*0-sign(x)*.55,1,'idle',d+i*.2,j(i*1.7)*.7);let w=.55+.3*sin(d*9+i);reach(r,1,.62,w+.35,.35,3);reach(r,0,-.65,w+.2,.35,0)})
  if(d<1.5)view(0,3.55,10.6-.6*d,.16-.08*d,.03);else view(.3,3.95,8.6-.6*(d-1.5),-.2+.08*(d-1.5),-.08)},
 d=>{light(L.green);foot.visible=sky.day.visible=true
  if(d<1.5){put(H,-.9,1.2,PI+.12,9,'walk',d*.9);H.root.position.z=1.9-d*.9;ele(0,2.7,.2-d*.8,PI-.06,d*.5,{ear:.5});men.slice(0,3).forEach((r,i)=>put(r,-3.2-i*.4+(i==2?6.6+1.2:0),-1.2-i*1.4-d*.8,PI,0,'walk',d*.9+i*.3))
   let k=s(d/1.5);shot(.2,3.3+.9*k,11.4,0,mix(3.9,9.6,k),-9,mix(42,48,k))}
  else{let q=d-1.5;put(H,0,0,.05,q<.45?0:9,'idle',q*.5);H.head.rotation.x-=.22*(1-s(q*1.5));H.head.rotation.y+=.05
   ele(1,2.1,-3.8,-.35,.1,{amp:.1,mood:2,ear:.8,curl:.2,look:-.2});put(men[0],-1.75,-1.1,.35,q<.7?7:3,'idle',q);put(men[2],1.95,-1.25,-.3,q<.6?3:7,'idle',q+.4)
   men[0].head.rotation.y+=.7*s((q-.35)*4);men[2].head.rotation.y-=.75*s((q-.35)*4);men[2].head.rotation.x-=.15
   view(.05,2.75,7.4-.5*q,-.07+.05*q,-.05)}},
 d=>{light(L.river);river.visible=sky.day.visible=true;rw.up(d);let two=d>=2,hit=1.72
  let rk=.05*sin(d*3.4)+(d>1&&!two?-.16*s((d-1)*3)*(1-s((d-1.5)*2.2)):0);raft.position.set(two?2.1:0,.12,two?-8.5:0);raft.rotation.set(.02*sin(d*2.6),two?.25:.12,rk)
  let y=.45,e
  if(!two){let a=max(0,d-1.05),z=0;e=ele(1,.55+(a?2.9*a+.4*a*a:0),-.2+a*.7,-.35+a*.75,d*(a?1.5:.7),{amp:a?1.2:.28,mood:2,ear:.95+.05*sin(d*20),curl:s((d-.35)*2.2),nod:-.14*s(d*2),look:.25*sin(d*9)*(a?0:1)})
   e.root.position.y=.45+(a?3.6*a-7.2*a*a:0);e.root.rotation.z=-.62*s(a*1.6)-rk*.5*0+(a?0:rk);e.root.rotation.x=-.2*sin(min(PI,a*4.5))}
  else{let q=d-2;e=ele(1,-.95+.3*q,-.6+.75*q,.16,d*1.1,{amp:.8,mood:q<.5?2:0,ear:.55+.2*sin(d*5),curl:.98,nod:-.3,blink:blinkAt(q,.75)?1:0},-2.42+.08*sin(d*4))}
  put(H,two?1.35:-1.75,two?-7.2:1.15,two?.0:.75,two?1:(d<1?0:4),d>1.05&&!two?'startle':'idle',!two?min(.5,.17+(d-1.05)):d,.42);if(two)reach(H,1,.7,.95,.35,0)
  if(!two){H.head.rotation.y+=d>1.1?.35:0;put(men[1],-2.5,-1.7,.9,d<1?7:4,'idle',d,.42);H.root.rotation.z=men[1].root.rotation.z=rk}
  burst(splash,two?d-2+.5:d-hit,two?-.6:4.0,.1,two?.5:.6,two?{size:1.2,spread:2,rise:1,op:.35}:{size:3.1,spread:2.8,rise:4.4,life:.95,op:.95})
  drops.forEach(o=>{let [a,b,c]=o.userData.p,k=d-hit;o.visible=k>0&&k<1&&!two;if(o.visible)o.position.set(3.9+cos(a)*(1+3*b)*k*1.8,(4+5*c)*k-8*k*k,.6+sin(a)*(1+3*b)*k*1.4)})
  if(two){let tp=V();e.body.updateWorldMatrix(true,true);e.root.traverse(o=>{});let hd=e.head.children;tp.setFromMatrixPosition(hd[hd.length-1].matrixWorld);spray.forEach((o,i)=>{let k=((d*1.7+i/16)%1);o.visible=d-2>.35;o.position.set(tp.x+.35*k*sin(i*2.4),tp.y+1.7*k-1.1*k*k,tp.z+.35*k*cos(i*2.4));o.scale.setScalar(.16+k*.5);o.material.opacity=.7*(1-k)})}else spray.forEach(o=>o.visible=false)
  if(!two)view(.1+2.5*s((d-.95)*1.5),2.75,10.9+.6*s((d-.95)*1.5),-.16+.05*d,.1);else view(.05,1.25,8.7-.5*(d-2),.05,.1,.0)},
 d=>{light(d<2?L.ledge:{...L.ledge,fog:.03,box:12});ledge.visible=true;sky.alps.visible=d<2
  if(d<2){let w=d*.55
   ele(0,-1.6+w*1.5,.15,PI/2,w,{ear:.3});mount(H,el[0],{mood:9,u:w});ele(2,-7.6+w*1.5,.05,PI/2,w+.4,{ear:.25});ele(1,4.7+w*1.5,.1,PI/2,w+.7,{ear:.3});ele(3,10.8+w*1.5,.1,PI/2,w+.2,{ear:.3})
   for(let i=0;i<40;i++){let g=floor(i/5);ledgeCrowd.set(i,-26+g*6.05+(i%5)*.62+w*1.5+(g>3?.0:0)-.2,.05+.08*abs(sin(w*9+i)),.1+.5*(i%2),PI/2)}ledgeCrowd.done()
   rocksF.forEach((o,i)=>{let t0=-.55+i*.24,k=d-t0,x=[2.4,-4.5,6,-.2,-8,3.6,-3,8,.8][i],y0=21,hitT=Math.sqrt((y0-.6)/7);o.visible=k>0;if(k<hitT)o.position.set(x,y0-7*k*k,1.6+.3*sin(i));else{let b=k-hitT;o.position.set(x+b*sin(i*3)*2,.6+4.6*b-9*b*b,1.9+b*5.5)}o.rotation.set(k*5+i,k*3,k*2)})
   let k=(d-1.15+0)%3;burst(snowPuff,d-1.18,2.4,.4,1.8,{size:2.6,spread:3,rise:2.2,life:1.1,op:.85})
   view(.9-.3*d,1.9-.35*d,20.5-2.6*d,.3-.2*d,.1);snowfall(d,cam.position.x*.7,cam.position.y,cam.position.z*.6,11,3)}
  else{let q=d-2;ledgeCrowd.ms.forEach(m=>m.visible=false);rocksF.forEach(o=>o.visible=false)
   ele(0,-6.9+q*.75,.35,PI/2,q*.6,{ear:q>.55?.95:.4,mood:q>.5?2:0,curl:q>.6?.35:.1});mount(H,el[0],{mood:q<.55?9:4,u:q*.6,nod:.16})
   let r=men[1],t0=.42;if(q<t0)put(r,-2.9+q*1.6,.25,PI/2-.05,7,'walk',q*1.5,.03);else fall(r,q-t0,{x:-2.23,z:.25,y0:.98,up:2.5,dir:[1.75,.12],spin:-1.32,yaw:PI/2-.05,floorY:.55,g:10.5})
   r.spear.visible=q<t0;put(men[0],-4.9+q*.5,-1.0,PI/2,q<.6?0:4,'walk',q*.7)
   burst(snowPuff,q-1.0,-.8,.15,.3,{size:.9,spread:1.9,rise:.8,life:.7,op:.6})
   shot(7.7-.25*q,3.9,1.35,-3.6,3.05,-.1,51);if(q>1&&q<1.3)shake(.03*(1.3-q)*3,d);snowfall(d,2,3,0,6,4)}},
 d=>{light(L.dawn);top.visible=true;(d<1.5?sky.alps:sky.gold).visible=true
  if(d<1.5){put(H,-.1,0,.06,d<.75?6:3,'walk',d*.55);H.head.rotation.x+=.2-.24*s((d-.6)*2);H.head.rotation.z=.06*sin(d*4)
   for(let i=0;i<34;i++){let z=-3.2-i*1.05;topCrowd.set(i,(i%2?1:-1)*(1.5+.5*sin(i*5))+.4*sin(i),.0,-14-z,PI,.96,.2)}topCrowd.done();topCrowd.ms.forEach(m=>m.visible=true)
   put(men[0],-1.85,-1.7,.12,6,'walk',d*.5+.3);put(men[3],1.7,-2.2,-.1,8,'walk',d*.5);top.rotation.y=PI;top.position.z=-14
   view(0,2.75,7.6-.4*d,.06-.06*d,-.02);snowfall(d,0,3,1,6,1.6)}
  else{let q=d-1.5;top.rotation.y=0;top.position.z=0;topCrowd.ms.forEach(m=>m.visible=false);light({...L.dawn,fog:.0013,bg:'#fbe6c4',sun:['#ffe0b0',3.2,6,7,5]})
   put(H,-.75,-.3,PI-.35,1,'idle',q);H.head.rotation.y+=.2;ele(0,2.35,-.2,PI-.25,.1,{amp:.1,ear:.7,curl:.75*s(q*2)})
   view(.35,2.9+.2*q,9.8-.7*q,.05,.13)}},
 d=>{light(L.marsh);marsh.visible=true;mw.up(d*.8);let two=d>=1.5
  mist.forEach((o,i)=>{let [x,y,z]=o.userData.b;o.position.set(x+sin(d*.3+i)*1.5+d*.4,y,z)})
  if(!two){ele(0,.1+.05*sin(d*2),0,.12,d*.42,{amp:.7,ear:.3,curl:.05,blink:blinkAt(d,.6)},-.85);mount(H,el[0],{mood:6,u:d*.42,nod:.16+.05*sin(d*3),look:.1*sin(d*2)});H.head.rotation.z=.16*sin(d*2.4);H.face.draw(6,.62,0)
   put(men[2],-2.9,-2.5,.2,6,'walk',d*.5,-.75);put(men[0],2.95,-3.6,-.1,6,'walk',d*.5+.4,-.75);view(0,3.65,10.9-.6*d,.18-.1*d,-.02)}
  else{let q=d-1.5;ele(0,0,0,.05,.63+q*.42,{amp:.6,ear:.3,curl:0},-.85);mount(H,el[0],{mood:6,u:.63+q*.42,nod:.12-.2*s((q-.7)*2)});let shut=q<.85;H.face.blind=!shut;H.face.draw(q<.85?6:9,shut?1:0,shut?0:.03*sin(q*5));H.head.rotation.z=shut?.1*sin(q*9)*(1-q):0
   key.color.set('#ffe0a8');key.position.set(2,6,4.5);key.intensity=22;view(0,4.4,6.7-.45*q,.1-.07*q,-.02,.6)}},
 d=>{light(L.night);night.visible=true;sneak.ms.forEach(m=>m.visible=false);H.face.blind=true;let two=d>=2;farUpd(d,two?1:.0)
  if(!two){let lit=d>.72;key.color.set('#ff9a4a');key.position.set(.3,3.4,2.4);key.intensity=lit?14:7
   put(H,-1.05,-.1,.42,lit?10:9,'idle',d*.5);let k=s(d*1.7)*(1-.6*s((d-.9)*3));reach(H,1,mix(.6,.72,k),mix(.3,.62,k),.5,3);torch.visible=true;torch.rotation.z=PI-.5*k;H.head.rotation.y+=.12*s((d-1)*3)
   let o=cow(0,1.05,.35,-.5,.02,.05,-.1+.1*sin(d*2),0,lit);o.root.scale.setScalar(1.22);if(lit)o.head.rotation.x=-.32*s((d-.8)*5);cow(1,2.7,-2.2,-.6,.1,.05,0,0,d>1.25);cow(2,-3.1,-2.6,.5,.2,.05,.1,0,d>1.5);put(men[3],.35,-2.6,.1,1,'idle',d)
   view(.05,2.5,7.6-.45*d,.07-.05*d,.02)}
  else{let q=d-2;torch.visible=false;cows.forEach((_,i)=>{let row=floor(i/3),x=((i%3)-1)*2.1+(row%2?.9:-.2)+.3*sin(i*4);cow(i,x*(1+row*.12),-1.5-row*3.4+q*5.2,.12*sin(i*3),q*2.3+i*.27,1,0,nh(x,-1-row*3.4)*.5)})
   burst(dustN,.35+q*.5,0,.2,1,{size:2.6,spread:5,rise:1,life:2.2,op:.3});key.color.set('#ff9a4a');key.position.set(0,3,4);key.intensity=13
   shot(.4-.3*q,1.25,8.6,0,2.15,-3,50);shake(.022,d)}},
 d=>{light(L.night);night.visible=true;sneak.ms.forEach(m=>m.visible=true);farUpd(d+3,1);let o=cow(0,1.55,.8,-.62,.02,.06,.05*sin(d*7),.05,true);o.root.scale.setScalar(1.22)
  rom.slice(0,2).forEach((r,i)=>{let k=s(d*2.4),x=mix(-4.6,-.75,k)-i*1.25;put(r,x+(i?-.05:0),i?-1.5:.0,mix(1.2,.55,k),d<.5?9:d<1.2+.2*i?4:7,d<.42?'run':'idle',d<.42?d*2:d);r.shield.visible=false;r.spear.visible=true;reach(r,1,.62,.35,.4,3);r.head.rotation.y+=d>.6?.28:0;r.head.rotation.x+=d>.6?.1:0;if(i==0&&d>1.35)r.head.rotation.y-=.9*s((d-1.35)*4);if(i==1&&d>1.45)r.head.rotation.y+=.45*s((d-1.45)*4)})
  cow(1,3.1,-2.7,-1.1,.1,.05,.12,0,true);cow(2,-3.6,-4.8,1.2,.1,.05,0,0,true)
  for(let i=0;i<26;i++){let x=-15+i*.95+d*1.9;sneak.set(i,x,nh(x,-19)+.08*abs(sin(d*8+i)),-19,PI/2,.95,.12)}sneak.done()
  key.color.set('#ff9a4a');key.position.set(.3,3.2,3.2);key.intensity=13;view(-.2,2.3,8.9-.4*d,-.06+.05*d,.035)},
 d=>{light({...L.dust,box:24});cannae.visible=sky.dust.visible=true;helms(0xe0b058,0xd9c9a0);punic.ms.forEach(m=>m.visible=false);romans.ms.forEach(m=>m.visible=true)
  let z=d*1.5;rom.slice(0,5).forEach((r,i)=>{let x=(i-2)*1.72;put(r,x,z-abs(i-2)*.35,0,9,'walk',d*1.0+(i%2)*.02);reach(r,0,-.3,.12,.72,3);r.shield.visible=true;if(i<4)reach(r,1,.68,.2,.25,3)})
  for(let i=0;i<RN;i++){let c=i%50,w=floor(i/50);romans.set(i,(c-24.5)*1.55+floor(c/10)*.9-1.8,.1*abs(sin(d*PI*2+w*.0)),z-3.1-w*1.75,0)}romans.done()
  flags.forEach((g,i)=>{g.visible=true;g.position.set((i-4)*5.2+1.1,0,z-5.4-(i%3)*3);g.rotation.z=.05*sin(d*5+i)})
  burst(dustC,.5+d*.4,0,.1,z+1,{size:3,spread:11,rise:.8,life:2.8,op:.35});let k=s(d/2.5);shot(mix(-.6,.6,k),mix(2.1,10.5,k),z+mix(9.6,15.5,k),0,mix(3,3.3,k),z-mix(3,16,k),44)},
 d=>{light({...L.dust,box:34,fog:.002});cannae.visible=true;romans.ms.forEach(m=>m.visible=true);punic.ms.forEach(m=>m.visible=true)
  if(d<2.5){helms(0xc22b36,0xf6ecd2);flags.forEach(g=>g.visible=false);let k=s((d-.1)/1.5),w=s((d-.95)/1.35),Z=.46
   for(let i=0;i<RN;i++){let c=i%30,r=floor(i/30),x=(c-14.5)*.62*(1-.27*w),b=5.4*k*cos(x/9.2*1.35)*(r<25?max(0,1-(25-r)/34):1);romans.set(i,x+.06*sin(i*3+d*12)*w,0,(r-25)*.62*(1-.16*w)+b-2.4,w*(c<4?-1.3:c>25?1.3:r<4?PI:0),Z)}
   let n=0;for(let l=0;l<5;l++)for(let i=0;i<60;i++){let u=i/59*2-1;punic.set(n++,u*11.4*(1-.12*w),0,mix(17.2-4.6*(1-u*u),13.0+5.6*(1-u*u)-3.2*w*u*u,k)+l*.72,PI,Z+.03)}
   for(let sd of [-1,1])for(let l=0;l<5;l++)for(let i=0;i<34;i++)punic.set(n++,sd*(mix(12.6,8.0,w)+l*.72),0,mix(15.5-i*.36,12.2-i*.76,w),sd*-PI/2*w+PI*(1-w),Z+.03)
   for(let l=0;l<4;l++)for(let i=0;i<50;i++){let u=i/49*2-1,q=s((d-1.05)/.95);punic.set(n++,mix(sign(u||1)*15+u*2,u*10.4,q),0,mix(-22-l,-16.6-l*.78+1.5*u*u,q),0,Z+.05)}
   for(;n<CN;n++)punic.set(n,0,-50,0);romans.done();punic.done();burst(dustC,d-1.0,0,1,0,{size:5,spread:13,rise:1,life:2.4,op:.22})
   let D=80-9*d;cam.fov=42;cam.updateProjectionMatrix();cam.up.set(sin(.16-.1*d),0,-cos(.16-.1*d));cam.position.set(0,D,1.5);cam.lookAt(0,0,.5)}
  else{let q=d-2.5;light(L.dust);flags.forEach((g,i)=>{g.visible=i<3;g.position.set((i-1)*3.4,0,-4.5-i%2);g.rotation.z=.1*sin(q*6+i)})
   ;[0,1,2].forEach(i=>{let r=rom[i];put(r,(i-1)*1.75,i==1?.55:-.5,(i-1)*.5+.15*sin(q*5+i),[3,4,3][i],'idle',q*2);r.head.rotation.y+=.45*sin(q*6+i*2);r.shield.visible=i!=1;if(i!=1)reach(r,0,-.4,.2,.65,3);r.spear.visible=true;reach(r,1,.62,.2,.4,3)})
   helms(0xe0b058,0x2a5f63);let c=s(q*1.15),n=0;for(let i=0;i<RN;i++){let a=i*2.4,rr=1.9+Math.sqrt(i)*.36,x=rr*sin(a),z=-1.6+rr*cos(a)*.8;i<46&&z<-1.2?romans.set(i,x,.05*sin(q*9+i),z,a,.95):romans.set(i,0,-50,0)}
   for(let l=0;l<5;l++){let N=26+l*6;for(let i=0;i<N;i++){let a=i/N*2*PI+l*.1,rr=mix(7.4,4.7,c)+l*1.25,z=rr*cos(a)*1.05-.6;if(z>5.2)continue;punic.set(n++,rr*sin(a),.05*abs(sin(q*10+i))-(z>1.5?.9:0),z,a+PI,1)}}for(;n<CN;n++)punic.set(n,0,-50,0);romans.done();punic.done()
   burst(dustC,.6+q*.6,0,.2,0,{size:3,spread:7,rise:1,life:2.6,op:.3});view(0,2.35,11.2-1.0*q,.08-.1*q,.26);shake(.012,d)}},
 d=>{light(L.senate);senate.visible=true;let tilt=s(d*2.2)
  put(men[2],-1.35,-1.0,.62,9,'idle',d*.5);men[2].spear.visible=false;reach(men[2],1,.7,.62,.62,3);reach(men[2],0,.1,.42,.78,3);basket.position.set(-.32,2.05+.1*sin(d*9)*tilt,-.12);basket.rotation.set(.35*tilt,0,-1.95*tilt);bk.visible=d<1.6
  put(old,1.75,-1.9,-.32,d<.8?7:4,'idle',d);old.head.rotation.x+=.22;reach(old,0,-.55,.75*s((d-.7)*3)+.1,.5,0)
  let o=new T.Object3D;ringP.forEach((p,i)=>{let k=d-p.t,x=.35+p.r*cos(p.a),z=.45+p.r*sin(p.a)*.8;if(k<0)o.position.set(0,-9,0);else{let T0=.52,q=min(1,k/T0),b=max(0,k-T0);o.position.set(mix(.22,x,q),q<1?mix(2.05,p.y,q*q):p.y+max(0,1.1*b-5.5*b*b)*p.v,mix(0,z,q));let w=q<1?k*14:T0*14;o.rotation.set(q<1&&b<.2?p.s+w:PI/2+.45*sin(p.s),p.s,p.s*.3)}o.updateMatrix();ringM.setMatrixAt(i,o.matrix)});ringM.instanceMatrix.needsUpdate=true
  key.color.set('#ffd08a');key.position.set(.4,2.4,2.2);key.intensity=9;view(.1,2.15,7.9-.7*d,.05-.05*d,.12+.03*d,.0)},
 d=>{light(L.dusk);rome.visible=sky.gold.visible=true;H.face.blind=true
  if(d<1.5){put(H,-.35,0,PI+.1,9,'ride',d*.12);H.head.rotation.y+=.12;for(let i=0;i<40;i++)romeCrowd.set(i,(i%2?1:-1)*(2.7+(i%10>>1)*1.35),0,-.5-floor(i/10)*2,PI);romeCrowd.done();romeCrowd.ms.forEach(m=>m.visible=true);view(0,5.2+.3*d,13.6-1.2*d,.06,.03)}
  else{let q=d-1.5;romeCrowd.ms.forEach(m=>m.visible=true);for(let i=0;i<40;i++)romeCrowd.set(i,(i%2?1:-1)*(2.4+(i%10>>1)*1.35),0,-3-floor(i/10)*2,0);romeCrowd.done();rome.rotation.y=0
   put(H,0,0,.12-.1*q,q<.8?9:6,'ride',.2+q*.1);H.head.rotation.x+=-.12+.3*s((q-.75)*2.5);H.head.rotation.y-=.1;wall.visible=false;view(0,3.95,7.8-.5*q,-.1+.07*q,-.03)}
  wall.visible=d<1.5;guard.ms.forEach(m=>m.visible=d<1.5)},
 d=>{light({...L.dust,bg:'#f5cf98',sun:['#ffe6bc',3.3,-8,11,7],box:18});zama.visible=sky.dust.visible=true
  if(d<1){horns.forEach((h,i)=>{h.g.visible=true;let r=rom[4+i],p=1+.2*max(0,sin(d*20+i));put(r,i?1.3:-1.35,i?-.7:.2,i?-.28:.2,5,'idle',d);h.b.scale.set(p,p,p);r.shield.visible=false;reach(r,1,.6,.72,.62,3);reach(r,0,-.55,.55,.6,3);r.head.rotation.x-=.12;r.body.scale.setScalar(1+.02*sin(d*20))});view(.05,2.9,8.7-.7*d,.1-.1*d,-.04)}
  else{let q=d-1;H.face.blind=true;[0,1,2,3,4].forEach(k=>{let x=[1.35,-2.9,4.3,-5.6,7.4][k],z=[-10.5,-12.5,-15,-19,-21][k]+q*6.6;ele(k,x*(1-.05*q),z,.06*sin(k*3),q*1.35+k*.23,{amp:1.45,ear:1,curl:.55+.4*sin(q*6+k),mood:2,look:.12*sin(q*8+k)})})
   let t=s((q-.45)*4);put(H,-.55+.0*q,mix(1.0,1.0+3.2*max(0,q-.7),1),mix(PI,.12,t),q<.7?9:4,q>.75?'run':q>.4?'startle':'idle',q>.75?q*2.1:.3)
   burst(dustZ,.5+q*.55,0,.2,-13+q*6.4,{size:4.2,spread:9,rise:2,life:2.6,op:.4});view(.1,3.3,11.2-.2*q,.03,.05,1.0+2.4*max(0,q-.8));shake(.012+.016*q,d)}},
 d=>{light(L.sea);sea.visible=sky.day.visible=true;sw.up(d);let by=sw.h(0,0,d)*.5+.1;ship.position.y=by;ship.rotation.z=.02*sin(d*2);ship.rotation.y=.12;ship2.position.y=.1*sin(d*2)
  let land=[.55,.8,1.15,1.35,1.75],at=[[.3,.9],[2.0,-.4],[-1.5,1.4],[3.2,1.0],[.9,-1.2]]
  jars.forEach((g,i)=>{let k=d-land[i]+.95;g.visible=k>0&&k<.95;let u=k/.95,[x,z]=at[i];g.position.set(mix(x+7,x,u),by+1.2+5.6*u*(1-u)*1.9+(1-u)*2.2,mix(z+5,z,u));g.rotation.set(k*7,k*3,k*9)})
  shards.forEach((o,i)=>{let j=i%5,k=d-land[j],[a,b,c]=o.userData.p,[x,z]=at[j];o.visible=k>0;if(k>0){let f=min(k,.55);o.position.set(x+cos(a)*(1+2*b)*f*1.5,by+.95+max(0,(2+3.5*c)*f-8.5*f*f),z+sin(a)*(1+2*b)*f*1.2);o.rotation.set(f*14*b,f*9,f*11*c)}})
  snakes.forEach((q,i)=>{let j=i%5,k=d-land[j]-.05;if(k<0){q.g.visible=false;return}let [x,z]=at[j],yaw=[.2,-.9,.9,-.4,.5,.1][i];slither(q,x+sin(yaw)*k*.9+(i==5?.7:0),z+cos(yaw)*k*.7,yaw,d+i,by+.92,i%2==0?s(k*3)*.95:.12)})
  let r0=rom.length&&men[0],r1=men[4],r2=men[5];[men[0],men[4],men[5]].forEach(r=>r.spear.visible=false)
  let t0=1.0;if(d<t0){put(r1,-.95,.55,.45,d<.5?7:4,d>.55?'startle':'idle',d>.55?min(.5,.17+(d-.55)):d,by+.95)}else fall(r1,d-t0,{x:-.95,z:.6,y0:by+1.95,up:4.4,dir:[1.0,2.15],spin:1.9,yaw:-.3,floorY:-1.6,g:10.5})
  if(d>=t0)reach(r1,0,-.7,1.1,.2,0)
  let hop=max(0,d-.62);put(men[0],1.35,-.9,-.15,d<.55?0:4,d>.6?'startle':'idle',d>.6?.45:d,by+.95+(hop?.5*abs(sin(hop*8.5)):0))
  put(men[5],3.1,-.5,-.6,d<.8?7:3,d>1?'run':'idle',d>1?d*2.2:d,by+.95);if(d>1)men[5].root.position.x=3.1+0*(d-1),men[5].root.rotation.y+=.9*sin(d*5)
  burst(seaSplash,d-t0-1.1,.25,.1,3.2,{size:1.5,spread:1.9,rise:2.6,life:.8,op:.7})
  view(.3,2.45+by,10.6-.5*d,-.12+.06*d,.16,.4)},
 d=>{light(L.room);room.visible=true;let dead=s((d-2.3)/.65);put(old,-.35,0,.14,d<.9?0:d<1.7?6:11,'sit',.75);old.pr.seat.visible=false
  old.head.rotation.x+=.1+.12*s((d-.5)*2)*(1-s((d-1.5)*2))+.1*dead;old.head.rotation.y+=d<.6?.55*(1-s((d-.3)*4)):0;reach(old,1,.5,.42,.78,3);reach(old,0,-.45,.24,.8,1)
  old.limbs[1].palm.add(bigRing);bigRing.visible=true;bigRing.position.set(0,-.13,.1);bigRing.rotation.set(.2,.3*sin(d*2),PI)
  shade.forEach((g,i)=>{let a=s((d-.15-i*.22)*2.5);g.position.x=mix(3.9,1.1+i*.75,a);g.position.y=.05*abs(sin(d*8+i))*(a<1?1:0)})
  key.color.set('#ffb468');key.position.set(-1.1,2.6,2.6);key.intensity=11*(1-dead*.96);rim.intensity*=1-.6*dead;fill.intensity*=1-.45*dead;candle.scale.setScalar(.36*(1-.97*dead));candle.children.at(-1).visible=dead<.9
  view(.15,1.98,7.4-.5*d,-.06+.04*d,.06)},
 d=>{snowPass((d-4)*.52+0,mix(0,.62,s(d/4)),true)}]
let helms=(a,b)=>{romans.ms[2].material.color.setHex(a);punic.ms[2].material.color.setHex(b)}
function farUpd(t,on){far.visible=on>0;if(!on)return;let o=new T.Object3D;farP.forEach(([x,z,r],i)=>{let X=((x+t*(1.2+r)+23+46)%46)-23;o.position.set(X,nh(X,z)+1.25+.15*abs(sin(t*8+r*9)),z);o.scale.setScalar(.75+.35*sin(t*14+r*20));o.updateMatrix();far.setMatrixAt(i,o.matrix)});far.instanceMatrix.needsUpdate=true}
const sets=[pass,temple,camp,foot,river,ledge,top,marsh,night,cannae,senate,rome,zama,sea,room]

// ---------- text ----------
let cv=document.createElement('canvas');cv.width=1080;cv.height=1920;let c=cv.getContext('2d');const DARK='#1C1A16',OR='#EE7A3E'
let font=(w,z)=>c.font=`${w} ${z}px Mont`,txt=(q,x,y,col,lw)=>{c.lineJoin='round';c.strokeStyle=DARK;c.lineWidth=lw;if(lw)c.strokeText(q,x,y);c.fillStyle=col;c.fillText(q,x,y)}
function hud(t,yt){
 let n=cards.findLastIndex(q=>q[0]<=t+1e-6),[t0,k,v,p,sub]=cards[n],f=round30(t-t0),whole=n==0||n==cards.length-1,a=whole?1:min(1,f/6),lift=whole?0:16*max(0,1-f/9)**2
 if(yt&&n==cards.length-1)sub='His full story is|in *Histora. Link in bio'
 c.textBaseline='alphabetic';c.textAlign='left';c.globalAlpha=a;c.letterSpacing='3px';font(700,27);txt(k.toUpperCase(),76,236,'#fff',9)
 c.letterSpacing='-2px';let z=86;font(800,z);let w=c.measureText(v).width;if(w>640){z=floor(z*640/w);font(800,z)}txt(v,74,320+lift,'#fff',15)
 c.letterSpacing='0px';if(p){font(700,26);let w=c.measureText(p).width;c.fillStyle=OR;c.beginPath();c.roundRect(74,344,w+34,44,22);c.fill();c.fillStyle=DARK;c.fillText(p,91,375)}
 c.globalAlpha=.8;font(700,24);c.textAlign='right';txt('@gethistora',920,236,'#fff',8);c.textAlign='left'
 let lines=sub.replace('hate|Rome','hate Rome').split('|');c.letterSpacing='-1px';z=n==cards.length-1?53:60;font(800,z)
 let sp=c.measureText(' ').width+1,W=l=>l.split(' ').reduce((q,x)=>q+c.measureText(x.replace('*','')).width+sp,-sp),mw=max(...lines.map(W));if(mw>880){z=floor(z*880/mw);font(800,z);sp=c.measureText(' ').width+1}
 let i=0;lines.forEach((l,j)=>{let x=512-W(l)/2,y=1385+j*z*1.22;for(let q of l.split(' ')){let o=q[0]=='*';q=q.replace('*','');c.globalAlpha=whole?1:cl((f-2-i*3)/5);txt(q,x,y+(whole?0:12*(1-cl((f-2-i*3)/6))**2),o?OR:'#fff',13);x+=c.measureText(q).width+sp;i++}});c.globalAlpha=1;c.letterSpacing='0px'}
let round30=x=>Math.round(x*30)
await new FontFace('Mont','url(Montserrat.ttf)',{weight:'100 900'}).load().then(f=>document.fonts.add(f))

function draw(t){
 for(let g of sets)g.visible=false;for(let k in sky)sky[k].visible=false;for(let r of all){r.root.visible=false;free(r);if(r.spear)r.spear.visible=true;if(r.shield)r.shield.visible=true;r.body.scale.setScalar(1)}
 for(let e of el)e.root.visible=false;for(let o of cows){o.root.visible=false;o.root.scale.setScalar(1)}fl.visible=false;torch.visible=false;bigRing.visible=false;horns.forEach(h=>h.g.visible=false);H.face.blind=false;top.rotation.y=0;top.position.z=0;ledgeCrowd.ms.forEach(m=>m.visible=true)
 let n=cards.findLastIndex(q=>q[0]<=t+1e-6);burn(t);S[n](t-cards[n][0]);for(let k in sky)sky[k].position.copy(cam.position)
 R.render(scene,cam);c.globalAlpha=1;c.drawImage(R.domElement,0,0)
 let g=c.createRadialGradient(540,900,420,540,900,1250);g.addColorStop(0,'#1d103000');g.addColorStop(1,'#140c2a88');c.fillStyle=g;c.fillRect(0,0,1080,1920)
 g=c.createLinearGradient(0,0,0,470);g.addColorStop(0,'#140c2a66');g.addColorStop(1,'#140c2a00');c.fillStyle=g;c.fillRect(0,0,1080,470)
 return n}
window.frame=(i,arg)=>{
 if(i==9999){ // cover: title inside y 320-1600
  draw(1.9);light(L.snow);view(0,4.75,8.6,.1,-.05,.6);cam.position.y=max(cam.position.y,1);R.render(scene,cam);c.drawImage(R.domElement,0,0)
  let g=c.createLinearGradient(0,150,0,760);g.addColorStop(0,'#140c2a99');g.addColorStop(1,'#140c2a00');c.fillStyle=g;c.fillRect(0,0,1080,760)
  c.textAlign='center';c.textBaseline='alphabetic';for(let [q,y,col,z] of [['WHAT IF YOU WERE',445,'#fff',104],['HANNIBAL?',605,OR,168]]){c.font=`900 ${z}px Mont`;c.shadowColor='#0008';c.shadowBlur=16;c.shadowOffsetY=9;c.lineJoin='round';c.lineWidth=26;c.strokeStyle=DARK;c.strokeText(q,540,y,940);c.shadowColor='transparent';c.fillStyle=col;c.fillText(q,540,y,940)}
  return cv.toDataURL('image/png')}
 draw(i/30);if(arg!='clean')hud(i/30,arg=='yt');return cv.toDataURL('image/jpeg',.96)}
