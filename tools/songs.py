# python3 tools/songs.py > songs.json, then harness.mjs run songs.json: renders every song in Chrome and measures it
import json
names=["village","fields","twin","fair","train","menu","peak","castle","sky","arcade","night","clock","old","sea","void","chase","boss","rival","end"]
js="import('./music.js').then(async m=>{const k='%s',t0=performance.now(),d=await m.renderSong(k,30),ms=performance.now()-t0;let p=0,e=0,z=0;for(const v of d){p=Math.max(p,Math.abs(v));e+=v*v;if(!Number.isFinite(v))z++;}const w=[];for(let q=0;q<30;q+=5){let f=0;for(let i=q*44100;i<(q+5)*44100;i++)f+=d[i]*d[i];w.push((10*Math.log10(f/220500)).toFixed(0));}return 'SONG '+k.padEnd(8)+' peak '+p.toFixed(2)+' loud '+(10*Math.log10(e/d.length)).toFixed(1)+'dB bad '+z+' parts '+w.join(',')+' '+ms.toFixed(0)+'ms'})"
print(json.dumps({"width":640,"height":360,"steps":[{"goto":"index.html?mute=1"},{"waitFor":"window.__px && __px.ready","timeout":20000},{"eval":"__px.pause(true);1"}]+[{"eval":js%n} for n in names]}))
