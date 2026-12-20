// Page scans and free full texts for the works in sources.js, keyed by the same
// source key. The modern editions cited in sources.js are mostly in copyright,
// so a scan is usually an older public-domain edition of the same ancient text;
// its own label says which edition it is.
//
//   ia      Internet Archive item id. A citation can add a search phrase as its
//           third element, e.g. ['tacitus', '15.44', 'Pontius Pilatus'], and the
//           link opens the scan with that passage highlighted.
//   label   which edition the scan is
//   links   other scans or texts: { kind: 'scan' | 'object' | 'text', label, url }
//   chapters  (book, chapter) => url, for scripture cited as "Genesis 6:1"
//
// Every id and link here was checked to open a freely readable copy.

export const SCANS = {
  kjv: {
    // each chapter cited links to its page in the 1611 printing; the whole
    // facsimile is the fallback
    chapters: (book, ch) => `https://www.kingjamesbibleonline.org/${book.replace(/ /g, '-')}-Chapter-${ch}_Original-1611-KJV/`,
    ia: 'holybiblefacsimi00polluoft',
    label: 'The 1611 King James Bible, facsimile (Oxford, 1911)',
  },
  jubilees: {
    ia: 'bookofjubileesor00char',
    label: 'R. H. Charles, The Book of Jubilees (1902)',
  },
  enoch: {
    ia: 'bookofenochor1en00char',
    label: 'R. H. Charles, The Book of Enoch (1912)',
  },
  gilgamesh: {
    ia: 'thechaldeanaccou00smituoft',
    label: 'George Smith, The Chaldean Account of Genesis (1876), the first translation of the Flood Tablet',
    links: [
      { kind: 'object', label: 'The Flood Tablet (K.3375), British Museum', url: 'https://www.britishmuseum.org/collection/object/W_K-3375' },
    ],
  },
  enuma: {
    ia: 'thechaldeanaccou00smituoft',
    label: 'George Smith, The Chaldean Account of Genesis (1876), with the creation tablets',
    links: [
      { kind: 'scan', label: 'L. W. King, The Seven Tablets of Creation (1902), HathiTrust', url: 'https://catalog.hathitrust.org/Record/000981943' },
    ],
  },
  irenaeus: {
    ia: 'antenicenefathers01robe',
    label: 'Ante-Nicene Fathers, vol. 1 (1885)',
  },
  josephusAnt: {
    ia: 'cu31924028779795',
    label: 'The Works of Flavius Josephus, trans. William Whiston (1916 printing)',
  },
  josephusApion: {
    ia: 'completeworksofj03jose',
    label: 'Complete Works of Josephus, vol. 3, trans. William Whiston (19th c.)',
  },
  tacitus: {
    ia: 'annalstranslated00taci',
    label: 'Tacitus, Annals, trans. Church & Brodribb (1884)',
  },
  herodotus: {
    ia: 'herodotus01hero',
    label: 'Herodotus, vol. 1, trans. A. D. Godley (Loeb, 1921)',
  },
  quran: {
    ia: 'elkornorkorant00rodwuoft',
    label: 'El-Kor\u2019an, trans. J. M. Rodwell (1876), suras in chronological order',
  },
  augustineCity: {
    ia: 'cityofgodtransla01auguuoft',
    label: 'Augustine, The City of God, trans. Marcus Dods, vol. 1 (Edinburgh, 1913)',
  },
  eusebiusVC: {
    links: [
      { kind: 'scan', label: 'Life of Constantine, Book I, Nicene and Post-Nicene Fathers II.1 (1890), Wikisource', url: 'https://en.wikisource.org/wiki/Nicene_and_Post-Nicene_Fathers:_Series_II/Volume_I/Constantine/The_Life_of_Constantine/Book_I' },
    ],
  },
  ussher: {
    ia: 'AnnalsOfTheWorld',
    label: 'James Ussher, Annals of the World (English translation)',
  },
  valla: {
    links: [
      { kind: 'text', label: 'Valla, the Donation treatise, trans. C. B. Coleman (1922), Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/70092' },
    ],
  },
};

export function scanUrl(key, phrase) {
  const s = SCANS[key];
  if (!s?.ia) return null;
  const base = `https://archive.org/details/${s.ia}`;
  return phrase ? `${base}/mode/1up?q=${encodeURIComponent(`"${phrase}"`)}` : base;
}

// "Genesis 6:19; 7:2, 7:17" -> [['Genesis', 6], ['Genesis', 7]]
export function chaptersIn(loc = '') {
  const out = [];
  let book = null;
  for (const part of loc.split(/[;,]/)) {
    const m = part.trim().match(/^((?:[1-3] )?[A-Z][a-z]+(?: of [A-Z][a-z]+)?)?\s*(\d+)/);
    if (!m) continue;
    if (m[1]) book = m[1];
    if (book && !out.some(([b, c]) => b === book && c === +m[2])) out.push([book, +m[2]]);
  }
  return out;
}

const VERB = { scan: 'Page scan', object: 'In the museum', text: 'Full text' };

// Every place a reader can go to see this source, best first:
// [{ text, title, url }]
export function scanLinks(key, loc, phrase) {
  const s = SCANS[key];
  if (!s) return [];
  const out = [];
  const chapters = s.chapters ? chaptersIn(loc) : [];
  chapters.forEach(([book, ch]) => out.push({ text: `1611 page: ${book} ${ch}`, title: 'The chapter as printed in 1611', url: s.chapters(book, ch) }));
  if (s.ia && !chapters.length) out.push({ text: phrase ? 'Page scan at this passage' : 'Page scan', title: s.label, url: scanUrl(key, phrase) });
  for (const l of s.links || []) out.push({ text: VERB[l.kind] || 'Link', title: l.label, url: l.url });
  return out;
}
