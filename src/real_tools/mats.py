import cv2,numpy as np,glob,json,base64,re,struct,os,io
from PIL import Image
O='/home/claude/crackcase/real/tx/'; os.makedirs(O,exist_ok=True)
# --- 하늘
im=cv2.imread('spruit_sunrise_4k.hdr.jpg'); H,W=im.shape[:2]
def clean(a,s):  # s: 4096 기준 배율
    x0,x1,y1=[int(v*s) for v in(2660,3860,968)]; reg=a[:y1,x0:x1].copy()
    k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(230*s)|1,int(121*s)|1)); c=cv2.morphologyEx(reg,cv2.MORPH_CLOSE,k); c=cv2.GaussianBlur(c,(0,0),30*s)
    w=np.ones(reg.shape[:2],'f4'); r=int(90*s); w[:,:r]=np.linspace(0,1,r); w[:,-r:]=np.linspace(1,0,r); b=int(26*s); w[-b:]*=np.linspace(1,0,b)[:,None]; w=w[...,None]
    a[:y1,x0:x1]=(reg*(1-w)+c*w).astype(a.dtype); return a
im=clean(im,1.0); 
# 아래쪽(철탑 다리)은 같은 사진의 왼쪽 숲 띠를 뒤집어 덮는다
xa,xb=3300,3885; f=im.astype('f4'); ca=cv2.GaussianBlur(f[:,xa-20:xa+20].mean(1,keepdims=True),(1,1),1) if False else f[:,xa-20:xa+20].mean(1,keepdims=True); cb=f[:,xb-12:xb+12].mean(1,keepdims=True); t=np.linspace(0,1,xb-xa)[None,:,None]; fill=ca*(1-t)+cb*t; m=np.ones((H,xb-xa),'f4'); m[:300]=0; m[958:]=0; m=cv2.GaussianBlur(m,(0,0),7)[...,None]; im[:,xa:xb]=(f[:,xa:xb]*(1-m)+fill*m).astype('u1')
r=im[930:1012,3180:3880].copy(); c=cv2.GaussianBlur(cv2.morphologyEx(r,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(45,31))),(0,0),5); m=np.zeros(r.shape[:2],'f4'); m[8:62,30:-20]=1; m=cv2.GaussianBlur(m,(0,0),8)[...,None]; im[930:1012,3180:3880]=(r*(1-m)+c*m).astype('u1')
if 1: src=im[930:1060,250:1000][:,::-1]; h,w=src.shape[:2]; X=3130; dst=im[930:1060,X:X+w]; m=np.zeros((h,w),'f4'); m[44:116,60:-60]=1; m=cv2.GaussianBlur(m,(0,0),14)[...,None]; m=np.minimum(m*1.15,1); im[930:1060,X:X+w]=(dst*(1-m)+src*m).astype('u1')
b=im[820:1060,1150:1520]; hs=cv2.cvtColor(b,cv2.COLOR_BGR2HSV).astype('f4'); w=((hs[...,0]>8)&(hs[...,0]<32)&(hs[...,1]>95)).astype('f4'); w[-30:]=0; w=cv2.GaussianBlur(w,(0,0),3)[...,None]; g=hs.copy(); g[...,0]=hs[...,0]+20; g[...,1]*=.62; g[...,2]*=.72; g=cv2.cvtColor(np.clip(g,0,255).astype('u1'),cv2.COLOR_HSV2BGR); im[820:1060,1150:1520]=(b*(1-w)+g*w).astype('u1')
im=np.roll(im,int((.8267-.5986)*W),1); cv2.imwrite('/tmp/sky.png',im); Image.open('/tmp/sky.png').save(O+'sky_dawn.webp',quality=86,method=6); Image.open('/tmp/sky.png').resize((2048,1024)).save(O+'sky_dawn_m.webp',quality=82); im=np.roll(im,-int((.8267-.5986)*W),1); cv2.imwrite('sky_fix.jpg',cv2.resize(im[600:1150,2300:4096],(1400,430)))
h=cv2.imread('spruit_sunrise_1k.hdr',-1); lum=h.max(-1); y,x=np.unravel_index(lum.argmax(),lum.shape); print('sun uv',x/h.shape[1],y/h.shape[0],lum.max(),np.median(h,(0,1)))
h=np.minimum(h,40); h=clean(h,.25); h=cv2.resize(h,(512,256),interpolation=cv2.INTER_AREA); h=np.roll(h,int((.8267-.5986)*512),1); cv2.imwrite(O+'env_dawn.hdr',h.astype('f4'))
# --- 재질: 색(+AO), 노멀 xy + 거칠기(b)
def rd(p,s,g=False): a=np.asarray(Image.open(p).convert('L' if g else 'RGB').resize((s,s),Image.LANCZOS)).astype('f4')/255; return a
def out(n,c,nr,r,ao=None,s=1024,q=82):
    if ao is not None: c=c*(.35+.65*ao[...,None])
    Image.fromarray((np.clip(c,0,1)*255).astype('u1')).save(O+n+'_c.webp',quality=q,method=6)
    k=np.array(Image.fromarray((np.clip(nr,0,1)*255).astype('u1'))); Image.fromarray(k).save(O+n+'_n.webp',quality=80,method=6); Image.fromarray((np.clip(r,0,1)*255).astype('u1')).convert('RGB').resize((512,512)).save(O+n+'_r.webp',quality=70,method=6)
