import json,re
Z=[l for l in open('tekst-volledig.txt',encoding='utf-8').read().strip().split(chr(10))]
DROP={6,8,13}  # geschrapt uit de bestaande stem (eigenaar: max 80 s): z6, z8, z13
pauze={4:0.35,12:0.5}
open('tekst.txt','w',encoding='utf-8').write(chr(10).join(t for i,t in enumerate(Z,1) if i not in DROP)+chr(10))
zinnen=[]
for i,t in enumerate(Z,1):
    if i in DROP: continue
    z={"id":f"z{i}","tekst":t}
    if i in pauze: z["pauzeVoor"]=pauze[i]
    zinnen.append(z)

SAND='#EBCB8A'; NAT='#C59C62'; MOD='#8A6A44'
def W(grond=SAND,**k): return dict(type='woestijn',grond=grond,**k)
def cam(pos,kijk,fov=42,naar=None,stijl=None):
    c={"van":{"pos":pos,"kijk":kijk,"fov":fov}}
    if naar: c["naar"]={"pos":naar[0],"kijk":naar[1],"fov":naar[2] if len(naar)>2 else fov}
    if stijl: c["stijl"]=stijl
    return c
def v(a,b,**k): return dict(van=a,naar=b,**k)
def sl(x=2.0,xn=None,y=0.04,h=1.1,extra=0.0):
    """slede + beeld (+ eventueel 2e beeld)"""
    p=[dict(type='slede',pos=[x if xn is None else v(x,xn),y,0],h=h),
       dict(type='beeld',pos=[x if xn is None else v(x,xn),y+0.5*h,-0.06],h=2.45*h)]
    return p
def touw(x0,x1,y=0.55): 
    return dict(type='doos',pos=[(x0+x1)/2,y,-0.02],schaal=[abs(x1-x0),0.045,0.045],kleur='#7A5A32',h=0)
def man(wie,x,z=0.3,act='trek',i=0,h=2.3,sp=False,pose=None,fasen=None,xn=None,**ak):
    a=dict(naam=act,**ak) if ak else act
    c=dict(wie=wie,i=i,pos=[x,z] if xn is None else v([x,z],[xn,z]),h=h,actie=a)
    if sp: c["spiegel"]=True
    if pose: c["pose"]=pose
    if fasen: c["fasen"]=fasen
    return c
def puller(n,x0=-2.2,dx=-0.85,z0=0.3,xn=None,act='trek',zw=False,**ak):
    return [man('werker',x0+k*dx,z0+(0.25 if k%2 else 0)*(1 if k%2 else 0)-0.1*k%0.3,act,i=k,h=2.2+0.05*(k%2),xn=None if xn is None else xn+k*dx,zweet=zw,**ak) for k in range(n)]
def plons(x=0.5,z=0.15,y=0.0,h=0.62): return dict(type='plons',pos=[x,y,z],h=h,anim='puls')
def S(*sf): return [dict(naam=n,**({'woord':r} if isinstance(r,str) else {'t':r}),vol=vv) for n,r,vv in sf]
def sf(n,r,vv=0.4,off=None):
    d=dict(naam=n,vol=vv)
    if isinstance(r,str): d['woord']=r
    else: d['t']=r
    if off is not None: d['t']=off
    return d
def badge(t,van,tot=None,top=330): 
    d=dict(type='badge',tekst=t,van=van,top=top)
    if tot is not None: d['tot']=tot
    return d
def start(ref):
    zz,w=ref.split('.'); return dict(zin=zz,woord=int(w))

shots=[]
SKIP={'s12','s13','s17','s18','s27','s28'}
def add(id,st,setting,camera=None,cast=None,props=None,overlay=None,sfx=None,muziek=None,stil=False):
    s=dict(id=id)
    if st: s['start']=start(st)
    if muziek: s['muziek']=muziek
    s['setting']=setting
    if camera: s['camera']=camera
    if cast: s['cast']=cast
    if props: s['props']=props
    if overlay: s['overlay']=overlay
    if sfx: s['sfx']=sfx
    if stil: s['stil']=True
    if s['id'] not in SKIP: shots.append(s)


def cm(cx,d,cy=1.0,fov=44,cz=0,h=0.35):
    return dict(pos=[cx,cy+h,d],kijk=[cx,cy,cz],fov=fov)
