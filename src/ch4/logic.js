const TIME_LIMIT = 1800;
let inv = [], flags = {}, paused = true, started = false, timeLeft = TIME_LIMIT, miss = 0, hints = 0, finished = false, searching = null, timeUpSaid = false, DIFF = 'n';
try{ DIFF = localStorage.getItem('mt-diff')==='e' ? 'e' : 'n'; }catch(e){}
const $ = id => document.getElementById(id);
const ENG = () => DIFF==='e';
const ITEMS = {
  report:{n:'소방관 진술', d:'1월 15일 낮 12시 30분쯤, 땅이 울리고 기관총 같은 연속음(리벳이 튀는 소리)이 난 뒤 탱크가 한꺼번에 벌어졌다. 불길도 화약 냄새도 없었다.'},
  thick:{n:'강판 두께 기록', d:'맨 아래 단 강판의 두께를 재니 0.67 in, 17 mm. 위로 갈수록 얇아져 맨 위 일곱째 단은 0.31 in, 8 mm다.'},
  loupe:{n:'확대경', d:'토목 기사의 공구함에서 꺼낸 열 배 확대경.'},
  flake:{n:'갈색 페인트 조각', d:'탱크 바깥벽에서 떨어진 페인트. 안쪽 면이 끈적하다.'},
  layers:{n:'페인트 층 관찰', d:'강판, 굳은 당밀, 갈색 페인트 순서로 쌓여 있다. 페인트를 칠하기 전에 이미 당밀이 새어 나와 굳어 있었다는 뜻이다.'},
  origin:{n:'파단면 스케치', d:'맨홀 바로 위 리벳 구멍에서 균열이 시작했다. 구멍은 펀치로 뚫고 다듬지 않아 가장자리가 거칠고, V자 무늬가 모두 그 구멍을 가리킨다. 휘거나 늘어난 흔적은 거의 없다.'},
  stress:{n:'후프 응력 계산', d:'당밀 높이 14.7 m, 바닥 압력 약 200 kPa, 맨 아래 단 응력 약 163 MPa. 당시 보스턴 건축법의 허용 응력 110 MPa보다 절반 가까이 크다. 같은 높이의 물이라면 약 116 MPa로 허용값 근처다.', recon:true},
  ledger:{n:'시험 기록부', d:'1915년 12월, 완공 직후 채운 시험용 물은 깊이 6 in(15 cm)뿐. 가득 찬 당밀 압력의 1 %도 안 된다. 그 뒤 당밀을 29번 채웠고 그중 4번은 거의 가득이었다.'},
  bend:{n:'홈 굽힘 시험', d:'홈을 낸 탱크 강판은 40 ℃에서는 접히지만 4 ℃에서는 거의 휘지 않고 끊어진다. 망간이 적어 천이온도가 15 ℃ 안팎으로 높다. 사고 날 기온은 약 4 ℃였다.', recon:true},
  neumann:{n:'현미경 관찰', d:'페라이트 결정립 안에 가는 평행선, 노이만 띠(변형 쌍정)가 보인다. 폭발 충격뿐 아니라 취성 균열이 초속 수백 m로 지나갈 때도 생기므로, 폭탄의 증거가 되지 못한다.'},
  energy:{n:'에너지 계산', d:'당밀 1만 2천 t의 무게중심이 약 7.4 m 높이에 있었다. 쏟아지며 풀려난 에너지는 약 0.9 GJ, TNT 약 200 kg과 맞먹는다. 6 t짜리 강판을 60 m 날리는 데 폭탄은 필요 없다.', recon:true}
};
const TOOLS=['loupe','flake'];
const COMBOS={'flake+loupe':'layers'};
const CASE_TEXT='1919년 1월 15일 낮, 보스턴 노스엔드의 커머셜가에서 높이 15 m, 지름 27 m의 당밀 탱크가 터졌다. 8,700 m³의 당밀이 거리를 덮쳐 21명이 목숨을 잃고 150명이 다쳤다. 회사는 무정부주의자의 폭탄이라고 주장한다. 다음 날 아침, 조사관은 아직 굳지 않은 갈색 거리로 들어간다.';
const HELP_MOVE='<p><b>이동</b>: WASD 또는 방향키, 달리기 Shift, 점프 Space. 휴대폰은 왼쪽 아래 조이스틱. 노란 표식 가까이에서 E·Enter를 누르거나 화면 아래 안내 문구를 클릭(휴대폰은 [조사]).</p><p><b>시점</b>: 화면을 드래그하면 돌아갑니다.</p>';
function noteFacts(){ const f=[];
  if(flags.resident) f.push(['주민 이야기','탱크는 처음부터 샜다. 채울 때마다 우르릉 신음 소리가 났고, 아이들은 깡통을 들고 가 새는 당밀을 받아 먹었다.']);
  if(flags.manhole) f.push(['맨홀','지름 20.5 in(52 cm). 보강판은 바깥쪽에만 붙어 있다. 둥근 구멍 가장자리의 응력은 멀리 떨어진 곳의 약 3배다.']);
  if(flags.piece) f.push(['날아간 강판','약 6 t짜리 조각이 60 m쯤 떨어진 고가 철도 옆까지 날아갔다. 회사는 이것이 폭발의 증거라고 말한다.']);
  return f; }
