// node dev.cjs  -> warm preview: one browser stays open, only film.js is re-imported after an edit.
// curl "localhost:8792/?f=0,30,60&name=a&cols=6"
const fs=require('fs'),http=require('http'),{chromium}=require('../../../tools/playwright/node_modules/playwright'),{execFileSync}=require('child_process');process.chdir(__dirname)
const OUT=process.argv[2],heavy=['sets.js','costumes.js','beard.js','animals.js','beasts.js','lib.js','env.js','rig.js','motion.js'],mt=f=>fs.statSync(f).mtimeMs,url=require('url').pathToFileURL(__dirname+'/').href
fs.writeFileSync('dev2.html',`<script type=module>
import {scene,faceMats} from './lib.js';import {sets} from './sets.js'
const roots=[scene,...sets],snap=roots.map(r=>new Set(r.children)),nf=faceMats.length
window.load=async v=>{roots.forEach((r,i)=>[...r.children].forEach(c=>{if(!snap[i].has(c))r.remove(c)}));faceMats.length=nf;await import('./film.js?v='+v);return 1};window.ready=1</script>`)
;(async()=>{const b=await chromium.launch({channel:'chrome',args:['--allow-file-access-from-files','--enable-gpu','--ignore-gpu-blocklist']}),p=await b.newPage();let log=[],H='',F=0,busy=Promise.resolve()
 p.on('pageerror',e=>log.push('PAGE '+e.message+' '+(e.stack||'').split('\n')[1]));p.on('console',m=>{let s=m.text();if(!/GPU stall|is not a property/i.test(s)&&m.type()=='error')log.push(s.slice(0,300))})
 let go=async q=>{log=[];let t0=Date.now(),h=heavy.map(mt).join();if(h!=H){await p.goto(url+'dev2.html');await p.waitForFunction(()=>window.ready,null,{timeout:90000});H=h;F=0}
  let f=mt('film.js');if(f!=F){await p.evaluate(v=>load(v),f+'');F=f}let t1=Date.now(),L=q.get('f').split(',').map(Number),n=q.get('name')||'x',d=OUT+'/d_'+n;fs.mkdirSync(d,{recursive:true})
  for(let i of L){let u=await p.evaluate(([i,x])=>frame(i,x),[i,q.get('arg')||'']);fs.writeFileSync(`${d}/b${String(i).padStart(4,'0')}.jpg`,Buffer.from(u.split(',')[1],'base64'))}
  execFileSync('python',['strip.py',d,`${OUT}/${n}.jpg`,q.get('cols')||'6',q.get('w')||'330',L.join()]);return `load ${t1-t0} ms, frames ${Date.now()-t1} ms\n`+log.join('\n')}
 http.createServer((r,s)=>{let q=new URL(r.url,'http://x').searchParams;if(q.get('stop')){s.end('bye');b.close().then(()=>process.exit());return}busy=busy.then(()=>go(q)).then(x=>s.end(x),e=>s.end('ERR '+e.message.slice(0,600)+'\n'+log.join('\n')))}).listen(8792,'127.0.0.1',()=>console.log('ready'))})()
