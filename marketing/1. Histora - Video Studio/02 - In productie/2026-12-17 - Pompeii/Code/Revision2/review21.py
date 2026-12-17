from pathlib import Path
import numpy as np,subprocess as sp,json
d=Path("Tests/Revision2")
f="Exports/Pompeii-Instagram-V2.1.mp4"
raw=sp.check_output(["ffmpeg","-v","error","-i",f,"-vf","scale=144:256,format=gray","-f","rawvideo","-"])
a=np.frombuffer(raw,np.uint8).reshape(-1,256,144)
assert len(a)==1800
delta=np.mean(abs(np.diff(a.astype(np.int16),axis=0)),axis=(1,2))
cuts=[94,150,193,249,316,345,391,440,524,581,615,679,734,789,818,887,928,968,1001,1050,1119,1182,1219,1260,1328,1386,1451,1505,1636,1668,1710]
others=delta.copy()
others[np.array(cuts)-1]=0
print("Aantal, stil, grootste wissels buiten cuts",len(a),np.sum(delta==0),np.argsort(others)[-12:]+1)
print("Grootte",np.round(np.sort(others)[-12:],1))
np.savetxt(d/'motion.csv',np.c_[np.arange(1,1800),delta],fmt="%d,%.4f")
print("laagste mediaan",np.min(np.median(a,axis=(1,2))))
def pic(name,ids,w,cols):
 expr='+'.join(f'eq(n,{i})' for i in ids)
 sp.run(['ffmpeg','-loglevel','error','-y','-i',f,'-vf',f"select='{expr}',scale={w}:-2,tile={cols}x{(len(ids)+cols-1)//cols}",'-frames:v','1','-q:v','2',str(d/name)],check=True)
pic("cuts.jpg",[k for n in cuts for k in (n-1,n)],108,8)
pic("scenes.jpg",[55,329,501,557,1081,1135,1306,1364,1439,1547,1617,1760],270,4)
pic("ash.jpg",list(range(1260,1410,6)),144,5)