const ink='#2b1e12';
const ICO = {
  report:`<rect x="8" y="5" width="24" height="30" fill="#f6efdd" stroke="${ink}"/><path d="M12 12h16M12 17h16M12 22h12" stroke="${ink}"/><path d="M13 30h14" stroke="#8a2418" stroke-width="2" stroke-dasharray="2 2"/>`,
  thick:`<path d="M8 10h6v20H8zM26 10h6v20h-6z" fill="#8a9298" stroke="${ink}"/><rect x="14" y="13" width="12" height="14" fill="#6a4a36" stroke="${ink}"/><path d="M14 34h12M14 31v6M26 31v6" stroke="${ink}"/>`,
  loupe:`<circle cx="17" cy="16" r="10" fill="#cfe6ee" stroke="${ink}" stroke-width="2.5"/><path d="M24 24l9 10" stroke="#7a5a2a" stroke-width="5" stroke-linecap="round"/>`,
  flake:`<path d="M8 14l12-7 13 8-4 14-13 5-9-9z" fill="#5a3416" stroke="${ink}"/><path d="M12 17l8-4 7 5" stroke="#8a5a2a" fill="none"/>`,
  layers:`<rect x="6" y="24" width="28" height="9" fill="#7d868c" stroke="${ink}"/><rect x="6" y="17" width="28" height="7" fill="#2a1206" stroke="${ink}"/><rect x="6" y="10" width="28" height="7" fill="#7a4a20" stroke="${ink}"/>`,
  origin:`<rect x="5" y="6" width="30" height="28" fill="#f6efdd" stroke="${ink}"/><circle cx="20" cy="29" r="3" fill="none" stroke="${ink}" stroke-width="1.6"/><path d="M20 26V8" stroke="#8a2418" stroke-width="2"/><path d="M15 12l5 5 5-5M15 18l5 5 5-5" stroke="${ink}" fill="none"/>`,
  stress:`<rect x="5" y="6" width="30" height="28" fill="#f6efdd" stroke="${ink}"/><circle cx="20" cy="20" r="9" fill="none" stroke="#5a3416" stroke-width="3"/><path d="M20 20h7M20 20v-7M20 20h-7M20 20v7" stroke="#8a2418"/>`,
  ledger:`<path d="M7 7h12q1 0 1 2v25q0-2-2-2H7zM33 7H21q-1 0-1 2v25q0-2 2-2h11z" fill="#f6efdd" stroke="${ink}"/><path d="M10 13h7M10 17h7M23 13h7M23 17h7" stroke="${ink}"/><path d="M10 27h7" stroke="#2e86c1" stroke-width="2"/>`,
  bend:`<path d="M6 14l13 8" stroke="#8a9298" stroke-width="5"/><path d="M21 22l13-8" stroke="#8a9298" stroke-width="5"/><path d="M20 10v18" stroke="#8a2418" stroke-dasharray="2 2"/><text x="11" y="36" font-size="8" fill="${ink}" font-family="serif">4 ℃</text>`,
  neumann:`<circle cx="20" cy="20" r="14" fill="#e8e2d2" stroke="${ink}"/><path d="M8 17l10-10M22 33l10-9M9 24q8-3 11 9M20 7q2 10 13 12" stroke="${ink}" fill="none"/><path d="M12 20l8-8M14 22l8-8M16 24l8-8" stroke="#8a2418"/>`,
  energy:`<path d="M22 5L9 23h9l-3 12 15-19h-9z" fill="#e2b257" stroke="${ink}"/>`
};
const icon = (k,sz=40) => `<svg viewBox="0 0 40 40" width="${sz}" height="${sz}" aria-hidden="true">${ICO[k]||''}</svg>`;

