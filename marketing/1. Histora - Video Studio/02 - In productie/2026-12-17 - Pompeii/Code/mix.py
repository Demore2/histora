import numpy as np, wave, json
from scipy import signal as sig
from scipy.io.wavfile import read,write
from scipy.ndimage import gaussian_filter1d
sr,a=read('Audio/dan.wav');a=a.astype(float)/32768
n=int(59.8*sr);a=np.pad(a,(0,n-len(a)))
rng=np.random.default_rng(426)
def band(x,lo,hi):return sig.sosfilt(sig.butter(2,[lo,hi],fs=sr,btype='bandpass',output='sos'),x)
def save(file,x):write('Audio/'+file+'.wav',sr,np.float32(x))
# speech levelling, short-term envelope and soft peaks
a=sig.sosfilt(sig.butter(2,70,fs=sr,btype='high',output='sos'),a)
def smooth(x,sec):
 e=np.sqrt(np.mean(x.reshape(-1,480)**2,axis=1))
 return np.interp(np.arange(n)/480,np.arange(len(e))+.5,gaussian_filter1d(e,sec*100))
a*=np.clip((.056/np.maximum(smooth(a,.65),.016))**.64,.53,1.9)
a*=np.clip((.07/np.maximum(smooth(a,.043),.02))**.27,.56,1.23)
a=.795*np.tanh(3.41*a/.795)
save('voice',a)
bed=np.zeros(n);fx=np.zeros(n)
def add(bus,start,x):
 i=int(sr*start);l=min(len(x),n-i)
 bus[i:i+l]+=x[:l]
def T(d):return np.arange(int(sr*d))/sr
def env(t,atk,rel):return np.minimum(1,t/atk)*np.minimum(1,(t[-1]-t)/rel)
def noise(t,l,h):
 z=band(rng.standard_normal(len(t)),l,h)
 return z/(np.std(z)+1e-8)
def air(start,d,l,h,k):
 t=T(d)
 add(fx,start,k*noise(t,l,h)*env(t,.22,.35)*(.72+.2*np.sin(t*4.2)+.08*np.cos(t*9.3)))
def hit(s,f,k,d=.31):
 t=T(d)
 z=np.sin(6.283*f*t+2.5*(1-np.exp(-55*t)))+.35*np.sin(6.283*f*1.52*t)
 add(fx,s,k*(z+.61*noise(t,240,2400)*np.exp(-45*t))*np.exp(-6*t/d)*env(t,.002,.025))
def pluck(s,m,k,d):
 t=T(d);f=440*2**((m-69)/12)
 y=sum((1/h**1.54)*np.cos(2*np.pi*f*h*t+.009*h*np.sin(14*t))*np.exp(-(2+h*.63)*t/d) for h in range(1,6))
 add(bed,s,k*y*env(t,.009,.22))
# Original low strings with sparse plucked melody
for i,ch in enumerate([[38,45,53],[34,41,50],[36,43,52],[38,45,53],[31,43,50],[34,41,50],[38,45,53],[33,40,49],[38,45,53],[36,43,52],[34,41,50],[33,40,49],[38,45,53],[34,41,50],[31,43,50],[38,45,53]]):
 s= i*3.75
 t=T(4.44)
 for h,m in enumerate(ch):
  f=440*2**((m-69)/12)
  p=2*np.pi*f*t+.057*np.sin(23*t+h)
  z=(np.sin(p)+.44*np.sin(p*2)+.16*np.sin(p*3)+.41*np.sin(p*1.003))
  add(bed,s,z*env(t,.69,.83)*(.0105 if h==0 else .0062))
 for k,m in enumerate([ch[2]+12,ch[1]+12,ch[0]+24,ch[2]]):
  if i not in (7,10,11) and (i<8 or k%2==0):pluck(s+k*.9375,m,.018 if k else .024,1.91)
for s in np.arange(23.85,31.9,.61):hit(s,63,.028,.54)
air(0,12.95,100,480,.006)
for s in rng.uniform(.03,11.44,49):hit(s,rng.uniform(560,1280),rng.uniform(.001,.009),.069)
for s in [1.32,6.83,10.64,23.38,29.88,49.19]:air(s,.53,240,1120,.013)
for s in [6.9,7.06,23.58,23.71]:hit(s,186,.025,.18)
for s,k,d in [(11.56,.022,5.75),(13.28,.032,2.14),(24.65,.011,4.76),(28.42,.044,2.27),(42.12,.032,3.8),(44.59,.05,1.6)]:
 air(s,d,39,164,k);air(s,d,160,590,k*.32)
air(16.2,15.87,180,820,.007)
for s,f,k in [(18.33,334,.092),(18.66,428,.037),(19.77,532,.015),(25.32,211,.087),(26.65,178,.1),(28.86,92,.081),(30.54,131,.11),(30.65,173,.041),(40.48,92,.04),(48.79,324,.063),(49.87,117,.054)]:hit(s,f,k)
for s in [28.26,48.91]:
 t=T(.88);add(fx,s,.014*env(t,.13,.18)*(np.sin(2*np.pi*(161*t+69*t**2)+.3*np.sin(t*73))+.6*noise(t,550,1270)))
for s in rng.uniform(27.27,32,89):hit(s,rng.uniform(145,439),rng.uniform(.004,.024),.18)
for s in np.arange(32.16,41.05,1.22):
 air(s,1.93,110,1280,.012);air(s+.27,.94,580,2560,.005)
air(37.39,4.31,92,232,.012)
air(45.03,1.46,120,1250,.025)
air(46.43,10.23,126,388,.005)
for s in rng.uniform(48.52,50.2,33):hit(s,rng.uniform(300,904),.007,.065)
pluck(50.33,74,.022,3.12);pluck(55.84,62,.033,2.48);pluck(57.34,69,.028,2.17)
time=T(59.8)
dips=np.interp(time,[0,18,24.21,24.44,24.65,25.25,25.32,40,41.67,41.81,42.09,42.3,45.9,46.19,46.9,59.42,59.76],[1,1,.8,.25,.26,.23,1,.88,.4,.01,.01,1,1,.09,.63,.74,0])
save('score',bed*dips);save('effects',fx*dips);save('bed',1.81*(bed+fx)*dips)

