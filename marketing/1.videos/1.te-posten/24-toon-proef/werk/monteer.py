"""Kort pauzes in (0,14 s), versnelt 1,14x en schrijft de timing per woord. Draai vanuit marketing/remotion."""
import json,subprocess,pathlib
W=pathlib.Path('../1.videos/1.te-posten/24-toon-proef/werk/stem3'); G,V=.14,1.14
t=json.loads((W/'timing.json').read_text(encoding='utf-8')); ww=json.loads((W/'woorden.json').read_text()); k=0; off=0; uit=[]; flt=[]
for i,z in enumerate(t):
    n=lambda x:round((off+min(max(x,z['begin']),z['eind'])-z['begin'])/V,3)
    ws=z['zin'].split(); wt=ww[k:k+len(ws)]; k+=len(ws)
    uit.append({'begin':n(z['begin']),'eind':n(z['eind']),'woorden':[{'w':a,'a':n(b['a'])} for a,b in zip(ws,wt)]}); uit[-1]['woorden'][0]['a']=uit[-1]['begin']
    flt.append(f"[0]atrim={z['begin']}:{z['eind']},asetpts=N/SR/TB,apad=pad_dur={G}[a{i}]"); off+=z['eind']-z['begin']+G
assert k==len(ww),(k,len(ww))
f=';'.join(flt)+';'+''.join(f'[a{i}]' for i in range(len(t)))+f'concat=n={len(t)}:v=0:a=1,atempo={V},loudnorm=I=-16:TP=-1.5,aresample=48000[o]'
subprocess.run(['ffmpeg','-v','error','-y','-i',str(W/'voice.wav'),'-filter_complex',f,'-map','[o]','public/toon/schepen-vol-stem.wav'],check=True)
pathlib.Path('src/toon/schepen-timing.json').write_text(json.dumps(uit,indent=1),encoding='utf-8'); print(uit[-1]['eind'],[u['begin'] for u in uit])
