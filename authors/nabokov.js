// Author Study: Vladimir Nabokov
// Plain data file: addPeople(), addAuthors() and addCompanions().
// Nabokov's works are in copyright: no quotations longer than about a dozen words.

addPeople([
  { id: "vladimir-nabokov", name: "Vladimir Nabokov", born: 1899, died: 1977, approx: false, region: "Russia, United States",
    era: "modern", role: "Russian-American novelist, critic and butterfly scientist", tags: ["writer","scientist"],
    bio: "Vladimir Nabokov was born into a wealthy, liberal aristocratic family in St Petersburg and grew up trilingual in Russian, English and French. The Revolution drove the family into exile in 1919. He studied at Cambridge, then spent nearly twenty years in Berlin and Paris writing brilliant Russian novels under the pen name V. Sirin. In 1940 he fled to the United States with his Jewish wife, Véra, and their son, reinvented himself as an English-language writer, taught literature at Cornell, and did serious research on butterflies at Harvard. Lolita (1955) made him famous and rich. He spent his last sixteen years in a hotel in Montreux, Switzerland.",
    facts: ["His father, a liberal politician, was shot dead in Berlin in 1922 while shielding another speaker from an assassin.",
      "He was a professional lepidopterist: from 1942 to 1948 he looked after the butterfly collection at Harvard's Museum of Comparative Zoology.",
      "He had synesthesia: he saw letters and sounds as colours, as did his mother and his son.",
      "Ruth Bader Ginsburg, his student at Cornell, said he changed the way she read and wrote."],
    project: "Read chapter 6 of Speak, Memory (on butterflies) and then look up the 2011 study that tested his theory about how Polyommatus blues reached the Americas. Write a page on what literature and science each asked of him.",
    read: "Vladimir Nabokov: The Russian Years (1990) and The American Years (1991) by Brian Boyd" }
]);

