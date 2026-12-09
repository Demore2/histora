import bpy
for o in bpy.data.objects:
    if o.name.startswith('mist'): o.hide_render=True
bpy.context.scene.render.resolution_percentage=40
bpy.context.scene.render.filepath='G:/History App/marketing/1.videos/0.blender-test/werk/test/nomist.png'
bpy.context.scene.frame_set(100)
bpy.ops.render.render(write_still=True)
