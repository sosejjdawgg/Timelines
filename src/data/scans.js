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

  // Free full texts on Project Gutenberg, in older translations
  livy: {
    links: [
      { kind: 'text', label: 'Livy, Books 1–8, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/19725' },
      { kind: 'text', label: 'Livy, Books 9–26, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/10907' },
    ],
  },
  suetonius: {
    links: [
      { kind: 'text', label: 'Suetonius, Lives of the Twelve Caesars, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/6400' },
    ],
  },
  plutarchLives: {
    links: [
      { kind: 'text', label: 'Plutarch’s Lives, revised by A. H. Clough, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/674' },
    ],
  },
  polybius: {
    links: [
      { kind: 'text', label: 'Polybius, Histories, vol. 1, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/44125' },
      { kind: 'text', label: 'Polybius, Histories, vol. 2, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/44126' },
    ],
  },
  caesarGallic: {
    links: [
      { kind: 'text', label: 'Caesar’s Gallic and Civil Wars, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/10657' },
    ],
  },
  caesarCivil: {
    links: [
      { kind: 'text', label: 'Caesar’s Gallic and Civil Wars, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/10657' },
    ],
  },
  tacitusHist: {
    links: [
      { kind: 'text', label: 'Tacitus, The Histories, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/16927' },
    ],
  },
  meditations: {
    links: [
      { kind: 'text', label: 'Marcus Aurelius, Meditations, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/2680' },
    ],
  },
  aeneid: {
    links: [
      { kind: 'text', label: 'Virgil, The Aeneid, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/228' },
    ],
  },
  sallust: {
    links: [
      { kind: 'text', label: 'Sallust, Catiline and Jugurtha, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/7990' },
    ],
  },
  ciceroDuties: {
    links: [
      { kind: 'text', label: 'Cicero, De Officiis, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/47001' },
    ],
  },
  procopiusWars: {
    links: [
      { kind: 'text', label: 'Procopius, Wars, Books 1–2, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/16764' },
      { kind: 'text', label: 'Procopius, Wars, Books 3–4, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/16765' },
    ],
  },
  villehardouin: {
    links: [
      { kind: 'text', label: 'Villehardouin and Joinville, Chronicles of the Crusades, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/6032' },
    ],
  },
  macaulayLays: {
    links: [
      { kind: 'text', label: 'Macaulay, Lays of Ancient Rome, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/847' },
    ],
  },
  cellini: {
    links: [
      { kind: 'text', label: 'Cellini, Autobiography, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/4028' },
    ],
  },
  bede: {
    links: [
      { kind: 'text', label: 'Bede, Ecclesiastical History, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/38326' },
    ],
  },
  asc: {
    links: [
      { kind: 'text', label: 'The Anglo-Saxon Chronicle, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/657' },
    ],
  },
  gildas: {
    links: [
      { kind: 'text', label: 'J. A. Giles, Old English Chronicles, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/37848' },
    ],
  },
  nennius: {
    links: [
      { kind: 'text', label: 'J. A. Giles, Old English Chronicles, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/37848' },
    ],
  },
  asser: {
    links: [
      { kind: 'text', label: 'J. A. Giles, Old English Chronicles, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/37848' },
    ],
  },
  geoffrey: {
    links: [
      { kind: 'text', label: 'J. A. Giles, Old English Chronicles, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/37848' },
    ],
  },
  bradford: {
    links: [
      { kind: 'text', label: 'Bradford, History of Plymouth Plantation, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/24950' },
    ],
  },
  pepys: {
    links: [
      { kind: 'text', label: 'The Diary of Samuel Pepys, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/4200' },
    ],
  },
  defoePlague: {
    links: [
      { kind: 'text', label: 'Defoe, A Journal of the Plague Year, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/376' },
    ],
  },
  vindication: {
    links: [
      { kind: 'text', label: 'Wollstonecraft, A Vindication of the Rights of Woman, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/3420' },
    ],
  },
  seacole: {
    links: [
      { kind: 'text', label: 'Seacole, Wonderful Adventures, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/23031' },
    ],
  },
  darwinOrigin: {
    links: [
      { kind: 'text', label: 'Darwin, On the Origin of Species, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/1228' },
    ],
  },
  webster1789: {
    links: [
      { kind: 'text', label: 'Webster, Dissertations on the English Language, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/45738' },
    ],
  },
  confessions: {
    links: [
      { kind: 'text', label: 'Augustine, Confessions, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/3296' },
    ],
  },
  bunyanPP: {
    links: [
      { kind: 'text', label: 'Bunyan, The Pilgrim’s Progress, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/39452' },
    ],
  },
  pascal: {
    links: [
      { kind: 'text', label: 'Pascal, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/73959' },
    ],
  },
  josephusWar: {
    links: [
      { kind: 'text', label: 'Josephus, The Wars of the Jews, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/2850' },
    ],
  },
  josephusLife: {
    links: [
      { kind: 'text', label: 'The Life of Flavius Josephus, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/2846' },
    ],
  },
  thucydides: {
    links: [
      { kind: 'text', label: 'Thucydides, History of the Peloponnesian War, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/7142' },
    ],
  },
  xenophon: {
    links: [
      { kind: 'text', label: 'Xenophon, Hellenica, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/1174' },
    ],
  },
  diogenesL: {
    links: [
      { kind: 'text', label: 'Diogenes Laertius, Lives of the Philosophers, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/57342' },
    ],
  },
  strabo: {
    links: [
      { kind: 'text', label: 'Strabo, Geography, vol. 1, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/44884' },
    ],
  },
  constAth: {
    links: [
      { kind: 'text', label: 'Aristotle, The Athenian Constitution, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/26095' },
    ],
  },
  aristotlePol: {
    links: [
      { kind: 'text', label: 'Aristotle, Politics, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/6762' },
    ],
  },
  arrian: {
    links: [
      { kind: 'text', label: 'Arrian, Anabasis of Alexander, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/46976' },
    ],
  },
  bellHafiz: {
    links: [
      { kind: 'text', label: 'Gertrude Bell, Poems from the Divan of Hafiz, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/74883' },
    ],
  },
  fitzgerald: {
    links: [
      { kind: 'text', label: 'FitzGerald, Rubáiyát of Omar Khayyám, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/35260' },
    ],
  },
  sawyer: {
    links: [
      { kind: 'text', label: 'Sun Tzu, The Art of War, translated by Lionel Giles, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/132' },
    ],
  },
  marcoPolo: {
    links: [
      { kind: 'text', label: 'The Travels of Marco Polo, vol. 1, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/10636' },
      { kind: 'text', label: 'The Travels of Marco Polo, vol. 2, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/12410' },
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
