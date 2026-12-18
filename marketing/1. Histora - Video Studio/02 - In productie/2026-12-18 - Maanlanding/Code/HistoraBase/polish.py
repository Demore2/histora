from pathlib import Path
p=Path('edit.js');s=p.read_text()
s=s.replace("if(j===8)paper(u)","""if(j===8)paper(u)
else if(j===15||j===22) radio(j,u)""").replace("j===4||j===16||j===22?6:4.15","j===4||j===16||j===22?6:j===32?5.1:4.15").replace("if(j===5){","""if(j===5){""").replace("if(j===6||j===13) circuits", "if(j===6||j===13) circuits").replace("if(j===5){let f","if(j===5){let f")
s=s.replace("if(j===0){","if(j===0){").replace("0,1.94","0,2.13").replace("Y+6,17.8-u,X,Y+3.8","Y+6,17.8-u,X,Y+3.52").replace("X-9+5*u,13,17,X,4","X-9+5*u,13,17,X,Y+2.55").replace("12-3*u,6,9","10-3*u,6,14").replace("X+7,17,15-u*3,X,Y+2","X+7,17,16-u*2,X,Y+2.8").replace("j===12?-.12+.11*v:0","j===12?-.12+.11*v:j===0?.12-.09*v:0").replace("j===23?930:823","j===23?944:823").replace("else if(j===24)view(S,-8+3*u,7,13","else if(j===24)view(S,-8+3*u,7,16")
s=s.replace("if(j===23||j===24)", """if(j===1||j===5){let x=j===1?528:550;g.shadowColor='#ff6332';g.shadowBlur=44;g.globalAlpha=.7+.3*sin(t*9);label('PROGRAM ALARM',x,244,64,'#ff8156',840,13);g.globalAlpha=1;g.shadowBlur=0}
if(j===23||j===24)""").replace("label(j===5?'PROGRAM ALARM':'GUIDANCE'","label(j===5?'OVERLOAD':'GUIDANCE'")
s=s.replace("if(q>.09","if(q>.09")
p.write_text(s)
p=Path('moon.js');s=p.read_text().replace("new T.HemisphereLight('#a3baff','#756697',.56)","new T.HemisphereLight('#bbcdff','#9f90be',.87)").replace("new T.IcosahedronGeometry(1,0)","new T.DodecahedronGeometry(1,0)").replace("a.scale.set(1.48,1.36,1.25)","a.scale.set(1.32,1.19,1.14)")
p.write_text(s)
p=Path('people.js');s=p.read_text().replace("g=sheet.getContext", "g=sheet.getContext").replace("let a=i>0&&!A?", "let a=i>0&&!A?").replace("if(!a){for","if(!a){for")
s=s.replace("0,-285,80","0,-285,80").replace("let c=type===2?'#ff4328':'#62caff'","let c=(type===2?t<30.52:t<55.52)?'#555861':type===2?'#ff4328':'#62caff'")
p.write_text(s)

