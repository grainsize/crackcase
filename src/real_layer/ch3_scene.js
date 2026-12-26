/* ===== 3화: 수심 3,800 m — 빛·재질표 ===== */
const cfgSun = new T.Vector3(0, 1, 0);
R.grade = { wob: 1, aoFar: 34, ex: 1.18, sat: .98, rk: 0, ray: [0, 0, 0], sh: [-.012, .002, .016], hi: [.010, .006, -.010] };
scene.fog.color.setRGB(.0060, .0300, .0440); scene.fog.density = .034; renderer.setClearColor(0x000000);
skyMat.uniforms.lin.value = 1; skyMat.fragmentShader = 'varying vec3 d;uniform vec3 sun;uniform float lin;void main(){float y=normalize(d).y;gl_FragColor=vec4(mix(vec3(.0042,.0125,.0170),vec3(.0018,.0080,.0150),smoothstep(.25,1.,y)*.8),1.);}'; skyMat.needsUpdate = true;
scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = .55; o.color.setRGB(.14, .26, .32); o.groundColor.setRGB(.03, .05, .055); } });
sun.color.setRGB(.25, .55, .70); sun.intensity = .16;
{ const sc = new T.Scene(), g = new T.SphereGeometry(20, 24, 16), p = g.attributes.position, c = []; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 20, z = p.getZ(i) / 20, x = p.getX(i) / 20, l = Math.pow(Math.max(0, x * .5 + y * .55 + z * .66), 14) * 3; c.push(.010 + .03 * Math.max(0, y) + l, .030 + .07 * Math.max(0, y) + l, .042 + .09 * Math.max(0, y) + l); } g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); sc.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide }))); const pm = new T.PMREMGenerator(renderer); scene.environment = pm.fromScene(sc, 0, 1, 100).texture; pm.dispose(); }
for (const m of envMats) { m.envMap = null; m.needsUpdate = true; }
/* 전조등: 가까운 곳만 또렷하게 */
head.color.setRGB(1, .97, .90); head.intensity = 5; head.distance = 34; head.angle = .60; head.penumbra = .85; head.decay = 1.15; head.shadow.mapSize.set(LOW ? 1024 : 2048, LOW ? 1024 : 2048); head.shadow.bias = -.0004; head.shadow.normalBias = .03; head.shadow.radius = 2; if (head.shadow.map) { head.shadow.map.dispose(); head.shadow.map = null; }
fill.color.setRGB(.72, .82, .86); fill.intensity = .75; fill.distance = 12;
const SILT = [.150, .142, .122], SI = (amt, macro = .5) => ({ amt, macro, col: SILT, nor: 'dirt_n' });
setM(mHull, 'rivet', { c: 0xffffff, s: 0, n: 1.2, r: 1, m: .1, e: .8 }); mHull.side = T.DoubleSide; weather(mHull, SI(.12, .75));
setM(mDeck, 'board', { c: 0x6f5d4c, s: 0, n: 1.8, r: 1 }); weather(mDeck, SI(.56, .8));
setM(mRustD, 'rust', { c: 0xa89a92, s: 1.7, n: 1.3, r: 1, e: .7 }); setM(mRust, 'rust', { c: 0xf2e4d8, s: 1.5, n: 1.2, r: 1, e: .7 }); weather(mRustD, SI(.42, .6)); weather(mRust, SI(.38, .6));
setM(mIron, 'rock', { c: 0x55585a, s: .8, n: .4, m: .5, r: .7, e: 1 }); tintLum(mIron, 1.9, .6); setM(mWood, 'walnut', { c: 0x7a6a58, s: 1, n: 1.6 }); weather(mWood, SI(.45));
setM(mBrass, 'rock', { c: 0x8a8a5c, s: .5, n: .7, m: .55, r: .75, e: 1.2 }); tintLum(mBrass, 1.9, .8); weather(mBrass, SI(.3));
paint(mYel, .10, { s: 1.6 }); mYel.color.setRGB(.62, .36, .025); paint(mWhite, .04, { s: 2 }); mWhite.color.setRGB(.62, .64, .62);
Object.assign(mGlass, { roughness: .03, metalness: .1, envMapIntensity: 3 }); mGlass.color.setRGB(.01, .02, .025); mGlass.emissive.setRGB(.25, .17, .07); mGlass.emissiveIntensity = .5;
mLamp.emissive.setRGB(.85, .95, 1); mLamp.emissiveIntensity = 9; mRed.emissive.setRGB(1, .06, .03); mRed.emissiveIntensity = 5; mDark.color.setRGB(.002, .003, .0035);
mLock.color.setRGB(.55, .36, .10); mLock.envMapIntensity = 2;
const byCol = { 0x3a2a20: ['rust', { c: 0xb0a298, s: 1.6, n: 1.2 }, 0, SI(.25)], 0x2b221c: ['rust', { c: 0xd8b89c, s: .8, n: 1 }], 0x111215: ['rock', { c: 0x1a1b1d, s: .3, n: 1.2, r: .6 }], 0x15161a: ['rock', { c: 0x1a1b1d, s: .3, n: 1.2, r: .6 }], 0x6e6a66: ['rock', { c: 0x9b9791, s: .4, n: 1.4, m: .6, r: .6, e: 1.4 }], 0xb5612a: ['rust', { c: 0xffe2c4, s: 0, n: 1, r: 1 }], 0x3a4a52: 'p', 0x2f3a40: 'p', 0xd8d0b8: ['conc', { c: 0xb8ae98, s: .5 }] };
const PT = .10, SNOW = SI(.18, .3), LIN = new Set([mGlass, mLamp, mRed, mDark, mLock]), UP = new Set();
