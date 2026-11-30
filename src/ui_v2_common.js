const has = k => inv.includes(k);
function take(k){ inv=inv.filter(x=>x!==k); }
function give(k, quiet){ const ks=[].concat(k).filter(x=>!has(x)); if(!ks.length) return; inv.push(...ks); hud(); blip(660,.16); blip(990,.3,'sine',.16,.12); if(quiet) return;
  openModal(`<div class="eb">수첩에 붙임</div>`+ks.map(x=>`<div class="got">${icon(x,64)}<div><h2>${ITEMS[x].n}${ITEMS[x].recon?'<span class="tag">재구성</span>':''}</h2><p>${ITEMS[x].d}</p></div></div>`).join('')+`<div class="row"><button data-close type="button">계속</button></div>`,'paper'); }

/* ===== 진행 단계 (목표 문구와 힌트는 같은 표에서 나온다) ===== */
const curStage = () => STAGES.find(s=>!s[1]()) || STAGES[STAGES.length-1];
function goalText(){ return curStage()[2]; }
const fmt = s => { s=Math.max(0,Math.ceil(s)); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); };
function hud(){
  $('timer').textContent = fmt(timeLeft); $('timer').classList.toggle('low', timeLeft<180);
  $('miss').textContent = miss; $('goal').textContent = goalText();
  $('inv').innerHTML = inv.length ? inv.map(k=>`<span class="mslot" title="${ITEMS[k].n}">${icon(k,24)}</span>`).join('') : '<span class="chip empty">소지품 없음</span>'; }
