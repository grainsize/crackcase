/* ================= 게임 상태 ================= */
const TIME_LIMIT = 1800;
let inv = [], flags = {}, paused = true, started = false, timeLeft = TIME_LIMIT, miss = 0, hints = 0, finished = false, searching = null, timeUpSaid = false, DIFF = 'n';
try{ DIFF = localStorage.getItem('mt-diff')==='e' ? 'e' : 'n'; }catch(e){}
const $ = id => document.getElementById(id);
const ENG = () => DIFF==='e';
const ITEMS = {
  log:{n:'생존자 기록', d:'밤 11시 40분, 배의 오른쪽 앞부분이 빙산을 스쳤다. 가벼운 덜컥임과 몇 초간 긁히는 소리뿐이었다. 바닷물은 영하 2 ℃. 배는 2시간 40분 만에 가라앉았다.'},
  tongs:{n:'시료 집게', d:'잠수정 장비함에서 꺼낸 긴 집게. 진흙 속 작은 시료를 집을 수 있다.'},
  rivet:{n:'머리 잃은 리벳', d:'선수부 이음매 근처 진흙에서 주운 연철 리벳. 머리가 떨어져 나가고 몸통만 남았다.'},
  section:{n:'리벳 단면 스케치', d:'검은 슬래그 줄무늬가 빽빽하고, 머리 밑에서 결이 직각으로 꺾인다. 균열은 바로 그 꺾인 자리에서 났다.'},
  sonar:{n:'음파 영상', d:'길게 찢긴 구멍은 없다. 판과 판이 겹친 이음매를 따라 좁은 틈 여섯 개가 앞쪽 여섯 구획에 걸쳐 벌어졌고, 합치면 약 12 ft²(1.1 m²)다.'},
  flood:{n:'침수 계산', d:'1.1 m² 틈으로 수면 아래 약 6 m에서 물이 들어오면 처음엔 1분에 약 400 t. 안팎 수위 차가 줄며 평균 약 330 t/분이라 해도, 침몰까지 2시간 40분이면 약 5만 3천 t으로 배 자체의 무게(배수량 약 5만 2천 t)와 같은 규모다(가라앉는 데 꼭 이만큼 필요한 것은 아니다).', recon:true},
  compart:{n:'구획 설계', d:'방수 구획 16개 가운데 앞쪽 네 개까지는 물이 차도 뜨게 설계됐다. 여섯 개가 열렸다. 칸막이벽이 D·E 갑판까지만 올라가, 앞이 가라앉으면 물이 벽을 넘었다.'},
  chem:{n:'리벳 슬래그 분석', d:'좋은 연철의 슬래그는 2~3 %. 회수한 선수부 리벳 일부는 약 9 %로 서너 배였다. 머리에서는 슬래그 줄이 몸통과 직각으로 누워, 머리를 당기는 힘에 그 줄을 따라 쉽게 갈라진다. 선수의 휜 판에는 기계가 닿지 않아 손으로 박은 연철 리벳을 썼다.', recon:true},
  charpy:{n:'강판 충격 곡선', d:'타이태닉 선체 강판의 20 J 천이온도는 약 +32 ℃, 오늘날 A36 강은 약 −27 ℃. 그날 밤 바닷물 −2 ℃에서 선체 강판은 약 4 J로 유리처럼 깨지는 쪽이었다.', recon:true},
  steel:{n:'강판 성분 분석', d:'선체 강판 S 0.069 %, P 0.045 %, Mn/S 비 약 6.8(오늘날 A36은 약 15). 황이 많아 납작한 MnS 개재물이 줄지어 있고, 결정립과 펄라이트가 굵다. 그래도 1911년 당시 기준에 맞는 일반적인 좋은 선박용 강판이었다.'},
  plate:{n:'선체 조각 기록', d:'잔해밭 선체 조각의 깨진 가장자리가 평평하고 휜 흔적이 거의 없다. 그러나 이 조각은 빙산과 부딪힐 때가 아니라, 침몰하며 선미가 들려 선체가 위에서부터 끊어질 때 깨졌다.'}
};
const TOOLS=['tongs','rivet'];
const COMBOS={};
const CASE_TEXT='1912년 4월 14일 밤 11시 40분, 타이태닉호가 빙산을 스치고 2시간 40분 만에 가라앉았다. 지금 조사관은 해저 약 3,800 m 잔해밭에서 잠수정으로 회수한 시료를 들여다보고 있다. 물은 정확히 어디로, 왜 그렇게 빨리 들어왔을까.';
const HELP_MOVE='<p><b>이동</b>: WASD 또는 방향키, 달리기 Shift, 위로 Space. 휴대폰은 왼쪽 아래 조이스틱. 노란 표식 가까이에서 E·Enter를 누르거나 화면 아래 안내 문구를 클릭(휴대폰은 [조사]).</p><p><b>시점</b>: 화면을 드래그하면 돌아갑니다.</p>';
function noteFacts(){ const f=[];
  if(flags.myth) f.push(['1912년의 통설','빙산이 옆구리를 100 m 가까이 길게 찢었다. 하지만 그 구멍을 본 사람은 없었다.']);
  if(flags.speed) f.push(['기관 전령기','빙산 경고를 여러 번 받고도 거의 최고 속도로 달렸다. 부딪힌 이유는 설명하지만 물이 들어온 방식은 설명하지 못한다.']);
  return f; }
