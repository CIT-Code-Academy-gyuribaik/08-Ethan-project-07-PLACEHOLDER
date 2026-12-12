// Rebuilds every area's plan:  node tools/brief.mjs   (needs the pixelcore skill)
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { makeBrief } from '../areas/builder.js';
const kit = path.join(os.homedir(), '.claude/skills/pixelcore/scripts/refkit.mjs');
fs.mkdirSync('briefs', { recursive: true });
for (const id of ['village', 'road', 'clockworks', 'unfinished']) {
  const def = (await import(`../areas/${id}.js`)).default;
  fs.writeFileSync(`briefs/${id}.json`, JSON.stringify({ ...makeBrief(def), crowns: undefined }, null, 1));
  try { const out = execFileSync('node', [kit, 'plan', '--brief', `briefs/${id}.json`, '--out', `plans/${id}.json`], { encoding: 'utf8' }); console.log(id, out.split('\n').filter((l) => /ramps|invalid|contra/.test(l)).join(' | ')); }
  catch (e) { console.log(id, 'FAILED', e.stdout, e.stderr); process.exitCode = 1; }
}
