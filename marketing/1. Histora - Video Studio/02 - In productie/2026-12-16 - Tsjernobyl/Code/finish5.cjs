const fs=require('fs')
let s=fs.readFileSync('Code/v5-lit.js','utf8')
s=s.replace('const rise=Math.min(1,F*2)','const rise=J===14?F*.62:J===15?.62+.38*Math.min(1,F*1.6):Math.min(1,F*2)')
s=s.replace('if([14,15].includes(J)){x=i*(36-16*rise);y=-50+24*rise}',`if([14,15].includes(J)){
 x=i*(22+5*sin(PI*rise));y=-59+35*rise
 l('#342d32',6,i*22,-67,x,y);l('#b1a28b',1.8,i*20,-67,x-2*i,y)
 rect('#c6bc9a',x-6,y-9,12,6)
}`)
s=s.replace("if(!crew&&J<=5)",`if(J>=34)for(let k=0;k<38;k++)o('#261e273b',22*sin(k*27),-26+18*cos(k*8),1+k%3,1+k%2)
if(!crew&&J<=5)`)
s=s.replace("if(J>=40){\n",`if(J>=40){
 for(let k=0;k<18;k++)o('#6c514744',-39+10*sin(k*27),20+5*cos(k*5),1+k%3,1+k%2)
`)
s=s.replace('function effects5(time,j,f){',`const darkRock=gravel[0].clone()
darkRock.color.setHex(0x524759)
darkRock.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>', 'float edge5=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.); outgoingLight+=vec3(.92,.26,.05)*edge5;\\n#include <opaque_fragment>')
}
function effects5(time,j,f){
 debris.material=j===22||j===21||j===20?darkRock:gravel[0]`)
s=s.replace('0x93230a','0x671a09').replace('rim5.intensity=j===22?2.45:.73','rim5.intensity=j===22?1.27:.66')
s=s.replace('17+3*sin(14*time)','15+2*sin(14*time)')
s=s.replace('near?.49:.38','near?.39:.35')
fs.writeFileSync('Code/v5-master.js',s)
fs.writeFileSync('Code/v5-master.cjs',fs.readFileSync('Code/v5-lit.cjs','utf8').replace('v5-lit.js','v5-master.js').replace('Frames-V5-lit/','Frames-V5-display/'))
