from pathlib import Path
import subprocess as sp,json
from PIL import Image
files=[Path('../Exports/Vlad-IG-v'+k+'.mp4') for k in ('1','1.1')]
hashes=[sp.check_output(['ffmpeg','-loglevel','error','-i',f,'-map','0:a','-c','copy','-f','hash','-hash','sha256','-']).decode().strip() for f in files]
assert hashes[0]==hashes[1]
print('AAC matches V1',hashes[0])
x=json.loads(sp.check_output(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,nb_frames,r_frame_rate,duration','-of','json',files[1]]))
print(x)
assert x['streams'][0]['nb_frames']=='1665'
a=Image.new('RGB',(1350,480))
for j,t in enumerate([0,9,22,38,49]):
 path=f'../QA/v11/second-{t}.png'
 sp.run(['ffmpeg','-loglevel','error','-y','-ss',str(t),'-i',files[1],'-frames:v','1',path],check=True)
 a.paste(Image.open(path).resize((270,480)),(j*270,0))
a.save('../QA/v11/phone.jpg',quality=95)
