// Rebuilds every area's plan:  node tools/brief.mjs   (needs the pixelcore skill)
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { makeBrief } from '../areas/builder.js'; import { ROOM_DEFS } from '../world.js';
const kit = path.join(os.homedir(), '.claude/skills/pixelcore/scripts/refkit.mjs');
fs.mkdirSync('briefs', { recursive: true });
/** @type {Record<string, any>} */ const rooms = {}; const only = process.argv.slice(2);
for (const [id, def] of Object.entries(ROOM_DEFS)) {                      // the hidden rooms share one file
  if (only.length && !only.includes('rooms')) break;
  fs.writeFileSync(`briefs/_${id}.json`, JSON.stringify({ ...makeBrief(def), crowns: undefined }, null, 1));
  try { execFileSync('node', [kit, 'plan', '--brief', `briefs/_${id}.json`, '--out', `briefs/_${id}.plan.json`], { encoding: 'utf8' }); rooms[id] = JSON.parse(fs.readFileSync(`briefs/_${id}.plan.json`, 'utf8')); console.log('room', id); } catch (e) { console.log(id, 'FAILED', e.stdout, e.stderr); process.exitCode = 1; }
}
if (Object.keys(rooms).length) fs.writeFileSync('plans/rooms.json', JSON.stringify(rooms));
for (const id of ['village', 'fields', 'twin', 'fair', 'train', 'roofs', 'mountain', 'valley', 'castle', 'road', 'clockworks', 'oldtown', 'sea', 'unfinished', 'grid', 'desk', 'leak', 'options', 'folders', 'games', 'lockdown', 'testroom', 'course', 'seven', 'editor']) {
  if (only.length && !only.includes(id)) continue;
  const def = (await import(`../areas/${id}.js`)).default;
  fs.writeFileSync(`briefs/${id}.json`, JSON.stringify({ ...makeBrief(def), crowns: undefined }, null, 1));
  try { const out = execFileSync('node', [kit, 'plan', '--brief', `briefs/${id}.json`, '--out', `plans/${id}.json`], { encoding: 'utf8' }); console.log(id, out.split('\n').filter((l) => /ramps|invalid|contra/.test(l)).join(' | ')); }
  catch (e) { console.log(id, 'FAILED', e.stdout, e.stderr); process.exitCode = 1; }
}
