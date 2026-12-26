/* 재료 탐정 실사 그래픽 층. 게임 규칙은 건드리지 않고 재질·조명·지형·식생·인물·후처리만 바꾼다.
   소재 출처: real/CREDITS.md */
(function () {
if (!window.REAL) return;
const LOW = MOBILE || /[?&]q=low/.test(location.search), R = window.RealGfx = { mats: [], tick: [], LOW };
const tl = new T.TextureLoader(), TX = 'real/tx/', MAXA = Math.min(8, renderer.capabilities.getMaxAnisotropy()), cacheT = {};
function tex(n, srgb, rep = 1) { const k = n + rep; if (cacheT[k]) return cacheT[k]; const t = tl.load(TX + n + '.webp'); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = MAXA; if (srgb) t.encoding = T.sRGBEncoding; t.repeat.set(rep, rep); return cacheT[k] = t; }
function noise2(x, y) { const h = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }, i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v; }
const fbm = (x, y) => noise2(x, y) * .55 + noise2(x * 2.1 + 5, y * 2.1) * .3 + noise2(x * 4.3, y * 4.3 + 9) * .15;
let sd = 77; const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647, rg = (a, b) => a + rn() * (b - a);
const deco = o => { o.traverse(m => { m.userData.nocol = true; m.raycast = () => {}; }); return o; };

const wind = { value: 0 };
const VER = '?v=' + (window.REAL_VER || '1');
