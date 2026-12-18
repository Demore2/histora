const sheet=canvas(1080,1920),cardTex=new T.CanvasTexture(sheet),portrait=new T.Scene(),front=new T.OrthographicCamera(-.54,.54,.96,-.96,.1,10)
front.position.z=2;cardTex.colorSpace=T.SRGBColorSpace
function lit(A){
cardTex.needsUpdate=true
L.setCardLights([{dir:[-.6,.45,1],col:A?'#fff1dc':'#ffe6c4',i:3,rim:1.6},{dir:[1,0,.4],col:'#86c8ff',i:2,fill:true}],{at:[0,0,0],level:1.35,ambI:.17})
let card=L.LitCard({id:'hero',tex:cardTex,base:[0,-.96,0],w:1.08,h:1.92,yOff:0,cam:[0,0,2],shadow:false,texPx:[1080,1920]})
card.traverse(o=>{if(o.material&&!o.material.userData.fixed){o.material.fragmentShader=o.material.fragmentShader.replace('gl_FragColor = vec4(rgb, oa);','gl_FragColor = vec4(pow(max(rgb,vec3(0.0)),vec3(0.4545)), oa);');o.material.userData.fixed=true}})
portrait.clear();portrait.add(card);R.render(portrait,front);g=ctx;g.drawImage(R.domElement,0,0)
}
function circuits(j,u){
at(540,916,1.1-.1*u,j===6?-.11:.07)
rect('#1a2331',-434,-602,868,1204);rect('#2f5151',-399,-562,798,1124)
for(let i=0;i<34;i++){let x=i*22-364; l('#c79756',4,x,-520,x,-283,x*.67,-169,x*.67,201,x,298,x,515)
let y=((t*470+i*119)%990)-495;if(j!==6||i%4===0||u<.44) o('#fde59c',x*(.67+.33*ease((Math.abs(y)-170)/120)),y,5,14)}
for(let i=-1;i<=1;i++)for(let k=-1;k<=1;k++){let x=i*244,y=k*398
rect('#0d1a26',x-96,y-83,192,166);for(let n=-3;n<=3;n++)for(let h of [-1,1])rect('#dec79f',x+23*n,y+83*h-12,9,24)
let active=j!==6||u<.43||i===0
g.shadowColor=active?'#51e7a3':'#170f11';g.shadowBlur=22;o(active?'#87eab6':'#2e4041',x-62,y-52,9,9);g.shadowBlur=0
label('AGC',x,y+20,36,'#849595')}
rect('#1c2736',-346,-99,692,198);label(j===6?'GUIDANCE':'THROTTLE',0,-14,64,'#ffd891')
for(let i=0;i<21;i++)rect(i<13+sin(t*5)*3?'#98ffd0':'#3e5b5e',-298+i*29,18,21,49)
end()}
for(let i of [-1,1]){
for(let j of [-1,1])rod(M,white,[i*.29,3.8,1.86],[i*1.25,4.14+j*.35,1.86],.031)
for(let j=0;j<4;j++)box(M,dark,i*.68,2.54-j*.44,2.04,.034,.45,.07)
}
for(let j=0;j<7;j++)box(M,j%2?white:'#c92c29',-.75,2.32-j*.054,2.12,.68,.054,.04)
box(M,'#294887',-.95,2.245,2.15,.28,.19,.04)
for(let j=0;j<13;j++)box(M,silver,-.34+j*.055,3.27,1.92,.025,.5,.04)

function radio(j,u){
at(540,860,1+.12*u,j===15?.075:-.07)
rect('#202834',-465,-515,930,1065);rect('#435161',-444,-494,888,1018)
label('CAPCOM',0,-357,89,'#ffecce')
rect('#101d2a',-381,-305,762,340)
for(let i=-6;i<=6;i++)l('#214343',2,i*55,-296,i*55,30)
for(let i=0;i<6;i++)l('#214343',2,-372,-276+i*55,372,-276+i*55)
let a=[]
for(let i=-360;i<=360;i+=3)a.push(i,-127+sin(i*.18+t*51)*sin(i*.036-t*21)*(77+sin(t*16)*41))
g.shadowColor='#65ffff';g.shadowBlur=22;l('#79f8c3',7,...a);g.shadowBlur=0
for(let i of [-1,1]){o('#182132',i*262,291,80,80,8);l(white,9,i*262,291,i*262+28,241)}
o('#161e2d',0,287,125,125,7)
for(let i=-3;i<=3;i++)l('#778298',9,-78+Math.abs(i)*10,287+i*25,78-Math.abs(i)*10,287+i*25)
end()}
