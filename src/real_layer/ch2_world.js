/* ---------- 선체: 물때와 녹이 아래로 흐르도록 UV를 높이에 맞춘다 ---------- */
for (const g of [HA, HF]) g.children.forEach(o => { if (!o.isMesh) return; const p = o.geometry.attributes.position, m = o.material; if ((m === mHull || m === mBulw) && o.geometry.type === 'BufferGeometry') { const u = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { u[i * 2] = p.getZ(i) / 14 * (p.getX(i) < 0 ? -1 : 1); u[i * 2 + 1] = p.getY(i) / 16; } o.geometry.setAttribute('uv', new T.BufferAttribute(u, 2)); o.geometry.attributes.uv2 = undefined; delete o.geometry.attributes.uv2; o.userData.dressed = true; }
  else if (m === mDeckM) { const u = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { u[i * 2] = p.getX(i) / 7; u[i * 2 + 1] = p.getZ(i) / 7; } o.geometry.setAttribute('uv', new T.BufferAttribute(u, 2)); o.userData.dressed = true; } });
scene.traverse(o => { if (o.isMesh && !o.userData.dressed && (o.material === mBulw || o.material === mDeckM)) { o.userData.dressed = true; realUV(o.geometry, o.material === mBulw ? 14 : 7, o.material === mBulw); } });
/* 수면 아래 붉은 칠과 흘수선 얼룩 */
addC(mHull, 'wl', sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  { float hy=cameraPosition.y+vFogW.y, w=texture2D(wN,vec2(cameraPosition.x+vFogW.x+cameraPosition.z+vFogW.z,hy)*.06).g; float g=smoothstep(1.3,.1,hy+(w-.4)*1.6); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.05,.042),g*.85); }`); });

/* ---------- 부두 바닥: 콘크리트 + 밟혀 녹은 눈 + 젖은 자국 ---------- */
let pier = null; scene.traverse(o => { if (o.isMesh && o.material.map === concTex) pier = o; });
{ const m = setM(new T.MeshStandardMaterial(), 'conc', { c: 0xffffff, s: 0, n: 1.1, r: 1, e: .9 }), top = new T.PlaneGeometry(39, 160, 1, 1); top.rotateX(-Math.PI / 2);
  addC(m, 'pier', sh => { Object.assign(sh.uniforms, { wN: { value: tex('noise') }, wM: { value: tex('snow_n') }, dN: { value: tex('dirt_n') }, dC: { value: tex('dirt_c', true) } });
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D wN,wM,dN,dC; float sS,sW; vec2 wq;')
     .replace('#include <map_fragment>', `wq=(cameraPosition+vFogW).xz; float up=step(.5,abs(vFogW.y+cameraPosition.y-2.2)<.03?1.:0.);
      vec3 ca=mapTexelToLinear(texture2D(map,wq*.31)).rgb, cb=mapTexelToLinear(texture2D(map,wq*.083+.4)).rgb; vec3 c=mix(ca,cb,.4)*1.35;
      vec2 j=abs(fract(wq/vec2(6.,5.))-.5)*vec2(6.,5.); float jt=smoothstep(.035,.012,min(3.-j.x,2.5-j.y)); c*=1.-.28*jt*smoothstep(.25,.6,texture2D(wN,wq*.11).g);
      float n1=texture2D(wN,wq*.018).r, n2=texture2D(wN,wq*.06+.2).g, n3=texture2D(wN,wq*.5).b, n4=texture2D(wN,wq*.21+.6).g;
      float lane=min(min(abs(wq.x-20.5),abs(wq.x-16.)*.8),abs(wq.x-26.)); float edge=smoothstep(2.2,5.,lane)*.16+smoothstep(12.3,10.,wq.x)*.14+smoothstep(32.,35.5,wq.x)*.3;
      float h=n1*.42+n2*.28+n3*.10+n4*.20+edge*1.3; sS=smoothstep(.88,.98,h)*.7; float sl=smoothstep(.74,.92,h)*(1.-sS); sW=smoothstep(.46,.26,n1*.55+n2*.45+edge)*(1.-sS);
      c=mix(c,vec3(.33,.36,.40)*(.7+.6*n3),sl*.55); c*=1.-.45*sW; vec3 sc=vec3(.74,.80,.90)*(.80+.42*n3); c=mix(c,sc,sS); diffuseColor.rgb*=c;`)
     .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(mix(.88,.16,sW*smoothstep(.75,.35,n2+n3*.2)),.85,sS);')
     .replace('#include <normal_fragment_maps>', `vec3 na=texture2D(normalMap,wq*.31).xyz*2.-1.; na.xy*=1.4*(1.-sW*.8); vec3 ns=texture2D(wM,wq*.55).xyz*2.-1.+(texture2D(dN,wq*.8).xyz*2.-1.)*.8; vec3 mN=mix(na,ns,sS); float e=.02; vec2 gs=vec2(dFdx(sS),dFdy(sS)); normal=perturbNormal2Arb(-vViewPosition,normal,mN,faceDirection); normal=normalize(normal+vec3(-gs*.35,0.));`); });
  const t = new T.Mesh(top, m); t.position.set(29.1, PIER + .001, 0); t.receiveShadow = true; const u = top.attributes.uv, p = top.attributes.position; for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) + 29.1) * .31, p.getZ(i) * .31); scene.add(deco(t));
  pier.material = weather(setM(new T.MeshStandardMaterial(), 'conc', { c: 0xb4b4b0, s: 3, n: 1.3 }), { amt: .1, macro: .8 }); }
/* 선로 양옆 흠과 눈, 가장자리 눈 무더기 */
{ const mt = setM(new T.MeshStandardMaterial(), 'snow', { c: 0xe6edf5, s: 1.5, n: 1.5, r: .9 }); const pile = (x, z, w, d, h) => { const g = new T.SphereGeometry(1, 28, 10, 0, 6.2832, 0, Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), c = p.getZ(i), q = 1 + (fbm(a * 1.7 + x, c * 1.7 + z) - .5) * .9; p.setXYZ(i, a * w * q, Math.pow(b, 1.5) * h * (.6 + fbm(a * 3 + z, c * 3) * .9), c * d * q); } g.computeVertexNormals(); realUV(g, 1.5); const m = new T.Mesh(g, mt); m.position.set(x, PIER - .02, z); m.receiveShadow = true; m.castShadow = true; scene.add(deco(m)); };
  if (0) for (let z = -76; z < 76; z += rg(4, 9)) pile(rg(34.6, 35.6), z, rg(.7, 1.5), rg(1.6, 3.6), rg(.22, .6)); if (0) for (const [x, z] of [[28.4, -34.4], [28.3, -27.8], [23.4, -35.2], [32.2, -13], [32, -9], [18, -23.8], [22.6, 12], [32.4, 33.6], [19.6, -53.2], [23, -48.4], [10.3, -66], [10.2, 21], [10.3, 66]]) pile(x + rg(-.3, .3), z, rg(.5, .9), rg(.6, 1.2), rg(.14, .3)); }

/* ---------- 물: 두 겹 잔물결, 하늘 반사, 배 옆 그늘 ---------- */
{ mWater.color.setRGB(.012, .017, .017); mWater.roughness = .13; mWater.metalness = 0; mWater.envMap = null; mWater.envMapIntensity = .95; scene.traverse(o => { if (o.material === mWater) o.scale.set(3.2, 3.2, 1); }); mWater.normalScale.set(.055, .055); mWater.userData.uv = 0;
  addC(mWater, 'wat', sh => { sh.uniforms.wT = { value: 0 }; R.tick.push((d, t) => sh.uniforms.wT.value = t); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float wT;')
    .replace('#include <normal_fragment_maps>', `vec2 q=(cameraPosition+vFogW).xz; vec3 a=texture2D(normalMap,q*.21+wT*vec2(.012,.007)).xyz*2.-1., b=texture2D(normalMap,q*.057-wT*vec2(.004,.006)).xyz*2.-1., c=texture2D(normalMap,q*.71+wT*vec2(-.02,.03)).xyz*2.-1.; float ds=length(vFogW); vec3 mN=vec3((a.xy+b.xy*1.1+c.xy*.5*smoothstep(60.,5.,ds))*normalScale*mix(1.,.28,smoothstep(20.,220.,ds)),1.); normal=normalize((viewMatrix*vec4(normalize(vec3(mN.x,1.,mN.y)),0.)).xyz);
     float hs=smoothstep(16.,8.7,abs(q.x))*smoothstep(76.,60.,abs(q.y)); `)
    .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n reflectedLight.indirectSpecular*=1.-.72*hs;'); }); }
/* 유빙은 가장자리가 부서진 판으로 */
floes.forEach((f, i) => { const g = f.geometry, p = g.attributes.position; for (let k = 0; k < p.count; k++) { const x = p.getX(k), z = p.getZ(k), y = p.getY(k); if (y > .1) p.setY(k, y + (fbm(x * 1.5 + i, z * 1.5) - .4) * .12); } g.computeVertexNormals(); });
/* 강 건너: 뾰족한 도형 산을 능선 두 겹으로 */
scene.children.filter(o => o.isMesh && o.material.color && o.material.color.getHex() === 0x3c4652).forEach(o => { o.visible = false; });
for (const [x, h, c, s] of [[-250, 15, [.030, .036, .046], 3], [-330, 34, [.05, .062, .08], 9], [420, 40, [.05, .062, .08], 21]]) { const n = 260, P = [], I = []; for (let i = 0; i <= n; i++) { const z = -520 + i * 4, y = h * (.35 + fbm(z * .012 + s, s) * 1.1) + fbm(z * .35, s) * 2.2; P.push(x, -2, z, x - 6, y, z); if (i < n) { const a = i * 2; I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); const m = new T.Mesh(g, new T.MeshBasicMaterial({ side: T.DoubleSide })); m.material.color.setRGB(...c); scene.add(deco(m)); }

/* 공장 창: 강철 창틀 칸마다 밝기가 다르다 */
{ const t = canvasTex(1024, 256, (x, w, h) => { x.clearRect(0, 0, w, h); for (let b = 0; b < 4; b++) { const x0 = b * 256 + 22; x.fillStyle = '#0d0c0a'; x.fillRect(x0, 8, 212, 240); for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const k = rn(), l = k < .14 ? .10 : .55 + k * .5; x.fillStyle = `rgb(${255 * l | 0},${(178 + k * 30) * l | 0},${(84 + k * 40) * l | 0})`; x.fillRect(x0 + 5 + i * 34.2, 13 + j * 46.6, 30, 42); } } }, [1, 1]);
  scene.traverse(o => { if (o.isMesh && o.material.map === winTex) { const len = o.geometry.parameters.width, q = t.clone(); q.needsUpdate = true; q.repeat.set(Math.round(len / 12.8), 1); o.material = new T.MeshStandardMaterial({ map: q, emissive: 0xffffff, emissiveMap: q, emissiveIntensity: .95, roughness: .3, alphaTest: .5, color: 0x222222 }); o.material.userData.uv = 0; o.scale.y = 1.75; o.position.y += .5; o.position.x -= .02; } }); }
R.dress(scene);
/* 천막: 처진 천 */
scene.traverse(o => { if (o.isMesh && o.material === mCanvas && o.geometry.type === 'ConeGeometry') { const W = 4.2, D = 3.6, n = 22, g = new T.PlaneGeometry(W, D, n, n); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / W * 2, z = p.getZ(i) / D * 2, m = Math.max(Math.abs(x), Math.abs(z)); p.setY(i, (1 - m) * 1.0 - Math.sin(Math.min(1, m) * Math.PI) * .15 - (m > .97 ? .16 + Math.sin((x + z) * 22) * .02 : 0)); } g.computeVertexNormals(); realUV(g, .8); o.geometry = g; o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); o.position.y = 2.42; } });
/* 가로등 갓 */
{ const mt = new T.MeshStandardMaterial({ color: 0x0b0d0c, roughness: .5, side: T.DoubleSide, metalness: .3 }); for (let z = -60; z <= 60; z += 20) { const l = lathe([[.05, .12], [.09, .10], [.24, .02], [.36, -.07], [.37, -.09]], mt, 30.3, PIER + 6.32, z, scene, 28); deco(l); const s = new T.Sprite(new T.SpriteMaterial({ map: glowTex('rgba(255,190,110,.55)', 'rgba(255,160,70,0)'), blending: T.AdditiveBlending, depthWrite: false, fog: false, opacity: .5 })); s.position.set(30.3, PIER + 6.15, z); s.scale.set(3.4, 3.4, 1); scene.add(deco(s)); } }
lampLights.forEach(l => { l.color.setRGB(1, .60, .26); l.intensity = 3.4; l.distance = 24; l.position.y = PIER + 5.9; });

/* ---------- 눈·연기·불·해무 ---------- */
snow.visible = false; snow.material.map = glowTex('rgba(255,255,255,.9)', 'rgba(255,255,255,0)'); snow.material.size = .055; snow.material.opacity = .8; snow.material.color.setRGB(.9, .95, 1);
smoke.material.map = pf; smoke.material.color.setRGB(.13, .13, .14); smoke.material.opacity = .32; smoke.material.size = 8; smoke.material.needsUpdate = true; embers.material.size = .055; embers.material.color.setRGB(3, 1.6, .6);
mists.forEach((m, i) => { m.material.map = pf; m.material.color.setRGB(.50, .55, .64); const h = rg(4, 7), o0 = .12 + (i % 3) * .04; m.scale.set(rg(22, 36), h, 1); m.position.y = h * .42; m.material.needsUpdate = true; R.tick.push(() => { const f = Math.min(1, Math.max(0, (-26 - m.position.x) / 14)); m.material.opacity = o0 * f; m.visible = f > .01; }); });
fires.forEach(f => { f.s.material.map = R.fireT || (R.fireT = fireTex()); f.s.material.color.setRGB(2, 1.3, .9); f.s.position.y -= .1; });

/* ---------- 배역 ---------- */
let castN = 0; const cyc = 0, WK = ['cov', 'gard', 'hood', 'kni', 'weld'], CAPC = [0x23262c];
const CAST = [['inv#4a3b2b', 'fedora', 0x2f271d], ['cov#141b2b', 'knit', 0x14161c], ['eng#3a342c', 'fedora', 0x3a3128], ['lab', null], ['com', 'fedora', 0x17181b], ['vest', 'fedora', 0x4a3a28], ['gard', 'knit', 0x4a4a46],
  ['cov#10182a', 'knit', 0x101218], ['weld', null], ['cov', null], ['hood', 'knit', 0x2b2622], ['kni', 'cap', 0x2b2a28], ['cov#2f2c22', null], ['shirt', 'cap', 0x2b2622]];
function castOf(c) { return c === player ? CAST[0] : CAST[1 + (castN++) % 13]; }
