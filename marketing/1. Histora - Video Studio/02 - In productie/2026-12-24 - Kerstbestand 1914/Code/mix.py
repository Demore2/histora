# Amour plastique (start 31,01 s) + echte CC0-geluiden op de handeling. Schrijft QA/v1/mix.wav en fx.wav
import numpy as np,subprocess,os
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
os.chdir(os.path.dirname(os.path.abspath(__file__)));sr=48000;END=56.5
def load(f,ss=0,d=None):
    return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-ss',str(ss),'-i',f]+(['-t',str(d)] if d else [])+['-ac','1','-ar',str(sr),'-f','f32le','-']),'<f4').copy()
song=load('../../../../remotion/public/lokaal/amour-plastique.mp3',31.01,END);fx=np.zeros(len(song)+4*sr);ref=np.sqrt((song**2).mean())
def put(at,f,db,ss=0,d=None,fade=.1,hp=90,lp=None):
    x=load('../Geluid/'+f+'.flac',ss,d);x=sosfilt(butter(2,hp,fs=sr,btype='highpass',output='sos'),x)
    if lp:x=sosfilt(butter(2,lp,fs=sr,btype='lowpass',output='sos'),x)
    n=sr//20;e=np.sqrt((x[:len(x)//n*n].reshape(-1,n)**2).mean(1)).max();x*=ref*10**(db/20)/e
    k=int(.002*sr);x[:k]*=np.linspace(0,1,k);k=int(fade*sr);x[-k:]*=np.linspace(1,0,k);i=round(at*sr);fx[i:i+len(x)]+=x
rng=np.random.default_rng(4)
def low(at,d,db,f=(60,240)):
    n=int(d*sr);t=np.arange(n)/sr;x=sosfilt(butter(3,f,fs=sr,btype='bandpass',output='sos'),rng.normal(size=n));x/=x.std()
    x*=np.exp(-6*t/d)*np.minimum(1,t*400);i=round(at*sr);fx[i:i+n]+=x*ref*10**(db/20)
sn=lambda at,db:put(at,f'sneeuw{rng.integers(1,5)}',db,hp=150)
for a in (.35,1.3,2.2):sn(a,-12)                                   # hij loopt naar de lens
for a in np.arange(4.2,5.4,.45):low(a,.16,-10,(70,260))             # marcheren
put(6.2,'rat1',-14,hp=400);put(6.62,'rat2',-15,hp=400);put(7.12,'rat3',-13,hp=400)
put(8.98,'geweer',-1,0,1.4,.6);low(9.03,.3,-6)                      # schot, pet vliegt af
for a in (24.55,25.05,25.55,25.95):sn(a,-10)                        # de veldtocht
low(26.75,.2,-9,(90,400))                                          # handdruk
for a in (29.75,30.62,31.49):put(a,'schep',-9)                      # graven
put(33.18,'schaar1',-7,hp=200);put(34.02,'sjaal',-13,.25,.8,.2,200)  # knoop, sjaal
for i,a in enumerate((35.7,36.0,36.3,36.6,36.95,37.25,37.55)):put(a,f'schaar{i%3+1}',-10,hp=250)
for a in (38.15,38.42,38.68):sn(a,-10)
low(38.92,.2,-2,(70,420));low(38.92,.05,-9,(900,2600))              # trap
for a in np.arange(39.55,41.3,.23):sn(a,-13)
low(40.72,.35,-3);sn(40.72,-7)                                     # uitglijder
low(41.95,.35,-5);sn(41.95,-8)                                     # duik van de keeper
for a in (43.3,43.8,44.3):sn(a,-13)
for a,f in ((46.0,'pistool1'),(46.5,'pistool2'),(47.0,'pistool3')):put(a-.055,f,-4,0,.95,.5)  # drie schoten
fx=fx[:len(song)]
for k,x in [('mix',song+fx),('fx',fx.copy())]:
    x[:240]*=np.linspace(0,1,240);x[-2400:]*=np.linspace(1,0,2400);write(f'../QA/v1/{k}.wav',sr,x.astype('float32'))
