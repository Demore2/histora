from pathlib import Path
import json,re
def edit(f,fn):
 p=Path(f);p.write_text(fn(p.read_text(encoding='utf8')),encoding='utf8')
cards=[]
for l in Path('../DOSSIER.md').read_text(encoding='utf8').splitlines():
 if not re.match(r'^\| (?:\*\*)?\d',l):continue
 t,k,v,p,a=[x.strip() for x in l.split('|')[1:6]]
 cards.append([float(t.strip('*').split('-')[0].replace(',','.')),k,v,p,a])
lines=["What if you were|the real *Dracula?","your father goes home|*without you","your father is *murdered","they bury him *alive","you take the throne,|then *lose it","you come *back for it","you ask them to *dinner","it’s a *trap","he comes with|a huge *army","you hit his camp|in the *dark","you *miss him","then his army *stops","even the sultan|is *shocked","your own ally|locks you *up","you’re killed. your head|goes to the *sultan","a writer borrows|your *name","Comment *HISTORY|and I’ll send you his full story"]
for c,a in zip(cards,lines):c[4]=a
cards[16][3]=''
cards[13][1:4]=['taken prisoner','1462','Hungary']
cards[9][1]='16–17 June'
cards[1][3]='Ottoman court, c. 1442'
cards[4][2]='~2 months'
cards[6][3]=cards[7][3]='later tradition'
cards[12][2]='~20,000 stakes'
edit('hud21.cjs',lambda s:s[:s.index('const cards')]+ 'const cards='+json.dumps(cards)+'\n'+s[s.index('const dir'):].replace("n?Math.max","n&&n!==16?Math.max").replace('n?3*(count+1):0','n&&n!==16?3*(count+1):0').replace('n===7','n===16').replace("e('sub').innerHTML","e('sub').style.fontSize=n===16?'59px':'64px';e('sub').innerHTML"))
edit('mix21.py',lambda s:(s[:s.index('for a in')]+"""
for a in [4.1,10.3,14.4,16.9,22.94,29.9,40.12]:add(a,.42,.066,[75,290],'hit')
for a in [2.5,24.5,28.5,29.7,31,43.5]:
 for n in range(2):
  for dt in [0,.088,.236,.318]:add(a+.61*n+dt,.123,.023,[89,254],'hit')
for a in [1,15,16.5,35.8,47,51.5]:add(a,.8,.009,[240,850])
for a in [4.15,23,40.18]:add(a,.26,.009,[1100,3000],'steel')
fx=fx[:len(song)]
"""+s[s.index('for key,track'):]).replace('.002*noise(len(song)+sr,[170,450])','np.zeros(len(song)+sr)').replace('../../../remotion','../../../../remotion').replace("'QA/","'../QA/"))
edit('mehmed.js',lambda s:s.replace('0x36232a','0x211d25').replace('-.969,.472,.5,.318','-.802,.56,.47,.245').replace('.234,.535','.206,.409'))
edit('rev21.cjs',lambda s:s.replace('rev21.js','dracula.js').replace('8000','60000'))
