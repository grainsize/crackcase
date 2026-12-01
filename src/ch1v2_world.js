/* ===== 방탈출 소품: 증거 창고, 운행표, 공구함, 잔해 더미, 서류함, 보고 상자, 회전 굽힘 모형 ===== */
const inShed1=(x,z)=>x>-10&&x<-3&&z>-9&&z<-3, inOffice=(x,z)=>x>OFX-3&&x<OFX+3&&z>OFZ-2.5&&z<OFZ+2.5, inShed=(x,z)=>inShed1(x,z)||inOffice(x,z);
let shedLamp=null;
const mPlank=new T.MeshStandardMaterial({map:(()=>{ const c=document.createElement('canvas'); c.width=256; c.height=256; const x=c.getContext('2d'); x.fillStyle='#6a4e33'; x.fillRect(0,0,256,256);
  for(let i=0;i<8;i++){ x.fillStyle=`rgba(${rnd()<.5?30:120},${rnd()<.5?20:80},10,.25)`; x.fillRect(i*32,0,32,256); x.fillStyle='rgba(20,12,6,.7)'; x.fillRect(i*32,0,2,256); }
  for(let i=0;i<900;i++){ x.fillStyle=`rgba(20,12,6,${rr(.05,.2)})`; x.fillRect(rr(0,256),rr(0,256),rr(1,2),rr(6,30)); }
  const t=new T.CanvasTexture(c); t.encoding=T.sRGBEncoding; t.wrapS=t.wrapT=T.RepeatWrapping; t.repeat.set(2,1); return t; })(), roughness:.95});
function wallCol(x0,z0,x1,z1){ const L=Math.hypot(x1-x0,z1-z0), n=Math.max(1,Math.round(L/.45)); for(let i=0;i<=n;i++) col(x0+(x1-x0)*i/n, z0+(z1-z0)*i/n, .28); }
const shedRoof=new T.Group(), shedDoor=new T.Group(), doorCols=[];
{ const g=new T.Group(); scene.add(g);
  box(.14,2.8,6,mPlank,-10,1.4,-6,g); box(7,2.8,.14,mPlank,-6.5,1.4,-3,g); box(7,2.8,.14,mPlank,-6.5,1.4,-9,g);
  box(.14,2.8,1.9,mPlank,-3,1.4,-8.05,g); box(.14,2.8,1.9,mPlank,-3,1.4,-3.95,g); box(.14,.6,2.2,mPlank,-3,2.5,-6,g);
  for(const [x,z] of[[-10,-3],[-10,-9],[-3,-3],[-3,-9],[-3,-7.1],[-3,-4.9]]) box(.22,3,.22,M(0x3e2c1c),x,1.5,z,g);
  box(.06,.6,.9,M(0x1a1410),-10.02,1.8,-6,g);
  wallCol(-10,-9,-10,-3); wallCol(-10,-3,-3,-3); wallCol(-10,-9,-3,-9); wallCol(-3,-9,-3,-7.1); wallCol(-3,-4.9,-3,-3);
  shedRoof.position.set(-6.5,2.8,-6); g.add(shedRoof); for(const s of[-1,1]){ const r=box(7.8,.12,3.5,M(0x3a332c,{roughness:.9}),0,.62,s*1.6,shedRoof); r.rotation.x=s*.36; }
  shedDoor.position.set(-2.98,0,-7.1); g.add(shedDoor); box(.1,2.3,2.2,mPlank,0,1.15,1.1,shedDoor); for(const y of[.4,1.9]) box(.13,.14,2.1,M(0x3e2c1c),0,y,1.1,shedDoor);
  const d1=box(.14,.6,.08,M(0x3e2c1c),0,1.15,1.1,shedDoor); d1.rotation.x=.9;
  const lk=new T.Group(); lk.position.set(.12,1.15,2.0); shedDoor.add(lk); box(.06,.16,.13,mBrass,0,0,0,lk); mesh(new T.TorusGeometry(.045,.012,6,12,Math.PI),mIron,0,.08,0,lk).rotation.y=Math.PI/2; shedDoor.userData.lock=lk;
  for(const z of[-6.65,-6.2,-5.75,-5.3]){ const c={x:-3,z,r:.3}; colliders.push(c); doorCols.push(c); }
  const lamp=new T.PointLight(0xffc880,0,11,2); shedLamp=lamp; lamp.position.set(-6.5,2.3,-6); g.add(lamp); const lb=mesh(new T.SphereGeometry(.09,8,6),M(0x3a3028),-6.5,2.3,-6,g); lb.castShadow=false; shedLamp.userData.bulb=lb;
  box(1.8,.08,.9,mWood,-8,.95,-4.2,g); for(const a of[-.8,.8])for(const b of[-.35,.35]) box(.07,.95,.07,mWood,-8+a,.47,-4.2+b,g); col(-8,-4.2,.8); col(-8.8,-4.2,.6);
  box(1.6,.08,1,mWood,-8,.95,-7.3,g); }
