// @ts-check
/** the desktop app (desktop/main.cjs) opens the game with ?release=1: no test panel there */
/** TEMPORARY (the user, 2026-12-29): T opens the panel in the desktop app too, for testing. SET TO false BEFORE THE STEAM RELEASE. */
const PANEL_IN_APP = true;
const RELEASE = typeof location !== 'undefined' && new URLSearchParams(location.search).get('release') === '1';
// The testing panel (T): go anywhere, take any move, skip to a boss. While it has been used the real save is left alone.
import { AREAS, RUN, live } from './area.js'; import { ROOMS, POWERS, WAYS } from './world.js'; import { W, H } from './kit.js'; import { lv, stepLevel } from './diff.js'; void W; void H;
const STORY = [['village', 'Willowmere'], ['fields', 'The fields'], ['twin', 'Ashbrook'], ['fair', 'The fair'], ['train', 'The night train'], ['roofs', 'The rooftops'], ['sea', 'The sea'], ['mountain', 'The mountain'], ['valley', 'The flower valley'], ['castle', 'The castle'], ['road', 'The old road'], ['clockworks', 'Under the road'], ['oldtown', 'First village'], ['unfinished', 'The grey place'], ['grid', 'The white grid'], ['desk', 'The paper'], ['leak', 'The torn world'], ['options', 'The settings'], ['folders', 'Between the folders'], ['games', 'The wrong games'], ['lockdown', 'Machine room'], ['testroom', 'The test room'], ['course', 'The test course'], ['seven', 'The new quest giver']];
/** [name, area, x] */
const FIGHTS = [['Fair games', 'fair', 380], ['Train signals', 'train', 700], ['Train tunnels', 'train', 2400], ['Loose wagons', 'train', 3520], ['Fast', 'options', 340], ['Upside down', 'options', 1440], ['Swapped keys', 'options', 2350], ['Zoomed in', 'options', 3040], ['Gravity', 'options', 3990], ['The Champion', 'sea', 4600], ['Flower chain', 'mountain', 1380], ['Strong wind', 'mountain', 2030], ['Avalanche', 'mountain', 3270], ['The Snow Giant', 'mountain', 4860], ['The guards', 'castle', 850], ['Burning towers', 'castle', 3660], ['The Dragon', 'castle', 4700], ['Dragon ride', 'castle', 5480], ['Star Zapper', 'games', 740], ['Floppy Bat', 'games', 1440], ['Block Drop', 'games', 2240], ['Dance Machine', 'games', 2880], ['The Bug', 'road', 5600], ['The drawing', 'grid', 2810], ['The pull (NO)', 'road', 2640], ['The chase', 'unfinished', 2416], ['The big cut', 'desk', 4120], ['First mobs', 'leak', 200], ['The Fix', 'lockdown', 3060], ['Last chase', 'lockdown', 4790], ['The Bug eats', 'lockdown', 6500], ['The escape', 'lockdown', 6630], ['Changing rules', 'testroom', 860], ['Testers', 'testroom', 5500], ['BOSS_NEW', 'testroom', 7650], ['Hide behind NPC_07', 'seven', 3880], ['NPC_07', 'seven', 5980]];
const CSS = `#panel{position:fixed;inset:0;display:none;background:#0c0810ee;color:#f4f0e0;font:18px/1.3 ui-monospace,Menlo,monospace;overflow:auto;z-index:9;padding:20px 26px;box-sizing:border-box}
#panel.on{display:block}#panel h1{margin:0 0 4px;font-size:26px;color:#ffd69a}#panel h2{margin:16px 0 7px;font-size:19px;color:#3ce8e0}#panel p{margin:0;color:#b89878;font-size:16px}
#panel div.row{display:flex;flex-wrap:wrap;gap:8px}#panel button{font:inherit;color:#f4f0e0;background:#2a1c24;border:2px solid #8f6446;padding:7px 13px;cursor:pointer}#panel button:hover,#panel button:focus{background:#8f6446;outline:none}
#panel button.yes{background:#ffd69a;color:#140e16;border-color:#ffd69a}#panel button.sub{border-color:#3a8c88;font-size:16px}#panel button.here{border-color:#ffd69a}
#tag{position:fixed;left:50%;transform:translateX(-50%);top:3px;color:#ffd69a;font:15px ui-monospace,Menlo,monospace;display:none;pointer-events:none;z-index:8}`;
/** @param {any} app */
export function createPanel(app) {
  if (typeof document === 'undefined' || typeof document.createElement !== 'function' || !document.body?.append) return;
  const style = document.createElement('style'), box = document.createElement('div'), tag = document.createElement('div'); style.textContent = CSS; box.id = 'panel'; tag.id = 'tag'; document.head.append(style); document.body.append(box, tag);
  const view = document.getElementById('view');
  const show = (/** @type {boolean} */ on) => { RUN.panel = on; box.classList.toggle('on', on); if (on) draw(); else { view?.focus(); const l = [RUN.god && 'CANNOT DIE', RUN.fly && 'FLYING', RUN.fast && 'FAST'].filter(Boolean); tag.textContent = `TEST MODE (T)${l.length ? '  ' + l.join('  ') : ''}`; tag.style.display = RUN.test ? 'block' : 'none'; } };
  /** @param {string} area @param {number} [x] @param {number} [y] */
  const go = (area, x, y) => {
    RUN.test = true; RUN.started = true; const i = STORY.findIndex((s) => s[0] === area); for (let k = 0; k < i; k++) RUN.seen.add(STORY[k][0]); if (i >= 0) for (let k = i; k < STORY.length; k++) RUN.seen.delete(STORY[k][0]);
    if (live.sim) live.sim.leaving = true; const def = AREAS[area].def, at = x ?? (area === 'village' ? 720 : def.start); show(false);
    if (i >= 0 && i < STORY.findIndex((q) => q[0] === 'desk')) RUN.powers.delete('cutter'); RUN.far[area] = at; delete RUN.bags[area]; app.switchTo(area, { x: at, y: y ?? def.startY, day: 2 }); };
  function draw() {
    const here = live.sim?.def.id; box.replaceChildren();
    const el = (/** @type {string} */ t, /** @type {string} */ s, /** @type {any} */ to = box) => { const e = document.createElement(t); e.textContent = s; to.append(e); return e; };
    const row = (/** @type {string} */ title) => { el('h2', title); const r = document.createElement('div'); r.className = 'row'; box.append(r); return (/** @type {string} */ s, /** @type {() => void} */ f, c = '') => { const b = /** @type {HTMLButtonElement} */ (el('button', s, r)); b.className = c; b.onclick = f; }; };
    el('h1', 'TESTING PANEL'); el('p', 'T closes it. Your real save is safe: test mode never saves.');
    const flip = (/** @type {'god' | 'fly' | 'fast'} */ k) => () => { RUN.test = true; RUN[k] = !RUN[k]; draw(); };
    const c = row('Cheats'); c('Cannot die', flip('god'), RUN.god ? 'yes' : ''); c('Fly (arrows)', flip('fly'), RUN.fly ? 'yes' : ''); c('Fast x3', flip('fast'), RUN.fast ? 'yes' : '');
    const m = row('Moves'); for (const [k, p] of Object.entries(POWERS)) m(p.name, () => { RUN.test = true; if (RUN.powers.has(k)) RUN.powers.delete(k); else RUN.powers.add(k); draw(); }, RUN.powers.has(k) ? 'yes' : '');
    m('+1 fire', () => { RUN.test = true; RUN.fire = Math.min(9, RUN.fire + 1); draw(); }, RUN.fire ? 'yes' : '');
    m('Whole map', () => { RUN.test = true; for (const k of Object.keys(AREAS)) if (k !== 'grid') RUN.seen.add(k); WAYS.forEach((_, i) => RUN.ways.add(String(i))); draw(); });
    const f = row('Bosses and big moments'); for (const [n, a, x] of FIGHTS) f(String(n), () => go(String(a), Number(x)));
    const s = row('The story (small numbers: its save points)'); for (const [k, n] of STORY) { s(n, () => go(k), k === here ? 'here' : ''); AREAS[k].def.checks.forEach((/** @type {number} */ x, /** @type {number} */ i) => s(String(i + 1), () => go(k, x), 'sub')); }
    const sec = row('Secrets (optional)');
    sec('Old town: the secret wall', () => { RUN.test = true; RUN.started = true; if (live.sim) live.sim.leaving = true; show(false); RUN.bags.oldtown = { items: [], met: true, bye: 1 }; RUN.far.oldtown = 5380; app.switchTo('oldtown', { x: 5380, y: 320, day: 2, bag: RUN.bags.oldtown }); });
    sec('The server room (take Pixel)', () => go('server'));
    sec('Has Pixel', () => { RUN.test = true; RUN.pixel = !RUN.pixel; draw(); }, RUN.pixel ? 'yes' : '');
    sec(`Difficulty: ${lv().name}`, () => { stepLevel(1); draw(); });
    const r = row('Hidden rooms'); for (const [k, q] of Object.entries(ROOMS)) r(q.name, () => go(k), k === here ? 'here' : '');
    const e = row('More'); e('Back to the title', () => location.reload());
  }
  addEventListener('keydown', (e) => { if (RELEASE && !PANEL_IN_APP) return; if (e.code === 'KeyT' && !e.repeat && !e.metaKey && !e.ctrlKey) { e.preventDefault(); show(!RUN.panel); } else if (e.code === 'Escape' && RUN.panel) { e.stopPropagation(); show(false); } else if (RUN.panel) e.stopImmediatePropagation(); }, true);
}
