import numpy as np
from PIL import Image, ImageDraw, ImageFilter
rng=np.random.default_rng(11)
W=H=500
def make(name,frac,seed):
    r=np.random.default_rng(seed); img=np.full((H,W),222.0); mask=np.zeros((H,W),bool)
    yy,xx=np.mgrid[0:H,0:W]
    while mask.mean()<frac:
        cx,cy=r.uniform(0,W),r.uniform(0,H); L=r.uniform(40,180); w=r.uniform(2,7)
        m=((np.abs(yy-cy)<w*(1-np.clip(np.abs(xx-cx)/L,0,1)))&(np.abs(xx-cx)<L)); mask|=m
    img[mask]=55
    img+=r.normal(0,5,img.shape)
    im=Image.fromarray(np.clip(img,0,255).astype('uint8')).convert('RGB').filter(ImageFilter.GaussianBlur(.7))
    d=ImageDraw.Draw(im); pts=[(25+i*50,25+j*50) for i in range(10) for j in range(10)]
    hit=sum(mask[y,x] for x,y in pts)
    for x,y in pts: d.line((x-5,y,x+5,y),fill=(200,40,30),width=2); d.line((x,y-5,x,y+5),fill=(200,40,30),width=2)
    im.save(f'/home/claude/season/img/c3_slag_{name}.jpg',quality=88); print(name,'area %.1f%%'%(mask.mean()*100),'points',hit)
make('T',0.092,11); make('G',0.026,7)
