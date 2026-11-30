# 1화 개편: 실제 같은 파면 지도
def _v(a,b):
    global s
    assert a in s, 'V2 MISSING: '+a[:80]; s=s.replace(a,b,1)
_v("const ft=fracTex(), f=mesh(new T.CircleGeometry(.14,64), new T.MeshStandardMaterial({map:ft,roughness:.55,metalness:.3,emissive:0xffffff,emissiveMap:ft,emissiveIntensity:.12}),",
   "const _tl=new T.TextureLoader(), ft=_tl.load('img/frac1_c.jpg'), fn=_tl.load('img/frac1_n.png'), fr=_tl.load('img/frac1_r.jpg'); ft.encoding=T.sRGBEncoding; ft.anisotropy=fn.anisotropy=8;\n  const f=mesh(new T.CircleGeometry(.14,96), new T.MeshStandardMaterial({map:ft,normalMap:fn,normalScale:new T.Vector2(1.4,1.4),roughnessMap:fr,roughness:1,metalness:.55,emissive:0xffffff,emissiveMap:ft,emissiveIntensity:.06}),")

# ===== v2: 수첩·쪽지·종이 UI, 어둠, 난이도 =====
V2CSS=r"""
#mcard.paper,#mcard.slip,.book .page{background:radial-gradient(ellipse at 30% 20%,#f8efd9,#ead9b4 70%,#dcc597);color:#2b1e12;font-family:var(--display)}
#mcard.paper{border:1px solid #b89b6a;border-top:4px solid #7a2a1a;box-shadow:0 14px 50px rgba(0,0,0,.6),inset 0 0 70px rgba(120,80,30,.28)}
#mcard.paper.wide{max-width:780px}
#mcard.paper .eb,#mcard.slip .eb,.book .eb{color:#8a2418}
#mcard.paper p,#mcard.slip p{font-family:var(--body)}
#mcard.paper .src,#mcard.slip .src,.book .src{color:#6a5a44}
#mcard.paper button,#mcard.slip button,.book .page button{background:#6b3a1e;border-color:#6b3a1e;color:#f6ecd6}
#mcard.paper button.ghost,#mcard.slip button.ghost,.book .page button.ghost{background:transparent;color:#6b3a1e}
#mcard.paper button:disabled,.book .page button:disabled{background:transparent;color:#9a8a70;border-color:#c8b48c}
#mcard.paper .tt td,#mcard.paper .tt th{border-bottom:1px solid rgba(43,30,18,.25)}
#mcard.paper .tt tr.hl td{background:rgba(138,36,24,.12);font-weight:700}
#mcard.paper .fete{color:#8a2418}
#mcard.paper .tag,#mcard.slip .tag{border-color:#8a2418;color:#8a2418}
#mcard.paper .fb{background:rgba(255,255,255,.4);border-left-color:#6b8a4a}
#mcard.paper a{color:#7a2a1a}
#mcard.paper .ev{background:rgba(255,255,255,.45);border-color:#b89b6a;color:#2b1e12}
#mcard.paper .ev b{color:#7a2a1a} #mcard.paper .ev small{color:#5a4a34}
#mcard.paper .ev:hover{border-color:#7a2a1a;background:rgba(255,255,255,.7)}
.got{display:flex;gap:14px;align-items:flex-start;margin:6px 0}
.got svg{flex:none;background:rgba(255,255,255,.5);border:1px solid #c8b48c;border-radius:6px;padding:6px}
.hand{font-family:var(--display);font-style:italic;font-size:1rem;line-height:1.75}
#mcard.slip{max-width:440px;border:none;border-top:none;transform:rotate(-1.2deg);box-shadow:0 16px 40px rgba(0,0,0,.6);clip-path:polygon(0 2%,6% 0,14% 2%,22% 0,31% 2%,40% 0,50% 2%,60% 0,70% 2%,80% 0,90% 2%,100% 0,100% 100%,0 100%)}
#mcard.book{background:linear-gradient(135deg,#4a2c1a,#2e1a0e);border:2px solid #1a0e06;border-top:3px solid #c9973a;padding:10px 12px 14px;max-width:720px;box-shadow:0 18px 60px rgba(0,0,0,.7)}
.btabs{display:flex;gap:4px;padding:0 6px}
.btab{background:#7a5a3a!important;border:none!important;color:#f1e4c8!important;border-radius:6px 6px 0 0!important;padding:6px 14px!important;font-family:var(--display);font-size:.9rem}
.btab.on{background:#efe3c8!important;color:#2b1e12!important}
.btab.x{margin-left:auto;background:transparent!important}
.book .page{border-radius:3px;padding:16px 18px;min-height:320px;box-shadow:inset 0 0 50px rgba(120,80,30,.3)}
.slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:8px}
.slot{aspect-ratio:1;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:4px!important;border:1px solid #b89b6a!important;background:rgba(255,255,255,.45)!important;color:#2b1e12!important;font-size:.72rem;font-weight:600;line-height:1.2;text-align:center;border-radius:6px}
.slot.empty{border-style:dashed!important;background:rgba(255,255,255,.15)!important}
.slot.sel{outline:3px solid #8a2418;background:rgba(255,240,200,.8)!important}
.ndetail{margin:12px 0 0;min-height:3em;font-size:.9rem}
.pins{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:16px;padding:6px}
.pin{background:#fffaf0;padding:14px 12px 10px;box-shadow:2px 4px 10px rgba(0,0,0,.28);transform:rotate(var(--r));position:relative;font-size:.84rem;line-height:1.5;font-family:var(--body)}
.pin b{color:#7a2a1a;font-family:var(--display)}
.pin:before{content:'';position:absolute;top:-6px;left:50%;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#e05a4a,#8a1a10);box-shadow:0 2px 3px rgba(0,0,0,.4)}
.mslot{display:inline-flex;width:32px;height:32px;align-items:center;justify-content:center;border-radius:5px;background:rgba(239,227,200,.92);border:1px solid #b89b6a}
.match{display:flex;gap:18px;justify-content:center;align-items:center;margin:10px 0}
.match>div{display:flex;flex-direction:column;align-items:center;gap:4px}
.match small{color:var(--muted)}
#hr{transition:transform .25s}
.charts{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.chart{width:330px;max-width:100%;background:rgba(255,255,255,.4);border:1px solid #c8b48c;border-radius:4px;font-family:var(--body)}
.chart text{fill:#2b1e12}
.photos .tile svg{width:84px;height:84px;filter:sepia(.35)}
.photos .tile span{font-size:.75rem}
#mcard.lock{border-top-color:#9a7a2a;background:linear-gradient(160deg,#2a2e33,#14171a)}
#dark{position:fixed;inset:0;z-index:3;pointer-events:none;opacity:0;transition:opacity .6s;background:radial-gradient(circle at 50% 55%,rgba(0,0,0,.55),rgba(0,0,0,.97) 40%)}
#dark.on{opacity:1}
#dark.lit{opacity:1;background:radial-gradient(circle at 50% 55%,rgba(255,190,90,.06),rgba(0,0,0,0) 30%,rgba(0,0,0,.55) 75%)}
.mk.seen{width:auto;min-width:36px;padding:0 10px;border-radius:99px;white-space:nowrap}
#mcard.slip h2{font-size:1.15rem}
.diff{display:flex;gap:8px;margin:12px 0 4px;flex-wrap:wrap}
.diff button{flex:1;min-width:150px;text-align:left;background:transparent;color:var(--ink);border:1px solid var(--line);padding:10px 12px}
.diff button b{display:block;color:var(--brass);font-family:var(--display)}
.diff button small{color:var(--muted);font-weight:400}
.diff button.on{border:2px solid var(--brass);background:rgba(226,178,87,.12)}
"""
_v('</style>',V2CSS+'</style>')
_v('<div class="scrim" id="modal" hidden>','<div id="dark"></div>\n<div class="scrim" id="modal" hidden>')
import re as _re
s=_re.sub(r'<p>현장 곳곳을 뒤져.*?</p>',
 '<p>승객의 증언과 운행표로 사고 열차를 알아내고, 잠긴 역무실과 금고를 열고, 캄캄한 증거 창고에서 부러진 차축을 직접 맞춰 보세요. 제한 시간은 30분. 마지막 청문회에서는 엉터리 주장마다 모은 증거를 내밀어 뒤집어야 합니다.</p>\n    <div class="diff" id="diff" role="radiogroup" aria-label="난이도"><button type="button" data-d="n" role="radio"><b>일반</b><small>환산표와 계수가 주어집니다. 처음 오신 분께.</small></button><button type="button" data-d="e" role="radio"><b>공학도</b><small>직접 계산하고 그래프를 읽습니다. 질문이 더 있습니다.</small></button></div>',s,count=1,flags=_re.S)
