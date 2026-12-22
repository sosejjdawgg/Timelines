// Accounts and sources for the Rome lane. The format and the writing rules are at the
// top of ../narratives.js.

export const ROME_NARRATIVES = {
  sabines: {
    claims: {
      summary: [['livy', '1.9–13']],
      dateNote: [['livy', '1.9–13; Preface']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Livy', title: 'Two peoples made one',
        text: 'Romulus tells the captured women that anger will turn to love. In the end the women stop the battle, and Romans and Sabines share one city and two kings.',
        cites: [['livy', '1.9; 1.13']] },
      { kind: 'legend', tradition: 'Plutarch', title: 'How many, and why?',
        text: 'Plutarch gathers rival versions: thirty women, or 527, or 683. He sees in it the reason why a Roman bride was carried over the threshold.',
        cites: [['plutarchLives', 'Romulus 14–15']] },
      { kind: 'polemic', tradition: 'Augustine of Hippo', title: 'Robbery, not marriage',
        text: 'Augustine mocks the Romans for praising such justice: they took by force what they had been refused, then fought the fathers they had robbed.',
        cites: [['augustineCity', 'Book 2, ch. 17']] },
      { kind: 'scholarship', tradition: 'Mary Beard', title: 'What Romans argued about',
        text: 'Beard reads it as a tale through which later Romans thought about marriage, about welcoming outsiders, and about war between kin.',
        cites: [['beardSpqr']] },
    ],
  },

  horatius: {
    claims: {
      summary: [['livy', '2.10']],
      dateNote: [['livy', '2.10']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Livy', title: 'Alone on the bridge',
        text: 'Horatius prays to Father Tiber, leaps in fully armed and swims back unhurt. A grateful city sets up his statue and gives him land.',
        cites: [['livy', '2.10']] },
      { kind: 'legend', tradition: 'Polybius', title: 'He drowned',
        text: 'The oldest surviving version ends differently. Horatius throws himself into the river in his armour and gives his life for Rome.',
        cites: [['polybius', '6.55']] },
      { kind: 'polemic', tradition: 'Tacitus', title: 'Porsenna took the city',
        text: 'Tacitus lets slip that Rome had once surrendered to Porsenna. T. J. Cornell and many others think that the tales of heroes were told to hide a defeat.',
        cites: [['tacitusHist', '3.72'], ['cornell']] },
      { kind: 'legend', tradition: 'Lord Macaulay', title: '“The brave days of old”',
        text: 'Generations of British schoolchildren knew the story from Macaulay’s poem of 1842, in which two friends stand beside Horatius.',
        cites: [['macaulayLays']] },
    ],
  },

  plebs: {
    claims: {
      summary: [['livy', '2.23–33']],
      dateNote: [['livy', '2.32–33'], ['cornell']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Livy', title: 'The belly and the limbs',
        text: 'Menenius Agrippa wins the people back with a fable: when the limbs refused to feed the idle belly, the whole body wasted away.',
        cites: [['livy', '2.32']] },
      { kind: 'polemic', tradition: 'Dionysius of Halicarnassus', title: 'The poor speak for themselves',
        text: 'Dionysius gives the rebels long speeches of their own. They have won the city’s wars and come home to debt and chains.',
        cites: [['dionysiusHal', 'Book 6']] },
      { kind: 'scholarship', tradition: 'Kurt Raaflaub & others', title: 'Later quarrels sent back in time',
        text: 'Our accounts were written after the time of the Gracchi. Scholars disagree about how much they colour the early struggle with the fights of their own day.',
        cites: [['raaflaub'], ['cornell']] },
    ],
  },

  'twelve-tables': {
    claims: {
      summary: [['livy', '3.33–57'], ['ciceroLaws', '2.59']],
      dateNote: [['romanStatutes']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Livy', title: 'The source of all law',
        text: 'Livy calls the Tables the fountain of all public and private law. Ten men write them, turn into tyrants, and are driven out.',
        cites: [['livy', '3.34']] },
      { kind: 'legend', tradition: 'Roman tradition', title: 'Copied from Athens',
        text: 'Livy says that three envoys were sent to copy the laws of Solon. Many scholars doubt the journey, though they see Greek influence, perhaps from the cities of southern Italy.',
        cites: [['livy', '3.31'], ['cornell']] },
      { kind: 'scholarship', tradition: 'T. J. Cornell', title: 'For the people, or for the nobles?',
        text: 'The Tables were remembered as a victory for the plebs, yet they forbade plebeians to marry patricians. They bound the powerful to written rules without making anyone equal.',
        cites: [['cornell'], ['livy', '4.1–6']] },
    ],
  },

  gauls: {
    claims: {
      summary: [['livy', '5.35–49'], ['plutarchLives', 'Camillus 15–30']],
      dateNote: [['polybius', '1.6; 2.18']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Livy', title: 'Saved by geese and by Camillus',
        text: 'Juno’s sacred geese wake the guards on the Capitol, and the exile Camillus arrives in time to stop the gold being paid.',
        cites: [['livy', '5.47–49']] },
      { kind: 'polemic', tradition: 'Polybius', title: 'They went home with the money',
        text: 'Polybius knows nothing of a last-minute rescue. The Gauls made terms, gave the city back and went home safely with their plunder.',
        cites: [['polybius', '2.18; 2.22']] },
      { kind: 'scholarship', tradition: 'Archaeology', title: 'No layer of ash',
        text: 'Cornell notes that excavation has found no sign of a general burning. The raiders probably took what they could carry and left the buildings standing.',
        cites: [['cornell']] },
    ],
  },

  'appian-way': {
    claims: {
      summary: [['livy', '9.29'], ['diodorus', '20.36'], ['laurence']],
      dateNote: [['livy', '9.29']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Livy', title: 'A name that lasted',
        text: 'Livy says that Appius’ censorship was remembered because he built the road and brought water into the city. The road still carries his name.',
        cites: [['livy', '9.29']] },
      { kind: 'polemic', tradition: 'Appius’ enemies', title: 'Blinded by the gods',
        text: 'Diodorus says that he spent the public money without the Senate’s leave. Livy adds the tale that a god struck him blind for handing over a sacred rite to slaves.',
        cites: [['diodorus', '20.36'], ['livy', '9.29']] },
      { kind: 'scholarship', tradition: 'Ray Laurence', title: 'Roads as power',
        text: 'Laurence argues that roads did more than move armies. They tied new colonies to Rome and changed how people thought of Italy.',
        cites: [['laurence']] },
    ],
  },

  pyrrhus: {
    claims: {
      summary: [['plutarchLives', 'Pyrrhus 13–25']],
      dateNote: [['plutarchLives', 'Pyrrhus']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Plutarch', title: '“One more such victory”',
        text: 'Told that he had won, Pyrrhus answers that one more victory over the Romans will ruin them completely.',
        cites: [['plutarchLives', 'Pyrrhus 21']] },
      { kind: 'polemic', tradition: 'Roman tradition', title: 'Rome won',
        text: 'Livy’s summaries call the second battle undecided, and other Roman writers claimed it as a win. They also told how Rome sent back a traitor who had offered to poison the king.',
        cites: [['livy', 'Summary of Book 13'], ['ciceroDuties', '3.86']] },
      { kind: 'scholarship', tradition: 'Patrick Kent', title: 'A story told by the winners',
        text: 'Kent notes that no account from the time survives, and that later writers cut the war down to a duel between Rome and Pyrrhus. The Italian peoples had aims of their own.',
        cites: [['kentPyrrhic']] },
    ],
  },

  cannae: {
    claims: {
      summary: [['polybius', '3.107–118'], ['livy', '22.43–61']],
      dateNote: [['polybius', '3.117'], ['livy', '22.49']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Polybius', title: 'A lesson in cavalry',
        text: 'Polybius draws the moral that it is better to have half as many foot soldiers and to be stronger in horsemen.',
        cites: [['polybius', '3.117']] },
      { kind: 'polemic', tradition: 'Livy', title: '“You do not know how to use a victory”',
        text: 'Hannibal’s officer Maharbal urges him to ride for Rome at once. Livy thinks the day’s delay saved the city.',
        cites: [['livy', '22.51']] },
      { kind: 'legend', tradition: 'Roman religion', title: 'The anger of Juno',
        text: 'Some Romans said that the consul Varro had offended the goddess by posting a handsome young actor on guard at Jupiter’s temple.',
        cites: [['valerius', '1.1.16']] },
      { kind: 'scholarship', tradition: 'Adrian Goldsworthy', title: 'Was Varro to blame?',
        text: 'Polybius was close to the family of the other consul, Paullus, who died there. Goldsworthy and others suspect that Varro, who lived, was given more than his share of the blame.',
        cites: [['goldsworthyCannae']] },
    ],
  },

  zama: {
    claims: {
      summary: [['polybius', '15.9–19'], ['livy', '30.32–37']],
      dateNote: [['polybius', '15.5'], ['livy', '30.29']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Polybius', title: 'Hannibal did all he could',
        text: 'Polybius says that Hannibal drew up his army as well as any general could, but met a better man.',
        cites: [['polybius', '15.15–16']] },
      { kind: 'legend', tradition: 'Appian', title: 'A duel between generals',
        text: 'Appian has Scipio and Hannibal fight hand to hand, Scipio’s horse wounded and Hannibal’s shield pierced. Polybius, who knew Scipio’s family, mentions nothing of the kind.',
        cites: [['appian', 'Punic Wars 45']] },
      { kind: 'legend', tradition: 'Livy', title: '“Beyond Alexander”',
        text: 'The two are said to have met again at Ephesus. Hannibal ranks himself third among generals, but says that had he beaten Scipio he would have been first of all.',
        cites: [['livy', '35.14']] },
    ],
  },

  'carthage-destroyed': {
    claims: {
      summary: [['appian', 'Punic Wars 69–135'], ['plutarchLives', 'Cato the Elder 27']],
      dateNote: [['appian', 'Punic Wars 132'], ['ridleySalt']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Appian', title: 'Scipio weeps',
        text: 'Watching the city burn, Scipio quotes Homer on the fall of Troy and tells Polybius that he fears the same for Rome.',
        cites: [['appian', 'Punic Wars 132']] },
      { kind: 'polemic', tradition: 'Greek opinion, in Polybius', title: 'A lust for power',
        text: 'Polybius reports what Greeks were saying. Some called it prudent; others said that Rome had betrayed its own principles and tricked a people who had already given up their weapons.',
        cites: [['polybius', '36.9']] },
      { kind: 'scholarship', tradition: 'Ben Kiernan', title: 'The first genocide?',
        text: 'Kiernan argues that Cato’s campaign and the killing that followed meet the modern meaning of the word. Others object that the aim was to end a state and not a people.',
        cites: [['kiernan']] },
      { kind: 'legend', tradition: 'Modern legend', title: 'Salt in the furrows',
        text: 'R. T. Ridley traced the story of the ploughed-in salt and found it in no ancient writer. It seems to have entered the histories in the 20th century.',
        cites: [['ridleySalt']] },
    ],
  },

  gracchi: {
    claims: {
      summary: [['plutarchLives', 'Tiberius Gracchus; Gaius Gracchus'], ['appian', 'Civil Wars 1.9–26']],
      dateNote: [['plutarchLives', 'Tiberius Gracchus 19; Gaius Gracchus 17'], ['appian', 'Civil Wars 1.16']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Plutarch', title: '“They fight and die for the luxury of others”',
        text: 'Tiberius tells the crowd that wild beasts have their dens, but that the men who fight for Italy have nothing but the air and the light.',
        cites: [['plutarchLives', 'Tiberius Gracchus 9']] },
      { kind: 'polemic', tradition: 'Cicero', title: 'Rightly killed',
        text: 'Cicero writes that the brothers won no praise from good men in their lives, and in death are counted among those who were justly slain.',
        cites: [['ciceroDuties', '2.43']] },
      { kind: 'scholarship', tradition: 'Nathan Rosenstein', title: 'Was there a crisis?',
        text: 'Tiberius said that slave estates had emptied the land of small farmers. Rosenstein argues that the real trouble was a rising population with too little land to share.',
        cites: [['rosenstein']] },
    ],
  },

  sulla: {
    claims: {
      summary: [['plutarchLives', 'Sulla 30–37'], ['appian', 'Civil Wars 1.95–105']],
      dateNote: [['plutarchLives', 'Sulla 9'], ['appian', 'Civil Wars 1.57']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Plutarch', title: 'Lists of the dead',
        text: 'Sulla posts eighty names, then 220 more, then as many again. Men are killed for their houses and gardens.',
        cites: [['plutarchLives', 'Sulla 31']] },
      { kind: 'polemic', tradition: 'Sulla himself', title: 'The lucky one',
        text: 'Sulla took the name Felix, the fortunate. His epitaph boasted that no friend had done him so much good, nor any enemy so much harm, but that he had paid them back in full.',
        cites: [['plutarchLives', 'Sulla 34; 38']] },
      { kind: 'polemic', tradition: 'Julius Caesar', title: 'He did not know his ABC',
        text: 'Caesar is said to have remarked that Sulla did not know his letters when he gave up the dictatorship.',
        cites: [['suetonius', 'Julius 77']] },
      { kind: 'scholarship', tradition: 'Arthur Keaveney', title: 'The last republican',
        text: 'Keaveney argues that Sulla truly meant to restore the Senate’s government. Others answer that the lesson people learned was that an army could take Rome.',
        cites: [['keaveney']] },
    ],
  },

  spartacus: {
    claims: {
      summary: [['plutarchLives', 'Crassus 8–11'], ['appian', 'Civil Wars 1.116–120']],
      dateNote: [['plutarchLives', 'Crassus 8'], ['appian', 'Civil Wars 1.116']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Plutarch', title: 'More Greek than barbarian',
        text: 'Plutarch calls Spartacus intelligent and gentle beyond his lot, and says that before the last battle he killed his own horse.',
        cites: [['plutarchLives', 'Crassus 8; 11']] },
      { kind: 'polemic', tradition: 'Florus', title: 'A shameful war',
        text: 'For Florus it was a disgrace even to fight such men. He sneers that Spartacus was hired soldier, deserter, robber and then gladiator.',
        cites: [['florus', '2.8']] },
      { kind: 'polemic', tradition: 'Karl Marx', title: 'A hero of the workers',
        text: 'Marx called him “the most capital fellow in the whole history of antiquity”. German revolutionaries of 1918 took his name.',
        cites: [['marxLetter']] },
      { kind: 'scholarship', tradition: 'Barry Strauss', title: 'Not a war on slavery',
        text: 'Strauss and others find no sign that he meant to end slavery everywhere. The rebels wanted freedom, revenge and plunder, and may have wished to go home.',
        cites: [['strauss']] },
    ],
  },

  catiline: {
    claims: {
      summary: [['ciceroCat', '1'], ['sallust']],
      dateNote: [['ciceroCat'], ['sallust']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Cicero', title: 'Saviour of his country',
        text: 'Cicero claims that by watchfulness alone, and without calling out an army, he has saved Rome from fire and sword.',
        cites: [['ciceroCat', '3']] },
      { kind: 'polemic', tradition: 'Sallust’s Catiline', title: 'Champion of the ruined',
        text: 'Sallust thinks him wicked, but gives him a speech against the few who own everything, and has him die far in front of his men.',
        cites: [['sallust', '20; 60–61']] },
      { kind: 'polemic', tradition: 'Clodius and the people', title: 'Citizens killed without trial',
        text: 'Five years later Cicero was driven into exile for putting Romans to death without a trial, and his house was pulled down.',
        cites: [['plutarchLives', 'Cicero 30–33']] },
      { kind: 'scholarship', tradition: 'K. H. Waters', title: 'How big was the plot?',
        text: 'Waters argues that Cicero blew up a small danger into a great one. Mary Beard sets out how much we depend on Catiline’s enemy.',
        cites: [['waters'], ['beardSpqr']] },
    ],
  },

  alesia: {
    claims: {
      summary: [['caesarGallic', '7.68–89']],
      dateNote: [['caesarGallic', '7.68–89']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Julius Caesar', title: 'He offers himself',
        text: 'Caesar writes that Vercingetorix told his people to kill him or hand him over, whichever would please the Romans, and that their leaders gave him up.',
        cites: [['caesarGallic', '7.89']] },
      { kind: 'legend', tradition: 'Plutarch', title: 'The ride round the victor',
        text: 'Plutarch turns it into theatre. Vercingetorix in his finest armour rides a circle round Caesar, strips off his arms and sits in silence at his feet.',
        cites: [['plutarchLives', 'Caesar 27']] },
      { kind: 'polemic', tradition: 'French national memory', title: 'Our ancestors the Gauls',
        text: 'Napoleon III dug up Alesia and set up a huge statue of the loser. Michael Dietler shows how the French made him their first national hero.',
        cites: [['dietler']] },
    ],
  },

  rubicon: {
    claims: {
      summary: [['suetonius', 'Julius 31–32'], ['plutarchLives', 'Caesar 32']],
      dateNote: [['suetonius', 'Julius 32'], ['plutarchLives', 'Pompey 60'], ['caesarCivil', '1.8']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Suetonius', title: 'A figure with a trumpet',
        text: 'A being of wonderful size appears by the river, snatches a soldier’s trumpet and strides across. Caesar takes it as the summons of the gods.',
        cites: [['suetonius', 'Julius 32']] },
      { kind: 'polemic', tradition: 'Julius Caesar', title: 'I was defending the tribunes',
        text: 'Caesar says that his enemies had driven out the people’s tribunes and insulted his honour. He asks his soldiers to defend it, and passes over the river in silence.',
        cites: [['caesarCivil', '1.7–8']] },
      { kind: 'polemic', tradition: 'Cicero', title: 'All for his own rank',
        text: 'Cicero condemned a man who broke every law of gods and men for the first place he had dreamed up for himself.',
        cites: [['ciceroDuties', '1.26']] },
      { kind: 'scholarship', tradition: 'Robert Morstein-Marx', title: 'Neither side wanted war',
        text: 'Morstein-Marx argues that Caesar was not out to destroy the Republic, and that both sides stumbled into a war which many had tried to stop.',
        cites: [['morsteinMarx']] },
    ],
  },

  actium: {
    claims: {
      summary: [['plutarchLives', 'Antony 61–77'], ['dio', 'Book 50']],
      dateNote: [['plutarchLives', 'Antony 65–68'], ['dio', '51.1']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Plutarch', title: 'He followed her',
        text: 'Cleopatra’s sixty ships hoist sail in the middle of the fight, and Antony leaves the men who are dying for him to go after her.',
        cites: [['plutarchLives', 'Antony 66']] },
      { kind: 'polemic', tradition: 'Octavian’s poets', title: 'A war against the queen',
        text: 'Horace drinks to the ruin of a “mad queen” and does not mention Antony. In Virgil the dog-headed gods of Egypt take arms against the gods of Rome.',
        cites: [['horace', 'Odes 1.37'], ['aeneid', '8.675–713']] },
      { kind: 'scholarship', tradition: 'Ronald Syme', title: 'A shabby affair',
        text: 'Syme called the battle a shabby affair that was later dressed up as a great victory. He and others think the two had meant to break out from the start, since they had taken sails aboard.',
        cites: [['syme'], ['plutarchLives', 'Antony 64']] },
    ],
  },

  virgil: {
    claims: {
      summary: [['aeneid', 'Book 2']],
      dateNote: [['suetonius', 'Life of Virgil (from Lives of the Poets)']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Virgil', title: 'Rule the peoples',
        text: 'Aeneas is shown Rome’s future in the underworld: its task will be to spare the conquered and beat down the proud.',
        cites: [['aeneid', '6.847–853']] },
      { kind: 'legend', tradition: 'Justin', title: 'Dido never met him',
        text: 'In an older story Dido kills herself to stay true to her dead husband, and there is no Aeneas in it. Ancient readers knew that the dates did not fit.',
        cites: [['justin', '18.4–6']] },
      { kind: 'polemic', tradition: 'Dares the Phrygian', title: 'Aeneas the traitor',
        text: 'A late book that claims to come from a Trojan soldier says that Aeneas and Antenor opened the gates of Troy to the Greeks.',
        cites: [['frazerTroy', 'Dares 39–42']] },
      { kind: 'scholarship', tradition: 'Adam Parry', title: 'A second, sadder voice',
        text: 'Parry heard beneath the public voice of triumph a private one of regret for all that empire destroys. Readers have argued since about whether the poem praises Augustus.',
        cites: [['parry']] },
    ],
  },

  teutoburg: {
    claims: {
      summary: [['dio', '56.18–24'], ['suetonius', 'Augustus 23']],
      dateNote: [['tacitus', '1.60–62'], ['wellsTeuto']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Tacitus', title: '“Beyond doubt the liberator of Germany”',
        text: 'Tacitus honours Arminius as the man who challenged Rome at the height of its power, and says that his own people still sang of him.',
        cites: [['tacitus', '2.88']] },
      { kind: 'polemic', tradition: 'Velleius Paterculus', title: 'Varus’ own fault',
        text: 'Velleius, who had served in Germany, blames a slow and greedy governor. Varus came to a rich province poor, and left it poor and himself rich.',
        cites: [['velleius', '2.117–119']] },
      { kind: 'legend', tradition: 'German nationalism', title: 'Hermann the German',
        text: 'From the 16th century Arminius became “Hermann”, father of the nation, with a giant statue near Detmold finished in 1875.',
        cites: [['wellsTeuto']] },
      { kind: 'scholarship', tradition: 'The site of the battle', title: 'Is it Kalkriese?',
        text: 'Tacitus names a Teutoburg wood but gives no exact place. Coins, slingshot and a face mask point to Kalkriese, though some ask whether they come from a later fight.',
        cites: [['wellsTeuto'], ['tacitus', '1.60']] },
    ],
  },

  caligula: {
    claims: {
      summary: [['suetonius', 'Caligula 56–58; Claudius 10']],
      dateNote: [['josephusAnt', '19.1–273'], ['suetonius', 'Caligula'], ['dio', 'Book 59']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Suetonius', title: '“So much for the emperor; now for the monster”',
        text: 'Suetonius fills half his book with cruelties, and says that the emperor meant to make his horse Incitatus a consul.',
        cites: [['suetonius', 'Caligula 22; 55']] },
      { kind: 'polemic', tradition: 'Philo of Alexandria', title: 'A man who would be a god',
        text: 'Philo led a Jewish embassy to him in the winter before his death. He describes an emperor who mocked their food laws and wanted his own statue in the Temple.',
        cites: [['philoGaius']] },
      { kind: 'scholarship', tradition: 'Aloys Winterling', title: 'Not mad but mocking',
        text: 'Winterling argues that Caligula was at open war with the Senate, and that jokes meant to shame senators, such as the one about the horse, were later told as madness.',
        cites: [['winterling']] },
      { kind: 'scholarship', tradition: 'Anthony Barrett', title: 'Unfit for power',
        text: 'Barrett doubts the wilder tales but still sees a young man with no training, no patience and no limits.',
        cites: [['barrettCal']] },
    ],
  },

  'four-emperors': {
    claims: {
      summary: [['tacitusHist', 'Books 1–4']],
      dateNote: [['tacitusHist', '1.1']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Tacitus', title: 'A secret was out',
        text: 'An emperor, it now appeared, could be made elsewhere than at Rome.',
        cites: [['tacitusHist', '1.4']] },
      { kind: 'polemic', tradition: 'Josephus', title: 'Foretold by a prisoner',
        text: 'The captured Jewish general Josephus told Vespasian to his face that he would be emperor. He says that a prophecy about a ruler from Judaea meant Vespasian and not a Jewish messiah.',
        cites: [['josephusWar', '3.399–408; 6.312–313']] },
      { kind: 'tradition', tradition: 'Babylonian Talmud', title: 'The rabbi’s greeting',
        text: 'In the Talmud it is Rabban Yohanan ben Zakkai, carried out of Jerusalem in a coffin, who greets Vespasian as king and asks him to spare the scholars of Yavneh.',
        cites: [['talmud', 'Gittin 56a–b']] },
      { kind: 'legend', tradition: 'The false Neros', title: 'Nero is not dead',
        text: 'Many in the East believed that Nero had escaped. An impostor who looked like him and played the lyre caused panic in Greece that same year.',
        cites: [['tacitusHist', '2.8–9']] },
      { kind: 'scholarship', tradition: 'Gwyn Morgan', title: 'Do not trust the winners',
        text: 'Morgan warns that the losers’ reputations were blackened under Vespasian’s family, and that even Tacitus had to work from such books.',
        cites: [['morgan69']] },
    ],
  },

  pantheon: {
    claims: {
      summary: [['pantheonBook'], ['historiaAugusta', 'Hadrian 19']],
      dateNote: [['hetland'], ['pantheonBook']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Historia Augusta', title: 'Hadrian’s modesty',
        text: 'Hadrian rebuilt the Pantheon and put the name of the first founder, not his own, on the front.',
        cites: [['historiaAugusta', 'Hadrian 19']] },
      { kind: 'scholarship', tradition: 'Lise Hetland', title: 'Trajan’s temple?',
        text: 'From the brick stamps Hetland argues that work began under Trajan, about 114. If so, the design may be older than Hadrian’s reign.',
        cites: [['hetland'], ['pantheonBook']] },
      { kind: 'polemic', tradition: 'Cassius Dio', title: 'Why the name?',
        text: 'Dio wondered whether it was called after its many statues of gods, but himself thought that it was because the dome looks like the heavens. He wrongly gave the building to Agrippa.',
        cites: [['dio', '53.27']] },
      { kind: 'tradition', tradition: 'The Catholic Church', title: 'Mary and the martyrs',
        text: 'Pope Boniface IV turned it into a church about 609. Bede says that he drove out a crowd of devils to make room for the saints.',
        cites: [['bede', '2.4']] },
    ],
  },

  'antonine-plague': {
    claims: {
      summary: [['harperFate'], ['dio', '73.14']],
      dateNote: [['harperFate'], ['gilliam']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Kyle Harper', title: 'A turning point',
        text: 'Harper thinks that the plague was probably smallpox, that it killed perhaps seven million people, and that it ended Rome’s best years.',
        cites: [['harperFate']] },
      { kind: 'legend', tradition: 'Historia Augusta', title: 'Let out of a golden box',
        text: 'A soldier in Apollo’s temple at Babylon breaks open a casket, and the plague flies out into the world. Ammianus puts the temple at Seleucia.',
        cites: [['historiaAugusta', 'Verus 8'], ['ammianus', '23.6.24']] },
      { kind: 'scholarship', tradition: 'J. F. Gilliam', title: 'Not so great',
        text: 'Gilliam warned in 1961 that the evidence is thin and that the plague had been made to explain too much. The argument about numbers goes on.',
        cites: [['gilliam']] },
    ],
  },

  'marcus-aurelius': {
    claims: {
      summary: [['meditations'], ['historiaAugusta', 'Marcus Aurelius']],
      dateNote: [['meditations', 'End of Books 1 and 2']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Marcus Aurelius', title: 'Take care not to be Caesarified',
        text: '“Take care that thou art not made into a Caesar.” He tells himself to stay simple, good and just.',
        cites: [['meditations', '6.30']] },
      { kind: 'polemic', tradition: 'Christian memory', title: 'Martyrs under the good emperor',
        text: 'In his reign Christians were tortured to death at Lyon. Eusebius preserves the letter from their church.',
        cites: [['eusebiusHE', '5.1']] },
      { kind: 'polemic', tradition: 'John Stuart Mill', title: 'The most tragic fact in history',
        text: 'Mill thought it a bitter thought that Christianity was persecuted by the ruler whose own writings came closest to its teaching.',
        cites: [['mill', 'Ch. 2']] },
      { kind: 'legend', tradition: 'Rival tales of the Rain Miracle', title: 'Whose god sent the rain?',
        text: 'When a storm saved his thirsty army, Dio credited an Egyptian magician. Christians said that their own soldiers had prayed for it.',
        cites: [['dio', '72.8–10'], ['eusebiusHE', '5.5']] },
      { kind: 'scholarship', tradition: 'P. A. Brunt', title: 'Not a diary',
        text: 'Brunt shows that the book is a set of spiritual exercises on fixed themes, and so tells us less about his daily thoughts than readers hope.',
        cites: [['brunt']] },
    ],
  },

  citizenship: {
    claims: {
      summary: [['dio', '78.9'], ['imrie']],
      dateNote: [['imrie'], ['dio', '78.9']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The emperor’s own words', title: 'Thanks to the gods',
        text: 'In the damaged papyrus the emperor says that he wants to thank the immortal gods for saving him, by bringing all his people to their temples.',
        cites: [['imrie']] },
      { kind: 'polemic', tradition: 'Cassius Dio', title: 'A tax in disguise',
        text: 'Dio, a senator who hated him, says that the honour was only a way to raise money, since citizens paid taxes that others did not.',
        cites: [['dio', '78.9']] },
      { kind: 'scholarship', tradition: 'Alex Imrie', title: 'Several aims at once',
        text: 'Imrie weighs money, soldiers and the need for support after Caracalla had murdered his brother and partner Geta.',
        cites: [['imrie']] },
    ],
  },

  zenobia: {
    claims: {
      summary: [['zosimus', '1.50–61'], ['historiaAugusta', 'Aurelian 22–39']],
      dateNote: [['southern'], ['zosimus', '1.50–59']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Historia Augusta', title: 'In chains of gold',
        text: 'She is led through Rome weighed down with jewels, then lives quietly in a villa at Tivoli. This late work is full of inventions.',
        cites: [['historiaAugusta', 'Thirty Tyrants 30']] },
      { kind: 'polemic', tradition: 'Zosimus', title: 'She never reached Rome',
        text: 'Zosimus says that she died on the way, of illness or because she refused to eat.',
        cites: [['zosimus', '1.59']] },
      { kind: 'tradition', tradition: 'Arabic tradition', title: 'Al-Zabba',
        text: 'In al-Tabari a queen of the desert lures her father’s killer to his death, and later takes poison from her ring rather than be captured: “By my own hand, not by yours!”',
        cites: [['tabari', 'vol. 4']] },
      { kind: 'scholarship', tradition: 'Pat Southern', title: 'Rebel or partner?',
        text: 'For a time her coins showed Aurelian beside her son. Southern asks whether she wanted to break away at all, or to share the empire.',
        cites: [['southern']] },
    ],
  },

  diocletian: {
    claims: {
      summary: [['eutropius', 'Book 9'], ['epitomeCaes', '39']],
      dateNote: [['lactantius', 'Chs. 7; 17–19'], ['williamsDioc']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Epitome de Caesaribus', title: 'The cabbages',
        text: 'Asked to come back, he says that anyone who saw the vegetables he had planted at Salona with his own hands would never suggest such a thing.',
        cites: [['epitomeCaes', '39.6']] },
      { kind: 'polemic', tradition: 'Lactantius', title: 'A coward who was pushed',
        text: 'The Christian Lactantius calls him an inventor of crimes who ruined the world with taxes, and says that Galerius bullied a sick old man into giving up.',
        cites: [['lactantius', 'Chs. 7; 18']] },
      { kind: 'scholarship', tradition: 'Stephen Williams', title: 'He saved the state',
        text: 'Williams credits him with ending fifty years of chaos. His plan for choosing heirs broke down almost at once, and his law fixing prices failed.',
        cites: [['williamsDioc']] },
    ],
  },

  julian: {
    claims: {
      summary: [['ammianus', 'Books 22–25']],
      dateNote: [['ammianus', 'Books 22–25']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Ammianus', title: 'A brave man with faults',
        text: 'Ammianus, who marched with him, admires him greatly but says that he talked too much, and that his ban on Christian teachers should be buried in silence.',
        cites: [['ammianus', '22.10; 25.4']] },
      { kind: 'polemic', tradition: 'Theodoret', title: '“Thou hast won, O Galilean”',
        text: 'In the Christian version the dying emperor throws his own blood at the sky and admits defeat. The words first appear about eighty years after his death.',
        cites: [['theodoret', '3.20']] },
      { kind: 'polemic', tradition: 'Libanius', title: 'Killed by a Christian',
        text: 'His friend Libanius suspected that the spear had come from his own side, from those who would not live by his laws. Ammianus says only that nobody knew who threw it.',
        cites: [['libanius', 'Oration 18'], ['ammianus', '25.3']] },
      { kind: 'scholarship', tradition: 'G. W. Bowersock', title: 'A hard man',
        text: 'Bowersock presents him as a driven and humourless zealot, against the more romantic picture drawn by admirers since the 18th century.',
        cites: [['bowersock']] },
    ],
  },

  adrianople: {
    claims: {
      summary: [['ammianus', 'Book 31']],
      dateNote: [['ammianus', '31.12–16']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Ammianus', title: 'Dogs in exchange for slaves',
        text: 'Roman officers sold the starving Goths dog meat at the price of their own children. Not since Cannae, he says, had there been such a slaughter.',
        cites: [['ammianus', '31.4; 31.13']] },
      { kind: 'polemic', tradition: 'Catholic writers', title: 'God’s judgement on a heretic',
        text: 'Valens belonged to the Arian side of the Church. Ambrose linked the invasion with false belief, and Theodoret says that the emperor paid in fire for his error.',
        cites: [['ambroseFaith', '2.16'], ['theodoret', '4.32']] },
      { kind: 'scholarship', tradition: 'T. S. Burns', title: 'Not the triumph of the knight',
        text: 'Older books said that Gothic horsemen had ended the age of the legion. Burns argues that it was mostly decided on foot.',
        cites: [['burnsAdr']] },
      { kind: 'scholarship', tradition: 'Peter Heather', title: 'The Huns set it going',
        text: 'Heather sees the battle as the first result of pressure from the Huns, and the start of a chain that ended the western empire.',
        cites: [['heather']] },
    ],
  },

  'empire-divided': {
    claims: {
      summary: [['zosimus', '4.59'], ['heather']],
      dateNote: [['heather']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Peter Heather', title: 'Two courts, one empire',
        text: 'Laws were still issued in both emperors’ names, and the East went on sending armies to help the West.',
        cites: [['heather']] },
      { kind: 'polemic', tradition: 'Claudian', title: 'Stilicho was to guard them both',
        text: 'The poet Claudian insisted that the dying Theodosius had trusted both sons to his general Stilicho. The court at Constantinople declared Stilicho a public enemy.',
        cites: [['cameronClaudian']] },
      { kind: 'polemic', tradition: 'Zosimus', title: 'The gods had left',
        text: 'The pagan Zosimus blames Theodosius for ending the old sacrifices. From then on, he says, the empire shrank and became a home for barbarians.',
        cites: [['zosimus', '4.59']] },
      { kind: 'scholarship', tradition: 'Historians', title: 'Why 395?',
        text: 'There had been separate emperors for East and West for most of the time since 286. The year 395 looks like a turning point only because we know what came next.',
        cites: [['heather'], ['williamsFriell']] },
    ],
  },

  attila: {
    claims: {
      summary: [['prosper', 'Year 452'], ['blockley', 'Priscus']],
      dateNote: [['blockley', 'Priscus, fr. 11'], ['prosper', 'Year 452']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Prosper of Aquitaine', title: 'The Pope’s word was enough',
        text: 'Prosper, who may have worked for Leo, says that the king was so pleased by the presence of the chief priest that he gave up the war.',
        cites: [['prosper', 'Year 452']] },
      { kind: 'polemic', tradition: 'Hydatius', title: 'Beaten by plague and troops',
        text: 'The Spanish bishop Hydatius does not mention Leo. He speaks of famine, disease and an army sent by the eastern emperor.',
        cites: [['hydatius', 'Year 452–453']] },
      { kind: 'legend', tradition: 'Medieval legend', title: 'Two saints with swords',
        text: 'Later writers put the apostles Peter and Paul in the air above Leo, threatening the Hun with drawn swords. Raphael painted the scene in the Vatican.',
        cites: [['maenchen']] },
      { kind: 'legend', tradition: 'The Nibelungenlied', title: 'A mild and generous king',
        text: 'In German epic he is Etzel, a kindly host whose hall is ruined by his wife’s revenge. Hungarian chronicles claimed him as an ancestor.',
        cites: [['nibelungenlied']] },
    ],
  },

  vandals: {
    claims: {
      summary: [['prosper', 'Year 455'], ['procopiusWars', '3.5; 4.9']],
      dateNote: [['prosper', 'Year 455'], ['procopiusWars', '3.5']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Prosper of Aquitaine', title: 'Pope Leo softens the blow',
        text: 'Leo meets Gaiseric at the gates and persuades him to hold back from fire, killing and torture. The city is then emptied at leisure for fourteen days.',
        cites: [['prosper', 'Year 455']] },
      { kind: 'polemic', tradition: 'Procopius', title: 'The empress sent for them',
        text: 'Procopius reports that Eudoxia, forced to marry the man who had murdered her husband, secretly invited Gaiseric to avenge her.',
        cites: [['procopiusWars', '3.4–5']] },
      { kind: 'polemic', tradition: 'Victor of Vita', title: 'Heretics who persecuted',
        text: 'The African bishop Victor wrote of churches seized and Catholics tortured by the Arian Vandals. His book fixed their dark name.',
        cites: [['victorVita']] },
      { kind: 'scholarship', tradition: 'Andy Merrills & Richard Miles', title: 'Were they vandals?',
        text: '“Vandalism” was coined in 1794, by a bishop angry at the damage done in the French Revolution. Merrills and Miles describe rulers who kept up baths, poets and Roman ways in Africa.',
        cites: [['merrills']] },
    ],
  },

  theodoric: {
    claims: {
      summary: [['cassiodorus'], ['wolfram']],
      dateNote: [['cassiodorus']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Theodoric’s letters', title: '“We cannot command religion”',
        text: 'Though an Arian, he wrote to the Jews of Genoa that no one can be forced to believe against his will.',
        cites: [['cassiodorus', '2.27']] },
      { kind: 'polemic', tradition: 'Gregory the Great', title: 'Thrown into a volcano',
        text: 'After he had the philosopher Boethius killed and Pope John died in his prison, a hermit was said to have seen the two dead men drop the king into the crater of Vulcano.',
        cites: [['gregoryDial', 'Book 4']] },
      { kind: 'legend', tradition: 'German epic', title: 'Dietrich of Bern',
        text: 'Legend turned everything round. Dietrich is the wronged king, driven from Verona by a wicked rival, who lives in exile with Etzel the Hun.',
        cites: [['nibelungenlied'], ['wolfram']] },
      { kind: 'scholarship', tradition: 'Jonathan Arnold', title: 'A Roman emperor in all but name',
        text: 'Arnold argues that many Italians saw his rule not as a barbarian kingdom but as the western empire restored.',
        cites: [['arnoldTheo']] },
    ],
  },

  'hagia-sophia': {
    claims: {
      summary: [['procopiusBuildings', '1.1'], ['mainstone']],
      dateNote: [['mainstone'], ['theophanes']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Procopius', title: 'Hung from heaven',
        text: 'The dome seems not to rest on solid masonry but to hang from heaven by a golden chain, and visitors feel that God cannot be far away.',
        cites: [['procopiusBuildings', '1.1']] },
      { kind: 'polemic', tradition: 'Procopius, in private', title: 'A demon on the throne',
        text: 'The same Procopius wrote a secret book in which Justinian is a demon in human shape who ruins the world, and walks the palace at night without his head.',
        cites: [['procopiusSecret', '12']] },
      { kind: 'legend', tradition: 'Byzantine legend', title: '“Solomon, I have outdone thee”',
        text: 'A later tale has an angel bring the plan and guard the works for ever, while Justinian cries out that he has beaten Solomon.',
        cites: [['mangoSources']] },
    ],
  },

  'justinian-plague': {
    claims: {
      summary: [['procopiusWars', '2.22–23']],
      dateNote: [['mordechai'], ['sarris']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Procopius', title: 'Ten thousand in a day',
        text: 'He says that the disease raged in the capital for four months, and that the dead passed ten thousand a day. He could find no cause but God.',
        cites: [['procopiusWars', '2.22–23']] },
      { kind: 'polemic', tradition: 'The Secret History', title: 'The emperor’s fault',
        text: 'In his secret book the same writer blames the disasters of the reign on Justinian, and says that he taxed the survivors for their dead neighbours’ land.',
        cites: [['procopiusSecret', '18; 23']] },
      { kind: 'scholarship', tradition: 'Lee Mordechai & Merle Eisenberg', title: 'Not a catastrophe',
        text: 'They argue that coins, papyri and laws show little change, and that historians have trusted a few dramatic witnesses.',
        cites: [['mordechai']] },
      { kind: 'scholarship', tradition: 'Peter Sarris', title: 'The witnesses were right',
        text: 'Sarris answers that laws, taxes and new evidence from ancient DNA all point to a severe shock.',
        cites: [['sarris']] },
    ],
  },

  'greek-fire': {
    claims: {
      summary: [['theophanes', 'Years 717–718']],
      dateNote: [['constantineVII', 'Ch. 13'], ['partington']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Theophanes', title: 'An engineer from Syria',
        text: 'Theophanes says that Kallinikos, who had fled from Heliopolis, brought the secret. He credits the city’s rescue to God and the Virgin as well as to the fire.',
        cites: [['theophanes']] },
      { kind: 'legend', tradition: 'Constantine VII', title: 'Revealed by an angel',
        text: 'The emperor told his son never to share it: an angel had shown it to Constantine the Great, and a man who tried to sell it was struck dead by fire at the church door.',
        cites: [['constantineVII', 'Ch. 13']] },
      { kind: 'tradition', tradition: 'Islamic tradition', title: 'Tricked by Leo',
        text: 'Arab writers say that the emperor Leo deceived the commander Maslama into burning or giving up his own food, and that hunger and winter did the rest.',
        cites: [['tabari', 'vol. 24'], ['kennedyConquests']] },
      { kind: 'scholarship', tradition: 'J. R. Partington', title: 'What was it?',
        text: 'Partington went through the old theories, including quicklime and saltpetre, and concluded that it was based on petroleum, pumped through a tube.',
        cites: [['partington']] },
    ],
  },

  verdun: {
    claims: {
      summary: [['annalsBertin', 'Year 843'], ['nelsonCharles']],
      dateNote: [['annalsBertin', 'Year 843']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Janet Nelson', title: 'A bargain between brothers',
        text: 'The shares were worked out by more than a hundred nobles, so that each king had enough estates to pay his followers.',
        cites: [['nelsonCharles']] },
      { kind: 'polemic', tradition: 'Nithard', title: 'A curse on the quarrel',
        text: 'Nithard, a cousin who fought in the war, ends his history in despair: there was once plenty and joy, and now everywhere want and sadness.',
        cites: [['nithard', 'Nithard, Book 4, ch. 7']] },
      { kind: 'polemic', tradition: 'National histories', title: 'The birth of France and Germany',
        text: 'Ernest Renan said in 1882 that France, Germany and the rest had moved towards nationhood ever since Verdun. The brothers themselves had no such plan, and the borders shifted within thirty years.',
        cites: [['renan'], ['nelsonCharles']] },
    ],
  },

  basil: {
    claims: {
      summary: [['skylitzes', 'Basil II, ch. 35']],
      dateNote: [['skylitzes', 'Basil II, ch. 35']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'John Skylitzes', title: 'The tsar falls dead',
        text: 'At the sight of his blinded men, fifteen thousand by this account, Tsar Samuel collapses, and dies two days later.',
        cites: [['skylitzes', 'Basil II, ch. 35']] },
      { kind: 'scholarship', tradition: 'Paul Stephenson', title: 'A name given later',
        text: 'Stephenson finds that nobody called Basil “Bulgar-Slayer” in his lifetime. The name spread more than 150 years later, when Byzantium was again at war with Bulgaria.',
        cites: [['stephenson']] },
      { kind: 'polemic', tradition: 'Modern nationalism', title: 'Hero and villain',
        text: 'In the Balkan wars of 1912–13 Greeks revived him as a national hero, while in Bulgaria he remained the man who put out fifteen thousand pairs of eyes.',
        cites: [['stephenson']] },
    ],
  },

  manzikert: {
    claims: {
      summary: [['attaleiates'], ['psellos', 'Book 7']],
      dateNote: [['attaleiates']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Michael Attaleiates', title: 'Betrayed from behind',
        text: 'Attaleiates says that Andronikos Doukas, a rival’s cousin, spread the word that the emperor was beaten and marched the rearguard away.',
        cites: [['attaleiates']] },
      { kind: 'polemic', tradition: 'Michael Psellos', title: 'His own foolish pride',
        text: 'Psellos, an enemy at court, says that the emperor ignored good advice and fought as if he were a common soldier.',
        cites: [['psellos', 'Book 7']] },
      { kind: 'tradition', tradition: 'Muslim chroniclers', title: 'The sultan’s mercy',
        text: 'The sultan puts on white, ready to die. He asks the captive what he would have done in his place, and frees him. Carole Hillenbrand shows how the story grew into a founding tale of Turkey.',
        cites: [['hillenbrand']] },
      { kind: 'scholarship', tradition: 'John Haldon', title: 'Losses were small',
        text: 'Haldon and others reckon that most of the army got away. It was the civil war that followed, and not the battle, that opened Anatolia.',
        cites: [['haldon']] },
    ],
  },

  concordat: {
    claims: {
      summary: [['bettenson'], ['blumenthal']],
      dateNote: [['bettenson'], ['blumenthal']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Uta-Renate Blumenthal', title: 'Two powers told apart',
        text: 'The ring and staff stood for the bishop’s spiritual office and the sceptre for his lands. After this, kings could no longer pass for priests.',
        cites: [['blumenthal']] },
      { kind: 'polemic', tradition: 'Adalbert of Mainz', title: 'The same slavery as before',
        text: 'The archbishop warned the Pope that with the emperor present at elections the Church would be as unfree as ever. When the terms were read to a council in Rome in 1123 some bishops shouted “We do not approve!”',
        cites: [['blumenthal'], ['stroll']] },
      { kind: 'scholarship', tradition: 'Peter Wilson', title: 'Less a turning point than it looks',
        text: 'Wilson stresses that the deal fitted what was already done, and that German kings went on having a strong say in who became bishop.',
        cites: [['wilsonHRE']] },
    ],
  },

  legnano: {
    claims: {
      summary: [['freed']],
      dateNote: [['freed']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'John Freed', title: 'A real defeat',
        text: 'Barbarossa lost his banner and was missing for days, believed dead. Within a year he had made peace with the Pope he had tried to depose.',
        cites: [['freed']] },
      { kind: 'legend', tradition: 'Milanese legend', title: 'Alberto and the Company of Death',
        text: 'A captain named Alberto da Giussano and nine hundred men swear to die by the war wagon. He first appears in a chronicle written about 150 years later.',
        cites: [['freed']] },
      { kind: 'polemic', tradition: 'Imperial view', title: 'Rebels without respect',
        text: 'The emperor’s uncle, Bishop Otto of Freising, was shocked that Lombard cities gave command to workmen whom other nations kept away from honour.',
        cites: [['ottoFreising', 'Book 2, ch. 13']] },
      { kind: 'polemic', tradition: 'The Risorgimento', title: 'A battle for Italy',
        text: 'Italians fighting Austria in the 19th century made Legnano their own; it is named in the national anthem. The real League had wanted city rights and not a nation.',
        cites: [['freed']] },
    ],
  },

  'fourth-crusade': {
    claims: {
      summary: [['villehardouin'], ['choniates']],
      dateNote: [['villehardouin'], ['choniates']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Villehardouin', title: 'One accident after another',
        text: 'A leader of the crusade, he tells it as a chain of debts, broken promises and brave deeds, and marvels at the plunder.',
        cites: [['villehardouin']] },
      { kind: 'polemic', tradition: 'Niketas Choniates', title: 'Worse than the Saracens',
        text: 'He watched soldiers smash altars and seat a prostitute on the patriarch’s throne. Even Muslims, he wrote, had been kinder when they took Jerusalem.',
        cites: [['choniates']] },
      { kind: 'polemic', tradition: 'Steven Runciman', title: 'A crime against humanity',
        text: 'Runciman wrote that there was never a greater one than the Fourth Crusade, and like many before him laid much of the blame on Venice and its blind old doge.',
        cites: [['runcimanCrus', 'vol. 3']] },
      { kind: 'scholarship', tradition: 'Donald Queller & Thomas Madden', title: 'No plot',
        text: 'They argue that nobody planned it. Too few crusaders came, the debt trapped them, and each choice led to the next.',
        cites: [['quellerMadden']] },
      { kind: 'tradition', tradition: 'The Orthodox Church', title: 'A wound that stayed open',
        text: 'For many Orthodox this, more than 1054, was the real break with Rome. Pope John Paul II expressed sorrow for it in Athens in 2001.',
        cites: [['ware']] },
    ],
  },

  'frederick-ii': {
    claims: {
      summary: [['abulafia'], ['kantorowicz']],
      dateNote: [['abulafia']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Ernst Kantorowicz', title: 'The wonder of the world',
        text: 'Kantorowicz painted him as a genius and almost a messiah, in words that Nazis later enjoyed and he, a Jewish refugee, came to regret.',
        cites: [['kantorowicz']] },
      { kind: 'polemic', tradition: 'Pope Gregory IX', title: 'A beast from the sea',
        text: 'The Pope accused him of saying that the world had been fooled by three impostors, Moses, Jesus and Muhammad. Frederick denied it.',
        cites: [['abulafia'], ['kantorowicz']] },
      { kind: 'tradition', tradition: 'Muslim chroniclers', title: 'Grief in Damascus',
        text: 'Preachers wept in the mosque at the loss of Jerusalem and cursed the sultan who had signed it away. One writer thought that the emperor did not believe in his own religion.',
        cites: [['gabrieli']] },
      { kind: 'legend', tradition: 'The sleeping emperor', title: 'He lives and does not live',
        text: 'After his death false Fredericks appeared, and people said that he slept inside a mountain and would return. The legend later moved to his grandfather Barbarossa.',
        cites: [['kantorowicz'], ['freed']] },
      { kind: 'scholarship', tradition: 'David Abulafia', title: 'A ruler of his time',
        text: 'Abulafia strips away the wonder and finds a fairly conventional king trying to hold on to what he had inherited.',
        cites: [['abulafia']] },
    ],
  },

  'rudolf-habsburg': {
    claims: {
      summary: [['wheatcroft'], ['wilsonHRE']],
      dateNote: [['wilsonHRE']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Andrew Wheatcroft', title: 'A careful climber',
        text: 'Rudolf was in his fifties and richer than the story suggests. He used the crown to win land for his sons.',
        cites: [['wheatcroft']] },
      { kind: 'legend', tradition: 'Habsburg legend', title: 'The horse and the priest',
        text: 'Out hunting, Rudolf gives his horse to a priest who is carrying the sacrament to a dying man, and is rewarded with a crown. Schiller made it into a ballad.',
        cites: [['wheatcroft']] },
      { kind: 'polemic', tradition: 'Ottokar of Bohemia', title: 'The poor count',
        text: 'The Bohemian king had expected to be chosen, and refused to accept a mere count as his lord. He lost Austria, and in 1278 his life.',
        cites: [['wilsonHRE']] },
    ],
  },

  'golden-bull': {
    claims: {
      summary: [['bettenson'], ['wilsonHRE']],
      dateNote: [['wilsonHRE']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Peter Wilson', title: 'Rules that prevented war',
        text: 'By fixing who voted and how, the Bull put an end to double elections. It passed over the Pope’s claim to approve the king without a word.',
        cites: [['wilsonHRE']] },
      { kind: 'polemic', tradition: 'Rudolf IV of Austria', title: 'The forged reply',
        text: 'Left off the list of electors, the Habsburg duke produced charters, two of them supposedly from Julius Caesar and Nero, that made him an “archduke”. Petrarch saw through them.',
        cites: [['wheatcroft']] },
      { kind: 'polemic', tradition: 'James Bryce', title: 'Anarchy made legal',
        text: 'Bryce wrote that Charles “legalized anarchy, and called it a constitution”, since each elector became almost a king.',
        cites: [['bryceHRE']] },
    ],
  },

  durer: {
    claims: {
      summary: [['panofsky'], ['koerner']],
      dateNote: [['koerner']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Erwin Panofsky', title: 'A gift from God',
        text: 'Panofsky sees no arrogance in the pose. Dürer believed that an artist’s power comes from God and that he should form himself in Christ’s likeness.',
        cites: [['panofsky']] },
      { kind: 'scholarship', tradition: 'Joseph Koerner', title: 'The birth of the artist',
        text: 'For Koerner the picture announces something new: art as the work of one person whose hand can be recognised.',
        cites: [['koerner']] },
      { kind: 'polemic', tradition: 'Later uses', title: 'The most German artist',
        text: 'Romantics, nationalists and then the Nazis claimed him as the pure German master, though he learned much in Italy and said so.',
        cites: [['koerner']] },
    ],
  },

  'peasants-war': {
    claims: {
      summary: [['scottScribner'], ['blickle']],
      dateNote: [['blickle']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Twelve Articles', title: 'Christ has made us free',
        text: 'The peasants asked to choose their own pastors and to be shown from the Bible where they were wrong.',
        cites: [['scottScribner']] },
      { kind: 'polemic', tradition: 'Martin Luther', title: '“Smite, slay and stab”',
        text: 'Luther first blamed the lords. Then, shocked by the violence, he told them to strike down the rebels as one must kill a mad dog.',
        cites: [['scottScribner']] },
      { kind: 'heresy', tradition: 'Thomas Müntzer', title: 'The time of harvest',
        text: 'Müntzer preached that God was calling the poor to cut down the godless. He was tortured and beheaded after the slaughter at Frankenhausen.',
        cites: [['scottScribner']] },
      { kind: 'polemic', tradition: 'Friedrich Engels', title: 'A revolution too early',
        text: 'Engels saw a class war that failed as the revolutions of 1848 had failed. Communist East Germany made Müntzer a hero.',
        cites: [['engels']] },
      { kind: 'scholarship', tradition: 'Peter Blickle', title: 'The revolution of the common man',
        text: 'Blickle argues that townsmen and miners joined in, and that they wanted a new order based on village self-government.',
        cites: [['blickle']] },
    ],
  },

  'rome-1527': {
    claims: {
      summary: [['hook'], ['cellini', '1.34–38']],
      dateNote: [['cellini', '1.34–38']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judith Hook', title: 'Nobody was in control',
        text: 'The army had not been paid and its commander died in the first assault. Hook stresses that Spaniards and Italians looted beside the Lutherans.',
        cites: [['hook']] },
      { kind: 'polemic', tradition: 'Benvenuto Cellini', title: 'I shot the Duke',
        text: 'Cellini boasts that his own gun brought down the Duke of Bourbon in the fog, and later wounded the Prince of Orange. Few believe all of it.',
        cites: [['cellini', '1.34; 1.38']] },
      { kind: 'polemic', tradition: 'Alfonso de Valdés', title: 'God’s judgement on Rome',
        text: 'The emperor’s secretary wrote a dialogue in which the sack is punishment for the corruption of the clergy, and Charles is not to blame.',
        cites: [['valdes']] },
    ],
  },

  augsburg: {
    claims: {
      summary: [['whaley', 'vol. 1']],
      dateNote: [['whaley', 'vol. 1']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Joachim Whaley', title: 'Peace before truth',
        text: 'Lawyers found a way for two faiths to live under one law without either giving up its claims. Whaley counts it as a real success.',
        cites: [['whaley', 'vol. 1']] },
      { kind: 'polemic', tradition: 'Pope Paul IV', title: 'A pact with heresy',
        text: 'The Pope refused to accept it. The emperor Charles V would not put his own name to it and left the matter to his brother.',
        cites: [['whaley', 'vol. 1']] },
      { kind: 'polemic', tradition: 'The disputed clauses', title: 'Two promises that did not match',
        text: 'A rule that Church lands must stay Catholic was never agreed by the Lutherans. A secret promise to protect Lutherans in those lands was later denied. Both helped to bring on war.',
        cites: [['whaley', 'vol. 1'], ['wilsonTragedy']] },
    ],
  },

  'rudolf-prague': {
    claims: {
      summary: [['evansRudolf']],
      dateNote: [['evansRudolf']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'R. J. W. Evans', title: 'A search for harmony',
        text: 'Evans argues that art, magic and science in Prague were one attempt to find the hidden order of a world breaking apart.',
        cites: [['evansRudolf']] },
      { kind: 'polemic', tradition: 'His own family', title: 'Unfit to rule',
        text: 'In 1606 his brothers declared him ill in mind and began to take his crowns from him one by one.',
        cites: [['evansRudolf'], ['wilsonTragedy']] },
      { kind: 'scholarship', tradition: 'Thomas DaCosta Kaufmann', title: 'The legend of the mad emperor',
        text: 'Kaufmann traces how the picture of a crazed recluse was put together, first by his enemies and then by novelists.',
        cites: [['kaufmannRudolf']] },
      { kind: 'legend', tradition: 'Prague Jewish legend', title: 'The Golem',
        text: 'Rabbi Judah Loew shapes a man of clay to guard the ghetto. Hillel Kieval shows that the tale was attached to him only in the 19th century.',
        cites: [['kieval']] },
    ],
  },

  'white-mountain': {
    claims: {
      summary: [['wilsonTragedy']],
      dateNote: [['wilsonTragedy']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Peter Wilson', title: 'Quick and avoidable',
        text: 'The rebels were badly paid and badly led. The victory encouraged the Emperor to go further than he had needed to.',
        cites: [['wilsonTragedy']] },
      { kind: 'legend', tradition: 'Catholic tradition', title: 'Our Lady of Victory',
        text: 'A Spanish friar, Dominic of Jesus and Mary, rode among the troops with a damaged picture of the Nativity round his neck. A church in Rome was renamed in thanks.',
        cites: [['louthan']] },
      { kind: 'polemic', tradition: 'Czech national memory', title: 'The time of darkness',
        text: 'Later Czechs remembered three centuries of foreign rule and forced conversion. A crowd pulled down the Marian column in Prague in 1918.',
        cites: [['louthan']] },
      { kind: 'scholarship', tradition: 'Howard Louthan', title: 'Force and persuasion',
        text: 'Louthan finds that Bohemia became Catholic again through schools, pilgrimages and music as well as through exile and fear.',
        cites: [['louthan']] },
    ],
  },

  magdeburg: {
    claims: {
      summary: [['wilsonTragedy'], ['helfferich']],
      dateNote: [['helfferich', 'Otto von Guericke on the sack of Magdeburg']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Otto von Guericke', title: 'Nothing but beating and burning',
        text: 'A city councillor whose own house was plundered, Guericke describes fire, ransom and murder until the great city was gone within a day.',
        cites: [['helfferich', 'Otto von Guericke on the sack of Magdeburg']] },
      { kind: 'polemic', tradition: 'The Imperial side', title: 'They burned it themselves',
        text: 'Pappenheim wrote that no such work of God had been seen since the fall of Jerusalem. Catholics blamed the Swedish commander Falkenberg for the fire.',
        cites: [['helfferich'], ['wilsonTragedy']] },
      { kind: 'polemic', tradition: 'Protestant pamphlets', title: 'The butchery of a bride',
        text: 'The city’s name means “maiden’s town”, and hundreds of pamphlets told of a virgin forced into marriage by old Tilly. “Magdeburg mercy” became a cry for revenge.',
        cites: [['wilsonTragedy']] },
      { kind: 'scholarship', tradition: 'Peter Wilson', title: 'Probably not planned',
        text: 'Wilson thinks that Tilly needed the city whole as a base, and that small fires set in the assault got out of hand.',
        cites: [['wilsonTragedy']] },
    ],
  },

  lutzen: {
    claims: {
      summary: [['wilsonLutzen']],
      dateNote: [['wilsonLutzen']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Peter Wilson', title: 'Neither side clearly won',
        text: 'Wallenstein drew off in the night and left the field and his guns to the Swedes. Losses were about even.',
        cites: [['wilsonLutzen']] },
      { kind: 'polemic', tradition: 'Protestant memory', title: 'A martyr for the faith',
        text: 'Pastors compared Gustavus with Joshua and Judas Maccabeus. Memorial services are still held where he fell.',
        cites: [['wilsonLutzen']] },
      { kind: 'legend', tradition: 'Rumour', title: 'Murdered by a friend',
        text: 'Soon it was whispered that Duke Franz Albrecht of Lauenburg, who had been riding beside him, had shot him in the back. No proof was found.',
        cites: [['wilsonLutzen']] },
      { kind: 'scholarship', tradition: 'The king’s motives', title: 'Faith or power?',
        text: 'Sweden was paid by Catholic France, and Gustavus wanted the Baltic coast. Wilson thinks that the religious cause has been overstated.',
        cites: [['wilsonTragedy']] },
    ],
  },

  bach: {
    claims: {
      summary: [['wolffBach']],
      dateNote: [['wolffBach']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christoph Wolff', title: 'The learned musician',
        text: 'Wolff shows a man who saw music as a science that reveals the order of God’s creation.',
        cites: [['wolffBach']] },
      { kind: 'polemic', tradition: 'The Leipzig council', title: 'Second best',
        text: 'One councillor remarked that since the best men could not be had, they must take a mediocre one. Whether he was speaking of Bach’s music or his Latin teaching is disputed.',
        cites: [['bachReader']] },
      { kind: 'polemic', tradition: 'Johann Adolph Scheibe', title: 'Too much art',
        text: 'In 1737 the critic Scheibe complained that Bach’s pieces were overloaded and confused, and lacked what is natural.',
        cites: [['bachReader']] },
      { kind: 'legend', tradition: 'The forgotten genius', title: 'Mendelssohn found him',
        text: 'It is often said that Bach was forgotten until Mendelssohn led the St Matthew Passion in 1829. Mozart and Beethoven had in fact studied him closely.',
        cites: [['wolffBach']] },
    ],
  },

  'maria-theresa': {
    claims: {
      summary: [['stollberg']],
      dateNote: [['stollberg']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Austrian tradition', title: 'Mother of her country',
        text: 'She is said to have won over the Hungarian nobles with her baby in her arms: “Our life and blood for our king!”',
        cites: [['stollberg']] },
      { kind: 'scholarship', tradition: 'Barbara Stollberg-Rilinger', title: 'The scene that never was',
        text: 'The infant Joseph was not there that day; the picture joins two moments. The author sets out to clear away the myth of the perfect mother and ruler.',
        cites: [['stollberg']] },
      { kind: 'polemic', tradition: 'The Jews of Prague', title: 'Driven out in winter',
        text: 'In December 1744 she ordered all Jews to leave Prague, on a rumour that they had helped the enemy. Ministers and foreign courts protested, and they were let back in 1748.',
        cites: [['stollberg']] },
    ],
  },

  mozart: {
    claims: {
      summary: [['solomonMozart'], ['mozartLetters']],
      dateNote: [['mozartLetters', '9 June 1781']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Maynard Solomon', title: 'A son breaking free',
        text: 'Solomon tells the move to Vienna as an escape from his father as much as from the archbishop.',
        cites: [['solomonMozart']] },
      { kind: 'legend', tradition: 'Vienna gossip', title: 'Poisoned by Salieri',
        text: 'The rumour spread in the 1820s, and Pushkin and then the film Amadeus made it famous. Doctors who saw Mozart spoke of a fever, and Salieri denied it.',
        cites: [['stafford']] },
      { kind: 'scholarship', tradition: 'William Stafford', title: 'The myth of the pauper’s grave',
        text: 'Mozart earned well and spent more. Stafford shows that he was buried as most Viennese were under the rules of the time, and not thrown into a pit.',
        cites: [['stafford']] },
    ],
  },

  austerlitz: {
    claims: {
      summary: [['goetz']],
      dateNote: [['goetz']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Robert Goetz', title: 'A trap well laid',
        text: 'Napoleon gave up the Pratzen heights to look weak, then struck through the middle when the Allies went round him.',
        cites: [['goetz']] },
      { kind: 'polemic', tradition: 'Napoleon’s bulletin', title: 'Twenty thousand drowned',
        text: 'He claimed that thousands of fleeing Russians had died under the ice of the ponds. When the ponds were drained only a few bodies were found.',
        cites: [['goetz']] },
      { kind: 'polemic', tradition: 'Leo Tolstoy', title: 'The clever plan meant nothing',
        text: 'In War and Peace the generals sleep through the briefing or lecture from maps, and Prince Andrei, lying wounded, sees only the endless sky.',
        cites: [['warPeace', 'Book 3']] },
      { kind: 'polemic', tradition: 'Tsar Alexander', title: 'Kutuzov did not speak up',
        text: 'The Tsar later blamed his old commander for not opposing the attack more firmly. Kutuzov had wanted to go on retreating.',
        cites: [['goetz']] },
    ],
  },
};