const ink='#2b1e12';
const ICO = {
  log:`<rect x="8" y="5" width="24" height="30" fill="#f6efdd" stroke="${ink}"/><path d="M12 12h16M12 17h16M12 22h12" stroke="${ink}"/><path d="M12 29l5-3 4 3 5-4" stroke="#2e86c1" fill="none"/>`,
  tongs:`<path d="M8 32L22 12M14 34L26 13" stroke="#6a6a6a" stroke-width="3"/><path d="M22 12l6-6M26 13l7-3" stroke="${ink}" stroke-width="2"/>`,
  rivet:`<rect x="17" y="12" width="7" height="22" fill="#5a4636" stroke="${ink}"/><path d="M14 12h13" stroke="${ink}" stroke-width="2" stroke-dasharray="2 2"/>`,
  section:`<rect x="5" y="5" width="30" height="30" fill="#f6efdd" stroke="${ink}"/><path d="M12 14q8-6 16 0v18H12z" fill="#b8a48a" stroke="${ink}"/><path d="M15 30V18M20 30V16M25 30V18" stroke="${ink}" stroke-width=".8"/><path d="M13 15q7-4 14 0" stroke="${ink}" stroke-width=".8" fill="none"/>`,
  sonar:`<rect x="4" y="8" width="32" height="24" fill="#04141a" stroke="#5fd0b0"/><path d="M8 20h24" stroke="#5fd0b0" opacity=".5"/><rect x="10" y="18" width="5" height="2" fill="#ff6a4a"/><rect x="18" y="22" width="6" height="2" fill="#ff6a4a"/><rect x="27" y="18" width="4" height="2" fill="#ff6a4a"/>`,
  flood:`<path d="M6 10h28v22H6z" fill="#f6efdd" stroke="${ink}"/><path d="M6 24q7-3 14 0t14 0V32H6z" fill="#2e86c1" opacity=".7"/><text x="9" y="19" font-size="7" fill="${ink}" font-family="serif">Q=CA√2gh</text>`,
  compart:`<path d="M4 26h32l-4 6H8z" fill="#5a6066" stroke="${ink}"/>${[9,14,19,24,29].map(x=>`<path d="M${x} 16v10" stroke="${ink}"/>`).join('')}<path d="M4 26V16h32v10" fill="none" stroke="${ink}"/><rect x="26" y="20" width="10" height="6" fill="#2e86c1" opacity=".6"/>`,
  chem:`<rect x="5" y="5" width="30" height="30" fill="#e8e2d2" stroke="${ink}"/>${[0,1,2,3,4].map(i=>`<path d="M${8+i*5} 30q1-10 0-22" stroke="#3a3028" stroke-width="1.4" fill="none"/>`).join('')}<circle cx="27" cy="12" r="5" fill="none" stroke="#8a2418" stroke-width="1.6"/>`,
  charpy:`<rect x="4" y="5" width="32" height="30" fill="#f6efdd" stroke="${ink}"/><path d="M8 30C18 30 20 29 23 20S28 10 33 10" fill="none" stroke="#8a2418" stroke-width="1.8"/><path d="M8 30C10 22 12 12 18 10H33" fill="none" stroke="#2e86c1" stroke-width="1.4"/>`,
  steel:`<path d="M8 5h18l6 6v24H8z" fill="#f6efdd" stroke="${ink}"/><text x="11" y="18" font-size="8" fill="${ink}" font-family="serif">Mn/S</text><path d="M11 24h4M17 26h6M12 29h8" stroke="#3a3028" stroke-width="1.6"/>`,
  plate:`<path d="M6 30l6-18 10 4 12-8v22z" fill="#6a4a36" stroke="${ink}"/><path d="M12 12l3 3-2 3 4 2" stroke="#d9d2c2" fill="none"/>`
};
const icon = (k,sz=40) => `<svg viewBox="0 0 40 40" width="${sz}" height="${sz}" aria-hidden="true">${ICO[k]||''}</svg>`;

