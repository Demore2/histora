// node qa.cjs <uitmap> <naam:view[@t],...> [breed hoog]   -> losse beelden; één browser voor alles
const fs=require('fs'),{chromium}=require('../../../tools/playwright/node_modules/playwright');process.chdir(__dirname)
const [out,lijst,w=1000,h=1000]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true})
const pg=`qa-${process.pid}.html`;fs.writeFileSync('qa.html',`<script>window.FORMAAT=location.hash.slice(1).split('x').map(Number)</script><script type=module src="qa.js"></script>`)
;(async()=>{const b=await chromium.launch({channel:'chrome',args:['--allow-file-access-from-files','--enable-gpu','--ignore-gpu-blocklist']});try{const p=await b.newPage();let fout=0;p.on('pageerror',e=>{console.error('PAGE',e.message,(e.stack||'').split('\n').slice(1,4).join('|'));fout++});p.on('console',m=>{let s=m.text();if(!/GPU stall|is not a property/i.test(s))console.log(s.slice(0,700))})
 await p.goto(require('url').pathToFileURL(__dirname+'/qa.html').href+`#${w}x${h}`);await p.waitForFunction(()=>window.klaar,null,{timeout:60000})
 for(let q of lijst.split(',')){let [n,r]=q.split(':'),[v,t=0]=(r||'voor').split('@');const u=await p.evaluate(([n,v,t])=>{try{return beeld(n,v,t)}catch(e){return 'FOUT '+e.message+' '+e.stack.split('\n').slice(1,5).join('|')}},[n,v,+t]);if(u.startsWith('FOUT')){console.log(n,u);continue}fs.writeFileSync(`${out}/${n}-${v}${+t?'@'+t:''}.jpg`,Buffer.from(u.split(',')[1],'base64'))}
 }finally{await b.close()}})()
