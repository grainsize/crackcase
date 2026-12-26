# 2·3화용 질감: 사진 소재 + 절차적 강판(용접 외판, 리벳 외판, 두꺼운 녹)
import cv2,numpy as np,glob,json,base64,re,struct,io
from PIL import Image
O='/home/claude/crackcase/real/tx/'; A='x_aframe-enviropacks-0.10.0/package/asset/'
rng=np.random.default_rng(7)
def pn(n,f,oct=5,g=.5,ax=1):   # 이어 붙는 노이즈
    o=np.zeros((n,n),'f4'); a=1; s=0
    for i in range(oct):
        k=int(f*2**i); ky=max(1,int(k*ax)); 
        if k>n//2: break
        r=rng.random((ky,k)).astype('f4'); r=np.pad(r,((2,3),(2,3)),'wrap'); 
        X=(np.arange(n)/n*k+2-.0).astype('f4'); Y=(np.arange(n)/n*ky+2).astype('f4'); mx,my=np.meshgrid(X,Y); o+=a*cv2.remap(r,mx,my,cv2.INTER_CUBIC); s+=a; a*=g
    o/=s; return np.clip((o-.5)*1.9+.5,0,1)
st=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def nrm(h,k): 
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))*k; gy=(np.roll(h,-1,0)-np.roll(h,1,0))*k; n=np.stack([-gx,gy,np.ones_like(gx)],-1); return n/np.linalg.norm(n,axis=-1,keepdims=True)*.5+.5
def sv(n,c,no,r,q=80,rs=None):
    c=np.clip(c,0,1); Image.fromarray((c*255).astype('u1')).save(O+n+'_c.webp',quality=q,method=6); Image.fromarray((np.clip(no,0,1)*255).astype('u1')).save(O+n+'_n.webp',quality=78,method=6); r=np.clip(r,0,1); Image.fromarray((r*255).astype('u1')).convert('RGB').resize((rs or 512,)*2).save(O+n+'_r.webp',quality=70,method=6)
def ramp(x,P): 
    xs=[p[0] for p in P]; return np.stack([np.interp(x,xs,[p[1][i] for p in P]) for i in range(3)],-1).astype('f4')
RUST=[(0,(.10,.065,.052)),(.3,(.21,.12,.08)),(.55,(.34,.19,.115)),(.8,(.46,.28,.165)),(1,(.58,.40,.26))]
def drip(n,src,L):   # 아래로 흘러내린 자국
    d=np.zeros((n,n),'f4'); cur=np.zeros(n,'f4')
    for p in range(2):
        for y in range(n): cur=np.maximum(cur*(1-1/L),src[y]); d[y]=np.maximum(d[y],cur)
    return cv2.GaussianBlur(d,(0,0),1.1)
# 1) 녹슨 강판 (약 1.5 m)
n=1024; a=pn(n,5,7,.6); b=pn(n,14,6,.6); pit=st(.60,.80,pn(n,40,4,.6)); flake=st(.45,.5,pn(n,9,5,.55)); x=np.clip(a*.55+b*.5-.05,0,1); c=ramp(x,RUST)*(1-.5*pit[...,None])*(.8+.3*flake[...,None]); h=a*.5+b*.35+flake*.18-pit*.5; sv('rust',c,nrm(cv2.GaussianBlur(h,(0,0),.8),7),.78+.2*b-.1*flake)
# 2) 용접 외판: 14 m x 16 m, 회색 전시 도장 (2048)
n=2048; big=pn(n,3,5); mid=pn(n,16,5,.55); fine=pn(n,90,3); H=np.zeros((n,n),'f4'); rows=6; cols=2
yy,xx=np.mgrid[0:n,0:n].astype('f4')/n; seam=np.zeros((n,n),'f4'); dish=np.zeros((n,n),'f4'); tone=np.zeros((n,n),'f4')
R=np.floor(yy*rows).astype(int)
for r in range(rows):
    m=R==r; off=(r%2)*.25; u=(xx*cols+off)%1; pid=(np.floor(xx*cols+off).astype(int)%cols); t=rng.random(cols)*.10-.05
    fr=(u*8)%1; v=(yy*rows)%1   # 늑골 사이로 판이 살짝 꺼진다
    dish[m]=(np.sin(fr*np.pi)**.8*np.sin(v*np.pi)**.6)[m]; tone[m]=t[pid][m]
    du=np.minimum(u,1-u)*n/cols; seam=np.maximum(seam,np.where(m,np.exp(-(du/3.2)**2),0))
