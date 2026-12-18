// ============================================================
//  08 — CLASSICAL ANTIQUITY
// ============================================================
COURSES.push({
  id: "classical", n: 8,
  title: "Classical Antiquity", subtitle: "Greece, Persia, India & China",
  span: "776 – 27 BC",
  disciplines: "Philosophy • Literature • Religion • Politics • History • Mathematics • Art",
  question: "What is the good life, what is justice, and can reason find them?",
  overview: "Within a few centuries, often called the Axial Age, the Buddha and Mahavira in India, Confucius and Laozi in China, the Hebrew prophets, and the Greek philosophers all ask how humans should live. Homer defines heroism; Athens invents democracy, tragedy and history-writing; Socrates is executed for asking questions; Plato and Aristotle lay the foundations of Western thought. Persia builds the largest empire yet, Alexander spreads Greek culture to India, Ashoka turns from conquest to peace, the Qin and Han unify China, and the Roman Republic rises and falls into empire.",
  objectives: [
    "Explain the concept of the Axial Age and compare its major thinkers across Greece, Israel, Persia, India and China.",
    "Analyze Homer's Iliad and Odyssey as expressions of the heroic code and its costs.",
    "Describe Athenian democracy, including its institutions and who was excluded from it.",
    "Analyze Greek tragedy's treatment of fate, hubris, justice and moral conflict.",
    "Explain the core ideas of Socrates, Plato and Aristotle on knowledge, justice and virtue.",
    "Identify early Greek contributions to mathematics, medicine and natural science.",
    "Explain the teachings of the Buddha and the Bhagavad Gita on suffering, duty and the self.",
    "Compare Confucian, Taoist and Legalist answers to the question of social order.",
    "Explain how the Hebrew prophets and the Book of Job confront injustice and the problem of evil.",
    "Trace the rise and collapse of the Roman Republic and assess its lessons for modern democracies."
  ],
  weeks: [
    {
      n: "1", title: "Homer & the Heroic Age", focus: "Gods, heroes, glory and grief (c. 800 – 700 BC)",
      lessons: [
        L("The heroic code", "Literature", ["wp","mm","lv"], "Kleos (glory), timē (honor) and the wrath of Achilles. Is Achilles a hero?"),
        L("The Odyssey: the long way home", "Literature", ["lv","mc"], "Cunning, hospitality (xenia), temptation and Penelope's loyalty."),
        L("The Greek gods", "Religion & Myth", ["ff","ge"], "Gods who are powerful but not good: what does that mean for human morality?"),
        L("The first Olympics", "History / Culture", ["ab","pj"], "776 BC: competition, the body and Panhellenic identity."),
        L("The alphabet arrives", "Linguistics / Technology", ["tc"], "Greeks adapt the Phoenician alphabet and add vowels.")
      ],
      watch: [R("The Iliad", "Overly Sarcastic Productions"), R("The Odyssey", "Crash Course Literature"), R("The Ancient Olympics", "TED-Ed"), R("Why Should You Read the Iliad?", "TED-Ed")],
      listen: [R("The Iliad", "In Our Time (BBC)"), R("Homer's Odyssey", "In Our Time (BBC)"), R("The Trojan War", "The Ancients (History Hit)")],
      read: [R("Homer", "World History Encyclopedia", "https://www.worldhistory.org/homer/"), R("Ancient Olympic Games", "World History Encyclopedia", "https://www.worldhistory.org/Olympic_Games/"), R("Greek Mythology", "Theoi Project", "https://www.theoi.com/greek-mythology/greek-gods.html")],
      homework: ["Read the Iliad, Books 1, 6, 9, 22 and 24 (Fagles, Lombardo or Emily Wilson translation)", "Begin book of choice under course material", "Read book of choice"]
    },
    {
      n: "2", title: "Persia, Athens & Sparta", focus: "Empire, democracy and war (550 – 404 BC)",
      lessons: [
        L("Cyrus & the Persian Empire", "History", ["pj","wp"], "Royal roads, tolerance, the Cyrus Cylinder and the freeing of the exiled Jews."),
        L("Athenian democracy", "Politics", ["pj"], "Cleisthenes (508 BC), Pericles, the assembly, ostracism, and who was excluded."),
        L("Sparta", "History / Politics", ["wp","pj"], "A warrior society built on the enslaved helots."),
        L("The Persian Wars & Herodotus", "History", ["wp","kn"], "Marathon, Thermopylae, Salamis, and the invention of history-writing."),
        L("The Peloponnesian War & the Melian Dialogue", "History / Ethics", ["wp","pj","ge"], "Thucydides: 'the strong do what they can and the weak suffer what they must.'")
      ],
      watch: [R("The Persians & Greeks", "Crash Course World History #5"), R("Wars of the Ancient Greeks", "Crash Course"), R("Battle of Thermopylae", "Kings and Generals"), R("Athenian Democracy", "TED-Ed")],
      listen: [R("Herodotus", "In Our Time (BBC)"), R("The History of Ancient Greece Podcast", "Ryan Stitt"), R("Thermopylae", "The Rest Is History")],
      read: [R("Achaemenid Empire", "World History Encyclopedia", "https://www.worldhistory.org/Achaemenid_Empire/"), R("Athenian Democracy", "World History Encyclopedia", "https://www.worldhistory.org/Athenian_Democracy/"), R("The Melian Dialogue (Book 5)", "Thucydides, History of the Peloponnesian War (Internet Classics Archive)", "https://classics.mit.edu/Thucydides/pelopwar.5.fifth.html")],
      homework: ["Read Pericles' Funeral Oration and the Melian Dialogue", "Read book of choice"]
    },
    {
      n: "3", title: "Greek Tragedy: Fate, Hubris & Justice", focus: "The theatre of Athens (c. 500 – 400 BC)",
      lessons: [
        L("What is tragedy?", "Theatre", ["ab","mm"], "Aristotle's Poetics: hamartia, hubris, catharsis. Why we enjoy watching suffering."),
        L("Oedipus: can you escape your fate?", "Literature / Philosophy", ["ff","ge","mc"], "A king who hunts a murderer and finds himself."),
        L("Antigone: divine law vs state law", "Literature / Politics", ["pj","ge"], "A sister defies a king to bury her brother. Who is right?"),
        L("The Oresteia: from revenge to justice", "Literature / Law", ["ge","pj"], "Aeschylus shows a cycle of blood vengeance ended by a court."),
        L("Medea: evil born from injustice", "Literature", ["ge","lv"], "Betrayal and revenge in Euripides' most terrifying play.")
      ],
      watch: [R("Greek Tragedy", "Crash Course Theater #2"), R("Oedipus", "Crash Course Theater"), R("Antigone", "Overly Sarcastic Productions"), R("The Oresteia", "Crash Course Theater")],
      listen: [R("Greek Tragedy", "In Our Time (BBC)"), R("Sophocles' Oedipus", "The Partially Examined Life")],
      read: [R("Greek Tragedy", "World History Encyclopedia", "https://www.worldhistory.org/Greek_Tragedy/"), R("Poetics (selections)", "Aristotle (Internet Classics Archive)", "https://classics.mit.edu/Aristotle/poetics.html")],
      homework: ["Read Oedipus Rex and Antigone", "Write: is Antigone a hero or a fanatic? Is Creon a villain?", "Read book of choice"]
    },
    {
      n: "4", title: "Socrates, Plato & Aristotle", focus: "Philosophy is born in Athens (470 – 322 BC)",
      lessons: [
        L("Socrates: the examined life", "Philosophy", ["mm","kn","pj"], "The Socratic method, 'I know that I know nothing', and his trial and death in 399 BC."),
        L("Plato's Republic: what is justice?", "Philosophy / Politics", ["pj","ge"], "The Ring of Gyges: would you be good if you could never be caught? The philosopher-king."),
        L("The Allegory of the Cave & the Forms", "Philosophy", ["kn","mc"], "Is the world we see only shadows?"),
        L("Aristotle: virtue & the golden mean", "Philosophy", ["ge","lv","mm"], "Eudaimonia (flourishing), character, and the great chapters on friendship."),
        L("Women & philosophy", "History of Ideas", ["pj","kn"], "Diotima in the Symposium, Aspasia, and Plato's surprising claim that women could be guardians.")
      ],
      watch: [R("Plato & Aristotle", "Crash Course Philosophy / History"), R("Plato's Allegory of the Cave", "TED-Ed"), R("Socrates", "The School of Life"), R("Aristotle's Ethics", "The School of Life")],
      listen: [R("Socrates (Episodes 2–4)", "Philosophize This!"), R("Plato's Republic", "In Our Time (BBC)"), R("Aristotle's Ethics", "The Partially Examined Life")],
      read: [R("Socrates", "Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/socrates/"), R("Plato", "World History Encyclopedia", "https://www.worldhistory.org/plato/"), R("Aristotle's Ethics", "Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/aristotle-ethics/")],
      homework: ["Read Plato's Apology and the Ring of Gyges passage (Republic Book 2)", "Write your honest answer: what would you do with invisibility?", "Read book of choice"]
    },
    {
      n: "5", title: "Greek Science & the Hellenistic World", focus: "Alexander, Alexandria and the first scientists (600 – 30 BC)",
      lessons: [
        L("The first scientists", "Science", ["kn","nb"], "Thales, Anaximander, Democritus's atoms: explaining nature without gods."),
        L("Pythagoras, Euclid & Archimedes", "Mathematics", ["kn","tc"], "Proof, geometry, and 'Eureka!'"),
        L("Hippocrates & medicine", "Medicine / Ethics", ["kn","ge"], "Disease has natural causes; 'first, do no harm.'"),
        L("Alexander the Great", "History", ["wp","pj"], "An empire from Greece to India in 13 years (336–323 BC)."),
        L("Epicureans, Stoics & Skeptics", "Philosophy", ["mm","ff"], "Three answers to how to be happy in an uncertain world.")
      ],
      watch: [R("Alexander the Great", "Crash Course World History #8"), R("Eratosthenes Measures the Earth", "Carl Sagan, Cosmos"), R("Archimedes", "TED-Ed"), R("The Antikythera Mechanism", "Smithsonian / Nature video")],
      listen: [R("Pythagoras", "In Our Time (BBC)"), R("Epicureanism", "Philosophize This!"), R("Alexander the Great", "The Rest Is History")],
      read: [R("Hellenistic Period", "World History Encyclopedia", "https://www.worldhistory.org/Hellenistic_Period/"), R("Library of Alexandria", "World History Encyclopedia", "https://www.worldhistory.org/Library_of_Alexandria/"), R("Epicurus", "Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/epicurus/")],
      homework: ["Repeat Eratosthenes' experiment with a stick and shadow on the equinox (or use online data)", "Read book of choice"]
    },
    {
      n: "6", title: "India: The Buddha, the Gita & Ashoka", focus: "Karma, suffering, duty and a conqueror who turned to peace (600 – 200 BC)",
      lessons: [
        L("Karma, dharma & reincarnation", "Religion & Philosophy", ["ff","ge","mm"], "The Upanishads' atman and Brahman: 'Thou art that.'"),
        L("The Buddha & the Four Noble Truths", "Religion & Philosophy", ["mm","mc"], "Suffering, craving, and the Eightfold Path. The self as illusion."),
        L("Mahavira & Jain nonviolence", "Religion", ["ge","nb"], "Ahimsa toward every living thing."),
        L("The Bhagavad Gita", "Literature / Philosophy", ["ge","ff","wp"], "Arjuna refuses to fight his kin; Krishna answers with a philosophy of selfless action."),
        L("Ashoka", "History", ["wp","ge","pj"], "After the bloody Kalinga war (c. 261 BC), the Mauryan emperor embraces Buddhism and carves edicts of compassion.")
      ],
      watch: [R("Buddha and Ashoka", "Crash Course World History #6"), R("The Bhagavad Gita", "Let's Talk Religion"), R("Hinduism & Buddhism", "Crash Course World Religions"), R("Who Was the Buddha?", "The School of Life")],
      listen: [R("The Buddha", "Philosophize This!"), R("The Bhagavad Gita", "In Our Time (BBC)"), R("Ashoka the Great", "In Our Time (BBC)")],
      read: [R("Buddhism", "World History Encyclopedia", "https://www.worldhistory.org/buddhism/"), R("Edicts of Ashoka", "World History Encyclopedia", "https://www.worldhistory.org/Edicts_of_Ashoka/"), R("Mauryan Empire", "World History Encyclopedia", "https://www.worldhistory.org/Mauryan_Empire/")],
      homework: ["Read the Bhagavad Gita, chapters 1–3", "Spend a week practicing 10 minutes of mindfulness daily and journal it", "Read book of choice"]
    },
    {
      n: "7", title: "China: Confucius, Laozi & the First Emperor", focus: "Order out of chaos (551 – 87 BC)",
      lessons: [
        L("Confucius: virtue, ritual & relationships", "Philosophy", ["pj","lv"], "Ren (humaneness), li (ritual), filial piety, the gentleman (junzi)."),
        L("Laozi & the Tao", "Philosophy", ["nb","pj","mm"], "Wu wei (effortless action), softness over force."),
        L("Mencius vs Xunzi: are humans good or bad?", "Philosophy", ["ge","mc"], "Mencius: we have innate goodness like sprouts. Xunzi: human nature is bad and must be shaped."),
        L("Legalism & the Qin", "Politics", ["pj","wp"], "Han Feizi's harsh laws; Qin Shi Huang unifies China (221 BC), burns books, builds the Terracotta Army."),
        L("The Han & the Silk Road", "History / Economics", ["ec","tc"], "Confucian bureaucracy, paper, and trade linking China to Rome.")
      ],
      watch: [R("2,000 Years of Chinese History! The Mandate of Heaven and Confucius", "Crash Course World History #7"), R("Confucius", "The School of Life"), R("Laozi", "The School of Life"), R("The Terracotta Army", "National Geographic")],
      listen: [R("Confucius", "In Our Time (BBC)"), R("Taoism", "Philosophize This!"), R("The Qin Dynasty", "The China History Podcast")],
      read: [R("Confucianism", "World History Encyclopedia", "https://www.worldhistory.org/Confucianism/"), R("Qin Dynasty", "World History Encyclopedia", "https://www.worldhistory.org/Qin_Dynasty/"), R("Mencius", "Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/mencius/")],
      homework: ["Read the Tao Te Ching (all 81 short chapters) and Analects Books 1–4", "Debate Mencius vs Xunzi in writing", "Read book of choice"]
    },
    {
      n: "8", title: "The Prophets, Job & the Rise and Fall of the Roman Republic", focus: "Justice for the poor, the problem of evil, and how republics die (800 – 27 BC)",
      lessons: [
        L("The Hebrew prophets", "Religion / Ethics", ["pj","ge"], "Amos and Isaiah: 'let justice roll down like waters.'"),
        L("The problem of evil & the Book of Job", "Philosophy / Religion", ["ge","mm"], "If God is good and all-powerful, why do the innocent suffer?"),
        L("The Roman Republic", "History / Politics", ["pj"], "509 BC: Senate, consuls, tribunes, checks and balances."),
        L("Spartacus & Roman slavery", "History", ["pj","ge","ec"], "A society built on enslaved labor, and the uprising of 73–71 BC."),
        L("How republics fall", "History / Politics", ["pj","wp"], "The Gracchi, Marius and Sulla, Julius Caesar, and Augustus becoming emperor in 27 BC.")
      ],
      watch: [R("The Roman Empire. Or Republic. Or...Which Was It?", "Crash Course World History #10"), R("Overview: Job", "BibleProject"), R("The Fall of the Roman Republic", "Historia Civilis"), R("Julius Caesar", "Kings and Generals")],
      listen: [R("The History of Rome (Episodes 1–45)", "Mike Duncan"), R("The Book of Job", "In Our Time (BBC)"), R("The Fall of the Roman Republic", "The Rest Is History")],
      read: [R("Roman Republic", "World History Encyclopedia", "https://www.worldhistory.org/Roman_Republic/"), R("Problem of Evil", "Internet Encyclopedia of Philosophy", "https://iep.utm.edu/evil-log/"), R("Spartacus", "World History Encyclopedia", "https://www.worldhistory.org/spartacus/")],
      homework: ["Read the Book of Job", "Write a modern 'Job': a dialogue between someone suffering and a friend who tries to explain why", "Read book of choice"]
    }
  ],
  books: [
    B("The Iliad", "Homer", "c. 8th c. BC", ["wp","mm","lv"], "Rage, war and grief. Ends not with victory but with a father begging for his son's body.", "classic"),
    B("The Odyssey", "Homer", "c. 8th c. BC", ["lv","mc","mm"], "The long way home: cunning, temptation, loyalty. Try Emily Wilson's translation.", "classic"),
    B("Oedipus Rex", "Sophocles", "c. 429 BC", ["ff","ge","mc"], "Can you escape your fate? The detective is the culprit.", "classic"),
    B("Antigone", "Sophocles", "c. 441 BC", ["pj","ge","lv"], "Divine law vs the state's law.", "classic"),
    B("The Oresteia", "Aeschylus", "458 BC", ["ge","pj"], "From the blood feud to the law court: the birth of justice.", "classic"),
    B("Medea", "Euripides", "431 BC", ["ge","lv","pj"], "Betrayal and revenge; evil born from injustice.", "classic"),
    B("Apology, Crito & Phaedo", "Plato", "c. 399–360 BC", ["mm","pj","ge"], "Socrates's trial, refusal to escape, and death.", "classic"),
    B("The Republic", "Plato", "c. 375 BC", ["pj","ge","kn"], "What is justice? The Ring of Gyges and the Allegory of the Cave.", "classic"),
    B("Nicomachean Ethics", "Aristotle", "c. 340 BC", ["ge","lv","mm"], "Happiness as a lifetime of virtue; the great chapters on friendship.", "classic"),
    B("History of the Peloponnesian War", "Thucydides", "c. 400 BC", ["wp","pj"], "The Funeral Oration and the Melian Dialogue.", "classic"),
    B("The Histories", "Herodotus", "c. 430 BC", ["wp","kn"], "The first work of history: the Persian Wars and the wonders of the world.", "classic"),
    B("The Bhagavad Gita", "Anonymous (from the Mahabharata)", "c. 200 BC – 200 AD", ["ge","ff","wp","mm"], "On a battlefield, Krishna teaches Arjuna duty and selfless action.", "classic"),
    B("The Upanishads", "Various sages", "c. 800–200 BC", ["mc","mm"], "'Thou art that.' The search for the true self.", "classic"),
    B("The Dhammapada", "Sayings of the Buddha", "c. 3rd c. BC", ["mm","ge","mc"], "'Hatred is never ended by hatred, but by love alone.'", "classic"),
    B("The Ramayana", "Valmiki", "c. 5th c. BC – 2nd c. AD", ["ge","lv"], "Rama vs the demon king Ravana: one of the great good-vs-evil epics.", "classic"),
    B("The Analects", "Confucius", "c. 5th–3rd c. BC", ["pj","lv"], "How to be a good person, child and ruler.", "classic"),
    B("Tao Te Ching", "Laozi", "c. 4th c. BC", ["nb","pj","mm"], "81 short poems on the way of nature and the power of yielding.", "classic"),
    B("The Art of War", "Sun Tzu", "c. 5th c. BC", ["wp","pj"], "'The supreme art of war is to subdue the enemy without fighting.'", "classic"),
    B("The Book of Job", "Hebrew Bible", "c. 6th–4th c. BC", ["ge","mm"], "The greatest ancient text on unjust suffering.", "classic"),
    B("Ecclesiastes", "Hebrew Bible", "c. 3rd c. BC", ["mm"], "'Vanity of vanities, all is vanity.' Ancient existentialism.", "classic"),
    B("SPQR: A History of Ancient Rome", "Mary Beard", "2015", ["pj","wp"], "The best modern history of Rome's first thousand years.", "core"),
    B("The Greeks: A Global History", "Roderick Beaton", "2021", ["pj","ab"], "Greek civilization from the Bronze Age to today.", "core"),
    B("The Song of Achilles", "Madeline Miller", "2011", ["lv","wp","mm"], "The Iliad retold as the love story of Achilles and Patroclus.", "novel"),
    B("Circe", "Madeline Miller", "2018", ["mc","lv","pj"], "The witch of the Odyssey tells her own story.", "novel"),
    B("The Last of the Wine", "Mary Renault", "1956", ["lv","pj","mm"], "Two young Athenians, students of Socrates, during the Peloponnesian War.", "novel"),
    B("Siddhartha", "Hermann Hesse", "1922", ["mm","mc"], "A seeker's path to enlightenment in the Buddha's India.", "novel")
  ],
  materials: {
    documentaries: [R("The Greeks: Crucible of Civilization", "PBS"), R("The Spartans", "PBS (Bettany Hughes)"), R("The Story of India (Episode 2: The Power of Ideas)", "BBC (Michael Wood)"), R("The Story of China", "BBC/PBS (Michael Wood)"), R("Rome", "HBO drama series")],
    channels: [R("Crash Course World History", "YouTube"), R("Overly Sarcastic Productions", "YouTube"), R("Historia Civilis", "YouTube"), R("Let's Talk Religion", "YouTube"), R("The School of Life", "YouTube")],
    tools: [R("Perseus Digital Library", "Tufts University (Greek & Latin texts)"), R("Stanford Encyclopedia of Philosophy", "plato.stanford.edu"), R("Theoi Greek Mythology", "theoi.com")]
  },
  studyGuide: {
    concepts: [
      C("Axial Age", "Karl Jaspers's term for c. 800–200 BC, when foundational thinkers emerged across Eurasia."),
      C("Polis", "Greek city-state, a self-governing community of citizens."),
      C("Direct democracy", "Citizens vote on laws themselves (Athens), rather than through representatives."),
      C("Hubris", "Arrogant overconfidence that offends the gods and brings downfall."),
      C("Catharsis", "Emotional cleansing the audience feels through tragedy (Aristotle)."),
      C("Socratic method", "Teaching by asking probing questions to expose contradictions."),
      C("Theory of Forms", "Plato's idea that perfect, unchanging ideas are more real than physical things."),
      C("Golden mean", "Aristotle's virtue as the midpoint between excess and deficiency."),
      C("Four Noble Truths", "Life involves suffering; craving causes it; it can end; the Eightfold Path ends it."),
      C("Dharma & karma", "Duty/cosmic law and the moral law of cause and effect."),
      C("Ren & li", "Confucian humaneness and ritual propriety."),
      C("Wu wei", "Taoist effortless action in harmony with nature."),
      C("Problem of evil", "How can a good, all-powerful God allow suffering?"),
      C("Republic", "Government where power rests with citizens and elected officials, not a king."),
      C("Hellenism", "The spread of Greek culture after Alexander's conquests.")
    ],
    timeline: [
      T("776 BC", "First Ancient Olympic Games"),
      T("753 BC", "Founding of Ancient Rome (traditional date)"),
      T("c. 750 BC", "Homer's Iliad and Odyssey take written form; Amos and Isaiah prophesy"),
      T("586 BC", "Babylon destroys Jerusalem; the Babylonian exile"),
      T("c. 563–483 BC", "Life of the Buddha (traditional dates; many scholars place him c. 480–400 BC)"),
      T("551–479 BC", "Life of Confucius"),
      T("550 BC", "Cyrus the Great founds the Persian (Achaemenid) Empire"),
      T("539 BC", "Cyrus takes Babylon and allows the Jews to return"),
      T("509 BC", "Roman Republic begins"),
      T("508 BC", "Democracy begins in Athens under Cleisthenes"),
      T("490 BC", "Persian Wars begin: Battle of Marathon"),
      T("480 BC", "Thermopylae and Salamis"),
      T("431–404 BC", "Peloponnesian War"),
      T("399 BC", "Trial and execution of Socrates"),
      T("c. 387 BC", "Plato founds the Academy"),
      T("336–323 BC", "Empire of Alexander the Great"),
      T("c. 268–232 BC", "Reign of Ashoka in India"),
      T("221 BC", "Qin Dynasty unifies China"),
      T("206 BC", "Han Dynasty begins"),
      T("73–71 BC", "Spartacus revolt"),
      T("44 BC", "Julius Caesar assassinated"),
      T("27 BC", "Roman Empire begins under Augustus")
    ],
    people: [
      P("Homer", "Poet of the Iliad and Odyssey"),
      P("Sappho", "Lyric poet of Lesbos, writer of love poetry"),
      P("Pericles", "Leader of Athens in its golden age"),
      P("Socrates", "Philosopher of questioning; executed in 399 BC"),
      P("Plato", "Wrote the dialogues; founded the Academy"),
      P("Aristotle", "Philosopher and scientist; tutor of Alexander"),
      P("Siddhartha Gautama (the Buddha)", "Founder of Buddhism"),
      P("Confucius", "Chinese teacher of virtue and social harmony"),
      P("Cyrus the Great", "Founder of the Persian Empire"),
      P("Ashoka", "Mauryan emperor who renounced war"),
      P("Julius Caesar", "General whose dictatorship ended the Republic")
    ],
    vocab: [
      C("Polis", "Greek city-state"),
      C("Acropolis", "Fortified high city, site of temples like the Parthenon"),
      C("Agora", "Public marketplace and meeting place"),
      C("Democracy", "'Rule by the people'"),
      C("Oligarchy", "Rule by a few"),
      C("Tyranny", "Rule by one who seized power"),
      C("Ostracism", "Athenian vote to exile a citizen for ten years"),
      C("Helot", "Enslaved state-owned laborer in Sparta"),
      C("Hoplite", "Greek citizen-soldier"),
      C("Phalanx", "Tight formation of hoplites"),
      C("Kleos", "Glory won through great deeds"),
      C("Xenia", "Sacred guest-host hospitality"),
      C("Arete", "Excellence or virtue"),
      C("Hubris", "Excessive pride leading to downfall"),
      C("Hamartia", "Tragic flaw or error"),
      C("Catharsis", "Emotional release through tragedy"),
      C("Chorus", "Group commenting on the action in Greek drama"),
      C("Philosophy", "'Love of wisdom'"),
      C("Socratic method", "Questioning to reach understanding"),
      C("Forms", "Plato's perfect ideal realities"),
      C("Eudaimonia", "Flourishing or true happiness"),
      C("Golden mean", "Virtue between two extremes"),
      C("Logos", "Reason, word, or rational order"),
      C("Atom", "Democritus's 'uncuttable' particle"),
      C("Stoicism", "Philosophy of virtue and acceptance"),
      C("Epicureanism", "Philosophy of simple, tranquil pleasure"),
      C("Hellenistic", "Greek-influenced world after Alexander"),
      C("Satrap", "Persian provincial governor"),
      C("Atman", "The true self in Hindu thought"),
      C("Brahman", "Ultimate reality in Hindu thought"),
      C("Samsara", "Cycle of birth, death and rebirth"),
      C("Moksha", "Liberation from samsara"),
      C("Nirvana", "Extinguishing of craving and suffering"),
      C("Dukkha", "Suffering or unsatisfactoriness"),
      C("Ahimsa", "Nonviolence toward all living things"),
      C("Junzi", "Confucian 'gentleman' or exemplary person"),
      C("Filial piety", "Respect and duty toward parents and ancestors"),
      C("Tao", "'The Way', the natural order of the universe"),
      C("Legalism", "Chinese philosophy of strict laws and harsh punishments"),
      C("Prophet", "One who speaks for God, often calling for justice"),
      C("Theodicy", "Attempt to justify God's goodness despite evil"),
      C("Patrician", "Roman aristocrat"),
      C("Plebeian", "Roman commoner"),
      C("Senate", "Roman governing council of elders"),
      C("Consul", "One of two annually elected Roman chief magistrates"),
      C("Tribune", "Official protecting plebeian rights"),
      C("Dictator", "Roman emergency ruler with temporary absolute power")
    ]
  },
  finalExam: {
    documentaries: [R("The Greeks: Crucible of Civilization", "PBS"), R("The Story of India", "BBC (Michael Wood)"), R("The Story of China", "BBC/PBS (Michael Wood)"), R("Ancient Rome: The Rise and Fall of an Empire (Episode 2: Caesar)", "BBC")],
    essays: [
      "The Ring of Gyges asks if we would be just if we could never be caught. Answer using Plato, the Buddha and Confucius.",
      "Compare how Job, the Bhagavad Gita and Greek tragedy explain suffering. Which is most convincing to you?",
      "Why did the Roman Republic fall, and which of its warning signs, if any, do you see in modern democracies?"
    ],
    fieldTrips: [
      F("Seattle Art Museum", "Downtown Seattle", "Greek and Roman objects in the ancient Mediterranean collection."),
      F("Seattle Asian Art Museum", "Volunteer Park, Seattle", "Buddhist sculpture and early Chinese art."),
      F("Seattle Japanese Garden", "Washington Park Arboretum, Seattle", "A setting for reflecting on Taoist and Buddhist ideas of harmony with nature."),
      F("Seattle Shakespeare Company or a local Greek tragedy production", "Seattle", "See classical drama staged live, the way it was meant to be experienced.")
    ]
  },
  projects: {
    art: ["Paint a red-figure-style Greek vase scene from the Iliad", "Sketch a Greek temple and label the column orders (Doric, Ionic, Corinthian)", "Create a mandala inspired by Buddhist art"],
    handsOn: ["Measure the Earth like Eratosthenes", "Hold a mock Athenian assembly vote with friends or family", "Build a model of the Parthenon or the Great Wall"],
    writing: ["Write a Socratic dialogue with yourself about a belief you hold", "Write a tragedy outline with a modern hero whose flaw destroys them", "Keep a 'Confucian, Taoist or Buddhist week' journal"]
  },
  extraCredit: ["Read Sappho's surviving poems (Anne Carson's 'If Not, Winter')", "Learn about the Antikythera mechanism, an ancient Greek analog computer", "Read Aristophanes' comedy 'Lysistrata', in which women go on strike to stop a war", "Study the Celts and the Scythians, the 'barbarians' of Greek and Roman writers"],
  bestCombo: "Read the Iliad and Plato's Apology, listen to Philosophize This! on Socrates and the Buddha, watch Crash Course World History #5–8, and see a Greek tragedy performed live."
});
