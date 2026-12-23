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
h=lambda at,n,db:put(at,f'hout{n}.ogg',db,.3,.15,100)
put(.15,'slot2.wav',-12,.5,.2,200)                                              # ijzeren hek
put(2.7,'doek1.wav',-11,.7,.3,200);put(3.9,'doek2.wav',-13,.6,.3,200)            # ronddraaien in de tuin
put(5.0,'klink.wav',-9,.6,.2,150);put(6.1,'doek2.wav',-11,.7,.3,200)             # koetsdeur, omkijken
put(8.45,'slot1.wav',-7,.7,.2,250);put(9.45,'slot2.wav',-6,.7,.2,250);put(10.2,'slot1.wav',-10,.5,.2,250)   # slot en sleutel
put(11.2,'doek1.wav',-10,.8,.3,200);low(11.55,.2,-9)                             # knielen
for a in (12.0,12.3,12.6):put(a,'stap.ogg',-13,.25,.1,100)                       # hovelingen
put(14.1,'doek2.wav',-12,.5,.2,300);h(14.9,'05',-13);put(15.55,'keuken.wav',-11,.6,.2,300)   # kam, mast, lege mand
put(17.05,'munten.wav',-6,1.0,.4,300);put(18.55,'doek1.wav',-10,.7,.3,200)        # diamanten, roos
put(20.55,'doek2.wav',-5,.6,.2,200);put(21.0,'camera.wav',-9,.4,.15,400)          # pruik af
for a,f in ((22.05,'papier.wav'),(22.55,'papier2.wav'),(23.0,'papier.wav')):put(a,f,-10,.45,.15,300)   # pamfletten
put(23.55,'bord.wav',-10,.6,.2,300);put(25.55,'papier2.wav',-9,.6,.2,300);put(26.3,'papier.wav',-11,.5,.2,300)   # taart, pen
for i,a in enumerate((27.0,27.5,28.0,28.5,29.0,29.5)):h(a,['01','03','07'][i%3],-9 if i%2==0 else -12);low(a,.14,-10,(60,200))   # mars
put(31.15,'doek1.wav',-8,.9,.4,200)                                             # buiging
put(33.05,'deur_kraak.wav',-8,.9,.4,200);put(34.0,'stap.ogg',-12,.25,.1,100);put(35.05,'papier.wav',-6,.5,.2,300);put(36.0,'doek2.wav',-12,.5,.2,300)   # koets, biljet
put(37.5,'klink.wav',-7,.6,.2,150);put(37.95,'slot2.wav',-6,.5,.2,150);low(38.6,.4,-6)   # lantaarns, musket
for a in np.arange(40.0,42.4,.5):h(float(a),'03',-15)                            # wielen
put(42.55,'deur_kraak.wav',-12,1.0,.5,150);low(42.55,.45,-6)
put(45.5,'klink.wav',-5,.7,.2,100);put(45.62,'deur_kraak.wav',-8,1.0,.4,150)
for a in (46.3,46.75,47.2,47.65):put(a,'stap.ogg',-11,.25,.1,80)                  # weg met de jongen
for i,a in enumerate(np.arange(48.55,51.3,.25)):h(float(a),['01','05'][i%2],-14)  # karrenwielen
put(52.05,'stap.ogg',-3,.3,.15,60);low(52.05,.12,-9);put(52.55,'doek1.wav',-12,.6,.3,200)   # op zijn voet
fx=fx[:len(song)];fx=.6*np.tanh(fx/.6)
for k,x in [('mix',.55*(song+fx)),('fx',.55*fx)]:
    x[:240]*=np.linspace(0,1,240);x[-2400:]*=np.linspace(1,0,2400);write(f'../QA/v1/{k}.wav',sr,x.astype('float32'))
