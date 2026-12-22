// Bibliography. Every claim in narratives.js points at one of these keys,
// with a location (chapter, verse, page, section) where one applies.
// Works first cited by the lane files in narratives/ are in sources/, one file
// per lane. Any lane may cite any key, and a key may be defined only once.
//
//   kind   'primary'  – an ancient or original text (scripture, myth, chronicle)
//          'scholarly'– modern scholarship, archaeology or science
//   url    only when the link has been checked to resolve to this work
//
// Keep entries in the style below: author, title, publisher/journal, year.

import { ENGLAND_SOURCES } from './sources/england.js';
import { CHRISTIANITY_SOURCES } from './sources/christianity.js';
import { ROME_SOURCES } from './sources/rome.js';
import { EGYPT_SOURCES } from './sources/egypt.js';
import { MESOPOTAMIA_SOURCES } from './sources/mesopotamia.js';
import { GREECE_SOURCES } from './sources/greece.js';
import { CHINA_SOURCES } from './sources/china.js';
import { ISLAM_SOURCES } from './sources/islam.js';
import { ROUTE_SOURCES } from './sources/routes.js';

export const SOURCES = {
  ...ENGLAND_SOURCES,
  ...CHRISTIANITY_SOURCES,
  ...ROME_SOURCES,
  ...EGYPT_SOURCES,
  ...MESOPOTAMIA_SOURCES,
  ...GREECE_SOURCES,
  ...CHINA_SOURCES,
  ...ISLAM_SOURCES,
  ...ROUTE_SOURCES,

  // ── Scripture & ancient religious texts ───────────────────────────
  kjv: { kind: 'primary', title: 'The Holy Bible, Authorized (King James) Version', publisher: 'London: Robert Barker', year: '1611' },
  nrsv: { kind: 'primary', author: 'Michael D. Coogan (ed.)', title: 'The New Oxford Annotated Bible with the Apocrypha (NRSV), 4th edn', publisher: 'Oxford University Press', year: '2010' },
  quran: { kind: 'primary', author: 'M. A. S. Abdel Haleem (trans.)', title: 'The Qur\u2019an: A New Translation', publisher: 'Oxford University Press', year: '2004' },
  genrab: { kind: 'primary', author: 'H. Freedman & Maurice Simon (trans.)', title: 'Midrash Rabbah: Genesis', publisher: 'London: Soncino Press', year: '1939' },
  talmud: { kind: 'primary', title: 'Babylonian Talmud', author: 'Isidore Epstein (ed.)', publisher: 'London: Soncino Press', year: '1935\u201352' },
  enoch: { kind: 'primary', author: 'George W. E. Nickelsburg & James C. VanderKam (trans.)', title: '1 Enoch: A New Translation', publisher: 'Minneapolis: Fortress Press', year: '2004' },
  jubilees: { kind: 'primary', author: 'R. H. Charles (trans.)', title: 'The Book of Jubilees, or the Little Genesis', publisher: 'London: Adam & Charles Black', year: '1902' },
  bensira: { kind: 'primary', author: 'David Stern & Mark Jay Mirsky (eds.)', title: 'Rabbinic Fantasies: Imaginative Narratives from Classical Hebrew Literature (incl. The Alphabet of Ben Sira)', publisher: 'Philadelphia: Jewish Publication Society', year: '1990' },
  naghammadi: { kind: 'primary', author: 'Marvin Meyer (ed.)', title: 'The Nag Hammadi Scriptures', publisher: 'New York: HarperOne', year: '2007' },
  elliott: { kind: 'primary', author: 'J. K. Elliott (ed.)', title: 'The Apocryphal New Testament', publisher: 'Oxford: Clarendon Press', year: '1993' },
  judas: { kind: 'primary', author: 'Rodolphe Kasser, Marvin Meyer & Gregor Wurst (eds.)', title: 'The Gospel of Judas', publisher: 'Washington, DC: National Geographic', year: '2006' },
  toledot: { kind: 'primary', author: 'Peter Sch\u00e4fer, Michael Meerson & Yaacov Deutsch (eds.)', title: 'Toledot Yeshu (\u201cThe Life Story of Jesus\u201d) Revisited', publisher: 'T\u00fcbingen: Mohr Siebeck', year: '2011' },

  // ── Ancient Near Eastern texts ────────────────────────────────────
  enuma: { kind: 'primary', author: 'W. G. Lambert', title: 'Babylonian Creation Myths (incl. Enuma Elish)', publisher: 'Winona Lake: Eisenbrauns', year: '2013' },
  gilgamesh: { kind: 'primary', author: 'Andrew George (trans.)', title: 'The Epic of Gilgamesh', publisher: 'London: Penguin Classics', year: '1999' },
  atrahasis: { kind: 'primary', author: 'W. G. Lambert & A. R. Millard', title: 'Atra-\u1e2bas\u012bs: The Babylonian Story of the Flood', publisher: 'Oxford: Clarendon Press', year: '1969' },
  etcsl: { kind: 'primary', author: 'J. A. Black et al.', title: 'The Electronic Text Corpus of Sumerian Literature', publisher: 'University of Oxford', year: '1998\u20132006', url: 'https://etcsl.orinst.ox.ac.uk/' },

  // ── Classical & early Christian writers ──────────────────────────
  herodotus: { kind: 'primary', author: 'Herodotus', title: 'Histories', publisher: 'trans. A. D. Godley, Loeb Classical Library', year: '1920' },
  josephusAnt: { kind: 'primary', author: 'Flavius Josephus', title: 'Jewish Antiquities', publisher: 'trans. H. St J. Thackeray et al., Loeb Classical Library', year: '1930\u201365' },
  josephusApion: { kind: 'primary', author: 'Flavius Josephus', title: 'Against Apion', publisher: 'trans. John M. G. Barclay, Leiden: Brill', year: '2007' },
  tacitus: { kind: 'primary', author: 'Tacitus', title: 'Annals', publisher: 'trans. J. Jackson, Loeb Classical Library', year: '1937' },
  irenaeus: { kind: 'primary', author: 'Irenaeus of Lyons', title: 'Against Heresies', publisher: 'in Ante-Nicene Fathers vol. 1, ed. A. Roberts & J. Donaldson', year: '1885' },
  origen: { kind: 'primary', author: 'Origen', title: 'Contra Celsum', publisher: 'trans. Henry Chadwick, Cambridge University Press', year: '1953' },
  augustineCity: { kind: 'primary', author: 'Augustine of Hippo', title: 'The City of God', publisher: 'trans. Henry Bettenson, London: Penguin', year: '1972' },
  jeromeDaniel: { kind: 'primary', author: 'Jerome', title: 'Commentary on Daniel', publisher: 'trans. Gleason L. Archer, Grand Rapids: Baker', year: '1958' },
  eusebiusVC: { kind: 'primary', author: 'Eusebius of Caesarea', title: 'Life of Constantine', publisher: 'trans. Averil Cameron & Stuart G. Hall, Oxford: Clarendon Press', year: '1999' },
  lactantius: { kind: 'primary', author: 'Lactantius', title: 'De Mortibus Persecutorum (On the Deaths of the Persecutors)', publisher: 'ed. & trans. J. L. Creed, Oxford: Clarendon Press', year: '1984' },
  panegyrici: { kind: 'primary', author: 'C. E. V. Nixon & Barbara Saylor Rodgers', title: 'In Praise of Later Roman Emperors: The Panegyrici Latini', publisher: 'Berkeley: University of California Press', year: '1994' },
  tanner: { kind: 'primary', author: 'Norman P. Tanner (ed.)', title: 'Decrees of the Ecumenical Councils, vol. 1', publisher: 'Washington, DC: Georgetown University Press', year: '1990' },
  valla: { kind: 'primary', author: 'Lorenzo Valla', title: 'On the Donation of Constantine', publisher: 'trans. G. W. Bowersock, Cambridge, MA: Harvard University Press', year: '2007' },
  ussher: { kind: 'primary', author: 'James Ussher', title: 'Annales Veteris Testamenti', publisher: 'London', year: '1650' },
  kierkegaard: { kind: 'primary', author: 'S\u00f8ren Kierkegaard', title: 'Fear and Trembling', publisher: 'trans. Alastair Hannay, London: Penguin', year: '1985 [1843]' },
  luther95: { kind: 'primary', author: 'Martin Luther', title: 'Ninety-five Theses (Disputation on the Power of Indulgences)', publisher: 'in Luther\u2019s Works vol. 31, Philadelphia: Fortress Press', year: '1957 [1517]' },

  // ── Modern scholarship ───────────────────────────────────────────
  friedman: { kind: 'scholarly', author: 'Richard Elliott Friedman', title: 'Who Wrote the Bible?', publisher: 'New York: Summit Books', year: '1987' },
  lambert1965: { kind: 'scholarly', author: 'W. G. Lambert', title: '\u201cA New Look at the Babylonian Background of Genesis\u201d', publisher: 'Journal of Theological Studies 16, pp. 287\u2013300', year: '1965' },
  planck: { kind: 'scholarly', author: 'Planck Collaboration', title: '\u201cPlanck 2018 results. VI. Cosmological parameters\u201d', publisher: 'Astronomy & Astrophysics 641, A6', year: '2020' },
  dalrymple: { kind: 'scholarly', author: 'G. Brent Dalrymple', title: 'The Age of the Earth', publisher: 'Stanford University Press', year: '1991' },
  brownAug: { kind: 'scholarly', author: 'Peter Brown', title: 'Augustine of Hippo: A Biography, new edn', publisher: 'Berkeley: University of California Press', year: '2000' },
  young: { kind: 'scholarly', author: 'Davis A. Young', title: 'The Biblical Flood: A Case Study of the Church\u2019s Response to Extrabiblical Evidence', publisher: 'Grand Rapids: Eerdmans', year: '1995' },
  ryanPitman: { kind: 'scholarly', author: 'William Ryan & Walter Pitman', title: 'Noah\u2019s Flood: The New Scientific Discoveries About the Event That Changed History', publisher: 'New York: Simon & Schuster', year: '1998' },
  georgeBabel: { kind: 'scholarly', author: 'Andrew George', title: '\u201cThe Tower of Babel: Archaeology, History and Cuneiform Texts\u201d', publisher: 'Archiv f\u00fcr Orientforschung 51, pp. 75\u201395', year: '2005/2006' },
  thompson: { kind: 'scholarly', author: 'Thomas L. Thompson', title: 'The Historicity of the Patriarchal Narratives', publisher: 'Berlin: de Gruyter', year: '1974' },
  vanSeters: { kind: 'scholarly', author: 'John Van Seters', title: 'Abraham in History and Tradition', publisher: 'New Haven: Yale University Press', year: '1975' },
  camels: { kind: 'scholarly', author: 'Lidar Sapir-Hen & Erez Ben-Yosef', title: '\u201cThe Introduction of Domestic Camels to the Southern Levant: Evidence from the Aravah Valley\u201d', publisher: 'Tel Aviv 40, pp. 277\u2013285', year: '2013' },
  levenson: { kind: 'scholarly', author: 'Jon D. Levenson', title: 'The Death and Resurrection of the Beloved Son', publisher: 'New Haven: Yale University Press', year: '1993' },
  spiegel: { kind: 'scholarly', author: 'Shalom Spiegel', title: 'The Last Trial: On the Legends and Lore of the Command to Abraham to Offer Isaac as a Sacrifice', publisher: 'New York: Schocken / JPS', year: '1967' },
  firestone: { kind: 'scholarly', author: 'Reuven Firestone', title: 'Journeys in Holy Lands: The Evolution of the Abraham\u2013Ishmael Legends in Islamic Exegesis', publisher: 'Albany: SUNY Press', year: '1990' },
  finkelstein: { kind: 'scholarly', author: 'Israel Finkelstein & Neil Asher Silberman', title: 'The Bible Unearthed', publisher: 'New York: Free Press', year: '2001' },
  hoffmeier: { kind: 'scholarly', author: 'James K. Hoffmeier', title: 'Israel in Egypt: The Evidence for the Authenticity of the Exodus Tradition', publisher: 'New York: Oxford University Press', year: '1997' },
  batto: { kind: 'scholarly', author: 'Bernard F. Batto', title: '\u201cThe Reed Sea: Requiescat in Pace\u201d', publisher: 'Journal of Biblical Literature 102, pp. 27\u201335', year: '1983' },
  drews: { kind: 'scholarly', author: 'Carl Drews & Weiqing Han', title: '\u201cDynamics of Wind Setdown at Suez and the Eastern Nile Delta\u201d', publisher: 'PLoS ONE 5(8): e12481', year: '2010', url: 'https://doi.org/10.1371/journal.pone.0012481' },
  kenyon: { kind: 'scholarly', author: 'Kathleen M. Kenyon', title: 'Digging Up Jericho', publisher: 'London: Ernest Benn', year: '1957' },
  wood: { kind: 'scholarly', author: 'Bryant G. Wood', title: '\u201cDid the Israelites Conquer Jericho? A New Look at the Archaeological Evidence\u201d', publisher: 'Biblical Archaeology Review 16:2', year: '1990' },
  bruins: { kind: 'scholarly', author: 'Hendrik J. Bruins & Johannes van der Plicht', title: '\u201cTell es-Sultan (Jericho): Radiocarbon Results of Short-Lived Cereal and Multiyear Charcoal Samples from the End of the Middle Bronze Age\u201d', publisher: 'Radiocarbon 37:2, pp. 213\u2013220', year: '1995' },
  telDan: { kind: 'scholarly', author: 'Avraham Biran & Joseph Naveh', title: '\u201cAn Aramaic Stele Fragment from Tel Dan\u201d', publisher: 'Israel Exploration Journal 43, pp. 81\u201398', year: '1993' },
  hays: { kind: 'scholarly', author: 'J. Daniel Hays', title: '\u201cReconsidering the Height of Goliath\u201d', publisher: 'Journal of the Evangelical Theological Society 48, pp. 701\u2013714', year: '2005' },
  davies: { kind: 'scholarly', author: 'Philip R. Davies', title: 'In Search of \u201cAncient Israel\u201d', publisher: 'Sheffield: JSOT Press', year: '1992' },
  collins: { kind: 'scholarly', author: 'John J. Collins', title: 'Daniel (Hermeneia)', publisher: 'Minneapolis: Fortress Press', year: '1993' },
  brownBirth: { kind: 'scholarly', author: 'Raymond E. Brown', title: 'The Birth of the Messiah, updated edn', publisher: 'New York: Doubleday', year: '1993' },
  talley: { kind: 'scholarly', author: 'Thomas J. Talley', title: 'The Origins of the Liturgical Year', publisher: 'New York: Pueblo', year: '1986' },
  ehrmanExist: { kind: 'scholarly', author: 'Bart D. Ehrman', title: 'Did Jesus Exist? The Historical Argument for Jesus of Nazareth', publisher: 'New York: HarperOne', year: '2012' },
  ehrmanDaVinci: { kind: 'scholarly', author: 'Bart D. Ehrman', title: 'Truth and Fiction in The Da Vinci Code', publisher: 'New York: Oxford University Press', year: '2004' },
  metzger: { kind: 'scholarly', author: 'Bruce M. Metzger', title: 'A Textual Commentary on the Greek New Testament, 2nd edn', publisher: 'Stuttgart: Deutsche Bibelgesellschaft', year: '1994' },
  wright: { kind: 'scholarly', author: 'N. T. Wright', title: 'The Resurrection of the Son of God', publisher: 'Minneapolis: Fortress Press', year: '2003' },
  ludemann: { kind: 'scholarly', author: 'Gerd L\u00fcdemann', title: 'The Resurrection of Jesus: History, Experience, Theology', publisher: 'Minneapolis: Fortress Press', year: '1994' },
  williamsArius: { kind: 'scholarly', author: 'Rowan Williams', title: 'Arius: Heresy and Tradition', publisher: 'London: Darton, Longman & Todd', year: '1987' },
  weiss: { kind: 'scholarly', author: 'Peter Weiss', title: '\u201cThe Vision of Constantine\u201d', publisher: 'Journal of Roman Archaeology 16, pp. 237\u2013259', year: '2003' },
  iserloh: { kind: 'scholarly', author: 'Erwin Iserloh', title: 'The Theses Were Not Posted: Luther Between Reform and Reformation', publisher: 'Boston: Beacon Press', year: '1968' },
  roper: { kind: 'scholarly', author: 'Lyndal Roper', title: 'Martin Luther: Renegade and Prophet', publisher: 'London: Bodley Head', year: '2016' },
};
