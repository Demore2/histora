# Amour plastique (start 31,01 s) + echte CC0-geluiden op de handeling. Schrijft QA/v2/mix.wav en fx.wav
import numpy as np,subprocess,os
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
os.chdir(os.path.dirname(os.path.abspath(__file__)));sr=48000;END=56.5
def load(f,ss=0,d=None):
    return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-ss',str(ss),'-i',f]+(['-t',str(d)] if d else [])+['-ac','1','-ar',str(sr),'-f','f32le','-']),'<f4').copy()
song=load('../../../../remotion/public/lokaal/amour-plastique.mp3',31.01,END);fx=np.zeros(len(song)+4*sr);ref=np.sqrt((song**2).mean())
def put(at,f,ss,d,db,fade=.12,hp=90):
    x=load('../Geluid/'+f+'.mp3',ss,d);x=sosfilt(butter(2,hp,fs=sr,btype='highpass',output='sos'),x)
    n=sr//20;e=np.sqrt((x[:len(x)//n*n].reshape(-1,n)**2).mean(1)).max();x*=ref*10**(db/20)/e
    k=int(.006*sr);x[:k]*=np.linspace(0,1,k);k=int(fade*sr);x[-k:]*=np.linspace(1,0,k);i=round(at*sr);fx[i:i+len(x)]+=x
rng=np.random.default_rng(4)
def low(at,d,db,f=(60,240),air=False):
    n=int(d*sr);t=np.arange(n)/sr;x=sosfilt(butter(3,f,fs=sr,btype='bandpass',output='sos'),rng.normal(size=n));x/=x.std()
    x*=np.sin(np.pi*t/d)**2 if air else np.exp(-6*t/d)*np.minimum(1,t*400);i=round(at*sr);fx[i:i+n]+=x*ref*10**(db/20)
put(8.05,'sword1',.08,.9,-9)
put(12.95,'elephant0',.05,1.05,-5,.25)
put(14.2,'splash1',0,1.7,-3,.5);low(14.2,.5,-4)
put(17.15,'rock2',.87,.55,-10);low(17.16,.6,-5);put(17.62,'rock2',1.48,.8,-13)
low(18.45,.3,-14,(300,1200),True);low(19.03,.45,-3);
low(26.7,.55,-9,(250,1500),True);low(27.25,.4,-13,(250,1500),True)
for a in np.arange(28,29.45,.125):low(a+rng.uniform(-.012,.012),.14,-9,(70,230))
put(30.35,'cow0',.35,1.75,-6,.4)
for a in np.arange(32,34.4,.5):low(a,.22,-6,(70,260));low(a+.03,.1,-16,(900,2600))
low(36.4,.5,-4);low(37.0,.5,-4)
put(38.75,'coins2',1.5,2.1,-6,.6,200)
put(44.0,'horn0',.33,1.15,-6,.3,120)
put(45.05,'elephant2',.05,1.2,-5,.3);put(46.1,'elephant0',.05,.95,-8,.3)
for a in np.arange(45,46.95,.14):low(a+rng.uniform(-.015,.015),.2,-6-3*(a<45.6),(55,190))
low(47.7,.3,-9,(300,1500),True)
for a,f,o,g in [(48.15,'jar0',1.38,-8),(48.4,'jar1',1.23,-10),(48.6,'jar0',3.48,-9),(48.8,'jar1',.78,-12),(49.05,'jar1',2.53,-11)]:put(a,f,o,.5,g,.25,150)
put(49.32,'splash1',0,.9,-8,.4)
for a in [50.0,50.5,51.0]:low(a,.18,-9,(70,260))
fx=fx[:len(song)]
for k,x in [('mix',song+fx),('fx',fx.copy())]:
    x[:240]*=np.linspace(0,1,240);x[-2400:]*=np.linspace(1,0,2400);write(f'../QA/v2/{k}.wav',sr,x.astype('float32'))