let shedOpenT=-1;
function openShed(){ shedOpenT=0; doorCols.forEach(c=>{ const i=colliders.indexOf(c); if(i>=0) colliders.splice(i,1); }); if(shedDoor.userData.lock) shedDoor.userData.lock.visible=false; blip(240,.5,'sawtooth',.08); }
/* 회전 굽힘 모형 */
const crankAxle=new T.Group();
{ const g=new T.Group(); g.position.set(-8,1.0,-4.2); scene.add(g); for(const s of[-1,1]){ box(.08,.4,.25,mIron,s*.55,.2,0,g); }
  crankAxle.position.set(0,.4,0); g.add(crankAxle); const a=cyl(.07,.07,1.3,mTyre,0,0,0,crankAxle,16); a.rotation.z=Math.PI/2; const dt=mesh(new T.SphereGeometry(.03,8,6),M(0xe04a3a,{emissive:0x801a10,emissiveIntensity:.6}),0,.07,0,crankAxle);
  const gr=cyl(.16,.16,.05,mBrass,.62,0,0,crankAxle,12); gr.rotation.z=Math.PI/2; for(let i=0;i<12;i++){ const tt=box(.05,.06,.05,mBrass,.62,Math.cos(i*Math.PI/6)*.18,Math.sin(i*Math.PI/6)*.18,crankAxle); tt.rotation.x=i*Math.PI/6; } crankAxle.userData.gear=[gr]; crankAxle.children.slice(-12).forEach(c=>crankAxle.userData.gear.push(c)); crankAxle.userData.gear.forEach(c=>c.visible=false);
  const hd=box(.04,.3,.04,mIron,.7,-.12,0,crankAxle); const kn=cyl(.03,.03,.14,mOak,.75,-.26,0,crankAxle,8); kn.rotation.z=Math.PI/2; }
/* 운행표 */
const TRAINS=[['312','15 h 30',2,false],['418','17 h 00',1,false],['527','17 h 30',2,true],['634','18 h 00',2,true],['709','19 h 00',1,false]];
const boardTex=(()=>{ const c=document.createElement('canvas'); c.width=512; c.height=384; const x=c.getContext('2d'); x.fillStyle='#e9e0c8'; x.fillRect(0,0,512,384); x.strokeStyle='#3a2a1a'; x.lineWidth=6; x.strokeRect(8,8,496,368);
  x.fillStyle='#2a1d12'; x.textAlign='center'; x.font='bold 28px serif'; x.fillText('Rive Gauche  →  Paris',256,50); x.font='20px serif'; x.fillText('dimanche 8 mai 1842',256,80);
  x.textAlign='left'; x.font='bold 18px serif'; x.fillText('Nº      départ      loc.',60,118); x.font='22px serif';
  TRAINS.forEach((t,i)=>{ const y=156+i*44; x.fillStyle='#2a1d12'; x.fillText(t[0],60,y); x.fillText(t[1],150,y); x.fillText('●'.repeat(t[2]),280,y); if(t[3]){ x.fillStyle='#8a2418'; x.fillText('★ fête',360,y); } });
  const t=new T.CanvasTexture(c); t.encoding=T.sRGBEncoding; return t; })();
{ const g=new T.Group(); g.position.set(4.6,0,-33.6); g.rotation.y=Math.PI*.92; scene.add(g); for(const s of[-1,1]) cyl(.05,.06,2.3,mWood,s*.7,1.15,0,g,8);
  box(1.7,1.3,.06,mWood,0,1.65,0,g); const p=mesh(new T.PlaneGeometry(1.55,1.16),new T.MeshStandardMaterial({map:boardTex,roughness:.9}),0,1.65,.035,g); p.castShadow=false; col(4.6,-33.6,.8); }