const STAGES = [
 ['fire', ()=>has('report'), '무너진 소방서 앞에서 구조 작업을 하던 소방관에게 그 순간의 이야기를 들으세요.',
   ['시작한 곳에서 바로 앞, 소방 마차 옆에 서 있습니다.','노란 표식 가까이에서 E나 Enter.']],
 ['thick', ()=>has('thick'), '터진 탱크의 맨 아래 단 강판을 찾아 두께를 재세요.',
   ['탱크 받침 둘레에 휘어진 채 서 있는 큰 강판입니다.','마이크로미터 바늘은 0.67 in를 가리킵니다.']],
 ['tool', ()=>flags.toolbox, '토목 기사의 공구함을 여세요. 번호는 맨 아래 단 두께(1/100 in)입니다.',
   ['0.67 in를 1/100 in 단위로 쓰면 두 자리 숫자입니다.','67.']],
 ['origin', ()=>has('origin'), '맨홀이 붙은 강판을 확대경으로 살펴 균열이 시작된 곳을 찾으세요.',
   ['맨홀 강판은 탱크 받침 남쪽 받침대 위에 있습니다.','V자 무늬의 꼭짓점이 가리키는 쪽을 따라가면 맨홀 바로 위 구멍입니다.']],
 ['stress', ()=>has('stress'), '토목 기사의 책상에서 탱크 벽이 받던 힘을 계산하세요.',
   [()=>ENG()?'σ = ρgh·D / 2t. ρ = 1,400 kg/m³, h = 14.7 m, D = 27.4 m, t = 17 mm.':'그래프에서 당밀 선과 물 선이 두께 17 mm에서 만나는 값을 읽으세요.','당밀 약 163 MPa, 물 약 116 MPa, 허용 110 MPa.']],
 ['layers', ()=>has('layers'), '강판에서 갈색 페인트 조각을 떼어, 수첩에서 확대경과 함께 살펴보세요.',
   ['갈색 칠이 남은 강판은 부두 쪽에 누워 있습니다.','수첩(N)에서 페인트 조각과 확대경을 차례로 누르고 [함께 쓰기].']],
 ['ledger', ()=>has('ledger'), '떠밀려 온 회사 사무실의 금고에서 시험 기록을 찾으세요. 번호는 맨홀 지름에 있습니다.',
   ['세 자리입니다. 맨홀 강판에 새겨진 지름을 소수점 없이.','20.5 in이니 205.']],
 ['bend', ()=>has('bend'), '강재 화학자의 시험대에서 탱크 강판을 여러 온도로 굽혀 보세요.',
   ['세 온도에서 모두 굽혀 보면 질문이 나옵니다.','사고 날 기온은 4 ℃, 천이온도는 15 ℃ 안팎.']],
 ['bomb', ()=>has('neumann')&&has('energy'), '폭탄 주장을 검증하세요. 현미경으로 강판 조직을 보고, 멀리 날아간 강판 옆에서 에너지를 계산하세요.',
   ['현미경은 화학자 옆 탁자, 날아간 강판은 고가 철도 옆에 있습니다.',()=>ENG()?'E = mgh/2 = 1.22×10⁷ kg × 9.8 × 7.4 m ≈ 0.9 GJ. TNT 1 kg ≈ 4.2 MJ.':'당밀 전체가 평균 7.4 m 높이에서 떨어진 셈입니다.']],
 ['hear', ()=>finished, '임시 심리소에서 법원 감사관에게 조사 결과를 보고하세요.',
   ['모자라면 잠시 휴정하고 더 조사해도 됩니다.','폭탄엔 에너지 계산, 노이만 띠엔 현미경 관찰, 충분한 두께엔 응력 계산, 시험했다엔 기록부, 몰랐다엔 페인트 층, 예고 없는 파괴엔 굽힘 시험이나 파단면.']]];
