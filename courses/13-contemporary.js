COURSES.push({
  id: "contemporary", n: 13,
  title: "Contemporary History", subtitle: "21st Century & Beyond",
  span: "2000 – present day (2026)",
  disciplines: "History • Technology • Ethics • Earth Science • Economics • Literature",
  question: "What does it mean to be human in a connected, warming, AI-shaped world, and what future is worth building?",
  overview: "The internet goes everywhere; smartphones and social media rewire attention and politics. 9/11 and the wars that followed, the 2008 financial crisis, climate change, CRISPR, COVID-19 and the rapid rise of artificial intelligence define the century so far. The course ends with a capstone that brings every track together and connects the Big Bang to your own life.",
  objectives: [
    "Describe major events of the 21st century, including 9/11, the 2008 financial crisis and the COVID-19 pandemic, and explain their causes and effects.",
    "Explain how the internet, smartphones and social media have changed communication, politics and mental life.",
    "Explain the science of climate change and evaluate questions of climate justice.",
    "Describe advances in genetics (the Human Genome Project, CRISPR) and evaluate their ethical implications.",
    "Explain what artificial intelligence is, how modern AI systems work at a high level, and the main debates about AI ethics and risk.",
    "Analyze globalization, inequality and migration in the contemporary world.",
    "Apply moral psychology (Haidt, Kahneman) to understand polarization and moral disagreement.",
    "Interpret contemporary literature and speculative fiction as commentary on technology, power and humanity.",
    "Evaluate competing visions of the future: utopian, dystopian, longtermist and Indigenous perspectives.",
    "Synthesize the entire curriculum into a personal philosophy of life in the capstone project."
  ],
  weeks: [
    {
      n: "1", title: "A New Century: 9/11, War & Globalization",
      focus: "2000–2010: terror, war, and a connected economy",
      lessons: [
        L("September 11 and its aftermath", "History", ["wp","pj","ge"], "The attacks of 2001, the wars in Afghanistan and Iraq, and debates over security vs liberty."),
        L("Globalization", "Economics", ["ec","pj"], "Global supply chains, China's rise, outsourcing, winners and losers."),
        L("Terrorism and radicalization", "Psychology / Politics", ["ge","mc"], "How ordinary people come to commit political violence; parallels to Arendt and Milgram."),
        L("Torture and the ticking bomb", "Ethics", ["ge","pj"], "Utilitarian vs Kantian arguments applied to a real 21st-century debate."),
        L("Profile: Vladimir Putin (born 1952)", "History / Politics / Biography", ["pj","wp","ge"], "A KGB officer in Dresden who rose from Saint Petersburg city hall to the Kremlin in 1999–2000; the Second Chechen War; the steady dismantling of free media, elections and opposition; the 2020 constitutional changes letting him rule potentially until 2036; Georgia (2008), Crimea (2014) and the full-scale invasion of Ukraine (2022). The war and the stalled peace talks as of December 2026, and how scholars explain his regime.")
      ],
      watch: [
        R("9/11: Inside the President's War Room", "BBC / Apple TV+ documentary"),
        R("Globalization I & II", "Crash Course World History"),
        R("The War on Terror explained", "Vox"),
        R("Putin's Road to War", "PBS FRONTLINE")
      ],
      listen: [
        R("9/11", "The Rest Is History"),
        R("Planet Money – globalization episodes", "NPR Planet Money"),
        R("Fiasco: Iraq", "Fiasco (Leon Neyfakh)")
      ],
      read: [
        R("The 9/11 Commission Report (executive summary)", "National Commission on Terrorist Attacks (UNT archive)", "https://govinfo.library.unt.edu/911/report/911Report_Exec.htm"),
        R("Globalization", "Our World in Data", "https://ourworldindata.org/trade-and-globalization"),
        R("Torture", "Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/torture/"),
        R("Vladimir Putin", "Encyclopaedia Britannica", "https://www.britannica.com/biography/Vladimir-Putin")
      ],
      homework: [
        "Interview someone about where they were on September 11, 2001.",
        "Use Our World in Data to chart one global trend since 2000 (poverty, life expectancy, internet use).",
        "Read book of choice",
        "Compare how Putin, Stalin and Hitler each used elections, media and fear. Note the similarities and the important differences."
      ]
    },
    {
      n: "2", title: "The Digital Revolution & Social Media",
      focus: "Web → smartphone (2007) → social media → attention economy",
      lessons: [
        L("From the web to the smartphone", "Technology / History", ["tc"], "Tim Berners-Lee's web (1989–91), Google, the iPhone (2007), and a world online."),
        L("The attention economy", "Economics / Psychology", ["ec","mc","tc"], "Algorithms, engagement, and who profits from your time."),
        L("Misinformation and polarization", "Sociology / Politics", ["pj","kn","ge"], "Echo chambers, filter bubbles and the crisis of shared truth: Orwell's and Huxley's warnings revisited."),
        L("Identity online", "Philosophy / Psychology", ["mc","lv"], "Curated selves, loneliness and connection. What is a friend?"),
        L("Seattle and the tech century", "Local History", ["tc","ec"], "Microsoft, Amazon and how tech has reshaped the Puget Sound region.")
      ],
      watch: [
        R("The Social Dilemma (2020)", "Netflix"),
        R("The Internet (series)", "Crash Course Computer Science"),
        R("How the Internet Works", "Khan Academy / Code.org")
      ],
      listen: [
        R("Your Undivided Attention", "Center for Humane Technology"),
        R("Hard Fork", "The New York Times"),
        R("Reply All (archive)", "Gimlet")
      ],
      read: [
        R("Tim Berners-Lee's original WWW proposal (1989)", "W3C", "https://www.w3.org/History/1989/proposal.html"),
        R("Internet use statistics", "Pew Research Center", "https://www.pewresearch.org/internet/fact-sheet/internet-broadband/"),
        R("Neil Postman, Amusing Ourselves to Death (foreword)", "Wikipedia", "https://en.wikipedia.org/wiki/Amusing_Ourselves_to_Death")
      ],
      homework: [
        "Track one full day of your technology use and write: who is using whom?",
        "Do a 48-hour social media fast and journal the effects.",
        "Read book of choice"
      ]
    },
    {
      n: "3", title: "Climate Change & the Living Planet",
      focus: "The science, the politics and the justice of a warming world",
      lessons: [
        L("The science of climate change", "Earth Science", ["nb","kn"], "The greenhouse effect, CO2 records (the Keeling Curve), IPCC reports, and how we know."),
        L("Climate justice", "Ethics / Politics", ["ge","pj","ec"], "Who causes emissions and who suffers? Duties to the poor and to future generations."),
        L("The sixth extinction", "Biology", ["nb","mm"], "Biodiversity loss, and what earlier mass extinctions teach us."),
        L("Indigenous knowledge and the land", "Philosophy / Ecology", ["nb","lv","kn"], "Robin Wall Kimmerer's reciprocity; Coast Salish relationships with salmon and the Salish Sea."),
        L("Solutions and hope", "Technology / Economics", ["tc","ec","nb"], "Renewables, the Paris Agreement (2015), and what individuals and societies can do.")
      ],
      watch: [
        R("Climate Change (series)", "Crash Course / Kurzgesagt"),
        R("Before the Flood (2016)", "National Geographic"),
        R("Our Planet (2019)", "Netflix")
      ],
      listen: [
        R("How to Save a Planet (archive)", "Spotify / Gimlet"),
        R("Outrage + Optimism", "Christiana Figueres & Tom Rivett-Carnac"),
        R("Climate One", "Climate One")
      ],
      read: [
        R("Climate Change: How Do We Know?", "NASA Science", "https://science.nasa.gov/climate-change/evidence/"),
        R("IPCC Sixth Assessment Report: Summary for Policymakers", "IPCC", "https://www.ipcc.ch/report/ar6/syr/downloads/report/IPCC_AR6_SYR_SPM.pdf"),
        R("CO2 and Greenhouse Gas Emissions", "Our World in Data", "https://ourworldindata.org/co2-and-greenhouse-gas-emissions")
      ],
      homework: [
        "Calculate your carbon footprint and choose three changes to try for a month.",
        "Read the chapter 'Skywoman Falling' from Braiding Sweetgrass and compare it to Genesis.",
        "Read book of choice"
      ]
    },
    {
      n: "4", title: "Genes, Brains & the Pandemic",
      focus: "Human Genome → CRISPR → COVID-19 → mRNA vaccines",
      lessons: [
        L("The Human Genome Project (2003)", "Biology", ["kn","nb"], "Reading the 3 billion letters of human DNA."),
        L("CRISPR and designer babies", "Biology / Ethics", ["ge","ff","tc"], "Doudna and Charpentier (Nobel 2020); the 2018 gene-edited babies scandal. Should we edit human genes?"),
        L("COVID-19", "Medicine / History", ["mm","kn","pj"], "The 2019–2020 pandemic, lockdowns, mRNA vaccines, and comparisons to the Black Death and 1918 flu."),
        L("Neuroscience and free will", "Neuroscience / Philosophy", ["ff","mc"], "Libet's experiments and the debate: if the brain decides, are we free?"),
        L("HIV/AIDS: from death sentence to manageable illness", "Medicine / History / Activism", ["mm","kn","pj","lv"], "The first reports in 1981; fear, stigma and government silence; ACT UP and patient activism; AZT (1987) and combination therapy (1996); PEPFAR (2003); 'undetectable = untransmittable'; and the twice-yearly lenacapavir injection rolling out in 2025–2026 as funding cuts threaten progress.")
      ],
      watch: [
        R("CRISPR: Gene editing and beyond", "Kurzgesagt"),
        R("How mRNA Vaccines Work", "TED-Ed / Vox"),
        R("Free Will", "Crash Course Philosophy"),
        R("How to Survive a Plague (2012)", "Documentary (David France)")
      ],
      listen: [
        R("Radiolab – CRISPR episodes", "Radiolab"),
        R("This Podcast Will Kill You – COVID-19", "Exactly Right"),
        R("Free will", "Philosophize This!")
      ],
      read: [
        R("Human Genome Project fact sheet", "National Human Genome Research Institute", "https://www.genome.gov/about-genomics/educational-resources/fact-sheets/human-genome-project"),
        R("CRISPR", "Broad Institute", "https://www.broadinstitute.org/what-broad/areas-focus/project-spotlight/questions-and-answers-about-crispr"),
        R("COVID-19 data explorer", "Our World in Data", "https://ourworldindata.org/grapher/covid"),
        R("A Timeline of HIV and AIDS", "HIV.gov (US Department of Health and Human Services)", "https://www.hiv.gov/hiv-basics/overview/history/hiv-and-aids-timeline")
      ],
      homework: [
        "Write a pro and con letter about using CRISPR to prevent a genetic disease, then about enhancing intelligence.",
        "Write a personal history of your own COVID-19 experience for future historians.",
        "Read book of choice",
        "Visit the AIDS Memorial Quilt online and write about one panel and the life it remembers."
      ]
    },
    {
      n: "5", title: "Artificial Intelligence & the Question of Mind",
      focus: "Turing → machine learning → large language models",
      lessons: [
        L("A short history of AI", "Technology / History", ["tc","kn"], "Turing's 1950 'imitation game', expert systems, deep learning, and today's large language models."),
        L("Can machines think?", "Philosophy", ["mc","kn"], "The Turing Test, Searle's Chinese Room, and what consciousness might be."),
        L("AI ethics", "Ethics", ["ge","pj","tc"], "Bias, surveillance, jobs, creativity and copyright, and who controls powerful systems."),
        L("AI risk and alignment", "Ethics / Technology", ["ge","mm","tc"], "Can we make powerful AI reliably beneficial? Frankenstein revisited."),
        L("AI and art", "Art", ["ab","tc","mc"], "What is creativity? What is lost and gained when machines make images and music?")
      ],
      watch: [
        R("Artificial Intelligence (series)", "Crash Course AI"),
        R("But what is a neural network?", "3Blue1Brown"),
        R("AlphaGo (2017)", "Documentary (free on YouTube)"),
        R("The Turing Test / Chinese Room", "Crash Course Philosophy")
      ],
      listen: [
        R("Hard Fork – AI episodes", "The New York Times"),
        R("Machine consciousness", "Philosophize This!"),
        R("Your Undivided Attention – AI episodes", "Center for Humane Technology")
      ],
      read: [
        R("Alan Turing, 'Computing Machinery and Intelligence' (1950)", "Mind (1950), scan of original article", "https://opessoa.fflch.usp.br/sites/opessoa.fflch.usp.br/files/Mind-1950-TURING-433-60.pdf"),
        R("The Chinese Room Argument", "Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/chinese-room/"),
        R("Ethics of Artificial Intelligence and Robotics", "Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/ethics-ai/")
      ],
      homework: [
        "Have a conversation with an AI and write an analysis: what does it understand, if anything?",
        "Write a short story in which an AI faces a moral choice between good and evil.",
        "Read book of choice"
      ]
    },
    {
      n: "6", title: "Moral Psychology, Inequality & a Divided World",
      focus: "Why good people disagree",
      lessons: [
        L("Moral foundations theory", "Psychology", ["ge","pj","mc"], "Jonathan Haidt: care, fairness, loyalty, authority, sanctity and liberty."),
        L("Thinking, fast and slow", "Psychology", ["mc","kn"], "Kahneman's two systems and the biases behind our judgments."),
        L("Inequality and the 2008 crisis", "Economics", ["ec","pj"], "The financial crash, Occupy, and debates over capitalism's future."),
        L("Migration and belonging", "Sociology / Literature", ["lv","pj","mc"], "Refugees, borders, and identity in Adichie's Americanah."),
        L("Justice movements of the 21st century", "History", ["pj","ge"], "Marriage equality, #MeToo, Black Lives Matter and global democracy movements.")
      ],
      watch: [
        R("The Moral Roots of Liberals and Conservatives", "Jonathan Haidt (TED)"),
        R("The 2008 Financial Crisis", "Crash Course Economics"),
        R("Inside Job (2010)", "Documentary")
      ],
      listen: [
        R("Hidden Brain", "Hidden Brain Media"),
        R("Planet Money – 2008 crisis episodes", "NPR Planet Money"),
        R("The Ezra Klein Show", "The New York Times")
      ],
      read: [
        R("Moral Foundations questionnaire", "MoralFoundations.org", "https://moralfoundations.org/questionnaires/"),
        R("Global inequality", "Our World in Data", "https://ourworldindata.org/economic-inequality"),
        R("Cognitive biases overview", "Simply Psychology", "https://www.simplypsychology.org/cognitive-bias.html")
      ],
      homework: [
        "Take the Moral Foundations questionnaire and write about your results.",
        "Have a respectful conversation with someone who disagrees with you; write what you learned.",
        "Read book of choice"
      ]
    },
    {
      n: "7", title: "Imagining the Future",
      focus: "Utopias, dystopias, space and the far future",
      lessons: [
        L("Utopia and dystopia", "Literature / Politics", ["pj","ff","ge"], "From More's Utopia to The Handmaid's Tale: why is dystopia easier to imagine?"),
        L("Omelas: would you walk away?", "Ethics / Literature", ["ge","pj"], "Le Guin's perfect city that depends on one suffering child."),
        L("Space exploration", "Science / Technology", ["tc","nb","kn"], "The James Webb Space Telescope (2021), Artemis missions, Mars, and who gets to go."),
        L("Longtermism and duties to the future", "Philosophy", ["ge","mm"], "What do we owe people who don't exist yet? Existential risks."),
        L("The fate of the universe", "Cosmology", ["nb","mm"], "Heat death, Big Rip, Big Crunch: full circle back to the Cosmological Era.")
      ],
      watch: [
        R("The Last Human: A Glimpse into the Far Future", "Kurzgesagt"),
        R("Timelapse of the Future", "melodysheep"),
        R("Utopias and dystopias", "The School of Life / TED-Ed")
      ],
      listen: [
        R("StarTalk – the future of space", "StarTalk"),
        R("The Ezra Klein Show – Octavia Butler / futures episodes", "The New York Times"),
        R("80,000 Hours Podcast – existential risk", "80,000 Hours")
      ],
      read: [
        R("Ursula K. Le Guin, 'The Ones Who Walk Away from Omelas'", "Ursula K. Le Guin official site", "https://www.ursulakleguin.com/biography"),
        R("Artemis program", "NASA", "https://www.nasa.gov/humans-in-space/artemis/"),
        R("Existential Risk", "Future of Life Institute", "https://futureoflife.org/")
      ],
      homework: [
        "Read 'Omelas' and write your answer: would you stay or walk away? Why?",
        "Write a letter to someone living in the year 2126.",
        "Read book of choice"
      ]
    },
    {
      n: "8", title: "CAPSTONE: My Cosmic Story",
      focus: "From the Big Bang to you",
      lessons: [
        L("Tracing your atoms", "Synthesis", ["nb","mm"], "Trace the hydrogen, carbon and iron in your body from the Big Bang and dying stars through Earth's history to you."),
        L("Answering every track's big question", "Synthesis", ["ge","pj","mm","lv","kn","ff","mc","ab","wp","tc","ec","nb"], "Write one paragraph for each seminar class: What is evil? What makes power just? What gives life meaning? What is love? How do we know? Are we free? What is a self? What is beauty for? Why war? What should technology do? What is a fair society? What is our place in the cosmos?"),
        L("Your personal canon", "Literature", ["ab","mc"], "Choose the 10 books from the entire curriculum that most changed you, and explain why."),
        L("Your philosophy of life", "Philosophy", ["mm","ge","lv","ff"], "Write your own short 'Meditations' or 'Essays' in the tradition of Marcus Aurelius and Montaigne."),
        L("Present 'My Cosmic Story'", "Presentation", ["ab","mm"], "Create a final Canva presentation linking the Big Bang to your own life and values.")
      ],
      watch: [
        R("Pale Blue Dot", "Carl Sagan (narration)"),
        R("The Egg", "Kurzgesagt"),
        R("Optimistic Nihilism", "Kurzgesagt")
      ],
      listen: [
        R("Cosmos audiobook (final chapter)", "Carl Sagan"),
        R("On Being with Krista Tippett", "The On Being Project")
      ],
      read: [
        R("Carl Sagan, 'Pale Blue Dot' passage (1994)", "The Planetary Society", "https://www.planetary.org/worlds/pale-blue-dot"),
        R("Your own notes and journal from all 13 eras", "Your Academy notebook")
      ],
      homework: [
        "Build your final Canva presentation: 'My Cosmic Story'.",
        "Write your answers to all twelve track questions.",
        "Choose your personal canon of 10 books.",
        "Read book of choice"
      ]
    }
  ],
  books: [
    B("Never Let Me Go", "Kazuo Ishiguro", "2005", ["lv","mm","tc","ge"], "Students at an English boarding school slowly discover what they were made for.", "classic"),
    B("The Road", "Cormac McCarthy", "2006", ["ge","lv","mm"], "A father and son 'carrying the fire' through a ruined world.", "classic"),
    B("Klara and the Sun", "Kazuo Ishiguro", "2021", ["tc","lv","mc"], "An AI companion observes human love.", "novel"),
    B("Americanah", "Chimamanda Ngozi Adichie", "2013", ["lv","pj","mc"], "Love, race and migration between Nigeria, the US and the UK.", "novel"),
    B("The Righteous Mind", "Jonathan Haidt", "2012", ["ge","pj","mc"], "Why good people are divided by politics and religion.", "core"),
    B("Thinking, Fast and Slow", "Daniel Kahneman", "2011", ["mc","kn"], "The two systems of the mind and our predictable errors.", "core"),
    B("Braiding Sweetgrass", "Robin Wall Kimmerer", "2013", ["nb","lv","kn"], "Indigenous wisdom and botany: a relationship of gratitude with the land.", "core"),
    B("The Sixth Extinction", "Elizabeth Kolbert", "2014", ["nb","tc","ge"], "Pulitzer winner linking past extinctions to human impact today.", "core"),
    B("The Uninhabitable Earth", "David Wallace-Wells", "2019", ["nb","tc"], "A stark look at the consequences of warming.", "core"),
    B("The Emperor of All Maladies", "Siddhartha Mukherjee", "2010", ["kn","mm"], "A 'biography' of cancer.", "core"),
    B("The Code Breaker", "Walter Isaacson", "2021", ["kn","ge","tc"], "Jennifer Doudna, CRISPR and the future of the human race.", "core"),
    B("Humankind: A Hopeful History", "Rutger Bregman", "2019", ["ge","pj"], "Argues humans are basically decent; pair with Lord of the Flies.", "core"),
    B("The Precipice", "Toby Ord", "2020", ["ge","tc","mm"], "The existential risks facing humanity and how to survive them.", "deep"),
    B("Parable of the Sower", "Octavia E. Butler", "1993", ["pj","nb","mm"], "Climate collapse and a young woman who founds a new faith. Set in 2024–2027.", "novel"),
    B("The Left Hand of Darkness", "Ursula K. Le Guin", "1969", ["lv","mc","pj"], "A planet without fixed gender, and an unlikely friendship.", "classic"),
    B("The Ones Who Walk Away from Omelas", "Ursula K. Le Guin", "1973", ["ge","pj"], "A perfect city whose happiness depends on one suffering child. Would you stay?", "classic"),
    B("Dune", "Frank Herbert", "1965", ["pj","nb","ff","ge"], "Ecology, religion, empire and the danger of messiahs.", "classic"),
    B("Foundation", "Isaac Asimov", "1951", ["kn","pj","ff"], "Can math predict and steer the fall of a galactic empire?", "classic"),
    B("Project Hail Mary", "Andy Weir", "2021", ["kn","lv","nb"], "Science, problem-solving and friendship in deep space.", "novel"),
    B("Station Eleven", "Emily St. John Mandel", "2014", ["ab","mm","lv"], "After a pandemic, a traveling troupe performs Shakespeare: 'Survival is insufficient.'", "novel"),
    B("Pale Blue Dot", "Carl Sagan", "1994", ["nb","mm"], "The capstone reading: our tiny, precious home seen from 6 billion km.", "classic"),
    B("The Man Without a Face: The Unlikely Rise of Vladimir Putin", "Masha Gessen", "2012", ["pj","ge"], "A Russian-American journalist's sharp account of how an obscure KGB officer took and kept power.", "core"),
    B("Putin: His Life and Times", "Philip Short", "2022", ["pj","wp"], "A long, balanced biography based on years of research and interviews.", "deep"),
    B("And the Band Played On", "Randy Shilts", "1987", ["mm","pj","lv"], "Landmark journalism on the first years of the AIDS epidemic and the failures to respond.", "core"),
    B("The Great Believers", "Rebecca Makkai", "2018", ["lv","mm"], "A novel about friends lost to AIDS in 1980s Chicago and the grief that follows decades later.", "novel"),
    // ── Added classics (literature expansion) ──
    B("Life of Pi", "Yann Martel", "2001", ["gm","mm","nb"], "A boy, a tiger and a lifeboat: a Booker-winning fable about faith and which story we choose to believe.", "classic"),
    B("The Kite Runner", "Khaled Hosseini", "2003", ["ge","lv","pj"], "Betrayal and redemption across forty years of Afghan history, from the monarchy to the Taliban.", "classic"),
    B("The Curious Incident of the Dog in the Night-Time", "Mark Haddon", "2003", ["mc","kn","lv"], "A logical, literal fifteen-year-old investigates a dog's death and uncovers his family's secrets.", "novel"),
    B("The Book Thief", "Markus Zusak", "2005", ["wp","mm","ge"], "Nazi Germany narrated by Death: a girl discovers that words can destroy and save.", "classic"),
    B("A Thousand Splendid Suns", "Khaled Hosseini", "2007", ["pj","lv","wp"], "Two Afghan women endure war, a cruel marriage and Taliban rule through an unbreakable bond.", "novel"),
    B("The Hunger Games", "Suzanne Collins", "2008", ["pj","wp","tc"], "Bread and circuses for the reality-TV age: a girl volunteers for a televised fight to the death.", "classic"),
    B("The Help", "Kathryn Stockett", "2009", ["pj","lv"], "A bestselling story of Black maids in 1960s Mississippi, read alongside the serious criticism of who tells their story.", "novel"),
    B("Wonder", "R. J. Palacio", "2012", ["lv","mc","ge"], "A boy with a facial difference starts fifth grade, and a whole school learns to 'choose kind'.", "novel"),
    B("The Fault in Our Stars", "John Green", "2012", ["mm","lv"], "Two teenagers with cancer fall in love and ask what makes a short life meaningful.", "novel"),
    B("The Underground Railroad", "Colson Whitehead", "2016", ["pj","ff","ge"], "Pulitzer and National Book Award winner that makes the Underground Railroad a literal train to expose the many faces of American racism.", "classic"),
    B("The Hate U Give", "Angie Thomas", "2017", ["pj","ge","mc"], "A teenager witnesses a police shooting and finds her voice in the era of Black Lives Matter.", "novel"),
    B("Educated", "Tara Westover", "2018", ["kn","mc","ff"], "A memoir of a girl who never went to school and earned a Cambridge PhD, and what education cost her.", "core"),
    B("Becoming", "Michelle Obama", "2018", ["mc","lv","pj"], "The first Black first lady's memoir, from Chicago's South Side to the White House.", "core"),
    B("Where the Crawdads Sing", "Delia Owens", "2018", ["nb","lv","pj"], "A girl raised alone by a North Carolina marsh becomes a murder suspect; nature writing meets mystery.", "novel"),
    B("Hamnet", "Maggie O'Farrell", "2020", ["mm","lv","ab"], "The imagined story of Shakespeare's wife and the son whose death haunts Hamlet.", "classic"),
    B("The Midnight Library", "Matt Haig", "2020", ["mm","mc","ff"], "A library of alternate lives asks what makes a life worth living.", "novel"),
    B("Lessons in Chemistry", "Bonnie Garmus", "2022", ["kn","pj","lv"], "A 1960s chemist turns a TV cooking show into a science lesson and a revolt against sexism.", "novel"),
    B("Demon Copperhead", "Barbara Kingsolver", "2022", ["ec","pj","mc"], "David Copperfield reborn in opioid-era Appalachia; co-winner of the 2023 Pulitzer Prize for Fiction.", "classic"),
    B("Tomorrow, and Tomorrow, and Tomorrow", "Gabrielle Zevin", "2022", ["ab","lv","tc"], "Thirty years of friendship and creative partnership between two video-game designers.", "novel"),
    B("James", "Percival Everett", "2024", ["pj","ff","mc"], "Huckleberry Finn retold by Jim; winner of the 2024 National Book Award and 2025 Pulitzer Prize.", "classic"),
    B("Jane Austen's Bookshelf: A Rare Book Collector's Quest to Find the Women Writers Who Shaped a Legend", "Rebecca Romney", "2025", ["ab","lv","kn"], "A rare-book dealer's quest to read and collect the eight forgotten women novelists Austen read; use it as a guide to this whole reading list.", "core"),
    B("Flesh", "David Szalay", "2025", ["ec","mc","ff"], "Winner of the 2025 Booker Prize: one silent man's life from a Hungarian housing estate to London's super-rich.", "novel"),
    B("Angel Down", "Daniel Kraus", "2025", ["wp","gm","ge"], "Winner of the 2026 Pulitzer Prize for Fiction: World War I soldiers find an angel caught in barbed wire.", "novel"),
    B("The End of Everything", "M. John Harrison", "2026", ["nb","mm","tc"], "Winner of the 2026 Booker Prize, the first science-fiction novel to win it: a strange coastal England after an unexplained catastrophe.", "novel")
  ],
  materials: {
    documentaries: [
      R("The Social Dilemma (2020)", "Netflix"),
      R("Before the Flood (2016)", "National Geographic"),
      R("AlphaGo (2017)", "Documentary"),
      R("Our Planet (2019)", "Netflix")
    ],
    channels: [
      R("Kurzgesagt – In a Nutshell", "YouTube"),
      R("Crash Course AI / Crash Course Computer Science", "YouTube"),
      R("3Blue1Brown", "YouTube"),
      R("Vox", "YouTube")
    ],
    tools: [
      R("Our World in Data", "University of Oxford / Global Change Data Lab"),
      R("Gapminder", "Gapminder Foundation"),
      R("NASA Climate Time Machine", "NASA")
    ]
  },
  studyGuide: {
    concepts: [
      C("Globalization", "Growing interconnection of economies, cultures and people worldwide"),
      C("Attention economy", "Business model treating human attention as a scarce resource to capture and sell"),
      C("Filter bubble", "Personalized information environment that reinforces existing beliefs"),
      C("Greenhouse effect", "Trapping of heat by gases such as CO2 and methane in the atmosphere"),
      C("Climate justice", "Fair distribution of the burdens and responsibilities of climate change"),
      C("CRISPR", "Precise gene-editing tool adapted from a bacterial immune system"),
      C("mRNA vaccine", "Vaccine that instructs cells to make a harmless protein to train immunity"),
      C("Machine learning", "Computers learning patterns from data rather than following explicit rules"),
      C("Large language model", "AI trained on vast amounts of text to predict and generate language"),
      C("AI alignment", "The problem of ensuring AI systems pursue intended, beneficial goals"),
      C("Moral foundations theory", "Haidt's theory that morality rests on several intuitive foundations"),
      C("Cognitive bias", "Systematic error in thinking"),
      C("Longtermism", "View that positively influencing the long-term future is a key moral priority"),
      C("Anthropocene", "Proposed name for the era in which humans dominate Earth's systems"),
      C("Managed democracy", "Regime that keeps elections and parliaments but controls their outcomes, as in Putin's Russia"),
      C("Antiretroviral therapy (ART)", "Combination of drugs that suppresses HIV and lets people live near-normal lifespans"),
      C("Undetectable = Untransmittable (U=U)", "Scientific finding that people with HIV whose viral load is suppressed do not transmit it sexually")
    ],
    timeline: [
      T("1981", "First reports of the illness later named AIDS"),
      T("1996", "Combination antiretroviral therapy transforms HIV treatment"),
      T("1999–2000", "Putin becomes prime minister, then president of Russia"),
      T("2000", "Y2K passes; dot-com bubble bursts"),
      T("2001", "September 11 attacks"),
      T("2003", "Human Genome Project completed; Iraq War begins"),
      T("2003", "PEPFAR launched by the United States"),
      T("2004", "Facebook founded"),
      T("2007", "iPhone released"),
      T("2008", "Global financial crisis"),
      T("2008", "Russia-Georgia war"),
      T("2010–2012", "Arab Spring"),
      T("2012", "CRISPR gene editing described (Doudna & Charpentier)"),
      T("2014", "Russia annexes Crimea; war begins in eastern Ukraine"),
      T("2015", "Paris Climate Agreement"),
      T("2016", "AlphaGo defeats Go champion Lee Sedol"),
      T("2019", "Beginning of COVID-19"),
      T("2020", "Global pandemic; first mRNA vaccines authorized"),
      T("2020", "Russian constitutional changes let Putin run again in 2024 and 2030"),
      T("2021", "James Webb Space Telescope launched"),
      T("2022", "Russia's full-scale invasion of Ukraine; ChatGPT released"),
      T("2025", "Twice-yearly lenacapavir injection approved for HIV prevention"),
      T("Present Day (2026)", "Rapid advancement of AI, biotechnology, and space exploration."),
      T("December 2026", "Russia-Ukraine war continues; short holiday truces agreed but no peace deal"),
    ],
    people: [
      P("Tim Berners-Lee", "Invented the World Wide Web"),
      P("Jennifer Doudna & Emmanuelle Charpentier", "Developed CRISPR gene editing; Nobel Prize 2020"),
      P("Wangari Maathai", "Green Belt Movement founder; Nobel Peace Prize 2004"),
      P("Malala Yousafzai", "Activist for girls' education; youngest Nobel laureate"),
      P("Greta Thunberg", "Youth climate activist"),
      P("Katalin Karikó & Drew Weissman", "mRNA research behind COVID-19 vaccines; Nobel Prize 2023"),
      P("Geoffrey Hinton", "Pioneer of deep learning; Nobel Prize in Physics 2024"),
      P("Robin Wall Kimmerer", "Botanist and author bridging Indigenous and scientific knowledge"),
      P("You", "The final chapter of the story"),
      P("Vladimir Putin", "Former KGB officer; Russia's leader since 1999 (president or prime minister); launched the 2022 invasion of Ukraine"),
      P("Volodymyr Zelensky", "President of Ukraine since 2019; wartime leader since Russia's 2022 invasion"),
      P("Alexei Navalny", "Russian anti-corruption opposition leader; died in an Arctic prison in February 2024"),
      P("Larry Kramer", "Writer and activist; co-founded ACT UP (1987)"),
      P("Françoise Barré-Sinoussi & Luc Montagnier", "Identified HIV in 1983; Nobel Prize 2008")
    ],
    vocab: [
      C("Internet", "Global network of connected computers"),
      C("World Wide Web", "System of linked pages accessed over the internet"),
      C("Algorithm", "Step-by-step procedure, often used to rank and recommend content"),
      C("Social media", "Platforms for sharing content and interacting online"),
      C("Smartphone", "Mobile phone with computing and internet capabilities"),
      C("Echo chamber", "Environment where one only hears views that match one's own"),
      C("Misinformation", "False information spread without intent to deceive"),
      C("Disinformation", "False information spread deliberately"),
      C("Surveillance capitalism", "Profiting from data collected about people's behavior"),
      C("Terrorism", "Violence against civilians to achieve political goals"),
      C("Globalization", "Worldwide integration of economies and cultures"),
      C("Supply chain", "Network that produces and delivers a product"),
      C("Recession", "Significant decline in economic activity"),
      C("Subprime mortgage", "Risky home loan central to the 2008 crisis"),
      C("Inequality", "Unequal distribution of income, wealth or opportunity"),
      C("Climate change", "Long-term shift in global temperatures and weather"),
      C("Greenhouse gas", "Gas that traps heat in the atmosphere"),
      C("Carbon footprint", "Total greenhouse gases caused by a person or activity"),
      C("Keeling Curve", "Record of rising atmospheric CO2 since 1958"),
      C("IPCC", "UN Intergovernmental Panel on Climate Change"),
      C("Renewable energy", "Energy from sources that replenish (sun, wind, water)"),
      C("Biodiversity", "Variety of life in an area or on Earth"),
      C("Sixth extinction", "Current human-driven mass extinction"),
      C("Reciprocity", "Mutual giving and receiving, central to Indigenous ecological ethics"),
      C("Genome", "An organism's complete set of DNA"),
      C("Gene editing", "Changing an organism's DNA directly"),
      C("Germline editing", "Gene changes that would be inherited by future generations"),
      C("Pandemic", "Disease outbreak spreading across countries and continents"),
      C("Epidemiology", "Study of how diseases spread in populations"),
      C("Artificial intelligence", "Machines performing tasks that normally require human intelligence"),
      C("Neural network", "Computing system loosely inspired by brain neurons"),
      C("Deep learning", "Machine learning using many-layered neural networks"),
      C("Turing Test", "Test of whether a machine's conversation is indistinguishable from a human's"),
      C("Chinese Room", "Searle's argument that symbol manipulation is not understanding"),
      C("Consciousness", "Subjective experience; 'what it is like' to be something"),
      C("Algorithmic bias", "Unfair outcomes produced by AI systems trained on biased data"),
      C("Existential risk", "Risk that could permanently destroy humanity's future"),
      C("Polarization", "Division of society into opposing camps"),
      C("Heuristic", "Mental shortcut for making judgments"),
      C("Confirmation bias", "Tendency to favor information that confirms existing beliefs"),
      C("Utopia", "Imagined perfect society"),
      C("Dystopia", "Imagined society of suffering and oppression"),
      C("Heat death", "Possible far-future state of the universe with no usable energy"),
      C("Anthropocene", "Proposed epoch defined by human impact on Earth"),
      C("Siloviki", "Russian officials from the security services and military, Putin's inner power base"),
      C("Oligarch", "Super-rich business figure with political influence"),
      C("Annexation", "One state's forcible incorporation of another's territory"),
      C("HIV", "Human immunodeficiency virus, which attacks the immune system"),
      C("AIDS", "Acquired immunodeficiency syndrome, the advanced stage of untreated HIV infection"),
      C("PrEP", "Pre-exposure prophylaxis: medicine taken to prevent HIV infection"),
      C("ACT UP", "AIDS Coalition to Unleash Power, direct-action activist group founded 1987")
    ]
  },
  finalExam: {
    documentaries: [
      R("The Social Dilemma (2020)", "Netflix"),
      R("Before the Flood (2016)", "National Geographic"),
      R("AlphaGo (2017)", "Documentary"),
      R("Her (2013, Spike Jonze)", "Film"),
      R("Arrival (2016, Denis Villeneuve)", "Film")
    ],
    essays: [
      "Frankenstein (1818) and Klara and the Sun (2021) both imagine created minds. What do they suggest about our responsibilities toward artificial intelligence, and its responsibilities toward us?",
      "Is climate change best understood as a scientific, economic, or moral problem? Use evidence from at least three disciplines.",
      "Capstone essay: Across 13.8 billion years, where do you find meaning? Draw on at least one idea from every era of this curriculum."
    ],
    fieldTrips: [
      F("Pacific Science Center", "Seattle Center", "Exhibits on health, the brain, technology and climate; close the circle back to the Cosmological Era in the planetarium."),
      F("Museum of Pop Culture (MoPOP)", "Seattle Center", "Science fiction and fantasy exhibits connecting to the future-themed reading list."),
      F("Seattle Aquarium (Ocean Pavilion)", "Seattle waterfront", "Ocean ecosystems and the effects of climate change on the Salish Sea and coral reefs."),
      F("Burke Museum of Natural History and Culture", "University of Washington, Seattle", "Coast Salish and Pacific Northwest Native cultures, and the whole story of life on Earth in one building."),
      F("Bill & Melinda Gates Foundation Discovery Center", "Seattle Center (check current hours)", "Exhibits on global health, inequality and innovation.")
    ]
  },
  projects: {
    art: [
      "Design the 'My Cosmic Story' Canva presentation: one slide per era, ending with you.",
      "Create a visual 'personal canon' bookshelf of your 10 most important books.",
      "Make a piece of art with and without AI tools and compare the experience."
    ],
    handsOn: [
      "Build a string timeline of 13.8 billion years across a room, placing all 13 eras.",
      "Plant something native to Washington and keep a journal through the seasons.",
      "Train a simple machine-learning model (e.g. Google's Teachable Machine) to recognize objects."
    ],
    writing: [
      "Write your own 'Meditations': 30 short notes on how you want to live.",
      "Write a letter to yourself to open in 10 years.",
      "Write a short speculative story set in Seattle in 2126."
    ]
  },
  extraCredit: [
    "Re-read one book from the Cosmological Era and note how your understanding has changed.",
    "Read Sapiens and Homo Deus by Yuval Noah Harari and critique their view of the future.",
    "Volunteer for a local climate, literacy or justice organization and reflect on it.",
    "Teach a friend the whole 13.8-billion-year story in 30 minutes."
  ],
  bestCombo: "Watch Kurzgesagt's future videos, read Klara and the Sun and Braiding Sweetgrass, visit the Burke Museum and Pacific Science Center, and finish by building your Canva 'My Cosmic Story'."
});
