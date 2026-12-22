import re
def sub(f,L):
    s=open(f,encoding='utf8',newline='').read()
    for a,b in L:
        n=s.count(a)
        if n!=1: print(f,'COUNT',n,a[:90])
        s=s.replace(a,b,1)
    open(f,'w',encoding='utf8',newline='').write(s)
sub('rig.js',[("if(!other)for(let [u,v]","if(!api.plain)for(let [u,v]"),("let api={blind:false,sing:1}","let api={blind:false,sing:1,plain:other}"),
 ("p.userData.other?ink:brown,0,0,0,.032)","p.userData.hair??(p.userData.other?ink:brown),0,0,0,.032)"),("head.userData.other=suit.other;","head.userData.other=suit.other;head.userData.hair=suit.hair;f.plain=suit.other||suit.plain;")])
sub('lib.js',[("H=V(x,y,z),d=S.distanceTo(H),L=.83","H=V(x,y,z),d=S.distanceTo(H),L=r.arm||.83"),(".42**2-(d/2)**2)))\n join(l.upper",".506*L)**2-(d/2)**2)))\n join(l.upper")])
s=open('lib.js',encoding='utf8').read();s=s.replace("Math.sqrt(max(0,.506*L)**2-(d/2)**2)))","Math.sqrt(max(0,(.506*L)**2-(d/2)**2)))");open('lib.js','w',encoding='utf8',newline='').write(s)
sub('costumes.js',[("export const tommy=(n,hat=true)=>({","export const tommy=(n,hat=true)=>({plain:n<5,hair:[0x3a2a24,undefined,0xa05a2c,0x2f2322,0xc79a52][n],"),
 ("export const german=(n,hat=true)=>({","export const german=(n,hat=true)=>({plain:true,hair:[0xdba94a,0x7a4a26,undefined,0x241c22,0xc98a3a,0xe0bd72][n],"),
 ("export const officer={","export const officer={plain:true,hair:0x33241e,"),("export const gofficer={","export const gofficer={plain:true,hair:0x55402f,"),("export const mother={","export const mother={plain:true,"),("export const civ=n=>({","export const civ=n=>({plain:true,hair:[0x33241e,0xb98a4a,undefined,0x6a3a24,0x8a4a2a][n],"),
 ("E(h,c,1.05*q*Math.sin(a),y,1.05*q*Math.cos(a),.15,.13,.11).rotation.y=a}for(let i=-3;i<=3;i++)E(h,c,i*.15,-.97,.5,.14,.15,.17)","E(h,c,1.0*q*Math.sin(a),y,1.0*q*Math.cos(a),.14,.125,.1).rotation.y=a}for(let i=-3;i<=3;i++)E(h,c,i*.13,-.95,.42,.13,.14,.17)")])
sub('sets.js',[("grass:'#59582e',grass2:'#6f6636',gtop:.35,",""),("line:-99,slope:.72,snowK:.86","line:-99,slope:1.0,snowK:.92"),
 ("float a=atan(q.z,q.x);float e=min(abs(fract(a*1.2732+.5)-.5),.5);float l=1.-smoothstep(.03,.06,e*length(q.xz));l=max(l,1.-smoothstep(.015,.035,abs(q.y)));","vec3 a=abs(q);vec2 u=a.x>a.y&&a.x>a.z?q.yz/a.x:a.y>a.z?q.zx/a.y:q.xy/a.z;float l=1.-smoothstep(.02,.05,abs(abs(u.x)-.36));l=max(l,1.-smoothstep(.03,.07,1.-max(abs(u.x),abs(u.y))));"),
 ("surf(0x9a5a2c","surf(0x8a5f3a"),("diffuseColor.rgb*=(.62+.6*s)*(1.-.75*l);gR=.6+.3*s;","diffuseColor.rgb*=(.5+.75*s)*(1.-.78*l);gR=.7+.2*s;"),("football,m,0,0,0,.36,.36,.36,.05","football,m,0,0,0,.34,.34,.34,.05"),("i*.045,.0,.352,.018,.13,.02","i*.04,.0,.335,.016,.1,.02"),
 ("[-4.6,-4.4],[-1.5,-4.9],[1.6,-4.9],[4.6,-4.4]","[-5.6,-7.4],[-1.9,-7.9],[1.9,-7.9],[5.6,-7.4]"),
 ("sign.add(m)}","sign.add(m)}")])
