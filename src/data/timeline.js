import { CHRISTIANITY } from './christianity.js';
import { ENGLAND, ENGLAND_NAMES } from './england.js';
import { ROME, ROME_NAMES } from './rome.js';
import { EGYPT, EGYPT_NAMES } from './egypt.js';
import { MESOPOTAMIA, MESOPOTAMIA_NAMES } from './mesopotamia.js';
import { GREECE, GREECE_NAMES } from './greece.js';
import { HRE } from './hre.js';
import { CHINA, CHINA_NAMES } from './china.js';

export { ENGLAND_NAMES, ROME_NAMES };

// Christianity sits in the centre; the rest are placed by how many scenes they have (see main.js). Colours are manuscript pigments: vermilion, gold leaf, Tyrian purple, malachite, lapis, celadon, olive.
export const LANES = [
  { id: 'england', abbr: 'EN', name: 'England', color: '#a8372b', glow: '#d9705a' },
  { id: 'christianity', abbr: 'CH', name: 'Christianity', color: '#b8913f', glow: '#e3c27a' },
  { id: 'rome', abbr: 'RO', name: 'Rome', color: '#6e2d4f', glow: '#b06a8e' },
  { id: 'egypt', abbr: 'EG', name: 'Egypt', short: 'Egypt', color: '#3d7a68', glow: '#86bba6' },
  { id: 'mesopotamia', abbr: 'PE', name: 'Mesopotamia & Persia', short: 'Persia', color: '#2e3f7a', glow: '#7f8fc9' },
  { id: 'china', abbr: 'ZH', name: 'China', color: '#5e8a73', glow: '#a9cdb6' },
  { id: 'greece', abbr: 'GR', name: 'Ancient Greece', short: 'Greece', color: '#6b7034', glow: '#adb26a' },
];

// Chapters shown on the bottom scrubber.
export const CHAPTERS = [
  { prelude: true, name: 'Before history' },
  { year: -6500, name: 'An island' },
  { year: -3200, name: 'First cities' },
  { year: -2000, name: 'Patriarchs' },
  { year: -1446, name: 'Exodus' },
  { year: -1020, name: 'Kings' },
  { year: -753, name: 'Rome' },
  { year: -587, name: 'Exile' },
  { year: -5, name: 'Jesus' },
  { year: 43, name: 'Britannia' },
  { year: 597, name: 'Saxon England' },
  { year: 800, name: 'Charlemagne' },
  { year: 1066, name: 'Normans' },
  { year: 1517, name: 'Reformation' },
];

export const EVENTS = [...CHRISTIANITY, ...ROME, ...ENGLAND, ...EGYPT, ...MESOPOTAMIA, ...GREECE, ...HRE, ...CHINA].sort((a, b) => a.year - b.year);

// Time is not linear on the board: busy centuries get more room.
// [year, distance along the board]
let KNOTS = [
  [-7000, 0],
  [-4100, 40],
  [-3800, 70],
  [-2600, 95],
  [-2000, 130],
  [-1400, 175],
  [-1000, 205],
  [-500, 265],
  [-60, 325],
  [-5, 341],
  [26, 357],
  [28, 367],
  [29, 377],
  [30, 387],
  [30.4, 395],
  [30.8, 403],
  [31.5, 411],
  [36, 425],
  [75, 445],
  [130, 459],
  [450, 499],
  [1000, 549],
  [1250, 584],
  [1500, 619],
  [1700, 659],
  [1850, 689],
  [2030, 724],
];
export const SCALE = 1.45;

// "Before history": the undated stories of Genesis 1–11 sit in their own zone
// at the start of the board, in story order, before the dated axis begins.
export const PRELUDE = 120; // world units
const PRELUDE_STEP = 20;
// Each lane's undated stories keep their own story order.
const PRIMEVAL = {};
for (const e of EVENTS) if (e.dating === 'primeval') (PRIMEVAL[e.lane] ||= []).push(e.id);

export function eventDist(ev) {
  const i = ev.dating === 'primeval' ? PRIMEVAL[ev.lane].indexOf(ev.id) : -1;
  return i >= 0 ? 18 + i * PRELUDE_STEP : yearToDist(ev.year);
}

export function yearToDist(y) {
  return PRELUDE + axisDist(y);
}

function axisDist(y) {
  if (y <= KNOTS[0][0]) return KNOTS[0][1] * SCALE;
  for (let i = 1; i < KNOTS.length; i++) {
    const [y1, d1] = KNOTS[i];
    if (y <= y1) {
      const [y0, d0] = KNOTS[i - 1];
      return (d0 + ((y - y0) / (y1 - y0)) * (d1 - d0)) * SCALE;
    }
  }
  return KNOTS[KNOTS.length - 1][1] * SCALE;
}

