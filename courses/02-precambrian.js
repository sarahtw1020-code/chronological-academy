// ============================================================
//  ERA 2 — PRECAMBRIAN (Early Earth)
// ============================================================
COURSES.push({
  id: "precambrian", n: 2,
  title: "Precambrian", subtitle: "Early Earth",
  span: "4.54 billion – 541 million years ago",
  disciplines: "Geology • Chemistry • Biology • Earth System Science",
  question: "How did a ball of molten rock become a living, breathing planet?",
  overview: "The Precambrian covers nearly 90% of Earth's history. The Sun and planets form from a collapsing cloud; a giant impact makes the Moon; the crust cools and oceans condense. Life appears by about 3.5 billion years ago as single cells, cyanobacteria fill the air with oxygen in the Great Oxidation Event, complex cells arise, Earth freezes in 'Snowball Earth' episodes, and the first multicellular life appears near the end.",
  objectives: [
    "Explain how the Solar System and Earth formed from the solar nebula, including the giant-impact origin of the Moon.",
    "Describe the three Precambrian eons (Hadean, Archean, Proterozoic) and the defining events of each.",
    "Explain how scientists determine the age of the Earth using radiometric dating and the principles of deep time.",
    "Describe Earth's internal structure and explain the theory of plate tectonics and the supercontinent cycle (e.g. Rodinia).",
    "Compare the leading hypotheses for the origin of life, including the RNA world and hydrothermal vent hypotheses.",
    "Explain the structure and role of cells and DNA, and the idea of a Last Universal Common Ancestor (LUCA).",
    "Explain photosynthesis and the causes and consequences of the Great Oxidation Event.",
    "Describe endosymbiosis and the origin of eukaryotic cells.",
    "Describe Snowball Earth and the evidence for global glaciation.",
    "Compare creation myths and philosophical ideas about the origin of the world and of life with the scientific account."
  ],
  weeks: [
    {
      n: "1", title: "Birth of the Sun, Earth & Moon",
      focus: "Solar nebula → planets → Earth and the Moon-forming impact",
      lessons: [
        L("Formation of the Solar System", "Astronomy", ["nb"], "The nebular hypothesis (Kant & Laplace), protoplanetary disks, planetesimals, and why rocky planets formed close to the Sun and gas giants farther out."),
        L("The giant-impact hypothesis", "Planetary Science", ["nb","kn"], "A Mars-sized body (often called Theia) collides with the young Earth about 4.5 billion years ago; the debris forms the Moon."),
        L("The Moon in myth and calendar", "Art & Myth", ["ab","nb"], "Moon gods and goddesses (Selene, Chandra, Chang'e), lunar calendars, and how the Moon stabilizes Earth's tilt and drives tides."),
        L("Copernicus & our place in the cosmos", "History of Science", ["kn","mm"], "From an Earth-centered to a Sun-centered universe: what it meant to be 'demoted', and why that was liberating.")
      ],
      watch: [
        R("How the Earth Was Made (series overview)", "History Channel"),
        R("The Origin of the Moon", "PBS Eons"),
        R("The History of the Earth", "Kurzgesagt – In a Nutshell"),
        R("The Formation of the Solar System", "Crash Course Astronomy")
      ],
      listen: [
        R("The Birth of the Moon", "BBC In Our Time"),
        R("Origins of the Earth", "Big Picture Science")
      ],
      read: [
        R("How Did the Solar System Form?", "NASA Space Place", "https://spaceplace.nasa.gov/solar-system-formation/en/"),
        R("Earth's Moon: Overview", "NASA Science", "https://science.nasa.gov/moon/"),
        R("Formation of the Earth", "Smithsonian Ocean", "https://ocean.si.edu/time-capsule-rocks-uncover-early-history-earth-and-ocean")
      ],
      homework: [
        "Draw the formation of the Solar System in 5 panels, from nebula to planets.",
        "Start your 4.6-billion-year string timeline (1 meter = 1 billion years).",
        "Read book of choice."
      ]
    },
    {
      n: "2", title: "The Hadean Eon & Deep Time",
      focus: "4.54–4 billion years ago: a molten world, cooling crust, first oceans, and how we know Earth's age",
      lessons: [
        L("The Hadean Earth", "Earth Science", ["nb"], "Magma oceans, heavy bombardment, an atmosphere of steam and CO2, and the oldest minerals: 4.4-billion-year-old zircons from Jack Hills, Australia."),
        L("Discovering deep time", "History of Science", ["kn"], "James Hutton's 'no vestige of a beginning, no prospect of an end' (1788), Charles Lyell's uniformitarianism, and the clash with Bishop Ussher's 4004 BC date."),
        L("Radiometric dating", "Chemistry / Physics", ["kn"], "Half-lives and isotopes. How Clair Patterson measured Earth's age at about 4.55 billion years (1956), and then fought to ban leaded gasoline."),
        L("Earth's interior & plate tectonics", "Geology", ["nb","kn"], "Crust, mantle, outer and inner core. Alfred Wegener's mocked theory of continental drift (1912), Marie Tharp's map of the Mid-Atlantic Ridge, and the 1960s revolution."),
        L("Hell on Earth: naming the Hadean", "Myth & Language", ["ab","mm"], "The eon is named for Hades, the Greek underworld. Compare underworld myths with the real early Earth.")
      ],
      watch: [
        R("The Hadean Eon: When Earth Was Hell", "PBS Eons"),
        R("How Do We Know the Age of the Earth?", "SciShow"),
        R("Plate Tectonics", "Crash Course Geography"),
        R("The Man Who Discovered Deep Time (James Hutton)", "BBC Earth")
      ],
      listen: [
        R("Deep Time", "BBC In Our Time"),
        R("Episodes on early oceans", "BBC Earth Podcast"),
        R("Plate Tectonics", "BBC In Our Time")
      ],
      read: [
        R("Age of the Earth", "U.S. Geological Survey (USGS)", "https://pubs.usgs.gov/gip/geotime/age.html"),
        R("This Dynamic Earth: The Story of Plate Tectonics", "USGS", "https://pubs.usgs.gov/gip/dynamic/dynamic.html"),
        R("Zircons and the oldest pieces of Earth", "Smithsonian Magazine", "https://www.smithsonianmag.com/smart-news/little-gem-oldest-piece-earth-weve-ever-found-180949869/"),
        R("Geologic Time Scale", "Geological Society of America", "https://www.geosociety.org/GSA/gsa/timescale/home.aspx")
      ],
      homework: [
        "Draw Earth's interior to scale and label each layer with its thickness and temperature.",
        "Khan Academy: Geology / History of Life on Earth lessons.",
        "Model tectonic plates with clay: show a divergent, convergent and transform boundary.",
        "Read book of choice."
      ]
    },
    {
      n: "3", title: "The Origin of Life",
      focus: "Archean Eon (4–2.5 billion years ago): how chemistry became biology",
      lessons: [
        L("What is life?", "Biology / Philosophy", ["mm","nb"], "Metabolism, reproduction, evolution. Is a virus alive? Erwin Schrodinger's 'What Is Life?' (1944)."),
        L("The Miller–Urey experiment & the RNA world", "Chemistry", ["kn"], "Making amino acids from simple gases and sparks (1952). Why RNA, which can both store information and act as an enzyme, may have come before DNA."),
        L("Hydrothermal vents vs warm little ponds", "Biochemistry", ["nb","kn"], "Deep-sea alkaline vents, Darwin's 'warm little pond', and land-based hot springs: where did life begin?"),
        L("Spontaneous generation debunked", "History of Science", ["kn"], "Redi's meat jars, Spallanzani, and Pasteur's swan-neck flasks: how careful experiments settle arguments."),
        L("Creation of life in myth and scripture", "Religion & Myth", ["mm","nb"], "Adam from clay in Genesis, Prometheus shaping humans, Nuwa in Chinese myth, the Popol Vuh's maize people. What do these stories say about what life is?")
      ],
      watch: [
        R("How Did Life Begin?", "PBS Eons"),
        R("The Origin of Life: Abiogenesis", "Kurzgesagt – In a Nutshell"),
        R("The Miller-Urey Experiment", "SciShow"),
        R("The Origin of Life", "Crash Course Biology"),
        R("Origin of Life on Earth", "Atlas Pro")
      ],
      listen: [
        R("The Origin of Life", "BBC In Our Time"),
        R("Episodes on origin of life", "Big Picture Science"),
        R("Origin of Life episode", "Science Vs")
      ],
      read: [
        R("How Did Life Begin?", "NASA Science", "https://science.nasa.gov/universe/search-for-life/beginnings-life-on-our-world-and-others/"),
        R("The RNA World", "Scientific American", "https://www.scientificamerican.com/article/a-simpler-origin-for-life/"),
        R("Stromatolites: Earth's Oldest Fossils", "Smithsonian Magazine", "https://www.smithsonianmag.com/science-nature/earth-earliest-life-fossils-stromatolites-180974442/")
      ],
      homework: [
        "Written explanation: compare two origin-of-life hypotheses and the evidence for each.",
        "Create stromatolite sculptures (early microbial reefs) from layered clay or paper.",
        "Read book of choice."
      ]
    },
    {
      n: "4", title: "Cells, DNA & the First Microbes",
      focus: "Bacteria and archaea, LUCA, and the genetic code",
      lessons: [
        L("The cell & DNA", "Biology", ["nb","kn"], "Cell theory, the double helix (Rosalind Franklin, Watson & Crick, 1953), and the genetic code shared by all life."),
        L("LUCA and the tree of life", "Evolutionary Biology", ["nb","kn"], "Carl Woese's discovery of archaea (1977) and the three domains of life: Bacteria, Archaea, Eukarya."),
        L("Extremophiles", "Microbiology", ["nb"], "Life in boiling springs, acid, and deep rock. Yellowstone's Thermus aquaticus and why it made modern DNA testing (PCR) possible."),
        L("Is life rare in the universe?", "Astrobiology / Philosophy", ["nb","mm"], "The Drake equation, the Fermi paradox, and the search for microbes on Mars, Europa and Enceladus."),
        L("Rosalind Franklin and credit in science", "Ethics / History", ["pj","kn"], "Who gets recognized for discoveries, and why it matters.")
      ],
      watch: [
        R("LUCA: The Last Universal Common Ancestor", "PBS Eons"),
        R("DNA Structure and Replication", "Crash Course Biology"),
        R("Extremophiles", "SciShow"),
        R("The Fermi Paradox", "Kurzgesagt – In a Nutshell")
      ],
      listen: [
        R("Rosalind Franklin", "BBC In Our Time"),
        R("Episodes on first microbes", "Big Picture Science")
      ],
      read: [
        R("What is DNA?", "MedlinePlus Genetics (NIH)", "https://medlineplus.gov/genetics/understanding/basics/dna/"),
        R("The Three Domains of Life", "Khan Academy", "https://en.khanacademy.org/science/grade-11-biology-snc-aligned/x58c107ba92d3f0b2:domain-o-prokaryotes-protists-and-fungi/x58c107ba92d3f0b2:taxonomy-and-phylogeny-of-prokaryotes/a/prokaryote-classification-and-diversity"),
        R("Life in Extreme Environments", "NASA Astrobiology", "https://science.nasa.gov/astrobiology/learning-resources/alp/conditions-can-life-survive-in/")
      ],
      homework: [
        "Build a paper model of DNA and decode a short protein with the genetic code table.",
        "Make microbe colony simulations: grow bacteria on bread or agar and track them daily.",
        "Read book of choice."
      ]
    },
    {
      n: "5", title: "The Oxygen Revolution",
      focus: "~2.4 billion years ago: photosynthesis and the Great Oxidation Event",
      lessons: [
        L("Photosynthesis & cyanobacteria", "Biology / Chemistry", ["nb"], "Light + water + CO2 → sugar + oxygen. The invention that powers almost all life."),
        L("The Great Oxidation Event", "Earth Science", ["nb","ge"], "The first planetary pollution crisis: oxygen poisons most anaerobic life, rusts the oceans into banded iron formations, and makes complex life possible. Was it a catastrophe or a gift?"),
        L("Banded iron formations", "Geology", ["kn","ec"], "Reading ancient oceans in striped rock, and why most of the iron ore humans mine today formed then."),
        L("Gaia: is Earth a living system?", "Philosophy of Science", ["nb","kn"], "James Lovelock and Lynn Margulis's Gaia hypothesis: life regulating its own planet.")
      ],
      watch: [
        R("The Great Oxidation Event", "PBS Eons"),
        R("Photosynthesis", "Crash Course Biology"),
        R("Banded Iron Formations", "Atlas Pro"),
        R("Earth: The Power of the Planet – Atmosphere", "BBC")
      ],
      listen: [
        R("Episodes on the oxygen revolution", "Palaeocast"),
        R("Photosynthesis", "BBC In Our Time")
      ],
      read: [
        R("The Great Oxidation Event", "NASA Astrobiology", "https://astrobiology.nasa.gov/news/revisiting-earths-oxygenation-24-billion-years-ago/"),
        R("Banded Iron Formations", "Smithsonian Magazine", "https://www.smithsonianmag.com/science-nature/complicated-role-iron-ocean-health-and-climate-change-180973893/"),
        R("The Gaia Hypothesis", "Encyclopaedia Britannica", "https://www.britannica.com/science/Gaia-hypothesis")
      ],
      homework: [
        "Compare Archean vs Proterozoic Earth in a two-column chart (atmosphere, oceans, life, continents).",
        "Write a journal entry as early Earth during the Great Oxidation Event.",
        "Read book of choice."
      ]
    },
    {
      n: "6", title: "Complex Cells, Snowball Earth & First Multicellular Life",
      focus: "Proterozoic Eon (2.5 billion – 541 million years ago): eukaryotes, Rodinia, global ice, and the Ediacaran",
      lessons: [
        L("Endosymbiosis", "Biology", ["kn","lv"], "Lynn Margulis's once-rejected idea that mitochondria and chloroplasts were free-living bacteria. Cooperation as an engine of evolution."),
        L("Supercontinents: Rodinia", "Geology", ["nb"], "The supercontinent cycle, Rodinia's assembly (~1.1 billion years ago) and breakup."),
        L("Snowball Earth", "Earth Science", ["nb","mm"], "Ice from pole to equator, about 720–635 million years ago, and how life survived."),
        L("The Ediacaran biota", "Paleontology", ["nb","ab"], "Dickinsonia, Charnia, and the strange soft-bodied first animals (about 575–541 million years ago)."),
        L("The Boring Billion and patience", "Philosophy", ["mm"], "Roughly a billion years (1.8–0.8 billion years ago) when little seemed to change. What does deep time teach about patience and our own brief lives?")
      ],
      watch: [
        R("When Earth Was a Snowball", "PBS Eons"),
        R("The Boring Billion", "PBS Eons"),
        R("Endosymbiosis", "Crash Course Biology"),
        R("The Ediacaran Biota", "PBS Eons"),
        R("Cosmos: Possible Worlds – early life episodes", "National Geographic")
      ],
      listen: [
        R("Snowball Earth", "BBC In Our Time"),
        R("Ediacaran episodes", "Palaeocast")
      ],
      read: [
        R("Snowball Earth", "Scientific American", "https://www.scientificamerican.com/article/snowball-earth/"),
        R("The Ediacaran Period", "University of California Museum of Paleontology (UCMP)", "https://ucmp.berkeley.edu/vendian/ediacaran.php"),
        R("Lynn Margulis and Endosymbiosis", "Understanding Evolution (UC Berkeley)", "https://evolution.berkeley.edu/the-history-of-evolutionary-thought/1900-to-present/endosymbiosis-lynn-margulis/")
      ],
      homework: [
        "Create a Precambrian diorama (Ediacaran seafloor).",
        "Explore EarthViewer: watch the continents move from 4.5 billion years ago to 541 million years ago.",
        "Teach someone else about the Hadean, Archean and Proterozoic Eons.",
        "Read book of choice."
      ]
    }
  ],
  books: [
    B("A Short History of Nearly Everything", "Bill Bryson", "2003", ["kn","nb"], "Beginner. The best single companion for the whole first half of the Academy."),
    B("The Story of Earth", "Robert M. Hazen", "2012", ["nb","kn"], "Beginner. Earth's first 4.5 billion years, told as a co-evolution of rocks and life."),
    B("Origins: Fourteen Billion Years of Cosmic Evolution", "Neil deGrasse Tyson & Donald Goldsmith", "2004", ["nb","kn"], "Beginner. Bridges the Cosmological Era into early Earth and life."),
    B("Life on a Young Planet", "Andrew H. Knoll", "2003", ["nb","kn"], "Intermediate. The first three billion years of evolution on Earth.", "core"),
    B("The Earth Through Time", "Harold L. Levin", "11th ed.", ["kn","nb"], "Intermediate. Classic historical geology textbook.", "deep"),
    B("Earth System History", "Steven M. Stanley & John A. Luczaj", "4th ed.", ["kn","nb"], "Advanced / academic. Earth's history as an interacting system.", "deep"),
    B("Principles of Paleontology", "David M. Raup & Steven M. Stanley", "1971", ["kn"], "Advanced / academic. The foundational paleontology text.", "deep"),
    B("What Is Life?", "Erwin Schrodinger", "1944", ["kn","mm"], "A physicist's short book that inspired the discovery of DNA.", "classic"),
    B("Oxygen: The Molecule that Made the World", "Nick Lane", "2002", ["nb","kn"], "How one gas shaped evolution, ageing and life itself."),
    B("Journey to the Center of the Earth", "Jules Verne", "1864", ["kn","ab"], "Classic adventure down through Earth's layers and history.", "novel")
  ],
  materials: {
    documentaries: [
      R("Cosmos: A Spacetime Odyssey – episodes on the early universe and early Earth", "Fox / National Geographic"),
      R("Cosmos: Possible Worlds – early life and planetary evolution", "National Geographic"),
      R("Walking with Monsters – early life before dinosaurs", "BBC"),
      R("Planet Earth – background on Earth systems", "BBC"),
      R("How the Earth Was Made – geological formation episodes", "History Channel"),
      R("Earth: The Power of the Planet – volcanic and atmospheric evolution", "BBC")
    ],
    channels: [
      R("PBS Eons (one of the best for Precambrian life)", "YouTube"),
      R("Kurzgesagt – In a Nutshell", "YouTube"),
      R("Atlas Pro", "YouTube"),
      R("SciShow", "YouTube"),
      R("History of the Earth", "YouTube"),
      R("BBC Earth Podcast", "Podcast"),
      R("Big Picture Science", "Podcast"),
      R("Science Vs", "Podcast"),
      R("Palaeocast", "Podcast"),
      R("NASA Earth history articles", "NASA"),
      R("Smithsonian Institution", "Smithsonian"),
      R("National Geographic Society", "National Geographic"),
      R("Geological Society of America", "GSA"),
      R("Khan Academy geology lessons", "Khan Academy"),
      R("Coursera Earth science courses", "Coursera"),
      R("edX Earth science courses", "edX")
    ],
    tools: [
      R("EarthViewer (interactive Earth history)", "HHMI BioInteractive"),
      R("ChronoZoom (zoomable timeline of everything)", "ChronoZoom"),
      R("American Museum of Natural History – virtual tours", "AMNH"),
      R("Smithsonian National Museum of Natural History – virtual tour", "Smithsonian")
    ]
  },
  studyGuide: {
    concepts: [
      C("Nebular Hypothesis", "The Solar System formed from a rotating cloud of gas and dust that collapsed into the Sun and a disk of planets."),
      C("Giant-Impact Hypothesis", "The Moon formed from debris after a Mars-sized body struck the early Earth ~4.5 billion years ago."),
      C("Deep Time", "Earth's history spans billions of years; small processes add up over immense time."),
      C("Radiometric Dating", "Using the steady decay of radioactive isotopes (half-lives) to measure the age of rocks; Earth is ~4.54 billion years old."),
      C("Uniformitarianism", "The same natural processes acting today acted in the past ('the present is the key to the past')."),
      C("Plate Tectonics", "Earth's lithosphere is broken into moving plates; their motion builds mountains, opens oceans and causes earthquakes."),
      C("Abiogenesis", "Life arose from non-living chemistry; leading ideas include the RNA world and hydrothermal vents."),
      C("RNA World", "Early life may have used RNA both to store genetic information and to catalyze reactions."),
      C("LUCA", "The Last Universal Common Ancestor of all living things, shown by the shared genetic code."),
      C("Three Domains", "All life is classified as Bacteria, Archaea or Eukarya."),
      C("Great Oxidation Event", "~2.4 billion years ago cyanobacteria caused oxygen to accumulate in the atmosphere."),
      C("Endosymbiosis", "Eukaryotic cells arose when one cell engulfed bacteria that became mitochondria (and chloroplasts)."),
      C("Snowball Earth", "Episodes ~720–635 million years ago when ice may have covered nearly the whole planet."),
      C("Supercontinent Cycle", "Continents repeatedly merge into supercontinents (e.g. Rodinia) and split apart."),
      C("Ediacaran Biota", "The first large, complex multicellular organisms, ~575–541 million years ago.")
    ],
    timeline: [
      T("13.8 billion years ago", "Big Bang: universe begins expanding; formation of matter, energy and physical laws"),
      T("13.5 billion years ago", "First stars and galaxies form"),
      T("4.6 billion years ago", "Formation of the Solar System"),
      T("4.54 billion years ago", "Formation of Earth; Hadean Eon begins (4.54–4 billion years ago)"),
      T("~4.5 billion years ago", "Giant impact forms the Moon"),
      T("4.4 billion years ago", "Oldest known mineral grains (Jack Hills zircons); crust cools and oceans begin forming"),
      T("4–2.5 billion years ago", "Archean Eon: first life appears (single-celled organisms); early bacteria and archaea"),
      T("~3.5 billion years ago", "Oldest widely accepted fossils (stromatolites)"),
      T("2.5 billion – 541 million years ago", "Proterozoic Eon"),
      T("~2.4 billion years ago", "Great Oxidation Event: oxygen begins accumulating in the atmosphere"),
      T("~2 billion years ago", "First eukaryotic (complex) cells"),
      T("~1.1 billion years ago", "Supercontinent Rodinia assembles"),
      T("~720–635 million years ago", "Snowball Earth glaciations"),
      T("~600 million years ago", "First multicellular life"),
      T("~575–541 million years ago", "Ediacaran biota")
    ],
    people: [
      P("James Hutton", "Founder of modern geology; proposed deep time (1788)."),
      P("Charles Lyell", "Principles of Geology; popularized uniformitarianism."),
      P("Clair Patterson", "Measured the age of Earth (~4.55 billion years) in 1956 using lead isotopes."),
      P("Alfred Wegener", "Proposed continental drift in 1912."),
      P("Marie Tharp", "Mapped the ocean floor and the Mid-Atlantic Ridge, supporting plate tectonics."),
      P("Stanley Miller & Harold Urey", "Made amino acids in a simulated early-Earth experiment (1952)."),
      P("Louis Pasteur", "Disproved spontaneous generation with swan-neck flasks."),
      P("Rosalind Franklin", "X-ray images (Photo 51) that revealed DNA's helical structure."),
      P("Carl Woese", "Discovered Archaea and proposed the three-domain tree of life."),
      P("Lynn Margulis", "Championed endosymbiotic theory; co-developed the Gaia hypothesis.")
    ],
    vocab: [
      C("Precambrian", "Informal name for all of Earth's history before the Cambrian, 4.54 billion – 541 million years ago."),
      C("Eon", "The largest division of geologic time."),
      C("Hadean Eon", "4.54–4 billion years ago; Earth forms and its crust cools."),
      C("Archean Eon", "4–2.5 billion years ago; first life appears."),
      C("Proterozoic Eon", "2.5 billion – 541 million years ago; oxygen rises and complex cells appear."),
      C("Solar Nebula", "Rotating cloud of gas and dust from which the Solar System formed."),
      C("Planetesimal", "Small rocky or icy body that clumped together to form planets."),
      C("Accretion", "Growth of a body by gradually gathering material."),
      C("Differentiation", "Separation of Earth into layers by density (core, mantle, crust)."),
      C("Crust", "Earth's thin, rocky outer layer."),
      C("Mantle", "Thick layer of hot, slowly flowing rock beneath the crust."),
      C("Core", "Earth's iron-nickel center: liquid outer core and solid inner core."),
      C("Zircon", "Durable mineral that preserves the oldest dates on Earth."),
      C("Isotope", "Atoms of an element with different numbers of neutrons."),
      C("Half-Life", "Time for half of a radioactive sample to decay."),
      C("Radiometric Dating", "Dating rocks by measuring radioactive decay."),
      C("Uniformitarianism", "The present is the key to the past."),
      C("Catastrophism", "Idea that Earth was shaped mainly by sudden, short-lived events."),
      C("Plate Tectonics", "Theory that Earth's outer shell is divided into moving plates."),
      C("Continental Drift", "Wegener's idea that continents move across Earth's surface."),
      C("Supercontinent", "A landmass containing most or all of Earth's continents."),
      C("Rodinia", "Supercontinent that existed ~1.1 billion – 750 million years ago."),
      C("Craton", "Old, stable core of a continent."),
      C("Abiogenesis", "Origin of life from non-living matter."),
      C("Primordial Soup", "Hypothetical early ocean rich in organic molecules."),
      C("Amino Acid", "Building block of proteins."),
      C("Nucleotide", "Building block of DNA and RNA."),
      C("RNA World", "Hypothesis that RNA preceded DNA and proteins."),
      C("Hydrothermal Vent", "Seafloor opening releasing hot, mineral-rich water; possible cradle of life."),
      C("Prokaryote", "Single-celled organism without a nucleus (bacteria and archaea)."),
      C("Eukaryote", "Organism whose cells have a nucleus and organelles."),
      C("Archaea", "Domain of single-celled prokaryotes, many living in extreme environments."),
      C("Bacteria", "Domain of single-celled prokaryotes."),
      C("LUCA", "Last Universal Common Ancestor of all life."),
      C("Extremophile", "Organism that thrives in extreme conditions."),
      C("Cyanobacteria", "Photosynthetic bacteria that oxygenated Earth's atmosphere."),
      C("Photosynthesis", "Using light energy to make sugar from CO2 and water, releasing oxygen."),
      C("Stromatolite", "Layered rock built by microbial mats; among the oldest fossils."),
      C("Great Oxidation Event", "Rise of atmospheric oxygen ~2.4 billion years ago."),
      C("Banded Iron Formation", "Striped iron-rich rock formed as oxygen reacted with dissolved iron."),
      C("Anaerobic", "Living without oxygen."),
      C("Aerobic", "Requiring oxygen."),
      C("Endosymbiosis", "One organism living inside another; origin of mitochondria and chloroplasts."),
      C("Mitochondrion", "Organelle that produces energy for eukaryotic cells."),
      C("Chloroplast", "Organelle where photosynthesis occurs."),
      C("Multicellular", "Made of many cooperating cells."),
      C("Snowball Earth", "Global glaciation event in the late Proterozoic."),
      C("Ediacaran Biota", "Earliest complex multicellular organisms."),
      C("Boring Billion", "Relatively stable period ~1.8–0.8 billion years ago."),
      C("Gaia Hypothesis", "Idea that life and Earth form a self-regulating system.")
    ]
  },
  finalExam: {
    documentaries: [
      R("How the Earth Was Made", "History Channel"),
      R("Earth: The Power of the Planet", "BBC"),
      R("Cosmos: Possible Worlds", "National Geographic"),
      R("Walking with Monsters", "BBC")
    ],
    essays: [
      "Explain how scientists know Earth is 4.54 billion years old. Include at least two lines of evidence.",
      "Was the Great Oxidation Event a catastrophe or a gift? Argue both sides, then give your verdict.",
      "Compare one creation myth with the scientific account of Earth's and life's origins. What questions do they share, and how do they answer differently?"
    ],
    fieldTrips: [
      F("Burke Museum of Natural History and Culture", "University of Washington, Seattle", "See Washington's rocks, minerals and fossils, and watch paleontologists work in the open fossil prep lab."),
      F("Mount St. Helens National Volcanic Monument (Johnston Ridge area)", "Southwest Washington", "See an active volcano and how new land forms and life recolonizes it: a window into early Earth processes."),
      F("Pacific Science Center", "Seattle Center, Seattle", "Hands-on Earth science exhibits and planetarium shows on planet formation."),
      F("Yellowstone National Park hot springs (bigger trip)", "Wyoming", "Grand Prismatic Spring's colors are living microbial mats, like the first life on Earth.")
    ]
  },
  projects: {
    art: [
      "Draw the Precambrian ocean ecosystem.",
      "Create stromatolite sculptures (early microbial reefs).",
      "Paint early volcanic Earth landscapes.",
      "Build timeline murals."
    ],
    handsOn: [
      "Build a 4.6-billion-year timeline using string.",
      "Create a Precambrian diorama.",
      "Model tectonic plates with clay.",
      "Make microbe colony simulations.",
      "Grow a Winogradsky column (a jar of mud) and watch microbial layers form over a few weeks."
    ],
    writing: [
      "Write a journal entry as early Earth.",
      "Explain the origin of life theory.",
      "Compare Archean vs Proterozoic Earth.",
      "Study method (visual learning): timeline posters, geological charts, evolution trees.",
      "Study method (teaching): teach someone else about the Hadean, Archean and Proterozoic Eons. Teaching dramatically improves retention."
    ]
  },
  extraCredit: [
    "Supercontinents before Rodinia: Columbia (Nuna) and the debated Kenorland.",
    "The faint young Sun paradox: why wasn't early Earth frozen?",
    "Panspermia: could life have arrived from space?",
    "Vocab: Faint Young Sun, Panspermia, Nuna, Lithosphere, Asthenosphere."
  ],
  bestCombo: "Watch PBS Eons videos, read The Story of Earth, use EarthViewer, and create a Precambrian timeline poster. This covers visual, narrative, interactive and creative learning styles."
});
