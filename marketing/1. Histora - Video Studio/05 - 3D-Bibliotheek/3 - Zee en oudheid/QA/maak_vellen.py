# maak_vellen.py <kladmap>: controlevel per onderdeel en het overzichtsvel uit de gerenderde beelden (stand, water, film)
import sys,os,glob
from PIL import Image,ImageDraw,ImageFont
S=sys.argv[1];Q=os.path.dirname(os.path.abspath(__file__))
D=[('oorlogsschip','Oorlogsschip WO2',0,150,60),('onderzeeer','Onderzeeër',150,420,208),('torpedo','Torpedo',420,555,506),('landingsboot','Landingsboot',555,714,681),('stoomschip','Stoomschip rond 1912',714,879,780),('sloep','Houten sloep',879,1041,945),('zeilschip','Zeilschip rond 1800',1041,1251,1110),('galei','Romeinse galei',1251,1416,1367),('katapult','Katapult',1416,1596,1488),('belegeringstoren','Belegeringstoren',1596,1800,1765),('stormram','Stormram',1800,1980,1922),('strijdwagen','Strijdwagen',1980,2130,2100)]
ft=lambda n:ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',n)
def tegel(f,w,t=None):
    i=Image.open(f).convert('RGB').resize((w,w*9//16),Image.LANCZOS)
    if t:
        d=ImageDraw.Draw(i);n=max(16,w//24);b=d.textbbox((0,0),t,font=ft(n));d.rectangle((0,0,b[2]+n,b[3]+n//2),fill=(24,22,34));d.text((n//2,n//5),t,font=ft(n),fill='white')
    return i
def vel(T,k,uit):
    w,h=T[0].size;o=Image.new('RGB',(w*k,h*((len(T)+k-1)//k)),(24,22,34))
    for n,i in enumerate(T):o.paste(i,(n%k*w,n//k*h))
    o.save(uit,quality=90)
for n,naam,a,b,m in D:
    st=sorted(glob.glob(f'{S}/{n}_stand/b*'));wa=sorted(glob.glob(f'{S}/{n}_water/b*'))
    T=[tegel(st[i],640,t) for i,t in ((0,'voor'),(1,'zij'),(2,'schuin achter'),(3,'met poppetje'))]
    if wa:T+=[tegel(f,640,'in water' if i==0 else None) for i,f in enumerate(wa)]
    L=[a+round((b-a-1)*(i+.5)/12) for i in range(12)]
    T+=[tegel(f'{S}/../film/b{i:04d}.jpg',640,f'beweging {(i-a)/30:.1f} s') for i in L]
    vel(T,4,f'{Q}/{n}.jpg')
vel([tegel(f'{S}/../film/b{m:04d}.jpg',960,naam) for n,naam,a,b,m in D],3,f'{Q}/overzicht.jpg')
