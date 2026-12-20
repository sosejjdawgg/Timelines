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
  { year: 312, name: 'Constantine' },
  { year: 597, name: 'Saxon England' },
  { year: 1066, name: 'Norman Conquest' },
  { year: 1517, name: 'Reformation' },
  { year: 1707, name: 'Great Britain' },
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
  [-60, 285],
  [-5, 300],
  [35, 360],
  [130, 395],
  [450, 440],
  [1000, 500],
  [1250, 535],
  [1500, 565],
  [1700, 610],
  [1850, 640],
  [2030, 675],
];
export const SCALE = 2.4;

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
