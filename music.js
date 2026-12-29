// @ts-check
// The soundtrack: a small band written in code. Tunes are scale steps (1 = home note, 8 = the octave, - = hold, . = rest), bars split by |.
// The hero has one theme. Willowmere plays it, Ashbrook plays it in minor, the first village has forgotten half of it,
// the Real NPC_07 plays it louder and faster, and the ending gives it back.
const MAJOR = [0, 2, 4, 5, 7, 9, 11], MINOR = [0, 2, 3, 5, 7, 8, 10], DORIAN = [0, 2, 3, 5, 7, 9, 10], LYDIAN = [0, 2, 4, 6, 7, 9, 11], PHRYGIAN = [0, 1, 3, 5, 7, 8, 10];
const THEME = { ch: '1 6 4 5 1 6 5 1', mel: '3 - 5 - 8 - - 7|6 - - 5 3 - - -|4 - 6 - 8 - 6 -|5 - - - 2 - 3 4|3 - 5 - 8 - - 9|10 - 9 8 6 - - -|2 - 5 4 3 - 2 -|1 - - - . . . .' };
const THEME_B = { ch: '4 5 3 6 4 5 1 5', mel: '6 - 8 - 6 - 5 4|5 - 7 - 5 - - -|3 - 5 - 7 - 5 -|6 - - - 3 - 5 -|4 - 6 - 8 - 9 8|7 - 8 9 7 - 5 -|8 - - - 5 - 3 -|2 - - - . . . .' };
/**
 * root: the tune's home note (midi) · d: seconds per step · form: the parts in order, '-' = the last part's chords with no tune
 * lead / arp / low: [instrument, loudness] · pick: which chord note the arp plays on each step · walk: the bass (0 root, 2 fifth, 3 octave)
 * beat: k kick, s snare, h hat, t tick, . nothing · holes: share of the tune that is forgotten
 * @type {Record<string, any>}
 */
