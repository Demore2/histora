import numpy as np,subprocess
from scipy.signal import find_peaks
x=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i','../../../remotion/public/lokaal/amour-plastique.mp3','-ac','1','-ar','8000','-f','f32le','-']),'<f4')
s=np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(x,512)[::80]*np.hanning(512)))
for y in [s[:,2:7],s[:,8:]]:
 z=np.maximum(0,np.diff(y,axis=0)).sum(1)
 a=np.correlate(z,z,'full')[len(z)-1:]
 print(sorted(find_peaks(a[:300])[0],key=lambda i:-a[i])[:10])
 print([(i,round(z[i:i+500].mean(),2)) for i in range(0,10000,500)])
 print(find_peaks(z[:6000],distance=35,prominence=np.percentile(z,97))[0])