def cam2(a,b=None,stijl=None):
    if not b:  # nooit stilstaand beeld: altijd een lichte dolly/zijwaartse drift
        b=dict(a); b['pos']=[a['pos'][0]+0.25,a['pos'][1],a['pos'][2]*0.94 if a['pos'][2]>1 else a['pos'][2]+0.1]
        stijl=stijl or 'glide'
    c={"van":a}
    if b: c["naar"]=b
    if stijl: c["stijl"]=stijl
    elif b: c["stijl"]="glide"
    return c
def team(n,x0,dx=-0.55,z0=0.15,xn=None,act='trek',**k):
    out=[]
    for j in range(n):
        x=x0+dx*j
        out.append(man('werker',x,z0+(0.22 if j%2 else 0),act,i=j,h=2.2,xn=None if xn is None else x+xn,**k))
    return out
def sld(x,xn=None,h=0.75,y=0.04,beelden=1):
    P=lambda dx,yy,zz: [dx+x,yy,zz] if xn is None else v([x+dx,yy,zz],[xn+dx,yy,zz])
    p=[dict(type='slede',pos=P(0,y,0),h=h)]
    p.append(dict(type='beeld',pos=P(0,y+0.55*h,-0.06),h=2.45*h))
    return p
def pl(px,pz=0.55,h=0.62): return dict(type='plons',pos=[px+0.75,0.0,pz+0.05],h=h,anim='puls')
SX=1.2
PX=-0.75
def hoofd():
    cast=[man('egyptenaar',PX,0.55,'giet',i=0,h=2.3)]+team(3,-1.5,-0.5,0.15,snel=0.6)
    props=sld(SX)+[touw(-2.7,SX-0.95,0.5),pl(PX)]
    return cast,props
HC=cam2(cm(-0.2,9.0,1.0),cm(-0.35,7.0,1.0),'glide')
c,p=hoofd()
add('s01',None,W(),HC,c,p,sfx=[sf('touw',0.15,0.4),sf('plank',0.5,0.3),sf('plons',1.0,0.45),sf('w:wind',0.0,0.2)],muziek='zorg')
add('s02','z1.9',W(),cam2(cm(-0.3,5.0,0.9,44,0,0.0)),
    [man('egyptenaar',PX,0.55,'giet',i=0,h=2.3)],[pl(PX),dict(type='doos',pos=[0.2,0.0,0.4],schaal=[1.0,0.02,0.8],kleur=NAT,h=0)],
    sfx=[sf('plons','z1.11',0.5),sf('druppel','z1.12',0.4),sf('zand','z1.14',0.35)])
add('s03','z2.0',W(),cam2(cm(-2.4,8.5,1.0),cm(-2.0,6.8,1.0)),
    team(5,-1.6,-0.6,0.1,snel=0.6)+[man('werker',-4.6,0.3,'trek',i=7,h=2.2)],sld(SX)+[touw(-4.6,SX-0.95,0.5)],
    sfx=[sf('trek',0.2,0.4),sf('touw',0.8,0.35),sf('houtrol',1.8,0.3)])
add('s04','z2.4',W(),cam2(cm(SX,5.6,1.5,44,0,-0.5)),
    [],sld(SX),sfx=[sf('t:dreun',0.1,0.35),sf('klap',0.9,0.3)])
add('s05','z2.8',W(NAT),cam2(dict(pos=[0.3,0.7,2.8],kijk=[0.3,0.1,0],fov=44)),
    [],[dict(type='plons',pos=[0.3,0.0,0.0],h=0.9,anim='puls'),dict(type='druppel',pos=[0.0,0.5,0.4],h=0.15,anim='val',herhaal=4,sterkte=0.6),dict(type='doos',pos=[0.3,0.0,0.0],schaal=[1.4,0.02,1.2],kleur='#B08850',h=0)],
    sfx=[sf('plons',0.1,0.5),sf('druppel',0.7,0.4),sf('zand',1.3,0.35)])

KAM=dict(type='kamer',kleur='#C9A06A')
schild=lambda x=0.0,z=-2.4,h=2.6: dict(type='schildering',pos=[x,0.1,z],h=h)
GL=lambda o=0.9: dict(type='gloed',kleur='rgba(255,170,70,.35)',o=o)
add('s06','z3.0',KAM,cam2(dict(pos=[-0.6,1.7,4.0],kijk=[-0.6,1.4,-2.4],fov=42),dict(pos=[0.6,1.7,4.0],kijk=[0.6,1.4,-2.4],fov=42),'glide'),
    [],[schild()],overlay=[GL()],
    sfx=[sf('kaart',0.1,0.3),sf('krabbel',0.7,0.4),sf('w:wind',0.0,0.15)],muziek='schepen')