export const SONGS = {
  village: { title: 'Willowmere', root: 67, scale: MAJOR, d: .25, parts: { A: THEME, B: THEME_B }, form: 'A-BA', lead: ['flute', .15], arp: ['pluck', .085], pick: '0 2 3 2 1 2 3 2', low: ['bass', .2], walk: '0 . . . 2 . . .', pad: .022, beat: '..h...h.' },
  fields: { title: 'The fields', root: 62, scale: MAJOR, d: .185, parts: { A: { ch: '1 5 6 4 1 4 5 1', mel: '5 - 8 9 - 10|9 - 7 5 - -|8 - 10 9 - 8|6 - - 4 5 6|5 - 8 9 - 10|11 - 10 8 - 6|7 - 9 8 - 7|8 - - . . .' }, B: { ch: '4 1 4 5 6 4 5 5', mel: '6 - 8 11 - 10|8 - 5 3 - 5|6 - 8 11 - 10|9 - - - - -|10 - 8 6 - 8|8 - 6 4 - 6|5 - 7 9 - 11|9 - 7 5 - -' } }, form: 'A-BA', lead: ['flute', .15], arp: ['pluck', .1], pick: '0 2 3 1 2 3', low: ['bass', .2], walk: '0 . . 2 . .', pad: .02, beat: 'k.hh.h' },
  twin: { title: 'Ashbrook', root: 66, scale: MINOR, d: .29, parts: { A: THEME, B: THEME_B }, form: '-ABA', lead: ['box', .15], arp: ['box', .045], pick: '3 . 2 . 1 . 2 .', low: ['bass', .16], walk: '0 . . . . . 2 .', pad: .026 },
  fair: { title: 'The fair', root: 65, scale: MAJOR, d: .17, parts: { A: { ch: '1 5 1 5 4 1 5 1', mel: '5 - 3 1 - 3|5 - 8 5 - -|5 6 5 3 - 5|2 - - - - -|6 - 8 10 - 8|5 - 8 3 - 5|4 5 4 2 - 7|8 - - . . .' }, B: { ch: '4 1 5 1 4 1 2 5', mel: '8 9 8 6 - 4|5 6 5 3 - 1|2 - 4 7 - 6|5 - - - - -|8 9 8 6 - 4|5 6 5 3 - 5|4 - 6 9 - 8|7 - - - - -' } }, form: 'AABA', lead: ['box', .13], second: ['flute', .05], arp: ['pluck', .08], pick: '. 1 2 . 1 2', low: ['bass', .2], walk: '0 . . 2 . .', pad: .016, beat: 'k.hk.h' },
  train: { title: 'The night train', root: 62, scale: DORIAN, d: .135, parts: { A: { ch: '1 1 4 1 7 4 1 5', mel: '5 - - 3 5 - 8 -|7 - 5 - 3 - - -|6 - - 4 6 - 8 -|5 - - - . . 3 4|4 - - 2 4 - 7 -|6 - 8 - 9 - - -|8 - 7 5 3 - 4 -|2 - - - . . . .' }, B: { ch: '3 7 1 4 3 7 5 5', mel: '10 - - - 9 - 7 -|9 - - - 7 - 4 -|8 - - 7 8 - 5 -|6 - - - - - - -|10 - - - 9 - 7 -|9 - 11 - 9 - 7 -|9 - - - 7 - 5 -|2 - 4 - 5 - 7 -' } }, form: '-AB', lead: ['flute', .13], arp: ['pluck', .085], pick: '0 2 1 2 3 2 1 2', low: ['bass', .2], walk: '0 . 0 3 0 . 2 3', pad: .016, beat: 'khhskhhs' },
  menu: { title: 'Please hold', root: 67, scale: LYDIAN, d: .19, parts: { A: { ch: '1 2 1 6 4 2 5 1', mel: '5 . 5 6 5 . 3 .|4 . 6 . 9 - - -|5 . 5 6 5 . 8 .|6 - - - . . . .|6 . 6 8 6 . 4 .|4 . 6 . 9 - 8 -|7 . 5 . 2 . 7 .|8 - - - . . . .' } }, form: 'A-A-', lead: ['pluck', .16], second: ['box', .05], arp: ['box', .045], pick: '. 2 . 3 . 2 . 4', low: ['bass', .2], walk: '0 . 2 . 3 . 2 .', pad: .02, beat: 't.h.t.hh' },
  peak: { title: 'The white mountain', root: 69, scale: LYDIAN, d: .21, parts: { A: { ch: '1 2 1 5 6 2 4 5', mel: '5 - - 8 - - 7 5|6 - - - 4 - - -|3 - - 5 - - 8 -|7 - - - - - - -|10 - - 9 - - 8 6|9 - - - 6 - - -|8 - 6 - 4 - 6 -|5 - - - . . . .' }, B: { ch: '4 5 3 6 4 2 5 5', mel: '8 - 10 - 11 - 10 8|9 - - - 7 - - -|7 - 9 - 10 - 9 7|8 - - - 6 - - -|6 - 8 - 11 - - -|9 - 8 - 6 - - -|7 - 9 - 12 - 11 -|9 - - - . . . .' } }, form: 'A-B-', lead: ['flute', .14], arp: ['box', .06], pick: '0 2 1 3 2 4 3 2', low: ['bass', .18], walk: '0 . . . 2 . . .', pad: .03, beat: 't...t.h.' },
  roofs: { title: 'Over the roofs', root: 64, scale: DORIAN, d: .15, parts: { A: { ch: '1 4 1 7 3 4 7 1', mel: '5 . 5 8 . 7 5 .|6 . 4 6 - - - -|5 . 5 8 . 9 10 .|9 - 7 - - - - -|7 . 7 10 . 9 7 .|8 . 6 8 - - 6 -|7 . 6 4 . 2 4 .|5 - - - . . . .' }, B: { ch: '4 1 7 3 4 1 5 5', mel: '8 - - 6 8 - 11 -|10 - 8 - 5 - - -|9 - - 7 9 - 11 -|10 - - - 7 - - -|8 - - 6 8 - 11 -|12 - 10 - 8 - - -|9 - 7 - 5 - 4 -|2 - - - . . . .' } }, form: 'AABA', lead: ['pluck', .17], second: ['flute', .05], arp: ['box', .045], pick: '. 2 . 3 . 1 . 2', low: ['bass', .2], walk: '0 . 2 . 0 . 3 2', pad: .016, beat: 'k.hhs.hh' },
  valley: { title: 'Flower to flower', root: 67, scale: LYDIAN, d: .18, parts: { A: { ch: '1 2 6 4 1 2 5 1', mel: '5 - 8 - 10 - 9 8|9 - - 6 - - - -|8 - 10 - 12 - 10 8|11 - - 8 - - - -|10 - 9 - 8 - 5 -|6 - 9 - 11 - 9 -|7 - 9 - 8 - 7 -|8 - - - . . . .' }, B: { ch: '4 2 3 6 4 5 2 5', mel: '6 - - 8 - - 11 -|9 - - - 6 - - -|7 - - 10 - - 12 -|10 - - - 8 - - -|6 - 8 - 11 - 13 -|12 - 11 - 9 - - -|9 - 8 - 6 - 4 -|5 - - - . . . .' } }, form: 'ABAB', lead: ['flute', .15], second: ['box', .04], arp: ['pluck', .08], pick: '0 2 3 4 3 2 1 2', low: ['bass', .18], walk: '0 . . 2 . . 3 .', pad: .026, beat: 'k.h.t.h.' },
  folders: { title: 'Pink, blue, pink', root: 62, scale: DORIAN, d: .14, parts: { A: { ch: '1 1 7 7 4 4 5 1', mel: '8 . . 5 . . 8 .|10 . 8 . 5 . . .|9 . . 7 . . 9 .|11 . 9 . 7 . . .|8 . . 6 . . 8 .|11 . 10 . 8 . 6 .|7 . 9 . 7 . 5 .|8 - - - . . . .' }, B: { ch: '3 7 4 1 3 7 5 5', mel: '10 - 10 . 7 - 7 .|9 - 9 . 4 - 4 .|8 - 8 . 6 - 6 .|5 - 8 - 10 - - -|12 - 10 . 7 - 10 .|11 - 9 . 7 - 9 .|9 . 8 . 7 . 5 .|5 - - - . . . .' } }, form: 'A-AB', lead: ['box', .14], arp: ['pluck', .08], pick: '0 3 . 2 0 3 . 1', low: ['grit', .11], walk: '0 . 0 . 3 . 0 2', pad: .016, beat: 'k.hks.h.' },
  lab: { title: 'Test, test, one, two', root: 65, scale: LYDIAN, d: .16, parts: { A: { ch: '1 1 2 2 4 5 1 5', mel: '5 . 5 . 8 . 5 .|6 . 5 . 3 - - .|6 . 6 . 9 . 6 .|8 . 6 . 4 - - .|8 . 8 . 11 . 8 .|9 . 7 . 5 - - .|8 . 5 . 3 . 5 .|8 - - - . . . .' }, B: { ch: '6 2 6 2 4 1 2 5', mel: '10 - - 8 - - 6 -|9 - - - 6 - - -|10 - - 8 - - 10 -|11 - - - 9 - - -|8 - 6 - 8 - 11 -|10 - 8 - 5 - - -|6 - 8 - 9 - 8 -|7 - - - . . . .' } }, form: 'A-AB', lead: ['pluck', .16], second: ['box', .045], arp: ['box', .045], pick: '0 . 2 . 3 . 2 .', low: ['bass', .2], walk: '0 . . 0 . . 2 .', pad: .022, beat: 'k.t.h.tt' },
  castle: { title: 'The castle', root: 62, scale: MINOR, d: .2, parts: { A: { ch: '1 1 7 1 6 7 4 5', mel: '1 . 1 3 5 - 3 -|5 . 5 8 7 - 5 -|4 . 4 6 7 - 6 4|5 - - - . . . .|8 . 8 7 6 - 5 -|7 . 7 6 5 - 4 -|6 - 4 - 3 - 2 -|2 - - - . . . .' }, B: { ch: '6 3 7 1 6 4 5 5', mel: '8 - 10 - 8 - 6 -|7 - 5 - 3 - 5 -|4 - 7 - 9 - 7 -|8 - - - 5 - - -|8 - 10 - 8 - 6 -|6 - 8 - 4 - 6 -|5 - 7 - 9 - 7 -|5 - - - . . . .' } }, form: 'A-BA', lead: ['horn', .07], arp: ['pluck', .07], pick: '0 . 2 . 1 . 2 .', low: ['bass', .2], walk: '0 . . 0 2 . 0 .', pad: .02, beat: 'k...s.k.' },
  sky: { title: 'Today I flew', root: 64, scale: MAJOR, d: .17, parts: { A: THEME, B: THEME_B }, form: 'ABAB', lead: ['strings', .085], second: ['flute', .07], arp: ['pluck', .09], pick: '0 2 3 4 3 2 3 2', low: ['bass', .22], walk: '0 . 0 . 2 . 3 .', pad: .03, beat: 'k.h.s.h.' },
  arcade: { title: 'Insert coin', root: 69, scale: DORIAN, d: .12, parts: { A: { ch: '1 1 4 4 7 7 1 5', mel: '8 . 8 5 8 . 10 .|9 8 7 5 3 - . .|6 . 6 4 6 . 8 .|10 9 8 6 4 - . .|7 . 7 4 7 . 9 .|11 9 7 9 11 - . .|8 . 10 . 12 . 10 8|9 - - - . . . .' } }, form: 'A-A', lead: ['box', .13], arp: ['pluck', .08], pick: '0 1 2 3 0 1 2 3', low: ['grit', .11], walk: '0 0 3 0 0 0 3 2', pad: .01, beat: 'k.hhs.hk' },
  night: { title: 'The old road', root: 64, scale: MINOR, d: .34, parts: { A: { ch: '1 6 3 7 1 6 4 5', mel: '5 - - 3 - - 1 -|3 - - - - - 2 1|2 - 3 - 5 - - -|4 - - 2 - - - -|5 - - 3 - - 8 -|6 - - - - - 5 3|4 - 6 - 4 - - -|2 - - - . . . .' } }, form: '-A-A', lead: ['flute', .12], arp: ['pluck', .06], pick: '0 . 2 . 3 . 2 .', low: ['bass', .2], walk: '0 . . . . . . .', pad: .032 },
  clock: { title: 'Under the road', root: 69, scale: DORIAN, d: .23, parts: { A: { ch: '1 1 3 7 1 1 4 5', mel: '1 - - 3 - - 5 -|4 - 3 - 1 - - -|3 - - 5 - - 7 -|6 - 4 - 2 - - -|1 - - 3 - - 5 -|8 - 7 - 5 - - -|6 - 4 - 6 - 8 -|7 - - 5 - - 2 -' } }, form: '-A-A', lead: ['strings', .06], arp: ['pluck', .1], pick: '0 2 1 2 3 2 1 2', low: ['bass', .22], walk: '0 . . 0 . . 2 .', pad: .018, beat: 't.t.t.t.' },
  old: { title: 'The first village', root: 67, scale: MAJOR, d: .42, parts: { A: THEME, B: THEME_B }, form: 'A-BA', lead: ['box', .15], holes: .22, low: ['bass', .1], walk: '0 . . . . . . .', pad: .03 },
  sea: { title: 'The sea', root: 62, scale: DORIAN, d: .24, parts: { A: { ch: '1 7 3 4 1 7 4 1', mel: '5 - - - - 4|2 - - - - -|3 - - 5 - 7|6 - - - - -|8 - - - - 7|9 - - 7 - 5|6 - - 4 - 2|1 - - - - -' }, B: { ch: '4 1 3 7 4 1 5 5', mel: '8 - - - 6 -|5 - - - 3 -|7 - - - 5 -|4 - - - - -|8 - - - 9 10|8 - - 5 - 3|2 - - 4 - 5|2 - - - - -' } }, form: '-AB-', lead: ['strings', .07], arp: ['box', .06], pick: '0 1 2 3 2 1', low: ['bass', .2], walk: '0 . . . . .', pad: .028 },
  void: { title: 'The grey place', root: 65, scale: LYDIAN, d: .36, parts: { A: { ch: '1 2 1 6 1 2 6 5', mel: '3 - 5 - 8 - - -|. . . . 6 - 5 -|3 - - - - - - -|. . . . . . . .|3 - 5 - 8 - 9 -|10 - - - 9 - - -|6 - - - 5 - - -|2 - - - . . . .' } }, form: '-A', lead: ['box', .12], arp: ['pluck', .045], pick: '0 . . 2 . . 4 .', low: ['bass', .17], walk: '0 . . . . . . .', pad: .036 },
  chase: { title: 'Run', root: 69, scale: MINOR, d: .15, parts: { A: { ch: '1 1 6 7 1 1 4 5', mel: '8 - - 7 - - 5 -|3 - 5 - 8 - - -|6 - - 8 - - 10 -|9 - - 7 - - 5 -|8 - - 7 - - 5 -|10 - 9 - 8 - - -|11 - - 8 - - 6 -|7 - 8 - 9 - - -' } }, form: '-AA', lead: ['strings', .075], arp: ['pluck', .085], pick: '0 1 2 3 2 1 2 1', low: ['grit', .12], walk: '0 0 3 0 0 3 0 2', pad: .014, beat: 'k.h.s.hh' },
  boss: { title: 'The Bug', root: 64, scale: PHRYGIAN, d: .155, parts: { A: { ch: '1 1 2 1 1 1 3 2', mel: '1 . 1 . 8 - 7 -|6 - 5 - 4 - 2 -|6 - - 4 - - 2 -|1 - - - . . . .|1 . 1 . 8 - 7 -|6 - 8 - 5 - - -|7 - 5 - 3 - 5 -|4 - - 2 - - 1 -' } }, form: 'A-A', lead: ['horn', .07], arp: ['pluck', .06], pick: '0 . 3 . 2 . 3 .', low: ['grit', .13], walk: '0 0 . 0 0 . 3 0', pad: .014, beat: 'k.hks.h.' },
  rival: { title: 'The Real NPC_07', root: 64, scale: MINOR, d: .165, parts: { A: THEME, B: THEME_B }, form: 'ABA-', lead: ['horn', .075], arp: ['pluck', .07], pick: '0 2 3 2 1 2 3 2', low: ['grit', .115], walk: '0 . 0 0 . 0 3 2', pad: .018, beat: 'k.h.s.hk' },
  // the picture's two songs: the hero's own tune in the wrong scale, then the same at a run
  mirror: { title: 'You?', root: 64, scale: PHRYGIAN, d: .2, parts: { A: THEME, B: THEME_B }, form: 'A-B-', lead: ['box', .13], arp: ['pluck', .05], pick: '0 . 2 . 1 . 2 .', low: ['grit', .12], walk: '0 . . 0 . . 2 .', pad: .03, beat: 'k...s.t.' },
  mirror2: { title: 'You.', root: 64, scale: PHRYGIAN, d: .14, parts: { A: THEME, B: THEME_B }, form: 'ABA-', lead: ['horn', .075], second: ['strings', .03], arp: ['pluck', .06], pick: '0 2 3 2 1 2 3 2', low: ['grit', .125], walk: '0 . 0 0 . 0 2 0', pad: .02, beat: 'k.hks.hk' },
  end: { title: 'It was raining', root: 67, scale: MAJOR, d: .3, parts: { A: THEME, B: THEME_B }, form: 'ABA-', lead: ['flute', .15], second: ['strings', .035], arp: ['pluck', .08], pick: '0 2 3 4 3 2 3 2', low: ['bass', .2], walk: '0 . . 2 . . 3 .', pad: .032, beat: 'k.h.h.h.' },
};

