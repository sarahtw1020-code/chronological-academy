// ============================================================
//  LITERATURE COMPANIONS — 19th century (books published 1800–1899)
//  Part 1: companions for books already in the curriculum.
//  Part 2: companions for newly added 19th-century classics.
// ============================================================

var LIT03_ORIGIN_COMPANION = {
  author: "Charles Darwin", year: 1859, era: "modern",
  kind: "memoir",
  setting: "Nonfiction; evidence gathered worldwide, from the Galapagos to English pigeon lofts",
  summary: "Darwin argues that species are not fixed but change over enormous spans of time, and that the main engine of change is natural selection: individuals vary, more are born than can survive, and those with helpful variations leave more offspring. He builds the case patiently, beginning with domestic breeding (pigeons, dogs, crops) before moving to nature. He confronts the strongest objections himself, including the eye, instinct and gaps in the fossil record. He calls the book 'one long argument.' It ends with the famous image of a 'tangled bank' teeming with life produced by laws acting around us.",
  context: "Darwin had sketched his theory by 1842 and written a longer essay in 1844, but held back for years. In June 1858 he received a letter from Alfred Russel Wallace, working in the Malay Archipelago, outlining nearly the same idea; their papers were presented together at the Linnean Society on 1 July 1858. Darwin then rushed out what he called an 'abstract' of his big book. Britain was a confident industrial and imperial power, but geology had already shown the earth to be very old.",
  themes: ["Deep time", "Struggle and adaptation", "Science versus tradition", "Common descent", "Evidence and argument"],
  author_bio: "Charles Darwin (1809–1882) was the son of a wealthy doctor and grandson of both Erasmus Darwin and the potter Josiah Wedgwood. He abandoned medical training in Edinburgh and studied at Cambridge intending to become a clergyman before sailing on HMS Beagle (1831–1836). He spent the rest of his life as a gentleman naturalist at Down House in Kent, often ill, writing on barnacles, orchids, earthworms and human evolution. He is buried in Westminster Abbey.",
  facts: [
    "The first printing of 1,250 copies was sold out to booksellers on the day of publication, 24 November 1859.",
    "The phrase 'survival of the fittest' was coined by Herbert Spencer; Darwin only added it in the fifth edition (1869).",
    "The book's only illustration is a branching tree diagram, and the word 'evolution' did not appear until the sixth edition (1872), though every edition ends with the word 'evolved.'"
  ],
  discussion: [
    "Why did Darwin begin with pigeon breeding instead of exotic animals?",
    "Which objection to his theory does Darwin take most seriously, and how does he answer it?",
    "Is natural selection a 'cruel' idea, or simply a description? What did Victorians fear it implied?"
  ],
  project: "Run a natural-selection simulation with paper 'moths' of two colors on a patterned background: have a friend 'hunt' them for 30 seconds over several rounds and graph which color survives.",
  pairs_with: "Alfred Russel Wallace and the 1858 Linnean Society presentation"
};

