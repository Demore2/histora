import time,json
from pathlib import Path
from PIL import Image
D=Path('../QA/v11')
cards=json.loads((D/'cards.json').read_text(encoding='utf8'))
start=(D/'b0000.jpg').stat().st_mtime
import subprocess as sp
from functools import lru_cache
@lru_cache(4)
def layers(n,f):
 h=Image.open(D/f'hud{n}-{f}.png').convert('RGBA')
 return [(h.crop((0,y,1080,z)),y) for y,z in [(160,473),(1290,1550)]]
tmp=Path('../QA/vlad11.tmp.mp4')
out=Path('../Exports/Vlad-IG-v1.1.mp4')
assert not out.exists()
proc=sp.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-', '-i','../Exports/Vlad-IG-v1.mp4','-map','0:v','-map','1:a','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',str(tmp)],stdin=sp.PIPE)
for i in range(1665):
 n=max(j for j,c in enumerate(cards) if c[0]*30<=i)
 f=0 if n in [0,16] else min(i-round(cards[n][0]*30),3*(1+len(cards[n][-1].replace('|',' ').split())))
 nextframe=D/f'b{min(i+1,1664):04}.jpg'
 for _ in range(600):
  if nextframe.exists() and nextframe.stat().st_mtime>=start:break
  time.sleep(.25)
 else:raise TimeoutError(i)
 if i==1664:time.sleep(.4)
 a=Image.open(D/f'b{i:04}.jpg')
 for h,y in layers(n,f):a.paste(h,(0,y),h)
 proc.stdin.write(a.tobytes())
 if i%150==0:print(i,flush=True)
proc.stdin.close()
assert proc.wait()==0
tmp.rename(out)
