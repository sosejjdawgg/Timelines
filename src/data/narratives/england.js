// Accounts and sources for the England lane. The format and the writing rules are at the
// top of ../narratives.js.

export const ENGLAND_NARRATIVES = {
  'farmers-britain': {
    claims: {
      summary: [['rowleyConwy'], ['brace2019']],
      dateNote: [['brace2019']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Archaeology', title: 'Farmers arrive from the Continent',
        text: 'Ancient DNA shows that Britain’s first farmers descended largely from people who had moved across Europe from the Aegean, and that they mostly replaced the hunter-gatherers already here.',
        cites: [['brace2019']] },
      { kind: 'scholarship', tradition: 'Older archaeology', title: 'Or did the hunters take up farming?',
        text: 'Before DNA could be read, many archaeologists held that local hunter-gatherers adopted crops and animals for themselves through long contact across the Channel. Peter Rowley-Conwy argued instead for quick, patchy migration.',
        cites: [['rowleyConwy']] },
    ],
  },

  avebury: {
    claims: {
      summary: [['gillingsPollard'], ['burlAvebury']],
      dateNote: [['gillingsPollard']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Archaeology', title: 'A Neolithic gathering place',
        text: 'Archaeologists see Avebury as a ceremonial monument built and altered by many generations. What was done there is not known.',
        cites: [['gillingsPollard']] },
      { kind: 'legend', tradition: 'William Stukeley, 1743', title: 'A temple of the Druids',
        text: 'The antiquary William Stukeley drew the stones while villagers were breaking them up, and declared Avebury a Druid temple laid out as a serpent passing through a circle. His drawings are still used; the Druids lived some two thousand years too late.',
        cites: [['stukeleyAbury'], ['gillingsPollard']] },
    ],
  },

  'amesbury-archer': {
    claims: {
      summary: [['fitzpatrickArcher']],
      dateNote: [['fitzpatrickArcher']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Archaeology', title: 'A metalworker from abroad',
        text: 'The excavators read the cushion stone in the grave as a metalworker’s tool, and the oxygen in his teeth as a childhood spent in or near the Alps.',
        cites: [['fitzpatrickArcher']] },
      { kind: 'scholarship', tradition: 'Ancient DNA', title: 'A new people, or a new fashion?',
        text: 'Archaeologists long argued over whether Beaker pots spread by trade and fashion or with migrants. A 2018 DNA study found that in Britain about nine-tenths of the gene pool was replaced within a few hundred years; it did not find the same in Iberia.',
        cites: [['olalde2018']] },
    ],
  },

  uffington: {
    claims: {
      summary: [['milesUffington']],
      dateNote: [['milesUffington']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Archaeology', title: 'A Bronze Age or early Iron Age figure',
        text: 'Silt from the figure’s lowest layers was dated by luminescence after excavations in the 1990s, making it far older than most people had guessed.',
        cites: [['milesUffington']] },
      { kind: 'scholarship', tradition: 'Joshua Pollard', title: 'A horse that pulls the sun',
        text: 'Pollard argues that the horse was placed so that the midwinter sun seems to roll along the ridge and overtake it, like the sun-horses of Bronze Age art elsewhere in Europe.',
        cites: [['pollardHorse']] },
      { kind: 'legend', tradition: 'Berkshire folklore', title: 'King Alfred’s victory sign',
        text: 'A long-held local tradition said Alfred’s men cut the horse to mark his victory over the Danes at Ashdown in 871. Thomas Hughes retold it in 1859 in his account of the village “scouring”.',
        cites: [['hughesHorse']] },
    ],
  },

  'must-farm': {
    claims: {
      summary: [['knightMustFarm'], ['knightMustFarm2']],
      dateNote: [['knightMustFarm']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Archaeology', title: 'A settlement lost within a year of building',
        text: 'The timbers were still green and there was little rubbish beneath the houses, so the excavators conclude that the fire came within about a year of building.',
        cites: [['knightMustFarm']] },
      { kind: 'scholarship', tradition: 'Excavators', title: 'Accident or attack?',
        text: 'Nobody returned to pick up the valuables. The excavators set out both an accidental kitchen fire and a deliberate attack as possible causes, and say the evidence does not settle it.',
        cites: [['knightMustFarm2']] },
    ],
  },

  bath: {
    claims: {
      summary: [['frere'], ['tabSulis']],
      dateNote: [['frere']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Archaeology', title: 'A Roman spa on a British shrine',
        text: 'The spring already belonged to the British goddess Sulis. The Romans joined her to their own Minerva, and more than a hundred curse tablets ask her to punish thieves.',
        cites: [['tabSulis']] },
      { kind: 'legend', tradition: 'Geoffrey of Monmouth', title: 'King Bladud, the flying founder',
        text: 'Geoffrey’s 12th-century History says Bladud, a British king skilled in magic, made the hot baths, and died trying to fly over London. Later tellers added that the mud had cured him, and his pigs, of leprosy.',
        cites: [['geoffrey', 'Book 2, ch. 10']] },
    ],
  },

  carausius: {
    claims: {
      summary: [['eutropius', 'Book 9, chs. 21–22'], ['victorCaes', 'ch. 39']],
      dateNote: [['panegyrici', 'Panegyrics 8 and 10'], ['eutropius', 'Book 9, ch. 22']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Roman historians', title: 'A thief in command of the fleet',
        text: 'Eutropius says Carausius was accused of letting pirates raid first and then keeping what he took back from them, and that he seized power when Maximian ordered his death.',
        cites: [['eutropius', 'Book 9, ch. 21']] },
      { kind: 'polemic', tradition: 'Court orators', title: '“The pirate”',
        text: 'Speeches made to the emperors who fought him never use his name. They call him a pirate and describe his soldiers as barbarians.',
        cites: [['panegyrici', 'Panegyric 8']] },
      { kind: 'legend', tradition: 'Geoffrey of Monmouth', title: 'A British king',
        text: 'Geoffrey turns Carausius into a low-born Briton who tricks the Senate into giving him ships and has himself made king of the island.',
        cites: [['geoffrey', 'Book 5']] },
    ],
  },

  'end-roman-britain': {
    claims: {
      summary: [['zosimus', 'Book 6, chs. 5–10'], ['cleary']],
      dateNote: [['zosimus', 'Book 6, ch. 10']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Zosimus', title: 'Told to defend themselves',
        text: 'Zosimus says the Britons threw out Roman officials and armed themselves, and that Honorius then wrote to the cities telling them to see to their own safety.',
        cites: [['zosimus', 'Book 6, chs. 5 and 10']] },
      { kind: 'polemic', tradition: 'Gildas', title: 'A punishment for sin',
        text: 'The British monk Gildas tells it as a sermon: his people beg Rome for help with “groans”, are abandoned, and are ruined because of their own wickedness.',
        cites: [['gildas', 'On the Ruin of Britain, chs. 14–20']] },
      { kind: 'scholarship', tradition: 'E. A. Thompson', title: 'A peasants’ revolt',
        text: 'Thompson argued that those who expelled the officials were not city leaders but rebel peasants, like the Bagaudae of Gaul. Many historians have not been persuaded.',
        cites: [['thompsonBritain']] },
      { kind: 'scholarship', tradition: 'Archaeology', title: 'A collapse, not a farewell',
        text: 'Archaeologists point to what stopped: new coins, factory-made pots, nails and masonry all fail within about a generation, which hit ordinary people harder than any letter from Rome.',
        cites: [['cleary'], ['fleming']] },
    ],
  },

  arthur: {
    claims: {
      summary: [['gildas', 'On the Ruin of Britain, ch. 26'], ['nennius', 'ch. 56']],
      dateNote: [['gildas', 'On the Ruin of Britain, ch. 26'], ['nennius', 'ch. 56'], ['highamArthur']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Modern historians', title: 'A legend that cannot be traced to a man',
        text: 'Nicholas Higham, like most historians now, concludes that there is no good evidence for a historical Arthur. The battle of Badon itself is accepted, because Gildas wrote within living memory of it.',
        cites: [['highamArthur'], ['gildas', 'On the Ruin of Britain, ch. 26']] },
      { kind: 'legend', tradition: 'Geoffrey of Monmouth', title: 'The conqueror of Europe',
        text: 'In the 1130s Geoffrey gave Arthur a birth at Tintagel, a sword from Avalon, and a war against Rome itself. Nearly all later romances grow from his book.',
        cites: [['geoffrey', 'Books 8–11']] },
      { kind: 'legend', tradition: 'Historia Brittonum', title: 'Twelve battles',
        text: 'The 9th-century Historia Brittonum is the first to list Arthur’s battles, and says that at Badon he alone struck down 960 men in one charge.',
        cites: [['nennius', 'ch. 56']] },
      { kind: 'scholarship', tradition: 'Geoffrey Ashe', title: 'A real king behind him?',
        text: 'Ashe suggested that the memory of Riothamus, a “king of the Britons” who took an army to Gaul about 470, lies behind the story. It remains a minority view.',
        cites: [['asheArthur']] },
    ],
  },

  'sutton-hoo': {
    claims: {
      summary: [['bruceMitford'], ['carver']],
      dateNote: [['bruceMitford'], ['bede', 'Book 2, ch. 15']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Archaeology', title: 'Probably Rædwald',
        text: 'Rædwald of East Anglia, who died about 624 and whom Bede names as overlord of the southern kingdoms, fits the date and the wealth. The identification is widely accepted but not proved.',
        cites: [['carver'], ['bede', 'Book 2, chs. 5 and 15']] },
      { kind: 'scholarship', tradition: 'Early doubts', title: 'An empty grave?',
        text: 'No body was seen in 1939, and some thought the ship was a memorial. Later tests found phosphate where a body would have lain and dissolved in the acid soil.',
        cites: [['bruceMitford']] },
      { kind: 'scholarship', tradition: 'Helen Gittos', title: 'A soldier of Byzantium',
        text: 'Gittos argues that the eastern goods came home with East Anglian men who had fought in the Byzantine army in Syria in the 570s.',
        cites: [['gittos']] },
    ],
  },

  whitby: {
    claims: {
      summary: [['bede', 'Book 3, ch. 25'], ['stephenWilfrid', 'ch. 10']],
      dateNote: [['bede', 'Book 3, ch. 25']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Bede', title: 'Saint Peter’s keys',
        text: 'Wilfrid pleads the authority of Peter, who holds the keys of heaven, and Colmán that of Columba. Oswiu, smiling, says he will not contradict the doorkeeper.',
        cites: [['bede', 'Book 3, ch. 25'], ['stephenWilfrid', 'ch. 10']] },
      { kind: 'tradition', tradition: 'Ireland', title: 'Colmán goes home',
        text: 'Colmán would not give up the custom of his fathers. He left Lindisfarne with the Irish monks and some thirty English ones for the island of Inishbofin, off Ireland; Iona kept its own Easter for another half century.',
        cites: [['bede', 'Book 3, ch. 26; Book 4, ch. 4; Book 5, ch. 22']] },
      { kind: 'scholarship', tradition: 'Modern historians', title: 'Less of a turning point than Bede says',
        text: 'Historians note that southern Ireland already kept the Roman Easter, that politics between Oswiu and his son played a part, and that a single “Celtic Church” facing Rome never existed.',
        cites: [['mayrHarting'], ['bede', 'Book 3, ch. 25']] },
    ],
  },

  bede: {
    claims: {
      summary: [['bede', 'Preface; Book 5, chs. 23–24']],
      dateNote: [['bede', 'Book 5, ch. 24']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Tradition', title: 'The father of English history',
        text: 'Bede names his witnesses and asks readers to correct him, which is why he is honoured as the first English historian.',
        cites: [['bede', 'Preface']] },
      { kind: 'scholarship', tradition: 'Walter Goffart', title: 'A partisan in Northumbrian politics',
        text: 'Goffart argues that Bede shaped his history as one side of a quarrel over Bishop Wilfrid and who should run the Northumbrian church.',
        cites: [['goffart']] },
      { kind: 'scholarship', tradition: 'N. J. Higham', title: 'A story with a purpose',
        text: 'Higham reads the book as written to teach a king how to rule. Bede’s harsh words about the Britons, who would not preach to the English, are part of that design.',
        cites: [['highamBede']] },
    ],
  },

  offa: {
    claims: {
      summary: [['asser', 'ch. 14'], ['stenton']],
      dateNote: [['asser', 'ch. 14'], ['rayBapty']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Asser', title: 'Offa’s wall',
        text: 'Asser, writing a century later, says that Offa ordered a great dyke between Wales and Mercia from sea to sea.',
        cites: [['asser', 'ch. 14']] },
      { kind: 'scholarship', tradition: 'Field archaeology', title: 'Not from sea to sea',
        text: 'David Hill and Margaret Worthington could trace a continuous Offan dyke for only about 64 miles in the middle, facing Powys. Keith Ray and Ian Bapty argue for a longer and grander design.',
        cites: [['hillWorthington'], ['rayBapty']] },
      { kind: 'legend', tradition: 'Border folklore', title: 'Ears and gallows',
        text: 'George Borrow heard in the 1850s that the English once cut off the ears of any Welshman found east of the dyke, and that the Welsh hanged any Englishman found west of it.',
        cites: [['borrow']] },
    ],
  },

  'great-army': {
    claims: {
      summary: [['asc', 'Entries for 866–874'], ['asser', 'chs. 21–47']],
      dateNote: [['asc', 'Entry for 866']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Anglo-Saxon Chronicle', title: 'A great heathen army',
        text: 'The Chronicle says the army took winter quarters in East Anglia, was given horses, and made peace, before turning on Northumbria.',
        cites: [['asc', 'Entry for 866']] },
      { kind: 'legend', tradition: 'Norse saga', title: 'Ragnar’s sons take revenge',
        text: 'In the sagas Ivar the Boneless and his brothers invade because King Ælla of Northumbria threw their father, Ragnar Lodbrok, into a pit of snakes. English writers of the time say nothing of this.',
        cites: [['ragnarsons']] },
      { kind: 'scholarship', tradition: 'P. H. Sawyer', title: 'Hundreds, not thousands',
        text: 'Sawyer argued that Viking armies were small and that frightened monks inflated them. Dawn Hadley and Julian Richards answer that the winter camp at Torksey covered 55 hectares and held a moving town of warriors, traders and families.',
        cites: [['sawyerVikings'], ['hadleyRichards']] },
    ],
  },

  aethelflaed: {
    claims: {
      summary: [['asc', 'Mercian Register, 902–924'], ['clarksonAeth']],
      dateNote: [['asc', 'Mercian Register, 902–924']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Mercian Register', title: 'The Lady who built the boroughs',
        text: 'The Mercian annals list her fortresses year by year, and mourn four thegns dear to her who were killed inside the gates of Derby.',
        cites: [['asc', 'Mercian Register, 917']] },
      { kind: 'polemic', tradition: 'West Saxon Chronicle', title: 'Passed over in silence',
        text: 'The main Wessex version of the Chronicle barely notices her. F. T. Wainwright called it a “conspiracy of silence” to play down Mercia’s independence.',
        cites: [['wainwright']] },
      { kind: 'legend', tradition: 'Fragmentary Annals of Ireland', title: 'Bees at the walls of Chester',
        text: 'An Irish tale says that when Norsemen attacked Chester, her people poured boiling ale on them and then threw down all the beehives in the town.',
        cites: [['fragAnnals']] },
    ],
  },

  edgar: {
    claims: {
      summary: [['asc', 'Entry for 973'], ['stenton']],
      dateNote: [['asc', 'Entry for 973']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Standard history', title: 'Crowned at the age of priests',
        text: 'Frank Stenton thought Edgar waited until he was about thirty, the youngest age at which a priest could be ordained, before taking a coronation like a consecration.',
        cites: [['stenton']] },
      { kind: 'scholarship', tradition: 'Janet Nelson', title: 'A second crowning',
        text: 'Nelson argues that he must have been crowned already when he became king, and that Bath, with its Roman ruins, was a second ceremony to show him as emperor of Britain.',
        cites: [['nelsonRites']] },
      { kind: 'legend', tradition: 'John of Worcester', title: 'Eight kings at the oars',
        text: 'The Chronicle says six kings met Edgar at Chester and swore to be his allies. By the 12th century they had become eight, who rowed him along the Dee while he steered.',
        cites: [['asc', 'Entry for 973'], ['johnWorcester', 'Entry for 973']] },
      { kind: 'polemic', tradition: 'William of Malmesbury', title: 'A cruel and lustful king',
        text: 'William also passes on songs and stories that Edgar killed a rival for a woman and carried off a girl from a convent, though he praises his rule.',
        cites: [['malmesburyKings', 'Book 2']] },
    ],
  },

  maldon: {
    claims: {
      summary: [['maldonPoem'], ['asc', 'Entry for 991']],
      dateNote: [['maldonPoem'], ['asc', 'Entry for 991']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Old English poem', title: 'Courage shall be the greater',
        text: 'After Byrhtnoth falls, his old retainer Byrhtwold says: “Mind must be the harder, heart the keener, courage the greater, as our strength grows less.”',
        cites: [['maldonPoem', 'Lines 312–313']] },
      { kind: 'scholarship', tradition: 'J. R. R. Tolkien', title: 'Pride, and a fatal mistake',
        text: 'The poem says Byrhtnoth gave ground because of his ofermod. Tolkien read the word as overmastering pride and the poem as a rebuke to a lord who wasted his men; others take it as praise for great spirit.',
        cites: [['tolkienMaldon'], ['maldonPoem', 'Line 89']] },
      { kind: 'legend', tradition: 'Liber Eliensis', title: 'A fortnight’s battle',
        text: 'The monks of Ely, where Byrhtnoth was buried, later told how he fought the Danes for fourteen days and how they cut off his head, which the abbot replaced with a ball of wax.',
        cites: [['liberEliensis', 'Book 2, ch. 62']] },
    ],
  },

  cnut: {
    claims: {
      summary: [['asc', 'Entries for 1016–1017'], ['lawsonCnut']],
      dateNote: [['asc', 'Entry for 1016'], ['huntingdon', 'Book 6, ch. 17']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Anglo-Saxon Chronicle', title: 'Divided, then united',
        text: 'After the battle at Assandun, Cnut and Edmund Ironside shared the kingdom. Edmund died a few weeks later, and Cnut had all of it.',
        cites: [['asc', 'Entry for 1016']] },
      { kind: 'legend', tradition: 'Henry of Huntingdon', title: 'The king and the waves',
        text: 'Henry says Cnut set his throne on the shore, let the tide wet his feet, and told his court how empty the power of kings is. He never wore his crown again.',
        cites: [['huntingdon', 'Book 6, ch. 17']] },
      { kind: 'scholarship', tradition: 'M. K. Lawson', title: 'Could it have happened?',
        text: 'Lawson allows that a planned act of piety may lie behind the tale. The modern joke, that Cnut thought he could stop the sea, turns it upside down.',
        cites: [['lawsonCnut']] },
    ],
  },

  'westminster-abbey': {
    claims: {
      summary: [['vitaEdwardi'], ['asc', 'Entries for 1065–1066']],
      dateNote: [['asc', 'Entry for 1065'], ['vitaEdwardi']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Life of King Edward', title: 'A holy king and his church',
        text: 'The Life written for his queen describes the abbey’s great arches and says that Edward died commending his kingdom to Harold.',
        cites: [['vitaEdwardi']] },
      { kind: 'polemic', tradition: 'William of Poitiers', title: 'A crown already promised',
        text: 'The Conqueror’s chaplain does not deny the deathbed words. He says Edward had promised the crown to William years before, and that Harold had sworn to support him.',
        cites: [['poitiers', 'Book 1']] },
      { kind: 'scholarship', tradition: 'Stephen Baxter', title: 'A king who could not decide',
        text: 'Baxter argues that Edward used the succession to gain friends, promised too much, and so helped to cause the crisis of 1066.',
        cites: [['baxterEdward']] },
    ],
  },

  domesday: {
    claims: {
      summary: [['asc', 'Entry for 1085']],
      dateNote: [['asc', 'Entry for 1085']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Anglo-Saxon Chronicle', title: 'Not one ox, cow or pig left out',
        text: 'The chronicler reports the king’s “very deep discussion” with his council at Gloucester, and says it is shameful to tell how closely the land was searched.',
        cites: [['asc', 'Entry for 1085']] },
      { kind: 'scholarship', tradition: 'David Roffe', title: 'Two projects, not one',
        text: 'Roffe argues that the inquest of 1086 and the great book were separate, and that the book was made later, under William Rufus.',
        cites: [['roffe']] },
      { kind: 'scholarship', tradition: 'Sally Harvey', title: 'An instrument of tax and power',
        text: 'Harvey sees the survey as a harsh assessment meant to raise more money and to fix the new lords in their lands.',
        cites: [['harveyDomesday']] },
      { kind: 'legend', tradition: 'Folk etymology', title: 'The Day of Judgement',
        text: 'Richard FitzNigel wrote in the 1170s that the English called it Domesday because its judgements, like those of the Last Day, could not be changed.',
        cites: [['fitznigel', 'Book 1, ch. 16']] },
    ],
  },

  'white-ship': {
    claims: {
      summary: [['orderic', 'Book 12, ch. 26'], ['malmesburyKings', 'Book 5, ch. 419']],
      dateNote: [['orderic', 'Book 12, ch. 26'], ['malmesburyKings', 'Book 5, ch. 419']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Orderic Vitalis', title: 'Wine and a hidden rock',
        text: 'Orderic says passengers and crew were drunk and the crew boasted that they would overtake the king’s ship. One man, a butcher of Rouen, lived to tell it.',
        cites: [['orderic', 'Book 12, ch. 26']] },
      { kind: 'polemic', tradition: 'Moralising chroniclers', title: 'God’s judgement',
        text: 'Henry of Huntingdon and others wrote that the young nobles were drowned for their vices, sodomy above all.',
        cites: [['huntingdon', 'Book 7, ch. 32']] },
      { kind: 'scholarship', tradition: 'Victoria Chandler', title: 'Was it murder?',
        text: 'Chandler asks who gained from the wreck and raises the possibility of a plot. Judith Green and most historians accept an accident.',
        cites: [['chandlerShip'], ['greenHenry']] },
    ],
  },

  anarchy: {
    claims: {
      summary: [['asc', 'Entry for 1137'], ['gestaStephani']],
      dateNote: [['gestaStephani'], ['malmesburyNovella']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Peterborough Chronicle', title: 'Christ and his saints slept',
        text: 'The monks of Peterborough describe barons filling the land with castles and torturing people for their money for nineteen winters.',
        cites: [['asc', 'Entry for 1137']] },
      { kind: 'polemic', tradition: 'Gesta Stephani', title: 'Stephen’s side',
        text: 'This chronicle, mostly friendly to Stephen, paints Matilda as arrogant: she put on a harsh frown and drove the Londoners from her with threats.',
        cites: [['gestaStephani']] },
      { kind: 'tradition', tradition: 'William of Malmesbury', title: 'Matilda’s side',
        text: 'William wrote for her half-brother, Robert of Gloucester. For him the great fact is that Stephen and the barons had sworn an oath to accept Matilda, and broke it.',
        cites: [['malmesburyNovella']] },
      { kind: 'scholarship', tradition: 'Modern historians', title: 'How much anarchy?',
        text: 'The name was made popular by Victorian scholars. Later research shows that violence was bad in some regions and slight in others, and that government went on in much of the country.',
        cites: [['kingStephen']] },
    ],
  },

  becket: {
    claims: {
      summary: [['stauntonBecket'], ['barlowBecket']],
      dateNote: [['stauntonBecket']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Edward Grim', title: 'A martyr for the Church',
        text: 'Grim, whose arm was cut as he shielded the archbishop, wrote that Becket commended himself to God and said he was ready to die for the name of Jesus and the protection of the Church.',
        cites: [['stauntonBecket']] },
      { kind: 'polemic', tradition: 'Gilbert Foliot', title: '“You ran away”',
        text: 'Bishop Foliot of London, his rival, told Becket that he had bought his office and had deserted his own bishops in the quarrel. The churchmen were never all on Becket’s side.',
        cites: [['barlowBecket']] },
      { kind: 'polemic', tradition: 'Henry VIII', title: 'A rebel and traitor',
        text: 'A proclamation of 1538 declared that Becket had been no saint but a rebel to his prince. His shrine was destroyed and his name struck out of prayer books.',
        cites: [['tudorProcs', '16 November 1538']] },
      { kind: 'legend', tradition: 'Later tradition', title: '“This turbulent priest”',
        text: 'Grim has Henry rage at the “miserable drones and traitors” of his household. The famous line about a turbulent priest is first found in Robert Dodsley’s chronicle of 1740.',
        cites: [['mcgovernPriest'], ['stauntonBecket']] },
    ],
  },

  montfort: {
    claims: {
      summary: [['maddicott']],
      dateNote: [['maddicott']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Standard history', title: 'A step towards the Commons',
        text: 'The parliament of 1265 is remembered because towns as well as shires were asked to send men. Whether Montfort meant a principle by it, or only wanted friends, is argued over.',
        cites: [['maddicott']] },
      { kind: 'polemic', tradition: 'Jewish history', title: 'Massacre and cancelled debts',
        text: 'Montfort had expelled the Jews of Leicester, and his followers killed Jews in London, Worcester and elsewhere. Robin Mundill shows that he used the cancelling of debts to Jews for his own advantage.',
        cites: [['mundill']] },
      { kind: 'legend', tradition: 'Popular devotion', title: 'Saint Simon',
        text: 'People treated his grave at Evesham as a martyr’s shrine and a book of about two hundred miracles was compiled. The Pope had excommunicated him and he was never canonised.',
        cites: [['coxMontfort']] },
    ],
  },

  'edward-wales': {
    claims: {
      summary: [['prestwichEdward'], ['daviesConquest']],
      dateNote: [['brut'], ['daviesConquest']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Standard history', title: 'Conquest and settlement',
        text: 'Two campaigns, vast spending on castles and the Statute of Rhuddlan brought Gwynedd under the English crown and English criminal law.',
        cites: [['prestwichEdward']] },
      { kind: 'tradition', tradition: 'Wales', title: '“Then all Wales was cast to the ground”',
        text: 'The Welsh chronicle of the princes marks Llywelyn’s death with these words. In Wales he is remembered as Llywelyn the Last.',
        cites: [['brut'], ['daviesConquest']] },
      { kind: 'legend', tradition: 'Thomas Gray', title: 'The killing of the bards',
        text: 'A later legend says Edward had the Welsh bards put to death. Gray’s poem of 1757 made it famous, but there is no record of it from the time.',
        cites: [['grayBard'], ['daviesConquest']] },
    ],
  },

  bannockburn: {
    claims: {
      summary: [['barbour', 'Books 11–13']],
      dateNote: [['barbour', 'Books 11–13'], ['vitaEdII']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'John Barbour', title: 'Freedom won by the few',
        text: 'Barbour’s poem, written about sixty years later for a Scottish king, tells how Bruce split Henry de Bohun’s head with an axe before the battle began.',
        cites: [['barbour', 'Book 12']] },
      { kind: 'polemic', tradition: 'Life of Edward II', title: 'English pride punished',
        text: 'The English author blames the arrogance of the knights and the quarrel between the earls of Gloucester and Hereford, and compares the defeat with the Flemish victory at Courtrai.',
        cites: [['vitaEdII']] },
      { kind: 'scholarship', tradition: 'David Cornell', title: 'How big were the armies?',
        text: 'Barbour gives the English 100,000 men. Historians work from the king’s summonses and usually suggest well under 20,000, against perhaps 6,000 or 7,000 Scots.',
        cites: [['cornellBannock'], ['barbour', 'Book 11']] },
    ],
  },

  crecy: {
    claims: {
      summary: [['froissart', 'Book 1'], ['aytonCrecy']],
      dateNote: [['froissart', 'Book 1']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Jean Froissart', title: 'Let the boy win his spurs',
        text: 'Froissart says Edward III refused to send help to his hard-pressed son: “Let the boy win his spurs.” Only one account tells this.',
        cites: [['froissart', 'Book 1']] },
      { kind: 'polemic', tradition: 'French chroniclers', title: 'Betrayed by the Genoese',
        text: 'French writers put the blame on the hired Genoese crossbowmen, who fell back and were ridden down by their own side.',
        cites: [['froissart', 'Book 1'], ['aytonCrecy']] },
      { kind: 'scholarship', tradition: 'Modern historians', title: 'Longbows, ground and discipline',
        text: 'Andrew Ayton and Philip Preston argue that Edward chose and prepared his ground, and that experienced companies mattered as much as the bow. Whether his few guns did more than make a noise is disputed.',
        cites: [['aytonCrecy']] },
    ],
  },

  'black-death': {
    claims: {
      summary: [['horrox']],
      dateNote: [['horrox'], ['benedictow']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Medical history', title: 'Plague from the ports',
        text: 'The disease was plague, caused by the bacterium Yersinia pestis. DNA from London burials of 1348–50 has confirmed it.',
        cites: [['benedictow'], ['bos2011']] },
      { kind: 'legend', tradition: 'The Paris masters of medicine', title: 'A meeting of the planets',
        text: 'Asked by the French king, the medical faculty of Paris blamed a conjunction of Saturn, Jupiter and Mars in 1345, which had drawn up poisoned air.',
        cites: [['horrox']] },
      { kind: 'tradition', tradition: 'The English bishops', title: 'A punishment from God',
        text: 'Archbishop Zouche of York told his clergy that the plague was sent for people’s sins and could be turned away by prayer and processions.',
        cites: [['horrox']] },
      { kind: 'scholarship', tradition: 'Historians', title: 'How many died?',
        text: 'Older estimates put the loss in England at about a quarter to a third. Ole Benedictow argues for more than sixty per cent; many historians think that too high.',
        cites: [['benedictow']] },
    ],
  },

  'peasants-revolt': {
    claims: {
      summary: [['dobson']],
      dateNote: [['dobson']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Anonimalle Chronicle', title: 'Smithfield',
        text: 'Tyler asks the king for an end to serfdom, is insulted, draws a dagger and is cut down by the mayor. The boy king rides forward and tells the rebels to follow him instead.',
        cites: [['dobson', 'The Anonimalle Chronicle']] },
      { kind: 'polemic', tradition: 'Thomas Walsingham', title: 'A rising of beasts',
        text: 'The monk of St Albans, whose own abbey was attacked, calls the rebels madmen and tools of the devil, and blames the preacher John Ball.',
        cites: [['dobson', 'Thomas Walsingham']] },
      { kind: 'scholarship', tradition: 'Rodney Hilton', title: 'A movement for freedom',
        text: 'Hilton, a Marxist historian, saw a movement with clear aims, chiefly the end of serfdom and lordship, and set it beside peasant risings across Europe.',
        cites: [['hilton']] },
      { kind: 'scholarship', tradition: 'Steven Justice', title: 'The rebels could read',
        text: 'Justice studied the short English letters the rebels passed round and argued that they valued writing, and burned legal records because they understood them.',
        cites: [['justice']] },
    ],
  },

  chaucer: {
    claims: {
      summary: [['chaucerRiverside'], ['cooperChaucer']],
      dateNote: [['cooperChaucer']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Literary history', title: 'The father of English poetry',
        text: 'Chaucer’s pilgrims let a whole society speak in its own voices. More than eighty manuscripts of the tales survive.',
        cites: [['cooperChaucer']] },
      { kind: 'polemic', tradition: 'Chaucer’s own Retraction', title: 'The author repents',
        text: 'The last lines of the book ask Christ to forgive the writer for his “worldly vanities”, among them those of the Canterbury Tales that “sownen into synne”. Scholars disagree on how seriously to take it.',
        cites: [['chaucerRiverside', 'Canterbury Tales, Fragment X, lines 1081–1092']] },
      { kind: 'scholarship', tradition: 'Manuscript scholars', title: 'What order, and how unfinished?',
        text: 'The Host promises about 120 tales and only 24 exist. The manuscripts put them in different orders, and editors still argue over which Chaucer meant.',
        cites: [['cooperChaucer']] },
    ],
  },

  'wars-roses': {
    claims: {
      summary: [['pollardRoses']],
      dateNote: [['pollardRoses']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Standard history', title: 'Two houses, one throne',
        text: 'A weak king, a lost war in France and rival heirs of Edward III led great lords to fight for control of the crown and then for the crown itself.',
        cites: [['pollardRoses']] },
      { kind: 'legend', tradition: 'Shakespeare', title: 'Roses in the Temple garden',
        text: 'Shakespeare has the lords pick red and white roses to show their sides. The scene is his invention.',
        cites: [['shakespeare', 'Henry VI, Part 1, Act 2, scene 4']] },
      { kind: 'polemic', tradition: 'Tudor historians', title: 'God’s curse, lifted by the Tudors',
        text: 'Edward Hall presented the wars as decades of misery that began with the overthrow of Richard II and ended when Henry VII married Elizabeth of York.',
        cites: [['hall']] },
      { kind: 'scholarship', tradition: 'A. J. Pollard', title: 'How bad was it?',
        text: 'Pollard traces how historians swung from seeing national ruin to seeing brief campaigns that touched few people, and argues for something in between.',
        cites: [['pollardRoses']] },
    ],
  },

  caxton: {
    claims: {
      summary: [['hellinga'], ['painter']],
      dateNote: [['painter'], ['hellinga']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Standard history', title: 'England’s first printer',
        text: 'Caxton had learned to print at Cologne and issued the first book in English at Bruges, before setting up at Westminster in 1476.',
        cites: [['hellinga'], ['painter']] },
      { kind: 'legend', tradition: 'The Oxford claim', title: 'A press at Oxford in 1468?',
        text: 'An Oxford book bears the date 1468, and in the 17th century it was used to claim that Oxford printed first. The date is now taken as a misprint for 1478.',
        cites: [['painter']] },
      { kind: 'scholarship', tradition: 'Lotte Hellinga', title: 'A merchant before a scholar',
        text: 'Hellinga stresses that Caxton was a trader who chose books that would sell. He himself complained that English changed so fast he could not tell whether to write “egges” or “eyren”.',
        cites: [['hellinga']] },
    ],
  },

  'princes-tower': {
    claims: {
      summary: [['mancini']],
      dateNote: [['mancini'], ['pollardPrinces']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Most historians', title: 'Richard had them killed',
        text: 'The boys vanished while in Richard’s keeping, and rumours that he had killed them spread before he died. A. J. Pollard and most historians think him responsible, though it cannot be proved.',
        cites: [['pollardPrinces'], ['mancini']] },
      { kind: 'polemic', tradition: 'Thomas More', title: 'Smothered by Tyrell’s men',
        text: 'More says Sir James Tyrell had the boys smothered in their beds at Richard’s order and buried at the foot of a stair. He wrote thirty years later, under the Tudors.',
        cites: [['moreRichard']] },
      { kind: 'scholarship', tradition: 'Paul Murray Kendall', title: 'Suspect Buckingham',
        text: 'Kendall, defending Richard, thought the Duke of Buckingham had as good a reason and the chance.',
        cites: [['kendall']] },
      { kind: 'scholarship', tradition: 'Philippa Langley', title: 'They escaped',
        text: 'Langley argues from documents found on the Continent that both boys lived, and that the pretenders Lambert Simnel and Perkin Warbeck were who they claimed to be. Most academic historians are not convinced.',
        cites: [['langley']] },
    ],
  },

  bosworth: {
    claims: {
      summary: [['vergil'], ['rossRichard']],
      dateNote: [['kingRichardDna'], ['vergil']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Polydore Vergil', title: 'Killed fighting manfully',
        text: 'Even Vergil, who wrote for Henry VII, says Richard died “fighting manfully in the thickest press of his enemies”.',
        cites: [['rossRichard'], ['vergil']] },
      { kind: 'legend', tradition: 'Tudor legend', title: 'The crown in the hawthorn bush',
        text: 'It is said that Richard’s crown was found under a hawthorn and set on Henry’s head. The hawthorn became a Tudor badge, but early accounts of the battle do not mention the bush.',
        cites: [['rossRichard']] },
      { kind: 'polemic', tradition: 'Shakespeare', title: '“My kingdom for a horse!”',
        text: 'Shakespeare’s Richard is a hunchbacked murderer haunted by his victims. His skeleton shows a curved spine but no hunch or withered arm.',
        cites: [['shakespeare', 'Richard III, Act 5'], ['appleby']] },
      { kind: 'scholarship', tradition: 'Glenn Foard and Anne Curry', title: 'The battle was somewhere else',
        text: 'Metal-detector surveys found cannon shot and a silver-gilt boar badge about two miles from the hill where the battle had long been marked.',
        cites: [['foardCurry']] },
    ],
  },

  cabot: {
    claims: {
      summary: [['williamsonCabot']],
      dateNote: [['williamsonCabot'], ['jonesRuddock']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Letters of 1497', title: 'He has found the new island',
        text: 'A Venetian in London wrote home that Cabot had found land seven hundred leagues away and was now called the Great Admiral, dressed in silk, with the English running after him like mad.',
        cites: [['williamsonCabot', 'Lorenzo Pasqualigo to his brothers, 23 August 1497']] },
      { kind: 'scholarship', tradition: 'The John Day letter', title: 'Bristol men were there first?',
        text: 'A letter to Spain, found in the 1950s, says the land Cabot reached was “found and discovered in the past by the men from Bristol”. What they had found, and when, is unknown.',
        cites: [['williamsonCabot'], ['jonesRuddock']] },
      { kind: 'scholarship', tradition: 'Alwyn Ruddock', title: 'The voyage that came back',
        text: 'It was long assumed that Cabot was lost at sea in 1498. Ruddock claimed to have proof that he returned in 1500 after exploring the American coast, but had her notes destroyed; Evan Jones has been trying to find her evidence.',
        cites: [['jonesRuddock']] },
    ],
  },

  'cloth-gold': {
    claims: {
      summary: [['hall'], ['richardsonCloth']],
      dateNote: [['hall']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Edward Hall', title: 'A feast of friendship',
        text: 'Hall, a proud Englishman, lists every cloth and jewel, and the fountain that ran with wine for all comers.',
        cites: [['hall']] },
      { kind: 'tradition', tradition: 'A French account', title: 'The king who lost at wrestling',
        text: 'The memoirs of a French nobleman say Henry took Francis by the collar and challenged him to wrestle, and was thrown. English writers do not mention it.',
        cites: [['richardsonCloth']] },
      { kind: 'scholarship', tradition: 'Glenn Richardson', title: 'More than an empty show',
        text: 'The meeting is often called useless because war followed. Richardson argues that it was a serious attempt to make peace honourable for two warlike kings.',
        cites: [['richardsonCloth']] },
    ],
  },

  'anne-boleyn': {
    claims: {
      summary: [['ivesAnne'], ['lpHenry', 'vol. 10 (1536)']],
      dateNote: [['lpHenry', 'vol. 10 (1536)'], ['ivesAnne']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Eric Ives', title: 'Brought down by Cromwell',
        text: 'Ives argues that Anne was innocent and that Thomas Cromwell destroyed her because they had quarrelled over policy and the money from the monasteries.',
        cites: [['ivesAnne']] },
      { kind: 'scholarship', tradition: 'G. W. Bernard', title: 'Perhaps she was guilty',
        text: 'Bernard suggests that some of the charges may have been true, relying in part on a French poem written within weeks of her death. Few historians agree.',
        cites: [['bernardAnne']] },
      { kind: 'polemic', tradition: 'Nicholas Sander', title: 'A witch with six fingers',
        text: 'Writing in exile fifty years later, the Catholic Sander gave Anne a sixth finger, a projecting tooth and a swelling under her chin, and called her Henry’s own daughter.',
        cites: [['sander']] },
      { kind: 'tradition', tradition: 'John Foxe', title: 'A Protestant heroine',
        text: 'Foxe praised her as a friend of the gospel, and saw God’s verdict on her innocence in the reign of her daughter Elizabeth.',
        cites: [['foxe']] },
    ],
  },

  dissolution: {
    claims: {
      summary: [['knowlesOrders'], ['duffyAltars']],
      dateNote: [['knowlesOrders']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'David Knowles', title: 'A tired system swept away',
        text: 'Knowles, himself a monk, judged that there were too many houses with too little fervour, but that the king’s motive was money.',
        cites: [['knowlesOrders']] },
      { kind: 'polemic', tradition: 'Cromwell’s visitors', title: '“Manifest sin, vicious, carnal and abominable living”',
        text: 'The Act of 1536 justified the closures by the reports of royal visitors, who listed sexual sins and false relics. Historians treat their reports as a case for the prosecution.',
        cites: [['statutes', '27 Henry VIII, c. 28'], ['knowlesOrders']] },
      { kind: 'scholarship', tradition: 'Eamon Duffy', title: 'A living faith destroyed',
        text: 'Duffy argues that late medieval religion was popular and strong, and that the changes were forced on unwilling people.',
        cites: [['duffyAltars']] },
      { kind: 'tradition', tradition: 'The Pilgrimage of Grace', title: 'The North rises',
        text: 'In 1536 some 30,000 people marched under a banner of the Five Wounds of Christ and asked for the abbeys back. Henry promised pardon and then hanged the leaders.',
        cites: [['lpHenry', 'vol. 11 (1536)'], ['duffyAltars']] },
    ],
  },

  'mary-rose': {
    claims: {
      summary: [['marsdenRose'], ['lpHenry', 'vol. 20 (1545)']],
      dateNote: [['marsdenRose']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'A survivor’s story', title: 'Water through the gunports',
        text: 'The Emperor’s ambassador spoke to a Flemish survivor, who said that the ship heeled in the wind as she turned and the sea came in at the lowest gunports, left open after firing.',
        cites: [['lpHenry', 'vol. 20, part 1 (1545)'], ['marsdenRose']] },
      { kind: 'tradition', tradition: 'French accounts', title: 'Sunk by our guns',
        text: 'Martin du Bellay, a French officer, claimed that French galleys had sunk her. No clear shot damage has been found, though part of the hull is lost.',
        cites: [['marsdenRose']] },
      { kind: 'legend', tradition: 'The Carew family', title: 'A crew that would not obey',
        text: 'A Tudor life of Sir Peter Carew says that its hero’s uncle, commanding the ship, called out that he had “the sort of knaves whom he could not rule”.',
        cites: [['marsdenRose']] },
    ],
  },

  'jane-grey': {
    claims: {
      summary: [['queenJane'], ['ivesJane']],
      dateNote: [['queenJane'], ['ivesJane']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Older tradition', title: 'A girl used by ambitious men',
        text: 'The usual story makes Jane the victim of the Duke of Northumberland, who married her to his son and pushed the dying king into naming her.',
        cites: [['queenJane']] },
      { kind: 'scholarship', tradition: 'Eric Ives', title: 'Edward’s own choice',
        text: 'Ives argues that the plan was Edward VI’s, that Jane was the lawful heir under it, and that it was Mary who carried out a rebellion.',
        cites: [['ivesJane']] },
      { kind: 'tradition', tradition: 'John Foxe', title: 'A Protestant martyr',
        text: 'Foxe printed her letters and her last debate with a Catholic priest, and made her one of the best-loved figures of English Protestantism.',
        cites: [['foxe']] },
      { kind: 'polemic', tradition: 'Queen Mary’s government', title: 'A traitor',
        text: 'Jane was tried at Guildhall in November 1553 and convicted of treason for having signed herself “Jane the Queen”.',
        cites: [['queenJane']] },
    ],
  },

  elizabeth: {
    claims: {
      summary: [['nealeEliz'], ['haigh']],
      dateNote: [['nealeEliz']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'J. E. Neale', title: 'Good Queen Bess',
        text: 'Neale’s biography of 1934 gave the classic picture of a wise queen, loved by her people, who guided England to greatness.',
        cites: [['nealeEliz']] },
      { kind: 'polemic', tradition: 'Pope Pius V', title: '“The pretended queen of England”',
        text: 'A papal bull of 1570 declared Elizabeth a heretic and freed her subjects from obeying her. It made every English Catholic a suspect.',
        cites: [['regnans']] },
      { kind: 'scholarship', tradition: 'Christopher Haigh', title: 'A triumph of image',
        text: 'Haigh argues that her popularity was carefully staged, and that by the 1590s war, dear food and a queen who would not decide had worn it thin.',
        cites: [['haigh']] },
    ],
  },

  drake: {
    claims: {
      summary: [['fletcherDrake'], ['kelsey']],
      dateNote: [['fletcherDrake']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Drake’s chaplain', title: 'A voyage blessed by God',
        text: 'The account based on Francis Fletcher’s notes was published by Drake’s nephew to wake up “this dull or effeminate age”. It presents Drake as brave, just and devout.',
        cites: [['fletcherDrake']] },
      { kind: 'polemic', tradition: 'Spain', title: 'El Draque, the pirate',
        text: 'England and Spain were not at war. To the Spanish, whose towns and ships he robbed from Chile to Panama, Drake was a thief.',
        cites: [['kelsey']] },
      { kind: 'scholarship', tradition: 'Harry Kelsey', title: 'The queen’s pirate',
        text: 'Kelsey stresses Drake’s part in John Hawkins’ slaving voyages of the 1560s and the doubtful trial at which he had his fellow officer Thomas Doughty beheaded.',
        cites: [['kelsey']] },
    ],
  },

  'mary-scots': {
    claims: {
      summary: [['guyMary']],
      dateNote: [['guyMary']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'John Guy', title: 'A queen outplayed',
        text: 'Guy presents Mary as a capable ruler ruined by her lords and by William Cecil. She did agree in writing to Babington’s plot, in a letter Walsingham’s men had been waiting for.',
        cites: [['guyMary']] },
      { kind: 'polemic', tradition: 'George Buchanan', title: 'Adulteress and murderer',
        text: 'Buchanan, once her tutor, accused her of helping Bothwell to kill her husband Darnley, and printed the “casket letters” as proof. Mary said they were forged.',
        cites: [['buchanan']] },
      { kind: 'tradition', tradition: 'Catholic Europe', title: 'A martyr for the faith',
        text: 'Adam Blackwood’s book, printed within months, told France that she had been killed for her religion. She wore red, the colour of martyrs, to the block.',
        cites: [['blackwood'], ['guyMary']] },
    ],
  },

  shakespeare: {
    claims: {
      summary: [['shapiro1599']],
      dateNote: [['platter'], ['shapiro1599']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Scholarship', title: 'A playhouse built from another',
        text: 'In the winter of 1598 the company took down their old theatre in Shoreditch and carried its timbers over the river to build the Globe.',
        cites: [['shapiro1599']] },
      { kind: 'legend', tradition: 'The authorship question', title: 'Someone else wrote the plays',
        text: 'Since the 1850s Francis Bacon, Christopher Marlowe and others have been proposed as the true author. J. Thomas Looney put forward the Earl of Oxford in 1920. Nearly all scholars reject the idea.',
        cites: [['looney'], ['shapiroWill']] },
      { kind: 'scholarship', tradition: 'James Shapiro', title: 'Why people doubt',
        text: 'Shapiro argues that the doubts began when readers started to look for an author’s life in his works, which nobody had done in Shakespeare’s time. Payments, title pages and fellow actors all name the man from Stratford.',
        cites: [['shapiroWill']] },
    ],
  },

  'union-crowns': {
    claims: {
      summary: [['croft'], ['galloway']],
      dateNote: [['galloway']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Standard history', title: 'A smooth succession',
        text: 'Robert Cecil had prepared the way in secret letters. James was proclaimed within hours of Elizabeth’s death, and nobody fought about it.',
        cites: [['croft']] },
      { kind: 'polemic', tradition: 'The House of Commons', title: '“The ancient and famous name of England”',
        text: 'English members of Parliament would not accept the name Great Britain or a full union, fearing for their laws and their trade. James used the title by proclamation instead.',
        cites: [['galloway']] },
      { kind: 'tradition', tradition: 'Scotland', title: 'A kingdom without its king',
        text: 'Scots feared that their country would be ruled as a province. James promised to visit every three years and came back once.',
        cites: [['croft'], ['galloway']] },
    ],
  },

  gunpowder: {
    claims: {
      summary: [['nichollsPlot'], ['kingsBook']],
      dateNote: [['nichollsPlot']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Mark Nicholls', title: 'A real plot',
        text: 'From the surviving papers Nicholls concludes that a small group led by Robert Catesby did mean to blow up Parliament, and that the government was truly alarmed.',
        cites: [['nichollsPlot']] },
      { kind: 'tradition', tradition: 'John Gerard, SJ', title: 'A trap set by Cecil',
        text: 'In 1897 the Jesuit historian John Gerard argued that Robert Cecil knew of the plot early, or even made it, to ruin the Catholics. S. R. Gardiner answered him the same year.',
        cites: [['gerard'], ['gardinerPlot']] },
      { kind: 'polemic', tradition: 'The King’s Book', title: 'The devil’s work',
        text: 'The official account gave James himself the credit for guessing the secret from an anonymous letter, and tied the crime to the teaching of priests.',
        cites: [['kingsBook']] },
    ],
  },

  restoration: {
    claims: {
      summary: [['pepys', 'May–June 1660'], ['harrisRest']],
      dateNote: [['pepys', 'May 1660']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Pepys and the crowds', title: 'Bonfires and joy',
        text: 'Pepys saw the king land at Dover to “infinite” crowds, and bells rang across the country.',
        cites: [['pepys', '25 May 1660']] },
      { kind: 'polemic', tradition: 'John Milton', title: 'Going back to slavery',
        text: 'On the eve of the king’s return Milton begged the English not to put their necks back under the yoke. He went into hiding and his books were burned.',
        cites: [['milton']] },
      { kind: 'scholarship', tradition: 'Tim Harris', title: 'Joy did not last',
        text: 'Harris shows that people had wanted very different things from the king, and that quarrels over religion, Scotland and Ireland soon returned.',
        cites: [['harrisRest']] },
    ],
  },

  'great-plague': {
    claims: {
      summary: [['pepys', 'June–December 1665'], ['mootes']],
      dateNote: [['mootes']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Medical history', title: 'Plague, spread by fleas',
        text: 'It was plague, the last of a series that had returned since 1348. Bacterial DNA from a burial pit found under Liverpool Street confirmed it in 2016.',
        cites: [['mootes'], ['hartle']] },
      { kind: 'tradition', tradition: 'Thomas Vincent', title: 'God’s terrible voice',
        text: 'Vincent, a Puritan minister who stayed when others fled, preached that the plague and then the Fire were God’s punishment on a sinful city.',
        cites: [['vincent']] },
      { kind: 'legend', tradition: 'Daniel Defoe', title: 'An eyewitness who was not there',
        text: 'Defoe’s Journal of the Plague Year reads like a survivor’s memoir. He was about five in 1665 and wrote it in 1722 from records and other people’s memories.',
        cites: [['defoePlague'], ['mootes']] },
      { kind: 'legend', tradition: 'Popular belief', title: 'Did the Fire end it?',
        text: 'It is often said that the Great Fire burned the plague away. Deaths had already fallen, and the worst-hit suburbs did not burn.',
        cites: [['mootes']] },
    ],
  },

  newton: {
    claims: {
      summary: [['principia'], ['westfall']],
      dateNote: [['westfall']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'History of science', title: 'One law for heaven and earth',
        text: 'Halley asked Newton what curve a planet would follow under a pull that weakens with the square of distance. Newton said he had already worked it out: an ellipse.',
        cites: [['westfall']] },
      { kind: 'polemic', tradition: 'Robert Hooke', title: '“He had it from me”',
        text: 'Hooke claimed that he had given Newton the inverse-square idea. Newton was so angry that he threatened to hold back part of the book, and struck out most mentions of Hooke.',
        cites: [['westfall']] },
      { kind: 'polemic', tradition: 'G. W. Leibniz', title: 'A perpetual miracle',
        text: 'Leibniz objected that bodies pulling one another across empty space, with nothing between, was a return to magic.',
        cites: [['leibnizClarke']] },
      { kind: 'legend', tradition: 'William Stukeley', title: 'The apple',
        text: 'Newton told Stukeley in old age that the idea came to him when an apple fell in the garden. Nobody was told at the time, and it did not hit him on the head.',
        cites: [['stukeleyNewton']] },
    ],
  },

  'glorious-revolution': {
    claims: {
      summary: [['pincus'], ['macaulay']],
      dateNote: [['macaulay']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'T. B. Macaulay', title: 'A revolution to end revolutions',
        text: 'Macaulay praised it as peaceful, respectful of old rights, and the reason England escaped the upheavals of 1848.',
        cites: [['macaulay']] },
      { kind: 'scholarship', tradition: 'Jonathan Israel', title: 'A Dutch invasion',
        text: 'Israel points out that William came with a fleet about four times the size of the Spanish Armada, and that Dutch troops held London for months.',
        cites: [['israel1688']] },
      { kind: 'scholarship', tradition: 'Steve Pincus', title: 'A violent, modern revolution',
        text: 'Pincus argues that it was popular, violent and divisive, and that it set two rival plans for a modern state against each other.',
        cites: [['pincus']] },
      { kind: 'polemic', tradition: 'Jacobites', title: 'The rightful king driven out',
        text: 'To those who stayed loyal to James, William was a usurper. In Ireland the war lasted until 1691 and is remembered for the Boyne, Aughrim and Limerick.',
        cites: [['israel1688']] },
    ],
  },

  'bank-england': {
    claims: {
      summary: [['kynaston']],
      dateNote: [['kynaston']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Standard history', title: 'Money for the navy',
        text: 'The £1.2 million was raised in under two weeks. Lenders trusted Parliament’s promise to pay more than a king’s, so the state could borrow cheaply.',
        cites: [['kynaston']] },
      { kind: 'polemic', tradition: 'Its opponents', title: 'A plot by Whig financiers',
        text: 'Many Tory landowners saw the Bank as a machine for London money men and Dissenters. In 1696 they backed a rival Land Bank, which failed.',
        cites: [['kynaston'], ['pincus']] },
    ],
  },

  blenheim: {
    claims: {
      summary: [['chandlerMarl']],
      dateNote: [['chandlerMarl']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'David Chandler', title: 'Marlborough’s masterpiece',
        text: 'Chandler shows how the duke marched from the Low Countries to the Danube in secret, pinned the French in the villages and broke their centre.',
        cites: [['chandlerMarl']] },
      { kind: 'polemic', tradition: 'Robert Southey', title: '“But ’twas a famous victory”',
        text: 'In Southey’s poem an old man turns up a skull and cannot tell his grandchildren what the battle was for.',
        cites: [['southey']] },
      { kind: 'scholarship', tradition: 'John Lynn', title: 'Not the end of France',
        text: 'Lynn thinks its importance has been exaggerated: it saved Vienna, but the war went on for another nine years and Louis XIV was still on his throne.',
        cites: [['lynn']] },
    ],
  },

  'south-sea': {
    claims: {
      summary: [['daleCrash'], ['paulSouthSea']],
      dateNote: [['daleCrash']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Richard Dale', title: 'A true mania',
        text: 'Dale argues that buyers ignored sums that showed the shares were worth far less, and that investors acted irrationally.',
        cites: [['daleCrash']] },
      { kind: 'scholarship', tradition: 'Julian Hoppit', title: 'A crisis overblown',
        text: 'Hoppit finds little sign that the crash ruined the wider economy. Many of the best stories, such as a company “for an undertaking of great advantage, but nobody to know what it is”, came later or cannot be proved.',
        cites: [['hoppit']] },
      { kind: 'scholarship', tradition: 'Helen Paul', title: 'A real slaving company',
        text: 'Paul points out that the company was no mere bubble. It had the contract to ship enslaved Africans to Spanish America and carried tens of thousands.',
        cites: [['paulSouthSea']] },
    ],
  },

  culloden: {
    claims: {
      summary: [['pittock'], ['duffy45']],
      dateNote: [['pittock']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Standard history', title: 'An hour on the moor',
        text: 'Tired, hungry and outnumbered, the Jacobites charged across boggy ground into artillery and were broken.',
        cites: [['duffy45']] },
      { kind: 'scholarship', tradition: 'Murray Pittock', title: 'Not clansmen with swords',
        text: 'Pittock argues that the Jacobites were a modern army with muskets and cannon, that many were Lowlanders, and that the picture of wild Highlanders was useful to the winners.',
        cites: [['pittock']] },
      { kind: 'polemic', tradition: 'The Duke of Cumberland', title: '“No quarter”',
        text: 'The government side justified killing the wounded by claiming that the Jacobites had orders to give no quarter. The copy of the orders with those words is widely thought to have been tampered with.',
        cites: [['duffy45']] },
    ],
  },

  johnson: {
    claims: {
      summary: [['johnsonDict'], ['hitchings']],
      dateNote: [['hitchings']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Standard history', title: 'One man against an academy',
        text: 'The French Academy’s forty members took some forty years over theirs. Johnson, with six assistants, needed nine.',
        cites: [['hitchings']] },
      { kind: 'legend', tradition: 'Popular belief', title: 'The first English dictionary',
        text: 'It was not the first. Robert Cawdrey had published a small one in 1604. What Johnson added was scale and more than 110,000 quotations to show how words were used.',
        cites: [['hitchings']] },
      { kind: 'polemic', tradition: 'Noah Webster', title: 'No longer our standard',
        text: 'The American Webster complained that England’s taste was already corrupted, and that a new nation needed a language of its own.',
        cites: [['webster1789']] },
    ],
  },

  cook: {
    claims: {
      summary: [['beagleholeEnd']],
      dateNote: [['beagleholeEnd'], ['nugentCook']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Cook’s journal', title: 'A coast charted and claimed',
        text: 'Cook wrote that he had hoisted English colours and taken possession of the whole eastern coast in the name of King George III. His orders had told him to do so with the consent of the inhabitants.',
        cites: [['beagleholeEnd', '22 August 1770']] },
      { kind: 'tradition', tradition: 'Aboriginal Australia', title: 'They wanted us gone',
        text: 'Cook records two men who opposed the landing at Botany Bay and were shot at. Maria Nugent traces how Aboriginal people have told the story since, with Cook as the man who came without asking.',
        cites: [['nugentCook'], ['beagleholeEnd', '29 April 1770']] },
      { kind: 'scholarship', tradition: 'Earlier voyages', title: 'Not the first Europeans',
        text: 'Dutch ships had charted the north and west coasts from 1606 onwards. Cook knew their maps; the east coast was the missing part.',
        cites: [['beagleholeEnd']] },
    ],
  },

  ironbridge: {
    claims: {
      summary: [['allenIR'], ['mokyr']],
      dateNote: [['allenIR']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Robert Allen', title: 'Dear labour, cheap coal',
        text: 'Allen argues that machines were invented in Britain because wages there were high and coal was cheap, so it paid to replace people with engines.',
        cites: [['allenIR']] },
      { kind: 'scholarship', tradition: 'Joel Mokyr', title: 'Useful knowledge',
        text: 'Mokyr puts ideas first: an Enlightenment belief in improvement, and craftsmen and scientists who talked to one another.',
        cites: [['mokyr']] },
      { kind: 'scholarship', tradition: 'Eric Williams', title: 'Paid for by slavery',
        text: 'Williams, a historian from Trinidad, argued in 1944 that profits from slavery and sugar helped to pay for industry. How large that share was is still debated.',
        cites: [['williamsSlavery']] },
      { kind: 'scholarship', tradition: 'Charles Feinstein', title: 'Who gained?',
        text: 'Feinstein’s figures suggest that workers’ real wages rose by less than fifteen per cent between the 1780s and the 1850s, while hours, housing and health got worse.',
        cites: [['feinstein']] },
    ],
  },

  'america-lost': {
    claims: {
      summary: [['bailyn']],
      dateNote: [['jasanoff']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Bernard Bailyn', title: 'A fear of tyranny',
        text: 'Bailyn read the colonists’ pamphlets and concluded that they truly believed a plot against liberty was under way.',
        cites: [['bailyn']] },
      { kind: 'polemic', tradition: 'Samuel Johnson', title: '“Yelps for liberty”',
        text: 'Johnson, writing for the government, asked how it is that “we hear the loudest yelps for liberty among the drivers of negroes”.',
        cites: [['johnsonTax']] },
      { kind: 'tradition', tradition: 'The Loyalists', title: 'A civil war lost',
        text: 'About 60,000 people who had stayed loyal to the king, including thousands who had escaped slavery by joining the British, left for Canada, the Caribbean, Britain and Sierra Leone.',
        cites: [['jasanoff']] },
      { kind: 'tradition', tradition: 'Native nations', title: 'Allies given away',
        text: 'Britain signed over its Native allies’ lands to the United States without asking or even mentioning them in the treaty.',
        cites: [['jasanoff']] },
    ],
  },

  wollstonecraft: {
    claims: {
      summary: [['vindication']],
      dateNote: [['vindication'], ['taylorWoll']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Feminist history', title: '“Let us then try the effect of education”',
        text: 'Wollstonecraft says she does not wish women to have power over men, but over themselves.',
        cites: [['vindication', 'Ch. 4']] },
      { kind: 'polemic', tradition: 'Richard Polwhele', title: 'The “unsex’d” female',
        text: 'After her widower William Godwin published the story of her love affairs, the clergyman Polwhele held up her life and death as a warning. Her book was little praised in public for decades.',
        cites: [['polwhele'], ['taylorWoll']] },
      { kind: 'scholarship', tradition: 'Barbara Taylor', title: 'A religious radical',
        text: 'Taylor argues that modern readers miss how much the book rests on Wollstonecraft’s Christian belief that every soul must be free to improve itself.',
        cites: [['taylorWoll']] },
    ],
  },

  abolition: {
    claims: {
      summary: [['clarksonTrade'], ['drescher']],
      dateNote: [['williamsSlavery'], ['drescher']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Thomas Clarkson', title: 'A victory of conscience',
        text: 'Clarkson, who had ridden thousands of miles collecting evidence, told it as a river of good people, Quakers first, joining until it could not be stopped.',
        cites: [['clarksonTrade']] },
      { kind: 'scholarship', tradition: 'Eric Williams', title: 'Ended when it stopped paying',
        text: 'Williams argued that Britain gave up the trade only when the sugar islands were in decline, and that Victorian historians had flattered their country.',
        cites: [['williamsSlavery']] },
      { kind: 'scholarship', tradition: 'Seymour Drescher', title: 'Ended while it was profitable',
        text: 'Drescher replied with figures showing the slave economy still growing in 1807. On his view abolition cost Britain money and was driven by public opinion.',
        cites: [['drescher']] },
    ],
  },

  waterloo: {
    claims: {
      summary: [['barbero']],
      dateNote: [['barbero']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'British tradition', title: 'Wellington’s victory',
        text: 'William Siborne, who built a famous model of the field, told it as a British triumph with the Prussians arriving to finish the pursuit.',
        cites: [['siborne']] },
      { kind: 'tradition', tradition: 'Germany', title: 'The German victory',
        text: 'Peter Hofschröer argues that most of the men who beat Napoleon that day were Germans, in both armies, and that Wellington played down the Prussian share.',
        cites: [['hofschroer']] },
      { kind: 'polemic', tradition: 'Napoleon on St Helena', title: 'Betrayed by his marshals',
        text: 'In exile Napoleon blamed Grouchy, who did not come, and Ney, who charged too soon. Historians point out that his own orders to Grouchy were late and unclear.',
        cites: [['barbero']] },
    ],
  },

  peterloo: {
    claims: {
      summary: [['poolePeterloo'], ['bushPeterloo']],
      dateNote: [['bushPeterloo']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Robert Poole', title: 'An attack on a peaceful crowd',
        text: 'From hundreds of witness statements Poole shows an unarmed and orderly crowd cut down within minutes. M. L. Bush counted 18 deaths and over 650 injured.',
        cites: [['poolePeterloo'], ['bushPeterloo']] },
      { kind: 'polemic', tradition: 'The magistrates', title: 'A riot put down',
        text: 'The Manchester magistrates said the town was in danger and that the Riot Act had been read. The government sent them the Prince Regent’s thanks.',
        cites: [['poolePeterloo']] },
      { kind: 'scholarship', tradition: 'Robert Walmsley', title: 'A tragic muddle',
        text: 'Walmsley, defending the magistrate William Hulton, argued that nobody had planned it and that the cavalry panicked. E. P. Thompson and most later historians disagreed.',
        cites: [['walmsley']] },
      { kind: 'scholarship', tradition: 'Counting the crowd', title: 'How many came?',
        text: 'Reports of the time ran from 30,000 to 150,000, and sixty thousand is the usual round figure. M. L. Bush puts it nearer 50,000 and other recent estimates are lower still.',
        cites: [['bushPeterloo']] },
    ],
  },

  railway: {
    claims: {
      summary: [['thomasLMR'], ['wolmar']],
      dateNote: [['thomasLMR']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Standard history', title: 'The first modern railway',
        text: 'Two tracks, signals, a timetable, and locomotives doing all the main-line work: earlier lines had some of these, but not all.',
        cites: [['wolmar'], ['thomasLMR']] },
      { kind: 'polemic', tradition: 'Landowners and canal men', title: 'Noise, smoke and ruin',
        text: 'Lord Derby, Lord Sefton and the canal companies fought the bill. George Stephenson was mocked in committee for his surveying, and the first bill was lost.',
        cites: [['thomasLMR']] },
      { kind: 'scholarship', tradition: 'Christian Wolmar', title: 'Earlier claims',
        text: 'The Stockton and Darlington, opened in 1825, is often called first. Wolmar notes that for years its passengers were pulled by horses.',
        cites: [['wolmar']] },
    ],
  },

  'great-exhibition': {
    claims: {
      summary: [['auerbach'], ['hobhouse']],
      dateNote: [['auerbach']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Standard history', title: 'The world under glass',
        text: 'It paid its way through shilling days for working people, who came on excursion trains and behaved perfectly.',
        cites: [['auerbach']] },
      { kind: 'polemic', tradition: 'The King of Hanover', title: '“This trumpery”',
        text: 'The Queen’s uncle warned that foreign radicals would flood London. Others feared for the elms of Hyde Park, or simply hated the taste of the goods.',
        cites: [['auerbach'], ['hobhouse']] },
      { kind: 'scholarship', tradition: 'Jeffrey Auerbach', title: 'Many exhibitions in one',
        text: 'Auerbach argues that people saw what they wished in it: free trade, peace, British superiority, or a warning that foreign design was better.',
        cites: [['auerbach']] },
    ],
  },

  nightingale: {
    claims: {
      summary: [['bostridge']],
      dateNote: [['bostridge'], ['smallFN']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Mark Bostridge', title: 'The reformer behind the lamp',
        text: 'Bostridge argues that her greatest work came after the war, when she fought with statistics for clean hospitals and trained nurses.',
        cites: [['bostridge']] },
      { kind: 'scholarship', tradition: 'Hugh Small', title: 'A guilt she carried',
        text: 'Small argues that Scutari was the deadliest of the hospitals because of its drains, that she did not see it at the time, and that finding out led to her breakdown.',
        cites: [['smallFN']] },
      { kind: 'polemic', tradition: 'Lytton Strachey', title: 'A demon possessed her',
        text: 'Strachey replaced the gentle saint with a fierce, driven woman who worked her friends to death.',
        cites: [['strachey']] },
      { kind: 'tradition', tradition: 'Mary Seacole', title: 'Turned away',
        text: 'Seacole, a Jamaican healer, says she was refused as a nurse in London, asked herself whether it was because of her colour, and paid her own way to the Crimea.',
        cites: [['seacole', 'Ch. 8']] },
    ],
  },

  darwin: {
    claims: {
      summary: [['darwinOrigin'], ['browneDarwin']],
      dateNote: [['browneDarwin']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Biology', title: 'Natural selection',
        text: 'Darwin argued that more young are born than can live, that they vary, and that those better suited leave more young. Genetics has since explained how it works.',
        cites: [['darwinOrigin', 'Chs. 3–4']] },
      { kind: 'polemic', tradition: 'Bishop Wilberforce', title: 'Against the word of God',
        text: 'Samuel Wilberforce’s long review attacked the science first, then said that the idea could not be squared with man made in God’s image.',
        cites: [['wilberforceRev']] },
      { kind: 'tradition', tradition: 'Christian supporters', title: '“Just as noble a conception”',
        text: 'The clergyman Charles Kingsley wrote that it was as noble to believe that God made forms able to develop themselves. Darwin quoted him in the second edition.',
        cites: [['browneDarwin']] },
      { kind: 'scholarship', tradition: 'Alfred Russel Wallace', title: 'The other discoverer',
        text: 'Wallace’s essay reached Darwin in June 1858 and pushed him into print. Wallace later parted from him, holding that natural selection could not explain the human mind.',
        cites: [['browneDarwin']] },
    ],
  },

  somme: {
    claims: {
      summary: [['philpott'], ['priorWilson']],
      dateNote: [['priorWilson']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'William Philpott', title: 'A costly step to victory',
        text: 'Philpott argues that the battle wore down the German army and that the French share, often forgotten, went well.',
        cites: [['philpott']] },
      { kind: 'scholarship', tradition: 'Robin Prior and Trevor Wilson', title: 'Bad planning',
        text: 'Prior and Wilson blame Haig for aiming at a breakthrough and spreading his guns too thinly. They think the idea of all the infantry walking slowly forward in lines is largely a myth.',
        cites: [['priorWilson']] },
      { kind: 'scholarship', tradition: 'Gary Sheffield', title: 'An army learning',
        text: 'Sheffield sees a citizen army learning, at terrible cost, the methods that won in 1918.',
        cites: [['sheffieldSomme']] },
    ],
  },

  'votes-women': {
    claims: {
      summary: [['rpa1918'], ['ballReform']],
      dateNote: [['rpa1918']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Standard history', title: 'A reward for war work',
        text: 'Ministers said women had earned the vote in the factories. Yet the young women who had filled most of those jobs were left out until 1928.',
        cites: [['ballReform'], ['rpa1918']] },
      { kind: 'scholarship', tradition: 'Martin Pugh', title: 'Won before the war',
        text: 'Pugh argues that the peaceful suffragists had already won over most MPs before 1914, and that suffragette militancy did more to delay the vote than to win it.',
        cites: [['pughMarch']] },
      { kind: 'polemic', tradition: 'The Anti-Suffrage League', title: 'Women should not vote',
        text: 'Opponents, many of them women, held that politics rested on force and empire, which were men’s business. Lord Curzon, their president, told the Lords to let the bill through rather than fight the Commons.',
        cites: [['pughMarch'], ['ballReform']] },
    ],
  },

  'd-day': {
    claims: {
      summary: [['ellisWest'], ['beevor']],
      dateNote: [['ellisWest']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Standard history', title: 'The way back into Europe',
        text: 'The British official history counts 156,115 men landed by sea and air on the first day. It opened the western front that Stalin had asked for since 1941.',
        cites: [['ellisWest']] },
      { kind: 'tradition', tradition: 'Russia', title: 'The war was decided in the East',
        text: 'Soviet and Russian accounts stress that most German losses were on the eastern front. Richard Overy agrees that it was there that the German army was broken.',
        cites: [['overyRussia']] },
      { kind: 'scholarship', tradition: 'Antony Beevor', title: 'The price paid by Normandy',
        text: 'Beevor draws attention to the French civilians killed by Allied bombing, about 3,000 in the first two days alone, and to the ruin of Caen.',
        cites: [['beevor']] },
    ],
  },

  nhs: {
    claims: {
      summary: [['websterNHS']],
      dateNote: [['websterNHS']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Standard history', title: 'Bevan’s creation',
        text: 'Aneurin Bevan took over the hospitals, voluntary and municipal, and won over the consultants, by his own account, by stuffing their mouths with gold.',
        cites: [['websterNHS']] },
      { kind: 'polemic', tradition: 'The British Medical Association', title: '“State doctors”',
        text: 'Doctors voted heavily against joining in early 1948, fearing they would become civil servants. The Conservatives voted against the bill, saying they wanted a health service but not this one.',
        cites: [['websterNHS']] },
      { kind: 'scholarship', tradition: 'Charles Webster', title: 'How much was agreed already?',
        text: 'William Beveridge had assumed a health service in his report of 1942 and the wartime coalition had planned one. Webster argues that the nationalised form it took was Bevan’s, not a consensus.',
        cites: [['websterNHS'], ['beveridge']] },
    ],
  },

  'elizabeth-ii': {
    claims: {
      summary: [['strongCor']],
      dateNote: [['strongCor']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Edward Shils and Michael Young', title: 'A national communion',
        text: 'Two sociologists wrote at the time that the coronation was an act of “national communion” in which the country reaffirmed its values.',
        cites: [['shilsYoung']] },
      { kind: 'tradition', tradition: 'Scotland', title: 'Elizabeth the First',
        text: 'Scotland had never had an Elizabeth I. John MacCormick took the government to court over the number, and lost; a new pillar box marked “E II R” in Edinburgh was blown up.',
        cites: [['maccormick']] },
      { kind: 'scholarship', tradition: 'Roy Strong', title: 'An invented antiquity',
        text: 'Strong shows that much of the smooth modern ceremony dates from 1902 and after. Churchill’s cabinet first advised against letting the cameras in.',
        cites: [['strongCor']] },
    ],
  },
};
