import numpy as np,json,glob,os
from glb import load
CL={'idle':'m_idle_neutral_01','look':'m_idle_look_around_01','talk':'m_gestic_talk_neutral_01','talk2':'m_gestic_talk_relaxed_01','listen':'m_gestic_listen_neutral_01','work':'m_work_mid','desk':'m_work_table','walk':'m_walk_neutral_01','run':'m_run_neutral_01','fidle':'f_idle_neutral_01','ftalk':'f_gestic_talk_neutral_01','fwalk':'f_walk_neutral_01'}
MAX=9.0
face=('Eye','Jaw','Lip','Tongue','Mouth','Masseter','Caninus','lip','Cheek','brow','Nose','Footsteps')
buf=b'';meta={}
for k,f in CL.items():
    j,acc=load(f'an_glb/{f}.glb'); an=j['animations'][0]; tr={}
    for c in an['channels']:
        n=j['nodes'][c['target']['node']]['name']; s=an['samplers'][c['sampler']]; tr[(n,c['target']['path'])]=(acc(s['input'])[:,0],acc(s['output']))
    if k in('idle','walk'): print(k,[ (n,p) for n,p in tr if p!='rotation' and 'Pelvis' in n or n=='Bip01'], j['nodes'][0].get('name'), [ (n['name'],n.get('rotation'),n.get('translation'),n.get('scale')) for n in j['nodes'] if n['name'] in('Bip01','Bip01 Pelvis')])
    loopc=k in('walk','run','fwalk')
    t=next(iter(tr.values()))[0]; D=t[-1]-t[0]; use=D if loopc else min(MAX,D-.6); 
    if not loopc and D<=use+.55: use=D-.6
    fps=15 if not loopc else 30; n=int(round(use*fps)); ts=t[0]+np.arange(n)/fps; B=[]
    root=None
    def samp(ti,o,quat):
        x=np.interp(ts,ti,np.arange(len(ti)))
        def at(x):
            i=np.clip(x.astype(int),0,len(o)-1); i2=np.minimum(i+1,len(o)-1); w=(x-i)[:,None]; a=o[i];b=o[i2].copy()
            if quat: b=np.where((a*b).sum(1,keepdims=True)<0,-b,b)
            r=a*(1-w)+b*w; return r/np.linalg.norm(r,axis=1,keepdims=True) if quat else r
        r=at(x)
        if not loopc:   # 끝과 시작을 0.5초 겹쳐 이음매를 없앤다
            m=int(.5*fps); post=at(np.interp(ts[:m]+use,ti,np.arange(len(ti)))); w=(np.arange(m)/m)[:,None]; w=w*w*(3-2*w)
            if quat: post=np.where((post*r[:m]).sum(1,keepdims=True)<0,-post,post)
            r[:m]=post*(1-w)+r[:m]*w
            if quat: r[:m]/=np.linalg.norm(r[:m],axis=1,keepdims=True)
        return r
    names=[]
    for (nm,p),(ti,o) in tr.items():
        if p=='rotation' and not any(x in nm for x in face): names.append(nm); B.append((samp(ti,o,True)*32767).round().astype('<i2'))
    ro=tr.get(('Bip01','translation')); P=samp(*ro,False)
    dr=(P[-1]-P[0])/(n-1)*n if loopc else 0*P[0]
    if loopc: P=P-np.outer(np.arange(n)/n,dr)
    print(k,n,round(use,2),'drift',np.round(dr,3),'root',P.mean(0).round(3),P.std(0).round(3),len(names))
    P[:,[0,2]]-=P[:,[0,2]].mean(0)
    off=len(buf); buf+=np.concatenate(B,1).tobytes(); 
    while len(buf)%4: buf+=b'\0'
    po=len(buf); buf+=P.astype('<f4').tobytes()
    meta[k]={'n':n,'fps':fps,'bones':names,'q':off,'p':po,'v':round(float(np.hypot(dr[0],dr[2])/ (n/fps)),3) if loopc else 0}
os.makedirs('/home/claude/crackcase/real',exist_ok=True)
open('/home/claude/crackcase/real/motion.bin','wb').write(buf); json.dump(meta,open('/home/claude/crackcase/real/motion.json','w'),separators=(',',':')); print(len(buf))
j,acc=load('out/inv.glb'); print([(n['name'],n.get('rotation'),n.get('translation'),n.get('scale')) for n in j['nodes'] if n['name'] in('Bip01','Bip01 Pelvis','Bip01 Spine','skirt','m008_hipoly_81_bones_opacity')]); print(j['scenes'],[m['name'] for m in j['materials']],[len(m['primitives']) for m in j['meshes']])
