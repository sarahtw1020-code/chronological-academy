// ============================================================
//  06 — PREHISTORIC HUMAN AGES
// ============================================================
COURSES.push({
  id: "prehistoric", n: 6,
  title: "Prehistoric Human Ages", subtitle: "Paleolithic, Mesolithic & Neolithic",
  span: "2.6 million – 3000 BC",
  disciplines: "Archaeology • Anthropology • Linguistics • Art History • Religion",
  question: "When did humans start telling stories, and was farming our greatest step or our biggest mistake?",
  overview: "For more than 99% of human history, people lived as hunter-gatherers. In the Paleolithic, humans made stone tools, mastered fire, carved symbols, painted caves and buried their dead with care. With the end of the last Ice Age, the Mesolithic brought new tools and settled fishing villages, and the Neolithic Revolution (c. 10,000 BC) brought farming, villages, property, monuments and the first inequality.",
  objectives: [
    "Describe the three prehistoric ages (Paleolithic, Mesolithic, Neolithic) and the technologies that define each.",
    "Explain how archaeologists date and interpret prehistoric sites, including radiocarbon dating and stratigraphy.",
    "Trace the evolution of stone tool technology from Oldowan to Acheulean to microliths and polished stone.",
    "Explain the Cognitive Revolution and the evidence for symbolic thought, language and art.",
    "Analyze cave art (Chauvet, Lascaux, Sulawesi) as evidence of belief, ritual and aesthetics.",
    "Describe early burial practices and what they suggest about the origins of religion.",
    "Explain the causes and consequences of the Neolithic Revolution in at least three independent centers.",
    "Evaluate competing views of human nature (Hobbes vs Rousseau) using archaeological evidence.",
    "Analyze how surplus, property and settlement produced social hierarchy and inequality.",
    "Compare major Neolithic monuments (Göbekli Tepe, Çatalhöyük, Stonehenge) and their possible purposes."
  ],
  weeks: [
    {
      n: "1", title: "Life in the Old Stone Age", focus: "Hunter-gatherers, stone tools and fire (2.6 million – 40,000 years ago)",
      lessons: [
        L("Stone tools: Oldowan to Acheulean", "Archaeology", ["tc"], "The first technology: how flaked stone and the hand axe made a new way of life possible."),
        L("Fire and cooking", "Anthropology", ["tc","nb"], "Richard Wrangham's cooking hypothesis: did fire make our brains bigger?"),
        L("The original affluent society?", "Economics / Anthropology", ["ec","pj"], "Marshall Sahlins's argument that foragers worked fewer hours than farmers. Evidence from the !Kung and Hadza."),
        L("The Prometheus myth", "Myth & Literature", ["tc","ge","gm"], "Stolen fire as gift and curse; the first story about technology.")
      ],
      watch: [R("The Agricultural Revolution (and the Paleolithic before it)", "Crash Course World History"), R("How Did Humans Discover Fire?", "PBS Eons"), R("When Did Humans Start Making Stone Tools?", "PBS Eons"), R("The Paleolithic Age", "Khan Academy")],
      listen: [R("The Paleolithic", "In Our Time (BBC)"), R("Prehistoric Britain", "The Rest Is History")],
      read: [R("Paleolithic", "World History Encyclopedia", "https://www.worldhistory.org/Paleolithic/"), R("Human Evolution Evidence: Stone Tools", "Smithsonian Human Origins Program", "https://humanorigins.si.edu/evidence/behavior/stone-tools")],
      homework: ["Try knapping a simple tool from soap or clay to understand flaking", "Begin book of choice under course material", "Read book of choice"]
    },
    {
      n: "2", title: "The Cognitive Revolution", focus: "Language, symbols and the birth of the human imagination (c. 100,000 – 40,000 years ago)",
      lessons: [
        L("The origin of language", "Linguistics", ["mc","lv"], "Gesture, song, grammar. Is language an instinct (Chomsky, Pinker) or a cultural invention?"),
        L("Blombos Cave & the first symbols", "Archaeology", ["ab","mc"], "Engraved ochre (c. 75,000 years ago) and shell beads: the earliest abstract designs."),
        L("The power of shared fictions", "Sociology", ["pj","mc"], "Gods, tribes, money: how imagined orders let strangers cooperate."),
        L("Human nature: good or wicked?", "Philosophy", ["ge","pj"], "Hobbes's 'nasty, brutish and short' versus Rousseau's peaceful savage, tested against the evidence.")
      ],
      watch: [R("When Did Humans Start Talking?", "PBS Eons"), R("The Origin of Language", "TED-Ed"), R("Sapiens: The Cognitive Revolution", "Yuval Noah Harari talk")],
      listen: [R("The Origins of Language", "In Our Time (BBC)"), R("The Origins of Art and Symbolism", "The Ancients (History Hit)")],
      read: [R("Blombos Cave", "Nature (Henshilwood et al., 2018)", "https://www.nature.com/articles/s41586-018-0514-3"), R("Behavior: The Origins of Symbolic Behavior", "Smithsonian Human Origins Program", "https://humanorigins.si.edu/evidence/behavior")],
      homework: ["Invent five symbols that could communicate an idea without words", "Read book of choice"]
    },
    {
      n: "3", title: "Cave Art, Ritual & the First Beliefs", focus: "The first art galleries and the origins of religion",
      lessons: [
        L("Chauvet, Lascaux & Altamira", "Art History", ["ab","mm"], "Painted horses, lions and bison 36,000–17,000 years old. What were they for?"),
        L("Sulawesi & the oldest figurative art", "Art History", ["ab","kn"], "A pig painting in Indonesia over 45,000 years old shows art was not only a European story."),
        L("Burial & the birth of religion", "Religion", ["mm","gm"], "Grave goods, red ochre, Sungir's beaded burials: the first beliefs about death."),
        L("Shamanism & animism", "Religion / Anthropology", ["nb","mc","gm"], "Spirits in animals, rivers and mountains; the shaman as healer and guide."),
        L("Venus figurines", "Art / Anthropology", ["ab","lv","gm"], "The Venus of Willendorf and Hohle Fels: fertility, beauty or self-portrait?"),
        L("The first gods? Goddesses, shamans and temples", "Religion / Archaeology", ["gm","mm","kn"], "Was there a prehistoric Great Mother Goddess? Were cave painters shamans? Was Göbekli Tepe a temple? How archaeologists argue about belief from objects that cannot speak.")
      ],
      watch: [R("Cave of Forgotten Dreams (trailer & clips)", "Werner Herzog"), R("Lascaux Cave Paintings", "Smarthistory"), R("Prehistoric Art", "Khan Academy / Smarthistory"), R("Why Did Early Humans Make Art?", "TED-Ed")],
      listen: [R("Cave Art", "In Our Time (BBC)"), R("The Origins of Religion", "Philosophize This!")],
      read: [R("Lascaux Cave", "World History Encyclopedia", "https://www.worldhistory.org/Lascaux_Cave/"), R("Chauvet Cave", "UNESCO World Heritage Centre", "https://whc.unesco.org/en/list/1426/"), R("Paleolithic Art, an introduction", "Smarthistory", "https://smarthistory.org/paleolithic-art-an-introduction/"), R("Mother goddess", "Encyclopaedia Britannica", "https://www.britannica.com/topic/mother-goddess")],
      homework: ["Create a 'cave painting' of something you'd want people 30,000 years from now to know about you", "Read book of choice", "Write a short case for and against calling the Venus of Willendorf a goddess"]
    },
    {
      n: "4", title: "The Mesolithic: After the Ice", focus: "A warming world, new tools and the first settled villages (c. 10,000 – 8000 BC)",
      lessons: [
        L("The end of the Ice Age", "Earth Science", ["nb"], "Melting glaciers, rising seas, Doggerland swallowed by the North Sea."),
        L("Microliths, bows and canoes", "Technology", ["tc"], "Smaller, sharper tools; the bow and arrow; dugout canoes."),
        L("Star Carr & Lepenski Vir", "Archaeology", ["mm","ab"], "Antler headdresses and sculpted river-fish faces: Mesolithic ritual life."),
        L("The first wars?", "Archaeology / Ethics", ["wp","ge"], "Jebel Sahaba and Nataruk: evidence of organized violence among hunter-gatherers.")
      ],
      watch: [R("Doggerland: The Lost Land Under the North Sea", "Smithsonian Channel"), R("What Was the Mesolithic?", "History Time"), R("The Mesolithic Period Explained", "World History Encyclopedia")],
      listen: [R("Doggerland", "In Our Time (BBC)"), R("Doggerland & the Mesolithic", "The Ancients (History Hit)")],
      read: [R("Mesolithic", "World History Encyclopedia (Stone Age)", "https://www.worldhistory.org/Stone_Age/"), R("Star Carr", "University of York archaeology", "https://www.york.ac.uk/research/themes/star-carr/")],
      homework: ["Map the coastline of the world 12,000 years ago vs today", "Read book of choice"]
    },
    {
      n: "5", title: "The Neolithic Revolution", focus: "Farming begins in several places at once (c. 10,000 – 5000 BC)",
      lessons: [
        L("Domestication", "Biology / Archaeology", ["nb","tc"], "Wheat, barley, rice, maize, dogs, sheep, cattle: how humans and species changed each other."),
        L("Independent centers of farming", "Geography", ["kn","nb"], "The Fertile Crescent, China's Yangtze & Yellow Rivers, Mesoamerica, the Andes, New Guinea."),
        L("Disease, diet & 'the worst mistake'", "Anthropology", ["kn","ec"], "Jared Diamond's essay and the evidence from skeletons: shorter, sicker farmers."),
        L("Cain and Abel", "Religion & Literature", ["ge","gm"], "Farmer kills herder: the Bible's first murder as a memory of the farming revolution?")
      ],
      watch: [R("The Agricultural Revolution", "Crash Course World History"), R("The Neolithic Revolution", "History Matters"), R("The Neolithic Revolution", "Khan Academy"), R("Why Did Humans Start Farming?", "TED-Ed")],
      listen: [R("The Neolithic Revolution", "In Our Time (BBC)"), R("Against the Grain with James C. Scott", "New Books Network")],
      read: [R("Neolithic Revolution", "World History Encyclopedia", "https://www.worldhistory.org/article/1937/dynamics-of-the-neolithic-revolution/"), R("The Worst Mistake in the History of the Human Race", "Jared Diamond, Discover Magazine (1987)", "https://www.discovermagazine.com/the-worst-mistake-in-the-history-of-the-human-race-12157"), R("Neolithic Revolution", "World History Encyclopedia", "https://www.worldhistory.org/article/1937/dynamics-of-the-neolithic-revolution/")],
      homework: ["Grow something from seed and keep a journal: what would it take to feed yourself for a year?", "Read book of choice"]
    },
    {
      n: "6", title: "Villages, Monuments & the First Inequality", focus: "Göbekli Tepe, Çatalhöyük, Stonehenge, and the rise of property (c. 9500 – 3000 BC)",
      lessons: [
        L("Göbekli Tepe & sacred places", "Archaeology", ["mm","ab","gm"], "The world's oldest known monumental site (c. 9500 BC): did temples come before farms?"),
        L("Çatalhöyük", "Archaeology", ["lv","pj"], "A town of thousands with no streets and few signs of rulers. A more equal society?"),
        L("Stonehenge & megaliths", "Archaeology / Astronomy", ["kn","nb","ab"], "Solstice alignments and the people who moved bluestones from Wales."),
        L("Property, surplus & inequality", "Economics / Philosophy", ["ec","pj","ge"], "Rousseau's claim that private property was the root of evil; the first elites."),
        L("Ötzi the Iceman", "Archaeology / Forensics", ["kn","wp"], "A 5,300-year-old murder mystery frozen in the Alps.")
      ],
      watch: [R("Göbekli Tepe: The World's First Temple?", "History Time"), R("Çatalhöyük", "Smarthistory"), R("The Mystery of Stonehenge", "English Heritage"), R("Ötzi the Iceman", "National Geographic")],
      listen: [R("Göbekli Tepe", "The Ancients (History Hit)"), R("Stonehenge", "In Our Time (BBC)")],
      read: [R("Göbekli Tepe", "World History Encyclopedia", "https://www.worldhistory.org/G%C3%B6bekli_Tepe/"), R("Çatalhöyük", "UNESCO World Heritage Centre", "https://whc.unesco.org/en/list/1405/"), R("Stonehenge", "English Heritage", "https://www.english-heritage.org.uk/visit/places/stonehenge/")],
      homework: ["Hold a debate with yourself: was farming progress? Write both opening statements", "Read book of choice"]
    }
  ],
  books: [
    B("Sapiens: A Brief History of Humankind", "Yuval Noah Harari", "2011", ["kn","pj","tc"], "A sweeping overview; Parts 1–2 cover this whole era (read critically).", "core"),
    B("The Dawn of Everything", "David Graeber & David Wengrow", "2021", ["pj","ec"], "Challenges the idea that farming inevitably led to kings and inequality.", "core"),
    B("Guns, Germs, and Steel", "Jared Diamond", "1997", ["tc","pj","nb"], "Why did farming arise where it did, and what followed?", "core"),
    B("Catching Fire: How Cooking Made Us Human", "Richard Wrangham", "2009", ["tc","nb"], "A bold hypothesis about fire and the human brain.", "core"),
    B("Against the Grain", "James C. Scott", "2017", ["pj","ec"], "A deep history of the earliest states and why people resisted them.", "deep"),
    B("The Hero with a Thousand Faces", "Joseph Campbell", "1949", ["mm","mc","ab","gm"], "The patterns underneath world mythology.", "classic"),
    B("Discourse on Inequality", "Jean-Jacques Rousseau", "1755", ["pj","ge","ec"], "'The first man who, having enclosed a piece of ground, bethought himself of saying This is mine...'", "classic"),
    B("Genesis 2–4 (Eden, the Fall, Cain & Abel)", "Hebrew Bible", "c. 6th c. BCE (compiled)", ["ge","mm","gm"], "A memory of the move from foraging to farming, and the first stories of sin and murder.", "classic"),
    B("Aesop's Fables", "Aesop (attributed)", "c. 6th c. BCE (oral, far older)", ["ge","pj"], "The oldest kind of moral story: animals teaching right and wrong.", "classic"),
    B("Humankind: A Hopeful History", "Rutger Bregman", "2019", ["ge","pj"], "Argues humans are basically decent; a debate partner for Hobbes.", "core"),
    B("The Clan of the Cave Bear", "Jean M. Auel", "1980", ["lv","mc"], "Novel imagining life between Neanderthals and Homo sapiens.", "novel"),
    B("The Inheritors", "William Golding", "1955", ["ge","mc"], "Golding (Lord of the Flies) tells the end of the Neanderthals from their side.", "novel"),
    B("Wolf Brother", "Michelle Paver", "2004", ["nb","lv"], "A boy and a wolf cub in a richly researched Mesolithic forest world.", "novel"),
    B("The Storytelling Animal", "Jonathan Gottschall", "2012", ["mc","ab"], "Why the human brain is built for stories.", "core"),
    B("The Language of the Goddess", "Marija Gimbutas", "1989", ["gm","lv","ab"], "The famous (and much-criticized) case that Old Europe worshipped a Great Goddess. Read it alongside its critics.", "deep"),
    B("The Mind in the Cave", "David Lewis-Williams", "2002", ["gm","mc","ab"], "The shamanic, altered-states theory of cave art, argued by its leading champion.", "deep")
  ],
  materials: {
    documentaries: [R("Cave of Forgotten Dreams", "Werner Herzog (2010)"), R("Walking with Cavemen", "BBC (2003)"), R("The Day the World Took Off: Episode 1", "Channel 4"), R("Origins: The Journey of Humankind", "National Geographic")],
    channels: [R("PBS Eons", "YouTube"), R("Smarthistory", "YouTube"), R("History Time", "YouTube"), R("Crash Course World History", "YouTube")],
    tools: [R("Lascaux virtual tour", "French Ministry of Culture (archeologie.culture.gouv.fr/lascaux)"), R("Smithsonian Human Origins Program", "humanorigins.si.edu"), R("ChronoZoom timeline", "ChronoZoom")]
  },
  studyGuide: {
    concepts: [
      C("Three-Age System", "Prehistory divided by tool material: Stone, Bronze, Iron (stone subdivided into Paleolithic, Mesolithic, Neolithic)."),
      C("Paleolithic", "Old Stone Age (2.6 million – 10,000 BC): stone tools, hunter-gatherers, cave art."),
      C("Mesolithic", "Middle Stone Age (10,000 – 8000 BC): microliths, post-glacial foraging, transition to farming."),
      C("Neolithic", "New Stone Age (8000 – 3000 BC): farming, polished stone, villages, pottery."),
      C("Cognitive Revolution", "Emergence of symbolic thought, complex language and art, roughly 70,000 years ago."),
      C("Neolithic Revolution", "The shift from foraging to farming, beginning around 10,000 BC in the Fertile Crescent."),
      C("Domestication", "Selective breeding of plants and animals until they depend on humans."),
      C("Surplus", "Food beyond immediate needs; enables trade, specialists and elites."),
      C("Radiocarbon dating", "Measuring carbon-14 decay to date organic material up to ~50,000 years old."),
      C("Stratigraphy", "Reading layers of soil; deeper layers are usually older."),
      C("Animism", "Belief that animals, places and natural objects have spirits."),
      C("Megalith", "A large stone used to build a monument, such as Stonehenge."),
      C("Fertile Crescent", "The arc of land from the Nile to the Tigris and Euphrates where early farming began."),
      C("Mother goddess hypothesis", "The contested idea that prehistoric peoples worshipped a single Great Goddess of fertility, based mainly on female figurines."),
      C("Shamanistic theory of cave art", "David Lewis-Williams's argument that some cave images record visions seen in trance by ritual specialists; influential but debated.")
    ],
    timeline: [
      T("3.3 million years ago", "Earliest known stone tools (Lomekwi, Kenya)"),
      T("2.6 million years ago", "Paleolithic Age begins: Oldowan stone tools; hunter-gatherers"),
      T("1.76 million years ago", "Acheulean hand axes"),
      T("c. 1 million years ago", "Controlled use of fire (Wonderwerk Cave)"),
      T("c. 300,000 years ago", "Homo sapiens in Africa (Jebel Irhoud)"),
      T("c. 75,000 years ago", "Blombos Cave engraved ochre"),
      T("c. 70,000 years ago", "Cognitive Revolution: language, art and complex societies"),
      T("c. 65,000–50,000 years ago", "Humans reach Australia"),
      T("c. 45,500 years ago", "Sulawesi pig painting, among the oldest figurative art"),
      T("c. 36,000 years ago", "Chauvet Cave paintings"),
      T("c. 35,000–40,000 years ago", "Venus of Hohle Fels carved from mammoth ivory, the oldest undisputed figurine of a human body"),
      T("c. 30,000 years ago", "Venus of Willendorf carved from oolite stone (a 2022 study traced the stone to northern Italy)"),
      T("c. 17,000 years ago", "Lascaux Cave paintings"),
      T("10,000 BC", "Mesolithic Age begins: transition to farming"),
      T("c. 10,000 BC", "Neolithic Revolution: agriculture begins in the Fertile Crescent"),
      T("c. 9500 BC", "Göbekli Tepe built"),
      T("8000 BC", "Neolithic Age begins"),
      T("c. 7400 BC", "Çatalhöyük settled"),
      T("c. 7000 BC", "Rice farming in the Yangtze valley; Mehrgarh in South Asia"),
      T("c. 3300 BC", "Ötzi the Iceman dies in the Alps"),
      T("c. 3000 BC", "Stonehenge's first phase; end of the Neolithic as writing and bronze arrive"),
    ],
    people: [
      P("Mary & Louis Leakey", "Pioneered East African discoveries of early humans and their tools"),
      P("Jean-Marie Chauvet", "Co-discovered Chauvet Cave in 1994"),
      P("Klaus Schmidt", "Excavated Göbekli Tepe from 1995"),
      P("V. Gordon Childe", "Coined the term 'Neolithic Revolution'"),
      P("Ian Hodder", "Led the modern excavations at Çatalhöyük"),
      P("Christopher Henshilwood", "Excavated Blombos Cave's engraved ochre"),
      P("Marshall Sahlins", "Argued foragers were the 'original affluent society'"),
      P("Jared Diamond", "Called agriculture 'the worst mistake in the history of the human race'"),
      P("Marija Gimbutas", "Archaeologist who argued Neolithic Europe worshipped a Great Goddess"),
      P("David Lewis-Williams", "Proposed that much rock and cave art is linked to shamanic trance")
    ],
    vocab: [
      C("Hominin", "Humans and their extinct close relatives"),
      C("Paleolithic", "Old Stone Age"),
      C("Mesolithic", "Middle Stone Age"),
      C("Neolithic", "New Stone Age"),
      C("Oldowan", "Earliest simple stone-tool tradition"),
      C("Acheulean", "Tool tradition defined by the teardrop hand axe"),
      C("Mousterian", "Stone-tool tradition associated with Neanderthals"),
      C("Microlith", "Tiny stone blade set into arrows or sickles"),
      C("Knapping", "Shaping stone by striking off flakes"),
      C("Flint", "Hard stone that fractures sharply, prized for tools"),
      C("Obsidian", "Volcanic glass used for very sharp blades and traded widely"),
      C("Hunter-gatherer", "Person who lives by foraging wild food"),
      C("Forager", "Another term for hunter-gatherer"),
      C("Nomadic", "Moving from place to place seasonally"),
      C("Sedentary", "Living in one place year-round"),
      C("Band", "Small kin-based foraging group of about 25–50 people"),
      C("Tribe", "Larger group linked by kinship and shared identity"),
      C("Chiefdom", "Society ruled by a hereditary leader with some inequality"),
      C("Ochre", "Red or yellow earth pigment used in art and burial"),
      C("Petroglyph", "Image carved into rock"),
      C("Pictograph", "Image painted on rock"),
      C("Venus figurine", "Small Paleolithic female statuette"),
      C("Grave goods", "Objects buried with the dead"),
      C("Shaman", "Spiritual healer believed to contact the spirit world"),
      C("Animism", "Belief that nature is full of spirits"),
      C("Totem", "Animal or object symbolizing a group"),
      C("Ritual", "Formal repeated act with symbolic meaning"),
      C("Myth", "Sacred story explaining origins or meaning"),
      C("Cognitive Revolution", "Emergence of symbolic thought and language"),
      C("Domestication", "Breeding wild species to depend on humans"),
      C("Neolithic Revolution", "Transition from foraging to farming"),
      C("Fertile Crescent", "Arc of early farming land in the Middle East"),
      C("Emmer wheat", "One of the first domesticated grains"),
      C("Pastoralism", "Way of life based on herding animals"),
      C("Slash-and-burn", "Clearing land by cutting and burning vegetation"),
      C("Surplus", "Extra food beyond immediate need"),
      C("Specialization", "People doing distinct jobs beyond food production"),
      C("Social stratification", "Division of society into ranked classes"),
      C("Megalith", "Large stone used in a monument"),
      C("Dolmen", "Tomb of upright stones topped by a capstone"),
      C("Henge", "Circular earthwork, often with stones or timber posts"),
      C("Midden", "Ancient trash heap, rich in archaeological evidence"),
      C("Artifact", "Object made or used by humans"),
      C("Stratigraphy", "Study of soil layers to determine sequence"),
      C("Radiocarbon dating", "Dating organic remains through carbon-14 decay"),
      C("Excavation", "Systematic digging of an archaeological site"),
      C("Doggerland", "Land bridge between Britain and Europe drowned c. 6500 BC"),
      C("Pottery", "Fired clay vessels, a hallmark of many Neolithic cultures"),
      C("Mother goddess", "Hypothetical prehistoric Great Goddess of fertility and life"),
      C("Entoptic images", "Geometric patterns the brain produces in altered states, cited in shaman theories of cave art"),
      C("Sanctuary", "Sacred place set apart for ritual or worship")
    ]
  },
  finalExam: {
    documentaries: [R("Cave of Forgotten Dreams", "Werner Herzog"), R("Walking with Cavemen", "BBC"), R("Secrets of Stonehenge", "NOVA (PBS)"), R("Iceman Reborn", "NOVA (PBS)")],
    essays: [
      "Was the Neolithic Revolution humanity's greatest achievement or 'the worst mistake'? Use evidence from at least two sites.",
      "Hobbes or Rousseau: what does prehistoric evidence suggest about human nature and the origins of violence and inequality?",
      "Why did humans make art 40,000 years ago? Argue for one interpretation of cave art and answer an objection."
    ],
    fieldTrips: [
      F("Burke Museum of Natural History and Culture", "University of Washington, Seattle", "Archaeology collections, Pacific Northwest Native cultures and visible working labs."),
      F("Suquamish Museum", "Suquamish, WA", "Coast Salish history and thousands of years of Indigenous life on Puget Sound."),
      F("Tilth Alliance / a local farm or community garden", "Seattle area", "See seed saving, grain growing and domestication first-hand."),
      F("Hibulb Cultural Center", "Tulalip, WA", "Coast Salish history from deep time to today, including traditional foraging knowledge.")
    ]
  },
  projects: {
    art: ["Paint a cave wall scene with natural pigments (charcoal, clay, berries)", "Make hand stencils by blowing paint around your hand like Sulawesi and Chauvet artists", "Sculpt a Venus figurine or animal from clay"],
    handsOn: ["Grow a small plot of wheat or barley and grind it by hand", "Build a model of Çatalhöyük with rooftop entrances", "Make a string timeline from 2.6 million years ago to 3000 BC (1 cm = 1,000 years)"],
    writing: ["Write a journal entry as a hunter-gatherer the first year your band plants seeds", "Write your own creation myth for the cave you painted", "Compare a forager's day and a Neolithic farmer's day"]
  },
  extraCredit: ["Research the Clovis vs pre-Clovis debate about when people reached the Americas", "Investigate the Monte Verde site in Chile", "Read about the Hadza of Tanzania, one of the last foraging peoples", "Learn about the 'Stoned Ape' and other controversial theories of the Cognitive Revolution, and why most scientists reject them"],
  bestCombo: "Watch Crash Course's Agricultural Revolution, read Sapiens Parts 1–2, watch Cave of Forgotten Dreams, and visit the Burke Museum."
});
