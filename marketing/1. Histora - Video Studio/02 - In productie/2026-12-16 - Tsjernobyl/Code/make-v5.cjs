const fs=require('fs')
let src=fs.readFileSync('Code/v4.js','utf8')
const additions=`
const furnace=new T.Group();s.add(furnace)
const coal=new T.MeshStandardMaterial({color:0x50201e,emissive:0xd43a0d})
for(let n=0;n<65;n++){
 let x=2.65*sin(n*71),z=7+1.6*cos(n*9),y=-2.2-1.6*Math.abs(sin(n))
 let m=box(x,y,z,.22+(n%4)*.17,.23,.55,n%6?gravel[n%4]:coal,furnace)
 m.rotation.set(n*.31,n*2,n*.6)
}
for(let n=0;n<14;n++){
 let x=1.42*(n%2?1:-1),z=6+n*.19
 pipe([[x,-2,z],[x*.86,-.58,z],[x*.63,-.44-.34*sin(n),z+.21]],.036,0x854632,furnace)
}
const coreLight=new T.PointLight(0xff501b,24,7);coreLight.position.set(.1,-.77,7);furnace.add(coreLight)
const edgeLight=new T.DirectionalLight(0xff975e,1.45);edgeLight.position.set(4,3,-4);s.add(edgeLight)
boy.material.fog=false
boy.material.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\\n float rim=1.-texture2D(map,vMapUv+vec2(.004,.003)).a; diffuseColor.rgb+=vec3(.78,.28,.09)*rim;')
}
`
src=src.replace('function draw(frame)',additions+'function draw(frame)').replace('r.render(s,cam);',`
furnace.visible=[3,4,7,8,20,21,22,23].includes(j)
coreLight.intensity=25+4*sin(14*time)
sun.intensity=hall.visible?1.95:3.1
s.fog.density=hall.visible?.038:.031
if(j===22||j===21)bounce.color.setHex(0xff682f)
else bounce.color.setHex(0xffbf89)
if(j===21){bounce.position.set(0,.63,5);bounce.intensity=4}
if(j===23)view(-.42+.16*e,1.65-.22*e,2.12+.18*e,-.66,.08,4.17)
r.render(s,cam);`).replace(/if\(time<3\)countdown.*|if\(j>=40\)\{at\(530.*$/gm,'').replace(/let str=cuts\[j\][\s\S]*?return out.toDataURL/,'return out.toDataURL')
fs.writeFileSync('Code/v5.js',src)
let runner=fs.readFileSync('Code/v4.cjs','utf8').replace('Code/v4.js','Code/v5.js').replace('Frames-V4','Frames-V5').replace('length:1704','length:1716').replace('i=>draw(i)','i=>{if(i===1614)cuts.splice(40,4,[53.8,"Read the full story"],[54.87,"in Histora."],[55.99,"Link in bio."],[57.2,""]);return draw(i)}')
fs.writeFileSync('Code/v5.cjs',runner)