function openModal(html, cls){ $('mcard').className='card'+(cls?' '+cls:''); $('mcard').innerHTML = html; $('modal').hidden = false; paused = true; keys = {}; const b=$('mcard').querySelector('button'); if(b) b.focus(); }
function closeModal(){ $('modal').hidden = true; paused = false; $('gl').focus(); if(pendingPost){ sub(pendingPost,'조사관'); pendingPost=null; } }
$('modal').addEventListener('click', e=>{ if(e.target.dataset.close!==undefined) closeModal(); });
function penalty(sec, msg){ miss++; timeLeft=Math.max(0,timeLeft-sec); hud(); blip(160,.35,'sawtooth',.12); const c=$('mcard'); c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake'); if(msg){ const w=$('lockmsg'); if(w) w.textContent=msg; } }

/* ===== 탐정 수첩 ===== */
let noteTab='inv', noteSel=[];
function showNote(tab){ if(tab) noteTab=tab; noteSel=[];
  const tabs=[['inv','소지품'],['clue','단서 판'],['case','사건 기록']];
  let body='';
  if(noteTab==='inv'){
    const slots=inv.map(k=>`<button type="button" class="slot" data-k="${k}">${icon(k,42)}<span>${ITEMS[k].n}</span></button>`).join('')+Array.from({length:Math.max(0,8-inv.length)},()=>`<div class="slot empty"></div>`).join('');
    body=`<div class="slots" id="slots">${slots}</div><div id="ndetail" class="ndetail">물건을 누르면 자세히 볼 수 있습니다. 두 개를 차례로 누르면 함께 쓸 수 있습니다.</div><div class="row"><button type="button" id="nCombine" disabled>함께 쓰기</button></div>`;
  } else if(noteTab==='clue'){
    const cl=inv.filter(k=>!TOOLS.includes(k));
    const facts=noteFacts();
    body=`<div class="pins">${facts.concat(cl.map(k=>[ITEMS[k].n,ITEMS[k].d])).map((f,i)=>`<div class="pin" style="--r:${((i*37)%7-3)*.6}deg"><b>${f[0]}</b><br>${f[1]}</div>`).join('')||'<p>아직 붙인 단서가 없습니다.</p>'}</div>`;
  } else {
    body=`<p class="hand">${CASE_TEXT}</p><p class="hand">지금 할 일: <b>${goalText()}</b></p><p class="src">난이도: ${ENG()?'공학도':'일반'} · 실수 ${miss}번 · 힌트 ${hints}번</p>`;
  }
  openModal(`<div class="btabs">${tabs.map(([k,n])=>`<button type="button" class="btab${noteTab===k?' on':''}" data-tab="${k}">${n}</button>`).join('')}<button type="button" class="btab x" data-close aria-label="수첩 닫기">✕</button></div><div class="page">${body}</div>`,'book');
  $('mcard').querySelectorAll('.btab[data-tab]').forEach(b=>b.onclick=()=>showNote(b.dataset.tab));
  if(noteTab==='inv'&&$('slots')){
    $('slots').onclick=e=>{ const b=e.target.closest('.slot[data-k]'); if(!b) return; const k=b.dataset.k;
      if(noteSel.includes(k)) noteSel=noteSel.filter(x=>x!==k); else { noteSel.push(k); if(noteSel.length>2) noteSel.shift(); }
      document.querySelectorAll('#slots .slot').forEach(s=>s.classList.toggle('sel',noteSel.includes(s.dataset.k)));
      $('ndetail').innerHTML=noteSel.map(x=>`<b>${ITEMS[x].n}</b> ${ITEMS[x].d}`).join('<br>'); $('nCombine').disabled=noteSel.length!==2; blip(800,.03,'square',.04); };
    $('nCombine').onclick=()=>{ const key=[...noteSel].sort().join('+'), out=COMBOS[key];
      if(!out){ blip(200,.2,'triangle',.08); $('ndetail').textContent='이 둘은 함께 쓸 수 없을 것 같다.'; return; }
      noteSel.forEach(take); blip(300,.5,'sawtooth',.03); give(out); }; } }
function showHelp(){
  openModal(`<div class="eb">조작법</div><h2>현장을 돌아다니는 방법</h2>${HELP_MOVE}<p><b>수첩(N)</b>: 소지품을 보고, 두 물건을 함께 쓰고, 단서 판을 확인합니다. <b>힌트(H)</b>: 조수의 쪽지. 볼 때마다 1분이 줄어듭니다.</p><p><b>규칙</b>: 제한 시간 30분. 자물쇠를 틀리면 시간이 줄어듭니다. 시간이 다 돼도 계속할 수 있지만 점수가 낮아집니다.</p><p class="src">인물, 나무, 소품 3D 모델: Quaternius (CC0). 엔진: three.js. 글꼴: Noto Serif KR, Pretendard (SIL Open Font License 1.1).</p><div class="row"><button data-close type="button">닫기</button></div>`); }
const hintSeen={};
function showHint(){ if(finished) return; const st=curStage(), lv=hintSeen[st[0]]||0, H=st[3].map(h=>typeof h==='function'?h():h);
  const shown=H.slice(0,lv).map((h,i)=>`<p class="hand">${i+1}. ${h}</p>`).join('');
  openModal(`<div class="eb">조수 르블랑의 쪽지</div><h2>${st[2]}</h2>${shown}${lv<H.length?`<p class="src">${lv?'더 자세한 쪽지':'쪽지'}를 펼치면 1분이 줄어듭니다.</p><div class="row"><button id="hYes" type="button">${lv?'더 자세히 보기':'쪽지 펼치기'} (−1분)</button><button class="ghost" data-close type="button">닫기</button></div>`:'<div class="row"><button data-close type="button">닫기</button></div>'}`,'slip');
  if($('hYes')) $('hYes').onclick=()=>{ hints++; timeLeft=Math.max(0,timeLeft-60); hintSeen[st[0]]=lv+1; hud(); blip(500,.1,'triangle',.05); showHint(); }; }

/* ===== 자물쇠: 숫자 다이얼 ===== */
function digitLock(title, desc, n, ok, onOpen){
  let v=Array(n).fill(0);
  const draw=()=>{ $('dials').innerHTML=v.map((d,i)=>`<div class="dial"><button type="button" data-i="${i}" data-d="1" aria-label="${i+1}번째 숫자 올리기">▲</button><b>${d}</b><button type="button" data-i="${i}" data-d="-1" aria-label="${i+1}번째 숫자 내리기">▼</button></div>`).join(''); };
  openModal(`<div class="eb">자물쇠</div><h2>${title}</h2><p>${desc}</p><div id="dials" class="dials"></div><p id="lockmsg" class="src" role="status">숫자 키로 바로 입력해도 됩니다.</p><div class="row"><button id="lkOpen" type="button">열어 보기</button><button class="ghost" data-close type="button">물러나기</button></div>`,'lock');
  draw(); let cur=0;
  $('dials').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; const i=+b.dataset.i; v[i]=(v[i]+(+b.dataset.d)+10)%10; cur=i; blip(900,.03,'square',.04); draw(); };
  const kd=e=>{ if($('modal').hidden){ removeEventListener('keydown',kd); return; } if(/^Digit\d$/.test(e.code)){ v[cur]=+e.code.slice(5); cur=(cur+1)%n; blip(900,.03,'square',.04); draw(); } };
  addEventListener('keydown',kd);
  $('lkOpen').onclick=()=>{ if(v.join('')===ok){ removeEventListener('keydown',kd); blip(520,.08,'square',.1); blip(780,.25,'sine',.15,.08); closeModal(); onOpen(); } else penalty(20,'철컥. 열리지 않는다. (20초 줄어듦)'); }; }
