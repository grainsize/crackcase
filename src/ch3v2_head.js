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
