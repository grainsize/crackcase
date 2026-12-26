/*==META==*/
{"name":"알로하 243편","desc":"1988년 4월, 하와이 상공 7,300 m에서 여객기의 지붕이 뜯겨 나갔다. 작은 균열 수백 개가 한 줄로 이어진 날이었다.",
"real":{"sun":[0.50,0.56,-0.66],"sunFog":[1.0,0.93,0.78],"mist":0.001,"mistTop":2},
"when":"1988년 5월 · 하와이 마우이섬 카훌루이 공항","court":"공개 청문회","insT":"확대경으로 본 겹침 이음의 리벳 줄","insH":"구멍마다 양옆으로 뻗은 매끈한 작은 부채꼴을 다시 보자.",
"sub":"1988년 4월 28일 오후, 하와이 섬 사이를 날던 보잉 737의 앞쪽 지붕 5.5 m가 고도 약 7,300 m에서 뜯겨 나갔습니다. 객실 승무원 한 명이 실종되었고 65명이 다쳤지만, 비행기는 지붕이 열린 채 마우이섬에 내렸습니다. 당신은 활주로 옆에 서 있는 그 비행기를 조사하러 온 조사관입니다.",
"lead":"짧은 섬 노선이 동체에 무엇을 남겼는지 세어 보고, 떨어진 접착과 리벳 구멍의 작은 균열들을 들여다보고, 균열 하나와 여럿의 차이를 실험하세요. 제한 시간은 30분. 마지막 청문회에서는 주장마다 알맞은 증거를 내밀어야 합니다.",
"eng":"여압 동체의 응력과 비행당 시간을 직접 계산합니다."}
/*==PRE==*/
const ITEMS = {
  brief:{i:'paper',n:'기장의 진술', d:'순항 고도 24,000 ft에 이르자마자 큰 소리와 함께 조종실 문이 사라지고 파란 하늘이 보였다. 날씨는 맑았고, 13분 뒤 마우이섬에 내렸다.'},
  record:{i:'gauge',n:'비행 기록', d:'비행 35,496시간에 이착륙 89,680회. 한 번에 평균 24분을 날았다. 설계할 때 목표로 삼은 횟수는 75,000회였다. 시간은 젊고 횟수는 늙은 비행기였다.'},
  loupe:{i:'loupe',n:'확대경', d:'정비 공구함에서 꺼낸 열 배 확대경.'},
  hoop:{i:'stress',n:'동체 응력 계산', d:'두께 0.91 mm 외판에 비행마다 약 107 MPa가 걸렸다 풀린다. 한 번으로는 아무 일도 없지만 9만 번 가까이 되풀이되었다.',recon:true},
  joint:{i:'layer',n:'겹침 이음의 구조', d:'외판은 약 75 mm 겹쳐 접착제로 붙이고 리벳 세 줄로 눌렀다. 힘은 접착제가 나르기로 했는데, 접착이 떨어지자 리벳 구멍이 모두 떠맡았다. 접시머리 구멍은 가장자리가 칼날처럼 얇았다.'},
  origin:{i:'crack',n:'리벳 줄 스케치', d:'겹침 이음 윗줄의 리벳 구멍마다 양옆에 매끈한 피로 균열이 있다. 한 곳이 아니라 이웃한 구멍 여러 개에서 거의 동시에 자랐고, 마지막에 서로 이어졌다.'},
  powder:{i:'chip',n:'흰 가루', d:'벌어진 이음매 사이에서 긁어낸 흰 가루. 겉으로는 소금처럼 보인다.'},
  corr:{i:'drop',n:'부식 생성물', d:'흰 가루는 알루미늄의 부식 생성물이다. 접착이 떨어진 틈으로 바닷바람의 소금물이 스며들었고, 부풀어 오른 가루가 이음매를 더 벌렸다.',recon:true},
  msd:{i:'seq',n:'균열 하나와 여럿', d:'균열이 하나면 보강 띠에서 멈춘다. 줄지은 구멍마다 작은 균열이 있으면, 하나가 옆으로 넘어가는 순간 지퍼처럼 이어져 멈추지 않는다.',recon:true},
  flap:{i:'chart',n:'안전하게 찢어진다는 가정', d:'동체는 균열이 보강 띠에서 꺾여 작은 문처럼 열리도록 설계했다. 그래서 큰 사고가 되기 전에 눈에 띈다고 보고 따로 점검을 정하지 않았다. 보강 띠의 접착까지 떨어질 줄은 몰랐다.'},
  insp:{i:'book',n:'정비 기록', d:'제작사는 여러 줄의 이음매를 점검하라고 권했지만 의무로 정해진 곳은 한 줄뿐이었다. 점검은 밤에 비계 위에서 했고, 와전류 검사를 했다는 기록은 남아 있지 않다.'}
};
const TOOLS=['loupe','powder'];
const COMBOS={'loupe+powder':'corr'};
const CASE_TEXT='1988년 4월 28일, 힐로를 떠나 호놀룰루로 가던 여객기의 지붕이 하늘에서 뜯겨 나갔다. 승객들은 안전벨트를 매고 있었고, 통로에 서 있던 객실 승무원 한 명이 실종되었다. 비행기는 기적처럼 마우이섬에 내렸다. 며칠 뒤, 바닷바람 부는 주기장에 조사단이 모였다.';
function noteFacts(){ const f=[];
  if(flags.seen) f.push(['승객이 본 균열','한 승객이 비행기에 오르다가 문 옆 이음매를 따라 난 긴 틈을 보았다. 정비사가 알고 있으리라 여겨 말하지 않았다.']);
  if(flags.crew) f.push(['실종된 승무원','사고 순간 통로에서 음료를 나눠 주던 승무원은 37년 동안 일한 사람이었다. 바다에서 찾지 못했다.']);
  if(flags.sea) f.push(['섬 노선','한 번 뜨면 20~40분 만에 다음 섬에 내린다. 동체는 하루에도 열 번 넘게 부풀었다 꺼지고, 늘 바닷바람을 맞는다.']);
  return f; }
