import numpy as np,subprocess
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
sr=48000
song=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-ss','31.01','-i','../../../remotion/public/lokaal/amour-plastique.mp3','-t','46','-ac','1','-ar',str(sr),'-f','f32le','-']),'<f4')
rng=np.random.default_rng(42)
def noise(n,f):
 x=sosfilt(butter(3,f,fs=sr,btype='bandpass',output='sos'),rng.normal(size=n))
 return x/x.std()
fx=.002*noise(len(song),[170,450])
def add(start,d,amp,f,mode='air'):
 i=round(start*sr);t=np.arange(min(round(sr*d),len(fx)-i))/sr
 x=noise(len(t),f)
 if mode=='steel':x=.26*x+np.sin(t*8220)+.41*np.sin(t*12754)
 env=np.sin(np.pi*t/d)**2 if mode=='air' else np.exp(-6*t/d)*np.minimum(1,t*480)
 fx[i:i+len(t)]+=amp*x*env
for a in [0,44.55,45.68]:add(a,.32,.022,[520,2400])
add(1.31,.66,.073,[58,174],'hit')
for a in [3.1,38]:
 for n in range(6):
  for dt in [0,.088,.236,.318]:add(a+.61*n+dt,.123,.029,[89,254],'hit')
for a in [19.42,35.88]:add(a,.56,.019,[1800,4100],'steel')
mix=song+fx
mix[:480]*=np.linspace(0,1,480);mix[-2400:]*=np.linspace(1,0,2400)
write('QA/mix.wav',sr,mix.astype('float32'))


