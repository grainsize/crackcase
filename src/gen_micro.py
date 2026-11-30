import numpy as np
from scipy.spatial import cKDTree
from PIL import Image, ImageDraw, ImageFilter
rng=np.random.default_rng(7)
W=H=600; MM=0.6  # 600px = 0.6 mm -> 1 px = 1 um
LINE=(50,300,550,300)  # 500 um test line
def make(name, ell_um, pearl):
    # seeds: mean intercept ~ 0.85*sqrt(area) roughly; tune density by iteration
    best=None
    for dens in np.linspace(0.3,3.0,60):
        n=int(W*H/(ell_um**2)*dens*0.55)
        pts=rng.random((n,2))*[W,H]
        t=cKDTree(pts); yy,xx=np.mgrid[0:H,0:W]; d,idx=t.query(np.c_[xx.ravel(),yy.ravel()]); lab=idx.reshape(H,W)
        row=lab[300,50:550]; N=int((row[1:]!=row[:-1]).sum()); ell=500/max(N,1)
        if best is None or abs(ell-ell_um)<abs(best[0]-ell_um): best=(ell,lab,N,pts)
    ell,lab,N,pts=best
    edge=np.zeros((H,W),bool); edge[:,1:]|=lab[:,1:]!=lab[:,:-1]; edge[1:,:]|=lab[1:,:]!=lab[:-1,:]
    img=np.full((H,W,3),[228,222,208],float)
    g=rng.random(lab.max()+1); img*= (0.93+0.07*g[lab])[...,None]
    ispear=rng.random(lab.max()+1)<pearl
    pm=ispear[lab]; stripes=(np.sin((np.arange(W)[None,:]*0.9+np.arange(H)[:,None]*0.5)*1.3)>0)
    img[pm]=np.where(stripes[pm][:,None],[70,62,56],[120,110,100])
    img[edge]=[40,36,32]
    im=Image.fromarray(img.clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(.6))
    dr=ImageDraw.Draw(im); dr.line(LINE,fill=(200,40,30),width=3)
    dr.rectangle((420,560,520,566),fill=(20,20,20)); dr.text((440,540),'100 um',fill=(20,20,20))
    im.save(f'/home/claude/season/img/c2_micro_{name}.jpg',quality=88)
    G=-6.6457*np.log10(ell/1000)-3.298
    print(name,'N=',N,'ell=%.1f um'%ell,'G=%.1f'%G)
make('A',56,0.38); make('B',28,0.30); make('C',20,0.22)