_v("$('bStart').onclick = ()=>{","{ const dz=$('diff'), mark=()=>dz.querySelectorAll('button').forEach(b=>{ b.classList.toggle('on',b.dataset.d===DIFF); b.setAttribute('aria-checked',b.dataset.d===DIFF); }); mark(); dz.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; DIFF=b.dataset.d; try{ localStorage.setItem('mt-diff',DIFF); }catch(_){} mark(); }; }\n$('bStart').onclick = ()=>{ hud();")
s=s.replace("s:'제한 시간은 15분. 열쇠를 찾고, 자물쇠를 풀고, 원인을 밝혀라.'","s:'제한 시간은 30분. 사고 열차를 알아내고, 잠긴 문을 열고, 원인을 밝혀라.'")
s=s.replace('<span id="timer">15:00</span>','<span id="timer">30:00</span>')

# ===== v2.1: 모바일 HUD 축소, 아이콘 버튼, 조이스틱, 증거 아이콘 =====
_IC={'list':'<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
 'hint':'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
 'note':'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/><path d="M9 8h6"/>',
 'eye':'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 'help':'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/>',
 'snd':'<path d="M4 9h4l5-4v14l-5-4H4z"/><path class="w" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/><path class="x" d="M17 9l5 6M22 9l-5 6"/>'}
