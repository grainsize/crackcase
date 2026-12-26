/*==META==*/
{"name":"성수대교","desc":"1994년 10월 21일 아침, 한강 다리의 상판 48 m가 통째로 떨어졌다. 개통한 지 15년 된 다리였다.",
"real":{"sun":[0.66,0.30,-0.62],"sunFog":[0.92,0.86,0.78],"mist":0.006,"mistTop":3},
"when":"1994년 10월 말 · 서울 한강 둔치","court":"원인 규명 회의","insT":"확대경으로 본 수직재 용접부","insH":"처음부터 붙지 않은 검은 띠를 다시 보자.",
"sub":"1994년 10월 21일 오전 7시 38분, 출근과 등교로 붐비던 성수대교의 가운데 상판 48 m가 한강으로 떨어졌습니다. 버스와 승용차가 함께 추락해 32명이 숨지고 17명이 다쳤습니다. 개통한 지 15년밖에 되지 않은 다리였습니다. 당신은 원인을 밝히는 감정단에 합류한 조사관입니다.",
"lead":"매달린 상판의 구조를 이해하고, 끊어진 수직재의 용접 단면을 들여다보고, 응력이 조금 커질 때 피로 수명이 얼마나 줄어드는지 계산하세요. 제한 시간은 30분. 마지막 회의에서는 주장마다 알맞은 증거를 내밀어야 합니다.",
"eng":"응력 범위와 피로 수명의 세제곱 관계를 직접 계산합니다."}
/*==PRE==*/
const ITEMS = {
  brief:{i:'paper',n:'구조대원 진술', d:'10월 21일 오전 7시 38분, 10번과 11번 교각 사이의 가운데 상판이 거의 수평으로 떨어졌다. 기울거나 처지는 모습은 없었고 한순간이었다. 가랑비가 내렸다.'},
  load:{i:'gauge',n:'통행 하중 조사', d:'설계 하중은 32.4 t 화물차 한 대 기준이다. 실제로는 40 t이 넘는 화물차가 자주 다녔고, 하루 통행량은 약 16만 대로 늘어 있었다.'},
  loupe:{i:'loupe',n:'확대경', d:'감정단 공구함에서 꺼낸 열 배 확대경.'},
  gerber:{i:'seq',n:'매달린 상판 구조', d:'가운데 48 m는 양쪽에서 내민 트러스 끝에 수직재와 핀으로 매달려 있다. 수직재 하나가 끊어지면 힘이 옆으로 몰려 나머지도 잇달아 끊어진다.'},
  origin:{i:'crack',n:'파단면 스케치', d:'수직재의 용접 이음이 끊어졌다. 두께 가운데에 처음부터 녹아 붙지 않은 검은 띠가 있고, 그 띠에서 양쪽으로 매끈한 피로 균열이 자라다 마지막에 찢어졌다. 핀은 끊어지지 않았다.'},
  film:{i:'film',n:'방사선 필름', d:'남아 있던 같은 모양의 수직재를 찍은 필름. 맨눈으로는 뿌옇기만 하다.'},
  line:{i:'layer',n:'필름 속 검은 줄', d:'용접선을 따라 곧고 긴 검은 줄이 있다. 두 판 사이가 녹아 붙지 않은 용입 부족이다. 끊어지지 않은 다른 수직재에도 같은 결함이 있다.',recon:true},
  weld:{i:'stress',n:'용접 단면 비교', d:'두께가 다른 판은 1:10으로 완만하게 깎아 이어야 하는데 1:3으로 급하게 깎았고, 속까지 녹이지도 않았다. 급한 턱과 틈에 응력이 몰려 실제 응력이 설계의 약 두 배가 되었다.',recon:true},
  life:{i:'chart',n:'피로 수명 계산', d:'용접부의 피로 수명은 응력 범위의 세제곱에 반비례한다. 과적으로 응력이 1.3배가 되면 수명은 절반 아래로, 용접 불량으로 두 배가 되면 8분의 1로 줄어든다.',recon:true},
  warn:{i:'paper',n:'신고 기록', d:'전날 밤 9시 30분쯤 상판 이음매가 벌어져 철판을 덮었다. 당일 오전 6시 무렵에도 이상하다는 신고가 있었지만, 통행을 막지 않았다.'},
  insp:{i:'book',n:'점검 대장', d:'20년이 안 된 다리라는 이유로 정밀 점검을 한 번도 하지 않았다. 대장에는 칠과 포장, 가로등만 적혀 있고 수직재 이음은 나오지 않는다.'}
};
const TOOLS=['loupe','film'];
const COMBOS={'film+loupe':'line'};
const CASE_TEXT='1994년 10월 21일 아침, 가랑비 내리는 한강의 성수대교에서 가운데 상판이 떨어졌다. 학교에 가던 학생들과 일터로 가던 사람들, 32명이 돌아오지 못했다. 며칠 뒤, 강에서 건진 트러스가 둔치로 옮겨지고 감정단이 모였다.';
function noteFacts(){ const f=[];
  if(flags.memorial) f.push(['둔치의 꽃','강가에 흰 국화가 놓였다. 등굣길에 버스를 탔던 학생들의 이름이 적혀 있다.']);
  if(flags.pin) f.push(['녹슨 핀','핀과 힌지는 녹이 심했다. 그러나 끊어진 곳은 핀이 아니라 수직재의 용접 이음이다.']);
  if(flags.water) f.push(['높이 20 m','상판은 약 20 m 아래 강으로 떨어졌다. 가운데 칸만 떨어졌고 양쪽 트러스는 그대로 서 있다.']);
  return f; }
