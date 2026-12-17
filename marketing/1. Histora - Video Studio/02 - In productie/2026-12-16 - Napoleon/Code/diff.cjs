const fs=require('fs')
let cuts=JSON.parse(fs.readFileSync('Tests/Film/cuts.json')).map(x=>Math.round(x*30))
let a=fs.readFileSync('Tests/Film/diff.txt','utf8').split('YDIF=').slice(1).map((x,i)=>[i,parseFloat(x)])
let inside=a.filter(([i])=>!cuts.includes(i)).sort((a,b)=>b[1]-a[1])
let r={count:a.length,duplicates:inside.filter(x=>x[1]===0),changes:inside.slice(0,12),transitions:cuts.slice(1,-1).map(i=>a[i])}
fs.writeFileSync('Tests/Film/differences.json',JSON.stringify(r,null,2))
console.log(r.count,r.duplicates,r.changes)
