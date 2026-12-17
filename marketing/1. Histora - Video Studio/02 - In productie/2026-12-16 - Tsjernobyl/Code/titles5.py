import cv2 as cv,numpy as np,re,os,math
from PIL import Image,ImageDraw,ImageFont
from functools import lru_cache
def cues(path):
 def seconds(a):
  h,m,s,ms=map(int,re.split('[:,]',a))
  return 3600*h+60*m+s+.001*ms
 return [(seconds(a),seconds(b),v.strip()) for a,b,v in re.findall(r'([\d:,]+) --> ([\d:,]+)\s+([^\n]+)',open(path,encoding='utf-8-sig').read())]
ig=cues('Dan-V2.srt')
yt=cues('Dan-YT-TikTok-V4.1.srt')
@lru_cache(None)
def label(v,size,width):
 font=ImageFont.truetype('C:/Windows/Fonts/ariblk.ttf',size)
 w=math.ceil(font.getlength(v))+size//2
 a=Image.new('RGBA',(w,int(size*1.6)))
 d=ImageDraw.Draw(a)
 d.text((w//2,int(size*.76)),v,font=font,anchor='mm',fill='white',stroke_width=int(size*.1),stroke_fill='#151322')
 if w>width:a=a.resize((width,a.height),Image.Resampling.LANCZOS)
 b=np.asarray(a)
 return b[:,:,:3],b[:,:,3:].astype('float32')/255
def put(a,v,y,size=76,width=874,x=510):
 b,mask=label(v,size,width)
 h,w=b.shape[:2];y-=h//2;x-=w//2
 roi=a[y:y+h,x:x+w]
 roi[:]=roi*(1-mask)+b*mask
def sub(a,n,l):
 t=n/30
 j,v=next((k,v) for k,(s,e,v) in enumerate(l) if s<=t+1e-7<e)
 if j<2:
  put(a,'CHERNOBYL',229,115,904,535)
  put(a,'1986',342,80,480,535)
 if j>=40:
  put(a,'Follow for more',220,86,850)
  put(a,'history in a minute',319,82,872)
 words=v.split()
 if len(v)>19:
  k=min(range(1,len(words)),key=lambda i:abs(len(' '.join(words[:i]))-len(v)/2))
  put(a,' '.join(words[:k]),1360)
  v=' '.join(words[k:])
 put(a,v,1454)
if __name__=='__main__':print(len(ig),len(yt),ig[:2],yt[-3:])
