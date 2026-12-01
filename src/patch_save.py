# 화 중간 자동 저장(이 기기의 브라우저에만). 다시 들어오면 '이어 하기'
import re as _re
_m = _re.search(r"localStorage\.setItem\('mt-done-(\d+)'", s)
assert _m, 'chapter number'
_N = _m.group(1)
_RESTORE = {
 '1': """if(flags.office) openOffice(); if(flags.gotLamp) officeLamp.visible=false; if(flags.shed) openShed();
   if(flags.gearIn) crankAxle.userData.gear.forEach(c=>c.visible=true); if(flags.gotMatch) openToolbox();
   if(flags.chest){ chestOpenT=0; chestLid.userData.lock.visible=false; } if(has('lens')||flags.origin) lensGlint.visible=false;""",
 '2': """if(flags.toolbox){ openToolbox(); toolLid.userData.torch.visible=false; } if(flags.chest){ chestOpenT=0; chestLid.userData.lock.visible=false; }""",
 '3': """if(flags.locker){ openToolbox(); toolLid.userData.torch.visible=false; } if(has('rivet')||flags.section){ clockGlint.visible=false; clockMesh.visible=false; }
   if(flags.case){ chestOpenT=0; chestLid.userData.lock.visible=false; }""",
}[_N]
SAVE_JS = """<script>
(function(){
  const KEY='mt-save-%s';
  const load=()=>{ try{ const v=JSON.parse(localStorage.getItem(KEY)||'null'); return v&&v.v===1?v:null; }catch(e){ return null; } };
  const clear=()=>{ try{ localStorage.removeItem(KEY); }catch(e){} };
  function save(){ if(!started||finished||cine) return; if(!inv.length&&!Object.keys(flags).length) return;
    try{ localStorage.setItem(KEY,JSON.stringify({v:1,inv,flags,timeLeft,miss,hints,DIFF,hearIdx:0,pos:[player.pos.x,player.pos.y,player.pos.z],yaw:player.yaw,at:Date.now()})); }catch(e){} }
  setInterval(()=>{ if(finished) clear(); else save(); },4000);
  addEventListener('pagehide',()=>{ if(finished) clear(); else save(); });
  const sv=load(), st=$('bStart'); if(!sv||!st) return;
  const b=document.createElement('button'); b.type='button'; b.id='bResume';
  b.textContent='이어 하기 · 남은 시간 '+fmt(sv.timeLeft)+(sv.DIFF==='e'?' · 공학도':' · 일반');
  st.textContent='처음부터'; st.classList.add('ghost'); st.parentNode.insertBefore(b,st);
  const fresh=st.onclick; st.onclick=()=>{ clear(); fresh(); };
  b.onclick=()=>{ DIFF=sv.DIFF==='e'?'e':'n'; fresh(); setTimeout(()=>{ try{ endCine(); }catch(e){}
    inv.length=0; sv.inv.forEach(k=>inv.push(k)); Object.keys(flags).forEach(k=>delete flags[k]); Object.assign(flags,sv.flags);
    timeLeft=sv.timeLeft; miss=sv.miss; hints=sv.hints; hearIdx=0;
    try{ %s }catch(e){ console.warn('restore',e); }
    try{ player.pos.set(sv.pos[0],sv.pos[1],sv.pos[2]); player.yaw=sv.yaw; }catch(e){}
    try{ NAV.dirty=true; }catch(e){} try{ hud(); }catch(e){} try{ sub('저장된 곳에서 이어서 조사합니다.','조사관'); }catch(e){} },60); };
})();
</script>""" % (_N, _RESTORE)
s = s.replace('</body>', SAVE_JS + '\n</body>', 1)
