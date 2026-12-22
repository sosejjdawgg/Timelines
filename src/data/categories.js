// Every event has a `category` and a `tier`, so lanes can grow without becoming a muddle.
//
//   category  what kind of event it is (one of the ids below)
//   tier      'major': a turning point you would miss if it were gone. Always on the board.
//             'minor': a scene in between that fills out the story. Each lane's minor events
//                      can be switched off in Settings.
//
// To add an event, copy an entry in its lane's file, give it both fields and run `npm run check`.

export const CATEGORIES = {
  power: 'Rulers & power',
  war: 'War & conquest',
  faith: 'Faith & belief',
  culture: 'Art, writing & ideas',
  invention: 'Science & invention',
  building: 'Building & cities',
  people: 'People & society',
  travel: 'Journeys & trade',
  disaster: 'Plague, fire & disaster',
};

// a line on each, for the Filter menu
export const CATEGORY_NOTES = {
  power: 'kings, emperors, laws and dynasties',
  war: 'battles, sieges and invasions',
  faith: 'scripture, saints, councils and gods',
  culture: 'books, painting, theatre and philosophy',
  invention: 'discoveries, tools and medicine',
  building: 'temples, palaces, walls and new towns',
  people: 'daily life, revolts and remarkable lives',
  travel: 'explorers, roads and trade',
  disaster: 'what nature, sickness and fire undid',
};

// How firm an event's date is (its `dating`). This grades the date, not whether the story is true.
export const DATING = {
  primeval: 'Undated story',
  traditional: 'Traditional date',
  approximate: 'Approximate',
  historical: 'Historically attested',
};
export const DATING_NOTES = {
  primeval: 'myths and origins, before any dates',
  traditional: 'handed down, and debated by historians',
  approximate: 'the best estimate of when',
  historical: 'fixed by records or inscriptions',
};

// the same grades as a sentence, for the event pages
export const DATING_MEANS = {
  primeval: 'This story cannot be placed in time.',
  traditional: 'A later writer or a religious tradition supplied this date.',
  approximate: 'The evidence gives a range, and this is the best estimate.',
  historical: 'A record or a find fixes this date.',
};

export const TIERS = ['major', 'minor'];

export const isMinor = (ev) => ev.tier === 'minor';
