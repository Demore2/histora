from PIL import Image
from pathlib import Path
from functools import lru_cache
import json,time,subprocess,sys
D=Path('QA/v21')
cards=json.loads((D/'cards.json').read_text(encoding='utf8'))
@lru_cache(maxsize=12)
def hud(n,f):
 im=Image.open(D/f'hud{n}-{f}.png').convert('RGBA')
 return [(im.crop((0,y,1080,z)),y) for y,z in [(160,473),(1290,1550)]]
def scene(i):
 p=D/f'b{i:04}.jpg'
 a=Image.open(p).convert('RGB')
 if a.height==1920:return a
 bg=Image.open(f'QA/v2/f{i+30:04}.jpg').convert('RGB')
 bg.paste(a.crop((0,0,1080,448)),(0,0))
 bg.paste(a.crop((0,448,1080,784)),(0,1248))
 return bg
def final(i,yt=False):
 n=max(j for j,c in enumerate(cards[:17]) if c[0]*30<=i)
 if n==13 and yt:n=17
 count=len(cards[n][4].replace('|',' ').split())
 f=min(i-int(cards[n][0]*30),3*(count+1)) if n else 0
 bg=scene(i)
 for h,y in hud(n,f):bg.paste(h,(0,y),h)
 return bg
def encode(name,a,b):
 print(name,a,b,flush=True)
 with subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-an','-c:v','libx264','-threads','6','-pix_fmt','yuv420p','-preset','veryfast','-crf','15','-video_track_timescale','15360',str(D/(name+'.mp4'))],stdin=subprocess.PIPE) as proc:
  for i in range(a,b):
   for j in range(600):
    if (D/f'b{min(1664,i+2):04}.jpg').exists():break
    time.sleep(.25)
   im=final(i,name=='link')
   if i%15==0:im.resize((270,480)).save(D/f'{name}{i:04}.jpg',quality=94)
   proc.stdin.write(im.tobytes())
  proc.stdin.close()
  assert proc.wait()==0
if __name__=='__main__':
 for name,a,b in [('start',0,1200),('history',1200,1320),('link',1200,1320),('end',1320,1665)]:
  if len(sys.argv)==1 or name in sys.argv:encode(name,a,b)