V=lambda a,b:(a,b)
sub('film.js',[
 # hook
 ("[[ger[0],-1.95,0],[ger[2],2.1,1]]","[[ger[0],-1.62,0],[ger[2],1.66,1]]"),("put(r,x,-24.6-k*.25,-x*.1,5,'idle',p*.4+k*.4,-.95)","put(r,x,-27.2-k*.3,-x*.07,5,'idle',p*.4+k*.4,-1.15)"),
 ("shot(.25-.4*c,1.95,-28.6+.25*c,0,1.75,z,34)","shot(.25-.4*c,2.35,-32.6+.35*c,0,2.35,z,31)"),
 # london
 ("view(0,2.15,6.5-.35*d,-.1+.06*d,.04,.2)","view(0,2.35,7.6-.4*d,-.1+.06*d,.03,.2)"),
 # mud
 ("view(-.05,-1.05,7.3-.35*d","view(-.05,-.75,8.0-.35*d"),
 ("view(0,.95,5.7-.3*min(d,hit),PI+.12-.06*d,.03,-.9)","view(0,1.35,6.6-.35*min(d,hit),PI+.12-.06*d,.03,-.9)"),("2.65+.9+3.1*q-4.6*q*q,-.6+1.15*q)","2.65-.1+3.7*q-4.4*q*q,-.6+.9*q)"),
 # lights
 ("shot(.35-.1*d,2.35+.08*d,6.6-.7*d,.1,1.35,-14,34)","xmas.forEach(g=>g.scale.setScalar(1.75));shot(.45-.1*d,3.3+.05*d,11.5-1.3*d,.25,2.6,-14,21)"),
 ("put(me,-.75,-.5,PI+.05","put(me,-.95,-.5,PI+.05"),("put(men[2],1.6,-.45","put(men[2],1.75,-.45"),
 ("setScalar(.085+.02*sin(d*14+o.position.x*40))","setScalar(.062+.014*sin(d*14+o.position.x*40))"),
 ("view(0,.95,5.4-.35*q,PI-.1+.05*q,.02,-.9)","view(0,1.4,6.3-.4*q,PI-.1+.05*q,.02,-.9)"),
 # song
 ("view(-.1,1.35,5.6-.3*(d-1.6)","view(-.1,1.7,6.3-.35*(d-1.6)"),("view(0,-.75,7.0-.35*d,.1-.07*d,.03,.2)","view(0,-.3,8.4-.45*d,.1-.07*d,.03,.2)"),
 ("view(0,1.75,8.2-.6*d,.12-.08*d,-.0,-41.2)","view(0,2.35,9.2-.7*d,.12-.08*d,-.0,-41.2)"),
 ("view(0,.95,5.6-.35*d,PI+.1-.06*d,.03,-.9)","view(0,1.35,6.4-.4*d,PI+.1-.06*d,.03,-.9)"),
 ("view(0,1.5,6.9,PI+.16-.08*d,-.02,-1.2)","view(0,2.0,8.2,PI+.16-.08*d,-.02,-1.2)"),
 ("put(me,.15,z,PI,7,'walk',q*.62","put(me,.85,z,PI,7,'walk',q*.62"),("put(fr,-.3,zf","put(fr,-.95,zf"),("shot(2.3-.5*q,3.6+.3*q,1.4-1.0*q,-.25,1.3,-13,36)","shot(1.0-.35*q,4.0+.3*q,4.2-1.2*q,-.1,1.75,-13,34)"),
 # handshake
 ("let x=mix(1.75,1.13,s(d/.6)),y0=G(0,-20)","let x=mix(1.8,1.24,s(d/.6)),y0=G(0,-20);me.arm=fr.arm=1.12"),
 ("mix(y0+1.0,hy,c),-19.42,c>.8?3:0);W(fr,0,mix(.75,.05,c),mix(y0+1.0,hy,c),-19.4,c>.8?3:0)","mix(y0+1.0,hy,c),mix(-19.4,-19.72,c),c>.8?3:0);W(fr,0,mix(.75,.05,c),mix(y0+1.0,hy,c),mix(-19.4,-19.68,c),c>.8?3:0)"),
 ("'idle',d*.5,y0);put(fr,x,-20,-.85,","'idle',d*.5,y0);put(fr,x,-20,-.6,"),("put(me,-x,-20,.85,","put(me,-x,-20,.6,"),
 ("view(0,2.0,6.2-.5*d,.12-.1*d,.03,-20)","view(0,2.45,7.3-.65*d,.12-.1*d,.03,-20)"),("view(0,2.5+.5*q,9.4+2.4*q","view(0,2.9+.4*q,10+2.4*q"),
 # graves
 ("[ger[0],-3.65,-23.9,.2]","[men[2],-3.5,-22.6,.75]"),("view(0,1.75,8.3-.45*d,.1-.07*d,.09,-21.5)","{let r=men[2],u=(d*1.15)%1,up=s(u*2.2)*(1-s((u-.55)*4));r.face.draw(9,0);r.head.rotation.x-=.1;spade.visible=true;spade.position.set(.42,mix(.0,.45,up),.75);spade.rotation.set(mix(-.5,-1.15,up),0,.35);reach(r,1,.6,mix(.35,.7,up),.5,3);reach(r,0,.2,mix(.0,.4,up),.72,3);burst(dirt,u*.87-.42,-2.4,.55,-21.0,{size:.35,spread:.5,rise:.3,life:.45,op:.95})}\n  view(0,2.35,9.4-.45*d,.1-.07*d,.08,-21.5)"),
 # swap
 ("view(0,1.85,5.7-.3*d,.05+.04*d,.02,-20)","view(0,2.35,7.0-.45*d,.05+.04*d,.02,-20)"),("view(.05,2.0,5.9-.35*q,-.08+.05*q,.02,-20)","view(.05,2.4,7.0-.45*q,-.08+.05*q,.02,-20)"),
 ("let sn=.72;put(me,-1.15,","let sn=.72;me.arm=1.05;put(me,-1.24,"),("put(fr,1.13,-20,-.75","put(fr,1.24,-20,-.7"),("put(me,-1.18,-20,.7,","put(me,-1.26,-20,.62,"),("put(fr,1.18,-20,-.62","put(fr,1.26,-20,-.55"),
 # barber
 ("put(b,-1.05,-20.55,.62","b.arm=1.15;put(b,-1.35,-20.7,.55"),("y0+.45);let sx","y0+.95);let sx"),("board.position.set(-2.35,G(-2.35,-22),-22);board.rotation.set(0,.22,.04)","board.position.set(1.75,G(1.75,-23),-23.4);board.rotation.set(0,-.12,.03);board.scale.setScalar(1.25)"),
 ("spikeLoose.position.set(1.95,y0-.12,-18.95)","spikeLoose.scale.setScalar(.9);spikeLoose.position.set(1.95,y0-.05,-20.3)"),("prop2.position.set(1.75,y0+.95,-20.4)","prop2.visible=false;prop2.position.set(1.75,y0+.95,-20.4)"),
 ("[[ger[2],2.75,1,0],[men[4],4.6,1,1],[ger[1],-4.4,7,2]]","[[ger[2],3.7,1,0],[men[4],5.6,1,1],[ger[1],-4.6,7,2]]"),("view(.05,2.25,7.1-.3*d,.12-.05*d,.04,-20.2)","view(0,2.65,8.3-.35*d,.1-.05*d,.04,-20.2)"),
 # football
 ("run(fr,bx+4.8-q*2.2,bz+1.0,-PI/2+.4,.2,1);",""),("me.fz.visible=fr.cap.visible=fr.scarf.visible=true\n   run(","me.fz.visible=true\n   run("),
 ("let t0=.62,x0=2.6,z0=-19.6","let t0=.6,x0=2.3,z0=-18.5"),("view(bx*.55+.35,2.2,9.6-.5*q,-.08+.06*q,.1,-19.8)","view(bx*.4+.45,2.55,11-.6*q,-.08+.06*q,.12,-19.8)"),
 ("put(fr,.15,-23,.05,9,'idle',q,Y);else","put(fr,.7,-23,-.05,9,'idle',q,Y);else"),("put(fr,.15+1.9*s(u*2),-23,.05,4,'idle',.3,Y+1.05*sin(PI*min(1,u*1.75))+.3*s(u*2));fr.root.rotation.z=-1.25*s(u*2.4);reach(fr,0,.2,1.45,.35,0);reach(fr,1,.62,1.3,.35,0)","put(fr,.7-.5*s(u*2),-23,-.05,u>.55?6:4,'idle',.3,Y+1.0*sin(PI*min(1,u*1.75))+.32*s(u*2));fr.root.rotation.z=1.2*s(u*2.4);reach(fr,0,-.62,1.3,.35,0);reach(fr,1,-.1,1.3,.4,0)"),
 ("mix(-1.2,-1.35,bq),mix(1.2,2.0,bq)","mix(-.6,-2.05,bq),mix(1.2,2.7,bq)"),("-1.35-.4*u,max(.4,2-4.5*u*u)","-2.05-.4*u,max(.4,2.7-4.5*u*u)"),
 ("capA.position.set(-2.6,G(-2.6,-23)-.45,-22.7);capB.position.set(2.8,G(2.8,-23)-.45,-22.7)","capA.scale.setScalar(.8);capB.scale.setScalar(.8);capA.position.set(-2.75,G(-2.6,-23)-.36,-23);capB.position.set(2.75,G(2.8,-23)-.36,-23)"),
 ("put(me,-2.9+.2*j,-19.6-.9*j,PI*.86,1","put(me,1.7,-20.6,-.5,1"),("view(0,2.0,8.4-.4*q,.06-.05*q,.04,-22.6)","view(0,2.75,10.6-.5*q,.06-.05*q,.05,-22.6)"),
 # dusk
 ("view(-.15,2.1,7.2-.3*d,.12-.05*d,.05,-13)","view(-.15,2.6,8.4-.4*d,.12-.05*d,.04,-13)"),
 # flags
 ("put(off,1.05,-2.2","put(off,1.5,-2.2"),("flagA.position.set(-1.35,-.25,-2.9)","flagA.scale.setScalar(.8);flagA.position.set(-1.05,.2,-2.7)"),("shot(-.35,1.9,-13.4+.5*d,-.15,2.25,-2.3,42)","shot(.15,2.3,-15.6+.55*d,.15,2.75,-2.3,42)"),
 ("flagB.position.set(-1.15,-.1,-41.3)","flagB.scale.setScalar(.8);flagB.position.set(-1.0,.2,-41.5)"),("put(goff,1.75,-42","put(goff,1.55,-42"),("view(.1,2.1,8.6-.4*q,.06-.04*q,.02,-41.5)","view(-.1,2.7,10-.5*q,.06-.04*q,.0,-41.5)"),
 # aim
 ("view(0,1.0,5.0-.5*d,PI+.05-.04*d,.03,-.9)","view(0,1.4,6.1-.65*d,PI+.05-.04*d,.03,-.9)"),
 ("fr.cap.visible=false;fr.fz.visible=true;fr.scarf.visible=true;put(ger[0],-3.1","fr.cap.visible=false;fr.helm.visible=true;fr.face.draw(q<.95?6:3,0,0);fr.scarf.visible=true;put(ger[0],-3.1"),("mix(-2.6,-.92,up)","mix(-2.6,-.62,up)"),
 ("1.32+.1*w*cos(q*2.3),5.4-.5*q,0,.01,-42.6)","1.75+.1*w*cos(q*2.3),6.9-.8*q,0,.01,-42.6)"),
 ("B(sight,g,0,-.42,-1.2,.17,.42,1.0);for(let j of [-1,1])B(sight,m,j*.085,-.175,-.72,.09,.07,.05);B(sight,m,0,-.27,-.72,.3,.14,.05)","{let b=C(sight,g,0,-.255,-1.0,.03,.05,1.1);b.rotation.x=PI/2-.03;for(let j of [-1,1])B(sight,m,j*.04,-.2,-.8,.04,.045,.04);B(sight,m,0,-.245,-.8,.12,.05,.04);B(sight,g,0,-.42,-.8,.075,.3,.4)}"),
 ("fr.scarf=shade(K.scarf(fr.body))","fr.scarf=shade(K.scarf(fr.body));fr.helm=shade(K.spiked(fr.head))"),
 ("for(let r of [me,fr])r.cap","fr.helm.visible=false;for(let r of all)r.arm=0;xmas.forEach(g=>g.scale.setScalar(1));for(let r of [me,fr])r.cap"),
 # last picture
 ("football.position.set(.35,G(.35,-19.6)+.33,-19.6)","football.position.set(.2,G(.2,-19.6)+.33,-19.6)"),("snowfall(d,0,1.5,-16.5,6)","snowfall(d,0,1.5,-21,6)"),("shot(-.4+.15*d,1.0+.05*d,-15.6-.35*d,.1,1.35,-22,40)","shot(-.25+.1*d,1.25+.05*d,-13.6-.5*d,.0,1.55,-22,36)"),
])
