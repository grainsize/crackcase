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
