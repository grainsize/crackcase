"""완성된 chN(.lang).html 에 실사 그래픽 층을 연결한다. 여러 번 돌려도 같은 결과."""
import sys,re,glob,os
CFG={'2':'\n<script>window.REAL_CFG={sun:[.62,.17,-.77],sunFog:[.80,.58,.46],mist:.010,mistTop:4}</script>',
     '3':'\n<script>window.REAL_CFG={sun:[0,1,0],sunFog:[0,0,0],mist:0,mistTop:3,deep:[.120,.030,.017]}</script>'}
def patch(p):
    s=open(p,encoding='utf-8').read()
    if 'real_pre.js' in s: return 'skip'  # 판 번호는 build_real.py가 붙인다
    def rep(a,b,n=1):
        nonlocal s
        assert s.count(a)>=1,(p,a[:60]); s=s.replace(a,b,n)
    m=re.search(r'<script src="[^"]*three\.min\.js"></script>',s); ch=re.search(r'ch(\d)',os.path.basename(p)).group(1); rep(m.group(0),m.group(0)+CFG.get(ch,'')+'\n<script src="js/real_pre.js"></script>')
    rep('<script src="js/GLTFLoader.js"></script>','<script src="js/GLTFLoader.js"></script>\n<script src="js/RGBELoader.js"></script>\n<script src="js/SkeletonUtils.js"></script>')
    rep('function upgrade(c, file, o={}){ ','function upgrade(c, file, o={}){ if(window.REAL){ if(window.upgradeReal) upgradeReal(c,file,o); else REAL_Q.push([c,file,o]); return; } ')
    rep('function animate(c,dt,t){ ','function animate(c,dt,t){ if(c.mix) return animReal(c,dt,t); ')
    if ch=='1': rep('Promise.all([1,2,3,4,5].map(',"(window.REAL?Promise.reject():Promise.all([1,2,3,4,5].map("); rep(".map(i=>loadGLB('CommonTree_'+i+'.glb')))",".map(i=>loadGLB('CommonTree_'+i+'.glb'))))")
    if ch=='1': rep("if(!offNear(x,z,2)) place(i%3?'Bush_1.glb'","if(!window.REAL&&!offNear(x,z,2)) place(i%3?'Bush_1.glb'")
    rep('m.castShadow=m.receiveShadow=true; } }); scene.add(o); })','m.castShadow=m.receiveShadow=true; } }); scene.add(o); if(window.RealGfx) RealGfx.prop(o); })')
    rep('  if(composer) composer.render(); else renderer.render(scene,camera); requestAnimationFrame(tick); }','  if(window.realTick) realTick(dt,t); if(composer) composer.render(); else renderer.render(scene,camera); requestAnimationFrame(tick); }')
    i=s.rindex('</script>',0,s.index("cv.id='mmap'")) if "cv.id='mmap'" in s else s.rindex('</body>')
    i=s.index('</script>',s.index('\ninitPost();'))+9
    s=s[:i]+'\n<script src="js/real'+('' if ch=='1' else ch)+'.js"></script>'+s[i:]
    open(p,'w',encoding='utf-8').write(s); return 'ok'
if __name__=='__main__':
    os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    for f in sys.argv[1:]: print(f,patch(f))
