# 다 끝낸 조사 지점은 이름표·E/Enter 안내·탭 선택에서 빠진다
for a,b in [
  ("if(vis&&d<best){ best=d; near=s; }", "if(vis&&!isDone&&d<best){ best=d; near=s; }"),
  ("const show0=vis&&started", "const show0=vis&&!isDone&&started"),
  ("for(const s of spots){ if(!s.o.show()) continue;", "for(const s of spots){ if(!s.o.show()||s.o.done()) continue;"),
]:
    if 'spots){ if' not in a: assert s.count(a)==1, a
    s=s.replace(a,b)
