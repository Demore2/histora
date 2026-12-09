"""blender -b s01.blend -P render_s01.py -- <uitmap> <startframe> <eindframe> [percentage]"""
import bpy, sys, time, os
a = sys.argv[sys.argv.index("--") + 1:]
outdir, f0, f1 = a[0], int(a[1]), int(a[2])
sc = bpy.context.scene
if len(a) > 3: sc.render.resolution_percentage = int(a[3])
os.makedirs(outdir, exist_ok=True)
sc.render.filepath = os.path.join(outdir, "f_")
sc.frame_start, sc.frame_end = f0, f1
t = time.time()
bpy.ops.render.render(animation=True)
print("RENDERTIJD", round(time.time() - t, 2), "s voor", f1 - f0 + 1, "frames")
