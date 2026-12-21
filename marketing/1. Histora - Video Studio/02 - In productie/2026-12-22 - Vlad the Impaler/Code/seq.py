from grid import *
ids=list(map(int,sys.argv[1:]))
a=Image.new('RGB',(140*len(ids),249))
for j,i in enumerate(ids):a.paste(frame(i).resize((140,249)),(140*j,0))
a.save('../QA/seq.jpg',quality=90)