add('s07','z3.6',KAM,cam2(cm(0.0,5.3,1.2)),
    [man('egyptenaar',-0.45,0.4,'toon',i=1,h=2.4,per=9,amp=26)],[schild(0.9,-0.8,2.0)],overlay=[GL(0.8)],
    sfx=[sf('krabbel',0.1,0.5),sf('krabbel',0.6,0.5),sf('krabbel',1.1,0.5)])
add('s08','z3.11',KAM,cam2(dict(pos=[0.9,1.6,3.4],kijk=[0.9,1.4,-2.4],fov=42),dict(pos=[0.9,1.5,1.8],kijk=[0.9,1.35,-2.4],fov=38),'glide'),
    [],[schild()],overlay=[GL(0.8)],
    sfx=[sf('kaart',0.1,0.35),sf('w:whoosh',0.2,0.25)])
add('s09','z4.0',KAM,cam2(cm(0,6.8,1.3)),
    [man('onderzoeker',-0.8,0.6,'somber',i=0,h=2.2),man('onderzoeker',0.8,0.6,'bezorgd',i=1,h=2.2,sp=True)],[schild(),dict(type='damp',pos=[-0.3,0.3,0.1],h=0.5,anim='stijg',herhaal=3,sterkte=1.2)],
    overlay=[dict(type='tint',kleur='#B8A07A',o=v(0.0,0.5,t0=0,t1=2.0)),badge('WHY?',2.0,None,330)],
    sfx=[sf('klok',0.0,0.25),sf('w:wind',0.2,0.2),sf('gaap',1.0,0.3),sf('knipper','z4.7',0.35)],muziek='zorg')
add('s10','z5.0',W(),cam2(dict(pos=[0,1.2,6.0],kijk=[0,3.0,-22],fov=50),dict(pos=[0,3.0,4.0],kijk=[0,4.6,-22],fov=56),'glide'),
    [],[dict(type='pyramide',pos=[0,0,-24],h=11),dict(type='doos',pos=[-1.0,0.3,0.5],schaal=[0.6,0.6,0.6],kleur='#CFC4A8'),dict(type='doos',pos=[-0.3,0.3,0.7],schaal=[0.6,0.6,0.6],kleur='#C4B898'),dict(type='doos',pos=[0.4,0.3,0.5],schaal=[0.6,0.6,0.6],kleur='#D6CBB0'),dict(type='doos',pos=[-0.65,0.9,0.6],schaal=[0.6,0.6,0.6],kleur='#CCC0A2'),dict(type='doos',pos=[0.05,0.9,0.6],schaal=[0.6,0.6,0.6],kleur='#D2C7AA')],
    sfx=[sf('t:dreun',0.2,0.4),sf('plank',1.0,0.3),sf('t:dreun','z5.5',0.35)],muziek='schepen')
add('s11','z5.10',W(),cam2(cm(0.0,5.0,1.0)),
    [man('werker',0.3,0.2,'schrik',i=2,h=2.3)],[dict(type='golf',pos=[-0.7,0,0.4],h=0.6)],
    overlay=[badge('NO WHEELS',0.2,None,330)],sfx=[sf('zand',0.1,0.4),sf('fout','z5.13',0.35),sf('klap',1.0,0.25)])
add('s12','z6.0',W(),cam2(cm(0.2,7.0,1.0)),
    [man('werker',-1.2+k*0.8,0.2,'lach' if k%2 else 'staan',i=k,h=2.2) for k in range(4)],
    [dict(type='doos',pos=[1.9,0.15,0.5],schaal=[1.2,0.3,0.3],kleur='#8A5A33',h=0.1),dict(type='doos',pos=[1.9,0.45,0.5],schaal=[1.1,0.3,0.3],kleur='#9C6A3E',h=0.1),dict(type='doos',pos=[1.9,0.75,0.5],schaal=[1.0,0.3,0.3],kleur='#8A5A33',h=0.1)],
    sfx=[sf('t:hout',0.05,0.4),sf('touw','z6.3',0.4),sf('t:hout','z6.4',0.3),sf('giechel','z6.4',0.2)])
