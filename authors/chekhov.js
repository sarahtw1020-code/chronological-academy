// Author Study: Anton Chekhov
// Plain data file: addPeople(), addAuthors() and addCompanions().

addPeople([
  { id: "anton-chekhov", name: "Anton Chekhov", born: 1860, died: 1904, approx: false, region: "Russia",
    era: "modern", role: "Russian doctor, short-story writer and playwright", tags: ["writer"],
    bio: "Anton Chekhov was the grandson of a serf and the son of a struggling grocer in Taganrog on the Sea of Azov. He paid his way through medical school in Moscow by writing hundreds of comic sketches for magazines, then became a doctor and a serious writer at the same time. His quiet, compassionate stories and his four great plays, The Seagull, Uncle Vanya, Three Sisters and The Cherry Orchard, changed both the short story and modern drama: less plot, more life, and endings left open. He made a gruelling journey to the penal colony on Sakhalin Island in 1890, treated peasants for free on his estate at Melikhovo, and died of tuberculosis at 44.",
    facts: ["His grandfather Yegor, a serf, bought his family's freedom in 1841.",
      "He called medicine his lawful wife and literature his mistress.",
      "In 1890 he crossed Siberia to the penal island of Sakhalin and recorded its convicts and settlers on about 10,000 census cards.",
      "His plays found their true home at the Moscow Art Theatre, whose emblem is still a seagull."],
    project: "Read 'The Lady with the Dog' and then the last act of The Cherry Orchard. List what Chekhov leaves unsaid in each, and write one paragraph on why open endings feel more like life.",
    read: "Anton Chekhov: A Life by Donald Rayfield (1997)" }
]);

