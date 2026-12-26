place('Crate.glb',13.8,-12.6,.8,.3,.6); place('Crate.glb',-23,-9,.9,1,.7); place('Crate.glb',-21.6,-8.4,.7,.4,.5); place('Barrel.glb',8.2,-14.6,.9,0,.5); place('Barrel.glb',25.6,18.6,.9,1,.5); place('Crate.glb',26,30,.9,1.8,.7); place('Crate.glb',-25.6,14,.9,.5,.7); place('Crate.glb',-25.4,15.6,.7,.1,.5);
const player = person({coat:0x3f3c37,pants:0x3a3732,hatType:'cap',hat:0x2a2620});
player.pos = new T.Vector3(9,0,-39); player.vy=0; player.yaw=-.3; scene.add(player.g);
upgrade(player,'Suit.glb',{hat:'fedora',hatColor:0x2a2620,colors:{Suit:0x45413a,Tie:0x6b1f1f,Hair:0x3a2a1e}});
const npcs = [];
function npc(o,x,z,face,path,speed){ const c=person(o); c.g.position.set(x,gh(x,z),z); c.g.rotation.y=face||0; c.path=path; c.i=0; c.wait=rr(0,2); c.v=speed||1.3; scene.add(c.g); npcs.push(c); if(!path) col(x,z,.45); if(o.model) upgrade(c,o.model,o.rig||{}); if(o.bark){ c.bark=o.bark; c.barkT=rr(2,9); c.bub=document.createElement('div'); c.bub.className='lbl bub'; c.bub.hidden=true; $('labels').appendChild(c.bub); } return c; }
const F=(c,f,hat,x)=>Object.assign({coat:c,hatType:'cap',model:f,rig:{hat,hatColor:0x2a2622,colors:{LightBlue:c,Purple:0x2a2a2a,Suit:c,Worker_Yellow:c,Worker_Vest:0x2a2a2a,Tie:0x3a2a2a,Brown:0x3a3028}}},x||{});
npc(F(0x2c3038,'Suit.glb','fedora'),5.8,-32.4,2.6);                        // 0 시험 책임자
npc(F(0x5a4a38,'Suit.glb',null),-18.6,7.6,2.4);                            // 1 구조 기술자
npc(F(0xdadad2,'Casual.glb',null),16.4,9.6,-2.6);                          // 2 금속학자
npc(F(0x2a3a50,'Worker.glb','knit'),7.0,-17.2,-2.4);                       // 3 펌프 기사
npc(F(0x1c1d21,'Suit.glb',null),23.8,3.2,-2.7);                            // 4 위원장
npc(F(0x1b2436,'Suit.glb','fedora'),-20.4,23.4,2.2);                       // 5 인양 장교
const WB=['이 조각은 왼쪽 네 번째 창 옆이야.','번호표부터 달아.','리벳 간격이 맞아. 여기가 맞네.','석 달째 퍼즐 맞추기야.'];
npc(F(0x4a4032,'Farmer.glb',null,{bark:WB}),-6,16,0,[[-9,16],[4,16.4],[-14,16]],1.1);
npc(F(0x3a4450,'Worker.glb',null,{bark:WB}),10,28,0,[[11,27.6],[-12,28],[2,28.4]],1.1);
npc(F(0xdadad2,'Casual.glb',null,{bark:['압력 기록 가져왔습니다.','물 온도도 적어 둬.']}),4,-28,0,[[7,-26],[-18,-33.5],[12,-30]],1.3);
npc(F(0x3a3a30,'Farmer.glb','knit',{bark:['수조 볼트 다시 조여!','발밑 조심해. 미끄러워.']}),14,-8,0,[[15,-9],[-2,-10],[-20,-12],[-2,-10]],1.2);
npc(F(0x2c3038,'Suit.glb','fedora',{bark:['장관께서 오늘도 전화하셨습니다.','신문 기자는 정문에서 막으시오.']}),20,-22,0,[[20,-24],[18,-4],[12,2],[18,-4]],1.4);

