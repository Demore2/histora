const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright')
process.chdir(__dirname)
const cards=[[0.0, "future prince", "a hostage", "1440s", "What if you were|the real *Dracula?"], [2.5, "age", "~11", "Ottoman court, c. 1442", "your father goes home|*without you"], [6.5, "year", "1447", "Wallachia", "your father is|*murdered"], [9.5, "your brother", "Mircea", "reported", "they bury him *alive"], [12.5, "first reign", "~2 months", "1448", "you take the throne,|then *lose it"], [16.5, "year", "1456", "after 8 years", "you come *back for it"], [20.5, "the nobles", "invited", "later tradition", "you ask them|to *dinner"], [22.5, "the doors", "locked", "later tradition", "it\u2019s a *trap"], [24.5, "the sultan", "Mehmed II", "1462", "he comes with|a huge *army"], [28.5, "16\u201317 June", "night attack", "1462", "you hit his camp|in the *dark"], [31.0, "the sultan", "survives", "1462", "you *miss him"], [33.0, "your capital", "silence", "T\u00e2rgovi\u0219te", "then his army *stops"], [36.0, "in front of them", "~20,000 stakes", "one chronicler's count", "even the sultan|is *shocked"], [40.0, "taken prisoner", "1462", "Hungary", "your own ally|locks you *up"], [43.5, "age", "~45", "winter 1476-77", "you\u2019re killed. your head|goes to the *sultan"], [47.0, "London", "1897", "Bram Stoker", "a writer borrows|your *name"], [51.5, "your legend", "never died", "", "Comment *HISTORY|and I\u2019ll send you his full story"]]
cards[16][4]='His full story is in *Histora.|Link in bio'
const dir='../QA/master/'
fs.writeFileSync(dir+'cards.json',JSON.stringify(cards))
fs.writeFileSync('endcard.html',`<!doctype html><meta charset=utf-8><style>

@font-face{font-family:Montserrat;font-weight:100 900;src:url(Montserrat.ttf)}
body{margin:0;color:white;font:700 24px Montserrat;font-synthesis:none}
#top{position:absolute;top:210px;left:74px}
#key,#val,#mark,#sub span{-webkit-text-stroke:8px #1C1A16;paint-order:stroke fill}
#key,#mark{-webkit-text-stroke-width:5px}
#key{font-size:26px;letter-spacing:3px;text-transform:uppercase}
#val{width:max-content;margin-top:4px;line-height:1.04;font-size:84px;font-weight:800;letter-spacing:-2px}
#pill{background:#EE7A3E;border-radius:999px;color:#1C1A16;display:inline-block;margin-top:10px;padding:5px 16px 6px;font-size:25px}
#pill:empty{display:none}
#mark{position:absolute;right:160px;top:214px;opacity:.8}
#sub{position:absolute;left:48px;right:104px;top:1330px;text-align:center;font-size:58px;font-weight:800;line-height:1.2;letter-spacing:-1px;white-space:nowrap}
</style><div id=top><div id=key></div><div id=val></div><div id=pill></div></div><div id=mark>@gethistora</div><div id=sub></div>`)
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--allow-file-access-from-files']})
try{
let p=await b.newPage({viewport:{width:1080,height:1920}})
p.on("console",m=>console.log(m.text()));await p.goto(require('url').pathToFileURL(__dirname+'/endcard.html').href)
let fonts=await p.evaluate(async()=>{
 let result=[]
 for(let weight of [700,800])for(let style of ['normal']){
 let face=await document.fonts.load(style+' '+weight+' 58px "Montserrat"','Köyiten Börte')
 if(!face.length||face[0].status!=='loaded')throw Error('Missing local Montserrat')
 let c=document.createElement('canvas').getContext('2d');c.font=style+' '+weight+' 58px "Montserrat"';result.push([style,weight,c.measureText('Dracula').width])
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
 e('val').style.fontSize='84px'
 if(e('val').offsetWidth>640)e('val').style.fontSize=Math.floor(84*640/e('val').offsetWidth)+'px'
 e('sub').style.fontSize=n===16?'52px':'58px';e('sub').innerHTML=lines.split('|').map(line=>line.split(' ').map(w=>'<span style="color:'+(w.startsWith('*')?'#EE7A3E':'white')+'">'+w.replace('*','')+'</span>').join(' ')).join('<br>')
 console.log(n,e('val').offsetWidth,e('sub').scrollWidth);if(e('sub').scrollWidth>940)e('sub').style.transform='scaleX('+900/(928+2*(e('sub').scrollWidth-928))+')';else e('sub').style.transform=''
 return document.querySelectorAll('#sub span').length
 },[n,card])
 if(n===0){
 for(let selector of ['#key','#val','#pill','#sub span']){
 let {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector})
 fonts.push([selector,(await cdp.send('CSS.getPlatformFontsForNode',{nodeId})).fonts])
 }
 fs.writeFileSync(dir+'fonts.json',JSON.stringify(fonts));console.log(JSON.stringify(fonts))
 }
 for(let f=0;f<=(n&&n!==16?3*(count+1):0);f++){
 await p.evaluate(([n,f])=>{
 let age=n===0||n===16?30:f
 document.getElementById('top').style.opacity=Math.min(1,age/8)
 document.getElementById('val').style.transform='translateY('+18*Math.max(0,1-age/10)+'px)'
 document.querySelectorAll('#sub span').forEach((el,k)=>el.style.opacity=n&&n!==16?Math.max(0,Math.min(1,(f-k*3)/6)):1)
 },[n,f])
 await p.screenshot({path:dir+'hud'+n+'-'+f+'.png',omitBackground:true})
 }
}
}finally{await b.close()}
})()



