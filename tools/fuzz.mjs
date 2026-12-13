// node tools/fuzz.mjs <area> [seed] [ticks per start]: mashes random keys from every save point and reports crashes, freezes and unfair deaths
import { homedir } from 'node:os'; import { pathToFileURL } from 'node:url'; import path from 'node:path';
const [area = 'fields', seed0 = '1', N0 = '5000'] = process.argv.slice(2), N = +N0;
const { installDomShim } = await import(pathToFileURL(path.join(homedir(), '.claude/skills/pixelcore/scripts/node-run.mjs')).href);
installDomShim(`?mute=1&at=${area}`);
const mem = new Map(); Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) } });
await import('../main.js'); const { live, AREAS } = await import('../area.js'), px = globalThis.__px, def = AREAS[area].def;
while (!px.ready) await new Promise((r) => setTimeout(r, 10));
let s = +seed0 * 7919; const rnd = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff, seen = new Map();
const note = (k, d) => { const e = seen.get(k) ?? { n: 0, d }; e.n++; seen.set(k, e); };
let far = 0, deaths = 0, scenes = 0;
for (const x0 of [null, ...def.checks]) {
  px.app.switchTo(area, x0 === null ? {} : { x: x0 }); for (let i = 0; i < 90; i++) { px.step(1); if (i % 10 === 0) await new Promise((r) => setTimeout(r, 1)); }
  const held = new Set(); let t = 0, stuck = 0, hang = 0, last = px.state(), from = live.sim;
  const set = (a, on) => { if (on === held.has(a)) return; on ? (held.add(a), px.input.hold(a)) : (held.delete(a), px.input.release(a)); };
  for (let i = 0; i < N; i++) {
    if (--t <= 0) { t = 3 + Math.floor(rnd() * 30); const r = rnd(); set('right', r < .62); set('left', r > .85); set('jump', rnd() < .45); set('confirm', rnd() < .4); set('interact', rnd() < .25); set('up', rnd() < .15); set('down', rnd() < .08); set('restart', rnd() < .012); set('pause', rnd() < .012); }
    if (live.sim.paused && rnd() < .05) { set('pause', false); px.step(1); px.input.hold('pause'); px.step(1); px.input.release('pause'); }
    try { px.step(1); } catch (e) { note('CRASH ' + e.message, `${x0} ${e.stack.split('\n')[1]}`); break; }
    const q = px.state(), S = live.sim; if (q.area !== area || S !== from) break;
    const where = `start ${x0} tick ${i} x ${q.x} y ${q.y} step ${q.step} say "${q.say.slice(0, 30)}"`;
    if (!Number.isFinite(q.x + q.y)) { note('NaN', where); break; }
    if (q.deaths > last.deaths && last.frozen) note('died while listening', where);
    if (q.deaths > last.deaths) deaths++; if (q.cine && !last.cine) scenes++;
    stuck = q.frozen && !q.paused ? stuck + 1 : 0; if (stuck === 4000) note('frozen for a minute', where);
    hang = q.hold > 0 && !S.say && !S.queue.length ? hang + 1 : 0; if (hang === 120) note('talk hangs', where);
    if (q.x < -20 || q.x > def.width + 20 || q.y > (def.height ?? 360) + 160) note('out of the world', where);
    if (q.cine && S.dead > 0) note('scene while dead', where);
    far = Math.max(far, q.x); last = q;
  }
  for (const a of [...held]) set(a, false);
}
console.log(`${area}: ${def.checks.length + 1} starts, ${deaths} deaths, ${scenes} scenes, farthest ${far}/${def.width}${seen.size ? '' : ' - clean'}`); for (const [k, e] of seen) console.log(`  ${k} x${e.n}: ${e.d}`);
process.exit(seen.size ? 1 : 0);
