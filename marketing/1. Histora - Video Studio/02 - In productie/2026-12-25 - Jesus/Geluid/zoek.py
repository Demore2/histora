# zoekt CC0-effecten op OpenGameArt (field_art_type 13 = sound effect, licence 4 = CC0)
import urllib.request,urllib.parse,re
from concurrent.futures import ThreadPoolExecutor as P
def get(q):
    u='https://opengameart.org/art-search-advanced?'+urllib.parse.urlencode({'keys':q,'field_art_type_tid[]':13,'field_art_licenses_tid[]':4,'sort_by':'count','sort_order':'DESC','items_per_page':24})
    try:h=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'audio-search/1.0'}),timeout=20).read().decode('utf8','ignore')
    except Exception as e:return q,'ERR '+str(e)
    return q,list(dict.fromkeys(re.findall(r'art-preview-title"><a href="(/content/[^"]+)"',h)))[:10]
with P(2) as p:
    for r in p.map(get,['hammer','thunder','crowd cheer','stone','table','wood impact','sheep','donkey','wave splash','rolling']):print(*r)
