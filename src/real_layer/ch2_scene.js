/* ===== 2화: 겨울 새벽 조선소 — 하늘·재질표 ===== */
const cfgSun = new T.Vector3(...REAL_CFG.sun).normalize(); sunDir.set(cfgSun.x, .19, cfgSun.z).normalize();
R.grade = { ex: .86, sat: 1.02, rk: .34, ray: [1, .82, .66], sh: [-.014, .0, .022], hi: [.014, .004, -.012] };
scene.fog.color.set(0x000000).setRGB(.30, .345, .42); scene.fog.density = .0052;
let skyMesh = null; scene.traverse(o => { if (o.material === skyMat) skyMesh = o; });
const skyT = tl.load(TX + 'sky_winter.webp'); skyT.minFilter = T.LinearFilter; skyT.generateMipmaps = false; skyT.wrapS = T.RepeatWrapping;
skyMesh.material = new T.ShaderMaterial({ side: T.BackSide, fog: false, depthWrite: false, uniforms: { m: { value: skyT }, sun: { value: cfgSun } },
  vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
  fragmentShader: `varying vec3 d;uniform sampler2D m;uniform vec3 sun;void main(){vec3 n=normalize(d);float y=n.y;n.y=max(n.y,.0);n=normalize(n);
    vec2 u=vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,-1.,1.))/3.1415927+.5);vec3 c=pow(texture2D(m,u).rgb,vec3(2.2));float l=dot(c,vec3(.33));c*=.62+pow(l,2.)*1.5;
    float s=max(dot(normalize(d),sun),0.);c=mix(c,vec3(l)*vec3(.72,.86,1.12),.25)*mix(vec3(1.),vec3(.72,.80,.98),smoothstep(.1,.8,y));c+=vec3(1.,.62,.40)*(pow(s,10.)*.22+pow(s,60.)*.5);
    vec3 h=vec3(.30,.345,.42)+vec3(.80,.58,.46)*1.5*pow(s,5.)*.5;c=mix(h,c,smoothstep(-.01,.13,y));gl_FragColor=vec4(c,1.);}` });
camera.far = 1500; camera.updateProjectionMatrix(); skyMesh.renderOrder = -10; skyMesh.frustumCulled = false; skyMesh.raycast = () => {};
scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = .30; o.color.setRGB(.50, .66, 1); o.groundColor.setRGB(.22, .24, .28); } });
sun.color.setRGB(1, .66, .42); sun.intensity = 3.1; sun.shadow.mapSize.set(LOW ? 1024 : 4096, LOW ? 1024 : 4096); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } sun.shadow.radius = 2; sun.shadow.bias = -.0004; sun.shadow.normalBias = .05; sun.shadow.autoUpdate = false; { let n = 0; R.tick.push(() => { if (n++ % (LOW ? 3 : 2) === 0) sun.shadow.needsUpdate = true; }); }
Object.assign(sun.shadow.camera, { left: -42, right: 42, top: 42, bottom: -42, far: 190 }); sun.shadow.camera.updateProjectionMatrix();
new T.RGBELoader().setDataType(T.HalfFloatType).load(TX + 'env_winter.hdr', t => { t.mapping = T.EquirectangularReflectionMapping; const p = new T.PMREMGenerator(renderer); scene.environment = p.fromEquirectangular(t).texture; t.dispose(); p.dispose(); });
for (const m of envMats) { m.envMap = null; m.needsUpdate = true; }
R.helm = 0x5d5234;

