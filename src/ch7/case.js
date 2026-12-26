/*==META==*/
{"name":"실버 브리지","desc":"1967년 12월, 퇴근길의 다리가 1분도 안 되어 강으로 무너졌다. 시작은 3 mm 균열 하나였다.",
"real":{"sun":[0.62,0.24,-0.74],"sunFog":[0.92,0.76,0.60],"mist":0.005,"mistTop":3},
"when":"1968년 1월 · 미국 오하이오강 강변","court":"사고 조사 청문회","insT":"확대경으로 본 아이바 330번","insH":"검붉게 녹슨 작은 자리를 다시 보자.",
"sub":"1967년 12월 15일 오후 5시 무렵, 웨스트버지니아와 오하이오를 잇는 실버 브리지가 1분도 안 되어 강으로 무너졌습니다. 다리 위에 있던 차 37대 가운데 31대가 떨어져 46명이 목숨을 잃었습니다. 강에서 건진 조각은 강변 들판에 펼쳐졌고, 당신은 그 조각을 맞추는 조사관입니다.",
"lead":"쇠사슬처럼 이어진 강철 막대의 구조를 따져 보고, 구멍 속에 숨어 있던 작은 균열을 들여다보고, 응력과 부식이 함께 있을 때 무슨 일이 생기는지 실험하세요. 제한 시간은 30분. 마지막 청문회에서는 주장마다 알맞은 증거를 내밀어야 합니다.",
"eng":"임계 균열 크기를 온도별로 직접 계산합니다."}
/*==PRE==*/
const ITEMS = {
  brief:{i:'paper',n:'목격자 진술', d:'오후 5시쯤, 총소리 같은 큰 소리가 한 번 난 뒤 다리가 오하이오 쪽부터 접히듯 무너졌다. 1분도 걸리지 않았다. 바람은 거의 없었다.'},
  load:{i:'gauge',n:'교통 하중 기록', d:'1928년에 개통할 때 승용차는 약 0.7 t이었다. 1967년에는 약 1.8 t, 트럭은 27 t까지 다녔다. 그래도 무너진 순간의 하중은 막대를 끊을 만큼 크지 않았다.'},
  loupe:{i:'loupe',n:'확대경', d:'현장 공구함에서 꺼낸 열 배 확대경.'},
  redun:{i:'seq',n:'사슬 구조', d:'다리를 매단 사슬은 한 마디에 강철 막대가 두 개뿐이다. 하나가 끊어지면 남은 하나가 핀에서 비틀려 빠지고, 사슬이 끊어지면 다리 전체가 무너진다.'},
  origin:{i:'crack',n:'파단면 스케치', d:'아이바 330번 머리의 구멍 아래쪽. 구멍 안쪽 벽에 깊이 약 3 mm의 검붉은 균열이 있다. 아래쪽은 거기서부터 유리처럼 갈라졌고, 위쪽은 나중에 늘어나며 찢어졌다.'},
  rust:{i:'chip',n:'균열 속 녹 조각', d:'3 mm 균열의 벽에서 떼어 낸 녹. 겉으로는 그냥 붉은 가루다.'},
  oxide:{i:'layer',n:'녹의 층', d:'녹이 여러 겹이고 안쪽일수록 새것이다. 균열이 오랜 세월에 걸쳐 아주 천천히 깊어졌다는 뜻이다.',recon:true},
  sigma:{i:'stress',n:'구멍 둘레 응력', d:'막대 몸통의 설계 응력은 345 MPa. 구멍 가장자리에서는 응력이 세 배 가까이 몰려 항복 강도 517 MPa에 이른다. 보통 강을 쓰던 다리보다 처음부터 여유가 적었다.',recon:true},
  cold:{i:'cold',n:'온도와 임계 균열', d:'이 강은 차가워지면 파괴 인성이 떨어진다. 영하 가까운 온도에서는 약 3 mm 균열이면 부서진다. 20 ℃였다면 약 7 mm까지 버텼을 것이다.',recon:true},
  scc:{i:'drop',n:'응력과 부식 실험', d:'당기기만 한 시편도, 녹슬기만 한 시편도 끊어지지 않았다. 당기면서 습한 공기에 둔 시편에서만 균열이 자랐다. 응력 부식과 부식 피로가 함께 일어났다.',recon:true},
  insp:{i:'book',n:'점검 기록', d:'다리는 멀리서 쌍안경으로 보거나 사다리로 올라가 눈으로 살폈다. 균열은 핀과 막대가 맞닿은 구멍 안쪽에 있어, 분해하지 않고서는 어떤 방법으로도 볼 수 없었다.'}
};
const TOOLS=['loupe','rust'];
const COMBOS={'loupe+rust':'oxide'};
const CASE_TEXT='1967년 12월 15일, 성탄절 선물을 싣고 집으로 돌아가던 차들이 오하이오강의 실버 브리지 위에 늘어서 있었다. 오후 5시 무렵 다리가 무너져 46명이 숨졌다. 겨우내 강에서 건진 강철이 강변 들판에 원래 순서대로 놓였다.';
function noteFacts(){ const f=[];
  if(flags.sister) f.push(['쌍둥이 다리','같은 도면으로 지은 다리가 상류의 세인트메리스에 있다. 사고 직후 통행이 멈췄다.']);
  if(flags.silver) f.push(['은빛 칠','알루미늄 가루를 섞은 은색 칠 때문에 실버 브리지로 불렸다. 핀 이음의 틈 안쪽은 다시 칠할 수 없었다.']);
  if(flags.wind) f.push(['그날의 날씨','바람은 약했고 기온은 0 ℃에 가까웠다. 신호등 고장으로 차가 다리 위에 늘어서 있었다.']);
  return f; }
