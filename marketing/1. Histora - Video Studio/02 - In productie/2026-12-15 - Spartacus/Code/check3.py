from PIL import Image
import subprocess as sp
cuts=[1.6,4.6,7.18,13.8,16,18.07,19.06,21.58,24,25.46,26.55,28.88,31,32.65,33.52,35.1,36.43,38,40.7,42.65,46.15,48.38]
for v in ['IG','YT-TikTok']:
 a=Image.new('RGB',(1008,11*128))
 p=sp.Popen(['ffmpeg','-loglevel','error','-i','Exports/Spartacus-'+v+'-V3.mp4','-vf','scale=72:128','-pix_fmt','rgb24','-f','rawvideo','-'],stdout=sp.PIPE)
 i=0
 while True:
  b=p.stdout.read(72*128*3)
  if not b:break
  for j,t in enumerate(cuts):
   k=i-round(t*30)
   if k in [-9,-5,-1,0,1,5,9]:
    a.paste(Image.frombytes('RGB',(72,128),b),((j//11*7+[-9,-5,-1,0,1,5,9].index(k))*72,j%11*128))
  i+=1
 p.wait()
 a.save('Tests/transitions3-'+v+'.png')

