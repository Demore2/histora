const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
process.chdir(__dirname)
const cards=[
[0,'future emperor','a prisoner','the steppe, 1100s','What if you were|*Genghis *Khan?'],
[2.5,'age','9','Mongolia','your father|is *poisoned'],
[6,'age','9','no father, no clan','your own clan|*abandons you'],
[9.5,'food','roots & fish','winter','you dig for food|to stay *alive'],
[13,'teenager','captured','by a rival clan','they lock you in|a wooden *collar'],
[16,'guards','1','Secret History','you hit the guard|with it and *run'],
[20,'your wife','kidnapped','Börte','they take|your *wife'],
[22,'your wife','kidnapped','Börte','so you come back|with an *army'],
[24,'battle','1201','Köyiten','an archer shoots|your *horse'],
[26,'the archer','Jebe','"the Arrow"','you make him|a *general'],
[28,'year','1206','ruler of the steppe','they name you|*Genghis *Khan'],
[32,'year','1215','Zhongdu','you take the city|now called *Beijing'],
[36,'the shah','kills your envoy','Khwarazm, 1218','big *mistake'],
[40,'what happens','next?','',"Comment *HISTORY and|I'll send you his full story"],
[44,'his empire','gone','1219-1221','cities fall.|*countless people die'],
[48,'age','~65','1227','you die. nobody|knows exactly *how'],
[51.5,'your grave','still missing','nearly 800 years',"and they're still|*looking"],
[40,'what happens','next?','','His full story is in|*Histora. Link in bio']
]
const dir='../QA/v21/'
fs.writeFileSync(dir+'cards.json',JSON.stringify(cards))
fs.writeFileSync('hud21.html',`<!doctype html><meta charset=utf-8><style>
${['normal','italic'].map(s=>'@font-face{font-family:"EB Garamond";font-weight:400 500;font-style:'+s+';src:url(EBGaramond-'+s+'.woff2) format("woff2")}').join('')}
body{margin:0;color:white;font:400 24px "EB Garamond";text-shadow:0 2px 14px rgba(0,0,0,.45),0 1px 2px rgba(0,0,0,.5);font-synthesis:none}
body.strong{text-shadow:0 2px 14px rgba(0,0,0,.79),0 1px 2px rgba(0,0,0,.86),0 3px 7px rgba(0,0,0,.53)}
#top{position:absolute;top:210px;left:74px}
#key{letter-spacing:4px;text-transform:uppercase;opacity:.85}
#val{width:max-content;margin-top:4px;line-height:1;font-size:104px}
#pill{background:#EE7A3E;border-radius:999px;color:#2A1607;display:inline-block;margin-top:10px;padding:5px 16px 6px;font-weight:500;text-shadow:none}
#pill:empty{display:none}
#mark{position:absolute;right:160px;top:214px;opacity:.8}
#sub{position:absolute;left:80px;right:150px;top:1340px;text-align:center;font-style:italic;font-size:64px;line-height:1.18;white-space:nowrap}
</style><div id=top><div id=key></div><div id=val></div><div id=pill></div></div><div id=mark>@gethistora</div><div id=sub></div>`)
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--allow-file-access-from-files']})
try{
let p=await b.newPage({viewport:{width:1080,height:1920}})
await p.goto(require('url').pathToFileURL(__dirname+'/hud21.html').href)
let fonts=await p.evaluate(async()=>{
 let result=[]
 for(let weight of [400,500])for(let style of ['normal','italic']){
 let face=await document.fonts.load(style+' '+weight+' 64px "EB Garamond"','Köyiten Börte')
 if(!face.length||face[0].status!=='loaded')throw Error('Missing local EB Garamond')
 let c=document.createElement('canvas').getContext('2d');c.font=style+' '+weight+' 64px "EB Garamond"';result.push([style,weight,c.measureText('Genghis Khan').width])
 }
 return result
})
let cdp=await p.context().newCDPSession(p);await cdp.send('DOM.enable');await cdp.send('CSS.enable')
let {root}=await cdp.send('DOM.getDocument')
for(let [n,card] of cards.entries()){
 if(process.argv[2]&&n!==Number(process.argv[2]))continue;let count=await p.evaluate(([n,[time,k,v,pillText,lines]])=>{
 const e=id=>document.getElementById(id)
 document.body.className=[1,2,3,7,8,9,10,11,13,16,17].includes(n)?'strong':''
 e('key').textContent=k;e('val').textContent=v;e('pill').textContent=pillText
 e('val').style.fontSize='104px'
 if(e('val').offsetWidth>640)e('val').style.fontSize=Math.floor(104*640/e('val').offsetWidth)+'px'
 e('sub').innerHTML=lines.split('|').map(line=>line.split(' ').map(w=>'<span style="color:'+(w.startsWith('*')?'#F4B860':'white')+'">'+w.replace('*','')+'</span>').join(' ')).join('<br>')
 if(e('sub').scrollWidth>850)throw Error('Caption too wide '+n)
 return document.querySelectorAll('#sub span').length
 },[n,card])
 if(n===0){
 for(let selector of ['#key','#pill','#sub span']){
 let {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector})
 fonts.push([selector,(await cdp.send('CSS.getPlatformFontsForNode',{nodeId})).fonts])
 }
 fs.writeFileSync(dir+'fonts.json',JSON.stringify(fonts));console.log(JSON.stringify(fonts))
 }
 for(let f=0;f<=(n?3*(count+1):0);f++){
 await p.evaluate(([n,f])=>{
 let age=n===0||n===7?30:f
 document.getElementById('top').style.opacity=Math.min(1,age/8)
 document.getElementById('val').style.transform='translateY('+18*Math.max(0,1-age/10)+'px)'
 document.querySelectorAll('#sub span').forEach((el,k)=>el.style.opacity=n?Math.max(0,Math.min(1,(f-k*3)/6)):1)
 },[n,f])
 await p.screenshot({path:dir+'hud'+n+'-'+f+'.png',omitBackground:true})
 }
}
}finally{await b.close()}
})()