const STAGES = [
 ['brief', ()=>has('brief'), '둔치에서 기다리는 구조대원에게 그날 아침의 이야기를 들으세요.', ['시작한 곳 바로 앞에 서 있습니다.','노란 표식 가까이에서 E나 Enter.']],
 ['load', ()=>has('load'), '교통 조사원에게 다리를 지나던 차의 무게와 수를 확인하세요.', ['화물차 옆의 탁자입니다.','설계 하중은 32.4 t입니다.']],
 ['tool', ()=>flags.toolbox, '감정단 공구함을 여세요. 번호는 떨어진 상판의 길이(m) 두 자리입니다.', ['시작할 때 읽은 사건 설명에 있습니다.','48.']],
 ['gerber', ()=>has('gerber'), '건져 올린 트러스 앞에서 상판이 매달려 있던 방식을 알아보세요.', ['강가에 놓인 큰 트러스입니다.','양 끝 수직재가 상판을 붙들고 있었습니다.']],
 ['origin', ()=>has('origin'), '끊어진 수직재를 확대경으로 살펴 균열이 시작된 곳을 찾으세요.', ['천막 옆 받침대에 세워 둔 두꺼운 강판입니다.','두께 가운데의 검은 띠입니다.']],
 ['line', ()=>has('line'), '비파괴 검사원에게 방사선 필름을 받아, 수첩에서 확대경과 함께 살펴보세요.', ['비파괴 검사원의 천막은 받침대 왼쪽입니다.','수첩(N)에서 필름과 확대경을 차례로 누르고 [함께 쓰기].']],
 ['weld', ()=>has('weld'), '용접 기술자의 작업대에서 도면과 실제 용접을 비교하세요.', ['불꽃 가리개가 있는 탁자입니다.','세 가지 이음을 모두 눌러 보세요.']],
 ['life', ()=>has('life'), '피로 시험기 앞에서 응력이 커질 때 수명이 어떻게 줄어드는지 계산하세요.', ['둔치 왼쪽의 시험기입니다.',()=>ENG()?'수명 ∝ 1/응력³. 1.3³ ≈ 2.2, 2³ = 8.':'곡선에서 응력이 두 배일 때의 수명을 읽으세요.']],
 ['warn', ()=>has('warn'), '순찰 직원에게 사고 전날 밤에 있었던 일을 들으세요.', ['다리 교각 아래에 서 있습니다.','철판 한 장 이야기를 할 것입니다.']],
 ['insp', ()=>has('insp'), '관리 사무소 보관함을 여세요. 번호는 다리가 개통한 해입니다.', ['1994년에 15년 된 다리였습니다.','1979.']],
 ['hear', ()=>finished, '감정단 위원장에게 조사 결과를 보고하세요.', ['모자라면 잠시 쉬고 더 조사해도 됩니다.','과적엔 피로 수명 계산, 녹슨 핀엔 파단면, 용접 합격엔 필름 속 검은 줄, 모양 차이엔 용접 단면 비교, 징후 없음엔 신고 기록, 교훈엔 점검 대장이나 매달린 구조.']]];
/*==GAMES==*/
function loadGame(){ if(has('load')) return say([Isay('설계보다 무거운 차가 훨씬 많이 다녔다. 다만 이것만으로 15년을 설명할 수 있을까.')]);
  quiz({eb:'교통 조사 탁자',h:'다리를 지나던 짐',body:P('사고 전에 기록한 화물차 무게와 통행량이다. 다리의 피로는 무거운 차가 얼마나 자주 지나는지에 달려 있다.')+`<div class="charts">${tbl(['','설계할 때','사고 무렵'],[['화물차 무게','32.4 t','40 t이 넘는 차가 잦음'],['하루 통행량','계획보다 적음','약 16만 대'],['용접부가 받는 응력 범위','1','약 1.3배']])}</div>`,
   qs:[['a','피로를 일으키는 것은?',['다리에 서 있는 전체 무게','차가 지날 때마다 커졌다 작아지는 응력'],1],['b','승용차 천 대와 40 t 화물차 한 대 가운데 피로에 더 나쁜 것은?',['승용차 천 대','화물차 한 대'],1]],hint:{b:'수명은 응력의 세제곱에 반비례합니다. 승용차가 만드는 응력은 아주 작습니다. (20초 줄어듦)'},note:RC+'응력 범위의 비율은 설명을 위해 고른 값입니다.',ok(){ give('load'); }}); }
function gerberGame(){ flags.water=true; if(has('gerber')) return say([Isay('가운데 상판은 네 귀퉁이에서 매달려 있었다. 붙들 것이 그것뿐이었다.')]);
  const pic=k=>{ const tr=(x0,n,y,c)=>{ let s=`<path d="M${x0} ${y}h${n*24}M${x0} ${y+22}h${n*24}" stroke="${c}" stroke-width="3"/>`; for(let i=0;i<n;i++) s+=`<path d="M${x0+i*24} ${y+(i%2?22:0)}l24 ${i%2?-22:22}M${x0+i*24} ${y}v22" stroke="${c}" stroke-width="1.6"/>`; return s+`<path d="M${x0+n*24} ${y}v22" stroke="${c}" stroke-width="1.6"/>`; }, d=k===2?34:0; return `<svg viewBox="0 0 340 130" style="width:390px"><path d="M56 50v66M284 50v66" stroke="#8a949a" stroke-width="12"/>${tr(8,4,28,'#4a6a58')}${tr(236,4,28,'#4a6a58')}<g transform="translate(0 ${d})">${tr(110,5,28,'#a86a3a')}</g>${k<2?`<path d="M107 28v24" stroke="${k===1?'#a8321e':ink}" stroke-width="4" ${k===1?'stroke-dasharray="9 6"':''}/><path d="M233 28v24" stroke="${ink}" stroke-width="4"/>`:''}<path d="M0 116h340" stroke="#2f6f9f" stroke-width="2"/><text x="170" y="${k===2?112:86}" font-size="11" text-anchor="middle">${['수직재가 상판을 매달고 있다','하나가 끊어지면 나머지로 힘이 몰린다','가운데 48 m만 떨어진다'][k]}</text></svg>`; };
  lab('ger',{eb:'건져 올린 트러스',h:'매달린 상판',body:P('양쪽 트러스가 팔을 내밀고, 그 끝에 가운데 상판을 매다는 방식이다. 이음이 단순해 계산하기 쉽고 땅이 조금 가라앉아도 괜찮다. 대신 매다는 곳이 정해져 있다.'),tries:[['그대로',pic(0)],['수직재 하나를 끊기',pic(1)],['그다음',pic(2)]],
   qs:[['a','가운데 상판을 붙들고 있던 것은?',['교각','네 귀퉁이의 수직재와 핀'],1],['b','양쪽 트러스가 그대로 서 있는 까닭은?',['교각 위에 얹혀 스스로 서 있고, 가운데 칸과는 매다는 부재로만 이어졌기 때문에','더 새것이었기 때문에'],0],['c','수직재가 끊어졌을 때 받쳐 줄 다른 부재는?',['없었다','난간이 받쳐 준다'],0]],ok(){ give('gerber'); }}); }
