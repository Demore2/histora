# Wikimedia Commons, een verzoek tegelijk; toont alleen CC0 / publiek domein
import urllib.request,urllib.parse,json,time,re
Q=['gunshot','rifle shot','ricochet','rat squeak','scissors','football kick','shovel digging','cheering crowd','applause cheer','snow footsteps','splash water','laughing men']
out={}
for q in Q:
    u='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(dict(action='query',format='json',generator='search',gsrsearch='filetype:audio '+q,gsrnamespace=6,gsrlimit=20,prop='imageinfo',iiprop='url|extmetadata|size|mime'))
    try:d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'audio-search/1.0'}),timeout=25))
    except Exception as e:print('##',q,e);time.sleep(1.5);continue
    print('##',q);out[q]=[]
    for p in d.get('query',{}).get('pages',{}).values():
        i=p['imageinfo'][0];m=i['extmetadata'];l=m.get('LicenseShortName',{}).get('value','')
        if not re.search(r'cc0|public domain|pd',l,re.I):continue
        a=re.sub('<[^>]+>','',m.get('Artist',{}).get('value',''))[:30];out[q].append([p['title'],l,a,i['url'],i['descriptionurl'],i.get('duration')]);print('  ',p['title'][5:75],'|',l,'|',round(i.get('duration') or 0,1),'s')
    time.sleep(1.2)
json.dump(out,open('zoek.json','w'),indent=1)
