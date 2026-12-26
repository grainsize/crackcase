const seen = new Set();
function fixMat(m) { if (!m || seen.has(m) || !m.isMeshStandardMaterial) return; seen.add(m); if (m.userData.uv !== undefined) { R.mats.push(m); return; } const h = m.color.getHex(), q = byCol[h];
  if (q === 'p' && !m.map && typeof PT !== 'undefined') { paint(m, PT, { s: 1.4 }); weather(m, SNOW); }
  else if (q === 'p' && !m.map) { setM(m, 'rock', { c: h, s: 1.3, n: .22, r: .62, m: .15, e: .9 }); tintLum(m, 1.7, .3); m.color.multiplyScalar(1.25); }
  else if (q && q !== 'p' && !m.map) { setM(m, q[0], q[1]); if (q[2]) tintLum(m, q[2]); if (q[3]) weather(m, q[3]); if (q[0] === 'brick' || q[0] === 'plank') UP.add(m); }
  else { if (!m.map && !m.emissiveMap && !LIN.has(m)) m.color.convertSRGBToLinear(); m.envMapIntensity = .7; if (m.map && m.roughness > .5 && m.roughness < .6) { m.normalMap = tex('varnish_n'); m.normalScale = new T.Vector2(.5, .5); m.envMapIntensity = .9; m.needsUpdate = true; } } R.mats.push(m); }

/* 상자 모서리를 살짝 굴린다: 가장자리에 빛이 맺혀 실물처럼 보인다 */
function chamfer(w, h, d, r) { const P = [], N = [], I = [], hx = w / 2, hy = h / 2, hz = d / 2, S = [hx, hy, hz], ax = [[0, 1, 2], [1, 2, 0], [2, 0, 1]], id = {};
  const vert = (a, sg) => { const p = [0, 0, 0], n = [0, 0, 0]; for (let i = 0; i < 3; i++) p[i] = sg[i] * (i === a ? S[i] : S[i] - r); n[a] = sg[a]; P.push(...p); N.push(...n); return P.length / 3 - 1; };
  for (let a = 0; a < 3; a++) for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) id[a + '' + x + y + z] = vert(a, [x, y, z]);
  const g = (a, s) => id[a + '' + s[0] + s[1] + s[2]]; const tri = (a, b, c) => { const v = i => new T.Vector3(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]), A = v(a), n = v(b).sub(A).cross(v(c).sub(A)); const m = new T.Vector3(P[a * 3] + P[b * 3] + P[c * 3], P[a * 3 + 1] + P[b * 3 + 1] + P[c * 3 + 1], P[a * 3 + 2] + P[b * 3 + 2] + P[c * 3 + 2]); n.dot(m) >= 0 ? I.push(a, b, c) : I.push(a, c, b); };
  const quad = (a, b, c, e) => { tri(a, b, c); tri(a, c, e); };
  for (const [a, u, v] of ax) for (const s of [-1, 1]) { const k = (i, j) => { const q = [0, 0, 0]; q[a] = s; q[u] = i; q[v] = j; return g(a, q); }; quad(k(-1, -1), k(1, -1), k(1, 1), k(-1, 1)); }
  for (const [a, u, v] of ax) for (const i of [-1, 1]) for (const j of [-1, 1]) { const k = (f, e) => { const q = [0, 0, 0]; q[a] = e; q[u] = i; q[v] = j; return g(f, q); }; quad(k(u, -1), k(u, 1), k(v, 1), k(v, -1)); }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) tri(g(0, [x, y, z]), g(1, [x, y, z]), g(2, [x, y, z]));
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); o.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); o.setIndex(I); return o; }
/* 실제 크기에 맞춘 UV: 결은 긴 쪽을 따라간다 */
function realUV(g, tile, up) { const p = g.attributes.position, n = g.attributes.normal; if (!p || !n) return; const u = new Float32Array(p.count * 2), pr = g.parameters || {}; const ox = rn() * 7, oy = rn() * 7;
  if (g.type === 'CylinderGeometry' && g.attributes.uv) { const c = g.attributes.uv, r = Math.max(pr.radiusTop, pr.radiusBottom), L = Math.max(.25, Math.round(6.283 * r / tile * 2) / 2); for (let i = 0; i < p.count; i++) { if (Math.abs(n.getY(i)) > .9) { u[i * 2] = p.getX(i) / tile + ox; u[i * 2 + 1] = p.getZ(i) / tile + oy; } else { u[i * 2] = p.getY(i) / tile + ox; u[i * 2 + 1] = c.getX(i) * L + oy; } } }
  else { g.computeBoundingBox(); const b = g.boundingBox, s = [b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z], long = up ? 0 : s.indexOf(Math.max(...s)); const q = [0, 0, 0], m = [0, 0, 0];
    for (let i = 0; i < p.count; i++) { q[0] = p.getX(i); q[1] = p.getY(i); q[2] = p.getZ(i); m[0] = Math.abs(n.getX(i)); m[1] = Math.abs(n.getY(i)); m[2] = Math.abs(n.getZ(i)); const f = m[0] > m[1] && m[0] > m[2] ? 0 : m[1] > m[2] ? 1 : 2; let a, c;
      if (up) { a = f === 0 ? 2 : 0; c = f === 1 ? 2 : 1; } else { a = long !== f ? long : (f + 1) % 3; c = 3 - f - a; } u[i * 2] = q[a] / tile + ox; u[i * 2 + 1] = q[c] / tile + (up ? 0 : oy); } }
  g.setAttribute('uv', new T.BufferAttribute(u, 2)); }
R.dress = function (root) { root.traverse(o => { if (!o.isMesh || !o.geometry || Array.isArray(o.material)) return; const m = o.material; if (o.userData.dressed) return; o.userData.dressed = true; fixMat(m); if (!m.isMeshStandardMaterial) return;
  let g = o.geometry; if (g.type === 'BoxGeometry' && !o.isInstancedMesh && (!m.map || m.userData.uv)) { const p = g.parameters, k = Math.min(p.width, p.height, p.depth), r = Math.min(.022, k * .16); if (k > .025) { g = chamfer(p.width, p.height, p.depth, r); g.userData = { box: p }; o.geometry = g; } }
  if (m.userData.uv) realUV(o.geometry, m.userData.uv, UP.has(m)); }); };

