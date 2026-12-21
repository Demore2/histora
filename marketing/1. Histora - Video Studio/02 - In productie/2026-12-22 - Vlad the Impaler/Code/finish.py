from pathlib import Path
p=Path('dracula.js')
s=p.read_text()
for a,b in [
('n==12?.046','n==12?.037'),('10+7*u,-.46+.95*u,.09+.48*u,-13','17+10*u,-.46+.95*u,.12+.46*u,-11'),('-6-rand()*52','-14-rand()*52'),
('V.head.rotation.x-=.12','V.head.rotation.x-=.164;V.face.draw(12,0,-.045+.08*u);V.head.children.forEach(o=>{if(Math.abs(o.position.y+.421)<.002)o.rotation.z=.16*Math.sign(o.position.x)})'),
('if(n==6||n==7){','if(n==6||n==7){V.head.children.forEach(o=>{if(Math.abs(o.position.y+.421)<.002)o.rotation.z=-.245*Math.sign(o.position.x)})'),
('view(0,1.93,8.87-1.2*u,.13-.22*u,.29,2.1)','view(0,1.44,11.87-2.2*u,.15-.27*u,.64,2.1)'),
('view(0,2.28,7.77-2.73*u,-.09,.04,-.2)','view(0,2.28,10.5-4.1*u,-.09,.095,-.2)'),
('let rat=group','let rat=group'),
('old.head.rotation.x+=.33*u','old.head.rotation.x+=.33*u;old.head.children.forEach(o=>{if(o.position.y<-.6&&Math.abs(o.position.x)>.8)o.scale.y=.23+.37*u})'),
('view(0,1.93,7.44-1.31*u,.13-.22*u,.05)','view(0,1.93,7.44-1.18*u,.032-.06*u,.05)'),
('let desk=sets[15]','let desk=sets[15]'),
('let bat=group(desk)','B(desk,0x263957,0,3,-2.14,10,8,.1);let rain=Array.from({length:135},()=>B(desk,0x697b92,rand()*6-3,0,-2.07,.009,.16,.01));let bat=group(desk)'),
('bat.position.set(-2+4*d,2.62','rain.forEach((a,i)=>a.position.y=6-(i*.357+t*5)%6);bat.position.set(-1.52+3.1*d,2.62'),
('5.41-1.31*u','5.41-.72*u'),
('view(0,1.02,5.93-2*u','view(0,.69,6.11-1.44*u'),
('shadow.scale.setScalar','shadow.scale.setScalar'),
('let child=!n,r=child?boy:V','let child=!n,r=child?boy:V'),
('if(cover){','if(cover){')]:s=s.replace(a,b)
p.write_text(s)
