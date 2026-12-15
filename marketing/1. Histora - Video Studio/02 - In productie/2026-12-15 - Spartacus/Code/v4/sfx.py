import numpy as np
from scipy.io.wavfile import write
from scipy.signal import iirpeak,lfilter,butter,sosfilt
r=48000
rng=np.random.default_rng(39)
a=np.zeros((8*r,2))
def layer(start,y,amp,pan):
 i=round(start*r)
 y=y/max(np.max(abs(y)),1e-6)
 a[i:i+len(y)]+=amp*y[:,None]*[1-pan,1+pan]
for j in range(75):
 start=rng.uniform(.36,5.55)
 t=np.arange(9000)/r
 x=sosfilt(butter(2,[70,290],fs=r,btype='bandpass',output='sos'),rng.normal(size=t.size))
 layer(start,(x+0.006*rng.normal(size=t.size))*np.exp(-30*t),.013+start*.005,rng.uniform(-.6,.6))
for j in range(21):
 d=rng.uniform(.63,1.53)
 t=np.arange(int(r*d))/r
 f=rng.uniform(118,258)*(1+.19*np.sin(t/d*4)-.09*t+.023*np.sin(48*t))
 phase=2*np.pi*np.cumsum(f)/r
 x=sum(np.sin(phase*i)/i**.62 for i in range(1,24))+.64*rng.normal(size=len(t))
 y=sum(lfilter(*iirpeak(h*rng.uniform(.88,1.11),q,fs=r),x)*v for h,q,v in [(760,5,1.2),(1220,7,.96),(2700,8,.35)])
 layer(3.04+rng.uniform(0,.63),y*np.sin(np.pi*t/d)**.78,.056,rng.uniform(-.7,.7))
for j,start in enumerate([.17,4.36,4.73,5.08,5.51,6.11]):
 t=np.arange(r)/r
 h=rng.uniform(630,1130)
 x=sum(np.sin(2*np.pi*t*h*f)*np.exp(-t*(6+f*2)) for f in [1,1.414,2.38,4.73])
 y=x+1.5*rng.normal(size=t.size)*np.exp(-t*85)
 layer(start,y,.073,rng.uniform(-.5,.5))
for d,v in [(.084,.19),(.17,.13),(.295,.08)]:
 i=int(d*r);a[i:]+=a[:-i,::-1]*v
write('Tests/V4/effects.wav',r,a.astype('float32'))

