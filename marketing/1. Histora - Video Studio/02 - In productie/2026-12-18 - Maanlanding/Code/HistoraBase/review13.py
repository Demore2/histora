import subprocess as sp,numpy as np,json
from PIL import Image,ImageDraw
from pathlib import Path
q=Path('../../QA/V13')
f='../../Exports/Apollo11-IG-V1.3.mp4'
cuts=json.loads((q/'cuts.json').read_text())
ps=sp.Popen(['ffmpeg','-loglevel','error','-i',f,'-vf','scale=144:256','-pix_fmt','rgb24','-f','rawvideo','-'],stdout=sp.PIPE)
n=0;last=None;ds=[];med=[]
pages=[Image.new('RGB',(960,9*170)) for i in range(4)]
overview=Image.new('RGB',(144*7,256*5))
while True:
 data=ps.stdout.read(144*256*3)
 if not data:break
 im=Image.frombytes('RGB',(144,256),data);a=np.asarray(im.convert('L')).astype('int16')
 if last is not None:ds.append(np.abs(last-a).mean())
 med.append(np.median(a));last=a
 for i,c in enumerate(cuts[:-1]):
  if n==(c+cuts[i+1])//2:overview.paste(im,(144*(i%7),256*(i//7)))
  if n-c in [-12,-8,-4,-2,-1,0,1,2,5,9]:
   k=[-12,-8,-4,-2,-1,0,1,2,5,9].index(n-c);pages[i//9].paste(im.resize((96,170)),(96*k,170*(i%9)))
 n+=1
print(n,min(med),np.median(med),max(med),min(ds),np.where(np.array(ds)<.02)[0][:30])
for i,p in enumerate(pages):p.crop((0,0,960,1020 if i==3 else 1530)).resize((680,722 if i==3 else 1084)).save(q/f'cuts{i}.jpg',quality=89)
overview.save(q/'shots.jpg',quality=93)




