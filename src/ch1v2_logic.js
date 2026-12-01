/* ================= 게임 상태 ================= */
const TIME_LIMIT = 1800;
let inv = [], flags = {}, paused = true, started = false, timeLeft = TIME_LIMIT, miss = 0, hints = 0, finished = false, searching = null, timeUpSaid = false, DIFF = 'n';
try{ DIFF = localStorage.getItem('mt-diff')==='e' ? 'e' : 'n'; }catch(e){}
const $ = id => document.getElementById(id);
const ENG = () => DIFF==='e';
const ITEMS = {
  matches:{n:'성냥갑', d:'기관사 공구함에 있던 황린 성냥. 몇 개비 남지 않았다.'},
  lamp:{n:'기름 램프', d:'역무실 벽에 걸려 있던 손램프. 기름은 차 있는데 불이 꺼져 있다.'},
  lamplit:{n:'켜진 램프', d:'불을 붙인 손램프. 어두운 곳을 밝힐 수 있다.'},
  key:{n:'창고 열쇠', d:'역무실 금고에서 꺼낸 증거 창고 열쇠.'},
  lens:{n:'확대경', d:'기술자가 떨어뜨린 놋쇠 확대경. 렌즈는 멀쩡하다.'},
  ledger:{n:'운행 장부', d:'사고 열차 선두 기관차 Matthieu-Murray는 약 3만 km를 달렸다. 바퀴(지름 1.5 m)는 약 637만 번 돌았고, 바퀴가 한 번 돌 때마다 차축 표면의 굽힘도 한 번 뒤집힌다.', recon:true},
  sketch:{n:'파단면 스케치', d:'시작점은 저널 어깨 모서리의 표면. 거기서 물결 줄무늬(비치 마크)가 퍼지며 균열이 자랐고, 단면의 약 1/5만 남았을 때 한 번에 끊어졌다.'},
  memo:{n:'기술자 의견서', d:'부러진 차축은 늘 지름이 갑자기 줄어드는 모서리에서 끊어졌다. 차축마다 달린 거리를 적어 두었다가 정해진 거리에서 바꾸자는 의견.', recon:true},
  gear:{n:'놋쇠 톱니바퀴', d:'서류함 바닥에 굴러다니던 톱니바퀴. 창고의 손잡이 모형에서 빠진 부품 같다.'},
  crank:{n:'회전 굽힘 메모', d:'휘어진 채 도는 축의 표면 한 점은 한 바퀴마다 당겨졌다가 눌린다. 하중은 크지 않아도 끝없이 반복된다.'},
  growth:{n:'균열 성장 기록', d:'균열 깊이가 4배가 되면 ΔK는 2배, 한 바퀴에 자라는 길이는 8배. 파리 법칙 지수 m ≈ 3. 0.5 mm에서 끊어질 때까지 약 400만 회, 그중 4분의 3이 균열이 5 mm도 안 될 때 지나갔다. 나머지 약 240만 회는 균열이 생겨나는 데 걸렸다.', recon:true},
  design:{n:'모서리 시험 기록', d:'같은 쇠라도 모서리가 날카로우면 응력이 몇 배로 몰려 견딤 한계를 넘는다. 큰 곡선(반지름 12 mm) 모서리만 한계 아래로 내려온다. 더 단단한 쇠로 바꿔도 날카로운 모서리는 버티지 못한다.', recon:true}
};
const ink='#2b1e12';
const ICO = {
  matches:`<rect x="7" y="14" width="26" height="16" rx="2" fill="#8a2418"/><rect x="10" y="17" width="20" height="10" fill="#e9dcc0"/><path d="M14 22h12" stroke="${ink}" stroke-width="1.5"/><rect x="24" y="5" width="2" height="12" fill="#c9a06a" transform="rotate(25 25 11)"/><circle cx="28" cy="6" r="2.2" fill="#b1361e"/>`,
  lamp:`<path d="M14 9h12M20 5v4" stroke="${ink}" stroke-width="2" fill="none"/><path d="M13 12h14l-2 16H15z" fill="#d9e4e8" stroke="${ink}" stroke-width="1.6"/><rect x="11" y="28" width="18" height="6" rx="1.5" fill="#b08a3a" stroke="${ink}" stroke-width="1.4"/>`,
  lamplit:`<circle cx="20" cy="20" r="15" fill="#ffd36b" opacity=".45"/><path d="M14 9h12M20 5v4" stroke="${ink}" stroke-width="2" fill="none"/><path d="M13 12h14l-2 16H15z" fill="#ffe7a8" stroke="${ink}" stroke-width="1.6"/><path d="M20 26c-3-3-2-6 0-9 2 3 3 6 0 9z" fill="#e2781e"/><rect x="11" y="28" width="18" height="6" rx="1.5" fill="#b08a3a" stroke="${ink}" stroke-width="1.4"/>`,
  key:`<circle cx="12" cy="20" r="6" fill="none" stroke="${ink}" stroke-width="3"/><path d="M18 20h16M29 20v6M33 20v5" stroke="${ink}" stroke-width="3"/>`,
  lens:`<circle cx="16" cy="16" r="9" fill="#cfe0ea" stroke="#9a7a2a" stroke-width="3"/><path d="M23 23l10 10" stroke="#5a3a1e" stroke-width="5" stroke-linecap="round"/>`,
  ledger:`<rect x="9" y="6" width="22" height="28" rx="2" fill="#5a2a1a" stroke="${ink}" stroke-width="1.4"/><rect x="12" y="6" width="2" height="28" fill="#3a1a0e"/><rect x="16" y="11" width="12" height="5" fill="#e9dcc0"/>`,
  sketch:`<rect x="6" y="5" width="28" height="30" fill="#f6efdd" stroke="${ink}" stroke-width="1.2"/><circle cx="20" cy="20" r="10" fill="none" stroke="${ink}" stroke-width="1.4"/><path d="M10 22a7 7 0 0 1 6-8M10 22a11 11 0 0 1 10-11" fill="none" stroke="#8a2418" stroke-width="1"/><circle cx="10.5" cy="22" r="1.5" fill="#8a2418"/>`,
  memo:`<path d="M8 6h18l6 6v22H8z" fill="#f6efdd" stroke="${ink}" stroke-width="1.3"/><path d="M12 15h14M12 19h14M12 23h10" stroke="${ink}" stroke-width="1"/><circle cx="26" cy="29" r="4" fill="#a3261a"/>`,
  gear:`<g fill="#c9a04a" stroke="${ink}" stroke-width="1.2"><circle cx="20" cy="20" r="9"/>${Array.from({length:10},(_,i)=>`<rect x="18" y="5" width="4" height="6" transform="rotate(${i*36} 20 20)"/>`).join('')}</g><circle cx="20" cy="20" r="3" fill="#f6efdd" stroke="${ink}"/>`,
  crank:`<rect x="5" y="17" width="26" height="6" fill="#6a6a6a" stroke="${ink}"/><circle cx="18" cy="17" r="2.5" fill="#e04a3a"/><path d="M31 20h4v9" stroke="${ink}" stroke-width="2.5" fill="none"/><path d="M8 11c4-4 10-4 14 0" fill="none" stroke="#8a2418" stroke-width="1.4" marker-end=""/>`,
  growth:`<rect x="5" y="5" width="30" height="30" fill="#f6efdd" stroke="${ink}" stroke-width="1.2"/><path d="M9 31L31 9" stroke="#8a2418" stroke-width="1.8"/><circle cx="13" cy="27" r="2" fill="${ink}"/><circle cx="20" cy="20" r="2" fill="${ink}"/><circle cx="27" cy="13" r="2" fill="${ink}"/>`,
  design:`<rect x="5" y="5" width="30" height="30" fill="#f6efdd" stroke="${ink}" stroke-width="1.2"/><path d="M9 9v22h22" stroke="${ink}" stroke-width="1.2" fill="none"/><path d="M10 11 L20 22 L30 22" stroke="#8a2418" stroke-width="1.6" fill="none"/><path d="M10 25h20" stroke="${ink}" stroke-dasharray="2 2"/>`
};
const icon = (k,sz=40) => `<svg viewBox="0 0 40 40" width="${sz}" height="${sz}" aria-hidden="true">${ICO[k]||''}</svg>`;
const has = k => inv.includes(k);
function take(k){ inv=inv.filter(x=>x!==k); }
function give(k, quiet){ const ks=[].concat(k).filter(x=>!has(x)); if(!ks.length) return; inv.push(...ks); hud(); blip(660,.16); blip(990,.3,'sine',.16,.12); if(quiet) return;
  openModal(`<div class="eb">수첩에 붙임</div>`+ks.map(x=>`<div class="got">${icon(x,64)}<div><h2>${ITEMS[x].n}${ITEMS[x].recon?'<span class="tag">재구성</span>':''}</h2><p>${ITEMS[x].d}</p></div></div>`).join('')+`<div class="row"><button data-close type="button">계속</button></div>`,'paper'); }

