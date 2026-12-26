from PIL import Image
import numpy as np,json,glob,os,colorsys
R='av/Assets/Avatars/'; O='/home/claude/crackcase/real/ch/'; os.makedirs(O,exist_ok=True); import re
import sys
CH=dict(re.findall(r"'(\w+)':\('([\w/]+)'",open('conv.py').read())); only=sys.argv[1:]; CH={k:v for k,v in CH.items() if not only or k in only}; meta=json.load(open(O+'meta.json')) if only else {}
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
    if k in('cov','weld','lab'):
        import matplotlib.colors as mc, cv2
        h=mc.rgb_to_hsv(a); l=a.mean(-1,keepdims=True); H=h[...,0]; S=h[...,1]; V_=h[...,2]
        if k!='lab':
            bl=(H>.5)&(H<.72)&(S>.3); a=np.where(bl[...,None],(l*1.5+.02)*np.array([.33,.37,.43]),a)   # 새파란 작업복 -> 물 빠진 데님
            rd=(H<.03)|(H>.94); rd=rd&(S>.7)&(V_>.25); rd=cv2.dilate(rd.astype('u1'),np.ones((5,5)))>0
            if k=='cov': a=np.where(rd[...,None],np.array([.13,.15,.18]),a)
        if k=='weld':
            ye=(H>.12)&(H<.24)&(S>.3); st=(S<.12)&(V_>.45); a=np.where(ye[...,None],(V_[...,None]**1.4)*np.array([.36,.22,.12]),a)   # 형광 조끼 -> 가죽 앞치마
            n=a.shape[0]; yy,xx=np.mgrid[0:n,0:n]/n; tor=(xx>.27)&(xx<.73)&(yy<.70)&~((xx>.42)&(xx<.555)&(yy>.40)&(yy<.575))&~((yy<.07)&(xx>.42)&(xx<.58)); ww=((V_>.42)&(S<.35))|((H>.07)&(H<.2)&(S>.5)&(V_>.5)); ww=cv2.dilate((ww&tor).astype('u1'),np.ones((7,7)))>0
            le=np.array([.20,.115,.062])*(.85+.5*cv2.GaussianBlur(np.random.default_rng(1).random((n,n)).astype('f4'),(0,0),9)[...,None]); a=np.where((ww&tor)[...,None],le,a); a=np.where((ye&~tor)[...,None],le,a)
        if k=='lab':
            n=a.shape[0]; a[int(.945*n):int(.99*n),int(.66*n):int(.74*n)]=[.72,.72,.70]
    if k in('cov','weld'):
        n=a.shape[0]; yy,xx=np.mgrid[0:n,0:n]/n; bo=(yy>.68)&(((xx>.235)&(xx<.40))|((xx>.60)&(xx<.765)))&(a.mean(-1)>.2) if k=='cov' else (yy>.69)&(((xx>.2)&(xx<.4))|((xx>.6)&(xx<.79)))&(a.mean(-1)>.2)
        g_=a.mean(-1,keepdims=True); bo&=(a[...,0]>a[...,2]*1.12); a=np.where(bo[...,None],g_*np.array([.42,.29,.20]),a)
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
    op=[f for f in fs if ('opacity' in f or 'equipment' in f or 'helmet' in f) and 'normal' not in f]
    if op: im=Image.open(op[0]); sv(im,O+k+'_o.webp',512,85); print(k,op[0].split('/')[-1],im.mode)
    meta[k]={'coat':[int(x) for x in c],'op':bool(op)}; os.system(f'cp out/{k}.glb {O}')
json.dump(meta,open(O+'meta.json','w')); print(meta)
