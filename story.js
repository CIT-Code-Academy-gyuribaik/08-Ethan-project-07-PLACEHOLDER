// @ts-check
// The memories he can find (in the order of each area's `memories`) and the music.
/** @type {Record<string, string[]>} */
export const MEMORY = {
  village: ['From up here you can see the whole village. Nobody told you it was pretty.', 'A child once waved at you. You did not know how to wave back.', 'You know the weather line by heart. It has never rained.'],
  road: ['You have stood in the same spot for 1,204 evenings.', 'You practiced a laugh once. No sound came out.', 'You dreamed about a sky with an edge.', 'You asked the smith how it feels to have a name.', 'There was a second line for you once. You can almost hear it.',
    'You always wondered what jumping felt like.', 'Someone thought of you at 3 in the morning.', 'You counted every stone in the square. 4,410.', 'Nobody ever asked you where you were going.'],
  clockworks: ['Your shirt was the default color.', 'PLAYER_1 talked to you 61 times. 61 skips.', 'You were copied from a file called guy_final_2.', 'In an old version you had a dog.', 'The dog was cut to save space. His name was Pixel.', 'You were never in the credits.',
    'A note in the code says: "i like this one".', 'The note is four years old.', 'The dev drew your hair twice. The first one was worse.', 'Falling feels a lot like being loaded.'],
  unfinished: ['The dev kept a backup of you. Twice.', 'You have 1 line. You have said 212 today.', 'NPC_04 wants to know what rain is.', 'This void was going to be an ocean.', 'You would have liked the ocean.', 'Somebody is still awake, typing.', 'Their coffee is cold.', 'They have not pressed delete on you. Not really. Not once.', 'Pixel is still in the files.'],
};

/** A small synth band. Each place has its own tune; hush() stops it for a moment that should be quiet. */
export function createMusic() {
  /** @type {AudioContext | null} */ let ctx = null; /** @type {GainNode | null} */ let out = null;
  let on = true, quiet = false, next = 0, i = 0, mode = 'village';
  /** @type {Record<string, { d: number, tune: number[], bass: number[], lead: OscillatorType, low: OscillatorType, g: number, tick?: number }>} */
  const SONGS = {
    village: { d: .26, tune: [67, 0, 71, 74, 72, 0, 71, 67, 69, 0, 72, 76, 74, 0, 72, 69, 67, 0, 71, 74, 79, 0, 76, 74, 72, 71, 69, 66, 67, 0, 0, 0], bass: [43, 48, 45, 50, 43, 48, 50, 43], lead: 'triangle', low: 'triangle', g: .13 },
    night: { d: .42, tune: [64, 0, 0, 67, 0, 71, 0, 0, 62, 0, 0, 66, 0, 69, 0, 0, 60, 0, 0, 64, 0, 67, 0, 0, 59, 0, 63, 0, 66, 0, 0, 0], bass: [40, 38, 36, 35], lead: 'sine', low: 'triangle', g: .15 },
    clock: { d: .27, tune: [57, 64, 60, 64, 55, 62, 59, 62, 53, 60, 57, 60, 52, 59, 56, 59], bass: [33, 31, 29, 28], lead: 'triangle', low: 'triangle', g: .15, tick: .02 },
    void: { d: .34, tune: [67, 0, 71, 0, 72, 0, 0, 71, 69, 0, 72, 0, 66, 0, 0, 0], bass: [31, 36, 33, 38], lead: 'square', low: 'sine', g: .05 },
    chase: { d: .14, tune: [69, 76, 72, 76, 67, 74, 71, 74, 65, 72, 69, 72, 64, 71, 68, 71], bass: [33, 31, 29, 28], lead: 'triangle', low: 'sawtooth', g: .13, tick: .03 },
    boss: { d: .155, tune: [64, 64, 76, 64, 64, 75, 64, 74, 64, 64, 72, 64, 71, 72, 70, 71], bass: [28, 28, 31, 30], lead: 'square', low: 'sawtooth', g: .055, tick: .03 },
    end: { d: .36, tune: [67, 71, 74, 79, 76, 72, 74, 0, 69, 72, 76, 81, 79, 74, 71, 0], bass: [43, 48, 45, 43], lead: 'triangle', low: 'triangle', g: .13 },
  };
  /** @param {number} m @param {number} t @param {number} d @param {OscillatorType} type @param {number} g */
  const note = (m, t, d, type, g) => {
    if (!ctx || !out || !m) return;
    const o = ctx.createOscillator(), a = ctx.createGain(); o.type = type; o.frequency.value = 440 * 2 ** ((m - 69) / 12);
    a.gain.setValueAtTime(.0008, t); a.gain.exponentialRampToValueAtTime(g, t + .012); a.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(a).connect(out); o.start(t); o.stop(t + d + .02);
  };
  const level = () => { if (out && ctx) out.gain.setTargetAtTime(on && !quiet ? .5 : 0, ctx.currentTime, quiet ? .12 : .4); };
  return {
    start() {
      if (ctx || typeof AudioContext === 'undefined' || new URLSearchParams(location.search).get('mute') === '1' || !navigator.userActivation?.hasBeenActive) return;
      ctx = new AudioContext(); out = ctx.createGain(); out.gain.value = .5; out.connect(ctx.destination); next = ctx.currentTime + .1; level();
    },
    toggle() { on = !on; level(); },
    /** @param {boolean} [q] */ hush(q = true) { quiet = q; level(); },
    /** @param {string} m */ mode(m) { if (m !== mode) { mode = m; i = 0; } quiet = false; level(); },
    update() {
      if (!ctx) return;
      if (next < ctx.currentTime) next = ctx.currentTime + .05;                                        // the tab slept
      const s = SONGS[mode]; while (next < ctx.currentTime + .15) {
        note(s.tune[i % s.tune.length], next, s.d * 2.2, s.lead, s.g); if (i % 4 === 0) note(s.bass[(i >> 2) % s.bass.length], next, s.d * 3.6, s.low, s.low === 'sawtooth' ? .07 : .18);
        if (s.tick) note(96, next, .03, 'square', s.tick); i++; next += s.d;
      }
    },
  };
}
