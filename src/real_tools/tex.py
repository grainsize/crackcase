from PIL import Image
import numpy as np,json,glob,os,colorsys
R='av/Assets/Avatars/'; O='/home/claude/crackcase/real/ch/'; os.makedirs(O,exist_ok=True); import re
CH=dict(re.findall(r"'(\w+)':\('([\w/]+)'",open('conv.py').read())); meta={}
def sv(im,p,s,q=82): im.resize((s,s),Image.LANCZOS).save(p,quality=q,method=6)
for k,p in CH.items():
    d=R+p+'/Textures/'; fs=glob.glob(d+'*.tga'); g=lambda t:[f for f in fs if f.endswith(t)][0]
    b=Image.open(g('body_color.tga')).convert('RGB'); a=np.asarray(b).astype(float)/255
    if k=='gard':  # 노란 고무장화 -> 짙은 가죽
        import matplotlib.colors as mc
        h=mc.rgb_to_hsv(a); m=(h[...,0]>.09)&(h[...,0]<.19)&(h[...,1]>.45)&(h[...,2]>.3); 
        l=a.mean(-1,keepdims=True); a=np.where(m[...,None],l*np.array([.30,.21,.15])*1.1,a)
        m2=(h[...,0]>.19)&(h[...,0]<.45)&(h[...,1]>.12)&(h[...,2]>.35); a=np.where(m2[...,None],l*np.array([.62,.48,.34]),a)
    if k=='gen':
        import matplotlib.colors as mc
        h=mc.rgb_to_hsv(a); m=(h[...,0]>.5)&(h[...,0]<.7)&(h[...,1]>.2); l=a.mean(-1,keepdims=True)
        a=np.where(m[...,None],l**1.5*np.array([.30,.36,.62]),a)
        m3=(h[...,1]>.55)&~m&((h[...,0]<.02)|(h[...,0]>.2)&(h[...,0]<.5)); a=np.where(m3[...,None],l*np.array([.3,.33,.5]),a); q=mc.rgb_to_hsv(np.clip(a,0,1)); sk=(q[...,0]<.09)&(q[...,1]>.18); m4=~m&~sk&((l[...,0]>.42)|((q[...,0]>.09)&(q[...,0]<.5)&(q[...,1]>.25))); import cv2; m4=cv2.dilate(m4.astype('u1'),np.ones((9,9)))>0; m4&=~sk; a=np.where(m4[...,None],np.array([.055,.065,.11]),a)
    if k=='shirt': a=a*np.array([1.0,.96,.88])
    if k=='hood':  a=a*np.array([.9,.85,.8])
    b=Image.fromarray((np.clip(a,0,1)*255).astype('u1')); sv(b,O+k+'_b.webp',1024)
    H=np.array(json.load(open(f'out/{k}.json'))['hem'])%1; W=b.size[0]; q=np.asarray(b)[np.clip(((1-H[:,1])*W).astype(int),0,W-1),np.clip((H[:,0]*W).astype(int),0,W-1)]
    c=np.median(q,0); 
    sv(Image.open(g('body_normal.tga')).convert('RGB'),O+k+'_bn.webp',1024,80)
    hd=Image.open(g('head_color.tga')).convert('RGB')
    if k=='gen':
        import matplotlib.colors as mc
        a=np.asarray(hd)/255.; h=mc.rgb_to_hsv(a); m=(h[...,0]>.5)&(h[...,0]<.7)&(h[...,1]>.2); l=a.mean(-1,keepdims=True); hd=Image.fromarray((np.clip(np.where(m[...,None],l**1.5*np.array([.30,.36,.62]),a),0,1)*255).astype('u1'))
    sv(hd,O+k+'_h.webp',1024,84)
    sv(Image.open(g('head_normal.tga')).convert('RGB'),O+k+'_hn.webp',512,80)
    op=[f for f in fs if 'opacity' in f or 'equipment' in f]
    if op: im=Image.open(op[0]); sv(im,O+k+'_o.webp',512,85); print(k,op[0].split('/')[-1],im.mode)
    meta[k]={'coat':[int(x) for x in c],'op':bool(op)}; os.system(f'cp out/{k}.glb {O}')
json.dump(meta,open(O+'meta.json','w')); print(meta)
