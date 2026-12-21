import numpy as np,subprocess
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
sr=48000
song=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-ss','31.01','-i','../../../remotion/public/lokaal/amour-plastique.mp3','-t','55.5','-ac','1','-ar',str(sr),'-f','f32le','-']),'<f4')
rng=np.random.default_rng(42)
def noise(n,f):
 x=sosfilt(butter(3,f,fs=sr,btype='bandpass',output='sos'),rng.normal(size=n))
 return x/x.std()
fx=.002*noise(len(song)+sr,[170,450])
def add(start,d,amp,f,mode='air'):
 i=round(start*sr);t=np.arange(min(round(sr*d),len(fx)-i))/sr
 x=noise(len(t),f)
 if mode=='steel':x=.26*x+np.sin(t*8220)+.41*np.sin(t*12754)
 env=np.sin(np.pi*t/d)**2 if mode=='air' else np.exp(-6*t/d)*np.minimum(1,t*480)
 fx[i:i+len(t)]+=amp*x*env

for a in [4.23,4.52,4.77]:add(a,.23,.012,[1200,3100],'steel')
for a in [15.15,15.26,17.62,26.31,37.88]:add(a,.31,.052,[86,254],'hit')
for a in [7.03,18.05,23.02,27.05,33.05,42.84,45.01]:
 for n in range(3):
  for dt in [0,.088,.236,.318]:add(a+.61*n+dt,.123,.023,[89,254],'hit')
for a in [19.42,19.58,20.05]:add(a,.47,.011,[360,2400])
for a in [0,10.5,17.05,24.92,35,47.51,52.46,55]:add(a,.91,.012,[240,850])
for a in [3.51,14.01,49.05]:
 for i in range(26):add(a+rng.uniform(0,2.4),.065,.009,[460,2200],'hit')

fx=fx[sr:]
for key,track in [('music',song+fx),('fx',fx)]:
 track[:480]*=np.linspace(0,1,480)
 track[-2400:]*=np.linspace(1,0,2400)
 write('QA/v21/'+key+'.wav',sr,track.astype('float32'))
