/* ================= 상호작용 대상 ================= */
const OBJS=[
 {id:'witness', t:'다친 승객', who:'다친 승객', verb:'이야기하기', pos:[7.2,-13.6], show:()=>true, done:()=>flags.witness,
  act(){ say([['조사관','어제 그 열차에 타셨지요?',420],['다친 승객','앞에서 세 번째 객차였소. 앞 기관차가 갑자기 앞으로 주저앉았지. 충돌 같은 건 없었소.',300],
    ['다친 승객','기관차 두 대가 끄는 축제 열차였소. 해 지기 두 시간쯤 전에 떠났지. 번호는… 기억이 안 나는구려.',300],
    ['다친 승객','역장이 부러진 차축을 창고에 넣고, 창고 열쇠는 역무실 금고에 넣었다더군. 역무실도 잠가 버렸고.',300],
    ['다친 승객','창고 안은 창문도 없어 캄캄할 거요. 불 붙일 건 기관사 공구함에 있겠지. 기관사들은 공구함 번호를 늘 출발 시각으로 맞춰 둔다오.',300]],
    ()=>{ flags.witness=true; hud(); sub('기관차 두 대, 해 지기 두 시간 전. 운행표와 해 지는 시각을 맞춰 보자.','조사관'); }); }},
 {id:'board', t:'운행표', who:'출발 지점 게시판', verb:'읽기', pos:[4.2,-34.8], show:()=>true, done:()=>flags.board&&flags.office, act(){ timetable(); }},
 {id:'alm', t:'달력', who:'역무실 벽의 달력', verb:'읽기', pos:[OFX-3.8,OFZ-1.7], show:()=>true, done:()=>flags.alm&&flags.office, act(){ almanac(); }},
 {id:'odoor', t:'역무실 문', who:'역무실 문', verb:'자물쇠 풀기', pos:[OFX-3.8,OFZ+0.1], show:()=>!flags.office, done:()=>flags.office,
  act(){ digitLock('역무실 문','세 자리 숫자 자물쇠. 문에 역장의 쪽지가 끼워져 있다. "사고 열차 번호로 맞춰 두었음."',3,'527',()=>{ flags.office=true; openOffice(); hud(); sub('문이 열렸다. 책상, 금고, 벽의 종이들.','조사관'); }); }},
 {id:'olamp', t:'벽걸이 램프', who:'역무실 벽걸이 램프', verb:'떼어 내기', pos:[OFX-1.7,OFZ+1.4], show:()=>flags.office, done:()=>flags.gotLamp,
  act(){ flags.gotLamp=true; officeLamp.visible=false; give('lamp'); }},
 {id:'desk', t:'운행 장부', who:'역장 책상', verb:'읽기', pos:[OFX+1.2,OFZ+0.9], show:()=>flags.office, done:()=>flags.readLedger&&flags.safe, act(){ ledgerDoc(); }},
 {id:'conv', get t(){ return ENG()?'역장 메모':'환산표'; }, who:'역무실 벽', verb:'읽기', pos:[OFX-1.2,OFZ-1.6], show:()=>flags.office, done:()=>flags.safe, act(){ convTable(); }},
 {id:'safe', t:'금고', who:'역장 금고', verb:'자물쇠 풀기', pos:[OFX+1.6,OFZ-1.5], show:()=>flags.office, done:()=>flags.safe,
  act(){ if(flags.safe) return say([['조사관','금고는 비었다.',420]]);
    digitLock('역장 금고','다이얼 위에 쪽지가 붙어 있다. "번호: 사고 열차 선두 기관차의 바퀴가 지금까지 돈 횟수. 만 번 단위, 세 자리."',3,'637',()=>{ flags.safe=true; hud(); setTimeout(()=>give(['key','ledger']),500); }); }},
 {id:'toolbox', t:'공구함', who:'기관차 공구함', verb:'자물쇠 풀기', pos:[3.4,6.9], show:()=>true, done:()=>flags.gotMatch,
  act(){ if(flags.gotMatch) return say([['조사관','이미 비어 있다.',420]]);
    digitLock('기관차 공구함','네 자리 숫자 자물쇠가 채워져 있다. 기관사들은 출발 시각으로 맞춰 둔다고 했다.',4,'1730',()=>{ openToolbox(); setTimeout(()=>{ flags.gotMatch=true; give('matches'); },700); }); }},
 {id:'shed', t:'증거 창고', who:'증거 창고 문', verb:'열기', pos:[-1.9,-6], show:()=>true, done:()=>flags.shed,
  act(){ if(flags.shed) return; if(!has('key')) return say([['조사관','자물쇠가 단단히 채워져 있다. 열쇠는 역무실 금고에 있다고 했다.',420]]);
    take('key'); flags.shed=true; openShed(); hud(); sub(flags.lampLit?'문이 열렸다. 램프 불빛에 차축 조각과 모형이 보인다.':'문이 열렸다. 안은 캄캄해서 아무것도 보이지 않는다.','조사관'); }},
 {id:'engineer', t:'철도 기술자', who:'철도 기술자', verb:'이야기하기', pos:[-6.2,23.4], show:()=>true, done:()=>flags.eng,
  act(){ say([['조사관','차축이 왜 부러졌다고 보십니까?',420],['철도 기술자','뻔한 일이오. 쇠가 오랜 진동에 \'결정화\'돼서 유리처럼 깨진 거요. 단면 한쪽이 반짝이지 않소?',250],['조사관','(이상하다. 쇠는 원래 작은 결정들이 모인 결정질이다. 진동이 쇠를 결정으로 바꿀 수는 없다. 반짝이는 데는 다른 이유가 있을 거다.)',420],
    ['철도 기술자','직접 보고 싶다면 확대경이 있어야 할 거요. 그런데 내 확대경을 어젯밤 불탄 객차 옆에서 떨어뜨렸소. 찾으면 써도 좋소.',250]], ()=>{ flags.eng=true; hud(); }); }},
 {id:'debris', t:'잔해 더미', who:'불탄 객차 옆 잔해 더미', verb:'뒤지기', pos:[-3.3,2.2], show:()=>true, done:()=>has('lens')||flags.origin,
  act(){ if(has('lens')||flags.origin) return say([['조사관','더 나올 것은 없다.',420]]);
    searching={t:0, fin:()=>{ lensGlint.visible=false; give('lens'); }}; paused=true; keys={}; blip(300,.2,'triangle',.06); }},
 {id:'axle', t:'부러진 차축', who:'창고 안 차축 조각', verb:'맞춰 보기', pos:[-6.1,-7.3], show:()=>flags.shed, done:()=>flags.origin,
  act(){ if(!flags.lampLit) return say([['조사관','너무 어두워 손끝도 보이지 않는다. 불을 밝혀야 한다.',420]]);
    if(!flags.matched) return matchGame(()=>{ if(has('lens')) startInspect(); else say([['조사관','파단면은 그을음과 녹으로 흐릿하다. 확대경이 있어야 결이 보이겠다.',420]]); });
    if(!has('lens')&&!flags.origin) return say([['조사관','그을음과 녹이 덮여 결이 흐릿하다. 확대경으로 가까이 들여다봐야겠다.',420]]); startInspect(); }},
 {id:'crank', t:'회전 굽힘 모형', who:'창고 안 모형', verb:'손잡이 돌리기', pos:[-7.2,-5.4], show:()=>flags.shed, done:()=>flags.crank,
  act(){ if(!flags.lampLit) return say([['조사관','어두워서 무엇이 있는지 모르겠다.',420]]); crankGame(); }},
 {id:'lab', t:'모서리 시험 기록', who:'시험소 조수', verb:'기록 보기', pos:[-9.4,-18.5], show:()=>true, done:()=>has('design'), act(){ designGame(); }},
 {id:'growth', t:'균열 성장 기록', who:'시험소 천막의 기록', verb:'읽기', pos:[-8.4,-20.4], show:()=>true, done:()=>has('growth'), act(){ growthGame(); }},
 {id:'clerk', t:'철도 회사 서기', who:'철도 회사 서기', verb:'이야기하기', pos:[9.4,-22.9], show:()=>true, done:()=>flags.clerk,
  act(){ say([['철도 회사 서기','서류함에는 기술자들 의견서가 들어 있습니다. 시험소 부품도 하나 굴러들어 갔고요. 사진 자물쇠라 저도 못 엽니다.',330],['철도 회사 서기','부서짐의 순서를 아는 사람만 연다나요. 차축을 직접 들여다본 사람이라면 알겠지요.',330]], ()=>{ flags.clerk=true; hud(); }); }},
 {id:'chest', t:'서류함', who:'서기 천막의 서류함', verb:'자물쇠 풀기', pos:[9.7,-20.4], show:()=>true, done:()=>flags.chest,
  act(){ if(flags.chest) return say([['조사관','서류는 이미 꺼냈다.',420]]); seqLock(()=>{ flags.chest=true; chestOpenT=0; chestLid.userData.lock.visible=false; setTimeout(()=>give(['memo','gear']),600); }); }},
 {id:'final', t:'조사 청문회', who:'조사위원회 청문회장', verb:'청문회 열기', pos:[9.6,-30.0], show:()=>true, done:()=>finished,
  act(){ if(finished) return verdict(); if(!flags.origin) return say([['조사위원','증거도 없이 보고할 셈이오? 차축 파단면부터 보고 오시오.',230]]);
    startHearing(); }}
];
const spots = OBJS.map(o=>{ const [x,z]=o.pos, y=gh(x,z), g=new T.Group();
  const m=new T.MeshStandardMaterial({color:0xe2b257,emissive:0xe2a23a,emissiveIntensity:1.6,roughness:.4});
  const d=mesh(new T.OctahedronGeometry(.2),m,0,2.5,0,g); d.castShadow=false; const r=mesh(new T.RingGeometry(.6,.72,32),new T.MeshBasicMaterial({color:0xe2b257,transparent:true,opacity:.7,side:T.DoubleSide,depthWrite:false}),0,.06,0,g); r.rotation.x=-Math.PI/2; r.castShadow=false;
  g.position.set(x,y,z); scene.add(g); const el=document.createElement('div'); el.className='lbl'; $('labels').appendChild(el); return {o,g,d,r,m,el,x,z}; });
