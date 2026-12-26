"""4·5화 생성: 2화 완성본(ch2.html)을 틀로 쓰고 이야기·추리·현장만 src/chN/*.js 로 바꾼다.
실행: python3 src/build_ch45.py 4 5  →  이어서 python3 src/build_real.py"""
import re,sys,os,json
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
R=lambda p:open(p,encoding='utf-8').read()
def between(s,a,b,new):
    i=s.index(a); j=s.index(b,i+len(a)); return s[:i]+new+s[j:]
QUIZ=r'''
/* ===== 문제 묶음: 여러 고르기 문항을 한꺼번에 확인 ===== */
const sel=(id,label,opts)=>`<label style="display:block;margin:8px 0">${label} <select id="${id}"><option value="">고르기</option>${opts.map((o,i)=>`<option value="${i}">${o}</option>`).join('')}</select></label>`;
function quiz(o){ const qs=o.qs.filter(q=>!q[4]||ENG());
  openModal(`<div class="eb">${o.eb}</div><h2>${o.h}</h2>${o.body}${qs.map(q=>sel(q[0],q[1],q[2])).join('')}<p id="lockmsg" class="src" role="status">${o.note||'틀리면 20초가 줄어듭니다.'}</p><div class="row"><button type="button" id="qOk">${o.btn||'기록하기'}</button><button class="ghost" data-close type="button">물러나기</button></div>`,'paper wide'); if(o.init) o.init();
  $('qOk').onclick=()=>{ const v=qs.map(q=>$(q[0]).value); if(v.some(x=>x==='')) return $('lockmsg').textContent='모두 골라 주세요.';
    const bad=qs.findIndex((q,i)=>+v[i]!==q[3]); if(bad>=0) return penalty(20,(o.hint&&o.hint[qs[bad][0]])||'다시 살펴보세요. (20초 줄어듦)');
    closeModal(); o.ok(); }; }
'''
def build(n):
    D=f'src/ch{n}/'; m=json.loads(R(D+'meta.json')); s=R('ch2.html')
    for k,v in (('REAL_CFG',None),):
        s=re.sub(r'<script>window\.REAL_CFG=.*?</script>','<script>window.REAL_CFG='+m['real']+'</script>',s)
    s=s.replace('js/real2.js',f'js/real{n}.js')
    # 머리말
    s=re.sub(r'<title>.*?</title>',f"<title>재료 탐정 {n}화 {m['name']}</title>",s)
    s=re.sub(r'<meta name="description" content=".*?">',f"<meta name=\"description\" content=\"{m['desc']}\">",s)
    s=re.sub(r'<meta property="og:title" content=".*?">',f"<meta property=\"og:title\" content=\"재료 탐정 {n}화 · {m['name']}\">",s); s=re.sub(r'<meta property="og:description" content=".*?">',f"<meta property=\"og:description\" content=\"{m['desc']}\">",s)
    s=s.replace('img/og2.jpg',f'img/og{n}.jpg').replace('crackcase.web.app/ch2.html',f'crackcase.web.app/ch{n}.html')
    s=s.replace('localStorage.getItem("mt-done-1")!=="1"',f'localStorage.getItem("mt-done-{n-1}")!=="1"').replace('index.html#locked-2',f'index.html#locked-{n}')
    s=re.sub(r'<div class="eb">재료 탐정 · 사건 02</div>.*?<div class="diff"',lambda _:f'<div class="eb">재료 탐정 · 사건 {n:02d}</div>\n    <h1>{m["name"]}</h1>\n    <p class="sub">{m["sub"]}</p>\n    <p>{m["lead"]}</p>\n    <div class="diff"',s,flags=re.S)
    s=re.sub(r'(data-d="e" role="radio"><b>공학도</b><small>).*?(</small>)',lambda q:q.group(1)+m['eng']+q.group(2),s)
    a=re.search(r'(<div[^>]*>)사건 02 · [^<]*(</div>)\s*(<[^>]*>)[^<]*(</)',s); assert a; s=s[:a.start()]+f'{a.group(1)}사건 {n:02d} · {m["when"]}{a.group(2)}{a.group(3)}{m["name"]}{a.group(4)}'+s[a.end():]
    # 추리
    i=s.index('const has = k =>'); j=s.index('/* ===== 자물쇠: 순서'); ui=s[i:j]; L=R(D+'logic.js'); pre,games=L.split('/*====GAMES====*/')
    s=between(s,'/* ================= 게임 상태','/* ================= 청문회: 증거 제시','/* ================= 게임 상태 ================= */\n'+pre.strip()+'\n'+ui+QUIZ+games.strip()+'\n'+R(D+'hear.js').strip()+'\n\n')
    # 현장
    s=between(s,'/* ================= 2화 세계','/* ================= 캐릭터 =',R(D+'world.js').strip()+'\n\n')
    s=between(s,"place('Barrel.glb',12.6",'const spots = OBJS',R(D+'people.js').strip()+'\n')
    s=between(s,'const SHOTS=[','let cine=null;',m_js(D,'SHOTS')); s=between(s,'const OBS=[','const INSP_D=',m_js(D,'OBS')); s=re.sub(r'const INSP_D=.*?;\n',m['insp']+'\n',s,1)
    for a,b in m['rep']:
        assert s.count(a)>=1,(n,a[:70]); s=s.replace(a,b)
    s=s.replace("const KEY='mt-save-2'",f"const KEY='mt-save-{n}'")
    rest=re.search(r"try\{ (if\(flags\.toolbox\).*?) \}catch\(e\)\{ console\.warn\('restore',e\); \}",s,re.S); s=s.replace(rest.group(1),m['restore'])
    open(f'ch{n}.html','w',encoding='utf-8').write(s); print(f'ch{n}.html',len(s))
def m_js(D,k):
    t=R(D+'text.js'); i=t.index('/*'+k+'*/')+len(k)+4; j=t.find('/*END*/',i); return t[i:j].strip()+'\n'
if __name__=="__main__":
    for x in sys.argv[1:]: build(int(x))
