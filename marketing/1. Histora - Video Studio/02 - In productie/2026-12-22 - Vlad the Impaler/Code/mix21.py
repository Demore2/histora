import numpy as np,subprocess
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
sr=48000
song=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-ss','31.01','-i','../../../../remotion/public/lokaal/amour-plastique.mp3','-t','55.5','-ac','1','-ar',str(sr),'-f','f32le','-']),'<f4')
rng=np.random.default_rng(42)
def noise(n,f):
 x=sosfilt(butter(3,f,fs=sr,btype='bandpass',output='sos'),rng.normal(size=n))
 return x/x.std()
fx=np.zeros(len(song)+sr)
def add(start,d,amp,f,mode='air'):
 i=round(start*sr);t=np.arange(min(round(sr*d),len(fx)-i))/sr
 x=noise(len(t),f)
 if mode=='steel':x=.26*x+np.sin(t*8220)+.41*np.sin(t*12754)
 env=np.sin(np.pi*t/d)**2 if mode=='air' else np.exp(-6*t/d)*np.minimum(1,t*480)
 fx[i:i+len(t)]+=amp*x*env


for a in [4.1,10.3,14.4,16.9,22.94,29.9,40.12]:add(a,.42,.066,[75,290],'hit')
for a in [2.5,24.5,28.5,29.7,31,43.5]:
 for n in range(2):
  for dt in [0,.088,.236,.318]:add(a+.61*n+dt,.123,.023,[89,254],'hit')
for a in [1,15,16.5,35.8,47,51.5]:add(a,.8,.009,[240,850])
for a in [4.15,23,40.18]:add(a,.26,.009,[1100,3000],'steel')
fx=fx[:len(song)]
for key,track in [('music',song+fx),('fx',fx)]:
 track[:480]*=np.linspace(0,1,480)
 track[-2400:]*=np.linspace(1,0,2400)
 write('../QA/v21/'+key+'.wav',sr,track.astype('float32'))
