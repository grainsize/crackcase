"""실사 층 묶기: 공용 조각 + 화별 조각 → js/real.js(1화), js/real2.js, js/real3.js"""
import os
os.chdir(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
D='src/real_layer/'
for n,out in((1,'real'),(2,'real2'),(3,'real3'),(4,'real4'),(5,'real5'),('x','real6')):
    P=['a_base','b_material',f'ch{n}_scene','c_dress','d_helpers','d2_nature',f'ch{n}_world','e_people','f_prop',f'ch{n}_end','d3_batch','g_post']
    if not all(os.path.exists(D+p+'.js') for p in P): continue
    open(f'js/{out}.js','w').write('\n'.join(open(D+p+'.js').read().rstrip('\n') for p in P)+'\n'); print(out)
# 고친 파일을 브라우저가 옛 저장본으로 쓰지 않도록 주소에 판 번호를 붙인다
import re,glob,hashlib
h=hashlib.md5()
for f in sorted(glob.glob('js/real*.js')+glob.glob('real/ch/meta.json')+glob.glob('real/*.json')+glob.glob('real/*.bin')): h.update(open(f,'rb').read())
v=h.hexdigest()[:8]
for f in glob.glob('ch[0-9]*.html'):
    s=open(f,encoding='utf-8').read(); n=re.sub(r'(js/real(?:_pre|\d)?\.js)(\?v=\w+)?"',r'\1?v='+v+'"',s)
    n=re.sub(r'<script>window\.REAL_VER="\w+"</script>\n','',n); n=n.replace('<script src="js/real_pre.js','<script>window.REAL_VER="'+v+'"</script>\n<script src="js/real_pre.js',1)
    if n!=s: open(f,'w',encoding='utf-8').write(n)
print('판',v)

# 첫 화면과 판정 화면에 '실제 기록'(record.html) 단추를 넣는다
LB={'':'실제 기록','en':'The record','zh':'真实记录','ja':'実際の記録'}
for f in glob.glob('ch[0-9]*.html'):
    m=re.match(r'ch(\d+)(?:\.(\w+))?\.html',f); l=m[2] or ''; s=open(f,encoding='utf-8').read()
    n=re.sub(r'<a class="btnlink ghost" href="record\.html[^>]*>[^<]*</a>','',s)
    n,k=re.subn(r'(<a class="btnlink ghost" href="index(?:\.\w+)?\.html">[^<]*</a>)',lambda q:f'<a class="btnlink ghost" href="record.html?n={m[1]}">{LB[l]}</a>'+q[1],n)
    if k!=2: print('기록 단추 수 확인',f,k)
    if n!=s: open(f,'w',encoding='utf-8').write(n)

# 그림 주소에도 판 번호를 붙인다
iv=hashlib.md5(b''.join(open(f,'rb').read() for f in sorted(glob.glob('img/*.jpg')))).hexdigest()[:8]
s=open('record.html',encoding='utf-8').read(); s=re.sub(r"const IV='\w+'","const IV='"+iv+"'",s); open('record.html','w',encoding='utf-8').write(s)
for f in glob.glob('index*.html'):
    s=open(f,encoding='utf-8').read(); s=re.sub(r"(['\"/])(c\d+\.jpg)(\?v=\w+)?",r"\1\2?v="+iv,s); open(f,'w',encoding='utf-8').write(s)
