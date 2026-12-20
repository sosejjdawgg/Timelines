import { CHRISTIANITY } from './christianity.js';
import { ENGLAND, ENGLAND_NAMES } from './england.js';

export { ENGLAND_NAMES };

export const LANES = [
  { id: 'christianity', name: 'Christianity', color: '#e8b04a', glow: '#ffd37a' },
  { id: 'england', name: 'England', color: '#d6434f', glow: '#ff7a7a' },
];

// Chapters shown on the bottom scrubber.
export const CHAPTERS = [
  { year: -6500, name: 'An island' },
  { year: -4004, name: 'Creation' },
  { year: -2000, name: 'Patriarchs' },
  { year: -1446, name: 'Exodus' },
  { year: -1020, name: 'Kings' },
  { year: -587, name: 'Exile' },
  { year: -5, name: 'Jesus' },
  { year: 43, name: 'Britannia' },
  { year: 597, name: 'Saxon England' },
  { year: 1066, name: 'Normans' },
  { year: 1517, name: 'Reformation' },
];

export const EVENTS = [...CHRISTIANITY, ...ENGLAND].sort((a, b) => a.year - b.year);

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
  [-500, 250],
  [-60, 280],
  [-5, 296],
  [26, 312],
  [28, 322],
  [29, 332],
  [30, 342],
  [30.4, 350],
  [30.8, 358],
  [31.5, 366],
  [36, 380],
  [75, 400],
  [130, 414],
  [450, 454],
  [1000, 504],
  [1250, 539],
  [1500, 574],
  [1700, 614],
  [1850, 644],
  [2030, 679],
];
export const SCALE = 1.45;

export function yearToDist(y) {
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

export function distToYear(d) {
  const u = d / SCALE;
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

export const MAX_DIST = KNOTS[KNOTS.length - 1][1] * SCALE;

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
  { from: -4004, to: -2000, name: 'Primeval history', note: 'Genesis 1\u201311 \u00b7 undated' },
  { from: -2000, to: -1500, name: 'The Patriarchs', note: 'Abraham, Isaac, Jacob, Joseph' },
  { from: -1500, to: -1050, name: 'Exodus & Conquest', note: 'Moses and Joshua' },
  { from: -1050, to: -587, name: 'The Kingdoms', note: 'Saul, David, Solomon, the prophets' },
  { from: -587, to: -5, name: 'Exile & Return', note: 'Babylon, Persia, the Second Temple' },
  { from: -5, to: 100, name: 'Jesus & the Apostles', note: 'The New Testament' },
  { from: 100, to: 2030, name: 'The Church & the Book', note: 'Councils, scribes and printers' },
];