/* ===== 진행 단계 (목표 문구와 힌트는 같은 표에서 나온다) ===== */
const STAGES = [
 ['witness', ()=>flags.witness, '사고를 겪은 승객을 찾아 이야기를 들어 보세요.',
   ['출발 지점 앞쪽, 팔에 붕대를 감은 승객에게 말을 거세요.','노란 표식이 있는 사람이나 물건을 탭하면 그 앞까지 걸어가 바로 조사합니다.']],
 ['board', ()=>flags.board&&flags.alm, '사고 열차가 어느 것인지 알아내세요. 운행표와 해 지는 시각이 필요합니다.',
   ['운행표는 출발 지점 게시판에, 해 지는 시각은 역무실 벽에 붙은 달력에 있습니다.','달력의 해 지는 시각에서 두 시간을 빼고, 그 무렵 기관차 두 대(●●)로 떠난 열차를 찾으세요.']],
 ['office', ()=>flags.office, '역무실 문을 여세요. 자물쇠 번호는 사고 열차의 번호입니다.',
   ['역무실은 운행표 게시판에서 선로를 따라 남쪽으로 내려가, 열차 꼬리 너머에 있는 작은 돌집입니다. BUREAU DE GARE 이정표를 따라가거나 지도(M)를 보세요.','5월 8일 해 지는 시각은 19시 23분. 두 시간 전쯤 기관차 두 대로 떠난 열차는 17시 30분 열차, 번호는 527입니다.']],
 ['safe', ()=>flags.safe, '역무실 금고를 여세요. 금고에 붙은 쪽지가 번호를 알려 줍니다.',
   [()=>ENG()?'장부에서 선두 기관차의 달린 거리와 바퀴 지름을 찾으세요. 바퀴가 한 번 돌면 둘레(π×지름)만큼 갑니다.':'장부에서 선두 기관차의 달린 거리와 바퀴 지름을 찾고, 벽의 환산표에서 둘이 만나는 칸을 읽으세요.',
    ()=>ENG()?'30,000 km ÷ (3.14 × 1.5 m) ≈ 6,366,000번. 만 번 단위로 반올림하면 637입니다.':'Matthieu-Murray는 3만 km, 바퀴 1.5 m. 환산표의 그 칸은 637만 번, 금고 번호는 637입니다.']],
 ['toolbox', ()=>has('matches')||has('lamplit')||flags.lampLit, '기관차 옆 공구함에서 불 붙일 것을 찾으세요. 번호는 사고 열차의 출발 시각입니다.',
   ['공구함은 부서진 기관차 오른쪽 옆에 있습니다.','출발 시각 17시 30분, 네 자리로 1730입니다.']],
 ['lamp', ()=>has('lamplit')||flags.lampLit, '창고 안은 캄캄합니다. 수첩에서 램프와 성냥을 함께 골라 불을 붙이세요.',
   ['램프는 역무실 벽에 걸려 있습니다. 둘 다 가졌다면 수첩(N)의 소지품 칸에서 두 개를 차례로 누르세요.','수첩 → 소지품 → 기름 램프와 성냥갑을 차례로 누르고 [함께 쓰기].']],
 ['shed', ()=>flags.shed, '금고에서 나온 열쇠로 증거 창고 문을 여세요.',
   ['증거 창고는 선로 왼쪽, 불탄 객차 뒤편의 나무 창고입니다.','창고 문 앞에서 조사하면 열쇠가 자동으로 쓰입니다.']],
 ['lens', ()=>has('lens')||flags.origin, '파단면을 들여다볼 확대경이 필요합니다. 철도 기술자가 무언가 잃어버렸다고 합니다.',
   ['철도 기술자는 선로 뒤쪽 끝에 있습니다. 그가 확대경을 어디서 떨어뜨렸는지 들어 보세요.','불탄 객차 옆 잔해 더미를 뒤지면 확대경이 나옵니다.']],
 ['axle', ()=>flags.origin, '창고 안 부러진 차축 두 조각을 맞춰 보고, 파단면에서 시작점·줄무늬·최종 파단부를 짚으세요.',
   ['두 조각은 서로 거울에 비친 모양입니다. 홈(키 홈)과 녹 자국이 같은 자리에서 만나도록 돌려 보세요.','시작점은 줄무늬가 동심원처럼 모여드는 가장자리, 최종 파단부는 반대편의 거칠고 반짝이는 곳입니다.']],
 ['chest', ()=>flags.chest, '서기 천막의 서류함을 여세요. 뚜껑의 사진 다섯 장을 부서진 순서대로 누르면 열립니다.',
   ['파단면 스케치를 떠올리세요. 균열은 표면의 작은 점에서 시작해, 줄무늬를 남기며 자라고, 마지막에 거칠게 끊어집니다.','순서: 매끈한 모서리 → 작은 점 → 줄무늬 한두 겹 → 줄무늬가 단면 대부분 → 거친 면이 드러남.']],
 ['crank', ()=>flags.crank, '창고의 손잡이 모형을 고쳐 돌려 보세요. 빠진 부품이 있습니다.',
   ['서류함에서 나온 톱니바퀴를 창고의 회전 굽힘 모형에 끼우세요.','모형을 돌리며 빨간 점이 휜 바깥쪽(당김)과 안쪽(누름)을 오가는 것을 보세요.']],
 ['design', ()=>has('design'), '시험소 천막에서 모서리 시험 기록을 읽고, 끊어지지 않았을 모서리 모양을 고르세요.',
   [()=>ENG()?'바탕 응력 50 MPa에 응력집중계수 Kt를 곱한 값이 견딤 한계(110 MPa)보다 낮아야 합니다. Kt는 r/d로 그래프에서 읽습니다.':'각 모양의 Kt에 50을 곱해 보세요. 그 값이 그래프의 견딤 한계 110보다 낮아야 끝없이 돌아도 끊어지지 않습니다.',
    '날카로운 모서리 2.9×50=145, 살짝 다듬은 모서리 2.4×50=120, 큰 곡선 1.5×50=75. 단단한 쇠는 한계가 130으로 올라도 145를 못 버팁니다. 답은 큰 곡선.']],
 ['growth', ()=>has('growth'), '시험소 천막의 균열 성장 기록으로, 균열이 자라는 데 걸린 회전수를 구하세요.',
   [()=>ENG()?'da/dN = C(ΔK)^m을 0.5 mm부터 50 mm까지 적분하세요. m=3이면 N = 2/(C(YΔσ√π)³)·(a₀^−½ − a_f^−½).':'균열 깊이가 4배(10→40 mm)면 ΔK는 2배입니다. 그때 간격이 몇 배가 되는지 보세요.','m ≈ 3, 약 400만 회. 637만 회에서 빼면 약 240만 회가 균열이 생겨나는 데 걸렸습니다.']],
 ['hear', ()=>finished, '조사위원회 천막에서 청문회를 여세요. 엉터리 주장마다 알맞은 증거를 내밀어 뒤집어야 합니다.',
   ['주장과 정면으로 부딪치는 증거를 고르세요. 모자라면 잠시 휴정하고 더 조사해도 됩니다.','과속에는 스케치, 결정화에는 회전 굽힘 메모, 몇 해밖에에는 장부, 불량품에는 의견서, 단단한 쇠에는 모서리 시험 기록, 대책에는 의견서나 균열 성장 기록이 맞섭니다.']]];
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
const COMBOS = { 'lamp+matches':'lamplit' };
let noteTab='inv', noteSel=[];
function showNote(tab){ if(tab) noteTab=tab; noteSel=[];
  const tabs=[['inv','소지품'],['clue','단서 판'],['case','사건 기록']];
  let body='';
  if(noteTab==='inv'){
    const slots=inv.map(k=>`<button type="button" class="slot" data-k="${k}">${icon(k,42)}<span>${ITEMS[k].n}</span></button>`).join('')+Array.from({length:Math.max(0,8-inv.length)},()=>`<div class="slot empty"></div>`).join('');
    body=`<div class="slots" id="slots">${slots}</div><div id="ndetail" class="ndetail">물건을 누르면 자세히 볼 수 있습니다. 두 개를 차례로 누르면 함께 쓸 수 있습니다.</div><div class="row"><button type="button" id="nCombine" disabled>함께 쓰기</button></div>`;
  } else if(noteTab==='clue'){
    const cl=inv.filter(k=>!['matches','lamp','lamplit','key','lens','gear'].includes(k));
    const facts=[]; if(flags.witness) facts.push(['승객의 증언','앞 기관차가 갑자기 주저앉았다. 기관차 두 대가 끌던 열차, 해 지기 두 시간쯤 전에 떠났다.']);
    if(flags.board) facts.push(['운행표','15:30 Nº312 ●● / 17:00 Nº418 ● / 17:30 Nº527 ●● ★ / 18:00 Nº634 ●● ★ / 19:00 Nº709 ●']);
    if(flags.alm) facts.push(['달력','5월 8일 해 뜨는 시각 4시 29분, 해 지는 시각 19시 23분.']);
    if(flags.eng) facts.push(['기술자의 주장','진동 때문에 쇠가 \'결정화\'됐다고 한다. 정말일까?']);
    body=`<div class="pins">${facts.concat(cl.map(k=>[ITEMS[k].n,ITEMS[k].d])).map((f,i)=>`<div class="pin" style="--r:${((i*37)%7-3)*.6}deg"><b>${f[0]}</b><br>${f[1]}</div>`).join('')||'<p>아직 붙인 단서가 없습니다.</p>'}</div>`;
  } else {
    body=`<p class="hand">1842년 5월 8일 저녁, 베르사유에서 파리로 가던 축제 열차. 선두 기관차의 앞 차축이 부러져 열차가 주저앉고 불이 났다. 객실 문은 밖에서 잠겨 있었다.</p><p class="hand">지금 할 일: <b>${goalText()}</b></p><p class="src">난이도: ${ENG()?'공학도':'일반'} · 실수 ${miss}번 · 힌트 ${hints}번</p>`;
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
      noteSel.forEach(take); if(out==='lamplit') flags.lampLit=true; blip(300,.5,'sawtooth',.03); give(out); }; } }
