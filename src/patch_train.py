# 1화: 멀쩡한 뒤 객차를 11량에서 6량으로 줄이고 꼬리등을 단다
a="for(let i=0;i<11;i++){ const z=-16.5-i*5.5"
if a in s:
    s=s.replace(a,"for(let i=0;i<6;i++){ const z=-16.5-i*5.5",1)
    s=s.replace("/* 잔해 배치 */","""/* 잔해 배치 */
function tailLamps(z){ const lm=new T.MeshStandardMaterial({color:0xff4030,emissive:0xff2a14,emissiveIntensity:2.4}); for(const x of[-.75,.75]){ box(.18,.26,.12,M(0x1c1c1c),x,2.05,z,scene); box(.13,.13,.04,lm,x,2.08,z-.07,scene); } const pl=new T.PointLight(0xff4a30,.8,5); pl.position.set(0,2,z-.6); scene.add(pl); }""",1)
    s=s.replace("col(0,z-1.9,1.5); }","col(0,z-1.9,1.5); if(i===5) tailLamps(z-2.62); }",1)
    assert 'tailLamps(z-2.62)' in s
