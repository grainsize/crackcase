# 3화: 끊어진 선미 단면을 판자 상자 대신 얇은 강판이 찢겨 휜 모습으로
_i=s.index("/* 끊어진 뒤쪽: 어두운 속과 찢긴 갑판층 */"); _j=s.index("/* 현창 */",_i)
s=s[:_i]+r'''/* 끊어진 뒤쪽: 어두운 속, 얇은 강판이 찢겨 휜 갑판층과 옆판 */
{ const D=dk(0); const cap=mesh(new T.PlaneGeometry(28,D+6),mDark,0,(D-6)/2,2.4,scene); cap.castShadow=false;
  const mTorn=new T.MeshStandardMaterial({color:0x3a2a20,metalness:.45,roughness:.85,side:T.DoubleSide}), mEdge=new T.MeshStandardMaterial({color:0x2b221c,metalness:.6,roughness:.5,side:T.DoubleSide});
  const sheet=(pts,mat)=>{ const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(pts,3)); g.computeVertexNormals(); const m=new T.Mesh(g,mat); m.castShadow=true; m.receiveShadow=true; scene.add(m); return m; };
  /* 갑판층: 안쪽(z=1.6)에서 튀어나와 끝이 지그재그로 찢기고 아래로 처진 얇은 판 */
  for(const y0 of[D,D-3.2,D-6.4,D-9.6,D-12.8]){ const P=[], E=[], N=28; let prev=null;
    for(let i=0;i<=N;i++){ const x=-13.6+27.2*i/N, reach=.4+Math.abs(Math.sin(i*1.3+y0))*1.6+rr(0,.5), droop=-reach*reach*rr(.08,.22), z1=1.0-reach, cur=[x,y0+rr(-.05,.05),z1,y0+droop];
      if(prev){ P.push(prev[0],y0,1.6, x,y0,1.6, x,cur[3],cur[2], prev[0],y0,1.6, x,cur[3],cur[2], prev[0],prev[3],prev[2]);
        E.push(prev[0],prev[3],prev[2], x,cur[3],cur[2], x,cur[3]-.05,cur[2], prev[0],prev[3],prev[2], x,cur[3]-.05,cur[2], prev[0],prev[3]-.05,prev[2]); }
      prev=cur; }
    sheet(P,mTorn); sheet(E,mEdge); }
  /* 옆판: 위아래로 지그재그 찢긴 가장자리가 바깥으로 조금 젖혀진 얇은 강판 */
  for(const s2 of[-1,1]){ const P=[], E=[], N=24; let prev=null;
    for(let i=0;i<=N;i++){ const y=-3+(D+3)*i/N, reach=.3+Math.abs(Math.sin(i*1.7+s2))*1.3+rr(0,.4), flare=reach*rr(.05,.25), cur=[y,1.0-reach,flare];
      if(prev){ const x0=s2*14.05, xa=s2*(14.05+prev[2]), xb=s2*(14.05+cur[2]);
        P.push(x0,prev[0],1.6, x0,y,1.6, xb,y,cur[1], x0,prev[0],1.6, xb,y,cur[1], xa,prev[0],prev[1]);
        E.push(xa,prev[0],prev[1], xb,y,cur[1], xb-s2*.05,y,cur[1], xa,prev[0],prev[1], xb-s2*.05,y,cur[1], xa-s2*.05,prev[0],prev[1]); }
      prev=cur; }
    sheet(P,mTorn); sheet(E,mEdge); }
  for(let i=0;i<9;i++){ const x=rr(-12,12), y=D-rr(1,10); rope(V(x,y,1.2),V(x+rr(-1.5,1.5),y-rr(3,7),rr(-.6,.6)),rr(.025,.05),mRustD); } }
'''+s[_j:]
