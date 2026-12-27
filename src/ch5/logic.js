const TIME_LIMIT = 1800;
let inv = [], flags = {}, paused = true, started = false, timeLeft = TIME_LIMIT, miss = 0, hints = 0, finished = false, searching = null, timeUpSaid = false, DIFF = 'n';
try{ DIFF = localStorage.getItem('mt-diff')==='e' ? 'e' : 'n'; }catch(e){}
const $ = id => document.getElementById(id);
const ENG = () => DIFF==='e';
const ITEMS = {
  brief:{n:'사고 개요', d:'1954년 1월 엘바섬 앞바다에서 요크 피터(G-ALYP), 4월 나폴리 앞바다에서 요크 요크(G-ALYY)가 순항 고도로 오르던 중 공중에서 부서졌다. 두 번 모두 구조 신호는 없었다.'},
  flights:{n:'여압 기록', d:'객실은 이륙할 때마다 바깥보다 8.25 psi(약 57 kPa) 높게 부푼다. 사고까지의 여압 비행은 요크 피터 1,290회, 요크 요크 약 900회.'},
  loupe:{n:'확대경', d:'계측실 공구함에서 꺼낸 열 배 확대경.'},
  order:{n:'파괴 순서', d:'꼬리날개에 객실 바닥재와 페인트 자국이 찍혀 있다. 엔진은 멀쩡하게 돌다가 물에 떨어졌고, 그을음은 부서진 뒤에 묻었다. 가장 먼저 터진 것은 객실이다.'},
  tank:{n:'수조 시험 결과', d:'실제로 1,230회 난 동체를 물에 넣고 여압을 되풀이했다. 1,830회를 더한 때, 곧 모두 3,060회 만에 창 모서리에서 동체가 찢어졌다.'},
  stress:{n:'창 모서리 응력', d:'둥근 동체의 평균 응력은 약 125 MPa지만, 변형률 게이지로 잰 창 모서리는 약 297 MPa. 합금 인장 강도 450 MPa의 3분의 2다. 제작사는 절반이 안 된다고 보고 있었다.'},
  water:{n:'물 시험의 이유', d:'같은 압력으로 채워도 공기는 물보다 1만 배 넘는 에너지를 품는다. 물로 채우면 동체가 찢어져도 터지지 않아 시작점이 그대로 남는다.', recon:true},
  proto:{n:'시제 동체 시험 보고서', d:'시제 동체는 피로 시험 전에 운항 압력을 넘어 두 배에 이르는 압력을 약 30번, 운항 압력보다 조금 높은 압력을 약 2,000번 받았다. 그 뒤 약 1만 6천 회를 버텼다. 먼저 받은 큰 압력이 모서리에 압축 잔류 응력을 남겨 수명을 늘려 놓았다.'},
  origin:{n:'파단면 스케치', d:'지붕의 자동 방향 탐지기(ADF) 창 뒤쪽 모서리. 접시머리 볼트 구멍 가장자리에서 균열이 시작했다. 처음에는 매끈하고, 멀어질수록 거칠다.'},
  replica:{n:'파단면 복제막', d:'금속학자가 파단면에 얇은 막을 발라 떠낸 본. 눈으로는 뿌옇게만 보인다.'},
  striae:{n:'피로 줄무늬', d:'복제막을 확대하니 볼트 구멍을 둘러싼 가는 줄무늬가 보인다. 구멍에서 멀어질수록 간격이 넓다. 한 번에 터진 것이 아니라 비행마다 조금씩 자란 피로 균열이다.', recon:true},
  sn:{n:'피로 수명 곡선', d:'같은 시편, 같은 응력이라도 수명은 몇 배씩 흩어진다. 창 모서리만큼 높은 응력에서는 수천 회 만에도 끊어진다. 시험 한 번의 결과를 그대로 수명으로 삼으면 안 된다.', recon:true}
};
const TOOLS=['loupe','replica'];
const COMBOS={'loupe+replica':'striae'};
const CASE_TEXT='1954년, 세계 첫 제트 여객기 코멧 두 대가 석 달 사이에 지중해 상공에서 부서져 56명이 목숨을 잃었다. 해군이 바다 밑에서 건져 올린 조각은 영국 판버러의 왕립항공연구소 격납고로 옮겨졌고, 그 앞마당에는 여객기 한 대를 통째로 넣는 수조가 세워졌다. 그해 가을, 조사 법정을 앞두고 조사관이 격납고에 들어선다.';
const HELP_MOVE='<p><b>이동</b>: WASD 또는 방향키, 달리기 Shift, 점프 Space. 휴대폰은 왼쪽 아래 조이스틱. 노란 표식 가까이에서 E·Enter를 누르거나 화면 아래 안내 문구를 클릭(휴대폰은 [조사]).</p><p><b>시점</b>: 화면을 드래그하면 돌아갑니다.</p>';
function noteFacts(){ const f=[];
  if(flags.salvage) f.push(['인양 기록','엘바섬 앞바다에서 수중 텔레비전으로 바닥을 뒤져 기체의 약 70 %를 건졌다. 어부들은 구름 위에서 폭음을 듣고 연기를 끌며 떨어지는 조각을 보았다.']);
  if(flags.window) f.push(['수조 동체의 찢어진 창','비상 탈출구 창의 모서리에서 시작한 틈이 앞뒤로 길게 벌어졌다. 물이라서 조각이 흩어지지 않았다.']);
  if(flags.weather) f.push(['세 번째 코멧','1953년 5월 콜카타 부근에서 떨어진 코멧은 심한 뇌우 속이었다. 1954년의 두 대는 맑은 순항 구간이었으므로 같은 설명을 쓸 수 없다.']);
  return f; }
