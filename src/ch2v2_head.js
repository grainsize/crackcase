/* ================= 게임 상태 ================= */
const TIME_LIMIT = 1800;
let inv = [], flags = {}, paused = true, started = false, timeLeft = TIME_LIMIT, miss = 0, hints = 0, finished = false, searching = null, timeUpSaid = false, DIFF = 'n';
try{ DIFF = localStorage.getItem('mt-diff')==='e' ? 'e' : 'n'; }catch(e){}
const $ = id => document.getElementById(id);
const ENG = () => DIFF==='e';
const ITEMS = {
  torch:{n:'손전등', d:'시험소 기사의 손전등. 어둠과 서리 속에서도 파단면을 비출 수 있다.'},
  map:{n:'균열 지도', d:'갑판 조각들의 V자 무늬(셰브런)를 거꾸로 따라가면 62번 늑골, 화물창 입구 모서리에서 만난다. 균열은 갑판을 가로질러 양 옆판을 타고 내려가 바닥판 앞에서 멈췄다.'},
  sketch:{n:'파단면 스케치', d:'셰브런 꼭짓점이 모두 시작점 쪽을 가리킨다. 면은 평평하고 결정면이 반짝이며 전단 립이 거의 없다. 휘지 않고 단번에 쪼개진 벽개 파괴다.'},
  charpy:{n:'충격 천이 곡선', d:'20 J(15 ft·lb) 기준 천이온도: 갑판 D-62 약 41 ℃, 옆판 S-58 약 17 ℃, 바닥판 K-60 약 −12 ℃. 그날 밤 −3 ℃에서 갑판과 옆판은 유리처럼 깨지는 쪽, 바닥판만 질긴 쪽이었다.', recon:true},
  cert:{n:'강재 성적서와 조직', d:'Mn/C 비가 낮고 페라이트 결정립이 굵을수록 천이온도가 높다. D-62는 Mn/C 2.0·ASTM 5번, S-58은 3.0·7번, K-60은 4.8·8번. 같은 규격 강재라도 판마다 달랐다.', recon:true},
  kcalc:{n:'균열 끝 계산', d:'짐도 파도도 없었지만 선체 바탕 응력, 용접 잔류응력, 찬 갑판과 따뜻한 물의 온도 차, 각진 모서리가 겹쳐 결함 주변이 항복강도 가까이 당겨졌다. −3 ℃에서 임계 균열 길이는 약 5 mm, 화물창 모서리의 용접 결함은 10 mm였다.', recon:true},
  record:{n:'리벳선·겨울 기록', d:'같은 강재로 지은 리벳 이음 선박에서는 선체를 가로지르는 균열이 거의 없었다. 용접 선박의 큰 균열은 대부분 기온과 수온이 낮은 겨울에 일어났다.', recon:true},
  design:{n:'대책 검토서', d:'화물창 모서리를 둥글게, 갑판과 옆판에 균열을 멈출 리벳 띠(크랙 어레스터), 강재는 낮은 온도에서 충격 시험으로 골라 쓴다.'}
};
const TOOLS=['torch'];
const COMBOS={};
const CASE_TEXT='1943년 1월 16일 밤 11시 무렵, 미국 오리건주 포틀랜드 스완섬 조선소. 시운전을 마치고 부두에 묶여 있던 T2 유조선 스케넥터디호가 굉음과 함께 갑판부터 두 동강 났다. 짐도 없고 바다도 잔잔했다. 교과서에 \'두 동강 난 리버티선\'으로 자주 실리는 바로 그 사진의 배다. 리버티선과 같은 전시 비상 계획으로, 같은 방식의 용접 선체로 지었다.';
const HELP_MOVE='<p><b>이동</b>: WASD 또는 방향키, 달리기 Shift, 점프 Space. 휴대폰은 왼쪽 아래 조이스틱. 노란 표식 가까이에서 E·Enter를 누르거나 화면 아래 안내 문구를 클릭(휴대폰은 [조사]).</p><p><b>시점</b>: 화면을 드래그하면 돌아갑니다. 갑판에는 부두의 현문 사다리로 올라갑니다.</p>';
function noteFacts(){ const f=[];
  if(flags.witness) f.push(['당직 선원의 증언','밤 11시 무렵 대포 같은 굉음 한 번. 짐도 바람도 파도도 없었다. 배 가운데가 들려 올라가고 바닥판 하나로 꺾인 채 버텼다.']);
  if(flags.weather) f.push(['항만 기온 기록','그날 밤 기온 약 −3 ℃, 강물 약 4 ℃. 바람은 약했다.']);
  if(flags.tech) f.push(['시험소 기사','상온 인장 시험은 문제없다. 홈 낸 시편을 온도를 바꿔 쳐 보라.']);
  if(flags.tensile) f.push(['상온 인장 시험','세 강판 모두 항복강도와 늘어남이 규격을 넘었다. 이 시험으로는 차이가 안 보인다.']);
  return f; }