const STAGES = [
 ['brief', ()=>has('brief'), '주기장에서 기다리는 기장에게 그날의 이야기를 들으세요.', ['시작한 곳 바로 앞에 서 있습니다.','노란 표식 가까이에서 E나 Enter.']],
 ['record', ()=>has('record'), '운항 관리사에게 이 비행기가 몇 번 뜨고 내렸는지 확인하세요.', ['트럭 옆, 기록판이 걸린 탁자입니다.','시간이 아니라 횟수를 보세요.']],
 ['tool', ()=>flags.toolbox, '정비 공구함을 여세요. 번호는 사고기의 편명 세 자리입니다.', ['이번 사건의 제목에 있습니다.','243.']],
 ['hoop', ()=>has('hoop'), '구조 기술자의 책상에서 비행마다 외판에 걸리는 응력을 구하세요.', [()=>ENG()?'σ = pR/t. p = 51.7 kPa, R = 1.88 m, t = 0.91 mm.':'표의 마지막 줄을 읽으세요.','약 107 MPa.']],
 ['joint', ()=>has('joint'), '격자 받침 위의 외판 조각에서 겹침 이음의 구조를 살펴보세요.', ['비행기 앞쪽에 놓인 탁자입니다.','접착이 붙어 있을 때와 떨어졌을 때를 비교하세요.']],
 ['origin', ()=>has('origin'), '뜯겨 나간 이음매의 리벳 줄을 확대경으로 살펴 균열이 시작된 곳을 찾으세요.', ['천막 옆 받침대에 세워 둔 흰 외판입니다.','구멍의 양옆입니다.']],
 ['corr', ()=>has('corr'), '금속학자에게 이음매의 흰 가루를 받아, 수첩에서 확대경과 함께 살펴보세요.', ['금속학자의 천막은 받침대 왼쪽입니다.','수첩(N)에서 흰 가루와 확대경을 차례로 누르고 [함께 쓰기].']],
 ['msd', ()=>has('msd'), '시험기 앞에서 균열이 하나일 때와 여럿일 때를 비교하세요.', ['주기장 왼쪽의 시험기입니다.','세 가지를 모두 당겨 보세요.']],
 ['flap', ()=>has('flap'), '설계 기술자에게 동체가 안전하게 찢어지도록 한 설계를 들으세요.', ['주기장 오른쪽, 도면이 걸린 천막입니다.','보강 띠가 하는 일이 핵심입니다.']],
 ['insp', ()=>has('insp'), '정비 기록 보관함을 여세요. 번호는 이 비행기가 뜨고 내린 횟수 다섯 자리입니다.', ['비행 기록에 있습니다.','89680.']],
 ['hear', ()=>finished, '청문회 의장에게 조사 결과를 보고하세요.', ['모자라면 잠시 쉬고 더 조사해도 됩니다.','폭발물엔 리벳 줄, 젊은 비행기엔 비행 기록, 강도엔 겹침 이음, 멈춘다엔 균열 하나와 여럿, 점검엔 정비 기록, 교훈엔 부식이나 횟수.']]];
/*==GAMES==*/
function recordGame(){ flags.sea=true; if(has('record')) return say([Isay('시간으로는 중년, 횟수로는 세계에서 손꼽히게 늙은 비행기였다.')]);
  quiz({eb:'운항 기록판',h:'시간과 횟수',body:P('동체는 뜰 때마다 부풀고 내릴 때마다 꺼진다. 오래 날든 잠깐 날든 한 번은 한 번이다. 이 비행기는 섬과 섬 사이만 오갔다.')+`<div class="charts">${tbl(['','사고기','대륙을 건너는 비행기(보기)'],[['비행 시간','35,496시간','60,000시간'],['이착륙 횟수','89,680회','10,000회'],['설계 목표 횟수','75,000회','75,000회']])}</div>`,
   qs:[['a','이 비행기는 한 번에 평균 얼마나 날았나?',['약 24분','약 2시간','약 6시간'],0],['b','동체의 피로는 무엇으로 세어야 하나?',['비행 시간','이착륙 횟수'],1],['c','표의 두 비행기 가운데 동체가 더 늙은 것은?',['섬 사이를 오간 사고기','대륙을 건너는 비행기'],0]],hint:{a:'35,496시간 × 60분 ÷ 89,680회. (20초 줄어듦)'},note:RC+'견주어 놓은 비행기의 숫자는 설명을 위한 보기입니다.',ok(){ give('record'); }}); }
function hoopGame(){ if(has('hoop')) return say([['구조 기술자','코멧 때와 같은 식입니다. 사람은 식을 잊지 않는데, 횟수를 잊지요.',300]]);
  const m=`<svg viewBox="0 0 220 150" class="chart" style="width:260px" role="img" aria-label="부푼 동체"><circle cx="90" cy="76" r="56" fill="#dfe8ee" stroke="${ink}" stroke-width="3"/>${[0,60,120,180,240,300].map(a=>{const r=a*Math.PI/180;return `<path d="M${90+Math.cos(r)*18} ${76+Math.sin(r)*18}L${90+Math.cos(r)*44} ${76+Math.sin(r)*44}" stroke="#a8321e" stroke-width="2"/>`;}).join('')}<path d="M162 58v-26M162 94v26" stroke="#2f6f9f" stroke-width="3"/><path d="M45 42l-8-7" stroke="#a8321e" stroke-width="5"/><text x="28" y="26" font-size="10">겹침 이음 S-10L</text><text x="172" y="80" font-size="12">σ</text><text x="90" y="80" font-size="12" text-anchor="middle">p</text></svg>`;
  quiz({eb:'구조 기술자의 책상',h:'비행마다 한 번',body:P('"객실은 바깥보다 7.5 psi, 51.7 kPa 높게 부풉니다. 얇은 외판이 둘레 방향으로 당겨지지요. 길이 방향 이음매가 그 힘을 고스란히 받습니다."',1)+`<div class="charts">${m}${tbl(0,[['압력 차이','51.7 kPa'],['동체 반지름','1.88 m'],['외판 두께','0.91 mm'],...(ENG()?[]:[['외판 응력(계산)','107 MPa']]),['외판의 항복 강도','약 320 MPa']])}</div>`,
   qs:[['a','외판 응력은 항복 강도의 약 얼마인가?',['3분의 1','3분의 2','거의 같다'],0],['c','공학도: 외판의 후프 응력은?',['약 54 MPa','약 107 MPa','약 214 MPa'],1,1],['b','3분의 1밖에 안 되는데도 균열이 생긴 까닭은?',['구멍 가장자리에서는 응력이 몇 배로 몰리고, 그것이 9만 번 가까이 되풀이되어서','외판이 처음부터 찢어져 있어서'],0]],hint:{a:'107 ÷ 320. (20초 줄어듦)',c:'51,700 × 1.88 ÷ 0.00091. (20초 줄어듦)'},note:RC+'이음매와 뼈대의 영향을 뺀 단순한 계산입니다.',btn:'계산 확인',ok(){ give('hoop'); }}); }
function jointGame(){ if(has('joint')) return say([Isay('접착제가 할 일을 리벳 구멍이 떠맡았다. 그 구멍은 그 일을 하도록 만들지 않았다.')]);
  const pic=(d)=>`<svg viewBox="0 0 340 120" style="width:390px"><path d="M10 40H220V54H10z" fill="#c8d0d6" stroke="${ink}"/><path d="M120 ${d?64:58}H330V${d?78:72}H120z" fill="#aab4bc" stroke="${ink}"/>${d?`<path d="M122 55h96v8h-96z" fill="#f4f0e4"/><g fill="#e8ecee">${[130,150,176,196,210].map(x=>`<circle cx="${x}" cy="${59+x%3}" r="3"/>`).join('')}</g>`:'<path d="M122 54h96v4h-96z" fill="#d9b04a"/>'}${[136,170,204].map((x,i)=>`<path d="M${x-9} 40h18l-6 14h-6z" fill="#8a949a" stroke="${ink}"/><rect x="${x-3}" y="52" width="6" height="${d?28:22}" fill="#8a949a" stroke="${ink}"/>`).join('')}<g fill="none" stroke="#a8321e" stroke-width="2">${d?'<path d="M14 47H122Q134 47 136 60T160 71H326"/><path d="M127 40l-5 5" stroke-width="4"/><path d="M145 40l5 5" stroke-width="4"/>':'<path d="M14 47H128Q160 50 190 60T232 65H326"/><path d="M14 44H150Q190 48 214 60T250 68H326"/>'}</g><text x="170" y="22" font-size="11" text-anchor="middle">${d?'접착이 떨어짐: 힘이 첫 줄 구멍으로 몰린다':'접착이 붙어 있음: 힘이 넓게 나뉜다'}</text><text x="170" y="110" font-size="11" text-anchor="middle">${d?'칼날 같은 가장자리에 균열':'리벳은 누르고만 있다'}</text></svg>`;
  lab('joint',{eb:'외판 조각',h:'겹쳐 붙인 이음매',body:P('위 외판과 아래 외판을 약 75 mm 겹쳐 놓았다. 사이에는 상온에서 굳는 접착천을 넣고, 접시머리 리벳 세 줄로 눌렀다. 빨간 선은 힘이 지나는 길이다.'),tries:[['붙어 있을 때',pic(0)],['떨어졌을 때',pic(1)]],
   qs:[['a','접착이 떨어지면 힘을 떠맡는 것은?',['리벳 구멍, 그중에서도 바깥쪽 첫 줄','아무것도 힘을 받지 않는다'],0],['b','접시머리 구멍이 불리한 까닭은?',['머리를 묻으려고 깎은 자리가 얇은 외판을 뚫고 나가 가장자리가 칼날처럼 되므로','머리가 튀어나와 바람을 받으므로'],0],['c','상온에서 굳는 접착천의 약점은?',['얼음 가까이 두었다가 꺼내 쓰는데, 물방울이 맺히거나 먼저 굳으면 제대로 붙지 않는다','너무 단단하게 붙는다'],0]],ok(){ give('joint'); }}); }
