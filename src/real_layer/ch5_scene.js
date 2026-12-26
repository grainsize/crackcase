/* ===== 5화: 판버러의 가을 아침과 격납고 — 하늘·재질표 ===== */
const cfgSun = new T.Vector3(...REAL_CFG.sun).normalize(); sunDir.set(cfgSun.x, .46, cfgSun.z).normalize();
R.grade = { ex: .92, sat: 1.06, rk: .30, ray: [1, .84, .62], sh: [-.008, .0, .012], hi: [.014, .006, -.010] };
scene.fog.color.setRGB(.44, .49, .54); scene.fog.density = .0030;
let skyMesh = null; scene.traverse(o => { if (o.material === skyMat) skyMesh = o; });
const skyT = tl.load(TX + 'sky_winter.webp'); skyT.minFilter = T.LinearFilter; skyT.generateMipmaps = false; skyT.wrapS = T.RepeatWrapping; const sky0 = Math.atan2(-.77, .62), sky1 = Math.atan2(cfgSun.z, cfgSun.x), dU = (sky0 - sky1) / 6.2831853;
skyMesh.material = new T.ShaderMaterial({ side: T.BackSide, fog: false, depthWrite: false, uniforms: { m: { value: skyT }, sun: { value: cfgSun } },
  vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
  fragmentShader: `varying vec3 d;uniform sampler2D m;uniform vec3 sun;void main(){vec3 n=normalize(d);float y=n.y;n.y=max(n.y,0.);n=normalize(n); float az=atan(n.z,n.x)/6.2831853+.5+${dU.toFixed(5)}; vec2 u=vec2(az,asin(clamp(n.y,-1.,1.))/3.1415927+.5);vec3 c=pow(texture2D(m,vec2(fract(u.x),u.y)).rgb,vec3(2.2));float l=dot(c,vec3(.33));c*=.95+pow(l,2.)*1.6;
    float s=max(dot(normalize(d),sun),0.);c+=vec3(1.,.74,.50)*(pow(s,10.)*.25+pow(s,90.)*.8);vec3 h=vec3(.46,.51,.56)+vec3(.95,.74,.55)*pow(s,5.)*.6;c=mix(h,c,smoothstep(-.01,.18,y));gl_FragColor=vec4(c,1.);}` });
skyMesh.material.uniforms.m.value.wrapS = T.RepeatWrapping; camera.far = 1200; camera.updateProjectionMatrix(); skyMesh.renderOrder = -10; skyMesh.frustumCulled = false; skyMesh.raycast = () => {};
scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = .34; o.color.setRGB(.62, .74, 1); o.groundColor.setRGB(.26, .25, .22); } });
sun.color.setRGB(1, .86, .68); sun.intensity = 3.1; sun.shadow.mapSize.set(LOW ? 1024 : 4096, LOW ? 1024 : 4096); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } sun.shadow.radius = 2; sun.shadow.bias = -.0004; sun.shadow.normalBias = .05; sun.shadow.autoUpdate = false; { let n = 0; R.tick.push(() => { if (n++ % (LOW ? 3 : 2) === 0) sun.shadow.needsUpdate = true; }); }
new T.RGBELoader().setDataType(T.HalfFloatType).load(TX + 'env_winter.hdr', t => { t.mapping = T.EquirectangularReflectionMapping; const p = new T.PMREMGenerator(renderer); scene.environment = p.fromEquirectangular(t).texture; t.dispose(); p.dispose(); });
for (const m of envMats) { m.envMap = null; m.needsUpdate = true; }
R.helm = 0x15161a;

