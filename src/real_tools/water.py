"""물결 질감: 바람 스펙트럼을 역푸리에 변환해 이음매 없이 이어지는 경사(R,G)와 높이(B)를 만든다. 한 장이 24 m."""
import numpy as np
from PIL import Image
N=1024; L=24.; rng=np.random.default_rng(5)
k=np.fft.fftfreq(N,L/N)*2*np.pi; kx,ky=np.meshgrid(k,k); K=np.hypot(kx,ky); K[0,0]=1
c=np.where(K>0,(kx*.94+ky*.34)/K,0)
S=np.exp(-(.9/K)**2)/K**4*(.25+.75*np.abs(c)**2.2)*np.exp(-(K/95)**2)      # 짧은 물결까지 남긴다
S+=.35*np.exp(-((np.log(K)-np.log(16))/.75)**2)/K**4*(.4+.6*np.abs(c)**1.2)   # 바람이 만드는 잔물결
S[0,0]=0; H=np.fft.fft2(rng.normal(size=(N,N)))*np.sqrt(S)
h=np.fft.ifft2(H).real; sx=np.fft.ifft2(H*1j*kx).real; sy=np.fft.ifft2(H*1j*ky).real; q=np.sqrt((sx**2+sy**2).mean()/2)
print('기울기 표준편차로 나눔',q); f=lambda a,s:np.clip(a/s*.5+.5,0,1)
im=np.stack([f(sx,q*4),f(sy,q*4),f(h,h.std()*4)],2); Image.fromarray((im*255).round().astype('uint8')).save('real/tx/water_s.webp',quality=88,method=6)