function msdGame(){ const pic=k=>{ const n=9, H=[...Array(n)].map((_,i)=>34+i*34), c=k===0?[[4,14]]:k===1?H.map((_,i)=>[i,7]):null; return `<svg viewBox="0 0 340 120" style="width:390px"><rect x="6" y="14" width="328" height="78" fill="#d4dade" stroke="${ink}"/><g fill="#8a949a">${[17,323].map(x=>`<rect x="${x-9}" y="14" width="18" height="78"/>`).join('')}</g>${k===2?'<path d="M26 53h288" stroke="#101418" stroke-width="7"/>':''}${H.map(x=>`<circle cx="${x}" cy="53" r="5" fill="#f4f0e4" stroke="${ink}"/>`).join('')}${c?c.map(([i,l])=>`<path d="M${H[i]-5-l} 53h${l}M${H[i]+5} 53h${l}" stroke="#a8321e" stroke-width="3"/>`).join(''):''}<text x="170" y="110" font-size="11" text-anchor="middle">${['긴 균열 하나: 옆 구멍까지 가도 보강 띠에서 멈춘다','짧은 균열 여럿: 하나하나는 눈에 띄지 않는다','한 곳이 이어지면 지퍼처럼 끝까지 열린다'][k]}</text></svg>`; };
  if(has('msd')) return say([Isay('찾아야 할 것은 큰 균열 하나가 아니라, 줄지어 선 작은 균열들이었다.')]);
  lab('msd',{eb:'외판 시험기',h:'균열 하나, 균열 여럿',body:P('리벳 구멍이 한 줄로 뚫린 외판을 당긴다. 양쪽의 짙은 띠는 균열을 막으려고 덧댄 보강 띠다.'),tries:[['긴 균열 하나',pic(0)],['구멍마다 짧은 균열',pic(1)],['조금 더 당기기',pic(2)]],
   qs:[['a','균열의 전체 길이가 같다면 더 위험한 것은?',['긴 균열 하나','줄지어 선 짧은 균열 여럿'],1],['b','그 까닭은?',['구멍 사이에 남은 살이 모두 함께 얇아져, 하나가 이어지면 다음도 버티지 못해서','짧은 균열이 더 날카로워서'],0],['c','짧은 균열 여럿이 더 무서운 또 다른 까닭은?',['하나하나가 작아 눈으로 찾기 어렵다','소리가 크게 난다'],0]],note:RC+'시험 장치와 그림은 단순하게 만든 것입니다.',ok(){ give('msd'); }}); }
function flapGame(){ if(has('flap')) return say([['설계 기술자','종이 위에서는 멈추었습니다. 띠가 붙어 있다는 조건에서요.',290]]);
  quiz({eb:'설계 기술자의 도면',h:'작은 문처럼 열리기',body:P('"균열이 길어지면 약 25 cm마다 덧댄 보강 띠에 부딪힙니다. 거기서 방향이 꺾여 외판이 작은 문처럼 열리고, 압력이 빠지지요. 비행기는 무사하고, 모두가 그 구멍을 보게 됩니다. 그래서 숨은 균열을 찾는 점검은 따로 정하지 않았습니다."',1)+tbl(['설계의 가정','실제'],[['균열은 한 곳에서 시작한다','이웃한 구멍 여럿에서 함께 시작했다'],['보강 띠는 외판에 붙어 있다','띠의 접착도 떨어져 있었다'],['열리면 누구나 본다','승객이 보았지만 전해지지 않았다']]),
   qs:[['a','이 설계가 믿은 것은?',['균열이 생기지 않는다','균열이 생겨도 띠에서 멈추고 눈에 띈다'],1],['b','사고기에서 깨진 가정은?',['세 가지 모두','띠의 개수만'],0],['c','"눈에 띄는 손상"이라 점검을 정하지 않았다. 문제는?',['가정이 틀리면 아무도 찾지 않는 균열이 남는다','점검 비용이 늘어난다'],0]],ok(){ give('flap'); }}); }
function inspGame(){ if(has('insp')) return say([Isay('밤, 비계, 손전등, 수천 개의 리벳. 사람이 놓치기 쉬운 조건이었다. 그리고 기록이 없다.')]);
  quiz({eb:'정비 기록 보관함',h:'권고와 의무 사이',body:P('사고 여섯 달 전의 정비 기록이다. 제작사의 권고와 당국의 지시, 실제로 한 일이 나란히 묶여 있다.')+tbl(['','내용'],[['제작사 권고','위아래 여러 줄의 겹침 이음을 모두 점검'],['당국의 의무 지시','위쪽 한 줄(S-4)만'],['이번에 터진 곳','S-10L'],['한 일','밤에 비계 위에서 눈으로 점검'],['와전류 검사 기록','(찾을 수 없음)']]),
   qs:[['a','터진 이음매는 의무 점검 대상이었나?',['그렇다','아니다. 권고에는 있었지만 의무는 아니었다'],1],['b','조사에서 밝혀진 것은?',['균열은 와전류 검사로 찾을 수 있는 크기였다','어떤 방법으로도 찾을 수 없었다'],0],['c','리벳 수천 개를 밤새 눈으로 살필 때 생기기 쉬운 일은?',['주의가 흐려져 작은 균열을 놓친다','균열이 더 잘 보인다'],0]],ok(){ give('insp'); }}); }
