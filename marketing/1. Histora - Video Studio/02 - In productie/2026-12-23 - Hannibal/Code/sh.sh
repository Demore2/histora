#!/bin/bash
# sh.sh <name> <cols> <width> <frames>: quick contact sheet, two browsers at once
W=G:/dev-temp/claude/s/457209240257/scratchpad; D=$W/t_$1_$RANDOM; IFS=, read -ra F <<< "$4"; n=${#F[@]}; h=$(((n+1)/2)); a=$(IFS=,; echo "${F[*]:0:h}"); b=$(IFS=,; echo "${F[*]:h}")
node render.cjs film.js $D "$a," 0 1 & [ -n "$b" ] && node render.cjs film.js $D "$b," 0 1 & wait
python - $D $W/$1.jpg $2 $3 $4 <<'P'
import sys
from PIL import Image
d,o,n,w,L=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),[int(x) for x in sys.argv[5].split(',')];h=w*16//9
s=Image.new('RGB',(w*n,h*((len(L)+n-1)//n)))
for i,f in enumerate(L):s.paste(Image.open(f'{d}/b{f:04d}.jpg').resize((w,h)),(i%n*w,i//n*h))
s.save(o,quality=88)
P
