import subprocess as sp,numpy as np,json
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
q=Path('../../QA/V14')
cuts=json.loads((q/'cuts.json').read_text())
frames=[0,125,262,526,606,671,752,928,1013,1039,1065,1179,1308,1557,1699,1730]
compare=Image.new('RGB',(1696,4*404+108),'#0c1525')
draw=ImageDraw.Draw(compare)
def font(n):return ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',n)
draw.text((26,24),'APOLLO 11    /    INSTAGRAM',font=font(36),fill='white')
draw.text((1670,31),'V1.3    /    V1.4        •        30 FPS',font=font(25),fill='#ff9756',anchor='ra')
overview=Image.new('RGB',(144*7,256*5))
sheet=Image.new('RGB',(1240,34*206+66),'#0c1525')
labels=ImageDraw.Draw(sheet)
labels.text((24,16),'APOLLO 11    /    V1.4       •       CUTS     /     30 FPS',fill='white',font=font(26))
for v in [13,14]:
 f=f'../../Exports/Apollo11-IG-V1.{v-10}.mp4'
 cmd=['ffmpeg','-loglevel','error','-i',f,'-vf','scale=198:352','-pix_fmt','rgb24','-f','rawvideo','-']
 ps=sp.Popen(cmd,stdout=sp.PIPE)
 n=0;last=None;ds=[];med=[]
 while True:
  data=ps.stdout.read(198*352*3)
  if not data:break
  im=Image.frombytes('RGB',(198,352),data);a=np.asarray(im.convert('L')).astype('int16')
  if last is not None:ds.append(np.abs(last-a).mean())
  med.append(np.median(a));last=a
  if n in frames:
   i=frames.index(n);x=14+424*(i%4);y=87+404*(i//4)
   if v==13:draw.text((x+1,y),'1.3',font=font(20),fill='#98b0cc');draw.text((x+199,y),f'{n/30:.2f} s',font=font(20),anchor='ma',fill='white')
   else:draw.text((x+399,y),'1.4',font=font(20),fill='#ff9756',anchor='ra')
   compare.paste(im,(x+(v-13)*202,y+31))
  if v==14:
   for i,c in enumerate(cuts[:-1]):
    if n==(c+cuts[i+1])//2:overview.paste(im.resize((144,256)),(144*(i%7),256*(i//7)))
    offs=[-12,-8,-4,-2,-1,0,1,2,5,9]
    if n-c in offs:
     k=offs.index(n-c);y=66+206*i
     sheet.paste(im.resize((108,192)),(125+k*110,y))
     if k==5:
      labels.text((10,y+60),f'{c/30:.2f} s',font=font(21),fill='#ff9756')
      labels.text((10,y+95),f'F {c}',font=font(17),fill='white')
      labels.rectangle((124+k*110,y-1,124+k*110+109,y+192),outline='#ff9756',width=2)
  n+=1
 assert ps.wait()==0 and n==1742
 result=dict(frames=n,median=float(np.median(med)),minimum=float(min(med)),max=float(max(med)),repeats=int(sum(np.array(ds)<.02)))
 print(v,result)
 (q/f'metrics{v}.json').write_text(json.dumps(result))
compare.save('../../Vergelijking-V1.3-V1.4.jpg',quality=95)
sheet.save(q/'cuts-sheet.jpg',quality=93)
sheet.resize((496,2828)).save(q/'small.jpg',quality=89)
overview.save(q/'shots.jpg',quality=95)