/** scale step → midi @param {any} s @param {number} k */
const pitch = (s, k) => s.root + 12 * Math.floor((k - 1) / 7) + s.scale[(((k - 1) % 7) + 7) % 7];
const hz = (/** @type {number} */ m) => 440 * 2 ** ((m - 69) / 12);
/** every note of one step of a song @param {any} s @param {number} i @returns {{ v: string, m: number, n: number, g: number }[]} instrument, midi, steps long, loudness */
export function notesAt(s, i) {
  const bar = s.walk.split(' ').length, part = s.form[Math.floor(i / (bar * 8)) % s.form.length], P = s.parts[part] ?? s.parts.A, b = Math.floor(i / bar) % 8, q = i % bar, out = [];
  const c0 = +P.ch.split(' ')[b], c = c0 > 4 ? c0 - 7 : c0, tone = (/** @type {number} */ k) => c + [0, 2, 4, 7, 9][k];
  if (q === 0) for (const k of [0, 1, 2]) out.push({ v: 'pad', m: pitch(s, tone(k)) - 12, n: bar * 1.08, g: s.pad });
  const w = s.walk.split(' ')[q]; if (w !== '.') out.push({ v: s.low[0], m: pitch(s, tone(+w)) - (s.root > 65 ? 36 : 24), n: s.low[0] === 'grit' ? .9 : 2.6, g: s.low[1] });
  if (s.arp) { const a = s.pick.split(' ')[q]; if (a !== '.') out.push({ v: s.arp[0], m: pitch(s, tone(+a)) - (s.arp[0] === 'box' ? 0 : 12), n: 2, g: s.arp[1] * (q ? .8 : 1) }); }
  if (part !== '-') {
    const t = P.mel.split('|').join(' ').split(' '), at = b * bar + q, x = t[at];
    if (x !== '-' && x !== '.') { let n = 1; while (t[at + n] === '-') n++; const lost = s.holes && ((i * 7919 + 13) % 101) / 101 < s.holes; if (!lost) { out.push({ v: s.lead[0], m: pitch(s, +x), n, g: s.lead[1] }); if (s.second) out.push({ v: s.second[0], m: pitch(s, +x - 2) - 12, n, g: s.second[1] }); } }
  }
  const h = s.beat?.[q]; if (h && h !== '.') out.push({ v: h, m: 0, n: 0, g: 1 });
  return out;
}

