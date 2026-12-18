import bpy,numpy as np,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
obj=bpy.context.object
m=obj.modifiers.new('Atlantic','OCEAN')
m.resolution=m.viewport_resolution=12
m.spatial_size=38
m.wind_velocity=8
m.wave_scale=1
m.choppiness=0
m.wave_scale_min=.14
out=[]
for i in range(250):
 m.time=5+i/30
 dg=bpy.context.evaluated_depsgraph_get()
 mesh=obj.evaluated_get(dg).data
 a=np.empty(3*len(mesh.vertices),np.float32)
 mesh.vertices.foreach_get("co",a)
 z=a.reshape(145,145,3)[:-1,:-1,2]
 out.append(z.copy())
a=np.stack(out)
print(a.std(),a.max(),np.diff(a,axis=0).std())
(a*.072/a.std()).astype('<f4').tofile('swell.bin')

import math,random,json,os
from math import sin,cos,pi,exp,sqrt
from mathutils import noise,Vector
random.seed(825);noise.seed_set(825)
bpy.data.objects.remove(obj,do_unlink=True)
result={}
def model(name,vertices,faces,colors):
    me=bpy.data.meshes.new(name);me.from_pydata([(x,-z,y) for x,y,z in vertices],[],faces);me.update()
    mo=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(mo)
    palette={}
    for col in set(colors):
        mat=bpy.data.materials.new(name+str(col));mat.diffuse_color=tuple((((col>>i)&255)/255)**2.2 for i in [16,8,0])+(1,)
        palette[col]=len(me.materials);me.materials.append(mat)
    for f,col in zip(me.polygons,colors): f.material_index=palette[col]
    me.calc_loop_triangles()
    result[name]=[[[round(k,4) for k in (v.co.x,v.co.z,-v.co.y)] for v in me.vertices],[[*tri.vertices,colors[tri.polygon_index]] for tri in me.loop_triangles]]
def rough(x,z):return noise.fractal(Vector((x,z,2.4)),.85,2.1,5)
for dark in [False,True]:
    vs=[];fs=[];cs=[];nx=138;nz=73
    for j in range(nz):
        q=j/(nz-1)
        for i in range(nx):
            x=(i/(nx-1)-.5)*39
            w=x+random.uniform(-.082,.082);z=2.3-19*q+random.uniform(-.06,.06)
            h=rough(w*.43,z*.43);e=rough(w*.128,z*.116)
            if not dark:
                d= -z-.9*sin(x*.53)-.55*sin(x*1.22)+h*.65
                height=min(1,max(0,d*.39))*(1.12+e*.93+.27*h)+max(0,d-1.6)*(.35+e*.17)+.15*h
                height+= exp(-((w+4.4)**2/9+(z+4.3)**2/10))*1.89+exp(-((w-4)**2/8+(z+9)**2/9))*2.2
                y=height+min(0,d)*.77
                col=([0x84644a,0x966d50,0x715946,0xb7966c] if y<.49 or h>.35 else [0x647039,0x6a7337,0x425929,0x52632d])[min(3,max(0,int(1.7+e*3+h*3)))]
            else:
                d= -z+abs(w)*.28+.58*sin(x*1.94)+h*.97-1.35
                ridge=abs(w+.54*sin(z*.56))
                y=min(1,max(0,d*.68))*(.32+min(1,max(0,(ridge-1.34)*.42))*(5.34+2.7*e+1.47*h+1.12*sin(x*.94)))+min(0,d)*.71+.19*h+max(0,d)*.21
                col=([0x462e32,0x5d4140,0x775044,0x956044,0x493436] if y<5.13 else [0x51512e,0x4e5731,0x626034,0x45442b,0x5a5633])[int(abs(13*y+3*h))%5]
            vs.append((w,y,z))
            if i*j:
                a=len(vs)-1
                fs.extend([(a-nx-1,a-nx,a),(a-nx-1,a,a-1)]);cs.extend([col,col])
    model('Jamestown' if dark else 'Portoferraio',vs,fs,cs)
vs=[];fs=[];cs=[]
for i in range(49):
    u=i/24-1
    w=(max(.001,1-abs(u)**3))**.61*(.65-.073*u)
    rise=.22*u*u+.035*cos(u*5)
    section=[(0,-.52),(.53,-.35),(.91,-.08),(1,.135),(.99,.23),(.985,.29),(.98,.33),(.968,.52),(.957,.566),(.95,.654),(.945,.692),(.921,.8),(.916,.835),(.855,.835),(.85,.674),(0,.674)]
    cols=[0x673424,0x8c4a31,0x40252a,0x4c3025,0xa7643b,0x261e26,0x30222a,0xd99c4e,0x1e1e29,0xe3aa52,0x522f24,0xf1ba61,0x503225,0x563122,0xba814d]
    for side in (-1,1):
        for k,(b,y) in enumerate(section):
            vs.append((u*(2.64+y*.28),y+rise,w*b*side))
            if i and k:
                a=len(vs)-1;fs.append((a-33,a-32,a,a-1) if side==1 else (a-1,a,a-32,a-33));cs.append(cols[k-1])
model('Brig',vs,fs,cs)
with open('geometry.json','w') as f:json.dump(result,f,separators=(',',':'))
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('Coasts.blend'))

