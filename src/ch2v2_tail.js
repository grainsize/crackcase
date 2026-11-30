/* ===== 자물쇠: 순서 ===== */
const PLATES=[['D-62','갑판 D-62','#c0392b'],['S-58','옆판 S-58','#d68910'],['K-60','바닥판 K-60','#2e86c1']];
function plateSVG(i){ const c=PLATES[i][2]; return `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#3a4148"/><path d="M8 18h48v28H8z" fill="#7c8790" stroke="#1d2328"/><path d="M8 18h48v6H8z" fill="${c}" opacity=".85"/><text x="32" y="40" fill="#f1ece2" font-size="11" text-anchor="middle" font-family="sans-serif">${PLATES[i][0]}</text></svg>`; }
function seqLock(onOpen){
  const order=[2,0,1]; let pick=[];
  openModal(`<div class="eb">증거 서류함 자물쇠</div><h2>강판 세 장의 순서</h2><p>뚜껑에 "가장 먼저 깨질 판부터 누르시오."라는 위원회 쪽지가 붙어 있다.</p><div class="tiles" id="tiles">${order.map(i=>`<button type="button" class="tile" data-k="${i}">${plateSVG(i)}<span>${PLATES[i][1]}</span></button>`).join('')}</div><p id="lockmsg" class="src" role="status">누른 순서: 없음</p><div class="row"><button class="ghost" id="tReset" type="button">다시 누르기</button><button class="ghost" data-close type="button">물러나기</button></div>`,'lock');
  const upd=()=>{ $('lockmsg').textContent='누른 순서: '+(pick.length?pick.map(k=>PLATES[k][1]).join(' → '):'없음'); document.querySelectorAll('.tile').forEach(b=>b.classList.toggle('on',pick.includes(+b.dataset.k))); };
  $('tiles').onclick=e=>{ const b=e.target.closest('.tile'); if(!b||pick.includes(+b.dataset.k)) return; pick.push(+b.dataset.k); blip(600+pick.length*110,.06,'square',.06); upd();
    if(pick.length===3){ if(pick.join()==='0,1,2'){ blip(780,.3); closeModal(); onOpen(); } else { penalty(20); pick=[]; setTimeout(()=>{ if($('lockmsg')){ upd(); $('lockmsg').textContent='딸깍, 걸린다. 순서가 틀렸다. (20초 줄어듦)'; } },10); } } };
  $('tReset').onclick=()=>{ pick=[]; upd(); }; }

/* ===== 기온 기록 ===== */
function weatherLog(){ flags.weather=true; hud();
  openModal(`<div class="eb">항만 관리소</div><h2>1943년 1월 16일 기상 기록</h2><table class="tt"><tr><th>시각</th><th>기온</th><th>강물</th><th>바람</th></tr><tr><td>15시</td><td>+2 ℃</td><td>4 ℃</td><td>약함</td></tr><tr><td>19시</td><td>−1 ℃</td><td>4 ℃</td><td>약함</td></tr><tr class="hl"><td>23시</td><td>−3 ℃</td><td>4 ℃</td><td>약함</td></tr></table><p class="src">갑판은 찬 공기에, 물에 잠긴 선체는 4 ℃ 물에 닿아 있었다.</p><div class="row"><button data-close type="button">닫기</button></div>`,'paper'); }