const STAGES = [
 ['brief', ()=>has('brief'), '강변에서 기다리는 보안관에게 그날의 이야기를 들으세요.', ['시작한 곳 바로 앞에 서 있습니다.','노란 표식 가까이에서 E나 Enter.']],
 ['load', ()=>has('load'), '교통 조사원에게 다리가 지고 있던 짐을 확인하세요.', ['화물차 옆, 숫자판이 세워진 탁자입니다.','개통한 해도 함께 적혀 있습니다.']],
 ['tool', ()=>flags.toolbox, '현장 공구함을 여세요. 번호는 다리가 개통한 해입니다.', ['교통 하중 표에 있습니다.','1928.']],
 ['redun', ()=>has('redun'), '들판에 펼쳐 놓은 사슬 앞에서 다리가 매달린 방식을 알아보세요.', ['긴 강철 막대가 핀으로 이어진 채 놓여 있습니다.','한 마디에 막대가 몇 개인지 세어 보세요.']],
 ['origin', ()=>has('origin'), '아이바 330번의 부러진 머리를 확대경으로 살펴 시작점을 찾으세요.', ['천막 옆 받침대에 세워 둔 강판입니다.','구멍 안쪽 벽의 검붉은 자리입니다.']],
 ['oxide', ()=>has('oxide'), '금속학자에게 균열 속 녹을 받아, 수첩에서 확대경과 함께 살펴보세요.', ['금속학자의 천막은 받침대 왼쪽입니다.','수첩(N)에서 녹 조각과 확대경을 차례로 누르고 [함께 쓰기].']],
 ['sigma', ()=>has('sigma'), '구조 기술자의 책상에서 구멍 둘레의 응력을 구하세요.', ['받침대 오른쪽 건너편, 도면이 걸린 천막입니다.','몸통 345 MPa, 구멍 가장자리는 항복 강도까지.']],
 ['cold', ()=>has('cold'), '파괴 시험기에서 온도에 따라 견디는 균열이 어떻게 달라지는지 비교하세요.', ['들판 왼쪽의 시험기입니다.',()=>ENG()?'a = (K / 0.717σ)² / π. K = 36이면 약 3 mm.':'두 곡선이 517 MPa 선과 만나는 곳을 읽으세요.']],
 ['scc', ()=>has('scc'), '부식 실험대에서 응력과 습기가 따로 있을 때와 함께 있을 때를 비교하세요.', ['유리병이 늘어선 탁자입니다.','세 가지를 모두 해 보면 질문이 나옵니다.']],
 ['insp', ()=>has('insp'), '다리 관리소 보관함을 여세요. 번호는 부러진 막대의 번호입니다.', ['파단면 받침대에 막대 번호가 적혀 있습니다.','330.']],
 ['hear', ()=>finished, '청문회 의장에게 조사 결과를 보고하세요.', ['모자라면 잠시 쉬고 더 조사해도 됩니다.','과적엔 교통 하중, 바람엔 목격자 진술, 튼튼한 강엔 온도와 임계 균열이나 응력, 점검엔 점검 기록, 균열이 생긴 까닭엔 응력과 부식 실험이나 녹의 층, 교훈엔 사슬 구조.']]];
/*==GAMES==*/
function loadGame(){ if(has('load')) return say([Isay('차는 무거워졌지만, 막대를 단번에 끊을 만큼은 아니었다.')]);
  const bar=(x,h,c,t,v)=>`<rect x="${x}" y="${104-h}" width="30" height="${h}" fill="${c}" stroke="${ink}"/><text x="${x+15}" y="${98-h}" font-size="10" text-anchor="middle">${v}</text><text x="${x+15}" y="118" font-size="9" text-anchor="middle">${t}</text>`;
  quiz({eb:'교통 조사 탁자',h:'다리가 지던 짐',body:P('개통할 때와 무너질 때의 차 무게를 비교했다. 다리는 하루 4천 대가 건넜고, 그날 저녁에는 신호가 막혀 차가 다리 위에 줄지어 서 있었다.')+`<div class="charts"><svg viewBox="0 0 250 124" class="chart" role="img" aria-label="차 무게 비교"><path d="M10 104H240" stroke="${ink}"/>${bar(20,6,'#8fa6b4','1928','0.7 t')}${bar(60,14,'#2f6f9f','1967','1.8 t')}${bar(140,30,'#8fa6b4','1928','9 t')}${bar(180,84,'#2f6f9f','1967','27 t')}<text x="55" y="14" font-size="10" text-anchor="middle">승용차</text><text x="175" y="14" font-size="10" text-anchor="middle">트럭</text></svg>${tbl(0,[['개통','1928년'],['막대가 받을 수 있는 힘','설계 하중의 약 2배'],['무너질 때의 힘','설계 하중보다 작음']])}</div>`,
   qs:[['a','무너진 순간 막대에 걸린 힘은?',['끊어질 힘을 넘었다','설계 하중보다 작았다'],1],['b','그런데도 끊어졌다면 의심할 것은?',['막대 어딘가가 처음보다 약해져 있었다','차가 너무 느리게 갔다'],0]],hint:{a:'표의 마지막 줄입니다. (20초 줄어듦)'},note:RC+'하중 비율은 조사 결과를 단순하게 나타낸 것입니다.',ok(){ give('load'); }}); }
function redunGame(){ if(has('redun')) return say([Isay('한 마디에 막대 두 개. 하나가 끊어지면 다리 전체가 끝난다.')]);
  const eb=(x1,x2,y,c)=>`<g stroke="${ink}" fill="${c}"><circle cx="${x1}" cy="${y}" r="17"/><circle cx="${x2}" cy="${y}" r="17"/><rect x="${x1+12}" y="${y-7}" width="${x2-x1-24}" height="14"/></g>`, pin=(x,y,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a})"><circle r="8" fill="#5a646c" stroke="${ink}"/></g>`;
  const pic=(k)=>k===0?`<svg viewBox="0 0 340 90" style="width:380px">${eb(40,170,45,'#c8d0d4')}${eb(170,300,45,'#aab4ba')}${pin(40,45)}${pin(170,45)}${pin(300,45)}<text x="170" y="84" font-size="11" text-anchor="middle">막대 두 개가 핀을 사이에 두고 나란히 당긴다</text></svg>`:k===1?`<svg viewBox="0 0 340 90" style="width:380px">${eb(40,170,45,'#c8d0d4')}${eb(176,300,45,'#aab4ba')}${pin(40,45)}${pin(174,45,30)}${pin(300,45)}<path d="M170 58l-4 9 7 6-4 8" stroke="#a8321e" stroke-width="3" fill="none"/><text x="180" y="84" font-size="11" text-anchor="middle">하나가 끊어지면 한쪽만 당겨 핀이 비틀린다</text></svg>`:`<svg viewBox="0 0 340 90" style="width:380px"><g transform="rotate(14 40 30)">${eb(40,150,30,'#c8d0d4')}</g><g transform="rotate(-16 300 30)">${eb(200,300,30,'#aab4ba')}</g>${pin(176,72)}<text x="170" y="86" font-size="11" text-anchor="middle">남은 막대가 핀에서 빠지고 사슬이 끊어진다</text></svg>`;
  lab('red',{eb:'들판에 놓인 사슬',h:'막대 두 개짜리 사슬',body:P('다른 사슬 다리는 한 마디에 막대를 네 개, 여섯 개씩 겹쳐 썼다. 실버 브리지는 새로 나온 강한 강을 믿고 두 개만 썼다.'),tries:[['그대로',pic(0)],['한쪽을 끊어 보기',pic(1)],['1초 뒤',pic(2)]],
   qs:[['a','막대가 여섯 개였다면 하나가 끊어졌을 때?',['남은 다섯 개가 나눠 받아 고칠 시간이 있다','똑같이 무너진다'],0],['b','두 개일 때 하나가 끊어지면 남은 막대는?',['힘이 두 배가 되고, 한쪽으로 치우쳐 핀에서 빠진다','아무 변화가 없다'],0],['c','사슬 하나가 끊어지면 다리 전체가 무너진 까닭은?',['탑이 사슬에 기대어 서 있어서, 균형이 깨지면 탑까지 쓰러진다','강물이 다리를 밀어서'],0]],ok(){ give('redun'); }}); }