_sv=lambda k:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+_IC[k]+'</svg>'
_v('''  <a class="btnlink ghost" href="index.html">목록</a>
  <button class="ghost" id="bHint" type="button">힌트</button>
  <button class="ghost" id="bNote" type="button">수첩</button>
  <button class="ghost" id="bView" type="button" aria-pressed="false">1인칭</button>
  <button class="ghost" id="bHelp" type="button">조작법</button>
  <button class="ghost" id="bSnd" type="button" aria-pressed="true">소리 켬</button>''',
f'''  <a class="btnlink ghost ib" href="index.html" aria-label="사건 목록">{_sv('list')}<span class="bl">목록</span></a>
  <button class="ghost ib" id="bHint" type="button" aria-label="힌트">{_sv('hint')}<span class="bl">힌트</span></button>
  <button class="ghost ib" id="bNote" type="button" aria-label="수첩">{_sv('note')}<span class="bl">수첩</span></button>
  <button class="ghost ib" id="bView" type="button" aria-pressed="false" aria-label="시점 바꾸기">{_sv('eye')}<span class="bl">1인칭</span></button>
  <button class="ghost ib" id="bHelp" type="button" aria-label="조작법">{_sv('help')}<span class="bl">조작법</span></button>
  <button class="ghost ib" id="bSnd" type="button" aria-pressed="true" aria-label="소리">{_sv('snd')}<span class="bl">소리</span></button>''')
