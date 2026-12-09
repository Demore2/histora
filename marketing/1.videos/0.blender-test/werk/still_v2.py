"""blender -b s01_v2.blend -P still_v2.py -- <uitmap> <pct> <samples> <frames...>"""
import bpy, sys, os, time
a = sys.argv[sys.argv.index("--") + 1:]
out, pct, smp = a[0], int(a[1]), int(a[2]); frames = [int(x) for x in a[3:]]
sc = bpy.context.scene; sc.render.resolution_percentage = pct; sc.eevee.taa_render_samples = smp
if os.environ.get('NOMB'): sc.render.use_motion_blur=False
os.makedirs(out, exist_ok=True)
for f in frames:
    sc.frame_set(f); sc.render.filepath = os.path.join(out, "s_%04d.png" % f)
    t = time.time(); bpy.ops.render.render(write_still=True); print("T", f, round(time.time() - t, 1))