addAuthors([{
  id: "nabokov",
  person: "vladimir-nabokov",
  name: "Vladimir Nabokov",
  era: "modern",
  tagline: "Exiled Russian aristocrat who became a dazzling English stylist, teacher and butterfly scientist.",
  why: "Nabokov wrote great novels in two languages, which almost no one else has managed. He lost his country, his family home and his father by the age of 23, and spent his life recovering the lost world in exact, glittering detail. He is the great writer of memory and of exile, and his books are full of games: puzzles, hidden patterns, unreliable narrators, and jokes planted for the attentive reader to find on the second or third read.\n\nHe was also one of the most opinionated readers who ever lived. At Cornell he taught a famous course on European fiction, telling students to forget big ideas and 'caress the details'. He drew maps of Dublin for Ulysses and diagrams of Gregor Samsa's beetle body for The Metamorphosis. His lectures, published after his death, are a terrific guide to reading closely, and an excellent bookshelf in their own right.\n\nWhat is hard: his prose is ornate, allusive and sometimes showy, and his most famous novel, Lolita, is narrated by a man who abuses a child. Nabokov makes the narrator charming on purpose so that the reader must see through him; reading Nabokov well means noticing what his narrators hide. What is rewarding: few writers make language so precise, so funny and so alive.",
  start_here: "Start with Pnin, a short, funny and very moving novel about a Russian professor in exile on an American campus. Then read Speak, Memory, his memoir, which explains the lost Russia behind everything else. Next try The Defense, his best Russian novel, about a chess genius. Read Pale Fire for the full game-playing Nabokov, and Lolita when you are ready for it, with the afterword. Keep Lectures on Literature beside you throughout, and read his chapter on any book you also read.",
  study_plan: [
    { week: 1, read: "Pnin", do: "Make a list of Pnin's comic disasters and his moments of dignity, and write a page on how Nabokov makes us laugh at and love him at once." },
    { week: 2, read: "Speak, Memory, chapters 1-6", do: "Write two pages of your own earliest memories in Nabokov's style, concentrating on exact colours, sounds and objects." },
    { week: 3, read: "The Defense", do: "Learn or review the basic chess moves and mark every place where Luzhin sees life as a chessboard." },
    { week: 4, read: "Lectures on Literature: the chapters on Mansfield Park and The Metamorphosis, alongside the books themselves", do: "Draw your own map or diagram for one of the books, as Nabokov did for his students." },
    { week: 5, read: "Pale Fire", do: "Read it twice in different orders: straight through, then following the commentary's cross-references. Write down what Kinbote is hiding." },
    { week: 6, read: "Lolita, with Nabokov's afterword (optional; for mature readers)", do: "Note every moment where Dolores's own suffering shows through Humbert's charming narration, and discuss what Nabokov wants the reader to do." }
  ],
  works: [
    { title: "The Defense", year: 1930, note: "His Russian novel about a chess prodigy who cannot live outside the game; translated into English in 1964." },
    { title: "Speak, Memory", year: 1951, note: "His memoir of a vanished Russian childhood, exile and love, first published as Conclusive Evidence and revised in 1966." },
    { title: "Lolita", year: 1955, note: "A novel narrated by a child abuser whose eloquence the reader must learn to see through; Nabokov's most famous and most misread book." },
    { title: "Pnin", year: 1957, note: "A tender comic novel about a lonely Russian émigré professor on an American campus." },
    { title: "Pale Fire", year: 1962, note: "A 999-line poem by a dead American poet, hijacked by a deranged commentator who thinks he is an exiled king." },
    { title: "Lectures on Literature", year: 1980, note: "His Cornell lectures on seven European masterpieces, a guide to reading by noticing details." }
  ],
  bookshelf: {
    intro: "For Nabokov we have an unusually exact record of what he read and how: the lecture notes for his Cornell courses, published after his death as Lectures on Literature (1980), Lectures on Russian Literature (1981) and Lectures on Don Quixote (1983). He chose a short list of masterpieces and taught them in loving detail. His interviews, collected in Strong Opinions (1973), add his famous lists of loves and hates, and his long correspondence with the critic Edmund Wilson shows his tastes changing, sometimes reluctantly.\n\nThe reading tells us what he valued: style, structure and detail over messages and ideas. He adored Tolstoy, Gogol, Chekhov, Flaubert, Joyce, Kafka and Proust, and he was openly scornful of Dostoevsky, whom he thought sentimental and melodramatic. He was also stubborn: he admitted to being prejudiced against women writers until Wilson pushed him to read Jane Austen, and then he taught Mansfield Park.",
    source: "Lectures on Literature (1980) and Lectures on Russian Literature (1981) by Vladimir Nabokov, edited by Fredson Bowers",
    items: [
      { title: "Mansfield Park", author: "Jane Austen", year: 1814, why: "He opened his European fiction course with it, tracing its 'knight's move' structure and the play-within-a-novel, Lovers' Vows.", evidence: "Lectures on Literature; his 1950 letters with Edmund Wilson, where Wilson persuaded him to try Austen and Dickens despite his prejudice." },
      { title: "Bleak House", author: "Charles Dickens", year: 1853, why: "He loved Dickens's imagery, comic voices and the fog that opens the book, and taught it as a model of how style creates a world.", evidence: "Lectures on Literature, from his Cornell course." },
      { title: "Madame Bovary", author: "Gustave Flaubert", year: 1857, why: "Flaubert was one of his idols for the exactness of his prose; Nabokov traced the novel's layered structure and its recurring images for his students.", evidence: "Lectures on Literature." },
      { title: "Strange Case of Dr Jekyll and Mr Hyde", author: "Robert Louis Stevenson", year: 1886, why: "He insisted students forget its reputation as a horror story and read it as a perfectly made fable, almost a poem.", evidence: "Lectures on Literature." },
      { title: "Swann's Way", author: "Marcel Proust", year: 1913, why: "Proust's recovery of the past through sensory detail is the closest relative of Speak, Memory. He named the first half of Proust's great novel among the greatest prose of the century.", evidence: "Lectures on Literature; Strong Opinions (1973)." },
      { title: "The Metamorphosis", author: "Franz Kafka", year: 1915, why: "He argued that Gregor Samsa turns into a large domed beetle, not a cockroach, and drew the insect for his students; the entomologist and the reader worked together.", evidence: "Lectures on Literature; Strong Opinions lists it among the greatest 20th-century prose." },
      { title: "Ulysses", author: "James Joyce", year: 1922, why: "He ranked it first among the 20th century's great works of prose and made his students follow Bloom's and Stephen's routes on his own map of Dublin.", evidence: "Lectures on Literature; Strong Opinions." },
      { title: "Dead Souls", author: "Nikolai Gogol", year: 1842, why: "He wrote a whole idiosyncratic book on Gogol (1944) and loved his wild, irrational details and his art of the absurd.", evidence: "Nikolai Gogol (1944); Lectures on Russian Literature." },
      { title: "Anna Karenina", author: "Leo Tolstoy", year: 1878, why: "He considered Tolstoy the greatest Russian prose writer and taught Anna Karenina in detail, even working out its timeline.", evidence: "Lectures on Russian Literature." },
      { title: "The Death of Ivan Ilyich", author: "Leo Tolstoy", year: 1886, why: "He admired it as Tolstoy's most perfect short work.", evidence: "Lectures on Russian Literature." },
      { title: "The Lady with the Dog", author: "Anton Chekhov", year: 1899, why: "He loved Chekhov's quiet, unforced art and called this story one of the greatest ever written.", evidence: "Lectures on Russian Literature." },
      { title: "Crime and Punishment", author: "Fyodor Dostoevsky", year: 1866, why: "The 'anti-shelf' book: he taught Dostoevsky to attack him, calling him a mediocre artist and mocking the novel's sentimentality and melodrama.", evidence: "Lectures on Russian Literature; repeated in Strong Opinions." },
      { title: "Eugene Onegin", author: "Alexander Pushkin", year: 1833, why: "Pushkin was his supreme Russian poet. He spent years making a deliberately literal English translation of the verse novel with a vast commentary.", evidence: "His four-volume translation and commentary (1964), which led to a famous public quarrel with Edmund Wilson." },
      { title: "Alice's Adventures in Wonderland", author: "Lewis Carroll", year: 1865, why: "He loved Carroll's word games and translated the book into Russian as a young man in Berlin.", evidence: "His translation Anya v strane chudes (1923)." }
    ]
  },
  life: [
    { y: 1899, text: "Born in St Petersburg on 22 April (10 April Old Style) to a wealthy liberal family; he later celebrated on the 23rd, Shakespeare's birthday." },
    { y: 1916, text: "Inherits the Rozhdestveno estate from his uncle and privately publishes a first book of poems." },
    { y: 1919, text: "The family flees the Bolsheviks via Crimea; Vladimir goes to Trinity College, Cambridge." },
    { y: 1922, text: "His father is shot dead in Berlin while shielding the politician Pavel Milyukov from assassins. Nabokov settles among the Russian émigrés in Berlin." },
    { y: 1925, text: "Marries Véra Slonim, who becomes his first reader, typist, editor, agent and driver." },
    { y: 1930, text: "The Defense (Zashchita Luzhina), published under the pen name V. Sirin, establishes him as the leading writer of the emigration." },
    { y: 1934, text: "Their only child, Dmitri, is born." },
    { y: 1937, text: "Leaves Nazi Germany, where Véra, who was Jewish, was in danger; the family lives in France." },
    { y: 1940, text: "Escapes to the United States weeks before the Germans take Paris." },
    { y: 1942, text: "Begins six years of research on butterflies at Harvard's Museum of Comparative Zoology while teaching at Wellesley College." },
    { y: 1945, text: "Publishes his paper proposing that Polyommatus blue butterflies reached the Americas from Asia in a series of waves across the Bering Strait." },
    { y: 1948, text: "Joins Cornell University, where he teaches literature until 1959." },
    { y: 1955, text: "Lolita is published in Paris by Olympia Press after American publishers refuse it." },
    { y: 1958, text: "Lolita's American edition becomes a bestseller, freeing him to leave teaching." },
    { y: 1961, text: "Moves into the Montreux Palace hotel in Switzerland, his home for the rest of his life." },
    { y: 1962, text: "Pale Fire is published; Stanley Kubrick's film of Lolita appears." },
    { y: 1977, text: "Dies in Lausanne on 2 July and is buried at Clarens, near Montreux." },
    { y: 2011, text: "A DNA study by Roger Vila, Naomi Pierce and colleagues confirms his 1945 hypothesis about the blues' five crossings from Asia." }
  ],
  nitty_gritty: [
    "He wrote his novels in pencil on index cards, often standing at a lectern, so that he could shuffle and rearrange scenes; his unfinished last novel, The Original of Laura, was published as facsimile cards in 2009.",
    "He learned to read English before Russian, thanks to English governesses and an Anglophile father.",
    "At Cambridge he played as a goalkeeper, a position he romanticized in Speak, Memory as the lonely, heroic post of the exile.",
    "He described his synesthesia in Speak, Memory: each letter of the alphabet had a colour for him, and his wife and son had their own colour alphabets.",
    "In 1945 he proposed, from studying the tiny genitalia of male butterflies under a microscope, that Polyommatus blues had crossed from Asia to the Americas in waves over millions of years. Lepidopterists largely ignored him; a 2011 DNA study in Proceedings of the Royal Society B found he had been strikingly right.",
    "Several butterfly species have since been named after him and his characters, such as Madeleinea lolita.",
    "Nabokov wrote that once or twice he nearly burned the unfinished draft of Lolita in the garden incinerator; by the family's account (told in Stacy Schiff's Véra) it was Véra who stopped him.",
    "Graham Greene named Lolita one of the best books of 1955, which provoked a newspaper attack on it as filth and made it a cause célèbre before it could even be bought in Britain or the United States.",
    "His beloved younger brother Sergei, who was gay and spoke out against the Nazis, died in the Neuengamme concentration camp in 1945.",
    "At Cornell his students reportedly included the novelist Thomas Pynchon; Ruth Bader Ginsburg credited him with teaching her to choose words with care.",
    "Lines from Pale Fire are used as a test for the replicant hero in the film Blade Runner 2049 (2017).",
    "He never owned a house after losing his family's Russian homes, living in rented houses in Ithaca and then in a hotel suite in Montreux."
  ],
  myths: [
    { myth: "Lolita is a love story, and 'Lolita' means a seductive young girl.", truth: "The novel is narrated by Humbert Humbert, who abuses a 12-year-old named Dolores Haze; Nabokov called him a vain and cruel wretch. The book shows, through cracks in Humbert's own narration, the child's suffering and the life he stole. The popular meaning of 'Lolita' takes Humbert's side and misreads the book." },
    { myth: "His butterfly collecting was a rich man's hobby.", truth: "He did professional research, published papers, reorganized a genus of blue butterflies, and managed Harvard's butterfly collection. His theory about their migration was confirmed by DNA evidence in 2011." },
    { myth: "Nabokov was born on 23 April, the same day as Shakespeare.", truth: "He was born on 22 April 1899 by the modern calendar. A calendar shift (the gap between Julian and Gregorian dates grew in 1900) let him celebrate on the 23rd, and he enjoyed the Shakespeare connection." }
  ],
  projects: [
    { title: "Caress the details", how: "Pick any book from his Lectures on Literature (Mansfield Park, The Metamorphosis or Strange Case of Dr Jekyll and Mr Hyde are good). Read Nabokov's chapter, then draw a map, floor plan or diagram of the book's world as he did for his students." },
    { title: "Colour alphabet", how: "Read his description of synesthesia in Speak, Memory, then survey ten friends: does any letter have a colour for them? Research what scientists now know about grapheme-colour synesthesia and write it up." },
    { title: "Butterfly wing study", how: "Visit a natural history museum or use online collections to look at blue butterflies (Polyommatus). Sketch the wing patterns Nabokov counted, and summarize the 2011 study that tested his theory." },
    { title: "Chess problem", how: "Read The Defense, then try a few classic chess problems (Nabokov composed them himself and published some in Poems and Problems, 1970). Write about how chess structures the novel." },
    { title: "Unreliable narrator workshop", how: "After Pale Fire, write a short poem and then a 'commentary' on it by a narrator who keeps bringing everything back to himself. Swap with a friend and see if they can work out the truth." },
    { title: "Exile map", how: "Map his life from St Petersburg to Cambridge, Berlin, Paris, the United States and Montreux. For each place, name the work he wrote there and what it remembers." }
  ],
  places: [
    { name: "Nabokov Museum", where: "47 Bolshaya Morskaya Street, St Petersburg, Russia", why: "His family's townhouse, where he was born and grew up, is now a small museum run by St Petersburg State University; in 2025 it was still holding exhibitions and weekly guided tours, but check its website for current hours before visiting." },
    { name: "Rozhdestveno manor", where: "Rozhdestveno, Leningrad region, Russia", why: "The manor he inherited from his uncle in 1916, across the river from the family's summer estate of Vyra. It burned in 1995 and was rebuilt as a museum." },
    { name: "Montreux Palace", where: "Montreux, Switzerland", why: "The lakeside grand hotel (still operating) where the Nabokovs lived in a suite from 1961 until his death in 1977." },
    { name: "Museum of Comparative Zoology", where: "Harvard University, Cambridge, Massachusetts, USA", why: "Where he worked on butterflies in the 1940s; his specimens and microscope slides remain in its collections." },
    { name: "Cornell University", where: "Ithaca, New York, USA", why: "Where he taught the course behind Lectures on Literature and wrote much of Lolita and Pnin." },
    { name: "Clarens cemetery", where: "Clarens, near Montreux, Switzerland", why: "His grave, which he shares with Véra." }
  ],
  connections: [
    { author: "tolstoy", text: "He thought Tolstoy the greatest Russian prose writer and taught Anna Karenina and The Death of Ivan Ilyich in loving detail." },
    { author: "dostoevsky", text: "His favourite target: he lectured on Dostoevsky mainly to argue that he was a sentimental, melodramatic writer, a view many readers strongly reject." },
    { author: "chekhov", text: "He admired Chekhov's understated art and called 'The Lady with the Dog' one of the greatest stories ever written." },
    { author: "austen", text: "He began prejudiced against women writers, but on Edmund Wilson's advice read and then taught Mansfield Park." },
    { author: "dickens", text: "Bleak House was one of his seven Cornell masterpieces; he especially loved its fog and its comic voices." },
    { author: "shakespeare", text: "He liked to share Shakespeare's birthday, and took the title Pale Fire from Timon of Athens." }
  ],
  read_about: [
    "Vladimir Nabokov: The Russian Years (1990) and Vladimir Nabokov: The American Years (1991) by Brian Boyd: the standard two-volume biography.",
    "Véra (Mrs. Vladimir Nabokov) by Stacy Schiff (1999): the Pulitzer Prize-winning portrait of his wife and their partnership.",
    "Nabokov's Blues: The Scientific Odyssey of a Literary Genius by Kurt Johnson and Steve Coates (1999): his butterfly science, explained.",
    "Strong Opinions by Vladimir Nabokov (1973): his interviews and essays, full of his loves and hates."
  ],
  watch: [
    "Lolita (1962): Stanley Kubrick's film, with Nabokov credited for the screenplay (largely rewritten), which earned him an Oscar nomination.",
    "The Luzhin Defence (2000): Marleen Gorris's film of The Defense, with John Turturro as the chess player."
  ]
}]);