function weldGame(){ if(has('weld')) return say([['용접 기술자','완만하게 깎고 속까지 녹이려면 여섯 배는 오래 걸립니다. 그래도 그렇게 했어야지요.',260]]);
  const pic=(s,gap,t,v)=>`<svg viewBox="0 0 330 126" style="width:380px"><path d="M10 36H${s===10?92:138}L165 54H320V84H165L${s===10?92:138} 102H10z" fill="#b8c2ca" stroke="${ink}"/><path d="M150 ${s===10?50:46}l15 ${gap?14:20} 15-10v30l-15-10-15 ${gap?14:10}z" fill="#8a949a" stroke="${ink}"/>${gap?'<path d="M165 61v16" stroke="#0c0f12" stroke-width="5"/>':''}<g stroke="#2f6f9f" fill="none">${[0,1,2].map(i=>`<path d="M14 ${46+i*11}H${s===10?96:136}Q165 ${58+i*(gap?3:6)} 190 ${60+i*6}H316M14 ${92-i*11}H${s===10?96:136}Q165 ${80-i*(gap?3:6)} 190 ${78-i*6}H316"/>`).join('')}</g><text x="165" y="18" font-size="11" text-anchor="middle">${t}</text><text x="165" y="121" font-size="11" text-anchor="middle" fill="#a8321e">${v}</text></svg>`;
  lab('weld',{eb:'용접 작업대',h:'도면의 용접과 실제 용접',body:P('수직재는 두께가 다른 두 강판을 이어 만들었다. 두꺼운 판의 끝을 비스듬히 깎아 얇은 판과 맞춘 다음, 속까지 녹여 붙여야 한다. 파란 선은 힘이 흐르는 길이다.'),tries:[['도면대로: 1:10, 속까지',pic(10,0,'완만한 경사, 완전히 녹아 붙음','응력 약 1배')],['급한 경사: 1:3',pic(3,0,'급한 턱에서 힘이 꺾임','턱의 응력 약 1.4배')],['실제: 1:3에 속이 빈 용접',pic(3,1,'가운데가 붙지 않아 힘이 겉으로 몰림','응력 약 2배')]],
   qs:[['a','속이 붙지 않은 띠는 피로의 눈으로 보면?',['처음부터 들어 있는 균열과 같다','힘을 덜어 주는 빈 공간이다'],0],['b','경사를 완만하게 깎는 까닭은?',['보기 좋으라고','힘의 흐름이 급하게 꺾이지 않게 하려고'],1],['c','겉에서 눈으로 보면 실제 용접은?',['비드가 덮여 있어 멀쩡해 보인다','틈이 훤히 보인다'],0]],note:RC+'1:10과 1:3은 당시 수사 발표에 나온 값이고, 응력 배수와 단면 그림은 설명을 위해 만든 것입니다.',ok(){ give('weld'); }}); }
function lifeGame(){ if(has('life')) return say([Isay('과적은 수명을 절반으로, 용접 불량은 8분의 1로 줄였다. 둘이 겹쳤다.')]);
  const c=plot({t:'응력 범위와 수명',lx:1,xr:[1e5,2e7],yr:[0,220],xt:[[1e5,'10만'],[1e6,'100만'],[1e7,'1천만']],yt:[0,40,80,120,160,200],xl:'끊어질 때까지 화물차 통과 횟수',yl:'응력 범위(MPa)',L:[[n=>Math.pow(2e12/n,1/3),'#a8321e','',1e6]],H:[[60,'#2f6f9f','설계대로 60',11],[78,'#6a5a42','과적 78'],[120,ink,'용접 불량 120']],D:[[2e12/216000,60],[2e12/474552,78],[2e12/1728000,120]]});
  quiz({eb:'피로 시험기',h:'응력이 두 배면 수명은',body:P('용접 이음의 수명은 응력 범위의 세제곱에 반비례한다. 같은 응력을 되풀이해 걸면, 인장 강도보다 훨씬 낮은 응력에서도 결국 끊어진다.')+(ENG()?P('N = C / S³. S가 k배가 되면 N은 1/k³배.',1):'')+`<div class="charts">${c}</div>`,
   qs:[['a','과적으로 응력이 1.3배가 되면 수명은?',['거의 그대로','절반 아래로 줄어든다','10분의 1이 된다'],1],['b','용접 불량으로 응력이 두 배가 되면?',['절반','4분의 1','8분의 1'],2],['c','공학도: 두 가지가 겹쳐 2.6배가 되면 수명은 약?',['1/4','1/8','1/18'],2,1],['d','용접이 도면대로였다면 과적만으로 15년 만에 끊어졌을까?',['그렇다','아니다. 줄어든 수명으로도 훨씬 오래 버텼을 것이다'],1]],hint:{a:'1.3×1.3×1.3. (20초 줄어듦)',b:'2×2×2. (20초 줄어듦)',c:'2.6의 세제곱은 약 17.6. (20초 줄어듦)'},note:RC+'곡선과 응력 값은 설명을 위해 만든 것입니다.',btn:'계산 확인',ok(){ give('life'); }}); }
function inspGame(){ if(has('insp')) return say([Isay('볼 수 있었고, 볼 시간도 있었다. 보지 않았을 뿐이다.')]);
  quiz({eb:'관리 사무소 보관함',h:'적히지 않은 것',body:P('점검 대장을 넘겨 보았다. 칠, 포장, 난간, 가로등. 해마다 같은 항목이다.')+tbl(['항목','결과'],[['도장','일부 보수'],['포장','덧씌우기'],['가로등','전구 교체'],['트러스 이음, 수직재','(칸이 없음)'],['정밀 점검','20년이 안 되어 대상 아님']]),
   qs:[['a','정밀 점검을 하지 않은 이유로 적힌 것은?',['다리가 아직 20년이 되지 않아서','예산이 남아서'],0],['b','그 기준의 문제는?',['피로는 나이가 아니라 응력과 횟수, 결함으로 정해진다','점검이 너무 잦아진다'],0],['c','수직재 이음을 점검했다면?',['균열이나 녹물을 찾아 통행을 막을 기회가 있었다','아무것도 달라지지 않는다'],0]],ok(){ give('insp'); }}); }
const VERD={fb:[['용접 · 속이 붙지 않은 이음','수직재를 잇는 용접이 속까지 녹지 않았고, 두께가 바뀌는 곳을 급하게 깎았습니다. 처음부터 균열이 들어 있는 것과 같았습니다.'],['피로 · 세제곱의 무서움','응력이 두 배면 수명은 8분의 1입니다. 설계보다 무거운 차와 늘어난 통행량이 남은 수명을 더 빨리 썼습니다.'],['구조 · 매달린 상판','가운데 상판을 붙들 부재가 네 귀퉁이뿐이라, 하나가 끊어지자 나머지도 버티지 못했습니다.'],['관리 · 보지 않은 신호','정밀 점검은 한 번도 없었고, 전날 밤 벌어진 이음매는 철판으로 덮였습니다.']],
 real:['검찰과 감정단은 수직재의 용접 불량을 첫째 원인으로 꼽았고, 부실한 관리와 과적 차량이 이를 앞당겼다고 보았습니다. 시공 회사와 관리 기관의 책임자들이 유죄 판결을 받았습니다. 나중에 덧붙은 부재가 응력을 키웠다는 연구도 있습니다.','이듬해 시설물의 안전관리에 관한 특별법이 만들어져, 큰 다리와 건물은 정해진 주기로 정밀 점검을 받게 되었습니다. 성수대교는 1997년에 다시 놓였고, 같은 방식이던 당산철교도 철거하고 새로 지었습니다. 다리 북단에는 희생자 위령탑이 있습니다.'],
 recon:'응력 배수, 피로 곡선, 필름과 파단면 그림, 점검 대장의 항목, 대사와 현장 배치는 게임을 위해 만든 것입니다. 실제 인물이나 회사의 말을 옮긴 것이 아닙니다.',src:[['서울신문, 1994년 11월 2일','https://www.seoul.co.kr/news/1994/11/02/19941102003001'],['한국민족문화대백과사전, 성수대교 붕괴 사건','https://encykorea.aks.ac.kr/Article/E0068190'],['조효남 외 (2001), Engineering Failure Analysis','https://repository.hanyang.ac.kr/handle/20.500.11754/160235'],['Failure Knowledge Database','https://shippai.org/fkd/en/cfen/CD1000144.html']]};
