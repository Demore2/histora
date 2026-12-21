p='Code/life.js'
f=open(p,encoding='utf8').read()
for a,b in [
('1.93,-13,-1.34','1.77,-13,1.39'),('position.y=.91;shade.root.scale.setScalar(.96)','position.y=.94;shade.root.scale.setScalar(.94)'),('-.452,0,.12','-.391,0,.12'),('2.73,5.63-.23*u','2.99,5.69-.25*u'),('2.73,7.23-.8*(d-2)','2.99,7.23-.77*(d-2)'),('-.025,.022','-.036,.018'),
('a.position.set((i%2?1:-1)*(1.19+i*.46)','a.rotation.y=-.71;a.position.set((i%2?1:-1)*(1.69+i*.41)'),('view(.06,1.61,6.87,.14+u*.48,.18','view(-.14,1.54,8.52,.23+u*.57,.21'),('view(-.35,1.04,4.67,.11,.17)','view(.06,1.04,5.47,.11,.17)'),
('pool.visible=false','water.visible=false;waves.forEach(o=>o.visible=false)'),('water.position.y=2.01','water.visible=true;waves.forEach(o=>o.visible=true);water.position.y=1.99'),('-.81,Math.max(0,d-1.03)*4.3','-.81,Math.max(0,d-1.03)*6.46'),('guard,1.09+.64*fall','guard,.99+.64*fall'),('-.54*(1-fall)','-.66*(1-fall)'),('if(d<1)view(.04,1.92,7.36,.1-.19*d,.02)','if(d<1)view(.04,1.88,7.88,.39-.58*d,.06)'),('else view(-.81,1.73,6.19,-.45,.03,boy.root.position.z)','else view(-.81,1.68,6.95,-.91+.49*(d-1),.015,boy.root.position.z)'),
('view(0,2.6,10.73-(d-2)*.94,.37-.28*(d-2),-.11)','view(0,3.21,12.36-(d-2)*.77,.67-.43*(d-2),.069)'),
('view(0,3.27,10.74,.22-.17*(d-2),0)','view(0,3.27,11.44,.55-.34*(d-2),0)'),
('cap.position.y=.69*(1-k)','cap.position.y=.45*(1-k)'),('v(l.i*.91,1.67,.35)','v(l.i*.968,2.28+.28*(1-s(d)),.35)'),('v(l.i*1.04,.91,.12)','v(l.i*1.04,1.27,.12)'),
('view(0,4.1,14.3-1.28*d,.09,.13)','view(0,5.4,16.3-1.28*d,.21-.18*d,.12)'),('view(0,2.61,7.64+.73*(d-2),.08,-.14,-4)','view(0,2.61,7.64+.73*(d-2),-.41+.18*(d-2),-.14,-4)'),
('view(.32,.54+.66*(1-drop),2.79,-.26,.56,1)','view(.37,.32+.88*(1-drop),2.41,-.26,.42,1)'),('view(0,2.55,5.49-.55*(d-2)','view(0,2.6,6.44-.5*(d-2)'),
('ride(K,0,0,.24,9,t)','ride(K,0,0,.24,9,41+Math.max(0,d-1.57))'),('else view(.13,3.25,10+(d-2)*2.1,.37+.31*(d-2),.17+.12*(d-2))','else view(.13,3.11,11+(d-2)*1.31,1.42-.51*(d-2),.041+.078*(d-2))'),
('view(0,3.44,11.06,.11,.16','view(0,3.44,11.06,.19,.16'),
('if(n==13)fill.intensity','if(n==13)fill.intensity'),('B(p,hall?0x493850','B(p,wood,0,6.13,0,19,.14,18);B(p,hall?0x493850'),
('B(ruins,0xcd925c','B(ruins,0xcd925c'),
('0x392329,0x603936','0x392329,0x603936'),('0xb9b4a8','0xd3cfc5'),
('if(n==0||n==14&&second){','if(n==0||n==14&&second){'),
('if(n==9){\n gers','if(n==9){\n for(let [j,r] of [[-1,line[0]],[1,line[1]]])ride(r,j*2.17,-2.14-2.27*d,PI,9,t+j*.22)\n gers'),
('if(n==12){\n if(!second)','if(n==12){\n if(!second)'),
('if(n==6&&second||n==7&&second||n==11&&second){','if(n==6&&second||n==7&&second||n==11&&second){')]:f=f.replace(a,b)
open(p,'w',encoding='utf8').write(f)

