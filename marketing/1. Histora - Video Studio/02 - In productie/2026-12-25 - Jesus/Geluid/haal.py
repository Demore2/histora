# downloadt CC0-bestanden van OpenGameArt; licentie wordt per pagina gecontroleerd
import urllib.request,urllib.parse,re,json,os
from concurrent.futures import ThreadPoolExecutor as P
UA={'User-Agent':'audio-search/1.0'};os.makedirs('bron',exist_ok=True)
op=lambda u:urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60)
def f(c):
    u='https://opengameart.org/content/'+c;out=[];man=[]
    try:h=op(u).read().decode('utf8','ignore')
    except Exception as e:return [c+' '+str(e)],[]
    lic=[a or b for a,b in re.findall(r"license-name'>([^<]+)|license-name\">([^<]+)",h)];aut=re.search(r'field-name-author-submitter.*?<a href="/users/[^"]+"[^>]*>([^<]+)',h,re.S)
    fs=list(dict.fromkeys(re.findall(r'href="(https://opengameart.org/sites/default/files/[^"]+\.(?:wav|ogg|mp3|flac|zip|7z))"',h)));out.append(f'## {c} {lic} {aut and aut.group(1)} {[x.split("/")[-1] for x in fs][:12]}')
    if 'CC0' not in lic:return out,[]
    for x in fs[:4]:
        n='bron/'+c+'__'+re.sub(r'[^\w.\-]','_',urllib.parse.unquote(x.split('/')[-1]))
        try:
            r=op(x)
            if int(r.headers.get('Content-Length') or 0)>40e6:out.append('  te groot '+n);continue
            open(n,'wb').write(r.read());man.append([n,'CC0',aut and aut.group(1),u])
        except Exception as e:out.append(f'  {n} {e}')
    return out,man
with P(3) as p:R=list(p.map(f,['68-workshop-sounds','35-wooden-crackshitsdestructions','stone-door','rain-long-thunder','sheep-baa','75-cc0-breaking-falling-hit-sfx','battle-at-sea','100-cc0-metal-and-wood-sfx']))
for o,_ in R:print(*o,sep='\n')
json.dump(sum((m for _,m in R),[]),open('bron/manifest.json','w'),indent=1)
