// Checks that every trade route is complete and joins places that are on the board.
// Its citations are checked with everyone else's, in scripts/narratives/check.mjs.
// Usage: node scripts/routes/check.mjs
import { ROUTES, KINDS } from '../../src/data/routes.js';
import { EVENTS, LANES } from '../../src/data/timeline.js';
import { DATING } from '../../src/data/categories.js';

const lanes = new Set(LANES.map((l) => l.id));
const events = new Set(EVENTS.map((e) => e.id));
const seen = new Set();
const errors = [];

for (const r of ROUTES) {
  const bad = (msg) => errors.push(`${r.id || JSON.stringify(r.title)}: ${msg}`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.id || '')) bad('id must be lower-case words joined by hyphens');
  if (seen.has(r.id)) bad('id is used twice');
  seen.add(r.id);
  if (!Object.hasOwn(KINDS, r.kind)) bad(`kind "${r.kind}" is not one of ${Object.keys(KINDS).join(', ')}`);
  if (!Object.hasOwn(DATING, r.dating) || r.dating === 'primeval') bad(`dating "${r.dating}" will not do`);
  if (!Number.isFinite(r.year) || r.year < -7000 || r.year > 2030) bad(`year ${r.year} is off the board`);
  for (const f of ['title', 'short', 'date', 'summary', 'dateNote', 'doubt']) if (!r[f]) bad(`missing ${f}`);
  for (const end of ['from', 'to']) {
    if (!r[end]?.place) bad(`${end} needs a place`);
    if (r[end]?.lane && !lanes.has(r[end].lane)) bad(`${end}: unknown lane "${r[end].lane}"`);
  }
  if (!r.from?.lane && !r.to?.lane) bad('at least one end needs a lane');
  if (r.from?.lane && r.from.lane === r.to?.lane) bad('starts and ends in the same lane');
  for (const f of ['summary', 'dateNote', 'doubt']) if (!r.cites?.[f]?.length) bad(`no citation for ${f}`);
  if (!r.scenes?.length) bad('names no scenes to go on to');
  for (const id of r.scenes || []) if (!events.has(id)) bad(`no event "${id}"`);
}

console.log(`${ROUTES.length} trade routes checked.`);
if (errors.length) {
  console.error(errors.map((e) => `error: ${e}`).join('\n'));
  process.exit(1);
}
