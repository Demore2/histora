from pathlib import Path
import json,subprocess as sp,hashlib
from PIL import Image
d=Path('../..')
def audit(v):
 f=d/f'Exports/Apollo11-IG-V1.{v}.mp4'
 a=json.loads(sp.check_output(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,channels,r_frame_rate,nb_frames,duration:format=duration','-of','json',f]))
 a['aac']=sp.check_output(['ffmpeg','-loglevel','error','-i',f,'-map','0:a','-c','copy','-f','hash','-']).decode().strip()
 return a
a,b=audit(3),audit(4)
print(a,b)
assert a==b
b['source']=hashlib.sha256((d/'Dan.mp3').read_bytes()).hexdigest()
im=Image.open(d/'omslag-v1.4.png').convert('RGB')
assert im.size==(1080,1920)
b['cover']=[(n,v) for n,v in im.getcolors(3000000) if v in [(255,255,255),(238,122,62),(28,26,22)]]
assert len(b['cover'])==3
(d/'QA/V14/audit.json').write_text(json.dumps(b,indent=2))