const VERD={fb:[['횟수 · 짧은 비행의 무게','비행 시간은 많지 않았지만 89,680번 부풀었다 꺼졌습니다. 동체의 나이는 시간이 아니라 횟수로 셉니다.'],['이음 · 떨어진 접착','상온에서 굳힌 접착이 떨어지자, 힘을 나르지 않기로 한 리벳 구멍이 모든 힘을 떠맡았습니다.'],['환경 · 바닷바람','틈으로 스며든 소금물이 알루미늄을 부식시켰고, 부풀어 오른 부식물이 이음매를 더 벌렸습니다.'],['다발 균열 · 지퍼처럼','구멍마다 자란 작은 균열이 한순간에 이어졌습니다. 보강 띠에서 멈추리라던 가정은 균열이 하나일 때만 맞았습니다.']],
 real:['미국 교통안전위원회는 정비 프로그램이 접착의 떨어짐과 피로 손상을 찾아내지 못한 것을 원인으로 꼽았고, 이음매의 초기 결함을 끝까지 고치지 않은 제작사와 감독 당국의 책임도 함께 지적했습니다. 위원 한 명은 S-10L에서 시작했다는 결론에 의견을 달리했고, 정확히 어디서 어떻게 열렸는지는 지금도 다른 설명이 있습니다.','사고 뒤 항공업계는 노후 항공기 프로그램을 시작했습니다. 부식 관리가 의무가 되었고, 오래된 겹침 이음은 점검이 아니라 교체하게 되었으며, 비행기마다 이만큼만 날 수 있다는 횟수 한계를 정하게 되었습니다. 호놀룰루 공항에는 실종된 승무원을 기리는 정원이 있습니다.'],
 recon:'응력 계산, 부식물과 리벳 줄 그림, 시험 결과, 정비 기록의 문장, 대사와 현장 배치는 게임을 위해 만든 것입니다. 기체의 모습과 도색도 단순하게 바꾸었습니다.',src:[['FAA Lessons Learned, N73711','https://www.faa.gov/lessons_learned/transport_airplane/accidents/N73711'],['NTSB, Aloha Airlines Flight 243','https://www.ntsb.gov/investigations/pages/dca88ma054.aspx'],['NTSB 권고문 A-89-53~69','https://www.ntsb.gov/safety/safety-recs/Recletters/A89_53_69.pdf']]};
/*==HEAR==*/
const HEAR={
 open:[['청문회 의장','알로하 243편 사고 공개 청문회를 시작합니다. 실종된 승무원의 동료들도 와 계십니다. 조사관은 증거로 답해 주십시오.',220]],
 rounds:[
  {who:'항공사 임원',p:280,sum:'폭발물이 있었던 것 아닙니까?',claim:[['항공사 임원','지붕이 한꺼번에 사라졌습니다. 저절로 이런 일이 생길 수 있습니까? 누군가 폭발물을 실은 게 아닙니까?',280]],ok:['origin'],no:'그것이 폭발이 아니라는 증거입니까?',lose:{brief:'기장이 소리를 들은 것은 압니다. 무엇이 터졌는지를 말해 주십시오.'},
   win:{origin:[Isay('뜯긴 자리의 리벳 구멍마다 매끈한 피로 균열이 있습니다. 그을음도, 안쪽에서 밀어낸 자국도 없습니다.'),Isay('수천 번의 비행이 만든 균열입니다. 폭발은 압력 그 자체였습니다.'),['항공사 임원','…',280]]}},
  {who:'항공사 임원',p:280,sum:'35,000시간이면 아직 한창인 비행기입니다.',claim:[['항공사 임원','같은 기종 가운데 5만, 6만 시간을 난 비행기도 많습니다. 우리 비행기는 늙은 비행기가 아닙니다.',280]],ok:['record'],no:'시간이 적은 것은 사실 아닙니까?',
   win:{record:[Isay('이 비행기는 한 번에 평균 24분을 날았습니다. 뜨고 내린 횟수가 89,680번, 설계 목표보다 만 번 넘게 많습니다.'),Isay('동체는 시간이 아니라 부푼 횟수만큼 늙습니다. 세계에서 손꼽히게 늙은 비행기였습니다.'),['항공사 임원','정비 주기를 시간으로만 정하고 있었습니다.',280]]}},
  {who:'제작사 기술자',p:300,sum:'이음매에는 리벳이 세 줄이나 있습니다.',claim:[['제작사 기술자','접착이 떨어진다 해도 리벳 세 줄이면 강도는 충분합니다. 계산으로도 시험으로도 확인했습니다.',300]],ok:['joint','hoop'],no:'강도가 모자랐다는 말씀입니까?',
   win:{joint:[Isay('강도는 충분했습니다. 피로에는 충분하지 않았습니다. 접착이 떨어지면 첫 줄 구멍이 힘을 떠맡습니다.'),Isay('게다가 접시머리 구멍은 가장자리가 칼날 같습니다. 균열이 시작되기 가장 좋은 모양입니다.'),['제작사 기술자','그래서 뒤에 만든 기체는 이음을 바꾸었습니다.',300]],hoop:[Isay('평균 응력은 107메가파스칼로 낮습니다. 그러나 구멍 가장자리에서는 몇 배가 되고, 9만 번 가까이 되풀이되었습니다. 강도로 답할 문제가 아닙니다.'),['제작사 기술자','그래서 뒤에 만든 기체는 이음을 바꾸었습니다.',300]]}},
  {who:'제작사 기술자',p:300,sum:'균열은 보강 띠에서 멈추게 되어 있습니다.',claim:[['제작사 기술자','균열이 생겨도 25센티미터마다 띠가 있습니다. 작은 문처럼 열리고 끝나야 합니다. 5미터가 넘게 찢어질 수는 없습니다.',300]],ok:['msd','flap'],no:'설계대로라면 멈춰야 했습니다.',
   win:{msd:[Isay('균열이 하나라면 멈춥니다. 이 이음매에는 구멍마다 균열이 있었습니다. 한 곳이 이어지자 지퍼처럼 열렸습니다.'),['제작사 기술자','여러 곳에서 함께 자라는 경우는 시험하지 않았습니다.',300]],flap:[Isay('그 설계는 균열이 한 곳에서만 시작하고, 띠가 외판에 붙어 있다고 가정했습니다. 두 가정이 모두 틀렸습니다.'),['제작사 기술자','여러 곳에서 함께 자라는 경우는 시험하지 않았습니다.',300]]}},
  {who:'정비 책임자',p:250,sum:'점검했지만 균열은 보이지 않았습니다.',claim:[['정비 책임자','우리는 지시대로 점검했습니다. 균열은 없었습니다. 있었다면 고쳤을 겁니다.',250]],ok:['insp'],no:'지시를 어긴 것이 없습니다.',
   win:{insp:[Isay('의무 점검은 위쪽 한 줄뿐이었고, 터진 줄은 권고에만 있었습니다. 와전류 검사를 했다는 기록도 없습니다.'),Isay('밤에 비계 위에서 리벳 수천 개를 눈으로 보게 한 것은 사람의 문제가 아니라 체계의 문제입니다.'),['정비 책임자','…혼자서 밤새 본 직원이 있습니다. 그 친구 잘못으로 끝내지는 말아 주십시오.',250]]}},
  {who:'청문회 의장',p:220,sum:'늙어 가는 비행기들을 어떻게 해야 합니까?',ask:'교훈을 뒷받침할 증거를 고르세요.',claim:[['청문회 의장','하늘에는 이보다 더 늙어 갈 비행기가 수천 대입니다. 무엇을 바꿔야 합니까?',220]],ok:['corr','msd','record','insp','flap'],no:'그것은 대책이라 하기 어렵습니다.',
   win:{corr:[Isay('부식 관리를 의무로 만들어야 합니다. 부식은 이음매를 벌리고, 벌어진 이음매는 균열을 부릅니다.'),['청문회 의장','권고안에 넣겠습니다.',220]],msd:[Isay('작은 균열 여럿이 함께 생기는 시기를 시험으로 알아내고, 그 전에 이음매를 통째로 바꿔야 합니다.'),['청문회 의장','권고안에 넣겠습니다.',220]],record:[Isay('비행기마다 부풀 수 있는 횟수의 한계를 정하고, 그 전에 비행을 끝내야 합니다.'),['청문회 의장','권고안에 넣겠습니다.',220]],insp:[Isay('점검하는 사람에게 시간과 빛과 도구를 주십시오. 그리고 권고를 의무로 바꾸십시오.'),['청문회 의장','권고안에 넣겠습니다.',220]],flap:[Isay('저절로 눈에 띌 것이라는 가정을 버리고, 숨은 균열을 찾는 점검을 정해야 합니다.'),['청문회 의장','권고안에 넣겠습니다.',220]]}}],
 end:[['청문회 의장','원인은 겹침 이음의 접착 떨어짐과 여러 곳에서 자란 피로 균열, 그리고 이를 찾아내지 못한 정비 체계로 판단합니다.',220],['정비 책임자','통로에 서 있던 그분은 끝까지 승객들 곁에 있었다고 들었습니다.',250],Isay('그분의 이름으로 비행기들이 더 안전해져야 합니다.')]};
