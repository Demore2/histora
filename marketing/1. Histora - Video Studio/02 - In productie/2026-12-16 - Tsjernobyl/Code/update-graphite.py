from titles5 import *
from math import sin,cos,exp,pi
from concurrent.futures import ThreadPoolExecutor
from scipy.ndimage import gaussian_filter1d
cv.setNumThreads(1)
src='Frames-V5-display'
out='Frames-V5-ready'
os.makedirs(out,exist_ok=True)
Y,X=np.mgrid[0:320,0:180].astype(np.float32)*6
def spot(x,y,w,h):
 return np.exp(-((X-x)/w)**2-((Y-y)/h)**2)
def fx(a,n,j):
 t=n/30
 indoor=24<=j<=33
 glow=np.zeros((*X.shape,3),np.float32)
 def light(x,y,w,h,c):
  glow[:]+=spot(x,y,w,h)[:,:,None]*np.float32(c)
 if indoor:
  light(517,130,418,279,(18,28,40))
  light(507,1640,218,600,(5,10,14))
  if j<=29:
   k=.5+.5*cos((t-37.1)*9)
   light(102,499,517,697,(0,9*k,67*k))
   light(152,1650,320,480,(0,4*k,31*k))
 elif j in (3,4,20,21,22,23):
  x=512+150*sin(t*3);y={3:1354,4:921,20:219,21:672,22:986,23:199}[j]
  k=.86+.09*sin(t*19)+.05*sin(t*37)
  light(x,y,685,560,(2,24*k,74*k))
  light(x,y,427,320,(1,14*k,37*k))
  light(926,20,657,724,(30,19,7))
 elif j in (10,11):
  light(96,312,625,763,(39,28,13))
  light(866,1400,700,780,(1,16,34))
  if j==11:
   q=max(0,1-abs(t-19.39)*6)
   light(464,779,256,240,(133*q,106*q,60*q))
 else:
  x=886-51*sin(t*.71);y=410+112*sin(t*.86)
  if j in (5,34,37,38):x=1066
  if j>=40:x=986-9*(t-53.8);y=536
  light(x,y,452,557,(8,35,59))
  light(x,1690,277,737,(2,10,19))
  light(24,92,799,887,(19,10,1))
  if j in [1,6,12,17,39,40,41,42]:
   light(x,y,116,112,(21,46,74))
   light(x,y,39,39,(63,64,69))
  if j==7:
   k=exp(-3.9*(t-12.95))
   light(531,1043,1090,1180,(47*k,114*k,179*k))
   light(520,1150,415,428,(110*k,117*k,127*k))
 if j in [3,4,7,11,20,21,22,23]:
  count=58 if j in (7,22) else 21
  for i in range(count):
   q=(t*(.68+.21*cos(i))+i*.618)%1
   x0,y0=544,1020
   if j==11:
    q=(t-19.36-i*.004)*2.8
    if not 0<q<1:continue
    x0,y0=460,740
   elif j==7:
    q=(t-12.95-i*.002)*.98
    if not 0<q<1:continue
   else:y0={3:1490,4:1310,20:370,21:920,22:1250,23:348}[j]
   x=int(x0+sin(i*41)*(171+q*581)+92*q)
   y=int(y0-q*(449+294*cos(i*33))+71*sin(i*8))
   if j==11:y+=int(680*q*q)
   lum=.58+.42*sin(q*pi)
   if q<.06 or q>.94:continue
   cv.line(a,(x,y),(x+int(9*sin(i*41)),y-6-i%14),(int(112*lum),int(208*lum),int(255*lum)),1+i%3,cv.LINE_AA)
   cv.circle(glow,(x//6,y//6),2,(6*lum,22*lum,67*lum),-1)
 glow=cv.GaussianBlur(glow,(5,5),1.2)
 return cv.add(a,cv.resize(glow,(1080,1920)).astype(np.uint8))
def phase(n):
 return next(k for k,(b,e,_) in enumerate(yt) if b<=n/30+1e-7<e)
def scan(n):
 a=cv.imread(f'{src}/{n:04}.jpg',cv.IMREAD_REDUCED_COLOR_8)
 return np.median(cv.cvtColor(a,cv.COLOR_BGR2GRAY))
def render(n):
 a=cv.imread(f'{src}/{n:04}.jpg')
 j=phase(n)
 med=base[n]
 target=87 if 24<=j<=33 else 124
 if j in (4,22,11):target=117
 if j in (14,15,16):target=121
 if j==33:target=87
 if 30<=j<=32:target=94
 if 25<=j<=27:target=83
 aim=np.clip(target-9,med-24,med+55)
 lut=np.arange(256)
 table=np.stack([np.interp(lut,[0,20,med,205,255],[low,blk,aim+offset,hi,252]) for low,blk,offset,hi in [(11,26,6,210),(4,16,-2,205),(6,21,-4,210)]],axis=1).astype('uint8')
 a=cv.LUT(a,table.reshape(256,1,3))
 a=cv.addWeighted(a,1.18,cv.cvtColor(cv.cvtColor(a,cv.COLOR_BGR2GRAY),cv.COLOR_GRAY2BGR),-.18,0)
 a=fx(a,n,j)
 if n>=1614:
  b=a.copy();sub(b,n,yt);cv.imwrite(f'{out}/yt{n:04}.jpg',b,[1,97])
 if n<1704:
  sub(a,n,ig);cv.imwrite(f'{out}/{n:04}.jpg',a,[1,97])
 if n%100==0:print(n,flush=True)
if __name__=='__main__':
 with ThreadPoolExecutor(5) as pool:
  base=np.array(list(pool.map(scan,range(1716))))
  for i in range(43):
   idx=[k for k in range(1716) if phase(k)==i]
   base[idx]=gaussian_filter1d(base[idx],5)
  list(pool.map(render,range(941,1068)))


