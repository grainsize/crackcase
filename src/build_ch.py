"""6~10화 생성: 틀은 ch2.html, 공용 코드는 src/lib, 이야기·추리·현장은 src/chN/case.js 한 파일.
실행: python3 src/build_ch.py 6 7 8 9 10  →  python3 src/build_real.py"""
import re,sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import warnings; warnings.simplefilter('ignore')
from build_ch45 import R,between,QUIZ
def one(s,a,b): assert a in s,a[:70]; return s.replace(a,b)
def build(n):
    t=R(f'src/ch{n}/case.js'); P=re.split(r'/\*==(\w+)==\*/',t); S={P[i]:P[i+1].strip()+'\n' for i in range(1,len(P),2)}; m=json.loads(S['META']); L=lambda f:R('src/lib/'+f).strip()+'\n'; s=R('ch2.html')
    s=re.sub(r'<script>window\.REAL_CFG=.*?</script>',lambda _:'<script>window.REAL_CFG='+json.dumps(m['real'])+'</script>',s); s=s.replace('js/real2.js','js/real6.js')
    T=f"재료 탐정 {n}화"; s=re.sub(r'<title>.*?</title>',f"<title>{T} {m['name']}</title>",s); s=re.sub(r'<meta name="description" content=".*?">',f"<meta name=\"description\" content=\"{m['desc']}\">",s)
    s=re.sub(r'<meta property="og:title" content=".*?">',f"<meta property=\"og:title\" content=\"{T} · {m['name']}\">",s); s=re.sub(r'<meta property="og:description" content=".*?">',f"<meta property=\"og:description\" content=\"{m['desc']}\">",s)
    s=s.replace('img/og2.jpg',f'img/og{n}.jpg').replace('crackcase.web.app/ch2.html',f'crackcase.web.app/ch{n}.html').replace('localStorage.getItem("mt-done-1")!=="1"',f'localStorage.getItem("mt-done-{n-1}")!=="1"').replace('index.html#locked-2',f'index.html#locked-{n}')
    s=re.sub(r'<div class="eb">재료 탐정 · 사건 02</div>.*?<div class="diff"',lambda _:f'<div class="eb">재료 탐정 · 사건 {n:02d}</div>\n    <h1>{m["name"]}</h1>\n    <p class="sub">{m["sub"]}</p>\n    <p>{m["lead"]}</p>\n    <div class="diff"',s,flags=re.S)
    s=re.sub(r'(data-d="e" role="radio"><b>공학도</b><small>).*?(</small>)',lambda q:q.group(1)+m['eng']+q.group(2),s)
    a=re.search(r'(<div[^>]*>)사건 02 · [^<]*(</div>)\s*(<[^>]*>)[^<]*(</)',s); s=s[:a.start()]+f'{a.group(1)}사건 {n:02d} · {m["when"]}{a.group(2)}{a.group(3)}{m["name"]}{a.group(4)}'+s[a.end():]
    ui=s[s.index('const has = k =>'):s.index('/* ===== 자물쇠: 순서')]
    s=between(s,'/* ================= 게임 상태','/* ================= 청문회: 증거 제시','/* ================= 게임 상태 ================= */\nconst CH='+str(n)+';\n'+L('logic_pre.js')+S['PRE']+ui+QUIZ+L('logic_post.js')+S['GAMES']+S['HEAR']+'\n')
    s=between(s,'/* ================= 2화 세계','/* ================= 캐릭터 =',f'/* ================= {n}화 세계 ================= */\n'+S['LOOK']+L('world.js')+S['WORLD']+'\n')
    s=between(s,"place('Barrel.glb',12.6",'const spots = OBJS',L('people.js')+S['PEOPLE'])
    s=between(s,'const SHOTS=[','let cine=null;',S['SHOTS']); s=between(s,'const OBS=[','const INSP_D=',S['OBS']); s=re.sub(r'const INSP_D=.*?;\n','const INSP_D=1.15, INSP_SW=.7, INSP_V=.4;\n',s,count=1)
    s=one(s,'<div class="eb">청문회 · ${hearIdx','<div class="eb">'+m['court']+' · ${hearIdx')
    s=one(s,"player.pos.x=Math.max(-14,Math.min(34.9,player.pos.x)); player.pos.z=Math.max(-76,Math.min(76,player.pos.z));",'CLAMP(player.pos);')
    s=one(s,"footstep(player.pos.x<9.6||(player.pos.x<11.5&&player.pos.z>-40&&player.pos.z<-23))",'footstep(false)')
    s=one(s,"camPos.set(Math.sin(a)*62+8,20+Math.sin(t*.2)*2,ZB+Math.cos(a)*62); look.set(0,5,ZB);",'ORBIT(a,t);')
    s=one(s,"'손전등으로 비춘 파단면'","'"+m['insT']+"'"); s=s.replace('조수 르블랑의 쪽지','조수의 쪽지'); s=one(s,'V자 꼭짓점이 어느 쪽을 가리키는지 다시 보자.',m['insH']); s=one(s,"torch.visible=!has('torch')","torch.visible=!has('loupe')"); s=one(s,"give('sketch')","give('origin')")
    s=s.replace("const KEY='mt-save-2'",f"const KEY='mt-save-{n}'"); r=re.search(r"try\{ (if\(flags\.toolbox\).*?) \}catch\(e\)\{ console\.warn\('restore',e\); \}",s,re.S)
    s=s.replace(r.group(1),"if(flags.toolbox){ openToolbox(); toolLid.userData.torch.visible=false; } if(flags.chest){ chestOpenT=0; chestLid.userData.lock.visible=false; }")
    open(f'ch{n}.html','w',encoding='utf-8').write(s); print(f'ch{n}.html',len(s))
    for w in ('르블랑','리버티','손전등','스케넥'):
        if w in s and w not in t: print('  남은 말:',w)
if __name__=='__main__':
    for x in sys.argv[1:]: build(int(x))
