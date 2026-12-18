// ============================================================
//  07 — ANCIENT CIVILIZATIONS (THE FIRST CITIES)
// ============================================================
COURSES.push({
  id: "ancient", n: 7,
  title: "Ancient Civilizations", subtitle: "The First Cities",
  span: "3500 – 800 BC",
  disciplines: "History • Archaeology • Religion • Literature • Law • Mathematics",
  question: "Why did humans invent cities, writing, kings, gods and law, and what did they gain and lose?",
  overview: "Along great rivers, the first civilizations rise: Sumer and Babylon on the Tigris and Euphrates, Egypt on the Nile, the Indus Valley cities, and Shang China on the Yellow River. Writing begins as accounting and becomes literature. Kings carve law codes, priests imagine judgment after death, and the Vedas, early Hebrew traditions and Zoroaster's hymns set out ideas about cosmic order and good versus evil. Around 1200 BC the interconnected Bronze Age world collapses.",
  objectives: [
    "Define 'civilization' and identify the common features of early river-valley civilizations.",
    "Explain the invention of writing in Mesopotamia, Egypt and China, and how ancient scripts were deciphered.",
    "Describe the political, religious and economic structure of Sumer, Akkad and Babylon.",
    "Analyze Hammurabi's Code as evidence of justice, class and punishment in ancient society.",
    "Explain Egyptian religion, kingship and beliefs about the afterlife, including the weighing of the heart.",
    "Describe the Indus Valley Civilization and the mystery of its undeciphered script.",
    "Explain Shang China's oracle bones, bronze culture and the Mandate of Heaven under the Zhou.",
    "Analyze the Epic of Gilgamesh as the first great literary meditation on friendship and death.",
    "Describe the early Vedic religion, early Israelite tradition and Zoroastrianism's dualism of good and evil.",
    "Evaluate theories for the Late Bronze Age collapse (c. 1200 BC) and its lessons for modern societies."
  ],
  weeks: [
    {
      n: "1", title: "Sumer: The First Cities & the Invention of Writing", focus: "Uruk, cuneiform, ziggurats and city-states (3500 – 2300 BC)",
      lessons: [
        L("What makes a civilization?", "History", ["pj","ec"], "Cities, writing, specialized labor, monumental building, organized religion and government."),
        L("From tokens to cuneiform", "Linguistics / Technology", ["tc","kn"], "Clay tokens become pictographs and then wedge-shaped writing used for accounts, letters and poetry."),
        L("Enheduanna: the first named author", "Literature", ["ab","mm","gm"], "A priestess and daughter of Sargon of Akkad who wrote hymns to Inanna around 2300 BC."),
        L("Base-60 mathematics", "Mathematics", ["kn","tc"], "Why an hour has 60 minutes and a circle 360 degrees."),
        L("Sargon of Akkad: the first empire", "History / Politics", ["pj","wp"], "Conquest unites the Sumerian city-states around 2334 BC.")
      ],
      watch: [R("Mesopotamia", "Crash Course World History #3"), R("Sumer: The First Civilization", "Fall of Civilizations (YouTube)"), R("How Writing Was Invented", "TED-Ed"), R("Cuneiform with Irving Finkel", "British Museum")],
      listen: [R("Episode 1: Sumer, the First Civilisation", "Fall of Civilizations Podcast"), R("Cuneiform", "In Our Time (BBC)")],
      read: [R("Sumer", "World History Encyclopedia", "https://www.worldhistory.org/sumer/"), R("Cuneiform", "World History Encyclopedia", "https://www.worldhistory.org/cuneiform/"), R("Mesopotamia", "Khan Academy", "https://www.khanacademy.org/humanities/world-history/ancient-medieval/early-civilizations/a/mesopotamia-article")],
      homework: ["Write your name in cuneiform on a clay or play-dough tablet with a chopstick", "Begin book of choice under course material", "Read book of choice"]
    },
    {
      n: "2", title: "Gilgamesh & the Mesopotamian Mind", focus: "Gods, kings, the flood, and the first great book",
      lessons: [
        L("The Epic of Gilgamesh", "Literature", ["mm","lv","pj","gm"], "A tyrant-king, his wild friend Enkidu, the death that changes everything, and the failed quest for immortality."),
        L("The flood story", "Religion / Comparative Literature", ["ge","nb","gm"], "Utnapishtim and Noah: comparing the Mesopotamian and biblical floods. Why do the gods send it?"),
        L("Mesopotamian religion", "Religion", ["mm","ff","gm"], "Humans as servants of capricious gods; the gloomy 'House of Dust' afterlife."),
        L("Enuma Elish", "Myth", ["nb","wp","gm"], "Marduk defeats Tiamat and builds the world from her body: creation as war."),
        L("The Mesopotamian pantheon: Anu, Enlil and Enki", "Religion", ["gm","pj","nb"], "The distant sky god, the stern lord of the wind who sends the flood, and the clever god of fresh water who saves humanity; plus Nanna, Utu/Shamash and how Marduk of Babylon rose above them all."),
        L("Inanna/Ishtar: love, war and the descent to the underworld", "Religion / Literature", ["gm","lv","mm"], "The most powerful goddess of the ancient Near East strips off her powers at seven gates, dies in her sister Ereshkigal's realm, and returns at a price.")
      ],
      watch: [R("The Epic of Gilgamesh", "Overly Sarcastic Productions"), R("The Epic of Gilgamesh, Lecture", "Yale / Open Yale Courses"), R("Gilgamesh & the Flood Tablet", "British Museum")],
      listen: [R("The Epic of Gilgamesh", "In Our Time (BBC)"), R("Gilgamesh", "Myths and Legends podcast")],
      read: [R("The Epic of Gilgamesh", "World History Encyclopedia", "https://www.worldhistory.org/gilgamesh/"), R("Enuma Elish", "World History Encyclopedia", "https://www.worldhistory.org/article/225/enuma-elish---the-babylonian-epic-of-creation---fu/"), R("Mesopotamian Religion", "World History Encyclopedia", "https://www.worldhistory.org/Mesopotamian_Religion/"), R("Inanna", "World History Encyclopedia", "https://www.worldhistory.org/Inanna/")],
      homework: ["Read the Epic of Gilgamesh (Andrew George or Stephen Mitchell translation)", "Write a one-page reflection: what does Gilgamesh learn about death?", "Read book of choice", "Make a family tree of the Mesopotamian gods (An, Enlil, Enki, Nanna, Utu, Inanna, Ereshkigal, Marduk) with each god's city and domain"]
    },
    {
      n: "3", title: "Babylon & the First Laws", focus: "Hammurabi, justice and punishment (2000 – 1595 BC)",
      lessons: [
        L("Hammurabi's Code", "Law & Politics", ["pj","ge"], "'An eye for an eye': 282 laws on theft, trade, marriage and medicine, with different punishments by class."),
        L("Justice vs revenge", "Philosophy", ["ge","pj"], "Is retributive justice fair? Comparing lex talionis with modern law."),
        L("Babylonian astronomy", "Science", ["kn","nb"], "Star catalogues, eclipse prediction and the zodiac."),
        L("Women, slaves and property", "Social History", ["ec","pj"], "What the code reveals about who counted in Babylonian society.")
      ],
      watch: [R("The Code of Hammurabi", "TED-Ed"), R("Babylon and Hammurabi", "Khan Academy / Smarthistory"), R("The Babylonian Empire", "Kings and Generals")],
      listen: [R("Babylon", "In Our Time (BBC)"), R("Hammurabi", "The Ancients (History Hit)")],
      read: [R("Code of Hammurabi", "World History Encyclopedia", "https://www.worldhistory.org/Code_of_Hammurabi/"), R("The Code of Hammurabi (translation)", "Avalon Project, Yale Law School", "https://avalon.law.yale.edu/ancient/hamframe.asp")],
      homework: ["Write your own law code of 10 laws for a new city. What punishments? Who is protected?", "Read book of choice"]
    },
    {
      n: "4", title: "Ancient Egypt", focus: "Pharaohs, pyramids, hieroglyphs and the afterlife (3100 – 1070 BC)",
      lessons: [
        L("Unification & divine kingship", "History / Politics", ["pj","gm"], "Narmer unites Upper and Lower Egypt around 3100 BC; the pharaoh as a living god."),
        L("Ma'at & the weighing of the heart", "Religion", ["ge","mm","gm"], "The heart weighed against the feather of truth: the first judgment of good and evil after death."),
        L("The pyramids & monumental art", "Art & Engineering", ["ab","tc","ec"], "Giza (c. 2560 BC): who built them and how? Paid laborers, not slaves."),
        L("Hieroglyphs & the Rosetta Stone", "Linguistics", ["kn"], "How Champollion cracked the code in 1822."),
        L("Hatshepsut & Akhenaten", "History / Religion", ["pj","mm","gm"], "A female pharaoh and a king who tried to worship a single sun god."),
        L("The Egyptian gods by name", "Religion / Art", ["gm","ab","nb"], "Ra the sun, Osiris of the dead, Isis the magician-mother, falcon Horus, chaotic Set, jackal Anubis, ibis-headed Thoth and Ma'at with her feather: how to recognize each in art and what each did."),
        L("The Osiris myth", "Myth / Religion", ["gm","mm","ge"], "Murdered by his brother Set, reassembled by Isis, Osiris becomes king of the dead while Horus fights for the throne: the story behind mummies, kingship and hope of resurrection."),
        L("Akhenaten's Aten: the first monotheism?", "Religion / History", ["gm","kn","pj"], "The pharaoh closes the old temples, builds a new city at Amarna for the sun disk, and is erased by his successors. Was it true monotheism?")
      ],
      watch: [R("Ancient Egypt", "Crash Course World History #4"), R("The Rosetta Stone", "British Museum"), R("Egypt's Old Kingdom", "Fall of Civilizations (YouTube)"), R("Ancient Egyptian Art", "Smarthistory")],
      listen: [R("Egypt's Old Kingdom", "Fall of Civilizations Podcast"), R("The History of Egypt Podcast", "Dominic Perry"), R("Akhenaten", "In Our Time (BBC)")],
      read: [R("Ancient Egypt", "World History Encyclopedia", "https://www.worldhistory.org/egypt/"), R("Ma'at", "World History Encyclopedia", "https://www.worldhistory.org/Ma'at/"), R("Ancient Egyptian Art", "Metropolitan Museum Heilbrunn Timeline (Egypt, 8000–2000 B.C.)", "https://www.metmuseum.org/toah/ht/02/afe.html"), R("Egyptian Gods - The Complete List", "World History Encyclopedia", "https://www.worldhistory.org/article/885/egyptian-gods---the-complete-list/"), R("Osiris", "World History Encyclopedia", "https://www.worldhistory.org/Osiris/")],
      homework: ["Read the Negative Confession from the Book of the Dead and write your own 42 'I have not' statements", "Read book of choice", "Draw eight Egyptian gods with their heads, crowns and symbols, and label what each one governs"]
    },
    {
      n: "5", title: "The Indus Valley & Shang China", focus: "Planned cities, undeciphered scripts, oracle bones and bronze",
      lessons: [
        L("Harappa & Mohenjo-daro", "Archaeology", ["pj","tc"], "Grid streets, drains and standard weights, but no obvious palaces. A peaceful civilization?"),
        L("The Indus script mystery", "Linguistics", ["kn"], "Over 4,000 inscriptions and no Rosetta Stone."),
        L("Shang oracle bones", "History / Religion", ["kn","ff","gm"], "Questions to ancestors cracked into turtle shells: the earliest Chinese writing."),
        L("Bronze & ritual", "Art / Technology", ["ab","tc"], "Shang ritual bronzes and the tomb of Fu Hao, queen and general."),
        L("The Mandate of Heaven", "Political Philosophy", ["pj","ge"], "The Zhou justify overthrowing the Shang (c. 1046 BC): heaven removes wicked rulers.")
      ],
      watch: [R("Indus Valley Civilization", "Crash Course World History #2"), R("The Indus Valley", "Fall of Civilizations (YouTube)"), R("Ancient China: The Shang Dynasty", "Khan Academy"), R("Oracle Bones", "Smarthistory")],
      listen: [R("The Indus Valley Civilisation", "In Our Time (BBC)"), R("The Shang Dynasty", "The China History Podcast")],
      read: [R("Indus Valley Civilization", "World History Encyclopedia", "https://www.worldhistory.org/Indus_Valley_Civilization/"), R("Shang Dynasty", "World History Encyclopedia", "https://www.worldhistory.org/Shang_Dynasty/"), R("Mandate of Heaven", "World History Encyclopedia", "https://www.worldhistory.org/Mandate_of_Heaven/")],
      homework: ["Write three questions you would carve on an oracle bone and what answers would mean", "Read book of choice"]
    },
    {
      n: "6", title: "Early India, Israel & Persia: Order, Covenant and the Cosmic War", focus: "The Vedas, the Hebrew patriarchs and Zoroaster (1500 – 800 BC)",
      lessons: [
        L("The Rig Veda & cosmic order", "Religion", ["nb","ff","gm"], "Rita (cosmic order), sacrifice, and the Nasadiya hymn: 'Who really knows how creation came?'"),
        L("Zoroastrianism: the first cosmic war of good and evil", "Religion", ["ge","ff","gm"], "Ahura Mazda vs Angra Mainyu, free choice, final judgment: ideas that echo in Judaism, Christianity and Islam."),
        L("The Hebrew patriarchs & Exodus", "Religion / Literature", ["pj","ff","lv","gm"], "Abraham, Moses, covenant and liberation from slavery as foundational story."),
        L("The Ten Commandments vs Hammurabi", "Law / Ethics", ["ge","pj"], "Law from a king vs law from God: what's different?"),
        L("The Vedic gods: Indra, Agni and Varuna", "Religion", ["gm","nb","wp"], "The thunder-wielding dragon-slayer, the sacred fire that carries offerings to heaven, and the all-seeing guardian of cosmic order, with Soma, Ushas and the small early roles of Vishnu and Rudra.")
      ],
      watch: [R("Zoroastrianism", "Let's Talk Religion"), R("The Vedas", "Let's Talk Religion"), R("Overview: Exodus", "BibleProject"), R("Ancient Israel", "Crash Course World History")],
      listen: [R("Zoroastrianism", "In Our Time (BBC)"), R("The Rig Veda", "In Our Time (BBC)")],
      read: [R("Zoroastrianism", "World History Encyclopedia", "https://www.worldhistory.org/zoroastrianism/"), R("Vedic Period", "World History Encyclopedia (The Vedas)", "https://www.worldhistory.org/The_Vedas/"), R("Ancient Israel", "World History Encyclopedia (Kingdom of Israel)", "https://www.worldhistory.org/Kingdom_of_Israel/"), R("Indra", "World History Encyclopedia", "https://www.worldhistory.org/Indra/")],
      homework: ["Compare three creation stories (Enuma Elish, Genesis 1, Nasadiya hymn) in a chart", "Read book of choice"]
    },
    {
      n: "7", title: "The Bronze Age Collapse", focus: "How an interconnected world fell apart (c. 1200 – 1150 BC)",
      lessons: [
        L("A globalized Bronze Age", "History / Economics", ["ec","tc"], "The Amarna letters, the Uluburun shipwreck, tin and copper trade networks."),
        L("Theories of collapse", "History", ["wp","nb","ec"], "Sea Peoples, drought, earthquakes, rebellion and system failure: Eric Cline's 'perfect storm'."),
        L("Troy & the Hittites", "History / Literature", ["wp","mm"], "The real kingdom behind the Iliad's legend; the Battle of Kadesh and the first peace treaty."),
        L("Lessons for today", "Ethics / Systems", ["tc","ec","pj"], "Is our interconnected world fragile in the same way?")
      ],
      watch: [R("The Bronze Age Collapse", "Fall of Civilizations (YouTube)"), R("1177 B.C.: When Civilization Collapsed", "Eric Cline lecture"), R("The Battle of Kadesh", "Kings and Generals")],
      listen: [R("The Bronze Age Collapse", "Fall of Civilizations Podcast"), R("The Bronze Age Collapse", "In Our Time (BBC)")],
      read: [R("Bronze Age Collapse", "World History Encyclopedia", "https://www.worldhistory.org/Bronze_Age_Collapse/"), R("Sea Peoples", "World History Encyclopedia", "https://www.worldhistory.org/Sea_Peoples/")],
      homework: ["Draw a network map of Bronze Age trade and mark which links failing would bring down the rest", "Read book of choice"]
    }
  ],
  books: [
    B("The Epic of Gilgamesh", "Anonymous (Babylonian)", "c. 2100–1200 BC", ["mm","lv","pj","gm"], "The oldest great work of literature: friendship, a flood, and the failed quest for immortality.", "classic"),
    B("The Code of Hammurabi", "Hammurabi of Babylon", "c. 1754 BC", ["pj","ge"], "Read a selection of the 282 laws. What did this society fear and value?", "classic"),
    B("The Egyptian Book of the Dead", "Anonymous", "c. 1550 BC", ["mm","ge","gm"], "Spells for the afterlife, including the 'Negative Confession' of sins not committed.", "classic"),
    B("The Tale of Sinuhe", "Anonymous (Egyptian)", "c. 1875 BC", ["lv","mm"], "An exile longs for home; among the oldest stories ever written.", "classic"),
    B("Enuma Elish", "Anonymous (Babylonian)", "c. 1100 BC (older roots)", ["nb","wp","gm"], "The Babylonian creation epic of Marduk and Tiamat.", "classic"),
    B("Hymns to Inanna", "Enheduanna", "c. 2300 BC", ["ab","mm","gm"], "Poetry by the first author known by name.", "classic"),
    B("The Rig Veda (selected hymns)", "Vedic poets", "c. 1500–1000 BC", ["nb","mm","ff","gm"], "Start with the Nasadiya (creation) hymn and the Purusha hymn.", "classic"),
    B("The Gathas", "Zoroaster", "c. 1200–1000 BC", ["ge","gm"], "Hymns attributed to Zoroaster: choose between Truth and the Lie.", "classic"),
    B("Genesis & Exodus", "Hebrew Bible", "c. 6th c. BC (compiled from older traditions)", ["ge","pj","ff","gm"], "Creation, the patriarchs and the archetypal story of liberation from slavery.", "classic"),
    B("1177 B.C.: The Year Civilization Collapsed", "Eric H. Cline", "2014", ["wp","ec","nb"], "The Late Bronze Age collapse as a systems failure.", "core"),
    B("The Sumerians: Their History, Culture, and Character", "Samuel Noah Kramer", "1963", ["kn","pj"], "Classic introduction by the great Sumerologist ('History Begins at Sumer').", "core"),
    B("The Rise and Fall of Ancient Egypt", "Toby Wilkinson", "2010", ["pj","mm"], "A vivid 3,000-year narrative of Egyptian civilization.", "core"),
    B("Gods, Graves and Scholars", "C. W. Ceram", "1949", ["kn"], "The adventure story of archaeology: Troy, Egypt, Mesopotamia, the Maya.", "core"),
    B("The Egyptian", "Mika Waltari", "1945", ["mm","pj","lv"], "Epic novel narrated by a physician at the court of Akhenaten.", "novel"),
    B("Inanna, Queen of Heaven and Earth", "Diane Wolkstein & Samuel Noah Kramer", "1983", ["gm","lv","mm"], "Sumerian hymns and stories of Inanna, including her descent to the underworld, retold from Kramer's translations.", "classic"),
    B("Myths from Mesopotamia", "Stephanie Dalley (trans.)", "1989", ["gm","nb","mm"], "Scholarly translations of Atrahasis, the Descent of Ishtar, Enuma Elish, Gilgamesh and more in one volume.", "classic"),
    B("The Complete Gods and Goddesses of Ancient Egypt", "Richard H. Wilkinson", "2003", ["gm","ab"], "An illustrated who's who of the Egyptian pantheon, with how each god was shown and worshipped.", "core"),
    B("On Isis and Osiris", "Plutarch", "c. AD 100", ["gm","mm"], "The fullest surviving telling of the Osiris myth, by a Greek priest of Delphi; late, but invaluable.", "classic")
  ],
  materials: {
    documentaries: [R("Egypt's Golden Empire", "PBS"), R("Mesopotamia: Return to Eden", "Time-Life Lost Civilizations"), R("Lost Treasures of the Ancient World", "documentary series"), R("Ancient Worlds (Episode 1: Come Together)", "BBC, Richard Miles")],
    channels: [R("Fall of Civilizations", "YouTube"), R("Crash Course World History", "YouTube"), R("World History Encyclopedia", "YouTube"), R("British Museum", "YouTube")],
    tools: [R("Electronic Text Corpus of Sumerian Literature (ETCSL)", "University of Oxford"), R("British Museum collection online", "British Museum"), R("Heilbrunn Timeline of Art History", "Metropolitan Museum of Art")]
  },
  studyGuide: {
    concepts: [
      C("Civilization", "Complex society with cities, writing, specialized labor, monumental architecture, organized religion and government."),
      C("City-state", "Independent city controlling surrounding farmland (e.g. Uruk, Ur)."),
      C("Cuneiform", "Wedge-shaped writing on clay, invented in Sumer c. 3200 BC."),
      C("Hieroglyphs", "Egyptian pictorial script, deciphered via the Rosetta Stone."),
      C("Divine kingship", "Belief that the ruler is a god or chosen by the gods."),
      C("Lex talionis", "Law of retaliation: 'an eye for an eye'."),
      C("Ma'at", "Egyptian concept of truth, justice and cosmic order."),
      C("Mandate of Heaven", "Chinese idea that heaven grants and withdraws the right to rule based on virtue."),
      C("Dualism", "Belief in two opposing cosmic forces, good and evil (Zoroastrianism)."),
      C("Covenant", "A binding agreement between God and a people (Hebrew Bible)."),
      C("Polytheism vs monotheism", "Belief in many gods vs one god."),
      C("Bronze Age collapse", "Collapse of Eastern Mediterranean civilizations around 1200 BC."),
      C("Irrigation", "Channeling river water to fields; the economic basis of river civilizations."),
      C("Pantheon", "The full set of gods worshipped by a people, often organized like a royal family or court."),
      C("City god", "In Mesopotamia, each city belonged to a patron deity (Enlil at Nippur, Inanna at Uruk, Marduk at Babylon) whose fortunes rose and fell with the city."),
      C("Ennead of Heliopolis", "The nine gods of Egypt's main creation myth: Atum, Shu, Tefnut, Geb, Nut, Osiris, Isis, Set and Nephthys."),
      C("Syncretism", "Blending gods or beliefs, as when Amun merged with Ra as Amun-Ra."),
      C("Henotheism", "Worshipping one god above others without denying they exist; a possible description of Akhenaten's or early Israel's religion.")
    ],
    timeline: [
      T("3500 BC", "Sumerian civilization: first cities and writing"),
      T("c. 3200 BC", "Cuneiform writing develops in Uruk"),
      T("3100 BC", "Unification of Ancient Egypt under Narmer"),
      T("c. 2600 BC", "Indus Valley Civilization at its height (Harappa, Mohenjo-daro)"),
      T("c. 2560 BC", "Great Pyramid of Giza completed"),
      T("c. 2400–2300 BC", "Pyramid Texts carved inside royal pyramids, the earliest writings about Osiris"),
      T("c. 2334 BC", "Sargon of Akkad founds the first empire"),
      T("c. 2300 BC", "Enheduanna writes hymns to Inanna"),
      T("2000 BC", "Early Babylonian Empire"),
      T("c. 1754 BC", "Code of Hammurabi"),
      T("c. 1750 BC onward", "Marduk rises as Babylon's power grows; Enuma Elish later makes him king of the gods"),
      T("1600 BC", "Shang Dynasty in China"),
      T("c. 1500 BC", "Rig Veda composed in northern India"),
      T("1479–1458 BC", "Reign of Hatshepsut"),
      T("c. 1350 BC", "Akhenaten's religious revolution"),
      T("14th century BC", "Mitanni-Hittite treaty names the Vedic gods Mitra, Varuna, Indra and the Nasatyas"),
      T("1274 BC", "Battle of Kadesh between Egypt and the Hittites"),
      T("c. 1200 BC", "Bronze Age collapse; Zoroaster may live around this time (dates debated)"),
      T("c. 1046 BC", "Zhou overthrow the Shang, claiming the Mandate of Heaven"),
      T("c. 1000 BC", "Kingdom of Israel under David and Solomon (traditional dating)"),
    ],
    people: [
      P("Enheduanna", "Akkadian priestess, the first author known by name"),
      P("Sargon of Akkad", "Founded the first empire in Mesopotamia"),
      P("Hammurabi", "Babylonian king who issued a famous law code"),
      P("Narmer", "Unified Upper and Lower Egypt"),
      P("Hatshepsut", "One of Egypt's most successful pharaohs, a woman"),
      P("Akhenaten", "Pharaoh who promoted worship of the sun disk Aten"),
      P("Ramesses II", "Great builder-pharaoh; signed the first known peace treaty"),
      P("Fu Hao", "Shang queen, priestess and military general"),
      P("Zoroaster (Zarathustra)", "Persian prophet of the cosmic struggle between good and evil"),
      P("Jean-François Champollion", "Deciphered Egyptian hieroglyphs in 1822"),
      P("Nefertiti", "Akhenaten's queen, shown worshipping the Aten alongside him"),
      P("Tutankhamun", "Boy-king who restored the worship of Amun after Akhenaten"),
      P("Samuel Noah Kramer", "Sumerologist who pieced together and translated the myths of Inanna")
    ],
    vocab: [
      C("Mesopotamia", "'Land between the rivers': the Tigris and Euphrates"),
      C("Sumer", "Earliest civilization of southern Mesopotamia"),
      C("Akkad", "Empire founded by Sargon that united Sumer"),
      C("Babylon", "Mesopotamian city and empire, home of Hammurabi"),
      C("Ziggurat", "Stepped temple tower in Mesopotamia"),
      C("Cuneiform", "Wedge-shaped writing on clay"),
      C("Scribe", "Trained professional writer"),
      C("Stylus", "Reed tool used to press cuneiform into clay"),
      C("Tablet", "Flat clay surface for writing"),
      C("City-state", "Independent city with its own ruler and lands"),
      C("Lugal", "Sumerian word for king ('big man')"),
      C("Empire", "Many peoples and lands ruled by one power"),
      C("Law code", "Written collection of laws"),
      C("Lex talionis", "'Eye for an eye' principle"),
      C("Pharaoh", "King of ancient Egypt"),
      C("Dynasty", "Series of rulers from one family"),
      C("Old, Middle and New Kingdoms", "Three great periods of Egyptian stability"),
      C("Hieroglyph", "Egyptian picture-writing sign"),
      C("Papyrus", "Writing material made from Nile reeds"),
      C("Rosetta Stone", "Inscription in three scripts that unlocked hieroglyphs"),
      C("Mummification", "Preserving a body for the afterlife"),
      C("Ma'at", "Egyptian truth, justice and cosmic order"),
      C("Ka and Ba", "Egyptian concepts of the soul's life force and personality"),
      C("Sarcophagus", "Stone coffin"),
      C("Pyramid", "Monumental royal tomb"),
      C("Obelisk", "Tall four-sided stone pillar"),
      C("Harappa", "Major Indus Valley city"),
      C("Mohenjo-daro", "Largest Indus Valley city, with the Great Bath"),
      C("Indus script", "Undeciphered writing of the Indus civilization"),
      C("Seal", "Carved stamp used to mark goods"),
      C("Oracle bone", "Shell or bone used in Shang divination"),
      C("Divination", "Seeking knowledge of the future from the gods"),
      C("Ancestor veneration", "Honoring and consulting dead relatives"),
      C("Mandate of Heaven", "Divine right to rule that depends on virtue"),
      C("Bronze", "Alloy of copper and tin"),
      C("Veda", "Sacred Sanskrit hymns of ancient India"),
      C("Rita", "Vedic cosmic order"),
      C("Sanskrit", "Classical language of ancient India"),
      C("Ahura Mazda", "Zoroastrian 'Wise Lord', god of good"),
      C("Angra Mainyu", "Zoroastrian destructive spirit of evil"),
      C("Asha and Druj", "Zoroastrian Truth and the Lie"),
      C("Dualism", "Belief in two opposing cosmic forces"),
      C("Covenant", "Binding agreement between God and people"),
      C("Patriarch", "Founding father figure (Abraham, Isaac, Jacob)"),
      C("Monotheism", "Belief in one God"),
      C("Polytheism", "Belief in many gods"),
      C("Sea Peoples", "Mysterious raiders linked to the Bronze Age collapse"),
      C("Hittites", "Anatolian empire that fought Egypt at Kadesh"),
      C("Irrigation", "Artificial watering of crops"),
      C("An (Anu)", "Mesopotamian sky god, father of the gods"),
      C("Enlil", "Mesopotamian god of wind and air, king of the gods at Nippur"),
      C("Enki (Ea)", "Mesopotamian god of fresh water, wisdom and craft"),
      C("Inanna (Ishtar)", "Mesopotamian goddess of love, war and the planet Venus"),
      C("Ereshkigal", "Mesopotamian queen of the underworld, Inanna's sister"),
      C("Marduk", "Patron god of Babylon who became king of the gods"),
      C("Ra (Re)", "Egyptian sun god who sails across the sky in a boat"),
      C("Osiris", "Egyptian god of the dead, resurrection and fertility"),
      C("Isis", "Egyptian goddess of magic and motherhood, wife of Osiris"),
      C("Horus", "Falcon god of kingship, son of Isis and Osiris"),
      C("Set (Seth)", "Egyptian god of storms, deserts and chaos, murderer of Osiris"),
      C("Anubis", "Jackal-headed Egyptian god of embalming and cemeteries"),
      C("Thoth", "Ibis-headed Egyptian god of writing and wisdom"),
      C("Aten", "The sun disk worshipped by Akhenaten"),
      C("Indra", "Vedic king of the gods, wielder of the thunderbolt"),
      C("Agni", "Vedic god of fire and the sacrificial flame"),
      C("Varuna", "Vedic guardian of rita and moral order"),
      C("Soma", "Sacred ritual drink of the Vedas, also worshipped as a god")
    ]
  },
  finalExam: {
    documentaries: [R("Egypt's Golden Empire", "PBS"), R("Ancient Worlds", "BBC (Richard Miles)"), R("The Bronze Age Collapse (feature-length episode)", "Fall of Civilizations (YouTube)"), R("Ancient Egypt: Life and Death in the Valley of the Kings", "BBC (Joann Fletcher)")],
    essays: [
      "Compare justice in Hammurabi's Code, the Egyptian weighing of the heart, and the Ten Commandments. What does each assume about human nature and evil?",
      "What does the Epic of Gilgamesh teach about how to live with mortality? Is its answer satisfying?",
      "Was the Bronze Age collapse inevitable? What warning, if any, does it hold for our interconnected world?"
    ],
    fieldTrips: [
      F("Seattle Art Museum", "Downtown Seattle", "Ancient Mediterranean and Near Eastern objects in the permanent collection."),
      F("Seattle Asian Art Museum", "Volunteer Park, Seattle", "Early Chinese bronzes and ceramics; South Asian art."),
      F("Burke Museum of Natural History and Culture", "University of Washington, Seattle", "Archaeology and how researchers study ancient objects."),
      F("Seattle Public Library, Central Library", "Downtown Seattle", "Find facsimiles and translations of Gilgamesh, the Book of the Dead and Hammurabi in the stacks.")
    ]
  },
  projects: {
    art: ["Paint an Egyptian-style tomb scene of your own life", "Make a cylinder seal from clay and roll it out", "Design a ziggurat or pyramid with a cross-section"],
    handsOn: ["Make a clay tablet and write a receipt in cuneiform", "Build a working shaduf (water lever) model", "Map the four river civilizations on one world map"],
    writing: ["Write a modern Epic of Gilgamesh about friendship and loss", "Write a Negative Confession for your own life", "Write a letter between two Bronze Age kings, like the Amarna letters"]
  },
  extraCredit: ["Learn about the Norte Chico (Caral) civilization of Peru, contemporaneous with Egypt", "Research the Minoans of Crete and the Linear B decipherment by Michael Ventris", "Investigate the Olmec, the 'mother culture' of Mesoamerica (from c. 1500 BC)", "Read about Irving Finkel's Ark tablet"],
  bestCombo: "Watch Fall of Civilizations' Sumer episode, read the Epic of Gilgamesh, write your own law code, and visit the Seattle Art Museum's ancient collection."
});
