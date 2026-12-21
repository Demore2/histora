import subprocess,numpy as np
from pathlib import Path
src='Exports/Genghis-Khan-IG-v2.1.mp4'
def decode(*args):
 return subprocess.check_output(['ffmpeg','-loglevel','error','-i',src,*args,'-'])
audio=np.frombuffer(decode('-ar','8000','-ac','1','-f','f32le'),'<f4')[:444000]
p=np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(audio,512)[::80]*np.hanning(512)))
bass=np.maximum(0,np.diff(p[:,2:7],axis=0)).sum(1)
phase=np.argmax(bass[:5500].reshape(-1,50).mean(axis=0))
print('Kick phase ms from cut grid', round(((phase*10+32+250)%500)-250))
frames=np.frombuffer(decode('-vf','scale=108:192','-pix_fmt','gray','-f','rawvideo'),np.uint8).reshape(-1,192,108)
d=np.abs(np.diff(frames.astype('int16'),axis=0)).mean(axis=(1,2))
cuts=-1+np.array([3.5,5,7,9,10.5,12.5,14,15.5,17,18,19.5,21,23,25,26,27,29,31,33,35,37,39,41,43,45,47,49,51,52.5,54.5])
idx=(cuts*30).astype(int)
print('Frames',len(frames),'beat-aligned cuts',sum(idx%15==0),'of',len(idx),'longest shot',max(np.diff(np.r_[0,cuts,55.5])))
print('Median luminance',np.median(frames),'frames without change',sum(d==0))
print('Largest differences outside beat grid',sorted([(round(float(x),1),i) for i,x in enumerate(d,1) if i%15],reverse=True)[:8])
from PIL import Image
o=Image.new('L',(108*12,192*11))
for j,i in enumerate(idx):
 for k,off in enumerate([-3,-1,0,2]):o.paste(Image.fromarray(frames[i+off]),(108*((j%3)*4+k),192*(j//3)))
o.save('QA/v21/cuts.jpg',quality=92)




