// The Historic battles lane. Every battle carries a `battle` record:
//
//   sides  who fought, one entry per side
//   over   what the dispute was about: any of 'land', 'religion', 'politics'
//   won    who won, in a few words
//
// A battle belongs here when two or more named sides fought, it is listed in a published catalogue
// of battles, and it can be dated to a year or a stated approximate date. Legendary battles (Troy,
// Jericho) and whole wars stay in their own lanes only.

export const OVER = { land: 'land', religion: 'religion', politics: 'political power' };

export const BATTLE_ERAS = [
  { from: -3000, to: -1200, name: 'Bronze Age', note: 'Chariots and city walls' },
  { from: -1200, to: -500, name: 'Iron Age', note: 'Assyria and Babylon' },
  { from: -500, to: 500, name: 'The Classical World', note: 'Phalanx, legion and warship' },
  { from: 500, to: 1450, name: 'The Middle Ages', note: 'Horse, castle and longbow' },
  { from: 1450, to: 1792, name: 'Pike & Musket', note: 'Gunpowder changes the field' },
  { from: 1792, to: 1914, name: 'Mass Armies', note: 'Napoleon to the machine gun' },
  { from: 1914, to: 2030, name: 'The World Wars & After', note: 'Industry, air and armour' },
];

/** 'Land and political power' */
export function overText(over) {
  const words = over.map((o) => OVER[o]);
  const text = words.length > 1 ? `${words.slice(0, -1).join(', ')} and ${words.at(-1)}` : words[0];
  return text[0].toUpperCase() + text.slice(1);
}

const b = (sides, over, won) => ({ sides, over, won });