/*====GAMES====*/
/* ===== 두께 재기 ===== */
function thickGame(){
  if(has('thick')) return say([['조사관','이미 쟀다. 맨 아래 단은 0.67 in였다.',420]]);
  const dial=v=>{ const a=(v/100)*Math.PI*2-Math.PI/2, p=[]; for(let i=0;i<100;i+=2){ const b=i/100*Math.PI*2-Math.PI/2, r=i%10?66:60; p.push(`<line x1="${80+Math.cos(b)*r}" y1="${80+Math.sin(b)*r}" x2="${80+Math.cos(b)*71}" y2="${80+Math.sin(b)*71}" stroke="${ink}" stroke-width="${i%10?.8:1.6}"/>`); } for(let i=0;i<100;i+=10){ const b=i/100*Math.PI*2-Math.PI/2; p.push(`<text x="${80+Math.cos(b)*49}" y="${84+Math.sin(b)*49}" font-size="11" text-anchor="middle">${i}</text>`); }
    return `<svg viewBox="0 0 160 160" style="width:190px" role="img" aria-label="다이얼 두께계"><circle cx="80" cy="80" r="75" fill="#fbf6e8" stroke="#8a6a2a" stroke-width="5"/>${p.join('')}<line x1="80" y1="80" x2="${80+Math.cos(a)*58}" y2="${80+Math.sin(a)*58}" stroke="#8a2418" stroke-width="2.4"/><circle cx="80" cy="80" r="5" fill="${ink}"/><text x="80" y="112" font-size="9" text-anchor="middle">1/100 in</text></svg>`; };
  quiz({eb:'맨 아래 단 강판',h:'두께 재기',body:`<p>탱크는 강판 일곱 단을 쌓아 만들었다. 이 조각은 바닥 바로 위, 가장 큰 힘을 받던 단이다. 다이얼 두께계를 물렸다. 한 바퀴가 1 in이다.</p><div class="charts">${dial(67)}<table class="tt"><tr><th>단</th><th>두께</th></tr><tr><td>7 (맨 위)</td><td>0.31 in</td></tr><tr><td>1 (맨 아래)</td><td>?</td></tr></table></div>`,
    qs:[['tA','바늘이 가리키는 두께는?',['0.31 in (8 mm)','0.67 in (17 mm)','0.76 in (19 mm)'],1],['tB','아래 단일수록 두꺼워야 하는 까닭은?',['위쪽 강판의 무게를 받아야 해서','액체가 깊을수록 압력이 커져 벽을 바깥으로 미는 힘이 커지기 때문에','땅의 습기로 녹이 슬기 때문에'],1]],
    hint:{tA:'바늘은 60과 70 사이, 70에 가깝습니다. (20초 줄어듦)',tB:'탱크를 채운 것은 액체입니다. (20초 줄어듦)'},ok(){ give('thick'); }}); }
