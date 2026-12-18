from pathlib import Path
def read(n):return Path(n).read_text(encoding='utf8')
def out(n,s):Path(n).write_text(s,encoding='utf8')
s=read('run.cjs').replace('framesV1','frames13').replace('omslag-v1.png','omslag-v1.3.png').replace("read('people.js')","read('cast13.js')").replace("read('edit.js'),read('detail.js')","read('cut13.js'),read('detail.js'),read('eagle13.js')")
s=s.replace("look+=3.2*sin(t*3);tilt+=.05*b;", "look+=3.2*sin(t*3);tilt+=.05*b;if(t<2.14){look=0;dy=0;tilt=.03*b;H=21}if(astronaut===1){H*=.7;look*=.68;skew=2;tilt-=.04;}").replace("+'\\nheadset();", """.replace('o(crew?', 'if(astronaut===1){p("#f8d7b6",[-60,-30,-44,-55,40,-54,60,-26,57,20,37,53,13,62,-21,60,-51,38,-62,5],5);l("#bb8166",2,-47,17,-37,21);l("#bb8166",2,47,17,37,21)}else o(crew?').replace('o(K,a,d,J','if(astronaut===1)o("#477499",a,d,9,9);o(K,a,d,J')+'\\nheadset();""")
out('render13.cjs',s)
s=read('people.js').replace("a?'#795344'","a?'#805232'").replace('[-65,6,-68,-28,-48,-53,-22,-62,21,-61,56,-47,68,-20,64,7,52,-19,30,-40,-10,-29,-48,-26]', '[-59,7,-66,-21,-57,-45,-18,-64,21,-67,50,-51,63,-29,59,3,49,-7,42,-30,29,-43,3,-40,-29,-36,-46,-26,-51,2]')
s=s.replace('if(!a){for',"""if(a){l('#bd8754',3,-53,-32,-21,-50,20,-57);l('#b3784c',2,-40,-31,-14,-44,17,-51);l('#744233',3,28,-51,43,-35,50,-19);l('#b98162',2,-23,-27,20,-30);l('#c29778',2,-20,29,-28,37);l('#c29778',2,20,29,28,37)}
if(!a){for""")
s=s.replace('face(J);end();lit(A)',"""face(J)
if(A===1&&t<30){
let h=sin(t*3)*12
l(K,29,-31,-47,-55,-12,-30+h,-34);l('#e8e6e2',20,-31,-47,-55,-12,-30+h,-34)
l(K,13,-24,42,-30+h,-51);o('#343548',-30+h,-50,9,11,2);o('#e04c40',-30+h,-56,4,3)
o('#e0e1dc',-30+h,-31,13,14,3);for(let z=0;z<3;z++)l('#66657c',1.6,-40+h,-36+z*5,-27+h,-36+z*5)}
end();lit(A)""")
s=s.replace('at(path[n]+375',"""if(t>=64){
let f=E(64.39,66.1),a=-.7+6.46*f,pts=[]
for(let i=0;i<110;i++){let b=-.7+(a+.7)*i/109;pts.push(320*cos(b),46+209*sin(b))}
l('#c4422c',14,...pts);at(320*cos(a)+180*(1-E(64,64.39)+E(66.11,66.5)),46+209*sin(a),1,.59+.075*sin(t*6))
}else at(path[n]+375""")
out('cast13.js',s)
s=read('edit.js')
s=s[:s.index('if(j<9)')]+"""if(j<14){X=-18+1.84*(q-18.64);if(j<9)X=-17+q*.79;Y=14-.27*q}
else {X=0;Y=6.9-.198*(q-29.9)-1.81*E(56,58.76)}
"""+s[s.index('Y=Math.max'):]
s=s.replace('let indoor=[2,4,8,15,16,17,20,22,23,32]', 'let indoor=[0,2,4,5,8,16,17,20,22,23,32]').replace('if(j===8)paper(u)','''if(j===0){
rect(grad(0,1920,'#080e20','#273455','#10182b'),0,0,1080,1920)
at(540,761,1,-.046);rect('#546377',-455,-184,910,368);rect('#0a1820',-437,-166,874,332)
g.shadowColor='#ff4728';g.shadowBlur=38+13*sin(q*11);label('ALARM   1202',0,-32,110,'#ff8157',809);g.shadowBlur=0;end()
person(537,1194-u*35,4.76+.18*v,17)
}else if(j===8||j===32)paper(u)''').replace('else if(j===15||j===22) radio(j,u)','').replace('({2:5','({5:6,2:5').replace('j===4||j===16','j===4||j===5||j===16')
s=s.replace('[1,5,6,13,14,27]', '[1,14,27]').replace('let A=[9,19,26,30]', 'let A=[9,13,19,26,30]').replace('M.visible=!A&&!pov&&j!==11','M.visible=!A&&!pov&&j!==11;flight(q,Y,X,j)').replace('if(A)person(530+60*sin(j),838,4.7+v*.54','if(A)person(530+60*sin(j),j===13?687:822,j===13?4.6+u*.36:4.7+v*.54')
s=s.replace('if(j===3)view(S,X-4.1+u,Y+4.5,7.4-u,X,Y+3.73,1);', '''if(j===3)view(S,X-8+4*u,Y-2.8,17,X,Y+1.6,0);
else if(j===6)view(S,X-9+u,Y-1,18,X,Y+3.8,0);
else if(j===15)view(S,X-6+3*u,Y-2,18-u,X,Y+1.6,0);''')
s=s.replace('X-9+5*u,13,17,X,Y+2.55','X-9+5*u,Y+1,19,X,Y+1').replace('X+7,17,16-u*2,X,Y+2.8','X-7,11,20-u*2,X,Y+1.3').replace('10-3*u,6,14,0,4','9-3*u,5,17,0,Y+1.6').replace('-8+3*u,7,16,0,4','-8+3*u,5,18,0,Y+1.9').replace('3.55,1.6','4.1,1.8').replace('3.85,.54','4.27,.54').replace('0,1.4,0','0,2.1,0')
s=s.replace('if(j===1||j===5)',"""if(j===6){
label('WORKING MEMORY',526,281,73,'white',855,17);label('2,048 WORDS',526,418,112,'#ee7a3e',872,22)}
if(j===1)""").replace("if(q>.09&&q<66.6)label(sub,511,1407", "if(q>.09&&q<66.6)label(sub,511,j===0?1660:1407")
out('cut13.js',s)

