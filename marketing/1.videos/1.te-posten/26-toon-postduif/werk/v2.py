"""v2: knip in de FINALE stem (postduif-stem.wav) op woordgrenzen, plak nieuwe vraag erin. Schrijft postduif-v2-stem.wav + postduif-v2-timing.json.
Verschuivingen t.o.v. oud zijn een geheel aantal frames (30 fps), zodat goedgekeurde shots als oude frames hergebruikt kunnen worden."""
import json,re,subprocess,math,wave,numpy as np
R='G:/History App/marketing/remotion/'; G,V=.17,1.13; SR=48000
d=json.load(open('stem.json'))['alignment']; C,A=d['characters'],d['character_start_times_seconds']; B=d['character_end_times_seconds']
o=subprocess.run('ffmpeg -hide_banner -i stem.mp3 -af silencedetect=n=-38dB:d=0.2 -f null -'.split(),capture_output=True,text=True).stderr
dur=float(subprocess.run('ffprobe -v error -show_entries format=duration -of csv=p=0 stem.mp3'.split(),capture_output=True,text=True).stdout)
S=list(zip(map(float,re.findall(r'silence_start: ([-\d.]+)',o)),map(float,re.findall(r'silence_end: ([\d.]+)',o)))); W=[]
for a,b in S:
    if a<.05: W.append((0,max(0,b-.02)))
    elif b>dur-.1: W.append((a+.1,dur))
    elif b-a>G: W.append((a+G*.6,b-G*.4))
def n(x): return round((x-sum(max(0,min(x,b)-a) for a,b in W if x>a))/V,3)
# woorden met start/eind in finale tijd, per zin
zin=[];cur=[];w='';a0=e0=0;tag=False
def af():
    global w
    if w: cur.append((w,n(a0),n(e0))); w=''
for c,a,b in zip(C+['\n'],A+[dur],B+[dur]):
    if c=='[': tag=True
    if tag:
        if c==']': tag=False
        continue
    if c.isspace():
        af()
        if c=='\n' and cur: zin.append(cur); cur=[]
    else:
        if not w: a0=a
        w+=c; e0=b