/* ================= 상호작용 대상 ================= */
const OBJS=[
 {id:'brief', t:'시험 책임자', who:'시험 책임자', verb:'이야기하기', pos:[6.6,-33.8], show:()=>true, done:()=>has('brief'),
  act(){ say([['시험 책임자','기다리고 있었습니다. 1월에 요크 피터가 엘바섬 앞바다에서, 4월에 요크 요크가 나폴리 앞바다에서 부서졌습니다. 모두 56명입니다.',240],['조사관','조종사의 마지막 교신은 있습니까?',420],['시험 책임자','요크 피터의 기장은 다른 비행기와 이야기하던 중이었습니다. 말이 중간에 끊겼지요. 고도 2만 7천 피트, 맑은 하늘이었습니다.',240],['시험 책임자','해군이 바다 밑에서 조각을 건져 왔고, 우리는 같은 비행기 한 대를 통째로 수조에 넣었습니다. 둘을 맞춰 보면 답이 나올 겁니다.',240]],()=>give('brief')); }},
 {id:'flights', t:'수조 계기판', who:'수조 계기판', verb:'압력 읽기', pos:[9.2,-21.9], show:()=>true, done:()=>has('flights'), act(){ flightsGame(); }},
 {id:'tool', t:'계측실 공구함', who:'계측실 공구함', verb:'자물쇠 풀기', pos:[13.4,-15.9], show:()=>true, done:()=>flags.toolbox,
  act(){ digitLock('계측실 공구함','세 자리 숫자 자물쇠다. "객실 압력, 소수점 빼고." 쪽지가 붙어 있다.',3,'825',()=>{ flags.toolbox=true; openToolbox(); setTimeout(()=>{ toolLid.userData.torch.visible=false; give('loupe'); },700); }); }},
 {id:'order', t:'잔해 탁자', who:'번호표가 달린 잔해', verb:'살펴보기', pos:[-5,6.4], show:()=>true, done:()=>has('order'), act(){ orderGame(); }},
 {id:'tank', t:'찢어진 동체', who:'수조 안 동체의 찢어진 자리', verb:'살펴보기', pos:[-8,-26.6], show:()=>true, done:()=>has('tank'), act(){ tankGame(); }},
 {id:'stress', t:'구조 기술자', who:'구조 기술자의 책상', verb:'응력 구하기', pos:[-17,4.9], show:()=>true, done:()=>has('stress'), act(){ stressGame(); }},
 {id:'water', t:'수조 펌프', who:'수조 펌프와 기사', verb:'물어보기', pos:[6.0,-13.6], show:()=>true, done:()=>has('water'), act(){ waterGame(); }},
 {id:'cab', t:'기록 보관함', who:'제작사 기록 보관함', verb:'자물쇠 풀기', pos:[23.9,23.6], show:()=>true, done:()=>has('proto'),
  act(){ if(flags.chest) return protoGame(); digitLock('제작사 기록 보관함','네 자리 숫자 자물쇠다. "요크 엉클이 버틴 횟수, 비행과 수조를 더해서." 쪽지가 붙어 있다.',4,'3060',()=>{ flags.chest=true; chestOpenT=0; chestLid.userData.lock.visible=false; setTimeout(()=>protoGame(),700); }); }},
 {id:'roof', t:'객실 지붕 조각', who:'바다에서 건진 객실 지붕', verb:'들여다보기', pos:[5.6,5.3], show:()=>true, done:()=>has('origin'),
  act(){ if(!has('loupe')&&!flags.origin) return say([['조사관','객실 지붕의 안테나 창이다. 창 모서리에서 갈라진 틈이 뒤쪽으로 뻗어 있다. 맨눈으로는 면의 결이 보이지 않는다. 확대경이 필요하다.',420]]); startInspect(); }},
 {id:'met', t:'금속학자', who:'금속학자의 탁자', verb:'복제막 받기', pos:[14.5,6.9], show:()=>true, done:()=>has('striae'),
  act(){ if(has('striae')) return say([['금속학자','줄무늬는 비행기의 일기장 같은 겁니다. 우리는 겨우 읽는 법을 배우는 중이고요.',330]]); if(has('replica')) return say([['금속학자','막은 드렸습니다. 수첩에서 확대경과 함께 살펴보세요.',330]]);
   if(!has('origin')) return say([['금속학자','어디에서 시작했는지부터 찾아 주시죠. 시작점을 알아야 그 자리의 본을 뜰 수 있습니다.',330]]);
   say([['금속학자','볼트 구멍이라고요? 잠시만요. 셀룰로이드 막에 용제를 묻혀 그 자리에 눌러 붙이고, 마르면 떼어 냅니다. 면의 결이 그대로 찍히지요.',330],['금속학자','확대해서 구멍 둘레를 보세요. 줄 간격이 어떻게 변하는지도요.',330]],()=>give('replica')); }},
 {id:'sn', t:'피로 시험기', who:'작은 시편 피로 시험기', verb:'기록 보기', pos:[21.0,13.2], show:()=>true, done:()=>has('sn'), act(){ snGame(); }},
 {id:'res', t:'인양 장교', who:'해군 인양 장교', verb:'이야기하기', pos:[-19.2,22.0], show:()=>true, done:()=>flags.salvage,
  act(){ say([['인양 장교','바다 밑을 수중 텔레비전으로 훑었소. 침몰선을 찾던 장비지. 조각을 하나씩 집게로 올려 기체의 7할쯤을 건졌소.',220],['조사관','목격자는 있었습니까?',420],['인양 장교','엘바의 어부들이오. 구름 위에서 쿵 소리가 몇 번 나더니 은빛 조각이 연기를 끌며 떨어졌다고 했소.',220],['조사관','작년에 인도에서 떨어진 코멧은요?',420],['인양 장교','그건 심한 뇌우 속이었소. 이번 두 대와는 하늘이 달랐지.',220]],()=>{ flags.salvage=true; flags.weather=true; hud(); }); }},
 {id:'final', t:'조사 법정', who:'조사 법정 위원장', verb:'심리 시작하기', pos:[22.4,-.4], show:()=>true, done:()=>finished,
  act(){ if(finished) return verdict(); if(!has('origin')||!has('stress')||!has('tank')) return say([['조사 법정 위원장','아직 이르오. 균열이 시작된 곳, 창 모서리의 응력, 수조 시험 결과. 그 셋은 있어야 법정을 열 수 있소.',210]]); startHearing(); }}
];