/* ===== 셰브런 지도 ===== */
const FRAMES=[50,52,54,56,58,60,62,64,66,68,70,72], ROWS=['갑판 좌','갑판 중','갑판 우'];
const CHEV=[[2,1,0],[3,0,0],[4,2,0],[9,1,180],[10,0,180],[11,2,180],[5,1,0]];
function chevronMap(){
  if(has('map')) return say([['조사관','균열 지도는 이미 그렸다.',420]]);
  const cw=44, X=i=>30+i*cw, Y=j=>40+j*46;
  let p=`<svg viewBox="0 0 600 200" class="chart" style="width:100%;max-width:600px" aria-label="갑판 도면"><rect x="30" y="40" width="${cw*12}" height="138" fill="#e9e1cb" stroke="${ink}"/>`;
  FRAMES.forEach((f,i)=>{ p+=`<text x="${X(i)+cw/2}" y="32" font-size="10" text-anchor="middle">${f}</text>`; if(i) p+=`<path d="M${X(i)} 40v138" stroke="${ink}" opacity=".2"/>`; });
  for(let j=1;j<3;j++) p+=`<path d="M30 ${Y(j)}h${cw*12}" stroke="${ink}" opacity=".2"/>`;
  p+=`<rect x="${X(6)+4}" y="${Y(0)+52}" width="${cw*2-8}" height="34" fill="none" stroke="${ink}" stroke-dasharray="3 2"/><text x="${X(7)}" y="${Y(2)+40}" font-size="9" text-anchor="middle">3번 화물창 입구</text>`;
  CHEV.forEach(([i,j,r])=>{ const cx=X(i)+cw/2, cy=Y(j)+23; p+=`<g transform="translate(${cx} ${cy}) rotate(${r})" stroke="#8a2418" stroke-width="2" fill="none"><path d="M-10 -8 L-2 0 L-10 8M-2 -8 L6 0 L-2 8"/></g>`; });
  p+=`<g id="cells">`; FRAMES.forEach((f,i)=>{ for(let j=0;j<3;j++) p+=`<rect data-f="${f}" data-j="${j}" x="${X(i)}" y="${Y(j)}" width="${cw}" height="46" fill="transparent" style="cursor:pointer"/>`; }); p+=`</g></svg>`;
  openModal(`<div class="eb">갑판 위 · 균열 조각</div><h2>셰브런으로 시작점 찾기</h2><p>갈라진 갑판 조각마다 V자 무늬가 있다. 벽개 균열이 달릴 때 생기는 이 무늬의 꼭짓점은 균열이 <b>온 쪽</b>을 가리킨다. 조각들이 놓였던 자리를 도면에 옮겼다. 균열이 시작한 칸을 누르세요.</p>${p}<p id="lockmsg" class="src" role="status">틀리면 15초가 줄어듭니다. 숫자는 늑골 번호입니다.</p><div class="row"><button class="ghost" data-close type="button">물러나기</button></div>`,'paper wide');
  $('cells').onclick=e=>{ const r=e.target.closest('rect'); if(!r) return; const f=+r.dataset.f;
    if(f===62||f===64){ r.setAttribute('fill','rgba(138,36,24,.3)'); blip(780,.3); setTimeout(()=>{ closeModal(); give('map'); },500); }
    else penalty(15,`${f}번 늑골은 아니다. V의 꼭짓점이 향하는 쪽으로 거슬러 가 보자. (15초 줄어듦)`); }; }