function sigmaGame(){ if(has('sigma')) return say([['구조 기술자','강한 강을 쓴 만큼 응력도 높게 잡았습니다. 남는 여유가 없었지요.',300]]);
  const m=`<svg viewBox="0 0 220 150" class="chart" style="width:270px" role="img" aria-label="구멍 둘레의 응력"><circle cx="80" cy="75" r="62" fill="#5f97b0"/><rect x="120" y="44" width="100" height="62" fill="#5f97b0"/><g fill="#d9b04a" opacity=".9"><ellipse cx="80" cy="34" rx="26" ry="14"/><ellipse cx="80" cy="116" rx="26" ry="14"/></g><g fill="#a8321e"><ellipse cx="80" cy="40" rx="14" ry="6"/><ellipse cx="80" cy="110" rx="14" ry="6"/></g><circle cx="80" cy="75" r="33" fill="#f4f0e4" stroke="${ink}" stroke-width="2"/><circle cx="72" cy="75" r="25" fill="#5a646c" stroke="${ink}"/><path d="M176 75h34M202 68l8 7-8 7" stroke="#fff" stroke-width="2" fill="none"/><text x="72" y="79" font-size="10" fill="#fff" text-anchor="middle">핀</text></svg>`;
  quiz({eb:'구조 기술자의 책상',h:'핀이 당기는 구멍',body:P('"핀이 구멍 한쪽을 당기면, 힘은 구멍을 돌아 위아래 좁은 곳으로 지나갑니다. 여기가 가장 세게 당겨지지요. 이 강은 보통 강보다 두 배쯤 강해서, 응력도 그만큼 높게 허용했습니다."',1)+`<div class="charts">${m}${tbl(0,[['막대 몸통','345 MPa'],['구멍 위아래','항복 강도에 닿음'],['항복 강도','517 MPa'],['인장 강도','724 MPa'],['만들 때 남은 응력','당김']])}</div>`,
   qs:[['a','가장 세게 당겨지는 곳은?',['핀이 닿는 쪽','구멍의 위쪽과 아래쪽 벽','막대 가운데'],1],['c','공학도: 몸통 응력은 인장 강도의 약 몇 %인가?',['약 24 %','약 48 %','약 90 %'],1,1],['b','강한 강을 쓰고 응력도 함께 높이면?',['여유가 두 배가 된다','여유는 그대로이고, 견딜 수 있는 균열은 오히려 작아진다'],1]],hint:{c:'345 ÷ 724. (20초 줄어듦)',b:'F-111에서도 본 일입니다. (20초 줄어듦)'},note:RC+'응력 분포 그림은 단순하게 그린 것입니다.',btn:'계산 확인',ok(){ give('sigma'); }}); }
function coldGame(){ if(has('cold')) return say([Isay('그날의 온도에서는 3 mm면 충분했다.')]);
  const f=K=>a=>K/(.717*Math.sqrt(Math.PI*a/1000)); const c=plot({t:'균열 깊이와 파괴 응력',xr:[1,12],yr:[0,900],xt:[2,3,4,6,8,10,12],yt:[0,200,400,600,800],xl:'균열 깊이(mm)',yl:'부서지는 응력(MPa)',L:[[f(55),'#a8321e','20 ℃',8.6,-8],[f(36),'#2f6f9f','-1 ℃',5.4,16]],H:[[517,ink,'구멍 벽 517 MPa']]});
  quiz({eb:'파괴 시험기',h:'겨울 저녁의 강',body:P('아이바에서 떼어 낸 시편에 균열을 내고, 상온과 그날의 온도에서 부러뜨렸다. 이 강은 차가워지면 충격에 약해진다.')+(ENG()?P('K = 0.717·σ·√(πa). σ = 517 MPa. 그날의 파괴 인성 약 36 MPa√m, 20 ℃에서 약 55 MPa√m.',1):'')+`<div class="charts">${c}</div>`,
   qs:[['a','그날의 온도에서 부서지는 균열 깊이는?',['약 3 mm','약 7 mm','약 30 mm'],0],['c','공학도: 20 ℃였다면?',['약 1 mm','약 3 mm','약 7 mm'],2,1],['b','40년 동안 버티다 하필 그날 무너진 까닭은?',['균열이 자라 온 데다 날이 추워져, 견딜 수 있는 크기와 만났다','그날 처음으로 차가 다녔다'],0]],hint:{a:'파란 곡선과 가로 점선이 만나는 곳입니다. (20초 줄어듦)',c:'(55 ÷ 370.7)² ÷ π. (20초 줄어듦)'},note:RC+'인성 값은 설명을 위해 고른 것입니다.',ok(){ give('cold'); }}); }
function sccGame(){ const pic=(l,w,t,b)=>`<svg viewBox="0 0 300 120" style="width:340px"><rect x="100" y="16" width="100" height="78" rx="8" fill="${w?'#cfe2ea':'#f4f0e4'}" stroke="${ink}"/><rect x="142" y="8" width="16" height="94" fill="#9aa4aa" stroke="${ink}"/>${w?'<path d="M112 34l-3 7M186 30l-3 7M116 66l-3 7M190 70l-3 7" stroke="#2f6f9f" stroke-width="2"/><path d="M143 30h14M143 74h14" stroke="#b86a30" stroke-width="3"/>':''}${l?'<path d="M150 6V-2M150 104v14M145 112l5 7 5-7" stroke="#a8321e" stroke-width="2.4" fill="none"/>':''}${b?'<path d="M142 52l6 3 4-3 6 3" stroke="#a8321e" stroke-width="3" fill="none"/>':''}<text x="150" y="${l?114:114}" font-size="11" text-anchor="middle" dx="${l?74:0}">${t}</text></svg>`;
  if(has('scc')) return say([Isay('응력만으로도, 녹만으로도 아니었다. 둘이 함께 있어야 했다.')]);
  lab('scc',{eb:'부식 실험대',h:'당기면서 녹슬게 하기',body:P('같은 강으로 만든 시편 세 개를 같은 시간 동안 두었다. 하나는 당기기만, 하나는 습하고 황이 섞인 공기에 두기만, 하나는 둘을 함께 했다.'),tries:[['당기기만',pic(1,0,'변화 없음',0)],['습한 공기에 두기만',pic(0,1,'겉만 녹슮',0)],['당기면서 습한 공기에',pic(1,1,'균열이 자람',1)]],
   qs:[['a','균열이 자란 조건은?',['응력만 있을 때','부식만 있을 때','응력과 부식이 함께 있을 때'],2],['b','차가 지날 때마다 힘이 커졌다 작아졌다 하면 균열은?',['응력 부식에 부식 피로가 더해져 더 자란다','멈춘다'],0],['c','설계하던 1927년에 이 일을 막지 못한 까닭은?',['이런 강이 시골 공기에서 응력 부식을 일으킨다는 사실이 알려지지 않았다','비용을 아끼려고 일부러 숨겼다'],0]],note:RC+'실험 장치와 결과 그림은 단순하게 만든 것입니다.',ok(){ give('scc'); }}); }
