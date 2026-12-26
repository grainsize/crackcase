import bpy,sys,math,json,os
import numpy as np
from mathutils import Vector
R='/home/claude/w/av/Assets/Avatars/'; OUT='/home/claude/w/out/'; os.makedirs(OUT,exist_ok=True)
CH={'inv':('Professions/Business_Male_02','frock'),'com':('Professions/Business_Male_03','frock'),'eng':('Adults/Male_Adult_03','frock'),'vest':('Professions/Business_Male_04',None),'gard':('Professions/Gardener_Male_01',None),'kni':('Adults/Male_Adult_02',None),'gen':('Professions/Police_Male_01','frock'),'shirt':('Adults/Male_Adult_14',None),'hood':('Adults/Male_Adult_20',None),'lady':('Adults/Female_Adult_11','dress'),'cov':('Professions/Construction_Male_02',None),'weld':('Professions/Construction_Female_01',None),'lab':('Professions/Medical_Male_03',None)}
only=sys.argv[1:] 
for k,(p,mod) in CH.items():
    if only and k not in only: continue
    bpy.ops.wm.read_factory_settings(use_empty=True)
    n=p.split('/')[-1]; bpy.ops.import_scene.fbx(filepath=R+p+f'/Export/{n}.fbx')
    arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
    ms=[o for o in bpy.data.objects if o.type=='MESH']; me=[o for o in ms if 'hipoly' in o.name] or ms
    for o in ms:
        if o is not me[0]: bpy.data.objects.remove(o)
    for o in list(bpy.data.objects):
        if o.type=='EMPTY': bpy.data.objects.remove(o)
    me=me[0]
    mw=me.matrix_world; V=np.array([mw@v.co for v in me.data.vertices]); H=V[:,2].max()
    bp={b.name:arm.matrix_world@b.head_local for b in arm.data.bones}
    pz=bp['Bip01 Pelvis'].z
    front=1 if (bp['Bip01 L Toe0']-bp['Bip01 L Foot']).y>0 else -1
    info={'H':float(H),'pelvis':list(bp['Bip01 Pelvis']),'front':front,'head':list(bp['Bip01 Head']),'mats':[m.name for m in me.data.materials]}
    uvl=me.data.uv_layers[0].data; zz=pz+(.0 if mod!='dress' else .12); smp=[]
    for poly in me.data.polygons:
        if poly.material_index==0:
            for li in poly.loop_indices:
                v=V[me.data.loops[li].vertex_index]
                if abs(v[2]-zz)<.09 and abs(v[0])<.25: smp.append([round(c,4) for c in uvl[li].uv])
    info['hem']=smp[:400]
    if mod:
        # 몸통 둘레를 각도별로 재서 치마/코트 자락을 만든다
        N=48; z0=(pz-.1 if mod=='frock' else pz+.1); z1=(.44 if mod=='frock' else .03)
        band=V[(abs(V[:,2]-z0)<.05)&(np.hypot(V[:,0],V[:,1])<.34)]; cx,cy=band[:,0].mean()*0,(band[:,1].min()+band[:,1].max())/2
        ang=np.arctan2(band[:,1]-cy,band[:,0]-cx); rad=np.hypot(band[:,0]-cx,band[:,1]-cy)
        gap=.42 if mod=='frock' else 0; fa=front*math.pi/2
        th=np.linspace(fa+gap,fa+2*math.pi-gap,N+1)
        rr=[]
        for t in th:
            d=np.abs((ang-t+math.pi)%(2*math.pi)-math.pi); s=rad[d<.3]; rr.append(s.max() if len(s) else rad.max())
        rr=np.array(rr); 
        for _ in range(3): rr=np.convolve(np.pad(rr,2,'edge'),np.ones(5)/5,'valid')
        rows=16; vs=[];uv=[];fs=[]
        for j in range(rows+1):
            u=j/rows; z=z0+(z1-z0)*u
            for i,t in enumerate(th):
                fl=(.012+.075*u**1.2) if mod=='frock' else (.01+.21*math.sin(u*math.pi/2)**1.1)
                fold=(.010*u*math.sin(t*9)+.006*u*math.sin(t*17+1)) if mod=='frock' else (.028*u*math.sin(t*14)+.012*u*math.sin(t*23+2))
                r=rr[i]+fl+fold
                vs.append((cx+math.cos(t)*r,cy+math.sin(t)*r*(1 if mod=='frock' else 1.03),z)); uv.append((i/N*2.4,u*1.2))
        for j in range(rows):
            for i in range(N):
                a=j*(N+1)+i; fs.append((a,a+1,a+N+2,a+N+1))
        m=bpy.data.meshes.new('skirt'); m.from_pydata(vs,[],fs); l=m.uv_layers.new(name='UVMap')
        for poly in m.polygons:
            poly.use_smooth=True
            for li in poly.loop_indices: l.data[li].uv=uv[m.loops[li].vertex_index]
        mt=bpy.data.materials.new('coat'); m.materials.append(mt); so=bpy.data.objects.new('skirt',m); bpy.context.scene.collection.objects.link(so)
        for b in ['Bip01 Pelvis','Bip01 L Thigh','Bip01 R Thigh']: so.vertex_groups.new(name=b)
        lx=bp['Bip01 L Thigh'].x
        for i,(x,y,z) in enumerate(vs):
            u=(z0-z)/(z0-z1); w=(.62 if mod=='frock' else .5)*min(1,u*1.3)
            f=min(1,max(0,.5+x/abs(lx)*.32*(1 if lx>0 else -1)))
            so.vertex_groups[0].add([i],1-w,'REPLACE'); so.vertex_groups[1].add([i],w*f,'REPLACE'); so.vertex_groups[2].add([i],w*(1-f),'REPLACE')
        md=so.modifiers.new('a','ARMATURE'); md.object=arm; so.parent=arm; so.matrix_parent_inverse=arm.matrix_world.inverted()
    for m in bpy.data.materials: m.use_nodes=False if hasattr(m,'use_nodes') and False else True
    bpy.ops.export_scene.gltf(filepath=OUT+k+'.glb',export_format='GLB',export_animations=False,export_skins=True,export_morph=False,export_materials='EXPORT',export_image_format='NONE',export_influence_nb=4,export_tangents=False)
    json.dump(info,open(OUT+k+'.json','w')); print('OK',k,len(info['hem']),os.path.getsize(OUT+k+'.glb'))