/* ===== 충격 시험 (여러 온도) ===== */
const CPV={0:[5,55,48,16],1:[5,65,25,15],2:[6,80,-2,14]};
const cpE=(k,T)=>{ const [l,u,t0,c]=CPV[k]; const n=[0,.6,-.8,1.1,-.4,.7,-1,.3,.9][((T+20)/10)|0]||0; return Math.max(2,l+(u-l)/2*(1+Math.tanh((T-t0)/c))+n); };
const CPT=[-20,-10,0,10,20,30,40,50,60];
function charpyGame(){
  if(has('charpy')) return say([['조사관','천이 곡선은 이미 그렸다.',420]]);
  flags.cp=flags.cp||{}; let plate=0, T=20;
  const X=t=>40+(t+20)*3.4, Y=e=>200-e*2.1;
  const chart=()=>{ let p=`<svg viewBox="0 0 330 220" class="chart" aria-label="충격 흡수 에너지와 온도"><path d="M40 20V200H320" stroke="${ink}" fill="none"/>`;
    CPT.forEach(t=>p+=`<text x="${X(t)}" y="214" font-size="9" text-anchor="middle">${t}</text>`); [0,20,40,60,80].forEach(e=>p+=`<text x="34" y="${Y(e)+3}" font-size="9" text-anchor="end">${e}</text>`);
    p+=`<path d="M40 ${Y(20)}H320" stroke="#8a2418" stroke-dasharray="4 3" opacity=".7"/><text x="318" y="${Y(20)-4}" font-size="9" text-anchor="end" fill="#8a2418">20 J (15 ft·lb)</text><path d="M${X(-3)} 20V200" stroke="#2e86c1" stroke-dasharray="2 3"/><text x="${X(-3)+3}" y="30" font-size="9" fill="#2e86c1">그날 밤 −3 ℃</text>`;
    [0,1,2].forEach(k=>{ const pts=Object.keys(flags.cp).filter(s=>s.startsWith(k+'@')).map(s=>+s.split('@')[1]).sort((a,b)=>a-b);
      if(pts.length>1) p+=`<path d="M${pts.map(t=>X(t)+' '+Y(cpE(k,t))).join(' L')}" stroke="${PLATES[k][2]}" stroke-width="1.6" fill="none"/>`;
      pts.forEach(t=>p+=`<circle cx="${X(t)}" cy="${Y(cpE(k,t))}" r="3.4" fill="${PLATES[k][2]}"/>`); });
    return p+`<text x="180" y="12" font-size="10" text-anchor="middle">흡수 에너지(J) — 시험 온도(℃)</text></svg>`; };
  const draw=()=>{ $('cpPl').innerHTML=PLATES.map((p,i)=>`<button type="button" class="ghost${plate===i?' on':''}" data-p="${i}" style="border-color:${p[2]}">${p[1]}</button>`).join('');
    $('cpT').textContent=(T>0?'+':'')+T+' ℃'; $('cpChart').innerHTML=chart();
    const n=[0,1,2].map(k=>Object.keys(flags.cp).filter(s=>s.startsWith(k+'@')).length); $('cpQ').hidden=!(n.every(x=>x>=3)); };
  openModal(`<div class="eb">시험소 · 진자 충격 시험기</div><h2>세 강판의 충격 천이 곡선</h2><p>각 강판에서 V 홈 시편을 잘라 왔다. 시편을 원하는 온도로 맞춰 진자로 치면 흡수 에너지가 나온다. 판마다 <b>세 번 이상</b> 쳐서 곡선을 그리세요.</p>
   <div class="row" id="cpPl"></div><div class="row" style="align-items:center"><button type="button" class="ghost" id="cpDn">− 10 ℃</button><b id="cpT" style="min-width:70px;text-align:center"></b><button type="button" class="ghost" id="cpUp">+ 10 ℃</button><button type="button" id="cpHit">진자 떨어뜨리기</button></div>
   <div id="cpChart" class="charts"></div><p id="lockmsg" class="src" role="status"></p>
   <fieldset id="cpQ" hidden><legend>각 강판의 20 J 천이온도는?</legend>${PLATES.map((p,i)=>`<label style="display:block;margin:4px 0">${p[1]}: <select id="cpS${i}"><option value="">고르기</option>${['−20 ~ −10','−10 ~ 0','0 ~ 10','10 ~ 20','20 ~ 30','30 ~ 40','40 ~ 50','50 ~ 60'].map((o,j)=>`<option value="${j}">${o} ℃</option>`).join('')}</select></label>`).join('')}
   ${ENG()?`<label style="display:block;margin:8px 0 4px">공학도: 그날 밤(−3 ℃) 균열이 바닥판에서 멈춘 까닭으로 가장 알맞은 것은? <select id="cpE"><option value="">고르기</option><option value="0">바닥판이 더 두꺼워서</option><option value="1">바닥판은 −3 ℃가 천이온도(−12 ℃)보다 높아 흡수 에너지가 약 40 J나 되고, 균열 끝에서 소성 변형하며 에너지를 먹어서</option><option value="2">바닥판에는 바탕 응력이 전혀 없어서</option></select></label>`:''}
   <div class="row"><button type="button" id="cpOk">답 확인</button></div></fieldset><div class="row"><button class="ghost" data-close type="button">물러나기</button></div>`,'paper wide');
  draw();
  $('cpPl').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; plate=+b.dataset.p; draw(); };
  $('cpDn').onclick=()=>{ T=Math.max(-20,T-10); draw(); }; $('cpUp').onclick=()=>{ T=Math.min(60,T+10); draw(); };
  $('cpHit').onclick=()=>{ const E=cpE(plate,T); flags.cp[plate+'@'+T]=1; blip(140,.25,'square',.12); blip(E>20?320:900,.15,'triangle',.08,.18);
    $('lockmsg').textContent=`${PLATES[plate][1]}, ${T} ℃: ${E.toFixed(0)} J. `+(E>35?'시편이 크게 휘며 회색 섬유질 면이 남았다.':E>15?'반쯤 휘고, 가운데는 반짝인다.':'휘지 않고 두 동강, 면이 온통 반짝인다.'); draw(); };
  $('cpOk').onclick=()=>{ const ans=[6,3,0], got=[0,1,2].map(i=>$('cpS'+i).value);
    if(got.some(v=>v==='')) return $('lockmsg').textContent='세 강판 모두 골라 주세요.';
    const bad=got.map((v,i)=>+v!==ans[i]?PLATES[i][1]:null).filter(Boolean);
    if(ENG()&&$('cpE').value!=='1') bad.push('바닥판이 멈춘 까닭');
    if(bad.length) return penalty(20,`다시 보세요: ${bad.join(', ')}. 곡선이 20 J 점선을 지나는 온도를 읽으세요. (20초 줄어듦)`);
    closeModal(); give('charpy'); }; }

