import asyncio,re,sys
sys.argv=['','ch1.html','/tmp/x']; src=open('/home/claude/t/st.py').read(); INIT=re.search(r'INIT="""(.*?)"""',src,re.S).group(1)
from playwright.async_api import async_playwright
async def one(b,q):
    pg=await b.new_page(viewport={'width':640,'height':360}); pg.set_default_timeout(170000)
    await pg.route('**/three.min.js', lambda r: r.fulfill(path='/home/claude/w/x_three-0.128.0/package/build/three.min.js', content_type='application/javascript')); await pg.route('**/*google*/**', lambda r: r.abort()); await pg.route('**/*jsdelivr*/**', lambda r: r.abort())
    await pg.add_init_script(INIT); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    await pg.goto('http://localhost:8765/ch1.html?auto=0'+q); await pg.wait_for_timeout(5000); await pg.evaluate("document.getElementById('bStart').click();try{endCine()}catch(e){}")
    for _ in range(12): await pg.evaluate("__step(15);try{endCine()}catch(e){}"); await pg.wait_for_timeout(150)
    r=await pg.evaluate("""(()=>{navBuild(); const w=NAV.w; return {n:w.reduce((a,b)=>a+b,0),w:Array.from(w),box:boxCols.length,nx:NAV.nx, reach:spots.map(s=>{const p=navPath(player.pos.x,player.pos.z,s.x,s.z);return [s.o.id,p?p.length:null]}), npc:npcs.map(c=>[!!c.path,!!c.mix])}})()"""); await pg.close(); return r,er
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    a,ea=await one(b,'&real=0'); c,ec=await one(b,''); d=[i for i in range(len(a['w'])) if a['w'][i]!=c['w'][i]]
    print('walkable old/new',a['n'],c['n'],'diff cells',len(d),'boxes',a['box'],c['box'],ea,ec); print(a['reach']);print(c['reach']);print(c['npc'],a['npc']); 
    nx=a['nx']; print([(round(-30+(i%nx+.5)*.4,1),round(-90+(i//nx+.5)*.4,1),a['w'][i]) for i in d][:40]); await b.close()
asyncio.run(main())
