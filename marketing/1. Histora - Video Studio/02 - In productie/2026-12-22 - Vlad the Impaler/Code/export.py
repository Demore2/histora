from grid import *
import subprocess as sp
from functools import lru_cache
@lru_cache(4)
def layers(n,f):
 h=Image.open(D/f'hud{n}-{f}.png').convert('RGBA')
 return [(h.crop((0,y,1080,z)),y) for y,z in [(160,473),(1290,1550)]]
frame(1665).save('../omslag.png')
frame(1665).crop((0,240,1080,1680)).resize((324,432)).save('../QA/raster.png')
tmp=Path('../QA/vlad.tmp.mp4')
out=Path('../Exports/Vlad-IG-v1.mp4')
assert not out.exists()
proc=sp.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-', '-i',str(D/'music.wav'),'-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-af','loudnorm=I=-14:TP=-2.3:LRA=4','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart',str(tmp)],stdin=sp.PIPE)
for i in range(1665):
 n=max(j for j,c in enumerate(cards) if c[0]*30<=i)
 f=0 if n in [0,16] else min(i-round(cards[n][0]*30),3*(1+len(cards[n][-1].replace('|',' ').split())))
 a=Image.open(D/f'b{i:04}.jpg')
 for h,y in layers(n,f):a.paste(h,(0,y),h)
 proc.stdin.write(a.tobytes())
 if i%150==0:print(i,flush=True)
proc.stdin.close()
assert proc.wait()==0
tmp.rename(out)
