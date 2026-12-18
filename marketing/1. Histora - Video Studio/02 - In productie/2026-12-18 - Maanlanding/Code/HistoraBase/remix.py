import numpy as np,subprocess as sp,re
x=np.frombuffer(sp.check_output('ffmpeg -loglevel error -i mix.wav -f f32le -'),'<f4')
for k in [1.3,1.8,2.4]:
 t=np.arange(len(x))/48000
 y=x*10**(np.interp(t,[0,3,7,10,16,19,25,30,34,37,42,45,50,53,58],[.45,.4,-.9,-.6,.15,.55,-.25,.25,-.68,.54,.25,-.5,.16,.34,-1])*k/20)
 sp.run('ffmpeg -loglevel error -y -f f32le -ar 48000 -ac 1 -i - -af volume=0.4dB,alimiter=limit=0.799:attack=6:release=100:level=0:latency=1 -c:a aac -b:a 192k mix11.m4a',input=y.astype('<f4').tobytes(),check=True)
 z=sp.run('ffmpeg -i mix11.m4a -af ebur128=peak=true -f null NUL',capture_output=True).stderr.decode().split('Summary:')[-1]
 print(k,z[:370])
 if 1.8<=float(re.search('LRA: +([0-9.]+)',z)[1])<=3.5:break
