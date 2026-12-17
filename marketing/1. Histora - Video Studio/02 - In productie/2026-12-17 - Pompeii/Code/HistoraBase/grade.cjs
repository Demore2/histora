const fs=require('fs'),{chromium}=require('../../../../tools/playwright/node_modules/playwright')
;(async()=>{
let b=await chromium.launch({channel:'chrome'})
try{
let p=await b.newPage()
for(let n of process.argv.length>2?process.argv.slice(2).map(Number):[...Array(150).keys(),155,200,300]){
let s=await p.evaluate(async ([n,src])=>{
let im=new Image();im.src=src;await im.decode()
let c=document.createElement('canvas');c.width=1080;c.height=1920
let g=c.getContext('2d');g.drawImage(im,0,0)
let a=g.getImageData(0,0,1080,1920),v=a.data
let gain=n===300?49:n===200?28:n===155?32:n>=94?4:32-24*n/94
let lut=Array.from({length:256},(_,i)=>gain*Math.min(1,i/(n===300?39:55))*Math.min(1,(255-i)/140))
for(let i=0;i<v.length;i+=4){
let y=(v[i]*77+v[i+1]*150+v[i+2]*29)>>8
let add=lut[y]
v[i]+=add*1.04;v[i+1]+=add;v[i+2]+=add*.96
}
g.putImageData(a,0,0)
return c.toDataURL('image/jpeg',.98)
},[n,'data:image/jpeg;base64,'+fs.readFileSync('../../Tests/V4/p'+n+'.jpg').toString('base64')])
fs.writeFileSync('../../Tests/V5/p'+n+'.jpg',Buffer.from(s.split(',')[1],'base64'))
}
}finally{await b.close()}
})()
