exec(open('edit1.py',encoding='utf8').read().split("sub('rig.js'")[0])
sub('film.js',[
 ("s((d-1.75)*2.4)","s((d-1.55)*3)"),("-1.75*dn+1.22*pk","-1.75*dn+1.72*pk"),
 ("reach(off,1,.98,1.02+.1*rk,.2,3);pistol.rotation.set(0,0,PI+.2*rk)","off.arm=1.5;reach(off,1,1.38,1.5+.12*rk,.25,3);pistol.scale.setScalar(1.35);pistol.rotation.set(0,0,PI+.25*rk)"),
 ("V(0,-.62,0)).add(V(0,1.15,0))","V(0,0,0)).add(V(0,.78,.0))"),("flash.scale.setScalar(1.3-6*l)","flash.scale.setScalar(2.3-10*l)"),("tp.y+.75,tp.z,{size:.6,spread:.5,rise:1.1,life:.6,op:.6}","tp.y+.8,tp.z,{size:.8,spread:.6,rise:1.2,life:.7,op:.8}"),
 ("fr.scarf.visible=q>.3;me.scarf.visible=q<=.3;","fr.scarf.visible=q>.52;me.scarf.visible=q<=.14;scarfL.visible=q>.14&&q<=.52;{let k=s((q-.14)/.38);scarfL.position.set(mix(-1.2,1.2,k),y0+.95+.12*sin(PI*k),-20+.75*sin(PI*k));scarfL.rotation.set(0,mix(.62,-.55,k),0)}"),
 ("let props=[","let scarfL=group(front);shade(K.scarf(scarfL));let props=[scarfL,"),
 ("G(1.75,-23)+.95","G(1.75,-23)+1.35"),("floorY:G(x0,z0)+.5,g","floorY:G(x0,z0)+.62,g"),
 ("mix(-2.6,-.1,up)","mix(-2.6,-.25,up)"),("2.0+.1*w*cos(q*2.3),7.6-1.0*q","2.35+.1*w*cos(q*2.3),7.9-1.0*q"),("view(0,2.0,8.2,PI+.16","view(0,2.55,9,PI+.16"),
])
