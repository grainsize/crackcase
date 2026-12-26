REAL_Q.splice(0).forEach(q => join(...q));

/* ---------- 소품 모델(수레·통·상자)의 단색을 나무 질감으로 ---------- */
R.prop = o => { o.traverse(m => { if (!m.isMesh || !m.material) return; const c = m.material.color.clone(), h = {}; c.getHSL(h); if (!m.geometry.attributes.normal) m.geometry.computeVertexNormals(); m.geometry = m.geometry.clone(); const wp = m.getWorldScale(new T.Vector3()).x || 1; if (h.s < .12 && h.l < .4) { m.material = mIron; realUV(m.geometry, .9 / wp); } else { m.material = R['w' + c.getHexString()] || (R['w' + c.getHexString()] = tintLum(setM(new T.MeshStandardMaterial(), 'walnut', { c: c.lerp(new T.Color(0x8a6a48).convertSRGBToLinear(), .5).multiplyScalar(1.1), n: 1.1 }), 1.9)); realUV(m.geometry, 1 / wp); } R.mats.push(m.material); }); };

for (const q of spots) { q.d.scale.setScalar(.55); q.d.material.opacity = .85; q.r.material.color.set(0xd9a441); q.r.material.opacity = .38; }

