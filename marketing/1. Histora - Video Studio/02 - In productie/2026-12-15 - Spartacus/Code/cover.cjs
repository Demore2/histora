const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
;(async()=>{
let b=await chromium.launch({channel:'chrome'})
try{
let page=await b.newPage()
await page.setContent('<canvas width="1080" height="1920"></canvas>')
await page.addScriptTag({path:'Code/scene-v3.js'})
let png=await page.evaluate(()=>{
t=1.3;g.setTransform(2,0,0,2,0,0);g.lineCap=g.lineJoin='round'
hills();camp(395,522,.62)
for(let j=0;j<3;j++)for(let i=0;i<7;i++)fig(300+i*36,572+j*43,.33,3,'',-1)
flag(437,629,.91);floor(741);vine(540,761,11,.4)
o('#41203577',161,761,138,20);fig(157,761,1.73,0,'pull');vine(302,568,12,.19)
vine(12,856,14,-1.47)
rect(grad(0,414,'#10213bce','#10213b00'),0,0,540,414)
txt('SPARTACUS',163,42,W,425,270);txt('3,000 ROMANS',247,66,O,474,270);txt('ONE WAY OUT?',317,60,'white',470,270)
return c.toDataURL().split(',')[1]})
fs.writeFileSync('omslag-V3.png',Buffer.from(png,'base64'))
}finally{await b.close()}
})()

