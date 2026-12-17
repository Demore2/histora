from titles5 import *
from scipy.signal import correlate
import subprocess,json
cv.setNumThreads(2)
def sound(file):
 b=subprocess.check_output(['ffmpeg','-loglevel','error','-i',file,'-vn','-ar','12000','-ac','1','-f','f32le','-'])
 return np.frombuffer(b,dtype=np.float32)
def measure(name,cueset,dur,backup):
 file='Tests/V5/delivery/'+name+'.tmp.mp4'
 old=sound('Exports/V4.2-backup-final'+backup+'.mp4')
 new=sound(file)
 delta=[];similar=[]
 for t in range(0,int(dur*10),5):
  start=t*1200
  stop=min(start+6000,len(old),len(new))
  a,b=old[start:stop],new[start:stop]
  if len(a)<800 or np.std(a)<.012:continue
  delta.append(int(np.argmax(correlate(a,b))-len(a)+1))
  similar.append(float(np.dot(a,b)/(np.linalg.norm(a)*np.linalg.norm(b))))
 cap=cv.VideoCapture(file)
 assert cap.get(5)==30 and cap.get(3)==1080 and cap.get(4)==1920
 masks=[]
 for s,e,v in cueset:
  blank=np.zeros((1920,1080,3),np.uint8)
  sub(blank,math.ceil(s*30),cueset)
  masks.append(blank[1290:1550,:,0]>220)
 n=0;bad=[];dark=[];stats=[];same=[];prev=None;acc=[]
 while True:
  ok,a=cap.read()
  if not ok:break
  j=next(k for k,(b,e,_) in enumerate(cueset) if b<=n/30+1e-7<e)
  y=cv.cvtColor(a[::8,::8],cv.COLOR_BGR2GRAY)
  if prev is not None and np.mean(cv.absdiff(y,prev))<.1:same.append(n)
  prev=y
  if y.mean()<20:dark.append(n)
  stats.append([n,j,float(np.median(y)),float(y.mean())])
  hit=np.mean(a[1290:1550,:,1][masks[j]]>184)
  acc.append(hit)
  if hit<.965:bad.append(n)
  n+=1
 cap.release()
 st=np.array(stats)
 indoor=(st[:,1]>=24)&(st[:,1]<=33)
 report=dict(frames=n,seconds=n/30,black=dark,sub_errors=bad,min_text=float(min(acc)),median_in=float(np.median(st[indoor,2])),median_out=float(np.median(st[~indoor,2])),near_duplicates=same,max_shift_samples_12k=max(map(abs,delta)),median_voice_correlation=float(np.median(similar)),min_voice_correlation=float(min(similar)))
 np.savetxt('Tests/V5/delivery/'+name+'-frames.csv',st,delimiter=',',header='frame,cue,median,mean',fmt='%.2f')
 json.dump(report,open('Tests/V5/delivery/'+name+'-check.json','w'),indent=2)
 print(name,report,flush=True)
 assert not dark and not bad and n==round(dur*30) and max(map(abs,delta))<=1
measure('ig',ig,56.8,'')
measure('yt',yt,57.2,'-yt-tiktok')

