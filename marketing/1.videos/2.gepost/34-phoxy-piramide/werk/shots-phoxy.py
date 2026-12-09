# s01 hook: Phoxy groot, kijkt in de camera, giet water voor de slede; bouwers trekken achter hem
s=S['s01']
cam(s,C([-0.1,1.5,6.6],[-0.1,1.35,0]),C([-0.2,1.5,5.8],[-0.2,1.35,0]))
w=s['cast'][1:]
for c in w: c['pos']=[c['pos'][0]-0.9,c['pos'][1]]
s['cast']=[phoxy([-0.35,0.7],3.1,'giet')]+w
s['props'][3]['pos']=[0.55,0.0,0.9]

# s02 laag en dichtbij: hij giet, kijkt naar het zand
s=S['s02']
cam(s,C([0.3,0.7,4.8],[-0.2,0.6,0]),C([0.2,0.7,4.4],[-0.2,0.6,0]))
s['cast']=[phoxy([-0.5,0.5],2.5,'giet',pose={'kijk':[0.6,1.0]})]
s['props'][0]['pos']=[0.35,0.0,0.6]
# s07 wijst op de muurschildering (zijn eigen werk)
s=S['s07']
s['cast']=[phoxy([-0.3,0.4],2.4,'wijs',pose={'kijk':[0.9,0.1],'armR':[225,-320]})]
# s14 droog zand: hij trekt mee aan het touw
s=S['s14']
s['cast'][0]=phoxy([-0.85,0.2],2.5,{'naam':'trek','zweet':True,'snel':1.4},pose={'kijk':[-0.8,0.2],'ruim':True})
cam(s,C([-0.2,1.5,6.4],[-0.2,1.2,0]),C([-0.05,1.5,6.1],[-0.2,1.2,0]))  # ruimer: beide oren volledig in beeld
# s23 de slede glijdt: hij juicht langs de kant
s=S['s23']
s['cast'].append(phoxy([1.85,1.0],2.5,'juich'))
cam(s,C([0.55,1.35,10.4],[0.55,1.0,0]),C([0.6,1.35,9.9],[0.6,1.0,0]))
for p_ in s['props']:
    if p_['type'] in('slede','beeld'): p_['pos']['van'][0]-=1.2; p_['pos']['naar'][0]-=0.2  # slede begint verder van Phoxy
# s20/s21: geen 'trek' (kreun/zang-achtig geluid) bij het duwen; zacht schuren (sneeuw = gritty scrape)
S['s20']['sfx']=[{'naam':'sneeuw','vol':0.3,'t':0.1},{'naam':'zand','vol':0.4,'t':0.8},{'naam':'sneeuw','vol':0.3,'woord':'z9.11'}]
# s29 te weinig water: voorzichtig druppelen, gespiegeld, andere kant
s=S['s29']
cam(s,C([0.7,1.2,5.6],[0.2,0.9,0]),C([0.45,1.2,5.2],[0.2,0.9,0]))
s['cast']=[phoxy([0.55,0.5],2.5,{'naam':'giet','per':26},spiegel=True,pose={'kijk':[-0.6,0.8]})]
s['props'][0]['pos']=[-0.15,0.0,0.6]
# s31 te veel water: modder, hij schrikt
s=S['s31']
# Phoxy giet te veel (schrikt van de plas), bouwer staat bezorgd en kijkt toe
s['cast']=[dict(s['cast'][0],pos=[-1.0,0.2],actie='bezorgd'),phoxy([0.6,0.4],2.4,{'naam':'giet','per':12},spiegel=True,pose={'mond':'oh','ogen':1.3,'brauw':1,'zweet':True,'kijk':[-0.6,0.6]})]
for p_ in s['props']:
    if p_['type']=='plons': p_['pos']=[-0.1,0,0.6]
# s34 meten: engineering met een meetlint
s=S['s34']
s['cast']=[phoxy([-0.8,0.5],2.5,'giet',pose={'brauw':-0.6,'kijk':[0.8,0.2]})]
s['props']=[{'type':'doos','pos':[0.1,0.0,0.45],'schaal':[1.7,0.02,0.9],'kleur':'#C59C62','h':0},{'type':'plons','pos':[0.05,0.0,0.7],'h':0.7,'anim':'puls'}]
# s36 experts ruziën over de hellingen: hij kijkt bezorgd
s=S['s36']
s['cast'][1]=phoxy([0.7,0.3],2.3,'bezorgd',spiegel=True)
# s37 ritueel: handen samen, glinstering
s=S['s37']
s['cast']=[phoxy([-0.1,0.4],2.5,'bidt',pose={'mond':'lach','ogen':0.95})]
s['props']=[p for p in s['props'] if p['type']!='plons']+[{'type':'ster','pos':[-0.9,1.5,0.4],'h':0.3,'anim':'fonkel','herhaal':3}]
# s41 "geen magie": toverzwaai
s=S['s41']
s['cast']=[phoxy([-0.2,0.4],2.4,'zwaaiBreed')]
# s42 natuurkunde: trots naast de onderzoeker
s=S['s42']
s['cast'][1]=phoxy([-0.8,0.4],2.3,'toon')
s['props']=[p for p in s['props'] if p['type']!='plons']
# s43 genius of trial and error: schouders ophalen
s=S['s43']
s['cast']=[phoxy([0.0,0.4],2.4,'schouders')]
# s44 einde: rustig thee/water drinken in de avondzon
s=S['s44']
s['cast']=[phoxy([0.0,0.4],2.4,'thee',pose={'propN':0,'armR':[60,-240]})]
# s45 terugslag op s01: zelfde compositie, camera trekt terug
s=S['s45']
cam(s,C([-0.2,1.5,5.8],[-0.2,1.35,0]),C([-0.1,1.5,6.6],[-0.1,1.35,0]))
w=s['cast'][1:]
for c in w: c['pos']=[c['pos'][0]-0.9,c['pos'][1]]
s['cast']=[phoxy([-0.35,0.7],3.1,'giet')]+w
s['props'][3]['pos']=[0.55,0.0,0.9]