function inspGame(){ if(has('insp')) return say([Isay('점검한 사람의 잘못이 아니다. 볼 수 없는 자리에 균열이 있었다.')]);
  quiz({eb:'다리 관리소 보관함',h:'아무도 볼 수 없던 자리',body:P('점검 기록에는 해마다 칠과 바닥판을 살핀 내용이 있다. 핀 이음은 "겉보기 이상 없음"이라고 적혀 있다.')+`<div class="charts"><svg viewBox="0 0 320 120" class="chart" role="img" aria-label="핀 이음의 단면"><rect x="60" y="30" width="26" height="70" fill="#aab4ba" stroke="${ink}"/><rect x="234" y="30" width="26" height="70" fill="#aab4ba" stroke="${ink}"/><rect x="40" y="50" width="240" height="30" fill="#5a646c" stroke="${ink}"/><rect x="34" y="42" width="14" height="46" fill="#8a949a" stroke="${ink}"/><rect x="272" y="42" width="14" height="46" fill="#8a949a" stroke="${ink}"/><path d="M73 80v6" stroke="#a8321e" stroke-width="5"/><path d="M73 90v18h40" stroke="#a8321e" fill="none"/><text x="118" y="112" font-size="10" fill="#a8321e">균열: 핀에 가려진 구멍 안쪽</text><text x="160" y="69" font-size="10" fill="#fff" text-anchor="middle">핀</text></svg></div>`,
   qs:[['a','이 균열을 눈으로 찾을 수 있었나?',['가까이 가면 보였다','핀을 빼지 않고서는 볼 수 없었다'],1],['b','당시의 다른 검사 방법으로는?',['이음을 분해하지 않으면 찾을 방법이 없었다','초음파로 쉽게 찾았다'],0],['c','볼 수 없는 곳에 하나뿐인 부재를 두면?',['점검으로도, 구조로도 지킬 수 없다','점검 비용이 줄어 유리하다'],0]],ok(){ give('insp'); }}); }
const VERD={fb:[['구조 · 두 개뿐인 막대','한 마디에 막대가 두 개뿐이라 하나가 끊어지자 사슬과 탑이 차례로 무너졌습니다. 하나가 끊어져도 버티는 구조를 여유도가 있다고 합니다.'],['균열 · 응력과 부식이 함께','구멍 안쪽 벽에서 당기는 응력과 습한 공기가 만나 40년에 걸쳐 약 3 mm 균열이 자랐습니다. 응력 부식과 부식 피로가 함께 일어났습니다.'],['재료 · 강하지만 차가우면 약한 강','강도가 높은 강을 높은 응력으로 썼습니다. 견딜 수 있는 균열이 작았고, 추운 날에는 더 작아졌습니다.'],['점검 · 볼 수 없는 자리','균열은 핀에 가려져 있어 분해하지 않고서는 찾을 수 없었습니다.']],
 real:['조사 당국은 아이바 330번 머리 아래쪽의 균열에서 시작한 취성 파괴가 원인이라고 밝혔습니다. 균열은 응력 부식과 부식 피로가 함께 작용해 40년 동안 자란 것이었습니다. 설계하던 1927년에는 이런 강이 시골 공기에서 응력 부식을 일으킨다는 사실이 알려져 있지 않았습니다.','같은 도면으로 지은 세인트메리스의 다리는 곧바로 통행을 멈추었고, 몇 해 뒤 철거되었습니다. 이 사고를 계기로 미국은 모든 다리를 정해진 주기로 점검하는 국가 기준을 만들었습니다.'],
 recon:'하중 비율, 파괴 인성, 실험 결과, 녹의 층, 대사와 현장 배치는 게임을 위해 만든 것입니다.',src:[['NTSB, Collapse of U.S. 35 Highway Bridge','https://www.ntsb.gov/investigations/pages/80267.aspx'],['The Open University, The Silver Bridge Disaster','https://www.open.edu/openlearn/science-maths-technology/engineering-and-technology/engineering/the-silver-bridge-disaster-the-collapse'],['West Virginia Department of Transportation','https://transportation.wv.gov/silver-bridge'],['Penn State, Silver Bridge','https://www.engr.psu.edu/ae/thesis/failures/MKP/failures/failures.wikispaces.com/Silver_Bridge_Point_Pleasant_Collapse.html']]};
