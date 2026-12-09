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
pauze={7:0.5,10:0.4,14:0.4,19:0.4}
zinnen=[]
DROP={3,4,9,13}  # te lang (92,7 s): zinnen geschrapt, stem is al betaald
for i,t in enumerate(Z,1):
    if i in DROP: continue
    d={"id":f"z{i}","tekst":t}
    if i in pauze: d["pauzeVoor"]=pauze[i]
    zinnen.append(d)

def cm(cx,d,cy=1.0,fov=44,cz=0,h=0.35): return dict(pos=[cx,cy+h,d],kijk=[cx,cy,cz],fov=fov)
def cam(a,b=None,stijl=None):
    c={"van":a}
    if b is None:
        b=dict(a); b['pos']=[a['pos'][0]+0.35,a['pos'][1]+0.08,a['pos'][2]-0.5]; b['kijk']=[a['kijk'][0]+0.15,a['kijk'][1],a['kijk'][2]]
    c["naar"]=b; c["stijl"]=stijl or 'glide'
    return c
def v(a,b,**k): return dict(van=a,naar=b,**k)
def sf(n,r,vv=0.4):
    d=dict(naam=n,vol=vv)
    if isinstance(r,str): d['woord']=r
    else: d['t']=r
    return d
def man(wie,x,z=0.4,act='staan',i=0,h=2.3,sp=False,xn=None,**ak):
    a=dict(naam=act,**ak) if ak else act
    c=dict(wie=wie,i=i,pos=[x,z] if xn is None else v([x,z],[xn,z]),h=h,actie=a)
    if sp: c["spiegel"]=True
    return c
def pr(t,x,y,z,h,**k): return dict(type=t,pos=[x,y,z],h=h,**k)
def badge(t,van,tot=None,top=330):
    d=dict(type='badge',tekst=t,top=top)
    d['vanOp' if isinstance(van,str) else 'van']=van
    if tot is not None: d['totOp' if isinstance(tot,str) else 'tot']=tot
    return d
def start(ref):
    zz,w=ref.split('.'); return dict(zin=zz,woord=int(w))
GROEN='#9DB35A'
def walm(x,y,z,h=1.1,n=3,s=1.0):
    H=h*1.3
    return dict(type='stank',pos=[x,max(0.0,y-0.3),z],h=H,anim='zweef',sterkte=0.12,kleur=GROEN)
def parl(z=-27,h=3.4):
    h2=h*(38+7.5)/(-z+7.5)   # zelfde schijnbare grootte, maar op de overkant (z -38), niet in het water
    return pr('parlement',0,0,-38,h2)
WAND=[pr('parlement',-8.0,0,-0.5,3.6),pr('parlement',6.6,0,-0.5,3.6),pr('raamwand',-0.7,0,-0.4,5.0)]   # raam zit in een vleugel van het parlement
def boot(x,z=-12,h=1.1): return pr('roeiboot',x,-0.137*h,z,h)
TH=dict(type='theems')
THV=dict(type='theems',water='#6F7A30')   # groenere rivier
KAM=dict(type='kamer',kleur='#B59A6E')
ZON=dict(type='tint',kleur='#E8D86A',o=0.16)
STANK=dict(type='tint',kleur='#9DB35A',o=0.22)
shots=[]
SKIP={6,7,8,18,19,26}
def add(id,st,setting,camera,cast=None,props=None,overlay=None,sfx=None,muziek=None):
    s=dict(id=id)
    if st: s['start']=start(st)
    if muziek: s['muziek']=muziek
    s['setting']=setting; s['camera']=camera
    if setting.get('type')=='theems':   # hoger standpunt: de rivier is dan een brede strook water
        for k in ('van','naar'):
            cc=camera[k]; ky=min(cc['kijk'][1],1.2); cc['kijk'][1]=ky; cc['pos'][1]=ky+1.8
    if cast:
        # niemand mag afgesneden worden: x binnen het beeld, bij 3+ figuren iets kleiner
        n=len(cast); lim=1.0 if n<3 else 0.95
        for m in cast:
            if n>=3: m['h']=2.05
            p=m['pos']
            if isinstance(p,dict):
                for q in ('van','naar'): p[q][0]=max(-lim,min(lim,p[q][0]))
            else: p[0]=max(-lim,min(lim,p[0]))
        s['cast']=cast
    if props:
        for q in props:
            if q['type']=='zon': q['pos']=[q['pos'][0],7.0,-44]; q['h']=q['h']*1.25
        s['props']=props
    s['overlay']=overlay if overlay is not None else []
    s['sfx']=sfx
    if int(re.sub(r'\D','',id)) in SKIP: return
    shots.append(s)
