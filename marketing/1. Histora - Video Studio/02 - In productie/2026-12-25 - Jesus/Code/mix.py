# Amour plastique (start 31,01 s) + echte CC0-geluiden op de handeling. Schrijft QA/v1/mix.wav en fx.wav
import numpy as np,subprocess,os
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
os.chdir(os.path.dirname(os.path.abspath(__file__)));sr=48000;END=56.5
def load(f,ss=0,d=None):
    return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-ss',str(ss),'-i',f]+(['-t',str(d)] if d else [])+['-ac','1','-ar',str(sr),'-f','f32le','-']),'<f4').copy()
song=load('../../../../remotion/public/lokaal/amour-plastique.mp3',31.01,END);fx=np.zeros(len(song)+4*sr);ref=np.sqrt((song**2).mean())
def put(at,f,db,ss=0,d=None,fade=.1,hp=90,lp=None):
    x=load('../Geluid/'+f,ss,d);x=sosfilt(butter(2,hp,fs=sr,btype='highpass',output='sos'),x)
    if lp:x=sosfilt(butter(2,lp,fs=sr,btype='lowpass',output='sos'),x)
    n=sr//20;e=np.sqrt((x[:len(x)//n*n].reshape(-1,n)**2).mean(1)).max();x*=ref*10**(db/20)/e
    k=int(.002*sr);x[:k]*=np.linspace(0,1,k);k=int(fade*sr);x[-k:]*=np.linspace(1,0,k);i=round(at*sr);fx[i:i+len(x)]+=x
rng=np.random.default_rng(4)
def low(at,d,db,f=(60,240)):
    n=int(d*sr);t=np.arange(n)/sr;x=sosfilt(butter(3,f,fs=sr,btype='bandpass',output='sos'),rng.normal(size=n));x/=x.std()
    x*=np.exp(-6*t/d)*np.minimum(1,t*400);i=round(at*sr);fx[i:i+n]+=x*ref*10**(db/20)
sn=lambda at,db:put(at,f'sneeuw{rng.integers(1,5)}.flac',db,hp=150)
W='bron/wm/'
for a,f in ((8.55,'wood_hammer_01.ogg'),(9.2,'wood_hammer_02.ogg'),(9.85,'wood_hammer_01.ogg')):put(a-.01,W+f,-3,hp=120,fade=.05);low(a,.12,-8,(90,400))  # hamer
put(13.6,'splash1.mp3',-5,0,.6,.25);put(14.2,'splash2.mp3',-8,19.68,1.1,.5)        # kopje-onder en weer boven
put(20.9,'bron/rain-long-thunder__rain-thunder.ogg',-3,22.48,1.0,.5,50,2500)         # twee bliksems, geen regenbed
put(21.86,'bron/rain-long-thunder__rain-thunder.ogg',-4,28.98,1.2,.8,50,2500)
low(33.22,.15,-8,(90,400));put(33.24,'coins2.mp3',-6,1.5,1.5,.6,300)                 # tafel om, munten
put(33.6,W+'wood_falling_03.ogg',-2,hp=70);low(33.64,.4,-3)
put(34.35,'bron/sheep-baa__sheep_baa.flac',-9,hp=200)
for a in np.arange(39.2,40.6,.2):sn(a,-13)                                          # de vrienden rennen
for a in (43.9,44.6,45.3,46.0):low(a,.18,-9,(70,300))                               # zware stappen
put(49.55,'bron/stone-door__stone_door.ogg',-6,.1,.9,.15,60);low(50.35,.35,-4)       # de steen rolt weg
fx=fx[:len(song)];fx=.6*np.tanh(fx/.6)  # scherpe pieken zacht afvlakken
for k,x in [('mix',.55*(song+fx)),('fx',.55*fx)]:
    x[:240]*=np.linspace(0,1,240);x[-2400:]*=np.linspace(1,0,2400);write(f'../QA/v1/{k}.wav',sr,x.astype('float32'))