const ink='#1b2430';
const ICO = {
  brief:`<rect x="8" y="5" width="24" height="30" fill="#f4f0e4" stroke="${ink}"/><path d="M12 11h16M12 15h11" stroke="${ink}"/><path d="M10 27l7-1 3-6 2 0-1 6 7-1 2-3h2l-1 5 1 4h-2l-3-3-16 1z" fill="#8a9aa8" stroke="${ink}"/>`,
  flights:`<circle cx="20" cy="20" r="14" fill="#f4f0e4" stroke="${ink}" stroke-width="2"/><path d="M20 20l8-6" stroke="#a8321e" stroke-width="2.4"/><path d="M10 26a12 12 0 0 1-2-6M20 8v3M32 20h-3" stroke="${ink}"/>`,
  loupe:`<circle cx="17" cy="16" r="10" fill="#cfe6ee" stroke="${ink}" stroke-width="2.5"/><path d="M24 24l9 10" stroke="#5a5f66" stroke-width="5" stroke-linecap="round"/>`,
  order:`<path d="M6 22l10-3 2-8h3l-1 8 8-2 3-5h3l-2 8 2 7h-3l-4-4-19 2z" fill="#b8c2ca" stroke="${ink}"/><path d="M14 26l3-9 2 5 3-4-2 9" stroke="#a8321e" stroke-width="1.8" fill="none"/>`,
  tank:`<rect x="4" y="14" width="32" height="18" fill="#7fb0c8" stroke="${ink}"/><rect x="9" y="19" width="22" height="8" rx="4" fill="#dfe5ea" stroke="${ink}"/><path d="M18 19l3 4-2 4" stroke="#a8321e" stroke-width="1.8" fill="none"/>`,
  stress:`<rect x="6" y="8" width="28" height="24" fill="#dfe5ea" stroke="${ink}"/><rect x="13" y="14" width="14" height="12" rx="3" fill="#33404e" stroke="${ink}"/><circle cx="27" cy="14" r="4" fill="none" stroke="#a8321e" stroke-width="2"/><circle cx="13" cy="26" r="4" fill="none" stroke="#a8321e" stroke-width="2"/>`,
  water:`<path d="M13 6q9 11 9 17a9 9 0 0 1-18 0q0-6 9-17z" fill="#5a9cc0" stroke="${ink}"/><circle cx="30" cy="14" r="6" fill="none" stroke="#a8321e"/><path d="M30 4v3M30 21v3M20 14h3M37 14h2" stroke="#a8321e"/>`,
  proto:`<rect x="8" y="5" width="24" height="30" fill="#f4f0e4" stroke="${ink}"/><path d="M12 28V14M12 28h17M14 24l4-8 3 5 6-3" stroke="${ink}" fill="none"/><path d="M15 11h10" stroke="#a8321e" stroke-width="2"/>`,
  origin:`<rect x="5" y="6" width="30" height="28" fill="#f4f0e4" stroke="${ink}"/><rect x="8" y="16" width="13" height="13" rx="4" fill="#33404e"/><circle cx="22" cy="14" r="2.4" fill="none" stroke="${ink}"/><path d="M24 14l9-2" stroke="#a8321e" stroke-width="2"/>`,
  replica:`<path d="M9 9h20l3 4v18H9z" fill="#e4eef2" opacity=".9" stroke="${ink}"/><path d="M12 26q8-10 17-8" stroke="#9fb4c0" fill="none"/>`,
  striae:`<circle cx="20" cy="20" r="14" fill="#e6eaec" stroke="${ink}"/><circle cx="10" cy="26" r="3" fill="#33404e"/><path d="M12 20q5 3 5 9M14 15q8 4 8 16M18 10q10 6 10 19" stroke="#a8321e" fill="none"/>`,
  sn:`<path d="M7 6v27h27" stroke="${ink}" fill="none" stroke-width="1.6"/><path d="M9 9q4 14 24 17" stroke="#a8321e" stroke-width="2" fill="none"/><g fill="${ink}"><circle cx="14" cy="17" r="1.5"/><circle cx="19" cy="21" r="1.5"/><circle cx="23" cy="20" r="1.5"/><circle cx="29" cy="27" r="1.5"/></g>`
};
const icon = (k,sz=40) => `<svg viewBox="0 0 40 40" width="${sz}" height="${sz}" aria-hidden="true">${ICO[k]||''}</svg>`;

