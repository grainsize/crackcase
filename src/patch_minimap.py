# 미니맵(오른쪽 위, 시점 방향이 위) + M 키/누르면 큰 지도
MM_CSS = """<style>
#mmap{position:fixed;right:14px;top:100px;width:150px;height:150px;border-radius:50%;z-index:6;cursor:pointer;
 background:rgba(14,18,22,.72);box-shadow:0 0 0 2px rgba(226,178,87,.75),0 4px 16px rgba(0,0,0,.45)}
#mmapBig{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:rgba(6,8,10,.72)}
#mmapBig canvas{max-width:94vw;max-height:84vh;border-radius:14px;box-shadow:0 0 0 2px rgba(226,178,87,.8),0 10px 40px rgba(0,0,0,.6);background:#141a1f}
#mmapBig .cap{position:absolute;bottom:4vh;left:0;right:0;text-align:center;color:#e8dcc0;font:600 14px/1.4 var(--body,sans-serif)}
@media (max-width:760px),(pointer:coarse){#mmap{width:96px;height:96px;right:10px}}
#mmapBig .cap{padding:0 16px} @media (max-width:760px){#mmapBig .cap{font-size:12px;bottom:2vh}}
</style>"""
MM_JS = r"""<script>
(function(){
  const cv=document.createElement('canvas'); cv.id='mmap'; cv.hidden=true; cv.title='지도 (M)'; cv.setAttribute('aria-label','지도 크게 보기'); document.body.appendChild(cv);
  const ctx=cv.getContext('2d'); let big=null, lastT=0, B=null;
  const heading=()=> (typeof fp!=='undefined'&&fp)? player.yaw+Math.PI : camYaw;
  function bounds(){ if(B) return B; let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9; const add=(x,z)=>{x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z);};
    for(const s of spots) add(s.x,s.z); add(player.pos.x,player.pos.z); B={x0:x0-6,x1:x1+6,z0:z0-6,z1:z1+6}; return B; }
  function draw(g,W,H,cx,cz,scale,clipR,labels){
    const c=heading(), Fx=-Math.sin(c), Fz=-Math.cos(c), Rx=Math.cos(c), Rz=-Math.sin(c), ox=W/2, oy=H/2;
    const P=(x,z)=>{ const dx=x-cx, dz=z-cz; return [ox+(dx*Rx+dz*Rz)*scale, oy-(dx*Fx+dz*Fz)*scale]; };
    g.clearRect(0,0,W,H); g.save();
    if(clipR){ g.beginPath(); g.arc(ox,oy,clipR,0,7); g.clip(); g.fillStyle='rgba(14,18,22,.72)'; g.fill(); }
    g.fillStyle='rgba(170,180,186,.38)';
    for(const k of colliders){ if(k.r>=6) continue; const [sx,sy]=P(k.x,k.z); const r=Math.max(1.2,k.r*scale); if(sx<-r||sy<-r||sx>W+r||sy>H+r) continue; g.beginPath(); g.arc(sx,sy,r,0,7); g.fill(); }
    const t=performance.now()/1000; g.font=(labels?'600 13px ':'600 10px ')+getComputedStyle(document.body).fontFamily; g.textAlign='center';
    const live=[]; for(const s of spots){ let v=false,d=false; try{ v=s.o.show(); d=s.o.done(); }catch(e){} if(v) live.push([s,d]); }
    for(const [s,d] of live){ if(!d) continue; const [sx,sy]=P(s.x,s.z); g.fillStyle='rgba(150,160,150,.55)'; g.beginPath(); g.arc(sx,sy,labels?4:2.5,0,7); g.fill(); }
    const placed=[]; for(const [s,d] of live){ if(d) continue; let [sx,sy]=P(s.x,s.z); let edge=false;
      if(clipR){ const dx=sx-ox, dy=sy-oy, L=Math.hypot(dx,dy); if(L>clipR-7){ sx=ox+dx/L*(clipR-7); sy=oy+dy/L*(clipR-7); edge=true; } }
      const pr=(labels?6:4)+Math.sin(t*4+s.x)*1.2; g.fillStyle='#e2b257'; g.strokeStyle='rgba(0,0,0,.7)'; g.lineWidth=1.5;
      g.beginPath(); if(edge){ g.arc(sx,sy,3,0,7); } else g.arc(sx,sy,pr,0,7); g.fill(); g.stroke();
      if(labels){ const tx=s.o.t, w=g.measureText(tx).width+6, h=16; let ok=null;
        for(const [dx,dy] of [[0,-11],[0,22],[w/2+10,5],[-w/2-10,5],[0,-27],[0,38]]){ const r=[sx+dx-w/2,sy+dy-h+4,w,h]; if(!placed.some(q=>r[0]<q[0]+q[2]&&q[0]<r[0]+r[2]&&r[1]<q[1]+q[3]&&q[1]<r[1]+r[3])){ ok=[dx,dy,r]; break; } }
        if(!ok){ const r=[sx-w/2,sy-11-h+4,w,h]; ok=[0,-11,r]; } placed.push(ok[2]);
        g.lineWidth=3.5; g.strokeStyle='rgba(10,12,14,.9)'; g.strokeText(tx,sx+ok[0],sy+ok[1]); g.fillStyle='#f3e6c4'; g.fillText(tx,sx+ok[0],sy+ok[1]); } }
    // 주인공
    const [px,py]=P(player.pos.x,player.pos.z), fx=Math.sin(player.yaw), fz=Math.cos(player.yaw), a=Math.atan2((fx*Rx+fz*Rz),(fx*Fx+fz*Fz));
    g.translate(px,py); g.rotate(a); g.fillStyle='#7fd3ff'; g.strokeStyle='#08121a'; g.lineWidth=1.5; const k=labels?1.6:1;
    g.beginPath(); g.moveTo(0,-8*k); g.lineTo(5.5*k,6*k); g.lineTo(0,3*k); g.lineTo(-5.5*k,6*k); g.closePath(); g.fill(); g.stroke(); g.restore();
    if(clipR){ g.save(); g.strokeStyle='rgba(226,178,87,.35)'; g.setLineDash([2,3]); g.beginPath(); g.arc(ox,oy,clipR*.5,0,7); g.stroke(); g.restore(); }
  }
  function openBig(){ if(big) return closeBig(); big=document.createElement('div'); big.id='mmapBig';
    const W=Math.min(innerWidth*.94,900), H=Math.min(innerHeight*.8,700), c2=document.createElement('canvas'), dpr=Math.min(2,devicePixelRatio||1);
    c2.width=W*dpr; c2.height=H*dpr; c2.style.width=W+'px'; c2.style.height=H+'px'; big.appendChild(c2);
    const cap=document.createElement('div'); cap.className='cap'; cap.textContent=matchMedia('(pointer:coarse)').matches?'금색 점: 아직 조사할 곳 · 파란 화살표: 나 · 아무 곳이나 누르면 닫힘':'금색 점: 아직 조사할 곳 · 파란 화살표: 나 · 닫기: M 또는 아무 곳이나 누르기'; big.appendChild(cap);
    big.onclick=closeBig; document.body.appendChild(big); big._c=c2; big._dpr=dpr; big._W=W; big._H=H; }
  function closeBig(){ if(big){ big.remove(); big=null; } try{ $('gl').focus(); }catch(e){} }
  window.toggleMap=openBig;
  cv.addEventListener('click',e=>{ e.stopPropagation(); openBig(); }); cv.addEventListener('pointerdown',e=>e.stopPropagation());
  addEventListener('keydown',e=>{ if(e.code==='KeyM'&&e.target.tagName!=='INPUT'&&(big||($('modal').hidden&&!cine&&started))){ openBig(); e.preventDefault(); } else if(big&&e.code==='Escape') closeBig(); });
  function frame(now){ requestAnimationFrame(frame);
    const on=typeof started!=='undefined'&&started&&!cine&&!insp&&$('top')&&!$('top').hidden; cv.hidden=!on; if(!on){ if(big) closeBig(); return; }
    if(now-lastT<90) return; lastT=now;
    const br=$('btns')&&!$('btns').hidden?$('btns').getBoundingClientRect():null, tr=$('top')?$('top').getBoundingClientRect():null; const sz=cv.clientWidth;
    let top=br&&br.width?br.bottom+10:100; if(tr&&tr.width&&tr.right>innerWidth-sz-20&&tr.bottom+8>top) top=tr.bottom+8; cv.style.top=top+'px';
    const dpr=Math.min(2,devicePixelRatio||1); if(cv.width!==sz*dpr){ cv.width=sz*dpr; cv.height=sz*dpr; }
    ctx.setTransform(dpr,0,0,dpr,0,0); draw(ctx,sz,sz,player.pos.x,player.pos.z,sz/56,sz/2-1,false);
    if(big){ const b=bounds(), c=big._c, g=c.getContext('2d'); g.setTransform(big._dpr,0,0,big._dpr,0,0);
      const cx=(b.x0+b.x1)/2, cz=(b.z0+b.z1)/2, R=Math.hypot(b.x1-b.x0,b.z1-b.z0)/2; const sc=Math.min(big._W,big._H)/(2*R);
      g.fillStyle='#141a1f'; g.fillRect(0,0,big._W,big._H); draw(g,big._W,big._H,cx,cz,sc,0,true); }
  }
  requestAnimationFrame(frame);
})();
</script>"""
assert s.count('</body>')==1
s=s.replace('</head>', MM_CSS+'\n</head>',1).replace('</body>', MM_JS+'\n</body>',1)
s=s.replace("['top','btns','tbtn','stick']","['top','btns','tbtn','stick','mmap']")
