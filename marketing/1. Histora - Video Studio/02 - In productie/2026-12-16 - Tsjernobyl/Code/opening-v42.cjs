const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage()
 const dir='Tests/V4.2'
 await p.setContent('<canvas width="1080" height="1920"></canvas>')
 for(let i=0;i<90;i++){
 const id=String(i).padStart(4,'0')
 const jpg=fs.readFileSync('Frames-delivery/'+id+'.jpg','base64')
 const image=await p.evaluate(async jpg=>{
 const img=new Image();img.src='data:image/jpeg;base64,'+jpg;await img.decode()
 const c=document.querySelector('canvas'),g=c.getContext('2d')
 g.drawImage(img,0,0);g.lineJoin=g.lineCap='round'
 function txt(str,y,size,col,max=838,x=530){g.font='900 '+size+'px "Arial Black",Arial';g.textAlign='center';g.lineWidth=size*.19;g.strokeStyle='#191528';g.fillStyle=col;g.strokeText(str,x,y,max);g.fillText(str,x,y,max)}
 txt('CHERNOBYL',279,116,'#ff832f')
 txt('1986',375,88,'#fff2d6')
 return c.toDataURL('image/png').split(',')[1]
 },jpg)
 fs.writeFileSync(dir+'/'+id+'.png',Buffer.from(image,'base64'))
 }
 }finally{await b.close()}
})()
