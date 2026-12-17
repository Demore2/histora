function cover(){
 t=18.97;switchSet('road');cast('none');bank.visible=true;road.visible=false
 view(.08,1.22,4.35,0,1.26,.59)
 lead(0,hill(.59),.59,1,0,1)
 emperor.visible=false;renderer.render(world,camera)
 g=ctx
 g.save();g.filter='contrast(116%) saturate(128%) blur(1.6px)';g.drawImage(renderer.domElement,0,0);g.restore()
 let flare=g.createRadialGradient(65,906,5,65,906,810);flare.addColorStop(0,'#ffec99f5');flare.addColorStop(.29,'#ff852a94');flare.addColorStop(1,'#ff791100');rect(flare,0,0,1080,1920)
 rect(grad(0,840,'#0d1022f8','#111728d9','#13142600'),0,0,1080,890)
 for(let i=0;i<110;i++){let x=rand()*1080,y=776+rand()*1110;o('#ffd87aaf',x,y,1+rand()*3,1+rand()*4)}
 g.save();g.shadowColor='#ffad45';g.shadowBlur=22;g.drawImage(nc,45,467,990,1320);g.restore()
 for(let i of [-1,1]){
 at(540+i*769,1904,i*5.2,.105*i,5.2)
 p('#182b46',[-76,65,-63,-65,63,-65,74,65],6);l('#efd9ad',12,-49,-51,38,47);l('#cc3520',10,-62,-41,-34,-54)
 o('#503932',0,-110,78,66,5);p('#191e33',[-81,-105,-90,-205,88,-205,80,-105],5)
 l('#e3ab4a',6,-85,-191,84,-191);l(K,9,-78,-102,78,-102);l('#ffda85',2,-87,-204,-80,-108);end()}
 rect(grad(1550,1920,'#0d112000','#0d0e22e6'),0,1550,1080,370)
 let shade=g.createRadialGradient(540,976,480,540,976,1150);shade.addColorStop(0,'#06091500');shade.addColorStop(1,'#05091b80');rect(shade,0,0,1080,1920)
 function heading(txt,y,h,w,col){
 g.font='900 '+h+'px Arial Black, Arial';g.textAlign='center';g.lineJoin='round'
 g.strokeStyle='#10101f';g.lineWidth=h*.11;g.strokeText(txt,540,y+9,w);g.strokeText(txt,540,y,w)
 g.fillStyle=col;g.fillText(txt,540,y,w)}
 l('#ffc574',4,144,307,292,307);l('#ffc574',4,788,307,936,307)
 heading('N A P O L E O N',329,51,433,'#ffe8b1')
 heading('WOULD YOU',486,157,934,'#fff8eb')
 heading('SHOOT?',673,218,943,grad(501,715,'#ffbc47','#ff7020'))
 return out.toDataURL('image/png')
}

