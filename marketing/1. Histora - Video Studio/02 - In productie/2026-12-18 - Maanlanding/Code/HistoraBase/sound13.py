import numpy as np,subprocess as sp
from scipy.signal import butter,sosfilt
R=48000
def load(f):return np.frombuffer(sp.check_output(f'ffmpeg -loglevel error -i {f} -f f32le -'),'<f4')
v=load('speech.wav');y=load('bed.wav')[:len(v)]*.46
rng=np.random.default_rng(42)
def fx(a,d,f,h,k,dec=2,attack=.012,mod=0):
 i=round(a*R);t=np.arange(min(len(y)-i,round(d*R)))/R
 if f<0:
  x=sosfilt(butter(3,[-f,h],fs=R,btype='bandpass',output='sos'),rng.normal(size=len(t)));x/=np.std(x)
 else:x=np.sin(np.pi*2*t*(f+(h-f)*t/(2*d)))
 y[i:i+len(t)]+=k*x*np.minimum(1,t/attack)*np.minimum(1,(d-t)/min(.18,d*.23))*np.exp(-dec*t/d)*(1+.37*np.sin(t*mod*6.28))
# pumps, air conditioning and cabin vibration
for a,d in [(0,2.1),(4.94,1.8),(10.1,3),(15.9,10),(33.7,3.4),(38.2,2),(42.85,8.35)]:
 fx(a,d,-49,193,.044,.18,.1,8);fx(a,d,-260,840,.011,.1,.25,17);fx(a,d,93,61,.021,.3,.2)
for a,d in [(2,3),(6.6,3.5),(13,3),(25.8,8),(37,1.3),(40,2.85),(51.3,6.7)]:
 fx(a,d,-184,790,.013,.1,.12,2);fx(a,d,119,120,.009,.1,.16)
for a in [0,2.06,4.9,7.8,10.05,15.92,17.26,18.55,21.34,25.84,28.8,31.72,33.73,37.05,38.26,40.18,42.85,46.72,48.66,51.15,54.16]:
 fx(a,.59,150,29,.116,3);fx(a,.22,-90,850,.048,4)
 if a:fx(a-.24,.39,-320,1940,.027,1,.22)
for a in [2.11,2.42,5.55,5.88,7.85,26.4,26.8,28.77,40.15,48.25]:
 fx(a,.17,735,735,.047,1.65);fx(a,.2,977,977,.023,2)
for a in [3.52,4.75,9.12,12.99,13.21,21.55,23.87,24.18,27.88,29.8,36.98,39.99,41.19,48.27,50.96,51.12,52.2,55.25,56.04]:
 fx(a,.12,-720,4200,.064,5,.002);fx(a,.16,569,126,.079,4,.002)
for a in [5.47,28.65,40.15,47.41,52.21,55.18]:
 fx(a,.27,-1200,3200,.041,2,.014,31)
for a,d in [(13.55,.95),(14.6,.81),(56.02,1.53)]:fx(a,d,-1350,4600,.024,.6,.06,8);fx(a,d,-320,1100,.03,.4,.1,4)
for a in np.arange(30,48,.67):
 fx(a,.18,155,64,.058,3);fx(a+.18,.13,100,52,.041,3)
for a in [38.4,44.5,49.05]:fx(a,1.4,-650,2400,.022,.7,.35,11)
for a,h in [(48.28,587),(48.39,880),(51.06,73),(54.21,293),(54.38,440),(54.73,587),(57.45,587)]:
 fx(a,1.48,h,h,.054,3.9);fx(a,1.34,h*1.5,h*1.5,.018,4)
def save(x,f,af):sp.run('ffmpeg -y -loglevel error -f f32le -ar 48000 -ac 1 -i - -af '+af+' '+f,input=x.astype('<f4').tobytes(),check=True)
save(y,'effects13.wav','loudnorm=I=-29.3:TP=-5:LRA=5,aresample=48000')
t=np.arange(len(v))/R
x=(v+load('effects13.wav')[:len(v)])*10**(np.interp(t,[0,3,7,10,16,19,25,30,34,37,42,45,50,53,58],[.45,.4,-.9,-.6,.15,.55,-.25,.25,-.68,.54,.25,-.5,.16,.34,-1])*1.75/20)
save(x*1.13,'mix13.wav','alimiter=limit=0.76:attack=6:release=100:level=0:latency=1')
