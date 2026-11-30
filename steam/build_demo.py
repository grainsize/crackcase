"""재료 탐정 1화 무료 체험판(스팀용) 빌드: 웹 파일을 오프라인 앱 폴더로 모은다."""
import os, re, shutil, glob, sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEMO=os.environ.get('DEMO_DIR','/home/claude/demo')
OUT=os.path.join(DEMO,'app','web')
shutil.rmtree(OUT,ignore_errors=True); os.makedirs(OUT)
for d in ['img','models','fonts','js']: shutil.copytree(os.path.join(ROOT,d),os.path.join(OUT,d))
for f in glob.glob(os.path.join(OUT,'img','c[2-9]*'))+glob.glob(os.path.join(OUT,'img','c1[0-9]*'))+glob.glob(os.path.join(OUT,'img','og[2-3]*')): os.remove(f)
shutil.copy(os.environ.get('THREE','/home/claude/t/three.min.js'),os.path.join(OUT,'js','three.min.js'))
fs=os.path.join(DEMO,'node_modules','@fontsource','noto-serif-kr'); nd=os.path.join(OUT,'fonts','noto'); os.makedirs(os.path.join(nd,'files'))
css=''
for w in ('700','900'):
    c=open(os.path.join(fs,w+'.css'),encoding='utf-8').read()
    c=re.sub(r", url\(\./files/[^)]*\.woff\) format\('woff'\)","",c); css+=c
    for f in glob.glob(os.path.join(fs,'files',f'*-{w}-normal.woff2')): shutil.copy(f,os.path.join(nd,'files'))
open(os.path.join(nd,'noto.css'),'w',encoding='utf-8').write(css)
s=open(os.path.join(ROOT,'ch1.html'),encoding='utf-8').read()
def r(a,b):
    global s
    assert a in s, 'MISSING '+a[:60]; s=s.replace(a,b)
r('<link rel="preconnect" href="https://fonts.googleapis.com">\n','')
r('<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@700;900&display=swap" rel="stylesheet">','<link href="fonts/noto/noto.css" rel="stylesheet">')
r('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>','<script src="js/three.min.js"></script>')
r('<a class="btnlink ghost ib" href="index.html" aria-label="사건 목록">','<a class="btnlink ghost ib" href="ch1.html" aria-label="처음 화면">')
r('<button id="bStart" type="button">현장으로 들어가기</button><a class="btnlink ghost" href="index.html">사건 목록</a>','<button id="bStart" type="button">현장으로 들어가기</button><button class="ghost" type="button" onclick="window.close()">게임 끝내기</button>')
r('<a class="btnlink" href="ch2.html">다음 사건</a><a class="btnlink ghost" href="index.html">사건 목록</a>','')
r("<h3 style=\"margin-top:16px\">실제로는 어떻게 되었나</h3>","<div class=\"fb\" style=\"border-left-color:#8a2418\"><b>체험판은 여기까지입니다</b><br>정식판에서는 두 동강 난 스케넥터디호, 타이타닉의 이음매, 보스턴 당밀 탱크 등 실제 사고 사건이 이어집니다. 스팀에서 찜해 두시면 출시 소식을 받을 수 있습니다.</div><h3 style=\"margin-top:16px\">실제로는 어떻게 되었나</h3>")
s=re.sub(r'<meta property="og:[^>]*>\n?','',s)
s=s.replace('<h1','<div class="demo-badge">무료 체험판</div><h1',1)
s=s.replace('</style>','.demo-badge{display:inline-block;margin:0 0 6px;padding:2px 10px;border:1px solid var(--brass);border-radius:99px;color:var(--brass);font-size:.75rem;letter-spacing:.08em}</style>',1)
assert 'googleapis' not in s and 'cdnjs' not in s
open(os.path.join(OUT,'ch1.html'),'w',encoding='utf-8').write(s)
print('ok',sum(os.path.getsize(os.path.join(a,f)) for a,_,fs2 in os.walk(OUT) for f in fs2)//1024,'KB')