// Battles that are already events in another lane. Each stays one event with one page and one
// painting. It stands in its own lane while that lane is on, with a marker in this one; when its
// own lane is off, it stands here.
export const SHARED_BATTLES = {
  megiddo: b(['Egypt', 'Kadesh and the kings of Canaan'], ['land', 'politics'], 'Egypt'),
  'samaria-falls': b(['Assyria', 'Kingdom of Israel'], ['land', 'politics'], 'Assyria'),
  lachish: b(['Assyria', 'Kingdom of Judah'], ['land', 'politics'], 'Assyria took Lachish, but not Jerusalem'),
  nineveh: b(['Babylonians and Medes', 'Assyria'], ['land', 'politics'], 'Babylonians and Medes'),
  carchemish: b(['Babylon', 'Egypt'], ['land', 'politics'], 'Babylon'),
  'jerusalem-falls': b(['Babylon', 'Kingdom of Judah'], ['land', 'politics'], 'Babylon'),
  cambyses: b(['Persia', 'Egypt'], ['land', 'politics'], 'Persia'),
  marathon: b(['Athens and Plataea', 'Persia'], ['land', 'politics'], 'Athens and Plataea'),
  thermopylae: b(['Sparta and Greek allies', 'Persia'], ['land', 'politics'], 'Persia'),
  salamis: b(['Athens and Greek allies', 'Persia'], ['land', 'politics'], 'The Greek allies'),
  plataea: b(['Sparta, Athens and Greek allies', 'Persia'], ['land', 'politics'], 'The Greek allies'),
  syracuse: b(['Athens and allies', 'Syracuse and Sparta'], ['land', 'politics'], 'Syracuse and Sparta'),
  leuctra: b(['Thebes and Boeotian allies', 'Sparta and allies'], ['politics'], 'Thebes'),
  chaeronea: b(['Macedon', 'Athens and Thebes'], ['politics'], 'Macedon'),
  issus: b(['Macedon and Greek allies', 'Persia'], ['land', 'politics'], 'Macedon'),
  changping: b(['Qin', 'Zhao'], ['land', 'politics'], 'Qin'),
  cannae: b(['Carthage', 'Rome'], ['land', 'politics'], 'Carthage'),
  zama: b(['Rome and Numidian allies', 'Carthage'], ['land', 'politics'], 'Rome'),
  'carthage-destroyed': b(['Rome', 'Carthage'], ['land', 'politics'], 'Rome'),
  corinth: b(['Rome', 'Achaean League'], ['land', 'politics'], 'Rome'),
  carrhae: b(['Parthia', 'Rome'], ['land', 'politics'], 'Parthia'),
  alesia: b(['Rome', 'Gallic tribes'], ['land', 'politics'], 'Rome'),
  actium: b(['Octavian', 'Antony and Cleopatra'], ['politics'], 'Octavian'),
  teutoburg: b(['Germanic tribes', 'Rome'], ['land', 'politics'], 'Germanic tribes'),
  ad70: b(['Rome', 'Jewish rebels'], ['politics', 'religion'], 'Rome'),
  'red-cliffs': b(['Sun Quan and Liu Bei', 'Cao Cao'], ['land', 'politics'], 'Sun Quan and Liu Bei'),
  valerian: b(['Sasanian Persia', 'Rome'], ['land', 'politics'], 'Sasanian Persia'),
  constantine: b(['Constantine', 'Maxentius'], ['politics'], 'Constantine'),
  adrianople: b(['Goths', 'Eastern Roman Empire'], ['land', 'politics'], 'Goths'),
  'fei-river': b(['Eastern Jin', 'Former Qin'], ['land', 'politics'], 'Eastern Jin'),
  'sack-rome': b(['Visigoths', 'Western Roman Empire'], ['land', 'politics'], 'Visigoths'),
  'jerusalem-614': b(['Sasanian Persia and Jewish allies', 'Byzantine Empire'], ['land', 'religion'], 'Sasanian Persia'),
  qadisiyyah: b(['Rashidun Caliphate', 'Sasanian Persia'], ['land', 'religion'], 'Rashidun Caliphate'),
  'greek-fire': b(['Byzantine Empire and Bulgar allies', 'Umayyad Caliphate'], ['land', 'religion'], 'Byzantine Empire'),
  maldon: b(['Viking raiders', 'Essex, for King Æthelred'], ['land', 'politics'], 'Viking raiders'),
  basil: b(['Byzantine Empire', 'Bulgarian Empire'], ['land', 'politics'], 'Byzantine Empire'),
  hastings: b(['Normandy and allies', 'England'], ['land', 'politics'], 'Normandy'),
  manzikert: b(['Seljuk Turks', 'Byzantine Empire'], ['land', 'politics'], 'Seljuk Turks'),
  'jerusalem-1099': b(['First Crusade', 'Fatimid Caliphate'], ['religion', 'land'], 'First Crusade'),
  jingkang: b(['Jin (Jurchen)', 'Northern Song'], ['land', 'politics'], 'Jin'),
  legnano: b(['Lombard League', 'Holy Roman Empire'], ['politics', 'land'], 'Lombard League'),
  'fourth-crusade': b(['Fourth Crusade and Venice', 'Byzantine Empire'], ['politics', 'land'], 'Fourth Crusade and Venice'),
  genghis: b(['Mongols', 'Jin (Jurchen)'], ['land', 'politics'], 'Mongols'),
  'mongols-baghdad': b(['Mongols and allies', 'Abbasid Caliphate'], ['land', 'politics'], 'Mongols'),
  'ain-jalut': b(['Mamluk Egypt', 'Mongols and allies'], ['land', 'politics'], 'Mamluk Egypt'),
  bannockburn: b(['Scotland', 'England'], ['land', 'politics'], 'Scotland'),
  crecy: b(['England', 'France and allies'], ['land', 'politics'], 'England'),
  agincourt: b(['England', 'France'], ['land', 'politics'], 'England'),
  'fall-constantinople': b(['Ottoman Empire', 'Byzantine Empire and Italian allies'], ['land', 'religion', 'politics'], 'Ottoman Empire'),
  bosworth: b(['Henry Tudor', 'Richard III'], ['politics'], 'Henry Tudor'),
  'rome-1527': b(['Army of Charles V', 'Papal States'], ['politics'], 'Army of Charles V'),
  'charles-v': b(['Charles V and allies', 'Schmalkaldic League'], ['religion', 'politics'], 'Charles V'),
  armada: b(['England and Dutch allies', 'Spain, with Portugal'], ['religion', 'politics'], 'England'),
  'white-mountain': b(['Holy Roman Empire and Catholic League', 'Bohemian rebels'], ['religion', 'politics'], 'The Empire and the Catholic League'),
  lutzen: b(['Sweden and Protestant allies', 'Holy Roman Empire'], ['religion', 'politics'], 'Sweden, though its king was killed'),
  koxinga: b(['Koxinga, for the Ming', 'Dutch East India Company'], ['land', 'politics'], 'Koxinga'),
  vienna: b(['Holy Roman Empire, Poland and allies', 'Ottoman Empire'], ['land', 'religion', 'politics'], 'The Empire and Poland'),
  blenheim: b(['Britain, Austria and allies', 'France and Bavaria'], ['politics', 'land'], 'Britain, Austria and allies'),
  culloden: b(['British government', 'Jacobites'], ['politics', 'religion'], 'British government'),
  trafalgar: b(['Britain', 'France and Spain'], ['politics'], 'Britain'),
  austerlitz: b(['France', 'Austria and Russia'], ['politics', 'land'], 'France'),
  waterloo: b(['Britain, Prussia and allies', 'France'], ['politics'], 'Britain, Prussia and allies'),
  'battle-britain': b(['Britain and allies', 'Germany and Italy'], ['politics'], 'Britain'),
  'd-day': b(['Allied powers', 'Germany'], ['politics', 'land'], 'Allied powers'),
};

// Battles that have no other lane. Same fields as christianity.js, plus `battle`.
export const BATTLES = [];