const STAGES = [
 ['radio', ()=>flags.radio, '잠수정 무전기로 지원선과 교신해 그날 밤 기록을 받으세요.',
   ['잠수정 바로 옆 무전기입니다.','노란 표식 가까이에서 E나 Enter.']],
 ['sonar', ()=>has('sonar'), '선수 쪽 음파 탐지기로 진흙에 묻힌 오른쪽 옆판을 훑어 틈의 크기를 재세요.',
   ['선수는 잔해밭 먼 북쪽 끝입니다. 탐지기 막대를 끝까지 밀고 표를 채우세요.',()=>ENG()?'틈마다 길이(ft) × 폭(in)/12를 더하면 약 12 ft²입니다.':'표의 면적을 모두 더하면 약 12 ft²입니다.']],
 ['locker', ()=>flags.locker, '잠수정 장비함을 여세요. 번호는 음파로 잰 틈의 전체 면적(ft²)입니다.',
   ['두 자리 자물쇠입니다.','12.']],
 ['flood', ()=>has('flood'), '위치 표지 부표의 선박 공학자와 함께, 그 작은 틈으로 들어온 물의 양을 계산하세요.',
   [()=>ENG()?'Q = C·A·√(2gh), C≈0.6, A≈1.1 m², h≈6 m. 바닷물 1 m³ ≈ 1 t.':'그래프에서 틈 면적 1.1 m²에 해당하는 1분당 유입량을 읽으세요.','처음 약 400 t/분. 평균 330 t/분 × 160분 ≈ 5만 3천 t, 배 무게와 같은 규모의 물입니다.']],
 ['section', ()=>flags.section, '리벳 이음 강판 아래 진흙에서 리벳을 집어, 시편 상자에서 세로로 잘라 보세요.',
   ['장비함의 시료 집게로 진흙 속 리벳을 집으세요.','단면에서 결이 꺾이고 금이 간 곳이 리벳이 끊어지는 자리입니다.']],
 ['chem', ()=>has('chem'), '시편 상자의 현미경으로 리벳의 슬래그 양과 방향을 재세요.',
   [()=>ENG()?'격자 교점 100개 중 검은 슬래그 위에 떨어진 점의 수가 곧 부피 분율(%)입니다(점 계수법).':'두 사진의 검은 줄 양을 비교하세요. 좋은 연철은 2~3 %입니다.','선수부 리벳 약 9 %, 머리에서 줄이 몸통과 직각.']],
 ['case', ()=>flags.case, '분석 보고함을 여세요. 그날 밤 일어난 일을 순서대로 누르면 열립니다.',
   ['먼저 일어난 원인부터 차례로. 빙산이 판을 밀면 이음매가 밀리고, 리벳이 그 힘을 받습니다.','빙산 → 이음매가 밀림 → 리벳 머리 → 판 사이가 벌어짐 → 침수 → 선미가 들림 → 선체가 끊김.']],
 ['charpy', ()=>has('charpy')&&has('steel'), '지원선 실험실과 교신해 선체 강판과 오늘날 강판을 여러 온도에서 충격 시험하고 성분을 비교하세요.',
   ['보고함에서 나온 기준 시편이 있어야 비교할 수 있습니다.','타이태닉 강판 T20 ≈ +32 ℃, A36 ≈ −27 ℃. Mn/S 6.8 대 15.']],
 ['plate', ()=>has('plate'), '잔해밭의 큰 선체 조각에서 깨진 가장자리가 언제 생겼는지 판단하세요.',
   ['선수가 물에 차면 선미가 들리고, 선체가 거대한 보처럼 휩니다.','위쪽 갑판이 당겨져 위에서부터 끊어졌습니다.']],
 ['hear', ()=>finished, '잠수정 해치의 무전 단말로 원격 청문회를 여세요.',
   ['모자라면 잠시 휴정하고 더 조사해도 됩니다.','긴 상처엔 음파 영상, 작은 틈엔 침수 계산, 리벳은 문제없다엔 슬래그 분석, 강판 불량품엔 성분 분석, 빙산에 산산조각엔 선체 조각 기록, 교훈엔 구획 설계나 슬래그 분석.']]];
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
/* ===== 음파 탐사: 틈 여섯 개와 면적 ===== */
const SLITS=[[1,14,1.5],[2,20,2],[3,12,1.5],[4,18,2],[5,9,1.5],[6,10,1.5]];
function sonarGame(){
  if(has('sonar')) return say([['조사관','이미 훑었다. 틈 여섯 개, 합쳐 약 12 ft²였다.',420]]);
  const BH=[262,226,190,154,118,82,46], SL=[[268,58,16],[236,86,18],[198,58,20],[164,86,14],[126,58,18],[92,86,16]];
  let base='<rect width="300" height="150" fill="#04141a"/>';
  for(let i=0;i<17;i++) base+=`<line x1="0" x2="300" y1="${10+i*8}" y2="${10+i*8}" stroke="#2a6b66" stroke-opacity=".22"/>`;
  base+='<path d="M10 30 L250 30 Q290 32 292 70 Q290 108 250 112 L10 112 Z" fill="#0f3a3a" stroke="#5fd0b0" stroke-width="1.5"/>';
  for(const y of[58,86]) base+=`<line x1="10" x2="282" y1="${y}" y2="${y}" stroke="#5fd0b0" stroke-opacity=".5"/>`;
  BH.forEach(x=>base+=`<line x1="${x}" x2="${x}" y1="30" y2="112" stroke="#9fe8d8" stroke-width="1.4" stroke-dasharray="4 2"/>`);
  [292,...BH].forEach((x,i)=>{ const nx=[...BH,10][i]; if(i<7) base+=`<text x="${(x+nx)/2}" y="125" font-size="9" fill="#9fe8d8" text-anchor="middle">${i+1}</text>`; });
  base+='<text x="150" y="141" font-size="8.5" fill="#5fd0b0" text-anchor="middle">숫자: 뱃머리부터 센 방수 구획 번호 · 가로줄: 판 이음매</text>';
  const rows=SLITS.map(s=>`<tr><td>${s[0]}번 구획</td><td>${s[1]} ft</td><td>${s[2]} in</td><td>${ENG()?'?':(s[1]*s[2]/12).toFixed(2)+' ft²'}</td></tr>`).join('');
  openModal(`<div class="eb">음파 탐지기</div><h2>진흙 아래 오른쪽 옆판</h2><p>선수 오른쪽 옆판은 진흙에 묻혀 있다. 스캔 막대를 뱃머리에서 선미 쪽으로 끝까지 밀어 옆판을 훑으세요.</p>
   <svg id="sv" viewBox="0 0 300 150" style="width:100%;max-width:480px" role="img" aria-label="음파 영상">${base}<g id="slits"></g><line id="sweep" x1="292" x2="292" y1="26" y2="116" stroke="#ffe08a" stroke-width="2"/></svg>
   <label class="src" for="sweepR">스캔 위치</label><input id="sweepR" type="range" min="0" max="100" value="0" style="width:100%;max-width:480px;accent-color:#e2b257">
   <div id="sQ" hidden><table class="tt"><tr><th>구획</th><th>틈 길이</th><th>틈 폭</th><th>면적</th></tr>${rows}</table>
   <label style="display:block;margin:6px 0">틈을 모두 합친 면적은? <select id="sA"><option value="">고르기</option><option value="0">약 1.2 ft²</option><option value="1">약 12 ft² (1.1 m²)</option><option value="2">약 120 ft²</option><option value="3">약 1,000 ft² (100 m 길이의 상처)</option></select></label>
   <label style="display:block;margin:6px 0">틈은 왜 이음매를 따라 났을까? <select id="sB"><option value="">고르기</option><option value="0">빙산이 강판 한가운데를 뚫어서</option><option value="1">판과 판을 겹쳐 잇는 리벳이 빠지거나 끊어져 이음매가 벌어져서</option><option value="2">용접선이 녹아서</option></select></label></div>
   <p id="lockmsg" class="src" role="status">막대를 끝까지 밀어 보세요.</p><div class="row"><button type="button" id="sOk" hidden>기록하기</button><button class="ghost" data-close type="button">물러나기</button></div>`,'paper wide');
  let far=292;
  $('sweepR').oninput=e=>{ const x=292-(+e.target.value)/100*282; $('sweep').setAttribute('x1',x); $('sweep').setAttribute('x2',x); if(x<far){ far=x; blip(1200,.03,'sine',.03); }
    $('slits').innerHTML=SL.filter(s=>s[0]+s[2]>=far).map(([sx,sy,l])=>`<rect x="${sx}" y="${sy-2.5}" width="${l}" height="5" rx="2" fill="#ff6a4a"/>`).join('');
    if(far<20&&$('sQ').hidden){ $('sQ').hidden=false; $('sOk').hidden=false; $('lockmsg').textContent='길게 찢어진 곳은 없다. 이음매를 따라 좁은 틈만 여섯 개 줄지어 있다. 1912년 영국식 단위(ft, in)로 적었다.'; } };
  $('sOk').onclick=()=>{ const a=$('sA').value,b=$('sB').value; if(a===''||b==='') return $('lockmsg').textContent='모두 골라 주세요.';
    if(a!=='1'||b!=='1') return penalty(15,'다시 보세요. 면적은 길이 × 폭(in ÷ 12), 틈은 모두 가로 이음매 위에 있습니다. (15초 줄어듦)');
    closeModal(); flags.sonar=true; give('sonar'); }; }

