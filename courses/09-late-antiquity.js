// ============================================================
//  09 — LATE ANTIQUITY (AD 1–500)
// ============================================================
COURSES.push({
  id: "late-antiquity", n: 9,
  title: "Late Antiquity", subtitle: "AD 1–500",
  span: "27 BC – 500 AD",
  disciplines: "History • Philosophy • Religion • Literature • Law • Engineering",
  question: "How should one live under power one cannot control, and how did new faiths reshape ideas of love, sin and the good?",
  overview: "Augustus turns Rome into an empire that rules the Mediterranean for centuries, with roads, aqueducts, concrete and law. Stoic philosophers, including a former slave and an emperor, teach inner freedom. In Judea, Jesus of Nazareth preaches love of enemies; Christianity spreads, is persecuted, is legalized (313) and becomes Rome's official religion (380). Augustine wrestles with sin, evil and free will. Meanwhile Han China and Gupta India reach golden ages. In 476 the Western Roman Empire falls, while the Eastern (Byzantine) empire endures.",
  objectives: [
    "Explain how Augustus transformed the Roman Republic into an empire and maintained power.",
    "Describe Roman engineering, law, urban life and the Pax Romana.",
    "Analyze the Aeneid as a founding myth of Rome and an exploration of duty, empire and loss.",
    "Explain the core teachings of Stoicism through Seneca, Epictetus and Marcus Aurelius.",
    "Describe the life and teachings of Jesus in historical context and the spread of early Christianity.",
    "Explain the persecution, legalization and establishment of Christianity in the Roman Empire.",
    "Analyze Augustine's account of evil as privation, original sin, and free will.",
    "Compare Han China and Gupta India with Rome as classical empires and centers of learning.",
    "Evaluate competing explanations for the fall of the Western Roman Empire.",
    "Explain why historians now speak of 'transformation' as well as 'decline and fall' in Late Antiquity."
  ],
  weeks: [
    {
      n: "1", title: "Augustus & the Roman Empire", focus: "From republic to empire; the Pax Romana (27 BC – AD 180)",
      lessons: [
        L("Augustus: the first emperor", "History / Politics", ["pj"], "How Octavian kept republican forms while holding all real power."),
        L("The Aeneid: duty over love", "Literature", ["wp","pj","ff","lv"], "Aeneas abandons Dido to found Rome. Virgil's epic of empire, fate and its human cost."),
        L("Roman engineering & daily life", "Technology", ["tc","ec"], "Aqueducts, roads, concrete, the Pantheon, Pompeii's buried streets."),
        L("Gladiators & the arena", "Culture / Ethics", ["ge","ab"], "Bread and circuses: why did Romans enjoy watching people die?"),
        L("Ovid's Metamorphoses", "Literature / Art", ["ab","lv","mc"], "Myths of transformation that inspired Bernini, Titian and Shakespeare.")
      ],
      watch: [R("The Roman Empire. Or Republic. Or...Which Was It?", "Crash Course World History #10"), R("Augustus: First Emperor of Rome", "Kings and Generals"), R("Roman Concrete", "TED-Ed"), R("Pompeii", "Smarthistory")],
      listen: [R("The History of Rome (Episodes 46–100)", "Mike Duncan"), R("Virgil's Aeneid", "In Our Time (BBC)"), R("Augustus", "The Rest Is History")],
      read: [R("Roman Empire", "World History Encyclopedia", "https://www.worldhistory.org/Roman_Empire/"), R("Augustus", "World History Encyclopedia", "https://www.worldhistory.org/augustus/"), R("Pompeii", "World History Encyclopedia", "https://www.worldhistory.org/pompeii/")],
      homework: ["Read the Aeneid, Books 1, 2, 4 and 6", "Begin book of choice under course material", "Read book of choice"]
    },
    {
      n: "2", title: "Stoicism: Freedom Within", focus: "Seneca, Epictetus and Marcus Aurelius (AD 1 – 180)",
      lessons: [
        L("The dichotomy of control", "Philosophy", ["ff","mm","mc"], "Epictetus, a former slave: some things are up to us, some are not."),
        L("Seneca on anger & the shortness of life", "Philosophy", ["mm","lv"], "A tutor to Nero who wrote about virtue while living in luxury: hypocrite or realist?"),
        L("Marcus Aurelius: a philosopher-king?", "Philosophy / History", ["pj","ge","mm"], "Private notes of the most powerful man on Earth, written during war and plague."),
        L("Stoicism today", "Psychology", ["mc"], "How Stoic ideas inspired cognitive behavioral therapy.")
      ],
      watch: [R("Stoicism", "The School of Life"), R("Marcus Aurelius", "Einzelgänger"), R("The Philosophy of Stoicism", "TED-Ed")],
      listen: [R("Stoicism (Episodes 8–10)", "Philosophize This!"), R("Marcus Aurelius", "In Our Time (BBC)"), R("The Daily Stoic Podcast", "Ryan Holiday")],
      read: [R("Stoicism", "Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/stoicism/"), R("Marcus Aurelius", "World History Encyclopedia", "https://www.worldhistory.org/Marcus_Aurelius/"), R("Epictetus", "Internet Encyclopedia of Philosophy", "https://iep.utm.edu/epictetu/")],
      homework: ["Keep a Stoic journal for 7 days, like Marcus Aurelius, ending each entry with one thing in and out of your control", "Read book of choice"]
    },
    {
      n: "3", title: "Jesus & the Early Christians", focus: "A Jewish teacher in Roman Judea and the movement that followed (c. 4 BC – AD 100)",
      lessons: [
        L("Judea under Rome", "History", ["pj","wp"], "Herod, Pharisees, Sadducees, Essenes, Zealots, and the destruction of the Temple (AD 70)."),
        L("The teachings of Jesus", "Religion / Ethics", ["ge","lv","pj"], "The Sermon on the Mount, the parables, 'love your enemies': a moral revolution."),
        L("The Good Samaritan", "Literature / Ethics", ["ge","lv"], "Who is my neighbor? A story that redraws the boundaries of moral concern."),
        L("Paul & the spread of Christianity", "History / Religion", ["pj","lv"], "Letters to Rome and Corinth: 'Love is patient, love is kind.' Faith for Gentiles."),
        L("The Dead Sea Scrolls", "Archaeology", ["kn"], "The 1947 discovery that opened a window on Judaism in Jesus's time.")
      ],
      watch: [R("Christianity from Judaism to Constantine", "Crash Course World History #11"), R("Overview: Matthew", "BibleProject"), R("The Dead Sea Scrolls", "Smithsonian Channel"), R("Who Was the Historical Jesus?", "Religion for Breakfast")],
      listen: [R("The Historical Jesus", "In Our Time (BBC)"), R("St Paul", "In Our Time (BBC)")],
      read: [R("Jesus Christ", "World History Encyclopedia", "https://www.worldhistory.org/Jesus_Christ/"), R("Early Christianity", "World History Encyclopedia", "https://www.worldhistory.org/article/1205/early-christianity/"), R("The Dead Sea Scrolls", "Israel Antiquities Authority Digital Library", "https://www.deadseascrolls.org.il/")],
      homework: ["Read the Sermon on the Mount (Matthew 5–7) and Luke 10:25–37", "Compare the Golden Rule as stated in five traditions", "Read book of choice"]
    },
    {
      n: "4", title: "Persecution, Constantine & a Christian Empire", focus: "From martyrs to state religion (64 – 400)",
      lessons: [
        L("Martyrs & persecution", "History / Religion", ["ge","mm","pj"], "Nero, Perpetua's diary, the Great Persecution under Diocletian."),
        L("Constantine & the Edict of Milan", "History / Politics", ["pj"], "313: Christianity legalized; Nicaea (325) defines doctrine."),
        L("Theodosius & official Christianity", "History", ["pj","ge"], "380: Christianity becomes the state religion. When the persecuted gain power."),
        L("Hypatia & the end of the ancient world", "History of Science", ["kn","pj"], "Mathematician of Alexandria, killed by a mob in 415."),
        L("Early Christian art", "Art History", ["ab"], "Catacomb paintings, the Good Shepherd, and the first basilicas.")
      ],
      watch: [R("Constantine the Great", "Kings and Generals"), R("Hypatia", "TED-Ed"), R("Early Christian Art", "Smarthistory")],
      listen: [R("The Council of Nicaea", "In Our Time (BBC)"), R("Constantine", "The History of Rome (Mike Duncan)"), R("Hypatia", "In Our Time (BBC)")],
      read: [R("Constantine I", "World History Encyclopedia", "https://www.worldhistory.org/Constantine_I/"), R("Edict of Milan", "Fordham Internet History Sourcebooks", "https://sourcebooks.fordham.edu/source/edict-milan.asp"), R("Hypatia of Alexandria", "World History Encyclopedia", "https://www.worldhistory.org/Hypatia_of_Alexandria/")],
      homework: ["Read The Passion of Perpetua and Felicity (a 3rd-century prison diary)", "Read book of choice"]
    },
    {
      n: "5", title: "Augustine & the Problem of Evil", focus: "Sin, grace, free will and the City of God (354 – 430)",
      lessons: [
        L("Confessions: the restless heart", "Literature / Philosophy", ["mc","ge","lv"], "The first great autobiography: a stolen pear and the question of why we do wrong."),
        L("Evil as privation", "Philosophy", ["ge"], "Augustine's answer to the Manichaeans: evil is not a thing but an absence of good (privatio boni)."),
        L("Original sin & free will", "Theology / Philosophy", ["ff","ge"], "Augustine vs Pelagius: can humans choose good on their own?"),
        L("The City of God", "Political Philosophy", ["pj","mm"], "Written after Rome was sacked in 410: the earthly city vs the heavenly city."),
        L("Manichaeism", "Religion", ["ge"], "A dualist religion of light vs darkness, heir to Zoroastrian ideas.")
      ],
      watch: [R("Augustine", "The School of Life"), R("The Problem of Evil", "Crash Course Philosophy #13"), R("Manichaeism", "Let's Talk Religion")],
      listen: [R("Augustine's Confessions", "In Our Time (BBC)"), R("Augustine", "Philosophize This!"), R("Augustine on Evil", "The Partially Examined Life")],
      read: [R("Saint Augustine", "Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/augustine/"), R("The Problem of Evil", "Internet Encyclopedia of Philosophy", "https://iep.utm.edu/evil-log/"), R("Manichaeism", "Encyclopaedia Iranica", "https://www.iranicaonline.org/articles/manicheism-1-general-survey/")],
      homework: ["Read Augustine's Confessions, Books 1–2 and 7–8", "Write: is evil a thing, a force or an absence? Defend your view", "Read book of choice"]
    },
    {
      n: "6", title: "The Wider World: Han China, Gupta India & the Silk Road", focus: "Other classical golden ages (206 BC – 550 AD)",
      lessons: [
        L("Han China", "History / Technology", ["tc","pj"], "Paper (c. AD 105), the civil service, Sima Qian's history, Ban Zhao's 'Lessons for Women'."),
        L("The Silk Road", "Economics / Religion", ["ec","tc"], "Silk, spices, Buddhism and plague travel together across Eurasia."),
        L("Gupta India's golden age", "Science / Math", ["kn","ab"], "Aryabhata, the decimal place-value system, the concept of zero, Kalidasa's poetry."),
        L("Buddhism spreads east", "Religion", ["mm","mc"], "From India to China; the Mahayana ideal of the compassionate bodhisattva."),
        L("Aksum & the Americas", "History", ["pj","ab"], "The Ethiopian kingdom of Aksum, Teotihuacan, and the Classic Maya.")
      ],
      watch: [R("The Silk Road and Ancient Trade", "Crash Course World History #9"), R("Gupta Empire", "Khan Academy"), R("The Han Dynasty", "History Matters"), R("Teotihuacan", "Smarthistory")],
      listen: [R("The Silk Road", "In Our Time (BBC)"), R("The Gupta Empire", "In Our Time (BBC)")],
      read: [R("Han Dynasty", "World History Encyclopedia", "https://www.worldhistory.org/Han_Dynasty/"), R("Gupta Empire", "World History Encyclopedia", "https://www.worldhistory.org/Gupta_Empire/"), R("Silk Road", "World History Encyclopedia", "https://www.worldhistory.org/Silk_Road/")],
      homework: ["Trace one object along the Silk Road and list everyone who handled it", "Read book of choice"]
    },
    {
      n: "7", title: "The Fall of Rome", focus: "Decline, transformation, and what came after (180 – 500)",
      lessons: [
        L("The crisis of the third century", "History / Economics", ["ec","pj","wp"], "26 emperors in 50 years, inflation, plague and invasion."),
        L("Why did Rome fall?", "History", ["pj","ec","wp","nb"], "Gibbon blamed Christianity and decadence; modern historians cite climate, plague, migration, money and division."),
        L("Boethius: philosophy in prison", "Philosophy", ["ff","mm","ge"], "Awaiting execution in 524, he writes The Consolation of Philosophy: fortune, fate and the good."),
        L("Byzantium endures", "History", ["pj","ab"], "Constantinople as the 'New Rome' that lasts until 1453."),
        L("Islam on the horizon", "Preview", ["pj"], "A preview of the Middle Ages: Muhammad is born c. 570 in Mecca.")
      ],
      watch: [R("Fall of the Roman Empire...in the 15th Century", "Crash Course World History #12"), R("The Fall of Rome", "Fall of Civilizations (YouTube)"), R("Why Did the Roman Empire Fall?", "TED-Ed")],
      listen: [R("Fall of Rome (Episodes 101–179)", "The History of Rome (Mike Duncan)"), R("The Fall of the Roman Empire", "Fall of Civilizations Podcast"), R("Boethius", "In Our Time (BBC)")],
      read: [R("Fall of the Western Roman Empire", "World History Encyclopedia", "https://www.worldhistory.org/article/835/fall-of-the-western-roman-empire/"), R("Byzantine Empire", "World History Encyclopedia", "https://www.worldhistory.org/Byzantine_Empire/"), R("Boethius", "Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/boethius/")],
      homework: ["Rank the top five causes of Rome's fall and defend your ranking in one page", "Read book of choice"]
    }
  ],
  books: [
    B("The Aeneid", "Virgil", "19 BC", ["wp","pj","ff","lv"], "Rome's founding epic: duty over love, and the cost of empire.", "classic"),
    B("Metamorphoses", "Ovid", "AD 8", ["ab","lv","mc"], "250 myths of transformation; the source of countless later artworks.", "classic"),
    B("Meditations", "Marcus Aurelius", "c. 170–180", ["mm","ge","mc"], "An emperor's private notes to himself on being a good person.", "classic"),
    B("Enchiridion (Handbook)", "Epictetus", "c. 125", ["ff","mm"], "The shortest guide to Stoic life.", "classic"),
    B("Letters from a Stoic", "Seneca", "c. 65", ["mm","lv"], "On the shortness of life, friendship and anger.", "classic"),
    B("The Gospels (Matthew & Luke)", "New Testament", "c. 70–100", ["ge","lv","pj"], "The Sermon on the Mount and the parable of the Good Samaritan.", "classic"),
    B("Letters of Paul (Romans, 1 Corinthians)", "Paul of Tarsus", "c. 50–60", ["lv","ge"], "Includes the famous hymn to love in 1 Corinthians 13.", "classic"),
    B("Confessions", "Augustine of Hippo", "c. 400", ["mc","ge","lv"], "The first great autobiography: a restless heart and the question of why we do wrong.", "classic"),
    B("The City of God (selections)", "Augustine of Hippo", "426", ["pj","ge","mm"], "History, evil and the two cities, written after the sack of Rome.", "classic"),
    B("The Consolation of Philosophy", "Boethius", "524", ["ff","mm","ge"], "Written in prison awaiting execution: Lady Philosophy explains fortune and goodness.", "classic"),
    B("The Twelve Caesars", "Suetonius", "c. 121", ["pj","ge"], "Gossipy, scandalous biographies of Rome's first emperors.", "classic"),
    B("Annals", "Tacitus", "c. 116", ["pj","wp"], "A sharp-eyed history of tyranny under the early emperors.", "classic"),
    B("Shakuntala", "Kalidasa", "c. 4th–5th c.", ["lv","ab"], "The masterpiece of Sanskrit drama from Gupta India.", "classic"),
    B("Rubicon: The Last Years of the Roman Republic", "Tom Holland", "2003", ["pj","wp"], "A gripping bridge from Republic to Empire.", "core"),
    B("The Fate of Rome: Climate, Disease, and the End of an Empire", "Kyle Harper", "2017", ["nb","ec","kn"], "How plagues and climate change helped bring down Rome.", "deep"),
    B("Augustine of Hippo: A Biography", "Peter Brown", "1967", ["mc","ge"], "The classic life of Augustine by the historian who defined 'Late Antiquity'.", "deep"),
    B("I, Claudius", "Robert Graves", "1934", ["pj","ge","ff"], "The scheming, poisonous Julio-Claudian court seen by a stammering survivor.", "novel"),
    B("Memoirs of Hadrian", "Marguerite Yourcenar", "1951", ["mm","pj","lv"], "A dying emperor reflects on power, love and death.", "novel"),
    B("Quo Vadis", "Henryk Sienkiewicz", "1896", ["ge","lv","pj"], "Nobel-winning novel of love and persecution under Nero.", "novel")
  ],
  materials: {
    documentaries: [R("Ancient Rome: The Rise and Fall of an Empire", "BBC"), R("Meet the Romans with Mary Beard", "BBC"), R("From Jesus to Christ: The First Christians", "PBS Frontline"), R("The Story of India (Episode 3)", "BBC (Michael Wood)")],
    channels: [R("Historia Civilis", "YouTube"), R("Kings and Generals", "YouTube"), R("Religion for Breakfast", "YouTube"), R("BibleProject", "YouTube"), R("Fall of Civilizations", "YouTube")],
    tools: [R("Lacus Curtius (Roman texts in translation)", "University of Chicago"), R("ORBIS: The Stanford Geospatial Network Model of the Roman World", "Stanford University"), R("Perseus Digital Library", "Tufts University")]
  },
  studyGuide: {
    concepts: [
      C("Principate", "Augustus's system: monarchy disguised as a restored republic."),
      C("Pax Romana", "About 200 years of relative peace and stability (27 BC – AD 180)."),
      C("Stoicism", "Virtue is the only true good; focus on what is in your control."),
      C("Dichotomy of control", "Epictetus's division between what is up to us and what is not."),
      C("Love of enemies", "Jesus's radical ethical command in the Sermon on the Mount."),
      C("Martyrdom", "Dying for one's faith; the blood of martyrs as 'seed of the church'."),
      C("Edict of Milan", "313 agreement granting religious tolerance, legalizing Christianity."),
      C("Privatio boni", "Augustine's view that evil is the absence or corruption of good."),
      C("Original sin", "Doctrine that all humans inherit a fallen nature from Adam."),
      C("Free will vs grace", "Debate (Augustine vs Pelagius) over whether humans can choose good unaided."),
      C("Two cities", "Augustine's contrast between the earthly city (self-love) and the city of God (love of God)."),
      C("Silk Road", "Overland trade routes linking China, India, Persia and Rome."),
      C("Decimal system & zero", "Gupta-era Indian mathematics, later spread by Arab scholars."),
      C("Decline and fall vs transformation", "Gibbon's narrative of collapse vs modern views of gradual change.")
    ],
    timeline: [
      T("27 BC", "Roman Empire begins under Augustus"),
      T("19 BC", "Virgil dies leaving the Aeneid"),
      T("4 BC – 30 AD", "Life of Jesus Christ (approximate)"),
      T("c. 50–60", "Paul writes his letters"),
      T("64", "Great Fire of Rome; Nero persecutes Christians"),
      T("70", "Romans destroy the Temple in Jerusalem"),
      T("79", "Vesuvius buries Pompeii"),
      T("c. 105", "Cai Lun refines papermaking in Han China"),
      T("117", "Roman Empire at its greatest extent under Trajan"),
      T("161–180", "Reign of Marcus Aurelius"),
      T("220", "Han Dynasty ends"),
      T("235–284", "Crisis of the Third Century"),
      T("c. 320", "Gupta Empire founded in India"),
      T("313 AD", "Edict of Milan: Christianity legalized in Rome"),
      T("325", "Council of Nicaea"),
      T("330", "Constantinople becomes the new capital"),
      T("380", "Christianity becomes Rome's official religion"),
      T("397–400", "Augustine writes the Confessions"),
      T("410", "Visigoths sack Rome"),
      T("415", "Hypatia murdered in Alexandria"),
      T("476 AD", "Fall of the Western Roman Empire"),
      T("524", "Boethius writes The Consolation of Philosophy in prison")
    ],
    people: [
      P("Augustus", "First Roman emperor"),
      P("Virgil", "Poet of the Aeneid"),
      P("Seneca", "Stoic philosopher and adviser to Nero"),
      P("Epictetus", "Former slave and Stoic teacher"),
      P("Marcus Aurelius", "Stoic emperor and author of Meditations"),
      P("Jesus of Nazareth", "Jewish teacher whose followers founded Christianity"),
      P("Paul of Tarsus", "Apostle who spread Christianity to non-Jews"),
      P("Constantine", "First Christian emperor; legalized Christianity"),
      P("Augustine of Hippo", "Theologian of sin, grace and evil"),
      P("Hypatia", "Mathematician and philosopher of Alexandria"),
      P("Aryabhata", "Gupta-era Indian mathematician and astronomer")
    ],
    vocab: [
      C("Emperor", "Supreme ruler of an empire"),
      C("Princeps", "'First citizen', Augustus's title"),
      C("Principate", "Early imperial system under Augustus"),
      C("Pax Romana", "'Roman Peace'"),
      C("Legion", "Roman army unit of about 5,000 soldiers"),
      C("Aqueduct", "Channel carrying water to cities"),
      C("Forum", "Public square at the center of a Roman city"),
      C("Colosseum", "Rome's great amphitheater"),
      C("Gladiator", "Armed fighter in public entertainment"),
      C("Bread and circuses", "Keeping the public happy with food and spectacle"),
      C("Pietas", "Roman virtue of duty to gods, family and state"),
      C("Epic", "Long narrative poem about heroic deeds"),
      C("Stoicism", "Philosophy of virtue, reason and acceptance"),
      C("Apatheia", "Stoic freedom from destructive passions"),
      C("Logos", "Stoic rational order of the universe"),
      C("Memento mori", "'Remember you will die'"),
      C("Amor fati", "'Love of fate', accepting what happens"),
      C("Messiah", "'Anointed one' expected to save Israel"),
      C("Gospel", "'Good news', an account of Jesus's life"),
      C("Parable", "Short story teaching a moral lesson"),
      C("Apostle", "Messenger sent to spread a faith"),
      C("Gentile", "Non-Jew"),
      C("Agape", "Selfless, unconditional love"),
      C("Martyr", "One who dies for their faith"),
      C("Catacomb", "Underground burial chamber"),
      C("Heresy", "Belief contrary to official doctrine"),
      C("Orthodoxy", "'Right belief', accepted doctrine"),
      C("Creed", "Formal statement of belief (e.g. Nicene Creed)"),
      C("Council", "Assembly of bishops deciding doctrine"),
      C("Bishop", "Church leader overseeing a region"),
      C("Pope", "Bishop of Rome"),
      C("Grace", "Unearned divine help"),
      C("Original sin", "Inherited fallen human nature"),
      C("Privation", "Lack or absence; Augustine's definition of evil"),
      C("Theodicy", "Defense of God's goodness despite evil"),
      C("Manichaeism", "Dualist religion of light versus darkness"),
      C("Pelagianism", "View that humans can be good without special grace"),
      C("Tetrarchy", "Diocletian's rule of four emperors"),
      C("Barbarian", "Roman term for peoples outside the empire"),
      C("Visigoths", "Germanic people who sacked Rome in 410"),
      C("Byzantine Empire", "Eastern Roman Empire centered on Constantinople"),
      C("Silk Road", "Trade routes connecting East and West"),
      C("Bodhisattva", "Being who delays nirvana to help others"),
      C("Mahayana", "'Great Vehicle' branch of Buddhism"),
      C("Civil service exam", "Chinese test for government officials"),
      C("Zero", "Number and placeholder developed in India"),
      C("Fortuna", "Roman goddess of fortune; Boethius's 'wheel of fortune'")
    ]
  },
  finalExam: {
    documentaries: [R("Ancient Rome: The Rise and Fall of an Empire", "BBC"), R("Meet the Romans with Mary Beard", "BBC"), R("From Jesus to Christ: The First Christians", "PBS Frontline"), R("Pompeii: The Last Day", "BBC")],
    essays: [
      "Compare the Stoic and Christian answers to suffering. Can they be combined?",
      "Augustine says evil is an absence of good; Zoroaster and the Manichaeans say it is a real force. Who is right, and why does it matter?",
      "Did Rome 'fall' or 'transform'? Use at least three causes to make your case."
    ],
    fieldTrips: [
      F("Seattle Art Museum", "Downtown Seattle", "Roman portrait busts and ancient Mediterranean art."),
      F("St. James Cathedral", "First Hill, Seattle", "See how Roman basilica architecture shaped Christian churches."),
      F("Seattle Asian Art Museum", "Volunteer Park, Seattle", "Buddhist art of the kind spreading along the Silk Road."),
      F("UW Libraries Special Collections", "Allen Library, University of Washington", "Ask to see facsimiles of early manuscripts and learn how ancient texts survived.")
    ]
  },
  projects: {
    art: ["Make a Roman-style mosaic from paper squares or tiles", "Draw a scene from Ovid's Metamorphoses", "Design a catacomb fresco"],
    handsOn: ["Build a working model aqueduct from cardboard and straws", "Map the Roman Empire at its peak and trace the Silk Road to Han China", "Bake Roman bread from a recipe found in Pompeii"],
    writing: ["Write your own 'Meditations', a week of notes to yourself", "Write a letter from a Christian in the Roman arena to a Stoic friend", "Write a modern 'Consolation of Philosophy' about a loss in your life"]
  },
  extraCredit: ["Read Apuleius' 'The Golden Ass', the only complete Latin novel", "Learn about the Gnostic gospels found at Nag Hammadi", "Explore the Sasanian Persian Empire, Rome's great rival", "Study Pliny the Younger's eyewitness letters about Vesuvius"],
  bestCombo: "Listen to Mike Duncan's The History of Rome, read Meditations and Augustine's Confessions, watch Crash Course #10–12, and visit the Seattle Art Museum."
});
