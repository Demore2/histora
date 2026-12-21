from pathlib import Path
import subprocess as sp
D=Path('QA/v21')
def run(*a):sp.run(['ffmpeg','-loglevel','error','-y',*map(str,a)],check=True)
for part,num in [('start',1200),('history',120),('link',120),('end',345)]:
 count=int(sp.check_output(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',D/(part+'.mp4')]))
 assert count==num,(part,count)
for channel,cta,audio in [('IG','history','music'),('YT','link','music'),('TikTok','link','fx')]:
 filename='Genghis-Khan-'+channel+'-v2.1'+('-zonder-lied' if audio=='fx' else '')+'.mp4'
 out=Path('Exports')/filename
 assert not out.exists()
 playlist=D/(channel+'.txt')
 playlist.write_text(''.join(f"file '{x}.mp4'\n" for x in ['start',cta,'end']))
 tmp=D/(channel+'.tmp.mp4')
 af='loudnorm=I=-14:TP=-1.6:LRA=3' if audio=='music' else 'anull'
 run('-f','concat','-safe','0','-i',playlist,'-i',D/(audio+'.wav'),'-map','0:v','-map','1:a','-c:v','copy','-af',af,'-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart',tmp)
 tmp.rename(out)
 print(out,flush=True)

