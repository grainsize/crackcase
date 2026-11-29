# 회전 굽힘 피로로 부러진 차축 파면 (색, 노멀, 거칠기 지도)
# 좌표: 지름 1을 [-1,1]로 둔 단면. 시작점은 가장자리 (-0.906,-0.330) 쪽, 최종 파단부는 반대편 위오른쪽
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
N=1024; rng=np.random.default_rng(42)
ys,xs=np.mgrid[0:N,0:N]; X=(xs+.5)/N*2-1; Y=1-(ys+.5)/N*2   # 위가 +Y
R=np.hypot(X,Y); inside=R<=0.985
def noise(scale,oct=5,seed=0):
    r=np.random.default_rng(seed); out=np.zeros((N,N))
    for o in range(oct):
        s=scale/(2**o); g=r.standard_normal((N,N)); g=gaussian_filter(g,max(.6,s)); g/=g.std()+1e-9; out+=g*(.55**o)
    return out/np.abs(out).max()
n1=noise(40,5,1); n2=noise(6,3,2); n3=noise(1.2,2,3); n4=noise(90,3,4)
O=np.array([-0.906,-0.330]); O=O/np.linalg.norm(O)*0.985
# 균열 진전 함수: 바깥 둘레를 따라 더 빨리 나아가고, 회전 방향으로 조금 비틀림
dO=np.hypot(X-O[0],Y-O[1])
th=np.arctan2(Y,X)
f=dO*(1-0.28*R**2) + 0.035*n4
fmax=f[inside].max()
fc=np.quantile(f[inside],0.80)
f=f+0.05*fc*(0.4*n2+0.6*n1)*np.clip((f/fc-0.85)/0.15,0,1)  # 경계를 들쭉날쭉하게            # 최종 파단부 약 20%
fat=(f<fc)&inside; fin=(f>=fc)&inside
u=np.clip(f/fc,0,1)                        # 0: 시작점, 1: 최종 파단 경계
# 비치마크: 불규칙 간격(운행·정지 반복)
marks=np.sort(np.concatenate([np.linspace(.08,.98,17)+rng.normal(0,.012,17)]))
band=np.zeros((N,N)); step=np.zeros((N,N))
for k,m in enumerate(marks):
    w=.006+.004*rng.random()
    d=(u+0.006*n2+0.004*n1)-m
    band+= np.exp(-(d/(w*1.6))**2)*(0.35+0.5*rng.random())*(0.4+0.6*(k%3==0))
    step+= 0.5*(1+np.tanh(d/(w*1.2)))*(0.004+0.004*rng.random())
# 강의 무늬(시작점에서 퍼지는 가는 방사선)
ang=np.arctan2(Y-O[1],X-O[0])
river=np.sin(ang*180+6*n1)*np.exp(-u*2.2)*0.5+0.5
river=(river>0.93)*np.exp(-u*1.6)
# 래칫 자국: 시작점 주변 바깥 둘레의 짧은 방사형 계단
dang=np.angle(np.exp(1j*(th-np.arctan2(O[1],O[0]))))
ratchet=((np.abs(dang)<0.55)&(R>0.86)).astype(float)
rat_lines=(np.abs(np.sin(dang*9+0.3))<0.05)*ratchet*np.clip((R-0.86)/0.12,0,1)
# 높이 지도
H=np.zeros((N,N))
H+= fat*( step*1.0 + 0.004*n2 + 0.0015*n3 )
rough= fin*( 0.045*n2 + 0.030*n3 + 0.02*n1 )
H+= rough + fin*0.015
H+= rat_lines*0.012
# 전단 립: 최종 파단부 가장자리 비스듬한 띠
lip=fin*np.clip((R-0.90)/0.08,0,1); H-= lip*0.05
H[~inside]=-0.08
H=gaussian_filter(H,0.7)
# 색
base_f=np.array([78,80,80])/255.     # 닳은 피로면: 어두운 회색
rust=np.array([104,74,50])/255.      # 산화된 갈색 (시작점 쪽 오래된 면)
base_x=np.array([150,152,150])/255.  # 최종 파단부: 밝은 결정 알갱이
C=np.zeros((N,N,3))
age=np.clip(1-u,0,1)**1.4
cf=base_f[None,None,:]*(1-0.6*age[...,None])+rust[None,None,:]*(0.6*age[...,None])
rub=np.clip(n4*1.4,0,1)*np.clip(1-u*1.3,0,1)   # 맞닿아 문질러져 반들거리는 자리
cf=cf*(1+0.08*n2[...,None]+0.10*n1[...,None]) - 0.07*band[...,None] + 0.03*river[...,None] + 0.05*rub[...,None]
grain=np.clip(n3*0.5+0.5,0,1)
sparkle=(n3>0.72).astype(float)*(rng.random((N,N))>0.55)
cx=base_x[None,None,:]*(0.70+0.45*grain[...,None]) + 0.22*sparkle[...,None]
C=np.where(fat[...,None],cf,0)+np.where(fin[...,None],cx,0)
C-= lip[...,None]*0.10
# 바깥 둘레 그을음과 녹
rim=np.clip((R-0.93)/0.055,0,1)*inside
C=C*(1-0.45*rim[...,None])+np.array([70,52,40])[None,None,:]/255.*0.45*rim[...,None]
C[~inside]=np.array([34,38,42])/255.
C=np.clip(C,0,1)
# 거칠기: 피로면 매끈(0.42), 최종 파단부 거침(0.8), 반짝이 알갱이는 낮게
Rg=np.where(fat,0.5+0.05*n2-0.2*rub,0.82+0.1*n3); Rg=np.where(sparkle>0,0.25,Rg); Rg[~inside]=0.9
# 노멀
gy,gx=np.gradient(H*N/6.0)
nx,ny,nz=-gx,gy,np.ones_like(H); L=np.sqrt(nx**2+ny**2+nz**2)
Nm=np.stack([nx/L,ny/L,nz/L],-1)*0.5+0.5
Image.fromarray((C*255).astype(np.uint8)).save('/home/claude/season/img/frac1_c.jpg',quality=90)
Image.fromarray((Nm*255).astype(np.uint8)).save('/home/claude/season/img/frac1_n.png')
Rm=np.zeros((N,N,3)); Rm[...,1]=np.clip(Rg,0,1); Rm[...,0]=Rm[...,1]; Rm[...,2]=Rm[...,1]
Image.fromarray((Rm*255).astype(np.uint8)).save('/home/claude/season/img/frac1_r.jpg',quality=88)
# 미리보기: 빛을 비스듬히 비춘 모습
Ld=np.array([-.5,.6,.62]); Ld/=np.linalg.norm(Ld); Nn=Nm*2-1
shade=np.clip((Nn*Ld).sum(-1),0,1)
spec=np.clip((Nn*np.array([0,0,1])).sum(-1),0,1)**40*(1-Rg)
prev=np.clip(C*(0.3+0.75*shade[...,None])+spec[...,None]*0.35,0,1)
Image.fromarray((prev*255).astype(np.uint8)).resize((640,640)).save('/home/claude/t/frac_prev.png')
print('final frac', fin.sum()/inside.sum())
