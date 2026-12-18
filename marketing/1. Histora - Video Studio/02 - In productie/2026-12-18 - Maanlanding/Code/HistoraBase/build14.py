from pathlib import Path
def read(n):return Path(n).read_text(encoding="utf8")
def save(n,s):Path(n).write_text(s,encoding="utf8")
s=read("full13.cjs").replace("full13","frames14").replace("omslag-v1.3","omslag-v1.4").replace("read('moon.js')","read('moon14.js')").replace("read('cut13.js')","read('cut14.js')").replace("read('eagle13.js')","read('eagle13.js'),read('world14.js')").replace("await p.addScriptTag({content:[read('bridge.js')","""await p.evaluate(async src=>{window.earthPhoto=new Image();earthPhoto.src=src;await earthPhoto.decode()},'data:image/jpeg;base64,'+fs.readFileSync('earth14.jpg').toString('base64'))
await p.addScriptTag({content:[read('bridge.js')""").replace("q=>frame(q),q","([q,i])=>{window.frameIndex=i;return frame(q)},[q,i]").replace("String(e)","e.stack")
save("full14.cjs",s)
s=read("moon.js").replace("130,340,height","130,458,height").replace("d<1?.49*d*d-.38:.11*(1.4-d)/.4","d<1?.57*d*d-.42:.15*((1.4-d)/.4)**2")
save("moon14.js",s)
s=read("cut13.js").replace("R.render(scene,C);","if(scene===S)sky14(frameIndex>=1712?33:shot14,frac14,x,y,z,a,b,c);R.render(scene,C);").replace("function frame(q){","let shot14,frac14;function frame(q){").replace("let X=0,Y=0","shot14=j;frac14=u;let X=0,Y=0")
a=s.index("if(indoor){");b=s.index("else if([1,14,27]",a)
s=s[:a]+"""if(j===0||frameIndex>=1712)opening14(j===0?u:(frameIndex-1712)/30,j!==0)
else if(j===8||j===32){view(room,1.2*sin(j)+v*1.6,2.7+.3*v,6,-1.4*cos(j),3.12,-6);paper(u)}
else if(indoor)office14(j,u,v,({5:6,2:5,4:25,16:14,17:18,20:16,22:17,23:20})[j])
else if(j===10||j===12){M.visible=false;flight(q,Y,X,j);window14(j,u)}
"""+s[b:]
s=s.replace("if(j>=21&&j<=29","if(j>=21&&j<=29").replace("view(S,11-5*u,8,17,0,Y+1.6,0)","arc14(u,Y)").replace("if(j===0){\nfor(let [s,k]", "if(j===0){\nfor(let [s,k]")
s=s.replace("'#130d20b0'","'#130d2078'").replace("if(j===0){\nfor(let [s,k]", """if(j!==0){g.globalCompositeOperation='screen';rect(indoor?'#1e2131':'#0e111b',0,0,1080,1920);g.globalCompositeOperation='source-over'}
if(j===0){
for(let [s,k]""")
save("cut14.js",s)
s=read("cast13.js").replace('64.39,66.1','64.14,65.13').replace('64,64.39','64,64.14').replace('66.11,66.5','65.14,65.32')
save('cast14.js',s)
save('full14.cjs',read('full14.cjs').replace('cast13.js','cast14.js'))