/* ===== 강재 성적서와 조직 ===== */
const CERT=[['D-62',.24,.48,.012,.035,.008,'림드강','A',9,5],['S-58',.21,.63,.011,.030,.006,'림드강','B',18,7],['K-60',.17,.82,.010,.028,.005,'세미킬드강(Al)','C',25,8]];
function certDoc(){
  if(has('cert')) return say([['조사관','성적서와 조직 사진은 이미 정리했다.',420]]);
  const rows=CERT.map(c=>`<tr><td>${c[0]}</td><td>${c[1].toFixed(2)}</td><td>${c[2].toFixed(2)}</td><td>${c[3].toFixed(3)}</td><td>${c[4].toFixed(3)}</td><td>${c[5].toFixed(3)}</td><td>${c[6]}</td></tr>`).join('');
  openModal(`<div class="eb">시험소 책상</div><h2>강재 성적서와 부식 조직 사진</h2><p>세 강판 모두 같은 선급 규격(인장 강도 기준)을 통과한 강재다. 성분(질량 %)과 나이탈로 부식한 조직 사진을 비교하세요. 밝은 것이 페라이트, 어두운 줄무늬가 펄라이트다.</p>
   <table class="tt"><tr><th>강판</th><th>C</th><th>Mn</th><th>P</th><th>S</th><th>N</th><th>제강</th></tr>${rows}</table>
   <div class="charts">${CERT.map(c=>`<figure style="margin:0;text-align:center"><img src="img/c2_micro_${c[7]}.jpg" alt="${c[0]} 조직 사진" style="width:180px;border:1px solid #b89b6a"><figcaption class="src">${c[0]} · 붉은 선 0.5 mm</figcaption></figure>`).join('')}</div>
   <fieldset><legend>Mn/C 비가 가장 낮은 강판과 결정립이 가장 굵은 강판은?</legend>${['Mn/C 비 최저','결정립 최대'].map((q,qi)=>`<label style="display:block;margin:4px 0">${q}: <select id="ce${qi}"><option value="">고르기</option>${CERT.map((c,i)=>`<option value="${i}">${c[0]}</option>`).join('')}</select></label>`).join('')}
   ${ENG()?`<label style="display:block;margin:8px 0 4px">공학도: D-62 사진의 붉은 선(0.5 mm)과 만나는 결정립계는 약 몇 개? ASTM 결정립 번호는? <select id="ceG"><option value="">고르기</option><option value="0">약 9개 → G ≈ 5</option><option value="1">약 18개 → G ≈ 7</option><option value="2">약 25개 → G ≈ 8</option></select></label>`:''}
   <label style="display:block;margin:8px 0 4px">그렇다면 천이온도는 어느 쪽이 높을까? <select id="ceT"><option value="">고르기</option><option value="0">Mn/C 낮고 결정립 굵은 판</option><option value="1">Mn/C 높고 결정립 고운 판</option><option value="2">성분과 조직은 상관없다</option></select></label></fieldset>
   <p id="lockmsg" class="src" role="status">틀리면 20초가 줄어듭니다.</p><div class="row"><button type="button" id="ceOk">정리하기</button><button class="ghost" data-close type="button">물러나기</button></div>`,'paper wide');
  $('ceOk').onclick=()=>{ const v=['ce0','ce1','ceT'].map(i=>$(i).value), g=ENG()?$('ceG').value:'0';
    if(v.some(x=>x==='')||g==='') return $('lockmsg').textContent='모두 골라 주세요.';
    if(v[0]!=='0'||v[1]!=='0'||v[2]!=='0'||g!=='0') return penalty(20,'다시 보세요. Mn/C는 Mn ÷ C, 결정립은 붉은 선을 가로지르는 경계가 적을수록 굵습니다. (20초 줄어듦)');
    closeModal(); give('cert'); }; }

