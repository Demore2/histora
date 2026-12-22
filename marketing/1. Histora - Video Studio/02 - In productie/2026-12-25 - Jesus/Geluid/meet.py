import subprocess,sys,numpy as np,glob
from concurrent.futures import ThreadPoolExecutor as X
def f(p):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,'<f4')
    if len(x)<800:return p,'leeg'
    n=160;e=np.sqrt((x[:len(x)//n*n].reshape(-1,n)**2).mean(1))+1e-9;d=20*np.log10(e/e.max());on=[i/100 for i in range(3,len(d)) if d[i]>-14 and d[i-3]<d[i]-10 and max(d[max(0,i-8):i-1],default=-99)<d[i]-6]
    c=[on[0]] if on else []
    for t in on:
        if t-c[-1]>.1:c.append(t)
    return p.split('/')[-1],round(len(x)/16000,2),'piek@%.2f'%(e.argmax()/100),'staart>-30dB tot %.2f'%(np.where(d>-30)[0].max()/100),c[:14]
L=[p.replace('\\','/') for a in sys.argv[1:] for p in glob.glob(a,recursive=True)]
for r in X(6).map(f,L):print(*r)