const STAGES = [
 ['brief', ()=>has('brief'), '앞마당에서 기다리는 시험 책임자에게 사고의 개요를 들으세요.',
   ['시작한 곳 바로 앞에 서 있습니다.','노란 표식 가까이에서 E나 Enter.']],
 ['flights', ()=>has('flights'), '수조 옆 계기판에서 객실 압력과 비행 횟수를 확인하세요.',
   ['수조 왼쪽 끝, 압력계가 달린 판입니다.','바늘은 8과 8.5의 가운데를 가리킵니다.']],
 ['tool', ()=>flags.toolbox, '계측실 공구함을 여세요. 번호는 객실 압력(psi)에서 소수점을 뺀 세 자리입니다.',
   ['8.25 psi입니다.','825.']],
 ['order', ()=>has('order'), '격납고 안 잔해 탁자에서 무엇이 가장 먼저 부서졌는지 가려내세요.',
   ['꼬리날개 조각에 찍힌 자국이 무엇인지 보세요. 원래 거기 있을 수 없는 것입니다.','객실 바닥재가 꼬리에 부딪혔다면 그때 꼬리는 아직 붙어 있었습니다.']],
 ['tank', ()=>has('tank'), '수조 안 동체의 찢어진 자리를 보고, 모두 몇 번 만에 찢어졌는지 계산하세요.',
   ['수조 벽을 떼어 낸 자리로 동체가 보입니다.','실제 비행 1,230회 + 수조 시험 1,830회.']],
 ['stress', ()=>has('stress'), '격납고 오른쪽 구조 기술자의 책상에서 창 모서리의 응력을 구하세요.',
   [()=>ENG()?'σ = pD / 2t. p = 56.9 kPa, D = 3.12 m, t = 0.71 mm.':'변형률 게이지 표에서 가장 큰 값을 찾으세요.','평균 약 125 MPa, 모서리 약 297 MPa, 인장 강도 450 MPa.']],
 ['water', ()=>has('water'), '펌프 옆 기사에게 왜 공기가 아니라 물로 시험했는지 알아보세요.',
   ['펌프는 수조 왼쪽 끝을 돌아 뒤쪽에 있습니다.','물은 거의 눌리지 않아 에너지를 품지 못합니다.']],
 ['proto', ()=>has('proto'), '격납고 왼쪽 안의 기록 보관함을 여세요. 번호는 수조 동체가 버틴 총 횟수입니다.',
   ['네 자리입니다. 비행 횟수와 수조 횟수를 더하세요.','3060.']],
 ['origin', ()=>has('origin'), '바다에서 건진 지붕 조각을 확대경으로 살펴 균열이 시작된 곳을 찾으세요.',
   ['격납고 입구 받침대에 세워 둔 흰 외판입니다.','매끈한 면이 부채꼴로 모이는 쪽, 창 뒤쪽 모서리의 볼트 구멍입니다.']],
 ['striae', ()=>has('striae'), '금속학자에게 파단면 복제막을 받아, 수첩에서 확대경과 함께 살펴보세요.',
   ['금속학자의 탁자는 지붕 조각 왼쪽입니다.','수첩(N)에서 복제막과 확대경을 차례로 누르고 [함께 쓰기].']],
 ['sn', ()=>has('sn'), '피로 시험기 앞에서 작은 시편들의 수명을 비교하세요.',
   ['격납고 왼쪽, 시편이 돌아가는 작은 기계입니다.','같은 조건에서도 가장 짧은 것과 가장 긴 것이 여러 배 차이 납니다.']],
 ['hear', ()=>finished, '조사 법정 위원장에게 조사 결과를 보고하세요.',
   ['모자라면 잠시 휴정하고 더 조사해도 됩니다.','폭탄·엔진엔 파괴 순서, 시험했다엔 시제 동체 보고서, 응력이 낮다엔 창 모서리 응력, 한 번에 터졌다엔 피로 줄무늬, 너무 이르다엔 피로 수명 곡선이나 수조 시험.']]];
/*====GAMES====*/
/* ===== 압력계와 비행 기록 ===== */
function flightsGame(){
  if(has('flights')) return say([['조사관','객실 압력은 8.25 psi. 비행마다 한 번씩 부풀었다가 꺼진다.',420]]);
  const g=(()=>{ const A=v=>(-225+v/12*270)*Math.PI/180; let p=''; for(let v=0;v<=12;v+=.5){ const a=A(v), r=v%1?63:58; p+=`<path d="M${80+Math.cos(a)*r} ${80+Math.sin(a)*r}L${80+Math.cos(a)*69} ${80+Math.sin(a)*69}" stroke="${ink}" stroke-width="${v%1?.9:1.8}"/>`; if(v%2===0) p+=`<text x="${80+Math.cos(a)*47}" y="${84+Math.sin(a)*47}" font-size="12" text-anchor="middle">${v}</text>`; } const a=A(8.25); return `<svg viewBox="0 0 160 160" style="width:190px" role="img" aria-label="압력계"><circle cx="80" cy="80" r="75" fill="#f6f4ec" stroke="#4a5560" stroke-width="6"/>${p}<path d="M80 80L${80+Math.cos(a)*60} ${80+Math.sin(a)*60}" stroke="#a8321e" stroke-width="2.4"/><circle cx="80" cy="80" r="5" fill="${ink}"/><text x="80" y="116" font-size="10" text-anchor="middle">psi</text></svg>`; })();
  quiz({eb:'수조 계기판',h:'객실은 비행마다 부푼다',body:`<p>1만 m가 넘는 고도에서도 승객이 숨을 쉬려면 객실 안을 바깥보다 높은 압력으로 채워야 한다. 이륙하면 부풀고, 착륙하면 꺼진다. 압력계 바늘은 운항할 때의 압력 차이에 맞춰져 있다.</p><div class="charts">${g}<table class="tt"><tr><th>기체</th><th>사고까지 여압 비행</th></tr><tr><td>요크 피터 G-ALYP</td><td>1,290회</td></tr><tr><td>요크 요크 G-ALYY</td><td>약 900회</td></tr><tr><td>회사가 기대한 수명</td><td>10,000회</td></tr></table></div>`,
    qs:[['fA','바늘이 가리키는 압력은?',['6.75 psi','8.25 psi','9.50 psi'],1],['fB','피로의 눈으로 볼 때 가장 중요한 숫자는?',['비행기가 난 거리','객실이 부풀었다가 꺼진 횟수','태운 승객 수'],1]],
    hint:{fA:'8을 지나 다음 작은 눈금(8.5)의 절반입니다. (20초 줄어듦)',fB:'동체 외판에 힘이 걸렸다 풀리는 때가 언제인지 생각해 보세요. (20초 줄어듦)'},ok(){ give('flights'); }}); }
