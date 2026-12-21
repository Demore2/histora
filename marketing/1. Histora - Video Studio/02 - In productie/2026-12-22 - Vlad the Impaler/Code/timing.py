import numpy as np,json
from scipy.signal import correlate
from scipy.io.wavfile import read
sr,x=read('../QA/v21/music.wav')
x=x[::6]
s=np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(x,512)[::80]*np.hanning(512)))
z=np.maximum(0,np.diff(s[:,2:8],axis=0)).sum(1)
a=correlate(z,z)[len(z)-1:]
k=45+a[45:56].argmax()
cuts=[int(c[0]*30) for c in json.load(open('../QA/v21/cards.json',encoding='utf8'))]+[1665]
print('Kick autocorrelation peak (10ms units)',k,'BPM',6000/k)
print('cuts including end',cuts,'max grid error frames',max(abs(i-round(i/15)*15) for i in cuts))
print('peak phase (ms)',(np.argmax(np.bincount(np.arange(len(z))%50,weights=z))*10+32+250)%500-250)
