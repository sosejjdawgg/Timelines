// What to print under a painting. Wikimedia's dates and names carry machine-readable tails
// ("1511date QS:P571,+1511…", "AnonymousUnknown author"), which are dropped here.
const clean = (s) => (s || '')
  .replace(/date QS:.*$/s, '')
  .replace(/AnonymousUnknown (author|artist)/g, 'Unknown $1')
  .replace(/\s+/g, ' ')
  .trim();

export function creditFor(ev, m) {
  const p = ev.painting;
  // `checked` paintings: the artist, title and year in the event data were compared with this very file
  const checked = !!p.checked && m && m.match === 'exact';
  // when the pipeline had to search for an image, credit what it actually found
  const found = m && m.match === 'search';
  return {
    title: found ? m.file.replace(/^File:/, '').replace(/\.[a-z]+$/i, '') : p.title,
    artist: checked ? p.artist : clean(found ? m.artist : (m && m.artist) || p.artist),
    year: clean(found ? m.date : p.year),
    // Commons credits a photograph of a statue or relief to its photographer, who has to be named
    photo: checked && /^cc by/i.test(m.license || '') ? clean(m.artist) : '',
  };
}