/* ===== 파괴 순서 ===== */
function orderGame(){
  if(has('order')) return say([['조사관','객실이 먼저 터지고, 그 조각이 꼬리를 때렸다.',420]]);
  const pic=`<svg viewBox="0 0 330 140" class="chart" role="img" aria-label="부서진 조각 네 개"><g stroke="${ink}"><path d="M14 96L40 26h26l-4 70z" fill="#cfd7dd"/><path d="M30 74l22-10M32 82l20-9" stroke="#7a2f3a" stroke-width="3"/><rect x="96" y="44" width="62" height="38" rx="16" fill="#aab4bc"/><path d="M104 63h46M112 50v26M124 48v30M136 48v30" stroke-width=".8"/><path d="M186 40h52l6 50h-60z" fill="#dfe5ea"/><path d="M190 46h44l3 14h-46z" fill="#5a5550" stroke="none"/><path d="M270 34q34 6 42 30l-10 32q-26-4-38-22z" fill="#f1f3f4"/><path d="M278 60l24 10" stroke="#a8321e" stroke-width="2"/></g><g font-size="10" text-anchor="middle"><text x="40" y="118">꼬리날개</text><text x="127" y="118">엔진</text><text x="214" y="118">날개 뿌리</text><text x="292" y="118">객실 지붕</text><text x="40" y="131" font-size="8.5">객실 바닥재 자국</text><text x="127" y="131" font-size="8.5">날개깃 고르게 휨</text><text x="214" y="131" font-size="8.5">갈라진 면 위에도 그을음</text><text x="292" y="131" font-size="8.5">바깥쪽으로 찢어짐</text></g></svg>`;
  quiz({eb:'잔해 탁자',h:'무엇이 먼저 부서졌나',body:`<p>인양한 조각을 원래 자리에 맞춰 놓고, 다른 부품이 부딪히며 남긴 자국을 찾는다. 자국은 부서진 순서를 알려 준다.</p><div class="charts">${pic}</div>`,
    qs:[['oA','꼬리날개에 객실 바닥재 자국이 찍혔다. 이때 꼬리날개는?',['이미 떨어져 나간 뒤였다','아직 붙어 있었고, 객실이 먼저 터져 조각이 뒤로 날아왔다','땅에 부딪힌 뒤였다'],1],['oB','그을음이 갈라진 면 위에까지 덮여 있다. 불은?',['불이 먼저 나서 날개를 부러뜨렸다','날개가 부러진 다음에 붙었다'],1],['oC','엔진 날개깃이 모두 고르게 휘었다. 무슨 뜻인가?',['엔진이 먼저 폭발했다','엔진은 멀쩡히 돌다가 떨어지며 망가졌다'],1]],
    hint:{oA:'떨어져 나간 꼬리에 객실 조각이 부딪힐 수 있을까요? (20초 줄어듦)',oB:'갈라진 면은 부러지기 전에는 없던 면입니다. (20초 줄어듦)',oC:'엔진이 스스로 터졌다면 한쪽이 뜯겨 나갑니다. (20초 줄어듦)'},note:'<span class="tag" style="margin:0 6px 0 0">재구성</span>엔진 날개깃 자국은 설명을 위해 단순하게 바꾼 것입니다.',ok(){ give('order'); }}); }