def raampje(x=0,h=3.6,nat=False): return pr('gordijn',x,0.9,-2.9,h,**({'titel':'nat'} if nat else {}))
# ---- z1: haak (gordijn voor de stinkende Theems, politicus kijkt de camera in)
HOOK=cam(cm(0.0,12.5,1.4,46,0,0.3),cm(0.1,11.9,1.4,46,0,0.3))
HP=lambda: [*WAND,walm(-1.2,0.6,-6,1.8,3),walm(1.0,0.5,-9,2.2,3)]
add('s01',None,TH,HOOK,[man('politicus',1.05,0.5,'toon',i=0,h=2.9,per=26,amp=18)],HP(),[ZON,STANK],[sf('kaart',0.05,0.4),sf('popop',0.8,0.3)],'komisch')
add('s02',A(1,'smell'),THV,cam(cm(-0.3,7.0,1.2,46,0,0.3)),[man('politicus',-0.9,0.4,'walg',i=1),man('politicus',0.9,0.5,'walg',i=2,sp=True)],[parl(),boot(0.4,-11,1.0),walm(0.0,0.5,-5,1.8,3),walm(-1.5,0.4,-9,2.0,3)],[ZON,STANK],[sf('snuif',0.1,0.4),sf('maag',0.8,0.3)])
add('s03',A(1,'curtains'),TH,cam(cm(0.0,12.1,1.5,46,0,0.3),cm(0.0,11.5,1.5,46,0,0.3)),[man('politicus',1.1,0.5,'toon',i=0,h=2.9,per=20,amp=20)],[*WAND],[ZON],[sf('kaart',0.1,0.35),sf('klap',0.9,0.3)])
# ---- z2
add('s04','z2.0',THV,cam(cm(0.3,8.0,1.0,46,0,0.5),cm(-0.3,8.0,1.0,46,0,0.5)),None,[parl(),boot(-3.0,-14),pr('zon',1.5,5.0,-34,3.0),walm(-0.8,0.3,-6,2.0,4),walm(1.2,0.3,-10,2.2,4),walm(0.2,0.2,-14,2.4,3)],[dict(type='tint',kleur='#F0C850',o=0.3),STANK],[sf('klodder',0.2,0.35),sf('natsok',1.0,0.3)])
add('s05',A(2,'not'),THV,cam(cm(0.0,6.6,1.1,46,0,0.3)),[man('politicus',-0.2,0.4,'walg',i=3)],[parl(),walm(0.9,0.3,-3,1.6,3)],[STANK],[sf('snuif',0.1,0.4),sf('stank',0.9,0.3)])
# ---- z3
add('s06','z3.0',THV,cam(cm(0.0,9.0,1.0,46,0,0.3)),[man('burger',-1.0,0.4,'staan',i=0),man('burger',0.2,0.6,'somber',i=1),man('burger',1.1,0.3,'staan',i=2,sp=True)],[parl(),walm(0.0,0.3,-6,2.0,3)],[STANK,badge('3,000,000 PEOPLE',A(3,'three').replace('z3.','z3.')) if False else badge('3,000,000 PEOPLE','z3.4',None,330)],[sf('klodder',0.2,0.35),sf('plons',A(3,'toilet'),0.3)])
# ---- z4
add('s07','z4.0',TH,cam(cm(0.0,8.0,1.2,46,0,0.0)),None,[parl(-20,3.0),dict(type='doos',pos=[-2.2,0.9,-3.0],schaal=[1.3,1.8,1.0],kleur='#B5654A',h=0.1),dict(type='doos',pos=[-2.2,2.0,-3.0],schaal=[1.5,0.4,1.2],kleur='#6B3F2B',h=0.1),dict(type='doos',pos=[0.0,1.5,-3.0],schaal=[0.7,3.0,0.7],kleur='#8F4A3A',h=0.1),dict(type='doos',pos=[2.2,0.9,-3.0],schaal=[1.4,1.8,1.0],kleur='#9A8A6A',h=0.1),dict(type='damp',pos=[0.0,3.3,-3.0],h=0.9,anim='stijg',herhaal=3,sterkte=1.2,kleur='#6E6A62'),dict(type='druppel',pos=[-1.4,1.2,-1.2],h=0.28,anim='val',herhaal=3,sterkte=1.1,kleur='#6B5230'),dict(type='druppel',pos=[1.4,1.2,-1.2],h=0.28,anim='val',herhaal=3,sterkte=1.1,kleur='#6B5230')],[ZON,badge('FACTORIES',A(4,'factories'),None,330)],[sf('druppel',0.2,0.4),sf('klodder',0.8,0.3),sf('druppel',1.4,0.35)])
add('s08',A(4,'heat'),THV,cam(cm(0.0,7.5,0.7,46,0,0.0)),None,[parl(),pr('zon',0.0,3.8,-30,2.6),walm(-0.8,0.1,-3,1.6,4),walm(0.9,0.1,-5,1.8,4)],[dict(type='tint',kleur='#F0B040',o=0.32),STANK],[sf('klodder',0.2,0.35),sf('natsok',0.8,0.3),sf('plop' if False else 'popop',1.4,0.3)])
# ---- z5
add('s09','z5.0',TH,cam(cm(0.0,9.5,1.4,46,0,0.0)),[man('politicus',-0.9,0.5,'staan',i=0),man('politicus',0.8,0.4,'staan',i=1)],[parl(-22,3.8)],[ZON,badge('PARLIAMENT','z5.1',None,330)],[sf('kaart',0.1,0.4),sf('klap',0.9,0.25)])
add('s10',A(5,'politicians'),THV,cam(cm(0.0,6.8,1.1,46,0,0.3)),[man('politicus',-0.9,0.4,'walg',i=2),man('politicus',0.9,0.5,'walg',i=3,sp=True)],[parl(),walm(0.0,0.4,-4,1.6,3)],[STANK],[sf('snuif',0.1,0.4),sf('maag',0.9,0.3)])
# ---- z6: de gordijnen (in het parlement)
add('s11','z6.0',KAM,cam(cm(0.0,9.0,1.2,44,0,0.2)),[man('politicus',-1.3,0.7,'giet',i=1,per=14),man('politicus',1.4,0.6,'toon',i=2,sp=True,per=24,amp=16)],[raampje(0.0,3.4,True),dict(type='druppel',pos=[-0.5,1.4,-1.0],h=0.3,anim='val',herhaal=3,sterkte=1.2,kleur='#EFEFE6')],[badge('REPORTEDLY','z6.0',None,330)],[sf('wring',0.2,0.4),sf('natsok',1.0,0.35),sf('druppel',1.6,0.3)],'komisch')
add('s12',A(6,'chloride'),KAM,cam(cm(0.0,8.0,1.3,44,0,0.2)),[man('politicus',-1.4,0.6,'toon',i=3,per=18,amp=14),man('politicus',1.4,0.7,'giet',i=0,sp=True)],[raampje(0.0,3.2,True),dict(type='druppel',pos=[0.9,1.6,0.2],h=0.28,anim='val',herhaal=3,sterkte=1.0,kleur='#EFEFE6')],[badge('CHLORIDE OF LIME',A(6,'chloride'),None,330)],[sf('natsok',0.2,0.4),sf('klodder',0.9,0.3)])
add('s13',A(6,'hung'),KAM,cam(cm(0.0,9.0,1.2,44,0,0.2)),[man('politicus',-1.4,0.8,'lach',i=1),man('politicus',1.4,0.8,'toon',i=2,sp=True,per=20,amp=18)],[raampje(-0.1,3.4),],[],[sf('vlag',0.1,0.35),sf('klap',1.0,0.3)])
# ---- z7
add('s14','z7.0',KAM,cam(cm(0.0,8.2,1.3,44,0,0.2),cm(0.0,7.8,1.3,44,0,0.2)),[man('politicus',-1.5,0.7,'walg',i=3),man('politicus',1.5,0.7,'walg',i=0,sp=True)],[raampje(0.0,3.3),walm(0.0,1.2,-2.6,1.4,3,0.8)],[STANK],[sf('fout',0.2,0.35),sf('maag',0.9,0.3)])
# ---- z8
add('s15','z8.0',KAM,cam(cm(0.0,8.4,1.2,44,0,0.2)),[man('politicus',0.0,0.5,'wijs',i=1)],[raampje(-1.1,2.0),raampje(1.1,2.0)],[badge('DISRAELI','z8.0',None,330)],[sf('kaart',0.1,0.4),sf('klap',0.9,0.3)])
add('s16',A(8,'stygian'),THV,cam(cm(0.3,8.0,0.9,46,0,0.3),cm(-0.3,8.0,0.9,46,0,0.3)),None,[parl(),boot(2.6,-15),walm(-1.0,0.3,-5,2.0,4),walm(1.0,0.3,-8,2.2,4),walm(0.0,0.2,-12,2.4,3)],[STANK],[sf('klodder',0.1,0.4),sf('stank',0.9,0.3)],'zorg')
add('s17',A(8,'horrors'),THV,cam(cm(0.0,7.0,1.0,46,0,0.3)),[man('politicus',0.0,0.5,'schrik',i=2)],[parl(),walm(-0.8,0.3,-4,1.8,3),walm(0.9,0.3,-5,1.8,3)],[STANK],[sf('snuif',0.1,0.4),sf('plons',1.0,0.25)])
# ---- z9
add('s18','z9.0',KAM,cam(cm(0.0,8.6,1.2,44,0,0.2)),[man('politicus',-1.1,0.6,'loopt',i=1,xn=1.2,snel=0.6,mond='recht',brauw=0.5),man('politicus',-2.2,0.5,'loopt',i=0,xn=0.1,snel=0.6,mond='recht',brauw=0.5)],[raampje(-1.1,2.0,False),raampje(1.1,2.0,False)],[STANK],[sf('laars',0.2,0.3),sf('laars',0.7,0.3),sf('snuif',1.2,0.3)])
add('s19',A(9,'noses'),KAM,cam(cm(0.0,6.6,1.3,44,0,0.2)),[man('politicus',-0.8,0.5,'walg',i=3),man('politicus',0.9,0.4,'walg',i=2,sp=True)],[raampje(0.0,3.2)],[STANK],[sf('snuif',0.1,0.4),sf('knipper',1.0,0.25)])
# ---- z10
add('s20','z10.0',KAM,cam(cm(0.0,8.4,1.2,44,0,0.2)),[man('politicus',-1.3,0.6,'bezorgd',i=0),man('politicus',0.0,0.8,'bezorgd',i=1),man('politicus',1.4,0.6,'bezorgd',i=3,sp=True)],[raampje(0.0,3.4)],[],[sf('knipper',0.1,0.35),sf('gaap',0.9,0.25)],'zorg')
add('s21',A(10,'terrified'),KAM,cam(cm(0.0,8.0,1.2,44,0,0.2)),[man('politicus',-1.3,0.6,'schrik',i=0),man('politicus',0.0,0.8,'schrik',i=1),man('politicus',1.4,0.6,'schrik',i=2,sp=True)],[raampje(0.0,3.4)],[badge('TERRIFIED',A(10,'terrified'),None,330)],[sf('fout',0.1,0.35),sf('popop',0.8,0.3)])
# ---- z11
add('s22','z11.0',KAM,cam(cm(0.0,8.0,1.2,44,0,0.2)),[man('arts',-1.2,0.6,'wijs',i=0),man('arts',1.3,0.5,'staan',i=1,sp=True)],[raampje(0.0,3.3),walm(0.0,0.8,0.8,1.2,3,0.8)],[],[sf('kaart',0.1,0.35),sf('knipper',0.9,0.25)])
add('s23',A(11,'miasma'),KAM,cam(cm(0.0,8.4,1.2,44,0,0.2),cm(0.0,7.8,1.2,44,0,0.2)),[man('arts',0.0,0.6,'bezorgd',i=0)],[walm(-0.85,0.9,0.0,1.3,4,0.8),walm(0.85,0.9,-0.4,1.3,4,0.8),raampje(-1.15,2.0),raampje(1.15,2.0)],[STANK,badge('MIASMA',A(11,'miasma'),None,330)],[sf('stank',0.1,0.35),sf('knipper',0.9,0.25)])
# ---- z12 John Snow
add('s24','z12.0',TH,cam(cm(0.0,8.0,1.2,44,0,0.0)),[man('arts',-1.2,0.5,'toon',i=0,per=18,amp=14)],[pr('pomp',1.0,0,0.0,1.9),parl(-22,3.6)],[ZON,badge('1854','z12.0',None,330)],[sf('kaart',0.1,0.35),sf('knipper',0.9,0.25)],'teder')
add('s25',A(12,'dirty'),TH,cam(cm(0.3,6.2,1.3,44,0,0.0),cm(-0.1,5.8,1.3,44,0,0.0)),[man('arts',0.8,0.8,'wijs',i=0,sp=True)],[pr('pomp',-0.5,0,0.0,2.0),dict(type='druppel',pos=[-1.6,0.8,0.2],h=0.3,anim='val',herhaal=3,sterkte=0.8,kleur='#6B5230')],[ZON,badge('DIRTY WATER',A(12,'dirty'),None,330)],[sf('druppel',0.2,0.4),sf('plons',0.8,0.25),sf('druppel',1.3,0.3)])
# ---- z13
add('s26','z13.0',KAM,cam(cm(0.0,8.0,1.2,44,0,0.2)),[man('politicus',-1.3,0.6,'grijns',i=0),man('politicus',0.0,0.8,'grijns',i=1),man('politicus',1.4,0.6,'wijs',i=2,sp=True)],[raampje(0.0,3.4)],[],[sf('fout',0.1,0.3),sf('klap',0.9,0.25)],'komisch')
# ---- z14
add('s27','z14.0',KAM,cam(cm(0.0,8.2,1.2,44,0,0.2)),[man('politicus',-1.2,0.6,'lach',i=1),man('politicus',1.2,0.6,'lach',i=3,sp=True)],[raampje(0.0,3.4,True)],[badge('THE FUNNY PART',A(14,'funny'),None,330)],[sf('giechel',0.1,0.25),sf('popop',0.9,0.3)])
add('s28',A(14,'wrong'),KAM,cam(cm(0.0,7.8,1.2,44,0,0.2)),[man('politicus',-1.2,0.6,'schrik',i=0),man('politicus',0.0,0.8,'bezorgd',i=2),man('politicus',1.3,0.6,'schrik',i=3,sp=True)],[raampje(0.0,3.3),walm(0.0,1.0,-2.6,1.4,3,0.8)],[STANK],[sf('knipper',0.1,0.3),sf('snuif',0.9,0.3)])
# ---- z15
add('s29','z15.0',KAM,cam(cm(0.0,8.4,1.2,44,0,0.2)),[man('politicus',-1.4,0.6,'brul',i=0),man('politicus',1.4,0.6,'brul',i=1,sp=True)],[raampje(0.0,3.4)],[],[sf('klap',0.1,0.35),sf('klap',0.7,0.3),sf('klap',1.3,0.3)])
add('s30',A(15,'eighteen'),KAM,cam(cm(0.0,8.0,1.2,44,0,0.2)),[man('politicus',-1.3,0.6,'toon',i=2,per=14,amp=22),man('politicus',0.0,0.8,'toon',i=3,per=12,amp=22),man('politicus',1.4,0.6,'toon',i=0,sp=True,per=16,amp=22)],[raampje(0.0,3.4)],[badge('18 DAYS',A(15,'eighteen'),None,330)],[sf('popop',0.1,0.4),sf('klap',0.7,0.3),sf('knipper',1.3,0.25)])
# ---- z16
add('s31','z16.0',TH,cam(cm(0.0,8.0,1.2,44,0,0.0)),[man('ingenieur',-0.9,0.5,'toon',i=0,per=22,amp=16)],[pr('riool',0.8,0,-0.2,1.3)],[ZON,badge('BAZALGETTE',A(16,'joseph'),None,330)],[sf('kaart',0.1,0.4),sf('klap',0.9,0.3)],'teder')
add('s32',A(16,'sewers'),TH,cam(cm(0.0,7.5,1.1,44,0,0.0),cm(0.0,7.0,1.1,44,0,0.0)),None,[pr('riool',-0.85,0,0.0,1.05),pr('riool',0.85,0,-0.6,1.05),parl(-22,3.4)],[ZON,badge('1,800 KM',A(16,'eighteen'),None,330)],[sf('klok-kort',0.1,0.3),sf('klap',0.8,0.3)])
# ---- z17
add('s33','z17.0',dict(type='theems',water='#4F86B8'),cam(cm(0.0,8.5,1.2,46,0,0.3)),[man('burger',-1.0,0.5,'lach',i=0),man('burger',0.2,0.7,'toon',i=1,per=22,amp=16),man('burger',1.2,0.4,'lach',i=2,sp=True)],[parl(),pr('zon',1.8,5.0,-34,3.0)],[dict(type='tint',kleur='#FFE9A0',o=0.18)],[sf('munt',0.1,0.3),sf('giechel',0.8,0.2)],'teder')
# ---- z18
add('s34','z18.0',dict(type='theems',water='#4F86B8'),cam(cm(0.0,9.0,1.2,46,0,0.3),cm(0.1,8.4,1.2,46,0,0.3)),[man('burger',-1.0,0.5,'lach',i=3),man('burger',1.0,0.5,'staan',i=2,sp=True)],[parl(),pr('zon',-1.8,5.0,-34,3.0)],[dict(type='tint',kleur='#FFE9A0',o=0.16)],[sf('munt',0.1,0.3),sf('klap',1.0,0.25)])
add('s35',A(18,'smell'),THV,cam(cm(0.0,6.8,1.1,46,0,0.3)),[man('politicus',-0.9,0.4,'schrik',i=0),man('politicus',0.9,0.5,'schrik',i=1,sp=True)],[parl(),walm(0.0,0.3,-4,1.8,3)],[STANK],[sf('snuif',0.1,0.4),sf('popop',0.9,0.3)])
# ---- z19: terug naar de haak
add('s36','z19.0',TH,HOOK,[man('politicus',1.05,0.5,'somber',i=0,h=2.9)],[*WAND,walm(-1.2,0.6,-6,1.8,3)],[ZON,STANK],[sf('kaart',0.05,0.35),sf('fout',0.9,0.3)],'komisch')
# ---- z20
add('s37','z20.0',KAM,cam(cm(0.0,8.2,1.2,44,0,0.2)),[man('politicus',-1.3,0.6,'wijs',i=0),man('politicus',1.4,0.6,'lach',i=1,sp=True)],[raampje(0.0,3.4)],[badge('POLITICIANS?','z20.2',A(20,'or')),badge('THE STENCH?',A(20,'stench'),None)],[sf('knipper',0.1,0.3),sf('maag',1.2,0.25)])
add('s38','z21.0',TH,HOOK,[man('politicus',1.05,0.5,'toon',i=0,h=2.9,per=26,amp=18)],HP(),[ZON,STANK],[sf('kaart',0.05,0.4),sf('popop',0.9,0.3)],'finale')

