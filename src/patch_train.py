# 1화: 멀쩡한 뒤 객차를 11량에서 6량으로 줄이고 꼬리등을 단다
a="for(let i=0;i<11;i++){ const z=-16.5-i*5.5"
if a in s:
    s=s.replace(a,"for(let i=0;i<3;i++){ const z=-16.5-i*5.5",1)
    s=s.replace("/* 잔해 배치 */","""/* 잔해 배치 */
function tailLamps(z){ const lm=new T.MeshStandardMaterial({color:0xff4030,emissive:0xff2a14,emissiveIntensity:2.4}); for(const x of[-.75,.75]){ box(.18,.26,.12,M(0x1c1c1c),x,2.05,z,scene); box(.13,.13,.04,lm,x,2.08,z-.07,scene); } const pl=new T.PointLight(0xff4a30,.8,5); pl.position.set(0,2,z-.6); scene.add(pl); }""",1)
    s=s.replace("col(0,z-1.9,1.5); }","col(0,z-1.9,1.5); if(i===2) tailLamps(z-2.62); }",1)
    assert 'tailLamps(z-2.62)' in s

# 1화: 역무실을 출발 지점 앞쪽 왼편(동쪽 언덕을 깎은 터)에 두고 이정표·길을 깐다
a="function gh(x,z){"
assert s.count(a)==1
s=s.replace(a,"const OFX=-6.9, OFZ=-31, offNear=(x,z,m)=>x>OFX-3-m&&x<OFX+3+m&&z>OFZ-2.5-m&&z<OFZ+2.5+m;\n"+a,1)
a="if(ax>2.6) h += (Math.sin(x*1.3+z*.7)+Math.sin(z*.31-x*.5))*0.06*Math.min(1,(ax-2.6)); return h; }"
assert s.count(a)==1
s=s.replace(a,a.replace("return h; }","{ const dx=Math.max(0,Math.abs(x-OFX)-3.7), dz=Math.max(0,Math.abs(z-OFZ)-3.2), d=Math.hypot(dx,dz); if(d<3.2){ const t=d/3.2; h*=t*t*(3-2*t); } } return h; }"),1)
a="d.scale.set(k,k*rr(.8,1.6),k); d.updateMatrix(); im.setMatrixAt(i,d.matrix); im.setColorAt"
assert s.count(a)==1
s=s.replace(a,"d.scale.set(k,k*rr(.8,1.6),k); if(offNear(x,z,.4)) d.scale.set(0,0,0); d.updateMatrix(); im.setMatrixAt(i,d.matrix); im.setColorAt",1)
a="const s=rnd()<.5?-1:1, x=s*rr(17,40), z=rr(-82,82), y=gh(x,z), k=rr(.8,1.7);"
assert s.count(a)==1
s=s.replace(a,a+" if(offNear(x,z,4)) k=0;",1).replace("x=s*rr(17,40), z=rr(-82,82), y=gh(x,z), k=rr(.8,1.7); if(offNear","x=s*rr(17,40), z=rr(-82,82), y=gh(x,z); let k=rr(.8,1.7); if(offNear",1)
a="o.scale.multiplyScalar(s); o.position.set(x,gh(x,z)-.1,z);"
assert s.count(a)==1
s=s.replace(a,"if(offNear(x,z,5)) continue; "+a,1)
a="place(i%3?'Bush_1.glb':(i%2?'Rock_1.glb':'Rock_2.glb'),x,z,"
assert s.count(a)==1
s=s.replace(a,"if(!offNear(x,z,2)) "+a,1)
a="let officeOpenT=-1;"
assert s.count(a)==1
s=s.replace(a,r"""/* 역무실로 가는 길과 이정표 */
{ const mPath=M(0x8f8166,{roughness:1}), A=[3.2,-33.2], B=[OFX+3.3,OFZ], dx=B[0]-A[0], dz=B[1]-A[1], Lp=Math.hypot(dx,dz), ux=dx/Lp, uz=dz/Lp, th=Math.atan2(-uz,ux);
  const p1=new T.Mesh(new T.PlaneGeometry(Lp+1,1.5),mPath); p1.rotation.order='YXZ'; p1.rotation.set(-Math.PI/2,th,0); p1.position.set((A[0]+B[0])/2,.035,(A[1]+B[1])/2); p1.receiveShadow=true; p1.userData.nocol=true; scene.add(p1);
  const sg=new T.Group(); sg.position.set(A[0]-.4,0,A[1]-.6); scene.add(sg); cyl(.07,.08,2.3,mWood,0,1.15,0,sg,8);
  const arrowTex=(flip)=>{ const c=document.createElement('canvas'); c.width=512; c.height=128; const x=c.getContext('2d'); x.save(); if(flip){ x.translate(512,0); x.scale(-1,1); }
    x.fillStyle='#3a2a1c'; x.beginPath(); x.moveTo(8,14); x.lineTo(420,14); x.lineTo(500,64); x.lineTo(420,114); x.lineTo(8,114); x.closePath(); x.fill(); x.fillStyle='#e6d6b0'; x.beginPath(); x.moveTo(18,24); x.lineTo(414,24); x.lineTo(484,64); x.lineTo(414,104); x.lineTo(18,104); x.closePath(); x.fill(); x.restore();
    x.fillStyle='#2a1d12'; x.font='bold 46px serif'; x.textAlign='center'; x.fillText('BUREAU DE GARE',flip?272:240,80); const t=new T.CanvasTexture(c); t.encoding=T.sRGBEncoding; return t; };
  for(const [ry,fl,sg2] of [[th,false,1],[th+Math.PI,true,-1]]){ const m=new T.Mesh(new T.PlaneGeometry(1.7,.42),new T.MeshStandardMaterial({map:arrowTex(fl),transparent:true,alphaTest:.5,roughness:.9})); m.rotation.y=ry; m.position.set(ux*.75+Math.sin(th)*.05*sg2,1.95,uz*.75+Math.cos(th)*.05*sg2); m.userData.nocol=true; sg.add(m); }
  col(A[0]-.4,A[1]-.6,.15); }

let officeOpenT=-1;""",1)

