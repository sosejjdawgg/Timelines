// Which picture the dust makes for which event, with the arms each side is known or thought to have
// carried. These set a mood and do not reconstruct a battle: npm run check:next lists any battle or
// disaster with nothing here. Killings of people who could not fight back get lamps, not a fight.
import { battle, siege, fleet, storm, burning, volcano, plague, lamps, shells, landing, dogfight, bubbles } from './plays.js';

// ── Who fought, and with what ─────────────────────────────────────
const sumer = { foot: 9, head: 'pot', shield: 'tall', arm: 'spear', throws: 'spear', count: 5 };
const hills = { foot: 9, head: 'bare', shield: 'none', arm: 'bow', throws: 'arrow' };
const bronze = { chariots: 2, arm: 'bow', head: 'cone', throws: 'arrow' };
const raiders = { foot: 9, head: 'bare', shield: 'buckler', arm: 'spear', throws: 'spear' };
const zhou = { chariots: 1, foot: 6, head: 'pot', shield: 'none', arm: 'spear', throws: 'arrow' };
const greek = { foot: 12, head: 'crest', shield: 'round', arm: 'spear', throws: 'spear', count: 6 };
const persian = { foot: 9, head: 'wrap', shield: 'none', arm: 'bow', throws: 'arrow' };
const persianHorse = { horse: 3, rider: 'bow', head: 'wrap', throws: 'arrow' };
const macedon = { foot: 9, head: 'crest', shield: 'buckler', arm: 'pike', reach: 0.3 };
const legion = { foot: 12, head: 'crest', shield: 'tall', arm: 'sword', throws: 'spear' };
const lateLegion = { foot: 12, head: 'pot', shield: 'round', arm: 'spear', throws: 'spear', count: 7 };
const celts = { foot: 10, head: 'bare', shield: 'tall', arm: 'sword', throws: 'spear', count: 6, push: 0.09 };
const crossbows = { foot: 12, head: 'pot', shield: 'none', arm: 'bow', throws: 'arrow' };
const halberds = { foot: 12, head: 'pot', shield: 'none', arm: 'spear', throws: 'arrow' };
const horseBows = { horse: 4, rider: 'bow', head: 'wrap', throws: 'arrow', count: 26 };
const steppe = { horse: 4, rider: 'bow', head: 'cone', throws: 'arrow', count: 26 };
const lances = { horse: 4, rider: 'lance', head: 'cone' };
const sabres = { horse: 4, rider: 'sabre', head: 'wrap' };
const knights = { horse: 4, rider: 'lance', head: 'pot' };
const arabs = { horse: 2, rider: 'lance', head: 'wrap', foot: 6, shield: 'round', arm: 'spear', throws: 'arrow', count: 14 };
const shieldWall = { foot: 12, head: 'cone', shield: 'round', arm: 'spear', throws: 'spear', count: 6 };
const longbows = { foot: 12, head: 'pot', shield: 'none', arm: 'bow', throws: 'arrow', count: 34 };
const spears = { foot: 12, head: 'pot', shield: 'none', arm: 'pike', reach: 0.3 };
const elephants = { elephants: 2, foot: 3, head: 'pot', shield: 'round', arm: 'spear', throws: 'spear', count: 5 };
const pikeShot = { foot: 9, head: 'hat', shield: 'none', arm: 'pike', reach: 0.3, guns: 1 };
const muskets = { foot: 12, head: 'hat', shield: 'none', arm: 'musket', throws: 'ball', count: 14 };
const shakos = { ...muskets, head: 'shako' };
const janissaries = { ...muskets, head: 'wrap', foot: 9, guns: 2, count: 10 };
const guns = { guns: 2, foot: 6, head: 'hat', shield: 'none', arm: 'musket', throws: 'ball', count: 8 };

const fight = (left, right, more) => [battle, { left, right, ...more }];
const walls = (engine, more) => [siege, { engine, ...more }];
const ships = (ship, more) => [fleet, { ship, ...more }];
const water = (more) => [storm, more];
const fire = (...town) => [burning, { town }];
const still = [lamps, {}];
const assyrian = { head: 'cone', arm: 'bow', answer: 'arrow' };
const roman = { head: 'crest', shield: 'tall', arm: 'sword' };

