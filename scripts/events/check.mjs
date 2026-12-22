// Checks that every event is complete and filed properly.
// Usage: node scripts/events/check.mjs [--summary]
import { EVENTS, LANES } from '../../src/data/timeline.js';
import { CATEGORIES, TIERS } from '../../src/data/categories.js';

const DATINGS = ['primeval', 'traditional', 'approximate', 'historical'];
const lanes = new Set(LANES.map((l) => l.id));
const seen = new Set();
const errors = [];

for (const ev of EVENTS) {
  const bad = (msg) => errors.push(`${ev.id || JSON.stringify(ev.title)}: ${msg}`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(ev.id || '')) bad('id must be lower-case words joined by hyphens');
  if (seen.has(ev.id)) bad('id is used twice');
  seen.add(ev.id);
  if (!lanes.has(ev.lane)) bad(`unknown lane "${ev.lane}"`);
  if (!Object.hasOwn(CATEGORIES, ev.category)) bad(`category "${ev.category}" is not one of ${Object.keys(CATEGORIES).join(', ')}`);
  if (!TIERS.includes(ev.tier)) bad(`tier "${ev.tier}" is not one of ${TIERS.join(', ')}`);
  if (!DATINGS.includes(ev.dating)) bad(`dating "${ev.dating}" is not one of ${DATINGS.join(', ')}`);
  if (!Number.isFinite(ev.year)) bad('year must be a number');
  else if (ev.dating !== 'primeval' && (ev.year < -7000 || ev.year > 2030)) bad(`year ${ev.year} is off the board`);
  for (const f of ['title', 'date', 'dateNote', 'summary']) if (!ev[f]) bad(`missing ${f}`);
  if (!ev.painting?.title || !(ev.painting.file || ev.painting.search)) bad('painting needs a title, and a file or a search');
}

if (process.argv.includes('--summary')) {
  for (const l of LANES) {
    const here = EVENTS.filter((e) => e.lane === l.id);
    const by = Object.keys(CATEGORIES).map((c) => `${c} ${here.filter((e) => e.category === c).length}`).join(', ');
    console.log(`${l.name}: ${here.length} (${here.filter((e) => e.tier === 'major').length} major, ${here.filter((e) => e.tier === 'minor').length} minor) · ${by}`);
  }
}
console.log(`${EVENTS.length} events checked.`);
if (errors.length) {
  console.error(errors.map((e) => `error: ${e}`).join('\n'));
  process.exit(1);
}
