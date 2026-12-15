const fs=require('node:fs'),path=require('node:path');
const {spawn}=require('node:child_process');
const dir=path.resolve(process.argv[2]), seen=new Map();
async function scan(){
 for(const name of fs.readdirSync(dir).filter(n=>/\.mp4$/i.test(n)&&!/^final\.mp4$/i.test(n))){
  const file=path.join(dir,name);
  if(!fs.existsSync(file))continue;
  const {size,mtimeMs}=fs.statSync(file), key=size+'-'+mtimeMs;
  if(!size||Date.now()-mtimeMs<3000||seen.get(file)===key)continue;
  const report=path.join(dir,'QA',name+'-'+key);
  if(fs.existsSync(path.join(report,'result.json')))continue;
  seen.set(file,key);
  const code=await new Promise(resolve=>spawn(process.execPath,[path.join(__dirname,'review.cjs'),file,report],{stdio:'inherit'}).on('exit',resolve));
  console.log(code===0?'Report':'Failed, export a fresh version',report);
 }
 if(!process.argv.includes('--once'))setTimeout(scan,2000);
}
scan();
