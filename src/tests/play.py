# play.py N id,id,... : 정답으로 처음부터 끝까지 자동 진행. 일반/공학도 두 번
import asyncio,re,sys
n=sys.argv[1]; ids=sys.argv[2].split(','); a=sys.argv; src=open('/home/claude/t/st.py').read(); INIT=re.search(r'INIT="""(.*?)"""',src,re.S).group(1)
from playwright.async_api import async_playwright
JS=r"""async ids=>{ const log=[]; const W=ms=>new Promise(r=>setTimeout(r,ms)); let Q=null,D=null; const q0=quiz,d0=digitLock; window.quiz=o=>{Q=o;q0(o)}; window.digitLock=(...x)=>{D=x;d0(...x)}; const m=()=>!$('modal').hidden;
 const drain=async()=>{ for(let i=0;i<400;i++){ if(typeof insp!=='undefined'&&insp){ if(insp.phase===1){ inspClick(0);inspClick(1);inspClick(2);$('idone').click(); } else if(insp.phase===2&&!flags.origin) inspClick(3+PICK_OK); else $('idone').click(); await W(20); continue; }
   if(dq){ advance(); continue; } if(m()){ if($('evid')){ const r=HEAR.rounds[hearIdx], b=$('evid').querySelector('[data-k="'+r.ok[0]+'"]'); if(!b){ log.push('NO EVID '+r.ok[0]); return; } const h=hearIdx; b.click(); await W(900); continue; }
     if($('qOk')){ $('mcard').querySelectorAll('.row:not(:last-child) button, #bT button, [data-try]').forEach(b=>{ if(b.id!=='qOk'&&!('close' in b.dataset)) b.click(); }); Q.qs.filter(q=>!q[4]||ENG()).forEach(q=>$(q[0]).value=q[3]); const mi=miss; $('qOk').click(); if(miss>mi) { log.push('quiz fail '+Q.h); return; } await W(20); continue; }
     if($('lkOpen')){ D[3]; const v=D[3]; for(let k=0;k<v.length;k++) for(let c=0;c<+v[k];c++) $('dials').querySelector('[data-i="'+k+'"][data-d="1"]').click(); $('lkOpen').click(); await W(900); continue; }
     if(document.querySelector('#mcard .score')){ log.push('VERDICT '+document.querySelector('#mcard .score').textContent); return; }
     const c=$('mcard').querySelector('[data-close]'); if(c){ c.click(); await W(20); continue; } log.push('stuck '+$('mcard').textContent.slice(0,80)); return; }
   await W(60); if(!dq&&!m()&&!insp) return; } log.push('loop'); };
 for(const id of ids){ const s=spots.find(s=>s.o.id===id); if(!s){log.push('no '+id);continue;} const st=STAGES.findIndex(x=>!x[1]()); s.o.act(); await drain(); await W(900); await drain(); for(const k in COMBOS){ const p=k.split('+'); if(p.every(has)&&!has(COMBOS[k])){ give(COMBOS[k]); await drain(); } } log.push(id+':'+(s.o.done()?'ok':'--')+'@'+st+'→'+STAGES.findIndex(x=>!x[1]())); }
 return {log,inv,miss,left:Object.keys(ITEMS).filter(k=>!has(k)),facts:noteFacts().length}; }"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for d in 'ne':
      pg=await b.new_page(viewport={'width':480,'height':270}); pg.set_default_timeout(170000); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:300]))
      await pg.route('**/three.min.js', lambda r: r.fulfill(path='/home/claude/w/x_three-0.128.0/package/build/three.min.js', content_type='application/javascript')); await pg.route('**/*google*/**', lambda r: r.abort()); await pg.route('**/*jsdelivr*/**', lambda r: r.abort())
      await pg.add_init_script(INIT+f"localStorage.setItem('mt-diff','{d}');"); await pg.goto(f'http://localhost:8765/ch{n}.html?auto=0&real=0'); await pg.wait_for_timeout(2500)
      await pg.evaluate("document.getElementById('bStart').click();try{endCine()}catch(e){};__step(20);try{endCine()}catch(e){};0"); print(d,await pg.evaluate(JS,ids),er); await pg.close()
    await b.close()
asyncio.run(main())