dv=np.minimum((yy*rows)%1,1-(yy*rows)%1)*n/rows; seam=np.maximum(seam,np.exp(-(dv/3.2)**2)); bead=seam*(.75+.25*np.sin(xx*n*.9)*np.sin(yy*n*.9))
scr=st(.70,.86,pn(n,26,5,.6)*.65+big*.35); src=((rng.random((n,n))<.00006)|((seam>.6)&(rng.random((n,n))<.0035))).astype('f4'); src=cv2.dilate(src,np.ones((3,5))); dr=drip(n,src,170)*(.4+.6*mid)
ra=np.clip(np.maximum(scr*st(.35,.6,mid),dr*.9)+st(.5,1,seam)*st(.45,.7,mid)*.5,0,1)
base=np.array([.36,.385,.40])*(1+tone[...,None])*(.80+.26*mid[...,None]+.12*(big[...,None]-.5)); prim=st(.62,.7,pn(n,7,5,.6)); base=base*(1-.35*prim[...,None])+np.array([.33,.20,.15])*.35*prim[...,None]
base*=(1-.35*st(.3,1,seam)[...,None]); base*=(1-.22*drip(n,(rng.random((n,n))<.00012).astype('f4'),260)[...,None])
rc=ramp(np.clip(.25+mid*.6,0,1),RUST); c=base*(1-ra[...,None])+rc*ra[...,None]
H=-dish*1.3+bead*2.2+mid*.9+fine*.35+ra*.7; sv('hull',c,nrm(H,1.25),.50+.18*mid+.3*ra,82,1024)
# 3) 리벳 외판: 12 m, 100년 바닷속 (2048)
big=pn(n,3,6,.6); mid=pn(n,14,6,.6); fine=pn(n,70,4,.6); rows=6; cols=2; H=np.zeros((n,n),'f4'); lap=np.zeros((n,n),'f4'); riv=np.zeros((n,n),'f4')
v=(yy*rows)%1; lap=np.where(np.floor(yy*rows)%2==0,1.0,0.0).astype('f4'); lap=cv2.GaussianBlur(lap,(0,0),1.2)
R1=np.zeros((n,n),'f4'); 
def dome(cx,cy,r=5.2):
    x0,y0=int(cx)-9,int(cy)-9; ys,xs=np.mgrid[y0:y0+19,x0:x0+19]; d=np.hypot(xs-cx,ys-cy); hh=np.clip(1-(d/r)**2,0,1)**.5; np.maximum.at(R1,(ys%n,xs%n),hh)
for r in range(rows):
    for off in(12,30):
        for sgn in(1,-1):
            for i in range(int(n/18)):
                if rng.random()<.9: dome((i+.5*(off==30))*n/int(n/18),(r*n/rows+sgn*off)%n)
    for q in range(cols):
        cx=((q+(r%2)*.5)*n/cols)%n
        for off in(-28,-12,12,28):
            for j in range(3,int(n/rows/18)-2): dome((cx+off)%n,(r*n/rows+j*18+9*(abs(off)==28))%n)
blk=np.zeros((n,n),'f4')
for r in range(rows):
    m=np.floor(yy*rows)==r; u=(xx*cols-(r%2)*.5)%1; du=np.minimum(u,1-u)*n/cols; blk=np.maximum(blk,np.where(m,np.exp(-(du/2.2)**2),0))