const SNOW = { amt: .05, macro: .45 }, LSN = { amt: .03, macro: .5 };
setM(mWood, 'walnut', { c: 0x9d8a72, s: 1.1, n: 1.3 }); setM(mIron, 'rock', { c: 0x4a4a4a, s: .9, n: .4, m: .4, r: .75, e: .8 }); tintLum(mIron, 1.9, .6); setM(mTyre, 'metal', { c: 0x9aa0a6, s: .5, n: .6, m: .95, r: .75, e: 1 }); setM(mFresh, 'metal', { c: 0xc4cacf, s: .4, n: .6, m: .95, r: .7, e: 1.1 });
Object.assign(mBrass, { metalness: 1, roughness: .34, envMapIntensity: 1.1 }); mBrass.color.set(0xb98a3c).convertSRGBToLinear(); Object.assign(mCopper, { metalness: 1, roughness: .32 }); mCopper.color.set(0xc8744a).convertSRGBToLinear();
setM(mCanvas, 'linen', { s: .8, n: 1.2 }); mCanvas.color.set(0xa9a48c); tintLum(mCanvas, .75, .8); setM(mCover, 'linen', { s: 1.1, n: 1.6 }); mCover.color.set(0x3e4a36); tintLum(mCover, .9, .8); setM(mRope, 'linen', { c: 0x6d5a40, s: .3, n: 2 }); setM(mChar, 'bark', { c: 0x3a3330, s: 1, e: .5 });
setM(mRust, 'rust', { c: 0xffffff, s: 1.6, n: 1 }); setM(mConcB, 'conc', { c: 0xffffff, s: 1.4, n: 1 }); setM(mFrost, 'snow', { c: 0xffffff, s: 1.2, n: 1.2 });
paint(mCrane, .16, { s: 2 }); paint(mHouse, .03, { s: 2.4 }); mHouse.color.multiplyScalar(.52); mCrane.color.multiplyScalar(.55);
Object.assign(mGlass, { roughness: .06, metalness: 0, envMapIntensity: 1.4 }); mGlass.color.setRGB(.006, .009, .013);
mLamp.emissive.setRGB(1, .66, .30); mLamp.emissiveIntensity = 7; mLit.emissive.setRGB(1, .50, .18); mLit.emissiveIntensity = 1.5; mLit.color.setRGB(.25, .18, .1);
/* 외판: 용접 이음과 흘러내린 녹 */
for (const m of [mHull, mBulw]) { m.color.set(m === mHull ? 0xffffff : 0xe4e8ea); setM(m, 'hull', { s: 0, n: 1.25, r: 1, m: .12, e: .85 }); m.side = T.DoubleSide; m.color.set(m === mHull ? 0x9aa3a8 : 0xa4adb2); tintLum(m, 1.25, .5); }
setM(mDeckM, 'deck', { c: 0xffffff, s: 0, n: 1.2, r: 1, m: .2, e: .9 });
weather(mDeckM, { amt: .04, macro: .7 }); weather(mHull, { amt: .02, macro: .35 }); weather(mBulw, { amt: .03, macro: .3 });
for (const m of [mCrane, mHouse, mCover, mIron, mCanvas]) weather(m, m === mCover ? { amt: .75, macro: .4 } : SNOW); weather(mWood, LSN); weather(mRust, LSN); weather(mConcB, LSN);
const PT = .28, byCol = { 0x5b5f63: ['brick', { c: 0xa89a92, s: .95, n: 1.1, r: 1 }, 0, { amt: .3, macro: .75 }], 0x44484c: ['deck', { c: 0x9aa0a4, s: 5, n: 1 }, 0, { amt: .72, macro: .4 }], 0x3a3c3e: ['brick', { c: 0x8a7c74, s: .95, n: 1 }, 0, LSN],
  0x6b5238: ['plank', { c: 0xa3876a, s: 1.9, n: 1.4 }, 0, LSN], 0x3b3530: ['plank', { c: 0x6a625a, s: 1.9, n: 1.2 }, 0, { amt: .8, macro: .3 }], 0x2a2018: ['walnut', { c: 0x5d4a36, s: 1.3 }], 0x3a2d22: ['bark', { c: 0x7d6c5c, s: 1.1, n: 1.3 }, 0, LSN], 0x5a3a22: ['varnish', { c: 0xffd0a0, s: .7, r: .8 }],
  0xdde8ee: ['snow', { c: 0xe2ebf2, s: 2.4, n: 1.6, r: .8, e: .8 }], 0xc9d2d6: ['snow', { c: 0xffffff, s: 1.4, n: 1.4 }], 0xc9ced1: ['metal', { c: 0xb8bec3, s: .5, m: .9, r: .7 }], 0x6d6f70: ['rust', { c: 0xb9b4b0, s: 1.6, n: .9 }, 0, LSN], 0x6f767b: ['deck', { c: 0xffffff, s: 1.6, m: .3 }], 0xaeb4b8: ['rock', { c: 0xb4b9bd, s: .5, n: 1.2, m: .85, r: .6, e: 1.1 }], 0xa8adb0: ['rock', { c: 0x9ba0a3, s: .3, n: 1, m: .5, r: .8 }] };
for (const h of [0x4c5458, 0x8b9093, 0x7c8285, 0x3c5a4a, 0x2f4a3a, 0x6a2b24, 0x8d9396, 0x3a4a3e, 0x8a8f92, 0x15171a, 0x6d5a2c, 0x4a4f52, 0xe2e4e0, 0xe9ebe6, 0xc9ccc6, 0x2c3a4a, 0x5b6368]) byCol[h] = 'p';
const LIN = new Set([mBrass, mCopper, mGlass, mLamp, mLit, mHull, mBulw, mDeckM, mWater]), UP = new Set();
