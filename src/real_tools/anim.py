import bpy,os,glob,json,struct
import numpy as np
os.makedirs('an_glb',exist_ok=True)
for f in sorted(glob.glob('an/*.fbx')):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.fbx(filepath=f)
    for o in list(bpy.data.objects):
        if o.type!='ARMATURE': bpy.data.objects.remove(o)
    a=bpy.data.objects[0]; act=a.animation_data.action; fr=act.frame_range; bpy.context.scene.frame_start=int(fr[0]); bpy.context.scene.frame_end=int(fr[1])
    out='an_glb/'+os.path.basename(f)[:-4]+'.glb'
    bpy.ops.export_scene.gltf(filepath=out,export_format='GLB',export_animations=True,export_frame_range=True,export_force_sampling=True,export_frame_step=2,export_animation_mode='ACTIVE_ACTIONS',export_optimize_animation_size=False)
    print('OK',out,bpy.context.scene.render.fps,fr[:],os.path.getsize(out))