/* ===== 침수 계산 ===== */
function floodGame(){
  if(has('flood')) return say([['지원선 · 선박 공학자','계산은 이미 끝났습니다.',280]]);
  if(!has('sonar')) return say([['지원선 · 선박 공학자','틈이 얼마나 큰지 먼저 재 오세요. 선수 쪽 음파 탐지기로요.',280]]);
  const X=a=>40+a*110, Y=q=>190-q*.32; let c=`<svg viewBox="0 0 330 210" class="chart" aria-label="틈 면적과 유입량"><path d="M40 20V190H320" stroke="${ink}" fill="none"/>`;
  [0,.5,1,1.5,2,2.5].forEach(a=>c+=`<text x="${X(a)}" y="204" font-size="9" text-anchor="middle">${a}</text>`); [0,100,200,300,400,500].forEach(q=>c+=`<text x="34" y="${Y(q)+3}" font-size="9" text-anchor="end">${q}</text>`);
  c+=`<path d="M${X(0)} ${Y(0)} L${X(1.4)} ${Y(390*1.4)}" stroke="#2e86c1" stroke-width="2"/><path d="M${X(1.1)} 190V${Y(429)}" stroke="${ink}" stroke-dasharray="2 3"/><text x="${X(1.1)+3}" y="185" font-size="9">1.1 m²</text><text x="180" y="13" font-size="10" text-anchor="middle">수면 아래 6 m 틈의 1분당 유입량(t) — 틈 면적(m²)</text></svg>`;
  openModal(`<div class="eb">위치 표지 부표 · 선박 공학자</div><h2>작은 틈, 많은 물</h2><p class="hand">"방수 구획 16개 가운데 앞쪽 네 개까지는 물이 차도 뜨게 설계했습니다. 그런데 틈은 여섯 구획에 걸쳐 있었지요. 문제는 그 작은 틈으로 물이 얼마나 빨리 들어왔느냐입니다."</p>
   ${ENG()?'<p class="hand">구멍으로 들어오는 유량 Q = C·A·√(2gh). 유출 계수 C ≈ 0.6, 틈 면적 A ≈ 1.1 m², 수면에서 틈까지 평균 깊이 h ≈ 6 m, g = 9.8 m/s². 바닷물 1 m³ ≈ 1 t.</p>':`<div class="charts">${c}</div>`}
   <label style="display:block;margin:6px 0">처음 1분 동안 들어온 물은? <select id="fA"><option value="">고르기</option><option value="0">약 40 t</option><option value="1">약 400 t</option><option value="2">약 4,000 t</option></select></label>
   <label style="display:block;margin:6px 0">물이 차서 바깥과 안의 수위 차가 줄면 유입량은? <select id="fB"><option value="">고르기</option><option value="0">그대로다</option><option value="1">줄어든다 (√h에 비례)</option><option value="2">늘어난다</option></select></label>
   <label style="display:block;margin:6px 0">평균 330 t/분이 2시간 40분 들어왔다면, 그 물은 배 무게(배수량 약 5만 2천 t)와 비교해 어떤가? <select id="fC"><option value="">고르기</option><option value="0">배 무게의 1/10쯤</option><option value="1">배 무게와 같은 규모다</option><option value="2">배 무게의 10배</option></select></label>
   <label style="display:block;margin:6px 0">칸막이벽이 맨 위 갑판까지 올라가지 않은 것이 왜 문제였나? <select id="fD"><option value="">고르기</option><option value="0">벽이 D·E 갑판까지만 올라가, 앞이 가라앉으면 물이 벽 위를 넘어 다음 칸으로 차례로 넘어가서</option><option value="1">벽이 무거워 배가 기울어서</option><option value="2">문제없었다</option></select></label>
   <p id="lockmsg" class="src" role="status"><span class="tag" style="margin:0 6px 0 0">재구성</span>깊이와 계수는 단순화한 값입니다.</p><div class="row"><button type="button" id="fOk">계산 확인</button><button class="ghost" data-close type="button">물러나기</button></div>`,'paper wide');
  $('fOk').onclick=()=>{ const v=['fA','fB','fC','fD'].map(i=>$(i).value); if(v.some(x=>x==='')) return $('lockmsg').textContent='모두 골라 주세요.';
    if(v.join()!=='1,1,1,0') return penalty(20,'다시 계산해 보세요. √(2×9.8×6) ≈ 10.8 m/s. (20초 줄어듦)');
    closeModal(); give(['flood','compart']); }; }