function showHelp(){
  openModal(`<div class="eb">조작법</div><h2>현장을 돌아다니는 방법</h2><p><b>이동</b>: 가고 싶은 곳을 탭(클릭)하면 길을 찾아 걸어갑니다. 노란 표식을 탭하면 그 앞까지 가서 바로 조사합니다. 키보드 WASD도 됩니다.</p><p><b>시점</b>: 화면을 드래그하면 돌아가고 위아래로 끌면 높이가 바뀝니다. 두 손가락이나 휠로 가까이·멀리.</p><p><b>수첩(N)</b>: 소지품을 보고, 두 물건을 함께 쓰고, 단서 판을 확인합니다. <b>힌트(H)</b>: 조수의 쪽지. 볼 때마다 1분이 줄어듭니다.</p><p><b>규칙</b>: 제한 시간 30분. 자물쇠를 틀리면 시간이 줄어듭니다. 시간이 다 돼도 계속할 수 있지만 점수가 낮아집니다.</p><p class="src">인물, 나무, 소품 3D 모델: Quaternius (CC0). 엔진: three.js. 글꼴: Noto Serif KR, Pretendard (SIL Open Font License 1.1).</p><div class="row"><button data-close type="button">닫기</button></div>`); }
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

/* ===== 문서 ===== */
function timetable(){ flags.board=true; hud();
  openModal(`<div class="eb">출발 지점 게시판</div><h2>운행표</h2><p>베르사유 좌안역 → 파리 · 1842년 5월 8일 일요일</p>
   <table class="tt"><tr><th>열차</th><th>출발</th><th>기관차</th><th>비고</th></tr>${TRAINS.map(t=>`<tr><td>Nº ${t[0]}</td><td>${t[1].replace(' h ',':')}</td><td>${'●'.repeat(t[2])} ${t[2]}대</td><td class="fete">${t[3]?'★ 분수 축제 특별 열차':''}</td></tr>`).join('')}</table>
   <p class="src">●● 는 기관차 두 대가 앞에서 끄는 열차입니다.</p><div class="row"><button data-close type="button">닫기</button></div>`,'paper'); }
