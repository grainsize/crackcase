/* ===== 4화: 당밀에 잠긴 보스턴의 겨울 아침 — 하늘·재질표 ===== */
const cfgSun = new T.Vector3(...REAL_CFG.sun).normalize(); sunDir.set(cfgSun.x, .36, cfgSun.z).normalize();
R.grade = { ex: .92, sat: 1.04, rk: .30, ray: [1, .84, .62], sh: [-.008, .0, .012], hi: [.014, .006, -.010] };
scene.fog.color.setRGB(.40, .40, .40); scene.fog.density = .0058;
let skyMesh = null; scene.traverse(o => { if (o.material === skyMat) skyMesh = o; });
const skyT = tl.load(TX + 'sky_winter.webp'); skyT.minFilter = T.LinearFilter; skyT.generateMipmaps = false; skyT.wrapS = T.RepeatWrapping; const sky0 = Math.atan2(-.77, .62), sky1 = Math.atan2(cfgSun.z, cfgSun.x), dU = (sky0 - sky1) / 6.2831853;
skyMesh.material = new T.ShaderMaterial({ side: T.BackSide, fog: false, depthWrite: false, uniforms: { m: { value: skyT }, sun: { value: cfgSun } },
  vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
  fragmentShader: `varying vec3 d;uniform sampler2D m;uniform vec3 sun;void main(){vec3 n=normalize(d);float y=n.y;n.y=max(n.y,0.);n=normalize(n); float az=atan(n.z,n.x)/6.2831853+.5+${dU.toFixed(5)}; vec2 u=vec2(az,asin(clamp(n.y,-1.,1.))/3.1415927+.5);vec3 c=pow(texture2D(m,vec2(fract(u.x),u.y)).rgb,vec3(2.2));float l=dot(c,vec3(.33));c*=.95+pow(l,2.)*1.6;c=mix(c,vec3(l)*vec3(1.05,1.,.94),.35);
    float s=max(dot(normalize(d),sun),0.);c+=vec3(1.,.74,.50)*(pow(s,10.)*.25+pow(s,90.)*.8);vec3 h=vec3(.42,.415,.40)+vec3(.95,.74,.55)*pow(s,5.)*.6;c=mix(h,c,smoothstep(-.01,.18,y));gl_FragColor=vec4(c,1.);}` });