/* ===== 수조 시험 ===== */
function tankGame(){
  flags.window=true;
  if(has('tank')) return say([['조사관','모두 3,060회. 회사가 기대한 1만 회의 3분의 1도 안 된다.',420]]);
  const pic=`<svg viewBox="0 0 330 132" class="chart" role="img" aria-label="수조 안의 동체"><rect x="10" y="20" width="310" height="92" fill="#8fbcd0" stroke="${ink}" stroke-width="3"/><path d="M30 68q10-24 46-24h196q30 6 40 20-10 18-40 24H76q-36 0-46-20z" fill="#e6eaed" stroke="${ink}"/>${[96,120,144,206,230,254].map(x=>`<rect x="${x}" y="54" width="13" height="12" rx="3" fill="#33404e"/>`).join('')}<path d="M168 50l14 0 3 4-2 12-14 1-3-5z" fill="#33404e"/><path d="M128 47q20 6 40 3l-3 8 4 10q-20 6-46 3M182 50q18 4 40-1M183 66q16 6 38 3" stroke="#a8321e" stroke-width="2" fill="none"/><text x="175" y="100" font-size="10" text-anchor="middle">비상 탈출구 창 모서리에서 찢어짐</text><path d="M20 20v-8M310 20v-8" stroke="${ink}"/></svg>`;
  quiz({eb:'수조 · 요크 엉클(G-ALYU)',h:'물속에서 되풀이한 비행',body:`<p>실제로 하늘을 날던 코멧 한 대를 통째로 수조에 넣고, 물을 채웠다 빼며 객실에 압력을 되풀이해 걸었다. 몇 분이면 비행 한 번을 흉내 낼 수 있었다. 어느 날 압력이 뚝 떨어졌고, 물을 빼자 동체가 찢어져 있었다.</p><div class="charts">${pic}<table class="tt"><tr><td>실제 비행</td><td>1,230회</td></tr><tr><td>수조에서 건 압력</td><td>1,830회</td></tr><tr><td>모두</td><td>?</td></tr></table></div>`,
    qs:[['nA','이 동체가 버틴 총 횟수는?',['1,830회','3,060회','10,000회'],1],['nB','찢어짐은 어디에서 시작했나?',['날개와 만나는 두꺼운 판','창 모서리','둥근 동체의 아래쪽 가운데'],1],['nC','수조 동체는 3,060회, 요크 피터는 1,290회였다. 두 숫자가 다르다면 피로가 아닌가?',['그렇다. 피로라면 똑같은 횟수에서 부서져야 한다','아니다. 피로 수명은 원래 크게 흩어진다. 셋 다 기대 수명보다 훨씬 짧다'],1]],
    hint:{nA:'1,230 + 1,830. (20초 줄어듦)',nC:'같은 전구도 나가는 날이 제각각입니다. (20초 줄어듦)'},ok(){ give('tank'); }}); }
/* ===== 창 모서리 응력 ===== */
function stressGame(){
  if(has('stress')) return say([['구조 기술자','모서리는 평균의 2.4배였습니다. 우리도 놀랐지요.',300]]);
  if(!has('flights')) return say([['구조 기술자','객실 압력부터 확인해 오십시오. 그 숫자가 있어야 계산을 시작합니다.',300]]);
  const col=['#2f6f9f','#4a93a8','#86b58a','#d9b04a','#c9602e','#a8321e']; let f=''; for(const [r,c] of [[46,1],[38,2],[30,3],[22,4],[13,5]]) for(const [x,y] of [[72,50],[148,50],[72,112],[148,112]]) f+=`<circle cx="${x}" cy="${y}" r="${r*.62}" fill="${col[c]}" opacity=".8"/>`;
  const map=`<svg viewBox="0 0 240 168" class="chart" style="width:300px" role="img" aria-label="창 둘레의 응력 분포"><rect width="240" height="168" fill="${col[0]}"/><clipPath id="wc"><rect width="240" height="168"/></clipPath><g clip-path="url(#wc)">${f}</g><rect x="66" y="44" width="88" height="74" rx="16" fill="#eef1f3" stroke="${ink}" stroke-width="2"/><g font-size="10" fill="#fff"><text x="176" y="84">1번</text><text x="150" y="30">2번</text><text x="100" y="138">3번</text></g><text x="110" y="85" font-size="11" text-anchor="middle">창</text><path d="M12 150h36M42 146l6 4-6 4" stroke="#fff" fill="none"/><text x="52" y="154" font-size="9" fill="#fff">비행기 앞쪽</text></svg>`;
  quiz({eb:'구조 기술자의 책상',h:'둥근 통에 네모난 구멍',body:`<p class="hand">"외판은 두께 0.71 mm. 얇은 풍선이나 다름없습니다. 창을 뚫으면 그 자리로 흐르던 힘이 돌아가야 하는데, 모서리에서 가장 급하게 꺾입니다. 거기로 힘이 몰립니다."</p>${ENG()?'<p class="hand">p = 56.9 kPa, D = 3.12 m, t = 0.71 mm. σ = pD / 2t. 합금 DTD 546의 인장 강도 약 450 MPa.</p>':''}<div class="charts">${map}<table class="tt"><tr><th>게이지</th><th>응력</th></tr>${ENG()?'':'<tr><td>평균(계산)</td><td>125 MPa</td></tr>'}<tr><td>1번 창 옆</td><td>131 MPa</td></tr><tr><td>2번 창 모서리</td><td>297 MPa</td></tr><tr><td>3번 창 아래</td><td>88 MPa</td></tr><tr><td>인장 강도</td><td>450 MPa</td></tr></table></div>`,
    qs:[['sA','모서리의 응력은 인장 강도의 얼마인가?',['약 3분의 1','약 3분의 2','인장 강도를 넘는다'],1],['sE','공학도: 구멍이 없는 동체의 후프 응력은?',['약 12 MPa','약 125 MPa','약 250 MPa'],1,1],['sF','공학도: 모서리의 응력 집중 계수(모서리 ÷ 평균)는?',['약 1.2','약 2.4','약 6'],1,1],['sB','한 번 눌러서는 부서지지 않는 응력이다. 그런데 왜 위험한가?',['비행마다 되풀이되면 인장 강도보다 낮은 응력에서도 균열이 생겨 자라기 때문에','시간이 지나면 압력이 저절로 커지기 때문에'],0],['sC','모서리 응력을 낮추는 방법은?',['창을 둥글게 하고 둘레를 두껍게 한다','창 유리를 두껍게 한다','외판을 더 단단하게 두드린다'],0]],
    hint:{sA:'297 ÷ 450. (20초 줄어듦)',sE:'56,900 × 3.12 ÷ (2 × 0.00071). (20초 줄어듦)',sF:'297 ÷ 125. (20초 줄어듦)',sB:'철사를 여러 번 구부리면 어떻게 되나요? (20초 줄어듦)',sC:'힘의 흐름이 급하게 꺾이지 않게 하려면? (20초 줄어듦)'},note:'<span class="tag" style="margin:0 6px 0 0">재구성</span>2번 값은 조사 보고서의 43,100 psi를 바꾼 것이고, 1·3번 값과 색 그림은 설명을 위해 만든 것입니다.',btn:'계산 확인',ok(){ give('stress'); }}); }