add('s13','z6.6',W(),cam2(dict(pos=[-0.2,1.5,9.5],kijk=[-0.2,1.0,0],fov=44),dict(pos=[-2.0,1.5,9.5],kijk=[-2.0,1.0,0],fov=44),'glide'),
    team(4,-0.9,-0.55,0.15,xn=-2.6,snel=0.9)+[man('egyptenaar',-3.5,0.55,'giet',i=0,h=2.3,xn=-5.2)],
    sld(SX,-0.8)+[dict(type='doos',pos=[-1.5,0.5,0.0],schaal=[3.8,0.045,0.045],kleur='#7A5A32',h=0)],
    sfx=[sf('houtrol',0.05,0.5),sf('trek',0.5,0.45),sf('touw',1.2,0.4)],muziek='mars')
add('s14','z7.0',W(),cam2(cm(-0.3,5.6,1.0)),
    [man('werker',-0.9,0.2,'trek',i=0,h=2.5,zweet=True,snel=1.4),man('werker',0.3,0.5,'trek',i=1,h=2.5,zweet=True,snel=1.4)],[touw(-2,1.3,0.5)],
    overlay=[badge('DRY SAND',0.7,None,330)],sfx=[sf('trek',0.1,0.5),sf('gil',0.9,0.25),sf('touw',1.5,0.35)],muziek='mars')
add('s15','z7.9',W(),cam2(cm(0.7,5.4,0.7,44,0,0.0)),
    [],[dict(type='slede',pos=[1.7,0.04,0],h=0.75),dict(type='golf',pos=[0.35,0,0.1],h=v(0.2,0.95,t0=0,t1=2.0)),dict(type='damp',pos=[0.5,0.2,0.5],h=0.4,anim='stijg',herhaal=3)],
    sfx=[sf('zand',0.1,0.5),sf('zand',0.7,0.45),sf('zand','z7.15',0.45),sf('w:whoosh','z7.16',0.2)])
add('s16','z7.19',W(),cam2(dict(pos=[0.9,0.8,6.2],kijk=[0.7,0.7,0],fov=44),dict(pos=[0.6,0.8,5.0],kijk=[0.6,0.7,0],fov=44),'land'),
    [man('werker',-0.2,0.5,'trek',i=0,h=2.4,zweet=True,snel=1.6),man('werker',-0.9,0.3,'trek',i=1,h=2.4,zweet=True,snel=1.6)],
    [dict(type='slede',pos=v([1.9,0.04,0],[1.9,-0.06,0]),h=0.75),dict(type='golf',pos=[0.4,0,0.1],h=0.95),touw(-2.5,0.8,0.5)],
    sfx=[sf('trek',0.1,0.5),sf('gil',0.4,0.3),sf('zand',1.0,0.4),sf('touw',1.5,0.4)])
add('s17','z8.0',W(),cam2(cm(-0.9,11.0,1.0)),
    team(6,-0.9,-0.55,0.15,zweet=True,snel=1.5)+[man('werker',0.9,0.6,'schrik',i=3,h=2.3)],
    sld(1.8)+[dict(type='golf',pos=[0.55,0,0.1],h=0.8),touw(-4.4,0.9,0.5),dict(type='damp',pos=[-1.5,0.2,0.8],h=0.4,anim='stijg',herhaal=3)],
    sfx=[sf('trek',0.1,0.5),sf('trek',0.9,0.4),sf('touw',0.5,0.4),sf('os','z8.5',0.25)],muziek='komisch')
add('s18','z8.9',W(),cam2(cm(0,5.5,1.3)),
    [man('werker',0.0,0.2,'somber',i=1,h=2.9,pose=dict(zweet=True))],[dict(type='druppel',pos=[0.5,2.6,0.3],h=0.18,anim='val',herhaal=3,sterkte=0.7)],
    sfx=[sf('gaap',0.1,0.3),sf('druppel',0.5,0.4),sf('knipper',1.0,0.3)])

LAB=dict(type='kamer',kleur='#DCE8EC')
BK=lambda x,z,h,kl: dict(type='bak',pos=[x,0.0,z],h=h,kleur=kl)
add('s19','z9.0',LAB,cam2(cm(0,6.4,1.1)),
    [man('onderzoeker',-0.75,0.4,'lach',i=0,h=2.2),man('onderzoeker',0.75,0.4,'toon',i=1,h=2.2,sp=True)],
    [BK(-0.75,-1.2,1.0,'#EBCB8A'),BK(0.75,-1.2,1.0,'#C79F62')],
    overlay=[badge('AMSTERDAM 2014',0.15,None,330)],sfx=[sf('klok',0.05,0.3),sf('knipper',0.5,0.35),sf('kaart',1.2,0.3)],muziek='komisch')
