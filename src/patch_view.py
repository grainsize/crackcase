# 시점 3단계: 쿼터뷰 → 등 뒤 → 1인칭 (쿼터뷰가 있는 화만)
if 'const QV=true;' in s:
    s=s.replace('const QV=true;','let QV=true;',1)
    old="function toggleView(){ fp=!fp; if(!fp){ player.g.visible=true; camYaw=player.yaw+Math.PI; } camPitch=.2; const b=$('bView'); if(b){ b.querySelector('.bl').textContent=fp?'3인칭':'1인칭'; b.setAttribute('aria-pressed',fp); } }"
    assert s.count(old)==1
    new="""function toggleView(){ const m=fp?0:(QV?1:2); /* 0 쿼터뷰, 1 등 뒤, 2 1인칭 */
  if(m===0){ fp=false; QV=true; player.g.visible=true; qvT=qvYaw=camYaw; }
  else if(m===1){ fp=false; QV=false; player.g.visible=true; camYaw=player.yaw+Math.PI; camPitch=.2; try{ PATH=null; tapMark.visible=false; }catch(e){} }
  else { fp=true; camPitch=.2; }
  const name=m===0?'쿼터뷰':m===1?'등 뒤':'1인칭', b=$('bView'); if(b){ b.querySelector('.bl').textContent=name; b.setAttribute('aria-pressed',m!==0); }
  try{ sub(m===0?'시점: 쿼터뷰 (위에서 비스듬히)':m===1?'시점: 등 뒤 카메라 (A·D로 몸을 돌리면 화면도 따라 돈다)':'시점: 1인칭','조사관'); }catch(e){} }"""
    s=s.replace(old,new)
    s=s.replace('<span class="bl">1인칭</span>','<span class="bl">쿼터뷰</span>',1)
