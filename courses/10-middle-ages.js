COURSES.push({
  id: "middle-ages", n: 10,
  title: "Middle Ages", subtitle: "500–1500",
  span: "500 – 1500 AD",
  disciplines: "History • Religion • Literature • Art • Science",
  question: "What did faith, honor and love mean, and how did knowledge survive and grow across a divided world?",
  overview: "After Rome's western half falls, the world does not go dark: Byzantium endures, Islam spreads from Spain to Central Asia and Baghdad becomes a capital of learning, Song China invents printing and the compass, Mali and Great Zimbabwe flourish, and the Maya, Aztecs and Inca build great cities. In Europe, feudalism, monasteries, cathedrals, universities, the Crusades and the Black Death reshape society. Japan produces the world's first great novel and the samurai rise.",
  objectives: [
    "Describe the major divisions of the Middle Ages (Early 500–1000, High 1000–1300, Late 1300–1500) and their defining events.",
    "Explain the rise and spread of Islam and the achievements of the Islamic Golden Age in mathematics, medicine, optics and philosophy.",
    "Describe the Byzantine Empire's role in preserving Roman law and Greek learning until the fall of Constantinople in 1453.",
    "Explain how feudalism, manorialism and the Church structured medieval European society.",
    "Analyze the causes and consequences of the Crusades from Christian, Muslim and Jewish perspectives.",
    "Explain the causes, spread and social effects of the Black Death (1347–1351).",
    "Describe the civilizations of medieval Africa (Ghana, Mali, Great Zimbabwe, Aksum), the Americas (Maya, Aztec, Inca) and East Asia (Tang/Song China, Heian Japan).",
    "Interpret major medieval literary works (Beowulf, Dante, Chaucer, The Tale of Genji, One Thousand and One Nights) as windows into their societies.",
    "Compare medieval answers to the problem of evil, sin and virtue across Christian, Islamic and Buddhist thought.",
    "Identify influential medieval thinkers, rulers and artists and explain their contributions."
  ],
  weeks: [
    {
      n: "1", title: "After Rome: Byzantium & the Early Middle Ages",
      focus: "Fall of the West → Byzantine survival → Charlemagne",
      lessons: [
        L("Byzantium: the Roman Empire that didn't fall", "History", ["pj","ab"], "Constantinople, Justinian and Theodora, the Code of Justinian, and the Hagia Sophia (537)."),
        L("Monasteries and the preservation of books", "History / Religion", ["kn","tc"], "Benedict's Rule, scriptoria, and Irish monks copying classical texts. The Book of Kells (c. 800)."),
        L("Charlemagne and the Carolingian Renaissance", "History / Politics", ["pj","kn"], "Crowned emperor on Christmas Day 800; schools, Carolingian minuscule handwriting, and the idea of a Christian Europe."),
        L("Vikings: raiders, traders, explorers", "History", ["wp","ec","gm"], "Lindisfarne (793), Norse sagas, and Leif Erikson reaching North America around 1000."),
        L("The Norse gods: Odin, Thor, Loki, Freyja & Frigg", "Religion / Mythology", ["gm","wp","ff"], "One-eyed Odin who trades an eye for wisdom, Thor and his hammer, the trickster Loki, Freyja who claims half the battle-dead, and Frigg who knows every fate but tells none."),
        L("Yggdrasil, Ragnarök & the Eddas", "Literature / Religion", ["gm","mm","ff"], "The world-tree, the nine worlds, and the doom of the gods. Our main sources, the Poetic and Prose Edda, were written down in 13th-century Christian Iceland, two centuries after conversion.")
      ],
      watch: [
        R("Byzantine Empire: Justinian and Theodora", "Crash Course World History"),
        R("Charlemagne", "Extra History"),
        R("The Dark Ages... How Dark Were They, Really?", "Crash Course World History"),
        R("The Vikings", "Kings and Generals")
      ],
      listen: [
        R("The History of Byzantium", "Robin Pierson (podcast)"),
        R("Charlemagne", "In Our Time (BBC Radio 4)"),
        R("The Rest Is History – The Vikings", "The Rest Is History")
      ],
      read: [
        R("Byzantine Empire", "World History Encyclopedia", "https://www.worldhistory.org/Byzantine_Empire/"),
        R("Charlemagne", "World History Encyclopedia", "https://www.worldhistory.org/Charlemagne/"),
        R("The Book of Kells", "Trinity College Dublin Library", "https://www.tcd.ie/visitors/book-of-kells/"),
        R("Norse Mythology", "World History Encyclopedia", "https://www.worldhistory.org/Norse_Mythology/")
      ],
      homework: [
        "Make a map of Europe and the Mediterranean in 800 AD: Byzantium, the Carolingian Empire, the Abbasid Caliphate, al-Andalus.",
        "Write one paragraph: why is 'Dark Ages' a misleading name?",
        "Read book of choice",
        "Read the Völuspá (The Seeress's Prophecy) from the Poetic Edda and list the events of Ragnarök in order."
      ]
    },
    {
      n: "2", title: "The Rise of Islam & the Islamic Golden Age",
      focus: "Muhammad → the caliphates → the House of Wisdom",
      lessons: [
        L("Muhammad, the Quran and the Five Pillars", "Religion", ["ge","pj","mm","gm"], "Revelation from 610, the Hijra to Medina (622), and the core practices of Islam."),
        L("The caliphates: Umayyad and Abbasid", "History", ["pj","ec"], "From Damascus to Baghdad (founded 762); Sunni and Shia division; al-Andalus in Spain."),
        L("The House of Wisdom", "History of Science / Math", ["kn","tc"], "Al-Khwarizmi (algebra, 'algorithm'), Ibn al-Haytham (optics and experiment), Ibn Sina's Canon of Medicine."),
        L("Falsafa: philosophy between faith and reason", "Philosophy", ["kn","ge"], "Al-Farabi, Ibn Sina, al-Ghazali's critique, and Ibn Rushd (Averroes), who brought Aristotle back to Europe."),
        L("Sufism and the poetry of divine love", "Religion / Poetry", ["lv","mc","gm"], "Rabia of Basra, Rumi and Hafez: love as the path to God.")
      ],
      watch: [
        R("Islam, the Quran, and the Five Pillars", "Crash Course World History"),
        R("The Golden Age of Islam", "Khan Academy / Smarthistory"),
        R("The House of Wisdom", "TED-Ed"),
        R("Al-Andalus: Islamic Spain", "Kings and Generals")
      ],
      listen: [
        R("The Islamic Golden Age", "In Our Time (BBC Radio 4)"),
        R("Philosophy in the Islamic World", "History of Philosophy Without Any Gaps (Peter Adamson)"),
        R("Avicenna", "In Our Time (BBC Radio 4)")
      ],
      read: [
        R("Islamic Golden Age", "World History Encyclopedia", "https://www.worldhistory.org/Abbasid_Dynasty/"),
        R("Ibn al-Haytham", "MacTutor History of Mathematics (St Andrews)", "https://mathshistory.st-andrews.ac.uk/Biographies/Al-Haytham/"),
        R("The Art of the Abbasid Period", "The Met Heilbrunn Timeline of Art History", "https://www.metmuseum.org/essays/the-art-of-the-abbasid-period-750-1258")
      ],
      homework: [
        "Solve a quadratic equation by 'completing the square' as a geometric picture, like Al-Khwarizmi.",
        "Read five poems by Rumi and write one of your own about longing.",
        "Read book of choice"
      ]
    },
    {
      n: "3", title: "The Wider World: Africa, Asia & the Americas",
      focus: "Mali → Song China → Heian Japan → Maya, Aztec & Inca",
      lessons: [
        L("Empires of West Africa", "History / Economics", ["ec","pj","kn"], "Ghana, Mali and Mansa Musa's pilgrimage (1324), Timbuktu's manuscripts, the trans-Saharan gold and salt trade."),
        L("East and Southern Africa", "History / Architecture", ["ec","ab"], "Aksum's stelae, the rock churches of Lalibela, Swahili coast cities and Great Zimbabwe."),
        L("Tang and Song China", "History / Technology", ["tc","ec","ab"], "Woodblock and movable-type printing, paper money, the compass, gunpowder; landscape painting and Tang poetry (Li Bai, Du Fu)."),
        L("Heian Japan and the samurai", "History / Literature", ["lv","ab","wp"], "Court culture, Murasaki Shikibu and Sei Shonagon, then the rise of the samurai and the Kamakura shogunate (1185)."),
        L("The Maya, Aztec and Inca", "History / Math", ["kn","pj","ab","gm"], "Maya zero and calendars, Tenochtitlan's causeways and markets, Inca roads and quipu record-keeping."),
        L("Shinto: Amaterasu, Izanagi & Izanami, Susanoo", "Religion / Mythology", ["gm","nb","pj"], "The kami of Japan: a creator couple stirring the sea with a jeweled spear, the sun goddess hiding in a cave, her storm-god brother, and the Kojiki (712) that tied the imperial family to Amaterasu."),
        L("The Yoruba orishas", "Religion / Mythology", ["gm","ab","lv"], "Olodumare, Obatala, Ogun, Shango, Oshun and Eshu; the sacred city of Ife and its bronze heads; and how the orishas survived the Atlantic slave trade in Santería and Candomblé."),
        L("Maya gods: the Popol Vuh & the Hero Twins", "Religion / Literature", ["gm","mm","ab"], "Itzamna, the making of humans from maize, and the twins Hunahpu and Xbalanque who outwit the lords of the underworld at the ballgame."),
        L("Aztec gods & the Templo Mayor", "Religion / Archaeology", ["gm","ge","kn"], "Quetzalcoatl, Tezcatlipoca, Huitzilopochtli and Tlaloc; the twin-shrined Great Temple of Tenochtitlan; and what archaeology now shows about human sacrifice, beyond both Spanish exaggeration and modern denial.")
      ],
      watch: [
        R("Mansa Musa and Islam in Africa", "Crash Course World History"),
        R("The Song Dynasty in China", "Crash Course World History"),
        R("The Rise of the Samurai", "Kings and Generals / History Matters"),
        R("The Inca Empire", "Extra History"),
        R("The Aztecs", "Crash Course World History")
      ],
      listen: [
        R("The Mali Empire", "In Our Time (BBC Radio 4)"),
        R("The Tale of Genji", "In Our Time (BBC Radio 4)"),
        R("The Maya", "The Rest Is History")
      ],
      read: [
        R("Mali Empire", "World History Encyclopedia", "https://www.worldhistory.org/Mali_Empire/"),
        R("Great Zimbabwe", "UNESCO World Heritage Centre", "https://whc.unesco.org/en/list/364/"),
        R("Tenochtitlan", "World History Encyclopedia", "https://www.worldhistory.org/Tenochtitlan/"),
        R("Song Dynasty Painting", "The Met Heilbrunn Timeline of Art History", "https://www.metmuseum.org/essays/northern-song-dynasty-960-1127"),
        R("Shinto", "World History Encyclopedia", "https://www.worldhistory.org/Shinto/"),
        R("Orisha", "Encyclopaedia Britannica", "https://www.britannica.com/topic/orisha"),
        R("Popol Vuh", "World History Encyclopedia", "https://www.worldhistory.org/Popol_Vuh/"),
        R("Templo Mayor: The Aztecs' Greatest Temple", "World History Encyclopedia", "https://www.worldhistory.org/Templo_Mayor/")
      ],
      homework: [
        "Create a world map titled 'The World in 1300' showing at least eight civilizations.",
        "Write a letter from a traveler visiting Timbuktu, Kaifeng or Tenochtitlan.",
        "Read book of choice",
        "Compare three creation stories (the Kojiki, the Yoruba story of Obatala at Ife, and the Popol Vuh): who makes the world, out of what, and why are humans made?"
      ]
    },
    {
      n: "4", title: "Feudal Europe: Lords, Knights & the Church",
      focus: "Feudalism → chivalry → Magna Carta",
      lessons: [
        L("Feudalism and manorialism", "History / Economics", ["pj","ec"], "Lords, vassals, knights and serfs: an economy of land and loyalty."),
        L("Popes vs kings", "Politics / Religion", ["pj"], "The Investiture Controversy, excommunication, and the struggle over who holds ultimate authority."),
        L("Magna Carta (1215)", "Law", ["pj"], "Barons force King John to accept limits; the seed of 'no one is above the law'."),
        L("Chivalry and courtly love", "Literature / Culture", ["lv","ge"], "Troubadours, Arthurian romance, and the ideal (and reality) of the knight."),
        L("Women of the Middle Ages", "History", ["pj","kn","mc"], "Hildegard of Bingen, Eleanor of Aquitaine, Christine de Pizan, and the lives of peasant women.")
      ],
      watch: [
        R("Feudalism Explained", "Crash Course European History / History Matters"),
        R("Magna Carta", "TED-Ed"),
        R("The Medieval Knight", "Modern History TV")
      ],
      listen: [
        R("Magna Carta", "In Our Time (BBC Radio 4)"),
        R("Hildegard of Bingen", "In Our Time (BBC Radio 4)"),
        R("Chivalry", "In Our Time (BBC Radio 4)")
      ],
      read: [
        R("Feudalism", "World History Encyclopedia", "https://www.worldhistory.org/Feudalism/"),
        R("Magna Carta translation", "The Avalon Project (Yale Law School)", "https://avalon.law.yale.edu/medieval/magna.asp"),
        R("Hildegard of Bingen", "World History Encyclopedia", "https://www.worldhistory.org/Hildegard_of_Bingen/")
      ],
      homework: [
        "Draw the feudal pyramid, then write a day in the life of someone at each level.",
        "Listen to a piece by Hildegard of Bingen (e.g. 'O virtus Sapientiae') and describe it.",
        "Read book of choice"
      ]
    },
    {
      n: "5", title: "The Crusades & Holy War",
      focus: "1096–1291: faith, violence and contact between worlds",
      lessons: [
        L("Why the Crusades began", "History", ["wp","ge","pj"], "Urban II's call at Clermont (1095), the capture of Jerusalem (1099), Saladin's recapture (1187)."),
        L("The Crusades from the other side", "History", ["wp","pj"], "Muslim, Byzantine and Jewish experiences, including the Rhineland massacres and the sack of Constantinople (1204)."),
        L("Can war be holy? Just war theory", "Philosophy / Ethics", ["ge","wp"], "Augustine and Aquinas on just war; jihad in Islamic law; what the debate means today."),
        L("Exchange through conflict", "History / Science", ["kn","ec","tc"], "Italian trading cities, translation centers in Toledo and Sicily, and new goods and ideas flowing west.")
      ],
      watch: [
        R("The Crusades: Pilgrimage or Holy War?", "Crash Course World History"),
        R("The Crusades (series)", "Extra History"),
        R("Saladin", "Kings and Generals")
      ],
      listen: [
        R("The Crusades", "The Rest Is History"),
        R("Saladin", "In Our Time (BBC Radio 4)"),
        R("The Fourth Crusade", "In Our Time (BBC Radio 4)")
      ],
      read: [
        R("The Crusades", "World History Encyclopedia", "https://www.worldhistory.org/Crusades/"),
        R("Amin Maalouf, The Crusades Through Arab Eyes (introduction)", "Penguin Random House (book page)", "https://www.penguinrandomhouse.com/books/104871/the-crusades-through-arab-eyes-by-amin-maalouf/"),
        R("Thomas Aquinas on just war", "Stanford Encyclopedia of Philosophy (War)", "https://plato.stanford.edu/entries/war/")
      ],
      homework: [
        "Write two diary entries about the siege of Jerusalem in 1099: one by a crusader, one by a resident of the city.",
        "List Aquinas's three conditions for a just war. Apply them to one crusade.",
        "Read book of choice"
      ]
    },
    {
      n: "6", title: "Cathedrals, Universities & Scholasticism",
      focus: "Gothic light → Aquinas → the first universities",
      lessons: [
        L("Gothic cathedrals", "Art / Architecture", ["ab","tc"], "Pointed arches, flying buttresses and stained glass: Chartres, Notre-Dame de Paris. Light as theology."),
        L("The first universities", "History / Education", ["kn"], "Bologna (1088), Paris, Oxford: the trivium, quadrivium and disputation."),
        L("Thomas Aquinas: faith and reason", "Philosophy", ["kn","ge","ff"], "The Summa Theologica, the Five Ways, natural law, and evil as the absence of good."),
        L("Medieval music", "Music", ["ab"], "Gregorian chant, Hildegard, the Notre-Dame school and the birth of written polyphony."),
        L("Medieval science", "History of Science", ["kn","nb"], "Roger Bacon, Robert Grosseteste, mechanical clocks, and Ockham's razor.")
      ],
      watch: [
        R("Gothic Architecture: An Introduction", "Smarthistory / Khan Academy"),
        R("Thomas Aquinas", "The School of Life / Philosophize This! (video)"),
        R("How Medieval Universities Worked", "Medieval history channels (e.g. Kings and Generals / History Matters)")
      ],
      listen: [
        R("Thomas Aquinas", "Philosophize This!"),
        R("The Medieval University", "In Our Time (BBC Radio 4)"),
        R("Ockham's Razor", "In Our Time (BBC Radio 4)")
      ],
      read: [
        R("Gothic Architecture", "The Met Heilbrunn Timeline of Art History", "https://www.metmuseum.org/essays/gothic-art"),
        R("Thomas Aquinas", "Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/aquinas/"),
        R("Smarthistory: Medieval Europe", "Smarthistory", "https://smarthistory.org/introduction-to-the-middle-ages/")
      ],
      homework: [
        "Sketch the cross-section of a Gothic cathedral and label the flying buttress, nave, vault and rose window.",
        "Summarize Aquinas's 'First Way' argument in your own words, then write one objection.",
        "Read book of choice"
      ]
    },
    {
      n: "7", title: "The Black Death & the Late Middle Ages",
      focus: "1347–1351 → the Hundred Years' War → the fall of Constantinople",
      lessons: [
        L("The Black Death", "History / Medicine", ["mm","kn","ec"], "Yersinia pestis travels the Silk Road; perhaps a third to a half of Europe dies. Theories at the time vs germ theory."),
        L("Plague and morality", "Ethics", ["ge","mm"], "Flagellants, the scapegoating and massacre of Jewish communities, and heroic caregivers. How crises reveal people."),
        L("Death in art: the Danse Macabre", "Art", ["ab","mm"], "Skeletons dancing with kings and peasants alike: memento mori."),
        L("Labor, revolt and the end of serfdom", "Economics", ["ec","pj"], "Labor shortages raise wages; the Peasants' Revolt of 1381."),
        L("Joan of Arc and the Hundred Years' War", "History", ["wp","ff","pj"], "A peasant girl leads armies, is burned at 19, and becomes a saint."),
        L("Vlad the Impaler: the real Dracula", "History", ["pj","wp","ge"], "Prince of Wallachia in 1448, 1456–1462 and 1476: a hostage at the Ottoman court who fought Mehmed II, the conqueror of Constantinople, and ruled through terror and impalement."),
        L("Three Draculas: propaganda, hero and vampire", "Historiography / Literature", ["ge","pj","ab"], "German pamphlets made him a monster, Romanian memory made him a defender of the nation, and Bram Stoker's 1897 novel borrowed his name for a vampire. Why the death tolls are guesses.")
      ],
      watch: [
        R("The Black Death", "Crash Course World History / Kurzgesagt"),
        R("The Hundred Years' War", "Kings and Generals"),
        R("The Fall of Constantinople 1453", "Kings and Generals")
      ],
      listen: [
        R("The Black Death", "In Our Time (BBC Radio 4)"),
        R("Joan of Arc", "The Rest Is History"),
        R("The Peasants' Revolt", "In Our Time (BBC Radio 4)")
      ],
      read: [
        R("Black Death", "World History Encyclopedia", "https://www.worldhistory.org/Black_Death/"),
        R("Boccaccio's description of the plague in Florence (Decameron, introduction)", "Fordham Internet History Sourcebooks", "https://sourcebooks.fordham.edu/source/boccacio2.asp"),
        R("Fall of Constantinople", "World History Encyclopedia", "https://www.worldhistory.org/article/1180/1453-the-fall-of-constantinople/"),
        R("Vlad the Impaler", "Encyclopaedia Britannica", "https://www.britannica.com/biography/Vlad-the-Impaler")
      ],
      homework: [
        "Compare the Black Death and COVID-19 in a two-column chart: spread, responses, scapegoats, aftermath.",
        "Design your own Danse Macabre panel with modern figures.",
        "Read book of choice",
        "Write two short portraits of Vlad III: one as a 1480s German pamphleteer would describe him, one as a Romanian schoolbook might. Then list which facts both would accept."
      ]
    },
    {
      n: "8", title: "The Medieval Imagination: Literature Seminar",
      focus: "Beowulf → Dante → Chaucer → Genji → the Nights",
      lessons: [
        L("Beowulf: monsters and mortality", "Literature", ["ge","mm","wp","gm"], "A hero vs Grendel, his mother and a dragon. Read with Tolkien's lecture 'The Monsters and the Critics'."),
        L("Dante's map of evil", "Literature / Philosophy", ["ge","pj","mm"], "Inferno's nine circles: why Dante ranks fraud below violence and treachery lowest of all."),
        L("Chaucer's society in stories", "Literature", ["lv","ec","ge"], "Pilgrims of every class tell tales: a satire of corruption and a celebration of human variety."),
        L("Scheherazade: stories against cruelty", "Literature", ["lv","ge","ab"], "Storytelling as the cure for a murderous king in One Thousand and One Nights."),
        L("The Tale of Genji and impermanence", "Literature", ["lv","mm","ab"], "Mono no aware, the beauty and sadness of passing things.")
      ],
      watch: [
        R("Dante's Inferno", "Crash Course Literature / TED-Ed"),
        R("Beowulf", "Crash Course Literature"),
        R("The Canterbury Tales", "Crash Course Literature / Extra Credits")
      ],
      listen: [
        R("Dante's Inferno", "In Our Time (BBC Radio 4)"),
        R("Beowulf", "In Our Time (BBC Radio 4)"),
        R("The Arabian Nights", "In Our Time (BBC Radio 4)")
      ],
      read: [
        R("Digital Dante", "Columbia University", "https://digitaldante.columbia.edu/dante/divine-comedy/"),
        R("The Canterbury Tales overview", "Harvard's Geoffrey Chaucer Website", "https://chaucer.fas.harvard.edu/canterbury-tales-general"),
        R("J.R.R. Tolkien, 'Beowulf: The Monsters and the Critics' (1936)", "Wikipedia (about the lecture)", "https://en.wikipedia.org/wiki/Beowulf:_The_Monsters_and_the_Critics")
      ],
      homework: [
        "Draw Dante's nine circles of Hell and place one modern sin where you think it belongs. Justify it.",
        "Write a new Canterbury Tale told by a modern pilgrim.",
        "Read book of choice"
      ]
    }
  ],
  books: [
    B("Beowulf (Seamus Heaney translation)", "Anonymous (Old English)", "c. 700–1000", ["ge","mm","wp","gm"], "A hero fights the monster Grendel, his mother, and a dragon.", "classic"),
    B("The Inferno (Divine Comedy, Part 1)", "Dante Alighieri", "c. 1308–1320", ["ge","pj","mm"], "A guided tour of Hell, sin by sin. The most detailed map of evil ever written. Continue with Purgatorio and Paradiso.", "classic"),
    B("The Canterbury Tales", "Geoffrey Chaucer", "c. 1387–1400", ["lv","ge","ec"], "Pilgrims trade stories: funny, bawdy, and a portrait of a whole society.", "classic"),
    B("Sir Gawain and the Green Knight", "Anonymous", "c. 1375–1400", ["ge","mm"], "A test of honor, courage and honesty.", "classic"),
    B("The Tale of Genji", "Murasaki Shikibu", "c. 1010", ["lv","ab","mm"], "Often called the world's first novel: love and impermanence at the Japanese court.", "classic"),
    B("One Thousand and One Nights", "Anonymous (various)", "c. 9th–14th c.", ["lv","ge","ab"], "Scheherazade tells stories to survive: narrative as the antidote to cruelty.", "classic"),
    B("The Masnavi / Selected Poems", "Rumi", "c. 1258–1273", ["lv","mc","mm"], "Mystical poetry of longing and union.", "classic"),
    B("The Muqaddimah", "Ibn Khaldun", "1377", ["pj","ec","kn"], "A founding work of sociology and history: why dynasties rise and fall.", "classic"),
    B("The Book of the City of Ladies", "Christine de Pizan", "1405", ["pj","kn"], "A medieval woman defends women against centuries of misogyny.", "classic"),
    B("Sundiata: An Epic of Old Mali", "Griot tradition (D. T. Niane, ed.)", "c. 13th c. (oral)", ["pj","ff"], "The founding epic of the Mali Empire, preserved by griots.", "classic"),
    B("The Song of Roland", "Anonymous (Old French)", "c. 1100", ["wp","ge"], "Charlemagne's rearguard at Roncevaux: loyalty, pride and holy war.", "classic"),
    B("The Pillow Book", "Sei Shonagon", "c. 1002", ["ab","mc"], "Lists, observations and opinions from a witty Heian court lady.", "classic"),
    B("The Decameron (selections)", "Giovanni Boccaccio", "c. 1353", ["mm","lv"], "Ten young people flee the Black Death and tell 100 stories.", "classic"),
    B("The Name of the Rose", "Umberto Eco", "1980", ["kn","ge"], "A murder mystery in a 1327 monastery library about knowledge and fanaticism.", "novel"),
    B("The Pillars of the Earth", "Ken Follett", "1989", ["ab","pj","ge"], "Building a cathedral over decades of war, ambition and faith.", "novel"),
    B("The Crusades Through Arab Eyes", "Amin Maalouf", "1983", ["wp","pj"], "The Crusades told from Arab chronicles.", "core"),
    B("The House of Wisdom", "Jim Al-Khalili", "2011", ["kn","tc"], "How Arabic science saved ancient knowledge and gave us the Renaissance.", "core"),
    B("The Bright Ages", "Matthew Gabriele & David M. Perry", "2021", ["kn","pj"], "A lively new history that challenges the 'Dark Ages' myth.", "core"),
    B("The Poetic Edda", "Anonymous (trans. Carolyne Larrington)", "c. 1270 (poems older)", ["gm","mm","ff"], "The Old Norse poems of the gods, from the creation of the world to Ragnarök; begin with the Völuspá and the Hávamál.", "classic"),
    B("The Prose Edda", "Snorri Sturluson", "c. 1220", ["gm","ab"], "An Icelandic Christian's handbook of the old myths: Thor's fishing trip, Baldr's death and the end of the world.", "classic"),
    B("The Norse Myths", "Kevin Crossley-Holland", "1980", ["gm"], "Clear, faithful retellings of the whole Norse mythology with helpful notes.", "core"),
    B("The Kojiki: An Account of Ancient Matters", "Ō no Yasumaro (trans. Gustav Heldt)", "712", ["gm","pj"], "Japan's oldest book: the creation, Amaterasu and Susanoo, and the descent of the emperors.", "classic"),
    B("Popol Vuh", "K'iche' Maya authors (trans. Dennis Tedlock)", "c. 1550s", ["gm","mm","ab"], "The Maya book of creation and the Hero Twins' journey into the underworld.", "classic"),
    B("Fifth Sun: A New History of the Aztecs", "Camilla Townsend", "2019", ["gm","pj","wp"], "The Aztecs told from their own Nahuatl-language histories, not just Spanish accounts.", "core"),
    B("Aztecs: An Interpretation", "Inga Clendinnen", "1991", ["gm","ge","mm"], "A searching attempt to understand Aztec religion and sacrifice from the inside.", "deep"),
    B("Flash of the Spirit: African and Afro-American Art and Philosophy", "Robert Farris Thompson", "1983", ["gm","ab"], "How Yoruba and other African gods, art and ideas crossed the Atlantic to Cuba, Brazil and the United States.", "deep"),
    B("Dracula: Prince of Many Faces", "Radu R. Florescu & Raymond T. McNally", "1989", ["pj","wp","ge"], "A full biography of Vlad III and the legends that grew around him.", "core"),
    B("Dracula", "Bram Stoker", "1897", ["ge","mm"], "The vampire novel that borrowed Vlad's name; read it to see how little of the real prince is in it.", "novel"),
    // ── Added classics (literature expansion) ──
    B("Selected Poems of Li Bai and Du Fu", "Li Bai and Du Fu", "8th c.", ["ab","nb","wp"], "China's two greatest poets: moonlit freedom and wine versus the suffering of the An Lushan Rebellion.", "classic"),
    B("Romance of the Three Kingdoms", "Attributed to Luo Guanzhong", "14th c.", ["pj","wp","lv"], "One of China's Four Great Classical Novels: loyalty, strategy and the fall of the Han dynasty.", "classic"),
    B("The Shahnameh (Book of Kings)", "Ferdowsi", "1010", ["pj","ge","ff","gm"], "Iran's national epic, which preserved the Persian language and contains the tragedy of Rostam and Sohrab.", "classic"),
    B("The Rubaiyat of Omar Khayyam", "Omar Khayyam (attributed); trans. Edward FitzGerald", "c. 1100s (FitzGerald 1859)", ["mm","ff","kn"], "Quatrains on fate, doubt and seizing the day attributed to a great medieval mathematician.", "classic"),
    B("The Song of the Nibelungs (Nibelungenlied)", "Anonymous (Middle High German)", "c. 1200", ["ge","wp","lv"], "Germany's great epic of Siegfried, Kriemhild and a revenge that destroys a kingdom; a source for Wagner.", "classic"),
    B("Njál's Saga", "Anonymous (Icelandic)", "c. 1280", ["pj","ff","wp"], "The greatest Icelandic saga, a gripping story of law, honor and blood feud in a society without kings.", "classic"),
    B("The Book of Margery Kempe", "Margery Kempe", "c. 1436–38", ["mc","gm","lv"], "Often called the first autobiography in English: a medieval mother of 14 who became a pilgrim and mystic.", "classic"),
    B("Le Morte d'Arthur", "Sir Thomas Malory", "1485 (finished 1469–70)", ["lv","ge","wp"], "The definitive gathering of the King Arthur legends, written by a knight in prison during the Wars of the Roses.", "classic"),
    B("Everyman", "Anonymous (English)", "c. 1495", ["mm","ge"], "The great medieval morality play: when Death calls, who and what will go with you?", "classic")
  ],
  materials: {
    documentaries: [
      R("Medieval Lives (Terry Jones)", "BBC"),
      R("Islam: Empire of Faith", "PBS"),
      R("The Story of China (Michael Wood)", "BBC / PBS"),
      R("Secrets of the Castle", "BBC")
    ],
    channels: [
      R("Crash Course World History", "YouTube"),
      R("Extra History", "YouTube"),
      R("Kings and Generals", "YouTube"),
      R("Smarthistory", "YouTube"),
      R("Modern History TV", "YouTube")
    ],
    tools: [
      R("Digital Dante", "Columbia University"),
      R("Heilbrunn Timeline of Art History", "The Met"),
      R("Medieval manuscripts collection", "British Library")
    ]
  },
  studyGuide: {
    concepts: [
      C("Feudalism", "Land granted by lords to vassals in exchange for military service and loyalty"),
      C("Manorialism", "Economic system in which peasants worked a lord's land in exchange for protection"),
      C("Caliphate", "Islamic state led by a caliph, a successor to Muhammad"),
      C("Islamic Golden Age", "Roughly 8th–13th centuries: flourishing science, math, medicine and philosophy centered on Baghdad, Cairo and Córdoba"),
      C("Scholasticism", "Medieval method of reconciling faith and reason through logical disputation (Aquinas)"),
      C("Just War Theory", "Criteria for when war is morally permissible: legitimate authority, just cause, right intention"),
      C("Privation theory of evil", "Augustine's and Aquinas's idea that evil is not a thing but the absence of good"),
      C("Chivalry", "Code of conduct for knights: courage, loyalty, courtesy, protection of the weak"),
      C("Courtly love", "Literary ideal of refined, often unattainable love for a noble lady"),
      C("Black Death", "Bubonic plague pandemic of 1347–1351 that killed perhaps a third to a half of Europe's people"),
      C("Gothic architecture", "Style of pointed arches, ribbed vaults, flying buttresses and stained glass, beginning c. 1140"),
      C("Trans-Saharan trade", "Caravan trade of gold, salt and books linking West Africa and the Mediterranean"),
      C("Mono no aware", "Japanese sense of the poignant beauty of impermanence"),
      C("Memento mori", "'Remember you will die': art and practice reminding people of mortality"),
      C("Æsir and Vanir", "The two families of Norse gods: Odin's Æsir and the fertility gods of the Vanir, such as Freyja"),
      C("Ragnarök", "Norse 'doom of the gods': a final battle in which gods and world perish, followed by a renewed earth"),
      C("Kami", "Shinto sacred powers or spirits, found in gods, ancestors, mountains, rivers and other natural things"),
      C("Orisha", "Yoruba divine beings who act in the world under the distant supreme god Olodumare"),
      C("Syncretism", "Blending of religions, as when orishas were paired with Catholic saints in Santería and Candomblé"),
      C("Sacrifice as debt", "Aztec idea that the gods sacrificed themselves to set the sun moving, so humans owed blood in return"),
      C("Vlad's two reputations", "Monster in 15th-century German pamphlets, defender against the Ottomans in Romanian memory")
    ],
    timeline: [
      T("Early Middle Ages (500–1000)", "Post-Roman kingdoms, Byzantium, rise of Islam"),
      T("537", "Hagia Sophia completed in Constantinople"),
      T("610", "Muhammad begins receiving revelations of the Quran"),
      T("622", "The Hijra: Muhammad moves to Medina (year 1 of the Islamic calendar)"),
      T("711", "Muslim armies enter Spain; al-Andalus begins"),
      T("712", "Kojiki presented at the Japanese court"),
      T("720", "Nihon Shoki (Chronicles of Japan) completed"),
      T("762", "Baghdad founded by the Abbasids; House of Wisdom follows"),
      T("800", "Charlemagne crowned emperor"),
      T("c. 1000", "Leif Erikson reaches North America; Tale of Genji written"),
      T("High Middle Ages (1000–1300)", "Castles, cathedrals, universities, Crusades"),
      T("c. 1000", "Iceland adopts Christianity at its assembly, the Althing"),
      T("1066", "Norman conquest of England"),
      T("1096–1291", "Crusades"),
      T("c. 1100–1400", "Ife's classic age: copper-alloy and terracotta heads"),
      T("1187", "Saladin retakes Jerusalem"),
      T("1215", "Magna Carta"),
      T("c. 1220", "Snorri Sturluson writes the Prose Edda"),
      T("1258", "Mongols sack Baghdad"),
      T("c. 1270", "Codex Regius of the Poetic Edda copied in Iceland"),
      T("Late Middle Ages (1300–1500)", "Plague, war, and the dawn of the Renaissance"),
      T("1324", "Mansa Musa's pilgrimage to Mecca"),
      T("1337–1453", "Hundred Years' War"),
      T("1347–1351", "Black Death"),
      T("1408", "Sigismund of Hungary founds the Order of the Dragon"),
      T("1428", "Aztec Triple Alliance formed"),
      T("1438", "Inca Empire begins expanding under Pachacuti"),
      T("1448", "Vlad III's first brief reign in Wallachia"),
      T("1453", "Fall of Constantinople to the Ottomans"),
      T("1456–1462", "Vlad III's main reign and war with Mehmed II"),
      T("1462", "Night Attack at Târgoviște; Vlad flees to Hungary and is imprisoned"),
      T("1476", "Vlad III's third reign and death (late 1476 or early 1477)"),
      T("1487", "Great expansion of the Templo Mayor dedicated under Ahuitzotl"),
      T("c. 1554–1558", "Popol Vuh written down in K'iche' using the Latin alphabet"),
    ],
    people: [
      P("Justinian & Theodora", "Byzantine rulers; codified Roman law and built the Hagia Sophia"),
      P("Muhammad", "Prophet of Islam; united Arabia under a new faith"),
      P("Charlemagne", "King of the Franks; crowned emperor in 800, revived learning"),
      P("Al-Khwarizmi", "Mathematician; founded algebra, gave us the word 'algorithm'"),
      P("Ibn Sina (Avicenna)", "Physician-philosopher; Canon of Medicine used for 600 years"),
      P("Hildegard of Bingen", "Abbess, composer, mystic and naturalist"),
      P("Thomas Aquinas", "Theologian; synthesized Aristotle and Christian faith"),
      P("Mansa Musa", "Emperor of Mali; legendary wealth and patron of Timbuktu"),
      P("Murasaki Shikibu", "Author of The Tale of Genji"),
      P("Joan of Arc", "French peasant girl who led armies in the Hundred Years' War"),
      P("Odin", "Chief Norse god of wisdom, poetry, war and the dead"),
      P("Thor", "Norse thunder god, defender of gods and humans with his hammer Mjölnir"),
      P("Loki", "Norse trickster who helps the gods and then helps destroy them"),
      P("Freyja", "Norse goddess of love, magic and war, who receives half the battle-dead"),
      P("Snorri Sturluson", "Icelandic chieftain and author of the Prose Edda (c. 1220)"),
      P("Amaterasu", "Shinto sun goddess, claimed ancestor of Japan's imperial family"),
      P("Izanagi & Izanami", "Shinto creator couple who formed the islands of Japan"),
      P("Olodumare", "Supreme god of the Yoruba"),
      P("Shango", "Yoruba orisha of thunder, remembered as an early king of Oyo"),
      P("Oshun", "Yoruba orisha of rivers, love, fertility and wealth"),
      P("Hunahpu & Xbalanque", "Maya Hero Twins of the Popol Vuh who defeat the lords of Xibalba"),
      P("Huitzilopochtli", "Aztec sun and war god, patron of the Mexica"),
      P("Quetzalcoatl", "The Feathered Serpent, Mesoamerican god of wind, learning and priests"),
      P("Vlad III Dracula", "Prince of Wallachia (1448, 1456–1462, 1476), known as the Impaler"),
      P("Mehmed II", "Ottoman sultan who took Constantinople (1453) and invaded Wallachia (1462)"),
      P("Bram Stoker", "Irish author of Dracula (1897)")
    ],
    vocab: [
      C("Middle Ages", "Period in European history from roughly 500 to 1500"),
      C("Byzantine Empire", "Eastern Roman Empire centered on Constantinople, lasting until 1453"),
      C("Hagia Sophia", "Great domed church of Constantinople, completed in 537"),
      C("Code of Justinian", "Compilation of Roman law that shaped European legal systems"),
      C("Icon", "Sacred image of a holy figure in Eastern Christianity"),
      C("Iconoclasm", "Destruction of religious images, debated fiercely in Byzantium"),
      C("Monastery", "Community of monks living under religious vows"),
      C("Scriptorium", "Room where monks copied manuscripts"),
      C("Illuminated manuscript", "Handwritten book decorated with gold, silver and color"),
      C("Islam", "Monotheistic faith revealed to Muhammad; 'submission' to God"),
      C("Quran", "Holy book of Islam"),
      C("Hijra", "Muhammad's migration from Mecca to Medina in 622"),
      C("Five Pillars", "Faith, prayer, charity, fasting in Ramadan, pilgrimage to Mecca"),
      C("Sunni / Shia", "The two main branches of Islam, divided over succession to Muhammad"),
      C("House of Wisdom", "Abbasid center of translation and research in Baghdad"),
      C("Algebra", "Branch of mathematics from al-Khwarizmi's al-jabr"),
      C("Sufism", "Mystical tradition within Islam"),
      C("Al-Andalus", "Muslim-ruled Iberia (Spain and Portugal), 711–1492"),
      C("Vassal", "Person granted land by a lord in exchange for loyalty"),
      C("Fief", "Land granted to a vassal"),
      C("Serf", "Peasant bound to work a lord's land"),
      C("Knight", "Mounted warrior bound by oaths to a lord"),
      C("Chivalry", "Knightly code of honor"),
      C("Excommunication", "Expulsion from the Church's sacraments"),
      C("Investiture Controversy", "Conflict between popes and emperors over appointing bishops"),
      C("Magna Carta", "1215 charter limiting the English king's power"),
      C("Crusade", "Religiously sanctioned military expedition, especially to the Holy Land"),
      C("Jihad", "'Struggle'; inner spiritual striving or, in law, regulated warfare"),
      C("Saladin", "Sultan who retook Jerusalem in 1187"),
      C("Pilgrimage", "Religious journey to a sacred place"),
      C("Scholasticism", "Method of reasoning used in medieval universities"),
      C("Summa Theologica", "Aquinas's great systematic work of theology"),
      C("Natural law", "Moral principles discoverable by reason"),
      C("Ockham's razor", "Prefer the explanation with the fewest assumptions"),
      C("Gothic", "Medieval architectural style of height and light"),
      C("Flying buttress", "External arch supporting a cathedral's walls"),
      C("Gregorian chant", "Monophonic sung liturgy of the medieval Church"),
      C("Polyphony", "Music with multiple independent melodic lines"),
      C("Guild", "Association of craftsmen or merchants"),
      C("Black Death", "Plague pandemic of 1347–1351"),
      C("Yersinia pestis", "Bacterium that causes plague"),
      C("Flagellants", "Groups who whipped themselves as penance during the plague"),
      C("Danse Macabre", "'Dance of Death' art motif"),
      C("Peasants' Revolt", "English uprising of 1381"),
      C("Samurai", "Japanese warrior class"),
      C("Shogun", "Military ruler of Japan"),
      C("Bushido", "Later-codified samurai ethic of loyalty and honor"),
      C("Griot", "West African storyteller, historian and musician"),
      C("Timbuktu", "Mali city famous for scholarship and manuscripts"),
      C("Quipu", "Inca knotted-cord recording device"),
      C("Chinampa", "Aztec floating garden farmland"),
      C("Movable type", "Printing with individual reusable characters, invented in Song China c. 1040"),
      C("Yggdrasil", "The giant ash tree linking the nine worlds of Norse myth"),
      C("Valhalla", "Odin's hall where chosen warriors feast until Ragnarök"),
      C("Mjölnir", "Thor's hammer"),
      C("Edda", "Name for the two Icelandic collections of Norse myth (Poetic and Prose)"),
      C("Torii", "Gate marking the entrance to a Shinto shrine"),
      C("Kojiki", "'Record of Ancient Matters' (712), Japan's oldest surviving book"),
      C("Àṣẹ", "Yoruba idea of the divine power that makes things happen"),
      C("Ifá", "Yoruba system of divination linked to the orisha Orunmila"),
      C("Santería", "Afro-Cuban religion (also Regla de Ocha or Lucumí) rooted in orisha worship"),
      C("Candomblé", "Afro-Brazilian religion honoring the orishas"),
      C("Xibalba", "The Maya underworld in the Popol Vuh"),
      C("Tzompantli", "Aztec rack displaying the skulls of sacrificed people"),
      C("Voivode", "Title of a ruling prince or military governor in Wallachia and other lands"),
      C("Boyar", "Member of the landed nobility in Wallachia"),
      C("Dracula", "'Son of Dracul' (the Dragon); Vlad III's own family name"),
      C("Țepeș", "'The Impaler': Vlad's later Romanian nickname")
    ]
  },
  finalExam: {
    documentaries: [
      R("Medieval Lives (Terry Jones)", "BBC"),
      R("Islam: Empire of Faith", "PBS"),
      R("The Seventh Seal (1957, Ingmar Bergman)", "Film"),
      R("Kingdom of Heaven: Director's Cut (2005)", "Film"),
      R("Mansa Musa / Africa's Great Civilizations (Henry Louis Gates Jr.)", "PBS")
    ],
    essays: [
      "Dante, Aquinas and al-Ghazali each tried to explain sin and evil. Compare two of their answers. Which do you find most convincing, and why?",
      "Was the 'Islamic Golden Age' more important to the European Renaissance than ancient Greece itself? Argue with evidence.",
      "How did the Black Death change economics, religion and art? What lessons does it hold for modern pandemics?"
    ],
    fieldTrips: [
      F("Seattle Art Museum", "Downtown Seattle", "European medieval objects and Islamic art in the permanent collection."),
      F("Seattle Asian Art Museum", "Volunteer Park, Seattle", "Chinese and Japanese art, including Buddhist sculpture and painting from this period."),
      F("St. James Cathedral", "First Hill, Seattle", "Experience a cathedral interior, stained glass and organ music; compare with Gothic design."),
      F("Seattle Renaissance Faire / Washington Midsummer Renaissance Faire", "Puget Sound region (seasonal; check current dates and location)", "Living-history demonstrations of medieval crafts, combat and music."),
      F("Suzzallo Library Reading Room", "University of Washington, Seattle", "A 'collegiate Gothic' hall inspired by medieval architecture, for an afternoon of reading Dante.")
    ]
  },
  projects: {
    art: [
      "Illuminate a manuscript page: write a line of poetry and decorate the first letter with gold paint.",
      "Design a stained-glass window (tissue paper on black card) that tells a story.",
      "Draw your own map of Dante's Hell, Purgatory and Paradise."
    ],
    handsOn: [
      "Build a model of a flying buttress with cardboard and see how it supports a wall.",
      "Make a quipu and record a week of data with knots.",
      "Try calligraphy: Carolingian minuscule or Arabic naskh script."
    ],
    writing: [
      "Write a scene from the court of Mansa Musa, Murasaki Shikibu or Saladin.",
      "Write your own 'Book of the City of Ladies' chapter honoring women you admire.",
      "Keep a 'plague journal' from 1348 Florence."
    ]
  },
  extraCredit: [
    "Read Purgatorio and Paradiso to finish the Divine Comedy.",
    "Research the Mongol Empire and Genghis Khan's role in connecting Eurasia.",
    "Learn about the Ethiopian Kebra Nagast and the legend of the Ark of the Covenant.",
    "Read Tolkien's lecture 'Beowulf: The Monsters and the Critics'."
  ],
  bestCombo: "Watch Crash Course World History's medieval episodes, read The Bright Ages and Dante's Inferno, visit SAM's medieval and Islamic galleries, and draw your own map of Hell."
});