/* ===== 후프 응력 ===== */
function stressGame(){
  if(has('stress')) return say([['토목 기사','계산은 끝났소. 허용값을 한참 넘었지.',300]]);
  if(!has('thick')) return say([['토목 기사','맨 아래 단 두께부터 재 오시오. 벽이 얼마나 두꺼웠는지 알아야 계산을 하지.',300]]);
  const X=t=>44+(t-8)*13.2, Y=s=>200-s*.52, P=r=>{ let d=''; for(let t=9;t<=28;t+=.5){ const v=r*9.8*14.73*27.43/2/(t/1000)/1e6; if(v>350) continue; d+=(d?' L':'M')+X(t).toFixed(1)+' '+Y(v).toFixed(1); } return d; };
  let c=`<svg viewBox="0 0 330 224" class="chart" role="img" aria-label="벽 두께에 따른 후프 응력"><path d="M44 16V200H318" stroke="${ink}" fill="none"/>`; for(const t of[10,15,20,25]) c+=`<text x="${X(t)}" y="213" font-size="9" text-anchor="middle">${t}</text>`; for(const v of[0,50,100,150,200,250,300]) c+=`<text x="38" y="${Y(v)+3}" font-size="9" text-anchor="end">${v}</text>`;
  c+=`<path d="M44 ${Y(110)}H318" stroke="#8a2418" stroke-dasharray="4 3"/><text x="316" y="${Y(110)+11}" font-size="9" text-anchor="end" fill="#8a2418">허용 응력 110 MPa</text><path d="${P(1400)}" stroke="#5a3416" stroke-width="2.4" fill="none"/><text x="${X(12.6)}" y="${Y(262)}" font-size="9" fill="#5a3416">당밀</text><path d="${P(1000)}" stroke="#2e86c1" stroke-width="2" fill="none"/><text x="${X(9.2)}" y="${Y(168)}" font-size="9" fill="#2e86c1">물</text><path d="M${X(17)} 200V${Y(163)}" stroke="${ink}" stroke-dasharray="2 3"/><circle cx="${X(17)}" cy="${Y(163)}" r="3" fill="#5a3416"/><circle cx="${X(17)}" cy="${Y(116)}" r="3" fill="#2e86c1"/><text x="${X(17)+4}" y="196" font-size="9">17 mm</text><text x="180" y="12" font-size="10" text-anchor="middle">맨 아래 단 응력(MPa) — 벽 두께(mm)</text></svg>`;
  const ring=`<svg viewBox="0 0 150 150" style="width:170px" role="img" aria-label="압력이 원통 벽을 벌리는 그림"><circle cx="75" cy="75" r="46" fill="#8a5a2a" opacity=".35"/><circle cx="75" cy="75" r="50" fill="none" stroke="${ink}" stroke-width="5"/>${[0,45,90,135,180,225,270,315].map(a=>{ const r=a*Math.PI/180; return `<path d="M${75+Math.cos(r)*18} ${75+Math.sin(r)*18}L${75+Math.cos(r)*40} ${75+Math.sin(r)*40}" stroke="#8a2418" stroke-width="2"/>`; }).join('')}<path d="M128 60v-26M128 90v26" stroke="#2e6a4a" stroke-width="3"/><text x="128" y="28" font-size="11" text-anchor="middle">σ</text><text x="75" y="79" font-size="11" text-anchor="middle">p</text></svg>`;
  quiz({eb:'토목 기사의 책상',h:'벽이 받던 힘',body:`<p class="hand">"액체는 벽을 바깥으로 밉니다. 그러면 원통 벽은 둘레 방향으로 잡아당겨지지요. 통을 조이는 테(후프) 같다고 해서 후프 응력이라 부릅니다."</p>${ENG()?`<p class="hand">p = ρgh, σ = pD / 2t. 당밀 밀도 1,400 kg/m³, 높이 14.7 m, 지름 27.4 m, 두께 17 mm. 1915년 보스턴 건축법의 인장 허용 응력 16,000 psi ≈ 110 MPa.</p><div class="charts">${ring}</div>`:`<div class="charts">${ring}${c}</div>`}`,
    qs:[['sA','당밀이 가득 찼을 때 맨 아래 단 강판의 응력은?',['약 55 MPa','약 163 MPa','약 490 MPa'],1],['sB','같은 높이까지 물을 채웠다면?',['약 116 MPa로 허용값과 비슷하다','약 230 MPa로 더 커진다','당밀과 똑같다'],0],
      ['sE','공학도: 허용 응력 110 MPa를 지키려면 맨 아래 단 두께는?',['약 12 mm','약 17 mm','약 25 mm'],2,1],['sC','맨홀 구멍 가장자리의 응력은 약 3배다. 당시 강판의 항복 강도는 200~250 MPa쯤이었다. 그 자리는?',['여전히 여유가 있다','항복 강도를 훌쩍 넘어 국부적으로 늘어나거나 갈라지기 쉽다','응력이 0이 된다'],1]],
    hint:{sA:'p = 1,400×9.8×14.7 ≈ 200 kPa부터. (20초 줄어듦)',sB:'응력은 밀도에 비례합니다. (20초 줄어듦)',sE:'t = pD / 2σ. (20초 줄어듦)',sC:'163의 3배와 비교하세요. (20초 줄어듦)'},note:'<span class="tag" style="margin:0 6px 0 0">재구성</span>리벳 이음으로 줄어드는 단면은 빼고 계산한 값입니다. 실제 응력은 이보다 큽니다.',btn:'계산 확인',ok(){ give('stress'); }}); }
