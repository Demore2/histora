from PIL import Image
from pathlib import Path
import sys
ids=list(map(int,sys.argv[1:]))
a=Image.new('RGB',(180*min(6,len(ids)),320*((len(ids)+5)//6)))
for j,i in enumerate(ids):
 p=Path('../QA/v11')
 im=Image.open(p/f'b{i:04}.jpg').convert('RGB')
 if (p/'cards.json').exists() and i<1665:
  import json
  n=max(j for j,c in enumerate(json.loads((p/'cards.json').read_text(encoding='utf8'))) if i>=c[0]*30)
  hs=list(p.glob(f'hud{n}-*.png'))
  if hs:
   h=Image.open(max(hs,key=lambda x:int(x.stem.split('-')[1]))).convert('RGBA');im.paste(h,mask=h.getchannel('A'))
 a.paste(im.resize((180,320)),(180*(j%6),320*(j//6)))
a.save('../QA/check11.jpg',quality=94)