add('s20','z9.4',LAB,cam2(cm(0.1,5.6,0.9)),
    [man('onderzoeker',-0.95,0.5,'trek',i=0,h=2.3,snel=0.8,mond='lach',brauw=-0.2),man('onderzoeker',1.4,0.5,'lach',i=1,h=2.2,sp=True)],
    [BK(0.35,0.0,1.0,'#D8B070')],
    sfx=[sf('trek',0.1,0.4),sf('zand',0.8,0.4),sf('plank',1.6,0.3),sf('trek','z9.11',0.4)])
add('s21','z9.13',LAB,cam2(cm(0.1,5.4,0.9)),
    [man('onderzoeker',-0.95,0.7,'giet',i=0,h=2.2)],
    [BK(0.5,0.0,1.1,'#EBCB8A'),dict(type='plons',pos=[-0.2,0.0,0.75],h=0.7,anim='puls')],
    sfx=[sf('plons',0.1,0.45),sf('druppel',0.7,0.4),sf('wring','z9.16',0.3)])

add('s22','z10.0',W(),cam2(cm(-0.1,9.0,1.0)),
    [man('werker',-0.5,0.3,'trek',i=0,h=2.3,zweet=True,snel=1.5),man('werker',-1.1,0.1,'trek',i=1,h=2.3,zweet=True,snel=1.5),man('werker',-1.7,0.3,'trek',i=2,h=2.3,zweet=True,snel=1.5)],
    [dict(type='slede',pos=[1.5,0.04,0],h=0.75),dict(type='golf',pos=[0.15,0,0.1],h=0.85),touw(-2.0,0.4,0.5),dict(type='damp',pos=[-0.3,0.2,0.7],h=0.45,anim='stijg',herhaal=3)],
    overlay=[badge('DRY SAND',0.05,None,330)],sfx=[sf('trek',0.1,0.5),sf('zand',0.6,0.4),sf('fout','z10.8',0.4)])
add('s23','z11.0',W(NAT),cam2(cm(-0.1,9.0,1.0)),
    team(3,-0.5,-0.6,0.2,xn=-1.6,mond='lach',brauw=-0.2,snel=0.9),
    sld(1.5,-0.1)+[dict(type='doos',pos=[-0.5,0.5,-0.02],schaal=[3.4,0.045,0.045],kleur='#7A5A32',h=0)],
    overlay=[badge('WET SAND',0.05,None,330)],sfx=[sf('houtrol',0.05,0.5),sf('plons',0.5,0.3),sf('trek',1.0,0.3)])
