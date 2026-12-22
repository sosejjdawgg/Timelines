// Accepted narratives and the counter-narratives around them, with a source
// for every claim. Keyed by event id. The seventeen events the board began with
// are below; the rest are in narratives/, one file per lane.
//
// Each entry:
//   claims      sources for the event's own text: { summary: [...], dateNote: [...] }
//   narratives  [{ kind, tradition, title, text, cites }]
//
//   kind   'accepted'   – the mainstream teaching of the tradition the event belongs to
//          'scholarship'– what historians, archaeologists or scientists conclude
//          'tradition'  – how another living faith, people or community tells it
//                         (never labelled myth or heresy)
//          'myth'       – an older or parallel myth from a neighbouring culture
//          'legend'     – apocrypha, folklore, later embellishment, forgery
//          'heresy'     – a reading that a church council or authority condemned
//          'polemic'    – a rival account: the other side's version, or an opponent's or
//                         a critic's verdict (shown as "Rival account")
//
//   cites  [[sourceKey, location, searchPhrase?], ...] – keys from sources.js. At least one per
//          narrative and per claim; scripts/narratives/check.mjs enforces this.
//          The optional search phrase opens the source's page scan (scans.js) at
//          that passage; use words the old public-domain translation really has.
//
// Writing rules: state who holds a view, not that it is true. Keep each text to
// two or three sentences. Never invent page numbers; give a chapter, verse,
// tablet or section instead when unsure.

import { ENGLAND_NARRATIVES } from './narratives/england.js';
import { CHRISTIANITY_NARRATIVES } from './narratives/christianity.js';
import { ROME_NARRATIVES } from './narratives/rome.js';
import { EGYPT_NARRATIVES } from './narratives/egypt.js';
import { MESOPOTAMIA_NARRATIVES } from './narratives/mesopotamia.js';
import { GREECE_NARRATIVES } from './narratives/greece.js';
import { CHINA_NARRATIVES } from './narratives/china.js';
import { BATTLES_NARRATIVES } from './narratives/battles.js';