_v("$('bSnd').textContent=soundOn?'소리 켬':'소리 끔';","$('bSnd').classList.toggle('muted',!soundOn);")
_v("b.textContent=fp?'3인칭':'1인칭';","b.querySelector('.bl').textContent=fp?'3인칭':'1인칭';")
_v('<b>${ITEMS[k].n}</b><small>${ITEMS[k].d.slice(0,46)}','${typeof icon===\'function\'?icon(k,40):\'\'}<b>${ITEMS[k].n}</b><small>${ITEMS[k].d.slice(0,46)}')
_v('#stick{display:none!important}','')
s=s.replace("$('bNote').onclick","$('goal').onclick=()=>showNote('case'); $('bNote').onclick",1)
V21=r"""
#btns .ib{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 10px;min-width:52px;font-size:.72rem}
#btns .ib svg{width:22px;height:22px}
#bSnd .x{display:none} #bSnd.muted .x{display:inline} #bSnd.muted .w{display:none}
#goal{cursor:pointer}
.ev svg{background:#efe3c8;border-radius:6px;padding:4px;margin-bottom:2px}
#mcard.paper .ev svg{background:rgba(255,255,255,.6)}
#stick{width:120px!important;height:120px!important;opacity:.85}
@media (pointer:fine){#stick{display:none!important}}
@media (max-width:760px),(max-height:520px){
 #btns{left:auto!important;right:6px!important;top:6px!important;gap:3px!important;padding:3px!important;justify-content:flex-end!important}
 #btns .ib{flex:none!important;min-width:0!important;width:38px;height:38px;padding:0!important;border-radius:50%}
 #btns .ib .bl{display:none}
 #btns .ib svg{width:20px;height:20px}
 #top{top:50px!important;left:6px!important;right:6px!important;max-width:none!important;display:grid;grid-template-columns:auto 1fr;column-gap:10px;row-gap:4px;align-items:center;padding:6px 10px!important}
 #top .eb,#top h2{display:none}
 #top .tline{margin:0;grid-row:1/3;display:flex;flex-direction:column;align-items:flex-start;gap:0}
 #top .tline small{font-size:.62rem;white-space:nowrap}
 #top #timer{font-size:1.2rem;line-height:1.1}
 #goal{margin:0;font-size:.78rem;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
 #inv{margin:0;display:flex;flex-wrap:wrap;gap:3px;grid-column:2}
 #inv .mslot{width:26px;height:26px} #inv .mslot svg{width:20px;height:20px}
 #inv .chip.empty{display:none}
 #keys{display:none!important}
}
@media (max-height:520px){ #top{top:6px!important;right:auto!important;max-width:min(52vw,420px)!important} }
"""
_v('</style>',V21+'</style>')
_v("let qvYaw=Math.PI, qvT=Math.PI, qvD=9.5, qvP=.6;","let qvYaw=Math.PI, qvT=Math.PI, qvD=(innerHeight>innerWidth?10:7.5), qvP=.36;")

# ===== v2.2: 모바일 겹침 정리 =====
_v("    s.el.hidden=!show; if(show){ s.el.style.left=((v3.x+1)/2*innerWidth)+'px'; s.el.style.top=((1-v3.y)/2*innerHeight)+'px';",
   "    if(show){ const lx=(v3.x+1)/2*innerWidth, ly=(1-v3.y)/2*innerHeight, now=performance.now(); if(!window._hrT||now-_hrT>400){ window._hrT=now; window._hr=['top','btns','tbtn','stick'].map(i=>{ const e=$(i); const r=e&&!e.hidden?e.getBoundingClientRect():null; return r&&r.width>0?r:null; }).filter(Boolean); }\n      if(lx<36||lx>innerWidth-36||ly<24||_hr.some(r=>lx>r.left-30&&lx<r.right+30&&ly>r.top-6&&ly<r.bottom+26)) show=false; }\n    s.el.hidden=!show; if(show){ s.el.style.left=((v3.x+1)/2*innerWidth)+'px'; s.el.style.top=((1-v3.y)/2*innerHeight)+'px';")
