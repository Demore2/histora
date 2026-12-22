# strip.py <framesmap> <uit.jpg> <kolommen> <breedte> <frames of a-b/stap,...>
import sys
from PIL import Image
d,o,n,w,sp=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),sys.argv[5];L=[]
for p in sp.split(','):
    if '-' in p:
        a,b=p.split('-');b,st=(b.split('/')+['1'])[:2];L+=range(int(a),int(b)+1,int(st))
    else:L.append(int(p))
h=w*16//9;s=Image.new('RGB',(w*n,h*((len(L)+n-1)//n)))
for i,f in enumerate(L):
    im=Image.open(f'{d}/b{f:04d}.jpg');im.draft('RGB',(w*2,h*2));s.paste(im.resize((w,h)),(i%n*w,i//n*h))
s.save(o,quality=88)