addAuthors([{
  id: "chekhov",
  person: "anton-chekhov",
  name: "Anton Chekhov",
  era: "modern",
  tagline: "Doctor, storyteller and playwright who found drama in ordinary, unfinished lives.",
  why: "Chekhov is the writer other writers keep going back to. Before him, a story usually had a plot, a climax and a moral. Chekhov wrote stories in which a bored banker falls in love on holiday, or a doctor slowly stops caring, and nothing is tied up at the end, yet you close the book feeling you have seen into someone's whole life. Short-story writers from Katherine Mansfield to Raymond Carver and Alice Munro learned from him, and modern theatre (from Stanislavsky's acting method to the quiet, subtext-heavy plays of today) grew out of his four last plays.\n\nHe was also a working doctor, and you can feel it. He looks at people the way a good physician does: closely, without sentimentality, without judging, and with real sympathy. He thought the writer's job was not to solve problems but to state them correctly. That is why his characters are never heroes or villains; they are people who waste their lives, talk past each other, hope for Moscow or for work or for love, and sometimes, in small moments, behave beautifully.\n\nWhat is hard: the plays can seem as if 'nothing happens' on a first read, because the big events (a duel, a suicide, the sale of an estate) happen offstage. The reward comes when you learn to watch what characters do while they are talking about something else. Read him slowly, read him aloud, and if you can, see a good production. Chekhov is much funnier than his reputation.",
  start_here: "Start with the story 'The Lady with the Dog' (about 20 pages): it shows everything Chekhov does in miniature, and it is one of the most admired short stories ever written. Then read 'Ward No. 6' for his darker, angrier side. Move to the plays in the order he wrote them: The Seagull, Uncle Vanya, Three Sisters, and finally The Cherry Orchard, his last work. Dip into Sakhalin Island last, to meet Chekhov the doctor and investigator.",
  study_plan: [
    { week: 1, read: "'The Lady with the Dog' and three early comic stories (try 'The Death of a Government Clerk' and 'Fat and Thin')", do: "Compare the early jokes with the mature story: make a two-column list of what changed in his style." },
    { week: 2, read: "'Ward No. 6' and a few pages of Marcus Aurelius's Meditations", do: "Write a short dialogue between Dr Ragin and Gromov about whether calm acceptance of suffering is wisdom or an excuse." },
    { week: 3, read: "The Seagull", do: "Track every mention of the seagull and every reference to Hamlet, then write a page on how Chekhov borrows and changes Shakespeare's mother-son story." },
    { week: 4, read: "Uncle Vanya", do: "Make a chart of who loves whom (and who is ignored) and stage the Act 3 confrontation with friends or family." },
    { week: 5, read: "Three Sisters and The Cherry Orchard", do: "Watch a filmed production of one play and note three moments where the actors play against the words." },
    { week: 6, read: "Selections from Sakhalin Island and some of his letters", do: "Build a map of his 1890 journey across Siberia and write a 'doctor's report' on one chapter." }
  ],
  works: [
    { title: "Ward No. 6", year: 1892, note: "A novella about a provincial doctor whose Stoic indifference to his patients ends with him locked in his own asylum." },
    { title: "Sakhalin Island", year: 1895, note: "His factual study of the tsarist penal colony, based on three months of interviews and a one-man census in 1890." },
    { title: "The Seagull", year: 1896, note: "A comedy (his word) about artists, failed love and ambition at a lakeside estate; it flopped in St Petersburg and triumphed at the Moscow Art Theatre." },
    { title: "Uncle Vanya", year: 1897, note: "Scenes from country life on a dwindling estate, with a doctor who plants forests and a man who realizes he has wasted his life." },
    { title: "The Lady with the Dog", year: 1899, note: "A holiday affair in Yalta that turns, against both lovers' expectations, into the real love of their lives." },
    { title: "Three Sisters", year: 1901, note: "Three educated sisters in a provincial garrison town long to return to Moscow, and never go." },
    { title: "The Cherry Orchard", year: 1904, note: "His last play: a family of gentry loses its estate to the son of a former serf, and the axes start on the orchard." }
  ],
  bookshelf: {
    intro: "We know Chekhov's reading mainly from his letters, about 4,000 of which survive, where he discusses books with his brothers, his publisher Aleksei Suvorin and fellow writers. Friends' memoirs (Bunin, Gorky, Kuprin) add his spoken opinions, and part of his library survives at the White Dacha in Yalta, including a marked-up copy of Marcus Aurelius that scholars have studied. His own works are full of other books: Hamlet runs through The Seagull, characters read Maupassant, and Masha in Three Sisters keeps repeating a line of Pushkin.\n\nThe pattern is revealing. He loved Russian masters for their language (Pushkin, Lermontov), revered Tolstoy as a man and an artist while arguing with his moral teaching, and read science, especially Darwin, with real joy. He disliked preaching and sweetness in fiction, which tells you a lot about his own cool, exact style.",
    source: "Anton Chekhov's Life and Thought: Selected Letters and Commentary, edited by Simon Karlinsky, translated by Michael Henry Heim (1973)",
    items: [
      { title: "Hamlet", author: "William Shakespeare", year: 1600, why: "The Seagull is in conversation with Hamlet from the first act: Arkadina and her son Treplev trade lines from the play before his own play-within-a-play, and their prickly mother-son bond echoes Gertrude and Hamlet.", evidence: "Quotations and parallels in The Seagull (1896); Hamlet is also mentioned in several of his stories." },
      { title: "Meditations", author: "Marcus Aurelius", year: 170, why: "Stoic acceptance fascinated and troubled him. In 'Ward No. 6' Dr Ragin uses Marcus Aurelius's ideas to excuse doing nothing about suffering, and the story tests that philosophy brutally.", evidence: "His own annotated copy of the Meditations survives and has been studied by scholars; Marcus Aurelius is named in 'Ward No. 6' (1892)." },
      { title: "On the Origin of Species", author: "Charles Darwin", year: 1859, why: "The doctor and scientist in him loved Darwin's patient observation of the natural world, the same habit of close looking he brought to people.", evidence: "Letter to V. V. Bilibin, March 1886: he is reading Darwin and calls it a luxury, adding that he loves him terribly. As a student he planned a Darwin-inspired dissertation." },
      { title: "War and Peace", author: "Leo Tolstoy", year: 1869, why: "Tolstoy was the writer Chekhov revered above all. He read War and Peace with delight, though he found the Napoleon chapters and the philosophizing forced.", evidence: "Letters to Suvorin (1891); in a 1900 letter to Mikhail Menshikov he said that while Tolstoy was alive it was easy and gratifying to be a writer." },
      { title: "Anna Karenina", author: "Leo Tolstoy", year: 1878, why: "'The Lady with the Dog' is often read as a reply to Anna Karenina: another adulterous love, but without judgment, punishment or a train.", evidence: "A comparison made by critics since the story appeared; Chekhov never stated it himself." },
      { title: "Fathers and Sons", author: "Ivan Turgenev", year: 1862, why: "He thought Turgenev a great artist and admired the novel's hero Bazarov, but found Turgenev's idealized women affected. He learned from Turgenev's landscapes and his quiet endings.", evidence: "Letter to Suvorin, February 1893, praising Fathers and Sons and criticizing Turgenev's heroines." },
      { title: "Sur l'eau (On the Water)", author: "Guy de Maupassant", year: 1888, why: "Maupassant was the modern master of the short story, and Chekhov was often called the Russian Maupassant. He thought Maupassant had raised the bar for every writer after him.", evidence: "In Act 2 of The Seagull, Arkadina reads aloud from Sur l'eau; Bunin and others recorded his admiration." },
      { title: "A Hero of Our Time", author: "Mikhail Lermontov", year: 1840, why: "He especially loved its episode 'Taman', a short smuggling tale that he treated as a model of how to write a story.", evidence: "Letter to Yakov Polonsky, January 1888, pairing 'Taman' with Pushkin's The Captain's Daughter as proof of the kinship of Russian verse and prose; his praise of it is also recalled by Ivan Bunin and the Yalta priest Sergei Shchukin." },
      { title: "Ruslan and Lyudmila", author: "Alexander Pushkin", year: 1820, why: "Pushkin was the standard of Russian language for Chekhov's generation. In Three Sisters, unhappy Masha keeps reciting the opening lines about a green oak by the sea, a line every Russian schoolchild knew.", evidence: "Three Sisters (1901), Acts 1 and 4." },
      { title: "Dead Souls", author: "Nikolai Gogol", year: 1842, why: "Gogol's comic, grotesque provincial Russia stands behind Chekhov's early humour, and his long story The Steppe (1888), a journey across the steppe in a cart, was compared to Gogol from the start.", evidence: "Contemporary reviews of The Steppe; Gogol's influence is visible in the work rather than spelled out in a single letter." },
      { title: "Uncle Tom's Cabin", author: "Harriet Beecher Stowe", year: 1852, why: "A useful 'anti-shelf' book: he loved it as a boy but, rereading it, found it sickly sweet. Avoiding sentimentality became one of his rules.", evidence: "Letter to his younger brother Mikhail, April 1879, recommending Don Quixote instead." },
      { title: "Don Quixote", author: "Miguel de Cervantes", year: 1605, why: "He recommended it to his brother as a real book worth reading, and Cervantes's blend of comedy and sadness is close to his own.", evidence: "Letter to Mikhail Chekhov, April 1879." }
    ]
  },
  life: [
    { y: 1860, text: "Born on 29 January (17 January Old Style) in Taganrog, a port on the Sea of Azov, third of six surviving children of a grocer, Pavel, and his wife Yevgeniya." },
    { y: 1876, text: "His father goes bankrupt and flees creditors to Moscow; Anton stays behind alone for three years to finish school, supporting himself by tutoring." },
    { y: 1879, text: "Joins his family in Moscow and enters the medical faculty of Moscow University." },
    { y: 1880, text: "Publishes his first comic pieces in the magazine Strekoza (The Dragonfly); over the next years he writes hundreds of sketches as 'Antosha Chekhonte' to support the family." },
    { y: 1884, text: "Qualifies as a doctor and first coughs blood, an early sign of the tuberculosis that would kill him." },
    { y: 1886, text: "Begins writing for Suvorin's newspaper New Times; the veteran writer Dmitry Grigorovich writes urging him to take his talent seriously." },
    { y: 1888, text: "Publishes the long story The Steppe in a serious journal and wins the Pushkin Prize (shared) for his collection In the Twilight." },
    { y: 1889, text: "His brother Nikolai, a gifted painter, dies of tuberculosis." },
    { y: 1890, text: "Travels some 6,000 miles across Siberia to Sakhalin Island and interviews thousands of convicts and settlers; returns by sea via Hong Kong, Singapore and Ceylon." },
    { y: 1892, text: "Buys the estate of Melikhovo south of Moscow, treats local peasants without charge and works as a volunteer district doctor during a cholera epidemic. 'Ward No. 6' appears." },
    { y: 1896, text: "The Seagull is a humiliating failure at the Alexandrinsky Theatre in St Petersburg." },
    { y: 1897, text: "A severe lung haemorrhage forces him to accept the tuberculosis diagnosis and to winter in the south." },
    { y: 1898, text: "The new Moscow Art Theatre of Stanislavsky and Nemirovich-Danchenko revives The Seagull with great success; he settles in Yalta, where his White Dacha is built in 1899." },
    { y: 1899, text: "Sells the rights to his works to the publisher Adolf Marks; 'The Lady with the Dog' is published. Uncle Vanya is staged by the Art Theatre." },
    { y: 1901, text: "Three Sisters opens at the Art Theatre; he marries the actress Olga Knipper, who spends most of their marriage acting in Moscow while he is confined to Yalta." },
    { y: 1902, text: "Resigns his honorary membership of the Imperial Academy, with Vladimir Korolenko, in protest when the tsar has Maxim Gorky's election annulled." },
    { y: 1904, text: "The Cherry Orchard opens on 17 January, his birthday by the Old Style calendar. He dies at Badenweiler in Germany on 15 July (2 July Old Style) and is buried in Moscow." }
  ],
  nitty_gritty: [
    "'Chekhov's gun' is real but looser than people think. In a letter of 1 November 1889 to the writer Aleksandr Lazarev (Gruzinsky) he said you should not put a loaded rifle on stage if no one means to fire it. He was criticizing a superfluous monologue, not laying down a law; the familiar 'first act, last act' version comes from memoirs, chiefly Ilya Gurlyand's in 1904.",
    "He wrote roughly 500 to 600 stories and sketches, many of them very short comic pieces dashed off for money in his student years under pen names like Antosha Chekhonte and 'The Man Without a Spleen'.",
    "On Sakhalin he did a one-man census, filling in about 10,000 printed cards with each person's name, age, origin, religion and crime. His book helped draw public attention to the colony and fed calls for reform.",
    "At Melikhovo he wrote The Seagull in a tiny garden cottage (still there) and helped build schools for local peasant children.",
    "The Moscow Art Theatre still uses a seagull as its emblem, in honour of the 1898 production that made both the theatre's and the play's reputation.",
    "He insisted The Seagull and The Cherry Orchard were comedies, and complained in letters that Stanislavsky's productions made his characters too tearful and the pace too slow.",
    "Tolstoy loved his stories (he reread 'The Darling' aloud to guests) but reportedly told Chekhov his plays were even worse than Shakespeare's, which from Tolstoy, who disliked Shakespeare, was a backhanded compliment Chekhov enjoyed retelling.",
    "His last moments are well documented by Olga Knipper: a doctor ordered champagne, Chekhov said in German 'Ich sterbe' (I am dying), remarked that he hadn't had champagne for a long time, drank the glass and died.",
    "His body was carried back to Moscow in a refrigerated railway car marked for oysters. Gorky, among the mourners, was outraged by the indignity, and at the station some of the crowd followed the wrong coffin, a general's, behind a military band.",
    "Uncle Vanya grew out of an earlier, failed play, The Wood Demon (1889), which he cut and reshaped. Its forest-loving Doctor Astrov speaks about deforestation and vanishing wildlife in a way that sounds strikingly modern.",
    "Lenin's sister later wrote that after reading 'Ward No. 6' the young Lenin felt as if he himself were shut up in Ward 6. That comes from her memoir, so treat it as family tradition."
  ],
  myths: [
    { myth: "Chekhov's plays are gloomy, slow tragedies about melancholy Russians.", truth: "Chekhov called The Seagull and The Cherry Orchard comedies, filled them with farce (pratfalls, missed shots, absurd speeches) and argued with the Moscow Art Theatre for playing them too slowly and sadly." },
    { myth: "'Chekhov's gun' is a strict rule he laid down: every detail must pay off.", truth: "The idea comes from a letter about cutting an irrelevant speech and from friends' recollections. In his own plays guns are sometimes fired and sometimes not, and many details exist purely for atmosphere." },
    { myth: "He gave up medicine once he became famous.", truth: "He practised for years, especially at Melikhovo, where he treated peasants without charge and served as a volunteer cholera doctor in 1892, and his trip to Sakhalin was essentially a medical and social investigation." }
  ],
  projects: [
    { title: "Chekhov's gun hunt", how: "Read The Seagull and list every object introduced in Act 1 (the stage, the gun, the seagull, the notebook). For each, note when it returns and what it means then. Write a page on whether Chekhov obeys his own 'rule'." },
    { title: "Doctor's notebook", how: "Chekhov kept notebooks of overheard phrases and small observations. Keep your own for two weeks, then turn three entries into a one-page Chekhov-style story with no explicit moral and an open ending." },
    { title: "Sakhalin census", how: "Read the chapters of Sakhalin Island describing his census cards. Design your own census card for a modern institution you know (a hospital, a school), then write about what such numbers can and can't tell us about people." },
    { title: "Stage one scene", how: "With two or three friends, rehearse the last scene of Uncle Vanya (Sonya's speech) twice: once played for tears, once played calmly and practically. Discuss which feels truer to Chekhov's letters about acting." },
    { title: "Three endings", how: "Read the last page of 'The Lady with the Dog', 'Ward No. 6' and The Cherry Orchard. Write a missing next chapter for one of them, then explain why Chekhov didn't." },
    { title: "Orchards and forests", how: "Using Astrov's speeches in Uncle Vanya and the felling of the orchard in The Cherry Orchard, research deforestation in 19th-century Russia and make a short illustrated report linking literature and environmental history." }
  ],
  places: [
    { name: "Chekhov's birthplace", where: "Taganrog, Russia", why: "The tiny cottage where he was born is a museum, and the town also preserves his family's shop and his school (now a literary museum)." },
    { name: "Melikhovo estate", where: "Melikhovo, near Chekhov, Moscow region, Russia", why: "His country estate from 1892 to 1899, now a museum-reserve with his house, garden and the small cottage where he wrote The Seagull; recently restored." },
    { name: "The White Dacha", where: "Yalta, Crimea", why: "The house he built in 1899 and where he wrote Three Sisters and The Cherry Orchard, kept much as he left it with his garden. Crimea is internationally recognized as Ukraine but has been under Russian control since 2014, which complicates visits." },
    { name: "Chekhov House-Museum", where: "Moscow, Russia", why: "The 'chest of drawers' house on Sadovaya-Kudrinskaya Street where he lived and practised medicine from 1886 to 1890, part of the State Literary Museum." },
    { name: "Badenweiler", where: "Baden-Württemberg, Germany", why: "The spa town where he died in 1904 has a memorial and a small Chekhov museum room (the Chekhov Salon)." },
    { name: "Novodevichy Cemetery", where: "Moscow, Russia", why: "His grave. He was buried in July 1904 in the cemetery of the Novodevichy Convent and reburied here in 1933; Olga Knipper is buried nearby." }
  ],
  connections: [
    { author: "tolstoy", text: "Chekhov revered Tolstoy and visited him; Tolstoy loved Chekhov's stories but not his plays. 'The Lady with the Dog' reads like a gentle answer to Anna Karenina." },
    { author: "dostoevsky", text: "Chekhov belonged to the next generation and wrote in an almost opposite key: understatement instead of Dostoevsky's feverish confessions." },
    { author: "shakespeare", text: "Hamlet runs all through The Seagull, from quoted lines to the play-within-a-play and the son's quarrel with his actress mother." },
    { author: "nabokov", text: "Nabokov lectured on Chekhov at Cornell and called 'The Lady with the Dog' one of the greatest stories ever written, while dismissing Dostoevsky." },
    { author: "marcus-aurelius", text: "Chekhov owned and marked a copy of the Meditations, and 'Ward No. 6' puts Stoic calm on trial." },
    { author: "charles-darwin", text: "Chekhov the doctor read Darwin with delight in 1886." }
  ],
  read_about: [
    "Anton Chekhov: A Life by Donald Rayfield (1997): the most detailed biography in English, built on archives opened after the Soviet era.",
    "Chekhov: Scenes from a Life by Rosamund Bartlett (2004): a lively life organized around the places he lived.",
    "Reading Chekhov: A Critical Journey by Janet Malcolm (2001): a short, elegant mix of travel, criticism and biography.",
    "Anton Chekhov's Life and Thought: Selected Letters and Commentary, edited by Simon Karlinsky (1973): Chekhov in his own words."
  ],
  watch: [
    "Vanya on 42nd Street (1994): Louis Malle's film of actors rehearsing Uncle Vanya in a crumbling New York theatre; the best way into the play.",
    "The Lady with the Dog (1960): Iosif Kheifits's faithful Soviet film of the story.",
    "Uncle Vanya (1970): Andrei Konchalovsky's Russian film with Innokenty Smoktunovsky as Vanya."
  ]
}]);

