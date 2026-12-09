"""Effecten: stilte voorin weg, zelfde luidheid (hardste 100 ms = -15 dB RMS), piek max -2 dB -> <naam>.wav"""
import glob,subprocess,numpy as np,wave
for f in [f'G:/History App/marketing/remotion/public/toon/eleven/{n}.mp3' for n in 'koer vleugel klap gas touw zand sneeuw schaar flits maag kooi fluit bel tel rooster'.split()]:
    if 'muziek' in f: continue
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
    x=x[max(0,np.argmax(abs(x)>.04*abs(x).max())-100):]; n=4800
    r=max(np.sqrt(np.mean(x[i:i+n]**2)) for i in range(0,max(1,len(x)-n),1200)); x*=10**(-15/20)/r
    x=np.tanh(x/.79)*.79; x[-960:]*=np.linspace(1,0,960)
    with wave.open(f[:-3]+'wav','wb') as w: w.setparams((1,2,48000,0,'NONE','')); w.writeframes((x*32767).astype('<i2').tobytes())
    print(f[-12:-4],round(len(x)/48000,2),round(20*np.log10(r),1),end=' | ')