A=glob.glob('x_aframe*/package/asset')[0]+'/'
def af(d,n,s=1024,f=None):
    fs=glob.glob(A+d+'/*'); g=lambda *t:next((x for x in fs if any(y in x.lower() for y in t)),None)
    print(d,[os.path.basename(x) for x in fs]); c=rd(g('diff','color'),s); ao=g('ao','ambient'); c=f(c) if f else c
    out(n,c,rd(g('nor'),s),rd(g('rough'),s,True),rd(ao,s,True) if ao else None)
gray=lambda k:(lambda c:(c.mean(-1,keepdims=True)*(1-k)+c*k))
af('forrest_ground_03_2k_jpg','dirt'); af('brown_planks_04_2k_jpg','plank'); af('WoodFloor041_2K-JPG','board'); af('Wood027_2K-JPG','varnish'); af('Metal009_2K-JPG','metal',512); af('rock_05_2k_jpg','rock',1024,gray(.35)); af('aerial_grass_rock_2k_jpg','field'); af('mossy_rock_2k_jpg','moss',512)
E2=glob.glob('x_dgreen*/package/src')[0]
g=rd(E2+'/app/public/grass.jpg',1024); lum=cv2.GaussianBlur(g.mean(-1),(0,0),1.2); gx=cv2.Sobel(lum,cv2.CV_32F,1,0); gy=cv2.Sobel(lum,cv2.CV_32F,0,1); n=np.stack([-gx*2,gy*2,np.ones_like(gx)],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True); out('grass',g,n*.5+.5,np.full(g.shape[:2],.95,'f4'))
d=rd(E2+'/app/public/dirt_color.jpg',1024); out('mud',d,rd(E2+'/app/public/dirt_normal.jpg',1024),np.full(d.shape[:2],.92,'f4'))
b=E2+'/lib/assets/bark/oak_'; out('bark',rd(b+'color_1k.jpg',1024),rd(b+'normal_1k.jpg',1024),rd(b+'roughness_1k.jpg',1024,True),rd(b+'ao_1k.jpg',1024,True))
for l in('ash','oak','aspen'): Image.open(E2+f'/lib/assets/leaves/{l}_color.png').resize((512,512),Image.LANCZOS).save(O+f'leaf_{l}.webp',quality=86); 
# --- Poly Haven 벽·천 (fitout 묶음에서 그림만 꺼냄)
for src,n in(('wall.plaster-clay','plaster'),('wall.stone','stone'),('fabric.linen','linen'),('fabric.velvet','cloth'),('floor.walnut','walnut')):
    t=open(glob.glob('x_fitout*/package/models/'+src+'.js')[0]).read(); raw=base64.b64decode(max(re.findall(r'[A-Za-z0-9+/=]{2000,}',t),key=len)); L=struct.unpack('<I',raw[12:16])[0]; j=json.loads(raw[20:20+L]); bn=raw[28+L:]
    def img(i): 
        i=j['textures'][i]; i=i.get('source',i.get('extensions',{}).get('EXT_texture_webp',{}).get('source')); v=j['bufferViews'][j['images'][i]['bufferView']]; return Image.open(io.BytesIO(bn[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]))
    m=j['materials'][0]; p=m['pbrMetallicRoughness']; c=np.asarray(img(p['baseColorTexture']['index']).convert('RGB').resize((512,512))).astype('f4')/255; no=np.asarray(img(m['normalTexture']['index']).convert('RGB').resize((512,512))).astype('f4')/255; r=np.asarray(img(p['metallicRoughnessTexture']['index']).convert('RGB').resize((512,512))).astype('f4')/255
    out(n,c,no,r[...,1],r[...,0])
fs=sorted(glob.glob(O+'*_c.webp')); S=Image.new('RGB',(250*6,250*3)); 
for i,f in enumerate(fs): S.paste(Image.open(f).resize((246,246)),(i%6*250,i//6*250)); print(i,os.path.basename(f),end=' ')
S.save('tx2.jpg')
