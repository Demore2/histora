"""blender -b s01_v2.blend -P render_v2.py -- <uitmap> <f0> <f1> <samples>"""
import bpy, sys, time, os
a = sys.argv[sys.argv.index("--") + 1:]
out, f0, f1, smp = a[0], int(a[1]), int(a[2]), int(a[3])
sc = bpy.context.scene; sc.eevee.taa_render_samples = smp; sc.render.resolution_percentage = 100
os.makedirs(out, exist_ok=True); sc.render.filepath = os.path.join(out, "f_")
sc.frame_start, sc.frame_end = f0, f1
t = time.time(); bpy.ops.render.render(animation=True)
print("RENDERTIJD", round(time.time() - t, 2), "s voor", f1 - f0 + 1, "frames")