/*==HEAR==*/
const HEAR={
 open:[['감정단 위원장','성수대교 붕괴 원인 규명 회의를 시작하겠습니다. 유가족께서도 듣고 계십니다. 추측이 아니라 증거로 말해 주십시오.',220]],
 rounds:[
  {who:'시공사 측 기술자',p:300,sum:'과적 차량이 다리를 무너뜨렸습니다.',claim:[['시공사 측 기술자','설계는 32톤 기준입니다. 40톤이 넘는 차가 날마다 지나갔습니다. 어떤 다리도 못 버팁니다.',300]],ok:['life'],no:'과적이 아니라는 근거입니까?',lose:{load:'그 표가 바로 제 말입니다. 무거운 차가 많았지 않습니까.'},
   win:{life:[Isay('과적은 응력을 1.3배로 키웠고, 수명을 절반 아래로 줄였습니다. 그것도 큰 잘못입니다.'),Isay('그러나 용접이 도면대로였다면 절반이 되어도 15년은 훨씬 넘겼을 것입니다. 수명을 8분의 1로 줄인 것은 용접입니다.'),['시공사 측 기술자','…',300]]}},
  {who:'시 관리 부서 직원',p:260,sum:'핀이 녹슬어 빠진 것으로 보입니다.',claim:[['시 관리 부서 직원','핀과 힌지의 녹이 심했습니다. 한강은 습하니까요. 핀이 먼저 끊어진 게 아니겠습니까?',260]],ok:['origin'],no:'핀이 아니라는 증거가 있습니까?',
   win:{origin:[Isay('핀은 끊어지지 않았습니다. 끊어진 것은 수직재의 용접 이음입니다.'),Isay('두께 가운데의 붙지 않은 띠에서 양쪽으로 매끈한 균열이 자랐습니다. 녹은 그다음 일입니다.'),['시 관리 부서 직원','용접부는 저희가 볼 수 있는 곳이 아니었습니다.',260]]}},
  {who:'시공사 측 기술자',p:300,sum:'용접은 준공할 때 검사를 받았습니다.',claim:[['시공사 측 기술자','준공 검사에 합격한 다리입니다. 끊어진 그 이음 하나가 우연히 나빴을 뿐입니다.',300]],ok:['line'],no:'하나만 나빴던 게 아니라는 증거입니까?',
   win:{line:[Isay('끊어지지 않은 다른 수직재를 방사선으로 찍었습니다. 용접선을 따라 곧은 검은 줄이 똑같이 나왔습니다.'),Isay('우연이 아니라 처음부터 그렇게 만든 것입니다. 찍어 보았다면 알 수 있었습니다.'),['시공사 측 기술자','그때는 공기가 급했습니다.',300]]}},
  {who:'시공사 측 기술자',p:300,sum:'깎는 각도가 조금 다른 것은 흔한 일입니다.',claim:[['시공사 측 기술자','1대 10이나 1대 3이나, 붙기만 하면 강도는 같습니다. 인장 시험을 해 보십시오.',300]],ok:['weld'],no:'강도가 같은데 무엇이 문제입니까?',
   win:{weld:[Isay('한 번 당기는 강도는 비슷할 수 있습니다. 그러나 급한 턱과 속의 틈에 힘이 몰려 실제 응력이 약 두 배가 됩니다.'),Isay('다리는 한 번 당기는 물건이 아닙니다. 수천만 번 당겨집니다.'),['시공사 측 기술자','…인정합니다.',300]]}},
  {who:'시 관리 부서 직원',p:260,sum:'미리 알 수 있는 징후가 없었습니다.',claim:[['시 관리 부서 직원','아무 낌새도 없이 갑자기 떨어졌습니다. 저희로서도 막을 도리가 없었습니다.',260]],ok:['warn','insp'],no:'징후가 있었다는 말씀입니까?',
   win:{warn:[Isay('전날 밤 이음매가 벌어져 철판을 덮었습니다. 당일 새벽에도 신고가 들어왔습니다.'),Isay('다리는 말하고 있었습니다. 통행을 막을 시간이 있었습니다.'),['시 관리 부서 직원','…할 말이 없습니다.',260]],insp:[Isay('15년 동안 정밀 점검이 한 번도 없었습니다. 수직재는 점검표에 칸조차 없었습니다. 징후가 없던 것이 아니라 보지 않은 것입니다.'),['시 관리 부서 직원','…할 말이 없습니다.',260]]}},
  {who:'유가족 대표',p:400,sum:'다시는 이런 일이 없게 하려면 무엇을 해야 합니까?',ask:'교훈을 뒷받침할 증거를 고르세요.',claim:[['유가족 대표','우리 아이는 학교에 가던 길이었습니다. 무엇을 바꾸면 다른 아이들은 무사히 다리를 건널 수 있습니까?',400]],ok:['insp','gerber','weld','warn','line'],no:'그 말로는 부족합니다.',
   win:{insp:[Isay('나이가 아니라 위험에 따라 다리를 점검하도록 법으로 정해야 합니다. 점검표에는 끊어지면 안 되는 곳부터 적어야 합니다.'),['유가족 대표','꼭 그렇게 해 주세요.',400]],gerber:[Isay('부재 하나가 끊어져도 상판이 떨어지지 않게, 받쳐 줄 길을 하나 더 두어야 합니다.'),['유가족 대표','꼭 그렇게 해 주세요.',400]],weld:[Isay('도면대로 지었는지 만든 사람이 아닌 사람이 확인해야 합니다. 보이지 않는 속까지요.'),['유가족 대표','꼭 그렇게 해 주세요.',400]],warn:[Isay('이상하다는 신고가 들어오면 먼저 막고 나서 살펴야 합니다. 하루 막히는 길보다 사람이 먼저입니다.'),['유가족 대표','꼭 그렇게 해 주세요.',400]],line:[Isay('중요한 용접은 모두 속까지 찍어 보고, 그 필름을 남겨야 합니다.'),['유가족 대표','꼭 그렇게 해 주세요.',400]]}}],
 end:[['감정단 위원장','원인은 수직재 용접 불량에서 시작한 피로 파괴입니다. 과적과 관리 소홀이 이를 앞당겼습니다. 이 보고서가 법을 바꾸는 데 쓰이게 하겠습니다.',220],['유가족 대표','고맙습니다. 잊지 말아 주세요.',400],Isay('서른두 분을 잊지 않겠습니다.')]};
