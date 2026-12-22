// Accounts and sources for the Mesopotamia & Persia lane. The format and the writing rules are at the
// top of ../narratives.js.

export const MESOPOTAMIA_NARRATIVES = {
  eridu: {
    claims: {
      summary: [['etcsl', 'The Sumerian King List'], ['crawfordEridu']],
      dateNote: [['crawfordEridu'], ['etcsl', 'The Sumerian King List']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Sumerian King List', title: 'Kings who ruled for ages',
        text: 'At Eridu Alulim rules for 28,800 years. Five cities hold the kingship in turn before the Flood sweeps over the land.',
        cites: [['etcsl', 'The Sumerian King List']] },
      { kind: 'myth', tradition: 'Sumerian myth', title: 'Enki and the stolen arts',
        text: 'The water god Enki keeps the powers of civilised life at Eridu. Inanna gets him drunk and carries them off to Uruk by boat.',
        cites: [['etcsl', 'Inana and Enki']] },
      { kind: 'tradition', tradition: 'Babylonian tradition', title: 'Babylon was first',
        text: 'A later Babylonian text on creation also says that Eridu was made when all the lands were sea, but it goes on to place Babylon and Marduk’s temple beside it.',
        cites: [['anet'], ['georgeBabel']] },
      { kind: 'scholarship', tradition: 'Mario Liverani', title: 'Uruk has a better claim',
        text: 'Archaeologists usually give the name of first true city to Uruk, about 3500 BC. Early Eridu was a shrine with a village.',
        cites: [['liverani'], ['crawfordEridu']] },
    ],
  },

  'ur-tombs': {
    claims: {
      summary: [['woolley'], ['baadsgaard']],
      dateNote: [['woolley']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Leonard Woolley', title: 'A quiet sleep',
        text: 'Woolley pictured the court walking down into the pit in their best clothes, drinking from small cups and lying down in rows to die with their lord.',
        cites: [['woolley']] },
      { kind: 'scholarship', tradition: 'Aubrey Baadsgaard & others', title: 'Struck down',
        text: 'Scans of two skulls showed holes made by a pointed weapon while the people were alive. Some bodies had been heated and treated to keep them for the ceremony.',
        cites: [['baadsgaard']] },
      { kind: 'scholarship', tradition: 'Were they kings?', title: 'Priests or rulers',
        text: 'Some of the names on seals are given as king or queen, but few match the later lists of rulers. Some scholars have thought of a cult of the moon god instead.',
        cites: [['crawfordEridu'], ['vanMieroopNE']] },
    ],
  },

  vultures: {
    claims: {
      summary: [['cooper', 'La 3.1'], ['winter']],
      dateNote: [['cooper', 'La 3.1']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Eannatum of Lagash', title: 'The god’s own field',
        text: 'The text says that the field belonged to the god Ningirsu, who fathered Eannatum for this war. The beaten king of Umma swears oaths by one great god after another.',
        cites: [['cooper', 'La 3.1']] },
      { kind: 'polemic', tradition: 'Umma', title: 'The other side',
        text: 'Umma’s case survives in scraps. About a century later its king Lugalzagesi burned the shrines of Lagash, whose scribe recorded the crime and called for punishment.',
        cites: [['cooper']] },
      { kind: 'scholarship', tradition: 'Irene Winter', title: 'Gods in front, men behind',
        text: 'Winter shows how one face of the stone gives the victory to a god with a net and the other to the king with his army.',
        cites: [['winter']] },
    ],
  },

  enheduanna: {
    claims: {
      summary: [['helle'], ['hallo']],
      dateNote: [['helle'], ['blackLit']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'William Hallo', title: 'A real author',
        text: 'Hallo and others hold that a disc with her portrait, seals of her servants and poems that speak in her voice belong together.',
        cites: [['hallo']] },
      { kind: 'polemic', tradition: 'Lugal-Ane, in the poem', title: 'Driven out of the temple',
        text: 'The Exaltation says that a rebel named Lugal-Ane threw her out of the shrine at Ur, and begs Inanna to act where the moon god has kept silent.',
        cites: [['helle', 'The Exaltation of Inana']] },
      { kind: 'scholarship', tradition: 'Jeremy Black & others', title: 'Written by later hands?',
        text: 'All our copies are five centuries younger or more, and their language shows no trace of her time. Some scholars think that later scribes wrote in the voice of a famous woman.',
        cites: [['blackLit']] },
    ],
  },

  'naram-sin': {
    claims: {
      summary: [['fosterAgade']],
      dateNote: [['fosterAgade']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Naram-Sin', title: 'His city asked for it',
        text: 'An inscription says that after he won nine battles in one year the people of Agade begged the gods to make him the god of their city.',
        cites: [['fosterAgade']] },
      { kind: 'legend', tradition: 'The Curse of Agade', title: 'He attacked the temple',
        text: 'When Enlil will give him no good sign, he tears down the great temple at Nippur. The gods curse his city, and the Gutians come down from the mountains like locusts.',
        cites: [['cooperCurse']] },
      { kind: 'scholarship', tradition: 'Benjamin Foster', title: 'The poem is unfair',
        text: 'Inscriptions show that Naram-Sin repaired that temple, and the empire lasted through his son’s reign.',
        cites: [['fosterAgade']] },
      { kind: 'scholarship', tradition: 'Harvey Weiss', title: 'A great drought',
        text: 'Weiss linked the end of the empire to a sudden dry spell about 2200 BC. Others doubt that one cause fits every region.',
        cites: [['weissAkkad']] },
    ],
  },

  gudea: {
    claims: {
      summary: [['edzard', 'Cylinders A and B'], ['etcsl', 'The building of Ningirsu’s temple']],
      dateNote: [['edzard']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Gudea', title: 'A man as high as the sky',
        text: 'In his dream a giant with wings tells him to build. A goddess explains it, and Gudea moulds the first brick himself.',
        cites: [['edzard', 'Cylinder A']] },
      { kind: 'scholarship', tradition: 'Marc Van De Mieroop', title: 'Between two empires',
        text: 'Gudea ruled when Akkad had fallen, and scholars disagree about whether he came before Ur-Nammu or was his neighbour and rival.',
        cites: [['vanMieroopNE']] },
      { kind: 'scholarship', tradition: 'The meaning of the statues', title: 'The king who never stops praying',
        text: 'The statues were set in temples, given names and offerings, and could speak to the god for him. Several lost their heads in antiquity.',
        cites: [['edzard'], ['bahrani']] },
    ],
  },

  'ur-nammu': {
    claims: {
      summary: [['roth', 'Laws of Ur-Namma'], ['vanMieroopNE']],
      dateNote: [['roth', 'Laws of Ur-Namma']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The prologue', title: 'I did not hand over the orphan to the rich',
        text: 'The king says that he fixed honest weights, and did not give the widow to the mighty or the man of one shekel to the man of one mina.',
        cites: [['roth', 'Laws of Ur-Namma']] },
      { kind: 'scholarship', tradition: 'Whose laws?', title: 'Father or son',
        text: 'Part of the text may point to Ur-Nammu’s son Shulgi, and some scholars think that he put out the laws. Older reforms by Urukagina of Lagash survive, but not as a code.',
        cites: [['roth'], ['vanMieroopNE']] },
      { kind: 'legend', tradition: 'The Death of Ur-Namma', title: 'Why did a good king die?',
        text: 'A Sumerian poem has him killed in battle, abandoned like a broken pot. He brings gifts to the gods of the dead and weeps for his unfinished walls.',
        cites: [['etcsl', 'The death of Ur-Namma']] },
    ],
  },

  'ur-falls': {
    claims: {
      summary: [['michalowski']],
      dateNote: [['michalowski'], ['vanMieroopNE']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Lament', title: 'The gods decreed it',
        text: 'Nobody is to blame. Kingship was given to Ur, but not for ever: “Who has ever seen a reign of kingship that would take precedence for ever?”',
        cites: [['michalowski']] },
      { kind: 'polemic', tradition: 'Ishbi-Erra of Isin', title: 'The general who broke away',
        text: 'In letters copied by schoolboys King Ibbi-Sin rages at his officer Ishbi-Erra, who bought grain with the king’s silver and kept a city for himself.',
        cites: [['michalowskiCorr']] },
      { kind: 'scholarship', tradition: 'Piotr Michalowski', title: 'A poem with a purpose',
        text: 'Michalowski shows that the lament suited the new kings of Isin, who could say that the gods had passed the crown to them.',
        cites: [['michalowski']] },
    ],
  },

  maths: {
    claims: {
      summary: [['neugebauer'], ['robsonPlimpton']],
      dateNote: [['robsonPlimpton']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Otto Neugebauer & Abraham Sachs', title: 'A theory of numbers',
        text: 'The two scholars who published the tablet in 1945 saw a list of whole-number triangles made by a general rule.',
        cites: [['neugebauer']] },
      { kind: 'scholarship', tradition: 'Eleanor Robson', title: 'A teacher’s worksheet',
        text: 'Robson argues from the words and layout that it was made with pairs of reciprocals, to set problems in school.',
        cites: [['robsonPlimpton']] },
      { kind: 'scholarship', tradition: 'Daniel Mansfield & Norman Wildberger', title: 'The first trigonometry',
        text: 'In 2017 they claimed that it is a table for working with triangles without angles. Many specialists were not convinced.',
        cites: [['mansfield']] },
    ],
  },

  mari: {
    claims: {
      summary: [['sasson'], ['vanMieroopHam']],
      dateNote: [['sasson']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Hammurabi', title: 'I spared the people',
        text: 'Hammurabi’s own year names say that he defeated Mari and later pulled down its walls. In his laws he calls himself merciful to its people.',
        cites: [['vanMieroopHam'], ['roth', 'Laws of Hammurabi, prologue']] },
      { kind: 'polemic', tradition: 'Zimri-Lim’s letters', title: 'He looked on me as a son',
        text: 'The letters show the two kings swapping troops and complaints. Prophets of Mari promised that Babylon would be caught in a net.',
        cites: [['sasson']] },
      { kind: 'scholarship', tradition: 'Marc Van De Mieroop', title: 'Why did he do it?',
        text: 'No text explains the break. Hammurabi’s men packed the archive in boxes and took away some of the best letters, before the fire.',
        cites: [['vanMieroopHam']] },
    ],
  },

  hittites: {
    claims: {
      summary: [['bryceHitt']],
      dateNote: [['bryceHitt'], ['gasche']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Edict of Telipinu', title: 'One proud line',
        text: 'A later Hittite king writes that Mursili destroyed Babylon and defeated the Hurrians. On his return his brother-in-law murdered him.',
        cites: [['bryceHitt']] },
      { kind: 'tradition', tradition: 'Babylonian tradition', title: 'Marduk went on a journey',
        text: 'In a text spoken by the god himself, Marduk says that he chose to visit the land of Hatti for twenty-four years, to open trade for Babylon.',
        cites: [['fosterMuses', 'The Marduk Prophecy']] },
      { kind: 'scholarship', tradition: 'Hermann Gasche & others', title: 'A century later?',
        text: 'From pottery and eclipses Gasche’s team put the fall in 1499 BC. Tree rings and other evidence have since led many back to the middle dates.',
        cites: [['gasche']] },
    ],
  },

  kudurru: {
    claims: {
      summary: [['slanski']],
      dateNote: [['slanski']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Kathryn Slanski', title: 'Not boundary stones at all',
        text: 'Slanski shows that they stood in temples, not in fields, and recorded lasting rights to land or income under the eyes of the gods.',
        cites: [['slanski']] },
      { kind: 'polemic', tradition: 'The curses', title: 'May he bite the dust of the street',
        text: 'Whoever throws the stone in water, buries it or sends a fool to break it is to be struck with leprosy and have no heir.',
        cites: [['slanski']] },
      { kind: 'legend', tradition: 'Elam', title: 'Carried off as plunder',
        text: 'About 1158 BC the king of Elam took many of them to Susa, with the laws of Hammurabi. French archaeologists found them there.',
        cites: [['slanski'], ['vanMieroopNE']] },
    ],
  },

  ashurnasirpal: {
    claims: {
      summary: [['grayson', 'Ashurnasirpal II'], ['anet', 'The Banquet of Ashurnasirpal II']],
      dateNote: [['anet', 'The Banquet of Ashurnasirpal II']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Banquet Stele', title: 'They went home happy',
        text: 'For ten days the king feeds, bathes and anoints guests from all his lands, and sends them home in peace and joy.',
        cites: [['anet', 'The Banquet of Ashurnasirpal II']] },
      { kind: 'polemic', tradition: 'The same king’s annals', title: 'A pillar of skins',
        text: 'He boasts that he flayed the leaders of a rebel city and covered a pillar with their skins. The words were carved on the walls of his god’s temple.',
        cites: [['grayson', 'Ashurnasirpal II']] },
      { kind: 'scholarship', tradition: 'Zainab Bahrani & others', title: 'Terror as a language',
        text: 'Such scenes were meant to be seen and to spread fear. Scholars warn that they tell us what the king wished people to believe.',
        cites: [['bahrani']] },
    ],
  },

  'black-obelisk': {
    claims: {
      summary: [['grayson', 'Shalmaneser III']],
      dateNote: [['grayson', 'Shalmaneser III'], ['mccarterJehu']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Shalmaneser III', title: '“Tribute of Jehu, son of Omri”',
        text: 'He lists silver, gold, golden bowls and a staff for the king’s hand. Jehu had in truth wiped out the family of Omri.',
        cites: [['grayson', 'Shalmaneser III'], ['kjv', '2 Kings 10:1–17']] },
      { kind: 'polemic', tradition: 'The Books of Kings', title: 'No word of it',
        text: 'The Bible tells of Jehu’s bloody rise at length, but says nothing about his bowing to Assyria. It speaks only of lands lost to Damascus.',
        cites: [['kjv', '2 Kings 9–10']] },
      { kind: 'scholarship', tradition: 'P. Kyle McCarter', title: 'The wrong king?',
        text: 'McCarter suggested that the name could stand for Jehu’s predecessor Joram, who really was of Omri’s family. Most have kept to Jehu.',
        cites: [['mccarterJehu']] },
      { kind: 'polemic', tradition: 'A second claim', title: 'Who killed the kings?',
        text: 'Kings says that Jehu slew the kings of Israel and Judah. A stone put up at Dan by an enemy king seems to claim the same deaths for himself.',
        cites: [['telDan'], ['kjv', '2 Kings 9:24–27']] },
    ],
  },

  lachish: {
    claims: {
      summary: [['anet', 'Sennacherib'], ['kjv', '2 Kings 18:13–19:37']],
      dateNote: [['anet', 'Sennacherib'], ['ussishkin']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Sennacherib', title: 'Shut up like a bird',
        text: 'He claims forty-six walled cities, 200,150 people and a heavy tribute. He never says that he took Jerusalem.',
        cites: [['anet', 'Sennacherib']] },
      { kind: 'tradition', tradition: 'The Bible', title: 'The angel of the Lord',
        text: 'Hezekiah pays, and then prays. In one night the angel strikes down 185,000 in the Assyrian camp.',
        cites: [['kjv', '2 Kings 18:14–16; 19:35']] },
      { kind: 'legend', tradition: 'Herodotus', title: 'Mice ate the bowstrings',
        text: 'In an Egyptian story field mice gnaw the Assyrians’ quivers, bows and shield straps in the night, and they flee unarmed.',
        cites: [['herodotus', '2.141']] },
      { kind: 'scholarship', tradition: 'Nazek Khalid Matty', title: 'Why he went home',
        text: 'Matty argues that Sennacherib did not need to storm the city once Hezekiah had submitted. Others think of disease, trouble in Babylon or an army from Egypt.',
        cites: [['matty']] },
    ],
  },

  ashurbanipal: {
    claims: {
      summary: [['finckel'], ['novotny']],
      dateNote: [['finckel']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Ashurbanipal', title: 'I have read tablets from before the Flood',
        text: 'The king says that he learned the hidden art of writing and could solve hard sums and read obscure Sumerian.',
        cites: [['novotny']] },
      { kind: 'polemic', tradition: 'Babylon', title: 'Our books were taken',
        text: 'Lists show that tablets poured in after he crushed Babylon in 648 BC. Some were copied by scholars in chains.',
        cites: [['finckel']] },
      { kind: 'legend', tradition: 'Greek legend', title: 'Sardanapalus',
        text: 'Greeks turned the last great Assyrian king into a painted idler who burned himself with his wives and treasure.',
        cites: [['diodorus', '2.23–27']] },
      { kind: 'scholarship', tradition: 'Was it a library?', title: 'Knowledge for power',
        text: 'Much of it was omens and rituals, there to protect the king. Scholars see a tool of government more than a love of literature.',
        cites: [['finckel']] },
    ],
  },

  carchemish: {
    claims: {
      summary: [['graysonChron', 'Chronicle 5']],
      dateNote: [['graysonChron', 'Chronicle 5'], ['kjv', 'Jeremiah 46:2']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Babylonian Chronicle', title: 'Not one man got home',
        text: 'The chronicle says that Nebuchadnezzar beat the Egyptians until none was left, and caught those who fled near Hamath.',
        cites: [['graysonChron', 'Chronicle 5']] },
      { kind: 'polemic', tradition: 'The prophet Jeremiah', title: 'The day of the Lord’s vengeance',
        text: 'Jeremiah mocks Egypt, rising like the Nile in flood and then in flight. He sees Babylon as God’s tool.',
        cites: [['kjv', 'Jeremiah 46:2–12']] },
      { kind: 'polemic', tradition: 'Berossus', title: 'A rebel governor punished',
        text: 'The Babylonian priest Berossus later told it as the crushing of a disloyal governor of Egypt, as if Egypt had belonged to Babylon already.',
        cites: [['josephusApion', '1.133–139']] },
    ],
  },

  behistun: {
    claims: {
      summary: [['kuhrt', 'The Bisitun Inscription']],
      dateNote: [['kuhrt', 'The Bisitun Inscription']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Darius', title: 'I am not a liar',
        text: 'He says that a priest named Gaumata had pretended to be Cyrus’ dead son Bardiya, and that with God’s help and six friends he killed him.',
        cites: [['kuhrt', 'The Bisitun Inscription']] },
      { kind: 'legend', tradition: 'Herodotus', title: 'The false king with no ears',
        text: 'A queen feels in the dark for the sleeping king’s ears and finds that they have been cut off. The seven plotters then let a horse’s neigh choose the king.',
        cites: [['herodotus', '3.61–88']] },
      { kind: 'scholarship', tradition: 'Pierre Briant & others', title: 'Was Darius the liar?',
        text: 'Many historians suspect that the murdered man was the real Bardiya and that Darius made up the impostor. Briant sets out the case and leaves it open.',
        cites: [['briant']] },
      { kind: 'legend', tradition: 'Ctesias', title: 'The work of Queen Semiramis',
        text: 'The Greek doctor Ctesias, who lived at the Persian court, took the carving for that of a legendary queen with a hundred guards.',
        cites: [['diodorus', '2.13'], ['ctesias']] },
    ],
  },

  'royal-road': {
    claims: {
      summary: [['herodotus', '5.52–54; 8.98']],
      dateNote: [['herodotus', '5.52–54; 8.98'], ['hallock']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Herodotus', title: 'Nothing mortal is faster',
        text: 'One rider for every day, with fresh horses waiting. The Greek words about snow and rain are now on the New York post office.',
        cites: [['herodotus', '8.98']] },
      { kind: 'scholarship', tradition: 'Pierre Briant', title: 'Not one road but many',
        text: 'Briant uses the tablets from Persepolis to show a whole web of roads. Travellers needed a sealed letter to draw their beer and flour.',
        cites: [['briant'], ['hallock']] },
      { kind: 'polemic', tradition: 'The Book of Esther', title: 'Orders of life and death',
        text: 'In the Bible the king’s posts gallop out first with the order to kill the Jews, and then with the one that lets them defend themselves.',
        cites: [['kjv', 'Esther 3:13; 8:10–14']] },
    ],
  },

  xerxes: {
    claims: {
      summary: [['herodotus', '7.1–21'], ['kuhrt']],
      dateNote: [['kuhrt'], ['briant']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Xerxes', title: 'My father’s choice',
        text: '“Darius my father made me the greatest after himself.” On another stone he says that he destroyed a place where false gods were worshipped.',
        cites: [['kuhrt']] },
      { kind: 'polemic', tradition: 'Herodotus', title: 'Whipping the sea',
        text: 'He has the Hellespont lashed and branded for breaking his bridge, yet weeps to think that in a hundred years all his men will be dead.',
        cites: [['herodotus', '7.35; 7.45–46']] },
      { kind: 'tradition', tradition: 'The Bible', title: 'The king who could not sleep',
        text: 'As Ahasuerus he is rich, rash and easily led, and is moved by Esther to save her people.',
        cites: [['kjv', 'Esther 1:1–12; 6:1; 7:1–10']] },
      { kind: 'scholarship', tradition: 'Pierre Briant', title: 'No madman and no decline',
        text: 'Briant argues that the picture of a weak and cruel king is Greek, and that his reign shows a well-run empire.',
        cites: [['briant']] },
    ],
  },

  'alexander-dies': {
    claims: {
      summary: [['arrian', '7.24–30'], ['plutarchLives', 'Alexander 73–77']],
      dateNote: [['arrian', '7.28'], ['bosworth']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Arrian', title: 'The army files past',
        text: 'Too weak to speak, he greets each soldier with his eyes. Arrian follows what he calls the royal diaries, with a fever growing worse day by day.',
        cites: [['arrian', '7.25–26']] },
      { kind: 'polemic', tradition: 'Alexander’s mother and others', title: 'He was poisoned',
        text: 'It was said that Antipater’s son had brought a poison so cold that only a mule’s hoof could hold it. Plutarch says that most writers thought this made up.',
        cites: [['plutarchLives', 'Alexander 77'], ['arrian', '7.27']] },
      { kind: 'scholarship', tradition: 'Leo Schep & others', title: 'If it was poison, which one?',
        text: 'They argue that wine made from white hellebore would fit twelve days of illness. Others think of typhoid, malaria or drink.',
        cites: [['schep']] },
      { kind: 'legend', tradition: 'The Alexander Romance', title: 'The son of a pharaoh',
        text: 'In a story told from Iceland to Java he is the child of the last Egyptian king, visits the sea bed and talks with trees that foretell his death.',
        cites: [['stoneman']] },
    ],
  },

  seleucus: {
    claims: {
      summary: [['strabo', '15.2.9'], ['appian', 'Syrian Wars 55']],
      dateNote: [['strabo', '15.2.9'], ['appian', 'Syrian Wars 55']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Paul Kosmin', title: 'Drawing the edge of a kingdom',
        text: 'Kosmin sees a deliberate bargain that fixed where the empire ended and left Seleucus free to fight in the west.',
        cites: [['kosmin']] },
      { kind: 'polemic', tradition: 'Justin', title: 'A robber who became king',
        text: 'Justin says that Chandragupta freed India from the Macedonians and then turned its freedom into slavery.',
        cites: [['justin', '15.4']] },
      { kind: 'tradition', tradition: 'Jain tradition', title: 'The king who gave it all up',
        text: 'Jains remember Chandragupta as a follower of their faith who left his throne and fasted to death in the south.',
        cites: [['thapar']] },
      { kind: 'scholarship', tradition: 'Thomas Trautmann', title: 'Were there five hundred?',
        text: 'Some thought the number impossibly high. Trautmann, who studied how Indian kings kept elephants, finds that it can be believed.',
        cites: [['trautmann']] },
    ],
  },

  parthians: {
    claims: {
      summary: [['debevoise'], ['colledge']],
      dateNote: [['debevoise']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Neilson Debevoise', title: 'Dated almost to the month',
        text: 'Clay tablets show the king recognised at Seleucia in the summer of 141 BC and at Uruk by the autumn.',
        cites: [['debevoise']] },
      { kind: 'polemic', tradition: 'Greek and Roman writers', title: 'Rough riders',
        text: 'Justin calls them Scythian exiles who live on horseback, and says that they had been the least known of peoples.',
        cites: [['justin', '41.1–3']] },
      { kind: 'tradition', tradition: 'Persian tradition', title: 'A blank in the story',
        text: 'The Book of Kings gives the Parthians only a few lines. Ferdowsi says that he had heard nothing but their names.',
        cites: [['ferdowsi']] },
      { kind: 'scholarship', tradition: 'Malcolm Colledge', title: 'Friends of the Greeks',
        text: 'Colledge shows that they kept Greek cities, coins and plays. Mithridates called himself “philhellene”.',
        cites: [['colledge']] },
    ],
  },

  carrhae: {
    claims: {
      summary: [['plutarchLives', 'Crassus 16–33']],
      dateNote: [['plutarchLives', 'Crassus 16–33']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Plutarch', title: 'A Greek play with a real head',
        text: 'Crassus’ head arrives at the Parthian court during a play by Euripides, and an actor picks it up and sings with it.',
        cites: [['plutarchLives', 'Crassus 33']] },
      { kind: 'legend', tradition: 'Cassius Dio', title: 'Molten gold',
        text: 'Dio passes on the tale that the Parthians poured melted gold into his mouth to mock his greed.',
        cites: [['dio', '40.27']] },
      { kind: 'scholarship', tradition: 'Gareth Sampson', title: 'Give the winner his due',
        text: 'Sampson argues that the defeat came less from Crassus’ folly than from the planning of the young general Surena, whom his own king soon killed.',
        cites: [['sampson']] },
      { kind: 'scholarship', tradition: 'Homer Dubs', title: 'A lost legion in China',
        text: 'Dubs suggested that captured Romans ended up in a village in Gansu. No Roman object has been found there, and most historians reject it.',
        cites: [['dubs']] },
    ],
  },

  sasanians: {
    claims: {
      summary: [['daryaee'], ['tabari', 'vol. 5']],
      dateNote: [['daryaee']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Touraj Daryaee', title: 'A new idea of Iran',
        text: 'Ardashir and his son called their realm Iranshahr. A rock carving shows the god Ohrmazd handing him the ring of power.',
        cites: [['daryaee']] },
      { kind: 'legend', tradition: 'The Book of Ardashir’s Deeds', title: 'The ram that ran beside him',
        text: 'Ardashir flees the last Parthian’s court with a slave girl. A great ram, the sign of royal glory, catches up and leaps on to the horse.',
        cites: [['karnamag']] },
      { kind: 'polemic', tradition: 'Cassius Dio', title: 'A danger to us all',
        text: 'Dio, writing at the time, feared the new king, who boasted that he would win back all that the old Persians had held.',
        cites: [['dio', '80.3–4']] },
      { kind: 'scholarship', tradition: 'Parvaneh Pourshariati', title: 'The Parthians never left',
        text: 'Pourshariati argues that great Parthian families went on ruling much of the land as partners, and in the end brought the empire down.',
        cites: [['pourshariati']] },
    ],
  },

  mani: {
    claims: {
      summary: [['gardnerLieu'], ['gardnerMani']],
      dateNote: [['gardnerLieu', 'The Cologne Mani Codex']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Cologne Mani Codex', title: 'My twin came to me',
        text: 'Mani tells how a heavenly Twin showed him the truth and led him away from the strict baptist sect in which he had grown up.',
        cites: [['gardnerLieu', 'The Cologne Mani Codex']] },
      { kind: 'tradition', tradition: 'Manichaeans', title: 'The crucifixion of the Light',
        text: 'His followers called his death in prison a crucifixion, and mourned it every spring before an empty throne.',
        cites: [['gardnerLieu']] },
      { kind: 'polemic', tradition: 'The Acts of Archelaus', title: 'A slave with stolen books',
        text: 'A Christian attack says that he had inherited the books of a wandering merchant, failed to heal the king’s son, and was flayed.',
        cites: [['hegemonius']] },
      { kind: 'heresy', tradition: 'Augustine of Hippo', title: 'Nine years deceived',
        text: 'Augustine had been a follower, and later wrote book after book against them. Roman emperors, Christian and pagan, outlawed the faith.',
        cites: [['confessions', 'Books 3–5'], ['gardnerLieu']] },
      { kind: 'scholarship', tradition: 'Iain Gardner', title: 'Rethinking the life',
        text: 'Gardner sifts the legends and stresses how much of the religion took shape among his disciples.',
        cites: [['gardnerMani']] },
    ],
  },

  khosrow: {
    claims: {
      summary: [['daryaee'], ['ferdowsi']],
      dateNote: [['daryaee'], ['murray']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Persian and Arabic tradition', title: 'The Just',
        text: 'Stories tell of a bell that anyone wronged could ring. Al-Tabari describes how he had the land measured and the tax fixed.',
        cites: [['tabari', 'vol. 5'], ['ferdowsi']] },
      { kind: 'polemic', tradition: 'Procopius', title: 'A breaker of oaths',
        text: 'For the Greek historian he is the cunning enemy who sacked Antioch in time of peace, and moved its people to a new city near his capital.',
        cites: [['procopiusWars', '2.5–14']] },
      { kind: 'polemic', tradition: 'The Mazdakites', title: 'Buried head down',
        text: 'The preacher Mazdak wanted wealth to be shared. Ferdowsi says that Khosrow planted his followers in a garden with their feet in the air.',
        cites: [['ferdowsi']] },
      { kind: 'polemic', tradition: 'Agathias', title: 'No philosopher',
        text: 'Agathias laughs at the idea that a king busy with war could really have understood Plato.',
        cites: [['agathias', '2.28']] },
    ],
  },

  'jerusalem-614': {
    claims: {
      summary: [['strategos'], ['theophanes']],
      dateNote: [['strategos']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Antiochus Strategos', title: 'Weep for the holy city',
        text: 'The monk counts the dead place by place, tens of thousands in all, and follows the captives and their patriarch to Persia.',
        cites: [['strategos']] },
      { kind: 'polemic', tradition: 'The charge against the Jews', title: 'A story that must be weighed',
        text: 'Strategos says that Jews bought Christian captives in order to kill them. Elliott Horowitz shows how both Christian and Jewish historians have found the claim hard to handle.',
        cites: [['strategos'], ['horowitz']] },
      { kind: 'tradition', tradition: 'The Qur’an', title: 'The Romans will win again',
        text: '“The Romans have been defeated in the nearest land, but after their defeat they will be victorious within a few years.” Muslims see it as a prophecy fulfilled.',
        cites: [['quran', '30:2–4']] },
      { kind: 'scholarship', tradition: 'Gideon Avni', title: 'Few signs of ruin',
        text: 'Avni finds mass graves outside the walls but little burning or destruction inside. Churches and houses seem to have gone on in use.',
        cites: [['avni']] },
    ],
  },

  baghdad: {
    claims: {
      summary: [['yaqubi'], ['tabari', 'vol. 28–29'], ['kennedyBaghdad']],
      dateNote: [['tabari', 'vol. 28'], ['yaqubi']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Al-Ya‘qubi', title: 'The middle of the world',
        text: 'He says that he begins with Baghdad because it has no equal in size, wealth or water, and stands at the centre of the earth.',
        cites: [['yaqubi']] },
      { kind: 'legend', tradition: 'A foretold founder', title: 'The man called Miqlas',
        text: 'A Christian monk or doctor tells the caliph that books promise a city here built by a man named Miqlas. That, says al-Mansur, was my nickname as a boy.',
        cites: [['tabari', 'vol. 28']] },
      { kind: 'polemic', tradition: 'His opponents', title: 'Built on a prison',
        text: 'Al-Mansur kept descendants of Ali in chains and crushed their revolt in the year the building began. The scholar Abu Hanifa is said to have refused his offer of a judge’s post.',
        cites: [['kennedyBaghdad'], ['tabari', 'vol. 28']] },
      { kind: 'scholarship', tradition: 'Modern historians', title: 'How big was it?',
        text: 'Nothing of the round city survives above ground, and its size and its people can only be guessed. Estimates run from about 200,000 to more than a million.',
        cites: [['micheau'], ['kennedyBaghdad']] },
    ],
  },

  harun: {
    claims: {
      summary: [['tabari', 'vol. 30'], ['nithard', 'Royal Frankish Annals, 801–802, 807']],
      dateNote: [['nithard', 'Royal Frankish Annals, 801–802, 807'], ['nights']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Hugh Kennedy', title: 'The peak before the fall',
        text: 'Harun’s reign was looked back on as a golden age because of what followed: he divided the empire between his sons, and they went to war.',
        cites: [['kennedyBaghdad']] },
      { kind: 'legend', tradition: 'The Thousand and One Nights', title: 'The caliph in disguise',
        text: 'He wanders the streets of Baghdad by night with his vizier Ja‘far and the swordsman Masrur, looking for adventure.',
        cites: [['nights']] },
      { kind: 'polemic', tradition: 'The Barmakids', title: 'He killed his friends',
        text: 'In 803 he had Ja‘far beheaded and his family thrown into prison. Nobody has ever been sure why, and poets made it a tale of ungrateful power.',
        cites: [['tabari', 'vol. 30']] },
      { kind: 'scholarship', tradition: 'Tayeb El-Hibri', title: 'History told as a parable',
        text: 'El-Hibri argues that the chronicles themselves are shaped as moral stories and should not be taken simply as reports.',
        cites: [['elHibri']] },
    ],
  },

  'house-wisdom': {
    claims: {
      summary: [['nadim'], ['gutas']],
      dateNote: [['gutas'], ['ihsanoglu']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Ibn al-Nadim', title: 'A dream of Aristotle',
        text: 'Al-Ma’mun dreams of a man with a high forehead sitting on his bed. It is Aristotle, who tells him that the good is what is good to reason.',
        cites: [['nadim']] },
      { kind: 'scholarship', tradition: 'Dimitri Gutas', title: 'A library, not an academy',
        text: 'Gutas finds that the House was a palace store of books in the Persian style. The great wave of translation was paid for by the whole of Baghdad society.',
        cites: [['gutas']] },
      { kind: 'scholarship', tradition: 'Ekmeleddin İhsanoğlu', title: 'A modern myth',
        text: 'İhsanoğlu traces how writers since the 19th century turned a few short notices into a university.',
        cites: [['ihsanoglu']] },
      { kind: 'polemic', tradition: 'Traditional scholars', title: 'Too much foreign wisdom',
        text: 'Al-Ma’mun forced judges to accept that the Qur’an was created. Ahmad ibn Hanbal refused under the lash, and for many became the true hero of the age.',
        cites: [['kennedyBaghdad']] },
    ],
  },

  shahnameh: {
    claims: {
      summary: [['ferdowsi'], ['davisEpic']],
      dateNote: [['ferdowsi']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Ferdowsi', title: 'I shall not die',
        text: 'He ends by saying that he has suffered much for thirty years, has brought Persia to life, and will live on in the seed of his words.',
        cites: [['ferdowsi']] },
      { kind: 'legend', tradition: 'Nizami Aruzi', title: 'The insult and the elephants',
        text: 'Sultan Mahmud pays in silver instead of gold, and the poet gives it away to a bath man and a beer seller. The gold arrives as his body is carried out.',
        cites: [['nizami']] },
      { kind: 'polemic', tradition: 'The preacher of Tus', title: 'He praised fire-worshippers',
        text: 'A preacher would not let him be buried among Muslims, since he was a Shi‘i heretic. He was laid in his own garden.',
        cites: [['nizami']] },
      { kind: 'scholarship', tradition: 'Dick Davis', title: 'A quarrel with kings',
        text: 'Davis finds a poem full of bad rulers and good men who suffer for serving them, and not a simple hymn to monarchy.',
        cites: [['davisEpic']] },
    ],
  },

  avicenna: {
    claims: {
      summary: [['gohlman'], ['siraisi']],
      dateNote: [['gohlman']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Ibn Sina', title: 'Medicine is not hard',
        text: 'In his own Life he says that he had read all there was at eighteen, and that he prayed and drank a cup of wine when a problem beat him.',
        cites: [['gohlman']] },
      { kind: 'polemic', tradition: 'Al-Ghazali', title: 'Three errors of unbelief',
        text: 'The theologian wrote that philosophers such as Ibn Sina left the faith when they said that the world has no beginning and that bodies will not rise.',
        cites: [['ghazali']] },
      { kind: 'polemic', tradition: 'Paracelsus', title: 'Into the fire',
        text: 'In 1527 the Swiss doctor Paracelsus is said to have thrown a copy of the Canon on a student bonfire at Basel.',
        cites: [['siraisi']] },
      { kind: 'scholarship', tradition: 'Nancy Siraisi', title: 'Taught long after Galileo',
        text: 'Siraisi shows that Italian professors still lectured on the Canon in the 17th century, partly to argue with it.',
        cites: [['siraisi']] },
    ],
  },

  khayyam: {
    claims: {
      summary: [['aminrazavi']],
      dateNote: [['aminrazavi'], ['fitzgerald']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Mehdi Aminrazavi', title: 'A mathematician who doubted',
        text: 'In his own day he was known for solving cubic equations. Aminrazavi takes the verses as those of a thinker troubled by death and by easy answers.',
        cites: [['aminrazavi']] },
      { kind: 'polemic', tradition: 'Edward FitzGerald', title: '“A Jug of Wine, a Loaf of Bread—and Thou”',
        text: 'FitzGerald’s free English version of 1859 made a sad Victorian unbeliever of him, and made him famous even in Iran.',
        cites: [['fitzgerald']] },
      { kind: 'tradition', tradition: 'Sufi readers', title: 'The wine is not wine',
        text: 'Many read the wine as the love of God and the tavern as the place of prayer. Others say that this stretches the words too far.',
        cites: [['aminrazavi']] },
      { kind: 'legend', tradition: 'The three schoolfellows', title: 'A pact between friends',
        text: 'It is told that Khayyam, the vizier Nizam al-Mulk and Hasan-i Sabbah, founder of the Assassins, swore as boys to share their luck. Their ages make it impossible.',
        cites: [['aminrazavi']] },
    ],
  },

  'mongols-baghdad': {
    claims: {
      summary: [['jacksonMongols'], ['lane']],
      dateNote: [['jacksonMongols']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Hulagu', title: 'He would not submit',
        text: 'The Mongols held that heaven had given them the world. The caliph had been warned, and his answer was proud.',
        cites: [['jacksonMongols']] },
      { kind: 'polemic', tradition: 'Later Sunni writers', title: 'The vizier betrayed us',
        text: 'They blamed the caliph’s Shi‘i vizier, Ibn al-Alqami, for secretly inviting the Mongols. George Lane doubts the charge, which grew with hatred between the sects.',
        cites: [['lane']] },
      { kind: 'legend', tradition: 'Marco Polo', title: 'Eat your gold',
        text: 'Hulagu locks the caliph in a tower with his treasure and no food. The tale became famous in Europe.',
        cites: [['marcoPolo']] },
      { kind: 'scholarship', tradition: 'Michal Biran', title: 'The books survived',
        text: 'Biran finds that libraries were open again within two years. The story of the river black with ink is told by much later writers.',
        cites: [['biran']] },
    ],
  },

  hafez: {
    claims: {
      summary: [['hafezDavis']],
      dateNote: [['hafezDavis']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Dick Davis', title: 'The poet who hates a hypocrite',
        text: 'Davis stresses the court of Shiraz, where wine shops were shut by a pious ruler and opened by the next. Hafez mocks the preachers who drink in secret.',
        cites: [['hafezDavis']] },
      { kind: 'tradition', tradition: 'Sufi tradition', title: 'The Tongue of the Unseen',
        text: 'For many readers the beloved is God, and Hafez, who knew the Qur’an by heart, speaks of what cannot be seen.',
        cites: [['lewisHafez']] },
      { kind: 'legend', tradition: 'Hafez and Timur', title: 'Samarkand for a mole',
        text: 'Timur asks how he dares give away Samarkand and Bukhara for the mole on a beloved’s cheek. Look, says the ragged poet, what my generosity has brought me to.',
        cites: [['hafezDavis']] },
      { kind: 'polemic', tradition: 'The strict', title: 'Can he be buried here?',
        text: 'When he died some clerics refused him a Muslim grave. Lines from his poems were drawn from a jar, and one said that though deep in sin he would go to heaven.',
        cites: [['lewisHafez']] },
    ],
  },

  timur: {
    claims: {
      summary: [['manz'], ['arabshah']],
      dateNote: [['manz']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Beatrice Manz', title: 'Order through war',
        text: 'Manz shows how he kept restless nomad followers busy with one campaign after another, and left no lasting system behind.',
        cites: [['manz']] },
      { kind: 'polemic', tradition: 'Ahmad ibn Arabshah', title: 'A viper',
        text: 'Carried off from Damascus as a boy, Ibn Arabshah wrote his life in fury, but could not hide his wonder at his mind.',
        cites: [['arabshah']] },
      { kind: 'polemic', tradition: 'Timur’s own historians', title: 'Isfahan broke its word',
        text: 'The court version says that the city had surrendered and then rose in the night and killed his tax collectors.',
        cites: [['manz']] },
      { kind: 'polemic', tradition: 'Ruy González de Clavijo', title: 'A host in Samarkand',
        text: 'The Spanish envoy who came in 1404 describes gardens, tents of silk and a half-blind old king who called the King of Spain his son.',
        cites: [['clavijo']] },
      { kind: 'tradition', tradition: 'Uzbekistan', title: 'Father of the nation',
        text: 'Since 1991 his statue has stood in Tashkent where Marx once was. Next door in Iran he is still remembered as a butcher.',
        cites: [['manz']] },
    ],
  },

  safavids: {
    claims: {
      summary: [['savory'], ['newmanSafavid']],
      dateNote: [['savory']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Shah Ismail', title: 'If the people object, I will draw my sword',
        text: 'Told that most of Tabriz was Sunni, the young shah is reported to have said that God and the Imams were with him and that he feared nobody.',
        cites: [['savory']] },
      { kind: 'polemic', tradition: 'The Ottomans and other Sunnis', title: 'Worse than unbelievers',
        text: 'Ottoman jurists ruled that his followers were heretics whom it was right to kill. Selim I crushed him at Chaldiran in 1514.',
        cites: [['savory']] },
      { kind: 'scholarship', tradition: 'Rula Abisaab', title: 'Scholars from Lebanon',
        text: 'Iran had few Shi‘i jurists. Abisaab follows those brought from Lebanon, and shows that the change took generations.',
        cites: [['abisaab']] },
      { kind: 'scholarship', tradition: 'The family tree', title: 'Descended from the Prophet?',
        text: 'The Safavids claimed descent from the seventh Imam. Their order had begun as a Sunni one, and historians think that the line was made up later.',
        cites: [['savory'], ['newmanSafavid']] },
    ],
  },

  isfahan: {
    claims: {
      summary: [['blow'], ['babaie']],
      dateNote: [['blow']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Sussan Babaie', title: 'A stage for a king who eats with his people',
        text: 'Babaie reads the square and its open palace as theatre, where the shah could be seen as host.',
        cites: [['babaie']] },
      { kind: 'polemic', tradition: 'The Armenians of Julfa', title: 'Marched out of their homes',
        text: 'In 1604–05 Abbas emptied their town and burned it. Many drowned in the river Aras. The survivors built New Julfa, whose silk trade helped to pay for the city.',
        cites: [['blow']] },
      { kind: 'scholarship', tradition: 'Stephen Blake', title: 'Begun earlier than that',
        text: 'Dates differ in the chronicles. Some historians think that work on the square began about 1590, well before the court moved.',
        cites: [['blakeIsfahan']] },
    ],
  },

  nader: {
    claims: {
      summary: [['axworthy']],
      dateNote: [['axworthy']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Michael Axworthy', title: 'A soldier of genius',
        text: 'Axworthy ranks him with the great commanders. Without him, he thinks, Iran might have been cut up as Poland was.',
        cites: [['axworthy']] },
      { kind: 'polemic', tradition: 'Delhi', title: 'A day of killing',
        text: 'After a rumour that he was dead led to attacks on his men, he sat in a mosque with his sword drawn while some 30,000 people were killed.',
        cites: [['axworthy'], ['dalrympleKoh']] },
      { kind: 'legend', tradition: 'The swapped turbans', title: 'How he got the diamond',
        text: 'A dancer reveals that the Mughal hides the jewel in his turban. Nader proposes that they exchange turbans as brothers. William Dalrymple finds no early source for it.',
        cites: [['dalrympleKoh']] },
      { kind: 'polemic', tradition: 'His own subjects', title: 'A tyrant gone mad',
        text: 'He blinded his son, built towers of heads and taxed the land to ruin. The villages, says one who was there, were empty.',
        cites: [['axworthy']] },
    ],
  },

  'iran-constitution': {
    claims: {
      summary: [['abrahamian'], ['browneRev']],
      dateNote: [['abrahamian']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Edward Browne', title: 'A people wakes',
        text: 'The Cambridge scholar, who took the reformers’ side, wrote of a nation fighting for its life against a weak court and two empires.',
        cites: [['browneRev']] },
      { kind: 'polemic', tradition: 'Shaykh Fazlollah Nuri', title: 'A law against God’s law',
        text: 'Nuri first helped and then opposed it, since equality and a free press went against Islam. He was hanged in 1909. The Islamic Republic honours him as a martyr.',
        cites: [['arjomand'], ['abrahamian']] },
      { kind: 'polemic', tradition: 'Britain and Russia', title: 'Spheres of influence',
        text: 'In 1907 the two powers divided Iran into zones without asking it. Russian troops helped to close the parliament in 1911.',
        cites: [['browneRev'], ['abrahamian']] },
      { kind: 'scholarship', tradition: 'Ervand Abrahamian', title: 'A revolution of the bazaar',
        text: 'Abrahamian shows an alliance of merchants, clerics and a few modern thinkers who wanted quite different things.',
        cites: [['abrahamian']] },
    ],
  },
};
