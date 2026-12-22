# vel.py <uit.jpg> <kolommen> <breedte> <hoogte> <beelden...>
import sys,os
from PIL import Image,ImageDraw
o,n,w,h=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]);F=sys.argv[5:]
s=Image.new('RGB',(n*w,((len(F)+n-1)//n)*h));d=ImageDraw.Draw(s)
for i,f in enumerate(F):
    s.paste(Image.open(f).resize((w,h)),(i%n*w,i//n*h));d.text((i%n*w+6,i//n*h+4),os.path.basename(f)[:-4],fill='black')
os.makedirs(os.path.dirname(o),exist_ok=True);s.save(o,quality=88)