/*==LOOK==*/
const LOOK={sun0:[.66,.5,-.62],fog0:0xb2b8bc,fog:[.50,.52,.53],fogD:.0048,proc:{top:'.40,.44,.48',mid:'.60,.63,.65',cov:.20,op:.72},glow:[1,.95,.9],sunC:[1,.97,.93],sunI:1.15,hemi:.66,grade:{ex:.92,sat:1.0,sh:[-.004,.002,.008]},me:['com#2a2d34',null],wet:{asphalt:.52,grass:.1,conc:.45},water:[.052,.060,.040],hillC:[.50,.56,.44],woodC:'vec3(.040,.050,.022),vec3(.16,.12,.045)',bridge:0x4682ac,frac:[.40,.40,.40],insp:.7,mist:[16,-70,70,24,110,5,.06],trees:{oak:[[-31,-20,8],[30,-36,9],[31,-8,8.5],[-30,-40,9]],aspen:[[29,-24,11],[-32,-31,10],[33,4,10],[-6,-46,10],[18,-47,11]],bush:[[27,-31,1.4],[-28,-36,1.6],[29,-15,1.5],[12,-46,1.5]]}};
/*==WORLD==*/
function groundAt(x,z){ return Math.abs(x)>44||z<-52||z>16.2?null:0; }
function gh(x,z){ return z>16.2?-1.6:0; }
const CLAMP=p=>{ p.x=Math.max(-33,Math.min(33,p.x)); p.z=Math.max(-43,Math.min(14.4,p.z)); }, ORBIT=(a,t)=>{ camPos.set(10+Math.sin(a)*14,4.4+Math.sin(t*.2),-26+Math.cos(a)*5); look.set(-8,5,16); }, START=[5,-38,0];
flat('grass',300,240,0,-103,0,mGrassG); flat('asphalt',60,42,2,-11,.008,mFloor); flat('conc',90,9,0,12.4,.012,mFloor); flat('water',900,190,0,112,-1.5,mWater); flat('grass',900,300,0,356,-.2,mGrassG); hills(330,9,60,mGrassG,0,60,.4,2.8);
{ for(let k=0;k<4;k++) box(90,.42,.7,mConcB,0,-.22-k*.4,17+k*.6,scene).userData.nocol=true; for(let x=-33;x<=33;x+=3){ if(Math.abs(x+14)<6) continue; box(.06,.95,.06,mTyre,x,.5,15.4,scene); } for(const y of[.55,.95]) box(66,.05,.05,mTyre,0,y,15.4,scene).userData.nocol=true; }
/* 아파트와 건너편 도시 */
function apt(x,z,w,h,ry,c){ const g=new T.Group(); g.position.set(x,0,z); g.rotation.y=ry; scene.add(g); g.userData.nocol=true; box(w,h,11,carM(c),0,h/2,0,g); const n=Math.floor(w/3.4), f=Math.floor(h/2.9), im=new T.InstancedMesh(new T.BoxGeometry(2.5,1.5,.2),mGlassD,n*f), b=new T.InstancedMesh(new T.BoxGeometry(w,.5,.5),mConcB,f), d=new T.Object3D(); let q=0; for(let j=0;j<f;j++){ for(let i=0;i<n;i++){ d.position.set(-w/2+w/n*(i+.5),2.2+j*2.9,-5.55); d.updateMatrix(); im.setMatrixAt(q++,d.matrix); } d.position.set(0,1.0+j*2.9,-5.7); d.updateMatrix(); b.setMatrixAt(j,d.matrix); } g.add(im,b); }
for(const [x,w,h] of[[-150,48,34],[-92,40,40],[-46,30,36],[10,46,38],[64,40,44],[112,44,34],[160,50,40]]) apt(x,226+Math.abs(x)*.12,w,h,0,0xb9b3a4); for(const [x,w,h] of[[-120,40,34],[-66,42,38],[-8,44,34],[48,40,40],[104,44,36]]) apt(x,-104,w,h,Math.PI,0xaeb0a6); woods(182,206,150,0,14,.8,.5,2.7);
/* 성수대교 */
const BX=-14, DY=11.2;
{ const mPier=M(0x58463a,{roughness:.95}), mRoad=M(0x4a4b4c,{roughness:.9}), PZ8=[-46,-12,22,71,108,146,184], TB=z=>{ let d=99; for(const p of PZ8) d=Math.min(d,Math.abs(z-p)); return 3.1+2.6*Math.exp(-Math.pow(d/8.5,2)); };
  /* 교각: 가운데가 아치로 뚫린 벽 */
  const pier=z=>{ const H=DY-6.0+2, sh=new T.Shape(); sh.moveTo(-6.2,0); sh.lineTo(6.2,0); sh.lineTo(6.2,H); sh.lineTo(-6.2,H); sh.closePath(); const o=new T.Path(), r=2.0, t=H-1.3-r; o.moveTo(-r,0.01); o.lineTo(-r,t); o.absarc(0,t,r,Math.PI,0,true); o.lineTo(r,.01); o.closePath(); sh.holes.push(o); const q=new T.ExtrudeGeometry(sh,{depth:2.8,bevelEnabled:false,curveSegments:18}); q.translate(0,0,-1.4); const m=mesh(q,mPier,BX,-2,z,scene); m.userData.nocol=true; const c=box(13.2,.5,3.4,mConcB,BX,DY-6.2+.35,z,scene); c.userData.nocol=true; if(z<15) for(const s of[-1,1]) for(const k of[2.9,4.3,5.6]) col(BX+s*k,z,1.35); };
  const span=(z0,z1,y,p,flatB)=>{ const L=[], n=Math.max(2,Math.round((z1-z0)/4)), B=z=>y-.5-(flatB?3.1:TB(z)); for(const s of[-4.6,4.6]) for(let k=0;k<n;k++){ const a=z0+(z1-z0)*k/n,b=z0+(z1-z0)*(k+1)/n; L.push([[s,B(a),a],[s,B(b),b],.42,.46],[[s,y-.5,a],[s,y-.5,b],.42,.46],[[s,B(a),a],[s,y-.5,a],.26,.3],k%2?[[s,B(a),a],[s,y-.5,b],.26,.3]:[[s,y-.5,a],[s,B(b),b],.26,.3]); if(s<0) L.push([[-4.6,y-.5,a],[4.6,y-.5,a],.26,.6],[[-4.6,B(a),a],[4.6,B(a),a],.2,.24],[[-4.6,B(a),a],[4.6,B(b),b],.14,.14]); } for(const s of[-4.6,4.6]) L.push([[s,B(z1),z1],[s,y-.5,z1],.26,.3]); truss(L,mGreenP,p); const d=box(13.8,.5,z1-z0,mConcB,0,y,(z0+z1)/2,p); d.userData.nocol=true; const rd=box(12.4,.05,z1-z0-.1,mRoad,0,y+.27,(z0+z1)/2,p); rd.userData.nocol=true; for(const s of[-6.7,6.7]){ const e=box(.26,.8,z1-z0,mConcB,s,y+.6,(z0+z1)/2,p); e.userData.nocol=true; }
    const q=[]; for(let z=z0+1.5;z<z1-1.5;z+=5) for(const x of[-3.1,3.1]) q.push([x,z,2.2,.13]); for(let z=z0+2;z<z1-2;z+=4) q.push([-.14,z,4,.1],[.14,z,4,.1]); const im=new T.InstancedMesh(new T.BoxGeometry(1,.02,1),mPaper,q.length), o=new T.Object3D(); q.forEach(([x,z,l,w],i)=>{ o.position.set(x,y+.31,z); o.scale.set(w,1,l); o.updateMatrix(); im.setMatrixAt(i,o.matrix); }); im.receiveShadow=true; p.add(im); };
  const g=new T.Group(); g.position.x=BX; scene.add(g); g.userData.nocol=true; span(-110,31,DY,g); span(62,210,DY,g); for(const z of PZ8) pier(z); for(const z of[-70,-40,-10,20,75,105]) for(const s of[-6.4,6.4]){ const q=cyl(.07,.1,5.4,mTyre,BX+s,DY+3,z,scene,8); q.userData.nocol=true; box(1.4,.08,.2,mTyre,BX+s-Math.sign(s)*.6,DY+5.7,z,scene).userData.nocol=true; }
  /* 끊어진 끝에 늘어진 수직재 */ for(const [z,s] of[[31.4,-4.6],[31.4,4.6],[61.6,-4.6],[61.6,4.6]]){ const v=box(.3,2.0,.34,mGreenP,BX+s,DY-1.7,z,scene); v.rotation.x=(z<40?-1:1)*.12; v.userData.nocol=true; }
  /* 강에 떨어진 상판 */ const f=new T.Group(); f.position.set(BX+.8,-DY-.55,47); f.rotation.set(.012,.05,.016); scene.add(f); f.userData.nocol=true; span(-13.5,13.5,DY,f,true);
  /* 수색하는 배들 */ const mBt=M(0xe6e8e6,{roughness:.5}); for(const [x,z,r,L] of[[-1.5,40,.6,6.4],[2.5,52,2.2,5.2],[-28,45,1.2,5.6],[-25,55,2.8,4.6]]){ const b=new T.Group(); b.position.set(x,-1.45,z); b.rotation.y=r; scene.add(b); b.userData.nocol=true; const sh=new T.Shape(); sh.moveTo(-L/2,-1); sh.lineTo(L*.2,-1); sh.quadraticCurveTo(L*.42,-.8,L/2,0); sh.quadraticCurveTo(L*.42,.8,L*.2,1); sh.lineTo(-L/2,1); sh.closePath(); const q=new T.ExtrudeGeometry(sh,{depth:.8,bevelEnabled:false}); q.rotateX(-Math.PI/2); mesh(q,mBt,0,0,0,b); box(L*.34,1.0,1.4,mBt,-.2,1.3,0,b); box(L*.3,.45,1.46,mGlassD,-.1,1.45,0,b); box(L*.8,.12,2.05,mBlue,-L*.08,.62,0,b); } }