function almanac(){ flags.alm=true; hud();
  openModal(`<div class="eb">역무실 벽</div><h2>1842년 달력 · 5월</h2><table class="tt"><tr><th>날짜</th><th>해 뜸</th><th>해 짐</th></tr><tr><td>5월 7일</td><td>4:30</td><td>19:21</td></tr><tr class="hl"><td>5월 8일</td><td>4:29</td><td>19:23</td></tr><tr><td>5월 9일</td><td>4:27</td><td>19:24</td></tr></table><p class="src">파리 지방시 기준.</p><div class="row"><button data-close type="button">닫기</button></div>`,'paper'); }
function ledgerDoc(){ flags.readLedger=true; hud();
  openModal(`<div class="eb">역무실 책상</div><h2>기관차 운행 장부</h2><p>사고 열차 Nº 527 · 선두 <b>Matthieu-Murray</b>, 뒤 <b>Éclair</b></p>
   <table class="tt"><tr><th>기관차</th><th>달린 거리</th><th>바퀴 지름</th></tr><tr><td>Matthieu-Murray</td><td>30,000 km</td><td>1.5 m</td></tr><tr><td>Éclair</td><td>20,000 km</td><td>1.8 m</td></tr><tr><td>Le Rapide</td><td>10,000 km</td><td>1.2 m</td></tr></table>
   <p class="src"><span class="tag" style="margin:0 6px 0 0">재구성</span>장부의 숫자는 게임을 위해 만든 것입니다.</p><div class="row"><button data-close type="button">닫기</button></div>`,'paper'); }
