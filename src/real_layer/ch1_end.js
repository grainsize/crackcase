/* ---------- 실내에서는 하늘빛을 줄인다 ---------- */
shedLamp.userData.bulb.material.emissive = new T.Color(0xffa040); R.tick.push(() => { shedLamp.userData.bulb.material.emissiveIntensity = flags.lampLit ? 4 : 0; });
let envK = 1; R.tick.push(dt => { const x = player.pos.x, z = player.pos.z, inn = inShed1(x, z) ? .22 : inOffice(x, z) ? .4 : 1; if (Math.abs(inn - envK) > .004) { envK += (inn - envK) * Math.min(1, dt * 4); for (const m of R.mats) { if (m.userData.e0 === undefined) m.userData.e0 = m.envMapIntensity; m.envMapIntensity = m.userData.e0 * envK; } } });

