// Every battle and disaster needs a picture in dust, or a reason to go without, and every picture
// has to build and play for a while, on a narrow screen and a wide one.
import { EVENTS } from '../../src/data/timeline.js';
import { PLAYS, LEFT } from '../../src/next/dust/events.js';

const byId = Object.fromEntries(EVENTS.map((e) => [e.id, e]));
const wrong = Object.keys(PLAYS).filter((id) => !byId[id]).map((id) => `dust/events.js names ${id}, which is not an event`);
for (const e of EVENTS) if (['war', 'disaster'].includes(e.category) && !PLAYS[e.id] && !LEFT[e.id]) wrong.push(`${e.id} is a ${e.category} with no picture in src/next/dust/events.js`);
let most = 0;
for (const [id, [play, o]] of Object.entries(PLAYS)) {
  for (const w of [0.64, 1.1]) {
    try {
      const pic = play(o, { w });
      const dots = pic.cast.dots(20000);
      most = Math.max(most, pic.cast.parts);
      for (let t = 0; t < 20; t += 0.37) { pic.cast.shade.length = 0; pic.cast.flash[3] = 0; pic.play(t); if (pic.cast.data.some(Number.isNaN) || pic.cast.flash.some(Number.isNaN)) throw new Error(`not a number at ${t.toFixed(1)}s`); }
      if (dots.some(Number.isNaN)) throw new Error('a dot has no place');
    } catch (err) { wrong.push(`${id}, ${w} wide: ${err.message}`); }
  }
}
if (wrong.length) { console.error(wrong.join('\n')); process.exit(1); }
console.log(`Dust: ${Object.keys(PLAYS).length} events, at most ${most} moving parts in one`);
