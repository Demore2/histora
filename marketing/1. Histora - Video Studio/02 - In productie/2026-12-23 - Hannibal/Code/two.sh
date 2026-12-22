# two.sh <name> <framesA> <framesB>: two sheets of 6 in parallel, joined
W=G:/dev-temp/claude/s/457209240257/scratchpad; bash sh.sh $1x 6 330 $2 & (sleep 20; bash sh.sh $1y 6 330 $3) & wait
python -c "
from PIL import Image
W='$W/$1';a=Image.open(W+'x.jpg');b=Image.open(W+'y.jpg');s=Image.new('RGB',(1980,1172));s.paste(a,(0,0));s.paste(b,(0,586));s.save(W+'.jpg')"
