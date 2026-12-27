// Every event needs a place on the globe, and every thread real events, in order, with real sources.
import { EVENTS } from '../../src/data/timeline.js';
import { SOURCES } from '../../src/data/sources.js';
import { WHERE, PLACES } from '../../src/next/places.js';
import { THREADS, LINK_SURE, EXTRA_SOURCES } from '../../src/next/threads.js';

const byId = Object.fromEntries(EVENTS.map((e) => [e.id, e]));
const bad = [];
for (const e of EVENTS) if (!WHERE[e.id]) bad.push(`${e.id} has no place: add it to src/next/places.js`);
for (const id of Object.keys(WHERE)) if (!byId[id]) bad.push(`places.js names ${id}, which is not an event`);
for (const p of PLACES) if (!(Math.abs(p.lat) <= 90 && Math.abs(p.lng) <= 180)) bad.push(`${p.name} is off the map`);
for (const t of THREADS) t.steps.forEach((s, i) => {
  if (!byId[s.id]) return bad.push(`${t.id}: ${s.id} is not an event`);
  if (!i) return;
  if (byId[t.steps[i - 1].id]?.year > byId[s.id].year) bad.push(`${t.id}: ${s.id} is out of order`);
  if (!LINK_SURE[s.sure] || !s.text) bad.push(`${t.id}: ${s.id} does not say how it follows, or how sure that is`);
  if (!s.cites?.length) bad.push(`${t.id}: ${s.id} has no source`);
  for (const [k] of s.cites || []) if (!SOURCES[k] && !EXTRA_SOURCES[k]) bad.push(`${t.id}: ${s.id} cites ${k}, which is not in the bibliography`);
});
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
const sure = Object.values(WHERE).reduce((n, w) => ({ ...n, [w.sure]: (n[w.sure] || 0) + 1 }), {});
console.log(`Globe: ${EVENTS.length} events in ${PLACES.length} places (${sure.known} known, ${sure.about} traditional or approximate, ${sure.story} stories), ${THREADS.length} threads`);
const { ROUTES } = await import('../../src/data/routes.js');
const { CROSSINGS } = await import('../../src/next/crossings.js');
const lost = ROUTES.filter((r) => !CROSSINGS[r.id]).map((r) => r.id);
if (lost.length) { console.error(`no path on the globe for: ${lost} (src/next/crossings.js)`); process.exit(1); }

// Every picture in dust is built and played for a while, on a narrow screen and a wide one.
const { PLAYS, LEFT } = await import('../../src/next/dust/events.js');
const wrong = Object.keys(PLAYS).filter((id) => !byId[id]).map((id) => `dust/events.js names ${id}, which is not an event`);
for (const e of EVENTS) if (['war', 'disaster'].includes(e.category) && !PLAYS[e.id] && !LEFT[e.id]) wrong.push(`${e.id} is a ${e.category} with no picture in src/next/dust/events.js`);
let most = 0;
for (const [id, [play, o]] of Object.entries(PLAYS)) {
  for (const w of [0.63, 1.35]) {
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
