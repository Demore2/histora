const fs=require('fs')
let cuts=JSON.parse(fs.readFileSync('Tests/V4/cuts.json')).map(t=>Math.round(t*30))
let updated=[1,2,3,4,5,6,9,10,16,17,18,19,20,21,22,23,24,27,28,29,32]
for(let j=0;j<36;j++)if(!updated.includes(j))for(let i=cuts[j];i<cuts[j+1];i++)fs.copyFileSync('Tests/Film/cache/f'+i+'.jpg','Tests/V4/cache/f'+i+'.jpg')
let n=0
for(let j of [1,2,3,4,5,6,9,10,16,17,18,19,20,21,22,23,24,27,28,29,32])for(let x of [0,.5,1]){
let i=Math.floor(cuts[j]*(1-x)+(cuts[j+1]-1)*x)
fs.copyFileSync('Tests/V4/cache/f'+i+'.jpg','Tests/V4/B'+n+++'.jpg')}
