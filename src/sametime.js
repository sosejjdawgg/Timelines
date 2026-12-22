// "What happened at the same time": for one event, the nearest scene in each of the other lanes.
// Used by the event page on the board and by the study pages, so both say the same thing.

import { isMinor } from './data/categories.js';

const MOST = 6;
export const undated = (ev) => ev.dating === 'primeval';

// how far apart two scenes can be and still count: dates are looser the further back they are
const reachOf = (year) => (year < -1000 ? 150 : year < 1000 ? 50 : 30);

// there is no year 0 between 1 BC and AD 1
const count = (year) => (year < 0 ? Math.ceil(year) + 1 : Math.floor(year));
const yearsBetween = (a, b) => count(b.year) - count(a.year);

// The years an event covers, read from a date such as "551–479 BC" or "27 BC – AD 14".
// Anything else ("7–24 June 1520", or a span its own year falls outside) is taken as its one year.
export function spanOf(ev) {
  const one = [count(ev.year), count(ev.year)];
  const m = /^(?:[a-z][a-z .]*)?(?:AD )?(\d+)( BC)?\s?[–-]\s?(?:c\. )?(AD )?(\d+)( BC)?$/i.exec(ev.date);
  if (!m) return one;
  const to = m[5] ? -m[4] : +m[4];
  let from = m[2] || (m[5] && !m[3]) ? -m[1] : +m[1];
  let end = to;
  if (!m[2] && !m[5] && m[4].length < m[1].length) end = +(m[1].slice(0, m[1].length - m[4].length) + m[4]); // 1508–09
  from = count(from); end = count(end);
  return from <= one[0] && one[0] <= end ? [from, end] : one;
}
const overlap = (a, b) => {
  const [a0, a1] = spanOf(a);
  const [b0, b1] = spanOf(b);
  return a0 <= b1 && b0 <= a1;
};

// a gap from an uncertain date is rounded, so it claims no more than the date does
const rounded = (n) => (n >= 100 ? Math.round(n / 10) * 10 : n >= 20 ? Math.round(n / 5) * 5 : n);

function gapText(ev, other) {
  const n = yearsBetween(ev, other);
  const firm = ev.dating === 'historical' && other.dating === 'historical';
  if (!n) return firm ? 'The same year' : 'About the same year';
  if (overlap(ev, other)) return firm ? 'In the same years' : 'Around the same years';
  const size = firm ? Math.abs(n) : rounded(Math.abs(n));
  const years = `${size} ${size === 1 ? 'year' : 'years'} ${n < 0 ? 'earlier' : 'later'}`;
  return firm ? years : `About ${years}`;
}

/** [{ ev, gap }] oldest first. Empty for a story that has no date. */
export function sameTime(ev, events) {
  if (undated(ev)) return [];
  const reach = reachOf(ev.year);
  // between two scenes about as near, a turning point or a firmer date is the better company
  const far = (e) => Math.abs(yearsBetween(ev, e)) + (isMinor(e) ? reach * 0.15 : 0) + (e.dating === 'traditional' ? reach * 0.15 : 0);
  const best = new Map();
  for (const e of events) {
    if (e.lane === ev.lane || undated(e) || Math.abs(yearsBetween(ev, e)) > reach) continue;
    if (!best.has(e.lane) || far(e) < far(best.get(e.lane))) best.set(e.lane, e);
  }
  return [...best.values()]
    .sort((a, b) => far(a) - far(b)).slice(0, MOST)
    .sort((a, b) => a.year - b.year)
    .map((e) => ({ ev: e, gap: gapText(ev, e) }));
}
