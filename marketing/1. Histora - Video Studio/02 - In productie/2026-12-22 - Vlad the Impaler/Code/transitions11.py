from grid import *
import subprocess,numpy as np
cuts=[int(c[0]*30) for c in cards]+[135,240,330,540,795,1140,1665]
cuts.sort()
raw=subprocess.check_output(['ffmpeg','-v','error','-i','../Exports/Vlad-IG-v1.1.mp4','-vf','scale=108:192','-pix_fmt','rgb24','-f','rawvideo','-'])
x=np.frombuffer(raw,'uint8').reshape(-1,192,108,3)
diff=np.abs(np.diff(x.astype('int16'),axis=0)).mean(axis=(1,2,3))
print(len(x),diff[0],diff.min(),np.where(diff<.12))
print([(i,round(float(diff[i-1]),1)) for i in cuts[:-1]])
a=Image.new('RGB',(108*12,192*8))
for j,i in enumerate(cuts):
 for k,off in enumerate([-3,-1,0,3]):
  a.paste(Image.fromarray(x[(i+off)%1665]),(108*(4*(j%3)+k),192*(j//3)))
a.save('../QA/v11/cuts.jpg',quality=94)
a.resize((648,768)).save('../QA/v11/cuts-small.jpg',quality=94)
