const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
process.chdir(__dirname)
const script=fs.readFileSync('life.js','utf8').split('R.render(scene,cam)')[0]+`
cam.updateMatrixWorld()
let out=[]
for(let r of actors)if(r.root.visible&&r.head.visible&&r!=shade){
 let high=9999,low=-9999
 for(let x of [-.47,0,.47])for(let y of [-.55,.29]){
 let pos=r.head.localToWorld(v(x,y,Math.sqrt(1-x*x-y*y)))
 let front=pos.clone().sub(r.head.getWorldPosition(v())).dot(cam.position.clone().sub(pos))>0
 pos.project(cam)
 if(front&&Math.abs(pos.x)<.9&&Math.abs(pos.z)<1){
 high=Math.min(high,960-960*pos.y);low=Math.max(low,960-960*pos.y)
 }}
 if(high<(n==0&&!second?463:383)||low>(n==0&&!second?2000:1300))out.push([actors.indexOf(r),Math.round(high),Math.round(low)])
}
return out
}`
fs.writeFileSync('faces.js',script)
fs.writeFileSync('faces.html','<script type=module src="faces.js"></script>')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--allow-file-access-from-files','--enable-gpu','--ignore-gpu-blocklist']})
try{
let p=await b.newPage();p.on('pageerror',console.error)
await p.goto(require('url').pathToFileURL(__dirname+'/faces.html').href)
await p.waitForFunction(()=>window.frame)
let data=await p.evaluate(()=>{
 let records=[]
 for(let i=0;i<1695;i++){
 let a=frame(i,0)
 if(a.length)records.push([i,a])
 }
 return records
})
fs.writeFileSync('../QA/v2/face.json',JSON.stringify(data))
console.log(data.length,JSON.stringify(data.filter((a,j)=>j==0||a[0]-data[j-1][0]>1||a[0]%15==0)).slice(0,1300))
}finally{await b.close()}
})()
