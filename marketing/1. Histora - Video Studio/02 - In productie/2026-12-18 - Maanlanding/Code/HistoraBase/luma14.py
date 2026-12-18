import subprocess as sp,numpy as np,json
from pathlib import Path
q=Path('../../QA/V14')
f='../../Exports/Apollo11-IG-V1.4.mp4'
p=sp.Popen(['ffmpeg','-loglevel','error','-i',f,'-vf','extractplanes=y','-pix_fmt','gray','-f','rawvideo','-'],stdout=sp.PIPE)
values=[]
while True:
 data=p.stdout.read(1080*1920)
 if not data:break
 a=np.frombuffer(data,dtype=np.uint8)
 med=np.partition(a,len(a)//2)[len(a)//2]
 values.append(int(med))
assert p.wait()==0 and len(values)==1742
print(len(values),np.median(values),min(values),max(values))
(q/'luma-full.json').write_text(json.dumps(dict(median=float(np.median(values)),per_frame=values)))