const ink='#2b1e12';
const ICO = {
  torch:`<rect x="6" y="16" width="20" height="9" rx="2" fill="#3a3a3a" stroke="${ink}"/><path d="M26 14h6l2 13h-8z" fill="#b08a3a" stroke="${ink}"/><path d="M34 16l5-3M34 20h5M34 24l5 3" stroke="#e2a23a" stroke-width="1.6"/>`,
  map:`<rect x="4" y="8" width="32" height="24" fill="#f6efdd" stroke="${ink}"/><path d="M8 20h24" stroke="${ink}" stroke-dasharray="2 2"/><path d="M14 13l4 3-4 3M20 13l4 3-4 3M26 13l4 3-4 3" fill="none" stroke="#8a2418" stroke-width="1.6"/><circle cx="31" cy="16" r="2" fill="#8a2418"/>`,
  sketch:`<rect x="5" y="9" width="30" height="22" fill="#f6efdd" stroke="${ink}"/><path d="M9 20l6-6v12zM16 20l6-6v12zM23 20l6-6v12z" fill="none" stroke="#8a2418" stroke-width="1.3"/>`,
  charpy:`<rect x="4" y="5" width="32" height="30" fill="#f6efdd" stroke="${ink}"/><path d="M8 30C16 30 18 29 21 20S26 10 33 10" fill="none" stroke="#8a2418" stroke-width="1.8"/><path d="M8 25h26" stroke="${ink}" stroke-dasharray="2 2"/>`,
  cert:`<path d="M8 5h18l6 6v24H8z" fill="#f6efdd" stroke="${ink}"/><circle cx="17" cy="22" r="7" fill="#d9d2c2" stroke="${ink}"/><path d="M12 20l4-3 5 2 1 5-5 3-4-2zM16 17v-3" fill="none" stroke="${ink}" stroke-width=".8"/>`,
  kcalc:`<rect x="5" y="5" width="30" height="30" fill="#f6efdd" stroke="${ink}"/><text x="9" y="18" font-size="9" font-family="serif" fill="${ink}">K=σ√πa</text><path d="M9 28h22" stroke="#8a2418" stroke-width="1.6"/><path d="M20 23v10" stroke="${ink}"/>`,
  record:`<rect x="8" y="5" width="24" height="30" fill="#f6efdd" stroke="${ink}"/><circle cx="14" cy="12" r="1.6" fill="${ink}"/><circle cx="20" cy="12" r="1.6" fill="${ink}"/><circle cx="26" cy="12" r="1.6" fill="${ink}"/><path d="M12 20h16M12 25h16M12 30h10" stroke="${ink}"/>`,
  design:`<path d="M6 30V12q0-4 4-4h20v22z" fill="#f6efdd" stroke="${ink}"/><path d="M6 20h24" stroke="#8a2418" stroke-width="2"/><circle cx="12" cy="20" r="1.3" fill="${ink}"/><circle cx="18" cy="20" r="1.3" fill="${ink}"/><circle cx="24" cy="20" r="1.3" fill="${ink}"/>`
};
const icon = (k,sz=40) => `<svg viewBox="0 0 40 40" width="${sz}" height="${sz}" aria-hidden="true">${ICO[k]||''}</svg>`;

