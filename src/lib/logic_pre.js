const TIME_LIMIT = 1800;
let inv = [], flags = {}, paused = true, started = false, timeLeft = TIME_LIMIT, miss = 0, hints = 0, finished = false, searching = null, timeUpSaid = false, DIFF = 'n';
try{ DIFF = localStorage.getItem('mt-diff')==='e' ? 'e' : 'n'; }catch(e){}
const $ = id => document.getElementById(id);
const ENG = () => DIFF==='e';
const HELP_MOVE='<p><b>이동</b>: WASD 또는 방향키, 달리기 Shift, 점프 Space. 휴대폰은 왼쪽 아래 조이스틱. 노란 표식 가까이에서 E·Enter를 누르거나 화면 아래 안내 문구를 클릭(휴대폰은 [조사]).</p><p><b>시점</b>: 화면을 드래그하면 돌아갑니다.</p>';
const ink='#1b2430', RC='<span class="tag" style="margin:0 6px 0 0">재구성</span>';
const GLY = {
  paper:`<rect x="8" y="5" width="24" height="30" fill="#f4f0e4" stroke="${ink}"/><path d="M12 12h16M12 17h16M12 22h12" stroke="${ink}"/><path d="M12 29h14" stroke="#a8321e" stroke-width="2"/>`,
  gauge:`<circle cx="20" cy="20" r="14" fill="#f4f0e4" stroke="${ink}" stroke-width="2"/><path d="M20 20l8-6" stroke="#a8321e" stroke-width="2.4"/><path d="M10 26a12 12 0 0 1-2-6M20 8v3M32 20h-3" stroke="${ink}"/>`,
  loupe:`<circle cx="17" cy="16" r="10" fill="#cfe6ee" stroke="${ink}" stroke-width="2.5"/><path d="M24 24l9 10" stroke="#5a5f66" stroke-width="5" stroke-linecap="round"/>`,
  chip:`<path d="M8 14l12-7 13 8-4 14-13 5-9-9z" fill="#6a4a30" stroke="${ink}"/><path d="M12 17l8-4 7 5" stroke="#b08050" fill="none"/>`,
  film:`<rect x="7" y="8" width="26" height="24" fill="#1c2630" stroke="${ink}"/><path d="M12 14h16M12 26h16" stroke="#8fa6b4"/><path d="M12 20h16" stroke="#e8eef2" stroke-width="1.6"/>`,
  layer:`<rect x="6" y="25" width="28" height="8" fill="#9aa4aa" stroke="${ink}"/><rect x="6" y="18" width="28" height="7" fill="#b86a30" stroke="${ink}"/><rect x="6" y="11" width="28" height="7" fill="#e8ecee" stroke="${ink}"/>`,
  crack:`<rect x="5" y="6" width="30" height="28" fill="#f4f0e4" stroke="${ink}"/><circle cx="12" cy="20" r="4" fill="none" stroke="${ink}" stroke-width="1.6"/><path d="M16 20l6-2 4 3 8-3" stroke="#a8321e" stroke-width="2" fill="none"/>`,
  stress:`<rect x="6" y="8" width="28" height="24" fill="#dfe5ea" stroke="${ink}"/><path d="M6 14q14 0 14 4t14-4M6 26q14 0 14-4t14 4M6 20h28" stroke="#2f6f9f" fill="none"/><circle cx="20" cy="20" r="3" fill="#a8321e"/>`,
  chart:`<path d="M7 6v27h27" stroke="${ink}" fill="none" stroke-width="1.6"/><path d="M9 9q4 14 24 17" stroke="#a8321e" stroke-width="2" fill="none"/><g fill="${ink}"><circle cx="14" cy="17" r="1.5"/><circle cx="20" cy="22" r="1.5"/><circle cx="28" cy="25" r="1.5"/></g>`,
  book:`<path d="M7 7h12q1 0 1 2v25q0-2-2-2H7zM33 7H21q-1 0-1 2v25q0-2 2-2h11z" fill="#f4f0e4" stroke="${ink}"/><path d="M10 13h7M10 17h7M23 13h7M23 17h7" stroke="${ink}"/><path d="M10 27h7" stroke="#a8321e" stroke-width="2"/>`,
  drop:`<path d="M20 6q9 11 9 17a9 9 0 0 1-18 0q0-6 9-17z" fill="#5a9cc0" stroke="${ink}"/><path d="M12 33h16" stroke="#a8321e" stroke-width="2"/>`,
  cold:`<path d="M20 5v30M7 12l26 16M33 12L7 28" stroke="#2f6f9f" stroke-width="2.4"/><circle cx="20" cy="20" r="4" fill="#f4f0e4" stroke="${ink}"/>`,
  seq:`<path d="M6 12h10v8h9v8h10" stroke="#a8321e" stroke-width="2.4" fill="none"/><circle cx="6" cy="12" r="3" fill="${ink}"/><circle cx="35" cy="28" r="3" fill="${ink}"/>`,
  wheel:`<circle cx="20" cy="20" r="14" fill="#9aa4aa" stroke="${ink}" stroke-width="2"/><circle cx="20" cy="20" r="9.5" fill="#22262c"/><circle cx="20" cy="20" r="7.5" fill="#c4ccd0" stroke="${ink}"/><circle cx="20" cy="20" r="2.5" fill="${ink}"/>`
};
const icon = (k,sz=40) => `<svg viewBox="0 0 40 40" width="${sz}" height="${sz}" aria-hidden="true">${GLY[(ITEMS[k]||{}).i]||''}</svg>`;
/* 그래프: xr·yr 범위, 로그 축 가능. L 곡선 [식 또는 점, 색, 이름, 이름x], H 가로선, D 점 */
function plot(o){ const W=340,H=176,x0=44,x1=328,y0=140,y1=16, lg=Math.log10, X=v=>x0+(x1-x0)*(o.lx?(lg(v)-lg(o.xr[0]))/(lg(o.xr[1])-lg(o.xr[0])):(v-o.xr[0])/(o.xr[1]-o.xr[0])), Y=v=>y0-(y0-y1)*(v-o.yr[0])/(o.yr[1]-o.yr[0]); let s=`<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="${o.t}"><path d="M${x0} ${y1-4}V${y0}H${x1}" stroke="${ink}" fill="none"/>`;
  for(const q of o.xt){ const [v,l]=Array.isArray(q)?q:[q,q]; s+=`<path d="M${X(v)} ${y0}v4" stroke="${ink}"/><text x="${X(v)}" y="${y0+14}" font-size="9" text-anchor="middle">${l}</text>`; } for(const v of o.yt) s+=`<text x="${x0-5}" y="${Y(v)+3}" font-size="9" text-anchor="end">${v}</text>`; s+=`<text x="${(x0+x1)/2}" y="${H-6}" font-size="9" text-anchor="middle">${o.xl}</text><text x="${x0+6}" y="${y1+1}" font-size="9">${o.yl}</text>`;
  for(const [v,c,t,dy] of o.H||[]) s+=`<path d="M${x0} ${Y(v)}H${x1}" stroke="${c}" stroke-dasharray="4 3"/><text x="${x1-2}" y="${Y(v)+(dy||-4)}" font-size="9" text-anchor="end" fill="${c}">${t}</text>`; for(const [v,c,t] of o.Vl||[]) s+=`<path d="M${X(v)} ${y0}V${y1+8}" stroke="${c}" stroke-dasharray="3 3"/><text x="${X(v)+3}" y="${y1+16}" font-size="9" fill="${c}">${t}</text>`;
  for(const [f,c,t,tx,dy] of o.L||[]){ let d=''; const n=60; for(let i=0;i<=n;i++){ const v=o.lx?Math.pow(10,lg(o.xr[0])+(lg(o.xr[1])-lg(o.xr[0]))*i/n):o.xr[0]+(o.xr[1]-o.xr[0])*i/n, y=f(v); if(!(y>=o.yr[0]&&y<=o.yr[1])) continue; d+=(d?'L':'M')+X(v).toFixed(1)+' '+Y(y).toFixed(1); } s+=`<path d="${d}" stroke="${c}" stroke-width="2.2" fill="none"/>`; if(t) s+=`<text x="${X(tx)}" y="${Y(f(tx))+(dy||-6)}" font-size="9.5" fill="${c}">${t}</text>`; }
  for(const [a,b,c] of o.D||[]) s+=`<circle cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="3" fill="${c||ink}"/>`; return s+'</svg>'; }
const tbl=(h,r)=>`<table class="tt">${h?`<tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>`:''}${r.map(q=>`<tr>${q.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const P=(t,h)=>`<p${h?' class="hand"':''}>${t}</p>`;
