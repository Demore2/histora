import cv2 as c,numpy as np,sys
v=sys.argv[1]
a=[c.imread(f'Tests/V5/delivery/{v}motion{i}.jpg') for i in range(6)]
if v=='IG':
 ar=np.vstack([np.hstack([i.reshape(7,192,7,108,3)[:,:,[2,3,4],:,:].reshape(1344,324,3) for i in a[k:k+3]]) for k in [0,3]])
 ar=c.resize(ar,(618,1709),interpolation=c.INTER_AREA)
else:ar=c.resize(a[-1][-576:],(567,432),interpolation=c.INTER_AREA)
c.imwrite('Tests/'+v+'cuts5.jpg',ar)
