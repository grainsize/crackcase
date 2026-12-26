const player = person({coat:0x3f3c37,pants:0x3a3732,hatType:'cap',hat:0x2a2620});
player.pos = new T.Vector3(START[0],0,START[1]); player.vy=0; player.yaw=START[2]||0; scene.add(player.g);
upgrade(player,'Suit.glb',{hat:LOOK.me&&!LOOK.me[1]?null:'fedora',hatColor:0x2a2620,look:LOOK.me||['inv#3a3026','fedora',0x2a241c],colors:{Suit:0x45413a,Tie:0x6b1f1f,Hair:0x3a2a1e}});
const npcs = [];
function npc(o,x,z,face,path,speed){ const c=person(o); c.g.position.set(x,gh(x,z),z); c.g.rotation.y=face||0; c.path=path; c.i=0; c.wait=rr(0,2); c.v=speed||1.3; scene.add(c.g); npcs.push(c); if(!path) col(x,z,.45); if(o.model) upgrade(c,o.model,o.rig||{}); if(o.bark){ c.bark=o.bark; c.barkT=rr(2,9); c.bub=document.createElement('div'); c.bub.className='lbl bub'; c.bub.hidden=true; $('labels').appendChild(c.bub); } return c; }
/* N(모습, x, z, 방향, 경로, 말, 속도) — 모습: [실사 인물#색, 모자, 모자색] */
function N(look,x,z,ry,path,bark,sp){ const k=look[0].split('#'), c=k[1]?parseInt(k[1],16):0x3a3f48, W={lady:1,weld:1}[k[0]], f=W?'WomanWorker.glb':{lab:'Casual.glb',shirt:'Casual.glb',hood:'Casual.glb',vest:'Worker.glb',gen:'Worker.glb',gard:'Farmer.glb',eng:'Farmer.glb'}[k[0]]||'Suit.glb', cc=k[0]==='lab'?0xdadad2:c;
  return npc({coat:cc,hatType:'cap',model:f,bark,rig:{look,hat:look[1]==='fedora'?'fedora':look[1]?'knit':null,hatColor:look[2]||0x2a2622,colors:{LightBlue:cc,Purple:0x2a2a2a,Suit:cc,Worker_Yellow:cc,Worker_Vest:0x2a2a2a,Tie:0x3a2a2a,Brown:0x3a3028}}},x,z,ry,path,sp); }
