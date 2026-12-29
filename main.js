// @ts-check
// PLACEHOLDER — it looks like a small cosy game about a village. One continuous walk: village → old road → clockworks → unfinished world.
// Places, people and lines live in areas/*.js; what every area shares (movement, story, saves, hazards) in area.js.
// ?demo=1 plays by itself · ?at=clockworks starts there · &from=4400 starts at a place in it (for testing)
import { createApp, readParam } from './engine/pixelcore.js';
import { createArea, stackDepth, AREAS, live } from './area.js'; import { createPanel } from './panel.js';

const at = readParam(location.search, 'at', 'menu');
const app = await createApp({
  canvas: /** @type {HTMLCanvasElement} */ (document.getElementById('view')), width: 640, height: 360, seed: 1,
  scenes: Object.fromEntries(Object.keys(AREAS).map((id) => [id, (/** @type {any} */ a, /** @type {any} */ data) => createArea(a, id, data ?? {})])), initial: at in AREAS ? at : 'menu',
  input: { preset: 'platformer', padButtons: { 12: ['up'], 13: ['down'], 14: ['left'], 15: ['right'], 0: ['jump', 'confirm'], 1: ['dash', 'cancel'], 2: ['cut'], 3: ['interact'], 4: ['flute'], 5: ['dash'], 8: ['map'], 9: ['pause'], 10: ['music'], 11: ['restart'] }, extraActions: ['restart', 'music', 'flute', 'map', 'cut'], extraKeys: { KeyR: ['restart'], KeyM: ['music'], KeyQ: ['flute'], KeyX: ['cut'], Tab: ['map'] } },
  rendererOptions: { depth: stackDepth }, audio: { manifest: {}, storageKey: 'npc07.audio' } });
app.events.on('jump', (/** @type {any} */ e) => { app.audio.play('jump'); live.sim?.puff?.(e.x, e.y, 4); });
app.events.on('land', (/** @type {any} */ e) => { app.audio.play('land'); const n = e.hard ? 10 : e.fall > 40 ? 6 : e.fall > 12 ? 3 : 0; if (n) live.sim?.puff?.(e.x, e.y, n); if (e.hard) live.sim?.cam?.addTrauma(.18); });   // game feel: dust, and a bump on a big fall
const page = /** @type {any} */ (globalThis).__px;
if (page) { page.life = () => live.sim?.life?.stats ?? null; page.lights = () => live.lights; }
createPanel(app);
app.start();
document.getElementById('view')?.focus();