addCompanions({
  "Frankenstein": {
    author: "Mary Shelley", year: 1818, era: "modern",
    kind: "novel",
    setting: "Geneva, Ingolstadt, the Alps, Orkney and the Arctic, 1700s",
    summary: "An Arctic explorer, Robert Walton, rescues a dying man from the ice: Victor Frankenstein, who tells how he discovered the secret of life and built a living being from dead matter. Horrified by what he has made, Victor abandons it. The creature, intelligent and at first gentle, teaches himself to speak and read by secretly watching a family, but every human who sees him reacts with terror. Rejected, he demands a companion and turns to revenge when refused. The novel is told in nested narratives: Walton, Victor and the creature himself.",
    context: "The story began in June 1816 at the Villa Diodati near Geneva, where Lord Byron challenged his guests, including Percy Shelley, John Polidori and Mary, to write ghost stories. It was the 'Year Without a Summer,' when ash from the 1815 eruption of Mount Tambora darkened skies and ruined harvests. Scientists such as Luigi Galvani and his nephew Giovanni Aldini had made dead animal and human bodies twitch with electricity. The book was published anonymously on 1 January 1818.",
    themes: ["Scientific ambition and responsibility", "Creation and abandonment", "Monstrosity and prejudice", "Isolation", "Nature versus nurture"],
    author_bio: "Mary Wollstonecraft Godwin (1797–1851) was the daughter of the feminist Mary Wollstonecraft, who died days after her birth, and the radical philosopher William Godwin. At 16 she ran away with the married poet Percy Bysshe Shelley, whom she married in 1816. She lost three of her four children in infancy or early childhood, and Percy drowned in 1822. She supported herself afterward as a novelist, editor and travel writer.",
    facts: [
      "Mary began the story at 18 and was 20 when it was published.",
      "The creature is never named; calling him 'Frankenstein' came later, largely through stage and film versions.",
      "Polidori's contribution to the same ghost-story contest became 'The Vampyre' (1819), a founding work of vampire fiction."
    ],
    discussion: [
      "Is the creature born evil, or made evil by how he is treated?",
      "Who is the real monster: Victor or his creation?",
      "What would Mary Shelley say about a modern technology such as AI or gene editing?"
    ],
    project: "Write the creature's side as a series of journal entries, then compare his voice with Victor's.",
    pairs_with: "Mary Wollstonecraft and A Vindication of the Rights of Woman"
  },

  "Faust (Part One)": {
    author: "Johann Wolfgang von Goethe", year: 1808, era: "modern",
    kind: "play",
    setting: "A German university town and countryside, late Middle Ages / early modern era",
    summary: "In a 'Prologue in Heaven' modeled on the Book of Job, God allows the devil Mephistopheles to tempt the scholar Heinrich Faust. Faust has mastered every branch of learning and despairs that he knows nothing truly worth knowing. He makes a wager: if Mephistopheles can ever give him a moment so satisfying that he wishes it to last, the devil may have his soul. Rejuvenated, Faust seduces the young Gretchen (Margarete), with tragic results for her. Part One ends in her prison cell.",
    context: "Goethe worked on Faust for about sixty years, from the 1770s until shortly before his death; Part Two was published in 1832, after he died. Part One appeared in 1808, while Napoleon's armies were redrawing the map of Germany. The legend drew on a real wandering magician, Johann Georg Faust (c. 1480–c. 1541), and earlier versions such as Christopher Marlowe's Doctor Faustus.",
    themes: ["The limits of knowledge", "Striving and desire", "Temptation and the devil's bargain", "Guilt and innocence", "Love and destruction"],
    author_bio: "Johann Wolfgang von Goethe (1749–1832) became famous at 24 with The Sorrows of Young Werther (1774). He spent most of his life in Weimar as a government minister, theater director, poet, novelist and scientist. He wrote a Theory of Colours (1810) and studied plant and animal anatomy. He is generally considered the greatest writer in the German language.",
    facts: [
      "Goethe is credited with independently identifying the intermaxillary bone in humans in 1784, evidence that people share anatomy with other mammals.",
      "Faust, Part One has inspired operas by Gounod and Berlioz and is the source of the phrase 'a Faustian bargain.'",
      "Gretchen's fate echoes a real 1772 Frankfurt case: Susanna Margaretha Brandt was executed for killing her newborn, and Goethe followed the trial."
    ],
    discussion: [
      "Why does Goethe begin with a scene borrowed from Job?",
      "Is Faust's endless striving admirable or destructive?",
      "Who pays the price for Faust's bargain, and is that fair?"
    ],
    project: "Write a modern Faustian bargain: what would a 21st-century scholar trade, and for what?",
    pairs_with: "Christopher Marlowe's Doctor Faustus and the Book of Job"
  },

  "Narrative of the Life of Frederick Douglass": {
    author: "Frederick Douglass", year: 1845, era: "modern",
    kind: "memoir",
    setting: "Talbot County and Baltimore, Maryland, c. 1818–1838",
    summary: "Douglass describes his childhood in slavery on Maryland's Eastern Shore: separation from his mother, hunger, cold and the whippings he witnessed. Sent to Baltimore, he begins learning to read until his master forbids it, which convinces him that literacy is the 'pathway from slavery to freedom.' He teaches himself in secret. At sixteen he is sent to a 'slave-breaker,' Edward Covey, and his decision to fight back becomes the turning point of his life. The book ends with his escape north, deliberately without details that could endanger others.",
    context: "Published in 1845 by the Boston Anti-Slavery Office with a preface by William Lloyd Garrison, the book answered people who doubted that such an eloquent speaker could have been enslaved. Naming his enslavers put him at risk of recapture, so he left for a speaking tour of Britain and Ireland (1845–1847). The US was expanding west and arguing over whether new territories would allow slavery.",
    themes: ["Literacy as freedom", "The dehumanizing effects of slavery on enslaved and enslavers", "Religious hypocrisy", "Resistance and self-making", "Identity"],
    author_bio: "Frederick Douglass (c. 1818–1895) was born Frederick Augustus Washington Bailey and never knew his exact birthday. He escaped in September 1838 disguised as a sailor, using borrowed papers, and became the most famous abolitionist speaker in America. He published the North Star newspaper, advised Abraham Lincoln, supported women's suffrage at Seneca Falls (1848), and later served as US Marshal for the District of Columbia and Minister to Haiti.",
    facts: [
      "In 1846 British supporters bought his legal freedom from Hugh Auld for about 150 pounds sterling.",
      "He bought a copy of The Columbian Orator, a schoolbook of speeches, as a boy and studied it to learn rhetoric.",
      "He wrote two later autobiographies, My Bondage and My Freedom (1855) and Life and Times of Frederick Douglass (1881, revised 1892)."
    ],
    discussion: [
      "Why was reading so dangerous to slaveholders?",
      "What does Douglass mean by 'You have seen how a man was made a slave; you shall see how a slave was made a man'?",
      "Why does he refuse to explain how he escaped?"
    ],
    project: "Map Douglass's life with the places he lived and traveled, from the Eastern Shore to Baltimore, New Bedford, Britain and Washington, D.C.",
    pairs_with: "The abolition movement and the Fugitive Slave Act of 1850"
  },

  "Jane Eyre": {
    author: "Charlotte Brontë", year: 1847, era: "modern",
    kind: "novel",
    setting: "Northern England, early 1800s",
    summary: "Orphaned Jane is mistreated by her aunt and sent to Lowood, a harsh charity school. She grows up proud, plain and independent, and becomes governess at Thornfield Hall, where she falls in love with her brooding employer, Edward Rochester. Strange laughter and a mysterious fire hint that the house holds a secret. When the truth is revealed, Jane must choose between love and self-respect. The novel is narrated by Jane herself, directly addressing the reader.",
    context: "Charlotte published it in October 1847 under the male-sounding pseudonym 'Currer Bell,' and it was an immediate bestseller. Her sisters Emily and Anne published as Ellis and Acton Bell the same year. Governesses were one of the few respectable jobs for educated women without money. Lowood was based on the Clergy Daughters' School at Cowan Bridge, where Charlotte's two eldest sisters fell ill; both died of tuberculosis in 1825.",
    themes: ["Independence and self-respect", "Class and gender", "Love versus duty", "Religion and conscience", "Childhood cruelty"],
    author_bio: "Charlotte Brontë (1816–1855) grew up in the parsonage at Haworth, Yorkshire, where the surviving siblings invented elaborate imaginary kingdoms. She worked as a teacher and governess and studied in Brussels. She outlived all five of her siblings, married her father's curate Arthur Bell Nicholls in 1854, and died in 1855, aged 38, probably from complications of early pregnancy.",
    facts: [
      "The original title page read 'Jane Eyre: An Autobiography, edited by Currer Bell.'",
      "Jean Rhys's novel Wide Sargasso Sea (1966) retells the story of Bertha Mason, Rochester's first wife, from her side.",
      "The famous line 'Reader, I married him' opens the final chapter."
    ],
    discussion: [
      "Is Jane a feminist heroine? Why or why not?",
      "How does the novel treat Bertha, and how might a modern reader respond?",
      "Why does Jane leave Thornfield, and was she right?"
    ],
    project: "Read the first chapter of Wide Sargasso Sea and write a short dialogue between Jane and Bertha.",
    pairs_with: "Wuthering Heights and the Brontë family at Haworth"
  },

  "Wuthering Heights": {
    author: "Emily Brontë", year: 1847, era: "modern",
    kind: "novel",
    setting: "Yorkshire moors, late 1700s to 1802",
    summary: "A gentleman named Lockwood rents Thrushcross Grange and visits his savage landlord, Heathcliff, at the farmhouse Wuthering Heights. The housekeeper Nelly Dean tells him the story: Heathcliff, a foundling brought home by Mr. Earnshaw, grew up with Catherine Earnshaw in an all-consuming bond. When Catherine marries the gentle Edgar Linton for status, Heathcliff vanishes and returns rich and bent on revenge against both families. The story stretches into the next generation.",
    context: "Published in December 1847 under the pseudonym 'Ellis Bell,' bound with Anne's Agnes Grey. Many reviewers found it brutal and strange. Emily died of tuberculosis a year later and never saw its rise to classic status. Charlotte's 1850 preface defended and softened the book's reputation.",
    themes: ["Obsessive love", "Revenge", "Nature and wildness", "Class and inheritance", "The supernatural"],
    author_bio: "Emily Brontë (1818–1848) was the most private of the Brontë sisters and rarely left Haworth. She wrote powerful poetry and, with Anne, invented the imaginary kingdom of Gondal. Wuthering Heights was her only novel. She died in December 1848, aged 30.",
    facts: [
      "The story is told through nested narrators: Lockwood writes down what Nelly Dean tells him.",
      "'Wuthering' is a Yorkshire word for the roaring of wind in stormy weather.",
      "Kate Bush's song 'Wuthering Heights' (1978) went to number one in the UK; she shares Emily's birthday, 30 July."
    ],
    discussion: [
      "Is Heathcliff a romantic hero or a villain?",
      "How reliable is Nelly Dean as a narrator?",
      "How does the second generation's story change the meaning of the first?"
    ],
    project: "Draw a family tree of the Earnshaws and Lintons and mark every marriage and revenge plot.",
    pairs_with: "Jane Eyre and the Romantic movement"
  },

  "Oliver Twist": {
    author: "Charles Dickens", year: 1838, era: "modern",
    kind: "novel",
    setting: "An English workhouse town and London's criminal underworld, 1830s",
    summary: "Oliver, an orphan born in a workhouse, is punished for asking for more gruel and sold as an apprentice. He runs away to London, where he falls in with a gang of child pickpockets run by Fagin and the violent Bill Sikes. Kind strangers try to rescue him, but the gang wants him back. The mystery of Oliver's parentage slowly unfolds. Nancy, a young woman in the gang, faces a deadly choice.",
    context: "The novel was serialized in Bentley's Miscellany from 1837 to 1839 and appeared as a book in 1838. It attacked the New Poor Law of 1834, which forced the destitute into harsh workhouses designed to deter them. London was growing fast, with crowded slums and no professional police until 1829. Queen Victoria came to the throne in 1837.",
    themes: ["Poverty and institutional cruelty", "Innocence and corruption", "Crime and the city", "Identity and inheritance", "Charity"],
    author_bio: "Charles Dickens (1812–1870) went to work at 12 in a boot-blacking factory while his father was imprisoned for debt, an experience he kept secret all his life. He became a reporter, then the most popular novelist of his age with The Pickwick Papers. He also edited magazines, gave famous public readings and campaigned on social issues.",
    facts: [
      "The subtitle was 'The Parish Boy's Progress,' echoing Bunyan's The Pilgrim's Progress.",
      "Fagin has long been criticized as an antisemitic caricature; after letters from Eliza Davis, Dickens cut many references to 'the Jew' in later editions and created a sympathetic Jewish character, Riah, in Our Mutual Friend.",
      "The original illustrations were by George Cruikshank."
    ],
    discussion: [
      "Why does Oliver stay good when the people around him do not?",
      "Is Nancy the moral center of the book?",
      "How should we read Fagin today?"
    ],
    project: "Research the menu and daily schedule of an 1830s workhouse and write a day in Oliver's life.",
    pairs_with: "The Industrial Revolution and the Poor Law of 1834"
  },

  "Moby-Dick": {
    author: "Herman Melville", year: 1851, era: "modern",
    kind: "novel",
    setting: "New Bedford, Nantucket and the world's oceans aboard the whaler Pequod, 1840s",
    summary: "'Call me Ishmael.' A restless young man signs on to the whaling ship Pequod with his new friend Queequeg, a harpooner from the South Seas. Captain Ahab, who lost his leg to the white sperm whale Moby Dick, reveals that the voyage is really a hunt for revenge. Between the chase scenes, Melville stops for chapters on whale anatomy, whaling technique, philosophy and the color white. The crew, drawn from all over the world, is swept up in Ahab's obsession.",
    context: "Whaling was a huge American industry, supplying oil for lamps and machinery. Melville drew on the Essex, a Nantucket whaler sunk by a sperm whale in 1820, and on tales of a white whale called 'Mocha Dick.' He wrote the book at his farm near Pittsfield, Massachusetts, where he befriended Nathaniel Hawthorne. America was arguing over slavery and expansion, and some readers see the Pequod as a ship of state.",
    themes: ["Obsession and revenge", "The unknowable universe", "Fate and free will", "Friendship across cultures", "Humanity versus nature"],
    author_bio: "Herman Melville (1819–1891) sailed on the whaler Acushnet in 1841 and deserted in the Marquesas Islands; his South Seas adventure novels Typee and Omoo made him famous. Moby-Dick sold poorly and his reputation collapsed. He spent nearly twenty years as a New York customs inspector and died largely forgotten; a revival in the 1920s made him a giant of American literature.",
    facts: [
      "It first appeared in London in October 1851 as The Whale, in a censored edition missing the epilogue, so British reviewers wondered how Ishmael survived to tell the story.",
      "Melville dedicated the book to Nathaniel Hawthorne.",
      "It sold only about 3,200 copies in the United States in Melville's lifetime (plus roughly 500 in Britain), and it was out of print when he died."
    ],
    discussion: [
      "What does the whale mean to Ahab, to Ishmael and to you?",
      "Why does Melville include so many chapters about whale facts?",
      "Is Ahab a tragic hero or a madman?"
    ],
    project: "Read Nathaniel Philbrick's account of the Essex (In the Heart of the Sea) and compare the real disaster with the novel.",
    pairs_with: "The American whaling industry and the sinking of the Essex (1820)"
  },

  "On the Origin of Species": LIT03_ORIGIN_COMPANION,
  "On the Origin of Species (selections)": LIT03_ORIGIN_COMPANION,

  "Crime and Punishment": {
    author: "Fyodor Dostoevsky", year: 1866, era: "modern",
    kind: "novel",
    setting: "St. Petersburg, Russia, a hot summer in the 1860s",
    summary: "Rodion Raskolnikov, an impoverished former student, convinces himself that an extraordinary man may break moral law for a greater good. He murders a pawnbroker with an axe, and kills her sister when she walks in. The rest of the novel follows not the investigation but his inner torment: fever, paranoia and the cat-and-mouse conversations with the clever detective Porfiry Petrovich. Through Sonya, a devout young woman forced into prostitution to feed her family, he glimpses another path.",
    context: "Serialized in The Russian Messenger in 1866, five years after the emancipation of Russia's serfs. Young radicals were debating 'rational egoism' and whether morality was just a social convention. Dostoevsky was deep in debt; to meet a contract deadline he dictated The Gambler to stenographer Anna Snitkina in less than a month in 1866, and married her the next year.",
    themes: ["Guilt and conscience", "Ideas that kill", "Suffering and redemption", "Poverty", "Pride versus humility"],
    author_bio: "Fyodor Dostoevsky (1821–1881) was arrested in 1849 for belonging to a radical discussion circle, faced a mock execution by firing squad, and spent four years in a Siberian prison camp followed by army service. The experience turned him toward Orthodox Christianity. He struggled with epilepsy, gambling and debt while writing some of the most psychologically intense novels ever written.",
    facts: [
      "The name Raskolnikov comes from the Russian 'raskol,' meaning schism or split.",
      "The murder happens in Part One; the remaining five parts and epilogue deal with its consequences.",
      "Dostoevsky's mock execution on 22 December 1849 was halted at the last moment by a pardon from Tsar Nicholas I that had been arranged in advance."
    ],
    discussion: [
      "What is Raskolnikov's 'extraordinary man' theory, and where does it fail?",
      "Why does Porfiry not simply arrest him?",
      "Is the epilogue's redemption convincing?"
    ],
    project: "Stage the third conversation between Raskolnikov and Porfiry as a short scene with a partner.",
    pairs_with: "Nietzsche's idea of morality beyond good and evil"
  },

  "The Brothers Karamazov": {
    author: "Fyodor Dostoevsky", year: 1880, era: "modern",
    kind: "novel",
    setting: "A provincial Russian town, 1860s",
    summary: "Fyodor Karamazov is a greedy, buffoonish father of three very different sons: passionate Dmitri, intellectual Ivan and gentle Alyosha, a novice at the local monastery; a servant, Smerdyakov, may be a fourth, illegitimate son. Dmitri and his father are rivals over money and the same woman. When the father is murdered, Dmitri is accused. Along the way the novel stages great debates about God, suffering and freedom, including Ivan's poem 'The Grand Inquisitor.'",
    context: "Serialized in The Russian Messenger in 1879–1880. Dostoevsky died in early 1881, a few months after it was finished; he had planned a sequel. Russia was rocked by revolutionary terrorism, and Tsar Alexander II was assassinated weeks after the author's death. In 1878 Dostoevsky's three-year-old son Alyosha died of epilepsy, and the novel's Alyosha bears his name.",
    themes: ["Faith and doubt", "The problem of evil and suffering", "Freedom and responsibility", "Fathers and sons", "Guilt shared by all"],
    author_bio: "Fyodor Dostoevsky (1821–1881) survived a mock execution and Siberian prison to become one of Russia's greatest novelists. Late in life he was celebrated as a national prophet, especially after his 1880 speech on the poet Pushkin. Tens of thousands attended his funeral in St. Petersburg.",
    facts: [
      "After his son's death, Dostoevsky visited the Optina Monastery with the philosopher Vladimir Solovyov; its elders helped inspire Father Zosima.",
      "Sigmund Freud called it 'the most magnificent novel ever written' in his 1928 essay 'Dostoevsky and Parricide.'",
      "'The Grand Inquisitor' is often read on its own as a work of philosophy."
    ],
    discussion: [
      "How does Alyosha answer Ivan's rebellion without arguing?",
      "Who is guilty of the father's death, legally and morally?",
      "What does Zosima mean when he says each of us is responsible for all?"
    ],
    project: "Write a short reply to 'The Grand Inquisitor' in the voice of a modern believer or skeptic.",
    pairs_with: "The Book of Job and the problem of evil"
  },

  "Anna Karenina": {
    author: "Leo Tolstoy", year: 1878, era: "modern",
    kind: "novel",
    setting: "St. Petersburg, Moscow and the Russian countryside, 1870s",
    summary: "'All happy families are alike; each unhappy family is unhappy in its own way.' Anna, a beautiful St. Petersburg aristocrat married to the cold official Karenin, falls passionately in love with the cavalry officer Count Vronsky. Their affair destroys her place in society while his career survives. Alongside her story runs that of Konstantin Levin, an awkward landowner searching for meaning in farming, marriage to Kitty and faith. The two plots contrast two kinds of love and two ways of living.",
    context: "Serialized in The Russian Messenger from 1875 to 1877; the editor refused to print the final part because it criticized Russian volunteers going to fight in Serbia, so Tolstoy published it separately. The book appeared complete in 1878. Russia was modernizing fast, with railways, banks and debates over the freed serfs. Tolstoy was heading toward the spiritual crisis that would transform his life.",
    themes: ["Love, passion and marriage", "Hypocrisy and double standards", "Society and judgment", "The search for meaning", "Modernity and the railway"],
    author_bio: "Count Leo Tolstoy (1828–1910) was born on his family estate, Yasnaya Polyana, south of Moscow, served as an artillery officer in the Crimean War, and married Sofya Behrs in 1862; they had 13 children. After his two great novels he turned to radical Christian pacifism, renouncing property and copyrights, which divided his family. At 82 he left home secretly and died at a railway station at Astapovo.",
    facts: [
      "In 1872 a woman named Anna Pirogova threw herself under a train near Yasnaya Polyana after being abandoned by her lover, a neighbor of Tolstoy's; Tolstoy saw her body.",
      "Levin's proposal to Kitty using chalked initials on a card table reproduces how Tolstoy proposed to Sofya.",
      "Levin's name comes from Tolstoy's own first name, Lev."
    ],
    discussion: [
      "Is Anna a victim of society, of Vronsky, or of herself?",
      "Why does Tolstoy give Levin almost as much space as Anna?",
      "How are trains used throughout the book?"
    ],
    project: "Track the railway scenes in the novel and write a short essay on what the train symbolizes.",
    pairs_with: "Middlemarch and the 19th-century marriage novel"
  },

  "The Death of Ivan Ilyich": {
    author: "Leo Tolstoy", year: 1886, era: "modern",
    kind: "short-story",
    setting: "St. Petersburg and a Russian provincial city, 1880s",
    summary: "The novella opens at the funeral, where Ivan Ilyich's colleagues are mostly thinking about the promotions his death will create. It then tells his life: a successful judge who did everything 'correctly' and pleasantly, married for convenience and decorated his home just so. After a minor fall, a mysterious illness slowly kills him. Facing death, he is surrounded by lies and polite pretense, except for the peasant servant Gerasim, who cares for him honestly. In his last hours Ivan finally asks whether his whole life was wrong.",
    context: "Tolstoy wrote it after the spiritual crisis described in his A Confession, completing it in March 1886. It was partly inspired by the 1881 death of Ivan Ilyich Mechnikov, a Tula court prosecutor whose last thoughts reached Tolstoy through family members. Russian bureaucracy and the professional classes were expanding rapidly.",
    themes: ["Mortality", "Authentic versus artificial life", "Social pretense", "Compassion", "Spiritual awakening"],
    author_bio: "Leo Tolstoy (1828–1910), author of War and Peace and Anna Karenina, spent his later decades writing moral tales and religious essays. His ideas on nonviolent resistance influenced Mahatma Gandhi, with whom he corresponded in 1909–1910.",
    facts: [
      "Mechnikov was the brother of Ilya (Élie) Metchnikoff, who won the 1908 Nobel Prize in medicine.",
      "The famous line about Ivan's life is that it was 'most simple and most ordinary and therefore most terrible.'",
      "The novella is often taught in medical schools to discuss honesty and care for the dying."
    ],
    discussion: [
      "Why does Tolstoy start with the funeral?",
      "What does Gerasim give Ivan that no one else can?",
      "What would a life that was 'right' look like to Tolstoy?"
    ],
    project: "Interview a hospice worker or read about palliative care, and compare modern end-of-life care with Ivan's experience.",
    pairs_with: "Meaning & Mortality track: Gilgamesh to Viktor Frankl"
  },

  "Middlemarch": {
    author: "George Eliot", year: 1871, era: "modern",
    kind: "novel",
    setting: "Middlemarch, a fictional town in the English Midlands, 1829–1832",
    summary: "Idealistic Dorothea Brooke longs to do something great and marries the dry old scholar Casaubon, hoping to help his life's work; the marriage is a disaster. The young doctor Tertius Lydgate arrives with plans to reform medicine but is trapped by debt and a shallow wife, Rosamond. Around them, a whole town of farmers, bankers, clergy and gossips struggles with money, ambition and scandal. Eliot follows how ordinary choices ripple outward through a community.",
    context: "Published in eight installments in 1871–1872 and subtitled 'A Study of Provincial Life.' It is set during the debates over the Great Reform Act of 1832, new railways and cholera fears. Eliot wrote forty years later, as Britain again debated reform and women's education.",
    themes: ["Idealism versus reality", "Marriage", "Reform and change", "Vocation and ambition", "The unhistoric acts of ordinary people"],
    author_bio: "George Eliot was the pen name of Mary Ann Evans (1819–1880). A brilliant self-taught scholar, she translated German theology (Strauss's Life of Jesus, Feuerbach's The Essence of Christianity) and edited the Westminster Review. She lived openly for 24 years with the married writer George Henry Lewes, which scandalized society. She married John Cross in 1880 and died that December.",
    facts: [
      "Virginia Woolf called it 'one of the few English novels written for grown-up people.'",
      "Eliot chose a male pen name partly so her fiction would be judged seriously and separately from her scandalous private life.",
      "The final sentences praise those 'who lived faithfully a hidden life, and rest in unvisited tombs.'"
    ],
    discussion: [
      "Is Dorothea's life a failure or a quiet success?",
      "How does money shape the choices of Lydgate and Fred Vincy?",
      "What does Eliot mean by 'unhistoric acts'?"
    ],
    project: "Make a web diagram of Middlemarch's characters showing how one person's decision affects at least three others.",
    pairs_with: "The Great Reform Act of 1832"
  },

  "The Communist Manifesto": {
    author: "Karl Marx & Friedrich Engels", year: 1848, era: "modern",
    kind: "memoir",
    setting: "Nonfiction political pamphlet; industrial Europe, 1840s",
    summary: "'A spectre is haunting Europe, the spectre of communism.' The pamphlet argues that all history is the history of class struggle. The bourgeoisie (owners of capital) has revolutionized the world, created enormous wealth and swept away old traditions, but it has also created the proletariat, industrial workers who own nothing but their labor. Marx and Engels predict that workers will overthrow the system and abolish private property in the means of production. It ends with the call 'Workers of all countries, unite!'",
    context: "Commissioned by a small secret society, the Communist League, it was published in German in London in February 1848, written mostly by Marx, then 29, with Engels, 27. The same month, revolution broke out in Paris and soon spread across Europe, though the pamphlet had almost no role in starting it. Engels had studied factory conditions in Manchester, described in The Condition of the Working Class in England (1845).",
    themes: ["Class struggle", "Capitalism and its transformations", "Revolution", "Globalization", "Labor and alienation"],
    author_bio: "Karl Marx (1818–1883) was a German philosopher and journalist expelled from several countries who spent most of his life in London writing Capital. Friedrich Engels (1820–1895), son of a textile manufacturer, ran his family's Manchester mill and supported Marx financially for decades.",
    facts: [
      "Its original title was Manifest der Kommunistischen Partei (Manifesto of the Communist Party).",
      "The first English translation, by Helen Macfarlane, appeared in 1850 in the Chartist paper The Red Republican.",
      "Its description of capitalism spreading across the globe and constantly revolutionizing production is still quoted by economists of all views."
    ],
    discussion: [
      "Which predictions in the Manifesto came true, and which did not?",
      "Why have 20th-century regimes claiming Marx's name been so repressive?",
      "How does the Manifesto describe what capitalism does to family and tradition?"
    ],
    project: "Make a two-column chart comparing the Manifesto's ten demands with laws that exist today (e.g., progressive income tax, free public education).",
    pairs_with: "The Revolutions of 1848 and the Industrial Revolution"
  },

  "Beyond Good and Evil": {
    author: "Friedrich Nietzsche", year: 1886, era: "modern",
    kind: "memoir",
    setting: "Nonfiction philosophy in aphorisms",
    summary: "Nietzsche attacks philosophers for passing off their prejudices as objective truth and calls for 'free spirits' who will question everything, including the value of truth itself. He distinguishes 'master morality,' which values strength, pride and nobility, from 'slave morality,' which he says grew out of resentment and values humility and pity. He criticizes Christianity, democracy and nationalism, as well as German antisemitism. The book is written in nine parts made of short sections and aphorisms.",
    context: "Nietzsche published it at his own expense in 1886, subtitled 'Prelude to a Philosophy of the Future.' Europe was confident in science, progress and nationalism, and the new German Empire was only 15 years old. Nietzsche was living as a wanderer in Switzerland and Italy, plagued by illness and near-blindness.",
    themes: ["Critique of morality", "Will to power", "Truth and perspective", "Nobility and the 'free spirit'", "Religion and its effects"],
    author_bio: "Friedrich Nietzsche (1844–1900) became a professor of classical philology at Basel at 24 but resigned for health reasons in 1879. He suffered a mental collapse in Turin in January 1889 and never recovered. His sister Elisabeth Förster-Nietzsche controlled his writings and later promoted him to the Nazis, a distortion of a thinker who mocked German nationalism and antisemitism.",
    facts: [
      "Aphorism 146 contains the famous line warning that whoever fights monsters should take care not to become a monster.",
      "Nietzsche broke with the composer Richard Wagner partly over Wagner's antisemitism and nationalism.",
      "He sold very few copies in his lifetime; his fame came in the 1890s, when he could no longer know of it."
    ],
    discussion: [
      "What is the difference between master and slave morality?",
      "Is Nietzsche destroying morality or calling for a new one?",
      "How did Elisabeth's editing change the way the world read him?"
    ],
    project: "Pick five aphorisms and write a one-paragraph response to each, agreeing or arguing back.",
    pairs_with: "Crime and Punishment and the Good vs Evil track"
  },

  "Strange Case of Dr Jekyll and Mr Hyde": {
    author: "Robert Louis Stevenson", year: 1886, era: "modern",
    kind: "novel",
    setting: "London, 1880s",
    summary: "The lawyer Mr. Utterson is troubled by his respectable friend Dr. Henry Jekyll's connection to Edward Hyde, a small, repellent man who tramples a child and later commits a murder. Why has Jekyll made Hyde his heir? The mystery unfolds through letters and testimonies. The truth, revealed in Jekyll's final confession, is that a potion lets him become Hyde, releasing his darker self, and the transformations are growing harder to control.",
    context: "Published in January 1886, the 'shilling shocker' sold some 40,000 copies in Britain in its first six months. Victorian society prized respectability while hiding vice, and new sciences were exploring the mind and heredity. Stevenson wrote it in Bournemouth while seriously ill.",
    themes: ["The divided self", "Respectability and hypocrisy", "Science and its limits", "Addiction", "Repression"],
    author_bio: "Robert Louis Stevenson (1850–1894), born in Edinburgh, trained as an engineer and lawyer before turning to writing. Chronically ill with lung disease, he traveled constantly and wrote Treasure Island and Kidnapped. He settled in Samoa in 1890, where the islanders called him 'Tusitala,' teller of tales, and died there in 1894.",
    facts: [
      "The official title has no 'The': Strange Case of Dr Jekyll and Mr Hyde.",
      "Stevenson was fascinated by Deacon William Brodie, an Edinburgh cabinetmaker and councilor by day and burglar by night, hanged in 1788.",
      "According to family accounts, Stevenson burned his first draft after his wife Fanny criticized it, then rewrote the story in a few days."
    ],
    discussion: [
      "Is Hyde a separate person or Jekyll himself?",
      "Why is the story told through Utterson rather than Jekyll until the end?",
      "What Victorian fears does the novel tap into?"
    ],
    project: "Rewrite one scene as a modern news report or podcast episode investigating 'the Hyde case.'",
    pairs_with: "Victorian London and the Good vs Evil track"
  },

  "The Picture of Dorian Gray": {
    author: "Oscar Wilde", year: 1890, era: "modern",
    kind: "novel",
    setting: "London high society and its opium dens, 1880s–1890s",
    summary: "The painter Basil Hallward creates a portrait of the beautiful young Dorian Gray. Under the influence of the witty, cynical Lord Henry Wotton, Dorian wishes the portrait could age instead of him, and the wish comes true. As he pursues pleasure and commits cruelties, he stays young while the hidden portrait grows hideous. Eventually he must confront what the painting shows.",
    context: "It first appeared in Lippincott's Monthly Magazine in July 1890; critics attacked it as immoral. Wilde expanded it from 13 to 20 chapters for the 1891 book and added a preface of aphorisms defending art, beginning 'There is no such thing as a moral or an immoral book.' The 'Aesthetic movement' preached 'art for art's sake.'",
    themes: ["Beauty and youth", "Art and morality", "Influence and corruption", "Hidden lives", "Conscience"],
    author_bio: "Oscar Wilde (1854–1900), born in Dublin, was famous for his wit, his plays and his flamboyant style. In 1895 he sued the Marquess of Queensberry for libel, lost, and was convicted of 'gross indecency' with men, serving two years' hard labor. He died in poverty in Paris at 46.",
    facts: [
      "The editor of Lippincott's commissioned it at an 1889 dinner in London at which Arthur Conan Doyle was also commissioned; Doyle wrote The Sign of the Four.",
      "Passages from the novel were read in court during Wilde's 1895 libel trial as evidence against him.",
      "It is Wilde's only novel."
    ],
    discussion: [
      "Is Lord Henry responsible for Dorian's corruption?",
      "Does the novel contradict its own preface about art and morality?",
      "What would Dorian's portrait look like in the age of social-media filters?"
    ],
    project: "Create two portraits of a fictional character: the public face and the 'hidden portrait' showing their choices.",
    pairs_with: "The Aesthetic movement and Oscar Wilde's trials (1895)"
  },

  "Heart of Darkness": {
    author: "Joseph Conrad", year: 1899, era: "modern",
    kind: "novel",
    setting: "London and the Congo River, Congo Free State, 1890s",
    summary: "On a boat on the Thames, the sailor Marlow tells of his journey up an African river (clearly the Congo) as captain of a steamboat for a Belgian trading company. He witnesses chained workers, pointless brutality and greed for ivory. Everyone talks of Mr. Kurtz, a brilliant agent deep in the interior. When Marlow finally reaches him, he finds a man who has set himself up as a god and whose last words are 'The horror! The horror!'",
    context: "First serialized in Blackwood's Magazine in 1899, it was published as a book in 1902. The Congo was then the private colony of King Leopold II of Belgium, where forced labor for ivory and rubber killed huge numbers of people. Conrad himself had captained a river steamer on the Congo in 1890.",
    themes: ["Imperialism and greed", "Civilization versus savagery (and who is truly savage)", "Moral darkness", "Truth and lies", "Isolation"],
    author_bio: "Joseph Conrad (1857–1924) was born Józef Teodor Konrad Korzeniowski to Polish parents in Berdychiv, then in the Russian Empire (now Ukraine). Orphaned young, he went to sea at 16 and became a British merchant captain. English was his third language, after Polish and French, yet he became one of its greatest stylists.",
    facts: [
      "In a 1975 lecture (revised for print in 1977), Nigerian novelist Chinua Achebe called Conrad 'a thoroughgoing racist' for how Africans are depicted, sparking a debate still alive today.",
      "Francis Ford Coppola's film Apocalypse Now (1979) moves the story to the Vietnam War.",
      "The steamer Conrad commanded on the Congo in 1890 was the Roi des Belges ('King of the Belgians')."
    ],
    discussion: [
      "Does the novel criticize imperialism, or repeat its racism, or both?",
      "Why does Marlow lie to Kurtz's fiancée at the end?",
      "Why tell the story on the Thames rather than directly?"
    ],
    project: "Read Achebe's essay 'An Image of Africa' and write a response defending or challenging his argument with evidence from the book.",
    pairs_with: "King Leopold II and the Congo Free State"
  },

  "The Voyage of the Beagle": {
    author: "Charles Darwin", year: 1839, era: "modern",
    kind: "memoir",
    setting: "South America, the Galapagos, Australia and around the world, 1831–1836",
    summary: "Darwin's lively travel journal from his five-year voyage on the survey ship HMS Beagle. He rides with gauchos on the Argentine pampas, digs up giant fossil mammals, experiences an earthquake in Chile, crosses the Andes and meets the people of Tierra del Fuego. He describes slavery in Brazil with disgust. His few weeks in the Galapagos Islands in 1835 later prove crucial to his thinking.",
    context: "First published in 1839 as the third volume of Captain Robert FitzRoy's account of the voyages, it was soon reissued alone as the Journal of Researches. The Beagle's job was to chart coastlines for the Royal Navy. Darwin was 22 when it sailed on 27 December 1831, as an unpaid gentleman naturalist and companion to the captain.",
    themes: ["Exploration", "Observation of nature", "Geology and deep time", "Encounters between cultures", "The seeds of evolution"],
    author_bio: "Charles Darwin (1809–1882) returned from the voyage a respected naturalist and spent the next two decades developing the theory of natural selection. The voyage was the only great journey of his life; afterward he rarely left England.",
    facts: [
      "Darwin was seasick for much of the five years and spent much of the voyage on land.",
      "It was the Galapagos mockingbirds, not the famous finches, that first made Darwin suspect species could change; he did not carefully label his finches by island.",
      "Captain FitzRoy later founded what became Britain's Met Office and is credited with popularizing the term 'weather forecast.'"
    ],
    discussion: [
      "What surprised Darwin most, and why?",
      "How does Darwin describe the Fuegians, and what do his views reveal about his time?",
      "How does the earthquake in Chile change his ideas about geology?"
    ],
    project: "Keep a two-week naturalist's journal of a local park or yard, with dated sketches and observations in Darwin's style.",
    pairs_with: "On the Origin of Species"
  },

  "Journey to the Center of the Earth": {
    author: "Jules Verne", year: 1864, era: "modern",
    kind: "novel",
    setting: "Hamburg, Iceland and the earth's interior, 1863",
    summary: "The impulsive Professor Otto Lidenbrock decodes a runic message by a 16th-century Icelandic alchemist, Arne Saknussemm, claiming that the crater of Snaefellsjökull leads to the center of the earth. With his reluctant nephew Axel and the calm Icelandic guide Hans, he descends. They find vast caverns, an underground sea and creatures from the age of reptiles. Their exit is as dramatic as their entry.",
    context: "Published by Pierre-Jules Hetzel as part of the 'Extraordinary Voyages' series. The 1860s were an era of new geology and paleontology, as scientists debated the earth's age and the nature of fossils. Verne expanded the 1867 edition to reflect new discoveries about prehistoric humans.",
    themes: ["Scientific adventure", "Deep time and fossils", "Curiosity and courage", "Nature's power", "Uncle and nephew"],
    author_bio: "Jules Verne (1828–1905), born in Nantes, studied law before writing plays and then scientific adventure novels such as Twenty Thousand Leagues Under the Seas and Around the World in Eighty Days. He is often called a father of science fiction and is among the most translated authors in history.",
    facts: [
      "The travelers enter through Snaefellsjökull in Iceland and emerge at Stromboli in Italy.",
      "Arne Saknussemm is fictional.",
      "The science of the time already doubted a hollow earth; Verne used real debates about the earth's internal heat as part of the drama."
    ],
    discussion: [
      "What does Verne get right and wrong about the earth's interior?",
      "Why tell the story through the frightened Axel?",
      "How does the book reflect 1860s debates about the age of the earth?"
    ],
    project: "Draw a cross-section of the earth as Verne imagined it beside one based on modern geology.",
    pairs_with: "The discovery of deep time and the geological eras"
  },

  "The Water-Babies": {
    author: "Charles Kingsley", year: 1863, era: "modern",
    kind: "children",
    setting: "Northern England and an imaginary underwater world, 1860s",
    summary: "Tom is a young chimney sweep, beaten by his master and never taught right from wrong. Chased from a great house, he falls into a river and is transformed into a tiny 'water-baby.' In the underwater world he learns moral lessons from fairies such as Mrs. Doasyouwouldbedoneby and Mrs. Bedonebyasyoudid. His journey takes him across the seas to the end of the world.",
    context: "Serialized in Macmillan's Magazine in 1862–1863. Child sweeps still climbed chimneys despite earlier laws, and the book is often credited with helping pass the Chimney Sweepers Regulation Act of 1864. It also plays with the new debates about Darwin's theory of evolution.",
    themes: ["Child labor", "Moral growth", "Evolution and nature", "Cleanliness and purity", "Satire of science and society"],
    author_bio: "Charles Kingsley (1819–1875) was an Anglican clergyman, social reformer and Christian Socialist, and became Regius Professor of Modern History at Cambridge. He wrote novels such as Westward Ho! and was one of the first clergymen to welcome Darwin's ideas.",
    facts: [
      "Darwin quoted a letter from Kingsley, calling him 'a celebrated author and divine,' in the second edition of On the Origin of Species.",
      "The book pokes fun at the 1860s scientific dispute between Thomas Huxley and Richard Owen over whether apes have a 'hippocampus minor' in the brain.",
      "It contains ethnic stereotypes common in its time, which modern editions often discuss."
    ],
    discussion: [
      "How does the fantasy world teach Tom morals?",
      "How does Kingsley combine Christianity with evolution?",
      "Can a children's book change laws?"
    ],
    project: "Research the life of a real Victorian climbing boy and write a letter he might have sent to Parliament.",
    pairs_with: "Child labor in the Industrial Revolution"
  },

  "The Descent of Man": {
    author: "Charles Darwin", year: 1871, era: "modern",
    kind: "memoir",
    setting: "Nonfiction; human evolution and the animal world",
    summary: "Darwin extends his theory to humans, arguing that we share common ancestors with apes and that our mental and moral abilities differ from animals in degree, not kind. He suggests human ancestors probably lived in Africa. The longer half explains sexual selection: traits like the peacock's tail evolve because they help attract mates. He also discusses the evolution of the moral sense out of social instincts.",
    context: "The full title is The Descent of Man, and Selection in Relation to Sex. In 1859 Darwin had deliberately said almost nothing about humans. By 1871 the debate was raging, and Neanderthal fossils (found in 1856) were being discussed. Britain was at the height of empire, and racial hierarchy was taken for granted by most writers.",
    themes: ["Human origins", "Sexual selection", "Evolution of morality", "Race and sex in Victorian science", "Humans as animals"],
    author_bio: "Charles Darwin (1809–1882) came from an abolitionist family (the Wedgwoods produced the famous 'Am I not a man and a brother?' anti-slavery medallion). He argued that all human races belong to one species with a common origin.",
    facts: [
      "In an 1860 letter Darwin wrote that the sight of a feather in a peacock's tail made him sick, because he could not yet explain it.",
      "His guess that humans originated in Africa was later strongly supported by fossils, starting with the Taung Child in 1924.",
      "The book also contains Victorian assumptions about women and non-European peoples that modern science rejects."
    ],
    discussion: [
      "What evidence did Darwin have for human evolution without many fossils?",
      "How did he explain morality as a product of evolution?",
      "How should we read his outdated views on race and women?"
    ],
    project: "Make a timeline of hominin fossil discoveries since 1871 and mark which ones confirmed Darwin's African-origin guess.",
    pairs_with: "Human evolution in the Cenozoic era"
  },

  "The Jungle Book": {
    author: "Rudyard Kipling", year: 1894, era: "modern",
    kind: "children",
    setting: "The jungles of central India (the Seeonee hills) and other places",
    summary: "A baby boy, Mowgli, is adopted by a wolf pack and raised under the 'Law of the Jungle,' taught by Baloo the bear and Bagheera the panther. The tiger Shere Khan wants to kill him. Other stories in the book leave Mowgli behind, including 'Rikki-Tikki-Tavi,' about a brave mongoose, and 'The White Seal.' Each story ends with a poem.",
    context: "The stories appeared in magazines in 1893–1894 and were collected in 1894, followed by The Second Jungle Book (1895). Kipling wrote them while living in Brattleboro, Vermont. Britain ruled India, and debates over law, order and empire run through the tales.",
    themes: ["Belonging and identity", "Law and order", "Nature and humanity", "Coming of age", "Empire"],
    author_bio: "Rudyard Kipling (1865–1936) was born in Bombay (Mumbai), sent to England at five, and returned to India as a journalist at 16. In 1907 he became the first English-language writer to receive the Nobel Prize in Literature. His poems such as 'The White Man's Burden' (1899) make him a symbol of imperialism, and his reputation remains contested.",
    facts: [
      "Robert Baden-Powell used The Jungle Book for the Wolf Cubs (Cub Scouts), whose leader is called 'Akela.'",
      "Kipling was 41 when he won the Nobel Prize, still the youngest winner in literature.",
      "His only son, John, was killed at the Battle of Loos in 1915."
    ],
    discussion: [
      "What is the 'Law of the Jungle,' and does it mean what people think?",
      "Where does Mowgli belong: with wolves or with people?",
      "How does empire appear in the stories?"
    ],
    project: "Compare the original Mowgli stories with Disney's 1967 film and list what changed and why.",
    pairs_with: "The British Raj in India"
  },

  "Quo Vadis": {
    author: "Henryk Sienkiewicz", year: 1896, era: "modern",
    kind: "novel",
    setting: "Rome under Emperor Nero, AD 64",
    summary: "The Roman patrician Marcus Vinicius falls in love with Lygia, a hostage princess who is secretly a Christian. His sophisticated uncle Petronius, Nero's 'arbiter of elegance,' helps him while mocking the court. After the Great Fire of Rome, Nero blames the Christians and launches a terrible persecution. Love, faith and the arena collide, while the apostles Peter and Paul appear in the story.",
    context: "Serialized in Polish newspapers in 1895–1896 and published as a book in 1896. Poland had been divided among Russia, Prussia and Austria since 1795, and Polish readers saw the persecuted Christians as an image of their own oppressed nation. Sienkiewicz drew on Tacitus's Annals.",
    themes: ["Faith under persecution", "Love and conversion", "Decadence and power", "Martyrdom", "Pagan versus Christian values"],
    author_bio: "Henryk Sienkiewicz (1846–1916) was a Polish journalist and novelist, famous at home for his historical 'Trilogy' about 17th-century Poland. He received the Nobel Prize in Literature in 1905. He died in Switzerland during World War I while working on relief for Polish war victims.",
    facts: [
      "The title comes from a legend in the apocryphal Acts of Peter: fleeing Rome, Peter meets Christ and asks 'Quo vadis, Domine?' ('Where are you going, Lord?').",
      "The 1951 MGM film adaptation was nominated for eight Academy Awards.",
      "Tacitus reports that Nero blamed Christians for the fire; historians still debate whether Nero had any role in starting it."
    ],
    discussion: [
      "Why is the cynical Petronius one of the most memorable characters?",
      "How could Polish readers in 1896 read this as a story about themselves?",
      "How accurate is the novel's picture of Nero?"
    ],
    project: "Compare Tacitus's account of the Great Fire (Annals 15.38–44) with the novel's version.",
    pairs_with: "Nero and the Great Fire of Rome (AD 64)"
  }
});

