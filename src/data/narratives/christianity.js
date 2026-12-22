// Accounts and sources for the Christianity lane. The format and the writing rules are at the
// top of ../narratives.js.

export const CHRISTIANITY_NARRATIVES = {
  esau: {
    claims: {
      summary: [['kjv', 'Genesis 25:19–34; 27:1–40']],
      dateNote: [['thompson']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'The younger is chosen',
        text: 'God tells Rebekah before the birth that “the elder shall serve the younger”. Paul uses the twins to teach that God’s choice does not rest on what people have done.',
        cites: [['kjv', 'Genesis 25:23; Romans 9:10–13']] },
      { kind: 'tradition', tradition: 'Rabbinic midrash', title: 'Esau becomes Rome',
        text: 'The rabbis read Esau’s hands as the hands of the Roman Empire and Jacob’s voice as prayer and study: “The voice is Jacob’s voice, but the hands are the hands of Esau.”',
        cites: [['genrab', 'Ch. 65']] },
      { kind: 'legend', tradition: 'The Book of Jubilees', title: 'Jacob kills his brother',
        text: 'Genesis lets the brothers make peace and bury their father together. In Jubilees Esau breaks his oath and attacks with an army, and Jacob shoots him dead with an arrow.',
        cites: [['jubilees', 'Chs. 37–38']] },
      { kind: 'scholarship', tradition: 'Biblical criticism', title: 'A story about two peoples',
        text: 'Many scholars read the twins as standing for Israel and its neighbour Edom, and the tale as explaining why the younger nation came out on top.',
        cites: [['friedman'], ['thompson']] },
    ],
  },

  'moses-birth': {
    claims: {
      summary: [['kjv', 'Exodus 1:8–2:10']],
      dateNote: [['kjv', 'Exodus 7:7; 1 Kings 6:1']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'Drawn out of the water',
        text: 'Pharaoh’s own daughter pays the child’s mother to nurse him. In Christian reading the rescued child looks forward to Jesus, saved from Herod.',
        cites: [['kjv', 'Exodus 2:9–10; Matthew 2:13–16']] },
      { kind: 'tradition', tradition: 'Islam', title: 'Adopted by Pharaoh’s wife',
        text: 'In the Qur’an it is Pharaoh’s wife, not his daughter, who begs him to spare the boy, and Moses refuses every nurse until his mother is brought.',
        cites: [['quran', '28:7–13']] },
      { kind: 'myth', tradition: 'Mesopotamia', title: 'Sargon in the basket',
        text: 'A legend of Sargon of Akkad says his mother set him on the river in a rush basket sealed with bitumen, and a water-drawer raised him. The surviving copies are from the first millennium BC.',
        cites: [['anet', 'The Legend of Sargon']] },
      { kind: 'polemic', tradition: 'Manetho, quoted by Josephus', title: 'A rebel priest of the lepers',
        text: 'The Egyptian priest Manetho told of Osarseph, who led outcast lepers against Egypt and changed his name to Moses. Josephus quotes the story to refute it.',
        cites: [['josephusApion', '1.227–287']] },
      { kind: 'scholarship', tradition: 'Modern scholarship', title: 'Did he live?',
        text: 'Many scholars think a Moses-like figure may stand behind the story but cannot be recovered. Freud’s idea that he was an Egyptian who was murdered by his followers has found little support.',
        cites: [['dever2001'], ['freudMoses']] },
    ],
  },

  passover: {
    claims: {
      summary: [['kjv', 'Exodus 7:14–12:42']],
      dateNote: [['kjv', '1 Kings 6:1'], ['hoffmeier']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'The night of deliverance',
        text: 'Jews keep Passover each year as if they themselves had come out of Egypt. Christians speak of Christ as “our passover”.',
        cites: [['kjv', 'Exodus 12:14; 1 Corinthians 5:7']] },
      { kind: 'tradition', tradition: 'Islam', title: 'Nine signs',
        text: 'The Qur’an speaks of nine clear signs given to Moses, and names flood, locusts, lice, frogs and blood among them.',
        cites: [['quran', '7:130–136; 17:101']] },
      { kind: 'polemic', tradition: 'Tacitus', title: 'Driven out for disease',
        text: 'Greek and Roman writers told it the other way round: Egypt threw the Jews out because of a plague that disfigured the body, on the advice of an oracle.',
        cites: [['tacitusHist', '5.3']] },
      { kind: 'scholarship', tradition: 'Greta Hort', title: 'A chain of natural disasters',
        text: 'Hort proposed that an unusually high Nile, red with soil and algae, set off the frogs, insects and disease in turn. Many biblical scholars reply that the account is shaped as theology, not as a diary.',
        cites: [['hort'], ['meyersExodus']] },
    ],
  },

  'golden-calf': {
    claims: {
      summary: [['kjv', 'Exodus 32']],
      dateNote: [['kjv', '1 Kings 6:1'], ['hoffmeier']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'Idolatry and mercy',
        text: 'Moses pleads with God to spare the people, even offering his own name to be blotted out.',
        cites: [['kjv', 'Exodus 32:30–32']] },
      { kind: 'tradition', tradition: 'Islam', title: 'The Samiri made it',
        text: 'The Qur’an clears Aaron, who warned the people. The calf is the work of a man called the Samiri, who is sent away untouchable.',
        cites: [['quran', '20:85–97']] },
      { kind: 'tradition', tradition: 'Rabbinic midrash', title: 'Aaron played for time',
        text: 'To explain why Aaron helped, the midrash says that the people had killed Hur for refusing, and that Aaron hoped Moses would return before the work was done.',
        cites: [['exodusRabbah', 'Ch. 41']] },
      { kind: 'scholarship', tradition: 'Biblical criticism', title: 'An attack on a later king',
        text: 'King Jeroboam set up golden calves and used almost the same words: “behold thy gods, O Israel”. Moses Aberbach and Leivy Smolar listed thirteen links and argued that one story shaped the other.',
        cites: [['kjv', '1 Kings 12:28–30'], ['aberbach']] },
    ],
  },

  deborah: {
    claims: {
      summary: [['kjv', 'Judges 4:1–24; 5:1–31']],
      dateNote: [['crossFreedman']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'A mother in Israel',
        text: 'Deborah is honoured as a prophet and judge at once, the only woman the Bible shows in both roles.',
        cites: [['kjv', 'Judges 4:4; 5:7']] },
      { kind: 'tradition', tradition: 'Babylonian Talmud', title: 'Too proud',
        text: 'The rabbis list her among seven women prophets, but one saying scolds her for sending for Barak rather than going to him, and notes that her name means “bee”.',
        cites: [['talmud', 'Megillah 14a–b']] },
      { kind: 'scholarship', tradition: 'Biblical criticism', title: 'Two versions side by side',
        text: 'The poem in Judges 5 names six tribes where the prose in Judges 4 names two, and leaves out King Jabin. Frank Cross and David Freedman put the poem among Israel’s oldest; Serge Frolov thinks it much later.',
        cites: [['kjv', 'Judges 4:6; 5:14–18'], ['crossFreedman'], ['frolov']] },
    ],
  },

  gideon: {
    claims: {
      summary: [['kjv', 'Judges 6:11–8:21']],
      dateNote: [['kjv', 'Judges 6:1']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'Victory that is God’s alone',
        text: 'God cuts the army down “lest Israel vaunt themselves against me”. The New Testament names Gideon among the heroes of faith.',
        cites: [['kjv', 'Judges 7:2; Hebrews 11:32']] },
      { kind: 'tradition', tradition: 'Islam', title: 'The river test belongs to Saul',
        text: 'In the Qur’an it is Saul (Talut) who tests his army at a river and keeps only those who do not drink their fill.',
        cites: [['quran', '2:249']] },
      { kind: 'polemic', tradition: 'The Book of Judges itself', title: 'The hero makes an idol',
        text: 'Gideon turns the captured gold into an ephod, “and all Israel went thither a whoring after it”.',
        cites: [['kjv', 'Judges 8:24–27']] },
    ],
  },

  ruth: {
    claims: {
      summary: [['kjv', 'Ruth 1:1–4:22']],
      dateNote: [['lacocque']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'Loyal love',
        text: 'Jews read Ruth at the feast of Weeks and honour her as a model convert. Matthew names her among the ancestors of Jesus.',
        cites: [['kjv', 'Ruth 1:16; Matthew 1:5']] },
      { kind: 'legend', tradition: 'Babylonian Talmud', title: 'A princess of Moab',
        text: 'The rabbis make Ruth a descendant of Eglon, the Moabite king killed by the judge Ehud, rewarded because he rose from his throne at the name of God.',
        cites: [['talmud', 'Nazir 23b; Sanhedrin 60a']] },
      { kind: 'scholarship', tradition: 'André LaCocque', title: 'A quiet protest',
        text: 'LaCocque reads the book as written after the exile, against leaders such as Ezra who made men send away their foreign wives. Others think it much older.',
        cites: [['lacocque'], ['kjv', 'Ezra 10:10–11']] },
    ],
  },

  samson: {
    claims: {
      summary: [['kjv', 'Judges 13:1–16:31']],
      dateNote: [['kjv', 'Judges 13:1']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'Strength lost and given back',
        text: 'Samson is a Nazirite, set apart to God before birth. Blind and mocked, he prays once more and is heard.',
        cites: [['kjv', 'Judges 13:5; 16:28; Hebrews 11:32']] },
      { kind: 'tradition', tradition: 'Babylonian Talmud', title: 'Punished through his eyes',
        text: '“Samson went after his eyes, therefore the Philistines put out his eyes.” The rabbis admire his strength and make him a warning.',
        cites: [['talmud', 'Sotah 9b']] },
      { kind: 'myth', tradition: 'Greece & Mesopotamia', title: 'Another Heracles',
        text: 'Othniel Margalith and others compare Samson with Heracles, who also strangles a lion and is undone by a woman, and with the wild man Enkidu.',
        cites: [['margalith'], ['mobley']] },
      { kind: 'scholarship', tradition: 'Comparative mythology', title: 'A hero of the sun',
        text: 'His name comes from the Hebrew for sun, and 19th-century scholars took his hair for its rays. That reading has few followers now; Gregory Mobley sees a wild man between nature and town.',
        cites: [['mobley']] },
    ],
  },

  samuel: {
    claims: {
      summary: [['kjv', '1 Samuel 1:1–3:21']],
      dateNote: [['kjv', '1 Samuel 7:15–17']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: '“Speak; for thy servant heareth”',
        text: 'Hannah had prayed for a child and gave him to the shrine. Her song of thanks is echoed by Mary in Luke’s Gospel.',
        cites: [['kjv', '1 Samuel 2:1–10; 3:10; Luke 1:46–55']] },
      { kind: 'tradition', tradition: 'Islam', title: 'The prophet without a name',
        text: 'The Qur’an tells of a prophet who gave Israel its first king but does not name him. Commentators usually say he was Samuel.',
        cites: [['quran', '2:246–248']] },
      { kind: 'scholarship', tradition: 'P. Kyle McCarter', title: 'A story once told of Saul?',
        text: 'Hannah names the boy because she “asked” for him, but the Hebrew word fits the name Saul better than Samuel. Some scholars think a birth story of Saul has been moved.',
        cites: [['mccarter'], ['kjv', '1 Samuel 1:20']] },
    ],
  },

  saul: {
    claims: {
      summary: [['kjv', '1 Samuel 9:15–10:1; 15:10–35; 31:1–13']],
      dateNote: [['mccarter']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'Chosen and rejected',
        text: 'Saul spares what he was told to destroy, and Samuel answers: “to obey is better than sacrifice”.',
        cites: [['kjv', '1 Samuel 15:22–23']] },
      { kind: 'tradition', tradition: 'Islam', title: 'Talut, king by God’s choice',
        text: 'The Qur’an’s Saul is a good king, given knowledge and stature, whose right to rule is proved when the Ark returns.',
        cites: [['quran', '2:247–251']] },
      { kind: 'polemic', tradition: 'The Books of Samuel', title: 'Who killed Saul?',
        text: 'In one chapter Saul falls on his own sword. In the next an Amalekite tells David he finished him off, and is executed for it.',
        cites: [['kjv', '1 Samuel 31:4; 2 Samuel 1:6–16']] },
      { kind: 'scholarship', tradition: 'Baruch Halpern', title: 'History written by the winner',
        text: 'Halpern argues that the books are a defence of David, written to answer the charge that he had profited from the deaths in Saul’s family.',
        cites: [['halpern']] },
    ],
  },

  bathsheba: {
    claims: {
      summary: [['kjv', '2 Samuel 11:1–12:25']],
      dateNote: [['telDan']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: '“Thou art the man”',
        text: 'David confesses, and Psalm 51 is headed as his prayer of repentance.',
        cites: [['kjv', '2 Samuel 12:7–13; Psalm 51:1–4']] },
      { kind: 'tradition', tradition: 'Babylonian Talmud', title: 'David did not sin',
        text: '“Whoever says that David sinned is merely mistaken.” The rabbis explain that soldiers gave their wives a bill of divorce before going to war.',
        cites: [['talmud', 'Shabbat 56a']] },
      { kind: 'tradition', tradition: 'Islam', title: 'Two men with a quarrel over sheep',
        text: 'The Qur’an has only the parable: two litigants, one ewe and ninety-nine. David sees he is being tested and asks forgiveness. Many Muslim scholars reject the adultery story as unworthy of a prophet.',
        cites: [['quran', '38:21–25']] },
      { kind: 'scholarship', tradition: 'Baruch Halpern', title: 'Whose son was Solomon?',
        text: 'Halpern suggests that the tale of the baby who died was told to stop people saying that Solomon was Uriah’s son.',
        cites: [['halpern']] },
    ],
  },

  'solomon-judgment': {
    claims: {
      summary: [['kjv', '1 Kings 3:16–28']],
      dateNote: [['kjv', '1 Kings 3:3–15']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'Wisdom from God',
        text: 'Solomon had just asked in a dream for “an understanding heart”, and all Israel saw that the wisdom of God was in him.',
        cites: [['kjv', '1 Kings 3:9; 3:28']] },
      { kind: 'myth', tradition: 'India', title: 'A tug-of-war over the child',
        text: 'In a Buddhist birth story a sage has a mother and an ogress pull a child across a line. The one who lets go is the mother.',
        cites: [['jataka', 'Mahā-ummagga Jātaka (no. 546)']] },
      { kind: 'scholarship', tradition: 'Folklore studies', title: 'A travelling tale',
        text: 'Hugo Gressmann collected versions of the tale from India to Europe. Which came first is not known; a Roman painting from Pompeii may show the story, acted out by pygmies.',
        cites: [['gressmann'], ['hansenAriadne']] },
    ],
  },

  'kingdom-divides': {
    claims: {
      summary: [['kjv', '1 Kings 12:1–24']],
      dateNote: [['finkelstein']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Books of Kings', title: 'Punishment for Solomon’s idols',
        text: 'The split was foretold: ten tribes are torn away because Solomon followed the gods of his foreign wives.',
        cites: [['kjv', '1 Kings 11:29–39']] },
      { kind: 'polemic', tradition: 'The Books of Chronicles', title: 'Rebels against the house of David',
        text: 'The Chronicler writes for Judah. In his version its king shouts to the northerners that they are fighting against the Lord.',
        cites: [['kjv', '2 Chronicles 13:4–12']] },
      { kind: 'scholarship', tradition: 'Israel Finkelstein', title: 'There was never one kingdom',
        text: 'Finkelstein argues from excavations that north and south grew up separately, that the north was richer and earlier, and that the great united kingdom is a later memory. Other archaeologists disagree.',
        cites: [['finkelsteinForgotten'], ['finkelstein']] },
    ],
  },

  jonah: {
    claims: {
      summary: [['kjv', 'Jonah 1:1–4:11']],
      dateNote: [['kjv', '2 Kings 14:25'], ['wolffJonah']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'Mercy for the enemy',
        text: 'Jews read Jonah on the afternoon of the Day of Atonement. Jesus takes the three days in the fish as a sign of his own burial.',
        cites: [['kjv', 'Jonah 4:10–11; Matthew 12:39–41']] },
      { kind: 'tradition', tradition: 'Islam', title: 'The man of the fish',
        text: 'The Qur’an says he left in anger, cried out from the darkness and was thrown ashore, where God grew a gourd over him. A hundred thousand people believed.',
        cites: [['quran', '21:87–88; 37:139–148']] },
      { kind: 'scholarship', tradition: 'Hans Walter Wolff', title: 'A story with a smile',
        text: 'Wolff and most critical scholars read it as a teaching tale with comic touches, written after the exile. No Assyrian record tells of a whole city repenting.',
        cites: [['wolffJonah']] },
    ],
  },

  isaiah: {
    claims: {
      summary: [['kjv', 'Isaiah 6:1–13']],
      dateNote: [['kjv', 'Isaiah 6:1']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'Holy, holy, holy',
        text: 'The song of the seraphim is sung in synagogue and church to this day.',
        cites: [['kjv', 'Isaiah 6:3']] },
      { kind: 'legend', tradition: 'The Ascension of Isaiah', title: 'Sawn in two',
        text: 'A legend says that King Manasseh had the prophet sawn in half. The Talmud adds that a cedar had swallowed him, and that his crime was to claim he had seen God.',
        cites: [['charlesworth', 'Martyrdom and Ascension of Isaiah 5'], ['talmud', 'Yevamot 49b']] },
      { kind: 'scholarship', tradition: 'Joseph Blenkinsopp', title: 'More than one Isaiah',
        text: 'Most critical scholars hold that chapters 40 to 66 come from later writers, because they speak to Jews in and after the exile and name Cyrus of Persia.',
        cites: [['blenkinsopp'], ['kjv', 'Isaiah 45:1']] },
    ],
  },

  'samaria-falls': {
    claims: {
      summary: [['kjv', '2 Kings 17:1–23']],
      dateNote: [['anet', 'Inscriptions of Sargon II; Babylonian Chronicle 1']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Books of Kings', title: 'Because they sinned',
        text: 'The writer says that Israel fell because it had worshipped other gods and would not listen to the prophets.',
        cites: [['kjv', '2 Kings 17:7–18']] },
      { kind: 'polemic', tradition: 'Sargon II of Assyria', title: '“I led away as prisoners 27,290”',
        text: 'Sargon’s inscriptions claim the victory for himself and say he rebuilt the city better than before and settled other peoples in it.',
        cites: [['anet', 'Inscriptions of Sargon II']] },
      { kind: 'tradition', tradition: 'The Samaritans', title: 'We never left',
        text: 'The Samaritans hold that they descend from the northern tribes who stayed. Gary Knoppers finds that most of the population did stay on the land.',
        cites: [['knoppersSam']] },
      { kind: 'legend', tradition: 'The Ten Lost Tribes', title: 'Beyond the river',
        text: 'A Jewish work of about AD 100 says the tribes travelled for a year and a half to a far land. They have since been “found” in India, Africa, America and Britain; Tudor Parfitt calls the search a myth with real effects.',
        cites: [['nrsv', '2 Esdras 13:39–47'], ['parfitt']] },
    ],
  },

  josiah: {
    claims: {
      summary: [['kjv', '2 Kings 22:1–23:25']],
      dateNote: [['kjv', '2 Kings 22:3'], ['friedman']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Books of Kings', title: 'The best of the kings',
        text: '“Like unto him was there no king before him, that turned to the Lord with all his heart.”',
        cites: [['kjv', '2 Kings 23:25']] },
      { kind: 'scholarship', tradition: 'Biblical criticism', title: 'Found, or written?',
        text: 'Since W. M. L. de Wette in 1805 many scholars have thought the scroll was a form of Deuteronomy, written not long before it was “found”. Richard Friedman explores who wrote it.',
        cites: [['friedman']] },
      { kind: 'polemic', tradition: 'The Books of Chronicles', title: 'Killed for not listening',
        text: 'Kings says only that Pharaoh Necho killed Josiah at Megiddo. Chronicles explains the good king’s death: he had ignored a warning that came from God through the pharaoh.',
        cites: [['kjv', '2 Kings 23:29; 2 Chronicles 35:20–24']] },
      { kind: 'scholarship', tradition: 'Marvin Sweeney', title: 'How big was the reform?',
        text: 'Sweeney sees Josiah as trying to restore David’s kingdom. Other scholars doubt that the reform went as far as Kings says, since archaeology has not clearly shown it.',
        cites: [['sweeneyJosiah']] },
    ],
  },

  ezekiel: {
    claims: {
      summary: [['kjv', 'Ezekiel 1:1–28; 37:1–14']],
      dateNote: [['kjv', 'Ezekiel 1:1–2'], ['greenbergEz']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'God is not left behind',
        text: 'The throne has wheels: God can move, and is with the exiles in Babylon. The dry bones are first of all “the whole house of Israel”.',
        cites: [['kjv', 'Ezekiel 1:26–28; 37:11']] },
      { kind: 'tradition', tradition: 'Rabbinic Judaism', title: 'A chapter too dangerous to teach',
        text: 'The Mishnah says that the chariot may not be explained even to one pupil unless he is wise. The Talmud tells of a child who understood it and was burned by fire that came out of the text.',
        cites: [['talmud', 'Hagigah 11b–13a']] },
      { kind: 'scholarship', tradition: 'Moshe Greenberg', title: 'A prophet of his time',
        text: 'Greenberg defends the book as largely Ezekiel’s own. The four-faced, winged creatures resemble the guardian figures the exiles could see in Mesopotamia.',
        cites: [['greenbergEz']] },
    ],
  },

  esther: {
    claims: {
      summary: [['kjv', 'Esther 2:5–9:32']],
      dateNote: [['levensonEsther']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism', title: '“For such a time as this”',
        text: 'The scroll is read aloud at Purim, and the noise drowns out Haman’s name. God is never mentioned; many hear his hand in what seems to be chance.',
        cites: [['kjv', 'Esther 4:14; 9:20–28']] },
      { kind: 'tradition', tradition: 'The Greek Bible', title: 'A more pious Esther',
        text: 'Greek versions add prayers, dreams and the name of God, and have Esther say that she hates sharing a heathen’s bed. Catholic and Orthodox Bibles keep the additions.',
        cites: [['nrsv', 'Additions to Esther C']] },
      { kind: 'scholarship', tradition: 'Jon Levenson', title: 'A historical novella',
        text: 'Levenson points to the errors and neat reversals of the plot and reads it as fiction in a Persian setting. Some have linked the names Esther and Mordecai to the Babylonian gods Ishtar and Marduk.',
        cites: [['levensonEsther']] },
    ],
  },

  nehemiah: {
    claims: {
      summary: [['kjv', 'Nehemiah 2:1–6:15']],
      dateNote: [['kjv', 'Nehemiah 2:1']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism & Christianity', title: 'A wall in fifty-two days',
        text: '“They which builded on the wall … every one with one of his hands wrought in the work, and with the other hand held a weapon.”',
        cites: [['kjv', 'Nehemiah 4:17; 6:15']] },
      { kind: 'polemic', tradition: 'Sanballat’s letter', title: 'You are planning a revolt',
        text: 'His neighbours spread the report that Nehemiah meant to make himself king. He printed their letter in his memoir and called it invention.',
        cites: [['kjv', 'Nehemiah 6:5–8']] },
      { kind: 'scholarship', tradition: 'Israel Finkelstein', title: 'Where is the wall?',
        text: 'Finkelstein finds almost no trace of a fifth-century city wall and thinks Jerusalem was then a village of a few hundred people. Others answer that Nehemiah repaired older walls.',
        cites: [['finkelsteinWall']] },
    ],
  },

  septuagint: {
    claims: {
      summary: [['dines']],
      dateNote: [['dines'], ['aristeas']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Scholarship', title: 'Made by and for Greek-speaking Jews',
        text: 'Most scholars think the Torah was translated in third-century Alexandria because Jews there needed it, and the other books over the next two centuries.',
        cites: [['dines']] },
      { kind: 'legend', tradition: 'The Letter of Aristeas', title: 'Seventy-two men in seventy-two days',
        text: 'King Ptolemy asks for the book for his library, and six elders from each tribe finish it in seventy-two days. The writer claims to be a courtier but wrote about a century later.',
        cites: [['aristeas']] },
      { kind: 'legend', tradition: 'Babylonian Talmud', title: 'A miracle in separate rooms',
        text: 'The king shuts the elders in seventy-two rooms without telling them why, and God puts the same words into every heart.',
        cites: [['talmud', 'Megillah 9a']] },
      { kind: 'polemic', tradition: 'Later rabbis', title: 'A day as bad as the golden calf',
        text: 'When Christians had made the Greek Bible their own, a late rabbinic tract compared the day of its translation to the day of the calf.',
        cites: [['dines']] },
    ],
  },

  maccabees: {
    claims: {
      summary: [['nrsv', '1 Maccabees 1–4; 2 Maccabees 5–10']],
      dateNote: [['nrsv', '1 Maccabees 1:54; 4:52'], ['talmud', 'Shabbat 21b']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Judaism', title: 'The lamp that burned for eight days',
        text: 'The Talmud tells of a single jar of pure oil that lasted eight days. The Books of Maccabees say nothing of it; there the eight days make up for a missed feast of Booths.',
        cites: [['talmud', 'Shabbat 21b'], ['nrsv', '2 Maccabees 10:5–8']] },
      { kind: 'scholarship', tradition: 'Elias Bickerman', title: 'A civil war among Jews',
        text: 'Bickerman argued that the persecution was pushed by Jewish reformers who wanted to open their law to the Greek world, more than by the king himself.',
        cites: [['bickerman']] },
      { kind: 'scholarship', tradition: 'Sylvie Honigman', title: 'A tax revolt',
        text: 'Honigman reads the “persecution” as a religious way of describing the harsh end of a rebellion over money and power.',
        cites: [['honigman']] },
    ],
  },

  'herod-temple': {
    claims: {
      summary: [['josephusAnt', '15.380–425']],
      dateNote: [['josephusAnt', '15.380']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Josephus', title: 'Like a mountain covered with snow',
        text: 'Josephus says that priests were trained as masons so that no one else need enter the holy places, and that from afar the Temple shone like snow.',
        cites: [['josephusAnt', '15.390']] },
      { kind: 'tradition', tradition: 'Babylonian Talmud', title: 'The building praised, the builder blamed',
        text: '“Whoever has not seen Herod’s building has never seen a beautiful building.” The rabbis add that he built it to atone for killing scholars.',
        cites: [['talmud', 'Bava Batra 4a']] },
      { kind: 'scholarship', tradition: 'Archaeology', title: 'Herod did not finish it',
        text: 'Coins found beneath the foot of the Western Wall in 2011 were struck about AD 17, twenty years after Herod’s death.',
        cites: [['wallCoins']] },
    ],
  },

  annunciation: {
    claims: {
      summary: [['kjv', 'Luke 1:26–38']],
      dateNote: [['kjv', 'Luke 1:5; Matthew 2:1'], ['brownBirth']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: '“Be it unto me according to thy word”',
        text: 'Mary’s consent is celebrated on 25 March. In Matthew’s Gospel the angel comes to Joseph instead.',
        cites: [['kjv', 'Luke 1:38; Matthew 1:20–21']] },
      { kind: 'tradition', tradition: 'Islam', title: 'Mary and the spirit',
        text: 'The Qur’an tells it twice. God’s spirit comes to her as a perfect man, and she asks how she can have a son when no man has touched her. Jesus is a prophet, not God’s son.',
        cites: [['quran', '3:42–47; 19:16–35']] },
      { kind: 'legend', tradition: 'Protevangelium of James', title: 'At the well',
        text: 'A 2nd-century gospel has the voice reach her first at a well, and the angel come as she spins purple thread for the veil of the Temple.',
        cites: [['elliott', 'Protevangelium of James 11']] },
      { kind: 'polemic', tradition: 'Celsus', title: 'The soldier Panthera',
        text: 'The pagan Celsus repeated a story that Mary had been put away by her husband for adultery with a soldier named Panthera. Origen quotes him in order to answer.',
        cites: [['origen', '1.32']] },
    ],
  },

  magi: {
    claims: {
      summary: [['kjv', 'Matthew 2:1–15']],
      dateNote: [['kjv', 'Matthew 2:1; 2:19'], ['brownBirth']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: 'The nations come to worship',
        text: 'Western churches keep the feast on 6 January. Matthew gives no names or number; three gifts became three men.',
        cites: [['kjv', 'Matthew 2:11']] },
      { kind: 'legend', tradition: 'Later legend', title: 'Three kings with names',
        text: 'The names Caspar, Melchior and Balthasar appear centuries later. Cologne Cathedral has claimed their bones since 1164.',
        cites: [['brownBirth']] },
      { kind: 'legend', tradition: 'Syriac Christianity', title: 'Twelve magi from the edge of the world',
        text: 'The Revelation of the Magi, told in their own voice, gives twelve or more of them from a land called Shir, and makes the star turn into Christ himself.',
        cites: [['landau']] },
      { kind: 'scholarship', tradition: 'Raymond Brown', title: 'Did it happen?',
        text: 'Brown, a Catholic priest, notes that Luke knows nothing of magi or Egypt, and that Matthew shapes his story on Moses and Pharaoh.',
        cites: [['brownBirth']] },
    ],
  },

  'boy-temple': {
    claims: {
      summary: [['kjv', 'Luke 2:41–52']],
      dateNote: [['kjv', 'Luke 2:42']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: '“My Father’s business”',
        text: 'It is the only story of Jesus’ boyhood in the four Gospels, and holds the first words he speaks in Luke.',
        cites: [['kjv', 'Luke 2:49']] },
      { kind: 'legend', tradition: 'Infancy Gospel of Thomas', title: 'A boy to be feared',
        text: 'A 2nd-century book fills the silence. The child makes clay birds fly, strikes a playmate dead and raises another, and it ends with this visit to the Temple.',
        cites: [['elliott', 'Infancy Gospel of Thomas']] },
      { kind: 'scholarship', tradition: 'A common pattern', title: 'Clever boys',
        text: 'Josephus says of himself that at fourteen the chief priests came to him with questions about the law. Raymond Brown sets Luke’s story beside such tales of gifted children.',
        cites: [['josephusLife', '9'], ['brownBirth']] },
    ],
  },

  cana: {
    claims: {
      summary: [['kjv', 'John 2:1–11']],
      dateNote: [['kjv', 'John 2:11']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: 'The first sign',
        text: 'John says that here Jesus “manifested forth his glory”. Many churches see it as his blessing on marriage.',
        cites: [['kjv', 'John 2:11']] },
      { kind: 'myth', tradition: 'Greek religion', title: 'Dionysus and the wine',
        text: 'Greeks told of jars that the god Dionysus filled with wine overnight. John Meier weighs the parallel and doubts that it explains the story.',
        cites: [['meier2']] },
      { kind: 'polemic', tradition: 'Orson Hyde', title: 'Whose wedding?',
        text: 'The Mormon apostle Orson Hyde preached in 1854 that Jesus was the bridegroom. The Church of Jesus Christ of Latter-day Saints does not teach it as doctrine.',
        cites: [['hyde']] },
      { kind: 'scholarship', tradition: 'John Meier', title: 'John’s own composition',
        text: 'Meier finds so many of the evangelist’s own themes in the story that he does not trace it back to Jesus’ life.',
        cites: [['meier2']] },
    ],
  },

  storm: {
    claims: {
      summary: [['kjv', 'Mark 4:35–41']],
      dateNote: [['kjv', 'Matthew 8:23–27; Luke 8:22–25']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: '“What manner of man is this?”',
        text: 'In the Psalms it is God who stills the sea. The early Church saw the boat as a picture of itself.',
        cites: [['kjv', 'Mark 4:41; Psalm 107:23–30']] },
      { kind: 'tradition', tradition: 'Babylonian Talmud', title: 'A rabbi calms the waves',
        text: 'Rabban Gamaliel, caught in a storm at sea, stands and prays that he acted only for God’s honour, and the sea rests from its raging.',
        cites: [['talmud', 'Bava Metzia 59b']] },
      { kind: 'scholarship', tradition: 'John Meier', title: 'A story modelled on Jonah',
        text: 'Meier, who defends some miracle stories as very early, thinks that this one was shaped by the Church from scripture, Jonah above all.',
        cites: [['meier2'], ['kjv', 'Jonah 1:4–16']] },
    ],
  },

  feeding: {
    claims: {
      summary: [['kjv', 'Mark 6:30–44; John 6:1–15']],
      dateNote: [['kjv', 'Matthew 14:13–21; Luke 9:10–17']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: 'Bread for the world',
        text: 'John goes on to Jesus’ words “I am the bread of life”, and Christians have linked the meal to the Eucharist from the start.',
        cites: [['kjv', 'John 6:35']] },
      { kind: 'tradition', tradition: 'Islam', title: 'A table from heaven',
        text: 'In the Qur’an the disciples ask for a table spread with food to be sent down, and Jesus prays for it as a feast for the first and the last of them.',
        cites: [['quran', '5:112–115']] },
      { kind: 'scholarship', tradition: 'H. E. G. Paulus', title: 'A miracle of sharing',
        text: 'The German rationalist Paulus said that when the disciples shared what they had, others brought out their own hidden food. Albert Schweitzer describes such explanations and dismisses them.',
        cites: [['schweitzer']] },
      { kind: 'scholarship', tradition: 'John Meier', title: 'Some great meal took place',
        text: 'Meier thinks a memorable meal by the lake lies behind the accounts, told in the light of the prophet Elisha, who fed a hundred men with twenty loaves.',
        cites: [['meier2'], ['kjv', '2 Kings 4:42–44']] },
    ],
  },

  transfiguration: {
    claims: {
      summary: [['kjv', 'Mark 9:2–8']],
      dateNote: [['kjv', 'Matthew 17:1–8; Luke 9:28–36']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: 'A glimpse of glory',
        text: 'Moses and Elijah stand for the Law and the Prophets, and a voice says: “This is my beloved Son: hear him.”',
        cites: [['kjv', 'Mark 9:7']] },
      { kind: 'tradition', tradition: 'Eastern Orthodoxy', title: 'The uncreated light',
        text: 'Gregory Palamas taught in the 14th century that the disciples saw God’s own uncreated light, and that people at prayer can see it too.',
        cites: [['palamas']] },
      { kind: 'scholarship', tradition: 'Rudolf Bultmann', title: 'An Easter story moved',
        text: 'Bultmann thought this was first an account of the risen Jesus, later placed in his lifetime. Many scholars now disagree.',
        cites: [['bultmann']] },
    ],
  },

  lazarus: {
    claims: {
      summary: [['kjv', 'John 11:1–44']],
      dateNote: [['kjv', 'John 11:17']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: '“I am the resurrection, and the life”',
        text: 'John makes this the sign that decides the authorities to act against Jesus.',
        cites: [['kjv', 'John 11:25; 11:47–53']] },
      { kind: 'legend', tradition: 'Legend of Provence', title: 'Bishop of Marseille',
        text: 'Set adrift in a boat with his sisters, Lazarus lands in the south of France and becomes the first bishop of Marseille. The Catholic Encyclopedia itself finds no solid foundation for the story.',
        cites: [['voragine', 'Saint Mary Magdalene'], ['clugnet']] },
      { kind: 'scholarship', tradition: 'John Meier', title: 'Something behind the story',
        text: 'Meier judges that John’s account rests on a tradition that Jesus’ followers believed he had raised Lazarus. That it is missing from the other Gospels has troubled readers since the 18th century.',
        cites: [['meier2']] },
      { kind: 'scholarship', tradition: 'The Secret Mark affair', title: 'A lost gospel or a hoax?',
        text: 'In 1973 Morton Smith published a letter quoting a “secret” Mark with a similar raising. Stephen Carlson and others argue that Smith forged it; the argument goes on.',
        cites: [['smithSecret'], ['carlson']] },
    ],
  },

  'palm-sunday': {
    claims: {
      summary: [['kjv', 'Mark 11:1–19']],
      dateNote: [['kjv', 'John 12:1; 12:12']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: 'A king on a donkey',
        text: 'The Gospels see the prophet Zechariah’s words come true: “thy King cometh unto thee … lowly, and riding upon an ass”.',
        cites: [['kjv', 'Zechariah 9:9; Matthew 21:4–9']] },
      { kind: 'scholarship', tradition: 'E. P. Sanders', title: 'A sign of the Temple’s end',
        text: 'Sanders argues that overturning the tables was not a protest at cheating but an acted prophecy that the Temple would fall, and that it got Jesus killed.',
        cites: [['sanders']] },
      { kind: 'scholarship', tradition: 'One cleansing or two?', title: 'John puts it first',
        text: 'John sets the clearing of the Temple at the start of Jesus’ work, the other Gospels in his last week. Augustine thought it happened twice; most modern scholars think once.',
        cites: [['kjv', 'John 2:13–16; Mark 11:15–17'], ['sanders']] },
    ],
  },

  gethsemane: {
    claims: {
      summary: [['kjv', 'Mark 14:32–50']],
      dateNote: [['kjv', 'Mark 14:12–17']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: '“Not what I will, but what thou wilt”',
        text: 'The Church read the prayer as showing a truly human will. In 681 a council condemned those who said that Christ had only a divine one.',
        cites: [['kjv', 'Mark 14:36'], ['tanner', 'Third Council of Constantinople (680–681)']] },
      { kind: 'heresy', tradition: 'The Gospel of Judas', title: 'The friend who obeyed',
        text: 'This Gnostic text makes Judas the one disciple who understands, and who hands Jesus over because Jesus asks him to. Irenaeus condemned it about 180.',
        cites: [['judas'], ['irenaeus', 'Book 1, ch. 31.1']] },
      { kind: 'legend', tradition: 'The Gospel of Barnabas', title: 'Judas taken instead',
        text: 'In this late work, known from a manuscript of about 1600, God changes Judas’ face and voice, and the soldiers arrest and crucify him.',
        cites: [['barnabas']] },
      { kind: 'polemic', tradition: 'Celsus', title: 'What sort of god hides?',
        text: 'Celsus mocked a god who was caught hiding and was betrayed by the very men he called disciples.',
        cites: [['origen', '2.9']] },
    ],
  },

  stephen: {
    claims: {
      summary: [['kjv', 'Acts 6:1–7:60']],
      dateNote: [['kjv', 'Acts 7:58; 8:1']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: 'The first martyr',
        text: 'Stephen dies asking that the sin not be held against his killers, as Jesus does in Luke. His feast is the day after Christmas.',
        cites: [['kjv', 'Acts 7:59–60; Luke 23:34']] },
      { kind: 'scholarship', tradition: 'Shelly Matthews', title: 'A story that draws a line',
        text: 'Matthews points out that no other early source mentions Stephen, and argues that Luke tells the story in a way that sets violent “Jews” against forgiving Christians.',
        cites: [['matthewsStephen']] },
      { kind: 'scholarship', tradition: 'Joseph Fitzmyer', title: 'Trial or lynching?',
        text: 'It begins before the council and ends with a crowd. Under Rome the council’s right to put anyone to death is doubtful, and Fitzmyer discusses whether two accounts have been joined.',
        cites: [['fitzmyer']] },
    ],
  },

  'jerusalem-council': {
    claims: {
      summary: [['kjv', 'Acts 15:1–29; Galatians 2:1–10']],
      dateNote: [['kjv', 'Galatians 2:1–10'], ['fitzmyer']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Acts of the Apostles', title: 'Agreement in the Spirit',
        text: '“It seemed good to the Holy Ghost, and to us.” Gentiles need not be circumcised, but should avoid idol meat, blood and immorality.',
        cites: [['kjv', 'Acts 15:28–29']] },
      { kind: 'polemic', tradition: 'Paul', title: 'Peter was to be blamed',
        text: 'Paul says the leaders “added nothing” to him and mentions no food rules. Soon after, he says, he opposed Peter to his face at Antioch for refusing to eat with Gentiles.',
        cites: [['kjv', 'Galatians 2:6; 2:11–14']] },
      { kind: 'scholarship', tradition: 'F. C. Baur', title: 'Two rival churches',
        text: 'Baur argued in the 1840s that Peter’s Jewish party and Paul’s Gentile party were at war, and that Acts was written later to hide it. Few now accept the whole theory, but the question stayed.',
        cites: [['baur'], ['fitzmyer']] },
    ],
  },

  'peter-paul': {
    claims: {
      summary: [['tacitus', '15.44'], ['apostFathers', '1 Clement 5']],
      dateNote: [['apostFathers', '1 Clement 5'], ['elliott', 'Acts of Peter 37–39']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: 'The founders of the Roman church',
        text: 'About AD 200 a Roman named Gaius could point to their “trophies” on the Vatican hill and the road to Ostia.',
        cites: [['eusebiusHE', '2.25']] },
      { kind: 'legend', tradition: 'The Acts of Peter', title: '“Lord, whither goest thou?”',
        text: 'Fleeing Rome, Peter meets Christ walking in, and asks where he is going. “To be crucified again.” Peter turns back and asks to be crucified head downwards.',
        cites: [['elliott', 'Acts of Peter 35–38']] },
      { kind: 'scholarship', tradition: 'Brent Shaw', title: 'Were Christians blamed for the fire?',
        text: 'Shaw argues that Tacitus, writing fifty years later, joined two separate things, and that Nero never persecuted Christians as such. Other historians have defended Tacitus.',
        cites: [['shawNero'], ['tacitus', '15.44']] },
    ],
  },

  revelation: {
    claims: {
      summary: [['kjv', 'Revelation 1:9; 6:1–8; 21:1–4']],
      dateNote: [['irenaeus', 'Book 5, ch. 30.3'], ['gentry']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: 'The Apostle’s last book',
        text: 'Irenaeus says that the vision was seen “almost in our day, towards the end of Domitian’s reign”, by John the disciple of the Lord.',
        cites: [['irenaeus', 'Book 5, ch. 30.3']] },
      { kind: 'scholarship', tradition: 'Dionysius of Alexandria', title: 'Another John',
        text: 'In the 3rd century Bishop Dionysius compared the Greek of Revelation with that of John’s Gospel and concluded that two different men had written them. Most scholars agree.',
        cites: [['eusebiusHE', '7.25']] },
      { kind: 'polemic', tradition: 'Martin Luther', title: '“My spirit cannot accommodate itself to this book”',
        text: 'In 1522 Luther said he found it neither apostolic nor prophetic. By 1530 he had warmed to it, and read the Pope into its pages.',
        cites: [['lutherPrefaces']] },
      { kind: 'scholarship', tradition: 'Kenneth Gentry', title: 'Nero, not Domitian',
        text: 'Gentry argues that the book was written before Jerusalem fell in 70. The number 666 can be spelt out as “Nero Caesar” in Hebrew letters. Most scholars keep the later date.',
        cites: [['gentry']] },
    ],
  },

  'diocletian-persecution': {
    claims: {
      summary: [['lactantius', 'Chs. 11–13'], ['eusebiusHE', '8.1–6']],
      dateNote: [['lactantius', 'Ch. 12'], ['eusebiusHE', '8.2']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Eusebius', title: 'The Church tested',
        text: 'Eusebius saw churches torn down and scriptures burned in the market places, and blamed the sins of Christians themselves for what God allowed.',
        cites: [['eusebiusHE', '8.1–2']] },
      { kind: 'polemic', tradition: 'The emperor Galerius', title: 'They deserted their ancestors’ faith',
        text: 'The edict of 311 that ended the persecution explained it: Christians had left the religion of their fathers. Now they might exist again, if they prayed for the emperors.',
        cites: [['lactantius', 'Ch. 34']] },
      { kind: 'scholarship', tradition: 'G. E. M. de Ste. Croix', title: 'Uneven and limited',
        text: 'De Ste. Croix showed that enforcement varied greatly. In the West it was light and short, and many Christians were able to avoid sacrifice.',
        cites: [['steCroix']] },
      { kind: 'scholarship', tradition: 'Candida Moss', title: 'A story that grew',
        text: 'Moss argues that later writers invented or enlarged many tales of martyrs. Her critics accept the forgeries but say that she plays down real suffering.',
        cites: [['moss']] },
    ],
  },

  thessalonica: {
    claims: {
      summary: [['theodosianCode', '16.1.2']],
      dateNote: [['theodosianCode', '16.1.2']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Church history', title: 'The faith of Peter',
        text: 'The law names the faith that Peter gave to the Romans, held by Damasus of Rome and Peter of Alexandria, and calls everyone else “demented and insane”.',
        cites: [['theodosianCode', '16.1.2']] },
      { kind: 'polemic', tradition: 'Symmachus', title: '“Not by one road alone”',
        text: 'Four years later the pagan senator Symmachus asked for the altar of Victory to be returned to the Senate: “We cannot arrive by one road alone at so great a mystery.”',
        cites: [['symmachus', 'Third Relatio, 10']] },
      { kind: 'scholarship', tradition: 'Stephen Williams & Gerard Friell', title: 'Aimed at other Christians',
        text: 'The edict was addressed to Constantinople and struck at Christians who rejected the creed of Nicaea. The bans on pagan sacrifice came later, from 391.',
        cites: [['williamsFriell'], ['theodosianCode', '16.10.10']] },
    ],
  },

  'augustine-hippo': {
    claims: {
      summary: [['confessions'], ['brownAug']],
      dateNote: [['confessions', 'Book 9']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: '“Take up and read”',
        text: 'Weeping in a garden at Milan, he hears a child’s voice chant “take up and read”, opens Paul’s letters and is changed.',
        cites: [['confessions', 'Book 8, ch. 12']] },
      { kind: 'scholarship', tradition: 'Pierre Courcelle', title: 'A scene from life, or from literature?',
        text: 'Courcelle argued in 1950 that the garden scene is a literary picture of a slower change, led by Ambrose’s Platonist sermons. The storm that followed changed how the book is read.',
        cites: [['courcelle']] },
      { kind: 'heresy', tradition: 'Pelagius', title: '“Give what you command”',
        text: 'Pelagius was angered when he heard the prayer “Give what you command, and command what you will”, since it seemed to excuse people from trying to be good.',
        cites: [['brownAug'], ['confessions', 'Book 10, ch. 29']] },
    ],
  },

  patrick: {
    claims: {
      summary: [['patrickBook', 'Confessio 1; 16–23']],
      dateNote: [['patrickBook', 'Confessio'], ['flechner']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Christianity', title: '“We beg you, holy boy”',
        text: 'In a dream Patrick hears the voice of the Irish asking him to come and walk among them again.',
        cites: [['patrickBook', 'Confessio 23']] },
      { kind: 'legend', tradition: 'Muirchú and later writers', title: 'Druids, fire and snakes',
        text: 'Two centuries later Muirchú tells of a contest of miracles against the king’s druids. The driving out of the snakes came later still; Ireland had none after the Ice Age.',
        cites: [['patrickBook', 'Muirchú, Life of Patrick'], ['flechner']] },
      { kind: 'scholarship', tradition: 'T. F. O’Rahilly', title: 'Two Patricks',
        text: 'A chronicler says that Pope Celestine sent a bishop named Palladius to the Irish in 431. O’Rahilly argued that the deeds of two men had become one legend.',
        cites: [['orahilly']] },
      { kind: 'scholarship', tradition: 'Roy Flechner', title: 'A runaway of another kind?',
        text: 'Flechner suggests that Patrick may have gone to Ireland by choice, to escape the costly duties of a town councillor, and asks readers to test his own account.',
        cites: [['flechner']] },
    ],
  },

  chalcedon: {
    claims: {
      summary: [['priceGaddis']],
      dateNote: [['priceGaddis']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Catholic, Orthodox & Protestant churches', title: 'Two natures, one person',
        text: 'Christ is to be known in two natures “without confusion, without change, without division, without separation”.',
        cites: [['tanner', 'Council of Chalcedon (451)']] },
      { kind: 'tradition', tradition: 'Coptic, Syriac, Armenian & Ethiopian churches', title: 'One united nature',
        text: 'These churches follow Cyril of Alexandria’s phrase, “one incarnate nature of God the Word”. They honour Dioscorus, whom the council deposed, and do not accept that they deny Christ’s humanity.',
        cites: [['meyendorff']] },
      { kind: 'heresy', tradition: 'Eutyches', title: 'A drop in the ocean',
        text: 'The old monk Eutyches was understood to teach that Christ’s humanity was swallowed up in his divinity. Both sides of the split condemned that view.',
        cites: [['priceGaddis'], ['meyendorff']] },
    ],
  },

  benedict: {
    claims: {
      summary: [['ruleBenedict'], ['gregoryDial', 'Book 2']],
      dateNote: [['gregoryDial', 'Book 2']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Gregory the Great', title: 'A man of God',
        text: 'Gregory tells how monks who hated his strictness tried to poison Benedict, and the cup broke when he blessed it.',
        cites: [['gregoryDial', 'Book 2, ch. 3']] },
      { kind: 'scholarship', tradition: 'Scholars of the Rule', title: 'Borrowed from the Master',
        text: 'Large parts of the Rule match an anonymous and much longer text, the Rule of the Master. Most scholars now think that Benedict shortened and softened it.',
        cites: [['ruleBenedict']] },
      { kind: 'scholarship', tradition: 'Francis Clark', title: 'Did Gregory write the Life?',
        text: 'Clark argued that the Dialogues, almost our only source for Benedict, were forged in the 7th century. Most specialists have not agreed.',
        cites: [['clarkDial']] },
    ],
  },

  kells: {
    claims: {
      summary: [['meehan']],
      dateNote: [['meehan']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Scholarship', title: 'From Iona to Kells',
        text: 'Iona was raided several times and sixty-eight of its people were killed in 806. The survivors built a new house at Kells, and the book may have travelled with them.',
        cites: [['meehan'], ['annalsUlster', '806–807']] },
      { kind: 'legend', tradition: 'Gerald of Wales', title: 'The work of an angel',
        text: 'In the 1180s Gerald saw a Gospel book at Kildare, drawn, he was told, from designs an angel showed the scribe each night. It may have been this book or a lost one like it.',
        cites: [['geraldIreland', 'Part 2, ch. 71']] },
      { kind: 'legend', tradition: 'Irish tradition', title: 'Written by Saint Columba',
        text: 'The annals record its theft in 1007 as “the great Gospel of Colum Cille”. He died in 597, two centuries before it was made.',
        cites: [['annalsUlster', '1007'], ['meehan']] },
    ],
  },

  'cyril-methodius': {
    claims: {
      summary: [['kantor']],
      dateNote: [['kantor', 'Life of Constantine 14']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Eastern & Western churches', title: 'Apostles to the Slavs',
        text: '“Do not all breathe the air in the same way?” Constantine asks those who say God may be praised only in Hebrew, Greek and Latin.',
        cites: [['kantor', 'Life of Constantine 16']] },
      { kind: 'polemic', tradition: 'The Bavarian bishops', title: 'Trespassers in our land',
        text: 'The bishops of Salzburg and Passau claimed Moravia as their mission field. They tried Methodius and held him for more than two years until the Pope had him freed.',
        cites: [['betti'], ['kantor', 'Life of Methodius 9–10']] },
      { kind: 'scholarship', tradition: 'Historians of writing', title: 'Not the alphabet called Cyrillic',
        text: 'The letters Constantine made were almost certainly Glagolitic, which looks quite different. Cyrillic was made from Greek capitals by the next generation in Bulgaria.',
        cites: [['betti']] },
    ],
  },

  rus: {
    claims: {
      summary: [['rusChronicle', 'Years 987–988']],
      dateNote: [['rusChronicle', 'Year 988'], ['franklinShepard']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Primary Chronicle', title: 'The testing of the faiths',
        text: 'Vladimir hears Muslims, Jews, Germans and Greeks. He turns down Islam because “drinking is the joy of the Rus”, and sends envoys who are overwhelmed by Hagia Sophia.',
        cites: [['rusChronicle', 'Years 986–987']] },
      { kind: 'scholarship', tradition: 'Simon Franklin & Jonathan Shepard', title: 'A treaty and a bride',
        text: 'The Arab Christian writer Yahya of Antioch tells it as a bargain: the emperor Basil II needed soldiers and gave his sister Anna in return for Vladimir’s baptism.',
        cites: [['franklinShepard']] },
      { kind: 'scholarship', tradition: 'Donald Ostrowski', title: 'Several stories stitched together',
        text: 'Ostrowski shows that the Chronicle joins rival versions, and itself says that people disagreed about where Vladimir was baptised.',
        cites: [['ostrowski'], ['rusChronicle', 'Year 988']] },
      { kind: 'legend', tradition: 'The Ioakim Chronicle', title: 'With fire and sword',
        text: 'A text known only from the 18th century says that Novgorod had to be baptised by force: “Putyata baptised with the sword, and Dobrynya with fire.”',
        cites: [['tatishchev']] },
    ],
  },

  schism: {
    claims: {
      summary: [['runcimanSchism'], ['ware']],
      dateNote: [['runcimanSchism']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Historians', title: 'A slow estrangement',
        text: 'Timothy Ware, an Orthodox bishop, says that the split cannot really be dated. Language, politics and the wording of the creed had been pulling the two apart for centuries.',
        cites: [['ware']] },
      { kind: 'polemic', tradition: 'Cardinal Humbert', title: 'The Greeks left out the Filioque',
        text: 'Humbert’s bull accused the patriarch of, among much else, cutting “and the Son” from the creed. In fact it was the West that had added the words.',
        cites: [['runcimanSchism']] },
      { kind: 'tradition', tradition: 'The Orthodox Church', title: 'The Pope claimed too much',
        text: 'For the Orthodox the root was Rome’s claim to rule every church and to change the creed without a council of all.',
        cites: [['ware']] },
      { kind: 'scholarship', tradition: 'Steven Runciman', title: 'Nobody noticed',
        text: 'Runciman stresses that the Pope who sent Humbert was already dead, that only persons and not churches were condemned, and that few at the time thought it final. Pope and patriarch lifted the sentences in 1965.',
        cites: [['runcimanSchism'], ['ware']] },
    ],
  },

  'jerusalem-1099': {
    claims: {
      summary: [['gestaFrancorum', 'Book 10'], ['asbridge']],
      dateNote: [['gestaFrancorum', 'Book 10'], ['ibnAthir']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Gesta Francorum', title: 'Up to their ankles in blood',
        text: 'A crusader writes that the killing at the Temple mount was so great that his side waded in blood to their ankles, and then went “rejoicing and weeping” to pray at Christ’s tomb.',
        cites: [['gestaFrancorum', 'Book 10']] },
      { kind: 'tradition', tradition: 'Ibn al-Athir', title: 'Seventy thousand dead',
        text: 'The Muslim historian, writing about a century later, says that more than 70,000 were killed in the Aqsa mosque, many of them scholars and holy men, and blames the quarrels of Muslim rulers.',
        cites: [['ibnAthir']] },
      { kind: 'scholarship', tradition: 'Konrad Hirschler', title: 'How the story grew',
        text: 'Hirschler finds that the earliest Arabic accounts are short and that the great numbers come later. Jewish letters from Cairo show that some captives were ransomed. Nobody doubts that there was a massacre.',
        cites: [['hirschler'], ['asbridge']] },
    ],
  },

  francis: {
    claims: {
      summary: [['celano']],
      dateNote: [['celano']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Thomas of Celano', title: 'Married to Lady Poverty',
        text: 'Francis strips before the bishop of Assisi and gives his clothes back to his father. Celano, who had known him, wrote within three years of his death.',
        cites: [['celano']] },
      { kind: 'legend', tradition: 'The Little Flowers', title: 'The wolf of Gubbio',
        text: 'Francis makes peace between a town and a man-eating wolf, which puts its paw in his hand as a pledge. The tales were written down more than a century later.',
        cites: [['fioretti', 'Ch. 21']] },
      { kind: 'scholarship', tradition: 'André Vauchez', title: 'A saint made to fit',
        text: 'In 1266 the order had all the earlier Lives destroyed in favour of Bonaventure’s. Vauchez follows how each age, from the Popes to the ecologists, has made its own Francis.',
        cites: [['vauchez']] },
      { kind: 'heresy', tradition: 'The Spiritual Franciscans', title: 'No property at all',
        text: 'Some friars held to Francis’ rule so strictly that they defied the Pope over granaries and cloaks. Four were burned at Marseille in 1318.',
        cites: [['vauchez']] },
    ],
  },

  aquinas: {
    claims: {
      summary: [['summa'], ['torrell']],
      dateNote: [['torrell']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Catholic Church', title: 'Faith and reason agree',
        text: 'Grace, he teaches, does not destroy nature but perfects it. He was made a saint in 1323 and a Doctor of the Church in 1567.',
        cites: [['summa', 'Part 1, question 1, article 8'], ['torrell']] },
      { kind: 'polemic', tradition: 'The Bishop of Paris', title: 'Propositions condemned',
        text: 'Three years to the day after his death, Bishop Tempier condemned 219 teachings drawn from Aristotle’s followers. Several were close to Thomas’ own.',
        cites: [['torrell']] },
      { kind: 'legend', tradition: 'Dante', title: 'Poisoned by a king',
        text: 'Dante says that Charles of Anjou sent Thomas to heaven. Early witnesses speak only of illness, after he struck his head on a branch.',
        cites: [['dante', 'Canto 20, line 69'], ['torrell']] },
      { kind: 'polemic', tradition: 'Bertrand Russell', title: 'Not a true philosopher',
        text: 'Russell complained that he does not follow the argument wherever it leads, since he already knows the answer from the Catholic faith.',
        cites: [['russell']] },
    ],
  },

  wycliffe: {
    claims: {
      summary: [['hudson']],
      dateNote: [['hudson'], ['kellyBible']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Anne Hudson', title: 'A Lollard Bible',
        text: 'Hudson shows that the translation was the work of a team linked to Wycliffe’s ideas. Around 250 manuscripts survive, more than of any other work in Middle English.',
        cites: [['hudson']] },
      { kind: 'polemic', tradition: 'Archbishop Arundel', title: 'A pestilent wretch',
        text: 'Arundel called Wycliffe a “son of the old serpent”, and in 1407–09 forbade new translations without a bishop’s leave. In 1428 his bones were dug up and burned.',
        cites: [['hudson']] },
      { kind: 'scholarship', tradition: 'Henry Ansgar Kelly', title: 'Not heretical and not banned',
        text: 'Kelly, taking up a case first made by Cardinal Gasquet in the 1890s, argues that the translation itself was orthodox work and was widely and lawfully read. Many scholars still link it to Wycliffe’s followers.',
        cites: [['kellyBible'], ['gasquet']] },
    ],
  },

  hus: {
    claims: {
      summary: [['spinkaCouncil'], ['fudge']],
      dateNote: [['spinkaCouncil']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Peter of Mladoňovice', title: 'He died singing',
        text: 'Asked at the stake to recant, Hus says that he will gladly die in the truth of the gospel he has preached, and sings as the flames rise.',
        cites: [['spinkaCouncil']] },
      { kind: 'polemic', tradition: 'The Council of Constance', title: 'A stubborn heretic',
        text: 'The council declared that he had taught Wycliffe’s errors and had to be handed over. It held that a safe conduct from a king could not bind the Church in a case of heresy.',
        cites: [['spinkaCouncil'], ['fudge']] },
      { kind: 'tradition', tradition: 'The Catholic Church today', title: 'Deep regret',
        text: 'In 1999 Pope John Paul II spoke of his “deep regret for the cruel death inflicted on Jan Hus”.',
        cites: [['fudge']] },
      { kind: 'legend', tradition: 'Lutheran tradition', title: 'The goose and the swan',
        text: 'Hus means “goose”. He was said to have foretold that a swan would come a hundred years later whom they could not burn; Luther took the words for himself.',
        cites: [['fudge']] },
    ],
  },

  joan: {
    claims: {
      summary: [['taylorJoan'], ['pernoud']],
      dateNote: [['taylorJoan']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The retrial of 1456', title: 'Wrongly condemned',
        text: 'Witnesses from her village, the army and the first trial were heard, and the verdict was declared null because of fraud and error.',
        cites: [['taylorJoan']] },
      { kind: 'polemic', tradition: 'The court at Rouen', title: 'A liar and a heretic',
        text: 'The judges held that her voices were invented or came from evil spirits, and made much of her wearing men’s clothes.',
        cites: [['taylorJoan']] },
      { kind: 'polemic', tradition: 'Shakespeare', title: 'La Pucelle the witch',
        text: 'In Shakespeare’s first play on Henry VI she calls up fiends and denies her own father.',
        cites: [['shakespeare', 'Henry VI, Part 1, Act 5']] },
      { kind: 'legend', tradition: 'Claude des Armoises', title: 'She did not die',
        text: 'In 1436 a woman appeared who said that she was Joan and was welcomed by Joan’s brothers. She later confessed that it was a fraud.',
        cites: [['pernoud']] },
      { kind: 'scholarship', tradition: 'Margaret Murray', title: 'Priestess of an old religion',
        text: 'Murray claimed in 1921 that Joan belonged to a secret pagan cult. Historians have rejected the theory.',
        cites: [['murrayWitch']] },
    ],
  },

  sistine: {
    claims: {
      summary: [['condivi'], ['vasari']],
      dateNote: [['vasari']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Giorgio Vasari', title: 'The whole world came running',
        text: 'Vasari says that Bramante and Raphael persuaded the Pope to give Michelangelo the ceiling, hoping that he would fail at a craft he hardly knew.',
        cites: [['vasari', 'Life of Michelangelo']] },
      { kind: 'legend', tradition: 'Paolo Giovio', title: 'Flat on his back',
        text: 'A 16th-century bishop, and later Hollywood, had him paint lying down. His own comic poem and sketch show him standing, with paint dripping on his face.',
        cites: [['condivi']] },
      { kind: 'scholarship', tradition: 'James Beck', title: 'Was he cleaned away?',
        text: 'When the ceiling was cleaned in the 1980s its colours became startlingly bright. Beck argued that the restorers had stripped off Michelangelo’s final touches; most experts defend the work.',
        cites: [['beckDaley']] },
    ],
  },

  tyndale: {
    claims: {
      summary: [['daniell']],
      dateNote: [['daniell']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'David Daniell', title: 'The maker of the English Bible',
        text: '“The powers that be”, “the salt of the earth” and “let there be light” are his. One count finds that about four-fifths of the King James New Testament keeps his wording.',
        cites: [['daniell'], ['skousen']] },
      { kind: 'polemic', tradition: 'Thomas More', title: 'Not the New Testament at all',
        text: 'More said it was so changed that it should be called Tyndale’s testament or Luther’s. His proof was in single words: “congregation” for church, “senior” for priest, “love” for charity.',
        cites: [['moreDialogue', 'Book 3, ch. 8']] },
      { kind: 'legend', tradition: 'John Foxe', title: 'A prayer that was answered',
        text: 'Foxe gives his last words as “Lord, open the King of England’s eyes.” Within three years Henry VIII had ordered an English Bible, largely Tyndale’s, for every parish church.',
        cites: [['foxe'], ['daniell']] },
    ],
  },

  calvin: {
    claims: {
      summary: [['calvinInst'], ['mcgrath']],
      dateNote: [['calvinInst']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Reformed churches', title: 'To God alone the glory',
        text: 'The little book of six chapters grew through twenty-three years into eighty, the best-known summary of Protestant belief.',
        cites: [['calvinInst'], ['mcgrath']] },
      { kind: 'polemic', tradition: 'Sebastian Castellio', title: 'To kill a man is to kill a man',
        text: 'When Geneva burned Michael Servetus in 1553 for denying the Trinity, Calvin having urged his arrest, Castellio wrote one of the first great pleas for toleration.',
        cites: [['castellio'], ['mcgrath']] },
      { kind: 'scholarship', tradition: 'Max Weber', title: 'The spirit of capitalism',
        text: 'Weber argued that the search for signs of being chosen drove Calvinists to work hard and save. Historians have disputed it ever since.',
        cites: [['weber']] },
    ],
  },

  jesuits: {
    claims: {
      summary: [['omalleyJesuits']],
      dateNote: [['omalleyJesuits']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'John O’Malley', title: 'Helping souls',
        text: 'O’Malley stresses that the first Jesuits did not set out to fight Protestants. They wanted to travel and preach; the schools came almost by accident.',
        cites: [['omalleyJesuits']] },
      { kind: 'polemic', tradition: 'Blaise Pascal', title: 'Excuses for every sin',
        text: 'Pascal’s Letters of 1656–57 made Europe laugh at Jesuit confessors who could find a reason to pardon anything.',
        cites: [['pascal']] },
      { kind: 'polemic', tradition: 'Monita Secreta', title: 'Secret orders to rule the world',
        text: 'A forgery printed in 1614 claimed to be private instructions for winning rich widows and steering kings. The Pope closed the order down in 1773; it was restored in 1814.',
        cites: [['omalleyJesuits']] },
    ],
  },

  trent: {
    claims: {
      summary: [['trentDecrees'], ['omalleyTrent']],
      dateNote: [['omalleyTrent']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'The Catholic Church', title: 'Scripture and tradition',
        text: 'The council taught that faith comes first but must work through love, and that scripture and tradition are both to be received.',
        cites: [['trentDecrees', 'Sessions 4 and 6']] },
      { kind: 'polemic', tradition: 'Paolo Sarpi', title: 'A reform that was prevented',
        text: 'Sarpi, a Venetian friar, wrote that princes and bishops had hoped to reform the Church and that Rome used the council to make itself stronger. His book had to be printed in London.',
        cites: [['sarpi']] },
      { kind: 'tradition', tradition: 'Martin Chemnitz', title: 'A Lutheran reply',
        text: 'Chemnitz went through the decrees one by one, comparing each with the Bible and the early Church.',
        cites: [['chemnitz']] },
    ],
  },

  mayflower: {
    claims: {
      summary: [['bradford']],
      dateNote: [['bradford']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'William Bradford', title: '“They knew they were pilgrims”',
        text: 'Bradford’s history tells of people who left all they had for the sake of their worship, and of the pact they signed before they landed.',
        cites: [['bradford']] },
      { kind: 'tradition', tradition: 'The Wampanoag', title: 'Their plague had come first',
        text: 'An epidemic brought by earlier ships had killed most of the coast’s people. David Silverman shows that their leader Ousamequin, called Massasoit, needed allies against his rivals.',
        cites: [['silverman']] },
      { kind: 'tradition', tradition: 'Native American remembrance', title: 'A day of mourning',
        text: 'Since 1970 Native people have met at Plymouth on Thanksgiving Day to mourn what followed: lost land, and the war of 1675 that broke the Wampanoag.',
        cites: [['silverman']] },
    ],
  },

  galileo: {
    claims: {
      summary: [['finocchiaroAffair']],
      dateNote: [['finocchiaroAffair'], ['finocchiaroRetry']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Maurice Finocchiaro', title: 'A trial on paper',
        text: 'The documents show him accused of breaking an order given in 1616 and of defending the Earth’s motion in his Dialogue. He was never put in a dungeon.',
        cites: [['finocchiaroAffair']] },
      { kind: 'polemic', tradition: 'Cardinal Bellarmine', title: 'Show me the proof',
        text: 'In 1615 Bellarmine wrote that if there were a true proof, the Bible would have to be explained with care, but that he had seen none. Galileo’s favourite argument, from the tides, was wrong.',
        cites: [['finocchiaroAffair', 'Bellarmine to Foscarini, 12 April 1615']] },
      { kind: 'scholarship', tradition: 'Pietro Redondi', title: 'It was really about atoms',
        text: 'Redondi claimed that the trial covered up a more dangerous charge: that Galileo’s atoms undermined the doctrine of the Mass. Few historians accept it.',
        cites: [['redondi']] },
      { kind: 'legend', tradition: '“And yet it moves”', title: 'Words he may never have said',
        text: 'The famous mutter was first printed in 1757 in London. Later ages turned him into a martyr for science.',
        cites: [['finocchiaroRetry']] },
    ],
  },

  bunyan: {
    claims: {
      summary: [['bunyanPP'], ['hillBunyan']],
      dateNote: [['hillBunyan']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Protestant readers', title: 'A map of the soul',
        text: 'The Slough of Despond, Vanity Fair and Doubting Castle passed into everyday English. The book has been translated into more than two hundred languages.',
        cites: [['bunyanPP']] },
      { kind: 'scholarship', tradition: 'Christopher Hill', title: 'A poor man’s book',
        text: 'Hill reads it as the voice of the defeated radicals of the English Revolution: its villains are lords and gentlemen, and its hero is a man in rags.',
        cites: [['hillBunyan']] },
      { kind: 'polemic', tradition: 'Bunyan’s judges', title: 'A pestilent fellow',
        text: 'Charged with “devilishly” staying away from church and holding unlawful meetings, he was told to stop preaching. He answered that if freed that day he would preach the next.',
        cites: [['hillBunyan']] },
    ],
  },

  wesley: {
    claims: {
      summary: [['wesleyJournal'], ['rack']],
      dateNote: [['wesleyJournal', '24 May 1738']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Methodists', title: 'A heart strangely warmed',
        text: 'Methodists keep 24 May as Aldersgate Day. Wesley had been a priest for ten years before he felt sure that Christ had taken away his sins, “even mine”.',
        cites: [['wesleyJournal', '24 May 1738']] },
      { kind: 'polemic', tradition: 'Bishop Butler and Bishop Lavington', title: '“A very horrid thing”',
        text: 'Butler told him that pretending to special gifts of the Holy Ghost was a very horrid thing. Lavington compared Methodists with the wildest Catholic saints.',
        cites: [['wesleyJournal', 'August 1739'], ['lavington']] },
      { kind: 'scholarship', tradition: 'Henry Rack', title: 'One moment among many',
        text: 'Rack notes that Wesley rarely spoke of Aldersgate later and had low spirits again within months.',
        cites: [['rack']] },
      { kind: 'scholarship', tradition: 'E. P. Thompson', title: 'Religion for factory discipline',
        text: 'Thompson argued that Methodism taught workers to obey and drained off their anger. Others reply that it also taught many of them to speak and organise.',
        cites: [['thompsonEP']] },
    ],
  },

  carey: {
    claims: {
      summary: [['careyEnquiry'], ['smithCarey']],
      dateNote: [['smithCarey']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Protestant missions', title: '“Attempt great things”',
        text: 'His pamphlet of 1792 argued with maps and tables that Christ’s command to go to all nations still held. He helped to translate the Bible into some forty languages.',
        cites: [['careyEnquiry'], ['smithCarey']] },
      { kind: 'scholarship', tradition: 'Brian Pennington', title: 'Inventing a religion',
        text: 'Pennington argues that missionaries described Indian worship as one dark system of idols, and that their picture helped to shape what the West calls Hinduism.',
        cites: [['pennington']] },
      { kind: 'scholarship', tradition: 'James Beck', title: 'The cost to Dorothy',
        text: 'His wife had not wanted to go. She lost a young son in Bengal, broke down, and lived for years confined in the house where he worked.',
        cites: [['beckDorothy']] },
    ],
  },

  azusa: {
    claims: {
      summary: [['robeck']],
      dateNote: [['robeck'], ['latimes1906']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'Pentecostal churches', title: 'Pentecost come again',
        text: '“The color line was washed away in the blood,” wrote Frank Bartleman, who was there. People spoke in tongues as in the book of Acts.',
        cites: [['robeck'], ['kjv', 'Acts 2:1–4']] },
      { kind: 'polemic', tradition: 'Los Angeles Times', title: '“Weird Babel of Tongues”',
        text: 'The first report made fun of a “tumble-down shack” where worshippers worked themselves into “mad excitement”.',
        cites: [['latimes1906']] },
      { kind: 'polemic', tradition: 'Charles Parham', title: 'My own pupil has gone wrong',
        text: 'Parham had taught Seymour that tongues are the sign of the Spirit, making him sit outside the classroom door because of the colour bar. He came in October 1906 and was disgusted by the mixing of races.',
        cites: [['robeck']] },
      { kind: 'scholarship', tradition: 'Allan Anderson', title: 'Not one birthplace but many',
        text: 'Anderson points to revivals in Wales, India, Korea and Chile in the same years, some of them earlier, and warns against an American story of origins.',
        cites: [['andersonPent']] },
    ],
  },

  'vatican-ii': {
    claims: {
      summary: [['vatDocs'], ['omalleyVat']],
      dateNote: [['omalleyVat']],
    },
    narratives: [
      { kind: 'accepted', tradition: 'John O’Malley', title: 'A new way of speaking',
        text: 'O’Malley argues that the council changed the Church’s style, from giving orders and condemning to inviting and talking.',
        cites: [['omalleyVat']] },
      { kind: 'tradition', tradition: 'Benedict XVI', title: 'Reform, not rupture',
        text: 'In 2005 the Pope criticised those who read the council as a break with the past, and asked for a “hermeneutic of reform” in one continuous Church.',
        cites: [['benedictCuria']] },
      { kind: 'polemic', tradition: 'Archbishop Lefebvre', title: 'A betrayal of tradition',
        text: 'Lefebvre, who had sat in the council, rejected its teaching on religious freedom and the new Mass. He consecrated bishops against the Pope’s orders in 1988 and was excommunicated.',
        cites: [['lefebvre'], ['omalleyVat']] },
    ],
  },
};
