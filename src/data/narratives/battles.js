// Accounts of the battles in the Historic battles lane. The format is explained at the top of ../narratives.js.

export const BATTLES_NARRATIVES = {
  kadesh: {
    claims: {
      summary: [['gardinerKadesh'], ['bryceHattusili']],
      dateNote: [['gardinerKadesh'], ['bryceHitt']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Modern historians', title: 'A draw that both sides won',
        text: 'Trevor Bryce calls it an Egyptian success on the day and a Hittite one in the end: Ramesses held the field, but the lands he came for went back to the Hittites.',
        cites: [['bryceHattusili']] },
      { kind: 'polemic', tradition: 'Ramesses II', title: 'Alone against thousands',
        text: 'In the king’s own poem his army deserts him, and he calls on the god Amun and scatters the enemy single-handed. He had it carved on temple after temple.',
        cites: [['gardinerKadesh'], ['lichtheim', 'vol. 2, the Kadesh Battle Poem']] },
      { kind: 'polemic', tradition: 'Hittite records', title: 'Ramesses went home beaten',
        text: 'Tablets from the Hittite capital tell of an Egyptian retreat, and of Hittite armies following as far as the land around Damascus.',
        cites: [['bryceHitt']] },
    ],
  },

  qarqar: {
    claims: {
      summary: [['malamat']],
      dateNote: [['sheaQarqar']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Modern historians', title: 'The advance was checked',
        text: 'Shalmaneser claims to have crushed the league, yet he had to come back and fight Hadadezer several more times. Assyrian royal inscriptions do not admit defeats.',
        cites: [['malamat']] },
      { kind: 'polemic', tradition: 'Shalmaneser III', title: 'I made their blood flow',
        text: 'The king’s monument lists his enemies one by one, with two thousand chariots for Ahab of Israel, and says that he filled the plain with their dead.',
        cites: [['malamat']] },
      { kind: 'scholarship', tradition: 'William Shea', title: 'Which year?',
        text: 'The lists of Assyrian officials survive in versions that differ by a year. Shea weighed whether the battle belongs in 853 or 854 BC, a date that much of Israel’s royal chronology hangs on.',
        cites: [['sheaQarqar']] },
    ],
  },

  gaugamela: {
    claims: {
      summary: [['arrian', '3.7–15'], ['diodorus', '17.53–61']],
      dateNote: [['arrian', '3.7–15']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Arrian', title: 'Alexander finds the gap',
        text: 'Arrian, using men who were there, tells how the Persian cavalry was drawn out to the flank and Alexander charged through the opening straight at Darius.',
        cites: [['arrian', '3.13–15']] },
      { kind: 'polemic', tradition: 'Ancient historians', title: 'A million Persians',
        text: 'Arrian gives Darius a million foot soldiers and Diodorus eight hundred thousand. Reinhold Bichler finds that modern scholars agree on one thing only: the figures cannot be used.',
        cites: [['arrian', '3.8'], ['diodorus', '17.53'], ['bichler']] },
      { kind: 'scholarship', tradition: 'Peter Green', title: 'Darius caught off guard',
        text: 'Green argues that Alexander’s northern route upset Darius’s plan to meet him nearer Babylon. Others think Darius drew him to Gaugamela on purpose, to ground he had made ready.',
        cites: [['greenAlexander']] },
    ],
  },

  hydaspes: {
    claims: {
      summary: [['arrian', '5.8–19'], ['diodorus', '17.87–89']],
      dateNote: [['arrian', '5.19']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Arrian', title: 'Beaten and honoured',
        text: 'Asked how he wished to be treated, Porus answers “like a king”. Alexander is pleased, and gives him back his kingdom with more land besides.',
        cites: [['arrian', '5.19']] },
      { kind: 'polemic', tradition: 'Diodorus', title: 'A costlier day',
        text: 'Arrian has Alexander lose a few hundred men. Diodorus says about a thousand, which many modern writers find easier to believe against elephants.',
        cites: [['diodorus', '17.89'], ['arrian', '5.18']] },
      { kind: 'scholarship', tradition: 'Kaushik Roy', title: 'How Porus lost',
        text: 'Roy’s history of Indian battles puts the defeat down to tactics: the Indian army stood still and waited, and Alexander’s cavalry could choose where to strike.',
        cites: [['royBattles']] },
    ],
  },

  ipsus: {
    claims: {
      summary: [['plutarchLives', 'Demetrius 28–29']],
      dateNote: [['bennettRoberts'], ['diodorus', 'Book 21']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Plutarch', title: 'The son who rode too far',
        text: 'Demetrius beats the cavalry facing him and chases it off the field. When he turns back, elephants bar the way, and his father dies looking for him.',
        cites: [['plutarchLives', 'Demetrius 29']] },
      { kind: 'scholarship', tradition: 'Bennett & Roberts', title: 'Luck or a trap?',
        text: 'Plutarch does not explain how the elephants came to be in the right place. Bennett and Roberts think that Seleucus, the one commander who knew elephants, planned it.',
        cites: [['bennettRoberts']] },
      { kind: 'polemic', tradition: 'Plutarch and Diodorus', title: 'How many elephants?',
        text: 'Plutarch counts 400 on the allied side. Diodorus says that Seleucus alone brought 480.',
        cites: [['plutarchLives', 'Demetrius 28'], ['diodorus', 'Book 20']] },
    ],
  },

  kalinga: {
    claims: {
      summary: [['allenAshoka']],
      dateNote: [['allenAshoka']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Ashoka’s inscription', title: 'A conqueror’s remorse',
        text: 'The thirteenth Rock Edict says that 150,000 people were deported, 100,000 were killed and many more died, and that the king now feels deep sorrow.',
        cites: [['allenAshoka']] },
      { kind: 'scholarship', tradition: 'Kaushik Roy', title: 'A strategic prize',
        text: 'Roy points out that Kalinga could cut the road and the sea trade between the capital and the south. The remorse came after the empire had what it needed.',
        cites: [['royManpower']] },
      { kind: 'polemic', tradition: 'What the edict leaves out', title: 'Not said in Kalinga',
        text: 'At the sites in Kalinga itself this edict was not carved. Separate edicts were put there instead, telling officials to win the people’s trust.',
        cites: [['hultzsch', 'pp. 95–99']] },
    ],
  },

  trasimene: {
    claims: {
      summary: [['polybius', '3.82–85'], ['livy', '22.4–7']],
      dateNote: [['livy', '22.4–7']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Polybius', title: 'A rash consul',
        text: 'Polybius says that Flaminius marched in without scouting, was taken completely by surprise and gave no useful orders.',
        cites: [['polybius', '3.82–84']] },
      { kind: 'polemic', tradition: 'Livy', title: 'He died like a soldier',
        text: 'Livy’s Flaminius is reckless before the battle but brave in it. He rides wherever the fight is worst, until a Gallic horseman who knows his face runs him through.',
        cites: [['livy', '22.5–6']] },
      { kind: 'scholarship', tradition: 'Nigel Bagnall', title: 'Was there a mist?',
        text: 'Ancient writers blame thick mist for hiding the ambush. Some modern historians suspect that it was exaggerated, or invented, to excuse the Romans.',
        cites: [['bagnall']] },
    ],
  },

  gaixia: {
    claims: {
      summary: [['sima', 'ch. 7']],
      dateNote: [['sima', 'chs 7–8'], ['hungRoad']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Sima Qian', title: 'Heaven destroys me',
        text: 'Xiang Yu tells his last horsemen that Heaven has ruined him, not any fault in war. Sima Qian admires his courage, but calls that excuse absurd.',
        cites: [['sima', 'ch. 7']] },
      { kind: 'scholarship', tradition: 'Hing Ming Hung', title: 'Won by the allies',
        text: 'Liu Bang’s first attempt to finish Chu failed. Only when Han Xin and Peng Yue were promised lands did they bring their armies and make the trap possible.',
        cites: [['hungRoad']] },
      { kind: 'legend', tradition: 'Chinese opera', title: 'Farewell, my concubine',
        text: 'In later drama Lady Yu dances with a sword for Xiang Yu in the surrounded camp, then kills herself. Sima Qian mentions her and their song, but not her death.',
        cites: [['sima', 'ch. 7']] },
    ],
  },

  cynoscephalae: {
    claims: {
      summary: [['polybius', '18.19–27'], ['livy', '33.6–10']],
      dateNote: [['polybius', '18.19–27']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Polybius', title: 'Why the legion wins',
        text: 'Polybius stops his story to compare the two systems. Nothing can stand up to a phalanx from the front, he says, but it needs flat ground and cannot turn round.',
        cites: [['polybius', '18.28–32']] },
      { kind: 'polemic', tradition: 'Livy’s rivals', title: 'Boundless exaggeration',
        text: 'Livy follows Polybius in giving 8,000 Macedonian dead. He names others who claimed 32,000 and even 40,000, and dismisses them.',
        cites: [['livy', '33.10']] },
      { kind: 'scholarship', tradition: 'N. G. L. Hammond', title: 'On the ground',
        text: 'Hammond walked through the evidence for the routes and ridges. He showed how fog and broken hills brought on a battle that neither general had planned.',
        cites: [['hammondCyno']] },
    ],
  },

  pydna: {
    claims: {
      summary: [['livy', '44.40–42'], ['plutarchLives', 'Aemilius Paulus 16–22']],
      dateNote: [['livy', '44.37'], ['plutarchLives', 'Aemilius Paulus 17']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Livy', title: 'The phalanx comes apart',
        text: 'Livy says that no force could have stood against the phalanx while it was whole. The Romans attacked in small groups, into every gap.',
        cites: [['livy', '44.41']] },
      { kind: 'legend', tradition: 'Plutarch and Livy', title: 'Started by a stray animal',
        text: 'Livy says that a runaway mule set off the fighting. Plutarch reports a story that Paulus had a horse let loose on purpose, so that the enemy would attack first.',
        cites: [['livy', '44.40'], ['plutarchLives', 'Aemilius Paulus 18']] },
      { kind: 'polemic', tradition: 'Plutarch’s sources', title: 'Was the king a coward?',
        text: 'Polybius said that Perseus rode back to the city as the battle began, pretending that he had to sacrifice to Heracles. Another writer, Posidonius, told how he joined the phalanx without a breastplate, though a horse had kicked him the day before.',
        cites: [['plutarchLives', 'Aemilius Paulus 19']] },
    ],
  },

  pharsalus: {
    claims: {
      summary: [['caesarCivil', '3.85–99'], ['appian', 'Civil Wars 2.75–82']],
      dateNote: [['morganPharsalus'], ['appian', 'Civil Wars 2.75–82']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Julius Caesar', title: 'They would have it so',
        text: 'Caesar’s own account blames his enemies’ pride. They were already quarrelling over who would get his offices, and had tents decked with ivy for the victory.',
        cites: [['caesarCivil', '3.82–83, 3.96']] },
      { kind: 'polemic', tradition: 'Asinius Pollio', title: 'Caesar’s numbers',
        text: 'Caesar says that 15,000 of Pompey’s men died. Appian reports that Pollio, who fought for Caesar that day, counted 6,000.',
        cites: [['caesarCivil', '3.99'], ['appian', 'Civil Wars 2.82']] },
      { kind: 'scholarship', tradition: 'John Morgan', title: 'Which side of the river?',
        text: 'Appian puts the battle south of the river Enipeus. Morgan argues for the north bank, near the old town of Palaepharsalus.',
        cites: [['morganPharsalus']] },
    ],
  },

  philippi: {
    claims: {
      summary: [['appian', 'Civil Wars 4.108–131'], ['dio', '47.42–49']],
      dateNote: [['goldsworthyAntony']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Appian', title: 'The end of the Republic',
        text: 'Appian says that the fate of Rome was decided there more than anywhere else, and that its government was never again what it had been.',
        cites: [['appian', 'Civil Wars 4.137–138']] },
      { kind: 'legend', tradition: 'Plutarch', title: 'The ghost in the tent',
        text: 'Before the campaign a huge figure comes to Brutus at night. “I am your evil spirit,” it says. “You will see me at Philippi.” He does, on the night before he dies.',
        cites: [['plutarchLives', 'Brutus 36, 48']] },
      { kind: 'scholarship', tradition: 'Adrian Goldsworthy', title: 'Really a draw',
        text: 'Goldsworthy sees the first battle as a draw, but for Cassius’ suicide. Each side had overrun the other’s camp.',
        cites: [['goldsworthyAntony']] },
      { kind: 'polemic', tradition: 'Pliny the Elder', title: 'Octavian hid',
        text: 'Octavian was ill and was not in his camp when it fell. The elder Pliny, listing his misfortunes, says that he spent three days hiding in a marsh.',
        cites: [['plinyNH', '7.148'], ['goldsworthyAntony', 'p. 258']] },
    ],
  },

  'watling-street': {
    claims: {
      summary: [['tacitus', '14.34–37'], ['dio', '62.8–12']],
      dateNote: [['tacitus', '14.29–37'], ['websterBoudica']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Tacitus', title: 'A victory like those of old',
        text: 'Tacitus gives almost 80,000 British dead against some 400 Romans. The figure came from the Roman side and is widely doubted.',
        cites: [['tacitus', '14.37']] },
      { kind: 'polemic', tradition: 'Cassius Dio', title: 'Poison or illness?',
        text: 'Tacitus says that Boudica took poison. Dio says that she fell ill and died, and that the Britons, who were ready to fight again, buried her richly.',
        cites: [['tacitus', '14.37'], ['dio', '62.12']] },
      { kind: 'scholarship', tradition: 'Webster and Fuentes', title: 'The lost battlefield',
        text: 'Graham Webster looked for it at Mancetter in Warwickshire. Nicholas Fuentes argued for Virginia Water in Surrey. Neither has been proved.',
        cites: [['websterBoudica'], ['fuentes']] },
    ],
  },

  guandu: {
    claims: {
      summary: [['zizhi', 'ch. 63'], ['crespignyCao']],
      dateNote: [['zizhi', 'ch. 63']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Sima Guang', title: 'The man who would not listen',
        text: 'The traditional verdict is that Yuan Shao lost through his own stubbornness, by turning down one good plan after another.',
        cites: [['zizhi', 'ch. 63']] },
      { kind: 'scholarship', tradition: 'Rafe de Crespigny', title: 'Not such a fool',
        text: 'De Crespigny doubts the picture. Yuan Shao may not have had men to spare for his advisers’ clever schemes, and his plan of steady pressure nearly worked.',
        cites: [['crespignyCao']] },
      { kind: 'polemic', tradition: 'Pei Songzhi', title: 'Were the numbers honest?',
        text: 'The histories say that Cao Cao had fewer than ten thousand men. Pei Songzhi, commenting in the 5th century, did not believe it: so few could not have killed so many, and the figure was meant to make the victory more wonderful.',
        cites: [['sanguozhi', 'ch. 1, Pei Songzhi’s commentary']] },
    ],
  },

  catalaunian: {
    claims: {
      summary: [['schultheis']],
      dateNote: [['schultheis']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Roman and Gothic tradition', title: 'Attila stopped',
        text: 'Jordanes, writing for the Goths a century later, makes it their victory, bought with their old king’s life. Later Europe saw it as the day the Huns were turned back.',
        cites: [['schultheis']] },
      { kind: 'polemic', tradition: 'Hyun Jin Kim', title: 'Attila won',
        text: 'Kim argues that the Romans and Goths came off worse, and that Attila went home as Hunnic kings usually did, with his campaign done. Reviewers were not all convinced.',
        cites: [['kimHuns']] },
      { kind: 'scholarship', tradition: 'Evan Schultheis', title: 'Nobody won',
        text: 'Schultheis judges the battle undecided, and finds that the story of a great victory grew with the telling.',
        cites: [['schultheis']] },
    ],
  },

  badr: {
    claims: {
      summary: [['quran', '3:123; 8:5–19'], ['wattMedina']],
      dateNote: [['wattMedina']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Islam', title: 'God gave you victory',
        text: 'The Qur’an recalls how God helped the believers at Badr when they were few and weak, and sent angels in ranks to strengthen them.',
        cites: [['quran', '3:123–126; 8:9–12']] },
      { kind: 'scholarship', tradition: 'W. Montgomery Watt', title: 'Who warned the caravan?',
        text: 'Tradition says that Abu Sufyan’s spies told him of the attack. Watt thinks that he was shrewd enough to have sent to Mecca for help before the Muslims had set out.',
        cites: [['wattMedina']] },
      { kind: 'tradition', tradition: 'Muslim biographers', title: 'A defensive raid',
        text: 'Tariq Ramadan stresses that the emigrants had been driven from Mecca and their goods taken. The caravan, he says, was a way to recover what was theirs.',
        cites: [['ramadan']] },
    ],
  },

  yarmuk: {
    claims: {
      summary: [['tabari', 'vol. 11'], ['nicolleYarmuk']],
      dateNote: [['nicolleYarmuk']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Arab historians', title: 'Khalid’s masterpiece',
        text: 'Al-Tabari tells of a vast Roman army, some of it chained together so that it could not run, driven over the cliffs into the ravine.',
        cites: [['tabari', 'vol. 11']] },
      { kind: 'scholarship', tradition: 'Walter Kaegi', title: 'A much smaller army',
        text: 'Early Arab writers gave the Byzantines 100,000 to 200,000 men. Kaegi thinks 15,000 to 20,000, perhaps a few more.',
        cites: [['kaegiHeraclius']] },
      { kind: 'scholarship', tradition: 'Warren Treadgold', title: 'Not so small',
        text: 'Treadgold, working from what is known of the empire’s army, allows 80,000 or more. The gap shows how little is certain.',
        cites: [['treadgoldArmy']] },
    ],
  },

  karbala: {
    claims: {
      summary: [['tabari', 'vol. 19'], ['howardHusayn']],
      dateNote: [['howardHusayn']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Shia Islam', title: 'The prince of martyrs',
        text: 'For Shia Muslims Husayn is the third Imam, who chose death over loyalty to a tyrant. His suffering is mourned every year at Ashura, and his tomb is a great place of pilgrimage.',
        cites: [['howardHusayn']] },
      { kind: 'scholarship', tradition: 'Henri Lammens', title: 'Over in an hour',
        text: 'Lammens, relying on a report sent to the caliph, held that it was hardly a battle at all and lasted about an hour. Later scholars have objected that he trusted a single official source.',
        cites: [['lammens']] },
      { kind: 'polemic', tradition: 'Defenders of Yazid', title: 'The governor did it',
        text: 'Some accounts have Yazid weep at the news and curse his governor Ibn Ziyad for the killing. I. K. A. Howard compares the versions, and notes those that clear the caliph.',
        cites: [['howardHusayn'], ['tabari', 'vol. 19']] },
    ],
  },

  tours: {
    claims: {
      summary: [['wolfConquerors']],
      dateNote: [['davisBattles']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Edward Creasy', title: 'Europe saved',
        text: 'Creasy put it among the fifteen battles that decided the world’s history, as the day the Arab conquest of western Europe was stopped.',
        cites: [['creasy']] },
      { kind: 'scholarship', tradition: 'Alessandro Barbero', title: 'A raid turned back',
        text: 'Barbero says that historians now play the battle down. The army had come to plunder the shrine of St Martin, not to conquer the Franks.',
        cites: [['barberoCharlemagne', 'p. 10']] },
      { kind: 'polemic', tradition: 'The Chronicle of 754', title: 'From inside Muslim Spain',
        text: 'A Christian living under Muslim rule wrote the earliest full account. He calls Charles’s men “Europeans”, and says that they shared out the spoils and went home.',
        cites: [['wolfConquerors']] },
    ],
  },

  talas: {
    claims: {
      summary: [['beckwith'], ['donvito']],
      dateNote: [['donvito']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Chinese histories', title: 'Betrayed by the Karluks',
        text: 'In the Tang account the Karluks change sides on the fifth day and attack from behind. Few of Gao Xianzhi’s men get home.',
        cites: [['donvito']] },
      { kind: 'polemic', tradition: 'al-Dhahabi', title: 'They were never on China’s side',
        text: 'The Arab historian says that the Karluks had been allies of the Abbasids all along, so there was nothing to betray.',
        cites: [['donvito']] },
      { kind: 'legend', tradition: 'al-Thaalibi', title: 'How paper came west',
        text: 'An 11th-century writer says that Chinese prisoners from Talas taught Samarkand to make paper. Jonathan Bloom shows that paper was in use in Central Asia long before.',
        cites: [['bloomPaper']] },
    ],
  },

  lechfeld: {
    claims: {
      summary: [['widukind', '3.44–49']],
      dateNote: [['widukind', '3.44–49']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Widukind of Corvey', title: 'Father of his country',
        text: 'Widukind has the king’s own soldiers hail Otto as father of his country and emperor on the battlefield.',
        cites: [['widukind', '3.49']] },
      { kind: 'scholarship', tradition: 'Charles Bowlus', title: 'Won on the way home',
        text: 'Bowlus argues that the battle itself decided little. The Hungarians were destroyed in the days after, when flooded rivers and guarded crossings trapped them.',
        cites: [['bowlus']] },
      { kind: 'legend', tradition: 'Hungarian tradition', title: 'Lehel’s horn',
        text: 'Before he is hanged, the captured chieftain Lehel asks to blow his horn once more, and strikes the German ruler dead with it. In truth Otto lived until 973.',
        cites: [['illuminatedChronicle'], ['bowlus']] },
    ],
  },

  'dan-no-ura': {
    claims: {
      summary: [['heike', 'Book 11'], ['sansom']],
      dateNote: [['sansom']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Tale of the Heike', title: 'A city beneath the waves',
        text: '“There is a capital under the waves too,” the grandmother tells the boy before they leap. The tale makes the fall of the Taira a lesson that nothing lasts.',
        cites: [['heike', 'Book 11']] },
      { kind: 'legend', tradition: 'Folk belief', title: 'Faces on the crabs',
        text: 'Small crabs in the strait have shells that look like scowling warriors. People said that they were the souls of the drowned Taira.',
        cites: [['samuraiCrab']] },
      { kind: 'scholarship', tradition: 'George Sansom', title: 'Traitors and tides',
        text: 'Behind the poetry Sansom’s history sees seamanship and a timely betrayal: a commander on the Taira side changed over, and pointed out which ship carried the emperor.',
        cites: [['sansom']] },
    ],
  },

  hattin: {
    claims: {
      summary: [['ibnAthir'], ['gabrieli']],
      dateNote: [['franceHattin']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Muslim eyewitnesses', title: 'Jerusalem won back',
        text: 'Saladin’s secretary Imad ad-Din describes the field of dead and the capture of the Cross. For him it opens the way to purify Jerusalem.',
        cites: [['gabrieli']] },
      { kind: 'polemic', tradition: 'The Franks', title: 'Betrayed by Raymond',
        text: 'A rumour went round among the Franks that Raymond of Tripoli had made a deal with Saladin. Ibn al-Athir heard it too, but nobody knows if it was true.',
        cites: [['ibnAthir']] },
      { kind: 'scholarship', tradition: 'John France', title: 'A gamble, not a folly',
        text: 'King Guy has been mocked for leaving his wells. France sets out the pressure he was under to act, and how the march and the thirst undid him.',
        cites: [['franceHattin']] },
    ],
  },

  tarain: {
    claims: {
      summary: [['chandraSultanat'], ['talbotHindu']],
      dateNote: [['talbotHindu']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Persian chronicles', title: 'The road to Delhi',
        text: 'Minhaj-i Siraj, writing for the sultans of Delhi, says that Prithviraj was caught as he fled and killed. Other early accounts have him taken to Ajmer and put to death later.',
        cites: [['talbotHindu']] },
      { kind: 'legend', tradition: 'The Prithviraj Raso', title: 'The blind archer',
        text: 'In the later epic Prithviraj is blinded and taken to Ghazni. Guided by his poet’s verses, he shoots the sultan by sound. Muhammad in fact lived until 1206.',
        cites: [['talbotHindu']] },
      { kind: 'polemic', tradition: 'Firishta', title: 'Three thousand elephants',
        text: 'The Persian historian gave the Rajputs 300,000 men and 3,000 elephants, four centuries later. Satish Chandra calls the numbers exaggerated.',
        cites: [['chandraSultanat']] },
    ],
  },

  'las-navas': {
    claims: {
      summary: [['gomezNavas'], ['garciaFitz']],
      dateNote: [['gomezNavas']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christian Spain', title: 'A crusade rewarded',
        text: 'The king of Castile wrote to the Pope that hardly any Christians had died. Miguel Gómez reckons about two thousand did, few enough to seem a miracle.',
        cites: [['gomezNavas']] },
      { kind: 'legend', tradition: 'Spanish tradition', title: 'The shepherd and the chains',
        text: 'A mysterious shepherd shows the army a way through the mountains. The king of Navarre then breaks the chains round the caliph’s tent, which are said to be those on Navarre’s coat of arms.',
        cites: [['gomezNavas'], ['menendezNavarra']] },
      { kind: 'scholarship', tradition: 'Historians of the frontier', title: 'One blow among many',
        text: 'The Almohads were already short of money and divided over who should rule. The defeat sped up a collapse that had other causes too.',
        cites: [['garciaFitz']] },
    ],
  },

  mohi: {
    claims: {
      summary: [['sinorWest'], ['mclynn']],
      dateNote: [['sinorWest']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Modern historians', title: 'A model ambush',
        text: 'The Mongols crossed at two places, closed round the camp and left one way out. Denis Sinor stresses that their own losses were heavy as well.',
        cites: [['sinorWest']] },
      { kind: 'polemic', tradition: 'The Yuan Shi', title: 'Batu wanted to stop',
        text: 'The Chinese history gives the credit to Subutai. When Batu, shaken by his losses, thinks of turning back, the old general says that he will go on to the Danube alone.',
        cites: [['mclynn']] },
      { kind: 'scholarship', tradition: 'Frank McLynn', title: 'Not so outnumbered',
        text: 'Hungary’s defeat used to be blamed on huge hordes. McLynn says that historians now lean towards some 20,000 Mongols against 25,000 Hungarians.',
        cites: [['mclynn']] },
    ],
  },

  kulikovo: {
    claims: {
      summary: [['halperinKulikovo'], ['gorskii']],
      dateNote: [['halperinKulikovo']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Russian tradition', title: 'The birth of a nation',
        text: 'In the chronicles Prince Dmitry is blessed by St Sergius and rides out for all the Russian lands. He is known ever after as Donskoy, “of the Don”.',
        cites: [['halperinKulikovo']] },
      { kind: 'scholarship', tradition: 'Anton Gorskii', title: 'Against a usurper, not the khan',
        text: 'Mamai was a warlord who was not the lawful khan. Dmitry fought him over tribute, and went on recognising the khans of the Horde.',
        cites: [['gorskii']] },
      { kind: 'polemic', tradition: 'Conflicting tales', title: 'Where was the prince?',
        text: 'One account has Dmitry fighting in front and found unconscious under a tree. Another says that he had swapped clothes with a nobleman, who was killed in his place.',
        cites: [['halperinKulikovo']] },
    ],
  },

  kosovo: {
    claims: {
      summary: [['malcolmKosovo'], ['fineBalkans']],
      dateNote: [['malcolmKosovo']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Modern historians', title: 'A costly draw',
        text: 'John Fine calls the battle a draw. Both armies were wrecked and the Turks withdrew too, but Serbia had no second army to raise and the Ottomans did.',
        cites: [['fineBalkans']] },
      { kind: 'legend', tradition: 'Serbian epic song', title: 'The heavenly kingdom',
        text: 'On the eve of battle Lazar is offered an earthly kingdom or a heavenly one. He chooses heaven, and goes to his death knowing it.',
        cites: [['malcolmKosovo']] },
      { kind: 'polemic', tradition: 'Rival accounts', title: 'Who killed the sultan?',
        text: 'A letter from Florence, written that autumn, praises twelve Christian nobles who cut their way to Murad’s tent. Serbian tradition names one hero, Miloš Obilić, and an Italian writer of 1416 says that it was Lazar himself.',
        cites: [['malcolmKosovo']] },
    ],
  },

  ankara: {
    claims: {
      summary: [['hookham'], ['nicolleOttoman']],
      dateNote: [['hookham'], ['tuckerBattles']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Modern historians', title: 'Lost by desertion',
        text: 'Troops from the lands Bayezid had lately annexed went over to their old lords in Timur’s camp. That mattered more than numbers.',
        cites: [['nicolleOttoman']] },
      { kind: 'legend', tradition: 'Later storytellers', title: 'The sultan in a cage',
        text: 'Bayezid is said to have been carried about in an iron cage, a scene that Marlowe put on the London stage. Marcus Milwright and Evanthia Baboula note that those who wrote at the time do not mention one.',
        cites: [['milwrightCage'], ['hookham']] },
      { kind: 'polemic', tradition: 'Eyewitness numbers', title: 'Over a million men',
        text: 'Ahmad ibn Arabshah, who hated Timur, gave him 800,000 men. A German prisoner said twice as many. Historians accept neither.',
        cites: [['tuckerBattles']] },
    ],
  },

  grunwald: {
    claims: {
      summary: [['turnbullTannenberg'], ['jucas']],
      dateNote: [['jucas']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Modern historians', title: 'The Order’s back broken',
        text: 'The Grand Master and most of the Order’s leaders were killed. It kept its great castle of Marienburg, but the ransoms and the peace drained it.',
        cites: [['turnbullTannenberg'], ['jucas']] },
      { kind: 'polemic', tradition: 'Jan Długosz', title: 'The Lithuanians ran',
        text: 'The Polish chronicler says that the Lithuanians fled early and that the Poles won the day alone. Lithuanian and other historians dispute it.',
        cites: [['jucas']] },
      { kind: 'scholarship', tradition: 'A feigned flight?', title: 'Trick or rout',
        text: 'In 1909 Vaclau Lastouski suggested that the retreat was a steppe trick to pull the knights out of line. Stephen Turnbull thinks that it does not fit the pattern of one.',
        cites: [['turnbullTannenberg']] },
    ],
  },

  orleans: {
    claims: {
      summary: [['pucelle'], ['quicherat']],
      dateNote: [['pucelle']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'French tradition', title: 'Sent by God',
        text: 'Joan had promised a sign, and the siege was lifted nine days after she came. Witnesses at the hearing that cleared her name remembered it as beyond human power.',
        cites: [['quicherat']] },
      { kind: 'polemic', tradition: 'The English', title: 'A witch in armour',
        text: 'The Duke of Bedford later blamed the turn of the war on a “limb of the Fiend, called the Pucelle”, who used false enchantments.',
        cites: [['quicherat']] },
      { kind: 'scholarship', tradition: 'Two chronicles compared', title: 'Whose plan was it?',
        text: 'One chronicle has the captains talk Joan into resting on Ascension Day. Her confessor Pasquerel says that the pause was her own idea.',
        cites: [['pucelle'], ['quicherat']] },
    ],
  },

  towton: {
    claims: {
      summary: [['rossEdward']],
      dateNote: [['sutherland']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The heralds’ count', title: 'Twenty-eight thousand dead',
        text: 'A newsletter a few days after the battle said that heralds had counted 28,000 dead. The figure made Towton England’s bloodiest day.',
        cites: [['rossEdward']] },
      { kind: 'scholarship', tradition: 'Charles Ross', title: 'Too many',
        text: 'Ross and most later historians find the number too high for the armies that England could raise, though they agree that the killing was exceptional.',
        cites: [['rossEdward']] },
      { kind: 'scholarship', tradition: 'Tim Sutherland', title: 'Perhaps a tenth of that',
        text: 'Sutherland, who has dug on the battlefield, asks how so many could have been killed in the time. He suggests some 2,800 to 3,800.',
        cites: [['sutherland']] },
    ],
  },

  tenochtitlan: {
    claims: {
      summary: [['hassig'], ['brokenSpears']],
      dateNote: [['hassig']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Modern historians', title: 'A war of allies',
        text: 'Ross Hassig shows that most of the army was Tlaxcalan and other native enemies of the Mexica, fighting for their own reasons. Hunger and smallpox did the rest.',
        cites: [['hassig']] },
      { kind: 'polemic', tradition: 'Mexica survivors', title: 'Broken spears',
        text: 'Laments gathered after the conquest tell of roofless houses, walls red with blood, and people eating lizards and leather in the last days.',
        cites: [['brokenSpears']] },
      { kind: 'legend', tradition: 'Spanish chroniclers', title: 'The god who came back',
        text: 'It was long told that Moctezuma took Cortés for the returning god Quetzalcoatl. Matthew Restall counts the belief that the Spaniards were taken for gods among the myths of the conquest.',
        cites: [['restall']] },
    ],
  },

  panipat: {
    claims: {
      summary: [['chandraSultanat'], ['tuckerBattles']],
      dateNote: [['chandraSultanat']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Babur’s account', title: 'By midday',
        text: 'Babur put his enemy at a hundred thousand men and a thousand elephants, against his own twelve thousand. By noon, he wrote, it was over, and he thanked God for it.',
        cites: [['chandraSultanat']] },
      { kind: 'scholarship', tradition: 'Jadunath Sarkar', title: 'Half of them were not soldiers',
        text: 'Sarkar counted 30,000 foot and 40,000 horse on the sultan’s side, half of the horse being irregulars. A large part of any such camp did not fight.',
        cites: [['sarkarMilitary']] },
      { kind: 'scholarship', tradition: 'Satish Chandra', title: 'A quarrelsome court',
        text: 'Chandra points to Ibrahim Lodi’s feuds with his own nobles, some of whom had invited Babur in.',
        cites: [['chandraSultanat']] },
    ],
  },

  mohacs: {
    claims: {
      summary: [['nicolleHungary']],
      dateNote: [['fichtner']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Modern historians', title: 'Outnumbered and outgunned',
        text: 'About 25,000 Hungarians faced an army at least twice as large. Many of the guns that Hungary did have were never fired.',
        cites: [['nicolleHungary']] },
      { kind: 'polemic', tradition: 'Hungarian blame', title: 'Where was Zápolya?',
        text: 'John Zápolya’s army never arrived, and he was crowned king soon after. His enemies called it treason. Others blamed the king’s Habsburg brother-in-law.',
        cites: [['fichtner']] },
      { kind: 'scholarship', tradition: 'Paula Fichtner', title: 'The nobles would not wait',
        text: 'Fichtner asks why Archduke Ferdinand sent no help. The chancellor urged delay, she notes, but hot-headed nobles pushed the king into fighting at once.',
        cites: [['fichtner']] },
    ],
  },

  cajamarca: {
    claims: {
      summary: [['hemming']],
      dateNote: [['hemming'], ['tituCusi']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Spanish witnesses', title: 'He threw down the book',
        text: 'A friar offers Atahualpa a prayer book. He looks at it and throws it to the ground, and the signal is given. The Spaniards who wrote it down did not agree on the details.',
        cites: [['hemming']] },
      { kind: 'polemic', tradition: 'Titu Cusi Yupanqui', title: 'They spilled the drink first',
        text: 'Atahualpa’s nephew tells it from the other side: the Inca offered the strangers a golden cup of maize beer, and they poured it away. If they gave him no respect, he would give them none.',
        cites: [['tituCusi']] },
      { kind: 'scholarship', tradition: 'Modern historians', title: 'Massacre, not battle',
        text: 'Some prefer to call it the massacre of Cajamarca. Thousands of Andeans died, and at most a handful of Spaniards.',
        cites: [['hemming'], ['tuckerBattles']] },
    ],
  },

  lepanto: {
    claims: {
      summary: [['davisBattles'], ['nolanWars']],
      dateNote: [['davisBattles']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Catholic Europe', title: 'A victory of the rosary',
        text: 'Pope Pius V had asked all Christians to pray the rosary, and gave the Virgin the credit. Painters from Titian to Veronese celebrated it.',
        cites: [['davisBattles']] },
      { kind: 'polemic', tradition: 'The Ottoman vizier', title: 'You only shaved our beard',
        text: 'The Grand Vizier is said to have told the envoy of Venice that losing Cyprus had cost it an arm, while the Ottomans had lost only a beard, which grows back. Within a year a new fleet was at sea.',
        cites: [['nolanWars']] },
      { kind: 'scholarship', tradition: 'Counting the dead', title: 'Two sets of figures',
        text: 'Stevens and Westcott gave some 7,500 Christian and 30,000 Ottoman dead. Cathal Nolan reports estimates of 10,000 and 40,000.',
        cites: [['stevensWestcott'], ['nolanWars']] },
    ],
  },

  'three-kings': {
    claims: {
      summary: [['abunNasr'], ['coryMorocco']],
      dateNote: [['abunNasr']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Modern historians', title: 'Morocco’s great day',
        text: 'Abd al-Malik’s brother Ahmad came out of the battle as sultan, rich from the ransoms, and was called al-Mansur, “the victorious”.',
        cites: [['coryMorocco']] },
      { kind: 'legend', tradition: 'Portugal', title: 'The sleeping king',
        text: 'Sebastian’s body was never surely found. For centuries people waited for him to come back on a misty morning, and several impostors tried.',
        cites: [['mackayBaker']] },
      { kind: 'polemic', tradition: 'Ottoman claims', title: 'Whose victory?',
        text: 'Some Turkish histories give the credit to Ottoman troops under Ramazan Pasha. Abderrahmane El Moudden warns that they may exaggerate, and Stephen Cory says that the Moroccans won without direct help.',
        cites: [['elMoudden'], ['coryMorocco']] },
    ],
  },

  myeongnyang: {
    claims: {
      summary: [['yiDiary'], ['hawley']],
      dateNote: [['yiDiary']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Yi Sun-sin’s diary', title: 'I alone went forward',
        text: 'Yi writes that his other captains hung back while his flagship fought alone, until he called to them that they would be hanged for running away.',
        cites: [['yiDiary']] },
      { kind: 'legend', tradition: 'Korean folklore', title: 'The iron chain',
        text: 'It is told that Yi stretched an iron chain across the strait to wreck the enemy ships. His own diary says nothing about one.',
        cites: [['yiDiary']] },
      { kind: 'polemic', tradition: 'Japanese accounts', title: 'He sailed away',
        text: 'Some Japanese writers stress that Yi withdrew north afterwards, and that their fleet went on through the strait. Samuel Hawley and James Lewis count about thirty Japanese ships lost.',
        cites: [['hawley'], ['lewisEastAsian']] },
    ],
  },

  sekigahara: {
    claims: {
      summary: [['bryantSekigahara']],
      dateNote: [['shiramine']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Edo-period histories', title: 'The shot that made up his mind',
        text: 'Kobayakawa sits on his hill until midday, unable to choose. Ieyasu has guns fired towards him, and he charges down on his own allies.',
        cites: [['bryantSekigahara']] },
      { kind: 'scholarship', tradition: 'Jun Shiramine', title: 'He had already chosen',
        text: 'Shiramine works from letters written at the time. He argues that Kobayakawa had gone over before the battle began, and that the famous shot is a later story.',
        cites: [['shiramine']] },
      { kind: 'legend', tradition: 'The Shimazu clan', title: 'Throwing lives away',
        text: 'The Shimazu are said to have left men behind, a few at a time, to die so that their lord could escape through the enemy. Some historians suspect that the clan improved the story.',
        cites: [['bryantSekigahara']] },
    ],
  },

  naseby: {
    claims: {
      summary: [['royleCivil']],
      dateNote: [['royleCivil']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Modern historians', title: 'The war decided',
        text: 'The king lost his foot soldiers, his guns and his private papers. Trevor Royle tells how he had chosen to fight rather than retreat, against Prince Rupert’s advice.',
        cites: [['royleCivil']] },
      { kind: 'polemic', tradition: 'Killing the women', title: 'Taken for Irish',
        text: 'After the battle Parliament’s soldiers killed at least a hundred women from the royal camp. They were said to be Irish. C. V. Wedgwood thought that they were probably Welsh, speaking a language the soldiers did not know.',
        cites: [['hughesGender'], ['wedgwoodWar']] },
      { kind: 'polemic', tradition: 'Oliver Cromwell', title: 'None other but the hand of God',
        text: 'Cromwell gave the glory to God alone, and asked Parliament not to discourage the honest men who had fought for it. A man who risks his life for his country’s liberty, he wrote, should have liberty of conscience.',
        cites: [['lordsJournal', '16 June 1645']] },
    ],
  },

  poltava: {
    claims: {
      summary: [['englund'], ['voltaireCharles']],
      dateNote: [['englund']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Russia', title: 'The making of an empire',
        text: 'Peter kept the day as the founding victory of his new Russia. Peter Englund, writing from the Swedish soldiers’ diaries, agrees that it ended Sweden’s time as a great power.',
        cites: [['englund']] },
      { kind: 'polemic', tradition: 'Voltaire', title: 'To our teachers',
        text: 'Peter dines with the captured Swedish generals and drinks to his “masters in the art of war”. Voltaire, who made the scene famous, read it as a warning to disloyal generals at home.',
        cites: [['voltaireCharles']] },
      { kind: 'scholarship', tradition: 'Pavel Krotov', title: 'Counting the Russians',
        text: 'The Russian army’s own list gave 1,345 killed and 3,290 wounded. Pavel Krotov thinks that the dead may have been 1,572. Either way the Swedes lost about twice as many men.',
        cites: [['krotov', 'p. 420'], ['englund']] },
    ],
  },

  plassey: {
    claims: {
      summary: [['orme'], ['dalrympleAnarchy']],
      dateNote: [['orme']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Modern historians', title: 'Bought before it was fought',
        text: 'William Dalrymple describes a palace plot, paid for by Bengal’s bankers, in which the battle itself was little more than a skirmish.',
        cites: [['dalrympleAnarchy']] },
      { kind: 'polemic', tradition: 'Robert Clive', title: 'I stand astonished',
        text: 'Accused in Parliament of enriching himself and of forging a treaty to trick a go-between, Clive defended the trick as fair against such a villain, and marvelled at his own moderation.',
        cites: [['dalrympleAnarchy']] },
      { kind: 'polemic', tradition: 'South Asian memory', title: 'The name for a traitor',
        text: 'In Bengal, and across the subcontinent, politicians still call an opponent a “Mir Jafar”. The historian Mubarak Ali objects that he was disloyal to a ruler, not to a nation, since there was no nation yet.',
        cites: [['aliMirJafar']] },
    ],
  },

  quebec: {
    claims: {
      summary: [['andersonCrucible']],
      dateNote: [['andersonCrucible']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'British tradition', title: 'Wolfe dies happy',
        text: 'The dying general hears that the French are running and thanks God. Benjamin West’s painting made the scene famous. C. P. Stacey found that, of the men who can be named in it, only one seems to have been there.',
        cites: [['andersonCrucible'], ['staceyWest']] },
      { kind: 'scholarship', tradition: 'W. J. Eccles', title: 'Montcalm threw it away',
        text: 'Eccles argues that Montcalm had only to wait. More French troops were close by, and the British had nowhere to go but back down the cliff.',
        cites: [['eccles']] },
      { kind: 'scholarship', tradition: 'Fred Anderson', title: 'Wolfe’s strange plan',
        text: 'Anderson suggests that Wolfe, ill and at odds with his officers, expected the attack to fail and himself to die bravely in it, rather than go home in disgrace.',
        cites: [['andersonCrucible', 'pp. 353–354']] },
    ],
  },

  saratoga: {
    claims: {
      summary: [['ketchum'], ['luzader']],
      dateNote: [['luzader']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Modern historians', title: 'The turning point',
        text: 'The surrender brought France into the war, and with it the money, ships and soldiers that the Americans lacked.',
        cites: [['ketchum']] },
      { kind: 'polemic', tradition: 'Two views of Arnold', title: 'Hero or bystander?',
        text: 'James Kirby Martin has Benedict Arnold directing the first battle from the saddle. John Luzader finds no good evidence at the time that he was on the field that day.',
        cites: [['martinArnold'], ['luzader']] },
      { kind: 'legend', tradition: 'Timothy Murphy', title: 'The rifleman in the tree',
        text: 'A frontier sharpshooter is said to have climbed a tree and shot General Fraser. Luzader suspects that the tale was made up in the 19th century.',
        cites: [['luzader']] },
    ],
  },

  borodino: {
    claims: {
      summary: [['mikaberidze']],
      dateNote: [['mikaberidze']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Modern historians', title: 'Nobody’s victory',
        text: 'The French took the ground and then the capital, but they failed to destroy the Russian army. Oleg Sokolov calls it a victory not worth its price.',
        cites: [['mikaberidze'], ['sokolovArmy']] },
      { kind: 'polemic', tradition: 'Kutuzov’s report', title: 'We won',
        text: 'Kutuzov told both his army and the Tsar that he had won, and was made a field marshal. Then he gave up Moscow.',
        cites: [['mikaberidze']] },
      { kind: 'polemic', tradition: 'Napoleon', title: 'His bulletin',
        text: 'Napoleon announced a great victory with light losses. The official French count was about 28,000; later estimates go beyond 40,000.',
        cites: [['mikaberidze']] },
    ],
  },

  ayacucho: {
    claims: {
      summary: [['olearyAyacucho']],
      dateNote: [['garciaCamba']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Independent South America', title: 'The last great battle',
        text: 'Daniel O’Leary, Bolívar’s aide, tells how Sucre offered generous terms to an army that had nowhere left to go.',
        cites: [['olearyAyacucho']] },
      { kind: 'polemic', tradition: 'Juan Carlos Losada', title: 'Fixed beforehand',
        text: 'The Spanish historian argues that liberal officers, who had no wish to go on fighting for an absolute king, had agreed the result before a shot was fired.',
        cites: [['losada']] },
      { kind: 'polemic', tradition: 'Andrés García Camba', title: 'Lost as battles are lost',
        text: 'García Camba was there on the royalist side, and rejected talk of betrayal. The returning officers said that it had been lost “in the way battles are lost”.',
        cites: [['garciaCamba']] },
    ],
  },

  gettysburg: {
    claims: {
      summary: [['coddington']],
      dateNote: [['coddington']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Modern historians', title: 'The high tide',
        text: 'Lee lost more than a third of his army and never again invaded the North in such strength. David Eicher calls it a strategic loss for the Confederacy.',
        cites: [['eicher'], ['coddington']] },
      { kind: 'polemic', tradition: 'The Lost Cause', title: 'Longstreet’s fault',
        text: 'After the war Jubal Early and others claimed that James Longstreet had disobeyed an order to attack at dawn. No such order has been found, and Longstreet had made enemies by siding with the Republicans.',
        cites: [['lostCause'], ['coddington']] },
      { kind: 'scholarship', tradition: 'Edwin Coddington', title: 'The other side fought well',
        text: 'Coddington turned from Lee’s mistakes to the Union army. Meade and his men, he argued, had earned their victory.',
        cites: [['coddington']] },
    ],
  },

  isandlwana: {
    claims: {
      summary: [['knightIsandlwana'], ['lockQuantrill']],
      dateNote: [['knightIsandlwana']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Ian Knight', title: 'Outfought',
        text: 'Knight gives the credit to Zulu generalship and courage. The British line was too long and too far from camp, against an army that knew how to surround it.',
        cites: [['knightIsandlwana']] },
      { kind: 'polemic', tradition: 'Donald Morris', title: 'No one could open the boxes',
        text: 'In a famous version the soldiers ran out of bullets because the ammunition boxes were screwed shut and clerks went by the book. Later studies found that most of the line kept firing.',
        cites: [['morrisSpears'], ['knightIsandlwana']] },
      { kind: 'polemic', tradition: 'Lock & Quantrill', title: 'A cover-up',
        text: 'They argue that Lord Chelmsford shifted the blame to Colonel Durnford, who was dead, for a disaster that came from splitting his own army.',
        cites: [['lockQuantrill']] },
    ],
  },

  adwa: {
    claims: {
      summary: [['prouty'], ['wylde']],
      dateNote: [['prouty']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Ethiopia and Africa', title: 'An African victory',
        text: 'Adwa kept Ethiopia free while almost all of Africa was being divided up. It is a national holiday, and became a sign of hope to Black people around the world.',
        cites: [['prouty'], ['lewisFashoda']] },
      { kind: 'polemic', tradition: 'Italian diplomats', title: 'He knew what he signed',
        text: 'Italy insisted that Menelik had knowingly agreed to a protectorate. The Amharic text let him use Italy’s help in foreign affairs if he wished, and did not oblige him to.',
        cites: [['prouty']] },
      { kind: 'scholarship', tradition: 'David Levering Lewis', title: 'Why he did not chase them',
        text: 'Italian and Ethiopian writers have said that Menelik lost his nerve and let Eritrea stay Italian. Lewis thinks he saw that wiping out the army would bring all Italy down on him.',
        cites: [['lewisFashoda'], ['prouty']] },
    ],
  },
};