/*==HEAR==*/
const HEAR={
 open:[['청문회 의장','실버 브리지 붕괴 사고 청문회를 시작합니다. 유가족도 와 계십니다. 조사관은 증거로 답해 주십시오.',220]],
 rounds:[
  {who:'다리 관리 책임자',p:280,sum:'차가 너무 무겁고 많았습니다. 과적이 원인입니다.',claim:[['다리 관리 책임자','다리는 옛날 차를 보고 지었습니다. 요즘 트럭은 27톤입니다. 다리가 못 견딘 겁니다.',280]],ok:['load'],no:'그것이 과적이 아니라는 근거입니까?',
   win:{load:[Isay('차는 무거워졌습니다. 그래도 무너진 순간 막대에 걸린 힘은 설계 하중보다 작았습니다.'),Isay('성한 막대였다면 버텼을 힘입니다. 막대가 약해져 있었습니다.'),['다리 관리 책임자','그럼 무엇이 약하게 만들었단 말입니까.',280]]}},
  {who:'지역 신문 기자',p:330,sum:'바람에 흔들려 무너졌다는 말이 돕니다.',claim:[['지역 신문 기자','타코마 다리처럼 바람에 흔들린 것 아닙니까? 비행기가 음속을 넘는 소리가 났다는 말도 있습니다.',330]],ok:['brief'],no:'그것으로 바람이 아니었다고 할 수 있습니까?',
   win:{brief:[Isay('목격자들은 흔들림이 아니라 총소리 같은 큰 소리 한 번을 들었습니다. 바람은 거의 없었습니다.'),Isay('강철이 끊어지는 소리였습니다. 그다음 오하이오 쪽부터 접히듯 무너졌습니다.'),['지역 신문 기자','소리가 먼저였군요.',330]]}},
  {who:'제작사 기술자',p:300,sum:'보통 강보다 두 배 강한 강입니다. 재료는 문제가 없습니다.',claim:[['제작사 기술자','열처리한 고강도 강입니다. 인장 강도가 724메가파스칼이나 됩니다. 3밀리미터 흠집에 부러질 강이 아닙니다.',300]],ok:['cold','sigma'],no:'강도가 높다는 데는 이견이 없지 않습니까?',
   win:{cold:[Isay('그날의 온도에서 시험했습니다. 구멍 벽의 응력에서는 약 3밀리미터 균열이면 부서집니다.'),Isay('20도였다면 7밀리미터까지 버텼을 것입니다. 강하다는 것과 균열에 견딘다는 것은 다릅니다.'),['제작사 기술자','추운 날 균열이 있는 채로 시험해 본 적은 없습니다.',300]],sigma:[Isay('강도가 높은 만큼 응력도 높게 잡았습니다. 구멍 벽은 이미 항복 강도에 닿아 있었습니다. 남은 여유가 없었습니다.'),['제작사 기술자','그렇게 볼 수도 있겠습니다.',300]]}},
  {who:'제작사 기술자',p:300,sum:'그렇다면 만들 때부터 균열이 있었다는 겁니까?',claim:[['제작사 기술자','공장에서 나갈 때 균열은 없었습니다. 40년이나 멀쩡했잖습니까. 균열이 왜 생깁니까?',300]],ok:['scc','oxide'],no:'그것으로 균열이 생긴 까닭이 설명됩니까?',
   win:{scc:[Isay('당기기만 해도, 녹슬기만 해도 균열은 자라지 않았습니다. 둘이 함께 있을 때만 자랐습니다.'),Isay('구멍 안쪽은 늘 당겨지고, 물기가 고이고, 다시 칠할 수도 없었습니다. 40년이면 3밀리미터가 자라기에 충분합니다.'),['제작사 기술자','그때는 아무도 몰랐던 일입니다.',300]],oxide:[Isay('균열 벽의 녹이 여러 겹입니다. 오랜 세월 조금씩 깊어졌다는 뜻입니다. 처음부터 있던 것이 아닙니다.'),['제작사 기술자','천천히 자랐다는 말이군요.',300]]}},
  {who:'유가족 대표',p:420,sum:'점검만 제대로 했어도 살릴 수 있었던 것 아닌가요?',claim:[['유가족 대표','해마다 점검을 했다면서요. 그런데 왜 아무도 몰랐습니까?',420]],ok:['insp'],no:'그 말로는 납득할 수 없어요.',
   win:{insp:[Isay('균열은 핀에 가려진 구멍 안쪽에 있었습니다. 이음을 분해하지 않고서는 당시의 어떤 방법으로도 볼 수 없었습니다.'),Isay('점검한 사람의 게으름이 아니라, 점검할 수 없게 만든 구조가 문제였습니다.'),['유가족 대표','그럼 다시는 그렇게 짓지 말아 주세요.',420]]}},
  {who:'청문회 의장',p:220,sum:'앞으로 다리를 어떻게 지어야 합니까?',ask:'교훈을 뒷받침할 증거를 고르세요.',claim:[['청문회 의장','마지막 질문입니다. 같은 일이 다시 없게 하려면 무엇을 바꿔야 합니까?',220]],ok:['redun','insp','scc','cold'],no:'그것은 교훈이라 하기 어렵습니다.',
   win:{redun:[Isay('부재 하나가 끊어져도 다리가 서 있어야 합니다. 막대 두 개짜리 사슬은 하나의 실수도 용서하지 않았습니다.'),['청문회 의장','설계 기준에 반영하도록 권고하겠습니다.',220]],insp:[Isay('모든 다리를 정해진 주기로 점검하고, 볼 수 없는 자리가 없게 지어야 합니다.'),['청문회 의장','전국 점검 기준을 만들도록 권고하겠습니다.',220]],scc:[Isay('강한 강일수록 응력과 부식이 함께 있는 자리를 먼저 살펴야 합니다. 시골 공기도 예외가 아닙니다.'),['청문회 의장','재료 연구를 권고하겠습니다.',220]],cold:[Isay('다리에 쓰는 강은 가장 추운 날의 인성으로 골라야 합니다.'),['청문회 의장','강재 규격에 반영하도록 권고하겠습니다.',220]]}}],
 end:[['청문회 의장','원인은 아이바 330번에서 응력 부식과 부식 피로로 자란 균열입니다. 모든 다리를 정기적으로 점검하도록 권고합니다.',220],['유가족 대표','그날 다리 위에 있던 사람들을 기억해 주세요.',420],Isay('마흔여섯 분을 잊지 않겠습니다.')]};
/*==LOOK==*/
const LOOK={sun0:[.62,.42,-.74],fog0:0xa8adb2,fog:[.40,.42,.45],fogD:.0042,skyT:[.86,.90,1.0],glow:[1,.72,.48],sunC:[1,.76,.52],sunI:2.7,hemi:.40,grade:{ex:.95,sat:.98},wet:{field:.33,mud:.45},water:[.030,.034,.028],hillC:[.75,.62,.48],woodC:'vec3(.050,.040,.032),vec3(.12,.09,.065)',frac:[.42,.42,.43],insp:.7,mist:[14,-60,60,22,90,5,.06]};
/*==WORLD==*/
function groundAt(x,z){ return Math.abs(x)>44||z<-52||z>16.4?null:0; }
function gh(x,z){ return z>16.4?-1.4:0; }
const CLAMP=p=>{ p.x=Math.max(-33,Math.min(33,p.x)); p.z=Math.max(-43,Math.min(14.6,p.z)); }, ORBIT=(a,t)=>{ camPos.set(6+Math.sin(a)*14,4.2+Math.sin(t*.2),-30+Math.cos(a)*5); look.set(-8,2.6,14); }, START=[4,-38,0];
flat('field',400,320,0,-143,0,mGrassG); flat('mud',84,18,0,8,.006,mFloor); flat('asphalt',400,7,0,-49,.01,mFloor); flat('water',900,190,0,112,-1.3,mWater); flat('field',900,300,0,356,-.2,mGrassG); hills(250,12,34,mGrassG,0,60,.2,2.9); hills(260,9,30,mGrassG,0,-40,3.5,5.9); woods(150,215,260,0,60,1,.15,3.0); woods(110,160,160,0,-60,1,3.3,6.1);
{ for(let x=-42;x<42;x+=3){ const r=box(3.2,1.8,1.4,mStoneB,x,-.75,17.2+rr(-.2,.2),scene); r.rotation.set(rr(-.1,.1),rr(-.2,.2),rr(-.1,.1)); r.userData.nocol=true; } }
/* 다리: 이쪽 접근부, 강 속에 남은 교각과 꺾인 트러스 */
const BX=-20;
{ for(const [z,h] of[[-6,7.4],[14,7.6]]){ for(const s of[-2.6,2.6]){ box(1.3,h,1.6,mConcB,BX+s,h/2,z,scene); col(BX+s,z,1.0); } box(7.6,1,1.8,mConcB,BX,h-.1,z,scene).userData.nocol=true; }
  const span=(z0,z1,y0,y1,sag)=>{ const L=[], n=Math.round((z1-z0)/3.4), y=k=>y0+(y1-y0)*k/n+Math.sin(k*1.7)*sag, xo=k=>Math.sin(k*1.1)*sag*1.4; for(const s of[-3.2,3.2]) for(let k=0;k<n;k++){ const a=z0+(z1-z0)*k/n,b=z0+(z1-z0)*(k+1)/n; L.push([[BX+s+xo(k),y(k),a],[BX+s+xo(k+1),y(k+1),b],.34,.34],[[BX+s+xo(k),y(k)+3.4,a],[BX+s+xo(k+1),y(k+1)+3.4,b],.34,.34],[[BX+s+xo(k),y(k),a],[BX+s+xo(k),y(k)+3.4,a],.2,.24]); L.push(k%2?[[BX+s+xo(k),y(k),a],[BX+s+xo(k+1),y(k+1)+3.4,b],.2,.2]:[[BX+s+xo(k),y(k)+3.4,a],[BX+s+xo(k+1),y(k+1),b],.2,.2]); if(s<0) L.push([[BX-3.2+xo(k),y(k),a],[BX+3.2+xo(k),y(k),a],.24,.5]); } truss(L,mSilver); const m=(z0+z1)/2; if(!sag){ const d=box(6.2,.3,z1-z0,mConcB,BX,y0+.2,m,scene); d.userData.nocol=true; } };
  span(-30,16,7.9,7.9,0); span(20,46,1.6,-3.4,.55); span(58,84,-2.6,-.4,.7); for(const z of[-30,-22]) for(const s of[-2.8,2.8]){ box(.8,7.7,.8,mConcB,BX+s,3.85,z,scene); col(BX+s,z,.7); }
  for(const z of[52,118]){ box(11,9,4,mConcB,BX,3.0,z,scene); box(12,1,5,mConcB,BX,7.8,z,scene); } }
