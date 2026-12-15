import bpy,numpy as np
obj=bpy.context.object
m=obj.modifiers.new('Atlantic','OCEAN')
m.resolution=m.viewport_resolution=12
m.spatial_size=38
m.wind_velocity=8
m.wave_scale=1
m.choppiness=0
m.wave_scale_min=.14
out=[]
for i in range(151):
 m.time=5+i/30
 dg=bpy.context.evaluated_depsgraph_get()
 mesh=obj.evaluated_get(dg).data
 a=np.empty(3*len(mesh.vertices),np.float32)
 mesh.vertices.foreach_get("co",a)
 z=a.reshape(145,145,3)[:-1,:-1,2]
 out.append(z.copy())
a=np.stack(out)
print(a.std(),a.max(),np.diff(a,axis=0).std())
(a*.168/a.std()).astype('<f4').tofile('/tmp/swell.bin')
