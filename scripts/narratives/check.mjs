// Checks that every narrative and every cited claim points at a real source.
// Usage: node scripts/narratives/check.mjs [--coverage]
import { NARRATIVES } from '../../src/data/narratives.js';
import { SOURCES } from '../../src/data/sources.js';
import { SCANS } from '../../src/data/scans.js';
import { ROUTES } from '../../src/data/routes.js';
import { EVENTS } from '../../src/data/timeline.js';
import { readFileSync, readdirSync } from 'node:fs';

const KINDS = ['accepted', 'scholarship', 'tradition', 'myth', 'legend', 'heresy', 'polemic'];
const events = EVENTS;
const ids = new Set(events.map((e) => e.id));
const errors = [];
const used = new Set();

function checkCites(where, cites) {
  if (!Array.isArray(cites) || cites.length === 0) return errors.push(`${where}: no citation`);
  for (const c of cites) {
    const [key, loc] = Array.isArray(c) ? c : [];
    if (!SOURCES[key]) errors.push(`${where}: unknown source "${key}"`);
    else used.add(key);
    if (loc !== undefined && typeof loc !== 'string') errors.push(`${where}: location must be a string`);
    const phrase = c[2];
    if (phrase !== undefined && !SCANS[key]?.ia) errors.push(`${where}: search phrase given but ${key} has no Internet Archive scan`);
  }
}

for (const [id, entry] of Object.entries(NARRATIVES)) {
  if (!ids.has(id)) errors.push(`${id}: no event with this id`);
  const ev = events.find((e) => e.id === id);
  for (const [field, cites] of Object.entries(entry.claims || {})) {
    if (ev && !ev[field]) errors.push(`${id}.claims.${field}: event has no ${field}`);
    checkCites(`${id}.claims.${field}`, cites);
  }
  (entry.narratives || []).forEach((n, i) => {
    const where = `${id}.narratives[${i}]`;
    if (!KINDS.includes(n.kind)) errors.push(`${where}: kind "${n.kind}" is not one of ${KINDS.join(', ')}`);
    for (const f of ['tradition', 'title', 'text']) if (!n[f]) errors.push(`${where}: missing ${f}`);
    checkCites(where, n.cites);
  });
  if (!(entry.narratives || []).some((n) => n.kind === 'accepted')) errors.push(`${id}: no accepted narrative`);
}

for (const r of ROUTES) for (const [field, cites] of Object.entries(r.cites || {})) checkCites(`route ${r.id}.${field}`, cites);

for (const [key, s] of Object.entries(SOURCES)) {
  if (!s.title || !s.year || !s.kind) errors.push(`source ${key}: needs title, year and kind`);
  if (!used.has(key)) console.warn(`warning: source ${key} is never cited`);
}

for (const key of Object.keys(SCANS)) if (!SOURCES[key]) errors.push(`scans: ${key} is not in sources.js`);

// The lane files are spread into one object, so a repeated key would silently
// replace the first. Look for repeats in the files themselves.
for (const name of ['narratives', 'sources']) {
  const dir = new URL('../../src/data/', import.meta.url);
  const files = [`${name}.js`, ...readdirSync(new URL(`${name}/`, dir)).map((f) => `${name}/${f}`)];
  const seen = new Map();
  for (const file of files) {
    for (const [, quoted, plain] of readFileSync(new URL(file, dir), 'utf8').matchAll(/^ {2}(?:'([^']+)'|(\w+)): \{/gm)) {
      const key = quoted || plain;
      if (seen.has(key)) errors.push(`${file}: "${key}" is already defined in ${seen.get(key)}`);
      else seen.set(key, file);
    }
  }
}

const missing = events.filter((e) => !NARRATIVES[e.id]).map((e) => e.id);
console.log(`${Object.keys(NARRATIVES).length}/${events.length} events have narratives, ${Object.keys(SOURCES).length} sources, ${Object.keys(SCANS).length} with scans.`);
if (process.argv.includes('--coverage')) console.log(`Still to research: ${missing.join(', ')}`);

if (errors.length) {
  console.error(errors.map((e) => `error: ${e}`).join('\n'));
  process.exit(1);
}