/* ===== 홈 굽힘 시험 ===== */
function bendGame(){
  if(has('bend')) return say([['강재 화학자','시험은 다 끝났습니다. 차가우면 부러집니다.',330]]);
  const T=[[4,'얼음물에서 막 꺼냄',6],[15,'실온',24],[40,'더운물에서 꺼냄',78]]; let k=-1; flags.bt=flags.bt||{};
  const pic=i=>{ if(i<0) return `<svg viewBox="0 0 240 120" style="width:320px"><rect x="20" y="52" width="200" height="16" fill="#8a9298" stroke="${ink}"/><path d="M116 52l4 8 4-8z" fill="#fbf6e8" stroke="${ink}"/><path d="M120 10v34M114 36l6 9 6-9" stroke="#8a2418" stroke-width="2" fill="none"/><path d="M40 82l-8-14h16zM200 82l-8-14h16z" fill="#6a5a42"/></svg>`;
    const a=T[i][2]/2, y=70+Math.sin(a*Math.PI/180)*0, br=i<2; return `<svg viewBox="0 0 240 150" style="width:320px"><g transform="translate(${br?116:120} 60) rotate(${-a})"><rect x="-96" y="-8" width="96" height="16" fill="#8a9298" stroke="${ink}"/></g><g transform="translate(${br?126:120} 60) rotate(${a})"><rect x="0" y="-8" width="96" height="16" fill="#8a9298" stroke="${ink}"/></g>${br?'<path d="M114 46l6 9-5 8 7 10" stroke="#8a2418" stroke-width="2.4" fill="none"/>':''}<text x="120" y="142" font-size="12" text-anchor="middle">${i===0?'뚝 부러짐. 거의 휘지 않음':i===1?'조금 휘다가 부러짐':'크게 휘고도 끊어지지 않음'} (${T[i][2]}°)</text></svg>`; };
  const Q=()=>[0,1,2].every(i=>flags.bt[i]);
  quiz({eb:'강재 화학자의 시험대',h:'같은 강판, 다른 온도',body:`<p class="hand">"탱크 강판에서 띠를 잘라 홈을 냈습니다. 온도를 바꿔 가며 굽혀 보시죠. 그날 낮 기온은 화씨 40도, 섭씨로 4도쯤이었습니다."</p><div class="row" id="bT">${T.map((t,i)=>`<button type="button" class="ghost" data-i="${i}">${t[0]} ℃ · ${t[1]}</button>`).join('')}</div><div class="charts" id="bP">${pic(-1)}</div>
    <table class="tt"><tr><th>강판</th><th>망간</th><th>천이온도</th></tr><tr><td>탱크 강판</td><td>매우 적음</td><td>15 ℃ 안팎까지 높음</td></tr><tr><td>오늘날 구조용 강</td><td>1 % 안팎</td><td>0 ℃보다 한참 아래</td></tr></table>`,
    qs:[['bA','사고 날 탱크 강판은 어떤 상태였나?',['천이온도보다 따뜻해 질겼다','천이온도보다 차가워, 홈이 있으면 휘지 않고 갈라지는 쪽이었다','온도와 상관없다'],1],['bB','망간이 적으면 왜 불리한가?',['강이 가벼워져서','망간이 하던 일, 곧 저온에서도 질긴 조직을 만드는 효과가 줄어 천이온도가 올라가서','녹이 덜 슬어서'],1],['bC','당시 검사 규격에 맞았다는 강판인데 왜 걸러지지 않았나?',['규격이 상온 강도와 늘어남만 보고, 저온에서 홈이 있을 때의 질김은 보지 않아서','시험을 아예 하지 않아서'],0]],
    note:'세 온도에서 모두 굽혀 본 뒤 답하세요. <span class="tag" style="margin:0 6px 0 0">재구성</span>',btn:'정리하기',init(){ $('bT').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; const i=+b.dataset.i; flags.bt[i]=1; $('bP').innerHTML=pic(i); blip(i===2?220:i===1?320:900,i===2?.3:.08,i===2?'triangle':'square',.12); b.classList.add('on'); }; },
    hint:{bA:'4 ℃와 15 ℃를 비교하세요. (20초 줄어듦)'},ok(){ if(!Q()){ openModal('<div class="eb">시험대</div><h2>아직 이르다</h2><p>세 온도에서 모두 굽혀 봐야 비교할 수 있다.</p><div class="row"><button data-close type="button">계속</button></div>','paper'); return; } give('bend'); }}); }
/* ===== 노이만 띠 ===== */
function microGame(){
  if(has('neumann')) return say([['강재 화학자','노이만 띠는 폭탄의 서명이 아닙니다.',330]]);
  let s=7; const r=()=>(s=(s*16807)%2147483647)/2147483647, P=[]; for(let j=0;j<5;j++) for(let i=0;i<6;i++) P.push([i*52+(j%2)*26-10+r()*18,j*50+r()*18]);
  let g=''; P.forEach(([x,y],i)=>{ const n=7,pt=[]; for(let k=0;k<n;k++){ const a=k/n*6.283+r()*.5, q=26+r()*7; pt.push([x+Math.cos(a)*q,y+Math.sin(a)*q]); } g+=`<polygon points="${pt.map(p=>p.map(v=>v.toFixed(1)).join()).join(' ')}" fill="${i%7===3?'#5a4a3a':['#e9e2d0','#ded6c2','#f2ecdc'][i%3]}" stroke="#4a3e30" stroke-width="1"/>`; if(i%7!==3&&i%2===0){ const a=r()*3.1; for(let k=-2;k<=2;k++){ const ox=-Math.sin(a)*k*5, oy=Math.cos(a)*k*5; g+=`<path d="M${(x+ox-Math.cos(a)*17).toFixed(1)} ${(y+oy-Math.sin(a)*17).toFixed(1)}L${(x+ox+Math.cos(a)*17).toFixed(1)} ${(y+oy+Math.sin(a)*17).toFixed(1)}" stroke="#7a2a1a" stroke-width="1.1"/>`; } } });
  quiz({eb:'현미경',h:'결정립 속 가는 줄',body:`<p>터진 강판을 닦아 부식시켰다. 밝은 결정립(페라이트) 안에 가늘고 곧은 평행선이 보인다. 회사 측 전문가는 이것이 폭탄의 충격이 남긴 자국이라고 말했다.</p><div class="charts"><svg viewBox="0 0 290 220" style="width:360px;border-radius:50%/40%" role="img" aria-label="페라이트 결정립 안의 노이만 띠">${g}</svg></div>`,
    qs:[['mA','이 평행선, 노이만 띠는 무엇인가?',['페인트가 스며든 자국','결정이 아주 빠른 변형을 받아 일부가 거울처럼 뒤집힌 변형 쌍정','당밀이 만든 부식 무늬'],1],['mB','폭탄 없이도 생길 수 있을까?',['없다. 폭약만 만들 수 있다','있다. 취성 균열은 초속 수백 m로 달리므로, 균열이 지나간 자리도 똑같이 빠른 변형을 받는다'],1],['mC','그렇다면 노이만 띠로 알 수 있는 것은?',['폭탄의 종류','변형이 매우 빨랐다는 사실뿐, 원인이 폭탄인지 균열인지는 가릴 수 없다'],1]],
    note:'<span class="tag" style="margin:0 6px 0 0">재구성</span>조직 그림은 실제 관찰을 단순하게 그린 것입니다.',ok(){ give('neumann'); }}); }