# 실내(역무실·창고)에 들어가면 문 쪽에서 방 안을 정면으로 보는 카메라
a="function quarterCam(dt){ if(!player.g.visible) player.g.visible=true;"
assert s.count(a)==1
s=s.replace(a,"""const ROOMS=[ {in:(x,z)=>inOffice(x,z), cam:()=>[OFX+2.7,3.4,OFZ], at:()=>[OFX-1.5,.15,OFZ], yaw:Math.PI/2},
  {in:(x,z)=>inShed1(x,z), cam:()=>[-3.24,3.1,-6], at:()=>[-7.5,.15,-6], yaw:Math.PI/2} ];
let roomNow=null, roomPrevYaw=0, roomFov0=camera.fov;
function roomCam(dt){ const r=ROOMS.find(q=>q.in(player.pos.x,player.pos.z))||null;
  if(r!==roomNow){ if(r&&!roomNow){ roomPrevYaw=qvT; roomFov0=camera.fov; } if(r) qvT=r.yaw; else qvT=roomPrevYaw; roomNow=r; }
  const fv=r?72:roomFov0; if(Math.abs(camera.fov-fv)>.05){ camera.fov+=(fv-camera.fov)*Math.min(1,dt*4); camera.updateProjectionMatrix(); }
  if(!r) return false; let d=qvT-qvYaw; qvYaw+=d*Math.min(1,dt*5); camYaw=qvYaw;
  const c=r.cam(), t=r.at(), y0=gh(c[0],c[2]), k=1-Math.pow(.002,dt);
  camPos.lerp(v3.set(c[0],y0+c[1],c[2]),k); look.lerp(v3.set(t[0]*.8+player.pos.x*.2,y0+t[1],t[2]*.7+player.pos.z*.3),k); fadeOccluders(); return true; }
"""+a+" if(roomCam(dt)) return;",1)
a="const x=player.pos.x+Math.cos(a/16*6.283)*r, z=player.pos.z+Math.sin(a/16*6.283)*r, y=floorY(x,z);"
assert s.count(a)==1, 'unstick'
s=s.replace(a,a+" if(typeof inShed==='function'&&inShed(x,z)!==inShed(player.pos.x,player.pos.z)) continue;",1)

a="if(!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); o.getWorldScale(ws);"
assert s.count(a)==1
s=s.replace(a,"{ const wp=o.getWorldPosition(new T.Vector3()); if([[0,0],[.45,0],[-.45,0],[0,.45],[0,-.45]].some(([a,b])=>inShed(wp.x+a,wp.z+b))) return; } "+a,1)

# 역무실을 180° 돌려 문이 동쪽(선로·출발 지점 쪽)을 보게
a="g.position.set(OFX,gh(OFX,OFZ),OFZ);"
assert s.count(a)==1
s=s.replace(a,a+" g.rotation.y=Math.PI;",1)
a="const c={x:OFX-3,z,r:.32};"
assert s.count(a)==1
s=s.replace(a,"const c={x:OFX+3,z,r:.32};",1)
for a,b in [("pos:[OFX-3.8,OFZ-1.7]","pos:[OFX+3.8,OFZ+1.7]"),("pos:[OFX-3.8,OFZ+0.1]","pos:[OFX+3.8,OFZ-0.1]"),("pos:[OFX-1.7,OFZ+1.4]","pos:[OFX+1.7,OFZ-1.4]"),("pos:[OFX+1.2,OFZ+0.9]","pos:[OFX-1.2,OFZ-0.9]"),("pos:[OFX-1.2,OFZ-1.6]","pos:[OFX+1.2,OFZ+1.6]"),("pos:[OFX+1.6,OFZ-1.5]","pos:[OFX-1.6,OFZ+1.5]")]:
    assert s.count(a)==1, a
    s=s.replace(a,b,1)