/* 공구함 */
const toolLid=new T.Group();
{ const g=new T.Group(); g.position.set(3.9,0,8.2); g.rotation.y=.4; scene.add(g); const mBox=M(0x3c5a4a,{metalness:.4,roughness:.6});
  box(.9,.42,.5,mBox,0,.21,0,g); toolLid.position.set(0,.42,-.25); g.add(toolLid); box(.92,.06,.52,mBox,0,.03,.26,toolLid); box(.3,.04,.06,mIron,0,.08,.26,toolLid);
  const lk=new T.Group(); lk.position.set(0,.3,.27); g.add(lk); box(.16,.12,.05,mBrass,0,0,0,lk); for(let i=0;i<4;i++){ const w=cyl(.02,.02,.03,mIron,-.045+i*.03,-.01,.03,lk,8); w.rotation.x=Math.PI/2; } toolLid.userData.lock=lk;
  const kk=new T.Group(); kk.position.set(.15,.45,0); g.add(kk); box(.14,.04,.09,M(0x8a2418),0,0,0,kk); box(.12,.042,.07,M(0xe9dcc0),0,.001,0,kk); kk.visible=false; toolLid.userData.key=kk;
  col(3.9,8.2,.6); }
let toolOpenT=-1;
function openToolbox(){ toolOpenT=0; toolLid.userData.lock.visible=false; }
/* 잔해 더미와 확대경 반짝임 */
const lensGlint=new T.Sprite(new T.SpriteMaterial({map:glowTex('rgba(255,250,220,1)','rgba(255,240,200,0)'),blending:T.AdditiveBlending,depthWrite:false}));
{ const g=new T.Group(); g.position.set(-4.6,0,1.4); scene.add(g); for(let i=0;i<16;i++){ const b=box(rr(.6,1.6),rr(.06,.14),rr(.1,.25),rnd()<.6?mChar:mWood,rr(-.6,.6),rr(.05,.5),rr(-.6,.6),g); b.rotation.set(rr(-.5,.5),rr(0,3),rr(-.5,.5)); }
  for(let i=0;i<6;i++) mesh(new T.DodecahedronGeometry(rr(.1,.2),0),M(0x25262a,{flatShading:true}),rr(-.7,.7),.1,rr(-.7,.7),g); lensGlint.position.set(.3,.35,.2); lensGlint.scale.set(.45,.45,1); g.add(lensGlint); col(-4.6,1.4,.9); }
/* 서류함 (서기 천막) */
const chestLid=new T.Group();
{ const g=new T.Group(); g.position.set(.6,.99,-.6); tLog.add(g); const mC=M(0x5a3a22,{roughness:.7}); box(.5,.26,.36,mC,0,.13,0,g); chestLid.position.set(0,.26,-.18); g.add(chestLid); box(.52,.06,.38,mC,0,.03,.18,chestLid);
  for(const x of[-.2,.2]) box(.03,.27,.37,mBrass,x,.13,0,g); const lk=box(.12,.12,.04,mBrass,0,.18,.2,g); chestLid.userData.lock=lk; }
let chestOpenT=-1;
/* 보고 상자 (조사위원회 천막) */
{ const g=new T.Group(); g.position.set(0,.99,-.6); tRep.add(g); box(.7,.3,.45,M(0x2c3a4a,{roughness:.5,metalness:.3}),0,.15,0,g); for(let i=0;i<3;i++){ const d=cyl(.05,.05,.04,mBrass,-.2+i*.2,.2,.24,g,14); d.rotation.x=Math.PI/2; } }