/* ===== 물과 공기 ===== */
function waterGame(){
  if(has('water')) return say([['펌프 기사','물은 터지지 않습니다. 그냥 새지요.',280]]);
  flags.wt=flags.wt||{}; const pic=k=>k===0?`<svg viewBox="0 0 300 110" style="width:360px"><rect x="60" y="36" width="180" height="38" rx="19" fill="#eef1f3" stroke="${ink}" stroke-dasharray="14 7"/><g stroke="#a8321e" stroke-width="2.4"><path d="M150 34V8M120 36L104 12M180 36l16-24M150 76v26M120 74l-16 24M180 74l16 24"/></g><text x="150" y="59" font-size="11" text-anchor="middle">공기 · 순식간에 산산조각</text></svg>`:k===1?`<svg viewBox="0 0 300 110" style="width:360px"><rect x="8" y="14" width="284" height="84" fill="#8fbcd0" stroke="${ink}"/><rect x="60" y="36" width="180" height="38" rx="19" fill="#cfe2ea" stroke="${ink}"/><path d="M140 36l6 9-4 8 7 8" stroke="#a8321e" stroke-width="2.4" fill="none"/><text x="150" y="92" font-size="11" text-anchor="middle">물 · 금이 가고 압력이 뚝 떨어짐</text></svg>`:`<svg viewBox="0 0 300 110" style="width:360px"><rect x="60" y="36" width="180" height="38" rx="19" fill="#eef1f3" stroke="${ink}"/><text x="150" y="59" font-size="11" text-anchor="middle">무엇으로 채울까?</text></svg>`;
  quiz({eb:'수조 펌프',h:'왜 물이었나',body:`<p class="hand">"처음엔 공기로 하자는 말도 있었습니다. 그랬으면 창고가 통째로 날아가고, 시작점은 가루가 됐을 겁니다. 두 가지로 터뜨려 본 모형입니다. 눌러 보시죠."</p><div class="row"><button type="button" class="ghost" data-try="0">공기로 채우기</button><button type="button" class="ghost" data-try="1">물로 채우기</button></div><div class="charts" id="wP">${pic(-1)}</div><table class="tt"><tr><th>객실을 8.25 psi로 채울 때 품는 에너지</th><th></th></tr><tr><td>공기</td><td>약 1,500,000 J</td></tr><tr><td>물</td><td>약 120 J</td></tr></table>`,
    qs:[['wA','공기가 훨씬 많은 에너지를 품는 까닭은?',['공기는 눌러 담을수록 부피가 크게 줄어, 용수철처럼 일을 저장하기 때문에','공기가 물보다 뜨겁기 때문에','공기가 물보다 무겁기 때문에'],0],['wB','물로 시험하면 조사에 무엇이 좋은가?',['균열이 시작된 자리가 그대로 남는다','동체가 더 오래 버틴다','시험을 하지 않아도 된다'],0],['wC','동체 바깥까지 수조에 물을 채운 까닭은?',['동체를 식히려고','안에 든 물의 무게가 동체를 짓누르지 않도록 바깥 물로 떠받치려고'],1]],
    init(){ $('mcard').querySelectorAll('[data-try]').forEach(b=>b.onclick=()=>{ const k=+b.dataset.try; flags.wt[k]=1; $('wP').innerHTML=pic(k); blip(k?300:90,k?.12:.6,k?'sine':'sawtooth',.14); }); },
    hint:{wA:'풍선과 물풍선을 바늘로 찔렀을 때를 떠올려 보세요. (20초 줄어듦)',wC:'물 160 t이 얇은 통 안에만 들어 있다면? (20초 줄어듦)'},note:'<span class="tag" style="margin:0 6px 0 0">재구성</span>객실 부피를 약 160 m³로 잡고 계산한 어림값입니다.',ok(){ if(!(flags.wt[0]&&flags.wt[1])){ openModal('<div class="eb">수조 펌프</div><h2>아직 이르다</h2><p>공기와 물, 두 가지를 모두 채워 봐야 비교할 수 있다.</p><div class="row"><button data-close type="button">계속</button></div>','paper'); return; } give('water'); }}); }