video=dict(naam='great-stink',titel='Why Parliament Soaked Its Curtains in Lime',
  stem=dict(model='eleven_v4',tempo=1.15,maxpauze=0.17,zinpauze=0.15),
  accent='^(curtains|stench|stink|stygian|miasma|terrified|panic|eighteen|cholera|funny|wrong|windows|chloride|lime|reportedly|saved|toilet|cooked|handkerchiefs|snow|bazalgette|sewers|nope)',
  omslag=dict(shot='s03',t=0.4,regel1='CURTAINS VS',regel2='THE STINK'),
  zinnen=zinnen,staart=1.0,
  controle=dict(hookObject='een politicus met hoge hoed zet een groot gordijnraam tegen de stinkende, groene Theems met het parlement erachter (zin 1, shot s01)',
     eindSlaatTerug='s36 (zin 19, "the curtains that did not work") en s38 (CTA): zelfde camera, gordijnraam en politicus als s01'),
  posten=dict(app='Victorian Age, hoofdstuk 3 "Smoke, Cholera and the Poor" (Great Stink, gordijnen, Disraeli-citaat, 18 dagen, Bazalgette).',
    feiten=["Hete zomer 1858: onbehandeld afval in de Theems, het Parlement staat aan de rivier. Gordijnen met chloride of lime: 'reportedly' (History UK / Historic UK; een veel herhaalde anekdote, daarom nooit als vaststaand feit).",
            "Disraeli (juli 1858): 'a Stygian pool, reeking with ineffable and intolerable horrors' (History UK). Zakdoeken voor de neus: Historic UK. Rioolwet in ca. 18 dagen aangenomen, 2 augustus (Mental Floss, History UK). Naam van de wet niet genoemd.",
            "Miasma-theorie; John Snow 1854 (water, niet lucht); Bazalgette ca. 1.800 km riool (app, Museum of London), 'it ended cholera there' (app-zin). Geen doden-aantallen, geen lijken in beeld. Big Ben-toren weggelaten (in 1858 nog in aanbouw)."],
    slagingskans="zie posten.md"),
  shots=shots)
json.dump(video,open('video.json','w',encoding='utf-8'),indent=1,ensure_ascii=False)
print(len(shots),'shots')
