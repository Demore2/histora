import cv2 as c,numpy as np,sys
def read(n):
 a=c.imread(sys.argv[1]+'/%04d.jpg'%n)
 if a is None:return np.zeros((224,126,3),np.uint8)
 print(n,int(np.median(c.cvtColor(a[::12,::12],c.COLOR_BGR2GRAY))),end=' ')
 return c.resize(a,(126,224),interpolation=c.INTER_AREA)
ns=[15,59,132,180,233,274,340,410,440,497,551,595,643,696,742,793,835,866,901,931,954,970,998,1022,1033,1049,1059,1089,1118,1152,1176,1200,1230,1255,1278,1303,1345,1390,1423,1444,1483,1525,1565,1599,1617,1640,1667,1698]
c.imwrite('Tests/'+sys.argv[2]+'.jpg',np.vstack([np.hstack(list(map(read,ns[i:i+8]))) for i in range(0,len(ns),8)]))
