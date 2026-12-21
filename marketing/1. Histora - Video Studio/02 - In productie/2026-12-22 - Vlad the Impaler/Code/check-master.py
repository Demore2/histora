from pathlib import Path
from PIL import Image
import json,subprocess as sp
def cmd(*args):return sp.check_output(args).decode().strip()
def audio(f):return cmd('ffmpeg','-v','error','-i',f,'-map','0:a','-c','copy','-f','hash','-hash','sha256','-')
ref=audio('../Exports/Vlad-IG-v1.1.mp4')
for f in [Path('../final.mp4'),Path('../final-yt-tiktok.mp4'),Path('../Publicatie/ig-upload.mp4'),Path('../Publicatie/yt-tiktok-upload.mp4')]:
 if not f.exists():continue
 meta=json.loads(cmd('ffprobe','-v','error','-show_entries','stream=codec_name,codec_tag_string,nb_frames,width,height,duration,r_frame_rate','-of','json',f))
 v,a=meta['streams']
 assert audio(f)==ref
 assert (v['width'],v['height'],v['nb_frames'],v['r_frame_rate'])==(1080,1920,'1665','30/1')
 assert v['duration']==a['duration']=='55.500000'
 assert v['codec_tag_string']==('hvc1' if f.name=='yt-tiktok-upload.mp4' else 'avc1')
 print(f.name,f.stat().st_size,v['codec_name'],v['codec_tag_string'],'55.5 seconds, audio identical')
for f in ['../omslag.png','../Publicatie/omslag-upload.jpg']:
 im=Image.open(f)
 assert im.size==(1080,1920)
 print(f,im.size,im.format)
 im.verify()
