/* 실사 그래픽 준비: 본 게임 코드보다 먼저 읽힌다. ?real=0 을 붙이면 예전 그래픽 */
window.REAL = !/[?&]real=0/.test(location.search) && !!document.createElement('canvas').getContext('webgl2');
window.REAL_Q = [];
if (window.REAL) (function () {
  const C = window.REAL_CFG || (window.REAL_CFG = { sun: [-0.462, 0.17, 0.87], sunFog: [1.0, 0.66, 0.36], mist: 0.036, mistTop: 5.5 });
  const v = a => 'vec3(' + a.map(x => x.toFixed(4)).join(',') + ')', S = THREE.ShaderChunk;
  /* 안개: 땅에 깔리는 새벽 안개 + 해 쪽은 금빛 */
  S.fog_pars_vertex = '#ifdef USE_FOG\n varying float fogDepth; varying vec3 vFogW;\n#endif';
  S.fog_vertex = '#ifdef USE_FOG\n fogDepth=-mvPosition.z; vFogW=transpose(mat3(viewMatrix))*mvPosition.xyz;\n#endif';
  S.fog_pars_fragment = '#ifdef USE_FOG\n uniform vec3 fogColor; varying float fogDepth; varying vec3 vFogW;\n#ifdef FOG_EXP2\n uniform float fogDensity;\n#else\n uniform float fogNear; uniform float fogFar;\n#endif\n#endif';
  S.fog_fragment = `#ifdef USE_FOG
    float fD=length(vFogW); vec3 fR=vFogW/max(fD,.001);
   #ifdef FOG_EXP2
    float fA=fogDensity*fD, y0=cameraPosition.y, dy=vFogW.y, k=1./${C.mistTop.toFixed(2)};
    float hI=abs(dy)>.01 ? (exp(-max(y0,0.)*k)-exp(-max(y0+dy,0.)*k))/(dy*k) : exp(-max(y0,0.)*k);
    float fogFactor=1.-exp(-fA*fA-fD*hI*fogDensity*${(C.mist * 100).toFixed(3)}*.14);
   #else
    float fogFactor=smoothstep(fogNear,fogFar,fD);
   #endif
    float fS=max(dot(fR,normalize(${v(C.sun)})),0.);
    vec3 fC=mix(fogColor,${v(C.sunFog)}*1.5,pow(fS,5.)*.75)+${v(C.sunFog)}*pow(fS,40.)*.9;
    ${C.deep ? 'gl_FragColor.rgb*=exp(-fD*' + v(C.deep) + ');' : ''}
    gl_FragColor.rgb=mix(gl_FragColor.rgb,fC,clamp(fogFactor,0.,1.));
   #endif`;
})();
