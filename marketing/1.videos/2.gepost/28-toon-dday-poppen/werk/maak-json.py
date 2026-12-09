import json,re
Z=[l for l in open('tekst.txt',encoding='utf-8').read().strip().split('\n')]
W=[l.split() for l in Z]
def A(z,woord,occ=0):
    n=0
    for i,w in enumerate(W[z-1]):
        if re.sub(r'[^a-z0-9\']','',w.lower())==woord.lower():
            if n==occ: return f'z{z}.{i}'
            n+=1
    raise Exception(f'{z} {woord}')
pauze={4:0.4,12:0.5}
zinnen=[]
DROP={2,7,14}  # te lang (89,5 s): zinnen geschrapt, stem is al betaald
for i,t in enumerate(Z,1):
    if i in DROP: continue
    d={"id":f"z{i}","tekst":t}
    if i in pauze: d["pauzeVoor"]=pauze[i]
    zinnen.append(d)

def cm(cx,d,cy=1.0,fov=44,cz=0,h=0.35): return dict(pos=[cx,cy+h,d],kijk=[cx,cy,cz],fov=fov)
def cam(a,b=None,stijl=None):
    c={"van":a}
    if b is None:
        b=dict(a); b['pos']=[a['pos'][0]+0.45,a['pos'][1]+0.1,a['pos'][2]*1.06 if a['pos'][2]>1 else a['pos'][2]+0.1]; b['kijk']=[a['kijk'][0]+0.2,a['kijk'][1],a['kijk'][2]]
    c["naar"]=b; c["stijl"]=stijl or 'glide'
    return c
def v(a,b,**k): return dict(van=a,naar=b,**k)
def sf(n,r,vv=0.4):
    d=dict(naam=n,vol=vv)
    if isinstance(r,str): d['woord']=r
    else: d['t']=r
    return d
def man(wie,x,z=0.3,act='staan',i=0,h=2.3,sp=False,xn=None,**ak):
    a=dict(naam=act,**ak) if ak else act
    c=dict(wie=wie,i=i,pos=[x,z] if xn is None else v([x,z],[xn,z]),h=h,actie=a)
    if sp: c["spiegel"]=True
    return c
def zak(x,y,z,h=3.0,titel=None,xn=None,yn=None,zn=None,rol=None,**k):
    p=dict(type='strozak',pos=[x,y,z] if (xn is None and yn is None and zn is None) else v([x,y,z],[x if xn is None else xn,yn if yn is not None else y,zn if zn is not None else z]),h=h)
    if titel: p['titel']=titel
    if rol is not None: p['rol']=rol
    p.update(k); return p
def pr(t,x,y,z,h,**k):
    if t=='schip': k.setdefault('anim','zweef'); k.setdefault('sterkte',0.9)
    return dict(type=t,pos=[x,y,z],h=h,**k)
def prx(t,x,xn,y,z,h,**k):
    if t=='schip': k.setdefault('anim','zweef'); k.setdefault('sterkte',0.9)
    return dict(type=t,pos=v([x,y,z],[xn,y,z]),h=h,**k)
def fl(x,y,z,h,van,tot): return dict(type='flits',pos=[x,y,z],h=h,van=van,tot=tot)
MAAN=lambda x=-5,y=11: pr('maan',x,y,-60,9)
NT=dict(type='tint',kleur='#8FA2E6',o=0.42)
def badge(t,van,tot=None,top=330):
    d=dict(type='badge',tekst=t,van=van,top=top)
    if tot is not None: d['tot']=tot
    return d
def schepen(zs=(-58,-72,-88),xs=(-8,6,-22)):
    return [pr('schip',x,-0.1,z,6+0.4*i) for i,(x,z) in enumerate(zip(xs,zs))]
def start(ref):
    zz,w=ref.split('.'); return dict(zin=zz,woord=int(w))