/*==LOOK==*/
const LOOK={sun0:[.50,.66,-.66],fog0:0xbcd4e4,fog:[.60,.74,.86],fogD:.0020,proc:{top:'.05,.20,.56',mid:'.28,.52,.82',cov:.54},glow:[1,.95,.82],sunC:[1,.93,.80],sunI:3.4,hemi:.44,grade:{ex:.84,sat:1.08,sh:[-.004,.002,.006]},me:['shirt',null],wet:{conc:.10},water:[.004,.060,.085],hillC:[.55,.75,.50],woodC:'vec3(.018,.034,.012),vec3(.085,.12,.035)',frac:[.36,.36,.36],insp:.6};
/*==WORLD==*/
function groundAt(x,z){ return Math.abs(x)>46||z<-52||z>44?null:0; }
function gh(x,z){ return 0; }
const CLAMP=p=>{ p.x=Math.max(-33,Math.min(33,p.x)); p.z=Math.max(-43,Math.min(30,p.z)); }, ORBIT=(a,t)=>{ camPos.set(-4+Math.sin(a)*13,5.4+Math.sin(t*.2),-14+Math.cos(a)*5); look.set(-5,3.2,12); }, START=[5,-38,0];
flat('grass',900,360,0,-120,-.02,mGrassG); flat('conc',110,92,0,-6,0,mFloor); flat('asphalt',900,34,0,66,.0,mFloor); flat('grass',900,40,0,60,-.01,mGrassG); flat('water',1600,700,0,452,-.5,mWater);
{ const mt=(x,z,w,h,d)=>{ const o=mesh(new T.SphereGeometry(1,40,18),mGrassG,x,-h*.12,z,scene); o.scale.set(w,h,d); o.userData.floor='hill'; o.userData.nocol=true; o.castShadow=false; }; mt(-250,-300,260,105,150); mt(120,-330,220,60,120); mt(330,-120,150,48,140); mt(-420,120,140,62,150); mt(-300,260,90,36,60); woods(130,170,150,0,-40,.8,3.4,6.0); }
function fusPiece(){ const q=new T.CylinderGeometry(FR,FR,rr(.7,1.4),10,1,true,0,rr(.4,.8)); q.translate(-FR*.3,0,-FR*.92); q.rotateX(-Math.PI/2); const m=new T.Mesh(q,rnd()<.5?mAlu:mWhite); m.castShadow=m.receiveShadow=true; m.userData.nocol=true; return m; }
/* 야자수 */
const mPalm=M(0x3f5a26,{side:T.DoubleSide,roughness:.8}), mTrunk=M(0x7a6a52,{roughness:1});
function palm(x,z,h){ const g=new T.Group(); g.position.set(x,0,z); g.rotation.y=rr(0,6); scene.add(g); g.userData.nocol=true; const c=new T.CatmullRomCurve3([V(0,0,0),V(.15,h*.35,0),V(.5,h*.7,.1),V(1.1,h,.15)]); mesh(new T.TubeGeometry(c,18,.16,9),mTrunk,0,0,0,g); for(let i=0;i<15;i++){ const L=rr(2.6,3.5), q=new T.PlaneGeometry(L,1.0,14,8), p=q.attributes.position, up=rr(.1,.75); for(let k=0;k<p.count;k++){ const t=p.getX(k)/L+.5, s=p.getY(k), w=Math.sin(Math.min(1,t*1.15)*3.0)*.95+.05; p.setXYZ(k,t*L*.92,up*t*L*.7-t*t*L*.62-Math.abs(s)*w*.55+(k%2?.03:0),s*w); } q.computeVertexNormals(); const f=mesh(q,mPalm,1.1,h,.15,g); f.rotation.y=i/15*6.283+rr(-.15,.15); } for(let i=0;i<4;i++) mesh(new T.SphereGeometry(.13,10,8),mWood,1.1+rr(-.25,.25),h-.22,.15+rr(-.25,.25),g); if(Math.abs(x)<33) col(x,z,.4); }
for(const [x,z,h] of[[-31,-34,8],[-27,-41,9.5],[31,-38,8.6],[32,-27,9.4],[-32,-22,7.6],[24,-45,9],[-14,-46,8.4],[12,-47,9.6],[-40,-10,9],[40,-8,8],[-36,38,8.6],[38,40,9]]) palm(x,z,h);
/* 보잉 737-200: 앞쪽 지붕이 없다 */
const PX=0, PZ=12, PY=3.25;
{ const g=new T.Group(); g.position.set(PX,0,PZ); scene.add(g); g.userData.nocol=true; const gone=(X,Y)=>{ const e0=-10.1+Math.sin(Y*5)*.12, e1=-4.6+Math.sin(Y*4+1)*.22+(Y>4?.25:0); return X>e0&&X<e1&&Y>3.02+Math.sin(X*2.1)*.12+Math.sin(X*5.7)*.06; };
  const S=[[-14.6,.05,.05,2.75,2],[-14.1,.5,.48,2.82,2],[-13.2,1.05,1.05,2.98,2],[-12,1.5,1.52,3.12,2],[-10.6,1.8,1.92,PY,2],[-9,1.88,2.0,PY,2],[5,1.88,2.0,PY,2],[9,1.5,1.62,3.6,2],[12.4,.8,.95,4.15,2],[14.8,.18,.3,4.6,2]]; const mOr=carM(0xc8501c), mRd=carM(0x7a1c1c), mWt=mWhite;
  g.add(loft(S,[mWt,mOr,mRd,mAlu],(X,Y)=>Y<2.28?3:Y>2.62&&Y<2.86?1:Y>2.48&&Y<=2.62?2:0,{keep:(X,A,Y)=>!gone(X,Y),nx:190,na:150}));
  /* 안쪽: 바닥, 벽 안감, 휘어진 뼈대, 좌석 */ box(24,.08,3.3,mDarkIn,-1.4,2.42,0,g).userData.nocol=true; g.add(loft([[-12,1.40,1.42,3.12,2],[-10.6,1.72,1.84,PY,2],[-9,1.80,1.92,PY,2],[5,1.80,1.92,PY,2]],[mInner],null,{keep:(X,A,Y)=>!gone(X,Y+.02),nx:60,na:90})); box(.08,3.2,3.2,mPaper,-10.35,3.7,0,g).userData.nocol=true; box(.1,2.1,.9,mDarkIn,-10.28,3.5,0,g).userData.nocol=true; { const e=mesh(new T.CircleGeometry(1.75,40),mDarkIn,-4.2,PY+.03,0,g); e.rotation.y=-Math.PI/2; e.scale.y=1.05; e.userData.nocol=true; }
  const st=[]; for(let i=0;i<6;i++) for(const s of[-1,1]) for(let k=0;k<3;k++) st.push([-9.3+i*.86,s*(.42+k*.46)]); const a=new T.InstancedMesh(new T.BoxGeometry(.46,.14,.42),mBlue,st.length), b=new T.InstancedMesh(new T.BoxGeometry(.12,.72,.42),mBlue,st.length), c=new T.InstancedMesh(new T.BoxGeometry(.05,.18,.3),mPaper,st.length), d=new T.Object3D(); st.forEach(([x,z],i)=>{ d.rotation.set(0,0,0); d.position.set(x,2.86,z); d.updateMatrix(); a.setMatrixAt(i,d.matrix); d.position.set(x+.25,3.2,z); d.rotation.z=-.18; d.updateMatrix(); b.setMatrixAt(i,d.matrix); d.position.set(x+.27,3.6,z); d.updateMatrix(); c.setMatrixAt(i,d.matrix); }); for(const o of[a,b,c]){ o.castShadow=o.receiveShadow=true; g.add(o); }
  for(let i=0;i<5;i++) for(const s of[-1,1]){ const P=[]; for(let k=0;k<=6;k++){ const t=k/6; P.push(V(-9.6+i*1.1+rr(-.05,.05)+t*rr(-.2,.3),2.9+t*rr(.5,1.0),s*(1.80+t*rr(-.05,.35)))); } const t=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P),10,.03,6),mInner,0,0,0,g); t.userData.nocol=true; } for(let i=0;i<9;i++){ const o=box(rr(.3,.7),.02,rr(.2,.5),mWhite,-9.4+i*.62,3.0+rr(0,.2),(i%2?1:-1)*(1.92+rr(0,.12)),g); o.rotation.set((i%2?1:-1)*rr(.7,1.4),rr(-.3,.3),rr(-.4,.4)); o.userData.nocol=true; } for(let i=0;i<8;i++) rope(V(-9+i*.6,3.0,(i%2?1:-1)*1.8),V(-9+i*.6+rr(-.3,.3),2.2+rr(0,.4),(i%2?1:-1)*rr(1.95,2.2)),.012,mRubber,g);
  /* 창문, 조종석 창, 문 */ for(const s of[-1,1]){ for(let x=-3.4;x<8.2;x+=.52){ const q=mesh(winG,mGlassD,x,3.62,s*(x>5?1.88-(x-5)*.095:1.862),g); q.scale.set(.62,1.0,1); q.rotation.y=s>0?0:Math.PI; q.userData.nocol=true; } for(const [x,w,z,r] of[[-12.62,.62,1.02,.55],[-13.15,.5,.62,1.0]]){ const q=box(.06,.42,w,mGlassD,x,3.95-(x<-13?.12:0),s*z,g); q.rotation.y=s*(Math.PI/2-r); q.rotation.z=.0; q.userData.nocol=true; } }
  /* 날개, 엔진, 꼬리, 바퀴 */ for(const s of[-1,1]){ slab([[-2.8,s*1.4],[3.6,s*1.4],[5.0,s*13.6],[3.6,s*13.7]],.26,mAlu,g,.06).position.y=2.05; slab([[10.4,s*.6],[13.4,s*.6],[14.6,s*5.2],[13.6,s*5.3]],.12,mWhite,g).position.y=4.5; const n=new T.Group(); n.position.set(.4,1.45,s*4.7); g.add(n); const e=lathe([[.34,-2.3],[.50,-2.1],[.56,-1.4],[.56,1.0],[.44,2.4],[.36,2.4]],mAlu,0,0,0,n,32); e.rotation.z=-Math.PI/2; cyl(.42,.42,.1,mDarkIn,-2.1,0,0,n,26).rotation.z=Math.PI/2; for(const k of[-.34,.34]){ const w=cyl(.5,.5,.32,mRubber,1.6,.5,s*2.5+k,g,28); w.rotation.x=Math.PI/2; const h=cyl(.26,.26,.34,mTyre,1.6,.5,s*2.5+k,g,18); h.rotation.x=Math.PI/2; } beam([1.6,.6,s*2.5],[1.5,2.0,s*2.3],.18,.18,mTyre,g); col(PX+1.6,PZ+s*2.5,1.0); col(PX+2.3,PZ+s*4.7,.9); col(PX+.4,PZ+s*4.7,1.1); col(PX-1.4,PZ+s*4.7,.9); } const fs=new T.Shape(); fs.moveTo(8.4,4.9); fs.lineTo(13.6,4.9); fs.lineTo(15.2,10.2); fs.lineTo(13.0,10.2); const fm=mesh(new T.ExtrudeGeometry(fs,{depth:.2,bevelEnabled:true,bevelThickness:.05,bevelSize:.05,bevelSegments:2}),mOr,0,0,-.1,g); fm.userData.nocol=true; for(const k of[-.18,.18]){ const w=cyl(.36,.36,.22,mRubber,-10.8,.36,k,g,24); w.rotation.x=Math.PI/2; } beam([-10.8,.4,0],[-10.6,1.7,0],.16,.16,mTyre,g); for(let q=-11.6;q<=8.4;q+=1.1) col(PX+q,PZ,q>5?.8:1.15);
}
{ const F=(x,z,w,d,h)=>{ const L=[]; for(const a of[-w/2,0,w/2]) for(const b of[-d/2,d/2]) L.push([[x+a,0,z+b],[x+a,h+1,z+b],.05,.05]); for(const y of[h*.5,h,h+1]) for(const b of[-d/2,d/2]) L.push([[x-w/2,y,z+b],[x+w/2,y,z+b],.045,.045]); truss(L,mYel); box(w,.06,d,mPlk,x,h,z,scene).userData.nocol=true; for(let q=-w/2;q<=w/2;q+=1.1) col(x+q,z,.75); }; F(-7,8.6,6.4,1.3,2.3); F(-7,15.6,6.4,1.3,2.3); }
/* 파단면: 겹침 이음 윗줄 */
const FT=fracTex((o,w,h)=>{ const x=o.x; o.grain([[-.7,-.48],[.7,-.48],[.7,.48],[-.7,.48]],[176,178,174],16,12000,6); o.streak(10,'150,140,120'); for(let i=0;i<60;i++){ x.strokeStyle=`rgba(${rnd()<.5?'90,90,86':'236,238,236'},.3)`; x.lineWidth=rr(.6,1.6); const a=rr(0,w),b=rr(0,h); x.beginPath(); x.moveTo(a,b); x.lineTo(a+rr(-120,120),b+rr(-20,20)); x.stroke(); }
  const y0=.03,y1=.21, F=[[-.7,y0],[.7,y0],[.7,y1],[-.7,y1]]; o.grain(F,[92,95,99],50,20000,5); for(let i=0;i<220;i++){ const u=rr(-.7,.7); x.strokeStyle=`rgba(${rnd()<.5?'214,217,220':'44,47,50'},.5)`; x.lineWidth=rr(1.4,3); x.beginPath(); x.moveTo(o.X(u),o.Y(y0+.01)); x.lineTo(o.X(u+rr(.02,.05)),o.Y(y1-.01)); x.stroke(); }
  for(let k=0;k<6;k++){ const u=-.60+k*.24, L=[.075,.088,.098,.092,.07,.05][k], R=[.09,.10,.095,.082,.062,.05][k]; for(const [s,l] of[[-1,L],[1,R]]){ const C=[[u+s*.02,y1]]; for(let t=0;t<=1.001;t+=.08) C.push([u+s*(.026+l*Math.cos(t*1.5708)),y1-(y1-y0)*Math.sin(t*1.5708)*.98]); C.push([u+s*.026,y0]); x.save(); o.poly(F); x.clip(); o.grain(C,[166,170,173],16,4200,3); x.save(); o.poly(C); x.clip(); for(let r=.01;r<l;r+=.0075){ x.strokeStyle=rnd()<.4?'rgba(92,98,102,.7)':'rgba(214,218,220,.5)'; x.lineWidth=rr(1,2.2); x.beginPath(); x.ellipse(o.X(u+s*.024),o.Y(y1),r*1000,(y1-y0)*1000*Math.min(1,.35+r/l),0,0,6.283); x.stroke(); } x.restore(); x.restore(); }
    x.beginPath(); x.moveTo(o.X(u-.040),o.Y(y1)); x.lineTo(o.X(u+.040),o.Y(y1)); x.lineTo(o.X(u+.022),o.Y(y0)); x.lineTo(o.X(u-.022),o.Y(y0)); x.closePath(); x.fillStyle='#17191b'; x.fill(); x.lineWidth=2.4; x.strokeStyle='rgba(230,232,234,.7)'; x.stroke(); }
  x.strokeStyle='rgba(16,18,20,.95)'; x.lineWidth=5; o.poly(F); x.stroke(); for(let k=0;k<6;k++) for(const v of[.36,-.14,-.34]){ x.beginPath(); x.arc(o.X(-.60+k*.24),o.Y(v),26,0,7); x.fillStyle='#a4a8a8'; x.fill(); x.lineWidth=2; x.strokeStyle='rgba(50,52,54,.7)'; x.stroke(); } for(let i=0;i<900;i++){ const u=rr(-.7,.7); x.fillStyle=`rgba(244,246,244,${rr(.2,.7)})`; x.beginPath(); x.arc(o.X(u),o.Y(y0-.012-Math.abs(rr(-.02,.02))),rr(1,5),0,7); x.fill(); } o.text('S-10L  FWD ←',-.66,.435,28,'rgba(30,40,60,.8)'); });
