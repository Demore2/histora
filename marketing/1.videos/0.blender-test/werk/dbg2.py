import bpy,sys
sc=bpy.context.scene; sc.render.resolution_percentage=40; sc.eevee.taa_render_samples=8
sc.frame_set(1)
mode=sys.argv[-1]
for o in bpy.data.objects:
    if mode=='noink' and o.name.startswith('schoen'):
        for m in o.modifiers: m.show_render=False
    if mode=='noshoe' and o.name.startswith('schoen'): o.hide_render=True
sc.render.filepath='G:/History App/marketing/1.videos/0.blender-test/werk/test2/dbg_%s.png'%mode
bpy.ops.render.render(write_still=True)
