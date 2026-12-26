/* ---------- 재질 ---------- */
const setM = (m, n, o = {}) => { if (!m) return m; const c = o.c; m.map = tex(n + '_c', true); m.normalMap = tex(n + '_n'); m.normalScale = new T.Vector2(o.n || 1, o.n || 1); m.roughnessMap = tex(n + '_r'); m.roughness = o.r === undefined ? 1 : o.r; m.metalness = o.m || 0; m.envMapIntensity = o.e === undefined ? .75 : o.e;
  if (c !== undefined) m.color.set(c); m.userData.uv = o.s === undefined ? 1 : o.s; m.userData.grain = o.g; m.flatShading = false; m.needsUpdate = true; return m; };
/* 색이 있는 사진 질감 위에 칠 색을 얹을 때: 질감의 명암만 쓴다 */
function tintLum(m, k = 1.6, w = .38) { m.color.convertSRGBToLinear(); m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `#ifdef USE_MAP\n vec3 tl=mapTexelToLinear(texture2D(map,vUv)).rgb; diffuseColor.rgb*=mix(1.,clamp(dot(tl,vec3(.3,.6,.1))*${k.toFixed(2)}*4.,.2,1.9),${w.toFixed(2)});\n#endif`); }; m.customProgramCacheKey = () => 'tl' + k + '_' + w;
  const cl = m.clone; m.clone = function () { const q = cl.call(this); q.onBeforeCompile = m.onBeforeCompile; q.customProgramCacheKey = m.customProgramCacheKey; return q; }; return m; }
/* 재질에 셰이더 조각을 덧붙인다(이미 붙은 조각은 살려 둔다). 위치는 안개 계산용 vFogW에서 얻는다 */
function addC(m, key, fn) { const pr = m.onBeforeCompile, pk = m.hasOwnProperty('customProgramCacheKey') ? m.customProgramCacheKey() : ''; m.onBeforeCompile = sh => { if (pr) pr(sh); fn(sh); }; const k = pk + '|' + key; m.customProgramCacheKey = () => k; const cl = T.Material.prototype.clone; m.clone = function () { const q = new this.constructor().copy(this); q.onBeforeCompile = m.onBeforeCompile; q.customProgramCacheKey = m.customProgramCacheKey; return q; }; m.needsUpdate = true; return m; }
const TRI = 'vec3 wx(){return cameraPosition+vFogW;}';
/* 칠한 강판: 칠 색은 재질 색, 벗겨진 곳은 녹 */
function paint(m, amt = .5, o = {}) { const c = m.color.clone(); setM(m, 'rust', { s: o.s || 1.3, n: o.n || .45, r: 1, m: 0, e: .8 }); m.color.copy(c).convertSRGBToLinear();
  return addC(m, 'pt' + amt, sh => { sh.uniforms.nT = { value: tex('noise') }; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D nT; float pR;')
    .replace('#include <map_fragment>', `vec3 rt=mapTexelToLinear(texture2D(map,vUv)).rgb; rt=mix(vec3(dot(rt,vec3(.4))),rt,.72)*vec3(.80,.78,.80); vec3 n0=texture2D(nT,vUv*.23).rgb; float nz=n0.r*.55+n0.g*.3+texture2D(nT,vUv*1.1).b*.15; pR=smoothstep(${(.93 - amt * .5).toFixed(3)},${(.97 - amt * .5).toFixed(3)},nz); diffuseColor.rgb=mix(diffuseColor.rgb*(.62+.55*nz),rt*1.1,pR);`)
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.42+.3*nz,.92,pR);').replace('#include <normal_fragment_maps>', 'vec3 mN=texture2D(normalMap,vUv).xyz*2.-1.; mN.xy*=normalScale*(.10+1.9*pR); normal=perturbNormal2Arb(-vViewPosition,normal,mN,faceDirection);'); }); }
/* 날씨: 위를 보는 면에 쌓인 눈·펄, 넓은 얼룩 */
function weather(m, o) { if (!m || !m.isMeshStandardMaterial || m.userData.wea) return m; m.userData.wea = 1; const col3 = o.col || [.80, .86, .95], k = JSON.stringify(o);
  return addC(m, 'we' + k, sh => { sh.uniforms.wN = { value: tex('noise') }; sh.uniforms.wM = { value: tex(o.nor || 'snow_n') }; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D wN,wM;')
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
     #ifdef USE_FOG
     { vec3 wp=cameraPosition+vFogW, wn=inverseTransformDirection(normal,viewMatrix); vec2 pu=abs(wn.y)>.6?wp.xz:vec2(wp.x+wp.z,wp.y); float a=texture2D(wN,pu*.035).r, b=texture2D(wN,wp.xz*.11+.3).g, c=texture2D(wN,wp.xz*.6).b; float mc=a*.65+texture2D(wN,pu*.17).g*.35;
       diffuseColor.rgb*=mix(1.,.45+1.1*mc,${(o.macro === undefined ? .5 : o.macro).toFixed(2)});
       float s=smoothstep(${(1 - o.amt).toFixed(3)},${(1 - o.amt + .10).toFixed(3)},(a*.45+b*.40+c*.15)*smoothstep(.45,.9,wn.y));
       vec3 sc=vec3(${col3.map(v => v.toFixed(3)).join(',')})*(.85+.25*c); diffuseColor.rgb=mix(diffuseColor.rgb,sc,s); roughnessFactor=mix(roughnessFactor,.86,s); metalnessFactor*=1.-s; }
     #endif`); }); }
