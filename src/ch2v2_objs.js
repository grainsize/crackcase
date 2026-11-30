/* ================= 상호작용 대상 ================= */
const OBJS=[
 {id:'witness', t:'당직 선원', who:'당직 선원', verb:'이야기하기', pos:[13.2,-34.4], show:()=>true, done:()=>flags.witness,
  act(){ say([['조사관','어젯밤 당직이었다고 들었소. 무슨 일이 있었소?',420],['당직 선원','배는 빈 채로 부두에 묶여 있었습니다. 바람도 파도도 없었어요. 밤 11시쯤 대포 쏘는 것 같은 소리가 딱 한 번 났습니다.',300],
    ['당직 선원','삐걱거림 같은 예고는 전혀 없었어요. 나가 보니 갑판이 가로로 갈라졌고, 배 가운데가 들려 올라가 바닥판 하나로 꺾인 채 버티고 있었습니다.',300],
    ['당직 선원','갑판에 갈라진 조각들이 흩어져 있어요. 시험소 기사 말로는 조각 무늬를 보면 어디서 시작했는지 안다더군요. 손전등은 그 사람 공구함에 있습니다.',300]],
    ()=>{ flags.witness=true; hud(); sub('예고 없이, 짐도 파도도 없이. 갑판 조각부터 보자.','조사관'); }); }},
 {id:'harbor', t:'항만 관리인', who:'항만 관리인', verb:'기온 기록 보기', pos:[16.6,-49.2], show:()=>true, done:()=>flags.weather,
  act(){ if(flags.weather) return weatherLog(); say([['조사관','어젯밤 기온 기록을 볼 수 있겠소?',420],['항만 관리인','백엽상 온도계는 몇 시간마다 적어 둡니다. 어젯밤은 영하로 떨어졌지요.',330]], weatherLog); }},
 {id:'tech', t:'시험소 기사', who:'시험소 기사', verb:'이야기하기', pos:[25.4,-12.6], show:()=>true, done:()=>flags.tech,
  act(){ say([['시험소 기사','균열이 지나간 강판 세 장에서 시편을 떠 왔습니다. 갑판 D-62, 옆판 S-58, 바닥판 K-60.',330],
    ['시험소 기사','상온에서 당겨 보면 셋 다 멀쩡해요. 그런데 홈을 낸 시편을 온도를 바꿔 가며 진자로 쳐 보면 이야기가 달라질 겁니다. 책상엔 제철소 성적서와 조직 사진도 있어요.',330],
    ['시험소 기사','손전등은 공구함에 넣고 잠갔습니다. 번호는 균열이 시작한 늑골 번호예요. 그걸 모르는 사람이 파단면을 만지면 곤란하니까요.',330]], ()=>{ flags.tech=true; hud(); }); }},
 {id:'map', t:'균열 조각', who:'갈라진 틈 앞 갑판 조각들', verb:'무늬 맞추기', pos:[-1.7,6.7], show:()=>true, done:()=>has('map'), act(){ chevronMap(); }},
 {id:'toolbox', t:'시험소 공구함', who:'시험소 공구함', verb:'자물쇠 풀기', pos:[27.9,-15.2], show:()=>true, done:()=>flags.toolbox,
  act(){ if(flags.toolbox) return say([['조사관','이미 비어 있다.',420]]);
    digitLock('시험소 공구함','두 자리 숫자 자물쇠다. 균열이 시작한 늑골 번호로 맞춰 두었다고 했다.',2,'62',()=>{ flags.toolbox=true; openToolbox(); setTimeout(()=>{ toolLid.userData.torch.visible=false; give('torch'); },700); }); }},
 {id:'specimen', t:'파단면 시편', who:'균열 시작부에서 잘라 온 시편', verb:'비춰 보기', pos:[14.7,13.2], show:()=>true, done:()=>flags.origin,
  act(){ if(!has('torch')&&!flags.origin) return say([['조사관','어둡고 서리까지 껴서 아무것도 안 보인다. 불빛이 있어야겠다.',420]]); startInspect(); }},
 {id:'charpy', t:'충격 시험기', who:'시험소의 진자 충격 시험기', verb:'시험하기', pos:[26.2,-9.4], show:()=>true, done:()=>has('charpy'), act(){ charpyGame(); }},
 {id:'tensile', t:'인장 시험기', who:'시험소의 인장 시험기', verb:'시험하기', pos:[26.2,-17.8], show:()=>true, done:()=>flags.tensile, act(){ tensileTest(); }},
 {id:'cert', t:'성적서·조직 사진', who:'시험소 책상', verb:'비교하기', pos:[23.4,-15.6], show:()=>true, done:()=>has('cert'), act(){ certDoc(); }},
 {id:'kcalc', t:'화물창 모서리', who:'3번 화물창 모서리 용접부', verb:'결함 재기', pos:[-5.4,7.6], show:()=>true, done:()=>has('kcalc'), act(){ kcalcGame(); }},
 {id:'rivet', t:'늙은 리벳공', who:'은퇴한 리벳공', verb:'모형 보기', pos:[17.6,25.4], show:()=>true, done:()=>has('design'), act(){ arrestGame(); }},
 {id:'boss', t:'조선소 감독', who:'조선소 감독', verb:'이야기하기', pos:[5.4,-11.6], show:()=>true, done:()=>flags.boss,
  act(){ say([['조선소 감독','뻔하지 않소. 몇 주 배운 용접공들이 대충 붙인 탓이오. 다 갈아 치워야 하오.',250],['조사관','균열이 어디서 시작했는지는 확인하셨습니까?',420],
    ['조선소 감독','…그건 위원회가 볼 일이오. 내 옆 서류함에 리벳선 기록이 있소. 위원회가 강판을 아는 사람만 열 수 있게 잠가 두었다더군.',250]], ()=>{ flags.boss=true; hud(); }); }},
 {id:'chest', t:'증거 서류함', who:'증거 서류함', verb:'자물쇠 풀기', pos:[2.6,-12.4], show:()=>true, done:()=>flags.chest,
  act(){ if(flags.chest) return say([['조사관','서류는 이미 꺼냈다.',420]]); seqLock(()=>{ flags.chest=true; chestOpenT=0; chestLid.userData.lock.visible=false; setTimeout(()=>give('record'),600); }); }},
 {id:'final', t:'조사 청문회', who:'해사위원회 청문회장', verb:'청문회 열기', pos:[22.2,-31.4], show:()=>true, done:()=>finished,
  act(){ if(finished) return verdict(); if(!flags.origin||!has('map')) return say([['조사위원','증거도 없이 보고할 셈이오? 균열이 어디서 시작했는지부터 밝혀 오시오.',230]]);
    startHearing(); }}
];
const spots = OBJS.map(o=>{ const [x,z]=o.pos, y=gh(x,z), g=new T.Group();
  const m=new T.MeshStandardMaterial({color:0xe2b257,emissive:0xe2a23a,emissiveIntensity:1.6,roughness:.4});
  const d=mesh(new T.OctahedronGeometry(.2),m,0,2.5,0,g); d.castShadow=false; const r=mesh(new T.RingGeometry(.6,.72,32),new T.MeshBasicMaterial({color:0xe2b257,transparent:true,opacity:.7,side:T.DoubleSide,depthWrite:false}),0,.06,0,g); r.rotation.x=-Math.PI/2; r.castShadow=false;
  g.position.set(x,y,z); scene.add(g); const el=document.createElement('div'); el.className='lbl'; $('labels').appendChild(el); return {o,g,d,r,m,el,x,z}; });