/* ===== 인장 시험 ===== */
function tensileTest(){ flags.tensile=true; hud();
  openModal(`<div class="eb">시험소 · 인장 시험기</div><h2>상온 인장 시험</h2><table class="tt"><tr><th>강판</th><th>항복강도</th><th>인장강도</th><th>연신율</th></tr><tr><td>D-62</td><td>245 MPa</td><td>440 MPa</td><td>29 %</td></tr><tr><td>S-58</td><td>240 MPa</td><td>430 MPa</td><td>31 %</td></tr><tr><td>K-60</td><td>250 MPa</td><td>445 MPa</td><td>33 %</td></tr></table><p>세 판 모두 규격을 넘는다. 매끈한 시편을 상온에서 천천히 당기는 이 시험으로는 차이가 거의 드러나지 않는다.</p><p class="src"><span class="tag" style="margin:0 6px 0 0">재구성</span>값은 게임을 위해 만든 것입니다.</p><div class="row"><button data-close type="button">닫기</button></div>`,'paper'); }

/* ===== 균열 끝 계산 ===== */
function kcalcGame(){
  if(has('kcalc')) return say([['조사관','계산은 이미 마쳤다.',420]]);
  if(!has('torch')) return say([['조사관','모서리 용접부가 어둡고 서리로 덮여 결함이 안 보인다. 불빛이 필요하다.',420]]);
  if(!flags.weather) return say([['조사관','그날 밤 온도를 모르면 계산할 수 없다. 항만 관리인에게 기록부터 받자.',420]]);
  const opts=[['선체 자체 무게와 부력 차이로 생긴 바탕 굽힘 응력 (약 68 MPa)',1],['용접이 식으며 남긴 잔류응력 (항복강도 가까이)',1],['찬 갑판과 4 ℃ 물에 잠긴 선체의 온도 차가 만든 열응력',1],['각진 화물창 모서리의 응력집중',1],['파도에 의한 굽힘',0],['화물 무게',0]];
  const ac=T=>{ const u=Math.max(0,Math.min(1,(T-30)/20)), Kc=35+60*u*u*(3-2*u); return 1000/Math.PI*Math.pow(Kc/(1.12*250),2); };
  let ch=`<svg viewBox="0 0 330 210" class="chart" aria-label="임계 균열 길이와 온도"><path d="M40 20V190H320" stroke="${ink}" fill="none"/>`;
  const X=t=>40+(t+10)*4, Y=a=>190-a*3.4; [-10,0,10,20,30,40,50,60].forEach(t=>ch+=`<text x="${X(t)}" y="204" font-size="9" text-anchor="middle">${t}</text>`); [0,10,20,30,40,50].forEach(a=>ch+=`<text x="34" y="${Y(a)+3}" font-size="9" text-anchor="end">${a}</text>`);
  ch+=`<path d="M${[-10,-3,0,10,20,30,35,40,45,50,55,60].map(t=>X(t)+' '+Y(Math.min(50,ac(t)))).join(' L')}" stroke="#8a2418" stroke-width="2" fill="none"/><path d="M40 ${Y(10)}H320" stroke="#2e86c1" stroke-dasharray="4 3"/><text x="316" y="${Y(10)-4}" font-size="9" fill="#2e86c1" text-anchor="end">용접 결함 10 mm</text><text x="180" y="13" font-size="10" text-anchor="middle">D-62 강판의 임계 균열 길이(mm) — 온도(℃)</text></svg>`;
  openModal(`<div class="eb">갑판 · 3번 화물창 모서리</div><h2>짐도 파도도 없는데 왜 달렸나</h2><p>손전등으로 비추자 모서리 용접 끝에 길이 약 <b>10 mm</b>의 균열 같은 결함(용입 불량)이 보인다. 그날 밤 배는 빈 채로 잔잔한 물에 묶여 있었다.</p>
   <fieldset><legend>균열 끝을 당긴 것을 모두 고르세요</legend>${opts.map((o,i)=>`<label style="display:block;margin:3px 0"><input type="checkbox" id="kc${i}"> ${o[0]}</label>`).join('')}</fieldset>
   <div class="charts">${ENG()?'':ch}</div>
   ${ENG()?`<p class="hand">결함 주변 국부 응력 σ ≈ 250 MPa, 가장자리 균열 Y = 1.12. D-62의 파괴인성 K_c: −3 ℃에서 약 35 MPa√m, 천이온도를 넘긴 +50 ℃에서 약 95 MPa√m. 임계 균열 길이 a_c = (1/π)(K_c/(Yσ))².</p>`:''}
   <label style="display:block;margin:8px 0">−3 ℃에서 임계 균열 길이는? <select id="kcA"><option value="">고르기</option><option value="0">약 5 mm</option><option value="1">약 18 mm</option><option value="2">약 41 mm</option></select></label>
   ${ENG()?`<label style="display:block;margin:4px 0">+50 ℃였다면? <select id="kcB"><option value="">고르기</option><option value="0">약 5 mm</option><option value="1">약 18 mm</option><option value="2">약 37 mm</option></select></label>`:''}
   <p id="lockmsg" class="src" role="status">※ 응력 확대 계수 K와 임계 균열 길이는 1950년대 어윈 이후의 개념입니다. 1943년 조사단은 이 계산을 할 수 없었습니다. 값은 단순화했습니다.</p><div class="row"><button type="button" id="kcOk">계산 확인</button><button class="ghost" data-close type="button">물러나기</button></div>`,'paper wide');
  $('kcOk').onclick=()=>{ const sel=opts.map((o,i)=>$('kc'+i).checked?1:0), okSel=sel.every((v,i)=>v===opts[i][1]);
    const a=$('kcA').value, b=ENG()?$('kcB').value:'2'; if(a===''||b==='') return $('lockmsg').textContent='모두 골라 주세요.';
    if(!okSel) return penalty(20,'다시 보세요. 그날 배는 비어 있었고 물은 잔잔했습니다. 그래도 남아 있던 힘은? (20초 줄어듦)');
    if(a!=='0'||b!=='2') return penalty(20,'다시 계산해 보세요. (20초 줄어듦)');
    closeModal(); give('kcalc'); }; }