addCompanions({
  "Ward No. 6": {
    author: "Anton Chekhov", year: 1892, era: "modern",
    kind: "short-story",
    setting: "The squalid psychiatric annex of a hospital in a provincial Russian town, 1880s-90s",
    summary: "Dr Andrei Yefimych Ragin runs a filthy small-town hospital whose mental ward, Ward No. 6, is guarded by a brutal watchman, Nikita, who beats the patients. Ragin knows it is a disgrace but does nothing, comforting himself with the Stoic idea that suffering is all in the mind and a wise man is indifferent to it. He starts visiting one patient, the intelligent, paranoid Ivan Gromov, because Gromov is the only person in town worth talking to. Gromov attacks his philosophy as the comfort of a man who has never suffered. The town decides the doctor himself has gone mad, and Ragin is locked in Ward No. 6, where he discovers what his indifference meant.",
    context: "Written in 1892, two years after Chekhov's journey to the Sakhalin penal colony, where he had seen institutional cruelty at first hand. It is also an argument with Tolstoy's doctrine of non-resistance to evil, which Chekhov had admired and was moving away from. Provincial hospitals and asylums in Russia were often as neglected as Chekhov describes.",
    themes: ["indifference and responsibility", "suffering and philosophy", "madness and who defines it", "institutions and cruelty", "friendship across walls"],
    author_bio: "Anton Chekhov (1860-1904) was a practising doctor as well as a writer. He wrote Ward No. 6 at his new estate of Melikhovo, where he was treating local peasants himself.",
    facts: [
      "Ragin's comforting philosophy draws directly on Marcus Aurelius, whom the story names, and Chekhov's own marked copy of the Meditations survives.",
      "Lenin's sister Anna recalled that after reading it the young Lenin felt as though he were shut up in Ward 6 himself.",
      "It was published in the journal Russkaya Mysl (Russian Thought) in November 1892 and made a strong impression on readers who saw the ward as an image of Russia itself."
    ],
    discussion: ["Is Ragin's Stoicism wisdom, or an excuse for doing nothing?", "Who in the story is actually sane?", "Why does Chekhov make the doctor, not the patient, the main character?"],
    project: "Write a short exchange of letters between Ragin and Marcus Aurelius in which the emperor responds to how Ragin used his ideas.",
    pairs_with: "Marcus Aurelius's Meditations and the history of asylum reform"
  },
  "Sakhalin Island": {
    author: "Anton Chekhov", year: 1895, era: "modern",
    kind: "nonfiction",
    setting: "The tsarist penal colony on Sakhalin, an island off Russia's Pacific coast, July to October 1890",
    summary: "In 1890 Chekhov, already a famous writer and ill with tuberculosis, crossed Siberia by cart and riverboat to spend three months on Sakhalin, where Russia sent convicts to hard labour and exile. With no official mission, he went from hut to hut filling in census cards for nearly every inhabitant. The book describes the island's settlements, prisons, mines and the indigenous Nivkh and Ainu peoples. It is calm and factual, full of statistics, but it records floggings, child prostitution, hunger and hopelessness, and lets the facts accuse the system.",
    context: "Russia used Sakhalin as a penal colony from the 1860s. Chekhov prepared for months by reading what had been written on the island. The work appeared in installments in the journal Russkaya Mysl from 1893 and as a book in 1895, after trouble with the censors. It added to public pressure for reform of the penal system.",
    themes: ["punishment and justice", "the duty to witness", "science and statistics as moral tools", "empire and indigenous peoples", "the doctor's eye"],
    author_bio: "Anton Chekhov (1860-1904) said he made the journey partly to pay a debt to medicine. It was the longest and hardest journey of his life, and some biographers think it worsened his health.",
    facts: [
      "He filled in about 10,000 census cards with each person's name, age, origin, religion, marital status and crime.",
      "He spent about three months on the island, from July to October 1890, and came home by sea via Hong Kong, Singapore and Ceylon.",
      "Chekhov had to get around official obstacles to do the census, and he was not allowed to speak to political prisoners."
    ],
    discussion: ["Why does Chekhov rely on numbers and plain description instead of outrage?", "What does it mean for a famous writer to make himself a witness?", "How does this book change the way you read his fiction?"],
    project: "Trace his route from Moscow to Sakhalin on a map, with dates and modes of transport, and estimate how long the same journey takes today.",
    pairs_with: "Dostoevsky's prison years in Siberia and The Gulag Archipelago"
  },
  "The Seagull": {
    author: "Anton Chekhov", year: 1896, era: "modern",
    kind: "play",
    setting: "Sorin's country estate beside a lake in rural Russia, 1890s",
    summary: "At her brother's lakeside estate, the vain, famous actress Arkadina arrives with her lover, the successful writer Trigorin. Her son Konstantin Treplev, a young writer desperate for new forms of art, stages a strange symbolist play starring Nina, the girl next door who dreams of being an actress. Arkadina mocks it. Nina falls for Trigorin, who idly compares her to a seagull Konstantin has shot. Two years pass between Acts 3 and 4: Nina has followed Trigorin to Moscow, been abandoned, lost a child and struggled as a provincial actress. She returns one stormy night, and the play ends with an offstage shot.",
    context: "Chekhov wrote it at Melikhovo in 1895. Its first production, at the Alexandrinsky Theatre in St Petersburg in October 1896, was a disaster: the audience laughed in the wrong places, and Chekhov vowed never to write plays again. In December 1898 the new Moscow Art Theatre, under Konstantin Stanislavsky and Vladimir Nemirovich-Danchenko, staged it with care and it was a triumph.",
    themes: ["art old and new", "love that is never returned", "fame and failure", "parents and children", "endurance"],
    author_bio: "Anton Chekhov (1860-1904) called The Seagull a comedy and joked that it contained five poods (about 180 pounds) of love, usually translated 'five tons of love'. It was the first of his four great plays.",
    facts: [
      "The Moscow Art Theatre adopted a seagull as its emblem after this production.",
      "Stanislavsky played Trigorin, Vsevolod Meyerhold played Treplev, and Olga Knipper, Chekhov's future wife, played Arkadina.",
      "The play quotes Hamlet, and Arkadina reads aloud from Maupassant's travel book Sur l'eau."
    ],
    discussion: ["Who is the 'seagull': Nina, Konstantin, or both?", "Why does Chekhov call this a comedy?", "What does Nina learn that Konstantin never does?"],
    project: "Write and perform a two-minute 'new form' play like Konstantin's, then write a short review of it in Arkadina's voice.",
    pairs_with: "Hamlet and the founding of the Moscow Art Theatre"
  },
  "Uncle Vanya": {
    author: "Anton Chekhov", year: 1897, era: "modern",
    kind: "play",
    setting: "A country estate in provincial Russia, 1890s",
    summary: "For 25 years Vanya and his niece Sonya have run the family estate and sent its profits to Sonya's father, Professor Serebryakov, whom Vanya once worshipped. Now the retired professor arrives with his beautiful young second wife, Yelena, and turns the household upside down. Vanya realizes the professor is a fraud and that he has wasted his life; he and the local doctor Astrov both fall for Yelena, while plain Sonya loves Astrov in silence. When the professor proposes selling the estate, Vanya fires a pistol at him twice and misses. Everyone leaves, and Vanya and Sonya go back to work.",
    context: "Chekhov reworked it from his failed play The Wood Demon (1889), and it was published in 1897. It became famous through the Moscow Art Theatre production of 1899. Its subtitle is 'Scenes from Country Life'. Astrov's concern for Russia's disappearing forests reflects real debates about deforestation at the time.",
    themes: ["wasted lives", "work as consolation", "beauty and idleness", "environmental loss", "unspoken love"],
    author_bio: "Anton Chekhov (1860-1904), like Astrov, was a country doctor who planted trees; he set out hundreds at Melikhovo and later in his Yalta garden.",
    facts: [
      "Vanya's two missed shots at the professor are both comic and devastating, a typical Chekhov mix.",
      "Astrov's speeches about destroyed forests and vanishing wildlife are often cited as early environmental writing.",
      "Sonya's closing speech, promising that they will rest one day, is among the most famous endings in theatre."
    ],
    discussion: ["Is Vanya right that his life has been wasted?", "Why are both men drawn to Yelena, and what does she want?", "Is the ending hopeful or despairing?"],
    project: "Map who loves whom in the play with arrows, then rewrite one scene as a modern family group chat.",
    pairs_with: "19th-century Russian deforestation and early conservation"
  },
  "The Lady with the Dog": {
    author: "Anton Chekhov", year: 1899, era: "modern",
    kind: "short-story",
    setting: "Yalta, a Black Sea resort, then Moscow and a provincial town, 1890s",
    summary: "Dmitri Gurov, a cynical Moscow banker in his late thirties, unhappily married and a habitual seducer, notices a young woman walking a little white dog on the Yalta seafront. Anna Sergeyevna is also unhappily married. They have an affair; she weeps with guilt, and he is bored. When she leaves, he expects to forget her. Back in Moscow he cannot. He travels to her town, finds her at the theatre, and they begin meeting secretly in Moscow. The story ends with them trying to work out how to free themselves, feeling that the hardest part is only beginning.",
    context: "Written in Yalta, where Chekhov had moved for his health, and published in December 1899 in Russkaya Mysl. It is often read as a quiet reply to Tolstoy's Anna Karenina: adultery without punishment or moral verdict. The Russian title, Dama s sobachkoy, uses a diminutive, so it is also translated 'The Lady with the Little Dog'.",
    themes: ["love arriving unexpectedly", "double lives", "the ordinary and the profound", "marriage and freedom", "open endings"],
    author_bio: "Anton Chekhov (1860-1904) wrote this in 1899, soon after settling in Yalta; he had met the actress Olga Knipper in 1898 and married her in 1901.",
    facts: [
      "Nabokov, in his Cornell lectures, called it one of the greatest stories ever written.",
      "It has no resolution: the last lines leave the lovers at the start of a long, difficult road.",
      "The scene on the seafront at Oreanda, where Gurov reflects on the sea's indifference to human lives, is one of the most quoted passages in Russian prose."
    ],
    discussion: ["When, exactly, does Gurov change?", "Why might Chekhov refuse to judge the lovers?", "Compare this story's treatment of adultery with Anna Karenina's."],
    project: "Write the first page of the story again from Anna's point of view, keeping Chekhov's restraint.",
    pairs_with: "Anna Karenina"
  },
  "Three Sisters": {
    author: "Anton Chekhov", year: 1901, era: "modern",
    kind: "play",
    setting: "The Prozorov house in a provincial garrison town, c. 1900, over about four years",
    summary: "Olga, Masha and Irina Prozorov, educated daughters of a dead general, live with their brother Andrei in a dull provincial town and dream of returning to Moscow, where they grew up. Over four acts their hopes erode. Andrei marries the vulgar Natasha, who gradually takes over the house; Masha, unhappily married to a schoolteacher, falls in love with the married officer Vershinin; Irina agrees to marry Baron Tuzenbach without loving him. The army leaves town, Tuzenbach is killed in a duel, and the sisters are left holding on to each other and to the idea that life must mean something.",
    context: "Written in 1900 for the Moscow Art Theatre, partly with Olga Knipper (who played Masha) in mind. It premiered in January 1901. Chekhov, confined to Yalta by illness, knew all about longing for Moscow.",
    themes: ["longing and hope", "work and meaning", "the passing of time", "family and home", "the future"],
    author_bio: "Anton Chekhov (1860-1904) wrote Three Sisters in Yalta and married Olga Knipper a few months after its premiere.",
    facts: [
      "The sisters' cry 'To Moscow!' became a byword for any dream that never comes true.",
      "Masha repeats a line from Pushkin's Ruslan and Lyudmila about a green oak by the sea.",
      "The duel that kills Tuzenbach happens offstage; we hear only a distant shot."
    ],
    discussion: ["Why don't the sisters ever go to Moscow?", "How does Natasha take over the house, step by step?", "What do Vershinin's speeches about the future mean to the sisters?"],
    project: "Make a timeline of the four acts showing how rooms, seasons and objects change, and what each change says about the sisters.",
    pairs_with: "Chekhov's letters to Olga Knipper"
  },
  "The Cherry Orchard": {
    author: "Anton Chekhov", year: 1904, era: "modern",
    kind: "play",
    setting: "The Ranevskaya estate with its famous cherry orchard, rural Russia, around 1900",
    summary: "Lyubov Ranevskaya returns from Paris, broke, to her family estate, which is to be auctioned to pay debts. Lopakhin, a rich merchant whose father was a serf on the estate, begs her to cut down the orchard and lease the land for summer cottages. She and her brother Gayev cannot bring themselves to act. At the auction Lopakhin buys the estate himself. The family leaves, the old servant Firs is forgotten and locked in the empty house, and the play ends with the sound of axes in the orchard.",
    context: "Written in 1903 while Chekhov was dying, and first staged on 17 January 1904 (Old Style), his birthday. It reflects the decline of the landowning gentry after the emancipation of the serfs in 1861 and the rise of a new merchant class. Revolution broke out in Russia the following year.",
    themes: ["change and loss", "class and money", "memory and the past", "comedy in sadness", "the future of Russia"],
    author_bio: "Anton Chekhov (1860-1904) called The Cherry Orchard a comedy and was unhappy with Stanislavsky's slow, sad staging. He died six months after the premiere.",
    facts: [
      "The mysterious offstage sound of a 'breaking string' in Acts 2 and 4 has puzzled directors ever since.",
      "Lopakhin, the grandson of serfs, buying the estate mirrors Chekhov's own family story; his grandfather had been a serf.",
      "It was his last play; Chekhov attended the premiere, where he was honoured on stage, already gravely ill."
    ],
    discussion: ["Is Lopakhin the villain, the hero, or neither?", "Why does Chekhov call this a comedy?", "What does the orchard stand for, and does it matter that it's not even profitable?"],
    project: "Stage the auction-day scene (Act 3) twice, once as farce and once as tragedy, and discuss which version Chekhov wanted.",
    pairs_with: "The emancipation of the serfs (1861) and the Russian Revolution of 1905"
  }
});
