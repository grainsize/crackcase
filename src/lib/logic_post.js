/* 모두 눌러 보아야 답할 수 있는 실험: tries [[단추, 그림]...] */
function lab(key,o){ const seen=flags['l_'+key]=flags['l_'+key]||{}, ok=o.ok, ini=o.init; o.body+=`<div class="row">${o.tries.map((t,i)=>`<button type="button" class="ghost" data-try="${i}">${t[0]}</button>`).join('')}</div><div class="charts" id="tP">${o.first||'<p class="src">단추를 눌러 하나씩 해 보세요.</p>'}</div>`+(o.after||''); o.init=()=>{ if(ini) ini(); $('mcard').querySelectorAll('[data-try]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.try; seen[i]=1; $('tP').innerHTML=o.tries[i][1]; b.classList.add('on'); blip(260+i*140,.12,'triangle',.12); }); };
  o.ok=()=>{ if(!o.tries.every((t,i)=>seen[i])){ openModal(`<div class="eb">${o.eb}</div><h2>아직 이르다</h2><p>모두 한 번씩 해 봐야 비교할 수 있다.</p><div class="row"><button data-close type="button">계속</button></div>`,'paper'); return; } ok(); }; quiz(o); }
function verdict(){
  const tl=Math.max(0,timeLeft), score=Math.max(10,Math.min(100,Math.round(60+40*tl/TIME_LIMIT)-miss*3-hints*4+(ENG()?5:0)));
  try{ const k='mt-score-'+CH; if(score>(+localStorage.getItem(k)||0)) localStorage.setItem(k,score); localStorage.setItem('mt-done-'+CH,'1'); }catch(e){}
  openModal(`<div class="eb">${score>=90?'수석 조사관':score>=70?'조사관':'수습 조사관'} · ${ENG()?'공학도':'일반'}</div><div class="score">${score}<span style="font-size:1rem;opacity:.7"> / 100점</span></div>
    <p>걸린 시간 ${fmt(TIME_LIMIT-tl)}${timeLeft<=0?' (제한 시간 초과)':''} · 실수 ${miss}번 · 힌트 ${hints}번</p>${VERD.fb.map(q=>`<div class="fb"><b>${q[0]}</b><br>${q[1]}</div>`).join('')}
    <h3 style="margin-top:16px">실제로는 어떻게 되었나</h3>${VERD.real.map(q=>P(q)).join('')}<p class="src">${RC}${VERD.recon} 자료: ${VERD.src.map(q=>q[1]?`<a href="${q[1]}">${q[0]}</a>`:q[0]).join(' · ')}</p>
    <div class="row"><a class="btnlink ghost" href="index.html">사건 목록</a><button id="again" type="button" class="ghost">처음부터 다시</button></div>`,'paper');
  $('again').onclick=()=>location.reload(); }
const Isay=t=>['조사관',t,420];