/** null while in the "Before history" zone */
export function distToYear(d) {
  if (d < PRELUDE - 4) return null;
  const u = Math.max(0, d - PRELUDE) / SCALE;
  if (u <= KNOTS[0][1]) return KNOTS[0][0];
  for (let i = 1; i < KNOTS.length; i++) {
    const [y1, d1] = KNOTS[i];
    if (u <= d1) {
      const [y0, d0] = KNOTS[i - 1];
      return y0 + ((u - d0) / (d1 - d0)) * (y1 - y0);
    }
  }
  return KNOTS[KNOTS.length - 1][0];
}

// Folding: long empty stretches between scenes can be shortened. Gaps up to FOLD_KEEP stay as
// they are; anything longer keeps only a share of its extra length. Short gaps are untouched.
export const FOLD_KEY = 'timelines.fold';
const FOLD_KEEP = 9; // board units, before SCALE
const FOLD_SHARE = 0.25;
export let FOLDED = false;
try { FOLDED = localStorage.getItem(FOLD_KEY) === '1'; } catch { /* private mode */ }
if (FOLDED) {
  const plain = (y) => axisDist(y) / SCALE;
  const last = KNOTS[KNOTS.length - 1];
  const stops = [...new Set([KNOTS[0][1], ...EVENTS.filter((e) => e.dating !== 'primeval').map((e) => plain(e.year)), last[1]])].sort((a, b) => a - b);
  const folded = [0];
  for (let i = 1; i < stops.length; i++) {
    const g = stops[i] - stops[i - 1];
    folded.push(folded[i - 1] + (g > FOLD_KEEP ? FOLD_KEEP + (g - FOLD_KEEP) * FOLD_SHARE : g));
  }
  const fold = (u) => {
    for (let i = 1; i < stops.length; i++) {
      if (u <= stops[i]) return folded[i - 1] + ((u - stops[i - 1]) / (stops[i] - stops[i - 1] || 1)) * (folded[i] - folded[i - 1]);
    }
    return folded[folded.length - 1];
  };
  // the folded board is still straight lines between points: the old knots, plus every scene
  const pts = new Map();
  for (const [y, d] of KNOTS) pts.set(y, d);
  for (const e of EVENTS) if (e.dating !== 'primeval' && e.year > KNOTS[0][0] && e.year < last[0]) pts.set(e.year, plain(e.year));
  KNOTS = [...pts.entries()].sort((a, b) => a[0] - b[0]).map(([y, d]) => [y, fold(d)]);
}

export const MAX_DIST = PRELUDE + KNOTS[KNOTS.length - 1][1] * SCALE;

export function formatYear(y) {
  y = Math.round(y);
  if (y < 0) return `${-y} BC`;
  if (y === 0) return 'AD 1';
  return y < 1000 ? `AD ${y}` : `${y}`;
}

// Gridline years that read well at each part of the board.
export function gridYears() {
  const out = [];
  for (let y = -7000; y < -1000; y += 500) out.push(y);
  for (let y = -1000; y < 0; y += 100) out.push(y);
  for (let y = 0; y <= 100; y += 10) out.push(y);
  for (let y = 200; y <= 2000; y += 100) out.push(y);
  return out;
}

// Chapters of the Christianity lane, drawn as bands like England's names.
export const CHRISTIAN_ERAS = [
  { from: -2000, to: -1500, name: 'The Patriarchs', note: 'Abraham, Isaac, Jacob, Joseph' },
  { from: -1500, to: -1050, name: 'Exodus & Conquest', note: 'Moses and Joshua' },
  { from: -1050, to: -587, name: 'The Kingdoms', note: 'Saul, David, Solomon, the prophets' },
  { from: -587, to: -5, name: 'Exile & Return', note: 'Babylon, Persia, the Second Temple' },
  { from: -5, to: 100, name: 'Jesus & the Apostles', note: 'The New Testament' },
  { from: 100, to: 2030, name: 'The Church & the Book', note: 'Councils, scribes and printers' },
];

// The named eras of every lane, for floor bands and the HUD.
export const LANE_NAMES = {
  england: ENGLAND_NAMES,
  christianity: CHRISTIAN_ERAS,
  rome: ROME_NAMES,
  egypt: EGYPT_NAMES,
  mesopotamia: MESOPOTAMIA_NAMES,
  greece: GREECE_NAMES,
  china: CHINA_NAMES,
};
