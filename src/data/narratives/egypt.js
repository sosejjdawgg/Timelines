// Accounts and sources for the Egypt lane. The format and the writing rules are at the
// top of ../narratives.js.

export const EGYPT_NARRATIVES = {
  'step-pyramid': {
    claims: {
      summary: [['lehner'], ['wildung']],
      dateNote: [['lehner']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Mark Lehner', title: 'Built in stages',
        text: 'The monument began as a flat-topped tomb and was enlarged several times before it became a stair of six steps. A statue base of Djoser carries Imhotep’s name.',
        cites: [['lehner']] },
      { kind: 'legend', tradition: 'Manetho', title: 'The inventor of cut stone',
        text: 'The priest Manetho, more than two thousand years later, says that Imhotep had the skill of the Greek healing god Asclepius and invented building in hewn stone.',
        cites: [['manetho', 'Third Dynasty']] },
      { kind: 'legend', tradition: 'The Famine Stela', title: 'Seven years without the Nile',
        text: 'A text cut under the Ptolemies says that Imhotep told Djoser how to end a seven-year famine: honour Khnum, god of the river’s source. Its priests gained the land.',
        cites: [['lichtheim', 'vol. 3, The Famine Stela']] },
      { kind: 'scholarship', tradition: 'Dietrich Wildung', title: 'From official to god',
        text: 'Wildung traces how a real courtier was turned step by step into a sage, a son of Ptah and a healer. Nothing from his own lifetime calls him a doctor.',
        cites: [['wildung']] },
    ],
  },

  sphinx: {
    claims: {
      summary: [['lehner']],
      dateNote: [['lehner']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Mark Lehner', title: 'Khafre’s lion',
        text: 'Lehner ties the Sphinx to Khafre, because its temple and his causeway and valley temple form one plan.',
        cites: [['lehner']] },
      { kind: 'scholarship', tradition: 'Rainer Stadelmann', title: 'The face of Khufu',
        text: 'Stadelmann thought that the headdress and the lack of a beard point to Khafre’s father, Khufu, who built the Great Pyramid.',
        cites: [['schulzSeidel']] },
      { kind: 'legend', tradition: 'The Dream Stela', title: 'A promise to a prince',
        text: 'Thutmose IV says that he fell asleep in its shadow. The god in the Sphinx offered him the throne if he would clear away the sand.',
        cites: [['breastedRecords', 'vol. 2, Sphinx Stela']] },
      { kind: 'legend', tradition: 'Al-Maqrizi', title: 'Who broke the nose?',
        text: 'The Cairo historian blames a holy man of the 14th century, angry that peasants made offerings to it. The tale that Napoleon’s guns did it is false.',
        cites: [['lowry']] },
      { kind: 'scholarship', tradition: 'Robert Schoch', title: 'Worn by rain?',
        text: 'The geologist Schoch argued that the hollow’s weathering came from heavy rain, thousands of years before Khafre. Egyptologists reject this.',
        cites: [['schoch']] },
    ],
  },

  'pyramid-texts': {
    claims: {
      summary: [['allenPT', 'Unas']],
      dateNote: [['allenPT', 'Unas']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'James Allen', title: 'Waking the king',
        text: '“Ho, Unis! You have not gone away dead: you have gone away alive.” The spells turn the dead king into a living spirit among the gods.',
        cites: [['allenPT', 'Unas']] },
      { kind: 'scholarship', tradition: 'Christopher Eyre', title: 'The king who eats gods',
        text: 'One spell has the king hunt, cook and swallow the gods to take their power. Eyre links it to the ritual of butchering a bull, not to real cannibalism.',
        cites: [['eyre'], ['allenPT', 'Unas']] },
      { kind: 'scholarship', tradition: 'Scholars of religion', title: 'A great muddle of heavens',
        text: 'The king joins the sun, becomes a star and is also Osiris in the underworld. Many think that spells of different ages were collected without making them agree.',
        cites: [['allenPT'], ['hornung']] },
    ],
  },

  mentuhotep: {
    claims: {
      summary: [['grajetzki']],
      dateNote: [['grajetzki']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Theban memory', title: 'Founder of a new age',
        text: 'Later Egyptians set Mentuhotep beside Menes, who first joined the two lands, and Ahmose, who drove out the Hyksos.',
        cites: [['grajetzki']] },
      { kind: 'polemic', tradition: 'The rival house', title: 'The kings of Herakleopolis',
        text: 'A book of advice from the losing northern court has its king admit that his own troops had plundered the holy ground of This, and regret it.',
        cites: [['lichtheim', 'vol. 1, The Instruction Addressed to King Merikare']] },
      { kind: 'scholarship', tradition: 'Marc Van De Mieroop', title: 'Was it a dark age?',
        text: 'Poets of the reunited kingdom wrote of chaos before it. Van De Mieroop and others see a time when provinces did rather well, painted black by the kings who ended it.',
        cites: [['vanMieroopEg']] },
    ],
  },

  sinuhe: {
    claims: {
      summary: [['parkinson', 'The Tale of Sinuhe']],
      dateNote: [['parkinson']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Tale of Sinuhe', title: '“It was like the plan of a god”',
        text: 'Sinuhe never quite explains why he ran. He says that his heart carried him off, as if a god had willed it.',
        cites: [['parkinson', 'The Tale of Sinuhe']] },
      { kind: 'polemic', tradition: 'Advice of a dead king', title: 'Murdered in his bed',
        text: 'Another famous text lets the murdered Amenemhat himself speak. He tells his son how his own guards attacked him at night, and warns him to trust nobody.',
        cites: [['lichtheim', 'vol. 1, The Instruction of King Amenemhet I']] },
      { kind: 'scholarship', tradition: 'R. B. Parkinson', title: 'A poem, not a memoir',
        text: 'The tale is told like the life story carved in a tomb. Parkinson reads it as a poem about what it means to be Egyptian.',
        cites: [['parkinson']] },
    ],
  },

  hyksos: {
    claims: {
      summary: [['manetho', 'Fragment 42'], ['bietak']],
      dateNote: [['bietak']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Manfred Bietak', title: 'Neighbours who became kings',
        text: 'Digging at Avaris, Bietak found a town where people from the Levant had lived and traded for generations before their leaders took the crown.',
        cites: [['bietak']] },
      { kind: 'polemic', tradition: 'Manetho, in Josephus', title: 'A blast from God',
        text: '“Invaders of obscure race” seize the land without a battle, burn the cities and raze the temples.',
        cites: [['josephusApion', '1.75–90']] },
      { kind: 'polemic', tradition: 'King Kamose of Thebes', title: '“To save Egypt”',
        text: 'Kamose complains that he sits between an Asiatic and a Nubian, each with his slice of Egypt, and vows to rip open the Hyksos king’s belly.',
        cites: [['anet', 'The War against the Hyksos']] },
      { kind: 'scholarship', tradition: 'Donald Redford', title: 'The memory behind the Exodus?',
        text: 'Josephus thought that the Hyksos were his own ancestors. Redford suggests that the story of the Exodus may keep a distant memory of their going.',
        cites: [['redfordEg'], ['josephusApion', '1.103']] },
    ],
  },

  ahmose: {
    claims: {
      summary: [['lichtheim', 'vol. 2, The Autobiography of Ahmose Son of Abana']],
      dateNote: [['lichtheim', 'vol. 2, The Autobiography of Ahmose Son of Abana']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Ahmose son of Ebana', title: 'Gold for valour',
        text: 'The soldier tells how he followed the king’s chariot on foot, counted his kills in cut-off hands, and was paid in gold and slaves.',
        cites: [['lichtheim', 'vol. 2, The Autobiography of Ahmose Son of Abana']] },
      { kind: 'polemic', tradition: 'Manetho, in Josephus', title: 'They left under a treaty',
        text: 'In this version the siege fails. The Egyptians let the Hyksos go free, and 240,000 of them cross the desert and build Jerusalem.',
        cites: [['josephusApion', '1.88–90']] },
      { kind: 'scholarship', tradition: 'Marc Van De Mieroop', title: 'A Theban point of view',
        text: 'Almost everything we have was written by the winners. Many families from the Levant seem to have stayed in the Delta.',
        cites: [['vanMieroopEg'], ['bietak']] },
    ],
  },

  megiddo: {
    claims: {
      summary: [['breastedRecords', 'vol. 2, Annals of Thutmose III']],
      dateNote: [['breastedRecords', 'vol. 2, Annals of Thutmose III']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Annals at Karnak', title: '“The capture of a thousand cities”',
        text: 'The king goes first through the pass. His men stop to plunder the camp, so that Megiddo has to be starved out.',
        cites: [['breastedRecords', 'vol. 2, Annals of Thutmose III']] },
      { kind: 'scholarship', tradition: 'Anthony Spalinger', title: 'A stock scene',
        text: 'A bold king who overrules timid advisers is a set piece in Egyptian writing. Spalinger thinks that the war council is shaped to flatter, though a day-book of the campaign lies behind the text.',
        cites: [['spalinger']] },
      { kind: 'scholarship', tradition: 'Donald Redford', title: 'A smaller battle than it sounds',
        text: 'The text lists only 83 enemy dead and 340 prisoners. Redford reads the campaign as a march to take plunder and oaths more than as the founding of an empire.',
        cites: [['redfordEg'], ['breastedRecords', 'vol. 2, Annals of Thutmose III']] },
    ],
  },

  'amenhotep-iii': {
    claims: {
      summary: [['kozloff']],
      dateNote: [['kozloff']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Arielle Kozloff', title: 'The radiant pharaoh',
        text: 'Kozloff shows a king who ruled by marriage, gifts and building, and who called himself the dazzling sun.',
        cites: [['kozloff']] },
      { kind: 'legend', tradition: 'Greek visitors', title: 'The voice of Memnon',
        text: 'Greeks took the northern statue for Memnon, a hero killed at Troy, greeting his mother, the Dawn. After Roman repairs it fell silent.',
        cites: [['pausanias', '1.42.3']] },
      { kind: 'polemic', tradition: 'Strabo', title: 'I heard it, but I doubt it',
        text: 'The geographer Strabo heard the sound himself, about sunrise. He could not say whether it came from the stone or from someone standing by.',
        cites: [['strabo', '17.1.46']] },
    ],
  },

  nefertiti: {
    claims: {
      summary: [['tyldesley']],
      dateNote: [['tyldesley']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Joyce Tyldesley', title: 'A teaching model',
        text: 'Tyldesley sees the bust as a workshop model for other sculptors. She thinks that its fame has made Nefertiti seem more unusual than she was.',
        cites: [['tyldesley']] },
      { kind: 'polemic', tradition: 'Egypt’s claim', title: 'Taken by a trick',
        text: 'Egypt says that Ludwig Borchardt described the find misleadingly when the finds were shared out, and has asked for it since 1924. Berlin says that the division was legal.',
        cites: [['tyldesley']] },
      { kind: 'scholarship', tradition: 'Henri Stierlin', title: 'Is it a fake?',
        text: 'Stierlin claimed that Borchardt had it made to test ancient pigments. Scans in 2006 and tests on the paint have convinced most experts that it is genuine.',
        cites: [['stierlin'], ['tyldesley']] },
    ],
  },

  'kadesh-treaty': {
    claims: {
      summary: [['beckman', 'Treaty between Hattusili III and Ramesses II']],
      dateNote: [['beckman'], ['breastedRecords', 'vol. 3, Treaty with the Hittites']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The treaty', title: 'Brothers for ever',
        text: 'Each king promises never to attack the other. Runaways sent home are to keep their houses, their wives, their eyes and their ears.',
        cites: [['beckman']] },
      { kind: 'polemic', tradition: 'The two versions', title: 'Who asked for peace?',
        text: 'In Egypt’s copy the Hittite envoys come to beg for peace. In the Hittites’ own copy it is Ramesses who offers it.',
        cites: [['anet', 'Treaty between the Hittites and Egypt']] },
      { kind: 'polemic', tradition: 'The poem of Kadesh', title: '“I defeated them all alone”',
        text: 'On his temple walls Ramesses had said that he won the battle single-handed. The Hittites claimed the victory too, and kept the city.',
        cites: [['lichtheim', 'vol. 2, The Kadesh Battle Inscriptions'], ['anet']] },
    ],
  },

  'book-dead': {
    claims: {
      summary: [['faulknerBD', 'Spell 125']],
      dateNote: [['faulknerBD'], ['hornung']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The dead speak', title: '“I am pure”',
        text: 'The dead person denies forty-two sins before forty-two judges: I have not killed, I have not stolen, I have not caused tears.',
        cites: [['faulknerBD', 'Spell 125']] },
      { kind: 'scholarship', tradition: 'Erik Hornung', title: 'Not the only guide',
        text: 'Hornung sets it among many books of the beyond. Kings had others of their own, showing the sun’s journey through the hours of the night.',
        cites: [['hornung']] },
      { kind: 'polemic', tradition: 'Greek report', title: 'Judged by the living',
        text: 'Diodorus says that forty-two judges heard charges against the dead beside a lake before burial, and that the Greeks took their underworld from this.',
        cites: [['diodorus', '1.92–96']] },
    ],
  },

  merneptah: {
    claims: {
      summary: [['lichtheim', 'vol. 2, The Poetical Stela of Merneptah']],
      dateNote: [['lichtheim', 'vol. 2, The Poetical Stela of Merneptah'], ['hasel']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Michael Hasel', title: 'A people, not a place',
        text: 'The sign after the name marks a people without a fixed city. “Seed” most likely means its grain, so these were settled farmers.',
        cites: [['hasel']] },
      { kind: 'scholarship', tradition: 'Ingrid Hjelm & Thomas Thompson', title: 'Not yet the Israel of the Bible',
        text: 'They warn against reading the Bible into one word in a victory poem. A few others would read the name as Jezreel, which most Egyptologists reject.',
        cites: [['hjelmThompson']] },
      { kind: 'polemic', tradition: 'The Bible', title: 'No such defeat',
        text: 'The Bible never mentions a war with Merneptah. Many who hold to an exodus see him as the pharaoh after it, since Israel is already in Canaan.',
        cites: [['kitchenOT']] },
    ],
  },

  'sea-peoples': {
    claims: {
      summary: [['breastedRecords', 'vol. 4, Medinet Habu'], ['cline']],
      dateNote: [['cline']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Ramesses III', title: 'No land could stand before them',
        text: '“The foreign countries made a conspiracy in their islands.” The king sets a wall of ships at the river mouths and drags the enemy ashore.',
        cites: [['breastedRecords', 'vol. 4, Medinet Habu']] },
      { kind: 'scholarship', tradition: 'Eric Cline', title: 'Victims as well as raiders',
        text: 'Cline thinks that they were made to carry too much blame. Drought, earthquakes, revolt and broken trade together brought down a connected world.',
        cites: [['cline']] },
      { kind: 'scholarship', tradition: 'Robert Drews', title: 'There was no great migration',
        text: 'Drews argues that raiders with new weapons, and not whole peoples on the move, burned the cities.',
        cites: [['drews']] },
      { kind: 'scholarship', tradition: 'Assaf Yasur-Landau', title: 'Settlers from the Aegean',
        text: 'Yasur-Landau follows pots, looms and hearths and finds real families moving from the Greek world to the coast of Canaan, the Bible’s Philistines.',
        cites: [['yasurLandau']] },
    ],
  },

  'tomb-robbers': {
    claims: {
      summary: [['peet']],
      dateNote: [['peet'], ['breastedRecords', 'vol. 4, Ramesses IX']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The confession of Amenpanufer', title: 'We found the noble mummy',
        text: 'The stonemason says that he bribed an official with his share and went back to his friends, who made it up to him. The robbing went on.',
        cites: [['peet']] },
      { kind: 'polemic', tradition: 'The mayor of the west bank', title: 'All is well',
        text: 'When a rival reported ten royal tombs broken into, an inspection found only one. The accused mayor let the workmen parade in triumph past the other man’s door.',
        cites: [['peet']] },
      { kind: 'scholarship', tradition: 'Nicholas Reeves & Richard Wilkinson', title: 'The state joined in',
        text: 'They show that priests later moved the royal mummies to safety and took the remaining gold, which paid a poor government’s bills.',
        cites: [['reevesWilkinson']] },
    ],
  },

  shoshenq: {
    claims: {
      summary: [['kjv', '1 Kings 14:25–26'], ['breastedRecords', 'vol. 4, Shoshenq I']],
      dateNote: [['finkelsteinShoshenq']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Books of Kings & Chronicles', title: 'He took away all',
        text: 'Shishak carries off the treasures of the Temple and the shields of gold. Chronicles calls it a punishment for forsaking the law.',
        cites: [['kjv', '1 Kings 14:25–26; 2 Chronicles 12:1–12']] },
      { kind: 'polemic', tradition: 'Shoshenq’s own list', title: 'Where is Jerusalem?',
        text: 'The wall at Karnak names towns in the north and the Negev, but not Jerusalem. Kenneth Kitchen thinks that the name is lost or that Rehoboam paid him off.',
        cites: [['kitchenOT'], ['breastedRecords', 'vol. 4, Shoshenq I']] },
      { kind: 'scholarship', tradition: 'Israel Finkelstein', title: 'Not after Jerusalem at all',
        text: 'Finkelstein thinks that the target was an early kingdom in the hills to the north, and that Jerusalem was then too small to matter.',
        cites: [['finkelsteinShoshenq']] },
      { kind: 'scholarship', tradition: 'David Rohl', title: 'The wrong pharaoh?',
        text: 'Rohl claimed that Shishak was Ramesses II, which would move Egyptian dates by three centuries. Specialists have rejected it.',
        cites: [['rohl']] },
    ],
  },

  piye: {
    claims: {
      summary: [['lichtheim', 'vol. 3, The Victory Stela of King Piye']],
      dateNote: [['lichtheim', 'vol. 3, The Victory Stela of King Piye'], ['morkot']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Piye’s stela', title: '“More painful than any crime”',
        text: 'Piye swears that it grieves him more that the horses were starved than any other wrong the prince had done. He refuses to receive rulers who eat fish.',
        cites: [['lichtheim', 'vol. 3, The Victory Stela of King Piye']] },
      { kind: 'polemic', tradition: 'Assyria', title: 'A rival to be crushed',
        text: 'For the Assyrians the Kushite kings were rebels. Ashurbanipal says that Taharqa was struck down by the terror of his god and ran.',
        cites: [['luckenbill', 'vol. 2, Annals of Ashurbanipal']] },
      { kind: 'scholarship', tradition: 'Robert Morkot', title: 'Seen through old prejudice',
        text: 'Early Egyptologists treated the Kushites as half-savage imitators. Morkot presents them as rulers with their own long tradition who made Egypt strong again.',
        cites: [['morkot']] },
    ],
  },

  'thebes-sacked': {
    claims: {
      summary: [['luckenbill', 'vol. 2, Annals of Ashurbanipal']],
      dateNote: [['luckenbill', 'vol. 2, Annals of Ashurbanipal'], ['kjv', 'Nahum 3:8–10']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Ashurbanipal', title: '“A full hand I brought home”',
        text: 'The king lists silver, gold, fine horses, men and women, and two tall pillars of shining bronze taken from the temple gate.',
        cites: [['luckenbill', 'vol. 2, Annals of Ashurbanipal']] },
      { kind: 'polemic', tradition: 'The prophet Nahum', title: 'You will be next',
        text: 'Nahum throws the fate of Thebes, which he calls No, in Assyria’s face: “Art thou better than populous No?” Nineveh fell within about fifty years.',
        cites: [['kjv', 'Nahum 3:7–10']] },
      { kind: 'polemic', tradition: 'The Kushite view', title: 'God had promised it to us',
        text: 'Tantamani tells how a dream of two snakes sent him north to win both crowns. His stela leaves out what the Assyrians did next.',
        cites: [['lichtheim', 'vol. 3'], ['morkot']] },
    ],
  },

  necho: {
    claims: {
      summary: [['herodotus', '2.158; 4.42']],
      dateNote: [['herodotus', '4.42']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Herodotus', title: 'They sowed and reaped on the way',
        text: 'Each autumn the sailors land, sow grain, wait for the harvest and sail on.',
        cites: [['herodotus', '4.42']] },
      { kind: 'scholarship', tradition: 'Alan Lloyd', title: 'It never happened',
        text: 'Lloyd argues that no pharaoh would have had such an aim, and that the detail of the sun could have been worked out by Greeks from their idea of the world.',
        cites: [['lloydNecho']] },
      { kind: 'polemic', tradition: 'Strabo', title: 'Nobody has done it',
        text: 'The geographer Strabo went through the claims of voyages round Africa and did not believe that anyone had finished one.',
        cites: [['strabo', '2.3.4–5']] },
      { kind: 'polemic', tradition: 'The Bible', title: 'The king who killed Josiah',
        text: 'In Judah, Necho was remembered as the pharaoh who killed King Josiah and made the land pay tribute.',
        cites: [['kjv', '2 Kings 23:29–35']] },
    ],
  },

  cambyses: {
    claims: {
      summary: [['herodotus', '3.1–38']],
      dateNote: [['herodotus', '3.1–38'], ['kuhrt']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Pierre Briant', title: 'A proper pharaoh',
        text: 'An Apis bull that Herodotus says he stabbed was in fact buried in his name with full honours. Briant thinks that priests whose income he had cut blackened his memory.',
        cites: [['briant']] },
      { kind: 'polemic', tradition: 'Herodotus', title: '“Completely mad”',
        text: 'He beats priests, opens tombs, laughs at the gods and kills his brother and sister.',
        cites: [['herodotus', '3.27–38']] },
      { kind: 'legend', tradition: 'The lost army', title: 'Swallowed by the sand',
        text: 'Fifty thousand men are sent to destroy an oracle at Siwa, and a south wind buries them. People have looked for them ever since.',
        cites: [['herodotus', '3.26']] },
      { kind: 'polemic', tradition: 'Egyptian descent', title: 'One of our own',
        text: 'Egyptians told Herodotus that Cambyses was the son of a pharaoh’s daughter. He did not believe them, since it made their conqueror an heir.',
        cites: [['herodotus', '3.2']] },
    ],
  },

  'herodotus-egypt': {
    claims: {
      summary: [['herodotus', 'Book 2']],
      dateNote: [['armayor'], ['lloydHerod']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Alan Lloyd', title: 'He went and looked',
        text: 'Lloyd’s great commentary finds much that is right among the errors, and thinks that he heard it from lesser priests and guides.',
        cites: [['lloydHerod']] },
      { kind: 'scholarship', tradition: 'O. Kimball Armayor', title: 'Did he ever go?',
        text: 'Armayor argued that his Black Sea and Egyptian reports are so full of mistakes that he may have built them from other men’s books.',
        cites: [['armayor']] },
      { kind: 'polemic', tradition: 'Plutarch', title: 'A lover of barbarians',
        text: 'Plutarch was angry that Herodotus traced Greek gods to Egypt and gave foreigners such credit. He wrote a whole essay on his malice.',
        cites: [['plutarchMalice']] },
    ],
  },

  pharos: {
    claims: {
      summary: [['strabo', '17.1.6'], ['empereur']],
      dateNote: [['empereur']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Jean-Yves Empereur', title: 'Stones under the sea',
        text: 'Divers led by Empereur have mapped thousands of blocks, columns and statues off the fort of Qaitbay, some of which probably fell from the tower.',
        cites: [['empereur']] },
      { kind: 'legend', tradition: 'Lucian', title: 'The builder’s trick',
        text: 'Sostratus carves his own name in the stone and covers it with plaster bearing the king’s. In time the plaster falls away.',
        cites: [['lucianHistory', '62']] },
      { kind: 'legend', tradition: 'Arab travellers', title: 'The mirror that burned ships',
        text: 'Medieval writers told of a great mirror at the top that showed ships far out at sea or set them on fire, and said that a Christian agent tricked the caliph into breaking it.',
        cites: [['elDaly']] },
    ],
  },

  fayum: {
    claims: {
      summary: [['walkerFayum']],
      dateNote: [['walkerFayum']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Susan Walker', title: 'Romans, Greeks and Egyptians at once',
        text: 'The sitters have Greek names, Roman hair and Egyptian burials. The portraits come from well-off families who belonged to all three worlds.',
        cites: [['walkerFayum']] },
      { kind: 'scholarship', tradition: 'Painted from life?', title: 'A picture for the wall, or for the coffin',
        text: 'Some think that the panels hung in the house before their owner died. Scans of mummies often show a person of about the painted age, which suggests that many were made near death.',
        cites: [['walkerFayum']] },
      { kind: 'scholarship', tradition: 'Christina Riggs', title: 'More than a pretty face',
        text: 'Riggs complains that collectors tore the portraits from their wrappings and treated them as early Western art. She puts them back among Egyptian ways of making the dead divine.',
        cites: [['riggs']] },
    ],
  },

  'last-hieroglyph': {
    claims: {
      summary: [['parkinsonCodes']],
      dateNote: [['parkinsonCodes'], ['dijkstra']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Nesmeterakhem', title: 'For all time and eternity',
        text: 'The carver was a priest and the son of a priest. He made it for the god Mandulis, “for all time and eternity”.',
        cites: [['parkinsonCodes']] },
      { kind: 'scholarship', tradition: 'Jitse Dijkstra', title: 'It faded slowly',
        text: 'Procopius says that Justinian closed the temple in the 530s. Dijkstra argues that the old cult had already shrunk to one priestly family and died of neglect.',
        cites: [['dijkstra'], ['procopiusWars', '1.19']] },
      { kind: 'scholarship', tradition: 'David Frankfurter', title: 'Old gods in new clothes',
        text: 'Frankfurter finds that the old religion lived on in village shrines, charms and oracles, some of them now under saints’ names.',
        cites: [['frankfurter']] },
    ],
  },

  hypatia: {
    claims: {
      summary: [['socrates', '7.15']],
      dateNote: [['socrates', '7.15']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Socrates Scholasticus', title: 'A victim of jealousy',
        text: 'He writes that she fell to political envy, and that the murder brought no small disgrace on Bishop Cyril and on the church of Alexandria.',
        cites: [['socrates', '7.15']] },
      { kind: 'polemic', tradition: 'John of Nikiu', title: 'A witch who deserved it',
        text: 'The Egyptian bishop John says that she beguiled many people through satanic wiles. In his telling the crowd does right, and Cyril is hailed as a new Theophilus.',
        cites: [['johnNikiu', 'Ch. 84']] },
      { kind: 'polemic', tradition: 'Damascius', title: 'The bishop’s envy',
        text: 'The pagan philosopher Damascius says that Cyril saw the crowd of horses and slaves at her door, was eaten up with envy, and planned the killing.',
        cites: [['damascius']] },
      { kind: 'scholarship', tradition: 'Maria Dzielska', title: 'Not the end of Greek learning',
        text: 'Since the 18th century she has been made a martyr of reason. Dzielska and Edward Watts answer that she died in a power struggle, and that the schools went on for two centuries.',
        cites: [['dzielska'], ['wattsHypatia']] },
    ],
  },

  'arab-egypt': {
    claims: {
      summary: [['johnNikiu', 'Chs. 111–121'], ['butlerEgypt']],
      dateNote: [['johnNikiu'], ['butlerEgypt']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Hugh Kennedy', title: 'Taken by a small army',
        text: 'Kennedy stresses how few the Arabs were, and how the quarrels of court and Church in Constantinople helped them.',
        cites: [['kennedyConquests']] },
      { kind: 'tradition', tradition: 'The Coptic Church', title: 'The patriarch comes home',
        text: 'The Coptic patriarch Benjamin had been hiding from the emperor’s men for years. Amr gave him safe conduct, and Copts remembered it as a rescue from persecution.',
        cites: [['butlerEgypt'], ['kennedyConquests']] },
      { kind: 'polemic', tradition: 'John of Nikiu', title: 'A yoke heavier than Pharaoh’s',
        text: 'The nearest witness is far less glad. He tells of killing and crushing taxes, though he admits that Amr took nothing from the churches.',
        cites: [['johnNikiu', 'Chs. 118–121']] },
      { kind: 'legend', tradition: 'The burning of the Library', title: 'Six months of hot baths',
        text: 'A tale of about 1200 has the caliph Umar say that books which agree with the Qur’an are not needed and those which disagree are harmful. Alfred Butler showed that it cannot be true as told.',
        cites: [['butlerEgypt']] },
      { kind: 'scholarship', tradition: 'Petra Sijpesteijn', title: 'Little changed at first',
        text: 'Papyri show that the same local officials went on collecting taxes in Greek and Coptic. Arabic and Islam spread slowly.',
        cites: [['sijpesteijn']] },
    ],
  },

  cairo: {
    claims: {
      summary: [['halm'], ['behrens']],
      dateNote: [['behrens'], ['halm']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Heinz Halm', title: 'A city for an imam',
        text: 'Cairo was a walled palace for a caliph whom Ismaili Muslims held to be the true guide of all Islam. Al-Azhar taught their law.',
        cites: [['halm']] },
      { kind: 'polemic', tradition: 'The caliph of Baghdad', title: 'A false family tree',
        text: 'In 1011 scholars in Baghdad, both Sunni and Shia, signed a statement that the Fatimids did not descend from the Prophet’s daughter at all.',
        cites: [['halm']] },
      { kind: 'legend', tradition: 'A Cairo legend', title: 'The raven and the bells',
        text: 'Astrologers were waiting to ring for the lucky moment to start digging. A raven landed on the rope, and work began while Mars, al-Qahir, was rising.',
        cites: [['behrens']] },
    ],
  },

  saladin: {
    claims: {
      summary: [['bahaDin'], ['ibnAthir']],
      dateNote: [['bahaDin']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Baha al-Din', title: 'A just and generous king',
        text: 'His judge and friend says that Saladin died with forty-seven silver coins and one gold piece in his treasury, having given the rest away.',
        cites: [['bahaDin']] },
      { kind: 'polemic', tradition: 'Ibn al-Athir', title: 'He let them go',
        text: 'The historian, loyal to a rival house, blames Saladin for letting the Franks he defeated gather at Tyre, where they held out.',
        cites: [['ibnAthir']] },
      { kind: 'polemic', tradition: 'Shia memory', title: 'The man who ended the Fatimids',
        text: 'Among Egyptian Shia he was called Kharab al-Din, destroyer of religion, in a play on his name.',
        cites: [['halm'], ['ehrenkreutz']] },
      { kind: 'tradition', tradition: 'Christian Europe', title: 'An honoured enemy',
        text: 'Dante puts him among the noble pagans, “by himself apart”. Later tales had him knighted.',
        cites: [['danteInf', 'Canto 4']] },
      { kind: 'scholarship', tradition: 'Andrew Ehrenkreutz', title: 'A ruthless climber',
        text: 'Ehrenkreutz points out that he spent far longer fighting other Muslims than fighting Crusaders. Lyons and Jackson weigh both sides of the man.',
        cites: [['ehrenkreutz'], ['lyonsJackson']] },
    ],
  },

  'ain-jalut': {
    claims: {
      summary: [['amitai']],
      dateNote: [['amitai']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Reuven Amitai', title: 'A victory for confidence',
        text: 'Amitai notes that Hulegu had taken most of his army away, so the forces may have been about equal. The war went on for sixty years more.',
        cites: [['amitai']] },
      { kind: 'polemic', tradition: 'Rashid al-Din', title: 'Kitbuqa’s defiance',
        text: 'The Mongols’ own historian has the captured general mock the sultan: since he was born he has been his king’s servant, and not, like you, a murderer of his master.',
        cites: [['amitai']] },
      { kind: 'polemic', tradition: 'Friends of Baybars', title: 'Who won the day?',
        text: 'Weeks later Qutuz was murdered and Baybars took his throne. Writers close to Baybars gave him a larger share of the victory.',
        cites: [['amitai']] },
    ],
  },

  musa: {
    claims: {
      summary: [['levtzion', 'Al-Umari']],
      dateNote: [['levtzion', 'Al-Umari']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Al-Umari', title: 'Gold lost its price',
        text: 'People in Cairo told al-Umari that the gold coin had been worth 25 silver ones before the king came, and never more than 22 since.',
        cites: [['levtzion', 'Al-Umari']] },
      { kind: 'scholarship', tradition: 'Warren Schultz', title: 'Within the usual range',
        text: 'Schultz compared the prices recorded in Cairo and found that such swings were normal. The visit was dazzling, but it did not wreck the market.',
        cites: [['schultz']] },
      { kind: 'polemic', tradition: 'Mali’s griots', title: 'He gave away our wealth',
        text: 'The singers who keep Mali’s memory praise the founder Sunjata far more. Some blame Musa for wasting the kingdom’s gold and leaving the old ways.',
        cites: [['gomez']] },
      { kind: 'legend', tradition: 'The king before him', title: 'Two thousand ships',
        text: 'Musa told his hosts that his predecessor had sailed west to find the edge of the ocean and never came back. Some historians suspect that he was covering up how he came to the throne.',
        cites: [['levtzion', 'Al-Umari'], ['gomez']] },
    ],
  },

  'ottoman-egypt': {
    claims: {
      summary: [['ibnIyas'], ['winterEg']],
      dateNote: [['ibnIyas']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Ibn Iyas', title: 'The city weeps',
        text: 'The chronicler describes looting and killing in Cairo, and the last sultan Tuman Bay hanged at the Zuwayla gate as the people cried out.',
        cites: [['ibnIyas']] },
      { kind: 'polemic', tradition: 'The Ottoman case', title: 'Guardian of the holy cities',
        text: 'Selim’s lawyers said that the Mamluks had helped heretics in Persia. After the conquest he took the title Servant of the Two Holy Sanctuaries.',
        cites: [['winterEg']] },
      { kind: 'legend', tradition: 'A later claim', title: 'The caliphate handed over',
        text: 'It was said that the last caliph in Cairo solemnly gave his office to Selim. No writer of the time mentions it, and the story first appears in the 18th century.',
        cites: [['winterEg']] },
      { kind: 'scholarship', tradition: 'Michael Winter', title: 'Not a dark age',
        text: 'Winter and others question the old view that Egypt slept for three hundred years. Cairo stayed rich, and the Mamluks were soon running it again.',
        cites: [['winterEg']] },
    ],
  },

  'napoleon-egypt': {
    claims: {
      summary: [['coleNap'], ['parkinsonCodes']],
      dateNote: [['coleNap']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Juan Cole', title: 'Liberty at the point of a gun',
        text: 'Cole follows the soldiers’ letters and Arabic accounts and finds a brutal occupation that spoke of freedom.',
        cites: [['coleNap']] },
      { kind: 'polemic', tradition: 'Al-Jabarti', title: 'Every sentence is a lie',
        text: 'The Cairo scholar takes Napoleon’s proclamation apart line by line, even its grammar. Yet he admired the French library and their experiments.',
        cites: [['jabarti']] },
      { kind: 'polemic', tradition: 'Napoleon’s proclamation', title: 'I respect the Prophet',
        text: 'He told the Egyptians that he had come to punish the Mamluks and that the French were true friends of Islam.',
        cites: [['jabarti'], ['coleNap']] },
      { kind: 'scholarship', tradition: 'Edward Said', title: 'Knowledge as power',
        text: 'For Said the great Description of Egypt is the model of how Europe came to own the East by describing it.',
        cites: [['said']] },
    ],
  },

  champollion: {
    claims: {
      summary: [['champollionLettre'], ['parkinsonCodes']],
      dateNote: [['champollionLettre'], ['robinsonChamp']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Andrew Robinson', title: '“I’ve done it!”',
        text: 'His nephew tells that Champollion ran to his brother, cried out and fainted. Robinson credits him with seeing that sound signs and picture signs work together.',
        cites: [['robinsonChamp']] },
      { kind: 'polemic', tradition: 'Thomas Young’s friends', title: 'The key was already cut',
        text: 'The English scientist had read the name Ptolemy and several signs by 1819. He felt that Champollion had not admitted his debt.',
        cites: [['robinsonChamp'], ['parkinsonCodes']] },
      { kind: 'scholarship', tradition: 'Okasha El-Daly', title: 'Arab scholars came first',
        text: 'El-Daly shows that medieval Arabic writers studied the script, and that one, Ibn Wahshiyya, got several signs right centuries earlier.',
        cites: [['elDaly']] },
    ],
  },

  suez: {
    claims: {
      summary: [['karabell']],
      dateNote: [['karabell']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Zachary Karabell', title: 'A dream of joining worlds',
        text: 'Karabell tells of a French promoter and Egyptian rulers who hoped that the canal would make their country great.',
        cites: [['karabell']] },
      { kind: 'polemic', tradition: 'Gamal Abdel Nasser', title: 'Dug with our skulls',
        text: 'Announcing that he had taken the canal in 1956, Nasser said that 120,000 Egyptians had died digging it. Company records gave a far smaller number.',
        cites: [['nasser'], ['karabell']] },
      { kind: 'polemic', tradition: 'Lord Palmerston', title: 'A bubble scheme',
        text: 'The British prime minister fought the plan for years as a fraud on small investors and a French threat to India. In 1875 Britain bought Egypt’s shares.',
        cites: [['karabell']] },
    ],
  },

  'tut-found': {
    claims: {
      summary: [['carter']],
      dateNote: [['carter']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Howard Carter', title: 'Wonderful things',
        text: '“At first I could see nothing … presently, as my eyes grew accustomed to the light, details of the room within emerged slowly from the mist.”',
        cites: [['carter']] },
      { kind: 'legend', tradition: 'The newspapers', title: 'The mummy’s curse',
        text: 'Lord Carnarvon died of an infected bite within months. A study of 44 Westerners who were in Egypt at the time found that those exposed to the “curse” lived about as long as the others.',
        cites: [['nelsonMummy']] },
      { kind: 'polemic', tradition: 'Egyptian nationalists', title: 'Whose king is he?',
        text: 'The press deal with the London Times shut out Egypt’s own papers. The new government locked Carter out in 1924 and kept the treasure in Cairo.',
        cites: [['riggsTut']] },
      { kind: 'scholarship', tradition: 'Christina Riggs', title: 'The people left out of the picture',
        text: 'Riggs brings back the Egyptian foremen and children who did most of the work and are rarely named.',
        cites: [['riggsTut']] },
    ],
  },
};
