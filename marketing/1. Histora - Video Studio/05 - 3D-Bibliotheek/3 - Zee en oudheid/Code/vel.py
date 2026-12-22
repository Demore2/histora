# vel.py <map> <uit.jpg> <kolommen> <breedte> [alle|a,b,c]: contactvel van gerenderde beelden
import sys,glob,os
from PIL import Image
d,o,n,w=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);L=sorted(glob.glob(d+'/b*.*'))
im=[Image.open(f).convert('RGB') for f in L];h=round(w*im[0].height/im[0].width);s=Image.new('RGB',(w*n,h*((len(L)+n-1)//n)),'#888')
for i,f in enumerate(im):s.paste(f.resize((w,h),Image.LANCZOS),(i%n*w,i//n*h))
s.save(o,quality=90)
