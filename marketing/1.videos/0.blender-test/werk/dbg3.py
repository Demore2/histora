import bpy
from mathutils import Vector
sc=bpy.context.scene; sc.frame_set(1)
dg=bpy.context.evaluated_depsgraph_get()
for o in bpy.data.objects:
    if o.type!='MESH': continue
    oe=o.evaluated_get(dg)
    bb=[oe.matrix_world@Vector(c) for c in oe.bound_box]
    mn=Vector((min(b.x for b in bb),min(b.y for b in bb),min(b.z for b in bb))); mx=Vector((max(b.x for b in bb),max(b.y for b in bb),max(b.z for b in bb)))
    if mx.z<0.4 and abs((mn.x+mx.x)/2)<2 and (mn.y+mx.y)/2<1.5 and not o.name.startswith(('plukje','grond')):
        print('OBJ',o.name,[round(v,2) for v in mn],[round(v,2) for v in mx])
