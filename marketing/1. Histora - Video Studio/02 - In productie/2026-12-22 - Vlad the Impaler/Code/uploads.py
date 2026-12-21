import time,subprocess as sp
from pathlib import Path
M=Path('../QA/master')
for _ in range(150):
 if Path('../final.mp4').exists():break
 time.sleep(1)
def upload(yt):
 source='../final-yt-tiktok.mp4' if yt else '../final.mp4'
 out=Path('../Publicatie')/('yt-tiktok-upload.mp4' if yt else 'ig-upload.mp4')
 tmp=M/(out.stem+'.tmp.mp4')
 for rate in ([1120,980] if yt else [4380,3950]):
  codec=['-c:v','libx265','-preset','veryfast','-x265-params','log-level=error:strict-cbr=1:aq-mode=2','-tag:v','hvc1'] if yt else ['-c:v','libx264','-preset','fast']
  sp.run(['ffmpeg','-loglevel','error','-y','-i',source,*codec,'-b:v',str(rate)+'k','-maxrate',str(rate)+'k','-bufsize',str(rate*2)+'k','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',tmp],check=True)
  print(out,tmp.stat().st_size,flush=True)
  if tmp.stat().st_size <= (9500000 if yt else 35000000):
   tmp.rename(out);return
 raise ValueError(out)
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(2) as pool:list(pool.map(upload,[True,False]))
