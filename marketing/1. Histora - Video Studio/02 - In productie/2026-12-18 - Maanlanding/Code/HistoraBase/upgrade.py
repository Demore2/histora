from pathlib import Path
def edit(f,*pairs):
 p=Path(f);s=p.read_text(encoding="utf8")
 for a,b in pairs:
  assert a in s,a
  s=s.replace(a,b)
 p.write_text(s,encoding="utf8")
edit('moon.js',('antialias:true','alpha:true,antialias:true'),("0,0,0);land.castShadow", "0,0,0);land.castShadow"),("0,1.79","0,1.79"))
edit('people.js',('486,96','1176,376'),('o(\'#ffdec1\',27',"""l(K,189,315,-40,1120,392);l('#b1c8de',165,315,-40,1120,392);o('#ffdec1',27"""),('540,939,1+.12*u','540,823,.95+.09*u'),('0,402','0,375'),('if(!a)p',"""if(!a){for(let i=-3;i<=3;i++)l('#a48875',3,i*6,-57+Math.abs(i),i*6+5,-61+Math.abs(i))}
if(!a)p"""),('face(J);end()',"""face(J);end();lit(A)"""),('astronaut=A',"""g=sheet.getContext('2d');g.clearRect(0,0,1080,1920);g.lineJoin=g.lineCap='round';astronaut=A"""))
edit('edit.js',('Y+6,15.6-u','Y+6,17.8-u'),('X-6+3*u','X-5+3*u'),('X-9+5*u,13,15','X-9+5*u,13,17'),("if(j===5||j===6)", "if(j===5||j===6)"),('panel(j===14',"""if(j===6||j===13) circuits(j,u);else panel(j===14"""),('if(j===5||j===6){','if(j===5){'),('if(j===8)paper', 'if(j===8)paper'),("if(q>.09","if(q>.09"),('j===23?910:823','j===23?930:823'),('person(530+55*sin(j)','person(530+55*sin(j)'),('j===32?(u<.36?19:10)','j===32?(u<.36?19:10)'),('M.visible=', 'M.visible='))
edit('run.cjs',("read('edit.js')","read('edit.js'),read('detail.js')"),("blink<.077&&override<0","blink<.077&&override<0") if False else ("look+=2.6*sin(t*3)","look+=3.2*sin(t*3)"))