export const NARRATIVES = {
  ...ENGLAND_NARRATIVES,
  ...CHRISTIANITY_NARRATIVES,
  ...ROME_NARRATIVES,
  ...EGYPT_NARRATIVES,
  ...MESOPOTAMIA_NARRATIVES,
  ...GREECE_NARRATIVES,
  ...CHINA_NARRATIVES,
  ...BATTLES_NARRATIVES,

  creation: {
    claims: {
      summary: [['kjv', 'Genesis 1:1\u20132:3']],
      dateNote: [['ussher']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'God creates by his word',
        text: 'One God creates the heavens and the earth in six days and rests on the seventh. A second account (Genesis 2) forms Adam from the dust and Eve from his side.',
        cites: [['kjv', 'Genesis 1\u20132']] },
      { kind: 'scholarship', tradition: 'Biblical criticism', title: 'Two creation stories',
        text: 'Most critical scholars read Genesis 1 and Genesis 2 as two accounts from different sources, usually called the Priestly source and the Yahwist (J), later woven together.',
        cites: [['friedman']] },
      { kind: 'myth', tradition: 'Babylon', title: 'Marduk splits the sea-monster',
        text: 'In the Enuma Elish the god Marduk kills Tiamat, the salt sea, and splits her body to make sky and earth, then forms humans from the blood of Qingu to serve the gods. Hermann Gunkel argued Genesis drew on such stories; W. G. Lambert cautioned against direct borrowing.',
        cites: [['enuma', 'Tablets IV\u2013VI', 'Tiamat'], ['lambert1965']] },
      { kind: 'legend', tradition: 'Medieval Jewish folklore', title: 'Lilith, the first wife',
        text: 'The Alphabet of Ben Sira tells that Adam\u2019s first wife, Lilith, was made from the earth like him, refused to be subordinate to him, and flew away. The tale is medieval and is not in the Bible.',
        cites: [['bensira']] },
      { kind: 'heresy', tradition: 'Gnosticism', title: 'A lesser god made the world',
        text: 'The Secret Book (Apocryphon) of John says the world was made by Yaldabaoth, an ignorant, arrogant creator who is not the highest God. Irenaeus attacked this teaching in the 2nd century.',
        cites: [['naghammadi', 'Secret Book of John, NHC II,1'], ['irenaeus', 'Book 1, ch. 29', 'Barbelo']] },
      { kind: 'scholarship', tradition: 'Modern science', title: '13.8 billion years',
        text: 'Measurements of the cosmic microwave background put the age of the universe at about 13.8 billion years. Radiometric dating puts the Earth at about 4.54 billion years.',
        cites: [['planck'], ['dalrymple']] },
    ],
  },

  fall: {
    claims: {
      summary: [['kjv', 'Genesis 2:8\u20133:24']],
      dateNote: [['kjv', 'Genesis 2:14']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Western Christianity', title: 'Original sin',
        text: 'Augustine taught that all humanity was present in Adam, so his sin and its guilt pass to every person. This became the standard teaching of the Western church.',
        cites: [['augustineCity', 'Book 13, ch. 14', 'we all were in that one man'], ['brownAug']] },
      { kind: 'heresy', tradition: 'Pelagianism', title: 'No inherited sin',
        text: 'Pelagius held that Adam\u2019s sin harmed only himself and set a bad example, and that people can choose good unaided. His teaching was condemned at the Council of Carthage in 418.',
        cites: [['brownAug']] },
      { kind: 'tradition', tradition: 'Islam', title: 'Adam is forgiven',
        text: 'In the Qur\u2019an Adam and his wife are both tempted by Satan and both eat; Adam then receives words from his Lord, repents, and is forgiven.',
        cites: [['quran', '2:35\u201337; 7:19\u201325']] },
      { kind: 'heresy', tradition: 'Gnosticism', title: 'The serpent as teacher',
        text: 'The Testimony of Truth retells Eden with the serpent as the wise one who opens Adam and Eve\u2019s eyes, and calls the God who forbade knowledge envious.',
        cites: [['naghammadi', 'Testimony of Truth, NHC IX,3']] },
    ],
  },

  'cain-abel': {
    claims: { summary: [['kjv', 'Genesis 4:1\u201316']] },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: 'The first murder',
        text: 'Cain is remembered as the type of the wicked man: \u201cnot as Cain, who was of that wicked one, and slew his brother.\u201d',
        cites: [['kjv', 'Genesis 4; 1 John 3:12']] },
      { kind: 'tradition', tradition: 'Rabbinic midrash', title: 'What they fought over',
        text: 'Genesis does not say what the brothers argued about. The midrash offers answers: dividing the world between them, where the Temple would stand, or a twin sister.',
        cites: [['genrab', '22:7']] },
      { kind: 'tradition', tradition: 'Islam', title: 'The raven',
        text: 'In the Qur\u2019an the brother who is killed refuses to raise his hand in return, and God sends a raven scratching the ground to show the killer how to bury the body.',
        cites: [['quran', '5:27\u201331', 'raven']] },
      { kind: 'heresy', tradition: 'The \u201cCainites\u201d', title: 'Cain honoured',
        text: 'Irenaeus describes a sect that held Cain came from a higher power and honoured him, Esau, Korah and the men of Sodom, and that used a \u201cGospel of Judas\u201d.',
        cites: [['irenaeus', 'Book 1, ch. 31.1', 'Cain derived']] },
    ],
  },

  flood: {
    claims: {
      summary: [['kjv', 'Genesis 6\u20139']],
      dateNote: [['gilgamesh', 'Tablet XI']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'Judgement and covenant',
        text: 'God floods a corrupt earth, saves Noah\u2019s household, and makes a covenant with every living creature, sealed by the rainbow.',
        cites: [['kjv', 'Genesis 6:5\u20139:17']] },
      { kind: 'myth', tradition: 'Babylon', title: 'Utnapishtim and Atrahasis',
        text: 'In the Epic of Gilgamesh, Utnapishtim is warned by the god Ea, builds a boat, and later sends out a dove, a swallow and a raven. In the older Atrahasis epic the gods send the flood because human noise disturbs them.',
        cites: [['gilgamesh', 'Tablet XI', 'Sisit'], ['atrahasis']] },
      { kind: 'legend', tradition: 'Second Temple Judaism', title: 'The Watchers and the giants',
        text: 'Genesis briefly mentions \u201csons of God\u201d and the Nephilim. 1 Enoch expands this: fallen angels, the Watchers, father giants and teach forbidden arts, and the flood comes to cleanse the earth.',
        cites: [['kjv', 'Genesis 6:1\u20134'], ['enoch', '1 Enoch 6\u201311', 'Hermon']] },
      { kind: 'scholarship', tradition: 'Biblical criticism', title: 'Two flood stories woven together',
        text: 'Scholars note doublets in Genesis 6\u20139: one pair of each animal or seven pairs of clean animals, and a flood of forty days or of 150 days. They attribute these to two sources.',
        cites: [['kjv', 'Genesis 6:19; 7:2, 7:17, 7:24'], ['friedman']] },
      { kind: 'scholarship', tradition: 'Geology', title: 'No worldwide flood',
        text: 'Geologists, many of them Christian, abandoned a global flood in the early 19th century because the rock record does not show one. One proposal for a real regional flood is the rapid filling of the Black Sea, which remains disputed.',
        cites: [['young'], ['ryanPitman']] },
      { kind: 'tradition', tradition: 'Islam', title: 'Noah\u2019s son',
        text: 'In the Qur\u2019an one of Noah\u2019s sons refuses to board, saying he will climb a mountain, and is drowned.',
        cites: [['quran', '11:42\u201343', 'betake me to a mountain']] },
    ],
  },

  babel: {
    claims: {
      summary: [['kjv', 'Genesis 11:1\u20139']],
      dateNote: [['georgeBabel']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'Pride scattered',
        text: 'Humanity tries to make a name for itself with a tower reaching heaven; God confounds their language and scatters them.',
        cites: [['kjv', 'Genesis 11:1\u20139']] },
      { kind: 'scholarship', tradition: 'Archaeology', title: 'The ziggurat of Babylon',
        text: 'Babylon\u2019s great ziggurat, Etemenanki, was rebuilt by Nabopolassar and Nebuchadnezzar II around 600 BC, when Judah\u2019s exiles lived there. Herodotus describes a temple tower of eight stages in Babylon.',
        cites: [['georgeBabel'], ['herodotus', '1.181']] },
      { kind: 'myth', tradition: 'Sumer', title: 'The spell of Nudimmud',
        text: 'The Sumerian epic Enmerkar and the Lord of Aratta contains a passage about the god Enki changing the speech in people\u2019s mouths. Scholars debate whether it describes languages being confused or united.',
        cites: [['etcsl', 'text 1.8.2.3']] },
      { kind: 'legend', tradition: 'Jewish retellings', title: 'Nimrod\u2019s tower',
        text: 'Josephus names Nimrod as the tyrant who led the building. Jubilees adds that God sent a great wind that overthrew the tower.',
        cites: [['josephusAnt', '1.113\u2013119', 'Nimrod'], ['jubilees', '10:18\u201326', 'against the tower']] },
    ],
  },

  abraham: {
    claims: {
      summary: [['kjv', 'Genesis 11:31\u201312:3']],
      dateNote: [['thompson'], ['vanSeters']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism, Christianity & Islam', title: 'Father of faith',
        text: 'Abraham trusts God\u2019s promise and leaves his homeland. Paul holds him up as the model of faith counted as righteousness.',
        cites: [['kjv', 'Genesis 12; Romans 4']] },
      { kind: 'legend', tradition: 'Jewish retellings', title: 'The idol-breaker',
        text: 'Jubilees says Abram burned the house of idols by night. The midrash tells that he smashed the idols in his father Terah\u2019s shop and was thrown into a furnace by Nimrod.',
        cites: [['jubilees', '12:12\u201314', 'house of the idols'], ['genrab', '38:13']] },
      { kind: 'tradition', tradition: 'Islam', title: 'The fire made cool',
        text: 'In the Qur\u2019an Abraham breaks his people\u2019s idols and is thrown into a fire, which God commands to be cool and safe for him.',
        cites: [['quran', '21:51\u201370', 'be thou cold']] },
      { kind: 'scholarship', tradition: 'History & archaeology', title: 'Stories from a later age',
        text: 'Thompson and Van Seters argued that the patriarchal stories reflect the first millennium BC rather than the early second. Domesticated camels, which appear in these stories, reached the southern Levant only around the 10th century BC.',
        cites: [['thompson'], ['vanSeters'], ['camels']] },
    ],
  },

  isaac: {
    claims: { summary: [['kjv', 'Genesis 22:1\u201319']] },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: 'A foreshadowing of Christ',
        text: 'The Letter to the Hebrews reads the story as faith that God could raise the dead, and Christians long read Isaac carrying the wood as a type of Christ carrying the cross.',
        cites: [['kjv', 'Hebrews 11:17\u201319'], ['levenson']] },
      { kind: 'tradition', tradition: 'Islam', title: 'Which son?',
        text: 'The Qur\u2019an tells the story without naming the son. Most later Muslim commentators concluded it was Ishmael; earlier ones were divided.',
        cites: [['quran', '37:99\u2013113', 'sacrifice thee'], ['firestone']] },
      { kind: 'legend', tradition: 'Medieval Jewish lore', title: 'Isaac was slain',
        text: 'Genesis says only Abraham returned from the mountain. Some medieval midrashim and poems tell that Isaac was in fact sacrificed and then raised.',
        cites: [['kjv', 'Genesis 22:19'], ['spiegel']] },
      { kind: 'scholarship', tradition: 'Philosophy', title: 'The teleological suspension of the ethical',
        text: 'Kierkegaard asked whether Abraham is a hero of faith or a murderer, and whether a duty to God can override ethics.',
        cites: [['kierkegaard']] },
    ],
  },

  'red-sea': {
    claims: {
      summary: [['kjv', 'Exodus 14\u201315']],
      dateNote: [['kjv', '1 Kings 6:1'], ['hoffmeier'], ['finkelstein']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'The great deliverance',
        text: 'God parts the sea with a strong east wind, Israel crosses on dry ground, and Pharaoh\u2019s army drowns. Passover remembers the Exodus every year.',
        cites: [['kjv', 'Exodus 12\u201315']] },
      { kind: 'scholarship', tradition: 'Archaeology', title: 'No trace in the desert',
        text: 'Finkelstein and Silberman argue there is no archaeological trace of some 600,000 men in Sinai and that the story took shape centuries later. Hoffmeier argues the Egyptian setting fits the late second millennium.',
        cites: [['kjv', 'Exodus 12:37'], ['finkelstein'], ['hoffmeier']] },
      { kind: 'scholarship', tradition: 'Language', title: 'Red Sea or Sea of Reeds?',
        text: 'The Hebrew is yam suph, often rendered \u201cSea of Reeds\u201d. Bernard Batto argued it means the Red Sea and carries overtones of the sea at the end of the world.',
        cites: [['batto']] },
      { kind: 'scholarship', tradition: 'Physics', title: 'Wind setdown',
        text: 'A computer model by Drews and Han showed that a strong east wind blowing overnight could push back water at a lagoon in the eastern Nile Delta and open a land bridge for some hours.',
        cites: [['drews']] },
      { kind: 'polemic', tradition: 'Egyptian (via Manetho)', title: 'Expelled, not escaped',
        text: 'The Egyptian priest Manetho, as quoted by Josephus, told of lepers and outcasts led by a priest Osarseph who were driven out of Egypt. Josephus quotes it to refute it.',
        cites: [['josephusApion', 'Book 1, on Manetho', 'Osarsiph']] },
    ],
  },

  jericho: {
    claims: {
      summary: [['kjv', 'Joshua 6']],
      dateNote: [['kenyon'], ['wood']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'The walls fall',
        text: 'Joshua\u2019s army circles the city for seven days and the walls fall at the shout. Hebrews names it as a victory of faith.',
        cites: [['kjv', 'Joshua 6; Hebrews 11:30']] },
      { kind: 'scholarship', tradition: 'Archaeology', title: 'Kenyon: no city to conquer',
        text: 'Kathleen Kenyon\u2019s excavations in the 1950s dated the destruction of walled Jericho to the 16th century BC, leaving little or no city in Joshua\u2019s time. Radiocarbon dates on burnt grain later supported a date around 1560 BC.',
        cites: [['kenyon'], ['bruins']] },
      { kind: 'scholarship', tradition: 'Archaeology', title: 'Wood: a destruction c. 1400 BC',
        text: 'Bryant Wood reread the pottery and argued the destruction fits about 1400 BC, matching the traditional biblical date. Most archaeologists have not accepted his redating.',
        cites: [['wood'], ['bruins']] },
      { kind: 'legend', tradition: 'Talmud', title: 'Rahab married Joshua',
        text: 'The Talmud says that Rahab, who hid the spies, converted and married Joshua, and that eight prophets and priests descended from her.',
        cites: [['talmud', 'Megillah 14b']] },
    ],
  },

  david: {
    claims: {
      summary: [['kjv', '1 Samuel 17']],
      dateNote: [['telDan']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'The shepherd king',
        text: 'The youngest son of Jesse kills Goliath with a sling, trusting God, and is later anointed king. Christians call Jesus the \u201cSon of David\u201d.',
        cites: [['kjv', '1 Samuel 16\u201317; Matthew 1:1']] },
      { kind: 'scholarship', tradition: 'The Bible itself', title: 'Who killed Goliath?',
        text: '2 Samuel says Elhanan killed Goliath of Gath. Chronicles, written later, says Elhanan killed Goliath\u2019s brother Lahmi, which reconciles the two.',
        cites: [['kjv', '2 Samuel 21:19; 1 Chronicles 20:5']] },
      { kind: 'scholarship', tradition: 'Textual criticism', title: 'Nine feet or six?',
        text: 'The traditional Hebrew text makes Goliath six cubits and a span tall (about 9 ft 9 in). The Septuagint and a Dead Sea Scroll of Samuel give four cubits and a span (about 6 ft 9 in).',
        cites: [['hays']] },
      { kind: 'scholarship', tradition: 'History', title: 'Was there a David?',
        text: 'Some scholars in the 1990s argued David was a literary invention. The Tel Dan stele, found in 1993, mentions the \u201cHouse of David\u201d within about 150 years of his time.',
        cites: [['davies'], ['telDan']] },
    ],
  },

  daniel: {
    claims: {
      summary: [['kjv', 'Daniel 6']],
      dateNote: [['collins']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'Faithful in exile',
        text: 'Daniel keeps praying to God against the king\u2019s decree and is kept safe among the lions. Hebrews praises those who \u201cstopped the mouths of lions\u201d.',
        cites: [['kjv', 'Daniel 6; Hebrews 11:33']] },
      { kind: 'polemic', tradition: 'Pagan critique', title: 'Porphyry: written after the fact',
        text: 'The 3rd-century philosopher Porphyry argued Daniel was written under Antiochus IV, around 165 BC, so its prophecies were history in disguise. Jerome preserves the argument in order to answer it.',
        cites: [['jeromeDaniel', 'Prologue']] },
      { kind: 'scholarship', tradition: 'Modern scholarship', title: 'Darius the Mede',
        text: 'Most scholars now agree with Porphyry\u2019s date for the book\u2019s final form. No \u201cDarius the Mede\u201d is known outside Daniel; Babylon fell to Cyrus of Persia.',
        cites: [['collins']] },
      { kind: 'legend', tradition: 'Apocrypha', title: 'A second lions\u2019 den',
        text: 'In Bel and the Dragon, an addition to Daniel in Greek, Daniel is thrown to seven lions for six days, and an angel carries the prophet Habakkuk by his hair to bring him food.',
        cites: [['nrsv', 'Bel and the Dragon 31\u201342']] },
    ],
  },

  nativity: {
    claims: {
      summary: [['kjv', 'Luke 2:1\u201320']],
      dateNote: [['kjv', 'Matthew 2:1'], ['josephusAnt', '17.191'], ['brownBirth']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: 'Born of a virgin',
        text: 'Matthew and Luke tell of Jesus conceived by the Holy Spirit and born to the virgin Mary in Bethlehem, the city of David.',
        cites: [['kjv', 'Matthew 1:18\u20132:12; Luke 1:26\u20132:20']] },
      { kind: 'scholarship', tradition: 'History', title: 'The census problem',
        text: 'Luke links the birth to Quirinius\u2019 census, which Josephus places in AD 6, while Matthew sets it under Herod, who died in 4 BC. Raymond Brown concluded the two cannot easily be reconciled.',
        cites: [['kjv', 'Luke 2:2'], ['josephusAnt', '18.1\u20132', 'Cyrenius'], ['brownBirth']] },
      { kind: 'legend', tradition: 'Apocrypha', title: 'The cave and the midwife',
        text: 'The 2nd-century Protevangelium of James places the birth in a cave outside Bethlehem and adds a midwife who testifies to Mary\u2019s virginity.',
        cites: [['elliott', 'Protevangelium of James 18\u201320']] },
      { kind: 'tradition', tradition: 'Islam', title: 'Under a palm tree',
        text: 'In the Qur\u2019an Mary gives birth alone beneath a palm tree, and is told to shake its trunk for fresh dates.',
        cites: [['quran', '19:22\u201326', 'trunk of a palm']] },
      { kind: 'polemic', tradition: 'Anti-Christian polemic', title: 'The Panthera story',
        text: 'The 2nd-century critic Celsus claimed Jesus was the son of a soldier named Panthera. Origen quoted the charge in order to refute it, and a similar story appears in the medieval Jewish Toledot Yeshu.',
        cites: [['origen', '1.28, 1.32'], ['toledot']] },
      { kind: 'scholarship', tradition: 'Liturgy', title: 'Why 25 December?',
        text: 'The earliest record of 25 December is a Roman calendar of 354. Some link it to the winter festival of the Sun; Thomas Talley defended an older theory that it was calculated from the date of the crucifixion.',
        cites: [['talley']] },
    ],
  },

  crucifixion: {
    claims: {
      summary: [['kjv', 'Mark 15; John 19:30']],
      dateNote: [['tacitus', '15.44']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: 'Died for our sins',
        text: 'The creed of 381 confesses that he \u201cwas crucified for us under Pontius Pilate, and suffered and was buried\u201d, a death for the sins of the world.',
        cites: [['kjv', '1 Corinthians 15:3'], ['tanner', 'Creed of Nicaea\u2013Constantinople (381)']] },
      { kind: 'scholarship', tradition: 'Roman & Jewish history', title: 'Outside witnesses',
        text: 'Tacitus records that Christus was executed by the procurator Pontius Pilate under Tiberius. Josephus also mentions it, in a passage that later Christian copyists partly rewrote.',
        cites: [['tacitus', '15.44', 'Pontius Pilatus'], ['josephusAnt', '18.63\u201364', 'a wise man'], ['ehrmanExist']] },
      { kind: 'tradition', tradition: 'Islam', title: 'It was made to appear so',
        text: 'The Qur\u2019an says Jesus was neither killed nor crucified, \u201cthough it was made to appear like that to them\u201d, and that God raised him to himself.',
        cites: [['quran', '4:157\u2013158', 'crucified him not']] },
      { kind: 'heresy', tradition: 'Basilides (Gnostic)', title: 'Simon of Cyrene in his place',
        text: 'Irenaeus reports that Basilides taught that Simon of Cyrene was crucified in Jesus\u2019 likeness while Jesus stood by, laughing.',
        cites: [['irenaeus', 'Book 1, ch. 24.4', 'Cyrene']] },
      { kind: 'legend', tradition: 'Gnostic gospel', title: 'Judas the obedient',
        text: 'In the Gospel of Judas, Jesus tells Judas that he will \u201csacrifice the man that clothes me\u201d, so the betrayal becomes a release of the spirit from the body.',
        cites: [['judas']] },
      { kind: 'scholarship', tradition: 'Historiography', title: 'The Christ-myth theory',
        text: 'A minority claim Jesus never existed. Almost all historians, including sceptics such as Bart Ehrman, reject this and accept the crucifixion under Pilate as historical.',
        cites: [['ehrmanExist']] },
    ],
  },

  resurrection: {
    claims: {
      summary: [['kjv', 'Matthew 28:1\u20136']],
      dateNote: [['kjv', '1 Corinthians 15:3\u20138']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: 'He is risen',
        text: 'Paul passes on an early list of appearances of the risen Jesus, to Peter, the Twelve, more than five hundred at once, James and himself. N. T. Wright argues the empty tomb and the appearances together best explain the rise of the church.',
        cites: [['kjv', '1 Corinthians 15:3\u20138'], ['wright']] },
      { kind: 'scholarship', tradition: 'Textual criticism', title: 'Mark\u2019s sudden ending',
        text: 'The earliest manuscripts of Mark, Sinaiticus and Vaticanus among them, end at 16:8 with the women fleeing the tomb in fear. The appearances in 16:9\u201320 were added later.',
        cites: [['metzger', 'on Mark 16:9\u201320']] },
      { kind: 'tradition', tradition: 'Gospel of Matthew', title: 'The stolen body',
        text: 'Matthew himself records a counter-story: the guards were paid to say the disciples stole the body by night, \u201cand this saying is commonly reported among the Jews until this day.\u201d',
        cites: [['kjv', 'Matthew 28:11\u201315']] },
      { kind: 'scholarship', tradition: 'Critical theology', title: 'Visions, not a body',
        text: 'Gerd L\u00fcdemann argued the appearances were visionary experiences, beginning with Peter, and that Jesus\u2019 body decayed.',
        cites: [['ludemann']] },
      { kind: 'legend', tradition: 'Apocrypha', title: 'The walking cross',
        text: 'The Gospel of Peter describes the resurrection itself: two giant figures lead a third out of the tomb, followed by a cross that answers a voice from heaven.',
        cites: [['elliott', 'Gospel of Peter 9.35\u201310.42']] },
    ],
  },

  constantine: {
    claims: {
      summary: [['lactantius', '44.5'], ['eusebiusVC', '1.28\u201331']],
      dateNote: [['lactantius', '44.5, 48'], ['eusebiusVC', '1.28\u201331']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Eusebius', title: 'In this sign, conquer',
        text: 'Eusebius, who said he heard it from Constantine himself, writes that the emperor and his army saw a cross of light above the sun with the words \u201cby this conquer\u201d, and that Christ then appeared to him in a dream.',
        cites: [['eusebiusVC', '1.28\u201331']] },
      { kind: 'scholarship', tradition: 'Lactantius', title: 'Only a dream',
        text: 'Lactantius, writing within a few years of the battle, mentions only a dream telling Constantine to mark a heavenly sign on his soldiers\u2019 shields.',
        cites: [['lactantius', '44.5']] },
      { kind: 'myth', tradition: 'Roman paganism', title: 'A vision of Apollo',
        text: 'A speech in Constantine\u2019s honour from 310, two years earlier, says he saw the sun-god Apollo with Victory in a grove in Gaul. Peter Weiss argued that both stories describe one solar halo seen in 310.',
        cites: [['panegyrici', 'Panegyric VI(7).21'], ['weiss']] },
      { kind: 'legend', tradition: 'Medieval forgery', title: 'The Donation of Constantine',
        text: 'A forged decree claimed Constantine gave the Pope rule over the western empire. In 1440 Lorenzo Valla proved from its Latin that it could not be from the 4th century.',
        cites: [['valla']] },
      { kind: 'scholarship', tradition: 'History', title: 'A deathbed baptism',
        text: 'Constantine was baptised only shortly before his death in 337, by Eusebius of Nicomedia, a supporter of Arius.',
        cites: [['eusebiusVC', '4.61\u201364'], ['williamsArius']] },
    ],
  },

  nicaea: {
    claims: {
      summary: [['tanner', 'Council of Nicaea (325)'], ['williamsArius']],
      dateNote: [['eusebiusVC', '3.6\u20139']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Catholic, Orthodox & most Protestant churches', title: 'Of one substance',
        text: 'The council confessed the Son \u201cof one substance (homoousios) with the Father\u201d, and this remains the faith of most churches.',
        cites: [['tanner', 'Creed of Nicaea']] },
      { kind: 'heresy', tradition: 'Arianism', title: '\u201cThere was when he was not\u201d',
        text: 'Arius, a priest of Alexandria, taught that the Son was the first and highest creature but not eternal. Nicaea condemned him, yet his views prevailed at court for decades and among Gothic Christians for centuries.',
        cites: [['tanner', 'Creed of Nicaea, anathemas'], ['williamsArius']] },
      { kind: 'legend', tradition: 'Popular myth', title: 'Nicaea chose the Bible',
        text: 'A popular claim, spread by The Da Vinci Code, says Nicaea picked the books of the Bible or voted Jesus divine by a narrow margin. Ehrman shows that the council did neither; the canon was not on its agenda.',
        cites: [['ehrmanDaVinci']] },
    ],
  },

  luther: {
    claims: {
      summary: [['luther95'], ['roper']],
      dateNote: [['iserloh'], ['roper']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Protestantism', title: 'The hammer on the door',
        text: 'Protestants remember 31 October 1517 as the day Luther nailed his Ninety-five Theses to the Castle Church door. The account comes from Philip Melanchthon, written after Luther\u2019s death.',
        cites: [['luther95'], ['roper']] },
      { kind: 'scholarship', tradition: 'Church history', title: 'Perhaps never posted',
        text: 'The Catholic historian Erwin Iserloh argued in the 1960s that the posting never happened, since Luther himself never mentioned it. The debate is still open.',
        cites: [['iserloh'], ['roper']] },
      { kind: 'heresy', tradition: 'Catholic Church, 1520\u201321', title: 'Condemned as a heretic',
        text: 'Pope Leo X condemned 41 of Luther\u2019s propositions in the bull Exsurge Domine in 1520 and excommunicated him in 1521.',
        cites: [['roper']] },
    ],
  },
};
