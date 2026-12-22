# vellen.py: vraagt de controlebeelden op bij twee dev-servers en maakt QA/overzicht.jpg en QA/beweging.jpg
import urllib.request,urllib.parse,sys,os
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageFont
P=[a for a in sys.argv[1:] if a.isdigit()] or ['8871','8872']
D='../QA/v1/los/'
N=[('1','Tank WO2','tank',[.2,.6,.9,1.02,1.08,1.2,1.5,2.0],1.04),('2','Tank WO1','wo1',[.2,.5,.8,1.02,1.06,1.15,1.4,1.8],1.03),('3','Jachtvliegtuig','jager',[0,.3,.6,.9,1.1,1.3,1.6,2],.7),('4','Bommenwerper','bommenwerper',[0,.4,.8,1.2,1.4,1.6,1.9,2.2],1.7),('5','Vliegtuigbom','bom',[.85,.95,1.05,1.15,1.25,1.35,1.42,1.48],1.2),('5','Explosie','explosie',[.03,.1,.2,.4,.6,1.0,1.8,3],.6),
('6','Legertruck','truck',[0,.3,.6,.9,1.2,1.5,1.8,2.1],.8),('7','Jeep','jeep',[0,.3,.6,.9,1.2,1.5,1.8,2.1],.8),('8','Sniper','sniper',[.28,.32,.35,.45,.9,1.1,1.25,1.6],1.2),('9','Machinegeweer','mg',[.01,.04,.08,.12,.15,.19,.22,.26],.135),('10','Pistool','pistool',[-.02,.01,.03,.05,.08,.12,.2,.4],.02),('10','Handgranaat','granaat',[0,.2,.4,.7,1.12,1.18,1.3,1.5],.5),
('11','Patroon','patroon',[0,.1,.2,.3,.4,.6,.8,1],.5),('11','Kogel slow motion','spoor',[0,.1,.2,.3,.4,.5,.6,.7],.4),('11','Hulzen','hulzen',[.1,.3,.5,.7,.9,1.1,1.4,1.8],.9),('12','Veldkanon','kanon',[.28,.32,.35,.4,.5,.7,1.0,1.4],.33)]
BOM=':0:5:0:24:.95:.08'
S=lambda n,t:f'{n}:bew:{t}'+(BOM if n=='bom' else '')
jobs=[f'{n}:{v}' for _,_,n,_,_ in N for v in ['voor','zij','achter','met']]+[S(n,t) for _,_,n,T,q in N for t in T+[q]]
jobs=sorted(set(jobs),key=lambda j:[q[2] for q in N].index(j.split(':')[0]))
def go(a):
    p,L=a
    for i in range(0,len(L),12):
        r=urllib.request.urlopen(f'http://127.0.0.1:{p}/?w=640&h=480&l='+urllib.parse.quote(','.join(L[i:i+12])),timeout=100).read().decode()
        if 'ERR' in r or 'PAGE' in r:print(p,r[:500])
k=[q[2] for q in N];half=lambda b:[j for j in jobs if (k.index(j.split(':')[0])%2)==b]
ONLY=[a[2:] for a in sys.argv[1:] if a.startswith('--') and a!='--alleen-vel']
if ONLY:jobs=[j for j in jobs if any(o in j for o in ONLY)]
if '--alleen-vel' not in sys.argv:
    with ThreadPoolExecutor(2) as ex:list(ex.map(go,[(P[0],half(0)),(P[1],half(1))]))
F=lambda s:ImageFont.truetype('Montserrat.ttf',s)
def f(n):return D+n.replace(':','-').replace('.','-')+'.jpg'
def vel(o,cols,kop,w,h):
    s=Image.new('RGB',(240+w*cols,70+(h+6)*len(N)),'#F6EFE2');d=ImageDraw.Draw(s)
    for i,t in enumerate(kop):d.text((240+w*i+12,20),t,font=F(28),fill='#1C1A16',stroke_width=1,stroke_fill='#1C1A16')
    for r,(nr,naam,n,T,q) in enumerate(N):
        y=70+r*(h+6);d.rounded_rectangle((16,y+14,16+58,y+66),14,fill='#EE7A3E');d.text((45,y+40),nr,font=F(30),fill='#1C1A16',anchor='mm',stroke_width=1,stroke_fill='#1C1A16')
        for a,t in enumerate(naam.split(' ')):d.text((16,y+82+a*32),t,font=F(24),fill='#1C1A16',stroke_width=1,stroke_fill='#1C1A16')
        L=[f'{n}:{v}' for v in ['voor','zij','achter','met']]+[S(n,q)] if cols==5 else [S(n,t) for t in T]
        for c,j in enumerate(L):
            s.paste(Image.open(f(j)).resize((w-6,h),Image.LANCZOS),(240+c*w,y))
            if cols!=5:d.rectangle((240+c*w,y,240+c*w+70,y+26),fill='#F6EFE2');d.text((240+c*w+6,y+2),f'{T[c]:.2f} s',font=F(19),fill='#1C1A16')
    s.save(o,quality=88);print(o,s.size)
vel('../QA/overzicht.jpg',5,['Voor','Zij','Schuin achter','Met poppetje','In beweging'],480,360)
vel('../QA/beweging.jpg',8,['Opeenvolgende beelden'],320,240)
