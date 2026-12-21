from pathlib import Path
from PIL import Image
import json,subprocess as sp
from functools import lru_cache
D=Path('../QA/v11');M=Path('../QA/master');P=Path('../Publicatie')
cards=json.loads((D/'cards.json').read_text(encoding='utf8'))
cover=Image.open(M/'b1665.jpg')
assert cover.format=='PNG' and cover.size==(1080,1920)
Path('../omslag.png').write_bytes((M/'b1665.jpg').read_bytes())
cover.convert('RGB').save(P/'omslag-upload.jpg',quality=96,subsampling=0,optimize=True)
@lru_cache(4)
def layers(n,f,yt):
 h=Image.open((M if yt else D)/f'hud{n}-{f}.png').convert('RGBA')
 return [(h.crop((0,y,1080,z)),y) for y,z in [(160,473),(1290,1550)]]
for name,start,end in [('base',0,1545),('ig',1545,1665),('yt',1545,1665)]:
 proc=sp.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-', '-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p',M/(name+'.mp4')],stdin=sp.PIPE)
 for i in range(start,end):
  n=max(j for j,c in enumerate(cards) if c[0]*30<=i)
  f=0 if n in [0,16] else min(i-round(cards[n][0]*30),3*(1+len(cards[n][-1].replace('|',' ').split())))
  a=Image.open((M if 615<=i<735 else D)/f'b{i:04}.jpg')
  for h,y in layers(n,f,name=='yt'):a.paste(h,(0,y),h)
  proc.stdin.write(a.tobytes())
  if i%150==0:print(i,flush=True)
 proc.stdin.close()
 assert proc.wait()==0
for suffix,part in [('-yt-tiktok','yt'),('','ig')]:
 out=Path('../final'+suffix+'.mp4')
 tmp=M/('final'+suffix+'.tmp.mp4')
 (M/'list.txt').write_text("file 'base.mp4'\nfile '"+part+".mp4'\n")
 sp.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i',M/'list.txt','-i','../Exports/Vlad-IG-v1.1.mp4','-map','0:v','-map','1:a','-c','copy','-movflags','+faststart',tmp],check=True)
 tmp.rename(out)
