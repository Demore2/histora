from PIL import Image
from pathlib import Path
import json,sys
D=Path('../QA/v21')
cards=json.loads((D/'cards.json').read_text())
def frame(i):
 a=Image.open(D/f'b{i:04}.jpg').convert('RGB')
 if i==1665:return a
 n=max(j for j,c in enumerate(cards) if c[0]*30<=i)
 f=0 if n in [0,16] else min(i-round(cards[n][0]*30),3*(1+len(cards[n][-1].replace('|',' ').split())))
 h=Image.open(D/f'hud{n}-{f}.png').convert('RGBA')
 a.paste(h,mask=h.getchannel('A'));return a
if __name__=='__main__':
 a=Image.new('RGB',(960,1136))
 for j,i in enumerate([0,58,102,160,230,316,407,459,556,647,704,754,826,885,945,1041,1140,1255,1350,1490,1580,1665]):a.paste(frame(i).resize((160,284)),(160*(j%6),284*(j//6)))
 a.save('../QA/grid.jpg',quality=92)