N=dict(type='normandie'); NZ=dict(type='normandie',zee=False)
KAM=dict(type='kamer',kleur='#6B5A44')
RAAM=lambda x=-2.3: pr('raam',x,1.4,-2.8,2.2)
HQ=[dict(type='tint',kleur='#C0A272',o=0.55),dict(type='gloed',kleur='rgba(255,170,70,.35)',o=0.8)]
shots=[]
def add(id,st,setting,camera,cast=None,props=None,overlay=None,sfx=None,muziek=None):
    s=dict(id=id)
    if st: s['start']=start(st)
    if muziek: s['muziek']=muziek
    if int(id[1:])>=21 and sfx:
        sfx=[c for c in sfx if c['naam'] not in ('gil','fluit') and not c['naam'].startswith('w:')]
        KORT={'bel':'bel-kort','klok':'klok-kort','knal':'knal-kort','os':'klap','gaap':'klap'}
        for c in sfx: c['naam']=KORT.get(c['naam'],c['naam'])
        if not sfx: sfx=[sf('zeil',0.1,0.25)]
    if setting is KAM: props=list(props or [])+[RAAM(-2.4),RAAM(2.6)]
    s['setting']=setting; s['camera']=camera
    if cast: s['cast']=cast
    if props: s['props']=props
    s['overlay']=(overlay if overlay is not None else [NT])
    if sfx: s['sfx']=sfx
    shots.append(s)
def lucht(x0=0,x1=0.3,y0=1.2,y1=2.4):  # camera die omhoog kijkt
    return cam(dict(pos=[x0,0.7,6.0],kijk=[x0,y0+3,-10],fov=52),dict(pos=[x1,0.7,5.2],kijk=[x1,y1+3,-10],fov=52))
