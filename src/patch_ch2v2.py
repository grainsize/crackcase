# 2화 v2 전용 패치
import re as _re
s=s.replace('<span id="timer">15:00</span>','<span id="timer">30:00</span>')
s=_re.sub(r'(<p class="sub">)1943년 1월, 미국 서부의 한 조선소.*?(</p>)',r'\g<1>1943년 1월 16일 밤, 미국 오리건주 포틀랜드 스완섬 조선소.\2',s,count=1)
s=_re.sub(r'<p>부두와 갑판을 뒤져.*?</p>','<p>갑판 조각의 무늬로 균열의 출발점을 찾고, 강판 세 장을 여러 온도에서 충격 시험하고, 성분과 조직을 비교하고, 짐 없이도 배가 갈라진 힘을 계산하세요. 제한 시간은 30분. 마지막 청문회에서는 엉터리 주장마다 분석 결과를 내밀어 뒤집어야 합니다.</p>\n    <div class="diff" id="diff" role="radiogroup" aria-label="난이도"><button type="button" data-d="n" role="radio"><b>일반</b><small>그래프와 표에서 읽어 답합니다.</small></button><button type="button" data-d="e" role="radio"><b>공학도</b><small>결정립 번호와 임계 균열 길이를 계산합니다.</small></button></div>',s,count=1)
s=s.replace("s:'제한 시간은 15분. 단서를 모으고, 자물쇠를 풀고, 배가 갈라진 이유를 밝혀라.'}","s:'제한 시간은 30분. 강판이 왜 유리처럼 깨졌는지 밝혀라.'}")
s=s.replace('<h1>두 동강 난 리버티선</h1>','<h1>두 동강 난 스케넥터디호</h1>')
# 현문 사다리: 부두 계선주가 사다리 아래를 막고, 착지대 난간이 사다리 끝을 막던 문제
_v("lathe([[.28,0],[.24,.35],[.32,.45],[.32,.55],[0,.56]],mIron,10.25,PIER,z,scene,14); col(10.25,z,.4);","if(z>-42&&z<-22) continue; lathe([[.28,0],[.24,.35],[.32,.45],[.32,.55],[0,.56]],mIron,10.25,PIER,z,scene,14); col(10.25,z,.4);")
_v("for(const z of[GW1,-23]) box(GWX1-8.1,.06,.06,mIron,(GWX1+8.1)/2,GWY+1,z,scene);","box(GWX0-8.1,.06,.06,mIron,(GWX0+8.1)/2,GWY+1,GW1,scene); box(GWX1-8.1,.06,.06,mIron,(GWX1+8.1)/2,GWY+1,-23,scene);")
s=s.replace('두 동강 난 리버티선','두 동강 난 스케넥터디호').replace('사건 02 · 1943년 1월 새벽 조선소 의장 안벽','사건 02 · 1943년 1월 16일 밤 · 스완섬 의장 안벽')
# ===== 갈라진 면: 판자 같던 상자 대신 얇은 강판 단면(벽개면)과 빈 선체 속 =====
_i=s.index("  const capAt=(zc,dir,jag)=>{"); _j=s.index("  /* 틈 안쪽의 늑골 */",_i)
s=s[:_i]+r'''  const capAt=(zc,dir,jag)=>{ const pts=sectionPts(zc), sh=new T.Shape();
    pts.forEach((p,i)=>{ i?sh.lineTo(p[0]*.97,p[1]):sh.moveTo(p[0]*.97,p[1]); }); sh.closePath();
    const cm=mesh(new T.ShapeGeometry(sh),jag?mDarkIn:mBulw,0,0,(zc-ZB)-dir*(jag?2.2:0),grp); if(dir<0) cm.rotation.y=Math.PI; cm.castShadow=false; return pts; };
  if(isAft) capAt(z0,-1,false);
  const pts=capAt(isAft?z1:z0, isAft?1:-1, true), dir=isAft?1:-1, zc=(isAft?z1:z0)-ZB;
  /* 찢어진 강판: 선체 껍질 두께(약 2.5 cm)만큼의 단면이 지그재그로 이어진다 */
  { let cx=0, cy=0; pts.forEach(p=>{ cx+=p[0]; cy+=p[1]; }); cx/=pts.length; cy/=pts.length;
    const F=[], S=[], seg=[], TH=.03;
    for(let i=0;i<pts.length;i++){ const a=pts[i], b=pts[(i+1)%pts.length], L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.ceil(L/.35));
      for(let k=0;k<n;k++) seg.push([a[0]+(b[0]-a[0])*k/n, a[1]+(b[1]-a[1])*k/n]); }
    const Z=seg.map((p,i)=>zc+dir*(.12+.16*Math.sin(i*.9)+.12*Math.sin(i*2.3+1)+rr(-.05,.05)));
    const IN=seg.map(p=>{ const dx=cx-p[0], dy=cy-p[1], l=Math.hypot(dx,dy)||1; return [p[0]+dx/l*TH, p[1]+dy/l*TH]; });
    const q=(A,P,B,C,D)=>A.push(...P(B),...P(C),...P(D));
    for(let i=0;i<seg.length;i++){ const j=(i+1)%seg.length, o1=[seg[i][0],seg[i][1],Z[i]], o2=[seg[j][0],seg[j][1],Z[j]], i1=[IN[i][0],IN[i][1],Z[i]], i2=[IN[j][0],IN[j][1],Z[j]];
      const I=x=>x; F.push(...o1,...i1,...i2, ...o1,...i2,...o2);
      const b1=[seg[i][0],seg[i][1],zc], b2=[seg[j][0],seg[j][1],zc], c1=[IN[i][0],IN[i][1],zc], c2=[IN[j][0],IN[j][1],zc];
      S.push(...b1,...o1,...o2, ...b1,...o2,...b2, ...c1,...i2,...i1, ...c1,...c2,...i2); }
    const gF=new T.BufferGeometry(); gF.setAttribute('position',new T.Float32BufferAttribute(F,3)); gF.computeVertexNormals();
    const gS=new T.BufferGeometry(); gS.setAttribute('position',new T.Float32BufferAttribute(S,3)); gS.computeVertexNormals();
    const face=new T.Mesh(gF,new T.MeshStandardMaterial({color:0xaeb4b8,metalness:.85,roughness:.28,side:T.DoubleSide})); face.castShadow=true; grp.add(face);
    const skin=new T.Mesh(gS,new T.MeshStandardMaterial({color:0x5b6368,metalness:.35,roughness:.6,side:T.DoubleSide})); skin.castShadow=true; grp.add(skin); }
'''+s[_j:]
