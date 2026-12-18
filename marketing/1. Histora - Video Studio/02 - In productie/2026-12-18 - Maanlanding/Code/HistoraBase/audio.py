import numpy as np,subprocess as sp,re,json
R=48000
def run(*a):return sp.check_output(['ffmpeg','-loglevel','error','-y',*a])
x=np.frombuffer(run('-i','../../Dan.mp3','-ac','1','-ar',str(R),'-f','f32le','-'),'<f4')
z=sp.run(['ffmpeg','-i','../../Dan.mp3','-af','silencedetect=n=-43dB:d=0.16','-f','null','NUL'],capture_output=True).stderr.decode()
gaps=[(float(a)+.064,float(b)-.064) for a,b in re.findall('silence_start: ([.0-9]+).*?silence_end: ([.0-9]+)',z,re.S) if float(b)<66.6]
for a,b in reversed(gaps):x=np.r_[x[:round(a*R)],x[round(b*R):]]
rate=1.033
def tm(q):return round((q-sum(max(0,min(q,b)-a) for a,b in gaps))/rate,4)
def wav(x,f,af):sp.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i','-','-af',af,f],input=x.astype('<f4').tobytes(),check=True)
wav(x,'speech.wav',f'atempo={rate},acompressor=threshold=0.11:ratio=3:attack=6:release=100,loudnorm=I=-14:TP=-2:LRA=2,aresample=48000')
v=np.frombuffer(run('-i','speech.wav','-f','f32le','-'),'<f4')
B=len(v)/R
print(B,tm(18.5),tm(47.7),tm(51.5))
rng=np.random.default_rng(11)
y=np.zeros(len(v))
def fx(q,d,h,k,amp,dec=2):
 i=int(tm(q)*R);t=np.arange(min(len(y)-i,int(d*R)))/R
 y[i:i+len(t)]+=amp*(1-np.exp(-t*90))*np.exp(-dec*t/d)*np.sin(np.pi*t/d)*(np.sin(6.283*t*(h+(k-h)*t/(2*d))) if h else rng.normal(size=len(t)))
for i,q in enumerate(np.arange(0,66,2)):
 h=[73.42,73.42,55,61.74,49,49,55,65.41][i%8] if q<56 else 73.42
 for j in [1,2,3,4,6]:fx(q,3.8,h*j,h*j+.6,.025/j,1.3)
 if q<55:
  for a in [0,.9]:fx(q+a,.37,104,42,.041,4)
for q in [2,2.38,6.6,7,30.5,33.5,46.6,55.6]:fx(q,.19,770,772,.024)
for q in [5,14.95,15.2,17.92,27.7,30,57.95,59.45]:
 fx(q,.09,0,0,.032);fx(q,.21,180,61,.05)
for q in [0,18.3,25,44,58]:fx(q,1.7,0,0,.012)
wav(y,'bed.wav','lowpass=f=3400,loudnorm=I=-31:TP=-5:LRA=3,aresample=48000')
run('-i','speech.wav','-i','bed.wav','-filter_complex','amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.6:LRA=2,aresample=48000','mix.wav')
json.dump([B,[[a,b] for a,b in gaps],rate],open('time.json','w'))
