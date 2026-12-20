import { CHRISTIANITY } from './christianity.js';
import { ENGLAND, ENGLAND_NAMES } from './england.js';
import { ROME, ROME_NAMES } from './rome.js';
import { EGYPT, EGYPT_NAMES } from './egypt.js';
import { MESOPOTAMIA, MESOPOTAMIA_NAMES } from './mesopotamia.js';
import { GREECE, GREECE_NAMES } from './greece.js';
import { HRE, HRE_NAMES } from './hre.js';

export { ENGLAND_NAMES, ROME_NAMES };

// Left to right. `before`/`after` fill the HUD when the lane has no named era yet / any more.
export const LANES = [
  { id: 'england', abbr: 'EN', name: 'England', color: '#d6434f', glow: '#ff7a7a', before: 'Before any record', after: '' },
  { id: 'christianity', abbr: 'CH', name: 'Christianity', color: '#e8b04a', glow: '#ffd37a', before: 'Between the stories and the record', after: '' },
  { id: 'rome', abbr: 'RO', name: 'Rome', color: '#8a4fd0', glow: '#c39bff', before: 'Not yet founded', after: 'Fallen' },
  { id: 'egypt', abbr: 'EG', name: 'Egypt', short: 'Egypt', color: '#1f9e93', glow: '#6ff0de', before: 'Before the pharaohs', after: 'Islamic Egypt' },
  { id: 'mesopotamia', abbr: 'PE', name: 'Mesopotamia & Persia', short: 'Persia', color: '#3a62d6', glow: '#8fb0ff', before: 'Before the first cities', after: 'The Islamic world' },
  { id: 'greece', abbr: 'GR', name: 'Ancient Greece', short: 'Greece', color: '#5f9e34', glow: '#b6f07a', before: 'Before the palaces', after: 'Byzantine Greece' },
  { id: 'hre', abbr: 'HR', name: 'Holy Roman Empire', short: 'Holy Rome', color: '#7d8da3', glow: '#dbe6f5', before: 'Not yet crowned', after: 'Dissolved by Napoleon' },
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

export const EVENTS = [...CHRISTIANITY, ...ROME, ...ENGLAND, ...EGYPT, ...MESOPOTAMIA, ...GREECE, ...HRE].sort((a, b) => a.year - b.year);

// Time is not linear on the board: busy centuries get more room.
// [year, distance along the board]
const KNOTS = [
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
const PRIMEVAL = EVENTS.filter((e) => e.dating === 'primeval').map((e) => e.id);

export function eventDist(ev) {
  const i = PRIMEVAL.indexOf(ev.id);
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
  hre: HRE_NAMES,
};
