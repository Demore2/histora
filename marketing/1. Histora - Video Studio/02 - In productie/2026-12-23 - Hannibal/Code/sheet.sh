#!/bin/bash
# sheet.sh <outfile.jpg> <cols> <frames,comma,separated>
rm_dir=../QA/v1/s_$(date +%s); node render.cjs film.js $rm_dir "$3" 0 1 "$4"
python - "$rm_dir" "$1" "$2" <<'P'
import sys,glob
from PIL import Image
fs=sorted(glob.glob(sys.argv[1]+'/*.jpg'));n=int(sys.argv[3]);w,h=300,533
s=Image.new('RGB',(w*n,h*((len(fs)+n-1)//n)))
for i,f in enumerate(fs):s.paste(Image.open(f).resize((w,h)),(i%n*w,i//n*h))
s.save(sys.argv[2],quality=88)
P