/** the instruments, on one audio context @param {BaseAudioContext} ctx @param {AudioNode} dry @param {AudioNode} wet the echo */
function createBand(ctx, dry, wet) {
  const hiss = ctx.createBuffer(1, ctx.sampleRate * .4, ctx.sampleRate), h = hiss.getChannelData(0); for (let i = 0, r = 7; i < h.length; i++) { r = (r * 16807) % 2147483647; h[i] = r / 1073741823 - 1; }
  /** @param {number} t @param {number} peak @param {number} rise @param {number} len @param {number} fall @param {boolean} hold it rings on (a bow, a breath) or dies away (a string, a bell) */
  const env = (t, peak, rise, len, fall, hold) => { const a = ctx.createGain(); a.gain.setValueAtTime(.0001, t); a.gain.linearRampToValueAtTime(peak, t + rise); if (hold) { a.gain.setValueAtTime(peak, Math.max(t + rise, t + len - .02)); a.gain.exponentialRampToValueAtTime(.0001, t + len + fall); } else a.gain.exponentialRampToValueAtTime(.0001, t + rise + fall); return a; };
  /** @param {OscillatorType} type @param {number} f @param {number} t @param {number} end @param {AudioNode} to @param {number} [cents] */
  const osc = (type, f, t, end, to, cents = 0) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = cents; o.connect(to); o.start(t); o.stop(end); return o; };
  const low = (/** @type {number} */ f, /** @type {AudioNode} */ to, q = .5) => { const b = ctx.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; };
  const send = (/** @type {AudioNode} */ a, /** @type {number} */ amount) => { a.connect(dry); if (amount) { const s = ctx.createGain(); s.gain.value = amount; a.connect(s); s.connect(wet); } return a; };
  /** @param {string} v @param {number} m @param {number} t @param {number} len seconds @param {number} g */
  return (v, m, t, len, g) => {
    const f = hz(m);
    if (v === 'flute') { const a = send(env(t, g, .05, len * .94, .12, true), .35), e = t + len + .2, o = osc('triangle', f, t, e, a), p = ctx.createGain(); osc('sine', f * 2, t, e, p); p.gain.value = .18; p.connect(a); if (len > .4) { const w = ctx.createGain(); w.gain.setValueAtTime(0, t); w.gain.linearRampToValueAtTime(9, t + .4); osc('sine', 5.2, t, e, w); w.connect(o.detune); } }
    else if (v === 'box') { const a = send(env(t, g, .004, 0, 1.5, false), .5); osc('sine', f, t, t + 1.55, a); const b = send(env(t, g * .3, .002, 0, .35, false), .3); osc('sine', f * 4.02, t, t + .4, b); }
    else if (v === 'pluck') { const a = send(env(t, g, .005, 0, .55, false), .25), b = low(Math.min(5200, f * 5), a); osc('triangle', f, t, t + .6, b); const c = env(t, g * .35, .003, 0, .16, false); send(c, .1); osc('sawtooth', f, t, t + .2, low(Math.min(3600, f * 4), c)); }
    else if (v === 'strings') { const a = send(env(t, g, Math.min(.12, len * .4), len, .25, true), .4), b = low(2100, a); for (const c of [-7, 6]) osc('sawtooth', f, t, t + len + .3, b, c); }
    else if (v === 'horn') { const a = send(env(t, g, .025, len * .85, .09, true), .25), b = low(1500, a, 1); b.frequency.setValueAtTime(700, t); b.frequency.linearRampToValueAtTime(2300, t + .07); b.frequency.linearRampToValueAtTime(1400, t + .25); for (const c of [-5, 5]) osc('sawtooth', f, t, t + len + .2, b, c); }
    else if (v === 'pad') { const a = send(env(t, g, .35, len, .6, true), .3), b = low(900, a); for (const c of [-9, 8]) osc('sawtooth', f, t, t + len + .7, b, c); }
    else if (v === 'bass') { const a = send(env(t, g, .012, 0, Math.max(.5, len), false), 0); osc('triangle', f, t, t + len + .6, a); osc('sine', f, t, t + len + .6, a); }
    else if (v === 'grit') { const a = send(env(t, g, .006, len * .8, .05, true), 0), b = low(620, a, 2); osc('sawtooth', f, t, t + len + .1, b); osc('square', f, t, t + len + .1, b, 6); }
    else if (v === 'k') { const a = send(env(t, .3, .003, 0, .16, false), 0), o = osc('sine', 120, t, t + .2, a); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(44, t + .11); }
    else if (v === 't') { const a = send(env(t, .03, .001, 0, .03, false), .3); osc('square', 1900, t, t + .05, a); }
    else if (v === 'h' || v === 's') { const n = ctx.createBufferSource(), b = ctx.createBiquadFilter(), a = send(env(t, v === 's' ? .11 : .025, .002, 0, v === 's' ? .13 : .045, false), v === 's' ? .12 : 0); n.buffer = hiss; b.type = v === 's' ? 'bandpass' : 'highpass'; b.frequency.value = v === 's' ? 1700 : 6500; n.connect(b); b.connect(a); n.start(t); n.stop(t + .2); }
  };
}
/** a stage for one song: its own loudness (so songs can cross) and echo @param {BaseAudioContext} ctx @param {AudioNode} to @param {number} d */
function createStage(ctx, to, d) {
  const out = ctx.createGain(), echo = ctx.createDelay(1.5), back = ctx.createGain(), soft = ctx.createBiquadFilter(); out.connect(to);
  echo.delayTime.value = Math.min(1.4, d * 3); back.gain.value = .34; soft.type = 'lowpass'; soft.frequency.value = 2200; echo.connect(soft); soft.connect(back); back.connect(echo); soft.connect(out);
  return { out, band: createBand(ctx, out, echo), end() { out.disconnect(); echo.disconnect(); back.disconnect(); } };
}
/** plays one step @param {any} s @param {any} stage @param {number} i @param {number} t */
const playStep = (s, stage, i, t) => { for (const n of notesAt(s, i)) stage.band(n.v, n.m, t, n.n * s.d, n.g); };

