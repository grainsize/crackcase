"""실사 층 묶기: 공용 조각 + 화별 조각 → js/real.js(1화), js/real2.js, js/real3.js"""
import os
os.chdir(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
D='src/real_layer/'
for n,out in((1,'real'),(2,'real2'),(3,'real3')):
    P=['a_base','b_material',f'ch{n}_scene','c_dress','d_helpers',f'ch{n}_world','e_people','f_prop',f'ch{n}_end','g_post']
    if not all(os.path.exists(D+p+'.js') for p in P): continue
    open(f'js/{out}.js','w').write('\n'.join(open(D+p+'.js').read().rstrip('\n') for p in P)+'\n'); print(out)
