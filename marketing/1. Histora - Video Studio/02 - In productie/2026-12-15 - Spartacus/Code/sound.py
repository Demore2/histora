import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
r=48000
rng=np.random.default_rng(73)
n=r*51
t=np.arange(n)/r
out=np.zeros((n,2))
def put(a,d,lo,hi,v,pan=0,dec=3,tone=0):
 i=int(a*r); h=int(d*r);u=np.arange(h)/r
 b=sosfilt(butter(2,[lo,hi],fs=r,btype='bandpass',output='sos'),rng.normal(size=h))
 b=b/(b.std()+1e-8)
 if tone:b=.25*b+np.sin(2*np.pi*tone*u+1.4*np.sin(u*19))
 b*=v*np.exp(-dec*u/d)*np.minimum(1,u/.012)*np.minimum(1,(d-u)/.09)
 out[i:i+h]+=b[:,None]*[1-pan,1+pan]
for j in range(2):
 b=sosfilt(butter(2,[110,560],fs=r,btype='bandpass',output='sos'),rng.normal(size=n))
 out[:,j]+=b/b.std()*.0018*(1+.28*np.sin(t*1.1)+.12*np.sin(t*3+j))
for a in [.05,.54,1.08,1.39,4.76,5.51,6.42,24.02,24.54,25.15,25.69,26.26]:
 put(a,.41,1800,6800,.008,.28)
for a in [1.59,7.18,13.8,18.05,21.58,26.56,31.12,38,42.66,46.14]:
 put(a,.86,55,135,.016,0,6)
for a in [1.75,16,19,21.55,24,26.41,33.52,42.75,46.16]:
 for j,f in enumerate([146.83,220,293.66,440] if a<42 else [196,294,392,493.88]):
  put(a+.112*j,2.4,400,1200,.0048,-.25+j*.16,3,f)
for a in list(np.arange(7.21,13.72,.29))+list(np.arange(39.6,42.56,.18))+[31.17,31.35]:
 put(a,.21,78,260,.019,rng.uniform(-.45,.45))
 put(a,.18,850,3200,.005)
for a in np.arange(29,30.96,.38).tolist()+[35.3,36.26,36.69,37.28,37.78]:
 put(a,.31,250,650,.011,-.2,5,369)
 put(a,.28,400,1600,.006)
for a in [17.12,17.38,23.18,43.81,44.08]:
 put(a,.23,1200,3000,.003,.48,2,1930)
write('Audio/ambience.wav',r,out.astype('float32'))

