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

export const TIERS = ['major', 'minor'];

export const isMinor = (ev) => ev.tier === 'minor';
