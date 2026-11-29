# 1화 개편: 실제 같은 파면 지도
def _v(a,b):
    global s
    assert a in s, 'V2 MISSING: '+a[:80]; s=s.replace(a,b,1)
_v("const ft=fracTex(), f=mesh(new T.CircleGeometry(.14,64), new T.MeshStandardMaterial({map:ft,roughness:.55,metalness:.3,emissive:0xffffff,emissiveMap:ft,emissiveIntensity:.12}),",
   "const _tl=new T.TextureLoader(), ft=_tl.load('img/frac1_c.jpg'), fn=_tl.load('img/frac1_n.png'), fr=_tl.load('img/frac1_r.jpg'); ft.encoding=T.sRGBEncoding; ft.anisotropy=fn.anisotropy=8;\n  const f=mesh(new T.CircleGeometry(.14,96), new T.MeshStandardMaterial({map:ft,normalMap:fn,normalScale:new T.Vector2(1.4,1.4),roughnessMap:fr,roughness:1,metalness:.55,emissive:0xffffff,emissiveMap:ft,emissiveIntensity:.06}),")
