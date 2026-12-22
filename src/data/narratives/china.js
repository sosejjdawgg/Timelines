// Accounts and sources for the China lane. The format and the writing rules are at the
// top of ../narratives.js.

export const CHINA_NARRATIVES = {
  jiahu: {
    claims: {
      summary: [['zhangJiahu'], ['mcgovernJiahu']],
      dateNote: [['zhangJiahu']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Juzhong Zhang & others', title: 'The oldest playable flutes',
        text: 'The team tested a flute with seven holes and found that it gives notes close to a scale. One hole seems to have been corrected with a tiny second one.',
        cites: [['zhangJiahu']] },
      { kind: 'scholarship', tradition: 'Li Xueqin & others', title: 'The earliest writing?',
        text: 'Sixteen signs scratched on tortoise shells were compared with characters used five thousand years later. Most scholars think that they are marks and not writing.',
        cites: [['liJiahu']] },
      { kind: 'legend', tradition: 'Chinese tradition', title: 'Pipes cut to the phoenix’s song',
        text: 'Legend says that the Yellow Emperor sent Ling Lun to cut bamboo pipes and tune them to the calls of the phoenix.',
        cites: [['lushi']] },
    ],
  },

  erlitou: {
    claims: {
      summary: [['liuXu'], ['allanErlitou']],
      dateNote: [['liuXu']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Traditional history', title: 'The capital of the Xia',
        text: 'Sima Qian names a dynasty before the Shang, founded by Yu, who tamed the flood. Many Chinese archaeologists hold that the place and the date fit.',
        cites: [['nienhauser', 'Shiji 2'], ['liuXu']] },
      { kind: 'scholarship', tradition: 'Sarah Allan', title: 'A name we cannot use yet',
        text: 'Allan thinks that the Xia of the texts began as a myth of the Shang and was turned into history later. Erlitou was great, whatever it was called.',
        cites: [['allanErlitou']] },
      { kind: 'scholarship', tradition: 'Li Liu & Hong Xu', title: 'Two ways of asking',
        text: 'They set out why Chinese and Western scholars tend to disagree, and say that only writing found on the spot could settle it.',
        cites: [['liuXu']] },
    ],
  },

  'fu-hao': {
    claims: {
      summary: [['keightley'], ['linduff']],
      dateNote: [['linduff']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The oracle bones', title: 'Will Lady Hao’s childbirth be good?',
        text: 'The king asks about her battles, her toothache and her labour. One answer came true: it was “not good; it was a girl”.',
        cites: [['keightley']] },
      { kind: 'scholarship', tradition: 'Katheryn Linduff & others', title: 'An unusual woman, or a usual one?',
        text: 'Weapons and mirrors in the grave suggest links with the northern peoples. Scholars ask whether other royal wives also led armies.',
        cites: [['linduff']] },
      { kind: 'scholarship', tradition: 'Silence in the histories', title: 'Nobody remembered her',
        text: 'Sima Qian lists the Shang kings well but says nothing of her. Without the bones and the tomb she would be unknown.',
        cites: [['nienhauser', 'Shiji 3'], ['cambridgeAncient']] },
    ],
  },

  sanxingdui: {
    claims: {
      summary: [['bagley']],
      dateNote: [['bagley']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Robert Bagley', title: 'Another civilisation',
        text: 'Bagley argues that the find proves there were several great Bronze Age centres in China, not one that taught the rest.',
        cites: [['bagley']] },
      { kind: 'legend', tradition: 'The kings of Shu', title: 'The king with bulging eyes',
        text: 'Later Sichuan legends told of a first king, Cancong, whose eyes stuck out. Many have linked him with the masks.',
        cites: [['bagley']] },
      { kind: 'scholarship', tradition: 'Why were they broken?', title: 'Sacrifice, war or a change of gods',
        text: 'Everything was burned and smashed before it was buried in order. Scholars have thought of an offering, a conquest or a new dynasty clearing out the old.',
        cites: [['bagley']] },
    ],
  },

  songs: {
    claims: {
      summary: [['waleySongs']],
      dateNote: [['waleySongs'], ['cambridgeAncient']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Confucius', title: 'Let there be no evil in your thoughts',
        text: 'Confucius said that one line sums up all the Songs, and that whoever has not studied them has nothing to say.',
        cites: [['analects', '2.2; 16.13; 17.9']] },
      { kind: 'tradition', tradition: 'The Mao commentary', title: 'Lessons for a kingdom',
        text: 'For two thousand years the love songs were read as moral lessons. The ospreys stand for the virtue of a queen who is not jealous.',
        cites: [['waleySongs']] },
      { kind: 'scholarship', tradition: 'Marcel Granet', title: 'Songs of spring festivals',
        text: 'Granet heard in them boys and girls courting at country feasts, before scholars covered them with morals.',
        cites: [['granet']] },
    ],
  },

  'zhou-east': {
    claims: {
      summary: [['nienhauser', 'Shiji 4']],
      dateNote: [['nienhauser', 'Shiji 4'], ['liFeng']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Li Feng', title: 'A quarrel over the heir',
        text: 'Li Feng shows from bronzes and maps how a struggle over the succession joined with pressure from the west to bring down a state already weak.',
        cites: [['liFeng']] },
      { kind: 'legend', tradition: 'Sima Qian', title: 'Born of a dragon’s spittle',
        text: 'Bao Si is born to a palace girl who met a black lizard that had come from dragon foam. She never smiled until the beacons were lit.',
        cites: [['nienhauser', 'Shiji 4']] },
      { kind: 'polemic', tradition: 'The Book of Songs', title: '“Lovely Bao Si has destroyed it”',
        text: 'Poems of the time already blame the queen: clever men build cities, clever women pull them down.',
        cites: [['waleySongs', 'Mao 192; 264']] },
      { kind: 'scholarship', tradition: 'The bamboo annals from Tsinghua', title: 'No beacons at all',
        text: 'A history on bamboo of about 300 BC says that the king himself attacked his father-in-law’s state and was killed. It has no beacon fires.',
        cites: [['xinian']] },
    ],
  },

  sunzi: {
    claims: {
      summary: [['sawyer', 'Sun-tzu’s Art of War']],
      dateNote: [['sawyer']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Sima Qian', title: 'Drilling the king’s ladies',
        text: 'To prove his method Sunzi trains 180 palace women. When they giggle he beheads the king’s two favourites, and the rest obey.',
        cites: [['nienhauser', 'Shiji 65']] },
      { kind: 'scholarship', tradition: 'Mark Edward Lewis', title: 'A book without an author',
        text: 'Lewis and others think that it was written in the age of mass armies, by several hands, and given a famous name.',
        cites: [['lewisViolence']] },
      { kind: 'polemic', tradition: 'Confucian critics', title: 'War is not a trick',
        text: 'The thinker Xunzi answered that a kind ruler whose people love him cannot be beaten by deceit.',
        cites: [['xunzi', 'Ch. 15']] },
    ],
  },

  'shang-yang': {
    claims: {
      summary: [['nienhauser', 'Shiji 68'], ['pines']],
      dateNote: [['nienhauser', 'Shiji 68']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Sima Qian', title: 'A pole and fifty pieces of gold',
        text: 'To show that he kept his word he paid a man fifty gold pieces for moving a log. Sima Qian thought him by nature a cruel man all the same.',
        cites: [['nienhauser', 'Shiji 68']] },
      { kind: 'polemic', tradition: 'Confucian scholars', title: 'Laws without mercy',
        text: 'For later Confucians he was the model of what not to do: he set neighbours to spy on one another and made people behave like beasts of prey.',
        cites: [['lewisQin']] },
      { kind: 'scholarship', tradition: 'Yuri Pines', title: 'A thinker worth reading',
        text: 'Pines finds in the book a clear theory of how a state can make everyone want what it wants. It offered commoners noble rank for the heads of enemies.',
        cites: [['pines']] },
    ],
  },

  'qu-yuan': {
    claims: {
      summary: [['hawkes'], ['nienhauser', 'Shiji 84']],
      dateNote: [['hawkes']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Sima Qian', title: '“I alone am sober”',
        text: 'A fisherman asks why he does not go along with the world. All are drunk, he says; and clasping a stone he throws himself into the Miluo.',
        cites: [['nienhauser', 'Shiji 84'], ['hawkes']] },
      { kind: 'scholarship', tradition: 'David Hawkes & others', title: 'Who wrote the poems?',
        text: 'Hawkes gives him the great poem Li Sao but takes many others for later work. In the 1920s some scholars asked whether he had lived at all.',
        cites: [['hawkes'], ['schneider']] },
      { kind: 'legend', tradition: 'Other tales of the festival', title: 'For another drowned man',
        text: 'In Suzhou the boats were for the minister Wu Zixu, thrown into the river in a sack. Elsewhere they honoured the dutiful girl Cao E.',
        cites: [['schneider']] },
      { kind: 'scholarship', tradition: 'Laurence Schneider', title: 'A hero for every age',
        text: 'Schneider follows him from loyal minister to eccentric rebel to “people’s poet” under Mao.',
        cites: [['schneider']] },
    ],
  },

  changping: {
    claims: {
      summary: [['nienhauser', 'Shiji 73']],
      dateNote: [['nienhauser', 'Shiji 73']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Sima Qian', title: 'They were buried',
        text: 'The Qin general Bai Qi tricks the prisoners and kills them all, sparing 240 of the youngest to carry the news.',
        cites: [['nienhauser', 'Shiji 73']] },
      { kind: 'polemic', tradition: 'Bai Qi himself', title: 'I deserve to die',
        text: 'Ordered to kill himself three years later, he asks what crime he has done, and then remembers Changping.',
        cites: [['nienhauser', 'Shiji 73']] },
      { kind: 'polemic', tradition: 'Zhao’s mistake', title: 'Talking war on paper',
        text: 'Zhao had replaced a careful old general with Zhao Kuo, who knew only books. His own mother had begged the king not to send him.',
        cites: [['nienhauser', 'Shiji 81']] },
      { kind: 'scholarship', tradition: 'Historians on the figures', title: 'Too many to feed',
        text: 'Many doubt that one state could put 400,000 men in the field. The bones found so far show wounds, so some were killed before they were buried.',
        cites: [['lewisQin'], ['cambridgeAncient']] },
    ],
  },

  dujiangyan: {
    claims: {
      summary: [['sage'], ['nienhauser', 'Shiji 29']],
      dateNote: [['nienhauser', 'Shiji 29'], ['sage']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Steven Sage', title: 'Water for conquest',
        text: 'Sage shows that the works also served Qin’s armies: grain and boats from Sichuan helped it to swallow the south.',
        cites: [['sage']] },
      { kind: 'legend', tradition: 'Sichuan legend', title: 'A fight with the river god',
        text: 'Li Bing sits down to drink with the god who demands girls as brides. The two turn into bulls and fight, and Li Bing wins.',
        cites: [['sage']] },
      { kind: 'tradition', tradition: 'Local worship', title: 'Erlang, the lord’s son',
        text: 'A temple above the river honours Li Bing and his son Erlang, who is said to have chained the dragon. The histories name no such son.',
        cites: [['sage']] },
    ],
  },

  terracotta: {
    claims: {
      summary: [['portal'], ['sima', 'The Basic Annals of the First Emperor of Qin']],
      dateNote: [['portal']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Sima Qian', title: 'Rivers of mercury',
        text: 'He describes a tomb with a map of the world, seas of flowing mercury and crossbows set to kill thieves. He does not mention the clay army.',
        cites: [['sima', 'The Basic Annals of the First Emperor of Qin']] },
      { kind: 'polemic', tradition: 'Han scholars', title: 'A tyrant who burned books',
        text: 'They said that he burned the classics and buried 460 scholars alive. The story comes from the dynasty that replaced his, and is debated.',
        cites: [['sima', 'The Basic Annals of the First Emperor of Qin'], ['lewisQin']] },
      { kind: 'scholarship', tradition: 'Lukas Nickel', title: 'A Greek idea?',
        text: 'Nickel suggests that news of Greek statues reached Qin, since China had made no life-size figures before. Many Chinese archaeologists disagree.',
        cites: [['nickel']] },
      { kind: 'scholarship', tradition: 'Jane Portal & others', title: 'Faces from a kit',
        text: 'The heads were built from a small number of moulds and finished by hand. Each looks different, but they are types and not portraits.',
        cites: [['portal']] },
    ],
  },

  han: {
    claims: {
      summary: [['sima', 'The Basic Annals of Xiang Yu; The Basic Annals of Emperor Gaozu']],
      dateNote: [['sima', 'The Basic Annals of Emperor Gaozu']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Sima Qian', title: 'He knew how to use men',
        text: 'Asked why he had won, Liu Bang says that others planned, fed and fought better than he did, but that he could employ all three.',
        cites: [['sima', 'The Basic Annals of Emperor Gaozu']] },
      { kind: 'polemic', tradition: 'Xiang Yu', title: 'Heaven destroyed me',
        text: 'Trapped, with the enemy singing the songs of his own country, he says goodbye to his lady Yu and his horse, and says that it was no fault of his in war.',
        cites: [['sima', 'The Basic Annals of Xiang Yu']] },
      { kind: 'legend', tradition: 'The founder’s birth', title: 'Son of a dragon',
        text: 'His mother slept beside a lake, and his father saw a dragon over her in the storm.',
        cites: [['sima', 'The Basic Annals of Emperor Gaozu']] },
      { kind: 'scholarship', tradition: 'Mark Edward Lewis', title: 'Qin under another name',
        text: 'The Han blamed everything on Qin but kept its laws and offices, and softened them only slowly.',
        cites: [['lewisQin']] },
    ],
  },

  mawangdui: {
    claims: {
      summary: [['loeweWays']],
      dateNote: [['loeweWays']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Michael Loewe', title: 'The way to paradise',
        text: 'Loewe reads the silk as a map for her soul, up past two dragons to the gates of heaven.',
        cites: [['loeweWays']] },
      { kind: 'scholarship', tradition: 'Jerome Silbergeld', title: 'Be careful',
        text: 'Silbergeld warns that nobody of the time explains the painting, and that scholars fit it to texts written later.',
        cites: [['silbergeld']] },
      { kind: 'scholarship', tradition: 'What the tombs changed', title: 'Older books than we had',
        text: 'A son’s tomb held two copies of the Laozi with its halves in the other order, along with lost medical works and maps.',
        cites: [['cambridgeAncient'], ['loeweWays']] },
    ],
  },

  'sima-qian': {
    claims: {
      summary: [['durrant'], ['sima']],
      dateNote: [['durrant']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Sima Qian', title: 'Heavier than Mount Tai',
        text: '“A man has only one death. That death may be as weighty as Mount Tai, or it may be as light as a goose feather.”',
        cites: [['durrant']] },
      { kind: 'polemic', tradition: 'Later emperors and scholars', title: 'A book full of slander',
        text: 'Some at the Han court thought that he had used his history to insult the dynasty that maimed him.',
        cites: [['durrant']] },
      { kind: 'polemic', tradition: 'Ban Gu', title: 'He admired the wrong people',
        text: 'The historian Ban Gu praised his honesty but complained that he put Daoists before Confucius and gave space to bandits and rich men.',
        cites: [['durrant']] },
      { kind: 'scholarship', tradition: 'Stephen Durrant & others', title: 'Is the letter real?',
        text: 'The letter to Ren An is first found in a book two centuries later. The four authors do not agree about who wrote it.',
        cites: [['durrant']] },
    ],
  },

  'wang-mang': {
    claims: {
      summary: [['hanshu', 'Ch. 99']],
      dateNote: [['hanshu', 'Ch. 99']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Ban Gu', title: 'A thief of the throne',
        text: 'The Han historian calls him a hypocrite who wept on purpose, poisoned a child emperor and brought the world to ruin.',
        cites: [['hanshu', 'Ch. 99']] },
      { kind: 'scholarship', tradition: 'Hu Shih', title: 'A socialist emperor',
        text: 'In 1928 Hu Shih praised him as the first ruler to try state control of land and prices for the good of the poor, and as a man wronged by history.',
        cites: [['huShih']] },
      { kind: 'scholarship', tradition: 'Rudi Thomsen', title: 'A believer in old books',
        text: 'Thomsen sees a sincere Confucian who thought that copying a golden age could cure his own.',
        cites: [['thomsen']] },
      { kind: 'scholarship', tradition: 'The Yellow River', title: 'Beaten by a flood',
        text: 'The river changed its course during his rule. Hunger on the plain, more than his laws, may have made the armies that killed him.',
        cites: [['lewisQin']] },
    ],
  },

  'buddhism-china': {
    claims: {
      summary: [['houHanshu', 'Ch. 42; 88'], ['zurcher']],
      dateNote: [['zurcher'], ['houHanshu', 'Ch. 42']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Erik Zürcher', title: 'Foreign traders came first',
        text: 'Zürcher shows that the faith slipped in with merchants and monks from Central Asia, without any invitation from the throne.',
        cites: [['zurcher']] },
      { kind: 'legend', tradition: 'Emperor Ming’s dream', title: 'A golden man with a halo',
        text: 'Told that he has dreamed of a sage in the west called Buddha, the emperor sends envoys. Zürcher dates the tale to the 2nd or 3rd century.',
        cites: [['zurcher']] },
      { kind: 'polemic', tradition: 'Daoist writers', title: 'It was only Laozi',
        text: 'A Daoist book claimed that the old master Laozi had ridden west and turned into the Buddha to teach barbarians. Emperors had it banned and burned more than once.',
        cites: [['zurcher']] },
      { kind: 'polemic', tradition: 'Confucian critics', title: 'Sons without sons',
        text: 'Critics said that monks who shave their heads and leave their parents break the first duty of all, and that a foreign god had no place in China.',
        cites: [['zurcher']] },
    ],
  },

  paper: {
    claims: {
      summary: [['tsien'], ['houHanshu', 'Ch. 78']],
      dateNote: [['houHanshu', 'Ch. 78'], ['tsien']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Fan Ye', title: 'The paper of Marquis Cai',
        text: 'The official history says that silk was too dear and bamboo too heavy, and that everyone was soon using his paper.',
        cites: [['houHanshu', 'Ch. 78']] },
      { kind: 'scholarship', tradition: 'Tsien Tsuen-hsuin', title: 'He improved it',
        text: 'Scraps of hemp paper from tombs and watchtowers are older than Cai Lun. Tsien gives him credit for new materials and for winning the court’s support.',
        cites: [['tsien']] },
      { kind: 'legend', tradition: 'The prisoners of Talas', title: 'How paper went west',
        text: 'It is told that Chinese captives taken in battle in 751 taught Samarkand to make paper. Jonathan Bloom thinks that it was already known in Central Asia.',
        cites: [['bloom']] },
    ],
  },

  'yellow-turbans': {
    claims: {
      summary: [['decrespigny'], ['houHanshu', 'Ch. 71']],
      dateNote: [['houHanshu', 'Ch. 71']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Han court', title: 'Bandits like ants',
        text: 'The official history treats them as rebels who misled the people with charmed water and spells.',
        cites: [['houHanshu', 'Ch. 71']] },
      { kind: 'legend', tradition: 'Three Kingdoms', title: 'A book from an immortal',
        text: 'In the great novel an old man with green eyes gives Zhang Jue three scrolls and warns him to use them for good. Three heroes swear brotherhood to fight him.',
        cites: [['threeKingdoms', 'Ch. 1']] },
      { kind: 'tradition', tradition: 'Daoism', title: 'The Way of Great Peace',
        text: 'Terry Kleeman shows a movement of confession, healing and hope for a fairer world, close to the one from which today’s Daoist priests descend.',
        cites: [['kleeman']] },
      { kind: 'polemic', tradition: 'Chinese Marxist history', title: 'A peasant revolution',
        text: 'In the People’s Republic they were honoured among the great peasant risings that drove history on.',
        cites: [['decrespigny']] },
    ],
  },

  lanting: {
    claims: {
      summary: [['ledderose'], ['jinshu', 'Ch. 80']],
      dateNote: [['ledderose']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Lothar Ledderose', title: 'A model for ever',
        text: 'Ledderose shows how the Tang emperor’s love for it made Wang’s hand the measure of all later writing.',
        cites: [['ledderose']] },
      { kind: 'legend', tradition: 'How the emperor got it', title: 'Stolen from a monk',
        text: 'Emperor Taizong sends a scholar in disguise to win an old monk’s trust and take the scroll. It is said to have been buried with him.',
        cites: [['ledderose']] },
      { kind: 'scholarship', tradition: 'Guo Moruo', title: 'Not by Wang at all',
        text: 'In 1965 Guo argued that stones of the same years show a stiffer script, and that the text is too gloomy. Others have since defended it.',
        cites: [['ledderose']] },
    ],
  },

  'fei-river': {
    claims: {
      summary: [['jinshu', 'Ch. 79; 114']],
      dateNote: [['jinshu', 'Ch. 114'], ['rogersFei']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Book of Jin', title: 'Every bush a soldier',
        text: 'Beaten and fleeing, the northerners take the cry of cranes and the wind for the enemy. In the south Xie An gets the news and goes on with his game of chess.',
        cites: [['jinshu', 'Ch. 79; 114']] },
      { kind: 'scholarship', tradition: 'Michael Rogers', title: 'A battle made up later',
        text: 'Rogers argued that Tang writers enlarged a small fight in order to warn their own emperor against invading Korea.',
        cites: [['rogersFei']] },
      { kind: 'scholarship', tradition: 'Mark Edward Lewis & others', title: 'It was real enough',
        text: 'Most historians accept a serious defeat, since the northern state fell to pieces at once, but not the size of the armies.',
        cites: [['lewisEmpires']] },
    ],
  },

  'grand-canal': {
    claims: {
      summary: [['xiongSui'], ['suishu', 'Ch. 3; 24']],
      dateNote: [['xiongSui']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Tang historians', title: 'A tyrant’s pleasure trip',
        text: 'They tell of dragon boats four decks high pulled by thousands, and of women put to dig when the men ran out.',
        cites: [['suishu', 'Ch. 3; 24']] },
      { kind: 'scholarship', tradition: 'Victor Xiong', title: 'Bad press',
        text: 'Xiong weighs the hostile record and finds an able but reckless ruler. It was his wars in Korea, more than the canal, that broke him.',
        cites: [['xiongSui']] },
      { kind: 'polemic', tradition: 'The poet Pi Rixiu', title: 'Not such a small deed',
        text: 'A Tang poet wrote that everyone says the Sui fell because of this river, but that a thousand miles still depend on it. Without the dragon boats, he would rank with Yu the Great.',
        cites: [['xiongSui']] },
    ],
  },

  xuanzang: {
    claims: {
      summary: [['huili'], ['xuanzangRec']],
      dateNote: [['huili']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Huili', title: 'He would not turn back',
        text: 'His pupil tells how he lost his water in the desert, nearly died and went on west. Offered high office on his return, he asked only to translate.',
        cites: [['huili']] },
      { kind: 'legend', tradition: 'Journey to the West', title: 'With a monkey, a pig and a river ogre',
        text: 'In the novel the monk is timid and often in tears, and Monkey does the fighting against demons who want to eat him.',
        cites: [['journeyWest']] },
      { kind: 'scholarship', tradition: 'Max Deeg', title: 'A misunderstood text',
        text: 'Deeg traces how Western scholars of the 19th century mined the Record for facts about India. He asks that it be read again for what it was, a work written for a Chinese emperor.',
        cites: [['deeg']] },
      { kind: 'polemic', tradition: 'The Biography’s own hint', title: 'He left against the law',
        text: 'It says that travel abroad was forbidden and that he was nearly arrested. Étienne de la Vaissière shows that even the year in which he set out is disputed.',
        cites: [['huili'], ['vaissiere']] },
    ],
  },

  'wu-zetian': {
    claims: {
      summary: [['rothschild'], ['jiuTangshu', 'Ch. 6']],
      dateNote: [['jiuTangshu', 'Ch. 6'], ['zizhi', 'Ch. 204']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'N. Harry Rothschild', title: 'She used every tradition',
        text: 'Rothschild shows a skilled politician who drew on Confucian mothers, Daoist goddesses and Buddhist kings to do what no woman had done.',
        cites: [['rothschild']] },
      { kind: 'polemic', tradition: 'Sima Guang', title: 'She killed her own child',
        text: 'He writes that she smothered her baby daughter to put the blame on the empress. The oldest records say only that the child died suddenly.',
        cites: [['zizhi', 'Ch. 199'], ['rothschild']] },
      { kind: 'tradition', tradition: 'Buddhist monks at her court', title: 'The Buddha foretold her',
        text: 'A commentary on the Great Cloud Sutra said that a goddess would be reborn as a woman ruler. She had copies sent to every prefecture.',
        cites: [['forte']] },
      { kind: 'polemic', tradition: 'Luo Binwang', title: 'Snake and wolf',
        text: 'A famous rebel letter says that she has the heart of a viper and the nature of a wolf. She is said to have asked why so good a writer had not been given a post.',
        cites: [['zizhi', 'Ch. 203']] },
    ],
  },

  'li-bai': {
    claims: {
      summary: [['owen'], ['hungDuFu']],
      dateNote: [['hungDuFu']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'William Hung', title: 'Three meetings at most',
        text: 'Hung pieces the friendship together from the poems. Du Fu wrote many about Li Bai, who left only two or so that are surely to him.',
        cites: [['hungDuFu']] },
      { kind: 'scholarship', tradition: 'Stephen Owen', title: 'Du Fu was hardly known',
        text: 'Owen notes that in his lifetime few thought Du Fu a great poet. The famous pair was made by later readers.',
        cites: [['owen']] },
      { kind: 'legend', tradition: 'Li Bai’s death', title: 'Reaching for the moon',
        text: 'He is said to have drowned, drunk in a boat, trying to embrace the moon in the water. He seems in fact to have died of illness.',
        cites: [['owen']] },
    ],
  },

  'an-lushan': {
    claims: {
      summary: [['pulleyblank'], ['jiuTangshu', 'Ch. 200']],
      dateNote: [['pulleyblank'], ['jiuTangshu', 'Ch. 200']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Edwin Pulleyblank', title: 'Trouble long prepared',
        text: 'Pulleyblank traces it to frontier armies loyal to their generals, and to a chief minister who preferred foreign commanders without friends at court.',
        cites: [['pulleyblank']] },
      { kind: 'legend', tradition: 'Bai Juyi', title: 'The song of lasting sorrow',
        text: 'In the most famous telling a wizard finds Yang Guifei on an island of immortals. She sends half a hairpin to the emperor who still weeps for her.',
        cites: [['baiJuyi']] },
      { kind: 'polemic', tradition: 'Traditional moralists', title: 'A woman’s beauty ruined the state',
        text: 'Many blamed Yang Guifei and her family. Others said that this let the emperor off too lightly.',
        cites: [['zizhi', 'Ch. 217–218']] },
      { kind: 'scholarship', tradition: 'C. P. Fitzgerald & others', title: 'The missing millions',
        text: 'Fitzgerald showed in the 1930s that the fall in the census reflects a broken tax office. The figure still turns up in lists of the deadliest wars.',
        cites: [['fitzgeraldPop']] },
    ],
  },

  song: {
    claims: {
      summary: [['songshi', 'Ch. 1'], ['kuhn']],
      dateNote: [['songshi', 'Ch. 1']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The History of Song', title: 'They forced it on him',
        text: 'He wakes to find his officers at the door with drawn swords and the robe, and makes them swear to harm nobody in the capital.',
        cites: [['songshi', 'Ch. 1']] },
      { kind: 'polemic', tradition: 'Doubters', title: 'Who had a yellow robe ready?',
        text: 'Many readers have smiled at so well-prepared a surprise. He took the throne from a boy of seven whose father had trusted him.',
        cites: [['mote'], ['kuhn']] },
      { kind: 'legend', tradition: 'Candle shadows and axe sounds', title: 'Did his brother kill him?',
        text: 'He died suddenly in 976 after a night with his brother, who then took the throne. Servants were said to have seen shadows and heard an axe.',
        cites: [['mote']] },
      { kind: 'scholarship', tradition: 'Dieter Kuhn', title: 'The price of peace',
        text: 'Kuhn admires a state run by scholars, but shows that it paid its northern neighbours in silk and silver.',
        cites: [['kuhn']] },
    ],
  },

  'gunpowder-china': {
    claims: {
      summary: [['needhamGun']],
      dateNote: [['needhamGun']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Joseph Needham', title: 'Born from the search for long life',
        text: 'A Daoist book warns that those who heated sulphur, realgar and saltpetre with honey burned their hands, their faces and their houses.',
        cites: [['needhamGun']] },
      { kind: 'scholarship', tradition: 'Tonio Andrade', title: 'They did not just make fireworks',
        text: 'Andrade buries the old idea that the Chinese used it only for show. Song and Jin armies fought with bombs, rockets and early guns.',
        cites: [['andradeGun']] },
      { kind: 'polemic', tradition: 'The European claim', title: 'Friar Berthold’s discovery',
        text: 'Germans long credited a monk, Berthold the Black. Needham found no good evidence that he lived.',
        cites: [['needhamGun']] },
      { kind: 'scholarship', tradition: 'When was the manual written?', title: 'A later copy',
        text: 'The oldest surviving edition of the Wujing Zongyao is from the Ming. Scholars check that its recipes have not been touched up.',
        cites: [['needhamGun']] },
    ],
  },

  'shen-kuo': {
    claims: {
      summary: [['shenKuo']],
      dateNote: [['shenKuo'], ['sivin']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Shen Kuo', title: 'It always points a little to the east',
        text: 'He says that diviners rub a needle on a lodestone, and that hung from a silk thread it does not point exactly south.',
        cites: [['shenKuo']] },
      { kind: 'scholarship', tradition: 'Nathan Sivin', title: 'Not a modern scientist',
        text: 'Sivin warns against picking out his “discoveries”. In the same book Shen writes of omens, magic and marvels.',
        cites: [['sivin']] },
      { kind: 'polemic', tradition: 'His political enemies', title: 'A man who could not be trusted',
        text: 'Shen backed the unpopular reforms of Wang Anshi and was dismissed after a defeat by the Tanguts. A later story says that he informed on the poet Su Shi.',
        cites: [['mote']] },
    ],
  },

  jingkang: {
    claims: {
      summary: [['songshi', 'Ch. 23'], ['ebreyHui']],
      dateNote: [['songshi', 'Ch. 23'], ['ebreyHui']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Patricia Ebrey', title: 'Not simply a bad emperor',
        text: 'Ebrey defends Huizong, a fine painter and calligrapher. He made mistakes, but no Song army could have held the Jurchen.',
        cites: [['ebreyHui']] },
      { kind: 'polemic', tradition: 'Song historians', title: 'Six traitors',
        text: 'They blamed the ruin on the minister Cai Jing, the eunuch Tong Guan and others, who drained the people to build a garden of rocks for the emperor.',
        cites: [['songshi', 'Ch. 22–23']] },
      { kind: 'polemic', tradition: 'The Jin view', title: 'The Song broke their word',
        text: 'The two had been allies against the Liao. The Jurchen complained that the Song had failed to pay, and had sheltered a Jin rebel.',
        cites: [['franke']] },
      { kind: 'legend', tradition: 'Tales of the captives', title: 'The Muddled Virtue Duke',
        text: 'The two emperors were given mocking titles and sent to the far north. Later books told of princesses sold by weight; how much is true is hard to say.',
        cites: [['ebreyHui']] },
    ],
  },

  'yue-fei': {
    claims: {
      summary: [['songshi', 'Ch. 365'], ['mote']],
      dateNote: [['songshi', 'Ch. 365'], ['wilhelm']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Yue Fei’s grandson', title: 'Loyal to the end',
        text: 'Most of what we know comes from a life written by his grandson to clear his name. The official history copied it.',
        cites: [['songshi', 'Ch. 365'], ['wilhelm']] },
      { kind: 'polemic', tradition: 'Qin Hui', title: '“Perhaps there was something”',
        text: 'Asked what the crime was, the minister Qin Hui answered with three words that still mean a made-up charge in Chinese.',
        cites: [['songshi', 'Ch. 365']] },
      { kind: 'scholarship', tradition: 'Frederick Mote', title: 'The emperor wanted peace',
        text: 'Mote stresses that Emperor Gaozong had good reasons to fear generals with private armies, and that the south could hardly have won back the north.',
        cites: [['mote']] },
    ],
  },

  'zhu-xi': {
    claims: {
      summary: [['gardnerZhu']],
      dateNote: [['gardnerZhu'], ['bol']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Daniel Gardner', title: 'From empire to the self',
        text: 'Gardner shows how the choice turned readers from rites and laws to human nature and how to improve it.',
        cites: [['gardnerZhu']] },
      { kind: 'polemic', tradition: 'The Song court', title: 'False learning',
        text: 'In the 1190s his teaching was banned, and an official called for his head. He died in disgrace in 1200, and was honoured nine years later.',
        cites: [['bol']] },
      { kind: 'polemic', tradition: 'Wang Yangming', title: 'Stop looking at bamboo',
        text: 'The Ming thinker Wang tried to follow Zhu and stared at bamboo for seven days until he fell ill. He then taught that the truth is in one’s own mind.',
        cites: [['bol']] },
      { kind: 'polemic', tradition: 'Reformers of 1919', title: 'Down with Confucius and sons',
        text: 'Writers of the May Fourth years blamed this kind of Confucianism for bound feet, obedient sons and a stiff society.',
        cites: [['chowMay']] },
    ],
  },

  genghis: {
    claims: {
      summary: [['secretHistory'], ['ratchnevsky']],
      dateNote: [['secretHistory', '§202'], ['ratchnevsky']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Secret History', title: 'Born with a blood clot in his hand',
        text: 'The Mongols’ own story gives him a blue-grey wolf for an ancestor. It does not hide that he killed his half-brother and was afraid of dogs.',
        cites: [['secretHistory', '§1; 59; 66; 77']] },
      { kind: 'polemic', tradition: 'A Khwarazmian envoy', title: 'Bones like a white hill',
        text: 'An envoy who came soon afterwards told a Persian historian of a mountain of bones outside the city and of ground greasy with human fat.',
        cites: [['juzjani']] },
      { kind: 'tradition', tradition: 'Mongolia', title: 'Father of the nation',
        text: 'His name was forbidden under Soviet influence. Since 1990 his face has been on banknotes and his statue on the steppe.',
        cites: [['weatherford']] },
      { kind: 'scholarship', tradition: 'Jack Weatherford', title: 'Maker of the modern world',
        text: 'Weatherford stresses trade, religious freedom and promotion by merit. Critics say that he passes over the dead too quickly.',
        cites: [['weatherford']] },
      { kind: 'scholarship', tradition: 'Paul Ratchnevsky', title: 'Between the two pictures',
        text: 'Ratchnevsky finds neither a monster nor a lawgiver of genius, but a patient builder of loyalties who destroyed whoever resisted.',
        cites: [['ratchnevsky']] },
    ],
  },

  'marco-polo': {
    claims: {
      summary: [['marcoPolo']],
      dateNote: [['woodPolo'], ['vogel']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Hans Ulrich Vogel', title: 'He was there',
        text: 'Vogel shows that his details of salt, paper money and taxes are exact, match Chinese records and are found in no other Western writer.',
        cites: [['vogel']] },
      { kind: 'scholarship', tradition: 'Frances Wood', title: 'Did he go at all?',
        text: 'Wood noted that he says nothing of the Great Wall, tea or bound feet, and that no Chinese source names him. She thought that he had used a Persian guidebook.',
        cites: [['woodPolo']] },
      { kind: 'legend', tradition: 'On his deathbed', title: 'I have not told half',
        text: 'Asked to take back his tall stories, he is said to have answered that he had not told half of what he saw.',
        cites: [['vogel']] },
      { kind: 'scholarship', tradition: 'Rustichello of Pisa', title: 'The other author',
        text: 'A writer of romances set the tale down in prison. Some battles and speeches follow the patterns of his Arthurian books.',
        cites: [['woodPolo'], ['marcoPolo']] },
    ],
  },

  ming: {
    claims: {
      summary: [['mingshi', 'Ch. 1–3'], ['mote']],
      dateNote: [['mingshi', 'Ch. 2']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Edward Farmer', title: 'A lawgiver for villages',
        text: 'Farmer studies the laws by which he tried to fix every household in its place and protect farmers from officials.',
        cites: [['farmer']] },
      { kind: 'polemic', tradition: 'His victims', title: 'Forty thousand in one case',
        text: 'Mote and others describe purges in which the friends, families and pupils of a suspect died with him. Officials were said to bid their families goodbye each morning.',
        cites: [['mote']] },
      { kind: 'legend', tradition: 'Folk legend', title: 'Turnips and mooncakes',
        text: 'People tell that the call to rise against the Mongols was hidden in mooncakes. No early source has it.',
        cites: [['mote']] },
      { kind: 'polemic', tradition: 'The Mongols', title: 'We only went home',
        text: 'The last Yuan emperor rode north to the steppe. His heirs went on calling themselves the Yuan for generations.',
        cites: [['franke'], ['mote']] },
    ],
  },

  'great-wall': {
    claims: {
      summary: [['waldron']],
      dateNote: [['waldron'], ['mingshi', 'Ch. 91']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Arthur Waldron', title: 'There is no single Great Wall',
        text: 'Waldron shows that the idea of one ancient wall, unbroken since the First Emperor, was made by Western travellers and then taken up in China.',
        cites: [['waldron']] },
      { kind: 'legend', tradition: 'Lady Meng Jiang', title: 'Her tears brought it down',
        text: 'She walks to the wall with winter clothes for her husband, finds that he has died building it, and weeps until the stones fall and show his bones.',
        cites: [['waldron']] },
      { kind: 'polemic', tradition: 'Ming critics', title: 'A waste of money',
        text: 'Some officials said that the wall ate up taxes and stopped nobody, and wanted trade with the Mongols or a real war.',
        cites: [['waldron']] },
      { kind: 'tradition', tradition: 'Modern China', title: 'A symbol of the nation',
        text: '“If you have not reached the Great Wall you are not a real man,” wrote Mao. After 1984 people gave money to restore it.',
        cites: [['waldron']] },
    ],
  },

  ricci: {
    claims: {
      summary: [['ricciJournal'], ['spenceRicci']],
      dateNote: [['ricciJournal']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Matteo Ricci', title: 'A friend from the Far West',
        text: 'He put on the silk robe of a scholar, learned the classics by heart and argued that the old Chinese had known the true God.',
        cites: [['ricciJournal']] },
      { kind: 'polemic', tradition: 'Chinese critics', title: 'A dangerous doctrine',
        text: 'Officials and monks wrote that it was absurd for the Lord of Heaven to be a criminal nailed to a cross, and that the Jesuits were spies.',
        cites: [['gernet']] },
      { kind: 'polemic', tradition: 'Other Catholic orders', title: 'He gave away too much',
        text: 'Franciscans and Dominicans said that he let converts go on bowing to ancestors and Confucius. Rome banned the rites in 1704 and 1715, and allowed them again in 1939.',
        cites: [['gernet']] },
      { kind: 'scholarship', tradition: 'Jacques Gernet', title: 'Two worlds of thought',
        text: 'Gernet argues that Chinese ideas of heaven and self were so unlike Christian ones that the two sides mostly misunderstood each other.',
        cites: [['gernet']] },
    ],
  },

  qing: {
    claims: {
      summary: [['wakeman'], ['mingshi', 'Ch. 24']],
      dateNote: [['wakeman'], ['mingshi', 'Ch. 24']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Manchus', title: 'We came to avenge your emperor',
        text: 'They buried the last Ming emperor with honour and said that they had taken the throne from bandits and not from the Ming.',
        cites: [['wakeman']] },
      { kind: 'polemic', tradition: 'Ming loyalists', title: 'Ten days at Yangzhou',
        text: 'A survivor’s diary tells of the slaughter that followed when Yangzhou resisted in 1645. Han men were ordered to shave their foreheads or lose their heads.',
        cites: [['struve']] },
      { kind: 'legend', tradition: 'Wu Sangui’s lady', title: 'All for one red face',
        text: 'A poem says that the general opened the pass in rage because the rebels had taken his concubine Chen Yuanyuan.',
        cites: [['wakeman']] },
      { kind: 'scholarship', tradition: 'Mark Elliott', title: 'They stayed Manchu',
        text: 'Elliott disputes the old view that the conquerors simply became Chinese. They kept their banners, their language and their sense of being different.',
        cites: [['elliottManchu']] },
    ],
  },

  koxinga: {
    claims: {
      summary: [['andradeLost'], ['croizier']],
      dateNote: [['andradeLost']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Tonio Andrade', title: 'Better led, and helped by the weather',
        text: 'Andrade finds that Chinese guns and drill were a match for the Dutch. A German deserter showed Koxinga where to place his cannon.',
        cites: [['andradeLost']] },
      { kind: 'polemic', tradition: 'The Dutch', title: 'A cruel siege and a neglected fort',
        text: 'Governor Coyett wrote a book blaming his superiors in Batavia. Dutch prints and a play showed the missionary Hambroek going back to his death.',
        cites: [['andradeLost']] },
      { kind: 'tradition', tradition: 'China, Taiwan and Japan', title: 'Three heroes in one',
        text: 'Ralph Croizier shows how Beijing honours a man who took back Taiwan, Taipei one who held out there, and Japan one with a Japanese mother.',
        cites: [['croizier']] },
      { kind: 'polemic', tradition: 'Taiwan’s first peoples', title: 'Another conqueror',
        text: 'The island already had its own peoples. Some joined Koxinga against the Dutch, but his soldiers’ farms took their land, and there was fighting.',
        cites: [['andradeLost']] },
    ],
  },

  'red-chamber': {
    claims: {
      summary: [['stone']],
      dateNote: [['stone'], ['yuStone']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'David Hawkes', title: 'A lost world remembered',
        text: 'Hawkes sees the author’s own family behind the novel, once rich servants of the emperor and then ruined.',
        cites: [['stone']] },
      { kind: 'scholarship', tradition: 'Hu Shih', title: 'Two authors',
        text: 'In 1921 Hu Shih argued that the last forty chapters were written by Gao E. The printers said that they had only pieced together old pages, and some scholars now believe them.',
        cites: [['yuStone']] },
      { kind: 'polemic', tradition: 'Mao Zedong', title: 'A book about class war',
        text: 'Mao said that he had read it five times as history. In 1954 a campaign was run against the scholar Yu Pingbo for missing its politics.',
        cites: [['yuStone']] },
      { kind: 'scholarship', tradition: 'Anthony Yu', title: 'Read it as fiction',
        text: 'Yu complains that hunting for real people and secret codes keeps readers from the thing itself: a story about desire and about stories.',
        cites: [['yuStone']] },
    ],
  },

  macartney: {
    claims: {
      summary: [['macartneyJ']],
      dateNote: [['macartneyJ'], ['hevia']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Lord Macartney', title: 'One knee, as to my own king',
        text: 'He says that he offered to kneel on one knee as he did for George III. He thought China an old, crazy ship that had been kept afloat by luck.',
        cites: [['macartneyJ']] },
      { kind: 'polemic', tradition: 'The Qianlong emperor', title: 'We have never valued ingenious articles',
        text: 'His letter praises the king’s humble spirit and refuses every request. Chinese records say that in the end the envoy did fall to his knees.',
        cites: [['hevia']] },
      { kind: 'scholarship', tradition: 'James Hevia', title: 'Two empires, two ceremonies',
        text: 'Hevia argues that neither side was blind. Each had its own way of ordering the world and tried to fit the other into it.',
        cites: [['hevia']] },
      { kind: 'scholarship', tradition: 'Henrietta Harrison', title: 'A famous letter, read wrongly',
        text: 'Harrison shows that the emperor was more worried about British power than the letter lets on, and that it was made famous after 1911 to mock the fallen Qing.',
        cites: [['harrisonQian']] },
    ],
  },

  taiping: {
    claims: {
      summary: [['spenceTaiping'], ['plattTaiping']],
      dateNote: [['plattTaiping']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Jonathan Spence', title: 'God’s Chinese son',
        text: 'Spence tells it from inside Hong’s mind: a failed student who found in a mission tract the key to his fever dream.',
        cites: [['spenceTaiping']] },
      { kind: 'polemic', tradition: 'Zeng Guofan', title: 'A war for Confucius',
        text: 'The general who beat them called on every educated man to defend the teaching of thousands of years against a foreign faith.',
        cites: [['plattTaiping']] },
      { kind: 'heresy', tradition: 'Protestant missionaries', title: 'This is not our gospel',
        text: 'Some first hoped for a Christian China. Those who met Hong in Nanjing were appalled by his claim to be the son of God and by his new scriptures.',
        cites: [['spenceTaiping']] },
      { kind: 'polemic', tradition: 'The Communist Party', title: 'Forerunners of the revolution',
        text: 'Mao’s China praised them for sharing land and opposing the Manchus. They are carved on the monument in Tiananmen Square.',
        cites: [['spenceTaiping']] },
      { kind: 'scholarship', tradition: 'Tobie Meyer-Fong', title: 'What it was like',
        text: 'Meyer-Fong turns from causes to the dead themselves: the unburied, the tattooed captives, and the families who searched for years.',
        cites: [['meyerFonong']] },
    ],
  },

  'summer-palace': {
    claims: {
      summary: [['ringmar'], ['hugoButler']],
      dateNote: [['ringmar']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Victor Hugo', title: 'Two bandits',
        text: '“One day two bandits entered the Summer Palace. One plundered, the other burned.” History, he says, will call them France and England.',
        cites: [['hugoButler']] },
      { kind: 'polemic', tradition: 'Lord Elgin', title: 'To punish the emperor and not the people',
        text: 'Some twenty of a party taken under a flag of truce had died after torture. Elgin said that burning the palace would strike only the emperor.',
        cites: [['ringmar']] },
      { kind: 'scholarship', tradition: 'Erik Ringmar', title: 'Barbarism of the civilised',
        text: 'Ringmar asks how men who believed in progress and free trade could do it, and thinks that awe at the place was part of the reason.',
        cites: [['ringmar']] },
      { kind: 'tradition', tradition: 'Modern China', title: 'Never forget',
        text: 'The ruins are kept as they are, to teach patriotism. The return of bronze heads from its fountain has been treated as a matter of national honour.',
        cites: [['ringmar']] },
    ],
  },

  boxers: {
    claims: {
      summary: [['esherick'], ['cohenBoxers']],
      dateNote: [['silbeyBoxer']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Joseph Esherick', title: 'Out of drought and village quarrels',
        text: 'Esherick traces it to one hungry province, to spirit possession and local opera, and to missionaries who took their converts’ side in court.',
        cites: [['esherick']] },
      { kind: 'polemic', tradition: 'Foreigners in Beijing', title: 'Fanatics',
        text: 'Letters from the siege speak of heathen madness. Missionaries mourned some two hundred of their own and many thousands of Chinese Christians.',
        cites: [['cohenBoxers'], ['silbeyBoxer']] },
      { kind: 'polemic', tradition: 'China’s reformers', title: 'Shame',
        text: 'Many modern-minded Chinese were as horrified as the foreigners, and called the Boxers superstitious bandits.',
        cites: [['cohenBoxers']] },
      { kind: 'polemic', tradition: 'Maoist history', title: 'Patriots against empire',
        text: 'In the Cultural Revolution they were heroes, and their girls’ troops, the Red Lanterns, were models for Red Guards.',
        cites: [['cohenBoxers']] },
      { kind: 'scholarship', tradition: 'Paul Cohen', title: 'Three kinds of truth',
        text: 'Cohen compares what historians explain, what people went through and what later ages made of it.',
        cites: [['cohenBoxers']] },
    ],
  },

  'may-fourth': {
    claims: {
      summary: [['chowMay']],
      dateNote: [['chowMay']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Chow Tse-tsung', title: 'An intellectual revolution',
        text: 'Chow counts far more than one day: several years in which China’s young questioned everything they had been taught.',
        cites: [['chowMay']] },
      { kind: 'polemic', tradition: 'The Communist Party', title: 'It began with us',
        text: 'Mao wrote that May Fourth opened the new revolution led by the working class. The party itself was founded in 1921.',
        cites: [['maoNewDem']] },
      { kind: 'polemic', tradition: 'Defenders of tradition', title: 'They threw out too much',
        text: 'Scholars such as those of the Critical Review said that China could learn from the West without cursing Confucius.',
        cites: [['chowMay']] },
      { kind: 'scholarship', tradition: 'Rana Mitter', title: 'One road among several',
        text: 'Mitter follows its spirit through the century and notes how much variety was lost when one party claimed it.',
        cites: [['mitter']] },
    ],
  },

  nanjing: {
    claims: {
      summary: [['tokyoJudgment'], ['rabe']],
      dateNote: [['tokyoJudgment'], ['wakabayashi']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Tokyo tribunal', title: 'Organised murder',
        text: 'The judges heard witnesses and burial records and found that more than 200,000 civilians and prisoners had been murdered, and about 20,000 women raped in the first month.',
        cites: [['tokyoJudgment']] },
      { kind: 'accepted', tradition: 'John Rabe', title: 'A German witness',
        text: 'A businessman and Nazi party member who ran the safety zone wrote down what he saw day by day, and wrote to Hitler to ask for help.',
        cites: [['rabe']] },
      { kind: 'polemic', tradition: 'Japanese denial', title: 'A claim that the evidence refutes',
        text: 'Some nationalist writers and politicians in Japan have said that it did not happen or was invented for propaganda. Historians, Japanese ones among them, reject this.',
        cites: [['yoshida']] },
      { kind: 'scholarship', tradition: 'Bob Wakabayashi & others', title: 'How the number is reached',
        text: 'Scholars differ over the area, the weeks and whether to count soldiers killed after surrender. Figures therefore run from tens of thousands to more than 300,000.',
        cites: [['wakabayashi']] },
      { kind: 'scholarship', tradition: 'Iris Chang', title: 'The forgotten holocaust',
        text: 'Chang’s book of 1997 brought the massacre to readers in the West. Specialists found errors in it but not in its main point.',
        cites: [['changNanking'], ['yoshida']] },
    ],
  },

  prc: {
    claims: {
      summary: [['dikotterLib'], ['yangJisheng']],
      dateNote: [['taylorChiang']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Communist Party', title: 'The people have stood up',
        text: 'The party’s own judgement of 1981 says that Mao’s merits come first and his errors second, and calls the Cultural Revolution a disaster.',
        cites: [['resolution81']] },
      { kind: 'polemic', tradition: 'The Republic of China', title: 'The government moved',
        text: 'Chiang Kai-shek’s government went on in Taipei as the rightful one, and held China’s seat at the United Nations until 1971.',
        cites: [['taylorChiang']] },
      { kind: 'scholarship', tradition: 'Yang Jisheng', title: 'A tombstone for my father',
        text: 'A Chinese journalist whose father starved used party archives to count about 36 million deaths. The book cannot be sold in mainland China.',
        cites: [['yangJisheng']] },
      { kind: 'scholarship', tradition: 'Frank Dikötter', title: 'Violence from the first day',
        text: 'Dikötter disputes the idea of a golden early period and puts the famine’s dead at 45 million or more. Others think his figures too high.',
        cites: [['dikotterLib'], ['dikotterFamine']] },
    ],
  },
};
