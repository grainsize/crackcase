place('Barrel.glb',-13.6,-30.2,.95,0,.5); place('Barrel.glb',22.5,-6.5,.95,1,.5); place('Crate.glb',21.4,-22.6,.8,.3,.6); place('Crate.glb',-23.4,7.2,.8,1,.6); place('Cart.glb',-9.2,-31.4,1.5,1.9,1.4); place('Barrel.glb',29.4,6.2,.95,.4,.5); place('Crate.glb',30.2,14.8,.9,.8,.6); place('Bags.glb',14.6,-27.4,.7,2,.7);
const player = person({coat:0x3f3c37,pants:0x3a3732,hatType:'cap',hat:0x2a2620});
player.pos = new T.Vector3(2,0,-40); player.vy=0; player.yaw=0; scene.add(player.g);
upgrade(player,'Suit.glb',{hat:'fedora',hatColor:0x2a2620,colors:{Suit:0x45413a,Tie:0x6b1f1f,Hair:0x3a2a1e}});
const npcs = [];
function npc(o,x,z,face,path,speed){ const c=person(o); c.g.position.set(x,gh(x,z),z); c.g.rotation.y=face||0; c.path=path; c.i=0; c.wait=rr(0,2); c.v=speed||1.3; scene.add(c.g); npcs.push(c); if(!path) col(x,z,.45); if(o.model) upgrade(c,o.model,o.rig||{}); if(o.bark){ c.bark=o.bark; c.barkT=rr(2,9); c.bub=document.createElement('div'); c.bub.className='lbl bub'; c.bub.hidden=true; $('labels').appendChild(c.bub); } return c; }
const F=(c,f,hat,x)=>Object.assign({coat:c,hatType:'cap',model:f,rig:{hat,hatColor:0x2a2622,colors:{LightBlue:c,Purple:0x2a2a2a,Suit:c,Worker_Yellow:c,Worker_Vest:0x2a2a2a,Tie:0x3a2a2a,Brown:0x3a3028}}},x||{});
npc(F(0x23262c,'Worker.glb','hard'),-6.2,-28.6,-2.6);                       // 0 소방관
npc(F(0x4a4038,'Suit.glb','fedora'),19.4,-20.6,-1.9);                      // 1 토목 기사
npc(F(0xdadad2,'Casual.glb',null),-20.9,9.2,2.2);                          // 2 강재 화학자
npc({coat:0x5a3a4a,skirt:1,model:'WomanWorker.glb',rig:{h:1.66,hat:'knit',hatColor:0x5a3a2a,colors:{Worker_Yellow:0x5a4a3a,Worker_Vest:0x3a2a2a}}},-15.6,27.4,2.6); // 3 주민
npc(F(0x1c1d21,'Suit.glb','fedora'),9.6,-35.4,2.9);                        // 4 감사관
const WB=['모래를 뿌려도 소용이 없어. 다 달라붙어.','바닷물로 씻어 내니 거품이 이네.','한 발 떼기도 힘들어.','어제까지 저기 소방서가 있었는데.'];
npc(F(0x1d2430,'Worker.glb','kepi',{bark:['물러서시오. 강판이 아직 움직입니다.','줄 안쪽으로 들어오지 마시오.']}),-12,-18,0,[[-14,-22],[-14,-2],[-15,14],[-14,-2]],1.2);
npc(F(0x2a3a4a,'Farmer.glb','knit',{bark:WB}),14,-14,0,[[12,-17],[24,-14],[28,0],[24,-14]],1.3);
npc(F(0x5a4a3a,'Farmer.glb','knit',{bark:WB}),-20,20,0,[[-20,18],[-19,32],[-8,33],[-19,32]],1.2);
npc(F(0x3a3a30,'Worker.glb','hard',{bark:WB}),-2,-20,0,[[-2,-19],[8,-24],[-4,-34],[8,-24]],1.35);
npc(F(0x6a5a40,'Casual.glb','knit',{bark:['법원에서 사람이 왔대요!','신문사 전화 좀 쓸게요!'],}),2,-30,0,[[4,-32],[-16,-26],[-19,0],[-16,-26]],3.2);
npc(F(0x23262c,'Worker.glb','hard',{bark:['이쪽 잔해부터 들어내자!','사람 손이 더 필요해.']}),14,30,0,[[14,31],[0,33],[22,27],[0,33]],1.2);

