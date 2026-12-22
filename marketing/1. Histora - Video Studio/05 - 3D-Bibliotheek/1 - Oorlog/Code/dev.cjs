// node dev.cjs <poort> : houdt één browser warm. curl "localhost:8871/?l=tank:voor,tank:zij&o=../QA/v1/x.jpg&k=4&w=640&h=480"
const fs=require('fs'),http=require('http'),{chromium}=require('../../../tools/playwright/node_modules/playwright'),{execFileSync}=require('child_process');process.chdir(__dirname)
fs.writeFileSync('toon.html','<script type=module src="toon.js"></script>')
const F=['toon.js','oorlog.js','bouwdoos.js'],url=require('url').pathToFileURL(__dirname+'/toon.html').href
;(async()=>{const b=await chromium.launch({channel:'chrome',args:['--allow-file-access-from-files','--enable-gpu','--ignore-gpu-blocklist']}),p=await b.newPage();let log=[],H='',busy=Promise.resolve()
 p.on('pageerror',e=>log.push('PAGE '+e.message+' '+(e.stack||'').split('\n').slice(1,4).join(' | ')));p.on('console',m=>{let s=m.text();if(!/GPU stall/i.test(s)&&(m.type()=='error'||m.type()=='log'||/vizier/.test(s)))log.push(s.slice(0,900))})
 let go=async q=>{log=[];let t0=Date.now(),h=F.map(f=>fs.statSync(f).mtimeMs).join();if(h!=H){await p.goto('about:blank');await p.goto(url);await p.waitForFunction(()=>window.klaar,null,{timeout:15000});H=h}let t1=Date.now()
  if(q.get('js'))return JSON.stringify(await p.evaluate(q.get('js')))+'\n'+log.join('\n')
  let w=+(q.get('w')||640),hh=+(q.get('h')||480),L=q.get('l').split(','),d='../QA/v1/los';fs.mkdirSync(d,{recursive:true});let N=[]
  for(let s of L){let u=await p.evaluate(([s,w,h])=>/^\d+$/.test(s)?frame(+s):beeld(s,w,h),[s,w,hh]);let f=`${d}/${s.replace(/[:.]/g,'-')}.jpg`;fs.writeFileSync(f,Buffer.from(u.split(',')[1],'base64'));N.push(f)}
  if(q.get('o'))execFileSync('python',['vel.py',q.get('o'),q.get('k')||'4',w+'',hh+'',...N]);return `laden ${t1-t0} ms, beelden ${Date.now()-t1} ms\n`+log.join('\n')}
 http.createServer((r,s)=>{let q=new URL(r.url,'http://x').searchParams;if(q.get('stop')){s.end('bye');b.close().then(()=>process.exit());return}busy=busy.then(()=>go(q)).then(x=>s.end(x),e=>s.end('ERR '+e.message.slice(0,900)+'\n'+log.join('\n')))}).listen(+process.argv[2]||8871,'127.0.0.1',()=>console.log('klaar'))})()