addCompanions({
  "The Defense": {
    author: "Vladimir Nabokov", year: 1930, era: "modern",
    kind: "novel",
    setting: "Pre-revolutionary Russia, then the Russian émigré world of Berlin and European chess tournaments, 1900s-1920s",
    summary: "Aleksandr Ivanovich Luzhin is a withdrawn, awkward boy who discovers chess and becomes a grandmaster. The game gives his life shape, but he grows into a clumsy, childlike man who can barely function outside it. At a German spa resort, shortly before a crucial tournament in Berlin, he meets a kind young émigré woman who later marries him. When his match against his great rival Turati breaks off, he collapses; doctors and his wife try to keep him from chess altogether. But Luzhin begins to see his own life as a game in which an unseen opponent is repeating moves from his past, and he searches desperately for a defence.",
    context: "Written in Berlin and serialized in 1929-30 in the émigré journal Sovremennye zapiski, then published as Zashchita Luzhina in 1930 under Nabokov's pen name, V. Sirin. Nabokov himself composed chess problems. The English translation, by Michael Scammell with the author, appeared in 1964.",
    themes: ["genius and isolation", "patterns and fate", "childhood and loss", "exile", "love as rescue"],
    author_bio: "Vladimir Nabokov (1899-1977) wrote nine novels in Russian in Berlin and Paris before switching to English in America. He was a keen chess player and problem composer.",
    facts: [
      "Luzhin is often said to have been partly inspired by the real chess master Curt von Bardeleben, who died after falling from a window in Berlin in 1924.",
      "Nabokov said chess problems demand the same virtues as art: originality, invention and harmony.",
      "It was filmed in 2000 as The Luzhin Defence, starring John Turturro and Emily Watson."
    ],
    discussion: ["Is chess Luzhin's salvation or his illness?", "Why does Nabokov never give Luzhin's wife a first name?", "How does the novel's structure itself resemble a chess game?"],
    project: "Set up a chessboard and play through a famous game. Then write about which moments in Luzhin's life feel like 'moves' that repeat.",
    pairs_with: "The Russian emigration in 1920s Berlin"
  },
  "Speak, Memory": {
    author: "Vladimir Nabokov", year: 1951, era: "modern",
    kind: "memoir",
    setting: "St Petersburg and the family estate of Vyra, Crimea, Cambridge, Berlin and Paris, 1899-1940",
    summary: "In fifteen chapters, Nabokov recovers his childhood and youth in a wealthy, cultured family in imperial Russia: his parents, a series of governesses and tutors, his first loves, and the butterflies he chased across the meadows of Vyra. Then comes revolution, flight across Crimea, student years in Cambridge and two decades of poor émigré life in Berlin and Paris. The book is addressed to his wife and ends in 1940 as they walk their small son towards the ship that will carry them to America.",
    context: "Many chapters first appeared in The New Yorker in the late 1940s. The book was published in 1951 as Conclusive Evidence in the US and Speak, Memory in Britain; he wrote a Russian version, Drugie berega (Other Shores, 1954), and a revised English edition, Speak, Memory: An Autobiography Revisited (1966). His father had been murdered in 1922 and his brother Sergei died in a Nazi camp in 1945, losses the book touches on with restraint.",
    themes: ["memory and time", "exile and loss", "childhood", "patterns in a life", "art and nature"],
    author_bio: "Vladimir Nabokov (1899-1977) wrote Speak, Memory while teaching at Cornell and studying butterflies at Harvard, a decade after arriving in America with almost nothing.",
    facts: [
      "Chapter 2 describes his coloured alphabet, one of the classic literary accounts of synesthesia.",
      "Chapter 6 is devoted to butterflies, his lifelong passion.",
      "He treated the shape of a life like a pattern to be discovered, comparing it to the hidden designs on a butterfly's wing or a carpet."
    ],
    discussion: ["What does Nabokov choose not to describe, and why?", "How does exile shape the way he remembers?", "Is memory here a kind of art, a kind of science, or both?"],
    project: "Choose one room from your childhood and describe it in a page of exact sensory detail, then compare your page with one of his descriptions.",
    pairs_with: "The Russian Revolution and the White emigration"
  },
  "Lolita": {
    author: "Vladimir Nabokov", year: 1955, era: "modern",
    kind: "novel",
    setting: "New England and road trips across the United States, 1947-1952",
    summary: "Content note: this novel is narrated by a man who sexually abuses a child; it is not graphic, but it is disturbing and suited to mature readers. Humbert Humbert, a European émigré scholar, writes his confession in prison. He marries a widow, Charlotte Haze, to get close to her 12-year-old daughter, Dolores. After Charlotte is killed in an accident, he takes Dolores on two long motel journeys across America, with a school year in between, and abuses her, controlling her with threats and bribes. She escapes with another predator, the playwright Clare Quilty. Years later Humbert finds her poor, married and pregnant at 17, and then murders Quilty. Humbert's narration is witty and seductive; the novel's moral force lies in what he cannot hide: Dolores's tears, her lost childhood, and his own late recognition of what he destroyed.",
    context: "Written mostly in the early 1950s during summer butterfly trips across the American West. Several American publishers refused it, and it was published in 1955 by Olympia Press in Paris, which also printed pornography. Graham Greene's praise and a newspaper attack made it notorious; it was banned in France for a time. Published in the US in 1958, it became a bestseller. Nabokov's afterword, 'On a Book Entitled Lolita' (1956), rejects the idea that it carries a message or is obscene.",
    themes: ["abuse and self-deception", "the unreliable narrator", "language as manipulation", "America seen by an outsider", "guilt and recognition"],
    author_bio: "Vladimir Nabokov (1899-1977) was teaching at Cornell when he wrote Lolita. Its success let him retire from teaching and move to Switzerland. He later translated it into Russian himself (1967).",
    facts: [
      "Nabokov described Humbert in interviews as vain and cruel, a wretch who manages to appear 'touching'.",
      "Stanley Kubrick filmed it in 1962; Nabokov's screenplay was largely rewritten, though he received sole screen credit and an Oscar nomination.",
      "Many critics, and survivors of abuse who have written about the book, read it as an exposure of how abusers use charm and language to disguise what they do."
    ],
    discussion: ["Where does Dolores's own voice break through Humbert's narration?", "Why would a writer make a monster so eloquent, and what does that ask of the reader?", "Has the popular use of the word 'Lolita' misread the novel?"],
    project: "Collect every passage where Humbert admits, even briefly, what Dolores lost. Write an essay arguing how these passages change the meaning of the whole book.",
    pairs_with: "Debates about censorship in the 1950s and the ethics of reading"
  },
  "Pnin": {
    author: "Vladimir Nabokov", year: 1957, era: "modern",
    kind: "novel",
    setting: "Waindell College, a small university in upstate New York, early 1950s",
    summary: "Timofey Pnin is a bald, kindly Russian émigré who teaches Russian at Waindell College. His English is comically mangled, he gets on the wrong train, his teeth fail him and his colleagues mock him. He still loves his ex-wife, Liza, who uses him; he befriends her teenage son; he throws a housewarming party for the house he hopes to stay in. Beneath the comedy lies grief: memories of Russia and of his first love, Mira, murdered at Buchenwald. In the end a narrator, a famous émigré writer much like Nabokov, is hired and Pnin loses his job and drives away.",
    context: "Four of its seven chapters first appeared in The New Yorker from 1953. Published in 1957, it was Nabokov's first book to be widely popular in America and was a finalist for the National Book Award. It draws on his own years in American universities and on the lives of fellow émigré academics.",
    themes: ["exile and displacement", "kindness and dignity", "memory and the Holocaust", "academic life", "who gets to tell a story"],
    author_bio: "Vladimir Nabokov (1899-1977) wrote Pnin while teaching at Cornell, where he too was an eccentric Russian émigré professor, though a far more confident one than Pnin.",
    facts: [
      "Nabokov wrote it partly while trying to find a publisher for Lolita, and it helped restore his reputation in America.",
      "Pnin reappears briefly in Pale Fire, now head of his own department.",
      "The narrator who replaces Pnin shares many details with Nabokov himself, but Pnin insists the narrator gets his story wrong."
    ],
    discussion: ["Why do we laugh at Pnin, and when does the laughter stop?", "Can we trust the narrator's account of Pnin?", "How does the book show the weight of the past in an exile's ordinary day?"],
    project: "Write a short scene from Pnin's point of view, correcting the narrator's version of an episode.",
    pairs_with: "Émigré scholars in postwar American universities"
  },
  "Pale Fire": {
    author: "Vladimir Nabokov", year: 1962, era: "modern",
    kind: "novel",
    setting: "New Wye, a small college town in 'Appalachia', USA, 1959, and the imaginary northern kingdom of Zembla",
    summary: "The book presents a 999-line poem in four cantos by John Shade, a respected American poet murdered just after finishing it, with a foreword, commentary and index by his neighbour Charles Kinbote, a fellow professor. The poem is about Shade's life, his daughter's suicide and the question of what comes after death. Kinbote's commentary barely concerns the poem: he insists it secretly tells the story he fed Shade, about Charles the Beloved, exiled king of Zembla, whom Kinbote believes himself to be, and an assassin sent to kill him. As the notes pile up, the reader pieces together who Kinbote really is and how Shade was killed.",
    context: "Written in 1960-61 in Nice and Montreux and published in 1962. It parodies scholarly editions, including Nabokov's own huge annotated translation of Pushkin's Eugene Onegin, which he was finishing at the time. The title comes from Shakespeare's Timon of Athens, where the moon is said to steal her pale fire from the sun.",
    themes: ["art and madness", "exile and fantasy", "grief and death", "interpretation and its abuses", "puzzles and patterns"],
    author_bio: "Vladimir Nabokov (1899-1977) wrote Pale Fire soon after moving to Switzerland, at the height of his fame from Lolita.",
    facts: [
      "Mary McCarthy's 1962 review, 'A Bolt from the Blue', called it one of the great works of art of the century.",
      "The book can be read in many orders, and readers still argue about whether Shade or Kinbote 'wrote' the other.",
      "Lines from Shade's poem are recited in a test in the film Blade Runner 2049 (2017)."
    ],
    discussion: ["Who is Kinbote really, and how do we know?", "Is Shade's poem good? Does it matter?", "What does the book suggest about how readers bend texts to their own obsessions?"],
    project: "Follow Kinbote's index from one entry to the next as far as it goes, and write a short report on what the trail reveals.",
    pairs_with: "Timon of Athens and Nabokov's translation of Eugene Onegin"
  },
  "Lectures on Literature": {
    author: "Vladimir Nabokov", year: 1980, era: "modern",
    kind: "nonfiction",
    setting: "Cornell University, Ithaca, New York, 1948-1959",
    summary: "Edited from Nabokov's lecture notes, this book collects his classes on seven European masterpieces: Jane Austen's Mansfield Park, Charles Dickens's Bleak House, Gustave Flaubert's Madame Bovary, Robert Louis Stevenson's Strange Case of Dr Jekyll and Mr Hyde, Marcel Proust's Swann's Way, Franz Kafka's The Metamorphosis and James Joyce's Ulysses. He reads each as a work of art rather than a document of society or psychology, paying close attention to structure, imagery and small details, and includes his diagrams, maps and exam questions.",
    context: "Nabokov taught 'Masterpieces of European Fiction' (Literature 311-312) at Cornell from 1948 to 1959; he had also taught at Wellesley and Harvard. After his death the notes were edited by Fredson Bowers and published in 1980 with an introduction by John Updike, followed by Lectures on Russian Literature (1981) and Lectures on Don Quixote (1983).",
    themes: ["close reading", "style and structure", "art versus message", "the reader's imagination", "teaching"],
    author_bio: "Vladimir Nabokov (1899-1977) was a theatrical, demanding and very popular teacher; his course drew hundreds of students. Ruth Bader Ginsburg was one of them.",
    facts: [
      "He drew Gregor Samsa as a domed beetle, not a cockroach, and told students to work out exactly what kind of insect he was.",
      "He drew a map of Dublin to follow Bloom's and Stephen's routes in Ulysses.",
      "He set exam questions on precise details, such as the wallpaper in a room or the colour of a character's eyes."
    ],
    discussion: ["Is it right to read novels as art first and ideas second?", "Which of his seven books would you add or remove?", "What do his diagrams teach that an essay can't?"],
    project: "Read one of the seven books with his lecture, then write your own 'Nabokov exam' of five detail questions and swap it with a friend.",
    pairs_with: "Mansfield Park, Madame Bovary and The Metamorphosis"
  }
});