skyMesh.material.uniforms.m.value.wrapS = T.RepeatWrapping; camera.far = 1200; camera.updateProjectionMatrix(); skyMesh.renderOrder = -10; skyMesh.frustumCulled = false; skyMesh.raycast = () => {};
scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = .34; o.color.setRGB(.62, .74, 1); o.groundColor.setRGB(.26, .18, .12); } });
sun.color.setRGB(1, .78, .54); sun.intensity = 3.4; sun.shadow.mapSize.set(LOW ? 1024 : 4096, LOW ? 1024 : 4096); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } sun.shadow.radius = 2; sun.shadow.bias = -.0004; sun.shadow.normalBias = .05; sun.shadow.autoUpdate = false; { let n = 0; R.tick.push(() => { if (n++ % (LOW ? 3 : 2) === 0) sun.shadow.needsUpdate = true; }); }
new T.RGBELoader().setDataType(T.HalfFloatType).load(TX + 'env_winter.hdr', t => { t.mapping = T.EquirectangularReflectionMapping; const p = new T.PMREMGenerator(renderer); scene.environment = p.fromEquirectangular(t).texture; t.dispose(); p.dispose(); });
for (const m of envMats) { m.envMap = null; m.needsUpdate = true; }
R.helm = 0x15161a;
/* 당밀: 일정 높이 아래는 갈색으로 젖어 번들거리고, 위쪽 가장자리는 흘러내린 자국 */
const MOLS = '#include <lights_fragment_end>\n reflectedLight.indirectSpecular*=mix(vec3(1.),vec3(.36,.215,.125),mK); reflectedLight.directSpecular*=mix(vec3(1.),vec3(.60,.45,.32),mK);';
function molasses(m, o = {}) { if (!m || !m.isMeshStandardMaterial || m.userData.mol) return m; m.userData.mol = 1; return addC(m, 'mol' + (o.h || 1), sh => { if (!sh.uniforms.wN) { sh.uniforms.wN = { value: tex('noise') }; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D wN;'); }
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nfloat mK;').replace('#include <lights_fragment_end>', MOLS);
  sh.fragmentShader = sh.fragmentShader.replace('#include <lights_physical_fragment>', `
   #ifdef USE_FOG
   { vec3 p=cameraPosition+vFogW, wn=inverseTransformDirection(normal,viewMatrix); float a=texture2D(wN,vec2(p.x+p.z*.7,p.z-p.x*.4)*.05).r, b=texture2D(wN,vec2((p.x+p.z)*.55,p.y*.05)).g, c=mix(texture2D(wN,p.xz*.5).b,texture2D(wN,vec2((p.x-p.z)*1.7,p.y*.12)).b,step(abs(wn.y),.6)); mK=0.; float dt=length(p.xz-vec2(6.,8.)); float H=(${(o.h || 1).toFixed(2)})*(.35+a*1.7+b*.75*step(abs(wn.y),.6)+c*.35)*(1.1-smoothstep(20.,60.,dt)*.45); float k=smoothstep(H+.05,H-.05,p.y); k*=1.-smoothstep(.86,.96,c)*.6; float th=smoothstep(H,H-.5,p.y);
     diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.050,.019,.007),vec3(.014,.0055,.002),th),k*.94); roughnessFactor=mix(roughnessFactor,.09+.08*c,k); metalnessFactor*=1.-k; normal=normalize(mix(normal,normalize(vNormal)*faceDirection,k*.75)); mK=k; }
   #endif
   #include <lights_physical_fragment>`); }); }
setM(mWood, 'walnut', { c: 0xa08c74, s: 1.1, n: 1.3 }); setM(mPlk, 'plank', { c: 0xa3876a, s: 1.9, n: 1.4 }); setM(mBrick, 'brick', { c: 0x6d6a6a, s: .95, n: 1.1, r: 1 }); setM(mStoneB, 'stone', { c: 0xb4b0a8, s: 2, n: 1.2 }); setM(mCanvas, 'linen', { s: .8, n: 1.2 }); mCanvas.color.set(0xa8a08a); tintLum(mCanvas, .75, .8); setM(mPaper, 'linen', { c: 0xffffff, s: .5, n: .15, r: .9 }); mPaper.color.set(0xd8ceb4); tintLum(mPaper, .9, .15);
setM(mIron, 'rust', { c: 0x8d8a88, s: 1.4, n: .5, m: .25, r: .8, e: .8 }); mIron.color.setRGB(.16, .165, .165); tintLum(mIron, 2.2, .5); mIron.color.setRGB(.017, .019, .020); setM(mTyre, 'metal', { c: 0xb0b2b4, s: .4, n: .5, m: .95, r: .7 });
setM(mTank, 'rust', { c: 0xffffff, s: 3, n: .8, r: 1 }); mTank.color.set(0x4e3118); paint(mTank, .34, { s: 2.2 }); setM(mTankIn, 'rust', { c: 0x9b938c, s: 2.4, n: .7, m: .35, r: .8, e: .9 }); setM(mEdge, 'rock', { c: 0xb0aca4, s: .4, n: 1.3, m: .75, r: .6, e: 1.2 }); mTank.side = mTankIn.side = mEdge.side = T.DoubleSide;
Object.assign(mBrass, { metalness: 1, roughness: .3, envMapIntensity: 1.2 }); mBrass.color.set(0xb98a3c).convertSRGBToLinear(); Object.assign(mGlassD, { roughness: .05, metalness: 0, envMapIntensity: 1.5 }); mGlassD.color.setRGB(.008, .010, .013);
Object.assign(mMol, { roughness: .06, metalness: 0, envMapIntensity: 1.5 }); mMol.color.setRGB(.010, .0035, .0012); Object.assign(mWater, { roughness: .12, envMapIntensity: .9 }); mWater.color.setRGB(.016, .013, .009); mLamp.emissive.setRGB(1, .7, .38); mLamp.emissiveIntensity = .7; mDarkIn.color.setRGB(.004, .004, .004);
for (const m of [mIron, mBrick, mStoneB, mPlk, mWood]) weather(m, { amt: 0, macro: .6 });
const PT = .22, SNOW = { amt: 0, macro: .3 }, byCol = { 0x1c2422: 'p', 0x2f3d4a: 'p', 0x7a1c16: 'p', 0x22342a: 'p', 0xe4e4e0: ['linen', { c: 0xffffff, s: 0, n: .2 }] }, LIN = new Set([mBrass, mGlassD, mMol, mWater, mLamp, mDarkIn]), UP = new Set([mBrick, mStoneB, mPlk]);