/* ===== 리벳 슬래그 ===== */
function slagGame(){
  if(has('chem')) return say([['조사관','슬래그 분석은 이미 마쳤다.',420]]);
  if(!flags.section) return startInspect();
  openModal(`<div class="eb">시편 상자 · 현미경</div><h2>리벳 몸통의 슬래그</h2><p>연철은 쇠와 유리 같은 슬래그가 함께 두들겨져 만들어진다. 회수한 선수부 리벳과, 같은 시대 좋은 연철(교량용)을 몸통 방향으로 잘라 닦았다. 검은 줄이 슬래그다. 붉은 십자는 격자 교점 100개다.</p>
   <div class="charts"><figure style="margin:0;text-align:center"><img src="img/c3_slag_T.jpg" alt="선수부 리벳 단면" style="width:220px;border:1px solid #b89b6a"><figcaption class="src">가: 선수부 리벳</figcaption></figure><figure style="margin:0;text-align:center"><img src="img/c3_slag_G.jpg" alt="좋은 연철 단면" style="width:220px;border:1px solid #b89b6a"><figcaption class="src">나: 좋은 연철</figcaption></figure></div>
   ${ENG()?`<label style="display:block;margin:6px 0">공학도: 점 계수법으로 "가"의 슬래그 부피 분율은? (슬래그 위에 떨어진 교점 수 ÷ 100) <select id="gP"><option value="">고르기</option><option value="0">약 3 %</option><option value="1">약 9 %</option><option value="2">약 30 %</option></select></label>`:''}
   <label style="display:block;margin:6px 0">"가"의 슬래그는 좋은 연철의 몇 배쯤? <select id="gA"><option value="">고르기</option><option value="0">비슷하다</option><option value="1">서너 배</option><option value="2">열 배 이상</option></select></label>
   <label style="display:block;margin:6px 0">단면 스케치에서 머리 쪽 슬래그 줄은 몸통과 직각으로 누웠다. 이음매가 벌어지며 머리를 잡아당기면? <select id="gB"><option value="">고르기</option><option value="0">줄이 힘을 받쳐 오히려 튼튼하다</option><option value="1">힘이 줄과 직각으로 걸려 줄을 따라 쉽게 갈라지고 머리가 떨어진다</option><option value="2">상관없다</option></select></label>
   <label style="display:block;margin:6px 0">왜 선수와 선미에만 연철 리벳을 썼을까? <select id="gC"><option value="">고르기</option><option value="0">연철이 강철보다 강해서</option><option value="1">휘어진 선수·선미 판에는 유압 리벳 기계가 들어가지 않아 손으로 박기 쉬운 연철을 써서</option><option value="2">값이 더 비싸 고급이라서</option></select></label>
   <p id="lockmsg" class="src" role="status">틀리면 20초가 줄어듭니다. <span class="tag" style="margin:0 6px 0 0">재구성</span>사진은 실제 측정 경향을 따라 그린 것입니다.</p><div class="row"><button type="button" id="gOk">분석 정리</button><button class="ghost" data-close type="button">물러나기</button></div>`,'paper wide');
  $('gOk').onclick=()=>{ const v=['gA','gB','gC'].map(i=>$(i).value), p=ENG()?$('gP').value:'1'; if(v.some(x=>x==='')||p==='') return $('lockmsg').textContent='모두 골라 주세요.';
    if(v.join()!=='1,1,1'||p!=='1') return penalty(20,'다시 보세요. 교점을 세고, 힘의 방향과 줄의 방향을 비교하세요. (20초 줄어듦)');
    closeModal(); give('chem'); }; }