/* 건져 올린 트러스 조각 */
{ const L=[], n=5; for(const s of[-1.6,1.6]) for(let k=0;k<n;k++){ const a=k*3.1,b=a+3.1; L.push([[a,.5,s],[b,.5,s],.38,.42],[[a,3.2,s],[b,3.2,s],.38,.42],[[a,.5,s],[a,3.2,s],.24,.28],k%2?[[a,.5,s],[b,3.2,s],.24,.28]:[[a,3.2,s],[b,.5,s],.24,.28]); if(s<0) L.push([[a,3.2,-1.6],[a,3.2,1.6],.22,.3],[[a,.5,-1.6],[a,.5,1.6],.2,.24]); } for(const s of[-1.6,1.6]) L.push([[15.5,.5,s],[15.5,2.1,s],.24,.28]); const m=truss(L,mGreenP); m.position.set(3,.12,8.4); m.rotation.y=.06; for(let x=3;x<=19;x+=1.4) for(const s of[-1.6,0,1.6]) col(x,8.4+s-(x-3)*.06,1.05); for(const x of[3.4,9,14.6,18]) box(.4,.42,4.4,mPlk,x,.21,8.2-(x-3)*.05,scene).userData.nocol=true; }
/* 파단면: 수직재 단면(가로가 폭, 세로가 두께) */
const FT=fracTex((o,w,h)=>{ const x=o.x; o.grain([[-.7,-.48],[.7,-.48],[.7,.48],[-.7,.48]],[70,92,82],34,20000,6); o.streak(18,'110,56,26'); const y0=-.12,y1=.40,m=.14; const F=[[-.62,y0],[.62,y0],[.62,y1],[-.62,y1]]; o.grain(F,[150,152,152],60,26000,5);
  const top=[]; for(let u=-.62;u<=.621;u+=.02) top.push([u,m+.10+.045*Math.sin(u*5+1)]); const bot=[]; for(let u=.62;u>=-.621;u-=.02) bot.push([u,m-.10-.05*Math.sin(u*4)]); const B=[...top,...bot]; o.grain(B,[186,189,190],22,16000,3); x.save(); o.poly(B); x.clip(); for(let k=0;k<26;k++){ const d=.035+k*.0042; for(const s of[-1,1]){ x.strokeStyle=rnd()<.5?'rgba(96,102,106,.55)':'rgba(248,250,250,.6)'; x.lineWidth=rr(1,2.2); x.beginPath(); for(let u=-.62;u<=.621;u+=.02){ const y=m+s*(d+.01*Math.sin(u*5+k*.1)); u<-.61?x.moveTo(o.X(u),o.Y(y)):x.lineTo(o.X(u),o.Y(y)); } x.stroke(); } } x.restore();
  const D=[]; for(let u=-.62;u<=.621;u+=.02) D.push([u,m+.030+.006*Math.sin(u*23)]); for(let u=.62;u>=-.621;u-=.02) D.push([u,m-.030-.006*Math.sin(u*19)]); o.grain(D,[34,27,22],20,9000,6); x.save(); o.poly(D); x.clip(); for(let i=0;i<70;i++){ x.strokeStyle=`rgba(${rnd()<.4?'120,66,34':'12,10,8'},.7)`; x.lineWidth=rr(1,3); const y=o.Y(m+rr(-.03,.03)); const a=rr(0,w); x.beginPath(); x.moveTo(a,y); x.lineTo(a+rr(40,200),y+rr(-2,2)); x.stroke(); } x.restore();
  o.rays(0,m,.0,.01,1,0,1,'#000'); for(let i=0;i<260;i++){ const u=rr(-.6,.6), s=rnd()<.5?1:-1, a=s>0?rr(m+.16,y1-.04):rr(y0+.02,m-.16); x.strokeStyle=`rgba(${rnd()<.5?'58,60,62':'222,224,224'},.45)`; x.lineWidth=rr(1.4,3.4); x.beginPath(); x.moveTo(o.X(u),o.Y(a)); x.lineTo(o.X(u+rr(-.03,.03)),o.Y(a+s*.05)); x.stroke(); } x.strokeStyle='rgba(16,18,18,.9)'; x.lineWidth=5; o.poly(F); x.stroke(); });
