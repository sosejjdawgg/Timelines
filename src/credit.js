// What to print under a painting. Wikimedia's dates and names carry machine-readable tails
// ("1511date QS:P571,+1511…", "AnonymousUnknown author"), which are dropped here.
const clean = (s) => (s || '')
  .replace(/date QS:.*$/s, '')
  .replace(/AnonymousUnknown (author|artist)/g, 'Unknown $1')
  .replace(/\s+/g, ' ')
  .trim();

export function creditFor(ev, m) {
  const p = ev.painting;
  // when the pipeline had to search for an image, credit what it actually found
  const found = m && m.match === 'search';
  return {
    title: found ? m.file.replace(/^File:/, '').replace(/\.[a-z]+$/i, '') : p.title,
    artist: clean(found ? m.artist : (m && m.artist) || p.artist),
    year: clean(found ? m.date : p.year),
  };
}
