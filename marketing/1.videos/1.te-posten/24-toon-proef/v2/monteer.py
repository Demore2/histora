"""Stiltes > 0,17 s inkorten, 1,13x sneller, woordtiming uit de ElevenLabs-alignment."""
import json,re,subprocess
R='G:/History App/marketing/remotion/'; G,V=.17,1.13
d=json.load(open('stem.json'))['alignment']; C,A=d['characters'],d['character_start_times_seconds']; B=d['character_end_times_seconds']
o=subprocess.run('ffmpeg -hide_banner -i stem.mp3 -af silencedetect=n=-38dB:d=0.2 -f null -'.split(),capture_output=True,text=True).stderr
dur=float(subprocess.run('ffprobe -v error -show_entries format=duration -of csv=p=0 stem.mp3'.split(),capture_output=True,text=True).stdout)
S=list(zip(map(float,re.findall(r'silence_start: ([-\d.]+)',o)),map(float,re.findall(r'silence_end: ([\d.]+)',o)))); W=[]
for a,b in S:
    if a<.05: W.append((0,max(0,b-.02)))
    elif b>dur-.1: W.append((a+.1,dur))
    elif b-a>G: W.append((a+G*.6,b-G*.4))
def n(x): return round((x-sum(max(0,min(x,b)-a) for a,b in W if x>a))/V,3)
zin=[];cur=[];w='';a0=0;tag=False
def af():
    global w
    if w: cur.append({'w':w,'a':n(a0),'b':n(e0)}); w=''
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
uit=[{'begin':z[0]['a'],'eind':z[-1]['b'],'woorden':[{'w':x['w'],'a':x['a']} for x in z]} for z in zin]
uit[0]['begin']=uit[0]['woorden'][0]['a']=0
k=[];p=0
for a,b in W+[(dur,dur)]:
    if a>p: k.append((p,a))
    p=b
f=';'.join(f'[0]atrim={a}:{b},asetpts=N/SR/TB,afade=t=in:d=0.004[a{i}]' for i,(a,b) in enumerate(k))+';'+''.join(f'[a{i}]' for i in range(len(k)))+f'concat=n={len(k)}:v=0:a=1,atempo={V},loudnorm=I=-16:TP=-1.5,aresample=48000[o]'
subprocess.run(['ffmpeg','-v','error','-y','-i','stem.mp3','-filter_complex',f,'-map','[o]',R+'public/toon/schepen-v2-stem.wav'],check=True)
json.dump(uit,open(R+'src/toon/schepen-v2-timing.json','w'),indent=1)
for z in uit: print(z['begin'],z['eind'],' '.join(f"{x['w']}@{x['a']}" for x in z['woorden']))