easel(7.0,-9.0,FT,mGreenP,mYel);
tentR(16.6,-13.6,-.1); { const g=table(16.6,-13.4,-.1,2.0); box(.7,.5,.12,mIron,-.4,1.16,0,g); mesh(new T.PlaneGeometry(.6,.4),mSkyL,-.4,1.18,-.07,g).rotation.y=Math.PI; papers(g,2,1); }
{ const g=table(23.4,1.6,-Math.PI/2,2.2); box(.5,.05,.3,mGreenP,-.4,.92,0,g); box(.5,.09,.3,mGreenP,.12,.94,0,g); const p=box(2.2,1.6,.04,mCanvas,0,1.5,.8,g); p.userData.nocol=true; const t=cyl(.03,.03,.4,mBrass,.7,.96,.1,g,10); t.rotation.z=1.4; for(const s of[-.2,.2]) cyl(.13,.13,1.3,s<0?mRedP:mPipe,1.5,.65,s*1.6,g,18); }
tester(24,-7,-Math.PI/2);
{ const g=table(13.4,-26,0,2.0); papers(g,3,1.5); board(13.4,-24,Math.PI,2.8,1.5,sign('#f1efe6','#1c2430',[['통행 차량 조사',84,.36],['설계 하중 32.4 t',70,.72]])); } car('truck',21,-29,.35,0x2f5a7a,{L:7}); car('car',-7,-31,1.2,0xc8ccce,{}); car('car',25,-19,1.9,0x2a3038,{}); car('car',-24,-26,.4,0x7a2a24,{}); car('car',-27.5,-21,.5,0x9aa0a4,{});
toolboxAt(10.4,-19.6,Math.PI); chestAt(-6.4,-16,-Math.PI/2); board(-1.6,-26.8,Math.PI,3.6,1.3,sign('#f1efe6','#1c2430',[['원인 규명 회의',96,.46],['성수대교 붕괴 사고 감정단',48,.78]]),{y:2}); { const g=table(-1.6,-29.6,0,3); papers(g,4,2.4); }
/* 강가에 놓인 흰 국화 */
{ const g=table(27.4,12.6,0,2.2); const n=70, im=new T.InstancedMesh(new T.SphereGeometry(.06,8,6),mPaper,n), st=new T.InstancedMesh(new T.CylinderGeometry(.008,.008,.34,5),mTreeG,n), d=new T.Object3D(); for(let i=0;i<n;i++){ const x=rr(-1,1), z=rr(-.35,.35); d.position.set(x,.99,z); d.rotation.set(rr(-.4,.4),0,rr(-.4,.4)); d.scale.setScalar(1); d.updateMatrix(); st.setMatrixAt(i,d.matrix); d.position.set(x,1.12+rr(0,.06),z); d.scale.set(1,.6,1); d.updateMatrix(); im.setMatrixAt(i,d.matrix); } g.add(st,im); im.castShadow=true; box(2.3,.8,.04,mPaper,0,.46,-.46,g); col(27.4,12.6,.9); }
tape([[-20,-2],[-8,-2.2],[-8,10],[-8,14]]); lampPost(28,-2); lampPost(-3,13.4); lampPost(18,14); for(let i=0;i<7;i++){ cyl(.03,.17,.62,mRedP,-19+i*2,.31,-3.4,scene,12); }
function worldTick(dt,t){}
function splashRespawn(){ player.pos.set(5,0,-38); player.vy=0; }
/*==PEOPLE==*/
N(['vest',null],3.4,-31.8,2.9); N(['shirt',null],15,-24.6,-2.7); N(['shirt',null],18.4,-12.6,-2.6); N(['weld',null],24.8,.6,-1.7); N(['com',null],-.2,-28.2,-2.8); N(['vest',null],-5.6,-7.4,2.2); N(['com#2a2d33',null],25.6,11.4,2.4);
const WB=['번호를 붙여 놔. 하나도 빠뜨리지 말고.','수직재는 모두 따로 모아.','잠수사가 한 조각 더 찾았답니다.','비가 와도 계속합시다.'];
N(['vest',null],2,4,0,[[0,4.4],[20,4],[10,3.6]],WB,1.1); N(['shirt',null],6,-4,0,[[6,-4],[-5,-4],[17,-5]],WB,1.1); N(['shirt',null],10,-34,0,[[9,-34],[20,-23],[3,-21]],WB,1.3); N(['com',null],-4,-37,0,[[-6,-37],[8,-29],[-4,-20]],['회의가 곧 시작됩니다.','기자들은 저쪽 줄 밖으로 안내해 주세요.'],1.3);
const OBJS=[
 {id:'brief',t:'구조대원',who:'구조대원',verb:'이야기하기',pos:[4.2,-33.2],show:()=>true,done:()=>has('brief'),act(){ say([['구조대원','7시 38분입니다. 출근 시간이라 차가 많았습니다. 가운데 상판이 통째로, 거의 수평으로 떨어졌습니다.',240],Isay('기울거나 처지는 모습은 없었습니까?'),['구조대원','본 사람들 말로는 한순간이었답니다. 저희가 도착했을 때는 이미… 비가 내리고 있었습니다. 꼭 원인을 밝혀 주십시오.',240]],()=>give('brief')); }},
 {id:'load',t:'교통 조사원',who:'교통 조사원의 탁자',verb:'기록 보기',pos:[13.4,-27.6],show:()=>true,done:()=>has('load'),act(){ loadGame(); }},
 {id:'tool',t:'감정단 공구함',who:'감정단 공구함',verb:'자물쇠 풀기',pos:[10.4,-21.1],show:()=>true,done:()=>flags.toolbox,act(){ digitLock('감정단 공구함','두 자리 숫자 자물쇠다. "떨어진 상판의 길이(m)" 쪽지가 붙어 있다.',2,'48',()=>{ flags.toolbox=true; openToolbox(); setTimeout(()=>{ toolLid.userData.torch.visible=false; give('loupe'); },700); }); }},
 {id:'gerber',t:'건져 올린 트러스',who:'강에서 건진 트러스',verb:'살펴보기',pos:[10,5.0],show:()=>true,done:()=>has('gerber'),act(){ gerberGame(); }},
 {id:'frac',t:'끊어진 수직재',who:'끊어진 수직재 용접부',verb:'들여다보기',pos:[7.0,-10.7],show:()=>true,done:()=>has('origin'),act(){ if(!has('loupe')&&!flags.origin) return say([Isay('수직재가 용접선을 따라 끊어졌다. 단면 가운데에 검은 띠가 보이지만, 확대경이 있어야 녹인지 처음부터 붙지 않은 곳인지 알 수 있겠다.')]); flags.pin=true; startInspect(); }},
 {id:'met',t:'비파괴 검사원',who:'비파괴 검사원의 천막',verb:'필름 받기',pos:[15.6,-15.2],show:()=>true,done:()=>has('line'),act(){ if(has('line')) return say([['비파괴 검사원','찍은 것마다 같은 줄이 나옵니다. 마음이 무겁습니다.',290]]); if(has('film')) return say([['비파괴 검사원','필름은 드렸습니다. 수첩에서 확대경과 함께 살펴보세요.',290]]); if(!has('origin')) return say([['비파괴 검사원','끊어진 곳부터 보시고 오세요. 어디를 찍어야 할지 정해야 하니까요.',290]]); say([['비파괴 검사원','가운데가 붙지 않았다고요. 그럼 아직 끊어지지 않은 수직재도 찍어 봐야겠군요. 속이 비었다면 필름에 검게 나옵니다.',290]],()=>give('film')); }},
 {id:'weld',t:'용접 기술자',who:'용접 기술자의 작업대',verb:'비교하기',pos:[21.9,2.4],show:()=>true,done:()=>has('weld'),act(){ weldGame(); }},
 {id:'life',t:'피로 시험기',who:'피로 시험기',verb:'계산하기',pos:[22.4,-7],show:()=>true,done:()=>has('life'),act(){ lifeGame(); }},
 {id:'warn',t:'순찰 직원',who:'다리 순찰 직원',verb:'이야기하기',pos:[-4.4,-8.8],show:()=>true,done:()=>has('warn'),act(){ say([['순찰 직원','전날 밤 9시 반쯤이었어요. 상판 이음매가 벌어져서 철판을 덮으라는 연락을 받았습니다. 비가 와서 임시로 덮어만 두었습니다.',420],Isay('통행은 막지 않았습니까?'),['순찰 직원','출근 시간에 막으면 난리가 난다고… 새벽 6시쯤에도 이상하다는 신고가 있었대요. 그때 막았더라면.',420]],()=>give('warn')); }},
 {id:'cab',t:'관리 사무소 보관함',who:'관리 사무소 보관함',verb:'자물쇠 풀기',pos:[-5.0,-16],show:()=>true,done:()=>has('insp'),act(){ if(flags.chest) return inspGame(); digitLock('관리 사무소 보관함','네 자리 숫자 자물쇠다. "준공 연도" 쪽지가 붙어 있다. 사고 때 다리는 열다섯 살이었다.',4,'1979',()=>{ flags.chest=true; chestOpenT=0; chestLid.userData.lock.visible=false; setTimeout(()=>inspGame(),700); }); }},
 {id:'res',t:'꽃을 놓는 시민',who:'강가에 꽃을 놓는 시민',verb:'곁에 서기',pos:[25.4,9.8],show:()=>true,done:()=>flags.memorial,act(){ say([['시민','옆집 아이가 그 버스를 탔어요. 학교에 늦겠다고 뛰어나갔는데.',250],Isay('…'),['시민','왜 그랬는지 꼭 알아내 주세요. 그래야 이 꽃이 부끄럽지 않지요.',250]],()=>{ flags.memorial=true; hud(); }); }},
 {id:'final',t:'원인 규명 회의',who:'감정단 위원장',verb:'보고 시작하기',pos:[-1.6,-31.6],show:()=>true,done:()=>finished,act(){ if(finished) return verdict(); if(!has('origin')||!has('weld')||!has('life')) return say([['감정단 위원장','아직 이릅니다. 끊어진 곳과 용접 상태, 수명 계산까지 있어야 회의를 열 수 있습니다.',220]]); startHearing(); }}
];
/*==SHOTS==*/
const SHOTS=[
 {d:6.5,p0:[14,8,4],p1:[8,7,10],l0:[-14,8,44],l1:[-14,7,48],s:'1994년 10월, 서울 한강. 성수대교의 가운데가 비어 있다.'},
 {d:6,p0:[2,2.4,13],p1:[-3,2.2,13.6],l0:[-13,1.5,44],l1:[-13,1.5,46],s:'21일 오전 7시 38분, 상판 48 m가 강으로 떨어졌다. 32명이 숨지고 17명이 다쳤다.'},
 {d:6,p0:[24,3.2,1],p1:[20,2.8,1.6],l0:[11,1.6,8],l1:[10,1.6,8],s:'강에서 건진 트러스가 둔치로 옮겨졌다. 개통한 지 15년 된 다리였다.'},
 {d:5.5,p0:[7.6,2.5,-41],p1:[5.8,2.2,-39.6],l0:[3,1.4,-32],l1:[3,1.4,-32],s:'제한 시간은 30분. 무엇이 먼저 끊어졌는지 밝혀라.'}];
/*==OBS==*/
const OBS=[['붙지 않은 검은 띠','판 두께 가운데를 길게 가로지르는 검은 띠. 표면에 녹과 검은 때가 있고, 녹았던 흔적이 없다. 용접할 때부터 붙지 않은 곳이다.',[-.30,.14]],
 ['매끈한 물결 무늬','검은 띠에서 위아래로 매끈한 면이 이어지고, 가는 물결이 나란하다. 차가 지날 때마다 조금씩 자란 피로 균열이다.',[.10,.215]],
 ['거칠게 찢어진 가장자리','바깥쪽만 거칠다. 남은 살이 이만큼으로 줄었을 때 한꺼번에 찢어졌다.',[.42,.34]]];
const PICK=[['가',[-.54,.35]],['나',[.54,.30]],['다',[-.44,-.06]],['라',[.0,.14]]], PICK_OK=3;
