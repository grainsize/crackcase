globalThis.document={createElementNS:()=>({addEventListener(){},removeEventListener(){},set src(v){}}),createElement:()=>({getContext:()=>null})}; globalThis.window=globalThis; globalThis.self=globalThis;
const {Tree,TreePreset}=await import('./ez-tree.es.js'); import fs from 'fs';
console.log(Object.keys(TreePreset||{}));
const L=[['oak','Oak Medium',11,o=>{o.leaves.count=Math.round(o.leaves.count*.5);o.leaves.size*=1.22}],['ash','Ash Medium',23,o=>{o.leaves.count=Math.round(o.leaves.count*.5);o.leaves.size*=1.25}],['aspen','Aspen Medium',37,o=>{}],['bush','Bush 1',5,o=>{o.leaves.count=Math.round(o.leaves.count*.6);o.leaves.size*=1.2}]];
const out={}; let buf=[],off=0; const put=a=>{const b=Buffer.from(a.buffer,a.byteOffset,a.byteLength); const o=off; buf.push(b); off+=b.length; const p=(4-off%4)%4; if(p){buf.push(Buffer.alloc(p)); off+=p;} return o;};
for(const [k,p,seed,f] of L){ const t=new Tree(); t.loadPreset(p); t.options.seed=seed; const o=t.options; if(process.argv[2]) console.log(JSON.stringify(o)); 
  for(const i in o.branch.sections) o.branch.sections[i]=Math.max(3,Math.round(o.branch.sections[i]*.5)); for(const i in o.branch.segments) o.branch.segments[i]=Math.max(3,Math.round(o.branch.segments[i]*.7)); f(o); t.generate();
  const e={}; for(const [n,m] of [['b',t.branchesMesh],['l',t.leavesMesh]]){ const g=m.geometry; g.computeBoundingBox(); const P=g.attributes.position.array, S=Math.max(...P.map(Math.abs)); const q=Int16Array.from(P,v=>Math.round(v/S*32767)), N=Int8Array.from(g.attributes.normal.array,v=>Math.round(v*127)), U=Float32Array.from(g.attributes.uv.array); const I=g.index.array; const nv=P.length/3;
    e[n]={S,nv,ni:I.length,p:put(q),n:put(N),u:put(U),i:put(nv>65535?Uint32Array.from(I):Uint16Array.from(I)),i32:nv>65535,h:g.boundingBox.max.y}; }
  out[k]=e; console.log(k,'branch tris',e.b.ni/3,'leaf tris',e.l.ni/3,'h',e.b.h.toFixed(1),e.l.h.toFixed(1),o.leaves.type,o.bark.textureScale); }
fs.writeFileSync('/home/claude/crackcase/real/trees.bin',Buffer.concat(buf)); fs.writeFileSync('/home/claude/crackcase/real/trees.json',JSON.stringify(out)); console.log(off);
