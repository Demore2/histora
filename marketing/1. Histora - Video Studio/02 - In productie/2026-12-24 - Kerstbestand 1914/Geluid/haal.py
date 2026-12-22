# downloadt CC0-bestanden van OpenGameArt; licentie wordt per pagina gecontroleerd
import urllib.request,urllib.parse,re,time,json,os
UA={'User-Agent':'audio-search/1.0'};os.makedirs('bron',exist_ok=True)
def get(u):return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=20).read()
man=[]
for c in ['gunshots','gunshot-sounds','gunshot-sound-effect','squeaky-rat','various-scissors','4-dry-snow-steps','shovel-sound','202-more-sound-effects']:
    u='https://opengameart.org/content/'+c
    try:h=get(u).decode('utf8','ignore')
    except Exception as e:print(c,e);continue
    lic=re.findall(r"license-name'>([^<]+)|license-name\">([^<]+)",h);aut=re.search(r'field-name-author-submitter.*?<a href="/users/[^"]+"[^>]*>([^<]+)',h,re.S);fs=re.findall(r'href="(https://opengameart.org/sites/default/files/[^"]+\.(?:wav|ogg|mp3|flac|zip))"[^>]*>([^<]+)</a>(?:.*?filesize[^>]*>([^<]+))?',h)
    lic=[a or b for a,b in lic];print('##',c,lic,aut and aut.group(1),[f[0].split('/')[-1] for f in fs][:14])
    if 'CC0' not in lic:continue
    for f in fs[:6]:
        n='bron/'+c+'__'+re.sub(r'[^\w.\-]','_',urllib.parse.unquote(f[0].split('/')[-1]))
        try:
            r=urllib.request.urlopen(urllib.request.Request(f[0],headers=UA),timeout=20)
            if int(r.headers.get('Content-Length') or 0)>25e6:print('  te groot',n);continue
            open(n,'wb').write(r.read());man.append([n,'CC0',aut and aut.group(1),u])
        except Exception as e:print('  ',n,e)
        time.sleep(.4)
json.dump(man,open('bron/manifest.json','w'),indent=1)
