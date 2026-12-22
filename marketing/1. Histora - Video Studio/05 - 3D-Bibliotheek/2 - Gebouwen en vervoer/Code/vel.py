# python vel.py <uit.jpg> <kolommen> <breedte> <beeld.jpg> ...
import sys
from PIL import Image
o,n,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);F=sys.argv[4:]
I=[Image.open(f) for f in F];h=w*I[0].height//I[0].width
s=Image.new('RGB',(w*n,h*((len(F)+n-1)//n)))
for i,m in enumerate(I):s.paste(m.convert('RGB').resize((w,h),Image.LANCZOS),(i%n*w,i//n*h))
s.save(o,quality=90)