/* 강 위의 크레인 바지선 */
{ const g=new T.Group(); g.position.set(13,-1.1,33); g.rotation.y=.25; scene.add(g); g.userData.nocol=true; box(22,1.8,9,mRust,0,.6,0,g); box(4,2.6,3.4,mYel,-4,2.8,0,g); box(3,1.6,2,mGlassD,-3.4,4.2,0,g); const L=[]; const a=[-3,3,0], b=[9,15,0]; for(const s of[-.5,.5]) for(const u of[-.4,.4]) L.push([[a[0],a[1]+u,s],[b[0],b[1]+u,s*.4],.1,.1]); for(let k=0;k<14;k++){ const t=k/14,q=(k+1)/14; L.push([[a[0]+12*t,a[1]+12*t+.4,.5-.3*t],[a[0]+12*q,a[1]+12*q-.4,.5-.3*q],.06,.06],[[a[0]+12*t,a[1]+12*t-.4,-.5+.3*t],[a[0]+12*q,a[1]+12*q+.4,-.5+.3*q],.06,.06]); } truss(L,mYel,g); rope(V(9,15,0),V(9,4.6,0),.03,mIron,g); const p=box(3,.3,2.2,mSilver,9,4.2,0,g); p.rotation.set(.3,.4,.2); }
/* 들판에 펼친 사슬 */
function eyebar(L,m,o={}){ const g=new T.Group(), s=new T.Shape(), R=.46, w=.19; const h=(cx,d,half)=>{}; s.moveTo(R*.8,w); s.lineTo(L-R*.8,w); s.absarc(L,0,R,Math.PI-.43,-(Math.PI-.43),true); s.lineTo(R*.8,-w); s.absarc(0,0,R,-.43,.43,true); for(const x of[0,L]){ const q=new T.Path(); q.absarc(x,0,.2,0,6.283,true); s.holes.push(q); } const e=mesh(new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:true,bevelThickness:.01,bevelSize:.01,bevelSegments:1,curveSegments:16}),m,0,0,0,g); e.userData.nocol=true; return g; }
{ for(let k=0;k<3;k++) for(const s of[0,1]){ const g=eyebar(7.4,mSilver); g.position.set(-12+k*7.4,.42+s*.34,.6+k%2*.1); g.rotation.x=Math.PI/2; if(k===1&&s) { g.position.z+=.8; g.rotation.z=.07; } scene.add(g); } for(let k=0;k<4;k++){ cyl(.19,.19,.95,mTyre,-12+k*7.4,.62,.65,scene,22); } for(let x=-11;x<=10;x+=2.6){ box(.3,.36,2.2,mPlk,x,.18,.7,scene); } for(let x=-12;x<=10.4;x+=1.5) col(x,.7,.95); }
for(const [x,z,r] of[[17,8,.4],[-8,8.6,-.3],[4,10,.1]]){ const L=[]; for(let k=0;k<4;k++) L.push([[k*1.6-3.2,0,-.8],[k*1.6-1.6,0,-.8],.22,.22],[[k*1.6-3.2,0,.8],[k*1.6-1.6,0,.8],.22,.22],[[k*1.6-3.2,0,-.8],[k*1.6-1.6,0,.8],.14,.14],[[k*1.6-3.2,0,.8],[k*1.6-3.2,0,-.8],.14,.14]); const m=truss(L,mSilver); m.position.set(x,.3,z); m.rotation.set(.04,r,.05); for(let k=-3;k<=3;k+=1.5) col(x+Math.cos(r)*k,z-Math.sin(r)*k,1.0); }
/* 파단면: 구멍 아래쪽 머리 */
const FT=fracTex((o,w,h)=>{ const x=o.x; const bg=[104,107,108]; o.grain([[-.7,-.48],[.7,-.48],[.7,.48],[-.7,.48]],bg,46,26000,5); o.streak(26,'96,48,20'); o.streak(12,'190,196,198');
  const cx=-.18, cy=.42; o.blob(cx,cy,.44,.40,'#3a3d40'); o.blob(cx,cy,.415,.375,'#0a0b0d'); o.arcs(cx,cy,.42,.44,.005,0,6.283,.92,'rgba(160,166,170,.7)','rgba(20,22,24,.8)');
  const F=[[-.36,.075],[-.02,.075],[.02,-.06],[-.02,-.48],[-.36,-.48],[-.40,-.06]]; o.grain(F,[150,153,155],70,16000,5); o.rays(-.19,.07,.05,.6,260,-2.5,-.62,'rgba(226,229,231,.42)',F); o.rays(-.19,.07,.05,.6,220,-2.5,-.62,'rgba(38,40,43,.42)',F);
  x.save(); o.poly(F); x.clip(); o.blob(-.19,.078,.082,.066,'#4a1f10'); o.arcs(-.19,.078,.01,.080,.008,0,3.14,.8,'rgba(150,72,34,.7)','rgba(30,12,6,.8)'); for(let i=0;i<900;i++){ const a=rr(0,3.14),r=Math.sqrt(rnd())*.08; x.fillStyle=`rgba(${rnd()<.5?'170,84,40':'36,16,9'},${rr(.2,.6)})`; x.fillRect(o.X(-.19+Math.cos(a)*r),o.Y(.078-Math.sin(a)*r*.8),rr(2,6),rr(2,4)); } x.restore(); x.strokeStyle='rgba(20,22,24,.9)'; x.lineWidth=4; o.poly(F); x.stroke();
  o.grain([[.30,.48],[.70,.48],[.70,.10],[.36,.10]],[128,126,120],50,5000,8); x.strokeStyle='rgba(30,30,30,.6)'; x.lineWidth=3; o.poly([[.30,.48],[.70,.48],[.70,.10],[.36,.10]]); x.stroke(); for(let k=0;k<26;k++){ x.strokeStyle=`rgba(${rnd()<.5?'210,206,196':'60,58,54'},.6)`; x.lineWidth=rr(1.5,3.5); const y=rr(.12,.46); x.beginPath(); x.moveTo(o.X(.38),o.Y(y)); x.quadraticCurveTo(o.X(.52),o.Y(y+rr(-.03,.03)),o.X(.69),o.Y(y+rr(-.02,.02))); x.stroke(); } o.text('BAR 330',.42,-.02,40,'rgba(240,236,220,.92)'); o.text('LOWER',-.30,-.44,22,'rgba(20,20,20,.7)'); });
