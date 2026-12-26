"""실사 층 묶기: 공용 조각 + 화별 조각 → js/real.js(1화), js/real2.js, js/real3.js"""
import os
os.chdir(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
D='src/real_layer/'
for n,out in((1,'real'),(2,'real2'),(3,'real3'),(4,'real4'),(5,'real5'),('x','real6')):
    P=['a_base','b_material',f'ch{n}_scene','c_dress','d_helpers',f'ch{n}_world','e_people','f_prop',f'ch{n}_end','g_post']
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
