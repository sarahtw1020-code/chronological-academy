// ============================================================
//  ERA 3 — PALEOZOIC (Early Life)
// ============================================================
COURSES.push({
  id: "paleozoic", n: 3,
  title: "Paleozoic", subtitle: "Early Life",
  span: "541 – 252 million years ago",
  disciplines: "Paleontology • Evolutionary Biology • Ecology • Geology",
  question: "Why did complex bodies, eyes and brains appear, and how did life conquer the land?",
  overview: "In the Cambrian Explosion most animal body plans appear within about 20 million years: eyes, shells, legs and predators. Fish evolve, then jaws. Plants, then insects, then four-limbed vertebrates move onto land. Vast Carboniferous forests make the coal that later powers the Industrial Revolution, and giant insects fill the oxygen-rich air. The era ends with the Permian–Triassic extinction, the worst in Earth's history.",
  objectives: [
    "Describe the six Paleozoic periods (Cambrian, Ordovician, Silurian, Devonian, Carboniferous, Permian) and the key events of each.",
    "Explain natural selection and the evidence Darwin and Wallace used to support it.",
    "Explain the Cambrian Explosion, including possible causes and the evidence from the Burgess Shale.",
    "Explain how fossils form and how paleontologists read the fossil record and rock layers.",
    "Describe the evolution of key innovations: eyes, hard parts, jaws, lungs, limbs, seeds and the amniotic egg.",
    "Explain how plants, arthropods and vertebrates colonized land, including the fish-to-tetrapod transition (Tiktaalik).",
    "Describe how Carboniferous forests formed coal and raised atmospheric oxygen.",
    "Explain the formation of Pangaea and its effects on climate and life.",
    "Describe the causes and consequences of the Ordovician, Devonian and Permian–Triassic mass extinctions.",
    "Analyze how the Darwinian revolution changed philosophy, religion and ideas about human nature."
  ],
  weeks: [
    {
      n: "1", title: "Darwin, Selection & Reading Fossils",
      focus: "The tools of the course: how evolution works and how fossils record it",
      lessons: [
        L("Darwin & natural selection", "Biology", ["kn","nb","ff"], "Variation, inheritance, overproduction and selection. The voyage of the Beagle, the Galapagos, and Wallace's letter from Indonesia (1858)."),
        L("How fossils form", "Paleontology", ["kn"], "Permineralization, molds and casts, trace fossils, and why the fossil record is incomplete."),
        L("Mary Anning: the fossil hunter", "History of Science", ["kn","pj"], "A working-class woman on the Dorset coast whose discoveries reshaped paleontology, though the scientific societies of her day would not admit her."),
        L("Reading rock layers", "Geology", ["kn"], "Steno's law of superposition, index fossils, and how the geologic time scale was built."),
        L("Darwin's dangerous idea", "Philosophy", ["mm","ff","kn"], "If evolution is unguided, what happens to purpose? Responses from Darwin's era to today.")
      ],
      watch: [
        R("Natural Selection", "Crash Course Biology"),
        R("How to Make a Fossil", "PBS Eons"),
        R("Evolution: It's a Thing", "Crash Course Biology"),
        R("The Life of Mary Anning", "SciShow")
      ],
      listen: [
        R("Darwin", "BBC In Our Time"),
        R("Mary Anning", "BBC In Our Time"),
        R("Introductory episodes", "Palaeocast")
      ],
      read: [
        R("Understanding Evolution", "University of California Museum of Paleontology (UCMP)", "https://evolution.berkeley.edu/"),
        R("How Do Fossils Form?", "Smithsonian National Museum of Natural History", "https://naturalhistory.si.edu/education/teaching-resources/paleontology/fossilization-how-fossils-form"),
        R("The Geologic Time Scale", "USGS", "https://pubs.usgs.gov/fs/2010/3059/")
      ],
      homework: [
        "Read On the Origin of Species chapters 3 and 4 and the final paragraph ('endless forms most beautiful').",
        "Make a plaster mold-and-cast 'fossil' of a shell or leaf.",
        "Read book of choice."
      ]
    },
    {
      n: "2", title: "The Cambrian Explosion",
      focus: "Cambrian Period (541–485 million years ago): the sudden rise of animal body plans",
      lessons: [
        L("The Cambrian Explosion", "Paleontology", ["nb","kn"], "Most animal phyla appear in about 20 million years. Possible triggers: rising oxygen, predation, genetic toolkits (Hox genes)."),
        L("The Burgess Shale", "Paleontology", ["kn","ab"], "Charles Walcott's 1909 discovery in British Columbia, and its bizarre creatures: Anomalocaris, Opabinia, Hallucigenia, Pikaia."),
        L("The evolution of the eye", "Biology", ["kn"], "Darwin called it a 'difficulty'. How light-sensitive spots became eyes, and Andrew Parker's 'Light Switch' theory of the Cambrian."),
        L("Predators, prey & the arms race", "Ecology", ["wp","nb"], "Shells, spines and burrows. Is nature 'red in tooth and claw' (Tennyson), or also cooperative?"),
        L("Chance vs necessity", "Philosophy", ["ff","mm"], "Gould's 'rewind the tape of life' vs Simon Conway Morris's convergence. Would intelligent life evolve again?")
      ],
      watch: [
        R("The Cambrian Explosion", "PBS Eons"),
        R("The Weird Animals of the Burgess Shale", "PBS Eons"),
        R("The Evolution of the Eye", "SciShow"),
        R("Walking with Monsters – Episode 1", "BBC")
      ],
      listen: [
        R("The Cambrian Explosion", "BBC In Our Time"),
        R("Burgess Shale episodes", "Palaeocast")
      ],
      read: [
        R("The Burgess Shale", "Royal Ontario Museum", "https://burgess-shale.rom.on.ca/"),
        R("The Cambrian Explosion", "Smithsonian National Museum of Natural History", "https://naturalhistory.si.edu/education/teaching-resources/paleontology/cambrian-explosion-life-paleontologist-karma-nanglu"),
        R("Trilobites", "American Museum of Natural History", "https://www.amnh.org/research/paleontology/collections/fossil-invertebrate-collection/trilobite-website/introduction-to-trilobites")
      ],
      homework: [
        "Design an imaginary Cambrian animal and explain how its body helps it survive.",
        "Draw five Burgess Shale animals from reconstructions.",
        "Read book of choice."
      ]
    },
    {
      n: "3", title: "Oceans of Fish & the First Land Plants",
      focus: "Ordovician (485–444 mya) and Silurian (444–419 mya): first fish, reefs, and plants on land",
      lessons: [
        L("The first fish & the invention of jaws", "Biology", ["nb"], "Jawless fish of the Ordovician, armored placoderms, and jaws evolving from gill arches."),
        L("The Ordovician radiation & extinction", "Earth Science", ["nb","mm"], "A burst of marine diversity, then the first of the 'Big Five' mass extinctions (~445 mya), linked to glaciation."),
        L("Plants move onto land", "Botany", ["nb"], "Mosses and liverworts, then vascular plants like Cooksonia. Why roots, spores and waxy cuticles mattered."),
        L("Fungi: the hidden partners", "Ecology", ["lv","nb"], "Mycorrhizal fungi helped plants colonize land. Cooperation as a survival strategy, and the 'wood wide web'."),
        L("Sea monsters in myth", "Myth & Art", ["ab"], "The Kraken, Leviathan and medieval sea maps. How fossils of strange sea creatures may have inspired legends.")
      ],
      watch: [
        R("The Ordovician Extinction", "PBS Eons"),
        R("When Plants Conquered Land", "PBS Eons"),
        R("How Fish Got Jaws", "PBS Eons"),
        R("Walking with Monsters – Episode 2", "BBC")
      ],
      listen: [
        R("Early fish episodes", "Palaeocast"),
        R("Episodes on fungi", "BBC Earth Podcast")
      ],
      read: [
        R("The Ordovician Period", "UCMP", "https://ucmp.berkeley.edu/ordovician/ordovician.php"),
        R("The Silurian Period", "UCMP", "https://ucmp.berkeley.edu/silurian/silurian.php"),
        R("How Plants Colonized Land", "Brooklyn Botanic Garden", "https://www.bbg.org/article/great_moments_in_plant_evolution_plants_invade_the_land")
      ],
      homework: [
        "Visit a forest or park and photograph 5 'living fossil' plant groups (mosses, ferns, horsetails, club mosses, conifers).",
        "Read book of choice."
      ]
    },
    {
      n: "4", title: "From Water to Land",
      focus: "Devonian Period (419–359 mya): the 'Age of Fish' and the first amphibians",
      lessons: [
        L("The Age of Fish", "Paleontology", ["nb"], "Dunkleosteus, the first sharks, and lobe-finned fish."),
        L("Tiktaalik & the first tetrapods", "Evolutionary Biology", ["kn","nb"], "Neil Shubin's prediction-driven 2004 discovery in Arctic Canada (~375 mya): a fish with a neck and wrists."),
        L("Your inner fish", "Anatomy", ["mc","nb"], "Your arm bones, hiccups and hernias as legacies of fish ancestors."),
        L("The first forests & the Late Devonian extinction", "Earth Science", ["nb","tc"], "Archaeopteris and the first trees reshape soils and climate, perhaps contributing to marine extinctions."),
        L("Leaving home", "Literature", ["mm","lv"], "The theme of the first step into the unknown: from Tiktaalik to Odysseus to emigration stories.")
      ],
      watch: [
        R("Tiktaalik and the Fish-to-Tetrapod Transition", "PBS Eons"),
        R("Your Inner Fish (3-part series)", "PBS"),
        R("Dunkleosteus", "PBS Eons"),
        R("The Late Devonian Extinction", "PBS Eons")
      ],
      listen: [
        R("Devonian episodes", "Palaeocast"),
        R("Neil Shubin interview", "Big Picture Science")
      ],
      read: [
        R("Tiktaalik roseae", "University of Chicago", "https://shubinlab.uchicago.edu/research-2-2/"),
        R("The Devonian Period", "UCMP", "https://ucmp.berkeley.edu/devonian/devonian.php"),
        R("What Was the First Tree?", "Smithsonian Magazine", "https://www.smithsonianmag.com/science-nature/385-million-year-old-fossils-reveal-worlds-oldest-forest-had-modern-tree-roots-180973810/")
      ],
      homework: [
        "Compare the bones of a fish fin, a frog leg and a human arm in a labeled diagram.",
        "Read book of choice."
      ]
    },
    {
      n: "5", title: "Coal Forests & Giant Insects",
      focus: "Carboniferous Period (359–299 mya): vast forests, giant insects, and the amniotic egg",
      lessons: [
        L("Coal swamps", "Geology / Botany", ["nb","tc","ec"], "Giant club mosses and horsetails buried before they could rot: the coal that will power the Industrial Revolution 300 million years later."),
        L("Giant insects & high oxygen", "Biology", ["nb","kn"], "Meganeura (a dragonfly-like insect with a ~70 cm wingspan) and Arthropleura. Why oxygen levels may have allowed giants."),
        L("The amniotic egg", "Biology", ["nb"], "A private pond for the embryo: reptiles and the ancestors of mammals become free of water."),
        L("Fossil fuels: from swamp to smokestack", "Economics / Ethics", ["ec","tc","ge"], "Burning ancient sunlight. Who benefits, and who pays the costs?")
      ],
      watch: [
        R("When Insects Were Giants", "PBS Eons"),
        R("How Coal Formed", "SciShow"),
        R("The Carboniferous Period", "PBS Eons"),
        R("Walking with Monsters – Episode 2", "BBC")
      ],
      listen: [
        R("Carboniferous episodes", "Palaeocast"),
        R("Coal", "BBC In Our Time")
      ],
      read: [
        R("The Carboniferous Period", "UCMP", "https://ucmp.berkeley.edu/carboniferous/carboniferous.php"),
        R("How Coal Is Formed", "USGS", "https://www.usgs.gov/faqs/what-coal"),
        R("Why Were Prehistoric Insects So Big?", "Smithsonian Magazine", "https://www.smithsonianmag.com/science-nature/the-history-of-air-21082166/")
      ],
      homework: [
        "Map where coal is found today and compare with a map of Carboniferous Pangaea.",
        "Read book of choice."
      ]
    },
    {
      n: "6", title: "Pangaea & the Great Dying",
      focus: "Permian Period (299–252 mya): the supercontinent, early synapsids, and the worst extinction ever",
      lessons: [
        L("Pangaea", "Geology", ["nb"], "All continents joined; a vast dry interior and a single ocean, Panthalassa."),
        L("Synapsids: our early relatives", "Paleontology", ["nb","mc"], "Dimetrodon (not a dinosaur!) and gorgonopsians: the ancestors of mammals."),
        L("The Permian–Triassic extinction", "Earth Science", ["nb","mm"], "~252 mya, about 90% of marine species and ~70% of land vertebrates vanish. The Siberian Traps volcanoes, warming, ocean acidification."),
        L("Lessons for today", "Ethics / Climate", ["ge","nb","tc"], "Rapid carbon release drove the Great Dying. What does it warn us about the present?"),
        L("Apocalypse in story", "Literature / Religion", ["mm","ge"], "End-of-the-world myths (Ragnarok, Revelation) vs the real end-Permian. Why do we imagine endings?")
      ],
      watch: [
        R("The Great Dying", "PBS Eons"),
        R("Dimetrodon Was Not a Dinosaur", "PBS Eons"),
        R("Pangaea", "SciShow"),
        R("Walking with Monsters – Episode 3", "BBC")
      ],
      listen: [
        R("The Permian–Triassic Extinction", "BBC In Our Time"),
        R("Permian episodes", "Palaeocast")
      ],
      read: [
        R("The Great Dying", "NASA Science", "https://science.nasa.gov/science-research/earth-science/the-great-dying/"),
        R("The Permian Period", "UCMP", "https://ucmp.berkeley.edu/permian/permian.php"),
        R("Mass Extinctions", "National Geographic", "https://www.nationalgeographic.com/science/article/mass-extinction")
      ],
      homework: [
        "Create a chart of the three Paleozoic mass extinctions: date, cause, victims, survivors.",
        "Read book of choice.",
        "Study for final exam."
      ]
    }
  ],
  books: [
    B("On the Origin of Species", "Charles Darwin", "1859", ["kn","nb","ff"], "Read chapters 3, 4 and the final paragraph. The book that changed everything.", "classic"),
    B("Wonderful Life", "Stephen Jay Gould", "1989", ["kn","ff"], "The Burgess Shale, and the role of chance in history."),
    B("Your Inner Fish", "Neil Shubin", "2008", ["nb","kn"], "Your body as a record of 3.5 billion years of evolution."),
    B("The Crucible of Creation", "Simon Conway Morris", "1998", ["kn","ff"], "A Burgess Shale expert answers Gould: evolution may be more predictable than it looks.", "deep"),
    B("Otherlands: A Journey Through Earth's Extinct Worlds", "Thomas Halliday", "2022", ["nb","ab"], "Vivid visits to vanished ecosystems, Paleozoic included."),
    B("When Life Nearly Died", "Michael J. Benton", "2003", ["nb","mm"], "The science of the Permian–Triassic extinction."),
    B("Trilobite! Eyewitness to Evolution", "Richard Fortey", "2000", ["kn","nb"], "A charming book about the Paleozoic's most iconic animals."),
    B("The Voyage of the Beagle", "Charles Darwin", "1839", ["kn","nb"], "Darwin's travel journal: the adventure that started it all.", "classic"),
    B("The Water-Babies", "Charles Kingsley", "1863", ["nb","ge"], "Victorian fairy tale written in response to Darwin, about a chimney sweep turned water creature.", "novel")
  ],
  materials: {
    documentaries: [
      R("Walking with Monsters", "BBC"),
      R("Your Inner Fish", "PBS"),
      R("First Life with David Attenborough", "BBC"),
      R("Cosmos: A Spacetime Odyssey – 'Some of the Things That Molecules Do'", "Fox / National Geographic")
    ],
    channels: [
      R("PBS Eons", "YouTube"),
      R("Crash Course Biology", "YouTube"),
      R("SciShow", "YouTube"),
      R("Palaeocast", "Podcast"),
      R("BBC In Our Time (science episodes)", "Podcast"),
      R("UCMP Understanding Evolution", "Website")
    ],
    tools: [
      R("EarthViewer (watch Pangaea assemble)", "HHMI BioInteractive"),
      R("Ancient Earth Globe (see your town on past continents)", "Dinosaur Pictures / Ian Webster"),
      R("Smithsonian Deep Time hall – virtual tour", "Smithsonian")
    ]
  },
  studyGuide: {
    concepts: [
      C("Natural Selection", "Individuals with traits better suited to their environment survive and reproduce more, so those traits spread."),
      C("Common Descent", "All living things share ancestors; the tree of life."),
      C("Cambrian Explosion", "Rapid diversification of animal life beginning ~541 million years ago."),
      C("Fossilization", "Rare process preserving remains or traces, usually in sedimentary rock."),
      C("Law of Superposition", "In undisturbed rock, lower layers are older."),
      C("Transitional Fossil", "A fossil showing traits of both an ancestral and descendant group (e.g. Tiktaalik)."),
      C("Evolutionary Arms Race", "Predators and prey drive each other's adaptations."),
      C("Colonization of Land", "Plants, then arthropods, then tetrapods moved onto land in the Ordovician–Devonian."),
      C("Amniotic Egg", "Shelled egg with membranes that let reptiles and synapsids reproduce away from water."),
      C("Coal Formation", "Carboniferous plants buried in swamps became coal over millions of years."),
      C("Pangaea", "Supercontinent assembled by the late Paleozoic."),
      C("Mass Extinction", "Loss of a large share of species in a geologically short time."),
      C("Permian–Triassic Extinction", "~252 mya; the largest extinction in Earth's history, linked to Siberian Traps volcanism.")
    ],
    timeline: [
      T("541–252 million years ago", "Paleozoic Era: life rapidly diversifies"),
      T("541–485 million years ago", "Cambrian Period"),
      T("541 million years ago", "Cambrian Explosion: rapid diversification of animal life"),
      T("~508 million years ago", "Burgess Shale animals preserved"),
      T("485–444 million years ago", "Ordovician Period: first fish"),
      T("~445 million years ago", "Ordovician–Silurian extinction"),
      T("444–419 million years ago", "Silurian Period: first plants on land; jawed fish"),
      T("419–359 million years ago", "Devonian Period: 'Age of Fish'; first amphibians; first forests"),
      T("~375 million years ago", "Tiktaalik"),
      T("~372 million years ago", "Late Devonian extinction"),
      T("359–299 million years ago", "Carboniferous Period: vast forests; giant insects; first reptiles and the amniotic egg"),
      T("299–252 million years ago", "Permian Period: Pangaea; synapsids"),
      T("252 million years ago", "Permian–Triassic Extinction Event: largest extinction in Earth's history")
    ],
    people: [
      P("Charles Darwin", "On the Origin of Species (1859); natural selection."),
      P("Alfred Russel Wallace", "Independently discovered natural selection."),
      P("Mary Anning", "Pioneering fossil collector on England's Jurassic Coast."),
      P("Nicolas Steno", "Laws of stratigraphy, including superposition (1669)."),
      P("Charles Walcott", "Discovered the Burgess Shale (1909)."),
      P("Stephen Jay Gould", "Wonderful Life; punctuated equilibrium with Niles Eldredge."),
      P("Neil Shubin", "Co-discovered Tiktaalik (2004)."),
      P("Jenny Clack", "Leading researcher on the earliest tetrapods (Acanthostega).")
    ],
    vocab: [
      C("Paleozoic", "'Ancient life' era, 541–252 million years ago."),
      C("Period", "Subdivision of a geologic era."),
      C("Cambrian", "First Paleozoic period, 541–485 mya."),
      C("Ordovician", "485–444 mya; first fish and a marine radiation."),
      C("Silurian", "444–419 mya; plants on land, jawed fish."),
      C("Devonian", "419–359 mya; the Age of Fish."),
      C("Carboniferous", "359–299 mya; coal forests."),
      C("Permian", "299–252 mya; Pangaea and the Great Dying."),
      C("Evolution", "Change in inherited traits of populations over generations."),
      C("Natural Selection", "Differential survival and reproduction based on traits."),
      C("Adaptation", "Trait that improves survival or reproduction."),
      C("Species", "Group of organisms that can interbreed and produce fertile offspring."),
      C("Speciation", "Formation of new species."),
      C("Phylum", "Major group of animals sharing a basic body plan."),
      C("Body Plan", "Basic structural layout of an organism."),
      C("Hox Genes", "Genes controlling the body layout of animals."),
      C("Fossil", "Preserved remains or traces of ancient life."),
      C("Trace Fossil", "Footprint, burrow or other sign of activity."),
      C("Permineralization", "Minerals filling spaces in buried tissue."),
      C("Mold and Cast", "Impression of an organism and its mineral filling."),
      C("Index Fossil", "Fossil used to date rock layers."),
      C("Stratigraphy", "Study of rock layers."),
      C("Superposition", "Older layers lie below younger ones."),
      C("Lagerstatte", "Site with exceptional fossil preservation (e.g. Burgess Shale)."),
      C("Burgess Shale", "Cambrian fossil site in British Columbia."),
      C("Trilobite", "Extinct marine arthropod common in the Paleozoic."),
      C("Anomalocaris", "Large Cambrian predator."),
      C("Arthropod", "Animal with exoskeleton and jointed legs."),
      C("Exoskeleton", "Hard external skeleton."),
      C("Vertebrate", "Animal with a backbone."),
      C("Chordate", "Animal with a notochord at some life stage."),
      C("Placoderm", "Armored jawed fish of the Devonian."),
      C("Lobe-Finned Fish", "Fish with fleshy, bony fins; ancestors of tetrapods."),
      C("Tetrapod", "Four-limbed vertebrate."),
      C("Tiktaalik", "Transitional fish-tetrapod, ~375 mya."),
      C("Amphibian", "Vertebrate living partly in water, partly on land."),
      C("Amniote", "Vertebrate laying amniotic eggs (reptiles, birds, mammals)."),
      C("Synapsid", "Lineage leading to mammals."),
      C("Vascular Plant", "Plant with tissues that transport water and nutrients."),
      C("Spore", "Reproductive cell of ferns, mosses and fungi."),
      C("Seed", "Embryo plant with food store and protective coat."),
      C("Mycorrhiza", "Partnership between fungi and plant roots."),
      C("Coal", "Rock formed from compressed ancient plants."),
      C("Pangaea", "Late Paleozoic supercontinent."),
      C("Panthalassa", "Global ocean surrounding Pangaea."),
      C("Siberian Traps", "Massive volcanic eruptions linked to the Great Dying."),
      C("Ocean Acidification", "Lowering of seawater pH from dissolved CO2."),
      C("Mass Extinction", "Rapid loss of a large fraction of species."),
      C("Big Five", "The five largest mass extinctions in Earth history.")
    ]
  },
  finalExam: {
    documentaries: [
      R("Walking with Monsters (all 3 episodes)", "BBC"),
      R("First Life with David Attenborough", "BBC"),
      R("Your Inner Fish", "PBS")
    ],
    essays: [
      "What caused the Cambrian Explosion? Evaluate at least three hypotheses.",
      "Trace the journey from water to land, naming the key innovations plants and animals needed.",
      "If you rewound the tape of life to the Cambrian, would humans evolve again? Use Gould and Conway Morris."
    ],
    fieldTrips: [
      F("Burke Museum of Natural History and Culture", "University of Washington, Seattle", "Fossil galleries and the open paleontology lab; look for trilobites and early fish."),
      F("Seattle Aquarium", "Seattle Waterfront", "Living relatives of Paleozoic life: sea stars, anemones, crabs, and jawless-fish relatives. Compare body plans."),
      F("Olympic National Park tide pools (Rialto or Kalaloch)", "Washington Coast", "See invertebrate body plans that first appeared in the Cambrian, alive in the wild."),
      F("Hoh Rain Forest", "Olympic National Park", "Mosses, ferns and club mosses: the plant lineages that first greened the land.")
    ]
  },
  projects: {
    art: [
      "Paint a Carboniferous coal forest with a giant dragonfly.",
      "Make a Burgess Shale 'field guide' with illustrated creatures.",
      "Sculpt a trilobite from clay."
    ],
    handsOn: [
      "Make plaster mold-and-cast fossils.",
      "Build a layered sediment jar and 'bury' small objects to model fossilization.",
      "Extend your string timeline through the Paleozoic, marking all six periods and three extinctions."
    ],
    writing: [
      "Write the diary of the first fish to step onto land.",
      "Write a news report from the end of the Permian.",
      "Explain natural selection to a child in one page."
    ]
  },
  extraCredit: [
    "Punctuated equilibrium vs gradualism.",
    "The Great Ordovician Biodiversification Event.",
    "Romer's Gap: the missing early-Carboniferous tetrapod fossils.",
    "Vocab: Punctuated Equilibrium, Convergent Evolution, Evo-Devo, Romer's Gap."
  ],
  bestCombo: "Watch PBS Eons for each period, read Your Inner Fish, use the Ancient Earth Globe to see Pangaea, and build a Burgess Shale field guide."
});
