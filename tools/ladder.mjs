// plays every new flower ladder: run up, Q, steer to the next flower, Q ... does he get the prize at the top?
import { pathToFileURL } from 'node:url';
const root=process.argv[2]+'/', only=process.argv[3]; const { installDomShim } = await import(pathToFileURL(process.env.HOME+'/.claude/skills/pixelcore/scripts/node-run.mjs').href); installDomShim('?mute=1&at=fair');
const log=console.log; console.log=()=>{}; await import(pathToFileURL(root+'main.js').href); const {live,RUN}=await import(pathToFileURL(root+'area.js').href); const px=globalThis.__px; while(!px.ready) await new Promise(r=>setTimeout(r,10)); console.log=log;
let bad=0;
for (const id of ['village','twin','fair','sea','road','oldtown','unfinished','leak','options','lockdown']) { if(only&&only!==id) continue; const d=(await import(root+'areas/'+id+'.js')).default, F=d.flowers; 
  const L=[]; for(const f of F){ if(!L.length||Math.abs(f[0]-L.at(-1).at(-1)[0])>90) L.push([f]); else L.at(-1).push(f); }
  for(const l of L){ const top=[...(d.high??[])].filter(m=>Math.abs(m[0]-l.at(-1)[0])<40&&m[1]<l.at(-1)[1]+10).at(-1); RUN.powers.add('flute'); RUN.god=true; for (const q of ['village','fields','twin','fair','sea']) RUN.seen.add(q); RUN.fires.clear();
    px.app.switchTo(id,{x:l[0][0]-60,day:2}); for(let i=0;i<40;i++){px.step(1); await new Promise(r=>setTimeout(r,0));}
    const S=live.sim,A=()=>live.sim.ctl.anim, I=px.input; let n=0,ok=false,tr=[]; const before=()=>RUN.fires.size;
    for(let i=0;i<700&&!ok;i++){ const a=A(), m=live.sim.moves, next=l[n], tx=next?next[0]:top[0]; if(i%20===0) tr.push(`${Math.round(a.x)},${Math.round(a.y)}${live.sim.cine?'c':''}`);
      I.release('flute'); if(Math.abs(tx-a.x)>3){ I.hold(tx>a.x?'right':'left'); I.release(tx>a.x?'left':'right'); } else { I.release('left'); I.release('right'); }
      if(m.pull>=0){ const nx=(l[n]??top)[0]; I.hold(nx>a.x?'right':'left'); I.release(nx>a.x?'left':'right'); }
      else if(next&&m.near()>=0&&F[m.near()]===next&&(n===0?a.grounded:live.sim.ctl.vy>-90)){ I.hold('flute'); n++; }
      px.step(1); ok=before()>0; if(i%60===0) await new Promise(r=>setTimeout(r,0)); }
    for(const k of ['left','right','flute']) I.release(k); if(!ok) bad++; log(id,l[0][0],l.length+' flowers', ok?'OK':'MISSED '+n+' '+top+' | '+tr.slice(0,14).join(' ')); } }
log(bad?bad+' bad':'every ladder works'); process.exit(0)
