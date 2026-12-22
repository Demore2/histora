// node film.cjs <deel.mp4> <van> <tot> | node film.cjs info   (1920 x 1080, gaat rechtstreeks naar ffmpeg)
const fs=require('fs'),{spawn}=require('child_process'),{chromium}=require('../../../tools/playwright/node_modules/playwright');process.chdir(__dirname)
const [uit,a,z]=process.argv.slice(2);fs.writeFileSync('film.html','<script>window.FORMAAT=[1920,1080]</script><script type=module src="film.js"></script>')
;(async()=>{const b=await chromium.launch({channel:'chrome',args:['--allow-file-access-from-files','--enable-gpu','--ignore-gpu-blocklist']});try{const p=await b.newPage();p.on('pageerror',e=>{console.error('PAGE',e.message,(e.stack||'').split('\n').slice(1,3).join('|'));process.exitCode=1});await p.goto(require('url').pathToFileURL(__dirname+'/film.html').href);await p.waitForFunction(()=>window.klaar,null,{timeout:60000})
 if(uit=='info'){console.log(JSON.stringify(await p.evaluate(()=>({t:TOTAAL,n:NAMEN}))));return}
 if(!uit.endsWith('.mp4')){fs.mkdirSync(uit,{recursive:true});for(const i of a.split(',')){const d=await p.evaluate(i=>frame(i),+i);fs.writeFileSync(`${uit}/b${i.padStart(4,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'))}return}
 const f=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','17','-preset','veryfast','-pix_fmt','yuv420p',uit],{stdio:['pipe','inherit','inherit']})
 for(let i=+a;i<+z;i++){const d=await p.evaluate(i=>frame(i),i);if(!f.stdin.write(Buffer.from(d.split(',')[1],'base64')))await new Promise(r=>f.stdin.once('drain',r))}f.stdin.end();await new Promise(r=>f.on('close',r))
 }finally{await b.close()}})()
