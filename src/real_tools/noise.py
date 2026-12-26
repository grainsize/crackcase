exec(open('mats2.py').read().split('# 1)')[0])
n=512; f=lambda a:(np.argsort(np.argsort(a.ravel())).reshape(a.shape)/a.size).astype('f4')
im=np.stack([f(pn(n,4,7,.6)),f(pn(n,12,6,.6)),f(pn(n,40,4,.6))],-1); Image.fromarray((im*255).astype('u1')).save(O+'noise.webp',quality=90,method=6)
