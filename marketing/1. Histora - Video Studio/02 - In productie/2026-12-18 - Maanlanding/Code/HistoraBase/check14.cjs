const fs=require('fs'),[duration,gaps,rate]=require('./time.json')
let read=f=>fs.readFileSync(f,'utf8'),out='../../QA/V14/'
let data=['13','14'].map(v=>{
let src=read('cut'+v+'.js'),[caps,cuts]=Function(src.split('let dust')[0]+';return [caps,cuts]')()
let idx=[],subs=[],shots=[],cta=[]
for(let i=0;i<1742;i++){
 let q=i/30*rate;for(let [a,z] of gaps)if(q>=a)q+=z-a
 let j=cuts.findLastIndex(a=>a<=q);if(i>=1712&&v==='14')j=33
 if(shots.at(-1)!==j)idx.push(i)
 shots.push(j)
 if([23,24].includes(j))cta.push(i)
 subs.push(q>.09&&q<66.6?[caps.findLast(a=>a[0]<=q)[1],511,j===0||j===6?1561:1407]:[])
}
idx.push(1742)
return {caps,idx,subs,cta,draw:src.slice(src.indexOf('let sub=caps'),src.indexOf('return out.toDataURL'))}})
let report={}
for(let k of ['caps','subs','cta','draw']){report[k]=JSON.stringify(data[0][k])===JSON.stringify(data[1][k]);if(!report[k])throw Error(k)}
report.cuts=data[1].idx;report.ctaStart=data[1].cta[0];report.ctaEnd=data[1].cta.at(-1)
console.log(report);fs.writeFileSync(out+'cuts.json',JSON.stringify(report.cuts));fs.writeFileSync(out+'timing.json',JSON.stringify(report))