addCompanions({
  "The Last of the Mohicans": {
    author: "James Fenimore Cooper", year: 1826, era: "modern",
    kind: "novel",
    setting: "The New York frontier near Lake George, 1757",
    summary: "During the French and Indian War, the frontier scout Hawkeye (Natty Bumppo) and his Mohican companions Chingachgook and his son Uncas guide Cora and Alice Munro, daughters of a British colonel, through hostile forest to Fort William Henry. The Huron Magua, who has a grudge against their father, pursues them. After the fort surrenders to the French, a massacre follows. The chase leads to tragedy.",
    context: "Subtitled 'A Narrative of 1757,' it was the second published of Cooper's five 'Leatherstocking Tales.' The young United States was pushing west and forcing Native nations from their lands; the Indian Removal Act came four years later (1830). The siege of Fort William Henry and the killings that followed are historical.",
    themes: ["The frontier", "Friendship across races", "Loss of Native lands", "Honor and revenge", "Wilderness"],
    author_bio: "James Fenimore Cooper (1789–1851) grew up in Cooperstown, New York, a town founded by his father. After expulsion from Yale and service in the Navy, he began writing on a dare from his wife and became America's first internationally famous novelist.",
    facts: [
      "Cooper mixed up the Mohegans of Connecticut and the Mahicans of the Hudson Valley; the Mohican people were not 'last' and continue today as the Stockbridge-Munsee Community.",
      "Mark Twain mocked the book's plotting in his essay 'Fenimore Cooper's Literary Offenses' (1895).",
      "The siege of Fort William Henry took place in August 1757 under the French general Montcalm."
    ],
    discussion: [
      "How does Cooper portray Native peoples, both heroically and stereotypically?",
      "Why is the title wrong historically, and what myth does it create?",
      "What role does the wilderness play?"
    ],
    project: "Research the Stockbridge-Munsee Mohican community today and write a short piece correcting the novel's 'vanishing Indian' myth.",
    pairs_with: "The French and Indian War (1754–1763)"
  },

  "A Christmas Carol": {
    author: "Charles Dickens", year: 1843, era: "modern",
    kind: "novel",
    setting: "London, Christmas Eve 1840s",
    summary: "Ebenezer Scrooge, a miserly moneylender who answers holiday wishes with 'Bah! Humbug!', is visited by the ghost of his dead partner Jacob Marley. Three spirits follow: the Ghosts of Christmas Past, Present and Yet to Come. They show him his lost youth, the struggling family of his clerk Bob Cratchit and his sick son Tiny Tim, and a lonely death. Scrooge wakes on Christmas morning a changed man.",
    context: "Dickens wrote it in about six weeks in autumn 1843, angered by a government report on child labor and by a visit to Manchester. Britain was in the 'Hungry Forties,' with deep poverty in the cities. He paid for the lavish edition himself, with hand-colored illustrations by John Leech.",
    themes: ["Redemption", "Greed versus generosity", "Poverty", "Memory and time", "Family and community"],
    author_bio: "Charles Dickens (1812–1870) was the most popular novelist of Victorian Britain. He performed A Christmas Carol in public readings for the rest of his life, including a final tour in 1870.",
    facts: [
      "Published on 19 December 1843, its first printing of 6,000 copies sold out by Christmas Eve, but high production costs made the profits disappointing.",
      "The ghosts embody 'Want' and 'Ignorance' as two starving children, a direct attack on poverty.",
      "Dickens did not 'invent' Christmas, but he helped popularize a family-centered, charitable Christmas along with customs like Christmas trees that were spreading at the time."
    ],
    discussion: [
      "Why does Scrooge change, and is the change believable?",
      "What does the Cratchit family represent?",
      "Why do Ignorance and Want appear as children?"
    ],
    project: "Calculate Bob Cratchit's wage (15 shillings a week) in today's money and plan his family's weekly budget.",
    pairs_with: "Victorian poverty and the 'Hungry Forties'"
  },

  "The Three Musketeers": {
    author: "Alexandre Dumas", year: 1844, era: "modern",
    kind: "novel",
    setting: "France and England, 1625–1628",
    summary: "Young d'Artagnan arrives in Paris from Gascony hoping to join the King's Musketeers. On his first day he challenges three musketeers, Athos, Porthos and Aramis, to duels, and ends up their best friend. Together they foil the schemes of Cardinal Richelieu and his dangerous agent Milady de Winter, including a plot to disgrace Queen Anne over diamond studs she gave the Duke of Buckingham. The adventure ends at the siege of La Rochelle.",
    context: "Serialized in the newspaper Le Siècle from March to July 1844, during the boom in serial fiction. France under King Louis-Philippe had a hunger for national history. Dumas based d'Artagnan on a real officer whose 'memoirs' had been invented by Gatien de Courtilz de Sandras in 1700.",
    themes: ["Friendship and loyalty", "Honor", "Adventure", "Power and intrigue", "Revenge"],
    author_bio: "Alexandre Dumas (1802–1870) was one of the most prolific and popular writers of the 19th century, producing novels, plays and travel books with the help of collaborators, especially Auguste Maquet. His grandmother was an enslaved woman of African descent in Saint-Domingue (Haiti), and his father became a general in the French Revolutionary army.",
    facts: [
      "The real Charles de Batz de Castelmore, sieur d'Artagnan (c. 1611–1673), was a captain of musketeers killed at the siege of Maastricht.",
      "The motto is 'All for one, one for all' ('Tous pour un, un pour tous').",
      "Cardinal Richelieu, Louis XIII, Anne of Austria and the Duke of Buckingham were all real people."
    ],
    discussion: [
      "Are the musketeers heroes by modern standards?",
      "How does Dumas portray Milady, and is she treated fairly?",
      "Where does Dumas bend history for the story?"
    ],
    project: "Make a 'history versus fiction' chart for five characters in the novel.",
    pairs_with: "Cardinal Richelieu and the siege of La Rochelle (1627–1628)"
  },

  "The Count of Monte Cristo": {
    author: "Alexandre Dumas", year: 1844, era: "modern",
    kind: "novel",
    setting: "Marseille, the Château d'If, Rome and Paris, 1815–1838",
    summary: "On the day of his engagement, the young sailor Edmond Dantès is falsely accused of being a Bonapartist agent by jealous rivals and thrown into the island prison of the Château d'If. There a fellow prisoner, the Abbé Faria, educates him and reveals the location of a hidden treasure. After fourteen years Dantès escapes, becomes the mysterious and fabulously rich Count of Monte Cristo, and sets out to reward his friends and punish his enemies. Revenge proves more complicated than he expected.",
    context: "Serialized in the Journal des Débats from 1844 to 1846, it was one of the most popular serials ever. The story spans Napoleon's return in 1815, the Bourbon Restoration and the July Monarchy, a time of fortunes made in banking and politics. Dumas built the plot on a case of revenge found in police archives published by Jacques Peuchet.",
    themes: ["Revenge and justice", "Providence", "Hope and patience", "Wealth and power", "Forgiveness"],
    author_bio: "Alexandre Dumas (1802–1870) wrote the novel with his collaborator Auguste Maquet. He spent his huge earnings on a lavish house he named the Château de Monte-Cristo. In 2002 his remains were moved to the Panthéon in Paris.",
    facts: [
      "The plot is based on the story of Pierre Picaud, a Paris shoemaker reportedly imprisoned on false charges who took revenge on his accusers.",
      "The Château d'If is a real fortress on an island off Marseille, now a tourist site with a 'Dantès cell.'",
      "Dumas's father, General Thomas-Alexandre Dumas, was imprisoned for two years in Italy, which may have shaped the novel; his story is told in Tom Reiss's The Black Count (2012)."
    ],
    discussion: [
      "Does Dantès have the right to play the role of Providence?",
      "Which revenge is the most just, and which goes too far?",
      "What does 'wait and hope' mean at the end?"
    ],
    project: "Plan Dantès's escape from the Château d'If using a real map of the island and harbor of Marseille.",
    pairs_with: "Napoleon's Hundred Days and the Bourbon Restoration"
  },

  "The Raven and Other Poems": {
    author: "Edgar Allan Poe", year: 1845, era: "modern",
    kind: "poem",
    setting: "A lamplit chamber on a bleak December midnight (and other dreamlike settings)",
    summary: "In 'The Raven,' a grieving scholar reading late at night hears a tapping and lets in a raven that answers every question with one word: 'Nevermore.' As he asks whether he will ever see his lost Lenore again, his grief becomes despair. The collection also includes 'The City in the Sea,' 'Lenore,' 'The Haunted Palace' and 'To Helen.' The poems are known for their hypnotic rhythm, rhyme and sense of loss.",
    context: "'The Raven' first appeared in the New York Evening Mirror on 29 January 1845 and made Poe instantly famous; the collection followed that November. American literature was trying to establish itself beside British writers. Poe's young wife Virginia was dying of tuberculosis, which she did in January 1847.",
    themes: ["Grief and loss", "Death of a beautiful woman", "Memory", "Madness", "The supernatural"],
    author_bio: "Edgar Allan Poe (1809–1849) was orphaned young and raised by the Allan family of Richmond, Virginia. He invented the modern detective story, shaped horror and science fiction, and worked as a sharp-tongued critic, but lived in poverty. He died in Baltimore in October 1849 under circumstances that remain mysterious.",
    facts: [
      "Poe reviewed Dickens's novel Barnaby Rudge, which features a talking raven named Grip; Dickens's real pet raven Grip is now preserved at the Free Library of Philadelphia.",
      "In his essay 'The Philosophy of Composition' (1846), Poe claimed he wrote 'The Raven' methodically, choosing 'Nevermore' for its sound; many critics doubt he was entirely serious.",
      "The NFL's Baltimore Ravens are named after the poem."
    ],
    discussion: [
      "Is the raven supernatural or is the speaker torturing himself?",
      "How does rhythm and repetition create the mood?",
      "Do you believe Poe's account of how he wrote it?"
    ],
    project: "Memorize and perform the first three stanzas of 'The Raven,' then write your own poem using its meter.",
    pairs_with: "American Romanticism and Gothic literature"
  },

  "The Scarlet Letter": {
    author: "Nathaniel Hawthorne", year: 1850, era: "modern",
    kind: "novel",
    setting: "Puritan Boston, Massachusetts Bay Colony, 1640s",
    summary: "Hester Prynne stands on the scaffold holding her baby, Pearl, condemned to wear a scarlet letter 'A' for adultery. She refuses to name the father. Her long-lost husband arrives in town under the name Roger Chillingworth and sets out to discover and torment the guilty man. Meanwhile the beloved young minister Arthur Dimmesdale wastes away from a secret guilt. Hester embroiders the letter beautifully and slowly turns its meaning.",
    context: "Hawthorne wrote it after being fired from his political job at the Salem Custom House in 1849, which he describes in the introduction 'The Custom-House.' America was debating reform movements, women's rights (Seneca Falls, 1848) and its Puritan past.",
    themes: ["Sin and guilt", "Public shame and private truth", "Hypocrisy", "Women and independence", "Nature versus society"],
    author_bio: "Nathaniel Hawthorne (1804–1864) was born in Salem, Massachusetts. Haunted by his Puritan ancestors, he wrote short stories and novels including The House of the Seven Gables. He was a friend of Herman Melville and a college friend of President Franklin Pierce, whose campaign biography he wrote.",
    facts: [
      "Hawthorne added a 'w' to his family name, possibly to distance himself from his ancestor John Hathorne, a judge in the Salem witch trials of 1692.",
      "The first printing of 2,500 copies sold out in about ten days.",
      "Puritan laws really did punish some offenders by requiring them to wear letters on their clothing."
    ],
    discussion: [
      "How does the meaning of the 'A' change during the novel?",
      "Who is the worst sinner: Hester, Dimmesdale or Chillingworth?",
      "Is Hester a feminist figure?"
    ],
    project: "Design four versions of the scarlet letter showing how its meaning changes from the first chapter to the last.",
    pairs_with: "The Puritans and the Salem witch trials"
  },

  "Uncle Tom's Cabin": {
    author: "Harriet Beecher Stowe", year: 1852, era: "modern",
    kind: "novel",
    setting: "Kentucky, the Mississippi River, New Orleans and Louisiana, Ohio and Canada, 1850s",
    summary: "Facing debts, a Kentucky farmer sells two enslaved people: Tom, a deeply Christian man, and the young son of Eliza Harris. Eliza escapes with her child across the frozen Ohio River and flees toward Canada. Tom is taken south, sold to the kind St. Clare family, whose daughter Eva befriends him, and then to the brutal planter Simon Legree. Tom's faith is tested to the end.",
    context: "Stowe wrote it in fury at the Fugitive Slave Act of 1850, which required Northerners to help return escapees. It was serialized in the antislavery paper The National Era in 1851–1852 and published as a book in March 1852. It turned many Northern readers against slavery and was banned or attacked in much of the South.",
    themes: ["Slavery's cruelty", "Christian love", "Motherhood and family separation", "Moral responsibility", "Freedom"],
    author_bio: "Harriet Beecher Stowe (1811–1896) belonged to a famous family of preachers and reformers in New England. Living in Cincinnati, across the river from slaveholding Kentucky, she met people who had escaped slavery. The death of her 18-month-old son from cholera in 1849 helped her understand the grief of enslaved mothers whose children were sold.",
    facts: [
      "It sold about 300,000 copies in the United States in its first year and was the best-selling novel of the 19th century.",
      "Lincoln supposedly greeted Stowe as 'the little woman who wrote the book that started this great war,' but the quote was first recorded decades later and is probably legend.",
      "The insult 'Uncle Tom' comes largely from distorted stage 'Tom shows' and minstrel versions, not from the novel's heroic, self-sacrificing Tom."
    ],
    discussion: [
      "Why was this novel so powerful politically?",
      "How have Black writers such as James Baldwin criticized it?",
      "Is sentimentality a strength or weakness in protest literature?"
    ],
    project: "Compare a chapter of the novel with a passage from Narrative of the Life of Frederick Douglass and discuss fiction versus testimony.",
    pairs_with: "The Fugitive Slave Act of 1850"
  },

  "Walden": {
    author: "Henry David Thoreau", year: 1854, era: "modern",
    kind: "memoir",
    setting: "A cabin at Walden Pond near Concord, Massachusetts, 1845–1847",
    summary: "Thoreau describes living for two years in a small cabin he built himself by Walden Pond, growing beans and living simply in order to 'live deliberately' and discover what life really requires. He condenses the experience into one year, following the seasons. He writes about economy, reading, solitude, animals, the pond's depth and the ice. He criticizes a society where 'the mass of men lead lives of quiet desperation.'",
    context: "Thoreau lived at Walden from 4 July 1845 to 6 September 1847 on land owned by his mentor Ralph Waldo Emerson. Railroads and factories were transforming New England; in fact, the Fitchburg Railroad ran along the edge of the pond. Transcendentalists believed in self-reliance and the divine in nature.",
    themes: ["Simplicity", "Self-reliance", "Nature and the seasons", "Critique of materialism", "Living deliberately"],
    author_bio: "Henry David Thoreau (1817–1862) was a Concord surveyor, pencil-maker, naturalist and abolitionist. He spent a night in jail in 1846 for refusing to pay a poll tax that supported the Mexican-American War and slavery, which led to his essay 'Resistance to Civil Government' (later known as 'Civil Disobedience'). He died of tuberculosis at 44.",
    facts: [
      "Thoreau recorded that his cabin materials cost $28.12½.",
      "He was not a hermit: the cabin was a short walk from town, and he visited Concord and received guests often.",
      "He measured the pond's depth at about 102 feet, disproving local claims that it was bottomless."
    ],
    discussion: [
      "What did Thoreau think people really need?",
      "Is his experiment hypocritical because he was close to town?",
      "How did 'Civil Disobedience' influence Gandhi and Martin Luther King Jr.?"
    ],
    project: "Live 'deliberately' for one week: cut one comfort, keep a daily journal and calculate your own true 'economy.'",
    pairs_with: "Transcendentalism and Ralph Waldo Emerson"
  },

  "Leaves of Grass": {
    author: "Walt Whitman", year: 1855, era: "modern",
    kind: "poem",
    setting: "America: its cities, farms, rivers and people",
    summary: "Whitman's book of free-verse poems celebrates the self, the body, democracy and the whole American people. The long opening poem, later titled 'Song of Myself,' begins 'I celebrate myself.' He lists workers, slaves, mothers, soldiers and prostitutes with equal love. Later editions added the Civil War poems 'Drum-Taps' and elegies for Lincoln such as 'When Lilacs Last in the Dooryard Bloom'd' and 'O Captain! My Captain!'",
    context: "Whitman self-published the first edition of twelve untitled poems in 1855, with no author name on the title page, only an engraving of him in workman's clothes. America was nearing civil war. He kept revising and expanding the book for the rest of his life, ending with the 'deathbed edition' of 1891–1892.",
    themes: ["Democracy", "The self and the body", "Equality", "Death and renewal", "America"],
    author_bio: "Walt Whitman (1819–1892) was a Brooklyn printer, journalist and carpenter's son. During the Civil War he volunteered in Washington hospitals, visiting thousands of wounded soldiers. In 1865 he was fired from a government job when the Secretary of the Interior found his book offensive.",
    facts: [
      "About 795 copies of the first edition were printed.",
      "Ralph Waldo Emerson wrote to him, 'I greet you at the beginning of a great career,' and Whitman printed the line on the spine of the 1856 edition without asking.",
      "Its free verse, without fixed rhyme or meter, influenced poets around the world."
    ],
    discussion: [
      "What does Whitman mean by 'I contain multitudes'?",
      "How is the poem democratic in its form, not just its ideas?",
      "How did the Civil War change his poetry?"
    ],
    project: "Write your own 'catalog poem' in free verse listing the people and places of your town.",
    pairs_with: "Abraham Lincoln and the Civil War"
  },

  "Madame Bovary": {
    author: "Gustave Flaubert", year: 1857, era: "modern",
    kind: "novel",
    setting: "Provincial Normandy (Tostes, Yonville and Rouen), 1830s–1840s",
    summary: "Emma, raised on romantic novels, marries the dull, kind country doctor Charles Bovary and is bored to despair by provincial life. She seeks the passion of her books in two love affairs and in luxuries bought on credit from the scheming merchant Lheureux. Her debts and illusions spiral. Flaubert describes it all with cool, precise detail and irony toward everyone, including the pompous pharmacist Homais.",
    context: "Serialized in the Revue de Paris in 1856. In early 1857 Flaubert, the editor and the printer were put on trial for offending public morals; they were acquitted, and the book sold widely. The same year Baudelaire was convicted for poems in Les Fleurs du mal. France under Napoleon III valued bourgeois respectability.",
    themes: ["Romantic illusion versus reality", "Boredom and desire", "Consumerism and debt", "Bourgeois mediocrity", "Women's limited lives"],
    author_bio: "Gustave Flaubert (1821–1880) was the son of a surgeon in Rouen. He gave up law after an epileptic-like illness and spent his life writing at his family home in Croisset, laboring over every sentence in search of 'le mot juste' (the exact word). He also wrote Salammbô and Sentimental Education.",
    facts: [
      "Flaubert spent about five years (1851–1856) writing the novel.",
      "'Madame Bovary, c'est moi' ('Madame Bovary is me') is widely attributed to Flaubert but comes from secondhand reports, not his own writings.",
      "The story is often said to be inspired by a real case: Delphine Delamare, wife of a health officer near Rouen, who died in 1848."
    ],
    discussion: [
      "Is Emma a victim or the author of her own downfall?",
      "Why was the book put on trial?",
      "How does Flaubert make us see through Emma's eyes while judging her?"
    ],
    project: "Track Emma's debts chapter by chapter in a spreadsheet and see where the crisis becomes unstoppable.",
    pairs_with: "Anna Karenina and the 19th-century novel of adultery"
  },

  "A Tale of Two Cities": {
    author: "Charles Dickens", year: 1859, era: "modern",
    kind: "novel",
    setting: "London and Paris, 1775–1793",
    summary: "'It was the best of times, it was the worst of times.' Dr. Manette is released after eighteen years in the Bastille and reunited with his daughter Lucie in London. Lucie marries Charles Darnay, a French aristocrat who has renounced his cruel family. When revolution breaks out, Darnay returns to France and is condemned. Sydney Carton, a dissolute English lawyer who loves Lucie and looks like Darnay, finds a meaning for his life.",
    context: "Dickens serialized it in 1859 to launch his new weekly magazine, All the Year Round. He drew heavily on Thomas Carlyle's history The French Revolution (1837). Britain feared revolution and unrest at home after the 1848 revolutions across Europe.",
    themes: ["Resurrection", "Sacrifice", "Revolution and violence", "Injustice breeding vengeance", "Doubles"],
    author_bio: "Charles Dickens (1812–1870) wrote this, one of his only two historical novels, at a turbulent time: in 1858 he separated from his wife Catherine, the mother of his ten children.",
    facts: [
      "Dickens said the idea came while acting in Wilkie Collins's play The Frozen Deep (1857), in which he played a man who sacrifices his life for a rival in love.",
      "Its final line begins 'It is a far, far better thing that I do, than I have ever done.'",
      "Madame Defarge knits the names of those condemned to die into her knitting."
    ],
    discussion: [
      "Does Dickens sympathize with the revolutionaries?",
      "How do Darnay and Carton act as doubles?",
      "What is the novel saying about 'recalled to life'?"
    ],
    project: "Compare the novel's storming of the Bastille with a historical account and list what Dickens dramatized.",
    pairs_with: "The French Revolution (1789–1799)"
  },

  "Great Expectations": {
    author: "Charles Dickens", year: 1861, era: "modern",
    kind: "novel",
    setting: "The Kent marshes and London, early 1800s",
    summary: "Pip, an orphan raised by his harsh sister and her gentle husband Joe the blacksmith, helps an escaped convict on the marshes. He is invited to play at the decaying mansion of Miss Havisham, jilted on her wedding day and still in her wedding dress, and falls for her cold ward Estella. When a mysterious benefactor gives him 'great expectations' of becoming a gentleman, he leaves for London and grows ashamed of Joe. The truth about his benefactor changes everything.",
    context: "Serialized weekly in All the Year Round from December 1860 to August 1861. Britain was obsessed with class mobility and 'gentlemen.' Convicts were still being transported to Australia, though the practice was ending.",
    themes: ["Ambition and class", "Guilt and loyalty", "Identity", "Wealth and true worth", "Love and cruelty"],
    author_bio: "Charles Dickens (1812–1870) wrote this late novel in the first person, like his semi-autobiographical David Copperfield. Many readers consider it his most tightly constructed book.",
    facts: [
      "Dickens originally wrote a sad ending but changed it after the novelist Edward Bulwer-Lytton urged a happier one; both versions are often printed.",
      "Miss Havisham has stopped all the clocks at the moment she was jilted: twenty minutes to nine.",
      "Magwitch was transported to New South Wales, a reflection of real British penal policy."
    ],
    discussion: [
      "What makes someone a 'gentleman' in this novel?",
      "Which ending do you prefer, and why?",
      "How is Pip both victim and wrongdoer?"
    ],
    project: "Write a short scene of Pip's return visit to Joe from Joe's point of view.",
    pairs_with: "British penal transportation to Australia"
  },

  "Incidents in the Life of a Slave Girl": {
    author: "Harriet Jacobs", year: 1861, era: "modern",
    kind: "memoir",
    setting: "Edenton, North Carolina, and the North, 1810s–1850s",
    summary: "Writing as 'Linda Brent,' Jacobs tells of growing up enslaved and being sexually harassed from age fifteen by her enslaver, Dr. Flint. To protect herself she has two children with a white neighbor. She escapes by hiding for nearly seven years in a tiny crawlspace above her grandmother's shed, watching her children through a hole. Eventually she reaches the North, but the Fugitive Slave Act means she is never safe.",
    context: "Published in 1861, edited by the abolitionist Lydia Maria Child, just as the Civil War began, so it got little attention. It was one of the first narratives to describe the sexual exploitation of enslaved women. For over a century many assumed it was fiction, until scholar Jean Fagan Yellin documented its truth in the 1980s.",
    themes: ["Sexual exploitation under slavery", "Motherhood", "Courage and endurance", "Freedom", "Speaking to Northern women"],
    author_bio: "Harriet Jacobs (c. 1813–1897) was born enslaved in Edenton, North Carolina. After escaping in 1842 she worked in New York and joined the antislavery movement. During and after the Civil War she aided freed people and founded a school in Alexandria, Virginia.",
    facts: [
      "Her hiding place was about 9 feet long, 7 feet wide and 3 feet high at its tallest.",
      "'Dr. Flint' was the real Dr. James Norcom of Edenton.",
      "In 1852 her employer bought her freedom; Jacobs was grateful but angry at being bought and sold even into freedom."
    ],
    discussion: [
      "Why does Jacobs address 'women of the North' directly?",
      "How does her story differ from Douglass's Narrative?",
      "Why did people doubt the book for so long?"
    ],
    project: "Measure out a 9 x 7 x 3-foot space with tape at home, sit in it for ten minutes, and write what it would mean to live there for seven years.",
    pairs_with: "Narrative of the Life of Frederick Douglass"
  },

  "Les Misérables": {
    author: "Victor Hugo", year: 1862, era: "modern",
    kind: "novel",
    setting: "France (Digne, Montreuil, Paris), 1815–1832",
    summary: "Jean Valjean is released after nineteen years in prison for stealing bread and trying to escape. A bishop's mercy changes him, and he becomes an honest factory owner and mayor under a new name. But the relentless police inspector Javert pursues him. Valjean rescues Cosette, the daughter of the dying factory worker Fantine, and raises her in Paris, where she falls in love with the student Marius as revolution flares at the barricades.",
    context: "Hugo published it in 1862 while in exile on the island of Guernsey, having opposed Napoleon III's seizure of power in 1851. He began it in the 1840s. Poverty, child labor and harsh criminal punishment were urgent questions across Europe.",
    themes: ["Mercy and justice", "Redemption", "Poverty and injustice", "Law versus conscience", "Love and sacrifice"],
    author_bio: "Victor Hugo (1802–1885) was the leading French Romantic poet, playwright and novelist, also author of The Hunchback of Notre-Dame (1831). He was a politician who opposed the death penalty. His state funeral in 1885 drew enormous crowds, and he was buried in the Panthéon.",
    facts: [
      "The barricade fighting is the June Rebellion of 1832, not the French Revolution of 1789, as many people assume from the musical.",
      "Valjean got five years for stealing the bread; the rest of his nineteen-year sentence was for escape attempts.",
      "Hugo includes long digressions, including a detailed account of the Battle of Waterloo and the Paris sewers."
    ],
    discussion: [
      "Is Javert a villain or a man of principle?",
      "Why does the bishop's mercy work on Valjean?",
      "How does Hugo argue that society creates criminals?"
    ],
    project: "Compare one scene in the novel with the same scene in the 1985 musical and explain what changed.",
    pairs_with: "The June Rebellion of 1832 and the Battle of Waterloo"
  },

  "Alice's Adventures in Wonderland": {
    author: "Lewis Carroll", year: 1865, era: "modern",
    kind: "children",
    setting: "A riverbank in Oxfordshire and Wonderland, 1860s",
    summary: "Bored on a riverbank, Alice follows a White Rabbit with a pocket watch down a rabbit hole. She shrinks and grows by eating and drinking, swims in a pool of her own tears, and meets the Cheshire Cat, the Caterpillar, the Mad Hatter and March Hare at a tea party, and the furious Queen of Hearts. Wonderland runs on nonsense logic, puns and parodies of Victorian lessons. The story ends with a ridiculous trial.",
    context: "The story was first told on a boat trip on 4 July 1862 to three daughters of the dean of Christ Church, Oxford: Lorina, Alice and Edith Liddell. Most Victorian children's books were moral lessons; Alice was radical for its pure playfulness.",
    themes: ["Growing up and identity", "Nonsense and logic", "Authority and absurdity", "Language and wordplay", "Dreams"],
    author_bio: "Lewis Carroll was the pen name of Charles Lutwidge Dodgson (1832–1898), a mathematics lecturer at Christ Church, Oxford, logician, Anglican deacon and pioneering photographer. He also wrote Through the Looking-Glass (1871) and 'The Hunting of the Snark.'",
    facts: [
      "Carroll gave Alice Liddell a handwritten, illustrated version called Alice's Adventures Under Ground in 1864.",
      "The first printing of 1865 was withdrawn because illustrator John Tenniel was unhappy with the print quality.",
      "The phrase 'mad as a hatter' existed before the book; the Hatter is never explicitly described as poisoned by mercury, though the idea is often repeated."
    ],
    discussion: [
      "Why does Alice keep changing size?",
      "What is the book making fun of?",
      "Is Wonderland a dream, a satire or both?"
    ],
    project: "Write and illustrate a new Wonderland chapter with a character based on logic or a math idea.",
    pairs_with: "Victorian childhood and education"
  },

  "War and Peace": {
    author: "Leo Tolstoy", year: 1869, era: "modern",
    kind: "novel",
    setting: "Russia and Austria, 1805–1820",
    summary: "The novel follows aristocratic families, especially the Rostovs and Bolkonskys, through Napoleon's wars with Russia. Pierre Bezukhov, an awkward illegitimate son who inherits a fortune, searches for meaning. Prince Andrei Bolkonsky seeks glory at Austerlitz and Borodino. Natasha Rostova grows from a lively girl into a woman through love and loss. Napoleon invades in 1812, Moscow burns, and the French army is destroyed in retreat.",
    context: "Parts were serialized as 'The Year 1805' in The Russian Messenger from 1865, and the full book appeared in 1869. Tolstoy researched letters, memoirs and battlefields. Russia was in the era of reform after the serfs were freed in 1861.",
    themes: ["History and free will", "War and its reality", "The search for meaning", "Family and love", "Russia and national identity"],
    author_bio: "Leo Tolstoy (1828–1910) had seen combat as an artillery officer at the siege of Sevastopol in the Crimean War, and his Sevastopol Sketches made his name. His wife Sofya copied his huge manuscripts by hand, repeatedly.",
    facts: [
      "The novel opens in French, the language of Russia's aristocracy, until the war makes it unpatriotic.",
      "Tolstoy insisted in an 1868 essay that it was 'not a novel,' and included long essays on the philosophy of history.",
      "The Battle of Borodino (7 September 1812) was one of the bloodiest single days of the Napoleonic Wars."
    ],
    discussion: [
      "Does Tolstoy believe great men like Napoleon shape history?",
      "How does Pierre find meaning in captivity?",
      "Why does Tolstoy alternate war and family scenes?"
    ],
    project: "Map Napoleon's 1812 march to Moscow and back, marking where major characters are at each stage.",
    pairs_with: "Napoleon's invasion of Russia (1812)"
  },

  "Little Women": {
    author: "Louisa May Alcott", year: 1868, era: "modern",
    kind: "novel",
    setting: "A New England town (modeled on Concord, Massachusetts), 1860s",
    summary: "While their father serves as a chaplain in the Civil War, four sisters grow up with their wise mother, Marmee: responsible Meg, fiery tomboy writer Jo, shy Beth and artistic, vain Amy. They put on plays, make friends with the rich boy next door, Laurie, and struggle with poverty and their own faults. The second part follows them into adulthood, marriage, careers and loss.",
    context: "Alcott's publisher Thomas Niles asked her to write a 'girls' story.' Part one appeared in 1868 and part two in 1869 (published in Britain as Good Wives). After the Civil War, women's roles, education and work were being debated.",
    themes: ["Family and sisterhood", "Growing up", "Women's ambitions and roles", "Poverty and character", "Love and loss"],
    author_bio: "Louisa May Alcott (1832–1888) grew up in Concord among Transcendentalists, including Emerson and Thoreau; her idealistic father Bronson Alcott was often unable to support the family. She worked as a seamstress, teacher and writer of sensational thrillers. As a Civil War nurse in 1862–1863 she caught typhoid and was treated with mercury, which harmed her health. She supported women's suffrage.",
    facts: [
      "Jo is based on Alcott herself, and the March sisters on her own sisters: Anna, Elizabeth, Louisa and May.",
      "Alcott deliberately refused to marry Jo to Laurie, despite readers' demands.",
      "The Alcott family home, Orchard House in Concord, is now a museum."
    ],
    discussion: [
      "Which sister do you identify with, and why?",
      "Was Jo right to refuse Laurie?",
      "How does the book balance duty and personal ambition?"
    ],
    project: "Create a family newspaper like the March sisters' 'Pickwick Portfolio,' with stories, poems and news.",
    pairs_with: "The Civil War home front and the Transcendentalists"
  },

  "Twenty Thousand Leagues Under the Seas": {
    author: "Jules Verne", year: 1870, era: "modern",
    kind: "novel",
    setting: "The world's oceans aboard the submarine Nautilus, 1866–1868",
    summary: "Ships report a mysterious sea monster. The French naturalist Professor Pierre Aronnax, his servant Conseil and the Canadian harpooner Ned Land join an American warship to hunt it, and are captured by the 'monster': the electric submarine Nautilus, commanded by the brilliant, bitter Captain Nemo. They travel through the oceans, visiting underwater forests, Atlantis and the South Pole and battling giant squid. Nemo's hatred of the world above slowly becomes clear.",
    context: "Serialized in Hetzel's Magasin d'éducation et de récréation in 1869–1870. Submarines were experimental; Verne saw a model of the French navy's Plongeur at the 1867 Paris Exposition. The first lasting transatlantic telegraph cable had just been laid (1866), after a short-lived attempt in 1858.",
    themes: ["Science and technology", "Freedom and exile", "Revenge", "The ocean's wonders", "Civilization's injustice"],
    author_bio: "Jules Verne (1828–1905) loved the sea and owned yachts. His novels, written in close partnership with his publisher Hetzel, blended adventure with accurate science of the day.",
    facts: [
      "The 'twenty thousand leagues' is the distance traveled, not the depth (about 80,000 km).",
      "Verne first imagined Nemo as a Pole fighting Russian oppression, but Hetzel objected; Nemo's identity as the Indian Prince Dakkar was revealed in The Mysterious Island (1875).",
      "The first nuclear-powered submarine, USS Nautilus (1954), shared the name of Nemo's submarine."
    ],
    discussion: [
      "Is Nemo a hero, a villain or a victim?",
      "Which of Verne's technologies came true?",
      "What does Nemo mean by freedom under the sea?"
    ],
    project: "Design and label a cutaway diagram of the Nautilus using details from the novel.",
    pairs_with: "The age of invention and the Technology track"
  },

  "The Adventures of Tom Sawyer": {
    author: "Mark Twain", year: 1876, era: "modern",
    kind: "novel",
    setting: "St. Petersburg, Missouri (modeled on Hannibal), on the Mississippi, 1840s",
    summary: "Tom Sawyer, a mischievous boy living with his Aunt Polly, tricks his friends into whitewashing a fence for him, falls for Becky Thatcher and runs off to play pirate with his friends Huck Finn and Joe Harper. One night in a graveyard, Tom and Huck witness a murder committed by Injun Joe. Tom must decide whether to speak up. The adventure ends in a cave and a treasure hunt.",
    context: "Twain wrote it in Hartford, Connecticut, looking back nostalgically to his boyhood in a slaveholding town before the Civil War. America was in the Gilded Age of railroads, fortunes and political corruption, a phrase Twain himself helped coin.",
    themes: ["Childhood and freedom", "Adventure and imagination", "Morality and courage", "Superstition", "Small-town society"],
    author_bio: "Mark Twain was the pen name of Samuel Langhorne Clemens (1835–1910), who grew up in Hannibal, Missouri. He worked as a printer, a licensed Mississippi steamboat pilot, a miner and a journalist before becoming America's most famous humorist and lecturer.",
    facts: [
      "'Mark twain' was a riverboat call meaning two fathoms (12 feet) of water, deep enough to be safe.",
      "The cave in the novel is based on a real cave near Hannibal, now a tourist site called Mark Twain Cave.",
      "Twain was born in 1835 during a visit of Halley's Comet and died in 1910, the year it returned, as he had predicted."
    ],
    discussion: [
      "What makes the fence-whitewashing scene a lesson in human nature?",
      "Why does Tom testify at the trial?",
      "How does the book portray Injun Joe, and what stereotypes does it use?"
    ],
    project: "Write your own 'fence' scheme: a short story in which a character makes an unpleasant task look desirable.",
    pairs_with: "Adventures of Huckleberry Finn"
  },

  "Black Beauty": {
    author: "Anna Sewell", year: 1877, era: "modern",
    kind: "children",
    setting: "English countryside and London, 1800s",
    summary: "Told by the horse himself, Black Beauty describes his happy youth on a farm and his life as he passes from owner to owner: kind masters, careless grooms, a cruel fashionable lady and a London cab driver. He meets other horses, like the bitter mare Ginger, whose stories show the suffering caused by human ignorance and fashion. The book shows how animals feel pain and fear.",
    context: "Horses powered Victorian transport, and many were overworked and abused. Sewell especially attacked the 'bearing rein,' a strap that forced horses' heads up for style and caused pain. Animal-welfare movements were growing; the RSPCA was founded in 1824 and the Massachusetts SPCA in 1868.",
    themes: ["Animal welfare", "Kindness and cruelty", "Social class", "Suffering and endurance", "Empathy"],
    author_bio: "Anna Sewell (1820–1878), a Quaker from Norfolk, was disabled after injuring her ankles as a teenager and depended on horse-drawn carriages. She wrote Black Beauty over about six years while very ill, partly dictating to her mother, Mary Sewell, a popular writer. She died five months after it was published.",
    facts: [
      "Sewell sold the book outright for 40 pounds and earned nothing from its huge later sales.",
      "Its subtitle is 'The Autobiography of a Horse, Translated from the Original Equine.'",
      "George Angell of the Massachusetts SPCA distributed hundreds of thousands of copies in America, calling it 'the Uncle Tom's Cabin of the horse.'"
    ],
    discussion: [
      "Why tell the story from the horse's point of view?",
      "How does the book connect animal cruelty and human cruelty?",
      "Did the book change anything in real life?"
    ],
    project: "Research a modern animal-welfare issue and write a short chapter about it from the animal's point of view.",
    pairs_with: "Victorian reform movements"
  },

  "A Doll's House": {
    author: "Henrik Ibsen", year: 1879, era: "modern",
    kind: "play",
    setting: "The Helmer family apartment in a Norwegian town, Christmas, 1870s",
    summary: "Nora Helmer seems a cheerful, childlike wife whom her husband Torvald calls his 'little squirrel.' But years ago she secretly borrowed money, forging her father's signature, to pay for a trip that saved Torvald's life. Now Krogstad, an employee Torvald is about to fire, threatens to reveal her secret. As the crisis builds, Nora sees her marriage clearly. The play ends with a door slamming.",
    context: "Published in December 1879 and premiered at the Royal Theatre in Copenhagen on 21 December 1879. In Norway, married women had few legal rights over money. The play became a rallying point for the women's movement across Europe.",
    themes: ["Gender roles and marriage", "Truth and deception", "Self-discovery", "Law versus morality", "Money and power"],
    author_bio: "Henrik Ibsen (1828–1906) was a Norwegian playwright who spent 27 years abroad in Italy and Germany, where he wrote this play. Often called the father of modern realist drama, he also wrote Peer Gynt, Ghosts, An Enemy of the People and Hedda Gabler.",
    facts: [
      "The plot was inspired by his friend Laura Kieler, who secretly borrowed money to take her sick husband abroad; when it came out, her husband had her briefly committed to an asylum.",
      "For a German production the lead actress refused to play a mother who abandons her children, so Ibsen reluctantly wrote an alternative ending, which he called a 'barbaric outrage.'",
      "Ibsen said he was not consciously working for women's rights but for 'the description of humanity.'"
    ],
    discussion: [
      "Was Nora right to leave?",
      "Is Torvald a villain or a product of his society?",
      "Why was the ending so shocking in 1879?"
    ],
    project: "Write a short 'sequel' scene set fifteen years later when Nora returns (compare with Lucas Hnath's 2017 play A Doll's House, Part 2).",
    pairs_with: "The women's rights movement"
  },

  "Heidi": {
    author: "Johanna Spyri", year: 1880, era: "modern",
    kind: "children",
    setting: "The Swiss Alps above Maienfeld and the city of Frankfurt, 1800s",
    summary: "Orphaned five-year-old Heidi is sent to live with her gruff grandfather, a hermit on an Alpine mountainside. She wins him over and loves the mountains, the goats and her friend Peter the goatherd. Her aunt then takes her to Frankfurt as a companion for Clara, a wealthy girl who uses a wheelchair. Homesick, Heidi begins to sleepwalk, and her return to the mountains brings healing to more than one person.",
    context: "Published in two parts in 1880 and 1881. Industrial cities were crowded and polluted, and doctors prescribed mountain air for tuberculosis and other illnesses; Swiss sanatoriums were becoming famous. Romantic ideas made nature a source of moral and physical health.",
    themes: ["Nature and healing", "Home and homesickness", "Faith and forgiveness", "Friendship", "Country versus city"],
    author_bio: "Johanna Spyri (1827–1901) grew up in the village of Hirzel near Zurich, the daughter of a doctor and a poet. She married a Zurich lawyer and wrote many stories for children and adults. Heidi became one of the best-selling Swiss books of all time.",
    facts: [
      "The two parts were titled 'Heidi's Years of Learning and Travel' and 'Heidi Makes Use of What She Has Learned.'",
      "The area around Maienfeld markets itself as 'Heidiland.'",
      "The 1937 film starring Shirley Temple made the story famous in America."
    ],
    discussion: [
      "How do the mountains heal people in the story?",
      "Why is Heidi so unhappy in Frankfurt despite its comforts?",
      "What causes the grandfather to change?"
    ],
    project: "Research what 19th-century doctors believed about 'mountain air' and compare it with modern knowledge of tuberculosis.",
    pairs_with: "Tuberculosis and the sanatorium movement"
  },

  "Treasure Island": {
    author: "Robert Louis Stevenson", year: 1883, era: "modern",
    kind: "novel",
    setting: "An English coastal inn, Bristol and a Caribbean island, mid-1700s",
    summary: "Young Jim Hawkins, whose family runs the Admiral Benbow Inn, finds a treasure map in the sea chest of a dead old pirate. With Squire Trelawney and Dr. Livesey, he sails on the Hispaniola to find Captain Flint's buried treasure. The ship's charming one-legged cook, Long John Silver, turns out to be leading a pirate mutiny. On the island, Jim must choose sides.",
    context: "It began in the summer of 1881 in Braemar, Scotland, when Stevenson drew a map of an imaginary island with his stepson Lloyd Osbourne. It was serialized in the boys' magazine Young Folks in 1881–1882 under the pen name 'Captain George North' and published as a book in 1883.",
    themes: ["Adventure and coming of age", "Greed", "Loyalty and betrayal", "Moral ambiguity", "Courage"],
    author_bio: "Robert Louis Stevenson (1850–1894), author of Strange Case of Dr Jekyll and Mr Hyde and Kidnapped, struggled with lung disease all his life and died in Samoa at 44.",
    facts: [
      "Stevenson wrote that Long John Silver was partly inspired by his friend, the poet W. E. Henley, who had lost a leg.",
      "Much of our image of pirates, such as treasure maps marked with an X, the parrot on the shoulder and the 'black spot,' comes from this book.",
      "The pirate song begins 'Fifteen men on the dead man's chest, Yo-ho-ho, and a bottle of rum!'"
    ],
    discussion: [
      "Why is Long John Silver so likeable?",
      "How does Jim grow up during the story?",
      "How do real 18th-century pirates compare with Stevenson's?"
    ],
    project: "Draw your own treasure map with clues, then write the opening chapter of the adventure it inspires.",
    pairs_with: "The Golden Age of Piracy (c. 1650–1730)"
  },

  "Adventures of Huckleberry Finn": {
    author: "Mark Twain", year: 1884, era: "modern",
    kind: "novel",
    setting: "The Mississippi River from Missouri southward, 1830s–1840s",
    summary: "Huck Finn, escaping his violent, drunken father, fakes his own death and runs away on a raft down the Mississippi with Jim, a man fleeing slavery. Along the river they meet feuding families, a lynch mob and two con men calling themselves the Duke and the King. Huck has been taught that helping Jim escape is a sin, and must decide between what his society says and what his heart tells him. The book is narrated in Huck's own vernacular voice.",
    context: "Published in Britain in December 1884 and in the US in February 1885. After Reconstruction ended in 1877, the South was imposing Jim Crow segregation. Twain set the story before the Civil War but wrote it as racial oppression was returning.",
    themes: ["Freedom", "Conscience versus society", "Racism and slavery", "Friendship", "Hypocrisy and satire"],
    author_bio: "Mark Twain (Samuel Clemens, 1835–1910) published the book through his own company, Charles L. Webster and Company. In later life he became a fierce critic of imperialism and lost much of his fortune through bad investments.",
    facts: [
      "In March 1885 the Concord, Massachusetts, public library banned the book as 'trash' fit only for slums; Twain joked that it would sell more copies.",
      "Ernest Hemingway wrote that 'All modern American literature comes from one book by Mark Twain called Huckleberry Finn.'",
      "Its frequent use of a racial slur has made it one of the most challenged books in American schools."
    ],
    discussion: [
      "What does Huck mean by 'All right, then, I'll go to hell'?",
      "Does the ending with Tom Sawyer undercut the story?",
      "Should this book be taught in schools? Why or why not?"
    ],
    project: "Map Huck and Jim's journey down the Mississippi and mark each episode with the social institution it satirizes.",
    pairs_with: "Reconstruction and the rise of Jim Crow"
  },

  "Poems by Emily Dickinson": {
    author: "Emily Dickinson", year: 1890, era: "modern",
    kind: "poem",
    setting: "Amherst, Massachusetts, 1850s–1880s",
    summary: "Dickinson's short poems explore death, nature, God, love, pain and the mind with startling images, slant rhymes and dashes. Famous poems include 'Because I could not stop for Death,' 'Hope is the thing with feathers,' 'I'm Nobody! Who are you?' and 'I heard a Fly buzz - when I died.' Many are written in the meter of hymns but question faith. They are compressed, witty and often unsettling.",
    context: "Almost all her nearly 1,800 poems were unpublished in her lifetime; after her death in 1886 her sister Lavinia found them in a drawer, many sewn into booklets. The first selection was published in 1890, edited by Mabel Loomis Todd and Thomas Wentworth Higginson. Dickinson wrote most intensely during the Civil War years.",
    themes: ["Death and immortality", "Nature", "Faith and doubt", "The inner life", "Pain and hope"],
    author_bio: "Emily Dickinson (1830–1886) lived almost all her life in her family home in Amherst, increasingly withdrawn and usually dressed in white. She attended Mount Holyoke Female Seminary for a year and kept up intense friendships through letters. Her first letter to Higginson in 1862 asked if her verse was 'alive.'",
    facts: [
      "Only about ten of her poems were published during her lifetime, anonymously and often altered by editors.",
      "Her first editors smoothed her punctuation, rhymes and capitalization; Thomas H. Johnson's 1955 edition restored her dashes and original forms.",
      "She collected her poems in about forty hand-sewn booklets now called 'fascicles.'"
    ],
    discussion: [
      "Why is Death a gentleman caller in 'Because I could not stop for Death'?",
      "What do her dashes do to the reading?",
      "Why might she have chosen not to publish?"
    ],
    project: "Write three poems in Dickinson's hymn meter (alternating 8 and 6 syllables) using dashes and slant rhyme.",
    pairs_with: "Walt Whitman and American poetry"
  },

  "Tess of the d'Urbervilles": {
    author: "Thomas Hardy", year: 1891, era: "modern",
    kind: "novel",
    setting: "Hardy's 'Wessex' (rural Dorset and southwest England), 1880s",
    summary: "Tess Durbeyfield, a poor farm girl, learns her family may descend from the noble d'Urbervilles and is sent to claim kinship with a rich family of that name. The son, Alec, seduces or rapes her (the novel leaves the scene deliberately unclear). She later finds love with the idealistic Angel Clare, but her past haunts their marriage. Hardy shows a pure-hearted woman crushed by social hypocrisy and fate.",
    context: "Serialized in a censored form in The Graphic in 1891 and published as a book that year, subtitled 'A Pure Woman Faithfully Presented,' which outraged many Victorian readers. Agriculture was in depression and machines were replacing farm workers. Society judged women's sexuality harshly while forgiving men.",
    themes: ["Fate and chance", "Sexual double standards", "Class and ancestry", "Nature versus society", "Purity and guilt"],
    author_bio: "Thomas Hardy (1840–1928), son of a Dorset stonemason, trained as an architect before writing novels including Far from the Madding Crowd. After the hostile reception of Jude the Obscure (1895) he gave up novels and wrote poetry for the rest of his life. His ashes were buried in Westminster Abbey and his heart in his home parish of Stinsford.",
    facts: [
      "As a 16-year-old in 1856, Hardy watched the public hanging of Martha Brown in Dorchester, an experience he never forgot.",
      "Hardy's 'Wessex' maps real places under fictional names; Dorchester appears as 'Casterbridge.'",
      "Hardy restored scenes cut by the magazine when he published the book version."
    ],
    discussion: [
      "Does the subtitle 'A Pure Woman' make sense?",
      "Who is more to blame for Tess's suffering, Alec or Angel?",
      "How does the novel show machines changing rural life?"
    ],
    project: "Create a map of Wessex matching Hardy's fictional names with real English places.",
    pairs_with: "Victorian sexual double standards and the women's movement"
  },

  "The Adventures of Sherlock Holmes": {
    author: "Arthur Conan Doyle", year: 1892, era: "modern",
    kind: "short-story",
    setting: "Victorian London and the English countryside, 1880s",
    summary: "Twelve short mysteries narrated by Dr. John Watson about his friend, the consulting detective Sherlock Holmes, who solves cases through observation and deduction. They include 'A Scandal in Bohemia,' in which Irene Adler outwits Holmes, 'The Red-Headed League' and 'The Adventure of the Speckled Band.' Holmes reads people's lives in their clothing, hands and shoes.",
    context: "The stories appeared monthly in The Strand Magazine from July 1891 and were collected in 1892. London was the largest city in the world, and fear of crime was high after the Jack the Ripper murders of 1888. Forensic science was just emerging.",
    themes: ["Reason and deduction", "Justice outside the law", "Friendship", "Order versus chaos", "Science and observation"],
    author_bio: "Arthur Conan Doyle (1859–1930), born in Edinburgh, trained as a doctor. Holmes first appeared in A Study in Scarlet (1887). Doyle grew tired of Holmes and killed him in 1893, then brought him back. Later he became a devoted spiritualist.",
    facts: [
      "Holmes was modeled partly on Dr. Joseph Bell, Doyle's teacher at Edinburgh, who could diagnose patients' backgrounds by observation.",
      "The exact phrase 'Elementary, my dear Watson' never appears in Doyle's stories.",
      "The illustrator Sidney Paget gave Holmes his famous deerstalker hat, which the text never mentions in the city."
    ],
    discussion: [
      "What makes Holmes's method scientific?",
      "Why is Irene Adler the one who beats him?",
      "Does Holmes ever put himself above the law?"
    ],
    project: "Practice Holmes's method: observe a stranger in a public place for five minutes and list deductions with evidence (privately and respectfully).",
    pairs_with: "Victorian London and the birth of forensic science"
  },

  "The Importance of Being Earnest": {
    author: "Oscar Wilde", year: 1895, era: "modern",
    kind: "play",
    setting: "London and a country house in Hertfordshire, 1890s",
    summary: "Two young gentlemen lead double lives: Jack Worthing calls himself 'Ernest' in town, and Algernon Moncrieff invents an invalid friend 'Bunbury' to escape boring obligations. Both court women, Gwendolen and Cecily, who insist they can only love a man named Ernest. The formidable Lady Bracknell blocks Jack's marriage when she learns he was found as a baby in a handbag at Victoria Station. Mistaken identities pile up until a perfectly absurd resolution.",
    context: "It premiered at the St James's Theatre in London on 14 February 1895, subtitled 'A Trivial Comedy for Serious People.' The play satirized Victorian marriage, class and earnestness. Within weeks Wilde's libel case against the Marquess of Queensberry collapsed and he was arrested.",
    themes: ["Double lives and identity", "Satire of the upper class", "Marriage", "Seriousness versus triviality", "Social hypocrisy"],
    author_bio: "Oscar Wilde (1854–1900) wrote this, his last play, at the height of his fame. After his imprisonment for 'gross indecency' he lived in exile and died in Paris in 1900.",
    facts: [
      "Queensberry planned to disrupt the opening night with a 'bouquet' of vegetables but was barred from the theater.",
      "After Wilde's arrest his name was removed from the theater advertising, and the play closed in May 1895 after 86 performances.",
      "The title is a pun: 'earnest' means serious and sincere."
    ],
    discussion: [
      "What is 'Bunburying,' and do people still do it?",
      "What is Wilde mocking through Lady Bracknell?",
      "Why is the double life theme poignant given Wilde's own life?"
    ],
    project: "Perform Lady Bracknell's interview of Jack ('A handbag?') with a partner, then write a modern version.",
    pairs_with: "Oscar Wilde's trials (1895)"
  },

  "The Red Badge of Courage": {
    author: "Stephen Crane", year: 1895, era: "modern",
    kind: "novel",
    setting: "A Civil War battlefield in Virginia, 1863",
    summary: "Henry Fleming, a young Union soldier called 'the youth,' dreams of glory but fears he will run. In his first battle he does flee, then wanders among the wounded, ashamed, envying their 'red badge of courage.' A blow to the head gives him a wound he lets others believe came from battle. Returning to his regiment, he fights with wild bravery, and wonders what courage really means.",
    context: "Published in 1895, thirty years after the war ended, when veterans' memoirs were popular. Crane's impressionistic, psychological approach was new. The unnamed battle is loosely based on Chancellorsville (May 1863).",
    themes: ["Courage and cowardice", "The reality of war", "Coming of age", "Self-deception", "Nature's indifference"],
    author_bio: "Stephen Crane (1871–1900), born in Newark, New Jersey, was the fourteenth child of a Methodist minister. He worked as a journalist in New York and later reported on wars in Greece and Cuba. He survived a shipwreck in 1897, the basis of his story 'The Open Boat,' and died of tuberculosis at 28.",
    facts: [
      "Crane was born six years after the Civil War ended and had never seen combat when he wrote the book.",
      "Veterans praised its realism, and many readers assumed the author had fought.",
      "An abridged version first appeared in newspapers in December 1894."
    ],
    discussion: [
      "Is Henry finally brave, or just swept along?",
      "Why does Crane rarely use the characters' names?",
      "How could someone who never saw war write so convincingly about it?"
    ],
    project: "Read a real soldier's letter from Chancellorsville and compare it with Henry's experience.",
    pairs_with: "The American Civil War (1861–1865)"
  },

  "Dracula": {
    author: "Bram Stoker", year: 1897, era: "modern",
    kind: "novel",
    setting: "Transylvania, Whitby and London, 1890s",
    summary: "The young lawyer Jonathan Harker travels to Transylvania to help Count Dracula buy a house in England, and discovers he is a prisoner of a vampire. Dracula sails to England, landing at Whitby, and preys on Lucy Westenra and then Jonathan's fiancée, Mina. Professor Abraham Van Helsing leads a group of men, with Mina's help, to hunt the Count back to his castle. The story is told in diaries, letters, telegrams and newspaper clippings.",
    context: "Published in May 1897, the year of Queen Victoria's Diamond Jubilee. Victorians were anxious about immigration, disease, sexuality and new technology. The novel uses modern tools such as typewriters, phonographs and blood transfusions.",
    themes: ["Good versus evil", "Modernity versus ancient superstition", "Sexuality and fear", "Invasion and foreignness", "Teamwork and knowledge"],
    author_bio: "Bram Stoker (1847–1912), born in Dublin, was bedridden as a young child, then became a university athlete and a civil servant. He spent nearly thirty years as business manager of London's Lyceum Theatre for the actor Henry Irving, writing novels on the side.",
    facts: [
      "Stoker took the name 'Dracula' from a book on Wallachia; despite the legend, there is little evidence he knew much about Vlad III 'the Impaler.'",
      "Stoker never visited Transylvania; he researched it in libraries. A visit to Whitby in 1890 inspired key scenes.",
      "Stoker's widow sued the makers of the unauthorized film Nosferatu (1922), and a court ordered copies destroyed; some survived."
    ],
    discussion: [
      "What does Dracula represent to Victorian readers?",
      "Why tell the story through documents?",
      "How is Mina both a traditional and a modern woman?"
    ],
    project: "Assemble a 'Dracula dossier' of fake documents (letters, telegrams, clippings) telling a short scene of your own.",
    pairs_with: "Frankenstein and the Gothic tradition"
  },

  "The Awakening": {
    author: "Kate Chopin", year: 1899, era: "modern",
    kind: "novel",
    setting: "Grand Isle and New Orleans, Louisiana, 1890s",
    summary: "On summer vacation at Grand Isle among wealthy Creole families, Edna Pontellier, a 28-year-old wife and mother, begins to awaken to her own desires: for art, independence and love. She learns to swim, falls in love with young Robert Lebrun and, back in New Orleans, moves into a house of her own. Her freedom puts her at odds with everything expected of a wife and mother.",
    context: "Published in April 1899, as the 'New Woman' movement challenged Victorian ideals. Many reviewers condemned it as morbid and immoral. Women in Louisiana had limited legal rights in marriage.",
    themes: ["Independence and selfhood", "Women's roles", "Desire", "Art and freedom", "Solitude"],
    author_bio: "Kate Chopin (1850–1904), born in St. Louis, married a Louisiana cotton trader and had six children. Widowed in 1882, she returned to St. Louis and began writing stories of Louisiana life. She published little after the harsh reception of The Awakening and died in 1904.",
    facts: [
      "The novel was largely forgotten until the Norwegian scholar Per Seyersted championed it with a biography and complete works in 1969.",
      "A popular story says libraries banned it at the time, but there is little evidence for this.",
      "Her short story 'The Story of an Hour' (1894) is one of the most widely read American short stories."
    ],
    discussion: [
      "What does Edna 'awaken' to?",
      "Is the ending a defeat or a choice?",
      "Why did critics find the book so threatening in 1899?"
    ],
    project: "Write a letter from Edna to a woman of 2026 about what has and has not changed.",
    pairs_with: "The 'New Woman' and women's suffrage"
  }
});
