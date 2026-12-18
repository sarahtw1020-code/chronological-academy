// ============================================================
//  ERA 4 — MESOZOIC (Age of Dinosaurs)
// ============================================================
COURSES.push({
  id: "mesozoic", n: 4,
  title: "Mesozoic", subtitle: "Age of Dinosaurs",
  span: "252 – 66 million years ago",
  disciplines: "Paleontology • Evolutionary Biology • Geology • Planetary Science",
  question: "How fragile is life? What do the rise and fall of the dinosaurs teach us?",
  overview: "Life recovers from the Great Dying. In the Triassic the first dinosaurs, pterosaurs and mammals appear. Pangaea splits apart. In the Jurassic, giant sauropods and the first birds appear; in the Cretaceous, flowering plants spread, and T. rex and Triceratops live alongside early mammals. Then, 66 million years ago, an asteroid strikes the Yucatan and ends the reign of non-avian dinosaurs. Birds are the dinosaurs that survived.",
  objectives: [
    "Describe the Triassic, Jurassic and Cretaceous periods and the major groups of life in each.",
    "Explain how life recovered after the Permian–Triassic extinction and how dinosaurs rose to dominance.",
    "Classify dinosaurs into major groups (saurischians and ornithischians; theropods, sauropods, ornithopods, ceratopsians, etc.).",
    "Distinguish dinosaurs from pterosaurs, marine reptiles and early mammals.",
    "Explain the evidence that birds evolved from theropod dinosaurs, including feathered dinosaur fossils.",
    "Describe the breakup of Pangaea and its effects on climate, oceans and the distribution of life.",
    "Explain the rise of flowering plants and their co-evolution with insects.",
    "Evaluate the evidence for the asteroid impact (and Deccan Traps volcanism) as causes of the K–Pg extinction.",
    "Explain how scientific ideas about dinosaurs have changed from the 1820s to today.",
    "Analyze how dinosaurs have been imagined in art, literature and film, and what this reveals about human culture."
  ],
  weeks: [
    {
      n: "1", title: "Recovery & the Triassic",
      focus: "Triassic Period (252–201 mya): life rebounds and the first dinosaurs appear",
      lessons: [
        L("Recovery after the Great Dying", "Ecology", ["nb","mm"], "Disaster taxa like Lystrosaurus, slow reef recovery, and new opportunities."),
        L("Archosaurs & the first dinosaurs", "Paleontology", ["nb"], "Crocodile-line vs bird-line archosaurs. Eoraptor and Herrerasaurus (~230 mya). Upright legs as a key innovation."),
        L("The first mammals", "Biology", ["nb","lv"], "Small, nocturnal, furry and milk-producing: our ancestors lived in the dinosaurs' shadow."),
        L("The Triassic–Jurassic extinction", "Earth Science", ["nb"], "~201 mya, volcanism as Pangaea rifts clears the way for dinosaur dominance."),
        L("Resilience", "Philosophy / Psychology", ["mm","mc"], "What does life's recovery after catastrophe teach about human resilience? Stoic and modern views.")
      ],
      watch: [
        R("The Triassic Takeover", "PBS Eons"),
        R("How Dinosaurs Took Over", "PBS Eons"),
        R("Walking with Dinosaurs – 'New Blood'", "BBC"),
        R("Lystrosaurus: The Survivor", "PBS Eons")
      ],
      listen: [
        R("Triassic episodes", "Palaeocast"),
        R("The Rise of the Dinosaurs", "BBC Earth Podcast")
      ],
      read: [
        R("The Triassic Period", "UCMP", "https://ucmp.berkeley.edu/mesozoic/triassic/triassic.php"),
        R("What Is a Dinosaur?", "Natural History Museum, London", "https://www.nhm.ac.uk/discover/what-are-dinosaurs.html"),
        R("The Rise of the Dinosaurs", "Scientific American", "https://www.scientificamerican.com/article/the-unlikely-triumph-of-dinosaurs/")
      ],
      homework: [
        "Create a 'family tree' of archosaurs: crocodiles, pterosaurs, dinosaurs, birds.",
        "Read book of choice."
      ]
    },
    {
      n: "2", title: "Discovering Dinosaurs",
      focus: "The history of paleontology: from 'dragons' to dinosaurs",
      lessons: [
        L("Dragons, griffins & fossils", "Myth & Folklore", ["ab","kn"], "Adrienne Mayor's argument that Protoceratops fossils in the Gobi may have inspired the griffin legend; Chinese 'dragon bones'."),
        L("Naming the dinosaurs", "History of Science", ["kn"], "Megalosaurus (1824), Iguanodon (Gideon and Mary Ann Mantell), and Richard Owen coining 'Dinosauria' (1842)."),
        L("The Bone Wars", "History / Ethics", ["pj","ge","kn"], "Marsh vs Cope: rivalry, bribery and dynamite in the American West. When ambition corrupts science."),
        L("Victorian dinosaurs", "Art", ["ab"], "Benjamin Waterhouse Hawkins's Crystal Palace sculptures (1854) and how wrong (and how influential) they were."),
        L("Women in paleontology", "History", ["pj","kn"], "Mary Anning, Mary Ann Mantell, and later pioneers like Tilly Edinger, founder of paleoneurology.")
      ],
      watch: [
        R("The Bone Wars", "PBS Eons"),
        R("How We Discovered Dinosaurs", "SciShow"),
        R("The Crystal Palace Dinosaurs", "BBC"),
        R("Dinosaurs and the Origins of Dragons", "Natural History Museum")
      ],
      listen: [
        R("Dinosaurs", "BBC In Our Time"),
        R("I Know Dino (history episodes)", "I Know Dino Podcast")
      ],
      read: [
        R("The First Fossil Hunters (Adrienne Mayor)", "Princeton University Press overview", "https://press.princeton.edu/books/paperback/9780691245607/the-first-fossil-hunters"),
        R("The Bone Wars", "Smithsonian Magazine", "https://www.smithsonianmag.com/history/where-dinosaurs-roamed-36987235/"),
        R("Crystal Palace Dinosaurs", "Friends of Crystal Palace Dinosaurs", "https://cpdinosaurs.org/history/about-history/")
      ],
      homework: [
        "Compare a Victorian dinosaur picture with a modern reconstruction of the same animal and list every change.",
        "Read book of choice."
      ]
    },
    {
      n: "3", title: "Giants of the Jurassic",
      focus: "Jurassic Period (201–145 mya): large dinosaurs dominate, Pangaea breaks up",
      lessons: [
        L("Sauropods: the biggest land animals ever", "Biology / Physics", ["nb","kn"], "Brachiosaurus, Diplodocus, Apatosaurus. How could an animal that big breathe, eat and stand? Air sacs, long necks and the square-cube law."),
        L("Predators & armor", "Paleontology", ["wp","nb"], "Allosaurus vs Stegosaurus. Evidence of combat in the fossil record."),
        L("Seas of monsters", "Paleontology", ["nb","ab"], "Ichthyosaurs and plesiosaurs, which were marine reptiles, not dinosaurs. Mary Anning's discoveries at Lyme Regis."),
        L("Pangaea splits", "Geology", ["nb"], "The Atlantic opens; continents drift toward today's positions."),
        L("The Morrison Formation", "Geology / Field Science", ["kn"], "The rock layer in the American West that produced many famous Jurassic dinosaurs; how dig sites work.")
      ],
      watch: [
        R("How Sauropods Got So Big", "PBS Eons"),
        R("Walking with Dinosaurs – 'Time of the Titans'", "BBC"),
        R("Walking with Dinosaurs – 'Cruel Sea'", "BBC"),
        R("Marine Reptiles", "PBS Eons")
      ],
      listen: [
        R("Jurassic episodes", "Palaeocast"),
        R("Sauropods", "I Know Dino Podcast")
      ],
      read: [
        R("The Jurassic Period", "UCMP", "https://ucmp.berkeley.edu/mesozoic/jurassic/jurassic.php"),
        R("Sauropods", "Natural History Museum, London", "https://www.nhm.ac.uk/discover/dino-directory/body-shape/sauropod/gallery.html"),
        R("Dinosaur National Monument: Morrison Formation", "National Park Service", "https://www.nps.gov/dino/learn/nature/morrison-formation.htm")
      ],
      homework: [
        "Measure out a 25-meter Diplodocus with string outdoors and photograph it.",
        "Read book of choice."
      ]
    },
    {
      n: "4", title: "Feathers, Flight & the First Birds",
      focus: "From theropods to birds; pterosaurs; how flight evolved",
      lessons: [
        L("Archaeopteryx & the dinosaur–bird link", "Evolutionary Biology", ["kn","nb"], "Discovered in 1861, two years after Darwin's Origin. Thomas Huxley's argument that birds came from dinosaurs."),
        L("The Dinosaur Renaissance", "History of Science", ["kn","mc"], "John Ostrom's Deinonychus (1964) and Robert Bakker: dinosaurs as active, warm-blooded animals. Feathered dinosaurs from Liaoning, China, from 1996."),
        L("Pterosaurs", "Paleontology", ["nb"], "The first vertebrates to fly; Quetzalcoatlus, with a wingspan around 10–11 m."),
        L("Flight in myth & engineering", "Myth / Technology", ["tc","ab"], "Icarus, the Wright brothers, and what dinosaurs teach engineers."),
        L("Is a chicken a dinosaur?", "Classification / Philosophy", ["kn","mc"], "Cladistics and what categories mean. Birds are living dinosaurs.")
      ],
      watch: [
        R("How Dinosaurs Became Birds", "PBS Eons"),
        R("Archaeopteryx", "SciShow"),
        R("Pterosaurs: Masters of the Mesozoic Skies", "PBS Eons"),
        R("Feathered Dinosaurs", "Natural History Museum")
      ],
      listen: [
        R("Feathered dinosaurs", "Palaeocast"),
        R("Birds as Dinosaurs", "Big Picture Science")
      ],
      read: [
        R("Dinosaurs Among Us: Birds", "American Museum of Natural History", "https://www.amnh.org/exhibitions/dinosaurs-among-us"),
        R("Archaeopteryx", "Natural History Museum, London", "https://www.nhm.ac.uk/discover/dino-directory/archaeopteryx.html"),
        R("Feathered Dinosaurs of Liaoning", "National Geographic", "https://www.nationalgeographic.com/science/article/china-fossils")
      ],
      homework: [
        "Observe birds for 30 minutes and list five dinosaur traits you can see.",
        "Read book of choice."
      ]
    },
    {
      n: "5", title: "The Cretaceous World",
      focus: "Cretaceous Period (145–66 mya): flowering plants, T. rex, Triceratops and early mammals",
      lessons: [
        L("Flowers change the world", "Botany", ["nb","ab"], "Flowering plants (angiosperms) and their co-evolution with insect pollinators. Darwin's 'abominable mystery'."),
        L("Tyrannosaurus rex", "Paleontology", ["nb","kn"], "Bite force, growth rates, and 'Sue', the famous specimen at the Field Museum."),
        L("Horned, duck-billed and armored dinosaurs", "Paleontology", ["nb"], "Triceratops, hadrosaurs, ankylosaurs. Herds and nesting (Maiasaura, 'good mother lizard')."),
        L("Spinosaurus & Nizar Ibrahim", "History of Science", ["kn"], "A specimen destroyed in a WWII bombing and a modern rediscovery: how science rebuilds lost knowledge."),
        L("Dinosaur parents", "Biology", ["lv"], "Nests, eggs and parental care in dinosaurs; the deep roots of caring for young.")
      ],
      watch: [
        R("Prehistoric Planet (series)", "Apple TV+"),
        R("The Rise of Flowering Plants", "PBS Eons"),
        R("Walking with Dinosaurs – 'Death of a Dynasty'", "BBC"),
        R("T. rex: How It Grew", "PBS Eons")
      ],
      listen: [
        R("Cretaceous episodes", "Palaeocast"),
        R("Tyrannosaurs", "I Know Dino Podcast")
      ],
      read: [
        R("The Cretaceous Period", "UCMP", "https://ucmp.berkeley.edu/mesozoic/cretaceous/cretaceous.php"),
        R("Meet Sue the T. rex", "Field Museum", "https://www.fieldmuseum.org/blog/sue-t-rex"),
        R("How Flowers Conquered the World", "Smithsonian Magazine", "https://www.smithsonianmag.com/science-nature/how-flowers-changed-world-ecosystems-art-galleries-180956110/")
      ],
      homework: [
        "Write a field report on one Cretaceous ecosystem (Hell Creek, Montana) listing plants and animals.",
        "Read book of choice."
      ]
    },
    {
      n: "6", title: "The Day the Dinosaurs Died",
      focus: "66 million years ago: the Cretaceous–Paleogene extinction",
      lessons: [
        L("The asteroid hypothesis", "History of Science", ["kn"], "Luis and Walter Alvarez, the iridium layer (1980), and the Chicxulub crater. A great scientific detective story."),
        L("Asteroid vs volcanoes", "Earth Science", ["kn","nb"], "The Deccan Traps in India. How scientists weigh competing explanations."),
        L("Who survived and why", "Ecology", ["nb","ff"], "Birds, small mammals, crocodiles, turtles. Luck vs adaptation."),
        L("The Sixth Extinction?", "Ethics / Ecology", ["ge","nb","tc"], "Are humans causing a new mass extinction? What responsibility follows?"),
        L("Planetary defense", "Technology", ["tc","kn"], "NASA's DART mission (2022) successfully changed an asteroid's orbit.")
      ],
      watch: [
        R("The Day the Dinosaurs Died", "PBS Eons"),
        R("Dinosaurs: The Final Day with David Attenborough", "BBC"),
        R("The Chicxulub Impact", "Kurzgesagt – In a Nutshell"),
        R("DART Mission", "NASA")
      ],
      listen: [
        R("The K-Pg Extinction", "BBC In Our Time"),
        R("The Sixth Extinction (Elizabeth Kolbert)", "Big Picture Science")
      ],
      read: [
        R("The Chicxulub Impact", "NASA Science", "https://science.nasa.gov/earth/deep-impact-and-the-mass-extinction-of-species-65-million-years-ago/"),
        R("The Day the Dinosaurs Died", "The New Yorker (Douglas Preston, 2019)", "https://www.newyorker.com/magazine/2019/04/08/the-day-the-dinosaurs-died"),
        R("DART: Double Asteroid Redirection Test", "NASA", "https://science.nasa.gov/mission/dart/")
      ],
      homework: [
        "Write a news report from the day the asteroid hit, then a second one from 10 million years later.",
        "Read book of choice.",
        "Study for final exam."
      ]
    }
  ],
  books: [
    B("The Rise and Fall of the Dinosaurs", "Steve Brusatte", "2018", ["nb","kn"], "The newest science of dinosaurs, told as an epic."),
    B("The Sixth Extinction", "Elizabeth Kolbert", "2014", ["nb","tc","ge"], "Pulitzer winner linking past extinctions to human impact today."),
    B("The Dinosaur Heresies", "Robert T. Bakker", "1986", ["kn"], "The book that popularized active, warm-blooded dinosaurs.", "deep"),
    B("T. rex and the Crater of Doom", "Walter Alvarez", "1997", ["kn"], "The asteroid discovery in the discoverer's own words."),
    B("The Lost World", "Arthur Conan Doyle", "1912", ["kn","ab"], "Professor Challenger finds living dinosaurs on a South American plateau. The original dinosaur adventure.", "novel"),
    B("Jurassic Park", "Michael Crichton", "1990", ["tc","ge","kn"], "Should we bring back extinct animals? A thriller about science without humility.", "novel"),
    B("Journey to the Center of the Earth", "Jules Verne", "1864", ["kn","ab"], "Includes an underground sea with battling ichthyosaurs and plesiosaurs.", "novel"),
    B("The Dinosauria", "David B. Weishampel, Peter Dodson & Halszka Osmolska (eds.)", "2nd ed. 2004", ["kn"], "The academic reference work on dinosaurs.", "deep"),
    B("The Last Days of the Dinosaurs", "Riley Black", "2022", ["nb","mm"], "The asteroid impact and its aftermath, from the first hour to a million years later.")
  ],
  materials: {
    documentaries: [
      R("Walking with Dinosaurs (1999)", "BBC"),
      R("Prehistoric Planet", "Apple TV+"),
      R("Dinosaurs: The Final Day with David Attenborough", "BBC"),
      R("Life on Our Planet", "Netflix"),
      R("Jurassic Park (1993 film)", "Universal Pictures")
    ],
    channels: [
      R("PBS Eons", "YouTube"),
      R("Natural History Museum, London", "YouTube"),
      R("Palaeocast", "Podcast"),
      R("I Know Dino", "Podcast"),
      R("BBC Earth Podcast", "Podcast")
    ],
    tools: [
      R("Ancient Earth Globe", "Dinosaur Pictures / Ian Webster"),
      R("Paleobiology Database", "paleobiodb.org"),
      R("Smithsonian Deep Time hall – virtual tour", "Smithsonian")
    ]
  },
  studyGuide: {
    concepts: [
      C("Adaptive Radiation", "Rapid diversification into many forms after an extinction opens niches."),
      C("Archosaurs", "'Ruling reptiles': crocodiles, pterosaurs, dinosaurs and birds."),
      C("Dinosaur Definition", "Archosaurs with an upright, hole-in-the-hip posture, descended from the common ancestor of Triceratops and birds."),
      C("Saurischia vs Ornithischia", "Two traditional dinosaur branches ('lizard-hipped' and 'bird-hipped')."),
      C("Birds Are Dinosaurs", "Birds evolved from small feathered theropods; they are living dinosaurs."),
      C("Dinosaur Renaissance", "1960s–70s shift to seeing dinosaurs as active and warm-blooded."),
      C("Breakup of Pangaea", "Rifting from the Jurassic onward created the Atlantic and today's continents."),
      C("Angiosperm Radiation", "Flowering plants spread in the Cretaceous with insect pollinators."),
      C("K–Pg Extinction", "66 mya, asteroid impact (plus volcanism) wiped out ~75% of species including non-avian dinosaurs."),
      C("Iridium Anomaly", "Worldwide layer rich in iridium, an element common in asteroids, marking the K–Pg boundary."),
      C("Chicxulub Crater", "~180 km impact crater buried under Mexico's Yucatan Peninsula."),
      C("Deccan Traps", "Huge Indian volcanic eruptions around the K–Pg boundary.")
    ],
    timeline: [
      T("252–201 million years ago", "Triassic Period: first dinosaurs appear"),
      T("~240–230 million years ago", "Earliest dinosaurs (and close relatives); first pterosaurs and mammal relatives"),
      T("~201 million years ago", "Triassic–Jurassic extinction"),
      T("201–145 million years ago", "Jurassic Period: large dinosaurs dominate; first birds"),
      T("~175 million years ago", "Pangaea breaking apart"),
      T("~150 million years ago", "Archaeopteryx"),
      T("145–66 million years ago", "Cretaceous Period"),
      T("~130 million years ago", "Flowering plants spread"),
      T("~68–66 million years ago", "Tyrannosaurus rex and Triceratops"),
      T("66 million years ago", "Cretaceous–Paleogene Extinction Event: dinosaur extinction (asteroid impact)")
    ],
    people: [
      P("Mary Anning", "Found the first ichthyosaur skeleton recognized by science and early plesiosaurs."),
      P("Gideon & Mary Ann Mantell", "Discovered Iguanodon."),
      P("Richard Owen", "Coined 'Dinosauria' (1842)."),
      P("Thomas Henry Huxley", "First argued birds descended from dinosaur-like reptiles."),
      P("O. C. Marsh & E. D. Cope", "Rivals in the Bone Wars; named many famous dinosaurs."),
      P("John Ostrom", "Deinonychus; sparked the Dinosaur Renaissance."),
      P("Luis & Walter Alvarez", "Proposed the asteroid impact hypothesis (1980)."),
      P("Jack Horner", "Discovered Maiasaura nesting grounds; evidence of parental care."),
      P("Sue Hendrickson", "Discovered 'Sue', one of the most complete T. rex skeletons (1990).")
    ],
    vocab: [
      C("Mesozoic", "'Middle life' era, 252–66 million years ago."),
      C("Triassic", "252–201 mya; first dinosaurs and mammals."),
      C("Jurassic", "201–145 mya; giant sauropods and first birds."),
      C("Cretaceous", "145–66 mya; flowering plants and T. rex."),
      C("Dinosaur", "'Terrible lizard'; archosaur group including birds."),
      C("Archosaur", "Group including crocodiles, pterosaurs, dinosaurs and birds."),
      C("Saurischian", "'Lizard-hipped' dinosaurs: theropods and sauropods."),
      C("Ornithischian", "'Bird-hipped' dinosaurs: stegosaurs, ankylosaurs, ceratopsians, hadrosaurs."),
      C("Theropod", "Bipedal, mostly meat-eating dinosaurs; includes birds."),
      C("Sauropod", "Huge, long-necked plant-eaters."),
      C("Ceratopsian", "Horned, frilled dinosaurs like Triceratops."),
      C("Hadrosaur", "Duck-billed dinosaurs."),
      C("Ankylosaur", "Armored dinosaurs with tail clubs."),
      C("Stegosaur", "Plated dinosaurs with spiked tails."),
      C("Ornithopod", "Plant-eaters like Iguanodon."),
      C("Pterosaur", "Flying reptile; not a dinosaur."),
      C("Ichthyosaur", "Dolphin-shaped marine reptile."),
      C("Plesiosaur", "Long-necked marine reptile."),
      C("Mosasaur", "Giant Cretaceous marine lizard."),
      C("Avian Dinosaur", "A bird."),
      C("Non-Avian Dinosaur", "All dinosaurs other than birds."),
      C("Archaeopteryx", "Late Jurassic feathered dinosaur-bird."),
      C("Feather", "Keratin structure; first evolved in dinosaurs, perhaps for warmth or display."),
      C("Endothermy", "Warm-bloodedness; generating body heat internally."),
      C("Ectothermy", "Cold-bloodedness; relying on outside heat."),
      C("Air Sacs", "Lightweight lung extensions in birds and sauropods."),
      C("Gastrolith", "Stomach stone swallowed to grind food."),
      C("Coprolite", "Fossilized dung."),
      C("Trackway", "Line of fossil footprints."),
      C("Cladistics", "Classifying organisms by shared derived traits and ancestry."),
      C("Clade", "Group of an ancestor and all its descendants."),
      C("Cladogram", "Branching diagram of evolutionary relationships."),
      C("Angiosperm", "Flowering plant."),
      C("Gymnosperm", "Seed plant without flowers (conifers, cycads, ginkgo)."),
      C("Pollinator", "Animal that transfers pollen between flowers."),
      C("Co-evolution", "Two species evolving in response to each other."),
      C("Laurasia", "Northern landmass after Pangaea split."),
      C("Gondwana", "Southern landmass after Pangaea split."),
      C("Rifting", "Splitting of a continent by tectonic forces."),
      C("K–Pg Boundary", "Rock layer marking the end of the Cretaceous."),
      C("Iridium", "Rare metal common in asteroids."),
      C("Shocked Quartz", "Quartz deformed by extreme pressure from impacts."),
      C("Chicxulub", "Impact crater in the Yucatan."),
      C("Impact Winter", "Darkening and cooling after debris blocks sunlight."),
      C("Deccan Traps", "Massive volcanic province in India.")
    ]
  },
  finalExam: {
    documentaries: [
      R("Walking with Dinosaurs (all 6 episodes)", "BBC"),
      R("Prehistoric Planet", "Apple TV+"),
      R("Dinosaurs: The Final Day with David Attenborough", "BBC")
    ],
    essays: [
      "Present the evidence that birds are dinosaurs. Would you call a sparrow a dinosaur? Why?",
      "Evaluate the asteroid and Deccan Traps hypotheses for the K–Pg extinction.",
      "Should we 'de-extinct' lost species? Use Jurassic Park and real projects (like the woolly mammoth effort) in your argument."
    ],
    fieldTrips: [
      F("Burke Museum of Natural History and Culture", "University of Washington, Seattle", "See the Burke's T. rex skull and Washington's first known dinosaur fossil, a theropod thigh bone found on Sucia Island."),
      F("Pacific Science Center", "Seattle Center, Seattle", "Dinosaur exhibits and hands-on paleontology."),
      F("Woodland Park Zoo", "Seattle", "Watch living dinosaurs (birds) and reptiles; compare to fossil skeletons."),
      F("Sucia Island Marine State Park", "San Juan Islands", "Site of Washington's only known dinosaur fossil (fossil collecting is not allowed)."),
      F("Museum of Flight", "Seattle", "Connect pterosaurs and birds to human flight engineering.")
    ]
  },
  projects: {
    art: [
      "Paleoart: draw a feathered T. rex based on current science.",
      "Make a Victorian vs modern Iguanodon comparison poster.",
      "Create a stop-motion dinosaur film."
    ],
    handsOn: [
      "Measure life-size dinosaur outlines with string or chalk.",
      "Build a chicken-skeleton 'dinosaur' (clean and reassemble the bones from a roast chicken).",
      "Model the asteroid impact in a flour and cocoa tray, dropping marbles from different heights."
    ],
    writing: [
      "Write a scene for Jurassic Park from a dinosaur's point of view.",
      "Write an obituary for the non-avian dinosaurs.",
      "Compare The Lost World (1912) with Jurassic Park (1990): how did ideas about dinosaurs change?"
    ]
  },
  extraCredit: [
    "Dinosaur colors from fossil melanosomes.",
    "Soft tissue in dinosaur bones (Mary Schweitzer's research).",
    "De-extinction science (Colossal Biosciences and its critics).",
    "Vocab: Melanosome, Pneumaticity, Ontogeny, Taphonomy."
  ],
  bestCombo: "Watch Walking with Dinosaurs and Prehistoric Planet, read The Rise and Fall of the Dinosaurs, visit the Burke Museum, and draw a feathered dinosaur."
});
