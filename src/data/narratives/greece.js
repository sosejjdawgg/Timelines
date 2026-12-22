// Accounts and sources for the Ancient Greece lane. The format and the writing rules are at the
// top of ../narratives.js.

export const GREECE_NARRATIVES = {
  thera: {
    claims: {
      summary: [['manning']],
      dateNote: [['manning']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Sturt Manning', title: 'About 1600, by radiocarbon',
        text: 'Manning uses tree rings and radiocarbon, including an olive branch buried alive in the ash, to argue for a date well before the one that older books give.',
        cites: [['manning']] },
      { kind: 'scholarship', tradition: 'Spyridon Marinatos', title: 'It destroyed the Minoans',
        text: 'The digger of Akrotiri proposed in 1939 that the eruption ruined Crete. The palaces are now known to have lasted for generations after it.',
        cites: [['marinatos']] },
      { kind: 'legend', tradition: 'Plato', title: 'Atlantis',
        text: 'Plato tells of a great island swallowed by the sea in a day and a night. Many have seen Thera behind it; most scholars think that Plato made the story up to teach a lesson.',
        cites: [['platoTim', 'Timaeus 24e–25d']] },
      { kind: 'scholarship', tradition: 'Barbara Sivertsen', title: 'Darkness over Egypt',
        text: 'Sivertsen links the ash and waves with the plagues and the parting of the sea in the Bible. Few historians of Israel have accepted it.',
        cites: [['sivertsen']] },
    ],
  },

  mycenae: {
    claims: {
      summary: [['gere'], ['schliemann']],
      dateNote: [['gere']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Cathy Gere', title: 'A treasure and its legend',
        text: 'Gere shows how much the find owed to Homer, and how each age has made its own Mycenae.',
        cites: [['gere']] },
      { kind: 'polemic', tradition: 'Heinrich Schliemann', title: 'These are Agamemnon’s tombs',
        text: 'Schliemann believed that Pausanias had pointed him to the graves of the murdered king and his friends, and telegraphed the King of Greece.',
        cites: [['schliemann'], ['pausanias', '2.16.6']] },
      { kind: 'scholarship', tradition: 'David Traill', title: 'Did he plant the mask?',
        text: 'Traill noted that the finest mask looks unlike the others and that Schliemann had told lies before.',
        cites: [['traill']] },
      { kind: 'scholarship', tradition: 'Oliver Dickinson', title: 'The mask is genuine',
        text: 'Dickinson answers that the digging was closely watched and that details of the mask could not have been known to a forger.',
        cites: [['dickinson']] },
    ],
  },

  'linear-b': {
    claims: {
      summary: [['chadwick']],
      dateNote: [['chadwick']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'John Chadwick', title: '“I have come to the conclusion …”',
        text: 'Chadwick, who worked with Ventris, tells how the architect announced on the radio in 1952 that the tablets were written in Greek.',
        cites: [['chadwick']] },
      { kind: 'polemic', tradition: 'Arthur Evans', title: 'It could not be Greek',
        text: 'The digger of Knossos was certain that the Minoans had ruled the mainland and that their language was not Greek. His authority held back the answer for decades.',
        cites: [['chadwick'], ['fox']] },
      { kind: 'scholarship', tradition: 'Margalit Fox', title: 'The woman who laid the ground',
        text: 'Fox restores Alice Kober of Brooklyn, whose thousands of hand-cut cards showed how the words changed their endings. She died two years before the solution.',
        cites: [['fox']] },
    ],
  },

  'bronze-collapse': {
    claims: {
      summary: [['cline']],
      dateNote: [['cline']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Eric Cline', title: 'A perfect storm',
        text: 'Cline argues that no single cause is enough. A closely linked world failed all together.',
        cites: [['cline']] },
      { kind: 'legend', tradition: 'Greek tradition', title: 'The return of Heracles’ sons',
        text: 'Greeks said that eighty years after Troy the Dorians came south with the descendants of Heracles and took back the Peloponnese.',
        cites: [['thucydides', '1.12']] },
      { kind: 'scholarship', tradition: 'Robert Drews', title: 'A new way of war',
        text: 'Drews holds that foot soldiers with javelins and long swords had learned to beat chariots, and burned the palaces that relied on them.',
        cites: [['drews']] },
      { kind: 'scholarship', tradition: 'Archaeologists on the Dorians', title: 'An invasion with no footprints',
        text: 'Digging has found no new people arriving with new things at the right moment. Many now doubt that there was a Dorian invasion at all.',
        cites: [['cline'], ['drews']] },
    ],
  },

  olympics: {
    claims: {
      summary: [['pausanias', '5.7–8']],
      dateNote: [['christesen']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Pausanias', title: 'Koroibos the cook',
        text: 'When the Games were renewed there was only a foot-race. Koroibos of Elis won it, and his grave was shown on the border.',
        cites: [['pausanias', '5.8.6; 8.26.4']] },
      { kind: 'legend', tradition: 'Pindar', title: 'Founded by Heracles',
        text: 'Heracles marks out the ground after cleaning the stables of Augeas, and plants the olives that give the crowns.',
        cites: [['pindar', 'Olympian 10']] },
      { kind: 'legend', tradition: 'Pelops', title: 'A race for a bride',
        text: 'Others told of Pelops, who won Hippodamia by beating her father’s chariot, with a bribe to the man who fixed the wheels.',
        cites: [['pindar', 'Olympian 1'], ['pausanias', '5.13–14']] },
      { kind: 'scholarship', tradition: 'Paul Christesen', title: 'A date built on guesswork',
        text: 'Christesen shows that Hippias had few old records and may have counted backwards. Plutarch already said that his list rested on nothing firm.',
        cites: [['christesen'], ['plutarchLives', 'Numa 1']] },
    ],
  },

  sappho: {
    claims: {
      summary: [['campbell']],
      dateNote: [['campbell'], ['finglassKelly']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Sappho', title: '“Someone will remember us”',
        text: '“Someone, I say, will remember us in the future.”',
        cites: [['campbell', 'Fragment 147']] },
      { kind: 'legend', tradition: 'Ovid and the comic poets', title: 'She leapt for love of a man',
        text: 'In Ovid she writes to the ferryman Phaon, who has left her, and jumps from the Leucadian rock. The tale probably comes from the comic stage.',
        cites: [['ovidHeroides', 'Letter 15'], ['campbell']] },
      { kind: 'polemic', tradition: 'Ancient gossip', title: '“Irregular in her ways”',
        text: 'A papyrus life says that some accused her of being a lover of women. For most of history editors explained this away.',
        cites: [['campbell']] },
      { kind: 'scholarship', tradition: 'Glenn Most', title: 'Every age makes its own',
        text: 'Teacher, priestess, wife, lover of women: Most shows how each period has rebuilt Sappho from the same few lines.',
        cites: [['mostSappho'], ['finglassKelly']] },
    ],
  },

  solon: {
    claims: {
      summary: [['constAth', '5–12'], ['plutarchLives', 'Solon']],
      dateNote: [['constAth', '5–14']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Solon', title: 'A wolf among hounds',
        text: 'He says that he stood with a strong shield before both sides and let neither win unjustly, turning about like a wolf among a pack of dogs.',
        cites: [['gerber', 'Solon, fragments 5 and 36']] },
      { kind: 'polemic', tradition: 'His critics', title: 'Friends who knew too soon',
        text: 'It was said that he let slip his plan to cancel debts, and that friends borrowed money, bought land and never paid.',
        cites: [['constAth', '6']] },
      { kind: 'polemic', tradition: 'Both parties', title: 'Neither side was happy',
        text: 'The rich were angry at their losses, and the poor had hoped that he would share out the land.',
        cites: [['constAth', '11–12']] },
      { kind: 'scholarship', tradition: 'M. I. Finley', title: 'Freedom built on slavery',
        text: 'Finley argued that once citizens could no longer be enslaved for debt, the rich turned to foreigners bought as slaves.',
        cites: [['finleyDem']] },
    ],
  },

  thales: {
    claims: {
      summary: [['herodotus', '1.74'], ['diogenesL', '1.22–44']],
      dateNote: [['herodotus', '1.74'], ['dicks']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Aristotle', title: 'The first to seek a first principle',
        text: 'Aristotle says that Thales began this kind of philosophy, holding that everything comes from water.',
        cites: [['diogenesL', '1.27']] },
      { kind: 'scholarship', tradition: 'D. R. Dicks', title: 'He could not have known',
        text: 'Dicks argued that nobody at that time, not even in Babylon, could say where an eclipse of the Sun would be seen.',
        cites: [['dicks']] },
      { kind: 'legend', tradition: 'Plato and Aristotle', title: 'Down the well, and into the money',
        text: 'A servant girl laughs when he falls into a well while watching the stars. In another tale he foresees a good harvest and corners the olive presses, to show that philosophers could be rich.',
        cites: [['diogenesL', '1.34'], ['aristotlePol', '1259a']] },
      { kind: 'polemic', tradition: 'Josephus', title: 'He learned it in the East',
        text: 'The Jewish writer Josephus says that everyone agrees the first Greek philosophers were pupils of Egyptians and Chaldeans.',
        cites: [['josephusApion', '1.14']] },
    ],
  },

  thespis: {
    claims: {
      summary: [['marmor'], ['aristotlePoetics']],
      dateNote: [['marmor']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Parian Marble', title: 'The prize was a goat',
        text: 'The stone says that Thespis was the first to act in the city, and that a goat was set as the prize.',
        cites: [['marmor']] },
      { kind: 'polemic', tradition: 'Aristotle', title: 'Drama grew from the chorus',
        text: 'In the Poetics Aristotle says that tragedy came from the leaders of choral songs and that Aeschylus brought in a second actor. He does not mention Thespis.',
        cites: [['aristotlePoetics', 'Ch. 4']] },
      { kind: 'polemic', tradition: 'Plutarch’s Solon', title: 'Lies on the stage',
        text: 'Old Solon asks Thespis whether he is not ashamed to tell so many lies in public. Soon, he warns, we shall find such play in our contracts too.',
        cites: [['plutarchLives', 'Solon 29']] },
      { kind: 'scholarship', tradition: 'W. R. Connor', title: 'A festival of democracy?',
        text: 'Connor argues that the great city festival began only after the tyrants fell, about 501. If so, the date for Thespis is doubtful.',
        cites: [['connor']] },
    ],
  },

  pythagoras: {
    claims: {
      summary: [['diogenesL', '8.1–50']],
      dateNote: [['burkertLore']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Walter Burkert', title: 'A holy man, not a mathematician',
        text: 'Burkert argues that he was a religious teacher, and that the philosophy of number was the work of later followers such as Philolaus.',
        cites: [['burkertLore']] },
      { kind: 'legend', tradition: 'Iamblichus and others', title: 'The golden thigh',
        text: 'He is seen in two cities on one day, is greeted by a river and shows a thigh of gold. Some took him for Apollo.',
        cites: [['iamblichus', 'Iamblichus, Life of Pythagoras 28']] },
      { kind: 'polemic', tradition: 'Heraclitus', title: 'A clever fraud',
        text: 'Heraclitus, not much younger, said that he had picked wisdom out of other men’s books: much learning and artful trickery.',
        cites: [['diogenesL', '8.6']] },
      { kind: 'legend', tradition: 'His death', title: 'Stopped by a bean field',
        text: 'Chased by enemies, he comes to a field of beans and lets himself be killed rather than trample it. Other writers have him escape, or starve in a temple.',
        cites: [['diogenesL', '8.39–40']] },
    ],
  },

  cleisthenes: {
    claims: {
      summary: [['herodotus', '5.66–73'], ['constAth', '20–22']],
      dateNote: [['herodotus', '5.66–73'], ['constAth', '20–22']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Herodotus', title: 'He took the people as his partner',
        text: 'Losing a struggle with another noble, Cleisthenes brings the common people to his side, though he had looked down on them before.',
        cites: [['herodotus', '5.66; 5.69']] },
      { kind: 'scholarship', tradition: 'Josiah Ober', title: 'The people made the revolution',
        text: 'Ober points out that the crowd besieged the Spartans on the Acropolis when Cleisthenes was in exile. The leader followed the people.',
        cites: [['ober']] },
      { kind: 'legend', tradition: 'Athenian legend', title: 'The lovers who killed the tyrant',
        text: 'Songs gave the credit to Harmodius and Aristogeiton. Thucydides says that this is wrong: they killed the tyrant’s brother in a private quarrel, and it was Sparta that ended the tyranny.',
        cites: [['thucydides', '6.53–59']] },
      { kind: 'polemic', tradition: 'The Old Oligarch’s kind', title: 'Rule by the worst',
        text: 'A hostile Athenian writer of the next century said that democracy gives the good things to the bad people, and admitted that it did so very well.',
        cites: [['xenoOldOlig']] },
    ],
  },

  salamis: {
    claims: {
      summary: [['aeschylus', 'Persians 353–471'], ['herodotus', '8.40–96']],
      dateNote: [['aeschylus'], ['herodotus', 'Book 8']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Aeschylus', title: '“O sons of Greeks, go on!”',
        text: 'The queen of Persia hears from a messenger how the straits were choked with wrecks and the Greeks struck men like tunny fish.',
        cites: [['aeschylus', 'Persians 402–432']] },
      { kind: 'polemic', tradition: 'Artemisia, in Herodotus', title: 'She told him not to fight',
        text: 'Queen Artemisia of Halicarnassus fought for Xerxes and had advised against the battle. When he saw her ship sink another he cried that his men had become women and his women men.',
        cites: [['herodotus', '8.68; 8.88']] },
      { kind: 'scholarship', tradition: 'Edith Hall', title: 'Making the barbarian',
        text: 'Hall argues that plays such as this one invented the soft and slavish Persian so that Greeks could feel free and manly.',
        cites: [['hallBarbarian']] },
      { kind: 'scholarship', tradition: 'Pierre Briant', title: 'Less important in Persia',
        text: 'No Persian account survives. Briant points out that the empire stayed strong for a century and a half, and warns against seeing it only through Greek eyes.',
        cites: [['briant']] },
    ],
  },

  plataea: {
    claims: {
      summary: [['herodotus', '9.1–89']],
      dateNote: [['herodotus', '9.81']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Herodotus', title: 'The finest victory we know',
        text: 'He gives the glory to the Spartan Pausanias, who then has a Persian and a Spartan dinner laid side by side and laughs that men with so much came to rob men with so little.',
        cites: [['herodotus', '9.64; 9.82']] },
      { kind: 'polemic', tradition: 'Plutarch', title: 'He slandered the Greeks',
        text: 'Plutarch, from near Thebes, says that Herodotus gives the victory to three cities and makes the rest out to be cowards.',
        cites: [['plutarchMalice']] },
      { kind: 'polemic', tradition: 'Thebes', title: 'We had no choice',
        text: 'Thebes fought on the Persian side. Its envoys later claimed that a small clique had dragged the city into it.',
        cites: [['thucydides', '3.62']] },
      { kind: 'scholarship', tradition: 'Paul Cartledge', title: 'Memory at war',
        text: 'Cartledge studies an oath the Greeks were said to have sworn before the battle, and shows how Athens and Sparta fought over who had saved Greece.',
        cites: [['cartledgePlataea']] },
    ],
  },

  herodotus: {
    claims: {
      summary: [['herodotus', '1.1; Preface']],
      dateNote: [['herodotus'], ['hartogMirror']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Cicero', title: 'The father of history',
        text: 'Cicero gave him the title, and in the same breath said that his work is full of stories.',
        cites: [['ciceroLaws', '1.5']] },
      { kind: 'polemic', tradition: 'Thucydides', title: 'A prize for the moment',
        text: 'Thucydides, without naming anyone, scorns writers who aim to please the ear. His own work is to be “a possession for all time”.',
        cites: [['thucydides', '1.21–22']] },
      { kind: 'polemic', tradition: 'Plutarch', title: 'The father of lies',
        text: 'Plutarch charges him with malice, with favouring foreigners and with blackening Greek cities.',
        cites: [['plutarchMalice']] },
      { kind: 'scholarship', tradition: 'François Hartog', title: 'A mirror for Greeks',
        text: 'Hartog reads his Scythians and Egyptians as Greeks turned upside down, telling us how Greeks saw themselves.',
        cites: [['hartogMirror']] },
    ],
  },

  parthenon: {
    claims: {
      summary: [['plutarchLives', 'Pericles 12–13']],
      dateNote: [['plutarchLives', 'Pericles 13']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Plutarch', title: 'New for ever',
        text: 'Each work looked old at once in its beauty, yet stays fresh, as if an ageless spirit had been breathed into it.',
        cites: [['plutarchLives', 'Pericles 13']] },
      { kind: 'polemic', tradition: 'Pericles’ enemies', title: 'Decked out like a vain woman',
        text: 'They cried that Athens was robbing the war fund of its allies to gild the city with thousand-talent temples.',
        cites: [['plutarchLives', 'Pericles 12']] },
      { kind: 'scholarship', tradition: 'Joan Connelly', title: 'A sacrifice on the frieze',
        text: 'Most scholars see the frieze as the festival procession of Athena. Connelly thinks that it shows the mythical king Erechtheus about to give up his daughter to save the city.',
        cites: [['connelly']] },
      { kind: 'polemic', tradition: 'Greece and the British Museum', title: 'Where the marbles belong',
        text: 'Lord Elgin’s men took about half of the sculpture. Byron called it robbery at the time. London says that it was bought lawfully; Greece asks for its return.',
        cites: [['stClair'], ['byron', 'Canto 2']] },
    ],
  },

  'athens-plague': {
    claims: {
      summary: [['thucydides', '2.47–54']],
      dateNote: [['thucydides', '2.48']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Thucydides', title: 'Nothing helped',
        text: 'Doctors died first. Prayers and oracles were useless, and people stopped fearing gods or laws because good and bad died alike.',
        cites: [['thucydides', '2.47–53']] },
      { kind: 'polemic', tradition: 'What Athenians said', title: 'Apollo had promised it',
        text: 'Some recalled an oracle that the god would fight on Sparta’s side. Others remembered an old verse: a Dorian war will come, and plague with it.',
        cites: [['thucydides', '2.54']] },
      { kind: 'scholarship', tradition: 'Manolis Papagrigorakis', title: 'It was typhoid',
        text: 'In 2006 his team reported typhoid DNA in teeth from a mass grave of the time.',
        cites: [['papagrig']] },
      { kind: 'scholarship', tradition: 'Beth Shapiro and colleagues', title: 'No proof',
        text: 'They answered that the DNA was not that of typhoid and might come from the soil. Smallpox, typhus and others are still proposed.',
        cites: [['shapiroPlague']] },
    ],
  },

  syracuse: {
    claims: {
      summary: [['thucydides', 'Books 6–7']],
      dateNote: [['thucydides', '7.75–87']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Thucydides', title: 'Greed for the far away',
        text: 'He says that a passion for the voyage fell on everybody, and that those who doubted kept quiet for fear of seeming unpatriotic.',
        cites: [['thucydides', '6.24']] },
      { kind: 'polemic', tradition: 'Thucydides, elsewhere', title: 'It need not have failed',
        text: 'In another place he says that the plan was not so much wrong as badly supported by quarrelling politicians at home.',
        cites: [['thucydides', '2.65']] },
      { kind: 'legend', tradition: 'Plutarch', title: 'Saved by Euripides',
        text: 'Some prisoners won food or freedom by reciting Euripides, whose verses the Sicilians loved.',
        cites: [['plutarchLives', 'Nicias 29']] },
      { kind: 'scholarship', tradition: 'Donald Kagan', title: 'Blame Nicias',
        text: 'Kagan argues that the cautious general Nicias made the force too large by trying to put the voters off, and then lost it by delay.',
        cites: [['kaganWar']] },
    ],
  },

  hippocrates: {
    claims: {
      summary: [['hippocCorpus', 'On the Sacred Disease; Oath']],
      dateNote: [['jouanna'], ['hippocCorpus']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'On the Sacred Disease', title: 'No more divine than any other',
        text: 'The writer says that epilepsy has a natural cause, and that people called it sacred because they did not understand it.',
        cites: [['hippocCorpus', 'On the Sacred Disease 1']] },
      { kind: 'legend', tradition: 'Later lives of Hippocrates', title: 'He refused Persia’s gold',
        text: 'In letters forged centuries later he turns down the king of Persia, and in Athens he drives off the plague with fires.',
        cites: [['jouanna']] },
      { kind: 'scholarship', tradition: 'Helen King', title: 'A father invented',
        text: 'King shows how little is certain, and how sayings such as “let food be thy medicine” were made up and pinned on him.',
        cites: [['kingHipp']] },
      { kind: 'tradition', tradition: 'The cult of Asclepius', title: 'Healed in a dream',
        text: 'Hippocrates’ own guild claimed descent from the god. Patients went on sleeping in his temples to be cured, and the Oath itself swears by him.',
        cites: [['hippocCorpus', 'Oath'], ['jouanna']] },
    ],
  },

  'athens-falls': {
    claims: {
      summary: [['xenophon', '2.2–4']],
      dateNote: [['xenophon', '2.2.23']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Xenophon', title: 'The beginning of freedom',
        text: 'The walls were pulled down with great zeal to the music of flute girls, for people thought that day the beginning of freedom for Greece.',
        cites: [['xenophon', '2.2.23']] },
      { kind: 'polemic', tradition: 'Corinth and Thebes', title: 'Wipe Athens out',
        text: 'Sparta’s allies wanted the city destroyed. The Spartans refused to enslave a city that had done great good for Greece.',
        cites: [['xenophon', '2.2.19–20']] },
      { kind: 'polemic', tradition: 'Plato', title: 'The old rule looked like gold',
        text: 'Plato, a relation of two of the Thirty, first had hopes of them. His Socrates risks his life by refusing to arrest a man for them.',
        cites: [['platoApol', '32c–d']] },
      { kind: 'scholarship', tradition: 'Pierre Briant', title: 'Won with Persian money',
        text: 'Sparta’s fleet was paid for by the prince Cyrus. Briant treats the end of the war as a success for the Great King as much as for Sparta.',
        cites: [['briant']] },
    ],
  },

  leuctra: {
    claims: {
      summary: [['xenophon', '6.4'], ['plutarchLives', 'Pelopidas 23']],
      dateNote: [['xenophon', '6.4'], ['plutarchLives', 'Pelopidas 23']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Plutarch', title: 'The sacred band',
        text: 'He credits Epaminondas’ slanting line, and Pelopidas, who led three hundred picked men, said to be pairs of lovers, at a run.',
        cites: [['plutarchLives', 'Pelopidas 18–23']] },
      { kind: 'polemic', tradition: 'Xenophon', title: 'Bad luck and wine',
        text: 'Xenophon, a friend of Sparta, says that everything went wrong for the Spartans that day and that their king had been drinking at noon. He does not name Epaminondas.',
        cites: [['xenophon', '6.4.3–15']] },
      { kind: 'legend', tradition: 'The daughters of Leuctrus', title: 'A curse comes due',
        text: 'The battle was fought near the tomb of girls who had killed themselves after Spartans raped them. Their father’s curse was said to have found its hour.',
        cites: [['plutarchLives', 'Pelopidas 20']] },
      { kind: 'scholarship', tradition: 'Victor Davis Hanson', title: 'Not a revolution in war',
        text: 'Hanson argues that deep columns and attacks on the left had been tried before, and that the battle was won by better fighting.',
        cites: [['hansonLeuctra']] },
    ],
  },

  chaeronea: {
    claims: {
      summary: [['diodorus', '16.84–88'], ['plutarchLives', 'Alexander 9']],
      dateNote: [['diodorus', '16.84–88'], ['pausanias', '9.40.10']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Diodorus', title: 'The king is told off',
        text: 'Drunk after the victory, Philip mocks the prisoners until the orator Demades tells him that fate has cast him as Agamemnon and he plays Thersites.',
        cites: [['diodorus', '16.87']] },
      { kind: 'polemic', tradition: 'Demosthenes', title: 'We were right to fight',
        text: 'Eight years later he swore by the dead of Marathon that Athens had not been wrong to risk everything for the freedom of all.',
        cites: [['demosthenes', '208']] },
      { kind: 'scholarship', tradition: 'Ian Worthington', title: 'The maker of Macedon',
        text: 'Worthington thinks that Philip built the state and the army, and that his son has taken too much of the credit.',
        cites: [['worthington']] },
    ],
  },

  diogenes: {
    claims: {
      summary: [['plutarchLives', 'Alexander 14'], ['diogenesL', '6.20–81']],
      dateNote: [['plutarchLives', 'Alexander 14'], ['diogenesL', '6.38']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Plutarch', title: '“If I were not Alexander”',
        text: 'As his friends laugh, Alexander says that if he were not Alexander he would be Diogenes.',
        cites: [['plutarchLives', 'Alexander 14']] },
      { kind: 'polemic', tradition: 'Plato', title: 'A Socrates gone mad',
        text: 'When Diogenes ate, slept and did everything else in public, Plato was said to have called him Socrates gone mad.',
        cites: [['diogenesL', '6.54']] },
      { kind: 'legend', tradition: 'His death', title: 'On the same day',
        text: 'He was said to have died in Corinth on the day Alexander died in Babylon.',
        cites: [['diogenesL', '6.79']] },
      { kind: 'scholarship', tradition: 'R. Bracht Branham', title: 'A life told in jokes',
        text: 'Hardly anything can be proved. Branham reads the stories as the Cynics’ own way of teaching, with wit as the argument.',
        cites: [['branham']] },
    ],
  },

  aristotle: {
    claims: {
      summary: [['diogenesL', '5.1–35']],
      dateNote: [['diogenesL', '5.1–10'], ['natali']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Carlo Natali', title: 'A school without a deed',
        text: 'As a foreigner Aristotle could not own land in Athens. Natali pictures a circle of friends with books and maps more than a college with walls.',
        cites: [['natali']] },
      { kind: 'polemic', tradition: 'His enemies', title: 'The pupil who kicked his mother',
        text: 'Plato was said to have compared him to a foal that kicks its mother. After Alexander died he was charged with impiety and left Athens, where Socrates had been put to death.',
        cites: [['diogenesL', '5.2; 5.5–6']] },
      { kind: 'tradition', tradition: 'Islamic philosophy', title: 'The First Teacher',
        text: 'Baghdad’s scholars translated almost all of him. Al-Farabi was honoured as the Second Teacher, after Aristotle.',
        cites: [['gutas']] },
      { kind: 'polemic', tradition: 'Galileo and the new science', title: 'Authority is not proof',
        text: 'In the 17th century his physics became the thing to overthrow. Galileo joked about a man who saw a dissection and still preferred Aristotle’s word.',
        cites: [['finocchiaroAffair']] },
    ],
  },

  euclid: {
    claims: {
      summary: [['heathEuclid']],
      dateNote: [['heathEuclid'], ['proclus']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Proclus', title: 'No royal road',
        text: 'Asked by King Ptolemy for a shorter way, Euclid answers that there is no royal road to geometry.',
        cites: [['proclus', 'Prologue, part 2']] },
      { kind: 'scholarship', tradition: 'Thomas Heath', title: 'He gathered other men’s work',
        text: 'Heath shows how much comes from Eudoxus, Theaetetus and others. Euclid’s own gift was the order in which it stands.',
        cites: [['heathEuclid']] },
      { kind: 'legend', tradition: 'Arabic writers', title: 'A man from Tyre',
        text: 'Medieval Arab authors made him a Syrian born in Tyre. Europeans long mixed him up with another Euclid, of Megara.',
        cites: [['heathEuclid']] },
      { kind: 'scholarship', tradition: 'Reviel Netz', title: 'How proof was made',
        text: 'Netz looks at the lettered diagram and the set phrases, and shows a tiny group of people inventing a new way of being certain.',
        cites: [['netz']] },
    ],
  },

  colossus: {
    claims: {
      summary: [['plinyNH', '34.41'], ['strabo', '14.2.5']],
      dateNote: [['plinyNH', '34.41'], ['strabo', '14.2.5']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Pliny the Elder', title: 'Few can clasp its thumb',
        text: 'Even lying on the ground it was a marvel. Its fingers were bigger than most statues, and great caves gaped in its broken limbs.',
        cites: [['plinyNH', '34.41']] },
      { kind: 'legend', tradition: 'Medieval and later artists', title: 'Astride the harbour',
        text: 'The picture of ships passing between its legs appears about 1400. Such a stance would have needed far too wide a span and closed the port for years.',
        cites: [['higgins']] },
      { kind: 'polemic', tradition: 'An oracle', title: 'Leave it where it lies',
        text: 'Ptolemy offered to pay for its repair, but the Rhodians said that an oracle forbade it.',
        cites: [['strabo', '14.2.5']] },
      { kind: 'scholarship', tradition: 'Lawrence Conrad', title: 'The nine hundred camels',
        text: 'Theophanes says that Arabs sold the bronze to a Jew of Edessa, who took it away on camels. Conrad finds the story borrowed and unhistorical.',
        cites: [['theophanes'], ['conrad']] },
    ],
  },

  aristarchus: {
    claims: {
      summary: [['heathArch', 'The Sand Reckoner']],
      dateNote: [['heathArch', 'The Sand Reckoner']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Thomas Heath', title: 'The ancient Copernicus',
        text: 'Heath gathers the evidence and gives Aristarchus full credit for the idea.',
        cites: [['heathArist']] },
      { kind: 'polemic', tradition: 'Cleanthes the Stoic', title: 'He should be put on trial',
        text: 'Cleanthes thought that the Greeks should charge him with impiety for moving the hearth of the universe.',
        cites: [['plutarchMoon', '923a']] },
      { kind: 'scholarship', tradition: 'Ancient astronomers', title: 'Good reasons to say no',
        text: 'If the Earth moved, the stars should seem to shift, and none could be seen to. Aristarchus answered that they were too far away, which was right.',
        cites: [['heathArist'], ['heathArch', 'The Sand Reckoner']] },
    ],
  },

  archimedes: {
    claims: {
      summary: [['polybius', '8.3–7'], ['plutarchLives', 'Marcellus 14–19']],
      dateNote: [['polybius', '8.3–7'], ['livy', '25.31'], ['plutarchLives', 'Marcellus 14–19']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Polybius', title: 'One man’s mind',
        text: 'Roman sailors panicked if they saw so much as a rope on the wall. Polybius says that one man, in the right place, can do marvels.',
        cites: [['polybius', '8.3–7']] },
      { kind: 'legend', tradition: 'His death, told three ways', title: '“Do not disturb my circles”',
        text: 'Plutarch gives three versions: he will not leave his problem, he begs for a moment to finish it, or soldiers take his instruments for gold. The famous last words come later.',
        cites: [['plutarchLives', 'Marcellus 19'], ['valerius', '8.7']] },
      { kind: 'scholarship', tradition: 'D. L. Simms', title: 'No burning mirrors',
        text: 'Simms finds nothing about mirrors in the historians nearest the event, and thinks that the story grew in later centuries.',
        cites: [['simms']] },
      { kind: 'scholarship', tradition: 'Mary Jaeger', title: 'What Rome wanted from him',
        text: 'Jaeger shows how Cicero and others used the dead Greek, whose lost grave Cicero found, to think about Rome’s right to what it had taken.',
        cites: [['jaeger']] },
    ],
  },

  nike: {
    claims: {
      summary: [['hamiaux']],
      dateNote: [['hamiaux']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Marianne Hamiaux', title: 'A gift from Rhodes, probably',
        text: 'The ship is of grey Rhodian marble and the style fits the early 2nd century BC. Several sea battles have been suggested.',
        cites: [['hamiaux']] },
      { kind: 'scholarship', tradition: 'Otto Benndorf', title: 'A victory of Demetrius',
        text: 'In the 19th century Benndorf matched her with a coin and dated her a hundred years earlier, blowing a trumpet. The hand, found in 1950, held nothing.',
        cites: [['hamiaux']] },
      { kind: 'scholarship', tradition: 'Nathan Badoud', title: 'The defeat of Philip V',
        text: 'Badoud argues for a battle off Chios in 201 BC, when Rhodes and Pergamon beat the king of Macedon.',
        cites: [['badoud']] },
    ],
  },

  antikythera: {
    claims: {
      summary: [['jonesAnti']],
      dateNote: [['jonesAnti']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Alexander Jones', title: 'A teaching model of the heavens',
        text: 'Jones thinks that it was made to show educated people how the Greek universe works, and was not for sailors.',
        cites: [['jonesAnti']] },
      { kind: 'scholarship', tradition: 'Derek de Solla Price', title: 'Like finding a jet plane',
        text: 'Price said in 1959 that it was like finding a jet plane in the tomb of Tutankhamun. Early experts had thought that it was too good to be ancient.',
        cites: [['priceGears'], ['jonesAnti']] },
      { kind: 'polemic', tradition: 'Cicero', title: 'Archimedes’ bronze sphere',
        text: 'Cicero describes such machines, one made by Archimedes and one by his own teacher Posidonius on Rhodes. Whether ours is linked to either is argued over.',
        cites: [['ciceroRep', '1.21–22'], ['jonesAnti']] },
    ],
  },

  'last-olympics': {
    claims: {
      summary: [['remijsen']],
      dateNote: [['remijsen'], ['theodosianCode', '16.10']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Sofie Remijsen', title: 'The money ran out',
        text: 'Remijsen argues that the Games were not banned but faded when cities and patrons stopped paying, some time after 400.',
        cites: [['remijsen']] },
      { kind: 'polemic', tradition: 'A Byzantine scholar’s note', title: 'Ended by a fire',
        text: 'A note in a manuscript of Lucian says that the Games stopped under Theodosius II, after the temple of Zeus burned down.',
        cites: [['remijsen']] },
      { kind: 'polemic', tradition: 'Christian preachers', title: 'A spectacle of the devil',
        text: 'John Chrysostom complained that Christians ran to the races and forgot church. Yet he and Paul also took the athlete as a picture of faith.',
        cites: [['remijsen'], ['kjv', '1 Corinthians 9:24–25']] },
    ],
  },

  'academy-closes': {
    claims: {
      summary: [['malalas', 'Book 18'], ['agathias', '2.30–31']],
      dateNote: [['malalas', 'Book 18'], ['agathias', '2.30–31']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'John Malalas', title: 'An order from the emperor',
        text: 'The chronicler says that Justinian sent a decree to Athens that nobody should teach philosophy or explain the laws there.',
        cites: [['malalas', 'Book 18']] },
      { kind: 'polemic', tradition: 'Agathias', title: 'Even a bad empire was better',
        text: 'The seven found that Persia was no kingdom of philosophers. King Khosrow liked them, and made the emperor promise to leave them in peace.',
        cites: [['agathias', '2.30–31']] },
      { kind: 'scholarship', tradition: 'Alan Cameron', title: 'It did not end there',
        text: 'Cameron argues that the philosophers came home and went on writing. Simplicius’ great commentaries were made after 532.',
        cites: [['cameronAcad']] },
      { kind: 'scholarship', tradition: 'Edward Watts', title: 'A local quarrel',
        text: 'Watts thinks that the law was aimed at Athens because the school had lost its friends in the city. Alexandria’s philosophers taught on.',
        cites: [['wattsCity']] },
    ],
  },
};
