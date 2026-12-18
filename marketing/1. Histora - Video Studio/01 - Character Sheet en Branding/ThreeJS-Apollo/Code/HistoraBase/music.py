import numpy as np,subprocess as sp
from scipy.signal import butter,sosfilt
r=48000
x=np.zeros(10*r)
def note(at,d,f,k,fall=2,end=None):
 i=round(at*r);t=np.arange(min(round(d*r),len(x)-i))/r
 if f:
  s=np.sin(np.pi*t*(2*f+((end or f)-f)*t/d))
 else:s=sosfilt(butter(2,[100,1600],btype='bandpass',fs=r,output='sos'),np.random.default_rng(i).normal(size=len(t)))
 x[i:i+len(t)]+=s*k*(1-np.exp(-t*58))*np.exp(-fall*t/d)*np.minimum(1,(d-t)*5)
for a,h in [(0,146.83),(2.15,110),(4.5,130.81),(6.75,98),(8.68,146.83)]:
 for j in [1,1.5,2,2.52,3,4]:
  note(a,3.8,h*j,.05/j,1.6,h*j+.8)
for a,f in [(.13,587),(.36,880),(2.15,293.66),(2.62,440),(3.1,659),(4.52,523),(5.69,392),(6.8,587),(7.13,784),(7.73,988),(8.72,880),(9,1174)]:
 note(a,1.6,f,.033,4);note(a,1.4,f*2.005,.009,5)
for a in [1.73,2.22,3.69,3.75,6.45]:
 note(a,.42,0,.057,4);note(a,.29,146,.088,3,40)
x[-24000:]*=np.linspace(1,0,24000)
sp.run('ffmpeg -loglevel error -y -ar 48000 -ac 1 -f f32le -i - -af loudnorm=I=-16:LRA=4:TP=-2,aresample=48000 sound.wav',input=x.astype('<f4').tobytes(),check=True)