grains=[dict(type='doos',pos=[-0.6+0.2*(k%7)+0.05*(k//7),0.08+0.1*(k//7),0.0+0.02*k],schaal=[0.14,0.11,0.11],kleur=['#E8C47E','#D8B070','#C79F62','#EBCB8A'][k%4],h=0.1) for k in range(14)]
drops=[dict(type='druppel',pos=[-0.5+0.36*k,0.3,0.5],h=0.12,anim='puls') for k in range(4)]
bridges=[dict(type='doos',pos=[-0.5+0.2*k+0.07,0.1,0.0],schaal=[0.08,0.04,0.05],kleur='#6EC6F0',h=0) for k in range(6)]
add('s24','z11.2',W(NAT),cam2(dict(pos=[0.0,0.5,2.4],kijk=[0,0.15,0],fov=40),dict(pos=[0.0,0.35,1.6],kijk=[0,0.15,0],fov=36),'glide'),
    [],grains+drops+bridges,sfx=[sf('druppel',0.1,0.5),sf('klodder',0.9,0.3),sf('popop','z11.5',0.3),sf('knipper','z11.7',0.3)])
add('s25','z11.10',W(NAT),cam2(dict(pos=[1.6,0.6,6.0],kijk=[0.6,0.8,0],fov=40),dict(pos=[-1.6,0.6,6.0],kijk=[-2.0,0.8,0],fov=40),'glide'),
    team(3,-0.4,-0.7,0.3,xn=-1.6,mond='lach',snel=0.8),
    sld(1.3,-0.5)+[dict(type='doos',pos=[-0.5,0.0,0.05],schaal=[8,0.02,1.4],kleur='#9A7848',h=0),dict(type='doos',pos=[-0.5,0.5,-0.02],schaal=[4,0.045,0.045],kleur='#7A5A32',h=0)],
    sfx=[sf('houtrol',0.1,0.5),sf('w:whoosh',0.4,0.25),sf('trek',1.2,0.3)])
add('s26','z12.0',W(NAT),cam2(cm(-0.5,10.0,0.8)),
    team(4,-0.5,-0.6,0.3,xn=-1.0,mond='lach',snel=0.8),
    sld(1.3,0.3)+[dict(type='doos',pos=[-0.4,0.5,-0.02],schaal=[3.6,0.045,0.045],kleur='#7A5A32',h=0)],
    overlay=[dict(type='kracht',van=0.2,titel='PULL FORCE',rijen=[dict(w=1.0,kleur='#D8342F',label='DRY SAND'),dict(w=0.5,kleur='#3E9E5A',label='WET SAND')])],
    sfx=[sf('tel',0.25,0.45),sf('tel',0.55,0.4),sf('popop',0.95,0.4),sf('houtrol',0.1,0.35)],muziek='komisch')
add('s27','z13.0',W(NAT),cam2(cm(0.3,5.6,1.1)),
    [man('egyptenaar',0.3,0.4,'toon',i=0,h=2.4,per=8,amp=30)],[],
    overlay=[badge('HALF!',0.0,None,330),dict(type='gloed',o=0.8)],
    sfx=[sf('flits',0.05,0.5),sf('klap',0.1,0.4)],muziek='stil')
add('s28','z13.1',W(NAT),cam2(cm(-0.7,12.0,1.0)),
    team(4,-0.8,-0.6,0.3,xn=-1.6,mond='lach',snel=0.9),
    [dict(type='slede',pos=v([1.4,0.04,0],[-0.2,0.04,0]),h=0.95),dict(type='beeld',pos=v([0.85,0.6,-0.06],[-0.75,0.6,-0.06]),h=1.7),dict(type='beeld',pos=v([1.95,0.6,-0.07],[0.35,0.6,-0.07]),h=1.7),dict(type='doos',pos=[-0.9,0.5,-0.02],schaal=[3.6,0.045,0.045],kleur='#7A5A32',h=0)],
    sfx=[sf('houtrol',0.1,0.5),sf('trek',0.7,0.3),sf('klap','z13.7',0.4),sf('popop','z13.7',0.35)],muziek='finale')
add('s29','z14.0',W(),cam2(cm(-0.2,5.4,1.0)),
    [man('egyptenaar',PX,0.55,'giet',i=0,h=2.3)],[pl(PX)],
    sfx=[sf('plons',0.1,0.45),sf('druppel',0.8,0.4),sf('knipper','z14.3',0.3)],muziek='teder')
add('s30','z14.4',W('#F0D49A'),cam2(cm(0.5,6.0,0.9)),
    [man('werker',-0.3,0.3,'trek',i=0,h=2.3,zweet=True,snel=1.2),man('werker',-1.0,0.3,'trek',i=1,h=2.3,zweet=True,snel=1.2)],
    [dict(type='slede',pos=[1.7,0.04,0],h=0.75),dict(type='golf',pos=[0.35,0,0.1],h=0.7),dict(type='druppel',pos=[-0.3,0.9,0.5],h=0.14,anim='val',herhaal=1,sterkte=0.8),touw(-1.6,0.8,0.5)],
    sfx=[sf('druppel',0.15,0.4),sf('trek',0.6,0.4),sf('fout','z14.8',0.3)])
add('s31','z14.10',W(MOD),cam2(cm(0.0,5.8,0.9)),
    [man('werker',-0.5,0.5,'flauw',i=1,h=2.3),man('werker',0.9,0.3,'walg',i=2,h=2.3)],
    [dict(type='doos',pos=[0.0,0.0,0.4],schaal=[3.0,0.03,1.8],kleur='#6A4E34',h=0),dict(type='plons',pos=[0.0,0,0.9],h=0.8,anim='puls')],
    sfx=[sf('plons',0.05,0.45),sf('klodder',0.6,0.5),sf('uitglij','z14.15',0.4),sf('klap',1.4,0.3)])
add('s32','z15.0',W('#E9C98C'),cam2(cm(0.3,5.6,1.0)),
    [man('onderzoeker',-0.5,0.4,'lach',i=0,h=2.3)],[BK(0.95,0.0,0.9,'#D8B070'),dict(type='ster',pos=[0.95,0.5,0.4],h=0.35,anim='fonkel',herhaal=3)],
    overlay=[badge('SWEET SPOT',0.2,None,330)],sfx=[sf('flits',0.15,0.45),sf('bel',0.5,0.35),sf('knipper',1.2,0.3)])
add('s33','z15.8',KAM,cam2(dict(pos=[0.5,1.6,3.0],kijk=[0.5,1.4,-2.4],fov=42),dict(pos=[0.4,1.55,1.8],kijk=[0.4,1.35,-2.4],fov=36),'glide'),
    [],[schild()],overlay=[GL(0.8)],
    sfx=[sf('kaart',0.1,0.3),sf('plons',0.8,0.3),sf('krabbel',1.6,0.3)],muziek='teder')
add('s34','z15.18',W('#EFD090'),cam2(cm(-0.2,5.4,1.1)),
    [man('egyptenaar',-0.75,0.4,'giet',i=0,h=2.5)],[pl(-0.75,0.4,0.7)],overlay=[dict(type='gloed',o=0.6)],
    sfx=[sf('plons',0.2,0.4),sf('bel','z15.21',0.4),sf('klap','z15.24',0.35)])
add('s35','z16.0',W(),cam2(dict(pos=[0,1.5,8.0],kijk=[0,2.4,-24],fov=44),dict(pos=[1.2,1.8,4.5],kijk=[0,2.8,-24],fov=44),'glide'),
    [],[dict(type='pyramide',pos=[0,0,-26],h=10),dict(type='damp',pos=[-1.5,0.1,1.0],h=0.5,anim='stijg',herhaal=4,sterkte=1.0),dict(type='damp',pos=[1.8,0.1,0.2],h=0.5,anim='stijg',herhaal=4,sterkte=1.0)],sfx=[sf('w:wind',0.1,0.3),sf('t:dreun',0.6,0.3)],muziek='zorg')
add('s36','z16.9',W(),cam2(cm(0,6.6,1.1)),
    [man('onderzoeker',-0.7,0.3,'brul',i=0,h=2.3),man('egyptenaar',0.7,0.3,'wijs',i=1,h=2.3,sp=True)],[dict(type='pyramide',pos=[0,0,-10],h=5)],
    sfx=[sf('os',0.2,0.3),sf('gil',0.8,0.25),sf('klap',1.4,0.3)])
add('s37','z16.15',W(),cam2(cm(0.0,5.3,1.1)),
    [man('egyptenaar',-0.4,0.4,'giet',i=2,h=2.5)],[pl(-0.4,0.4,0.65),dict(type='ster',pos=[0.5,1.6,0.4],h=0.3,anim='fonkel',herhaal=3)],
    overlay=[dict(type='gloed',kleur='rgba(255,214,120,.55)',o=1)],sfx=[sf('bel',0.1,0.4),sf('plons',0.5,0.35),sf('w:glans',1.0,0.3)])
add('s38','z17.0',KAM,cam2(dict(pos=[-0.5,1.8,4.2],kijk=[-0.5,1.5,-2.4],fov=42),dict(pos=[0.3,1.7,3.0],kijk=[0.3,1.4,-2.4],fov=38),'glide'),
    [],[schild(),dict(type='damp',pos=[0.8,0.3,0.1],h=0.5,anim='stijg',herhaal=2,sterkte=1.0)],overlay=[GL(1.0)],
    sfx=[sf('kaart',0.1,0.3),sf('knipper','z17.7',0.3)],muziek='teder')
add('s39','z17.12',W(avond=True),cam2(dict(pos=[0,1.0,9.0],kijk=[0,2.4,-24],fov=40)),
    [],[dict(type='pyramide',pos=[0,0,-26],h=10),dict(type='zon',pos=[6,6,-30],h=5,anim='puls')],overlay=[dict(type='tint',kleur='#F2B880',o=0.35)],
    sfx=[sf('w:wind',0.1,0.3),sf('klok','z17.14',0.3)])
add('s40','z18.0',KAM,cam2(dict(pos=[0.6,1.6,3.4],kijk=[0.6,1.4,-2.4],fov=42),dict(pos=[0.5,1.55,2.2],kijk=[0.5,1.35,-2.4],fov=36),'glide'),
    [],[schild()],overlay=[GL(0.8)],
    sfx=[sf('kaart',0.1,0.3),sf('plons',1.0,0.3),sf('krabbel',2.0,0.25)],muziek='komisch')
add('s41','z18.12',W(),cam2(cm(0.2,5.6,1.2)),
    [man('egyptenaar',-0.2,0.4,'toon',i=0,h=2.4,per=8,amp=24)],[dict(type='ster',pos=[0.4,1.9,0.3],h=0.35,anim='fonkel',herhaal=4)],
    sfx=[sf('flits',0.05,0.45),sf('popop',0.35,0.35),sf('w:glans',0.5,0.3)])
add('s42','z18.15',LAB,cam2(cm(0.0,6.4,1.1)),
    [man('onderzoeker',0.7,0.3,'wijs',i=1,h=2.3,sp=True),man('egyptenaar',-0.8,0.4,'giet',i=0,h=2.3)],[pl(-0.8,0.4,0.6)],
    overlay=[badge('PHYSICS',0.2,None,330)],sfx=[sf('flits',0.15,0.4),sf('tel',0.5,0.35),sf('plons',0.6,0.3)])
add('s43','z19.0',W(),cam2(cm(0.3,5.4,1.1)),
    [man('egyptenaar',0.0,0.4,'lach',i=0,h=2.4)],[dict(type='pyramide',pos=[0,0,-9],h=5)],
    overlay=[badge('GENIUS?',0.05,1.6,330),badge('TRIAL & ERROR?',1.7,None,330)],sfx=[sf('flits',0.1,0.4),sf('fout',1.8,0.3)])
add('s44','z19.10',W(avond=True),cam2(dict(pos=[-0.8,0.5,4.6],kijk=[0.0,1.3,0],fov=44)),
    [man('egyptenaar',0.0,0.4,'toon',i=0,h=2.4,per=10,amp=28,)],[dict(type='zon',pos=[2.5,3.5,-4],h=3,anim='puls')],
    sfx=[sf('popop',0.1,0.4),sf('giechel',0.6,0.3)])
c,p=hoofd()
add('s45','z20.0',W(),cam2(cm(-0.35,7.0,1.0),cm(-0.2,9.0,1.0),'glide'),c,p,
    overlay=[dict(type='gloed',kleur='rgba(255,214,120,.45)',o=1)],
    sfx=[sf('touw',0.1,0.4),sf('plons',0.6,0.45),sf('bel',1.2,0.3)],muziek='finale')

video=dict(naam='piramide-zand',titel='Why Pyramid Builders Wet the Sand',
  stem=dict(model='eleven_v4',tempo=1.15,maxpauze=0.17,zinpauze=0.15,importeer=dict(mp3='stem.mp3',json='stem.json')),
  accent='^(water|sand|sledge|wet|dry|half|desert|statue|painting|tomb|physics|magic|bucket|percent|wheels|pyramids?|mud|ritual|history|engineering|wave|stall|stalls|twice|why|nobody)',
  zinnen=zinnen,staart=1.0,
  controle=dict(hookObject='een man giet water voor een stenen-slede (zin 1, shot s01 en s02)',
                eindSlaatTerug='laatste shot s45: dezelfde man met emmer voor dezelfde slede als shot s01 (zelfde camera), nu met gouden gloed; ervoor s40 de wandschildering'),
  posten=dict(app='The Pyramids, hoofdstuk 3 "Who Really Built Them".',
    feiten=["Muurschildering in het graf van Djehutihotep (Deir el-Bersha): een man giet water voor een gesleepte slede met een kolossaal beeld; ca. 1900-1800 v.Chr. (datering verschilt per bron).",
            "Natuurkundigen van de Universiteit van Amsterdam (Daniel Bonn e.a., Physical Review Letters, 29 april 2014): nat zand is stijver dan droog zand; de benodigde trekkracht is ongeveer de helft; een paar procent water is optimaal, te veel werkt averechts.",
            "Dit bewijst niet hoe de piramiden gebouwd zijn; sommige Egyptologen zien in het gieten ook een rituele handeling. Geen exacte getallen in beeld of stem ('about half', 'a few percent')."],
    slagingskans="zie posten.md"),
  shots=shots)
json.dump(video,open('video.json','w',encoding='utf-8'),indent=1,ensure_ascii=False)
print(len(shots),'shots')
