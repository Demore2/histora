const fs=require('fs'),read=f=>fs.readFileSync('Code/'+f,'utf8')
let s=read('road.js')
s=read('valley.js')+s.slice(s.indexOf('function pose'),s.indexOf('if(t>40){'))+read('cam.txt')+s.slice(s.indexOf('function label'))
s=s.replace('if(crew)Y','if(i===1){X=67;Y=-31+breath*3}if(crew)Y').replace('if(crew)Y+=id%3*3;', 'if(crew)Y+=id%3*3;let elbow=i===1?48:X;').replaceAll('-65,X,Y','-65,elbow,Y').replace("o('#ffe0bd',X+i*11,a,10,10,4)}",read('prop.txt')).replace('48),Y','60),Y').replace('-6-57','-19-24').replace('end();end();end();tex','end();end();end();g.globalCompositeOperation="source-atop";let shade=g.createLinearGradient(80,0,850,90);shade.addColorStop(0,"#ffc77436");shade.addColorStop(.4,"#ffe5bb08");shade.addColorStop(1,"#171e4b45");rect(shade,0,0,960,1440);g.globalCompositeOperation="source-over";tex')
fs.writeFileSync('Code/road2.js',s)


