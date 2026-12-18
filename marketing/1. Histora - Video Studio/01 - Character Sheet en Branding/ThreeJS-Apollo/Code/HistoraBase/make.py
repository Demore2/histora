from pathlib import Path
src=Path('render14.cjs').read_text(encoding="utf8").splitlines()
Path('run.cjs').write_text('\n'.join(src[:10]+[src[14]])+"""
await p.addScriptTag({content:[read('bridge.js'),compile('N',kit('nature/code/nature.ts')),read('drawing.js'),read('moon14.js'),'let dust=canvas(16,16)',read('eagle13.js'),read('world14.js').split('room.fog.density')[0],read('suit.js')].join('\\n;\\n')})
if(errors.length)throw Error(errors.join('\\n'))
fs.mkdirSync('frames',{recursive:true})
for(let i of process.argv[2]==='all'?Array.from({length:300},(_,i)=>i):process.argv.slice(2).map(Number)){
let s=await p.evaluate(i=>shot(i),i)
if(errors.length)throw Error(errors.join('\\n'))
fs.writeFileSync('frames/'+String(i).padStart(3,'0')+'.jpg',Buffer.from(s.split(',')[1],'base64'))
if(i%50===0)console.log(i)
}
}finally{await b.close()}
})()
""",encoding="utf8")
