const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
process.chdir(__dirname)
;(async()=>{
let browser=await chromium.launch({channel:'chrome',args:['--allow-file-access-from-files','--enable-unsafe-swiftshader']})
try{let page=await browser.newPage()
page.on('pageerror',e=>console.log(e));page.on('console',m=>{if(m.type()=='error')console.log(m.text())})
await page.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
await page.waitForFunction(()=>window.studio,null,{timeout:12000})
let save=(p,s)=>fs.writeFileSync('../'+p,Buffer.from(s.split(',')[1],'base64'))
if(process.argv[2]=='sheets'){
save('Character-sheet-3D-basis.png',await page.evaluate(()=>studio.basis()))
save('Character-sheet-3D-personen.png',await page.evaluate(()=>studio.people()))
}else{
let start=Number(process.argv[2]),end=Number(process.argv[3]),step=Number(process.argv[4]||1)
for(let i=start;i<end;i+=step){save('QA/'+String(i).padStart(4,'0')+'.jpg',await page.evaluate(i=>window.frame(i),i));if(i%60==0)console.log(i)}
}
}finally{await browser.close()}
})()