/* ===== 그날 밤의 순서 ===== */
const SEQ=[['ice','빙산이 스침'],['shift','이음매가 밀림'],['head','리벳 머리가 떨어짐'],['seam','판 사이가 벌어짐'],['flood','여섯 구획에 물이 참'],['lift','선미가 들림'],['break','선체가 위에서부터 끊김']];
function seqLock(onOpen){
  const order=[3,0,6,2,5,1,4]; let pick=[];
  openModal(`<div class="eb">분석 보고함 자물쇠</div><h2>그날 밤의 순서</h2><p>지원선 야금학자의 그림 자물쇠다. "그날 밤 일어난 일을 먼저 일어난 것부터 차례로 누르시오."</p><div class="tiles" id="tiles">${order.map(i=>`<button type="button" class="tile" data-k="${i}"><span>${SEQ[i][1]}</span></button>`).join('')}</div><p id="lockmsg" class="src" role="status">누른 순서: 없음</p><div class="row"><button class="ghost" id="tReset" type="button">다시 누르기</button><button class="ghost" data-close type="button">물러나기</button></div>`,'lock');
  const upd=()=>{ $('lockmsg').textContent='누른 순서: '+(pick.length?pick.map(k=>SEQ[k][1]).join(' → '):'없음'); document.querySelectorAll('.tile').forEach(b=>b.classList.toggle('on',pick.includes(+b.dataset.k))); };
  $('tiles').onclick=e=>{ const b=e.target.closest('.tile'); if(!b||pick.includes(+b.dataset.k)) return; pick.push(+b.dataset.k); blip(600+pick.length*90,.06,'square',.06); upd();
    if(pick.length===7){ if(pick.join()==='0,1,2,3,4,5,6'){ blip(780,.3); closeModal(); onOpen(); } else { penalty(20); pick=[]; setTimeout(()=>{ if($('lockmsg')){ upd(); $('lockmsg').textContent='순서가 틀렸다. (20초 줄어듦)'; } },10); } } };
  $('tReset').onclick=()=>{ pick=[]; upd(); }; }

