// Where every event on the board happened, for the globe.
//
// One line per place:  latitude longitude | name | ids of its events
// The mark after an id says how sure the place is:
//   (none)  known
//   ~       traditional, debated or approximate: the usual place, or one place standing for a wider event
//   ?       a story with no place on a map. It stands where it was told or written down.
// Events in one place share a line, so "This ground" can show what else happened there.

const TABLE = `
31.777 35.235 | Jerusalem | creation? isaac~ bathsheba solomon-judgment temple isaiah josiah jerusalem-falls return nehemiah maccabees herod-temple boy-temple palm-sunday last-supper gethsemane crucifixion resurrection pentecost stephen jerusalem-council ad70 jerusalem-614 umar-jerusalem dome-rock hakim jerusalem-1099 frederick-ii
31.02 47.43 | Between the Tigris and Euphrates | fall? cain-abel?
39.70 44.30 | The mountains of Ararat | flood~
32.542 44.421 | Babylon | babel~ maths~ hammurabi hittites kudurru~ babylon-gardens exile~ belshazzar daniel~ cyrus alexander-dies
36.863 39.031 | Harran | abraham~ carrhae~
31.245 34.841 | Beersheba | esau~
31.930 35.221 | Bethel | jacob~
32.413 35.240 | Dothan | joseph~
30.80 31.83 | Avaris and Pi-Ramesses, the Nile Delta | hyksos ahmose moses-birth~ passover~ kadesh-treaty~
28.539 33.975 | Mount Sinai | bush~ sinai~ golden-calf~ sinaiticus~
29.95 32.55 | The head of the Red Sea | red-sea~ necho~
31.871 35.444 | Jericho | jericho
32.687 35.390 | Mount Tabor | deborah~ transfiguration~
32.550 35.357 | The spring of Harod, Jezreel | gideon~ ain-jalut~
31.705 35.207 | Bethlehem | ruth nativity magi vulgate
31.504 34.464 | Gaza | samson
32.056 35.290 | Shiloh | samuel
32.456 35.405 | Mount Gilboa | saul
31.690 34.960 | The Valley of Elah | david
32.213 35.282 | Shechem | kingdom-divides
31.837 35.545 | The River Jordan | elijah~ baptism~
36.360 43.153 | Nineveh | jonah ashurbanipal nineveh
32.276 35.190 | Samaria | samaria-falls
32.127 45.233 | Nippur, by the Chebar canal | ezekiel~
32.189 48.258 | Susa | esther royal-road
31.200 29.909 | Alexandria | septuagint alexandria euclid library pharos cleopatra cleopatra-death hypatia
32.702 35.297 | Nazareth | annunciation
32.747 35.339 | Cana, in Galilee | cana~
32.875 35.553 | By the Sea of Galilee | sermon~ storm feeding~
31.771 35.262 | Bethany | lazarus
33.511 36.306 | Damascus | paul damascus-mosque damascus-1860
37.972 23.726 | Athens | athens solon thespis cleisthenes parthenon pericles athens-plague athens-falls socrates academy aristotle academy-closes
41.893 12.485 | Rome | peter-paul romulus sabines republic horatius plebs twelve-tables gauls appian-way gracchi sulla catiline ides augustus virgil caligula fire-rome four-emperors colosseum trajan pantheon antonine-plague~ citizenship sack-rome vandals charlemagne rome-846 otto sistine rome-1527 jesuits galileo vatican-ii
41.936 12.467 | The Milvian Bridge, Rome | constantine
37.309 26.548 | Patmos | revelation~
40.765 29.940 | Nicomedia | diocletian-persecution diocletian
40.429 29.721 | Nicaea | nicaea
40.640 22.944 | Thessalonica | thessalonica
36.883 7.750 | Hippo, in North Africa | augustine-hippo
54.348 -6.656 | Armagh | patrick~
40.983 29.027 | Chalcedon | chalcedon
41.490 13.814 | Monte Cassino | benedict
53.728 -6.877 | Kells | kells~
49.070 17.440 | Great Moravia | cyril-methodius~
50.450 30.523 | Kyiv | rus
41.010 28.977 | Constantinople, now Istanbul | constantinople hagia-sophia justinian-plague greek-fire schism fourth-crusade fall-constantinople mehmed coffee suleymaniye observatory tulip caliphate-end
45.779 3.087 | Clermont | crusade
43.071 12.617 | Assisi | francis
40.850 14.258 | Naples | aquinas~
51.754 -1.254 | Oxford | wycliffe
47.663 9.175 | Constance | hus
49.443 1.099 | Rouen | joan
49.999 8.273 | Mainz | gutenberg
51.866 12.646 | Wittenberg | luther
49.631 8.365 | Worms | concordat worms tyndale
46.204 6.148 | Geneva | calvin
46.067 11.121 | Trent | trent
51.507 -0.118 | London | kjv wesley~ carausius~ end-roman-britain~ cnut~ westminster-abbey montfort peasants-revolt chaucer caxton princes-tower tudors anne-boleyn jane-grey elizabeth shakespeare union-crowns gunpowder civil-war restoration great-plague great-fire bank-england union south-sea johnson wollstonecraft abolition victoria great-exhibition votes-women battle-britain~ nhs~ elizabeth-ii
50.367 -4.143 | Plymouth | mayflower drake
52.136 -0.467 | Bedford | bunyan
22.750 88.340 | Serampore, Bengal | carey~
34.053 -118.243 | Los Angeles | azusa
31.741 35.459 | Qumran, by the Dead Sea | dead-sea

40.21 16.67 | Heraclea, southern Italy | pyrrhus~
45.10 6.90 | The Alps | hannibal~
41.306 16.132 | Cannae | cannae
36.10 9.00 | Zama, inland from Carthage | zama~
36.853 10.323 | Carthage | carthage-destroyed kahina
41.086 14.250 | Capua | spartacus
47.537 4.500 | Alesia | alesia
44.093 12.396 | The Rubicon | rubicon~
38.950 20.740 | Actium | actium
52.408 8.129 | The Teutoburg Forest | teutoburg~
40.751 14.487 | Pompeii | pompeii
48.113 16.860 | Carnuntum, on the Danube | marcus-aurelius~
34.551 38.268 | Palmyra | zenobia
34.198 43.874 | Samarra, on the Tigris | julian~ mutawakkil
41.677 26.556 | Adrianople | adrianople devshirme~
45.464 9.190 | Milan | empire-divided
45.156 10.791 | Mantua, by the Mincio | attila~
44.416 12.202 | Ravenna | fall-west theodoric
49.160 5.385 | Verdun | verdun
41.370 22.930 | Kleidion, in the Struma valley | basil~
39.147 42.539 | Manzikert | manzikert
44.576 10.456 | Canossa | canossa
45.595 8.915 | Legnano | legnano
36.39 33.83 | The River Saleph, Cilicia | barbarossa~
50.111 8.682 | Frankfurt | rudolf-habsburg
49.454 11.077 | Nuremberg | golden-bull durer
51.356 11.101 | Frankenhausen | peasants-war~
51.433 13.217 | Mühlberg | charles-v
48.371 10.898 | Augsburg | augsburg
50.090 14.400 | Prague | rudolf-prague defenestration
50.078 14.320 | White Mountain, by Prague | white-mountain
52.131 11.640 | Magdeburg | magdeburg
51.257 12.142 | Lützen | lutzen
51.962 7.626 | Münster, Westphalia | westphalia
48.208 16.373 | Vienna | vienna maria-theresa mozart hre-end
51.340 12.375 | Leipzig | bach
49.128 16.763 | Austerlitz | austerlitz

54.5 2.5 | Doggerland, now the North Sea | island~
51.31 0.47 | Kent | farmers-britain~
51.429 -1.854 | Avebury | avebury
51.179 -1.826 | Stonehenge | stonehenge amesbury-archer
51.578 -1.567 | Uffington | uffington
52.560 -0.160 | Must Farm, the Fens | must-farm
50.066 -5.715 | Belerion, now Land’s End | pytheas~
51.220 1.403 | Deal, Kent | caesar~
51.294 1.332 | Richborough, Kent | britannia~ saxons~
51.890 0.902 | Colchester | boudica
51.381 -2.359 | Bath | bath edgar
55.013 -2.331 | Hadrian’s Wall | hadrian
51.53 -1.72 | Badon, its site unknown | arthur~
51.280 1.083 | Canterbury | augustine becket
52.089 1.338 | Sutton Hoo | sutton-hoo
54.489 -0.607 | Whitby | whitby
54.980 -1.472 | Jarrow | bede
52.350 -3.100 | Offa’s Dyke | offa
55.681 -1.801 | Lindisfarne | lindisfarne
52.414 0.750 | East Anglia | great-army~
51.275 -2.105 | Edington, Wiltshire | alfred
52.922 -1.476 | Derby | aethelflaed
54.650 -2.740 | Eamont Bridge | athelstan~
51.715 0.701 | Maldon | maldon
50.914 0.488 | Battle, by Hastings | hastings
51.061 -1.313 | Winchester | domesday
49.690 -1.260 | Barfleur, Normandy | white-ship
53.234 -0.536 | Lincoln | anarchy
51.444 -0.565 | Runnymede | magna-carta
53.139 -4.277 | Caernarfon | edward-wales
56.093 -3.937 | Bannockburn | bannockburn
50.257 1.888 | Crécy | crecy
50.611 -2.455 | Melcombe Regis, Dorset | black-death
50.464 2.142 | Agincourt | agincourt
51.753 -0.337 | St Albans | wars-roses
52.591 -1.410 | Bosworth | bosworth
51.449 -2.597 | Bristol | cabot
50.858 1.870 | Near Calais | cloth-gold
51.147 -2.715 | Glastonbury | dissolution~
50.750 -1.105 | The Solent | mary-rose
52.524 -0.436 | Fotheringhay | mary-scots
51.000 1.900 | The Channel, off Gravelines | armada~
52.205 0.117 | Cambridge | newton
50.395 -3.513 | Brixham, Devon | glorious-revolution
48.635 10.605 | Blenheim, Bavaria | blenheim
57.477 -4.092 | Culloden | culloden
-34.005 151.215 | Botany Bay, Australia | cook
52.627 -2.485 | Ironbridge | ironbridge
37.232 -76.505 | Yorktown, Virginia | america-lost
36.180 -6.030 | Cape Trafalgar | trafalgar
50.680 4.412 | Waterloo | waterloo
53.478 -2.245 | Manchester | peterloo
53.405 -2.980 | Liverpool | railway
41.010 29.025 | Scutari, across from Istanbul | nightingale
51.331 0.053 | Down House, Kent | darwin
50.010 2.690 | The Somme | somme
49.350 -0.700 | Normandy | d-day

25.097 32.779 | Hierakonpolis | narmer
29.871 31.216 | Saqqara | step-pyramid pyramid-texts
29.977 31.132 | Giza | pyramids sphinx
25.725 32.610 | Thebes, now Luxor | mentuhotep hatshepsut amenhotep-iii tutankhamun book-dead~ merneptah tomb-robbers thebes-sacked tut-found
29.570 31.230 | The royal court at Itjtawy | sinuhe~
32.585 35.184 | Megiddo | megiddo shoshenq~
27.646 30.900 | Amarna | akhenaten nefertiti
34.558 36.520 | Kadesh | ramesses
31.45 31.80 | The mouths of the Nile | sea-peoples~
29.849 31.255 | Memphis | piye herodotus-egypt~
31.040 32.540 | Pelusium | cambyses
31.402 30.416 | Rosetta | rosetta
29.309 30.842 | The Fayum | fayum
24.025 32.884 | Philae | last-hieroglyph
30.044 31.240 | Cairo | arab-egypt cairo haytham shajar musa ottoman-egypt napoleon-egypt
32.800 35.440 | The Horns of Hattin | saladin~
48.857 2.352 | Paris | champollion
30.590 32.270 | The Suez Canal | suez

30.816 45.996 | Eridu | eridu
31.324 45.637 | Uruk | uruk gilgamesh
30.963 46.103 | Ur | ur-tombs enheduanna ur-nammu ur-falls
31.561 46.178 | Girsu, in Lagash | vultures gudea
33.10 44.10 | Akkad, its site unknown | sargon~ naram-sin~
34.549 40.890 | Mari | mari
36.099 43.328 | Nimrud | ashurnasirpal black-obelisk
31.565 34.847 | Lachish | lachish
36.830 38.015 | Carchemish | carchemish
34.390 47.436 | Behistun | behistun
29.935 52.891 | Persepolis | persepolis xerxes
36.850 36.170 | Issus | darius-family issus
33.0 71.5 | The Indus frontier | seleucus~
33.094 44.550 | Seleucia and Ctesiphon, on the Tigris | parthians mani~ khosrow
28.850 52.533 | Gor, now Firuzabad | sasanians~
37.160 38.790 | Edessa | valerian
31.60 44.50 | Al-Qadisiyyah | qadisiyyah~
33.338 44.394 | Baghdad | baghdad harun house-wisdom razi hallaj mongols-baghdad
36.486 59.518 | Tus | shahnameh
34.798 48.515 | Hamadan | avicenna~
32.657 51.677 | Isfahan | khayyam timur isfahan
29.592 52.583 | Shiraz | hafez
38.080 46.292 | Tabriz | safavids
28.650 77.230 | Delhi | ghurids delhi-1398 aurangzeb nader delhi-1857
35.689 51.389 | Tehran | iran-constitution iran-1979

35.298 25.163 | Knossos | knossos linear-b
36.404 25.396 | Thera, now Santorini | thera
37.731 22.756 | Mycenae | mycenae
39.957 26.239 | Troy | troy~
37.027 21.695 | Pylos | bronze-collapse~
37.638 21.630 | Olympia | olympics last-olympics
38.368 26.136 | Chios | homer~ chios
39.105 26.555 | Mytilene, Lesbos | sappho
37.530 27.278 | Miletus | thales
39.080 17.127 | Croton, southern Italy | pythagoras
38.118 23.978 | Marathon | marathon
38.796 22.536 | Thermopylae | thermopylae
37.955 23.560 | Salamis | salamis
38.220 23.273 | Plataea | plataea
37.035 27.424 | Halicarnassus | herodotus~
37.060 15.293 | Syracuse | syracuse archimedes
36.893 27.288 | Kos | hippocrates
38.264 23.174 | Leuctra | leuctra
38.494 22.848 | Chaeronea | chaeronea
37.906 22.878 | Corinth | diogenes corinth
36.451 28.228 | Rhodes | colossus
37.690 26.942 | Samos | aristarchus~
40.502 25.530 | Samothrace | nike
35.880 23.310 | Antikythera | antikythera

34.76 112.0 | The Yellow River | pangu? nuwa-fuxi? nuwa-sky?
33.610 113.668 | Jiahu | jiahu
34.273 109.050 | Banpo, near Xi’an | yangshao
30.395 119.990 | Liangzhu | liangzhu
34.396 113.740 | Xinzheng | yellow-emperor~
35.660 110.600 | Longmen gorge, the Yellow River | yu~
34.693 112.690 | Erlitou | erlitou
36.126 114.310 | Yinxu, now Anyang | shang fu-hao
30.993 104.200 | Sanxingdui | sanxingdui
35.35 113.90 | Muye | zhou~
34.220 108.720 | Haojing, the Zhou capital | songs~ zhou-east
35.596 116.991 | Qufu | confucius
34.640 110.920 | The Hangu Pass | laozi~
31.300 120.610 | Suzhou | sunzi~ kangxi~
34.390 108.850 | Xianyang | shang-yang~ qin
35.798 112.920 | Changping | changping
28.860 113.080 | The Miluo River | qu-yuan
31.003 103.610 | Dujiangyan | dujiangyan
34.385 109.273 | Mount Li, near Xi’an | terracotta
34.266 108.940 | Chang’an, now Xi’an | han silk-road sima-qian wang-mang tang xuanzang an-lushan~
28.212 113.020 | Mawangdui, Changsha | mawangdui
34.660 112.480 | Luoyang | buddhism-china paper wu-zetian li-bai
37.20 115.03 | Julu, north China | yellow-turbans~
29.870 113.620 | Red Cliffs, on the Yangtze | red-cliffs~
29.950 120.500 | The Orchid Pavilion, Shaoxing | lanting~
32.600 116.780 | The Fei River | fei-river~
32.394 119.430 | Yangzhou | grand-canal~
40.037 94.804 | Dunhuang | diamond-sutra
34.797 114.350 | Kaifeng | song gunpowder-china qingming jingkang
32.190 119.450 | Zhenjiang | shen-kuo
30.250 120.150 | Hangzhou | yue-fei
27.650 117.980 | The Wuyi mountains | zhu-xi~
39.916 116.390 | Beijing | genghis kublai marco-polo forbidden-city ricci qing red-chamber boxers last-emperor may-fourth prc
32.045 118.780 | Nanjing | ming zheng-he taiping nanjing
38.310 109.720 | Yulin, on the Ming wall | great-wall~
22.997 120.200 | Tainan, Taiwan | koxinga
40.987 117.938 | Chengde | macartney
23.000 113.450 | The Pearl River | opium-war
40.008 116.298 | The Old Summer Palace, Beijing | summer-palace

21.423 39.826 | Mecca | elephant hira mecca-taken kaaba-burns qarmatians
24.468 39.611 | Medina | hijra qurayza ridda quran-codex
23.780 38.790 | Badr | badr
25.700 39.290 | Khaybar | khaybar
32.810 35.950 | The River Yarmuk | yarmuk
35.950 39.000 | Siffin, on the Euphrates | siffin~
32.616 44.032 | Karbala | karbala karbala-1802
36.140 -5.350 | Gibraltar | tariq
24.752 67.522 | Debal, by the Indus delta | sindh~
46.680 0.550 | Between Tours and Poitiers | tours~
32.105 34.930 | Abu Futrus, near Jaffa | abbasid~
42.52 71.50 | The River Talas | talas~
37.879 -4.779 | Córdoba | cordoba-mosque cordoba-martyrs abd-rahman averroes
30.400 47.720 | Basra | rabia zanj
39.020 31.290 | Amorium | amorium
34.065 -4.973 | Fez | qarawiyyin
39.775 64.420 | Bukhara | bukhari~
54.980 49.050 | Bolghar, on the Volga | ibn-fadlan~
20.888 70.401 | Somnath | somnath
32.720 73.230 | Nandana, in the Punjab | biruni~
37.176 -3.590 | Granada | granada-1066 alhambra granada-1492
34.300 48.000 | Sahna, on the Baghdad road | nizam~
31.626 -7.989 | Marrakesh | almohads
38.111 13.353 | Palermo | idrisi
37.910 40.240 | Diyarbakir | jazari
37.660 62.190 | Merv | khwarazm
36.204 36.160 | Antioch | antioch-1268
37.871 32.505 | Konya | rumi
32.923 35.070 | Acre | acre
40.018 30.180 | Söğüt | osman~
35.780 -5.810 | Tangier | ibn-battuta
35.200 1.200 | Qal‘at ibn Salama, Algeria | ibn-khaldun
42.690 21.120 | Kosovo Polje | kosovo
2.190 102.250 | Malacca | malacca
16.773 -3.007 | Timbuktu | timbuktu
39.090 44.330 | Chaldiran | chaldiran
45.940 18.650 | Mohács | mohacs
29.390 76.970 | Panipat | panipat
24.888 74.645 | Chittor | chittor
35.120 33.940 | Famagusta | famagusta
27.095 77.661 | Fatehpur Sikri | akbar
36.785 3.060 | Algiers | barbary algeria
27.175 78.042 | Agra | taj
13.060 5.240 | Sokoto | sokoto
-6.160 39.190 | Zanzibar | zanzibar
15.600 32.530 | Khartoum | mahdi
38.70 39.25 | Eastern Anatolia | armenian~
31.60 74.60 | The Punjab | partition~
36.340 43.130 | Mosul | isis
`;

export const PLACES = [];
/** event id -> { place, sure: 'known' | 'about' | 'story' } */
export const WHERE = {};

for (const line of TABLE.split('\n')) {
  if (!line.trim()) continue;
  const [at, name, ids] = line.split('|').map((s) => s.trim());
  const [lat, lng] = at.split(' ').map(Number);
  const place = { lat, lng, name, events: [] };
  PLACES.push(place);
  for (const raw of ids.split(' ')) {
    const mark = raw.at(-1);
    const id = mark === '~' || mark === '?' ? raw.slice(0, -1) : raw;
    if (WHERE[id]) throw new Error(`${id} has two places`);
    WHERE[id] = { place, sure: mark === '~' ? 'about' : mark === '?' ? 'story' : 'known' };
    place.events.push(id);
  }
}

export const SURE_NOTE = {
  known: '',
  about: 'The place is traditional, debated or approximate.',
  story: 'A story with no place on a map. It is shown where it was told or set.',
};
