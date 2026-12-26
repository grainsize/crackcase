# 4·5화 현장 코드에서 공용 조각을 뽑아 lib/world.js 를 만든다
w5=open('ch5/world.js').read(); w4=open('ch4/world.js').read()
def cut(w,a,b): i=w.index(a); return w[i:w.index(b,i)]
sky=cut(w5,'const sunDir','const mIron').replace('new T.Vector3(-.50,.55,-.76)','new T.Vector3(...LOOK.sun0)').replace('0xb4bcc4','LOOK.fog0||0xb4bcc4')
mats=cut(w5,'const mIron','const envMats')
helpers=cut(w5,'const colliders=[]','function groundAt')
hang=cut(w5,'/* ---------- 격납고','/* ---------- 비행기 동체 껍질').replace("const HX=28, HZ0=-3.4, HZ1=38, HH=10.4;\n{ const g","const HX=28, HZ0=-3.4, HZ1=38, HH=10.4;\nfunction hangar(name){ const g").replace("'STRUCTURES  ·  HANGAR 2'",'name')
fus=cut(w5,'const FR=1.525','/* ---------- 수조와')
fus=fus.replace('function windows(','function windows5(')
tab=cut(w5,'function table(','/* 잔해 탁자 */'); fac=cut(w4,'function facade(','[[-51,-40'); heap=cut(w4,'function heap(','heap(-9.8')
smoke=cut(w5,'/* ---------- 연기와 불','function worldTick').replace('[[70,9,60],[72,9,62],[-90,8,-70],[-91,8,-70]]','LOOK.smoke||[[170,9,160],[172,9,162],[-190,8,-170],[-191,8,-170]]')
tool=cut(w5,'const toolLid=new','let toolOpenT').replace("{ const g=new T.Group(); g.position.set(13.4,0,-14.4); g.rotation.y=Math.PI;","function toolboxAt(x,z,ry){ const g=new T.Group(); g.position.set(x,0,z); g.rotation.y=ry;").replace('col(13.4,-14.4,.6)','col(x,z,.6)')
i=w5.index('let toolOpenT'); tool+=w5[i:w5.index('\n',i)+1]
ch=cut(w5,'const chestLid=new','let chestOpenT'); ch=ch[:ch.index('for(let k=0;k<3;k++)')].replace("{ const g=new T.Group(); g.position.set(25.2,0,23.6); g.rotation.y=-Math.PI/2;","function chestAt(x,z,ry){ const g=new T.Group(); g.position.set(x,0,z); g.rotation.y=ry;")+'col(x,z,.6); }\nlet chestOpenT=-1;\n'
new=open('lib/world_new.js').read()
mats=mats.rstrip().rstrip(';')+""", mStoneB=M(0x9a9488,{roughness:.95}), mPlk=M(0x6b5238,{roughness:.95}), mRust=M(0x5a3a26,{roughness:.85,metalness:.2,side:T.DoubleSide}), mSilver=M(0x9aa2a6,{roughness:.5,metalness:.3,side:T.DoubleSide}), mGreenP=M(0x4a6a58,{roughness:.5,metalness:.2}), mCamo=M(0x5a5c3e,{roughness:.6,side:T.DoubleSide}), mRedP=M(0x8a2018,{roughness:.4,side:T.DoubleSide}), mConcB=M(0x9a9a94,{roughness:.9}), mBallast=M(0x6a645c,{roughness:1}), mRubber=M(0x15161a,{roughness:.85});
const envMats=[mBrass,mTyre,mGlassD,mAlu,mWater];
"""
open('lib/world.js','w').write(sky+mats+helpers+tab+heap+fac+hang+fus+tool+ch+new+smoke)