export const PLAYS = {
  // before iron
  island: water({ huts: 'hut', dry: true, rough: 2.2 }),
  flood: water({ ship: 'boat', size: 0.38, rough: 2.4, lightning: true }),
  yu: water({ huts: 'hut', rough: 1.6 }),
  vultures: fight(sumer, sumer),
  'naram-sin': fight({ ...hills, head: 'pot' }, hills),
  'ur-falls': fire('hall'),
  mari: fire('hall'),
  thera: [volcano, { island: true }],
  hittites: fight(bronze, sumer),
  ahmose: fight(bronze, bronze),
  megiddo: fight(bronze, { ...bronze, arm: 'spear', throws: 'spear', count: 8 }),
  'red-sea': water({ parts: true, dry: true, rough: 1.3 }),
  jericho: walls(null, { falls: true, head: 'wrap' }),
  merneptah: fight(bronze, raiders),
  deborah: fight(raiders, bronze, { rain: true }),
  'fu-hao': fight(zhou, raiders),
  troy: fight({ ...greek, chariots: 1, foot: 6 }, { ...greek, foot: 9 }),
  'sea-peoples': ships('galley', { throws: 'arrow' }),
  gideon: [lamps, { n: 30, high: true }],
  'bronze-collapse': fire('hall'),
  shoshenq: fight(bronze, raiders),
  'black-obelisk': fight(bronze, bronze),
  // empires of iron
  'zhou-east': fight(raiders, zhou),
  piye: fight(hills, { ...hills, head: 'wrap' }),
  'samaria-falls': walls('ram', assyrian),
  lachish: walls('ram', assyrian),
  'thebes-sacked': walls('ram', assyrian),
  nineveh: walls('ram', { ...assyrian, burning: true }),
  carchemish: fight(bronze, bronze),
  'must-farm': fire('hut'),
  'jerusalem-falls': walls('ram', { ...assyrian, burning: true }),
  cambyses: fight(persian, hills),
  horatius: fight(greek, { ...greek, foot: 6 }),
  sunzi: fight(zhou, zhou),
  marathon: fight(greek, persian),
  thermopylae: fight(greek, { ...persian, count: 34 }),
  salamis: ships('galley', { throws: 'arrow' }),
  plataea: fight(greek, persianHorse),
  'athens-plague': [plague, { town: ['hall', 'temple'] }],
  syracuse: ships('galley', { throws: 'arrow' }),
  'athens-falls': ships('galley', { throws: 'spear' }),
  gauls: fight(celts, { ...greek, foot: 9 }),
  leuctra: fight(greek, { ...greek, foot: 9 }),
  chaeronea: fight(macedon, greek),
  'darius-family': fight({ ...lances, horse: 3, head: 'crest' }, persianHorse),
  issus: fight(macedon, persian),
  pyrrhus: fight(elephants, legion),
  changping: fight(crossbows, halberds),
  hannibal: fight(elephants, celts),
  cannae: fight({ ...greek, foot: 6, horse: 1, rider: 'lance' }, legion),
  archimedes: walls('ballista', { ...roman, answer: 'arrow' }),
  zama: fight({ ...legion, foot: 9 }, elephants),
  maccabees: fight(raiders, elephants),
  'carthage-destroyed': walls('ballista', { ...roman, burning: true }),
  corinth: fire('hall', 'temple'),
  parthians: fight(horseBows, macedon),
  sulla: fight(legion, legion),
  spartacus: fight({ ...celts, shield: 'round' }, legion),
  caesar: ships('galley', { throws: 'spear' }),
  carrhae: fight(horseBows, legion),
  alesia: walls('ballista', roman),
  rubicon: fight(legion, legion),
  actium: ships('galley', { fire: true, throws: 'arrow' }),
  // after Christ
  teutoburg: fight(celts, legion, { rain: true }),
  storm: water({ ship: 'boat', rough: 3, lightning: true }),
  britannia: fight(legion, celts),
  boudica: fight({ chariots: 1, foot: 6, head: 'bare', shield: 'tall', arm: 'spear', throws: 'spear', count: 7 }, legion),
  'fire-rome': fire('hall', 'temple'),
  'four-emperors': fight(legion, legion),
  ad70: walls('ballista', { ...roman, burning: true }),
  pompeii: [volcano, {}],
  'antonine-plague': [plague, { town: ['hall', 'temple'] }],
  'yellow-turbans': fight({ ...raiders, head: 'wrap' }, crossbows),
  'red-cliffs': ships('junk', { fire: true, throws: 'arrow' }),
  valerian: fight(lances, legion),
  zenobia: fight({ ...lances, head: 'crest' }, horseBows),
  constantine: fight({ ...lances, horse: 3, head: 'crest' }, lateLegion),
  adrianople: fight(lances, lateLegion),
  'fei-river': fight(crossbows, { ...steppe, horse: 3 }),
  'sack-rome': fire('hall', 'temple'),
  saxons: ships('longship', { raid: true }),
  attila: fight(steppe, lateLegion),
  vandals: ships('galley', { raid: true }),
  arthur: fight({ ...lances, horse: 3 }, shieldWall),
  'justinian-plague': [plague, { town: ['hall', 'temple'] }],
  'jerusalem-614': walls('traction', { head: 'cone' }),
  badr: fight(arabs, arabs),
  qurayza: still,
  khaybar: walls('traction', { head: 'wrap' }),
  'mecca-taken': [lamps, { n: 34, high: true }],
  ridda: fight(arabs, arabs),
  qadisiyyah: fight(arabs, elephants),
  yarmuk: fight(arabs, lateLegion),
  'arab-egypt': walls('traction', { head: 'wrap' }),
  siffin: fight(arabs, arabs),
  karbala: still,
  'kaaba-burns': still,
  kahina: fight(arabs, { ...lances, head: 'wrap' }),
  tariq: ships('galley', { raid: true }),
  sindh: walls('traction', { head: 'wrap' }),
  'greek-fire': ships('galley', { spout: true, fire: true }),
  tours: fight(shieldWall, arabs),
  abbasid: fight(arabs, arabs),
  'an-lushan': fight(steppe, crossbows),
  lindisfarne: ships('longship', { raid: true }),
  amorium: walls('traction', { head: 'wrap', burning: true }),
  'rome-846': ships('galley', { raid: true }),
  'great-army': ships('longship', { raid: true }),
  zanj: fight(raiders, arabs),
  alfred: fight(shieldWall, shieldWall),
  aethelflaed: fight(shieldWall, shieldWall),
  qarmatians: still,
  maldon: fight(shieldWall, shieldWall),
  basil: fight({ ...lances, horse: 2, foot: 6, shield: 'kite', arm: 'spear' }, shieldWall),
  somnath: fight(horseBows, elephants),
  hastings: fight({ ...lances, horse: 3, throws: 'arrow', count: 20 }, { ...shieldWall, shield: 'kite' }),
  'granada-1066': still,
  manzikert: fight(horseBows, { ...lateLegion, shield: 'kite' }),
  crusade: fight(knights, horseBows),
  'jerusalem-1099': walls('tower', { shield: 'kite' }),
  'white-ship': water({ ship: 'cog', sinks: true, dry: true, rough: 1.8 }),
  jingkang: walls('traction', { fire: true, head: 'cone' }),
  anarchy: walls('traction', { shield: 'kite' }),
  'yue-fei': fight(halberds, { ...lances, horse: 3 }),
  legnano: fight(spears, knights),
  saladin: fight({ ...horseBows, horse: 3 }, knights),
  barbarossa: water({ dry: true, rough: 2 }),
  ghurids: fight(horseBows, elephants),
  // stone, then powder
  'fourth-crusade': ships('galley', { throws: 'arrow', fire: true }),
  genghis: walls('traction', { fire: true, head: 'cone', arm: 'bow' }),
  khwarazm: fight(steppe, { ...sabres, horse: 3 }),
  'mongols-baghdad': walls('traction', { fire: true, burning: true, head: 'cone', arm: 'bow' }),
  'ain-jalut': fight({ ...lances, head: 'wrap' }, steppe),
  'antioch-1268': walls('counterweight', { head: 'wrap', burning: true }),
  'edward-wales': walls('counterweight', { shield: 'kite' }),
  acre: walls('counterweight', { head: 'wrap' }),
  bannockburn: fight(spears, knights),
  crecy: fight(longbows, knights),
  'black-death': [plague, { town: ['tall', 'tower'] }],
  'peasants-revolt': fire('tall'),
  timur: fight(steppe, sabres),
  kosovo: fight({ ...sabres, foot: 3, shield: 'none', arm: 'bow', horse: 3, throws: 'arrow', count: 14 }, knights),
  'delhi-1398': fight(steppe, elephants),
  agincourt: fight(longbows, { ...knights, horse: 2, foot: 6, shield: 'none', arm: 'sword' }),
  'fall-constantinople': walls('bombard', { head: 'wrap' }),
  'wars-roses': fight(longbows, longbows),
  bosworth: fight({ ...longbows, foot: 9 }, { ...knights, horse: 2, foot: 3, shield: 'none', arm: 'spear' }),
  'granada-1492': walls('cannon', { shield: 'none', arm: 'pike' }),
  chaldiran: fight(janissaries, sabres),
  'ottoman-egypt': fight(janissaries, { ...lances, head: 'wrap' }),
  mohacs: fight(janissaries, knights),
  panipat: fight({ ...janissaries, foot: 6 }, elephants),
  'peasants-war': fight({ ...raiders, throws: null }, { ...pikeShot }),
  'rome-1527': fight(pikeShot, { ...muskets, head: 'pot' }),
  'mary-rose': water({ ship: 'galleon', sinks: true, dry: true, rough: 1.5, size: 0.46 }),
  chittor: walls('cannon', { head: 'wrap', shield: 'round', answer: 'ball' }),
  famagusta: walls('cannon', { head: 'wrap', shield: 'none', arm: 'musket', answer: 'ball' }),
  armada: ships('galleon', { guns: true, fire: true }),
  'white-mountain': fight(pikeShot, pikeShot),
  magdeburg: fire('tall', 'tower'),
  lutzen: fight({ ...pikeShot, horse: 1, rider: 'sabre' }, muskets),
  qing: fight({ ...steppe, horse: 4 }, { ...halberds, guns: 1 }),
  koxinga: ships('junk', { foe: 'galleon', guns: true }),
  'great-plague': [plague, { town: ['tall', 'tower'] }],
  'great-fire': fire('tall', 'tower'),
  vienna: fight({ horse: 4, rider: 'wings', head: 'pot' }, janissaries),
  blenheim: fight(muskets, muskets),
  'south-sea': [bubbles, {}],
  nader: fight({ ...sabres, throws: 'ball', count: 8 }, elephants),
  culloden: fight(muskets, { foot: 12, head: 'wrap', shield: 'buckler', arm: 'sword', push: 0.12 }),
  'america-lost': fight(muskets, muskets),
  'napoleon-egypt': fight({ ...muskets, foot: 9, guns: 1 }, sabres),
  'karbala-1802': still,
  sokoto: fight({ ...hills, head: 'wrap', foot: 9 }, { ...lances, head: 'wrap' }),
  trafalgar: ships('line', { guns: true }),
  austerlitz: fight({ ...shakos, foot: 9, guns: 1 }, shakos),
  waterloo: fight(shakos, { ...guns, head: 'shako', horse: 1, rider: 'sabre', foot: 3 }),
  chios: still,
  algeria: ships('line', { guns: true }),
  'opium-war': ships('line', { foe: 'junk', guns: true }),
  taiping: walls('cannon', { fire: true, head: 'wrap', burning: true }),
  'delhi-1857': walls('cannon', { head: 'shako', shield: 'none', arm: 'musket', answer: 'ball' }),
  'damascus-1860': still,
  'summer-palace': fire('hall'),
  mahdi: fight({ foot: 12, head: 'wrap', shield: 'round', arm: 'spear', throws: 'spear', push: 0.1 }, { ...muskets, head: 'pot' }),
  boxers: walls('cannon', { head: 'wrap', shield: 'none', arm: 'sword', answer: 'ball' }),
  armenian: still,
  somme: [shells, {}],
  nanjing: still,
  'battle-britain': [dogfight, {}],
  'd-day': [landing, {}],
  isis: still,
};

/** Battles and disasters that are better left alone, and why. */
export const LEFT = {
  samson: 'the painting is of Samson and Delilah, not of a fight',
};