/** a song as samples, for the checks @param {string} mode @param {number} seconds */
export async function renderSong(mode, seconds) {
  const ctx = new OfflineAudioContext(1, 44100 * seconds, 44100), s = SONGS[mode], st = createStage(ctx, ctx.destination, s.d);
  for (let i = 0; i * s.d < seconds; i++) playStep(s, st, i, i * s.d + .02); return (await ctx.startRendering()).getChannelData(0);
}

/** The game's music. Each place has its own song; songs cross over; hush() stops it for a moment that should be quiet. */
export function createMusic() {
  /** @type {AudioContext | null} */ let ctx = null; /** @type {any} */ let out = null, /** @type {any} */ stage = null, /** @type {any} */ hand = null;
  let on = true, quiet = false, next = 0, i = 0, mode = 'village', vol = 1;
  try { const v = Number(localStorage.getItem('placeholder-music-vol')); if (localStorage.getItem('placeholder-music-vol') !== null && v >= 0 && v <= 1) vol = v; } catch { /* no storage */ }
  const level = () => { if (out && ctx) out.gain.setTargetAtTime(on && !quiet ? .75 * vol : 0, ctx.currentTime, quiet ? .12 : .4); };
  const enter = (wait = 0) => {
    if (!ctx) return; const old = stage, c = ctx; if (old) { old.out.gain.setTargetAtTime(0, c.currentTime, .25); setTimeout(() => old.end(), 2500); }
    stage = createStage(c, out, SONGS[mode].d); i = 0; next = c.currentTime + .08 + wait;
  };
  return {
    start() {
      if (ctx || typeof AudioContext === 'undefined' || new URLSearchParams(location.search).get('mute') === '1' || !navigator.userActivation?.hasBeenActive) return;
      ctx = new AudioContext(); const squeeze = ctx.createDynamicsCompressor(); squeeze.threshold.value = -14; squeeze.ratio.value = 3; squeeze.connect(ctx.destination); out = ctx.createGain(); out.gain.value = 0; out.connect(squeeze); const g = ctx.createGain(); g.gain.value = .8; g.connect(squeeze); hand = createStage(ctx, g, .16); enter(); level();
    },
    toggle() { on = !on; level(); },
    /** the settings menu: 0..1, saved */ get vol() { return vol; },
    /** @param {number} v */ setVol(v) { vol = Math.min(1, Math.max(0, Math.round(v * 10) / 10)); if (vol > 0) on = true; level(); try { localStorage.setItem('placeholder-music-vol', String(vol)); } catch { /* no storage */ } },
    /** his own flute, in the key of the song that plays now @param {number[]} tune scale steps @param {number} d seconds a note */
    flute(tune, d) { if (ctx && hand) tune.forEach((n, k) => hand.band('flute', pitch(SONGS[mode], n) + 12, ctx.currentTime + .01 + k * d, d * (k === tune.length - 1 ? 2.6 : 1), .2)); },
    /** @param {boolean} [q] */ hush(q = true) { quiet = q; level(); },
    /** @param {string} m */ mode(m) { if (m !== mode && SONGS[m]) { mode = m; enter(.35); } quiet = false; level(); },
    update() {
      if (!ctx || !stage) return;
      if (next < ctx.currentTime) next = ctx.currentTime + .05;                                        // the tab slept
      const s = SONGS[mode]; while (next < ctx.currentTime + .18) { playStep(s, stage, i++, next); next += s.d; }
    },
  };
}