/* ===== 시제 동체 보고서 ===== */
function protoGame(){
  if(has('proto')) return say([['조사관','먼저 세게 누른 것이 오히려 오래 버티게 만들었다. 시험이 거짓말을 한 셈이다.',420]]);
  const c=`<svg viewBox="0 0 330 150" class="chart" role="img" aria-label="시제 동체에 건 압력"><path d="M30 12V122H320" stroke="${ink}" fill="none"/><path d="M30 78H320" stroke="#2f6f9f" stroke-dasharray="4 3"/><text x="318" y="74" font-size="9" text-anchor="end" fill="#2f6f9f">운항 압력 P</text><path d="M30 34H110" stroke="#a8321e" stroke-dasharray="4 3"/><text x="114" y="37" font-size="9" fill="#a8321e">2P</text><path d="${Array.from({length:9},(_,i)=>`M${36+i*8} 122L${40+i*8} ${i%3?48:34}L${44+i*8} 122`).join('')}" stroke="#a8321e" fill="none"/><path d="${Array.from({length:27},(_,i)=>`M${116+i*7} 122L${119.5+i*7} 78L${123+i*7} 122`).join('')}" stroke="#2f6f9f" fill="none"/><text x="70" y="138" font-size="9" text-anchor="middle">약 30회</text><text x="212" y="138" font-size="9" text-anchor="middle">약 16,000회 뒤 균열</text></svg>`;
  quiz({eb:'기록 보관함 · 시제 동체 시험 보고서',h:'너무 좋았던 시험 결과',body:`<p>제작사는 1953년 시제 동체로 피로 시험을 했다. 결과는 약 1만 6천 회. 기대 수명 1만 회를 넉넉히 넘겼으니 안전하다고 보았다. 그런데 이 동체는 피로 시험을 하기 전에 강도 시험에 먼저 쓰였다.</p><div class="charts">${c}</div>`,
    qs:[['pA','먼저 두 배 압력을 받은 창 모서리에는 무슨 일이 생겼나?',['모서리만 조금 늘어났다가, 압력을 빼자 둘레가 눌러 압축 잔류 응력이 남았다','균열이 이미 끝까지 자랐다','아무 변화도 없다'],0],['pB','압축 잔류 응력이 있으면 피로 수명은?',['비행 때 모서리가 실제로 받는 당기는 힘이 줄어 길어진다','짧아진다'],0],['pC','승객을 태운 비행기들은 그런 큰 압력을 받은 적이 없다. 그렇다면 이 시험은?',['실제 비행기의 수명을 그대로 보여 준다','실제 비행기의 수명을 훨씬 길게 보여 주어 믿을 수 없다'],1]],
    hint:{pA:'많이 늘어난 곳은 작아지려 해도 제자리로 못 돌아옵니다. 둘레가 어떻게 할까요? (20초 줄어듦)',pB:'미리 눌러 둔 곳을 당기면? (20초 줄어듦)',pC:'시험한 동체와 하늘을 나는 동체가 같은 조건인가요? (20초 줄어듦)'},note:'압력 그림은 횟수를 줄여 그린 것입니다.',ok(){ give('proto'); }}); }
/* ===== 피로 시험기 ===== */
function snGame(){
  if(has('sn')) return say([['조사관','같은 시편도 수명이 몇 배씩 흩어진다. 한 번의 시험을 믿을 수 없는 까닭이다.',420]]);
  const X=n=>40+(Math.log10(n)-2.7)*78, Y=s=>132-(s-60)*.36, pts=[[1500,300],[2600,300],[4100,300],[7800,300],[12000,300],[9000,220],[17000,220],[31000,220],[60000,220],[90000,150],[210000,150],[420000,150],[800000,150]];
  let c=`<svg viewBox="0 0 340 170" class="chart" role="img" aria-label="응력과 수명"><path d="M40 12V138H330" stroke="${ink}" fill="none"/>`; for(const [n,l] of [[1e3,'1천'],[1e4,'1만'],[1e5,'10만'],[1e6,'100만']]) c+=`<path d="M${X(n)} 138v4" stroke="${ink}"/><text x="${X(n)}" y="152" font-size="9" text-anchor="middle">${l}</text>`; for(const s of [100,200,300,400]) c+=`<text x="35" y="${Y(s)+3}" font-size="9" text-anchor="end">${s}</text>`;
  c+=`<path d="M${X(900)} ${Y(360)}Q${X(7000)} ${Y(245)} ${X(900000)} ${Y(125)}" stroke="#a8321e" stroke-width="2" fill="none"/><path d="M40 ${Y(297)}H330" stroke="#2f6f9f" stroke-dasharray="4 3"/><text x="328" y="${Y(297)-4}" font-size="9" text-anchor="end" fill="#2f6f9f">창 모서리 297 MPa</text>${pts.map(p=>`<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1])}" r="3" fill="${ink}"/>`).join('')}<text x="185" y="166" font-size="9" text-anchor="middle">끊어질 때까지 횟수</text><text x="44" y="20" font-size="9">응력(MPa)</text></svg>`;
  quiz({eb:'피로 시험기',h:'작은 시편이 말하는 수명',body:`<p>같은 합금으로 만든 시편에 응력을 되풀이해 걸고 끊어질 때까지 센다. 점 하나가 시편 하나다. 가로축은 한 칸에 열 배씩 커진다.</p><div class="charts">${c}</div>`,
    qs:[['cA','창 모서리만큼의 응력에서 시편은 대략 언제 끊어지나?',['수천 회에서 1만 회 남짓','수십만 회','영원히 끊어지지 않는다'],0],['cB','같은 응력에서도 수명이 여러 배 흩어진다. 설계자는 어떻게 해야 하나?',['가장 오래 버틴 값을 쓴다','평균값을 그대로 쓴다','시험한 수명을 몇 배로 나누어 안전하게 쓰거나, 균열을 찾아낼 점검을 둔다'],2],['cC','응력을 절반으로 낮추면 수명은?',['두 배쯤 늘어난다','수십 배 넘게 늘어난다'],1]],
    hint:{cA:'파란 점선 가까이에 있는 점들을 보세요. (20초 줄어듦)',cB:'승객이 탄 비행기는 가장 짧은 쪽일 수도 있습니다. (20초 줄어듦)',cC:'300 MPa와 150 MPa의 점들을 비교하세요. (20초 줄어듦)'},note:'<span class="tag" style="margin:0 6px 0 0">재구성</span>점들은 설명을 위해 만든 값입니다.',ok(){ give('sn'); }}); }