/* ===== 균열 정지 모형 ===== */
function arrestGame(){
  if(has('design')) return say([['늙은 리벳공','검토서는 이미 가져갔잖나.',220]]);
  if(!has('charpy')) return say([['늙은 리벳공','모형을 보여 주기 전에, 강판이 추위에 어떻게 변하는지부터 알아 오게. 시험소 충격 시험기 말이야.',220]]);
  const sv=mode=>`<svg viewBox="0 0 220 150" width="210" aria-hidden="true"><path d="M20 20h180v110H20z" fill="#7c8790" stroke="#1d2328"/>${mode?[60,100,140,180].map(x=>`<path d="M${x} 20v110" stroke="#1d2328" stroke-width="2"/>${[30,50,70,90,110].map(y=>`<circle cx="${x}" cy="${y}" r="2" fill="#1d2328"/>`).join('')}`).join(''):''}<path id="crk${mode}" d="M110 20 L106 45 L114 70 L108 95 L112 128" stroke="#e04a3a" stroke-width="3" fill="none" stroke-dasharray="140" stroke-dashoffset="140"/><text x="110" y="145" font-size="10" text-anchor="middle" fill="#f1ece2">${mode?'리벳 이음 선체':'용접 선체'}</text></svg>`;
  const opts=[['화물창 입구 모서리를 둥글게 깎는다',1],['갑판과 옆판에 리벳으로 띠(크랙 어레스터)를 덧대 균열을 끊는다',1],['강재는 낮은 온도에서 충격 시험을 해 천이온도가 낮은 것을 쓴다(Mn/C↑, 결정립 미세화)',1],['인장 강도가 더 높은 강재로 바꾼다',0],['용접 비드를 더 두껍게 쌓는다',0],['겨울에는 배를 띄우지 않는다',0]];
  openModal(`<div class="eb">늙은 리벳공의 모형</div><h2>균열은 어디서 멈추나</h2><p>"같은 강판이라도 리벳 이음은 판과 판 사이에서 균열이 끊기지. 용접한 배는 한 장짜리라 멈출 곳이 없어." 모형에 균열을 보내 보세요.</p><div class="match">${sv(0)}${sv(1)}</div><div class="row" style="justify-content:center"><button type="button" class="ghost" id="arGo">균열 보내기</button></div>
   <fieldset><legend>대책으로 알맞은 것을 모두 고르세요</legend>${opts.map((o,i)=>`<label style="display:block;margin:3px 0"><input type="checkbox" id="ar${i}"> ${o[0]}</label>`).join('')}</fieldset>
   <p id="lockmsg" class="src" role="status"></p><div class="row"><button type="button" id="arOk">대책 정하기</button><button class="ghost" data-close type="button">물러나기</button></div>`,'paper wide');
  $('arGo').onclick=()=>{ const a=$('crk0'), b=$('crk1'); a.style.transition='stroke-dashoffset 1.4s linear'; a.style.strokeDashoffset='0'; b.style.transition='stroke-dashoffset .5s linear'; b.style.strokeDashoffset='118'; blip(200,1.2,'sawtooth',.04);
    $('lockmsg').textContent='용접 선체는 끝까지 갈라지고, 리벳 선체는 첫 이음매에서 멈췄다. 이 배도 질긴 바닥판(K-60) 앞에서 겨우 멈췄다.'; };
  $('arOk').onclick=()=>{ const ok=opts.every((o,i)=>($('ar'+i).checked?1:0)===o[1]);
    if(!ok) return penalty(20,'다시 고르세요. 강도를 올리거나 용접을 두껍게 해도 천이온도와 균열 정지는 해결되지 않습니다. (20초 줄어듦)');
    closeModal(); give('design'); }; }

