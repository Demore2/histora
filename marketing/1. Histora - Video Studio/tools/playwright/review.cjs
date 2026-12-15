const fs=require('node:fs'), path=require('node:path'), {pathToFileURL}=require('node:url');
const {execFileSync}=require('node:child_process');
const {chromium}=require('playwright');
const file=path.resolve(process.argv[2]), out=path.resolve(process.argv[3]);
const run=(exe,args)=>execFileSync(exe,args,{encoding:'utf8',stdio:['ignore','pipe','pipe']});
const meta=JSON.parse(run('ffprobe',['-v','error','-show_streams','-show_format','-of','json',file]));
const v=meta.streams.find(s=>s.codec_type==='video'), duration=Number(meta.format.duration);
if(fs.existsSync(out))throw Error('Choose a new report directory');
fs.mkdirSync(out,{recursive:true});
const sound=meta.streams.find(s=>s.codec_type==='audio');
const log=require('node:child_process').spawnSync('ffmpeg',['-hide_banner','-nostats','-i',file,'-filter_complex',(sound?'[0:a]ebur128=peak=true[a];':'')+'[0:v]select=not(mod(n\\,15)),scale=180:320:force_original_aspect_ratio=decrease,pad=180:320:(ow-iw)/2:(oh-ih)/2[v]','-map','[v]','-fps_mode','vfr','-q:v','2',path.join(out,'%04d.jpg'),...(sound?['-map','[a]','-f','null','-']:[]),'-loglevel','info'], {encoding:'utf8'});

if(log.status!==0)throw Error(log.stderr||log.error);
const audio=log.stderr.split('Summary:').pop();
const loud=Number(audio.match(/I:\s+(-?[\d.]+)/)?.[1]);
const frames=fs.readdirSync(out).filter(f=>f.endsWith('.jpg')).sort();
const [n,d]=v.avg_frame_rate.split('/').map(Number);
const flags=[];
if(v.width!==1080||v.height!==1920)flags.push('Resolution');
if(n/d!==30)flags.push('FPS');
if(duration<55||duration>65)flags.push('Duration');
if(v.codec_name!=='h264')flags.push('Video codec');
if(!sound)flags.push('Silent preview');
else if(sound.codec_name!=='aac')flags.push('Audio codec');
if(sound&&!(Math.abs(loud+14)<=1))flags.push('Loudness');
const summary=[v.width+' × '+v.height,n/d+' fps',duration+' s',v.nb_frames+' frames',sound?loud+' LUFS':'Silent','Check: '+(flags.join(', ')||'none')].join(' • ');
console.log(summary);
fs.writeFileSync(path.join(out,'metrics.txt'),summary+'\n'+audio);
const pageFile=path.join(out,'index.html');
fs.writeFileSync(pageFile,'<!doctype html><meta charset=utf-8><title>Histora review</title><style>body{background:#121927;color:white;font:16px Arial}main{display:grid;grid-template-columns:repeat(6,180px);gap:8px}img{display:block}span{color:#ff9944}</style><h2>'+summary+'</h2><main>'+frames.map((f,i)=>'<span>'+ (i*15*d/n).toFixed(2)+' s<img src="data:image/jpeg;base64,'+fs.readFileSync(path.join(out,f)).toString('base64')+'"></span>').join('')+'</main>');
(async()=>{
 const browser=await chromium.launch({channel:process.env.QA_BROWSER||'chrome'});
 try{
 const page=await browser.newPage({viewport:{width:1140,height:800}});
 await page.goto(pathToFileURL(pageFile).href);
 const issues=await page.locator('img').evaluateAll(imgs=>imgs.flatMap((im,i)=>{
 if(!im.naturalWidth)throw Error('Missing frame '+i);
 const c=document.createElement('canvas'),ctx=c.getContext('2d');
 ctx.drawImage(im,0,0,32,48);
 const data=ctx.getImageData(0,0,32,48).data;
 return data.every((v,k)=>k%4===3||v<14)?[i]:[];
 }));
 fs.appendFileSync(path.join(out,'metrics.txt'),'\nNear black samples (zero based): '+JSON.stringify(issues));
 await page.screenshot({path:path.join(out,'overview.jpg'),fullPage:true});
 if(issues.length)flags.push('Near black frames');
 const result={duration,flags,loudness:loud,samples:frames.length,blackSeconds:issues.map(i=>i*15*d/n)};
 console.log(result);
 fs.writeFileSync(path.join(out,'result.json'),JSON.stringify(result,null,2));
 }finally{await browser.close()}
})();