/* ===== 에너지 ===== */
function energyGame(){
  if(has('energy')) return say([['조사관','폭탄은 필요 없었다. 당밀의 무게만으로 충분했다.',420]]);
  flags.piece=true;
  const sv=`<svg viewBox="0 0 320 130" class="chart" role="img" aria-label="탱크와 날아간 강판"><path d="M0 112H320" stroke="${ink}"/><rect x="24" y="32" width="72" height="80" fill="#6a3a16" stroke="${ink}"/><path d="M60 72h34" stroke="#fff" stroke-dasharray="2 2"/><circle cx="60" cy="72" r="4" fill="#e2b257"/><text x="100" y="76" font-size="9">무게중심 7.4 m</text><text x="60" y="26" font-size="9" text-anchor="middle">1만 2천 t</text><path d="M100 60Q190 6 268 104" stroke="#8a2418" fill="none" stroke-dasharray="4 3"/><rect x="258" y="100" width="26" height="8" fill="#6a4a36" stroke="${ink}"/><text x="270" y="94" font-size="9" text-anchor="middle">6 t</text><path d="M96 122H270" stroke="${ink}"/><text x="184" y="121" font-size="9" text-anchor="middle">약 60 m</text></svg>`;
  quiz({eb:'고가 철도 옆 · 날아온 강판',h:'무엇이 이 강판을 날렸나',body:`<p>약 6 t짜리 강판이 60 m쯤 떨어진 이곳까지 날아와 고가 철도 기둥을 꺾었다. 회사는 폭탄이 아니고서야 불가능한 일이라고 말한다.</p><div class="charts">${sv}</div>${ENG()?'<p class="hand">탱크 안 당밀의 위치 에너지 E = mg(h/2). m = 1.22×10⁷ kg, h/2 = 7.4 m. TNT 1 kg ≈ 4.2 MJ.</p>':'<p class="hand">무거운 액체가 높이 쌓여 있으면 그 자체로 큰 에너지를 품는다. 1만 2천 t이 평균 7.4 m를 떨어지면 약 880 MJ. TNT 1 kg은 약 4.2 MJ다.</p>'}`,
    qs:[['eA','쏟아진 당밀이 풀어놓은 에너지는 TNT 얼마와 맞먹나?',['약 2 kg','약 20 kg','약 200 kg'],2],['eB','6 t 강판을 60 m 날리는 데 필요한 에너지는 몇 MJ 정도다. 그렇다면?',['당밀 에너지의 1 %도 안 되므로 폭탄 없이도 충분하다','당밀 에너지로는 모자라 폭탄이 있어야 한다'],0],['eC','폭탄이었다면 함께 나와야 할 흔적은?',['불길과 그을음, 화약 냄새, 안쪽으로 팬 자국','새어 나온 당밀 자국'],0]],
    hint:{eA:'880 ÷ 4.2. (20초 줄어듦)',eB:'880 MJ와 몇 MJ를 견주어 보세요. (20초 줄어듦)'},btn:'계산 확인',note:'<span class="tag" style="margin:0 6px 0 0">재구성</span>공기 저항과 충돌 손실은 뺀 어림값입니다.',ok(){ give('energy'); }}); }
