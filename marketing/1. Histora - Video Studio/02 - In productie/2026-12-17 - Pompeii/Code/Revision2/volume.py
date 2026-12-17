# Render a library of lit participating-media cells from 3D density fields.
import numpy as np
from scipy.ndimage import map_coordinates, gaussian_filter
rng=np.random.default_rng(1284)
s=128
z,y,x=np.mgrid[-1:1:88j,-1:1:128j,-1:1:128j].astype(np.float32)
def f(q):
 a=rng.standard_normal((q,q,q),dtype=np.float32)
 return map_coordinates(a,[(u+1)*(.5*q) for u in [z,y,x]],order=1,mode='wrap')
with open('mist.bin','wb') as out:
 for j in range(8):
  field=sum(f(5*2**k)*.58**k for k in range(5))
  r=np.sqrt(x*x+y*y+z*z)
  rho=np.clip((.695-r+.135*field)*3.25,0,1)*np.clip((.98-r)*9,0,1)
  rho=gaussian_filter(rho,.65)
  # Optical thickness along two off-axis paths to backlight and ground.
  sun=np.cumsum(rho,axis=1)*.063+np.cumsum(rho,axis=2)*.021
  fire=np.cumsum(rho[:,::-1],axis=1)[:,::-1]*.08
  transmission=np.exp(-np.cumsum(rho,axis=0)*.145)
  weight=transmission*(np.exp(.145*rho)-1)
  alpha=weight.sum(axis=0)
  shade=(weight*np.exp(-sun)).sum(axis=0)/(alpha+.00001)
  heat=(weight*np.exp(-fire)).sum(axis=0)/(alpha+.00001)
  np.uint8(255*np.clip(np.stack([shade,heat,alpha,alpha],-1)[::-1],0,1)).tofile(out)