setM(mWood, 'plank', { c: 0xb09a7c, s: 1.6, n: 1 }); setM(mBrick, 'brick', { c: 0x8a7c74, s: .95, n: 1.1, r: 1 }); setM(mFloor, 'conc', { c: 0xb4b4b0, s: .32, n: .8, r: 1 }); setM(mGrassG, 'grass', { c: 0x8f9a70, s: .4, n: 1 }); setM(mCanvas, 'linen', { s: .8, n: 1.2 }); mCanvas.color.set(0x74735a); tintLum(mCanvas, .75, .8); setM(mPaper, 'linen', { c: 0xffffff, s: .5, n: .15, r: .9 }); mPaper.color.set(0xd8d2c0); tintLum(mPaper, .9, .15);
/* 알루미늄 외판: 리벳 줄과 얇은 판의 잔물결. 흰 칠과 파란 띠도 같은 요철을 쓴다 */
setM(mAlu, 'alu', { c: 0xffffff, s: .42, n: .75, m: .92, r: 1, e: 1.15 }); setM(mWhite, 'alu', { c: 0xffffff, s: .42, n: .6, m: 0, r: .95 }); mWhite.color.set(0xdfe2e0); tintLum(mWhite, 1.05, .35); setM(mBlue, 'alu', { c: 0xffffff, s: .42, n: .6, m: 0, r: .8 }); mBlue.color.set(0x14284c); tintLum(mBlue, 1.1, .3); setM(mInner, 'alu', { c: 0xffffff, s: .42, n: .5, m: .1, r: 1.3 }); mInner.color.set(0x343d28); tintLum(mInner, 1, .4); setM(mEdge, 'metal', { c: 0xc4c8ca, s: .4, n: .4, m: .95, r: .7 }); for (const m of [mAlu, mWhite, mBlue, mInner, mEdge]) m.side = T.DoubleSide;
setM(mIron, 'metal', { c: 0xffffff, s: .8, n: .4, m: .2, r: 1 }); mIron.color.set(0x3e4a50); tintLum(mIron, 1, .3); setM(mTyre, 'metal', { c: 0xb0b2b4, s: .4, n: .5, m: .95, r: .75 }); setM(mTankW, 'hull', { c: 0xffffff, s: 2.6, n: .7, m: .1, r: .9 }); mTankW.color.set(0x54707c); tintLum(mTankW, 1.1, .6); setM(mSheet, 'metal', { c: 0xffffff, s: 2, n: .4, m: .15, r: 1.1 }); mSheet.color.set(0x47554f); tintLum(mSheet, 1, .4); mSheet.side = T.DoubleSide;
setM(mPipe, 'metal', { c: 0xffffff, s: .8, n: .5, m: .1, r: .9 }); mPipe.color.set(0x24584a); paint(mPipe, .18, { s: .8 }); mYel.color.set(0xb98a1c); setM(mYel, 'metal', { c: 0xffffff, s: .8, n: .4, m: .05, r: .9 }); mYel.color.set(0xb08420); paint(mYel, .16, { s: .7 });
/* 골함석 */ addC(mSheet, 'corr', sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <lights_physical_fragment>', `
  #ifdef USE_FOG
  { vec3 p=cameraPosition+vFogW, wn=inverseTransformDirection(normal,viewMatrix); float q=abs(wn.x)>.7?p.z:(abs(wn.y)>.5?p.z:p.x); vec3 ax=abs(wn.x)>.7||abs(wn.y)>.5?vec3(0.,0.,1.):vec3(1.,0.,0.); float fd=smoothstep(60.,14.,length(vFogW)); normal=normalize(normal+(viewMatrix*vec4(ax*cos(q*41.)*.55*fd,0.)).xyz); diffuseColor.rgb*=1.-.25*fd*(.5-.5*sin(q*41.)); }
  #endif
  #include <lights_physical_fragment>`); });
Object.assign(mBrass, { metalness: 1, roughness: .3, envMapIntensity: 1.2 }); mBrass.color.set(0xb98a3c).convertSRGBToLinear(); Object.assign(mGlassD, { roughness: .04, metalness: 0, envMapIntensity: 1.6 }); mGlassD.color.setRGB(.006, .009, .013); Object.assign(mWater, { roughness: .05, envMapIntensity: 1.3 }); mWater.color.setRGB(.010, .035, .040); mLamp.emissive.setRGB(1, .82, .56); mLamp.emissiveIntensity = 2.2; mSkyL.emissive.setRGB(.62, .74, .86); mSkyL.emissiveIntensity = .95; mSkyL.color.setRGB(.2, .22, .24); mDarkIn.color.setRGB(.006, .006, .007); mTag.color.set(0xd8a818).convertSRGBToLinear();
weather(mTankW, { amt: 0, macro: .8 }); weather(mFloor, { amt: 0, macro: .7 }); weather(mBrick, { amt: 0, macro: .6 });
const PT = .15, SNOW = { amt: 0, macro: .3 }, byCol = { 0x2f3d4a: 'p', 0x45524a: 'p', 0x2f4152: 'p' }, LIN = new Set([mBrass, mGlassD, mWater, mLamp, mSkyL, mDarkIn, mTag]), UP = new Set([mBrick]);