src=(((R1>.7)&(rng.random((n,n))<.0011))|(rng.random((n,n))<.00006)).astype('f4'); src=sum(cv2.dilate((src*(rng.random((n,n))<.4)).astype('f4'),np.ones((3,k))) for k in(5,11,21)); dr=drip(n,np.clip(src,0,1),190); dr=cv2.GaussianBlur(dr,(0,0),2.2)*(.35+.9*fine)*(.3+mid)
x=np.clip(.12+mid*.5+(big-.5)*.55+dr*.42,0,1); c=ramp(x,[(0,(.045,.038,.034)),(.28,(.095,.07,.055)),(.5,(.20,.115,.07)),(.72,(.33,.19,.115)),(1,(.52,.34,.20))]); c*=(1-.5*blk[...,None])*(.82+.3*fine[...,None]); gr=st(.62,.8,pn(n,6,5,.6)); c=c*(1-.3*gr[...,None])+np.array([.16,.17,.15])*.3*gr[...,None]
H=lap*7+R1*6-blk*5+mid*6+fine*2.6+dr*2.4; sv('rivet',c,nrm(H,.9),.82+.15*fine,82,1024)
# 4) 갑판 강판 (8 m): 용접선, 긁힘, 물때
n=1024; big=pn(n,3,5); mid=pn(n,18,5,.6); yy,xx=np.mgrid[0:n,0:n].astype('f4')/n; dv=np.minimum((yy*3)%1,1-(yy*3)%1)*n/3; R=np.floor(yy*3); du=((xx+(R%2)*.5)%1); du=np.minimum(du,1-du)*n; se=np.maximum(np.exp(-(dv/2)**2),np.exp(-(du/2)**2)); ra=st(.60,.8,mid*.6+big*.4); c=np.array([.27,.285,.29])*(.75+.4*mid[...,None]); c=c*(1-ra[...,None]*.7)+ramp(mid,RUST)*np.array([.75,.85,.95])*ra[...,None]*.7; c*=1-.3*se[...,None]; sv('deck',c,nrm(se*2.4+mid*1.6+pn(n,120,2)*.5,1.2),.62+.25*mid)
# 5) 사진 소재
def rd(p,s=1024,g=False): return np.asarray(Image.open(p).convert('L' if g else 'RGB').resize((s,s),Image.LANCZOS)).astype('f4')/255
g=A+'Snow003_2K-JPG/Snow003_2K_'; c=rd(g+'Color.jpg'); sv('snow',c,rd(g+'Normal.jpg'),rd(g+'Roughness.jpg',512,True))
for src,nm,sz in(('wall.brick-red','brick',1024),('floor.concrete','conc',1024)):
    t=open(glob.glob('x_fitout*/package/models/'+src+'.js')[0]).read(); raw=base64.b64decode(max(re.findall(r'[A-Za-z0-9+/=]{2000,}',t),key=len)); L=struct.unpack('<I',raw[12:16])[0]; j=json.loads(raw[20:20+L]); bn=raw[28+L:]
    def img(i):
        i=j['textures'][i]; i=i.get('source',i.get('extensions',{}).get('EXT_texture_webp',{}).get('source')); v=j['bufferViews'][j['images'][i]['bufferView']]; return Image.open(io.BytesIO(bn[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]))
    m=j['materials'][0]; p=m['pbrMetallicRoughness']; im=img(p['baseColorTexture']['index']); print(nm,im.size); f=lambda q:np.asarray(q.convert('RGB').resize((sz,sz),Image.LANCZOS)).astype('f4')/255; r=f(img(p['metallicRoughnessTexture']['index'])); c=f(im); c=(c.mean(-1,keepdims=True)*np.array([1.75,1.75,1.72]) if nm=='conc' else c); sv(nm,c*(.4+.6*r[...,:1]),f(img(m['normalTexture']['index'])),r[...,1])
# 6) 겨울 새벽 하늘
h=cv2.imread(A+'hdris/winter_lake_01_2k.hdr',-1); H_,W=h.shape[:2]; lum=cv2.GaussianBlur(h.max(-1),(0,0),14); lum[int(H_*.5):]=0; y,x=np.unravel_index(lum.argmax(),lum.shape); print('sun',x/W,y/H_)
sun=np.array([.62,.17,-.77]); ut=np.arctan2(sun[2],sun[0])/(2*np.pi)+.5; h=np.roll(h,int((ut-x/W)*W),1)
g=h/np.percentile(h[:H_//2],85)*.62; g=g*np.array([1.06,.97,.96])  # bgr
g=g/(1+g*.38); y0=int(H_*.462); y1=int(H_*.52); row=cv2.GaussianBlur(np.tile(g[y0-14:y0].mean(0,keepdims=True),(3,3,1)).astype('f4'),(0,0),40)[1:2,W:2*W]   # 지평선의 현대식 건물을 지운다
kk=np.clip((np.arange(H_)-(y0-10))/14,0,1)[:,None,None]; g=np.where(np.arange(H_)[:,None,None]>y0-10,g*(1-kk)+row*kk,g)
Image.fromarray((np.clip(g,0,1)[...,::-1]**(1/2.2)*255).astype('u1')).save(O+'sky_winter.webp',quality=88,method=6)
e=cv2.resize(np.minimum(h,30),(512,256),interpolation=cv2.INTER_AREA); e[140:]*=.35; cv2.imwrite(O+'env_winter.hdr',e.astype('f4'))
S=Image.new('RGB',(2000,1000))
for i,k in enumerate(['rust','hull','rivet','deck','snow','brick','conc']): S.paste(Image.open(O+k+'_c.webp').resize((496,496)),(i%4*500,i//4*500))
S.save('tx3.jpg')