easel(7.0,-9.0,FT,mWhite,mYel);
tentR(16.6,-13.6,-.1); { const g=table(16.6,-13.4,-.1,2.0); scope(g,-.4); papers(g,2,1); }
tentR(-3.6,-15.4,.1); { const g=table(-3.6,-15.2,.1,2.2); papers(g,4,1.7); }
tentR(-17.4,-7.4,.2); { const g=table(-17.4,-7.0,.2,2.2); papers(g,3,1.6); board(-17.9,-4.4,Math.PI+.2,2.9,1.6,(x,w,h)=>{ x.fillStyle='#23415f'; x.fillRect(0,0,w,h); x.strokeStyle='#dfe9f2'; x.lineWidth=5; for(let i=0;i<6;i++){ x.strokeRect(70+i*150,120,150,130); x.strokeRect(70+i*150,250,150,130); x.fillStyle='rgba(223,233,242,.35)'; x.fillRect(62+i*150,110,18,280); } x.strokeStyle='#f2c04a'; x.lineWidth=9; x.beginPath(); x.moveTo(80,250); x.lineTo(220,250); x.lineTo(222,130); x.stroke(); x.fillStyle='#dfe9f2'; x.font='38px sans-serif'; x.fillText('TEAR STRAPS @ 10 IN.',70,70); x.fillText('CONTROLLED FLAPPING',70,450); }); }
{ const g=table(-11.6,1.6,0,3.0); for(let i=0;i<3;i++){ const q=fusPiece(); q.position.set(-1.0+i*1.0,1.0,.2); q.rotation.set(-1.45,0,rr(-.2,.2)); q.scale.setScalar(.55); q.material=i%2?mAlu:mWhite; g.add(q); } }
tester(24,-7,-Math.PI/2); { const g=table(13.4,-26,0,2.0); papers(g,3,1.5); board(13.4,-24,Math.PI,2.8,1.5,sign('#f1efe6','#1c2430',[['CYCLES  89,680',84,.38],['HOURS   35,496',84,.72]])); }
car('truck',22,-29,.35,0xd8dadb,{L:6,cargo:mWhite}); car('car',-9,-31,1.2,0xb83a24,{}); car('car',27,2,1.7,0xe8e4d6,{}); car('truck',25,22,2.6,0xc79a2c,{cargo:mYel});
{ const g=new T.Group(); g.position.set(-31,0,14); scene.add(g); box(7,4.2,18,mWhite,-3,2.1,0,g); box(8.4,.3,19.4,mSheet,-3,4.4,0,g); for(let i=0;i<5;i++) box(.1,1.4,2.4,mGlassD,.56,2.2,-7+i*3.5,g); for(let z=5;z<=23;z+=1.6) col(-31,z,1.2); }
toolboxAt(10.4,-19.6,Math.PI); chestAt(-12.4,-17,Math.PI/2); board(-1.6,-26.8,Math.PI,3.6,1.3,sign('#f1efe6','#1c2430',[['PUBLIC HEARING',90,.46],['ALOHA 243 · APRIL 28, 1988',52,.78]]),{y:2}); { const g=table(-1.6,-29.6,0,3); papers(g,4,2.4); }
for(let i=0;i<9;i++) cyl(.03,.17,.62,mRedP,-15.6+i*2.6,.31,4.6,scene,12); tape([[13,4],[20,6],[20,18]]);
function worldTick(dt,t){}
function splashRespawn(){ player.pos.set(5,0,-38); player.vy=0; }
/*==PEOPLE==*/
place('Crate.glb',12.6,-18.8,.8,.3,.6); place('Crate.glb',20,-12,.8,.5,.6);
N(['com',null],3.4,-31.8,2.9); N(['shirt',null],15,-24.6,-2.7); N(['lab',null],18.6,-12.6,-2.6); N(['shirt',null],-5.4,-14.2,2.4); N(['com',null],-.2,-28.2,-2.8); N(['vest',null],-19.2,-6.4,2.2); N(['weld',null],-20.6,-20.6,1.9);
const WB=['리벳마다 번호를 붙이세요.','소금기 때문에 벌써 하얗게 일어났네.','좌석은 그대로 두라던데.','사진부터 찍고 만지세요.'];
N(['vest',null],-4,3,0,[[-6,3.4],[10,3],[4,3.4]],WB,1.1); N(['gen',null],12,-4,0,[[12,-4],[-9,-3],[20,-4]],WB,1.1); N(['shirt',null],10,-34,0,[[9,-34],[20,-23],[3,-21]],WB,1.3); N(['com',null],-4,-37,0,[[-6,-37],[8,-29],[-4,-20]],['청문회가 곧 시작됩니다.','승무원 동료분들도 오셨습니다.'],1.2);
const OBJS=[
 {id:'brief',t:'기장',who:'사고기 기장',verb:'이야기하기',pos:[4.2,-33.2],show:()=>true,done:()=>has('brief'),act(){ say([['기장','순항 고도에 막 올랐을 때였습니다. 큰 소리가 나고 바람이 몰아쳤어요. 뒤를 돌아보니 조종실 문이 없고, 일등석 천장이 있어야 할 자리에 파란 하늘이 있었습니다.',250],Isay('그 상태로 내리신 겁니까?'),['기장','13분 걸렸습니다. 승객들은 벨트를 매고 있었어요. 하지만 통로에 서 있던 우리 승무원은… 37년을 하늘에서 일한 사람입니다.',250]],()=>{ flags.crew=true; give('brief'); }); }},
 {id:'record',t:'운항 관리사',who:'운항 관리사의 기록판',verb:'기록 보기',pos:[13.4,-27.6],show:()=>true,done:()=>has('record'),act(){ recordGame(); }},
 {id:'tool',t:'정비 공구함',who:'정비 공구함',verb:'자물쇠 풀기',pos:[10.4,-21.1],show:()=>true,done:()=>flags.toolbox,act(){ digitLock('정비 공구함','세 자리 숫자 자물쇠다. "편명" 쪽지가 붙어 있다.',3,'243',()=>{ flags.toolbox=true; openToolbox(); setTimeout(()=>{ toolLid.userData.torch.visible=false; give('loupe'); },700); }); }},
 {id:'hoop',t:'구조 기술자',who:'구조 기술자의 책상',verb:'응력 구하기',pos:[-3.4,-16.8],show:()=>true,done:()=>has('hoop'),act(){ hoopGame(); }},
 {id:'joint',t:'외판 조각',who:'겹침 이음 외판 조각',verb:'살펴보기',pos:[-11.6,-.1],show:()=>true,done:()=>has('joint'),act(){ jointGame(); }},
 {id:'frac',t:'뜯긴 이음매',who:'뜯겨 나간 이음매',verb:'들여다보기',pos:[7.0,-10.7],show:()=>true,done:()=>has('origin'),act(){ if(!has('loupe')&&!flags.origin) return say([Isay('리벳 구멍을 따라 우표처럼 뜯겼다. 구멍 옆면에 색이 다른 자국이 있는데, 0.9 mm 두께라 맨눈으로는 볼 수 없다. 확대경이 필요하다.')]); startInspect(); }},
 {id:'met',t:'금속학자',who:'금속학자의 천막',verb:'흰 가루 받기',pos:[15.6,-15.2],show:()=>true,done:()=>has('corr'),act(){ if(has('corr')) return say([['금속학자','이 가루는 원래 금속보다 부피가 몇 배로 큽니다. 틈에 갇히면 쐐기처럼 외판을 밀어내지요.',330]]); if(has('powder')) return say([['금속학자','가루는 드렸습니다. 수첩에서 확대경과 함께 살펴보세요.',330]]); if(!has('origin')) return say([['금속학자','어느 이음매를 봐야 하는지 먼저 찾아 주세요.',330]]); say([['금속학자','그 줄이군요. 겹친 틈에서 하얀 가루가 나왔습니다. 소금이라고들 하는데, 정말 그런지 보시겠습니까?',330]],()=>give('powder')); }},
 {id:'msd',t:'외판 시험기',who:'외판 시험기',verb:'당겨 보기',pos:[22.4,-7],show:()=>true,done:()=>has('msd'),act(){ msdGame(); }},
 {id:'flap',t:'설계 기술자',who:'설계 기술자의 도면',verb:'설명 듣기',pos:[-17.0,-8.8],show:()=>true,done:()=>has('flap'),act(){ flapGame(); }},
 {id:'cab',t:'정비 기록 보관함',who:'정비 기록 보관함',verb:'자물쇠 풀기',pos:[-11.0,-17],show:()=>true,done:()=>has('insp'),act(){ if(flags.chest) return inspGame(); digitLock('정비 기록 보관함','다섯 자리 숫자 자물쇠다. "이 비행기가 뜨고 내린 횟수" 쪽지가 붙어 있다.',5,'89680',()=>{ flags.chest=true; chestOpenT=0; chestLid.userData.lock.visible=false; setTimeout(()=>inspGame(),700); }); }},
 {id:'res',t:'승객',who:'그날 탔던 승객',verb:'이야기하기',pos:[-19.4,-22.0],show:()=>true,done:()=>flags.seen,act(){ say([['승객','비행기에 오를 때 문 옆 이음매를 따라 길게 금이 간 걸 봤어요. 말할까 하다가, 정비하는 분들이 어련히 알겠지 했지요.',460],Isay('자책하지 마십시오.'),['승객','그때 한마디만 했더라면 하고 날마다 생각해요. 이제는 이상한 게 보이면 꼭 말할 거예요.',460]],()=>{ flags.seen=true; hud(); }); }},
 {id:'final',t:'공개 청문회',who:'청문회 의장',verb:'보고 시작하기',pos:[-1.6,-31.6],show:()=>true,done:()=>finished,act(){ if(finished) return verdict(); if(!has('origin')||!has('joint')||!has('record')) return say([['청문회 의장','아직 이릅니다. 비행 기록과 이음매의 구조, 균열의 시작점까지 있어야 청문회를 열 수 있습니다.',220]]); startHearing(); }}
];
/*==SHOTS==*/
const SHOTS=[
 {d:6.5,p0:[-18,6.5,-4],p1:[-15,6.8,1],l0:[-6,3.4,12],l1:[-7,3.4,12],s:'1988년 5월, 하와이 마우이섬. 지붕이 없는 여객기 한 대가 주기장에 서 있다.'},
 {d:6,p0:[-3,6.6,3],p1:[-5,6.4,4.4],l0:[-7.4,3.2,12],l1:[-7.4,3.2,12],s:'고도 7,300 m에서 앞쪽 지붕 5.5 m가 뜯겨 나갔다. 승무원 한 명이 돌아오지 못했다.'},
 {d:6,p0:[20,4,-2],p1:[14,3.4,-1],l0:[2,3.4,12],l1:[0,3.4,12],s:'섬과 섬 사이를 9만 번 가까이 오르내린 비행기였다.'},
 {d:5.5,p0:[7.6,2.5,-41],p1:[5.8,2.2,-39.6],l0:[3,1.4,-32],l1:[3,1.4,-32],s:'제한 시간은 30분. 지붕이 왜 한꺼번에 열렸는지 밝혀라.'}];
/*==OBS==*/
const OBS=[['리벳 구멍의 양옆','구멍 양쪽으로 매끈한 부채꼴이 뻗어 있다. 접시머리 때문에 얇아진 위쪽 모서리에서 시작했다.',[-.03,.14]],
 ['이웃한 구멍마다 같은 자국','옆 구멍도, 그 옆 구멍도 마찬가지다. 한 곳에서 시작해 번진 것이 아니라 저마다 따로 자랐다.',[-.40,.12]],
 ['거칠게 찢어진 사이','부채꼴이 닿지 않은 좁은 사이만 거칠다. 마지막 비행에서 한꺼번에 이어진 자리다.',[.60,.10]]];
const PICK=[['가',[-.36,.36]],['나',[-.12,.19]],['다',[.48,-.14]],['라',[.60,.05]]], PICK_OK=1;
