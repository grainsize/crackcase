/* ================= 파단면 관찰 (확대경): 영역 짚기 ================= */
const PICK=[['가',[-.121,-.044]],['나',[-.045,-.005]],['다',[.1,.05]],['라',[-.02,-.1]]];
const IQ=[['균열은 어디에서 시작했을까?','줄무늬가 동심원처럼 모여드는 곳을 찾으세요.',[0],'시작점'],
 ['마지막에 한꺼번에 끊어진 곳은?','닳은 흔적 없이 거칠고 반짝이는 곳입니다.',[2],'최종 파단부'],
 ['운행과 멈춤이 바뀔 때마다 균열 앞 끝에 남은 물결 줄무늬(비치 마크)는?','매끈한 면 위에 겹겹이 휜 선이 보이는 곳입니다.',[1,3],'비치 마크']];
const inspPts=PICK.map(p=>new T.Vector3(p[1][0],p[1][1],.003));
const inspLight=new T.PointLight(0xfff0d8,1.1,3,2); inspLight.visible=false; scene.add(inspLight);
let insp=null;
const mks=PICK.map(p=>{ const b=document.createElement('button'); b.type='button'; b.className='mk pick'; b.textContent=p[0]; b.hidden=true; b.setAttribute('aria-label','표시 '+p[0]); b.onclick=()=>inspClick(PICK.indexOf(p)); document.body.appendChild(b); return b; });
function inspSet(){ mks.forEach((m,k)=>{ m.dataset.on=insp?'1':''; const lab=insp&&insp.ans[k]; m.textContent=PICK[k][0]+(lab?' · '+lab:''); m.classList.toggle('seen',!!lab); }); }
function inspAsk(){ const q=IQ[insp.q]; $('ititle').textContent=(insp.q+1)+'/3 · '+q[0]; $('itxt').textContent=q[1]+' 틀리면 15초가 줄어듭니다. 마우스를 움직이면 보는 각도가 바뀝니다.'; }
function inspClick(k){ if(!insp||insp.q>=IQ.length) return; const q=IQ[insp.q];
  if(q[2].includes(k)){ insp.ans[k]=q[3]; blip(620+insp.q*120,.16); insp.q++; inspSet();
    if(insp.q<IQ.length) inspAsk(); else inspFinish(); }
  else { miss++; timeLeft=Math.max(0,timeLeft-15); hud(); blip(160,.35,'sawtooth',.12); $('itxt').textContent=`${PICK[k][0]}는 아니다. ${q[1]} (15초 줄어듦)`; } }
function inspFinish(){ $('ititle').textContent='세 영역을 모두 짚었다'; $('itxt').textContent='시작점에서 줄무늬가 퍼지고, 반대편 1/5만 거칠게 끊어졌다.'; $('idone').textContent='스케치하기';
  insp.doneAll=true; }
function engQ(){ openModal(`<div class="eb">공학도 질문</div><h2>최종 파단부의 크기가 말해 주는 것</h2><p>최종 파단부(거친 면)는 단면의 약 1/5이다. 이것으로 알 수 있는 것은?</p><div class="evid" id="eq"><button type="button" class="ev" data-a="0"><b>큰 힘이 짧게 걸렸다</b><small>남은 단면이 넓을 때 이미 버티지 못했다</small></button><button type="button" class="ev" data-a="1"><b>작은 힘이 오래 반복됐다</b><small>균열이 단면 대부분을 먹을 때까지 버텼다</small></button><button type="button" class="ev" data-a="2"><b>알 수 없다</b><small>크기와 힘은 관계가 없다</small></button></div><p id="lockmsg" class="src" role="status"></p>`,'paper');
  $('eq').onclick=e=>{ const b=e.target.closest('.ev'); if(!b) return; if(b.dataset.a==='1'){ closeModal(); give('sketch'); } else penalty(15,'다시 생각해 보세요. 남은 단면이 작다는 것은 그만큼 작은 단면으로도 버틸 만큼 힘이 작았다는 뜻입니다. (15초 줄어듦)'); }; }
function startInspect(){ if(!fracFace) return; insp={q:flags.origin?3:0,ans:{},mx:0,my:0}; if(flags.origin) IQ.forEach((q,i)=>insp.ans[q[2][0]]=q[3]);
  paused=true; keys={}; player.g.visible=false;
  ['top','btns','keys','stick','tbtn','prompt'].forEach(i=>$(i).hidden=true); $('insp').hidden=false; $('vig').hidden=false; inspLight.visible=true;
  $('idone').disabled=false; $('idone').textContent='나가기'; if(insp.q<3) inspAsk(); else { $('ititle').textContent='확대경으로 본 파단면'; $('itxt').textContent='이미 스케치를 마쳤다.'; } inspSet(); }
function endInspect(){ if(!insp) return; const fin=insp.doneAll&&!flags.origin; insp=null; paused=false; player.g.visible=true; $('insp').hidden=true; $('vig').hidden=true; mks.forEach(m=>{ m.hidden=true; m.dataset.on=''; }); inspLight.visible=false;
  ['top','btns','keys','stick','tbtn'].forEach(i=>$(i).hidden=false); canvas.focus();
  if(fin){ flags.origin=true; blip(780,.3); if(ENG()) engQ(); else give('sketch'); } }
$('idone').onclick = ()=>endInspect();
addEventListener('pointermove', e=>{ if(insp){ insp.mx=e.clientX/innerWidth-.5; insp.my=e.clientY/innerHeight-.5; } });
