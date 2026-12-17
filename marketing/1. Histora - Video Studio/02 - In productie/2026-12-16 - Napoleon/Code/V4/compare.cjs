const fs=require('fs')
let cuts=JSON.parse(fs.readFileSync('Tests/V4/cuts.json')).map(t=>Math.round(t*30))
let moments=[113,171,219,273,329,553,852,958,1017,1123,1186,1459]
moments.forEach((f,i)=>fs.copyFileSync('Tests/V4/cache/f'+f+'.jpg','Tests/V4/detail'+i+'.jpg'))
let k=0
for(let n of cuts.slice(1,-1))for(let i=-2;i<2;i++)fs.copyFileSync('Tests/V4/cache/f'+(n+i)+'.jpg','Tests/V4/cut'+k+++'.jpg')
