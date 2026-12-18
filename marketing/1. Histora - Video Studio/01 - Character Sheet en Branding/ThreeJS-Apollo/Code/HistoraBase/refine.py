from pathlib import Path
p=Path('suit.js')
s=p.read_text(encoding="utf8").replace("M.position.set(-4.3,0,-12)","M.position.set(1.8,0,-11)").replace("1.35+3.86","2.84+2.55").replace("1.21*E(5.73,7.32)-2.11","1.05*E(5.73,7.32)-1.51")
s=s.replace("i*.172,-.012,.392","i*.165,-.012,.375").replace(".112,.14,.064",".116,.135,.066").replace("-.37+.7*E(.2,1.26)-.19*E(1.5,2.3)+.29*E(3.1,4.4)-.68*E(5.15,6.45)+.25*E(6.5,7.1)","-.275+.365*E(.2,1.48)+.22*E(1.6,2.9)-.535*E(5.15,6.6)+.202*E(7.5,9.97)")
s=s.replace("-.41+2.32","-.475+2.385").replace(".016*sin(t*2)-.012*i",".022*sin(t*2)-.013*i").replace("-.65*E(.53,2.29)","-.65*E(.53,2.29)").replace(".19*E(5.84,7.3)+.41",".19*E(5.84,7.3)+.45")
s=s.replace("if(t>5.7){let x=160+1400*(angle+.38);g.drawImage(earthCanvas,x-125,320,214,214)}","""let earthX=178+1970*(angle+.39)
g.drawImage(earthCanvas,earthX-99,320+(target-yy)*210,198,198)""")
s=s.replace("let z=.445","let z=.445").replace("egg(face,'#a35432',i*x,y,z,r)","egg(face,'#ac5934',i*x,y,z-.002,r,r,.006)").replace("let f=Math.min","let f=Math.min")
s=s.replace("face.rotation.x=-.16+.31*rise","face.rotation.x=-.035+.22*rise").replace("let z=2.84","let z=2.98").replace("z,0,target,0)","z,0,target,0)")
s=s.replace("root.position.y=jump+.69*(cos(knee)-1)","root.position.y=jump+.688*cos(knee)-.79+.101").replace("let knee=.21+.63*b","let knee=.14+.55*b")
s=s.replace("let field=new","""for(let side of [-1,1]){
curve(face,hair,.009,[side*.071,.015,.424],[side*.114,.096,.422],[side*.198,.123,.383],[side*.263,.058,.347])
}
let field=new""")
p.write_text(s,encoding="utf8")