function layersPeek(){ if(has('layers')) return say([['조사관','페인트 아래에 이미 당밀이 있었다.',420]]); if(has('flake')) return say([['조사관','조각은 떼어 두었다. 수첩에서 확대경과 함께 살펴보자.',420]]);
  if(!has('loupe')) return say([['조사관','갈색 페인트가 들떠 있다. 맨눈으로는 그냥 페인트다. 확대경이 있으면 층을 볼 수 있겠다.',420]]);
  say([['조사관','들뜬 페인트를 한 조각 떼어 냈다. 안쪽이 끈적하다.',420]],()=>give('flake')); }

function verdict(){
  const tl=Math.max(0,timeLeft), score=Math.max(10,Math.min(100,Math.round(60+40*tl/TIME_LIMIT)-miss*3-hints*4+(ENG()?5:0)));
  try{ const k='mt-score-4'; if(score>(+localStorage.getItem(k)||0)) localStorage.setItem(k,score); localStorage.setItem('mt-done-4','1'); }catch(e){}
  openModal(`<div class="eb">${score>=90?'수석 조사관':score>=70?'조사관':'수습 조사관'} · ${ENG()?'공학도':'일반'}</div><div class="score">${score}<span style="font-size:1rem;opacity:.7"> / 100점</span></div>
    <p>걸린 시간 ${fmt(TIME_LIMIT-tl)}${timeLeft<=0?' (제한 시간 초과)':''} · 실수 ${miss}번 · 힌트 ${hints}번</p>
    <div class="fb"><b>설계 · 얇은 벽</b><br>맨 아래 단이 받은 후프 응력은 약 163 MPa로, 당시 허용값 110 MPa를 절반 가까이 넘었습니다. 물이었다면 허용값 근처였을 두께입니다. 당밀은 물보다 1.4배 무겁습니다.</div>
    <div class="fb"><b>형상 · 맨홀과 펀치 구멍</b><br>둥근 구멍 가장자리에는 응력이 약 3배로 몰립니다. 거기에 펀치로 뚫고 다듬지 않은 리벳 구멍이 겹쳐, 균열이 시작되기 좋은 자리가 되었습니다.</div>
    <div class="fb"><b>재료 · 차가우면 깨지는 강</b><br>망간이 적은 강판이라 천이온도가 높았고, 4 ℃의 그날 낮에는 홈이 있으면 휘지 않고 갈라지는 상태였습니다. 응력, 홈, 낮은 온도가 한자리에서 만났습니다.</div>
    <div class="fb"><b>관리 · 물 6인치</b><br>완공 시험은 깊이 15 cm의 물이 전부였습니다. 가득 찬 당밀 압력의 1 %도 되지 않습니다. 새는 곳은 고치지 않고 갈색으로 칠해 가렸습니다.</div>
    <h3 style="margin-top:16px">실제로는 어떻게 되었나</h3><p>회사는 무정부주의자의 폭탄이라고 주장했지만, 법원이 임명한 감사관 휴 오그던은 여러 해에 걸친 심리 끝에 1925년 4월 회사의 책임이라고 결론 내렸습니다. 탱크의 구조가 약했다는 것이었습니다. 2014년 구조 기술자 로널드 메이빌은 벽이 당시 기준으로도 너무 얇았고, 망간이 적은 강판은 취성 파괴에 약했으며, 균열은 맨홀 위 리벳 구멍 부근에서 시작했을 가능성이 크다고 분석했습니다. 다만 정확한 시작점은 끝내 확정되지 않았습니다. 발효로 생긴 가스 압력이나 되풀이된 채우기가 어떤 역할을 했는지도 의견이 갈립니다.</p>
    <p class="src"><span class="tag" style="margin:0 6px 0 0">재구성</span>응력과 에너지는 단순한 식으로 다시 계산했고, 굽힘 각도, 조직 그림, 파단면 그림, 대사와 현장 배치는 게임을 위해 만든 것입니다. 자료: <a href="https://zweiglist.com/?p=2036478">Mayville (2014), The Great Boston Molasses Tank Failure of 1919</a> · <a href="https://mse.engin.umich.edu/internal/demos/case-study-molasses-tank-failure">University of Michigan MSE</a> · <a href="https://www.boston.gov/news/100-years-ago-today-molasses-crashes-through-bostons-north-end">City of Boston Archives</a></p>
    <div class="row"><a class="btnlink ghost" href="index.html">사건 목록</a><button id="again" type="button" class="ghost">처음부터 다시</button></div>`,'paper');
  $('again').onclick=()=>location.reload(); }
