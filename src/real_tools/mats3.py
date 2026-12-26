# 4·5화용 질감: 화강암 포석, 알루미늄 외판(리벳), 격납고 바닥
exec(open('mats2.py').read().split('# 1)')[0])
n=1024; H=np.zeros((n,n),'f4'); T=np.zeros((n,n),'f4'); rows=16; cols=8; yy,xx=np.mgrid[0:n,0:n].astype('f4')/n; warp=(pn(n,8,3)-.5)*.012; warp2=(pn(n,8,3)-.5)*.012
Y=((yy+warp)%1)*rows; R=np.floor(Y).astype(int)%rows
for r in range(rows):
    m=R==r; ed=np.cumsum(rng.uniform(.75,1.3,cols)); ed=np.concatenate([[0],ed/ed[-1]]); off=rng.random(); u=(xx+warp2+off)%1
    for q in range(cols):
        k=m&(u>=ed[q])&(u<ed[q+1]); a=(u-ed[q])*n; b=(ed[q+1]-u)*n; c=(Y%1)*n/rows; d=n/rows-c; e=np.minimum(np.minimum(a,b),np.minimum(c,d)); h=np.clip(e/9,0,1)**.6; tilt=(u-ed[q])/(ed[q+1]-ed[q])*rng.uniform(-.25,.25); H[k]=(h*(1+rng.uniform(-.18,.18))+tilt*h)[k]; T[k]=rng.uniform(-1,1)
f=pn(n,60,4,.6); g=pn(n,6,4); c=np.array([.37,.355,.335])*(1+.16*T[...,None])*(.72+.5*f[...,None])*(.8+.35*g[...,None]); j=np.clip(1-H*1.6,0,1)[...,None]; c=c*(1-j)+np.array([.10,.085,.07])*j; sv('cobble',c,nrm(cv2.GaussianBlur(H,(0,0),1.2)*7+f*1.6,1.1),.62+.25*(1-H)*1)
# 알루미늄 외판 2.4 m: 판 이음 두 줄 리벳, 스트링거 자리의 한 줄 리벳
n=2048; H=np.zeros((n,n),'f4'); yy,xx=np.mgrid[0:n,0:n].astype('f4')/n; mid=pn(n,10,5); fine=pn(n,160,2); R1=np.zeros((n,n),'f4')
def dot(cx,cy,r=4.2):
    x0,y0=int(cx)-8,int(cy)-8; ys,xs=np.mgrid[y0:y0+17,x0:x0+17]; d=np.hypot(xs-cx,ys-cy); hh=np.exp(-((d-r)/1.3)**2)*-1+np.clip(1-(d/(r-1)),0,1)*.35; R1[ys%n,xs%n]+=hh
P=22
for k in range(4):
    y=k*n/4
    for off in((-14,14) if k%2==0 else (0,)):
        for i in range(n//P): dot(i*P+P/2,(y+off)%n)
for k in range(3):
    x=k*n/3
    for off in((-14,14) if k==0 else (0,)):
        for i in range(n//P): dot((x+off)%n,i*P+P/2)
sx=np.exp(-((xx*n-0)/1.6)**2)+np.exp(-((xx*n-n)/1.6)**2); sy=np.exp(-(yy*n/1.6)**2)+np.exp(-((yy*n-n/2)/1.6)**2)+np.exp(-((yy*n-n)/1.6)**2); seam=np.maximum(sx,sy)
wav=np.sin(xx*3*np.pi)**2*np.sin(yy*4*np.pi)**2; H=R1*1.4-seam*2+wav*5+mid*1.2; tone=np.where(yy<.5,.0,.03)
c=np.array([.62,.635,.645])*(.86+.22*mid[...,None]+tone[...,None]); c*=1-.45*np.clip(seam,0,1)[...,None]-.18*np.clip(-R1,0,1)[...,None]; scr=(pn(n,6,3)>.62)*np.clip(fine-.62,0,1)*1.2; c=c-scr[...,None]*.3; sv('alu',c,nrm(H,.8),.34+.22*mid+.12*fine,82,1024)
S=Image.new('RGB',(1000,500))
for i,k in enumerate(['cobble','alu']): S.paste(Image.open(O+k+'_c.webp').resize((496,496)),(i*500,0))
S.save('tx3.jpg')
