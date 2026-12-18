from pathlib import Path
p=Path('edit.js');s=p.read_text(encoding='utf8')
Path('edit-v1.js').write_text(s,encoding='utf8')
s=s.replace('if(A||pov){view(S,X,6,4,X+1,0,-6-u*3);','if(A||pov){if(pov)view(S,-12.5+u,6-u,4-u,-12.5+1.5*u,.85,-2.1);else view(S,X,6,4,X+1,0,-6-u*3);')
s=s.replace('view(S,-12+4*u,3.8-v*1.6,5-3*u,-11,1,-3)','view(S,-14.5+3.1*u,3.6-v*1.42,5.6-u*1.81,-12.4+u,.76,-1.8)').replace('else if(j===11)view','else if(j===3)view(S,X-4.1+u,Y+4.5,7.4-u,X,Y+3.73,1);else if(j===11)view')
p.write_text(s,encoding='utf8')

