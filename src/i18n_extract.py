import re, json, sys
H=r'가-힣ㄱ-ㆎ'
# 한글이 들어간 덩어리: 따옴표, 백틱, <, >, ${, } 에서 끊는다
PAT=re.compile(r'[^\'"`<>{}\\\n]*['+H+r'][^\'"`<>{}\\\n]*')
def spans(s):
    out=[]
    for m in PAT.finditer(s):
        t=m.group(0); lead=len(t)-len(t.lstrip()); t2=t.strip()
        # 앞뒤 구두점·공백 정리
        if t2 and re.search('['+H+']',t2): out.append(t2)
    return out
if __name__=='__main__':
    allsp={}
    for f in sys.argv[1:]:
        s=open(f,encoding='utf-8').read()
        # 주석 제거(/* */)
        s=re.sub(r'/\*.*?\*/','',s,flags=re.S)
        for t in spans(s): allsp[t]=allsp.get(t,0)+1
    keys=sorted(allsp,key=len,reverse=True)
    print(len(keys), sum(len(k) for k in keys))
    json.dump(keys,open('/home/claude/i18n_keys.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
