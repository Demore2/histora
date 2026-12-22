# python overzicht.py <map met <naam>-held.jpg> <demo.mp4>: maakt QA/overzicht.jpg en QA/beweging.jpg
import sys,subprocess,io,os
from PIL import Image,ImageDraw,ImageFont
M,D=sys.argv[1:3];Q=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','QA')
f=lambda n,b=1:ImageFont.truetype('C:/Windows/Fonts/'+('arialbd' if b else 'arial')+'.ttf',n)
L=[('romeinsHuis','1. Romeins huis'),('vakwerkhuis','2. Vakwerkhuis'),('stadshuis1900','3. Stadshuis rond 1900'),('huisJaren40','4. Huis jaren 40'),
('romeinsHuisRuine','5. Ruïne van 1'),('vakwerkhuisRuine','5. Ruïne van 2'),('stadshuis1900Ruine','5. Ruïne van 3'),('huisJaren40Ruine','5. Ruïne van 4'),
('kasteel','6. Kasteel'),('bunker','7. Bunker'),('fabriek','8. Fabriek'),('auto','9. Auto jaren 20-30'),
('stoomtrein','10. Stoomtrein met wagon'),('paardEnWagen','11. Paard en wagen'),('koets','12. Koets'),('joert','12. Joert')]
W,H,B=800,667,92
s=Image.new('RGB',(W*4,130+(H+B)*4),'#f4ecdc');d=ImageDraw.Draw(s)
d.text((30,34),'Histora 3D-bibliotheek, pakket 2: gebouwen en vervoer',font=f(56),fill='#1c1a16')
d.text((W*4-30,56),'De pop is 3,74 hoog en staat er als maat bij',font=f(34,0),fill='#1c1a16',anchor='ra')
for i,(n,t) in enumerate(L):
    x,y=i%4*W,130+i//4*(H+B);s.paste(Image.open(f'{M}/{n}-held.jpg').convert('RGB').resize((W-8,H),Image.LANCZOS),(x+4,y))
    d.text((x+22,y+H+8),t,font=f(38),fill='#1c1a16');d.text((x+22,y+H+52),n+'()',font=f(26,0),fill='#6b5a3c')
s.save(Q+'/overzicht.jpg',quality=88)
R=[('Ophaalbrug en valhek',[2,30,50,68,95,150]),('Voordeur',[166,180,190,198,206,216]),('Bunker: wapen draait',[572,590,608,626,644,658]),('Fabriek: poort, rook, licht',[662,680,700,730,745,778]),('Auto: rijden, sturen, portier',[785,815,845,868,885,908]),
('Trein: stangen',[1012,1015,1018,1021,1024,1027]),('Paard en wagen: stap',[1110,1115,1120,1125,1130,1135]),('Koets: rijden, portier',[1205,1235,1260,1280,1295,1316]),('Joert: deur',[1321,1335,1346,1356,1370,1390])]
N=sorted({n for _,r in R for n in r});e='+'.join(f'eq(n\\,{n})' for n in N)
b=subprocess.run(['ffmpeg','-loglevel','error','-i',D,'-vf',f"select='{e}',scale=560:315",'-fps_mode','passthrough','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE,check=True).stdout
z=560*315*3;P={n:Image.frombytes('RGB',(560,315),b[i*z:i*z+z]) for i,n in enumerate(N)}
s=Image.new('RGB',(560*6,370*len(R)),'#f4ecdc');d=ImageDraw.Draw(s)
for j,(t,r) in enumerate(R):
    d.text((16,j*370+8),t,font=f(34),fill='#1c1a16')
    for i,n in enumerate(r):s.paste(P[n],(i*560,j*370+55))
s.save(Q+'/beweging.jpg',quality=86)
