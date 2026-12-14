import { pathToFileURL } from 'node:url';
const root=process.argv[2]+'/'; const { installDomShim } = await import(pathToFileURL(process.env.HOME+'/.claude/skills/pixelcore/scripts/node-run.mjs').href); installDomShim('?mute=1&at=fields&from=1904');
await import(pathToFileURL(root+'main.js').href); const {live,RUN}=await import(pathToFileURL(root+'area.js').href); const px=globalThis.__px; while(!px.ready) await new Promise(r=>setTimeout(r,10));
const go=async(n)=>{for(let i=0;i<n;i++){px.step(1); await new Promise(r=>setTimeout(r,0));}};
const walk=async(label)=>{ live.sim.place(2060,320); await go(10); px.input.hold('right'); let low=0,x=0; for(let i=0;i<200;i++){ await go(1); if(live.sim.def.id!=='fields'||live.sim.dead>0)break; low=Math.max(low,live.sim.ctl.anim.y); x=Math.max(x,live.sim.ctl.anim.x);} px.input.release('right'); console.log(label,'reached x',Math.round(x),'lowest y',Math.round(low), x>2430&&low<=321?'OK':'FELL'); await go(120); };
await go(60); live.sim.v.n=3; live.sim.items.forEach(q=>q.got=true); live.sim.v.drop(); await go(30); await walk('bridge just came down:');
live.sim.place(1904,320); await go(20); const d=live.sim.doors.find(d=>!d.edge&&Math.abs(d.x-1904)<30); console.log('door',d?.label,d?.x); live.sim.through(d); await go(120); console.log('now in',live.sim.def.id); const o=live.sim.doors[0]; live.sim.through(o); await go(120); console.log('back in',live.sim.def.id,'q',live.sim.v.q); await walk('after the mill room:');
process.exit(0)