function verdict(){
  const tl=Math.max(0,timeLeft), score=Math.max(10,Math.min(100,Math.round(60+40*tl/TIME_LIMIT)-miss*3-hints*4+(ENG()?5:0)));
  try{ const k='mt-score-2'; if(score>(+localStorage.getItem(k)||0)) localStorage.setItem(k,score); localStorage.setItem('mt-done-2','1'); }catch(e){}
  openModal(`<div class="eb">${score>=90?'수석 조사관':score>=70?'조사관':'수습 조사관'} · ${ENG()?'공학도':'일반'}</div><div class="score">${score}<span style="font-size:1rem;opacity:.7"> / 100점</span></div>
    <p>걸린 시간 ${fmt(TIME_LIMIT-tl)}${timeLeft<=0?' (제한 시간 초과)':''} · 실수 ${miss}번 · 힌트 ${hints}번</p>
    <div class="fb"><b>원인 · 연성-취성 천이</b><br>체심입방 구조의 페라이트 강은 온도가 내려가면 어느 온도 아래에서 벽개 파괴로 바뀌어 에너지를 거의 먹지 않고 깨집니다. 균열이 시작한 갑판 강판의 천이온도는 그날 밤 기온보다 40 ℃ 넘게 높았습니다.</div>
    <div class="fb"><b>재료 · 성분과 결정립</b><br>탄소가 많고 망간이 적은(Mn/C 낮은) 림드강, 굵은 페라이트 결정립은 천이온도를 끌어올립니다. 같은 인장 규격을 통과한 판들이라도 충격 인성은 크게 달랐습니다.</div>
    <div class="fb"><b>하중 · 짐 없이도 충분했던 힘</b><br>선체 바탕 응력, 용접 잔류응력, 온도 차 열응력, 각진 모서리의 응력집중이 겹친 곳에 10 mm 용접 결함이 있었습니다. 추운 밤 그 강판의 임계 균열 길이는 그보다 작았습니다.</div>
    <div class="fb"><b>구조 · 멈출 곳이 없던 선체</b><br>용접 선체는 한 장짜리라 균열이 판 경계에서 끊기지 않습니다. 둥근 모서리, 크랙 어레스터, 저온 충격 시험 규격이 그 뒤의 해답이 되었습니다.</div>
    <h3 style="margin-top:16px">실제로는 어떻게 되었나</h3><p>이 사건의 배는 실제 기록을 바탕으로 꾸민 가상의 리버티선입니다. 실제로 부두에서 처음 두 동강 난 큰 사고는 1943년 1월 16일 밤, 포틀랜드 스완섬 부두의 T2 유조선 스케넥터디호였습니다. 기온 약 −3 ℃, 물 약 4 ℃, 바다는 잔잔했고, 갑판부터 갈라져 바닥판 하나로 꺾인 채 버텼습니다. 같은 해 11월 24일에는 포틀랜드에서 지은 리버티선 존 P. 게인스호가 알래스카 앞바다에서 두 동강 나 가라앉아 10명이 숨졌습니다.</p><p>전시 비상 계획으로 지은 용접 상선 4,694척 가운데 970척이 균열 사고를 겪었습니다(1946년 조사위원회 최종 보고). 리버티선의 균열은 각진 화물창 모서리에서 시작한 경우가 많았습니다. 미국 국립표준국(NBS)의 Williams 연구진은 파손 선박에서 떼어 낸 강판을 샤르피 시험해, 균열이 시작한 판은 15 ft·lb 천이온도가 높고 균열이 멈춘 판은 낮다는 것을 밝혔고, 영국의 콘스턴스 티퍼는 강재가 낮은 온도에서 취성으로 바뀐다는 것을 보였습니다. 이것이 오늘날 선박용 강재의 저온 충격 시험 규격으로 이어졌습니다.</p>
    <p class="src"><span class="tag" style="margin:0 6px 0 0">재구성</span>늑골 번호, 강판 번호, 성분·조직·시험값, 결함 크기와 계산값, 대사는 게임을 위해 만든 것입니다. 배와 늑골 번호, 강판 번호도 꾸민 것입니다. 자료: <a href="https://en.wikipedia.org/wiki/SS_Schenectady">Wikipedia, SS Schenectady</a> · <a href="https://en.wikipedia.org/wiki/SS_John_P._Gaines">Wikipedia, SS John P. Gaines</a> · <a href="https://www.twi-global.com/media-and-events/insights/schenectady-t2-tanker">TWI, Schenectady T2 tanker</a> · Williams, M. L. (1954), Analysis of brittle behavior in ship plates, ASTM STP 158</p>
    <div class="row"><a class="btnlink" href="ch3.html">다음 사건</a><a class="btnlink ghost" href="index.html">사건 목록</a><button id="again" type="button" class="ghost">처음부터 다시</button></div>`,'paper');
  $('again').onclick=()=>location.reload(); }