/* ================= 상호작용 대상 ================= */
const OBJS=[
 {id:'fire', t:'소방관', who:'소방관', verb:'이야기하기', pos:[-5.4,-29.8], show:()=>true, done:()=>has('report'),
  act(){ say([['조사관','어제 낮, 무슨 일이 있었는지 들려주시겠습니까?',420],['소방관','점심을 먹고 카드를 치던 참이었습니다. 땅이 우르르 떨리더니 기관총 쏘는 소리가 다다다 이어졌어요.',300],['소방관','창밖을 보니 갈색 벽이 덮쳐 왔습니다. 키의 두 배는 됐지요. 우리 소방서 건물이 통째로 밀려나 주저앉았습니다.',300],['조사관','불길이나 화약 냄새는요?',420],['소방관','없었습니다. 단내뿐이었어요. 회사 사람들은 폭탄이라던데, 난 불은 못 봤습니다.',300]],()=>give('report')); }},
 {id:'thick', t:'맨 아래 단 강판', who:'탱크 맨 아래 단 강판', verb:'두께 재기', pos:[-12.2,-7.2], show:()=>true, done:()=>has('thick'), act(){ thickGame(); }},
 {id:'tool', t:'토목 기사 공구함', who:'토목 기사의 공구함', verb:'자물쇠 풀기', pos:[21.6,-17.2], show:()=>true, done:()=>flags.toolbox,
  act(){ digitLock('토목 기사의 공구함','두 자리 숫자 자물쇠다. "맨 아래 단 두께, 1/100인치로." 쪽지가 붙어 있다.',2,'67',()=>{ flags.toolbox=true; openToolbox(); setTimeout(()=>{ toolLid.userData.torch.visible=false; give('loupe'); },700); }); }},
 {id:'manhole', t:'맨홀 강판', who:'맨홀이 붙은 강판', verb:'비춰 보기', pos:[3.6,-14.6], show:()=>true, done:()=>has('origin'),
  act(){ flags.manhole=true; if(!has('loupe')&&!flags.origin) return say([['조사관','맨홀 지름은 20.5인치라고 새겨져 있다. 그 위로 강판이 세로로 갈라졌다. 맨눈으로는 무늬를 읽기 어렵다. 확대경이 필요하다.',420]]); startInspect(); }},
 {id:'stress', t:'토목 기사', who:'토목 기사의 책상', verb:'응력 계산하기', pos:[18.4,-19.4], show:()=>true, done:()=>has('stress'), act(){ stressGame(); }},
 {id:'flake', t:'갈색 칠 강판', who:'갈색 페인트가 남은 강판', verb:'살펴보기', pos:[23.2,-2.4], show:()=>true, done:()=>has('layers'), act(){ layersPeek(); }},
 {id:'safe', t:'회사 금고', who:'떠밀려 온 회사 금고', verb:'자물쇠 풀기', pos:[27.2,9.0], show:()=>true, done:()=>has('ledger'),
  act(){ digitLock('회사 금고','세 자리 숫자 자물쇠다. 문 안쪽에 "맨홀과 같은 번호"라고 적은 쪽지가 끼어 있다.',3,'205',()=>{ flags.chest=true; chestOpenT=0; chestLid.userData.lock.visible=false; setTimeout(()=>give('ledger'),600); }); }},
 {id:'bend', t:'강재 화학자', who:'강재 화학자의 시험대', verb:'굽혀 보기', pos:[-19.6,7.6], show:()=>true, done:()=>has('bend'), act(){ bendGame(); }},
 {id:'micro', t:'현미경', who:'강판 시편과 현미경', verb:'들여다보기', pos:[-19.4,13.4], show:()=>true, done:()=>has('neumann'), act(){ microGame(); }},
 {id:'piece', t:'날아온 강판', who:'고가 철도까지 날아온 강판', verb:'계산하기', pos:[-25.6,25.4], show:()=>true, done:()=>has('energy'), act(){ energyGame(); }},
 {id:'res', t:'주민', who:'탱크 옆집 주민', verb:'이야기하기', pos:[-14.4,28.4], show:()=>true, done:()=>flags.resident,
  act(){ say([['주민','새는 줄 몰랐다고요? 동네 아이들이 깡통을 들고 가서 받아 먹었는데요.',500],['주민','채울 때마다 우르릉 신음을 했어요. 밤에 자다가도 깼지요. 민원을 넣었더니 사람들이 와서 칠을 하더군요. 고친 게 아니라 칠을요.',500],['조사관','무슨 색이었습니까?',420],['주민','당밀 색이요. 그러니 흘러도 표가 안 났지요.',500]],()=>{ flags.resident=true; hud(); }); }},
 {id:'final', t:'임시 심리소', who:'법원 감사관의 임시 심리소', verb:'심리 시작하기', pos:[8.6,-37.0], show:()=>true, done:()=>finished,
  act(){ if(finished) return verdict(); if(!has('origin')||!has('stress')) return say([['법원 감사관','아직 이르오. 균열이 어디서 시작했고 벽이 얼마나 힘을 받았는지, 그 둘은 있어야 심리를 열지.',230]]); startHearing(); }}
];