/* ===== 강판 충격 시험과 성분 ===== */
const CPT3={0:[4,70,40,14],1:[4,110,-16.6,12]};
const cp3=(k,T)=>{ const [l,u,t0,c]=CPT3[k]; return Math.max(2,l+(u-l)/2*(1+Math.tanh((T-t0)/c))); };
const PL3=[['타이태닉 선체 강판','#8a2418'],['오늘날 A36 강판','#2e86c1']];
function labGame(){
  if(has('charpy')&&has('steel')) return say([['지원선 · 야금학자','시험과 분석은 다 끝났습니다.',320]]);
  if(!flags.case) return say([['지원선 · 야금학자','비교할 오늘날 강판 시편과 성분표는 분석 보고함에 넣어 두었습니다. 그것부터 여시지요.',320]]);
  flags.cp3=flags.cp3||{}; let plate=0, T=0;
  const X=t=>40+(t+40)*2.8, Y=e=>200-e*1.5;
  const chart=()=>{ let p=`<svg viewBox="0 0 330 220" class="chart"><path d="M40 20V200H320" stroke="${ink}" fill="none"/>`; [-40,-20,0,20,40,60].forEach(t=>p+=`<text x="${X(t)}" y="214" font-size="9" text-anchor="middle">${t}</text>`); [0,40,80,120].forEach(e=>p+=`<text x="34" y="${Y(e)+3}" font-size="9" text-anchor="end">${e}</text>`);
    p+=`<path d="M40 ${Y(20)}H320" stroke="#8a2418" stroke-dasharray="4 3" opacity=".6"/><text x="318" y="${Y(20)-4}" font-size="9" text-anchor="end" fill="#8a2418">20 J</text><path d="M${X(-2)} 20V200" stroke="#2e86c1" stroke-dasharray="2 3"/><text x="${X(-2)+3}" y="30" font-size="9" fill="#2e86c1">바닷물 −2 ℃</text>`;
    [0,1].forEach(k=>{ const pts=Object.keys(flags.cp3).filter(s=>s.startsWith(k+'@')).map(s=>+s.split('@')[1]).sort((a,b)=>a-b); if(pts.length>1) p+=`<path d="M${pts.map(t=>X(t)+' '+Y(cp3(k,t))).join(' L')}" stroke="${PL3[k][1]}" stroke-width="1.6" fill="none"/>`; pts.forEach(t=>p+=`<circle cx="${X(t)}" cy="${Y(cp3(k,t))}" r="3.4" fill="${PL3[k][1]}"/>`); });
    return p+`<text x="180" y="12" font-size="10" text-anchor="middle">흡수 에너지(J) — 온도(℃)</text></svg>`; };
  const draw=()=>{ $('lpPl').innerHTML=PL3.map((p,i)=>`<button type="button" class="ghost${plate===i?' on':''}" data-p="${i}" style="border-color:${p[1]}">${p[0]}</button>`).join(''); $('lpT').textContent=(T>0?'+':'')+T+' ℃'; $('lpChart').innerHTML=chart();
    $('lpQ').hidden=![0,1].every(k=>Object.keys(flags.cp3).filter(s=>s.startsWith(k+'@')).length>=3); };
  openModal(`<div class="eb">지원선 실험실 · 원격 시험</div><h2>선체 강판, 무엇이 달랐나</h2><p>회수한 선체 강판과 오늘날 선박·구조용 A36 강판의 V 홈 시편을 여러 온도에서 쳐 보세요. 판마다 세 번 이상.</p>
   <div class="row" id="lpPl"></div><div class="row" style="align-items:center"><button type="button" class="ghost" id="lpDn">− 10 ℃</button><b id="lpT" style="min-width:70px;text-align:center"></b><button type="button" class="ghost" id="lpUp">+ 10 ℃</button><button type="button" id="lpHit">진자 떨어뜨리기</button></div>
   <div id="lpChart" class="charts"></div>
   <div id="lpQ" hidden><table class="tt"><tr><th>강판</th><th>C</th><th>Mn</th><th>P</th><th>S</th><th>Mn/S</th></tr><tr><td>타이태닉 선체</td><td>0.21</td><td>0.47</td><td>0.045</td><td>0.069</td><td>${ENG()?'?':'6.8'}</td></tr><tr><td>A36</td><td>0.20</td><td>0.55</td><td>0.012</td><td>0.037</td><td>${ENG()?'?':'14.9'}</td></tr></table>
   <label style="display:block;margin:6px 0">타이태닉 강판의 20 J 천이온도는? <select id="lA"><option value="">고르기</option><option value="0">−30 ℃ 안팎</option><option value="1">0 ℃ 안팎</option><option value="2">+30 ℃ 안팎</option></select></label>
   ${ENG()?`<label style="display:block;margin:6px 0">공학도: 두 강판의 Mn/S 비는? <select id="lM"><option value="">고르기</option><option value="0">타이태닉 6.8, A36 14.9</option><option value="1">타이태닉 14.9, A36 6.8</option><option value="2">둘 다 약 10</option></select></label>`:''}
   <label style="display:block;margin:6px 0">타이태닉 강판의 천이온도를 끌어올린 까닭으로 알맞은 것은? <select id="lB"><option value="">고르기</option><option value="0">탄소가 너무 적어서</option><option value="1">황·인이 많고 Mn/S가 낮아 납작한 MnS 개재물이 많고, 공랭으로 결정립과 펄라이트가 굵어서</option><option value="2">강판이 너무 두꺼워서</option></select></label>
   <label style="display:block;margin:6px 0">1911년 기준으로 이 강판은? <select id="lC"><option value="">고르기</option><option value="0">당시에도 규격 미달 불량품이었다</option><option value="1">당시 기준에 맞는 일반적인 좋은 선박용 강판이었다. 저온 취성을 몰랐을 뿐</option></select></label></div>
   <p id="lockmsg" class="src" role="status"></p><div class="row"><button type="button" id="lOk" hidden>정리하기</button><button class="ghost" data-close type="button">물러나기</button></div>`,'paper wide');
  draw();
  $('lpPl').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; plate=+b.dataset.p; draw(); };
  $('lpDn').onclick=()=>{ T=Math.max(-40,T-10); draw(); }; $('lpUp').onclick=()=>{ T=Math.min(60,T+10); draw(); };
  $('lpHit').onclick=()=>{ const E=cp3(plate,T); flags.cp3[plate+'@'+T]=1; blip(140,.25,'square',.12); $('lockmsg').textContent=`${PL3[plate][0]}, ${T} ℃: ${E.toFixed(0)} J.`; draw(); if(!$('lpQ').hidden) $('lOk').hidden=false; };
  $('lOk').onclick=()=>{ const v=['lA','lB','lC'].map(i=>$(i).value), m=ENG()?$('lM').value:'0'; if(v.some(x=>x==='')||m==='') return $('lockmsg').textContent='모두 골라 주세요.';
    if(v.join()!=='2,1,1'||m!=='0') return penalty(20,'다시 보세요. 곡선이 20 J 점선을 지나는 온도, 그리고 Mn ÷ S. (20초 줄어듦)');
    closeModal(); give(['charpy','steel']); }; }

/* ===== 선체 조각: 언제 깨졌나 ===== */
function plateGame(){
  if(has('plate')) return say([['조사관','이 조각은 이미 기록했다.',420]]);
  const sv=`<svg viewBox="0 0 300 120" class="chart" aria-label="침몰하며 휘는 선체"><path d="M0 70H300" stroke="#2e86c1" stroke-dasharray="3 3"/><path d="M20 60 L150 66 L285 40 L285 52 L150 80 L20 88Z" fill="#5a6066" stroke="${ink}"/><text x="40" y="104" font-size="9">선수(물이 참, 가라앉음)</text><text x="200" y="30" font-size="9">선미(들림)</text><text x="148" y="58" font-size="9" text-anchor="middle">?</text></svg>`;
  openModal(`<div class="eb">잔해밭 · 큰 선체 조각</div><h2>이 가장자리는 언제 깨졌나</h2><p>깨진 가장자리가 평평하고 휜 흔적이 거의 없다. 얼음물 속 강판이 유리처럼 깨진 모습이다. 그런데 이 조각은 선수와 선미 사이, 배가 두 동강 난 자리에서 나왔다.</p><div class="charts">${sv}</div>
   <label style="display:block;margin:6px 0">선수에 물이 차고 선미가 들리면, 배 한가운데 선체는? <select id="pA"><option value="">고르기</option><option value="0">위쪽 갑판이 당겨지고 바닥이 눌린다</option><option value="1">위쪽 갑판이 눌리고 바닥이 당겨진다</option><option value="2">아무 힘도 받지 않는다</option></select></label>
   <label style="display:block;margin:6px 0">그렇다면 이 조각의 취성 파괴는? <select id="pB"><option value="">고르기</option><option value="0">빙산이 부딪힐 때 옆판이 산산조각 난 흔적</option><option value="1">침몰 막바지, 선체가 위에서부터 끊어질 때의 흔적. 물이 들어온 길과는 다르다</option></select></label>
   <p id="lockmsg" class="src" role="status"></p><div class="row"><button type="button" id="pOk">기록하기</button><button class="ghost" data-close type="button">물러나기</button></div>`,'paper wide');
  $('pOk').onclick=()=>{ const a=$('pA').value,b=$('pB').value; if(a===''||b==='') return $('lockmsg').textContent='모두 골라 주세요.';
    if(a!=='0'||b!=='1') return penalty(15,'다시 보세요. 양 끝이 다르게 떠 있는 긴 보를 떠올려 보세요. (15초 줄어듦)');
    closeModal(); give('plate'); }; }