HOOK=cam(dict(pos=[0.0,0.8,6.4],kijk=[0,2.7,-6],fov=50),dict(pos=[0.1,0.8,5.4],kijk=[0,2.3,-6],fov=50))
HOOKP=lambda: [MAAN(),zak(0.0,v(5.5,0.2),-0.5,3.4,t0=0,t1=99) if False else zak(0.0,5.0,-0.5,3.4,yn=0.4)]
# ---- z1
add('s01',None,N,HOOK,None,[MAAN(),zak(0.0,2.2,-0.5,3.4,yn=0.3)],sfx=[sf('zeil',0.05,0.45),sf('w:wind',0.0,0.25),sf('t:dreun',0.4,0.2)],muziek='zorg')
add('s02',A(1,'soldier'),N,cam(dict(pos=[-1,3.4,8],kijk=[-1,0.2,-40],fov=48),dict(pos=[0.5,3.4,8],kijk=[0.5,0.2,-40],fov=48)),None,[MAAN(),*schepen(),pr('schip',12,-0.1,-70,6)],overlay=[NT,badge('JUNE 5, 1944',0.0,None,330)],sfx=[sf('w:zee',0.0,0.35),sf('meeuw',0.7,0.2),sf('w:whoosh',1.2,0.2)])
add('s03',A(1,'hundreds'),N,lucht(),None,[MAAN(),*[zak(-4+k*1.3+(k%2)*0.4,6.0+(k%3)*1.1,-4-(k%4)*3,2.2,yn=2.6+(k%3)*0.7) for k in range(7)],pr('vliegtuig',-9,8.8,-18,3.0,anim='zweef',sterkte=0.3)],sfx=[sf('t:dreun',0.1,0.4),sf('zeil',0.5,0.35),sf('zeil',1.2,0.3)])
# ---- z2
#add('s04','z2.0',N,cam(cm(0.2,7.0,1.1)),[man('sas',-1.1,0.3,'toon',per=14,amp=18)],[MAAN(),zak(0.9,-0.12,0.35,1.7,'los')],sfx=[sf('zeil',0.1,0.4),sf('klap',1.0,0.25),sf('ren',0.5,0.15)])
#add('s05',A(2,'fell'),N,lucht(0,-0.3,0.8,2.6),None,[MAAN(),*[zak(-3.5+k*1.6,5.8+(k%2)*1.4,-3-(k%3)*3,2.6,yn=1.2+(k%3)*0.7) for k in range(6)]],sfx=[sf('w:val',0.1,0.4),sf('zeil',0.4,0.35),sf('w:whoosh',1.0,0.25)])
# ---- z3
add('s06','z3.0',N,cam(cm(-0.1,4.6,1.0,44,0,0.0)),None,[MAAN(),zak(0,-0.25,0.0,3.0,'los')],overlay=[NT],sfx=[sf('kaart',0.1,0.4),sf('popop',0.9,0.3),sf('zand',1.6,0.3)])
add('s07',A(3,'only'),N,cam(cm(0.2,7.2,1.1)),[man('sas',-1.2,0.3,'toon',per=12,amp=18)],[MAAN(),zak(0.9,-0.12,0.35,1.7,'los')],overlay=[NT],sfx=[sf('knipper',0.1,0.4),sf('klap',0.8,0.35),sf('giechel',1.5,0.2)])
# ---- z4
add('s08','z4.0',N,cam(cm(0.0,6.0,1.2)),[man('sas',-1.0,0.3,'bezorgd',sp=False),man('sas',1.2,0.4,'bezorgd',i=1,sp=True)],[MAAN(),zak(0.1,-0.12,0.1,1.7,'los')],overlay=[NT,badge('WHY?',0.1,None,330)],sfx=[sf('gaap',0.0,0.3),sf('knipper',0.9,0.3),sf('w:wind',0.2,0.2)],muziek='zorg')
# ---- z5
add('s09','z5.0',N,cam(dict(pos=[-3,3.4,6],kijk=[-6,0.2,-60],fov=48),dict(pos=[3,3.4,6],kijk=[6,0.2,-60],fov=48)),None,[MAAN(),*schepen(),pr('schip',-18,-0.1,-80,6),pr('schip',16,-0.1,-96,6)],sfx=[sf('w:zee',0.0,0.4),sf('t:dreun',1.0,0.3),sf('meeuw',2.0,0.2)],muziek='schepen')
add('s10',A(5,'tanks'),N,cam(cm(-0.6,9.0,1.0,44,0,0.3),cm(0.6,9.6,1.0,44,0,0.3)),[man('duitser',-3.2,0.4,'staan',i=0),man('duitser',2.8,0.5,'bezorgd',i=1)],[MAAN(),pr('tank',-1.3,0.0,-1.0,2.0),pr('tank',1.2,0.0,-2.0,2.0)],sfx=[sf('t:dreun',0.1,0.45),sf('t:metaal',0.9,0.3),sf('klap',1.6,0.25)])
# ---- z6
add('s11','z6.0',N,cam(cm(-0.3,10.0,1.0,44,0,0.3),cm(0.6,8.0,1.0,44,0,0.3)),None,[MAAN(),prx('tank',-3.5,2.0,0.0,-1.0,2.2),prx('tank',-6.0,0.0,0.0,-3.0,2.0),dict(type='damp',pos=[-1.0,0.1,0.5],h=0.6,anim='stijg',herhaal=3,sterkte=1.0)],sfx=[sf('t:dreun',0.1,0.5),sf('houtrol',0.6,0.25),sf('t:metaal',1.4,0.3)])
add('s12',A(6,'thousands'),N,cam(dict(pos=[-3,2.6,7],kijk=[-6,0.2,-60],fov=46),dict(pos=[3,2.6,6],kijk=[6,0.2,-60],fov=46)),None,[MAAN(),prx('schip',-6,-2,-0.1,-60,7),prx('schip',8,4,-0.1,-74,7),prx('schip',-18,-14,-0.1,-90,7)],overlay=[NT,dict(type='tint',kleur='#4B5A90',o=0.35)],sfx=[sf('w:zee',0.0,0.45),sf('plons',0.9,0.3),sf('w:wind',0.5,0.3)],muziek='treur')
# ---- z7
#add('s13','z7.0',N,cam(cm(0.0,6.2,1.2)),[man('duitsofficier',0.0,0.3,'wijs'),man('duitser',-1.4,0.5,'bezorgd',i=0),man('duitser',1.4,0.5,'schrik',i=1,sp=True)],[MAAN(),pr('schip',-6,-0.1,-30,6)],overlay=[NT],sfx=[sf('knipper',0.1,0.4),sf('fout',1.0,0.35),sf('snuif',1.9,0.2)])
# ---- z8
add('s14','z8.0',N,cam(cm(0.0,4.2,1.1,42,0,0.0)),None,[MAAN(),zak(0,-0.25,0,3.0,'los'),*[dict(type='doos',pos=[-0.3+k*0.3,1.0,0.5],schaal=[0.12,0.5,0.12],kleur='#C9352E',h=0.1) for k in range(3)],dict(type='ster',pos=[-1.2,1.6,0.3],h=0.25,anim='fonkel',herhaal=3),dict(type='ster',pos=[1.2,0.9,0.3],h=0.25,anim='fonkel',herhaal=3)],overlay=[NT,badge('FIRECRACKERS',0.1,None,330)],sfx=[sf('kaart',0.1,0.35),sf('knipper',0.9,0.35),sf('popop',1.5,0.3)])
add('s15',A(8,'popped'),N,cam(cm(0.0,5.4,0.8,44,0,0.2)),None,[MAAN(),zak(0.0,1.4,0.2,1.7,'los',yn=-0.12),fl(-0.8,0.5,0.4,1.0,0.2,0.5),fl(0.9,0.7,0.2,1.2,0.8,1.1),fl(0.1,0.4,0.6,1.1,1.1,1.4),fl(-0.4,0.9,0.1,0.9,1.4,1.7)],sfx=[sf('knal',0.5,0.55),sf('knal',0.8,0.5),sf('knal',1.1,0.5),sf('knal',1.4,0.45)])
# ---- z9
#add('s16','z9.0',N,cam(cm(0.0,4.4,0.5,42,0,0.0)),None,[MAAN(),zak(0,-0.25,0,2.2,'los',kleur=None) if False else zak(0,-0.2,0,2.4,'los'),dict(type='vlam',pos=[0.0,0.35,0.5],h=0.45,anim='puls'),dict(type='ster',pos=[0.4,1.0,0.4],h=0.2,anim='fonkel',herhaal=3)],sfx=[sf('knipper',0.1,0.4),sf('w:vuur',0.6,0.4),sf('poef',1.3,0.3)])
add('s17',A(9,'burned'),N,cam(cm(0.0,5.0,0.8,44,0,0.2)),None,[MAAN(),zak(0.0,-0.12,0.0,1.8,'los'),dict(type='vlam',pos=[0.0,0.0,0.5],h=0.9,anim='puls'),dict(type='vlam',pos=[0.35,0.0,0.4],h=0.6,anim='puls'),dict(type='damp',pos=[0.2,0.9,0.3],h=0.5,anim='stijg',herhaal=3,sterkte=1.0)],overlay=[NT,dict(type='gloed',kleur='rgba(255,130,40,.4)',o=0.9)],sfx=[sf('w:vuur',0.1,0.5),sf('poef',0.8,0.3),sf('gas',1.4,0.25)])
add('s18',A(9,'destroying'),N,cam(cm(0.0,5.2,0.7,44,0,0.0)),None,[MAAN(),zak(0.0,-0.05,0.0,1.6,'hoop'),dict(type='vlam',pos=[0.0,0.2,0.4],h=0.8,anim='puls'),dict(type='damp',pos=[-0.3,0.9,0.3],h=0.5,anim='stijg',herhaal=3,sterkte=1.0)],overlay=[NT,dict(type='gloed',kleur='rgba(255,130,40,.35)',o=0.8)],sfx=[sf('w:vuur',0.1,0.5),sf('zeil',0.9,0.3),sf('w:wind',1.5,0.2)])
# ---- z10
add('s19','z10.0',N,lucht(0.5,-0.5,1.0,2.0),None,[MAAN(),prx('vliegtuig',-7,3,9.2,-16,3.2),*[zak(-1.5+k*1.7,6.0,-3,1.6,'los' if False else None,yn=1.0+0.4*k) for k in range(3)]],sfx=[sf('t:dreun',0.1,0.45),sf('zeil',0.6,0.35),sf('w:wind',1.2,0.25)],muziek='mars')
add('s20',A(10,'tiny'),N,cam(cm(-0.5,7.4,1.1,44,0,0.2),cm(0.8,7.0,1.1,44,0,0.2)),[man('sas',-1.4,0.3,'loopt',xn=0.0,i=0,snel=0.7),man('sas',-2.4,0.5,'loopt',xn=-1.0,i=1,snel=0.7),man('sas',-3.4,0.3,'loopt',xn=-2.0,i=2,snel=0.7)],[MAAN()],overlay=[NT,badge('SAS',0.2,None,330)],sfx=[sf('laars',0.1,0.4),sf('laars',0.5,0.4),sf('laars',0.9,0.4),sf('laars',1.3,0.4)])
add('s21',A(10,'landing'),N,cam(cm(0.0,9.0,1.0,44,0,0.2),cm(0.2,9.5,1.0,44,0,0.2)),[man('sas',-0.5,0.5,'loopt',xn=0.5,i=0,snel=0.6,sp=True)],[MAAN(),zak(-1.5,-0.12,-0.6,1.7,'los'),zak(1.5,-0.12,-1.2,1.7,'los'),zak(0.2,-0.12,-2.0,1.7,'hoop')],sfx=[sf('laars',0.1,0.35),sf('laars',0.6,0.35),sf('w:wind',0.2,0.25),sf('zeil',1.2,0.3)])
# ---- z11
add('s22','z11.0',N,cam(cm(0.0,9.5,1.0)),[man('sas',-1.6,0.3,'toon',i=0,per=12,amp=14),man('sas',1.6,0.4,'lach',i=1,sp=True)],[MAAN(),pr('luidspreker',0.2,-0.1,0.2,1.6)],sfx=[sf('klap',0.1,0.4),sf('t:metaal',0.5,0.35),sf('knipper',1.2,0.3)])
add('s23',A(11,'playing'),N,cam(cm(0.0,9.0,1.0,44,0,0.0),cm(0.1,9.6,1.0,44,0,0.0)),None,[MAAN(),pr('luidspreker',-0.5,-0.1,0.2,2.0,anim='puls'),fl(1.2,1.2,-0.5,0.7,0.2,0.6),fl(-1.5,2.0,-0.3,0.6,0.7,1.0),fl(1.5,0.6,-1.0,0.7,1.1,1.4)],overlay=[NT,badge('LOUDSPEAKERS',0.1,None,330)],sfx=[sf('gil',0.2,0.3),sf('knal',0.3,0.4),sf('knal',0.8,0.4),sf('os',1.0,0.25),sf('knal',1.2,0.35)])
# ---- z12
add('s24','z12.0',KAM,cam(cm(0.0,8.5,1.2)),[man('duitsofficier',0.0,0.3,'bezorgd')],[pr('telefoon',-1.3,0.1,0.1,0.9),pr('telefoon',1.3,0.1,0.1,0.9),dict(type='doos',pos=[0.0,0.35,0.0],schaal=[4.2,0.1,1.2],kleur='#7A5A38',h=0)],overlay=HQ,sfx=[sf('klok',0.1,0.3),sf('knipper',0.8,0.3),sf('snuif',1.5,0.25)],muziek='zorg')
# ---- z13
add('s25','z13.0',KAM,cam(cm(0.0,6.5,0.9,44,0,0.0)),None,[pr('telefoon',-1.05,0.0,0.0,0.85,anim='zweef',sterkte=0.04),pr('telefoon',0.0,0.0,-0.1,1.0,anim='zweef',sterkte=0.05),pr('telefoon',1.05,0.0,0.0,0.85,anim='zweef',sterkte=0.04)],overlay=HQ,sfx=[sf('bel',0.05,0.5),sf('bel',0.5,0.4)])
add('s26',A(13,'paratroopers'),KAM,cam(cm(0.0,9.5,1.2)),[man('duitsofficier',-0.9,0.4,'schrik'),man('duitser',0.9,0.4,'bezorgd',i=0,sp=True)],[pr('telefoon',-1.65,0.0,0.2,0.7,anim='zweef',sterkte=0.04),pr('telefoon',0.0,0.3,0.0,0.7,anim='zweef',sterkte=0.04),pr('telefoon',1.7,0.0,0.5,0.7,anim='zweef',sterkte=0.04)],overlay=HQ,sfx=[sf('bel',0.1,0.4),sf('bel',0.9,0.35)])
add('s27',A(13,'gunfire'),NZ,cam(dict(pos=[-3,1.2,8],kijk=[0,0.8,-40],fov=48),dict(pos=[3,1.2,8],kijk=[0,0.8,-40],fov=48)),None,[MAAN(),fl(-6,0.7,-18,3.8,0.0,0.4),fl(5,0.9,-24,4.8,0.3,0.7),fl(-1,0.6,-14,3.1,0.6,1.0),fl(8,0.8,-12,3.8,0.9,1.3),fl(-8,0.8,-26,4.8,1.2,1.8)],sfx=[sf('knal',0.1,0.5),sf('knal',0.5,0.5),sf('knal',0.9,0.45),sf('knal',1.3,0.45),sf('gil',1.0,0.2)])
# ---- z14
#add('s28','z14.0',KAM,cam(cm(0.0,6.6,1.2)),[man('duitsofficier',-1.3,0.4,'brul',i=0),man('duitser',0.1,0.5,'bezorgd',i=0),man('duitser',1.5,0.4,'wijs',i=1,sp=True)],[dict(type='doos',pos=[0.1,0.3,0.0],schaal=[4.6,0.1,1.0],kleur='#7A5A38',h=0),pr('telefoon',0.1,0.4,0.1,0.8,anim='zweef',sterkte=0.04)],overlay=[*HQ,badge('WHERE?',0.2,None,330)],sfx=[sf('bel',0.2,0.4),sf('gil',0.8,0.3),sf('klap',1.6,0.3)])
# ---- z15
add('s29','z15.0',N,cam(cm(0.6,11.0,1.0,44,0,0.2),cm(0.8,11.5,1.0,44,0,0.2)),[man('duitser',-1.5,0.4,'loopt',xn=-0.7,i=0,snel=1.2),man('duitser',-0.5,0.6,'loopt',xn=0.3,i=1,snel=1.2),man('duitser',0.4,0.3,'loopt',xn=1.2,i=2,snel=1.2)],[MAAN(),zak(2.3,-0.12,-0.6,1.7,'los'),zak(3.2,-0.12,-0.9,1.7,'los')],overlay=[NT,badge('GHOSTS',0.5,None,330)],sfx=[sf('ren',0.1,0.45),sf('laars',0.5,0.4),sf('laars',0.9,0.4),sf('fluit',1.2,0.3)])
add('s30',A(15,'happen'),N,cam(dict(pos=[-2.5,3.0,6],kijk=[-2,0.2,-60],fov=44),dict(pos=[2.5,3.0,6],kijk=[2,0.2,-60],fov=44)),None,[MAAN(),prx('schip',-8,-4,-0.1,-60,7),prx('schip',2,6,-0.1,-72,7),prx('schip',14,18,-0.1,-84,7),fl(-3,0.5,-66,1.2,0.4,0.7),fl(6,0.6,-70,1.2,1.0,1.3)],sfx=[sf('w:zee',0.0,0.4),sf('t:dreun',0.7,0.35),sf('meeuw',1.6,0.2)])
# ---- z16
add('s31','z16.0',KAM,cam(cm(0.0,6.0,1.2)),[man('onderzoeker',0.0,0.4,'bezorgd')],None,overlay=[*HQ,badge('HOW MUCH?',0.2,None,330)],sfx=[sf('kaart',0.1,0.35),sf('knipper',0.9,0.3),sf('snuif',1.5,0.2)])
# ---- z17
add('s32','z17.0',N,cam(cm(0.0,11.0,1.0,44,0,0.3),cm(0.0,11.5,1.0,44,0,0.3)),None,[MAAN(),prx('tank',0.4,-2.8,0.0,-1.0,1.3),prx('tank',1.5,-1.4,0.0,-2.5,1.2),dict(type='damp',pos=[0.0,0.1,0.5],h=0.6,anim='stijg',herhaal=3,sterkte=1.0)],sfx=[sf('t:dreun',0.1,0.5),sf('houtrol',0.7,0.25),sf('w:whoosh',1.4,0.2)],muziek='komisch')
add('s33',A(17,'confused'),N,cam(cm(0.0,10.0,1.2)),[man('duitser',-1.5,0.3,'bezorgd',i=0),man('duitser',0.0,0.5,'wijs',i=1),man('duitsofficier',1.5,0.3,'schrik',sp=True)],[MAAN()],overlay=[NT,badge('CONFUSION',0.1,None,330)],sfx=[sf('gaap',0.1,0.3),sf('knipper',0.7,0.35),sf('fout',1.5,0.35)])
#add('s34',A(17,'hours'),N,cam(dict(pos=[0,0.8,5.0],kijk=[0,2.6,-8],fov=48),dict(pos=[0.5,0.8,4.2],kijk=[0,3.0,-8],fov=48)),None,[pr('maan',-1.5,3.0,-22,7),zak(1.5,2.0,-3,2.2,yn=0.2)],overlay=[NT,badge('HOURS',0.1,None,330)],sfx=[sf('klok',0.2,0.35),sf('zeil',0.8,0.3),sf('w:wind',1.2,0.25)],muziek='teder')
# ---- z18
#add('s35','z18.0',N,cam(cm(0.0,5.2,0.9)),None,[MAAN(),zak(0.0,-0.25,0.0,2.6,'los')],sfx=[sf('knipper',0.1,0.35),sf('kaart',0.8,0.3),sf('w:wind',0.0,0.2)])
add('s36','z18.0',N,cam(cm(-0.5,6.4,0.7,44,0,0.0),cm(0.5,6.0,0.7,44,0,0.0)),None,[MAAN(),zak(0.7,0.1,0.0,2.4,'los',rol=v(0.0,1.45,t0=0.1,t1=0.8))],sfx=[sf('uitglij',0.1,0.35),sf('klap',0.8,0.45),sf('zand',1.0,0.3)])
add('s37',A(18,'noise'),N,cam(cm(0.0,9.0,0.9)),None,[MAAN(),pr('luidspreker',-0.7,-0.1,0.2,1.8,anim='puls'),zak(1.0,-0.12,0.1,1.7,'los'),fl(0.9,1.8,-0.5,0.7,0.1,0.4),fl(1.7,1.1,-0.5,0.7,0.5,0.8),fl(-0.2,1.9,-0.5,0.7,0.9,1.2)],overlay=[NT,badge('NOISE',0.1,None,330)],sfx=[sf('knal',0.1,0.4),sf('gil',0.5,0.3),sf('knal',0.9,0.4),sf('os',1.3,0.25)],muziek='finale')
# ---- z19
add('s38','z19.0',N,cam(dict(pos=[-0.5,1.0,11.0],kijk=[0,1.0,-30],fov=46),dict(pos=[0.5,1.0,11.5],kijk=[0,1.2,-30],fov=46)),[man('sas',-1.6,0.4,'toon',i=0,per=16,amp=10),man('sas',0.0,0.2,'toon',i=1,per=14,amp=10),man('sas',1.6,0.4,'toon',i=2,per=18,amp=10)],[MAAN(),pr('schip',-8,-0.1,-66,6),pr('schip',8,-0.1,-80,6)],sfx=[sf('w:zee',0.0,0.35),sf('w:wind',0.5,0.25),sf('laars',1.2,0.3)],muziek='teder')
add('s39',A(19,'remember'),N,HOOK,None,[MAAN(),zak(0.0,2.2,-0.5,3.4,yn=0.3)],overlay=[NT],sfx=[sf('zeil',0.05,0.4),sf('w:wind',0.0,0.25),sf('t:dreun',0.5,0.15)])
# ---- z20/21
add('s40','z20.0',N,cam(cm(-0.5,6.2,1.1,44,0,0.0),cm(0.5,5.8,1.1,44,0,0.0)),None,[MAAN(),zak(0.0,-0.25,0.0,2.6,'los')],overlay=[NT,badge('SMART TRICK?',0.1,1.6,330),badge('LUCKY?',1.7,None,330)],sfx=[sf('knipper',0.1,0.4),sf('flits',0.3,0.3),sf('fout',1.8,0.3)])
add('s41','z21.0',N,HOOK,None,[MAAN(),zak(0.0,2.0,-0.5,3.4,yn=0.3)],overlay=[NT,dict(type='gloed',kleur='rgba(255,214,120,.4)',o=1)],sfx=[sf('zeil',0.1,0.4),sf('bel',1.0,0.3),sf('w:wind',0.0,0.2)])

