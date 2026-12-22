import sys
from PIL import Image,ImageDraw
from concurrent.futures import ThreadPoolExecutor
a,b,st,o=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
L=list(range(a,b,st));C=12;w,h=170,302
R=lambda i:Image.open(f'../QA/v1/frames/b{i:04d}.jpg').convert('RGB').resize((w,h))
s=Image.new('RGB',(C*w,-(-len(L)//C)*h));d=ImageDraw.Draw(s)
with ThreadPoolExecutor(6) as e:
    for k,im in enumerate(e.map(R,L)):s.paste(im,(k%C*w,k//C*h));d.text((k%C*w+4,k//C*h+h-14),str(L[k]),fill='white')
s.save(o,quality=85)
