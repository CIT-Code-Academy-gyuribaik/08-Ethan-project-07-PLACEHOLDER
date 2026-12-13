// Dev only: the hero in every pose of the wall drawings, in a row, for tools/poses.py (it turns them into paper-data.js)
import { createApp } from '../engine/pixelcore.js'; import { HERO } from '../kit.js';
const app = await createApp({ canvas: document.getElementById('view'), width: 640, height: 360, seed: 1, audio: { manifest: {} }, initial: 'a', scenes: { a: () => ({
  update() {}, render(r) {
    const base = { y: 200, vx: 0, vy: 0, facing: 1, grounded: true, state: 'idle', landTick: -1, jumpTick: -1, tick: 0, slope: 0, fall: 0, inWater: false, waterDepth: 0 };
    const put = (x, n, o, pose) => { const v = o.vx ?? 0, x0 = x - v * n / 60; HERO.reset(x0, 200, 1); for (let i = 1; i <= n; i++) HERO.update(1 / 60, { ...base, ...o, x: x0 + v * i / 60, tick: i }); if (pose) { pose(HERO.R.pose); HERO.R.build(); } HERO.draw(r); };
    const run = { vx: 120, state: 'run' };
    put(40, 60, {}); put(90, 60, {}, (p) => p.hands.set([9, 16, NaN, NaN])); put(140, 60, {}, (p) => p.hands.set([9, 25, NaN, NaN]));
    for (let k = 0; k < 4; k++) put(190 + k * 50, 60 + k * 3, run); put(390, 60, { vy: -150, grounded: false, state: 'jump' }); put(440, 60, { vy: -60, grounded: false, state: 'climb' }); put(490, 66, run, (p) => { p.hands.set([13, 20, -11, 19]); }); put(540, 60, {}, (p) => p.hands.set([10, 18, -10, 18])); put(590, 60, {}, (p) => { p.turn = 0; });
  } }) } });
app.start();