video=dict(naam='dday-poppen',titel='Why the Allies Dropped Dummies on D-Day',
  stem=dict(model='eleven_v4',tempo=1.18,maxpauze=0.17,zinpauze=0.15),
  accent='^(straw|burlap|dummy|dummies|firecrackers|loudspeakers|sas|phones|ringing|ghosts|noise|hours|confused|why|tanks|hundreds|parachute|smartest|lucky|distraction|trick|time|special|sacks|wrong)',
  omslag=dict(shot='s06',t=0.6,regel1='ARMY OF',regel2='STRAW MEN'),
  zinnen=zinnen,staart=1.0,
  controle=dict(hookObject='een strozak met knoopogen aan een parachute daalt vlak voor de camera onder de maan (zin 1, shot s01)',
     eindSlaatTerug='s39 (zin 19, "remember the burlap sacks that fell first") en s41 (CTA): zelfde camera en strozak-parachute als s01'),
  posten=dict(app='D-Day, hoofdstuk 2 "The Army That Did Not Exist".',
    feiten=["Operation Titanic, nacht van 5 op 6 juni 1944: dummy-parachutisten ('Ruperts') van jute, gevuld met stro of zand, met knalstukken die geweervuur nabootsten en een kleine lading die de pop liet verbranden; kleine SAS-teams speelden opnames van gevechtsgeluid af via luidsprekers.",
            "Aantal wisselt per bron (ca. 200 tot ca. 400): het script zegt 'hundreds'. Poppen ca. half zo groot als een man.",
            "Effect: bronnen zeggen dat sommige Duitse eenheden werden weggetrokken en verward; hoe groot het effect was is onzeker, dus 'confusion bought hours', niet 'won the invasion'. SAS-verliezen (bronnen verschillen) niet genoemd. Geen hakenkruis of nazi-symbolen in beeld."],
    slagingskans="zie posten.md"),
  shots=shots)
json.dump(video,open('video.json','w',encoding='utf-8'),indent=1,ensure_ascii=False)
print(len(shots),'shots')
