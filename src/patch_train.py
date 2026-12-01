# 1화: 멀쩡한 뒤 객차를 11량에서 6량으로 줄이고 꼬리등을 단다
a="for(let i=0;i<11;i++){ const z=-16.5-i*5.5"
if a in s:
    s=s.replace(a,"for(let i=0;i<6;i++){ const z=-16.5-i*5.5",1)
    s=s.replace("/* 잔해 배치 */","""/* 잔해 배치 */
function tailLamps(z){ const lm=new T.MeshStandardMaterial({color:0xff4030,emissive:0xff2a14,emissiveIntensity:2.4}); for(const x of[-.75,.75]){ box(.18,.26,.12,M(0x1c1c1c),x,2.05,z,scene); box(.13,.13,.04,lm,x,2.08,z-.07,scene); } const pl=new T.PointLight(0xff4a30,.8,5); pl.position.set(0,2,z-.6); scene.add(pl); }""",1)
    s=s.replace("col(0,z-1.9,1.5); }","col(0,z-1.9,1.5); if(i===5) tailLamps(z-2.62); }",1)
    assert 'tailLamps(z-2.62)' in s

# 1화: 역무실을 평지(선로 동쪽, 운행표 남쪽)로 옮기고 이정표·길을 깐다
a="{ const n=5200, im=new T.InstancedMesh(new T.ConeGeometry(.035,.26,3)"
assert s.count(a)==1
s=s.replace(a,"const OFX=6.6, OFZ=-41.8;\n"+a,1)
a="d.scale.set(k,k*rr(.8,1.6),k); d.updateMatrix(); im.setMatrixAt(i,d.matrix); im.setColorAt"
assert s.count(a)==1
s=s.replace(a,"d.scale.set(k,k*rr(.8,1.6),k); if((x>OFX-3.4&&x<OFX+3.4&&z>OFZ-2.9&&z<OFZ+2.9)||(x>1.6&&x<3.4&&z>OFZ-.8&&z<-30.5)) d.scale.set(0,0,0); d.updateMatrix(); im.setMatrixAt(i,d.matrix); im.setColorAt",1)
a="let officeOpenT=-1;"
assert s.count(a)==1
s=s.replace(a,r"""/* 역무실로 가는 길과 이정표 */
{ const mPath=M(0x8f8166,{roughness:1}); const p1=new T.Mesh(new T.PlaneGeometry(1.5,(-30.6)-(OFZ-.8)),mPath); p1.rotation.x=-Math.PI/2; p1.position.set(2.5,.03,((-30.6)+(OFZ-.8))/2); p1.receiveShadow=true; p1.userData.nocol=true; scene.add(p1);
  const p2=new T.Mesh(new T.PlaneGeometry(1.4,1.5),mPath); p2.rotation.x=-Math.PI/2; p2.position.set(3.1,.031,OFZ); p2.userData.nocol=true; scene.add(p2);
  const sg=new T.Group(); sg.position.set(2.2,0,-31.2); scene.add(sg); cyl(.07,.08,2.3,mWood,0,1.15,0,sg,8);
  const arrowTex=(flip)=>{ const c=document.createElement('canvas'); c.width=512; c.height=128; const x=c.getContext('2d'); x.save(); if(flip){ x.translate(512,0); x.scale(-1,1); }
    x.fillStyle='#3a2a1c'; x.beginPath(); x.moveTo(8,14); x.lineTo(420,14); x.lineTo(500,64); x.lineTo(420,114); x.lineTo(8,114); x.closePath(); x.fill(); x.fillStyle='#e6d6b0'; x.beginPath(); x.moveTo(18,24); x.lineTo(414,24); x.lineTo(484,64); x.lineTo(414,104); x.lineTo(18,104); x.closePath(); x.fill(); x.restore();
    x.fillStyle='#2a1d12'; x.font='bold 46px serif'; x.textAlign='center'; x.fillText('BUREAU DE GARE',flip?272:240,80); const t=new T.CanvasTexture(c); t.encoding=T.sRGBEncoding; return t; };
  for(const [ry,fl] of [[Math.PI/2,false],[-Math.PI/2,true]]){ const m=new T.Mesh(new T.PlaneGeometry(1.7,.42),new T.MeshStandardMaterial({map:arrowTex(fl),transparent:true,alphaTest:.5,roughness:.9})); m.rotation.y=ry; m.position.set(ry>0?.05:-.05,1.95,-.5); m.userData.nocol=true; sg.add(m); }
  col(2.2,-31.2,.15); }
let officeOpenT=-1;""",1)