def wd(i,k): return zin[i][k]
oud=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',R+'public/toon/postduif-stem.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
# vraag: trimmen, 1,13x, niveau
vj=json.load(open('vraag.json'))['alignment']; vc,va,vb=vj['characters'],vj['character_start_times_seconds'],vj['character_end_times_seconds']
t0=next(a for c,a in zip(vc,va) if c=='W'); t1=vb[-1]
raw=subprocess.run(['ffmpeg','-v','error','-i','vraag.mp3','-ss',str(max(0,t0-.02)),'-t',str(t1-t0+.08),'-af',f'atempo={V}','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
q=np.frombuffer(raw,np.float32).copy()
# vraag-woorden (tijd t.o.v. start van q)
qw=[];w='';tag=False
for c,a in zip(vc+[' '],va+[t1]):
    if c=='[': tag=True
    if tag:
        if c==']': tag=False
        continue
    if c.isspace():
        if w: qw.append((w,round((a0q-(t0-.02))/V,3))); w=''
    else:
        if not w: a0q=a
        w+=c
# niveau: RMS van zin 13 (The balloons were the mail...) in oud
def rms(x): return float(np.sqrt(np.mean(x**2)))
r13=oud[int(wd(13,0)[1]*SR):int(wd(13,len(zin[13])-1)[2]*SR)]
q*=rms(r13)/rms(q); print('peak old',abs(oud).max(),'q',abs(q).max(),'r13 rms',rms(r13),'q rms',rms(q)); q=np.tanh(q/.7)*.7; print('q rms na limiter',rms(q))
def seg(a,b): return oud[max(0,int(round(a*SR))):int(round(b*SR))]
def sil(s): return np.zeros(int(round(s*SR)),np.float32)
K1=46/30
F=30
XF=int(.006*SR)
def join(parts):
    out=parts[0]
    for p in parts[1:]:
        if len(out)>XF and len(p)>XF and p.any() and out[-XF:].any():
            r=np.linspace(0,1,XF,dtype=np.float32); out=np.concatenate([out[:-XF],out[-XF:]*(1-r)+p[:XF]*r,p[XF:]])
        else: out=np.concatenate([out,p])
    return out
P1=seg(K1,26.861)
P2=seg(28.039,29.99)
P3=join([seg(34.115,37.868),seg(38.80,52.344)])
# P3 bevat nu 'a photographer ... film. They' + 'tie it ... reply.'; positie van 38.80 in P3:
l3a=len(seg(34.115,37.868))/SR
base=(len(P1)+len(P2))/SR
# afstemmen: nieuwe positie van oude tijd 38.80 = base+g+l3a (minus crossfade ~0) ; oud-nieuw moet k/30 zijn
best=None
for g in np.arange(.040,.0734,.0001):
    s=38.80-(base+g+l3a-XF/SR)
    if abs(s*F-round(s*F))<.0015: best=(g,round(s*F)); break
g,k2=best
print('g',round(g,4),'k2',k2)
# CTA-uitlijning
afterP3=base+g+len(P3)/SR-XF/SR   # nieuwe tijd waar P3 eindigt (oude 52.344)
GQ=.17
qstart=afterP3+GQ
qend=qstart+len(q)/SR
cta_old=52.349
bestc=None
for k3 in range(0,800):
    gap2=(cta_old-k3/F)-(qend)
    if .12<=gap2<=.2: bestc=(k3,gap2);break
k3,gap2=bestc
print('k3',k3,'gap2',round(gap2,4))
CTA=seg(cta_old-.005,len(oud)/SR)
CTA=np.concatenate([np.zeros(int(.005*SR),np.float32)[:0],CTA])
new=np.concatenate([join([P1,sil(0)[:0]]),])
parts=[P1,P2,sil(g),P3,sil(GQ),q,sil(gap2-.005),CTA]
new=join(parts[:2]); new=np.concatenate([new,parts[2]]); new=join([new,P3]) ; new=np.concatenate([new,sil(GQ),q,sil(gap2-.005),CTA])
T_total=len(new)/SR
x=new.copy(); pk=abs(x).max(); print('piek',pk,'dur',T_total)
with wave.open(R+'public/toon/postduif-v2-stem.wav','wb') as wf:
    wf.setparams((1,2,SR,0,'NONE','')); wf.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes())
# timing
def sh(zi,k,idx,sec): return [(w,round(a-sec,4),round(b-sec,4)) for (w,a,b) in zin[zi][idx]]
Z=[]
Z.append(sh(0,0,slice(2,None),K1)); 
for i in range(1,7): Z.append(sh(i,0,slice(None),K1))
Z.append(sh(7,0,slice(5,None),28.039-len(P1)/SR))
# zin 9 vanaf 'a' : nieuwe tijd = oud - (oud-nieuw)
s2=38.80-(base+g+l3a-XF/SR)
Z.append(sh(9,0,slice(4,None),34.115-(base+g)+0.0)) 
lastZ8=sh(10,0,slice(0,1),37.868-(base+g+(37.868-34.115))+ 0.0) # 'They' hoort bij dezelfde schuif als zin 9
Z.append(lastZ8+sh(10,0,slice(5,None),s2))
for i in (11,12,13): Z.append(sh(i,0,slice(None),s2))
Z.append([(w,round(qstart+a,4),round(qstart+a+.2,4)) for (w,a) in qw])
Z.append(sh(14,0,slice(None),cta_old-gap2-qend+0*1) if False else [(w,round(a-(cta_old-(qend+gap2)),4),round(b-(cta_old-(qend+gap2)),4)) for (w,a,b) in zin[14]])
Z[0][0]=('A',0,Z[0][0][2])
out=[{'begin':z[0][1],'eind':z[-1][2],'woorden':[{'w':w,'a':a} for (w,a,b) in z]} for z in Z]
json.dump(out,open(R+'src/toon/postduif-v2-timing.json','w'),indent=1)
json.dump({'k1':46,'k2':k2,'k3':k3,'dur':T_total},open('v2-shift.json','w'))
for i,z in enumerate(out): print(i,z['begin'],z['eind'],' '.join(f"{x['w']}@{x['a']}" for x in z['woorden']))