function verdict(){
  const tl=Math.max(0,timeLeft), score=Math.max(10,Math.min(100,Math.round(60+40*tl/TIME_LIMIT)-miss*3-hints*4+(ENG()?5:0)));
  try{ const k='mt-score-3'; if(score>(+localStorage.getItem(k)||0)) localStorage.setItem(k,score); localStorage.setItem('mt-done-3','1'); }catch(e){}
  openModal(`<div class="eb">${score>=90?'수석 조사관':score>=70?'조사관':'수습 조사관'} · ${ENG()?'공학도':'일반'}</div><div class="score">${score}<span style="font-size:1rem;opacity:.7"> / 100점</span></div>
    <p>걸린 시간 ${fmt(TIME_LIMIT-tl)}${timeLeft<=0?' (제한 시간 초과)':''} · 실수 ${miss}번 · 힌트 ${hints}번</p>
    <div class="fb"><b>물이 들어온 길 · 이음매</b><br>길게 찢긴 상처는 없었습니다. 판을 겹쳐 잇는 이음매를 따라 좁은 틈 여섯 개, 합쳐 약 1.1 m². 그 틈으로도 처음엔 1분에 수백 톤씩, 2시간 40분 동안 배 무게와 같은 규모의 물이 들어왔습니다.</div>
    <div class="fb"><b>리벳 · 슬래그와 방향</b><br>휘어진 선수의 판에는 손으로 박은 연철 리벳을 썼고, 그중 일부는 슬래그가 보통의 서너 배였습니다. 머리에서 슬래그 줄이 몸통과 직각으로 누워, 이음매가 벌어지며 머리를 당기자 줄을 따라 갈라졌습니다.</div>
    <div class="fb"><b>강판 · 얼음물 속 취성</b><br>선체 강판은 황이 많고 Mn/S가 낮아 천이온도가 높았고, −2 ℃ 바닷물에서 약 4 J로 깨지는 쪽이었습니다. 다만 당시 기준에 맞는 일반적인 좋은 강판이었고, 이 취성은 주로 침몰 막바지 선체가 끊어질 때 드러났습니다.</div>
    <div class="fb"><b>교훈 · 재료와 설계를 함께</b><br>네 구획까지만 버티게 한 설계, 맨 위까지 닿지 않은 칸막이벽, 고르지 않은 리벳 품질, 저온 인성에 대한 무지가 겹쳤습니다. 하나의 '범인'보다 여러 약점의 겹침이 비극을 만들었습니다.</div>
    <h3 style="margin-top:16px">실제로는 어떻게 되었나</h3><p>1985년 해저에서 발견된 뒤, 1996년 음파 조사로 선수 오른쪽 옆판의 손상이 길게 찢긴 상처가 아니라 이음매를 따라 난 여섯 개의 좁은 틈이며, 합친 면적이 1912년 설계자 와일딩이 추정한 약 12 ft²(1.1 m²)와 비슷하다는 것이 확인되었습니다. 1998년 미주리 대학 롤라 캠퍼스 연구진은 선체 강판의 Mn/S 비가 6.8로 낮고 −2 ℃에서 충격 에너지가 약 4 J임을, 미국 국립표준기술연구소(NIST)의 포크(T. Foecke)는 연철 리벳의 슬래그가 많고 머리에서 방향이 꺾여 있음을 보고했습니다. 리벳 가설은 지금도 논쟁이 이어지고 있습니다.</p>
    <p class="src"><span class="tag" style="margin:0 6px 0 0">재구성</span>틈 하나하나의 크기, 유입 계산의 깊이와 계수, 충격 곡선의 모양, 슬래그 사진, 대사는 게임을 위해 만든 것입니다. 자료: <a href="https://tms.org/pubs/journals/jom/9801/felkins-9801.html">Felkins, Leighly, Jankovic (1998), JOM 50(1)</a> · <a href="https://www.nist.gov/node/607356">Foecke (1998), NISTIR 6118</a> · McCarty & Foecke (2008), What Really Sank the Titanic</p>
    <div class="row"><a class="btnlink ghost" href="index.html">사건 목록</a><button id="again" type="button" class="ghost">처음부터 다시</button></div>`,'paper');
  $('again').onclick=()=>location.reload(); }
