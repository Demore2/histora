import urllib.request,urllib.parse,re,time
def get(u):
    try:return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'audio-search/1.0'}),timeout=12).read().decode('utf8','ignore')
    except Exception as e:return 'ERR '+str(e)
h=get('https://kenney.nl/assets/impact-sounds');print('kenney',h[:60].strip() if h.startswith('ERR') else (re.findall(r'https?://[^"\']+\.zip',h)[:3],re.findall(r'Creative Commons CC0',h)[:1]))
# field_art_type 13 = sound effect, licence 4 = CC0
for q in ['gunshot','bullet ricochet','rat','scissors','crowd cheer','snow','dig','kick']:
    h=get('https://opengameart.org/art-search-advanced?'+urllib.parse.urlencode({'keys':q,'field_art_type_tid[]':13,'field_art_licenses_tid[]':4,'sort_by':'count','sort_order':'DESC','items_per_page':24}))
    print('##',q,h[:80] if h.startswith('ERR') else list(dict.fromkeys(re.findall(r'art-preview-title"><a href="(/content/[^"]+)"',h)))[:9]);time.sleep(1)