/* ===== 역무실 (잠긴 건물) ===== */
const officeRoof=new T.Group(), officeDoor=new T.Group(), officeDoorCols=[], officeLamp=new T.Group();
const mStone=M(0xb3a58c,{roughness:.95}), mTrim=M(0x4a3a2a,{roughness:.8});
const tableTex=(()=>{ const c=document.createElement('canvas'); c.width=384; c.height=288; const x=c.getContext('2d'); x.fillStyle='#eee3c6'; x.fillRect(0,0,384,288); x.strokeStyle='#3a2a1a'; x.lineWidth=4; x.strokeRect(6,6,372,276);
  x.fillStyle='#2a1d12'; x.font='bold 22px serif'; x.textAlign='center'; x.fillText('Tours de roue',192,40); x.font='16px serif'; for(let i=0;i<4;i++){ x.fillRect(40,70+i*48,304,1.5); } for(let i=0;i<4;i++) x.fillRect(40+i*101,70,1.5,144);
  x.font='15px serif'; x.fillText('km →',90,96); const t=new T.CanvasTexture(c); t.encoding=T.sRGBEncoding; return t; })();
const almTex=(()=>{ const c=document.createElement('canvas'); c.width=256; c.height=340; const x=c.getContext('2d'); x.fillStyle='#e8dcbd'; x.fillRect(0,0,256,340); x.fillStyle='#2a1d12'; x.textAlign='center'; x.font='bold 26px serif'; x.fillText('ALMANACH',128,44); x.font='20px serif'; x.fillText('1842 · MAI',128,76);
  x.font='17px serif'; [['7','4 h 30','19 h 21'],['8','4 h 29','19 h 23'],['9','4 h 27','19 h 24']].forEach((r,i)=>{ x.fillText(r[0]+' mai   ☀ '+r[1]+'   ☾ '+r[2],128,130+i*40); }); x.strokeStyle='#8a2418'; x.lineWidth=3; x.strokeRect(14,150,228,30);
  const t=new T.CanvasTexture(c); t.encoding=T.sRGBEncoding; return t; })();
{ const g=new T.Group(), H=3; g.position.set(OFX,gh(OFX,OFZ),OFZ); scene.add(g);
  box(.22,H,5,mStone,3,H/2,0,g); box(6,H,.22,mStone,0,H/2,2.5,g); box(6,H,.22,mStone,0,H/2,-2.5,g);
  for(const sz of[-1,1]) box(.22,H,1.8,mStone,-3,H/2,sz*1.6,g); box(.22,.6,1.4,mStone,-3,H-.3,0,g);
  box(6.1,.04,5.1,M(0x6a5a48,{roughness:.9}),0,.02,0,g).userData.nocol=true;
  for(const [x,z] of[[-3,-2.5],[-3,2.5],[3,-2.5],[3,2.5],[-3,-.7],[-3,.7]]) box(.28,H+.05,.28,mTrim,x,H/2,z,g);
  const win=box(1.2,.9,.06,M(0x9fb7c4,{roughness:.15,metalness:.3,emissive:0x40382a,emissiveIntensity:.4}),0,1.8,2.62,g); win.userData.nocol=true; box(1.35,.08,.1,mTrim,0,1.33,2.64,g).userData.nocol=true;
  const sign=new T.Mesh(new T.PlaneGeometry(1.8,.4),new T.MeshStandardMaterial({map:(()=>{ const c=document.createElement('canvas'); c.width=360; c.height=80; const x=c.getContext('2d'); x.fillStyle='#24323a'; x.fillRect(0,0,360,80); x.fillStyle='#e9dcc0'; x.font='bold 34px serif'; x.textAlign='center'; x.fillText('BUREAU DE GARE',180,52); const t=new T.CanvasTexture(c); t.encoding=T.sRGBEncoding; return t; })(),roughness:.8}));
  sign.position.set(-3.13,H-.2,0); sign.rotation.y=-Math.PI/2; g.add(sign);
  const alm=new T.Mesh(new T.PlaneGeometry(.6,.8),new T.MeshStandardMaterial({map:almTex,roughness:.9})); alm.position.set(-3.13,1.6,-1.6); alm.rotation.y=-Math.PI/2; g.add(alm);
  officeRoof.position.set(0,H,0); g.add(officeRoof); for(const s2 of[-1,1]){ const r2=box(6.8,.14,3.1,M(0x5a3a2c,{roughness:.9}),0,.7,s2*1.35,officeRoof); r2.rotation.x=s2*.42; }
  officeDoor.position.set(-3,0,-.7); officeDoor.userData.nocol=true; g.add(officeDoor); box(.08,2.35,1.4,mPlank,0,1.17,.7,officeDoor); box(.1,.12,1.3,mTrim,0,.5,.7,officeDoor); box(.1,.12,1.3,mTrim,0,1.9,.7,officeDoor);
  const lk=new T.Group(); lk.position.set(-.08,1.15,1.2); officeDoor.add(lk); box(.06,.2,.16,mBrass,0,0,0,lk); for(let i=0;i<3;i++){ const w=cyl(.022,.022,.03,mIron,-.03,.0,-.04+i*.04,lk,8); w.rotation.z=Math.PI/2; } officeDoor.userData.lock=lk;
  for(const z of[OFZ-.6,OFZ,OFZ+.6]){ const c={x:OFX-3,z,r:.32}; colliders.push(c); officeDoorCols.push(c); }
  const il=new T.PointLight(0xffd9a0,.9,9,2); il.position.set(.5,2.4,0); g.add(il);
  /* 책상과 장부 */ box(1.7,.08,.85,mWood,1.2,.9,1.6,g); for(const a of[-.75,.75])for(const b of[-.35,.35]) box(.07,.9,.07,mWood,1.2+a,.45,1.6+b,g);
  box(.42,.07,.3,M(0x5a2a1a),1.0,.98,1.55,g); box(.4,.02,.28,M(0xe9dcc0),1.0,1.02,1.55,g); cyl(.03,.03,.1,M(0x1a1a1a),1.5,1.0,1.75,g,8);
  /* 금고 */ box(.8,1.05,.75,M(0x2a2e33,{metalness:.6,roughness:.4}),2.45,.53,-1.75,g); const dial=cyl(.1,.1,.05,mBrass,2.03,.75,-1.75,g,20); dial.rotation.z=Math.PI/2; box(.04,.18,.05,mBrass,2.05,.45,-1.75,g);
  /* 환산표 */ const tb=new T.Mesh(new T.PlaneGeometry(1.2,.9),new T.MeshStandardMaterial({map:tableTex,roughness:.9})); tb.position.set(-1.2,1.7,-2.37); g.add(tb);
  /* 벽걸이 램프 */ officeLamp.position.set(-2,1.65,2.25); g.add(officeLamp); cyl(.09,.11,.04,mBrass,0,0,0,officeLamp,10); cyl(.07,.07,.2,M(0xd9e4e8,{transparent:true,opacity:.55,roughness:.1}),0,.12,0,officeLamp,10); cyl(.05,.09,.05,mBrass,0,.25,0,officeLamp,10); mesh(new T.TorusGeometry(.05,.01,6,10),mIron,0,.32,0,officeLamp);
  box(.04,.04,.2,mIron,0,.4,.1,officeLamp);
  /* 기관차 명판 */ const pl=new T.Mesh(new T.PlaneGeometry(.7,.35),new T.MeshStandardMaterial({color:0x8a6a2a,metalness:.7,roughness:.35})); pl.position.set(2.88,1.7,.9); pl.rotation.y=-Math.PI/2; g.add(pl); }
let officeOpenT=-1;
function openOffice(){ officeOpenT=0; officeDoorCols.forEach(c=>{ const i=colliders.indexOf(c); if(i>=0) colliders.splice(i,1); }); officeDoor.userData.lock.visible=false; try{ NAV.dirty=true; }catch(e){} blip(240,.5,'sawtooth',.08); }
