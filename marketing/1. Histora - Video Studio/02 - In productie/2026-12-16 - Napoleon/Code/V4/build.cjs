const fs=require('fs'),read=x=>fs.readFileSync('Code/'+x,'utf8'),write=(x,y)=>fs.writeFileSync('Code/V4/'+x,y)
let a=read('actors3.js').replace('at(x,y,1,i*.05-.22*lift/30)','let pitch=march?Math.max(0,i*cos(phase))*sin(phase)*.91*i:0;at(x,y,i*(1+.11*v*i),pitch,1+.065*v*i)').replace('let x=i*(26+5*v),y=-9-lift-jump','let x=i*(26+5*v),y=-9-lift-jump-2*Math.abs(v)')
a=a.replace('y=-9-lift-jump-2*Math.abs(v)','y=-9-lift-jump').replace('hip*.53-7*i*v,x,y)','hip*.53-7*i*v,x,y-6)').replace('1+.065*v*i','1');write('actors.js',a)
let f=read('film3.js').replace('cast(mode,z);renderer.render(world,camera);','if([1,9,10,32].includes(j))mode="none";cast(mode,z);roadScene(j,u,v);if(others.sea.visible)mirrorPass();renderer.render(world,camera);').replace('t=time;','emperor.visible=false;t=time;').replace("if(j===32||j===10){","if(false){").replace('if(typeof polish','reverseView(j,u,v);if(typeof polish')
write('film.js',f)
let old=read('stages3.js'),stage=old.slice(0,old.indexOf('let ship,'))+read('V4/lead.js').replace('/*hat*/',read('portrait.js').split('l(K,4,-15,38,-3,34,11,35)')[1].split('end();end();window.png')[0])+'\n'
stage+=fs.existsSync('Code/V4/sea.js')?read('V4/sea.js'):old.slice(old.indexOf('let ship,'),old.indexOf('let cage,'))
stage+=fs.existsSync('Code/V4/royal.js')?read('V4/royal.js'):old.slice(old.indexOf('let cage,'),old.indexOf('let town,'))
stage+='\n';stage+=old.slice(old.indexOf('let town,'),old.indexOf('port=group'))+old.slice(old.indexOf('function cannon'))
if(fs.existsSync('Code/V4/coach.js'))stage=stage.slice(0,stage.indexOf('coach=group'))+read('V4/coach.js')+stage.slice(stage.indexOf('function cannon'))
stage=stage.replace('h.position.set(i*4.74','h.userData.facade=true;h.position.set(i*4.74').replace('let x=i*2.88,z=-4+j*3','let x=i*2.88,z=-5.7+j*2.34').replace('coach.visible=j===22;wind()','coach.visible=j===22;for(let m of others.city.children)if(m.userData.facade)m.visible=j!==22;wind()').replace('coach.position.set(-3.9+7.82*u,.035*sin(u*38),-.21);for(let m of wheels)m.rotation.z=-u*7.82/.53;','coach.position.set(-5.38+8.46*u,0,.36);gallop(u);').replace('view(-1.6+3*u,1.24,5.1,-1.76+3.5*u,1.2)','view(-3.78+7.82*u,2.01,15.46,-3.96+8.08*u,1.58)');write('stage.js',stage.replace('view(-1.6+3*u,1.24,5.1,-1.76+3.5*u,1.2)','view(-1.35+2*u,2.14,10.43,-1.64+3.28*u,1.55)').replace('4.17-1.81*u','5.24-1.27*u'))
let r=read('movie.cjs').replace('../../../tools','../../../../tools').replaceAll('Tests/Film','Tests/V4').replace('actors3.js','V4/actors.js').replace('stages3.js','V4/stage.js').replace('film3.js','V4/film.js').replace("let mode=process", "page.on('console',m=>{if(m.type()==='error')console.error(m.text())});let mode=process").replace("await page.addScriptTag({content:base","await page.evaluate(a=>window.coasts=a,JSON.parse(read('V4/geometry.json')));await page.addScriptTag({content:base").replace("let cuts=await", "let swell=fs.readFileSync('Code/V4/swell.bin');let cuts=await").replace('save(name,await','if((j>=2&&j<=6)||j===29){let k=j===29?i-a:i-144;await page.evaluate(b=>window.oceanData=new Float32Array(Uint8Array.from(atob(b),x=>x.charCodeAt(0)).buffer),swell.subarray(k*82944,(k+1)*82944).toString(\'base64\'))}save(name,await')
write('movie.cjs',r)





