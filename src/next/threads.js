// Threads: one scene leading to another across the map. Each step says how it led on from the scene
// before it, how sure that is, and where it comes from (keys from src/data/sources).
//
//   sure  'documented'  the sources say so
//         'likely'      most historians think so
//         'disputed'    a well-known story that historians doubt, or argue over
//         'echo'        no known link: the same idea, or its loss, seen again

export const LINK_SURE = {
  documented: 'Documented',
  likely: 'Likely',
  disputed: 'Disputed',
  echo: 'An echo, not a known link',
};

export const THREADS = [
  {
    id: 'paper', title: 'The road paper took',
    note: 'From a Chinese workshop to Luther’s door, in fourteen centuries.',
    steps: [
      { id: 'paper' },
      { id: 'talas', sure: 'disputed', text: 'Paper goes west along the trade roads. The story that prisoners taken in this battle taught Samarkand to make it is first told centuries later, and paper was probably there already.', cites: [['thaalibi'], ['bloom']] },
      { id: 'house-wisdom', sure: 'likely', text: 'Baghdad has a paper mill by about 800. Cheap sheets help to feed the city’s great age of copying and translation.', cites: [['bloom'], ['gutas']] },
      { id: 'gutenberg', sure: 'documented', text: 'The craft passes through Muslim Spain and Italy into Germany. Most copies of Gutenberg’s Bible are printed on paper, and the rest on calfskin.', cites: [['bloom']] },
      { id: 'luther', sure: 'documented', text: 'Printers carry the Ninety-five Theses across Germany within weeks. A quarrel among scholars becomes a movement.', cites: [['roper']] },
    ],
  },
  {
    id: 'book', title: 'The Bible changes tongues',
    note: 'From Greek to King James’s English, by way of two burnings.',
    steps: [
      { id: 'alexandria' },
      { id: 'septuagint', sure: 'documented', text: 'Alexander’s new city fills with settlers, and many are Jews who come to speak Greek. They need their scriptures in it.', cites: [['dines']] },
      { id: 'vulgate', sure: 'documented', text: 'The first Latin Bibles were made from the Greek one. Jerome goes back past it to the Hebrew, and is attacked for doing so.', cites: [['dines']] },
      { id: 'cyril-methodius', sure: 'documented', text: 'Latin has now become holy itself. In Venice Cyril must argue with priests who say God may be praised only in Hebrew, Greek and Latin.', cites: [['kantor', 'Life of Constantine 16']] },
      { id: 'wycliffe', sure: 'echo', text: 'Five centuries on, the same argument breaks out in England. Nothing shows that Wycliffe’s circle was following Cyril.', cites: [['hudson']] },
      { id: 'hus', sure: 'documented', text: 'Czech scholars carry Wycliffe’s books home to Prague. Hus reads them, and the council that burns him condemns Wycliffe too.', cites: [['fudge'], ['spinkaCouncil']] },
      { id: 'luther', sure: 'documented', text: 'Luther’s enemies call him a second Hus. He reads Hus for himself, and comes to accept the name.', cites: [['roper'], ['fudge']] },
      { id: 'tyndale', sure: 'documented', text: 'Tyndale works from the Greek with Luther’s German Testament beside him. Thomas More calls the result Luther’s testament.', cites: [['daniell'], ['moreDialogue', 'Book 3, ch. 8']] },
      { id: 'kjv', sure: 'documented', text: 'Tyndale was strangled and burned for it. By one count about four-fifths of the King James New Testament keeps his words.', cites: [['skousen']] },
    ],
  },
  {
    id: 'earth-moves', title: 'How the Earth began to move',
    note: 'An idea laughed at for nineteen hundred years.',
    steps: [
      { id: 'euclid' },
      { id: 'aristarchus', sure: 'likely', text: 'Aristarchus measures the heavens with geometry of the kind Euclid had set in order. Then he says that the Earth goes round the Sun.', cites: [['heathArist']] },
      { id: 'archimedes', sure: 'documented', text: 'Aristarchus’ own book on it is lost. We know what it said mainly because Archimedes describes it, while working out how many grains of sand would fill the universe.', cites: [['heathArch', 'The Sand Reckoner']] },
      { id: 'house-wisdom', sure: 'documented', text: 'Baghdad’s translators put the Greek astronomers into Arabic. The one who wins is Ptolemy, whose Earth stands still.', cites: [['gutas']] },
      { id: 'haytham', sure: 'documented', text: 'Ibn al-Haytham inherits that library and tests it. He writes a whole book of doubts about Ptolemy.', cites: [['sabra']] },
      { id: 'galileo', sure: 'likely', text: 'His Optics reaches Europe in Latin, and Kepler builds on it to explain the eye. Kepler then backs what Galileo has seen through a telescope.', cites: [['lindberg']] },
      { id: 'newton', sure: 'documented', text: 'Newton gives Galileo credit for the laws of falling bodies. He sets out his proofs in Euclid’s manner, and the Earth’s motion needs no more defending.', cites: [['westfall']] },
    ],
  },
  {
    id: 'rome', title: 'The empire that would not end',
    note: 'Rome falls, and everyone wants to be Rome.',
    steps: [
      { id: 'augustus' },
      { id: 'constantinople', sure: 'documented', text: 'Three centuries of emperors after Augustus, one of them builds a second Rome in the east and names it for himself.', cites: [['wilsonHRE']] },
      { id: 'fall-west', sure: 'documented', text: 'Now there are two centres, and the western one gives way. Its crown and robes are sent to Constantinople.', cites: [['wilsonHRE']] },
      { id: 'charlemagne', sure: 'documented', text: 'The pope crowns a Frankish king “emperor of the Romans”. Constantinople already has a ruler of the Romans, and is not pleased.', cites: [['wilsonHRE']] },
      { id: 'otto', sure: 'documented', text: 'Charlemagne’s line fails. Otto, a Saxon, takes the same crown in the same city on purpose.', cites: [['wilsonHRE']] },
      { id: 'fall-constantinople', sure: 'documented', text: 'While Germans hold the title in the west, the eastern empire shrinks to a city. Its people still call themselves Romans on the day the walls are breached.', cites: [['finkel']] },
      { id: 'mehmed', sure: 'documented', text: 'The man who took the city calls himself Caesar of Rome as well.', cites: [['finkel'], ['babinger']] },
      { id: 'hre-end', sure: 'documented', text: 'In the west the title lasts until Napoleon. Francis II gives it up, partly so that Napoleon cannot have it.', cites: [['wilsonHRE']] },
    ],
  },
  {
    id: 'steppe', title: 'What the Mongols set moving',
    note: 'From a burned capital to a revolt in London.',
    steps: [
      { id: 'genghis' },
      { id: 'khwarazm', sure: 'documented', text: 'With north China broken, Genghis Khan sends merchants and envoys west. The shah has them killed.', cites: [['juvayni'], ['morganMongols']] },
      { id: 'mongols-baghdad', sure: 'documented', text: 'His grandson Hulagu is sent to finish the conquest of the west, and the caliph refuses to submit.', cites: [['jacksonMongols']] },
      { id: 'ain-jalut', sure: 'documented', text: 'Hulagu takes most of his army away. A dead khan at home, too little grass and a hot summer have all been blamed. The Mamluks beat what is left.', cites: [['amitai']] },
      { id: 'kublai', sure: 'documented', text: 'That khan was Möngke. His brothers fight over his place, Kublai wins, and he turns to China.', cites: [['jacksonMongols']] },
      { id: 'marco-polo', sure: 'likely', text: 'Mongol rule from China to the Black Sea makes the long road passable. The Polos take it.', cites: [['vogel'], ['marcoPolo']] },
      { id: 'black-death', sure: 'disputed', text: 'Plague was killing people near Lake Issyk-Kul in Central Asia in 1338. It probably came west by trade or by war, but nobody has traced its road.', cites: [['benedictow'], ['spyrou']] },
      { id: 'peasants-revolt', sure: 'likely', text: 'With so many dead, workers can ask for more. Laws hold their wages down and a poll tax follows. A generation later they march on London.', cites: [['hilton'], ['dobson']] },
    ],
  },
  {
    id: 'egypt-voice', title: 'Egypt loses its voice',
    note: 'A script dies, and a broken stone brings it back.',
    steps: [
      { id: 'tutankhamun' },
      { id: 'rosetta', sure: 'documented', text: 'Eleven centuries after the boy king, with Greeks on the throne, priests still carve the same sacred signs. This time they add a Greek translation.', cites: [['parkinsonCodes']] },
      { id: 'last-hieroglyph', sure: 'documented', text: 'Fewer and fewer priests can write the signs. At Philae one of them cuts the last we know of.', cites: [['parkinsonCodes'], ['dijkstra']] },
      { id: 'napoleon-egypt', sure: 'echo', text: 'For fourteen centuries nobody can read a line of it. Then French soldiers repairing a fort at Rosetta find the priests’ stone built into a wall.', cites: [['parkinsonCodes']] },
      { id: 'champollion', sure: 'documented', text: 'Copies of the stone go round Europe. Thomas Young reads a name on it, and Champollion the system.', cites: [['robinsonChamp']] },
      { id: 'tut-found', sure: 'documented', text: 'Because the signs can be read again, the names stamped on a sealed door can too. They are Tutankhamun’s.', cites: [['carter']] },
    ],
  },
];

/** The one source the threads need that the bibliography does not have yet. */
export const EXTRA_SOURCES = {
  spyrou: { author: 'Maria A. Spyrou et al.', title: '“The source of the Black Death in fourteenth-century central Eurasia”', publisher: 'Nature 606, pp. 718–724', year: '2022', url: 'https://doi.org/10.1038/s41586-022-04800-3' },
};
