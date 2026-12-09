# Maakt werk/video.json (Phoxy-versie) uit de Piramide-zand-bron (27). Stem/zinnen/timing blijven gelijk.
import json,copy
B='G:/History App/marketing/1.videos/'
d=json.load(open(B+'2.gepost/27-toon-piramide-zand/werk/video.json',encoding='utf8'))
d['naam']='phoxy-piramide'
d['omslag']={'shot':'s02','t':1.0,'regel1':'WATER ON','regel2':'THE SAND?','camera':{'pos':[0.2,1.5,6.9],'kijk':[-0.2,1.15,0],'fov':44}}
S={s['id']:s for s in d['shots']}
POSE={'vos':True,'hoed':'doek'}
def phoxy(pos,h,actie,spiegel=False,**kw):
    c={'wie':'egyptenaar','i':0,'pos':pos,'h':h,'actie':actie,'pose':dict(POSE,**kw.pop('pose',{}))}
    if spiegel:c['spiegel']=True
    c.update(kw);return c
def cam(s,van,naar,stijl='glide'):
    s['camera']={'van':van,'naar':naar,'stijl':stijl}
def C(pos,kijk,fov=44):return {'pos':pos,'kijk':kijk,'fov':fov}
def zet(s,cast):  # vervang de egyptenaar-i0 / voeg toe
    s['cast']=cast
E_=json.load(open(B+'1.te-posten/34-phoxy-piramide/werk/aanpassing.json',encoding='utf8')) if False else None
exec(open(B+'1.te-posten/34-phoxy-piramide/werk/shots-phoxy.py',encoding='utf8').read())
json.dump(d,open(B+'1.te-posten/34-phoxy-piramide/werk/video.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print('ok')
