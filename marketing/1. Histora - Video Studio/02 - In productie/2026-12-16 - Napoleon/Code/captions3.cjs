const fs=require('fs'),vm=require('vm')
const js=fs.readFileSync('Code/film3.js','utf8').split('function label')[0]
const lines=vm.runInNewContext(js+';lines')
let stamp=s=>new Date(Math.round(s*1000)).toISOString().slice(11,23).replace('.',',')
let i=0,txt=[]
for(let j=0;j<lines.length;j++){
let [start,s]=lines[j]
if(s)txt.push([++i,stamp(start)+' --> '+stamp(lines[j+1]?.[0]??1804/30),s].join('\r\n'))}
fs.writeFileSync('Napoleon-IG-V3.srt',txt.join('\r\n\r\n')+'\r\n')
const clean=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'')
console.log(i,clean(lines.map(x=>x[1]).join(' '))===clean(fs.readFileSync('Dan-Instagram-V2.txt','utf8')))