function verdict(){
  const tl=Math.max(0,timeLeft), score=Math.max(10,Math.min(100,Math.round(60+40*tl/TIME_LIMIT)-miss*3-hints*4+(ENG()?5:0)));
  try{ const k='mt-score-5'; if(score>(+localStorage.getItem(k)||0)) localStorage.setItem(k,score); localStorage.setItem('mt-done-5','1'); }catch(e){}
  openModal(`<div class="eb">${score>=90?'수석 조사관':score>=70?'조사관':'수습 조사관'} · ${ENG()?'공학도':'일반'}</div><div class="score">${score}<span style="font-size:1rem;opacity:.7"> / 100점</span></div>
    <p>걸린 시간 ${fmt(TIME_LIMIT-tl)}${timeLeft<=0?' (제한 시간 초과)':''} · 실수 ${miss}번 · 힌트 ${hints}번</p>
    <div class="fb"><b>하중 · 비행마다 한 번</b><br>객실은 이륙할 때마다 약 57 kPa로 부풀었다가 꺼졌습니다. 한 번으로는 아무 일도 없지만, 되풀이되면 인장 강도보다 낮은 응력에서도 균열이 자랍니다.</div>
    <div class="fb"><b>형상 · 창 모서리와 구멍</b><br>평균 125 MPa였던 응력이 모서리에서는 약 297 MPa였습니다. 거기에 볼트와 리벳 구멍이 겹쳐 균열이 시작되었습니다.</div>
    <div class="fb"><b>시험 · 너무 오래 버틴 시제 동체</b><br>강도 시험에 먼저 쓴 동체로 피로 시험을 했습니다. 큰 압력이 남긴 압축 잔류 응력이 수명을 늘려, 실제 비행기보다 훨씬 좋은 결과가 나왔습니다.</div>
    <div class="fb"><b>조사 · 물속의 비행기</b><br>동체를 통째로 수조에 넣고 비행을 되풀이했습니다. 물은 에너지를 거의 품지 않아 시작점이 그대로 남았고, 바다에서 건진 조각과 맞춰 볼 수 있었습니다.</div>
    <h3 style="margin-top:16px">실제로는 어떻게 되었나</h3><p>조사 법정은 요크 피터의 사고 원인을 여압 객실의 피로 파괴로 결론 내렸습니다. 요크 요크의 잔해는 너무 깊은 바다에 가라앉아 건지지 못했고, 같은 원인일 가능성이 있다고만 판단했습니다. 조사 법정은 제작사가 당시의 관행에 따라 성실하게 설계했다고 보고 책임을 묻지 않았습니다. 코멧은 외판을 두껍게 하고 창을 둥글게 바꾼 뒤 1958년에 다시 취항했습니다. 1956년 영국의 내공성 규정은 강도 시험에 쓰지 않은 동체로 피로 시험을 하도록 바뀌었습니다.</p>
    <p>'네모난 창 때문에 떨어졌다'는 말은 절반만 맞습니다. 창의 모서리는 이미 둥글려져 있었고, 요크 피터의 균열은 승객 창이 아니라 지붕의 안테나 창에서 시작했습니다. 문제는 모서리에 몰린 응력을 실제보다 낮게 알고 있었다는 것입니다.</p>
    <p class="src"><span class="tag" style="margin:0 6px 0 0">재구성</span>공기와 물의 에너지, 시편 수명, 피로 줄무늬 그림, 대사와 현장 배치는 게임을 위해 만든 것입니다. 요크 피터의 정확한 시작점은 지금도 연구자마다 해석이 조금씩 다릅니다. 자료: <a href="https://asn.flightsafety.org/reports/1954/19540408_COMT_G-ALYY.pdf">Court of Inquiry 보고서 (1955)</a> · <a href="https://www.faa.gov/lessons_learned/transport_airplane/accidents/G-ALYV">FAA Lessons Learned</a> · <a href="https://aerossurance.com/?p=10066">Aerossurance</a> · Withey (1997), Engineering Failure Analysis</p>
    <div class="row"><a class="btnlink ghost" href="index.html">사건 목록</a><button id="again" type="button" class="ghost">처음부터 다시</button></div>`,'paper');
  $('again').onclick=()=>location.reload(); }
