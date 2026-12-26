/* ===== 1화: 하늘·재질표 ===== */
/* ---------- 하늘과 조명 ---------- */
const cfgSun = new T.Vector3(...REAL_CFG.sun).normalize(); if (typeof sunDir !== 'undefined') sunDir.set(cfgSun.x, .30, cfgSun.z).normalize();
scene.fog.color.set(0xb9a48c); scene.fog.density = .0062;
let skyMesh = null; scene.traverse(o => { if (o.material === skyMat) skyMesh = o; });
const skyT = tl.load(TX + (LOW ? 'sky_dawn_m' : 'sky_dawn') + '.webp'); skyT.minFilter = T.LinearFilter; skyT.generateMipmaps = false; skyT.wrapS = T.RepeatWrapping;
const skyM = new T.ShaderMaterial({ side: T.BackSide, fog: false, depthWrite: false, uniforms: { m: { value: skyT }, sun: { value: cfgSun }, k: { value: 1 } },
  vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
  fragmentShader: `varying vec3 d;uniform sampler2D m;uniform vec3 sun;uniform float k;void main(){vec3 n=normalize(d); float y=n.y; n.y=max(n.y,-.02); n=normalize(n);
    vec2 u=vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(n.y,-1.,1.))/3.1415927+.5); vec3 c=texture2D(m,u).rgb; c=pow(c,vec3(2.2)); float l=dot(c,vec3(.33)); c*=1.05+pow(l,3.)*2.2;
    float s=max(dot(normalize(d),sun),0.); vec3 w=vec3(1.,.72,.45); c=mix(c,c*vec3(1.12,.95,.80),.6); c+=w*pow(s,24.)*.35; c=mix(vec3(.50,.385,.28)*(1.+w*pow(s,6.)*1.6),c,smoothstep(-.02,.13,y)); gl_FragColor=vec4(c*k,1.);}` });
if (skyMesh) { skyMesh.material = skyM; skyMesh.renderOrder = -10; skyMesh.frustumCulled = false; skyMesh.raycast = () => {}; }
scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = .28; o.color.set(0x9fb6d8); o.groundColor.set(0x5a4a34); } });
sun.color.set(0xffb46e); sun.intensity = 4.0; sun.shadow.mapSize.set(LOW ? 1024 : 4096, LOW ? 1024 : 4096); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } sun.shadow.radius = 2.2; sun.shadow.bias = -.0003; sun.shadow.normalBias = .045; sun.shadow.autoUpdate = false; { let n = 0; R.tick.push(() => { if (n++ % (LOW ? 3 : 2) === 0) sun.shadow.needsUpdate = true; }); }
renderer.physicallyCorrectLights = false;
new T.RGBELoader().setDataType(T.HalfFloatType).load(TX + 'env_dawn.hdr', t => { t.mapping = T.EquirectangularReflectionMapping; const p = new T.PMREMGenerator(renderer); scene.environment = p.fromEquirectangular(t).texture; t.dispose(); p.dispose(); });

setM(mWood, 'walnut', { c: 0xd9c4a6, s: 1.1, n: 1.2 }); setM(mOak, 'varnish', { c: 0xffd9a8, s: 1.2, r: .75 }); setM(mPlank, 'plank', { c: 0xa08a72, s: 1.9, n: 1.3 }); if (mPlank.map) mPlank.map.repeat.set(1, 1);
setM(mTrim, 'walnut', { c: 0x9a8468, s: 1.2 }); setM(mStone, 'stone', { c: 0xb9bccb, s: 2.2, n: 1.4 }); setM(mCanvas, 'linen', { s: .8, n: 1.2 }); mCanvas.color.set(0xd8c8a6); tintLum(mCanvas, .75, .8);
setM(mChar, 'bark', { c: 0x3a3330, s: 1.0, n: .9, e: .45 }); tintLum(mChar, 2.2, .75);
setM(mIron, 'rock', { c: 0x3b3835, s: .9, n: .35, m: .45, r: .72, e: .6 }); tintLum(mIron, 1.9, .6); mIron.color.multiplyScalar(1.5); setM(mTyre, 'metal', { c: 0xa9adb2, s: .4, n: .6, m: .95, r: .8, e: 1 });
Object.assign(mBrass, { metalness: 1, roughness: .28, envMapIntensity: 1.1 }); mBrass.color.set(0xd2a04a).convertSRGBToLinear(); Object.assign(mCopper, { metalness: 1, roughness: .3, envMapIntensity: 1.1 }); mCopper.color.set(0xc8744a).convertSRGBToLinear();
setM(mRed, 'rock', { c: 0x8c2a20, s: 1, n: .4, r: .75 }); tintLum(mRed, 1.7);
for (const m of [mBrass, mCopper, mTyre, mIron]) { m.envMap = null; m.needsUpdate = true; }
const byCol = { 0x3a332c: ['walnut', { c: 0x8a7c6a, s: 1.3 }], 0x5a3a2c: ['walnut', { c: 0x9a6a50, s: 1.3, n: 1.2 }], 0x3e2c1c: ['walnut', { c: 0x8d7355, s: 1 }], 0x6a5a48: ['board', { c: 0xb8a68c, s: 1.8, r: .8 }], 0x2c2a28: ['rock', { c: 0x34302c, s: 1.6, n: .5, r: .8 }, 1.8], 0x25262a: ['rock', { c: 0x1b1c1f, s: .5, n: 1.5, r: .55 }, 1.8],
  0x24503a: 'p', 0x1f3d5c: 'p', 0x7a2a22: 'p', 0x23492e: 'p', 0x2f5a3c: 'p', 0x7a2f28: 'p', 0x2c4a6e: 'p', 0xd8b24a: 'p', 0x5a3a22: ['varnish', { c: 0xffd0a0, s: .7, r: .8 }], 0x3c5a4a: 'p', 0x2c3a4a: 'p', 0x2a2e33: 'p' };
const LIN = new Set([mBrass, mCopper]), UP = new Set([mPlank, mStone]);