easel(6.4,-9.0,FT,mSilver,mWood);
tentR(16.4,-13.6,-.1); { const g=table(16.4,-13.4,-.1,2.0); scope(g,-.4); papers(g,2,1); }
tentR(-4.6,-14.4,.1); { const g=table(-4.6,-14.2,.1,2.2); papers(g,4,1.7); board(-4.6,-11.4,Math.PI,2.8,1.6,(x,w,h)=>{ x.fillStyle='#23415f'; x.fillRect(0,0,w,h); x.strokeStyle='#dfe9f2'; x.lineWidth=5; x.beginPath(); x.moveTo(40,h*.62); x.lineTo(300,h*.2); x.quadraticCurveTo(w/2,h*.78,w-300,h*.2); x.lineTo(w-40,h*.62); x.moveTo(20,h*.72); x.lineTo(w-20,h*.72); x.moveTo(300,h*.16); x.lineTo(300,h*.9); x.moveTo(w-300,h*.16); x.lineTo(w-300,h*.9); x.stroke(); x.fillStyle='#dfe9f2'; x.font='34px sans-serif'; x.fillText('POINT PLEASANT BRIDGE · 1928',40,46); }); }
tester(24,-6,-Math.PI/2);
{ const g=table(22.6,1.6,-Math.PI/2,2.2); for(let k=0;k<5;k++){ cyl(.09,.09,.3,mWater,-.8+k*.4,1.05,0,g,18); box(.03,.42,.02,mSilver,-.8+k*.4,1.08,0,g); } }
{ const g=table(13.4,-26,0,2.0); papers(g,3,1.5); board(13.4,-24,Math.PI,2.8,1.5,sign('#ece6d6','#1c2430',[['U.S. 35  TRAFFIC COUNT',62,.34],['4,000 / DAY',90,.72]])); } car('truck',21,-29,.35,0x7a2a20,{}); car('car',-9,-31,1.2,0x2f4a5a,{old:1}); car('car',-14,-27.6,.9,0x5a5a4c,{old:1,rz:.05}); car('car',24,9,2.2,0x6a7a80,{old:1,rx:.12,rz:.06,y:-.05}); car('car',28,5.4,.7,0x4a3a30,{old:1,rz:-.09,y:-.04});
toolboxAt(10,-19.6,Math.PI); chestAt(-14.6,-18,Math.PI/2); { const o=new T.Group(); o.position.set(-13.6,0,-22.4); scene.add(o); box(4.2,2.8,3.2,mWhite,0,1.4,0,o); const r=box(4.8,.16,3.8,mSheet,0,2.9,0,o); r.rotation.z=.06; box(1,2.1,.08,mPlk,1.2,1.05,1.62,o); box(1.1,.9,.08,mGlassD,-.8,1.6,1.62,o); }
board(-1.6,-26.8,Math.PI,3.6,1.3,sign('#ece6d6','#1c2430',[['PUBLIC HEARING',84,.46],['HIGHWAY BRIDGE COLLAPSE · DEC. 15, 1967',36,.78]]),{y:2}); { const g=table(-1.6,-29.6,0,3); papers(g,4,2.4); }
heap(27,-18,1.8,26,20); heap(-29,4,2.2,30,20); tape([[-14,13.6],[-4,13.8],[6,13.7],[16,13.9],[26,13.6]]);
function worldTick(dt,t){}
function splashRespawn(){ player.pos.set(4,0,-38); player.vy=0; }
/*==PEOPLE==*/
place('Crate.glb',12,-18.8,.8,.3,.6); place('Crate.glb',19.6,-12,.8,.5,.6); place('Barrel.glb',27,-3.4,.95,1,.5); place('Barrel.glb',-7.6,-12.8,.95,0,.5);
N(['cov#4a4034','fedora',0x4a4034],2.4,-31.8,2.9); N(['eng#4a4a40','knit',0x3a2a20],15,-24.6,-2.7); N(['shirt',null],-6.2,-13.2,2.6); N(['lab',null],18.2,-12.6,-2.6); N(['cov#1c2230','fedora',0x14161c],-.2,-28.2,-2.8); N(['kni','cap',0x3b3228],-11,-8.4,2.4); N(['hood','knit',0x4a2a20],24,.4,-1.6);
const WB=['순서대로 놔. 번호가 중요해.','물이 차서 오래 못 들어가.','이 핀은 멀쩡하네.','크레인이 또 하나 건졌어.'];
N(['gard','knit',0x2c3226],-6,4,0,[[-9,4],[8,4],[14,3]],WB,1.1); N(['eng#5a4a34','cap',0x3b3228],6,-4,0,[[6,-4],[-9,-4],[14,-5]],WB,1.1); N(['gen',null],10,-34,0,[[9,-34],[20,-22],[2,-20]],WB,1.3); N(['cov#2a3040','fedora',0x1c1d20],-10,-36,0,[[-12,-36],[8,-29],[-8,-20]],['청문회가 곧 열립니다.','쌍둥이 다리도 막았답니다.'],1.3);
const OBJS=[
 {id:'brief',t:'보안관',who:'보안관',verb:'이야기하기',pos:[3.2,-33.2],show:()=>true,done:()=>has('brief'),act(){ say([['보안관','오후 5시가 조금 안 됐을 때요. 퇴근하는 차에 성탄절 장 보러 온 차까지, 다리가 꽉 막혀 있었습니다.',230],Isay('무너지기 전에 이상한 점이 있었습니까?'),['보안관','총소리 같은 게 한 번 났답니다. 그러고는 저쪽 오하이오 편부터 카드를 접듯이 넘어갔어요. 1분도 안 걸렸습니다. 바람은 없었고, 추웠습니다.',230]],()=>{ flags.wind=true; give('brief'); }); }},
 {id:'load',t:'교통 조사원',who:'교통 조사원의 탁자',verb:'기록 보기',pos:[13.4,-27.6],show:()=>true,done:()=>has('load'),act(){ loadGame(); }},
 {id:'tool',t:'현장 공구함',who:'현장 공구함',verb:'자물쇠 풀기',pos:[10,-21.1],show:()=>true,done:()=>flags.toolbox,act(){ digitLock('현장 공구함','네 자리 숫자 자물쇠다. "다리가 열린 해" 쪽지가 붙어 있다.',4,'1928',()=>{ flags.toolbox=true; openToolbox(); setTimeout(()=>{ toolLid.userData.torch.visible=false; give('loupe'); },700); }); }},
 {id:'redun',t:'펼쳐 놓은 사슬',who:'들판에 펼친 아이바 사슬',verb:'살펴보기',pos:[-2,-1.6],show:()=>true,done:()=>has('redun'),act(){ redunGame(); }},
 {id:'frac',t:'아이바 330번',who:'아이바 330번의 부러진 머리',verb:'들여다보기',pos:[6.4,-10.7],show:()=>true,done:()=>has('origin'),act(){ if(!has('loupe')&&!flags.origin) return say([Isay('구멍 아래쪽이 유리처럼 갈라졌다. 구멍 벽에 검붉은 점이 있는데 맨눈으로는 녹인지 균열인지 알 수 없다. 확대경이 필요하다.')]); startInspect(); }},
 {id:'met',t:'금속학자',who:'금속학자의 천막',verb:'녹 조각 받기',pos:[15.4,-15.2],show:()=>true,done:()=>has('oxide'),act(){ if(has('oxide')) return say([['금속학자','나이테처럼 겹이 있지요. 하룻밤에 생긴 균열이 아닙니다.',330]]); if(has('rust')) return say([['금속학자','조각은 드렸습니다. 수첩에서 확대경과 함께 살펴보세요.',330]]); if(!has('origin')) return say([['금속학자','시작점을 찾으면 그 자리의 녹을 떠 드리겠습니다.',330]]); say([['금속학자','구멍 벽의 3 mm라고요. 바늘로 조심해서 떠 보겠습니다. 부러진 뒤에 슨 녹이라면 한 겹일 겁니다.',330]],()=>give('rust')); }},
 {id:'sigma',t:'구조 기술자',who:'구조 기술자의 책상',verb:'응력 구하기',pos:[-4.4,-15.8],show:()=>true,done:()=>has('sigma'),act(){ sigmaGame(); }},
 {id:'cold',t:'파괴 시험기',who:'파괴 시험기',verb:'결과 비교하기',pos:[22.4,-6],show:()=>true,done:()=>has('cold'),act(){ coldGame(); }},
 {id:'scc',t:'부식 실험대',who:'부식 실험대',verb:'실험하기',pos:[21.1,2.4],show:()=>true,done:()=>has('scc'),act(){ sccGame(); }},
 {id:'cab',t:'관리소 보관함',who:'다리 관리소 보관함',verb:'자물쇠 풀기',pos:[-13.2,-17.2],show:()=>true,done:()=>has('insp'),act(){ if(flags.chest) return inspGame(); digitLock('다리 관리소 보관함','세 자리 숫자 자물쇠다. "부러진 막대의 번호" 쪽지가 붙어 있다.',3,'330',()=>{ flags.chest=true; chestOpenT=0; chestLid.userData.lock.visible=false; setTimeout(()=>inspGame(),700); }); }},
 {id:'res',t:'주민',who:'강변에 사는 주민',verb:'이야기하기',pos:[-10,-9.6],show:()=>true,done:()=>flags.sister,act(){ say([['주민','새로 지었을 때 햇빛에 은빛으로 빛났어요. 그래서 다들 실버 브리지라고 불렀지요.',240],Isay('그 뒤로도 칠을 했습니까?'),['주민','겉은요. 이음매 틈새까지는 붓이 안 들어간댔어요. 상류의 세인트메리스에도 똑같이 생긴 다리가 있는데, 거기도 막았답니다.',240]],()=>{ flags.sister=true; flags.silver=true; hud(); }); }},
 {id:'final',t:'청문회장',who:'청문회 의장',verb:'보고 시작하기',pos:[-1.6,-31.6],show:()=>true,done:()=>finished,act(){ if(finished) return verdict(); if(!has('origin')||!has('redun')||!has('scc')) return say([['청문회 의장','아직 이릅니다. 시작점과 사슬의 구조, 균열이 자란 까닭까지 있어야 청문회를 열 수 있습니다.',220]]); startHearing(); }}
];
/*==SHOTS==*/
const SHOTS=[
 {d:6.5,p0:[-2,4.5,-14],p1:[-6,4,-6],l0:[-20,3,30],l1:[-20,2,40],s:'1968년 1월, 오하이오강. 한 달 전 저녁, 이 자리에 있던 다리가 1분도 안 되어 무너졌다.'},
 {d:6,p0:[10,5,18],p1:[4,4.4,22],l0:[-18,1,34],l1:[-18,1,38],s:'다리 위에 있던 차 37대 가운데 31대가 떨어졌다. 46명이 목숨을 잃었다.'},
 {d:6,p0:[12,2.4,-5],p1:[4,2.0,-4.4],l0:[0,.4,1],l1:[-4,.4,1],s:'강에서 건진 강철 막대가 들판에 원래 순서대로 놓였다.'},
 {d:5.5,p0:[6.6,2.5,-41],p1:[4.8,2.2,-39.6],l0:[2,1.4,-32],l1:[2,1.4,-32],s:'제한 시간은 30분. 무엇이 먼저 끊어졌는지 밝혀라.'}];
/*==OBS==*/
const OBS=[['검붉은 작은 균열','구멍 안쪽 벽에 붙은 반달 모양. 깊이가 3 mm쯤이다. 벽이 검붉은 녹으로 덮여 있다.',[-.19,.045]],
 ['유리처럼 갈라진 면','검붉은 자리에서 아래로 부챗살이 퍼진다. 늘어난 흔적이 없다. 한순간에 갈라졌다.',[-.10,-.20]],
 ['늘어나며 찢어진 위쪽','구멍 위쪽 조각이다. 섬유처럼 늘어나 있다. 아래가 먼저 끊어진 뒤 힘을 이기지 못하고 찢어졌다.',[.54,.30]]];
const PICK=[['가',[-.20,.06]],['나',[.55,.42]],['다',[-.34,-.42]],['라',[.12,.12]]], PICK_OK=0;
