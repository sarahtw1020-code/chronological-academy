// ============================================================
//  ERA 5 — CENOZOIC (Age of Mammals & Humans)
// ============================================================
COURSES.push({
  id: "cenozoic", n: 5,
  title: "Cenozoic", subtitle: "Age of Mammals & Humans",
  span: "66 million years ago – present",
  disciplines: "Paleontology • Primatology • Anthropology • Climate Science",
  question: "What makes us human, and how did we get here?",
  overview: "With the dinosaurs gone, mammals diversify into whales, bats, horses and primates. Grasslands spread, the climate cools, and ice ages begin. Around 7 million years ago our lineage splits from the chimpanzees'. Our ancestors walk upright, make stone tools, master fire and leave Africa. Homo sapiens appears about 300,000 years ago and shares the world with Neanderthals and Denisovans. By 70,000 years ago the Cognitive Revolution brings language, art and complex societies.",
  objectives: [
    "Describe the Paleogene, Neogene and Quaternary periods and the major changes in climate and life in each.",
    "Explain the adaptive radiation of mammals after the K–Pg extinction, including the evolution of whales and horses.",
    "Explain how climate change (cooling, grasslands, ice ages) shaped evolution in the Cenozoic.",
    "Describe primate traits and social behavior, drawing on field studies of chimpanzees, bonobos and other apes.",
    "Outline the hominin lineage from early ancestors (Sahelanthropus, Ardipithecus, Australopithecus) to Homo sapiens.",
    "Explain the significance of bipedalism, stone tools, fire and larger brains in human evolution.",
    "Describe Neanderthals, Denisovans and other human species, and evidence of interbreeding from ancient DNA.",
    "Explain the Out of Africa model and how humans spread across the globe.",
    "Describe the Cognitive Revolution and the emergence of language, art and symbolic thought.",
    "Analyze philosophical debates about human nature (Hobbes vs Rousseau) in light of evidence from primatology and anthropology."
  ],
  weeks: [
    {
      n: "1", title: "The Age of Mammals Begins",
      focus: "Paleogene Period (66–23 mya): mammals diversify",
      lessons: [
        L("Mammals inherit the Earth", "Biology", ["nb"], "Adaptive radiation after the asteroid: from shrew-sized survivors to giants within a few million years."),
        L("Mammals: milk, fur and big brains", "Biology", ["nb","lv"], "Parental care as an evolutionary strategy. The roots of love?"),
        L("Whales walked", "Evolutionary Biology", ["kn","nb"], "Pakicetus to Ambulocetus to Basilosaurus: one of the best-documented transitions in the fossil record."),
        L("The PETM: an ancient warming", "Climate Science", ["nb","tc"], "The Paleocene–Eocene Thermal Maximum (~56 mya): a rapid carbon release and global warming, an analogue for today."),
        L("Animals in early human art", "Art", ["ab"], "Why mammals dominate cave paintings (horses, bison, lions): a preview of the Cognitive Revolution.")
      ],
      watch: [
        R("After the Dinosaurs: The Rise of Mammals", "PBS Eons"),
        R("When Whales Walked", "PBS Eons"),
        R("The Paleocene-Eocene Thermal Maximum", "PBS Eons"),
        R("Walking with Beasts – 'New Dawn'", "BBC")
      ],
      listen: [
        R("Cenozoic mammal episodes", "Palaeocast"),
        R("Whale evolution", "BBC Earth Podcast")
      ],
      read: [
        R("The Paleogene Period", "UCMP (Paleocene Epoch)", "https://ucmp.berkeley.edu/tertiary/pal.html"),
        R("The Evolution of Whales", "Smithsonian Ocean", "https://ocean.si.edu/through-time/evolution/whales-returned-sea"),
        R("The PETM", "NOAA Climate.gov", "https://www.climate.gov/news-features/features/models-and-fossils-face-over-one-hottest-periods-earths-history")
      ],
      homework: [
        "Draw the whale evolution sequence and label what changed at each step.",
        "Read book of choice."
      ]
    },
    {
      n: "2", title: "Grasslands, Ice & Giants",
      focus: "Neogene (23–2.6 mya) and Quaternary (2.6 mya – present): cooling, ice ages and megafauna",
      lessons: [
        L("The spread of grasslands", "Ecology", ["nb"], "Cooling and drying climates; horses evolve teeth and legs for open plains."),
        L("The ice ages", "Climate Science", ["nb","kn"], "Milankovitch cycles: how Earth's orbit drives glacial and interglacial periods."),
        L("Megafauna", "Paleontology", ["nb","ge"], "Mammoths, mastodons, saber-toothed cats, giant ground sloths. Did humans cause their extinction?"),
        L("Washington's Ice Age Floods", "Geology", ["nb","kn"], "J Harlen Bretz's 'outrageous hypothesis' (1920s) that cataclysmic floods carved eastern Washington's Channeled Scablands, ridiculed for decades and then proven right."),
        L("Ice in myth", "Myth & Literature", ["ab","mm"], "Norse Ginnungagap and the frost giants; winter as a symbol of death and rebirth.")
      ],
      watch: [
        R("Walking with Beasts", "BBC"),
        R("The Ice Age Floods", "Nick Zentner (Central Washington University)"),
        R("Why Do We Have Ice Ages? (Milankovitch Cycles)", "PBS Eons"),
        R("What Killed the Megafauna?", "PBS Eons")
      ],
      listen: [
        R("Ice Ages", "BBC In Our Time"),
        R("Megafauna episodes", "Palaeocast")
      ],
      read: [
        R("Ice Age Floods National Geologic Trail", "National Park Service", "https://www.nps.gov/iafl/index.htm"),
        R("Milankovitch Cycles", "NASA Science", "https://science.nasa.gov/science-research/earth-science/milankovitch-orbital-cycles-and-their-role-in-earths-climate/"),
        R("Columbian Mammoth: Washington's State Fossil", "Burke Museum", "https://www.burkemuseum.org/news/diggin-south-lake-union-mammoth")
      ],
      homework: [
        "Map the path of the Missoula Floods across Washington.",
        "Read book of choice."
      ]
    },
    {
      n: "3", title: "Primates & Our Closest Relatives",
      focus: "What made primates, and then apes, different?",
      lessons: [
        L("Primate origins & traits", "Biology", ["nb"], "Grasping hands, forward-facing eyes, big brains, long childhoods."),
        L("Primate societies", "Primatology", ["lv","pj","mc"], "Jane Goodall's chimpanzees, Frans de Waal's bonobos: politics, empathy and violence before humans."),
        L("The Gombe Chimpanzee War", "Primatology / Ethics", ["wp","ge"], "Goodall's 1970s observation of lethal intergroup violence. Is war older than humanity?"),
        L("Animal minds", "Philosophy", ["mc","ge"], "Do animals think, feel, or have morals? Descartes vs Darwin vs modern science."),
        L("Trimates", "History of Science", ["kn","pj"], "Goodall, Dian Fossey and Birute Galdikas, sent by Louis Leakey, transformed primatology.")
      ],
      watch: [
        R("Jane (2017 documentary)", "National Geographic"),
        R("Primate Evolution", "PBS Eons"),
        R("Bonobos: Make Love Not War", "BBC Earth"),
        R("Moral Behavior in Animals (TED Talk)", "Frans de Waal / TED")
      ],
      listen: [
        R("Jane Goodall: The Hopecast", "Jane Goodall Institute"),
        R("Primate intelligence", "Big Picture Science")
      ],
      read: [
        R("Chimpanzees", "Jane Goodall Institute", "https://janegoodall.org/chimpanzees/fast-facts"),
        R("Primate Behavior", "Smithsonian Human Origins Program", "https://humanorigins.si.edu/evidence/behavior/primate-behavior"),
        R("Bonobos", "World Wildlife Fund", "https://www.worldwildlife.org/species/bonobo/")
      ],
      homework: [
        "Observe an animal (pet, bird, squirrel, or zoo primate) for 30 minutes and keep a field journal like Goodall.",
        "Read book of choice."
      ]
    },
    {
      n: "4", title: "Walking Upright: The First Hominins",
      focus: "7–2.8 million years ago: early human ancestors",
      lessons: [
        L("The split from chimpanzees", "Anthropology", ["nb"], "Sahelanthropus (~7 mya), Ardipithecus ('Ardi', ~4.4 mya)."),
        L("Lucy & the Laetoli footprints", "Anthropology", ["kn","nb"], "Australopithecus afarensis: Lucy (~3.2 mya, found 1974) and 3.6-million-year-old footprints made by individuals walking side by side."),
        L("Why walk on two legs?", "Biology", ["nb"], "Hypotheses: energy efficiency, carrying, seeing over grass, cooling."),
        L("The first stone tools", "Archaeology", ["tc"], "Lomekwi (3.3 mya) and Oldowan tools (2.6 mya). Technology older than our genus."),
        L("Origin stories compared", "Religion & Myth", ["mm","nb"], "Genesis's Adam and Eve, Prometheus shaping humans from clay, the Maya Popol Vuh, and the scientific account. What does each say about human dignity?")
      ],
      watch: [
        R("The First Hominins", "PBS Eons"),
        R("Lucy: Our Ancestor", "Smithsonian Channel"),
        R("Human Evolution", "Crash Course Big History"),
        R("Walking with Cavemen – 'First Ancestors'", "BBC")
      ],
      listen: [
        R("Human Evolution", "BBC In Our Time"),
        R("Lucy and Donald Johanson", "Big Picture Science")
      ],
      read: [
        R("What Does It Mean to Be Human?", "Smithsonian Human Origins Program", "https://humanorigins.si.edu/"),
        R("Lucy's Story", "Institute of Human Origins, Arizona State University", "https://iho.asu.edu/node/15"),
        R("Laetoli Footprints", "Smithsonian Human Origins Program", "https://humanorigins.si.edu/evidence/behavior/footprints/laetoli-footprint-trails")
      ],
      homework: [
        "Make a footprint trail in sand or wet paint and analyze stride length like the Laetoli team.",
        "Read book of choice."
      ]
    },
    {
      n: "5", title: "The Genus Homo: Tools, Fire & Migration",
      focus: "2.8 million – 300,000 years ago: bigger brains, fire, and Out of Africa",
      lessons: [
        L("Homo habilis & Homo erectus", "Anthropology", ["nb","tc"], "Genus Homo appears ~2.8 mya. Homo erectus (~1.9 mya) with human-like proportions spreads across Africa and Asia."),
        L("Fire & cooking", "Archaeology / Biology", ["tc","lv"], "Evidence for controlled fire by ~1 million years ago. Richard Wrangham's cooking hypothesis; fire as the first gathering place."),
        L("Acheulean hand axes", "Archaeology / Art", ["tc","ab"], "Symmetrical tools made for over a million years. Were they also beautiful?"),
        L("The Prometheus myth", "Myth & Literature", ["tc","ge"], "Stolen fire as gift and curse; the first story about technology."),
        L("Human nature: good or wicked?", "Philosophy", ["ge","pj"], "Hobbes's 'nasty, brutish and short' vs Rousseau's 'noble savage', and what archaeology says.")
      ],
      watch: [
        R("Homo erectus", "PBS Eons"),
        R("How Fire Made Us Human", "PBS Eons"),
        R("Walking with Cavemen – 'Blood Brothers' & 'Savage Family'", "BBC"),
        R("Human Evolution", "SciShow")
      ],
      listen: [
        R("Fire", "BBC In Our Time"),
        R("Richard Wrangham on cooking", "Big Picture Science")
      ],
      read: [
        R("Homo erectus", "Smithsonian Human Origins Program", "https://humanorigins.si.edu/evidence/human-fossils/species/homo-erectus"),
        R("Early Fire Use", "Smithsonian Human Origins Program", "https://humanorigins.si.edu/evidence/behavior/hearths-shelters"),
        R("Hobbes and Rousseau on Human Nature", "Stanford Encyclopedia of Philosophy (social contract entries)", "https://plato.stanford.edu/entries/contractarianism/")
      ],
      homework: [
        "Hold a debate with yourself: Hobbes vs Rousseau on human nature. Write both opening statements.",
        "Read book of choice."
      ]
    },
    {
      n: "6", title: "Homo sapiens & Our Lost Cousins",
      focus: "300,000–70,000 years ago: modern humans, Neanderthals, Denisovans and the Cognitive Revolution",
      lessons: [
        L("Homo sapiens appears", "Anthropology", ["nb","kn"], "Jebel Irhoud, Morocco (~300,000 years ago): the oldest known Homo sapiens fossils."),
        L("Other humans", "Anthropology", ["mc","lv"], "Neanderthals, Denisovans, Homo floresiensis ('hobbits'), Homo naledi. Neanderthals coexisted with modern humans ~200,000–40,000 years ago."),
        L("Ancient DNA", "Genetics", ["kn"], "Svante Paabo's Nobel-winning work (2022): most non-Africans carry ~1–2% Neanderthal DNA."),
        L("The Cognitive Revolution", "Anthropology / Linguistics", ["mc","ab"], "~70,000 years ago: language, art and complex societies develop. Blombos Cave ochre engravings."),
        L("What makes us human?", "Philosophy", ["mm","mc","ge"], "Language, morality, imagination, culture, or something else? Compare answers from Aristotle, Darwin and modern science.")
      ],
      watch: [
        R("Neanderthals", "PBS Eons"),
        R("Who Were the Denisovans?", "PBS Eons"),
        R("Svante Paabo's Nobel Lecture", "Nobel Prize"),
        R("Unknown: Cave of Bones (Homo naledi)", "Netflix")
      ],
      listen: [
        R("Neanderthals", "BBC In Our Time"),
        R("Ancient DNA", "Science Vs / Big Picture Science")
      ],
      read: [
        R("Homo sapiens", "Smithsonian Human Origins Program", "https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens"),
        R("Neanderthals", "Natural History Museum, London", "https://www.nhm.ac.uk/discover/who-were-the-neanderthals.html"),
        R("The Nobel Prize in Physiology or Medicine 2022 (popular summary)", "NobelPrize.org", "https://www.nobelprize.org/prizes/medicine/2022/press-release/")
      ],
      homework: [
        "Create a human family 'bush' chart showing which species overlapped in time.",
        "Read book of choice.",
        "Study for final exam."
      ]
    }
  ],
  books: [
    B("Sapiens: A Brief History of Humankind", "Yuval Noah Harari", "2011", ["kn","pj","tc"], "A sweeping overview; Part 1 covers this era. Read critically."),
    B("Your Inner Fish", "Neil Shubin", "2008", ["nb","kn"], "If you didn't read it in the Paleozoic, read it now."),
    B("Catching Fire: How Cooking Made Us Human", "Richard Wrangham", "2009", ["tc","nb"], "A bold hypothesis about fire and the human brain."),
    B("In the Shadow of Man", "Jane Goodall", "1971", ["lv","nb"], "Goodall's first years among the chimpanzees of Gombe.", "classic"),
    B("Chimpanzee Politics", "Frans de Waal", "1982", ["pj","mc"], "Power, alliances and reconciliation in a chimp colony."),
    B("Neanderthal Man: In Search of Lost Genomes", "Svante Paabo", "2014", ["kn"], "The Nobel laureate's story of sequencing Neanderthal DNA."),
    B("The Descent of Man", "Charles Darwin", "1871", ["kn","ge","mc"], "Darwin applies evolution to humans, including the origins of morality.", "classic"),
    B("Humankind: A Hopeful History", "Rutger Bregman", "2019", ["ge","pj"], "Argues humans are basically decent. A great debate partner for Hobbes."),
    B("The Clan of the Cave Bear", "Jean M. Auel", "1980", ["lv","mc"], "Novel imagining life between Neanderthals and Homo sapiens.", "novel"),
    B("The Jungle Book", "Rudyard Kipling", "1894", ["nb","pj"], "Classic tales of animal 'law' and a human child among beasts.", "novel")
  ],
  materials: {
    documentaries: [
      R("Walking with Beasts", "BBC"),
      R("Walking with Cavemen", "BBC"),
      R("Jane (2017)", "National Geographic"),
      R("Becoming Human (NOVA)", "PBS"),
      R("Unknown: Cave of Bones", "Netflix")
    ],
    channels: [
      R("PBS Eons", "YouTube"),
      R("Nick Zentner – Washington geology", "YouTube"),
      R("Crash Course Big History", "YouTube"),
      R("Smithsonian Human Origins Program", "Website"),
      R("Palaeocast", "Podcast"),
      R("BBC In Our Time", "Podcast")
    ],
    tools: [
      R("Smithsonian Human Origins: 3D fossil collection", "Smithsonian"),
      R("Ancient Earth Globe", "Dinosaur Pictures / Ian Webster"),
      R("Ice Age Floods interactive map", "Ice Age Floods Institute")
    ]
  },
  studyGuide: {
    concepts: [
      C("Mammalian Radiation", "After the K–Pg extinction mammals diversified to fill vacant niches."),
      C("Climate Cooling", "The Cenozoic cooled from a warm Eocene to the ice ages, shaping evolution."),
      C("Milankovitch Cycles", "Changes in Earth's orbit and tilt drive the timing of ice ages."),
      C("Megafaunal Extinction", "Loss of large Ice Age mammals, caused by climate change and human hunting in debated proportions."),
      C("Hominin", "Humans and all species on our side of the split from chimpanzees."),
      C("Bipedalism", "Walking upright on two legs: the earliest hominin trait."),
      C("Encephalization", "The increase in brain size relative to body size over human evolution."),
      C("Out of Africa", "Homo sapiens originated in Africa and spread worldwide, replacing and interbreeding with other humans."),
      C("Interbreeding", "Ancient DNA shows Homo sapiens mixed with Neanderthals and Denisovans."),
      C("Cognitive Revolution", "~70,000 years ago, language, art and complex societies emerged (some evidence is older)."),
      C("Cultural Evolution", "Learned behaviors and technologies accumulate and change across generations."),
      C("Human Nature Debate", "Hobbes (selfish, violent) vs Rousseau (peaceful, corrupted by society).")
    ],
    timeline: [
      T("66–23 million years ago", "Paleogene Period: mammals diversify"),
      T("~56 million years ago", "Paleocene–Eocene Thermal Maximum"),
      T("~50 million years ago", "Early whales (Pakicetus)"),
      T("23–2.6 million years ago", "Neogene Period: early hominins appear"),
      T("7 million years ago", "First human ancestors (Sahelanthropus)"),
      T("~3.2 million years ago", "Lucy (Australopithecus afarensis)"),
      T("3.3 million years ago", "Oldest known stone tools (Lomekwi)"),
      T("2.8 million years ago", "Genus Homo appears"),
      T("2.6 million years ago – present", "Quaternary Period: ice ages, humans"),
      T("~1.9 million years ago", "Homo erectus"),
      T("~1 million years ago", "Evidence of controlled fire"),
      T("300,000 years ago", "Homo sapiens evolve in Africa"),
      T("200,000–40,000 years ago", "Neanderthals coexist with humans"),
      T("70,000 years ago", "Cognitive Revolution: language, art and complex societies develop"),
      T("~20,000 years ago", "Last Glacial Maximum"),
      T("~18,000–15,000 years ago", "Ice Age (Missoula) Floods carve eastern Washington")
    ],
    people: [
      P("Mary & Louis Leakey", "Pioneering fossil hunters in East Africa; Laetoli footprints (Mary)."),
      P("Donald Johanson", "Discovered Lucy (1974)."),
      P("Raymond Dart", "Described the Taung Child, the first Australopithecus (1925)."),
      P("Jane Goodall", "Revolutionized understanding of chimpanzees, including tool use."),
      P("Dian Fossey", "Studied and protected mountain gorillas."),
      P("Frans de Waal", "Primate politics, empathy and the roots of morality."),
      P("Svante Paabo", "Sequenced the Neanderthal genome; 2022 Nobel Prize."),
      P("Lee Berger", "Discovered Homo naledi in South Africa."),
      P("J Harlen Bretz", "Proved the Ice Age Floods carved the Channeled Scablands.")
    ],
    vocab: [
      C("Cenozoic", "'New life' era, 66 million years ago to present."),
      C("Paleogene", "66–23 mya; mammals diversify."),
      C("Neogene", "23–2.6 mya; grasslands and early hominins."),
      C("Quaternary", "2.6 mya – present; ice ages and humans."),
      C("Pleistocene", "Ice-age epoch, 2.6 million – 11,700 years ago."),
      C("Holocene", "Current warm epoch since 11,700 years ago."),
      C("Mammal", "Warm-blooded vertebrate with hair that nurses its young."),
      C("Placental", "Mammal whose young develop in the womb with a placenta."),
      C("Marsupial", "Mammal whose young develop in a pouch."),
      C("Monotreme", "Egg-laying mammal (platypus, echidna)."),
      C("Adaptive Radiation", "Rapid diversification into many niches."),
      C("Megafauna", "Large animals, especially of the Ice Age."),
      C("Glacial Period", "Cold phase with expanded ice sheets."),
      C("Interglacial", "Warm phase between glacial periods."),
      C("Milankovitch Cycles", "Orbital variations that drive ice ages."),
      C("Channeled Scablands", "Eastern Washington landscape carved by Ice Age floods."),
      C("Primate", "Order including lemurs, monkeys, apes and humans."),
      C("Ape", "Tailless primates: gibbons, orangutans, gorillas, chimpanzees, bonobos, humans."),
      C("Hominid", "Great apes including humans."),
      C("Hominin", "Humans and extinct relatives after the split from chimps."),
      C("Bipedalism", "Walking on two legs."),
      C("Opposable Thumb", "Thumb that can touch the other fingers, enabling grip."),
      C("Australopithecus", "Genus of early bipedal hominins, including Lucy."),
      C("Homo habilis", "'Handy man', early member of genus Homo."),
      C("Homo erectus", "Long-lived human species that left Africa."),
      C("Homo neanderthalensis", "Neanderthals of Europe and western Asia."),
      C("Denisovan", "Archaic human known mainly from DNA and a few fossils in Asia."),
      C("Homo floresiensis", "Small-bodied human of Flores, Indonesia."),
      C("Homo naledi", "Small-brained human species from South Africa."),
      C("Homo sapiens", "Modern humans."),
      C("Oldowan", "Earliest widespread stone tool industry (~2.6 mya)."),
      C("Acheulean", "Hand-axe tool industry of Homo erectus."),
      C("Mousterian", "Tool industry associated with Neanderthals."),
      C("Knapping", "Shaping stone by striking it."),
      C("Encephalization", "Brain size increase relative to body size."),
      C("Ancient DNA", "Genetic material recovered from old remains."),
      C("Genome", "An organism's complete set of DNA."),
      C("Introgression", "Gene flow from one species into another through interbreeding."),
      C("Out of Africa", "Model of modern human origins in Africa followed by global dispersal."),
      C("Cognitive Revolution", "Emergence of symbolic thought, language and art."),
      C("Ochre", "Natural red pigment used in early art."),
      C("Culture", "Learned, shared behavior passed between generations."),
      C("Primatology", "Scientific study of primates."),
      C("Field Study", "Observing animals in their natural habitat."),
      C("Social Contract", "Philosophical idea that society arises from an agreement among individuals.")
    ]
  },
  finalExam: {
    documentaries: [
      R("Walking with Beasts", "BBC"),
      R("Walking with Cavemen", "BBC"),
      R("Becoming Human (NOVA)", "PBS"),
      R("Jane (2017)", "National Geographic")
    ],
    essays: [
      "What makes us human? Choose three traits and trace when and why each evolved.",
      "Hobbes or Rousseau? Use evidence from primatology and human evolution to judge their views of human nature.",
      "Explain how climate change shaped human evolution, and what that suggests about our future."
    ],
    fieldTrips: [
      F("Burke Museum of Natural History and Culture", "University of Washington, Seattle", "See the Columbian mammoth (Washington's state fossil), mastodon remains, and human origins displays."),
      F("Stonerose Interpretive Center & Eocene Fossil Site", "Republic, Washington", "Dig for your own ~50-million-year-old Eocene plant and insect fossils (visitors may keep some finds)."),
      F("Dry Falls & Sun Lakes-Dry Falls State Park", "Coulee City, Washington", "Stand at the edge of a cliff once 4x wider than Niagara, carved by the Ice Age Floods."),
      F("Ginkgo Petrified Forest State Park", "Vantage, Washington", "Miocene petrified wood buried by lava flows ~15 million years ago."),
      F("Woodland Park Zoo", "Seattle", "Observe gorillas and orangutans; keep a Goodall-style field journal.")
    ]
  },
  projects: {
    art: [
      "Paint an Ice Age mural with mammoths, saber-toothed cats and early humans.",
      "Recreate a hand-stencil cave painting with ochre-colored paint.",
      "Illustrate the hominin family bush."
    ],
    handsOn: [
      "Try (safely) knapping a stone tool or make a model hand axe from clay.",
      "Build a scale model of the Ice Age Floods with sand and water.",
      "Compare skull casts or images: chimp, Australopithecus, Homo erectus, Neanderthal, Homo sapiens."
    ],
    writing: [
      "Write a story of a meeting between a Neanderthal and a Homo sapiens.",
      "Write your own field journal from a week at Gombe.",
      "Write a modern origin myth that is scientifically accurate."
    ]
  },
  extraCredit: [
    "The Toba super-eruption hypothesis (~74,000 years ago) and its critics.",
    "The peopling of the Americas: new evidence like the White Sands footprints (~21,000–23,000 years ago).",
    "The Manis Mastodon site in Sequim, Washington: evidence of hunting ~13,800 years ago.",
    "Vocab: Anthropocene, Holocene, Beringia, Clovis."
  ],
  bestCombo: "Watch Walking with Beasts and Walking with Cavemen, read Sapiens Part 1, visit the Burke Museum and Dry Falls, and build a hominin family-bush chart."
});