const STAGES = [
 ['witness', ()=>flags.witness, '부두의 당직 선원에게 그날 밤 이야기를 들어 보세요.',
   ['현문 사다리 아래, 부두에 서 있는 선원입니다.','노란 표식 가까이 가서 E 또는 [조사].']],
 ['weather', ()=>flags.weather, '항만 관리인에게 그날 밤 기온 기록을 받아 두세요.',
   ['부두 남쪽 끝 관리소 앞에 있습니다.','기온과 물 온도는 뒤에서 충격 시험과 계산에 쓰입니다.']],
 ['map', ()=>has('map'), '갑판에 흩어진 균열 조각의 V자 무늬로 균열이 시작한 늑골을 찾으세요.',
   ['갑판으로 올라가 갈라진 틈 앞 조각 더미를 조사하세요. V자(셰브런)의 꼭짓점은 균열이 온 쪽, 곧 시작점을 가리킵니다.','화살표를 모두 거꾸로 이으면 62번 늑골, 3번 화물창 입구 모서리에서 만납니다.']],
 ['torch', ()=>has('torch')||flags.origin, '시험소 공구함에서 손전등을 꺼내세요. 번호는 균열이 시작한 늑골 번호입니다.',
   ['시험소는 부두 동쪽 천막입니다.','균열 지도에서 찾은 늑골 번호 62.']],
 ['origin', ()=>flags.origin, '균열 시작부에서 잘라 온 시편을 손전등으로 비춰 보세요.',
   ['시편은 선수 쪽 부두 끝 작업대에 있습니다.','V자 꼭짓점이 가리키는 끝이 시작점입니다.']],
 ['charpy', ()=>has('charpy'), '시험소 충격 시험기로 세 강판을 여러 온도에서 쳐서 천이온도를 구하세요.',
   ['각 강판마다 온도를 바꿔 서너 번 이상 쳐 보세요. 흡수 에너지가 20 J(점선)을 넘는 온도가 천이온도입니다.','갑판 D-62 약 41 ℃, 옆판 S-58 약 17 ℃, 바닥판 K-60 약 −12 ℃.']],
 ['cert', ()=>has('cert'), '시험소 책상의 강재 성적서와 조직 사진을 비교해, 왜 판마다 천이온도가 다른지 밝히세요.',
   [()=>ENG()?'붉은 시험선(0.5 mm)과 만나는 결정립계 수를 세어 평균 절편 길이를 구하고, G = −6.64 log₁₀(ℓ/mm) − 3.29로 결정립 번호를 구하세요.':'결정립이 굵을수록, Mn/C 비가 낮을수록 천이온도가 높습니다.','D-62: Mn/C 2.0, 결정립 굵음(ASTM 5) → 가장 취약. K-60: Mn/C 4.8, 가장 고움(ASTM 8) → 가장 질김.']],
 ['chest', ()=>flags.chest, '갑판의 증거 서류함을 여세요. 가장 먼저 깨질 강판부터 차례로 누르면 열립니다.',
   ['충격 천이 곡선이나 성적서를 떠올리세요. 천이온도가 높은 판일수록 먼저 깨집니다.','갑판 D-62 → 옆판 S-58 → 바닥판 K-60.']],
 ['kcalc', ()=>has('kcalc'), '화물창 모서리의 용접 결함에서, 짐도 파도도 없는데 균열이 달린 이유를 계산하세요.',
   [()=>ENG()?'임계 균열 길이 a_c = (1/π)(K_c / (Yσ))². Y=1.12, σ≈250 MPa, −3 ℃의 K_c≈35 MPa√m.':'그래프에서 −3 ℃의 임계 균열 길이를 읽고, 10 mm 용접 결함과 비교하세요.','a_c ≈ 5 mm < 10 mm. 추운 밤에는 이 결함만으로 균열이 달리기에 충분했습니다.']],
 ['design', ()=>has('design'), '늙은 리벳공의 균열 정지 모형으로 용접 선체와 리벳 선체를 비교하고 대책을 고르세요.',
   ['리벳 이음은 판과 판 사이에서 균열을 끊습니다. 용접 선체는 한 장짜리라 멈출 곳이 없습니다.','둥근 모서리, 크랙 어레스터 띠, 저온 충격 시험으로 고른 강재. 이 셋입니다.']],
 ['hear', ()=>finished, '해사위원회 사무실 앞에서 청문회를 여세요. 엉터리 주장마다 알맞은 증거를 내미세요.',
   ['모자라면 잠시 휴정하고 더 조사해도 됩니다.','용접공 탓엔 균열 지도·스케치, 과적·파도엔 균열 끝 계산, 인장 시험 합격엔 충격 천이 곡선, 같은 규격엔 성적서, 리벳으로 돌아가자엔 대책 검토서.']]];
