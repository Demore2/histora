# Vervangt swell.py (Blender): herhalende oceaan van 38 m, 144x144, 151 frames op 30 fps.
import numpy as np, sys
N,L,g,V=144,38.,9.81,8.
rng=np.random.default_rng(7)
k=2*np.pi*np.fft.fftfreq(N,L/N);kx,kz=np.meshgrid(k,k);K=np.hypot(kx,kz);K[0,0]=1
Lw=V*V/g
P=np.exp(-1/(K*Lw)**2)/K**4*(kx/K)**2*np.exp(-(K*.14)**2);P[0,0]=0
P[kx<0]*=.15
h0=(rng.normal(size=(N,N))+1j*rng.normal(size=(N,N)))*np.sqrt(P/2)
hm=np.conj(np.roll(h0[::-1,::-1],1,(0,1)));w=np.sqrt(g*K)
a=np.stack([np.fft.ifft2(h0*np.exp(1j*w*t)+hm*np.exp(-1j*w*t)).real for t in 5+np.arange(151)/30])
(a*.168/a.std()).astype('<f4').tofile(sys.argv[1]);print(a.shape)