V22=r"""
@media (pointer:coarse){
 #stick{left:14px!important;bottom:16px!important;width:112px!important;height:112px!important}
 #tbtn{right:12px!important;bottom:16px!important;display:grid!important;grid-template-columns:46px 46px;grid-template-rows:46px 76px;gap:8px 10px;align-items:end;justify-items:end}
 #tbtn[hidden]{display:none!important}
 #tbtn #tRotL,#tbtn #tRotR{width:46px!important;height:46px!important;font-size:1.1rem!important;opacity:.85}
 #tbtn #tAct{grid-column:1/3;width:76px!important;height:76px!important;font-size:1.05rem}
 #prompt{bottom:150px!important;max-width:calc(100vw - 40px);white-space:normal;text-align:center;font-size:.85rem;padding:7px 14px}
 #prompt kbd{display:none}
}
"""
_v('</style>',V22+'</style>')
_v("v3.z<1&&d<(isDone?10:34)&&Math.abs(v3.x)<1.05&&Math.abs(v3.y)<1.05;","v3.z<1&&d<(isDone?10:34)&&Math.abs(v3.x)<1.05&&Math.abs(v3.y)<1.05; let show=show0;")
_v("const show=vis&&started&&!cine","const show0=vis&&started&&!cine")
_v("  const cards=inv.map(k=>`<button type=\"button\" class=\"ev\" data-k=","  const cards=inv.filter(k=>!['matches','lamp','lamplit','key','lens','gear'].includes(k)).map(k=>`<button type=\"button\" class=\"ev\" data-k=")
_v('</style>',r"""
#evid .ev{display:grid;grid-template-columns:auto 1fr;column-gap:10px;align-items:center;text-align:left}
#evid .ev svg{grid-row:1/3}
@media (max-width:760px){
 #evid{grid-template-columns:1fr!important;gap:6px!important}
 #evid .ev{padding:8px 10px!important}
 #evid .ev svg{width:34px;height:34px}
 #evid .ev small{font-size:.72rem}
 .slots{grid-template-columns:repeat(auto-fill,minmax(64px,1fr))!important;gap:6px}
 .slot{font-size:.62rem!important}
 .slot svg{width:32px;height:32px}
 .btab{padding:5px 10px!important;font-size:.82rem}
 .book .page{padding:12px;min-height:0}
}
</style>""")

# ===== 조사 키: E·Enter·F, 안내 문구를 눌러도 조사 =====
_v("pr.innerHTML=`<kbd>E</kbd>${near.o.who} · ${near.o.verb}`","pr.innerHTML=`<kbd>E</kbd><kbd class=\"k2\">Enter</kbd>${near.o.who} · ${near.o.verb}<span class=\"pclk\"> · 눌러서 조사</span>`")
_v("if(e.code==='KeyE'||e.code==='Enter') interact();","if(e.code==='KeyE'||e.code==='Enter'||e.code==='NumpadEnter'||e.code==='KeyF') interact();")
_v('</style>','#prompt{pointer-events:auto;cursor:pointer} #prompt:hover{background:rgba(226,178,87,.18)} #prompt .pclk{color:var(--muted);font-weight:400} @media (pointer:coarse){#prompt .k2,#prompt .pclk{display:none}}</style>')
s=s.replace("$('bNote').onclick","$('prompt').addEventListener('click',e=>{ e.stopPropagation(); if(typeof interact==='function') interact(); }); $('prompt').addEventListener('pointerdown',e=>e.stopPropagation()); $('bNote').onclick",1)
s=s.replace('조사·사용 E','조사 E·Enter·클릭').replace('조사·대화 E','조사 E·Enter·클릭')

# ===== 쿼터뷰를 더 낮게: 기본 21°, 실내 35° =====
_v("D=inS?Math.min(qvD,8):qvD, P=inS?Math.max(qvP,.85):qvP;","D=inS?Math.min(qvD,6.5):qvD, P=inS?Math.max(qvP,.6):qvP;")
_v("look.lerp(v3.set(player.pos.x,player.pos.y+.9,player.pos.z),k); fadeOccluders(); }","look.lerp(v3.set(player.pos.x,player.pos.y+1.3,player.pos.z),k); fadeOccluders(); }")
