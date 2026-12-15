"""Generate a quiet, deterministic stereo sea bed with timber movement."""
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
sr=44100
rng=np.random.default_rng(1912)
t=np.arange(int(44.5*sr))/sr
def surf(low,high):
    y=sosfilt(butter(2,[low,high],btype='bandpass',fs=sr,output='sos'),rng.normal(size=len(t)))
    return y/np.std(y)
def swell(t):
    return sum(a*np.exp(-((t-at)/w)**2) for at,w,a in [
        (.55,.7,.87),(3.8,1.3,1),(8,1,.28),(12,1,.22),(16.4,1.7,.67),
        (19.8,1,1),(22.5,.9,.23),(27.9,1.5,.48),(30.6,1.1,.94),
        (34.3,1,.78),(37.9,1.8,1),(42.5,1.2,.26)])
wood=np.zeros_like(t)
for start,length,hz in [(.21,.62,214),(5.86,.42,172),(14.95,.73,185),(17.62,.45,206),(28.05,.87,181),(35.96,.68,199)]:
    first=int(start*sr)
    x=np.arange(int(length*sr))/sr
    u=x/length
    phase=np.cumsum(2*np.pi*hz*(1+.18*np.sin(4*u)+.025*np.sin(76*x)+.013*rng.normal(size=len(x)))/sr)
    env=np.sin(np.pi*u)**1.4*(.71+.29*np.sin(110*x+np.sin(29*x)))
    wood[first:first+len(x)]+=env*(np.sin(phase)+.35*np.sin(2.03*phase)+.17*np.sin(3*phase))
base=surf(55,310)
channels=[]
for side in [-1,1]:
    a=swell(t+.13*side)
    y=(.005+.012*a)*(.8*base+.35*surf(85,410))+.008*a*surf(260,1450)+.0028*a**2*surf(1300,5200)
    y+=.029*np.roll(wood,side*4)
    channels.append(y*np.clip(t/.06,0,1)*np.clip((44.5-t)/.8,0,1))
write('/tmp/sea8.wav',sr,np.stack(channels,axis=1).astype('float32'))