function convTable(){
  if(ENG()) return openModal(`<div class="eb">역무실 벽</div><h2>역장의 메모</h2><p class="hand">"바퀴가 한 번 돌면 바퀴 둘레(π × 지름)만큼 간다. 차축도 그만큼 돈다."</p><p class="hand">"금고 번호는 만 번 단위로 반올림해서."</p><p class="src">공학도 난이도에서는 환산표가 찢겨 있습니다. 직접 계산하세요.</p><div class="row"><button data-close type="button">닫기</button></div>`,'paper');
  const D=[[1.2,[265,531,796]],[1.5,[212,424,637]],[1.8,[177,354,531]]];
  openModal(`<div class="eb">역무실 벽</div><h2>바퀴 회전수 환산표</h2><p>달린 거리에 따라 바퀴가 돈 횟수 (단위: 만 번)</p><table class="tt"><tr><th>바퀴 지름</th><th>1만 km</th><th>2만 km</th><th>3만 km</th></tr>${D.map(([d,r])=>`<tr><td>${d} m</td>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table><div class="row"><button data-close type="button">닫기</button></div>`,'paper'); }

/* ===== 자물쇠: 사진 다섯 장 순서 ===== */
function photo(st){ const cx=30,cy=30,R=24, ox=7, oy=34; let g=`<rect width="60" height="60" fill="#3b3126"/><defs><clipPath id="cp${st}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs><circle cx="${cx}" cy="${cy}" r="${R}" fill="#8b8378"/><g clip-path="url(#cp${st})">`;
  const rr2=[0,0,9,20,36,44][st];
  if(st>=2){ g+=`<circle cx="${ox}" cy="${oy}" r="${rr2}" fill="#5f5a52"/>`; for(let r=5;r<rr2;r+=st>=4?6:5) g+=`<circle cx="${ox}" cy="${oy}" r="${r}" fill="none" stroke="#2c2924" stroke-width=".8"/>`; }
  if(st===5){ for(let i=0;i<46;i++){ const a=(i*47)%360*Math.PI/180, d=8+(i*13)%14; const x=cx+Math.cos(a)*d*.6+10, y=cy+Math.sin(a)*d*.6-8; g+=`<rect x="${x}" y="${y}" width="2.4" height="2.4" fill="${i%3?'#d8d4c8':'#f4f1e6'}" transform="rotate(${i*29} ${x} ${y})"/>`; } }
  g+=`</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#1d1a16" stroke-width="2"/>`;
  if(st===1) g+=`<path d="M5 40 L9 33" stroke="#1d1a16" stroke-width="1.4"/><circle cx="7" cy="34" r="1.6" fill="#c0392b"/>`;
  if(st===0) g+=`<path d="M6 38 q1 -3 0 -6" stroke="#c9c2b4" stroke-width="1.2" fill="none"/>`;
  return `<svg viewBox="0 0 60 60" aria-hidden="true">${g}</svg>`; }
const PHOTOS=[[0,'매끈한 모서리'],[1,'모서리의 작은 점'],[2,'줄무늬 한두 겹'],[4,'줄무늬가 단면 대부분'],[5,'거친 면이 드러남']];
function seqLock(onOpen){
  const order=[3,0,4,1,2]; let pick=[];
  openModal(`<div class="eb">서류함 자물쇠</div><h2>다게레오타입 다섯 장</h2><p>뚜껑에 은판 사진 다섯 장이 끼워져 있다. 다른 부러진 차축들을 찍은 것이다. "부서짐에는 순서가 있다. 처음부터 끝까지 차례로 누르시오."</p><div class="tiles photos" id="tiles">${order.map(i=>`<button type="button" class="tile" data-k="${i}">${photo(PHOTOS[i][0])}<span>${PHOTOS[i][1]}</span></button>`).join('')}</div><p id="lockmsg" class="src" role="status">누른 순서: 없음</p><div class="row"><button class="ghost" id="tReset" type="button">다시 누르기</button><button class="ghost" data-close type="button">물러나기</button></div>`,'lock');
  const upd=()=>{ $('lockmsg').textContent='누른 순서: '+(pick.length?pick.map(k=>PHOTOS[k][1]).join(' → '):'없음'); document.querySelectorAll('.tile').forEach(b=>b.classList.toggle('on',pick.includes(+b.dataset.k))); };
  $('tiles').onclick=e=>{ const b=e.target.closest('.tile'); if(!b||pick.includes(+b.dataset.k)) return; pick.push(+b.dataset.k); blip(600+pick.length*110,.06,'square',.06); upd();
    if(pick.length===5){ if(pick.join()==='0,1,2,3,4'){ blip(780,.3); closeModal(); onOpen(); } else { penalty(20); pick=[]; setTimeout(()=>{ if($('lockmsg')){ upd(); $('lockmsg').textContent='딸깍, 걸린다. 순서가 틀렸다. (20초 줄어듦)'; } },10); } } };
  $('tReset').onclick=()=>{ pick=[]; upd(); }; }

/* ===== 차축 두 조각 맞추기 ===== */
function halfSVG(id){ return `<svg viewBox="-60 -60 120 120" width="150" height="150" aria-hidden="true"><g id="${id}"><circle r="50" fill="#6d665b" stroke="#2a241d" stroke-width="3"/>
  <path d="M-50 0 A50 50 0 0 1 -20 -46 L-12 -30 A34 34 0 0 0 -34 0Z" fill="#8a5a2a" opacity=".7"/><rect x="38" y="-8" width="14" height="16" fill="#2a241d" transform="rotate(-50)"/>
  <circle cx="-46" cy="14" r="5" fill="#c0392b"/><path d="M20 22 l16 6 l-4 10 z" fill="#d8d4c8"/></g></svg>`; }
function matchGame(onDone){
  let a=ENG()?135:90, fx=ENG()?-1:1;
  openModal(`<div class="eb">창고 안 · 부러진 차축</div><h2>두 조각을 맞대 보세요</h2><p>왼쪽은 바퀴 쪽 조각, 오른쪽은 떨어져 나간 조각이다. 같은 차축이라면 홈, 녹 자국, 붉은 점이 꼭 같은 자리에서 만나야 한다.${ENG()?' 맞닿는 두 면은 서로 거울에 비친 모양이라는 것을 잊지 마세요.':''}</p>
   <div class="match"><div>${halfSVG('hl')}<small>바퀴 쪽</small></div><div>${halfSVG('hr')}<small>떨어진 조각</small></div></div>
   <div class="row" style="justify-content:center"><button type="button" class="ghost" id="mL">⟲ 45°</button><button type="button" class="ghost" id="mR">⟳ 45°</button>${ENG()?'<button type="button" class="ghost" id="mF">⇋ 뒤집기</button>':''}</div>
   <p id="lockmsg" class="src" role="status"></p><div class="row"><button type="button" id="mOk">맞대 보기</button><button class="ghost" data-close type="button">물러나기</button></div>`);
  const draw=()=>{ $('hr').setAttribute('transform',`scale(${fx},1) rotate(${a})`); }; draw();
  $('mL').onclick=()=>{ a=(a-45+360)%360; blip(700,.03,'square',.04); draw(); }; $('mR').onclick=()=>{ a=(a+45)%360; blip(700,.03,'square',.04); draw(); };
  if($('mF')) $('mF').onclick=()=>{ fx=-fx; blip(500,.05,'square',.04); draw(); };
  $('mOk').onclick=()=>{ if(a===0&&fx===1){ blip(520,.1); blip(780,.3,'sine',.15,.08); closeModal(); flags.matched=true; sub('딱 맞는다. 두 조각은 같은 차축이다. 이제 파단면을 확대경으로 보자.','조사관'); setTimeout(onDone,900); }
    else penalty(10,'어긋난다. 홈과 녹 자국이 같은 자리에 오지 않는다. (10초 줄어듦)'); }; }

/* ===== 회전 굽힘 모형 ===== */
function crankGame(){
  if(!flags.gearIn){ if(!has('gear')) return say([['조사관','손잡이를 돌려도 축이 헛돈다. 톱니바퀴 하나가 빠져 있다.',420]]);
    take('gear'); flags.gearIn=true; hud(); crankAxle.userData.gear.forEach(c=>c.visible=true); blip(400,.1,'square',.08); blip(600,.1,'square',.08,.1); }
  openModal(`<div class="eb">창고 안 모형</div><h2>손잡이 달린 차축 모형</h2><p>톱니바퀴를 끼우자 축이 돈다. 축은 살짝 휜 채로 돌고, 표면의 빨간 점에 걸리는 힘이 바늘로 표시된다.</p>
   <div class="crank"><svg viewBox="0 0 200 200" width="180" height="180" aria-label="회전하는 축의 단면"><circle cx="100" cy="100" r="70" fill="#59646c" stroke="#f1ece2"/><line x1="20" y1="100" x2="180" y2="100" stroke="#f1ece2" stroke-dasharray="4 4" opacity=".4"/><text x="100" y="22" fill="#f29a85" font-size="12" text-anchor="middle">휜 바깥쪽: 당김(인장)</text><text x="100" y="190" fill="#8fc0ea" font-size="12" text-anchor="middle">휜 안쪽: 누름(압축)</text><circle id="cdot" cx="100" cy="30" r="8" fill="#e04a3a"/></svg>
   <div class="gauge"><div id="gneedle"></div><span>인장</span><span>압축</span></div></div>
   <p id="lockmsg" class="src" role="status">손잡이를 돌려 보세요.</p><div class="row"><button id="cTurn" type="button">한 바퀴 돌리기</button><button class="ghost" data-close type="button">물러나기</button></div><div id="cQ"></div>`);
  let busy=false, turns=0;
  $('cTurn').onclick=()=>{ if(busy) return; busy=true; const t0=performance.now();
    const f=now=>{ const a=Math.min(1,(now-t0)/1600)*Math.PI*2; const x=100+70*Math.sin(a), y=100-70*Math.cos(a); const d=$('cdot'); if(!d) return; d.setAttribute('cx',x); d.setAttribute('cy',y);
      $('gneedle').style.transform=`translateY(${-Math.cos(a)*40}px)`; if(Math.abs(Math.sin(a*2))<.05) blip(Math.cos(a)>0?520:300,.04,'triangle',.04);
      if(a<Math.PI*2) requestAnimationFrame(f); else { busy=false; turns++; $('lockmsg').textContent=`${turns}바퀴 돌렸다.`;
        if(turns>=1&&!$('cQ').innerHTML) $('cQ').innerHTML=`<fieldset><legend>한 바퀴 도는 동안 빨간 점은?</legend><div class="row"><button type="button" class="ghost" data-a="0">계속 당겨지기만 한다</button><button type="button" class="ghost" data-a="1">한 번 당겨지고 한 번 눌린다</button><button type="button" class="ghost" data-a="2">아무 힘도 받지 않는다</button></div></fieldset>`
          +(ENG()?`<fieldset id="cQ2" hidden><legend>장부대로 바퀴가 637만 번 돌았다면, 어깨 모서리 표면은 당김을 몇 번 겪었을까?</legend><div class="row"><button type="button" class="ghost" data-b="0">약 318만 번</button><button type="button" class="ghost" data-b="1">약 637만 번</button><button type="button" class="ghost" data-b="2">약 1,274만 번</button></div></fieldset>`:''); } };
    requestAnimationFrame(f); };
  $('cQ').onclick=e=>{ const b=e.target.closest('button'); if(!b) return;
    if(b.dataset.a!==undefined){ if(b.dataset.a==='1'){ if(ENG()){ $('cQ2').hidden=false; b.closest('fieldset').disabled=true; blip(700,.1); } else { closeModal(); flags.crank=true; give('crank'); } } else penalty(10,'다시 돌려 보며 바늘을 보세요. (10초 줄어듦)'); }
    else if(b.dataset.b!==undefined){ if(b.dataset.b==='1'){ closeModal(); flags.crank=true; give('crank'); } else penalty(10,'한 바퀴에 당김은 한 번입니다. (10초 줄어듦)'); } }; }

/* ===== 모서리 시험 기록 (S-N과 응력집중) ===== */
const SHOULDERS=[['날카로운 모서리 (지금 차축)','r = 1 mm',2.9,110],['살짝 다듬은 모서리','r = 2 mm',2.4,110],['큰 곡선 모서리','r = 12 mm',1.5,110],['더 단단한 쇠 + 날카로운 모서리','r = 1 mm, 견딤 한계 130',2.9,130]];
function snChart(){ const X=l=>40+(l-4)*65, Y=s=>190-s*.55; let p=`<svg viewBox="0 0 320 215" class="chart" aria-label="응력과 반복 횟수 그래프">`;
  p+=`<path d="M40 25V190H300" stroke="${ink}" fill="none"/>`; for(let l=4;l<=8;l++) p+=`<text x="${X(l)}" y="205" font-size="10" text-anchor="middle">10<tspan dy="-4" font-size="7">${l}</tspan></text><path d="M${X(l)} 190v4" stroke="${ink}"/>`;
  for(const s of[50,100,150,200,250]) p+=`<text x="34" y="${Y(s)+3}" font-size="9" text-anchor="end">${s}</text><path d="M40 ${Y(s)}h-3" stroke="${ink}"/>`;
  const l0=Math.log10(2e7)-190/70; p+=`<path d="M${X(l0)} ${Y(300)} L${X(Math.log10(2e7))} ${Y(110)} L${X(8)} ${Y(110)}" stroke="#8a2418" stroke-width="2.2" fill="none"/>`;
  p+=`<path d="M40 ${Y(110)}H300" stroke="#8a2418" stroke-dasharray="4 3" opacity=".6"/><text x="298" y="${Y(110)-5}" font-size="10" fill="#8a2418" text-anchor="end">견딤 한계 110</text>`;
  p+=`<text x="170" y="22" font-size="10" text-anchor="middle">모서리의 최대 응력(MPa) — 끊어질 때까지 돈 횟수</text></svg>`; return p; }
function ktChart(){ const pts=[[.005,3.4],[.0083,2.9],[.0167,2.4],[.03,2.0],[.05,1.75],[.1,1.5],[.15,1.4],[.2,1.35]], X=v=>40+v*1300, Y=k=>180-(k-1)*55;
  let p=`<svg viewBox="0 0 320 210" class="chart" aria-label="응력집중계수 그래프"><path d="M40 20V180H300" stroke="${ink}" fill="none"/>`;
  for(const v of[0,.05,.1,.15,.2]) p+=`<text x="${X(v)}" y="195" font-size="9" text-anchor="middle">${v}</text>`; for(const k of[1,1.5,2,2.5,3]) p+=`<text x="34" y="${Y(k)+3}" font-size="9" text-anchor="end">${k}</text><path d="M40 ${Y(k)}H300" stroke="${ink}" opacity=".12"/>`;
  p+=`<path d="M${pts.map(([v,k])=>X(v)+' '+Y(k)).join(' L')}" stroke="#8a2418" stroke-width="2.2" fill="none"/><text x="170" y="208" font-size="10" text-anchor="middle">r / d (모서리 반지름 ÷ 차축 지름)</text><text x="44" y="16" font-size="10">Kt</text></svg>`; return p; }
function designGame(){
  if(!flags.crank) return say([['시험소 조수','이 기록은 축이 돌 때 표면이 어떻게 당겨지는지 아는 분께만 쓸모가 있습니다. 창고의 손잡이 모형부터 돌려 보시지요.',300]]);
  if(has('design')) return say([['시험소 조수','기록은 이미 가져가셨습니다.',300]]);
  const rows=SHOULDERS.map((s,i)=>`<button type="button" class="ev pick" data-i="${i}"><b>${'ABCD'[i]}. ${s[0]}</b><small>${s[1]}${ENG()?'':` · Kt ${s[2]}`}${i===3?'':' · 견딤 한계 110'}</small></button>`).join('');
  openModal(`<div class="eb">시험소 천막</div><h2>모서리 시험 기록</h2><p class="hand">"같은 쇠 막대를 휘어 놓고 끝없이 돌렸다. 모서리에 걸리는 최대 응력이 붉은 점선 아래면 1억 번을 돌려도 끊어지지 않았다." 차축 어깨에 걸리는 바탕 굽힘 응력은 약 <b>50 MPa</b>, 차축 지름 d는 <b>120 mm</b>. 모서리가 날카로울수록 응력이 응력집중계수 <b>Kt</b>배로 몰린다.</p>
   <div class="charts">${snChart()}${ENG()?ktChart():''}</div><p>끝없이 돌아도 끊어지지 않을 차축은?</p><div class="evid" id="dz">${rows}</div><p id="lockmsg" class="src" role="status">틀리면 20초가 줄어듭니다. ※ 1842년에는 이런 단위와 그래프가 없었지만 이해를 돕기 위해 오늘날 방식으로 그렸습니다. 값은 단순화했습니다. 실제로는 노치 민감도를 고려해 Kt보다 조금 작은 값(Kf)을 씁니다.</p><div class="row"><button class="ghost" data-close type="button">물러나기</button></div>`,'paper wide');
  $('dz').onclick=e=>{ const b=e.target.closest('.ev'); if(!b) return; const s=SHOULDERS[+b.dataset.i], peak=Math.round(s[2]*50);
    if(+b.dataset.i===2){ blip(780,.3); closeModal(); give('design'); }
    else penalty(20,`${'ABCD'[+b.dataset.i]}: ${s[2]} × 50 = ${peak} MPa. 견딤 한계 ${s[3]}보다 크다. 언젠가 끊어진다. (20초 줄어듦)`); }; }

/* ===== 균열 성장 기록 (파리 법칙) ===== */
const GROW=[[10,18.0,0.020],[20,25.4,0.057],[30,31.2,0.106],[40,36.0,0.163]];
function growthGame(){
  if(has('growth')) return say([['시험소 조수','성장 기록은 이미 가져가셨습니다.',300]]);
  if(!flags.origin) return say([['시험소 조수','이 기록은 균열 시작점과 줄무늬를 직접 본 분께 보여 드리지요. 차축 파단면부터 보고 오십시오.',300]]);
  const X=l=>40+(l-1.2)*260, Y=l=>190-(l+1.9)*150; let c=`<svg viewBox="0 0 330 215" class="chart" aria-label="균열 성장 속도와 응력 확대 범위"><path d="M40 20V190H320" stroke="${ink}" fill="none"/>`;
  [15,20,30,40].forEach(k=>c+=`<text x="${X(Math.log10(k))}" y="204" font-size="9" text-anchor="middle">${k}</text>`); [0.01,0.03,0.1,0.3].forEach(v=>c+=`<text x="34" y="${Y(Math.log10(v))+3}" font-size="9" text-anchor="end">${v}</text>`);
  GROW.forEach(g=>c+=`<circle cx="${X(Math.log10(g[1]))}" cy="${Y(Math.log10(g[2]))}" r="4" fill="#8a2418"/>`);
  c+=`<text x="180" y="13" font-size="10" text-anchor="middle">줄무늬 간격 da/dN(µm/회) — ΔK(MPa√m), 로그 눈금</text></svg>`;
  openModal(`<div class="eb">시험소 천막 · 오늘날의 눈</div><h2>균열 성장 기록</h2><p class="hand">"파단면의 매끈한 구역을 아주 크게 키워 보면, 바퀴가 한 번 돌 때마다 균열 끝이 한 칸씩 나아간 가는 줄(스트라이에이션)이 보인다. 깊이마다 그 간격을 재었다."</p>
   <table class="tt"><tr><th>균열 깊이 a</th><th>ΔK${ENG()?' (직접 계산)':''}</th><th>줄무늬 간격</th></tr>${GROW.map(g=>`<tr><td>${g[0]} mm</td><td>${ENG()?'?':g[1]+' MPa√m'}</td><td>${g[2]} µm</td></tr>`).join('')}</table>
   ${ENG()?'<p class="hand">ΔK = Y·Δσ·√(πa), Y ≈ 0.7, 모서리 응력 범위 Δσ ≈ 145 MPa(압축 쪽은 빼고 인장 쪽 σ_max만 셈).</p>':''}<div class="charts">${c}</div>
   <label style="display:block;margin:6px 0">ΔK가 2배(10 → 40 mm)가 될 때 간격은 몇 배, 지수 m은? <select id="gm"><option value="">고르기</option><option value="0">2배, m ≈ 1</option><option value="1">4배, m ≈ 2</option><option value="2">8배, m ≈ 3</option></select></label>
   <label style="display:block;margin:6px 0">균열이 0.5 mm에서 끊어질 무렵(약 50 mm)까지 자라는 데 걸린 회전수는?${ENG()?' (C = 3.5×10⁻¹² m/회, ΔK는 MPa√m)':' (조수의 계산표: 약 400만 회)'} <select id="gn"><option value="">고르기</option><option value="0">약 40만 회</option><option value="1">약 400만 회</option><option value="2">약 4,000만 회</option></select></label>
   <label style="display:block;margin:6px 0">그렇다면 그 400만 회 가운데 가장 많은 회전이 지나간 때는? <select id="gw"><option value="">고르기</option><option value="0">균열이 5 mm도 안 되는 작은 때</option><option value="1">균열이 30 mm를 넘은 큰 때</option><option value="2">고르게 나뉜다</option></select></label>
   <p id="lockmsg" class="src" role="status">※ 줄무늬는 전자현미경(1950년대 이후)으로 보이고, da/dN = C(ΔK)^m은 1960년대 파리(Paris)의 법칙입니다. 줄무늬 간격은 중간 ΔK 구간에서 대략 한 바퀴당 진전량과 같고, 0.1 µm보다 가는 줄무늬는 실제로 보기 어렵습니다. 값은 단순화했습니다.</p><div class="row"><button type="button" id="gOk">정리하기</button><button class="ghost" data-close type="button">물러나기</button></div>`,'paper wide');
  $('gOk').onclick=()=>{ const v=['gm','gn','gw'].map(i=>$(i).value); if(v.some(x=>x==='')) return $('lockmsg').textContent='모두 골라 주세요.';
    if(v.join()!=='2,1,0') return penalty(20,'다시 보세요. 간격의 비, 그리고 작은 균열이 아주 느리게 자란다는 점. (20초 줄어듦)');
    closeModal(); give('growth'); }; }

function verdict(){
  const tl=Math.max(0,timeLeft), score=Math.max(10,Math.min(100,Math.round(60+40*tl/TIME_LIMIT)-miss*3-hints*4+(ENG()?5:0)));
  try{ const k='mt-score-1'; if(score>(+localStorage.getItem(k)||0)) localStorage.setItem(k,score); localStorage.setItem('mt-done-1','1'); }catch(e){}
  openModal(`<div class="eb">${score>=90?'수석 조사관':score>=70?'조사관':'수습 조사관'} · ${ENG()?'공학도':'일반'}</div><div class="score">${score}<span style="font-size:1rem;opacity:.7"> / 100점</span></div>
    <p>걸린 시간 ${fmt(TIME_LIMIT-tl)}${timeLeft<=0?' (제한 시간 초과)':''} · 실수 ${miss}번 · 힌트 ${hints}번</p>
    <div class="fb"><b>원인 · 피로</b><br>매끈한 면의 물결 줄무늬(비치 마크)는 균열이 오랜 시간 조금씩 자란 흔적이고, 거친 면은 남은 단면이 버티지 못해 한 번에 끊어진 자리입니다. 최종 파단부가 작을수록 걸린 힘은 작고 반복은 길었다는 뜻입니다.</div>
    <div class="fb"><b>시작점 · 저널 어깨 모서리</b><br>지름이 갑자기 바뀌는 모서리에는 응력이 몰립니다(응력집중). 회전 굽힘에서는 표면 응력이 가장 크므로 균열은 표면에서 시작해 안으로 자랍니다.</div>
    <div class="fb"><b>대책 · 모양과 관리</b><br>모서리를 큰 곡선으로 깎으면 모서리 응력이 견딤 한계 아래로 내려옵니다. 더 단단한 쇠만으로는 부족합니다. 달린 거리를 기록해 정해진 때 바꾸면 균열이 위험한 크기로 자라기 전에 막을 수 있습니다.</div>
    <h3 style="margin-top:16px">실제로는 어떻게 되었나</h3><p>당시에는 금속 피로라는 개념이 없었습니다. 많은 기술자가 진동이 쇠를 '결정화'시킨다고 믿었습니다. 그러나 쇠를 비롯한 금속은 처음부터 작은 결정립이 모인 결정질입니다. 부러진 면이 반짝인 것은 마지막에 한꺼번에 끊어진 자리에서 결정면이 드러났기 때문입니다. 1843년 윌리엄 랭킨은 균열이 저널 목 둘레의 날카로운 모서리에서 시작해 중심으로 서서히 파고든다고 설명하고, 어깨를 큰 곡선으로 만들라고 제안했습니다.</p><p>1850년대 말부터 1870년까지 아우구스트 뵐러가 발표한 차축 시험 결과에서 오늘날의 S-N 곡선(뵐러 곡선)과 '견딤 한계(피로 한도)' 개념이 나왔고, 응력집중계수 Kt 그래프는 20세기에 정리되었습니다. 게임 속 그래프는 그 생각을 1842년 현장으로 가져와 쉽게 그린 것입니다.</p>
    <p class="src"><span class="tag" style="margin:0 6px 0 0">재구성</span>열차 번호, 운행표, 장부 숫자, 시험 기록의 값, 자물쇠와 대사는 게임을 위해 만든 것입니다. 자료: <a href="https://en.wikipedia.org/wiki/Versailles_rail_accident">Wikipedia, Versailles rail accident</a> · Rankine (1843), Minutes of the Institution of Civil Engineers · Schütz (1996), A history of fatigue</p>
    <div class="row"><a class="btnlink" href="ch2.html">다음 사건</a><a class="btnlink ghost" href="index.html">사건 목록</a><button id="again" type="button" class="ghost">처음부터 다시</button></div>`,'paper');
  $('again').onclick=()=>location.reload(); }
