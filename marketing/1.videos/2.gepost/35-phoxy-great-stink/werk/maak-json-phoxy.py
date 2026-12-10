# Maakt werk/video.json (Phoxy-versie) uit de Great-Stink-bron (29). Stem/zinnen/timing blijven gelijk (stem/ is gekopieerd, 0 credits).
import json
B='G:/History App/marketing/1.videos/2.gepost/'
d=json.load(open(B+'29-toon-great-stink/werk/video.json',encoding='utf8'))
d['naam']='phoxy-great-stink'
d['omslag']={'shot':'s11','t':1.2,'regel1':'CURTAINS VS','regel2':'THE STINK'}
S={s['id']:s for s in d['shots']}
def P(sid,idx,actie=None,**pose):
    c=S[sid]['cast'][idx]
    c['pose']=dict(c.get('pose',{}),vos=True,**pose)
    if actie is not None: c['actie']=actie
S['s01']['cast'][0]['pose']={'vos':True}
P('s01',0); P('s02',0,'walg'); P('s03',0); P('s05',0,'walg')
P('s09',0,'bezorgd'); P('s10',0,'walg')
P('s11',0); P('s12',1)                      # giet
P('s13',0,{'naam':'toon','per':14,'amp':20})  # hangt ze trots op
P('s14',0,'facepalm')                          # het werkte niet
P('s20',1); P('s21',1)
P('s27',0,'schouders')                         # het grappige deel
P('s28',1)
P('s29',0)
P('s30',1)
P('s33',1,'juich')
P('s34',0,'zwaai')
P('s35',0)
P('s36',0,'facepalm')
P('s37',0)
P('s38',0)

# --- feedback eigenaar 10 dec ---
# 1) binnen: geen stankslierten maar horizontale wolken bovenin de kamer die langzaam van links naar rechts drijven
for sid in ('s14','s22','s23','s28'):
    pr=[x for x in S[sid]['props'] if x['type']!='stank']
    pr.append({'type':'stankwolk','pos':[-1.5,3.0,-1.6],'h':1.2,'anim':'drijf','sterkte':0.016})
    pr.append({'type':'stankwolk','pos':[-2.4,2.3,-2.4],'h':1.0,'anim':'drijf','sterkte':0.011})
    S[sid]['props']=pr
# 2) s32: Theems met Parlement, brug, kade, lantaarns, boten
s=S['s32']
s['props']=[x for x in s['props'] if x['type']!='parlement']+[
 {'type':'parlement','pos':[0,0,-30],'h':5.0},
 {'type':'brug','pos':[-7.5,0,-26],'h':2.6},
 {'type':'schip','pos':[3.2,0,-20],'h':1.2},
 {'type':'roeiboot','pos':[-1.5,-0.05,-11],'h':0.5},
 {'type':'kade','pos':[0,0,-1.7],'h':0.75},
 {'type':'lantaarn','pos':[-1.7,0,-1.9],'h':1.9},
 {'type':'lantaarn','pos':[1.7,0,-1.9],'h':1.9}]
json.dump(d,open(B+'35-phoxy-great-stink/werk/video.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print('ok')
