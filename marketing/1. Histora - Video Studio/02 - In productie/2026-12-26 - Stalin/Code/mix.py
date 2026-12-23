# Amour plastique (start 31,01 s) + echte CC0-opnamen op de handeling. Schrijft QA/v1/mix.wav en fx.wav
import numpy as np,subprocess,os
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
os.chdir(os.path.dirname(os.path.abspath(__file__)));sr=48000;END=56.5
def load(f,ss=0,d=None):
    return np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-ss',str(ss),'-i',f]+(['-t',str(d)] if d else [])+['-ac','1','-ar',str(sr),'-f','f32le','-']),'<f4').copy()
song=load('../../../../remotion/public/lokaal/amour-plastique.mp3',31.01,END);fx=np.zeros(len(song)+4*sr);ref=np.sqrt((song**2).mean())
def put(at,f,db,d=None,fade=.1,hp=90,lp=None):
    # de eerste hoorbare aanzet van de opname komt precies op `at`
    x=load('../Geluid/src/'+f);a=np.abs(x);x=x[max(0,np.argmax(a>.2*a.max())-int(.008*sr)):]
    if d:x=x[:int(d*sr)]
    x=sosfilt(butter(2,hp,fs=sr,btype='highpass',output='sos'),x)
    if lp:x=sosfilt(butter(2,lp,fs=sr,btype='lowpass',output='sos'),x)
    n=sr//20;x=np.pad(x,(0,max(0,n-len(x))));e=np.sqrt((x[:len(x)//n*n].reshape(-1,n)**2).mean(1)).max();x*=ref*10**(db/20)/e
    k=int(.002*sr);x[:k]*=np.linspace(0,1,k);k=min(len(x),int(fade*sr));x[-k:]*=np.linspace(1,0,k);i=round(at*sr);fx[i:i+len(x)]+=x
rng=np.random.default_rng(4)
def low(at,d,db,f=(60,240)):
    n=int(d*sr);t=np.arange(n)/sr;x=sosfilt(butter(3,f,fs=sr,btype='bandpass',output='sos'),rng.normal(size=n));x/=x.std()
    x*=np.exp(-6*t/d)*np.minimum(1,t*400);i=round(at*sr);fx[i:i+n]+=x*ref*10**(db/20)
sn=lambda at,db:put(at,f'sneeuw{rng.integers(1,5)}.flac',db,hp=150)
for a in (.25,.8,1.36,1.91):sn(a,-13)                                         # hij loopt naar de lens
put(3.4,'klop1.ogg',-2,.5,.2);put(3.41,'keuken.wav',-8,.5,.2,300);low(3.4,.18,-6)      # fles op tafel
put(5.75,'papier.wav',-10,.6,.2,200);put(7.0,'deur_kraak.wav',-7,1.2,.4,150)          # boek, celdeur
put(10.0,'inslag.ogg',-1,1.6,.9,50);low(10.0,.45,-2);put(10.2,'coins2.mp3',-7,1.2,.5,300)   # koets
for a in (12.1,12.6):sn(a,-12)
put(13.15,'papier.wav',-9,.6,.2,200)                                            # naam op papier
for a in (14.95,15.45,15.95,16.45):put(a,'klop2.ogg',-7,.25,.1,120);low(a,.08,-10,(90,400))  # stempel
put(17.4,'papier.wav',-12,.6,.2,200);put(18.5,'papier.wav',-9,.7,.3,200)               # brief
put(20.15,'papier.wav',-10,.6,.2,200);low(21.0,.35,-6)                                 # voorlezen, klap bij Stalin
put(23.25,'klink.wav',-6,.7,.2,200);put(23.6,'stof.wav',-12,.8,.3,200)                  # la dicht, handen omhoog
put(25.3,'cow0.mp3',-9,1.4,.4,120)
put(29.65,'keuken.wav',-13,.6,.2,300)                                          # lege kom
put(32.6,'klink.wav',-7,.6,.2,150);low(32.62,.2,-8)                                    # autoportier
for a in (34.3,34.55,34.8):put(a,'klop1.ogg',-3,.22,.08,80);low(a,.1,-9,(90,400))       # drie kloppen
put(35.0,'deur_kraak.wav',-6,1.1,.4,150)
for a in (37.65,38.4,39.1):put(a,'papier.wav',-13,.4,.15,400)                           # pen op de lijst
put(41.05,'camera.wav',-4,.6,.2,300);put(41.65,'papier.wav',-7,.35,.15,400)             # foto, en weg is hij
for a in np.arange(43.2,45.3,.36):sn(a,-14)                                     # de colonne
for a in (45.75,46.25,46.65):put(a,'papier.wav',-10,.4,.15,200)
put(47.05,'inslag.ogg',-4,1.0,.5,40,1800);low(47.05,.4,-4)
put(48.1,'kanon.ogg',-4,1.1,.5,60);put(48.55,'inslag.ogg',-5,.9,.4,50);low(49.1,.3,-6)
put(51.24,'val.ogg',-3,.8,.3,60);low(51.24,.3,-2);put(51.38,'keuken.wav',-9,.4,.15,300)       # val en kopje
put(52.15,'stof.wav',-13,.6,.3,200)                                            # arm omhoog, er wordt niet geklopt
fx=fx[:len(song)];fx=.6*np.tanh(fx/.6)
for k,x in [('mix',.55*(song+fx)),('fx',.55*fx)]:
    x[:240]*=np.linspace(0,1,240);x[-2400:]*=np.linspace(1,0,2400);write(f'../QA/v1/{k}.wav',sr,x.astype('float32'))
