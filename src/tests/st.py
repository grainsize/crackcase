# st.py page outprefix [w h] -- "js;;js" ... 각 인자: 실행할 js 후 40스텝 진행하고 한 장
import asyncio,sys,time
from playwright.async_api import async_playwright
F,OUT=sys.argv[1:3]; V=sys.argv[3:]; W,H=1280,720
if V and V[0].startswith('size='): W,H=map(int,V.pop(0)[5:].split('x'))
INIT="""localStorage.setItem('mt-lang','ko');['mt-done-3','mt-done-4','mt-done-5','mt-done-6','mt-done-7','mt-done-8','mt-done-9'].forEach(k=>localStorage.setItem(k,'1'));localStorage.setItem('mt-done-1','1');localStorage.setItem('mt-done-2','1');
window.__cb=[];window.requestAnimationFrame=f=>{__cb.push(f);return __cb.length};window.__step=n=>{const r=composer&&composer.render;const c=composer;if(c)c.render=()=>{};for(let i=0;i<n;i++){__fake+=45;const q=__cb.splice(0);q.forEach(f=>f(performance.now()));}if(c)c.render=r;};
window.__fake=0;const _pn=performance.now.bind(performance);performance.now=()=>_pn()+__fake;"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':W,'height':H}); pg.set_default_timeout(170000)
    await pg.route('**/three.min.js', lambda r: r.fulfill(path='/home/claude/w/x_three-0.128.0/package/build/three.min.js', content_type='application/javascript'))
    await pg.route('**/*google*/**', lambda r: r.abort()); await pg.route('**/*jsdelivr*/**', lambda r: r.abort())
    await pg.add_init_script(INIT); errs=[]; pg.on('pageerror',lambda e:errs.append('PE '+str(e)[:300])); pg.on('console',lambda m: errs.append(m.text[:400]) if m.type in('error','warning') and 'GPU stall' not in m.text and 'ERR_FAILED' not in m.text and 'swiftshader' not in m.text.lower() else None)
    t0=time.time(); await pg.goto('http://localhost:8765/'+F); await pg.wait_for_timeout(6000)
    await pg.evaluate("document.getElementById('bStart').click();try{endCine()}catch(e){}"); 
    for _ in range(4): await pg.evaluate("__step(12);try{endCine()}catch(e){}"); await pg.wait_for_timeout(250)
    for i,v in enumerate(V or ['']):
      if v!='-': 
        r=await pg.evaluate(v or '0'); 
        if r: print(i,str(r)[:4000])
      for _ in range(6): await pg.evaluate("__step(12)")
      await pg.evaluate("__cb.splice(0).forEach(f=>f(performance.now()))"); d=await pg.evaluate("document.getElementById('gl').toDataURL('image/jpeg',.9)") if False else None
      await pg.screenshot(path=f'{OUT}_{i}.png'); print('shot',i,round(time.time()-t0))
    print(list(dict.fromkeys(errs))[:14]); 
    await b.close()
asyncio.run(main())
