// Author Study: Oscar Wilde
// Plain data file: addPeople(), addAuthors() and addCompanions().

addPeople([
  { id: "oscar-wilde", name: "Oscar Wilde", born: 1854, died: 1900, approx: false, region: "Ireland",
    era: "modern", role: "Irish playwright, poet, novelist and wit", tags: ["writer"],
    bio: "Oscar Wilde was born in Dublin to a famous surgeon and a nationalist poet who wrote as 'Speranza'. A brilliant classical scholar at Trinity College Dublin and Magdalen College, Oxford, he made himself the public face of the Aesthetic movement, toured America lecturing on beauty in 1882, and then wrote fairy tales, criticism, one novel (The Picture of Dorian Gray) and the most quoted comedies in English, ending with The Importance of Being Earnest. In 1895, at the height of his fame, he sued the Marquess of Queensberry for libel, lost, and was then prosecuted and convicted of 'gross indecency' with other men. He served two years' hard labour, wrote De Profundis and The Ballad of Reading Gaol out of that experience, and died in poverty in Paris at 46.",
    facts: ["His full name was Oscar Fingal O'Flahertie Wills Wilde.",
      "He won the Newdigate Prize for poetry at Oxford in 1878 with 'Ravenna' and took a double first in classics.",
      "In prison he was known by his cell number, C.3.3., and The Ballad of Reading Gaol was first published under that name in 1898.",
      "In 2017 he was among the tens of thousands of men posthumously pardoned under the 'Alan Turing law' for convictions under abolished anti-gay laws."],
    project: "Read The Importance of Being Earnest and then the last pages of De Profundis, written two years later in a prison cell. Write a page on what changed in Wilde's idea of art and of himself, and what stayed the same.",
    read: "Oscar Wilde by Richard Ellmann (1987)" }
]);

addAuthors([{
  id: "wilde",
  person: "oscar-wilde",
  name: "Oscar Wilde",
  era: "modern",
  tagline: "The wittiest man in London, who turned paradox into art and paid dearly.",
  why: "Wilde is the rare classic who is still laugh-out-loud funny. His comedies, above all The Importance of Being Earnest, run on paradox: he takes a respectable Victorian truth, turns it inside out, and the upside-down version turns out to be truer. 'The truth is rarely pure and never simple.' Under the jokes is a serious idea he defended all his life: that art does not need to be useful or moral to matter, that style and beauty are ways of telling the truth, and that the self is something you make, like a work of art. The Picture of Dorian Gray puts that idea on trial, and it is far more troubled about it than its reputation suggests.\n\nThen there is the life, which has become a modern parable. Wilde was an Irish outsider who conquered London society by talking better than anyone in it. In 1895, with two hit plays running in the West End, he sued the Marquess of Queensberry, the father of his lover Lord Alfred Douglas, for libel after Queensberry publicly accused him of 'posing' as a sodomite. He lost, and within weeks he was prosecuted under an 1885 law that criminalised 'gross indecency' between men, in public or in private. He was sentenced to two years' hard labour, went bankrupt, lost his home and his children, and died in exile three years after his release.\n\nPrison produced his two most moving works: De Profundis, a long letter of anger, self-accusation and spiritual searching, and The Ballad of Reading Gaol, a poem about a hanged man that became a protest against the prison system. Reading Wilde whole means holding both men together: the dandy who said life should be a work of art, and the prisoner who discovered that suffering, too, has its meaning. The reward is that each makes the other deeper.",
  start_here: "Start with The Importance of Being Earnest: it is short, perfect and shows his wit at full power, and it is even better read aloud or seen on stage. Then read the fairy tales in The Happy Prince and Other Tales, which reveal the tender, moral Wilde behind the epigrams. Next, The Picture of Dorian Gray, his one novel. Then Lady Windermere's Fan and An Ideal Husband, the society comedies with darker undertones, and Salomé for his strange, poetic side. End with The Ballad of Reading Gaol and De Profundis, which only make full sense once you know what came before.",
  study_plan: [
    { week: 1, read: "The Happy Prince and Other Tales; 'The Canterville Ghost'", do: "Pick one tale and list every sacrifice in it. Write a paragraph on why a writer famous for selfishness and pleasure wrote so many stories about giving everything away." },
    { week: 2, read: "The Picture of Dorian Gray (the 1891 book version, including the Preface)", do: "Take the Preface's aphorisms one by one and decide whether the novel itself obeys or breaks each one. Then compare Lord Henry's advice with what actually happens to Dorian." },
    { week: 3, read: "Lady Windermere's Fan and An Ideal Husband", do: "Make a list of ten epigrams from the two plays. For each one, write the respectable proverb or truism it reverses." },
    { week: 4, read: "The Importance of Being Earnest; Salomé (with the Beardsley drawings)", do: "Stage Lady Bracknell's interview with Jack in Act 1 (the 'handbag' scene) or Miss Prism's revelation in Act 3 with friends or by recording all the voices yourself. Then write a paragraph on how the same writer could produce Earnest and Salomé within a few years." },
    { week: 5, read: "A short account of the three 1895 trials (Ellmann or Sturgis), then De Profundis", do: "Draw a timeline from Queensberry's card (18 February 1895) to Wilde's release (19 May 1897), and mark where each part of De Profundis looks back to." },
    { week: 6, read: "The Ballad of Reading Gaol and Wilde's 1897 letter to the Daily Chronicle, 'The Case of Warder Martin'", do: "List the specific prison conditions the Ballad and the letter describe. Research the Prison Act 1898 and write a page on whether Wilde's protest seems to have mattered." }
  ],
  works: [
    { title: "The Happy Prince and Other Tales", year: 1888, note: "Five literary fairy tales, including 'The Happy Prince' and 'The Selfish Giant', about love, sacrifice and the cost of beauty." },
    { title: "The Picture of Dorian Gray", year: 1890, note: "A beautiful young man stays young while his portrait records his sins; Wilde's only novel." },
    { title: "Lady Windermere's Fan", year: 1892, note: "His first West End hit: a young wife, a scandalous woman with a secret, and a fan left in the wrong room." },
    { title: "Salomé", year: 1893, note: "A one-act tragedy written in French about the princess who demands the head of John the Baptist; banned from the London stage." },
    { title: "An Ideal Husband", year: 1895, note: "A rising politician is blackmailed over the Cabinet secret he sold as a young man, which made his fortune." },
    { title: "The Importance of Being Earnest", year: 1895, note: "A farce of double lives, cucumber sandwiches and a baby found in a handbag; his comic masterpiece." },
    { title: "The Ballad of Reading Gaol", year: 1898, note: "A long poem about a soldier hanged at Reading while Wilde was imprisoned there, published under his cell number." },
    { title: "De Profundis", year: 1905, note: "The long letter he wrote to Lord Alfred Douglas from his cell in 1897, published in part after his death." }
  ],
  bookshelf: {
    intro: "Wilde's own library is gone. When he was arrested in 1895, bailiffs sold the contents of his house at Tite Street at a chaotic auction to pay his debts, and his books were scattered for a few pounds a lot. So we reconstruct his reading the way a detective would: from the Oxford notebooks he kept as a student, from his reviews and essays (as a journalist he wrote scores of reviews, often covering several books at once), from the books his characters read, from his letters, from friends' memories, and from the requests he made in prison, which survive in official records and in the memoirs of the people who helped him.\n\nWhat emerges is a reader of enormous range. He was first of all a classicist, trained in Greek at Trinity and Oxford, and Plato stayed with him to the dock. He absorbed English Romanticism (Keats above all), the moral criticism of Ruskin and the aesthetic criticism of Pater, and then the French: Balzac, Flaubert, Gautier and the Decadents. In prison, stripped of everything, he turned back to Dante, St Augustine and the Gospels. His reading was also his method: Wilde borrowed, quoted, echoed and transformed constantly, and believed that great art was always partly made out of other art.",
    source: "Built of Books: How Reading Defined the Life of Oscar Wilde by Thomas Wright (2008; published in the US as Oscar's Books); and Oscar Wilde's Oxford Notebooks, edited by Philip E. Smith II and Michael S. Helfand (1989).",
    items: [
      { title: "Studies in the History of the Renaissance", author: "Walter Pater", year: 1873, why: "The book that shaped him most. Pater's conclusion, urging readers to burn always with a 'hard, gem-like flame' and to live for intense moments of beauty, became the creed of Aestheticism and of Lord Henry in Dorian Gray. Pater later read and reviewed Dorian Gray, though Wilde's novel is also a warning about what that creed can lead to.", evidence: "W. B. Yeats recalled Wilde calling it 'my golden book' that he never travelled without; in De Profundis he calls it the book that had such a strange influence over his life; it was among the books he asked for in prison." },
      { title: "The Stones of Venice", author: "John Ruskin", year: 1853, why: "Ruskin taught that art reveals the moral health of a society and that ugly, mechanical work degrades the worker. As Slade Professor at Oxford he persuaded undergraduates, Wilde among them, to build a road at North Hinksey in 1874 to learn the dignity of manual labour. Wilde kept Ruskin's social conscience even as he rejected his moralism; 'The Soul of Man under Socialism' is part Ruskin.", evidence: "Wilde's letter to Ruskin of 1888, sent with The Happy Prince, recalling their walks and talks at Oxford; his lecture accounts of the Hinksey road." },
      { title: "À rebours (Against Nature)", author: "Joris-Karl Huysmans", year: 1884, why: "A novel with almost no plot about a jaded aristocrat who shuts himself away to live for exquisite sensations, perfumes, jewels and rare books. Most readers identify it with the poisonous 'yellow book' that Lord Henry gives Dorian.", evidence: "Wilde wrote in a letter that Dorian's book was partly suggested by À rebours, a fantastic variation on it; in the same 1894 letter he called the book that poisoned Dorian 'a fancy of mine merely'; under cross-examination in 1895 he declined to discuss Huysmans's novel." },
      { title: "Symposium", author: "Plato", year: -385, why: "Plato's dialogue on love, in which desire for a beautiful person can rise towards love of beauty itself, gave Wilde a noble language for love between men. At his first criminal trial he defended 'the love that dare not speak its name' as the affection 'such as Plato made the very basis of his philosophy', a speech that drew applause in court.", evidence: "Trial reports of 30 April 1895; his Greek training under J. P. Mahaffy at Trinity, where he won the Berkeley Gold Medal for Greek in 1874; his Oxford notebooks." },
      { title: "Lamia, Isabella, The Eve of St. Agnes, and Other Poems", author: "John Keats", year: 1820, why: "Keats was his idol among English poets: the beautiful doomed young man who lived for art. Wilde visited Keats's grave in Rome in 1877 and wrote a sonnet about it, and his early poems are thick with Keatsian imagery.", evidence: "His sonnet on the grave of Keats (1877); his letter of March 1882 thanking Keats's niece Emma Speed of Louisville for the manuscript of a Keats sonnet ('On Blue'), which was later lost in his bankruptcy sale." },
      { title: "Shakespeare's Sonnets", author: "William Shakespeare", year: 1609, why: "He built a whole story, 'The Portrait of Mr. W. H.' (1889), on the theory that the sonnets were written to a boy actor named Willie Hughes. It is part detective story, part literary criticism, and a coded defence of love between men; friends warned him it would be held against him, and it was.", evidence: "'The Portrait of Mr. W. H.', Blackwood's Magazine, July 1889, and his later, longer version." },
      { title: "The Inferno (Divine Comedy, Part 1)", author: "Dante Alighieri", year: 1314, why: "In Reading Gaol Dante became a companion in suffering: the exile who wrote of hell from experience. De Profundis recalls Dante's sullen souls who 'were sad in the sweet air' and finds new meaning in sorrow.", evidence: "His prison book requests; De Profundis." },
      { title: "Splendeurs et misères des courtisanes (A Harlot High and Low)", author: "Honoré de Balzac", year: 1847, why: "Balzac's huge interlinked novels showed him how fiction can create a world more real than life. In 'The Decay of Lying' (1889) his spokesman Vivian says one of the greatest tragedies of his life is the death of Lucien de Rubempré, the doomed hero of this novel, a grief he has never got over.", evidence: "'The Decay of Lying' (1889), collected in Intentions (1891); his review essay 'Balzac in English' (1886)." },
      { title: "Madame Bovary", author: "Gustave Flaubert", year: 1857, why: "Flaubert was his model of the artist who sacrifices everything to perfect style. In prison he asked for Flaubert's works, and the politician Richard Haldane, who arranged his books, told him that Madame Bovary, dedicated to the lawyer who had defended it against an obscenity charge, was unlikely to be sanctioned; Wilde laughed.", evidence: "Haldane's Autobiography (1929); Wilde's letters praising Flaubert; he later hoped to translate La Tentation de Saint Antoine." },
      { title: "Émaux et Camées", author: "Théophile Gautier", year: 1852, why: "Gautier's jewel-like poems and his slogan 'art for art's sake' were foundations of the French aestheticism Wilde imported to England. In Dorian Gray, Dorian reads Émaux et Camées on the morning after he murders Basil Hallward.", evidence: "The Picture of Dorian Gray (1891), chapter 14." },
      { title: "Leaves of Grass", author: "Walt Whitman", year: 1855, why: "Wilde told Whitman his mother had read the poems to him as a boy. On his American tour he visited Whitman at Camden, New Jersey, on 18 January 1882, drank home-made elderberry wine with him, and said he admired him more than he could express.", evidence: "Newspaper interviews of January 1882; Whitman's letters about the visit." },
      { title: "Confessions", author: "Augustine of Hippo", year: 400, why: "When Haldane visited him in Pentonville in 1895 and found him allowed only The Pilgrim's Progress, the two of them settled on St Augustine's works and Mommsen's History of Rome as the first books Haldane would obtain. A saint's story of sin and conversion was apt reading for the man who would write De Profundis.", evidence: "Haldane's Autobiography (1929)." },
      { title: "The Gospels (Matthew & Luke)", author: "New Testament", year: 80, why: "De Profundis contains a long meditation on Christ as the supreme artist and individualist, the one who understood sorrow and the sinner. Wilde wrote that each morning after cleaning his cell he read a few verses of the Gospels, taken by chance.", evidence: "De Profundis (written 1897)." },
      { title: "Poems by Speranza", author: "Jane Francesca Wilde", year: 1864, why: "His mother wrote fiery nationalist verse for The Nation in the 1840s under the name Speranza. He grew up in her literary salon, admired her extravagance and courage, and in San Francisco in 1882 lectured on the Irish poets of 1848, including her. Her death in 1896, while he was in Reading Gaol, was one of the worst blows of his imprisonment.", evidence: "His 1882 lecture; De Profundis, which describes how the news of her death was brought to him." }
    ]
  },
  life: [
    { y: 1854, text: "Born on 16 October at 21 Westland Row, Dublin, the second son of the eye and ear surgeon William Wilde and the poet Jane Francesca Elgee ('Speranza'). The family soon moves to 1 Merrion Square." },
    { y: 1867, text: "His younger sister Isola dies at nine; he keeps a lock of her hair for the rest of his life and later writes the poem 'Requiescat' for her." },
    { y: 1871, text: "Enters Trinity College Dublin, where the classicist J. P. Mahaffy becomes his mentor; in 1874 he wins the Berkeley Gold Medal for Greek." },
    { y: 1874, text: "Wins a scholarship to Magdalen College, Oxford; attends Ruskin's lectures and joins his road-building at North Hinksey, and reads Pater." },
    { y: 1878, text: "Wins the Newdigate Prize for his poem 'Ravenna' and takes a double first in classics; he soon moves to London to make his name." },
    { y: 1881, text: "Publishes Poems; Gilbert and Sullivan's Patience satirises the Aesthetic movement he has come to symbolise." },
    { y: 1882, text: "Lectures across the United States and Canada for most of the year, partly to publicise Patience; meets Whitman and lectures to silver miners in Leadville, Colorado." },
    { y: 1884, text: "Marries Constance Lloyd in London on 29 May; they settle at 16 (now 34) Tite Street, Chelsea. Their sons Cyril and Vyvyan are born in 1885 and 1886." },
    { y: 1887, text: "Becomes editor of The Woman's World and publishes 'The Canterville Ghost'; The Happy Prince and Other Tales follows in 1888." },
    { y: 1890, text: "The Picture of Dorian Gray appears in Lippincott's Monthly Magazine and is attacked as immoral; the expanded book follows in 1891, the year he meets Lord Alfred Douglas." },
    { y: 1892, text: "Lady Windermere's Fan opens on 20 February; in June the Lord Chamberlain's office bans Salomé during rehearsals with Sarah Bernhardt." },
    { y: 1895, text: "An Ideal Husband (January) and The Importance of Being Earnest (14 February) are running when Queensberry leaves his insulting card. Wilde's libel suit collapses in April, he is arrested, and after one hung jury he is convicted of gross indecency on 25 May and sentenced to two years' hard labour." },
    { y: 1896, text: "In Reading Gaol since November 1895 (after Pentonville and Wandsworth), he learns that his mother has died in February; that month Salomé premieres in Paris while he is in prison." },
    { y: 1897, text: "Writes De Profundis in Reading early in the year; released on 19 May, he crosses to France the same night and takes the name Sebastian Melmoth." },
    { y: 1898, text: "The Ballad of Reading Gaol is published as by 'C.3.3.' Constance dies in Genoa on 7 April after spinal surgery." },
    { y: 1900, text: "Received into the Catholic Church on his deathbed, he dies of cerebral meningitis at the Hôtel d'Alsace, Paris, on 30 November, aged 46." },
    { y: 1909, text: "His remains are moved from Bagneux cemetery to Père Lachaise; Jacob Epstein's monument is unveiled in 1914." },
    { y: 2017, text: "The Policing and Crime Act 2017 (the 'Alan Turing law') posthumously pardons Wilde and thousands of other men convicted under repealed laws against sex between men." }
  ],
  nitty_gritty: [
    "His father, Sir William Wilde, was not only a pioneering eye and ear surgeon but also a medical commissioner for the Irish census and an archaeologist and folklorist; Oscar grew up among Irish legends as well as Greek ones.",
    "At Oxford he became famous for a remark about finding it harder and harder every day to live up to his blue china. A sermon was preached against it, and Punch cartoons mocked it.",
    "The 1882 American tour was booked by Richard D'Oyly Carte, partly to help sell Gilbert and Sullivan's Patience to audiences who had never seen a real aesthete. Wilde lectured from New York to San Francisco, and later claimed to have seen a sign in a Western saloon reading 'Please do not shoot the pianist. He is doing his best.'",
    "As editor of a women's magazine from 1887, he renamed it from The Lady's World to The Woman's World and filled it with writing on women's education, work and suffrage.",
    "Salomé was banned in 1892 under an old rule forbidding biblical characters on the English stage. Wilde threatened to move to France and become a French citizen.",
    "Queensberry's card, left at Wilde's club, the Albemarle, on 18 February 1895, famously misspelled the insult: it read, as most scholars decipher it, 'For Oscar Wilde posing somdomite'.",
    "The two criminal trials were for 'gross indecency' under section 11 of the Criminal Law Amendment Act 1885 (the Labouchere Amendment). The judge, Mr Justice Wills, imposed the maximum sentence of two years' hard labour and said publicly that he thought it inadequate.",
    "In De Profundis Wilde recalls being made to stand on the platform at Clapham Junction in convict clothes and handcuffs for half an hour on his way to Reading in November 1895, while a crowd jeered; for a year afterwards, he wrote, he wept every day at the same hour.",
    "After his release he wrote to the Daily Chronicle defending a Reading warder, Thomas Martin, who had been dismissed for giving biscuits to a hungry child prisoner.",
    "His exile name combined St Sebastian, the martyr shot with arrows, and Melmoth the Wanderer, the Gothic novel by his great-uncle Charles Maturin.",
    "Constance changed her and the boys' surname to Holland after the trials. Cyril was killed in action in France in 1915; Vyvyan became a writer, and Vyvyan's son Merlin Holland is a leading Wilde scholar.",
    "The manuscript of De Profundis was given to the British Museum by Robert Ross in 1909 on condition that it stay sealed for fifty years; the first accurate full text was published only in 1962."
  ],
  myths: [
    { myth: "His last words were 'Either that wallpaper goes or I do.'", truth: "There is no record of his actual last words, and he was barely able to speak in his final days. The joke about a duel to the death with his hotel wallpaper first appears in print in a French magazine interview of 1929, in which Claire de Pratz recalled it as something he said in conversation during his last months; the familiar deathbed version was polished much later." },
    { myth: "He arrived in New York in 1882 and told customs, 'I have nothing to declare except my genius.'", truth: "No newspaper of 1882 reported it, though reporters covered his arrival closely. The line first appears in print in 1910, twenty-eight years later, and was popularised by Frank Harris's unreliable 1916 biography. It is apocryphal." },
    { myth: "Wilde was simply tried and jailed for 'being gay'.", truth: "The first trial was Wilde's own libel case against Queensberry, which he lost. He was then prosecuted for 'gross indecency' with other men under the 1885 Labouchere Amendment, which made any sexual act between men a crime, in public or private. The law did target gay men, but the legal charge was specific acts, and much of the evidence came from young men tracked down by Queensberry's private detectives." },
    { myth: "Lipstick kisses on his tomb are an old Parisian tradition.", truth: "Kissing the tomb began only in the late twentieth century. The grease in lipstick soaked into the porous stone and cleaning was wearing it away, so a glass barrier was installed in 2011, paid for by the Irish government, and unveiled on 30 November, the anniversary of his death." }
  ],
  projects: [
    { title: "Build an epigram machine", how: "Collect twenty of Wilde's epigrams and identify the formula behind each (the reversed proverb, the swapped word, the unexpected generalisation). Then write ten of your own using his formulas, and test them on friends to see which work and why." },
    { title: "Stage the handbag scene", how: "Rehearse and perform (or record as a radio play) the scene in Act 1 of Earnest where Lady Bracknell interviews Jack. Experiment with delivering 'A handbag?' three different ways, then watch Edith Evans in the 1952 film and compare." },
    { title: "Reconstruct Wilde's lost library", how: "Using Thomas Wright's Built of Books and the bookshelf above, make a catalogue of 25 books Wilde is known to have read, with the evidence for each. Then pick the five you think shaped Dorian Gray most, and find a passage in the novel that echoes each one." },
    { title: "Follow the 1895 trials day by day", how: "Using Merlin Holland's transcript Irish Peacock and Scarlet Marquess (2003) or a good biography, make a dated timeline of the libel trial and the two criminal trials. Write a short paper on why Wilde's wit, which won the first day of cross-examination, failed him by the third." },
    { title: "Map the 1882 tour", how: "Plot Wilde's 1882 American lecture tour on a map, using the Oscar Wilde in America website. Mark his meeting with Whitman, the Leadville mine and San Francisco, and write a newspaper report of one lecture as a local reporter might have." },
    { title: "Prisons then and now", how: "Read The Ballad of Reading Gaol alongside Wilde's two letters to the Daily Chronicle (1897 and 1898). List the conditions he describes (silence, the treadmill, the plank bed, children in prison), then research which were changed by the Prison Act 1898 and write a short report." }
  ],
  places: [
    { name: "Oscar Wilde House and the Merrion Square statue", where: "Dublin, Ireland", why: "The family home at 1 Merrion Square, where he grew up, is now part of the American College Dublin and runs guided visits (check current opening times). Opposite, in Merrion Square Park, Danny Osborne's colourful statue (1997) shows him lounging on a rock. His birthplace nearby at 21 Westland Row belongs to Trinity College and houses its Oscar Wilde Centre; it is not a museum." },
    { name: "Magdalen College", where: "Oxford, England", why: "He read classics here from 1874 to 1878 and became a celebrity aesthete. The college gardens and the Cherwell walks are open to visitors at set times." },
    { name: "34 Tite Street", where: "Chelsea, London, England", why: "His married home (then numbered 16) from 1885 to 1895, where he wrote most of his major works. It is a private house with a blue plaque." },
    { name: "Reading Prison (Reading Gaol)", where: "Reading, England", why: "He served most of his sentence here, in cell C.3.3. The prison closed in 2013; in 2016 the arts organisation Artangel opened it for 'Inside', an exhibition and readings of De Profundis. The Ministry of Justice sold it in January 2024 to the Ziran Education Foundation, whose plans include an arts and community hub and a hotel; as of 2026 the scheme was still at the pre-planning stage and the prison is not open to the public." },
    { name: "Wilde's tomb, Père Lachaise Cemetery", where: "Paris, France", why: "Jacob Epstein's monument of a winged figure, unveiled in 1914, behind a glass barrier since 2011. Robert Ross's ashes were placed in the tomb in 1950." },
    { name: "L'Hôtel (formerly the Hôtel d'Alsace)", where: "13 rue des Beaux-Arts, Paris, France", why: "The cheap hotel where he lived his last months and died is now a luxury hotel; the room where he died is let to guests, and a plaque marks the building." }
  ],
  connections: [
    { author: "shakespeare", text: "Wilde's 'The Portrait of Mr. W. H.' (1889) is a story-essay built on the theory that Shakespeare's Sonnets were written for a boy actor, Willie Hughes, and was later used against him as evidence of his views." },
    { author: "dickens", text: "The famous line that one must have a heart of stone to read the death of Little Nell without laughing is attributed to Wilde only from 1930, by his friend Ada Leverson and others, so it is unconfirmed. It sums up how the generation of the 1890s reacted against Victorian sentiment." },
    { author: "twain", text: "Both were celebrity wits who made money on American lecture tours, and both have far more quotations attributed to them than they ever said. In 1895, the year Wilde's life collapsed, Twain set off on his round-the-world lecture tour to pay off his own bankruptcy debts." },
    { author: "poe", text: "Wilde admired Poe above other American poets; in a Pall Mall Gazette piece of February 1886, quoted by his biographer Richard Ellmann, he called Poe 'this marvellous lord of rhythmic expression'. Dorian Gray, with its double and its portrait, also owes something to Poe's 'William Wilson' and 'The Oval Portrait'." },
    { author: "walt-whitman", text: "Wilde visited Whitman in Camden, New Jersey, in January 1882 and they talked for hours; Whitman found him 'a great big splendid boy'." },
    { author: "lord-byron", text: "In De Profundis Wilde compares himself with Byron as a man who stood in symbolic relation to his age, arguing that Byron's relations were to its passion and weariness, while his own were to something nobler." },
    { author: "alan-turing", text: "Turing was convicted of gross indecency in 1952 under the same 1885 law. The 2017 law named after him pardoned Wilde and many thousands of other men posthumously." }
  ],
  read_about: [
    "Oscar Wilde by Richard Ellmann (1987): the classic biography, which won the Pulitzer Prize; brilliant, though a few details have since been corrected.",
    "Oscar: A Life by Matthew Sturgis (2018): the fullest modern biography, using new sources and correcting earlier errors.",
    "Built of Books: How Reading Defined the Life of Oscar Wilde by Thomas Wright (2008): his life told through his reading, the perfect companion to the bookshelf above.",
    "Constance: The Tragic and Scandalous Life of Mrs Oscar Wilde by Franny Moyle (2011): the story from his wife's side."
  ],
  watch: [
    "The Importance of Being Earnest (1952): Anthony Asquith's film with Edith Evans's legendary Lady Bracknell.",
    "Wilde (1997): Stephen Fry as Wilde and Jude Law as Lord Alfred Douglas, a faithful and humane account of the life.",
    "The Happy Prince (2018): Rupert Everett wrote, directed and stars in this film of Wilde's last years in exile."
  ]
}]);

addCompanions({
  "The Happy Prince and Other Tales": {
    author: "Oscar Wilde", year: 1888, era: "modern",
    kind: "short-story",
    setting: "Fairy-tale cities, gardens and riverbanks",
    summary: "Five literary fairy tales. In 'The Happy Prince', a gilded statue looking down on a city's poverty persuades a swallow to strip him of his ruby, his sapphire eyes and his gold leaf for the poor, until the bird dies of cold at his feet and the town council melts the shabby statue down. In 'The Nightingale and the Rose', a nightingale presses her breast against a thorn all night to make a red rose for a student in love, who then throws it away. 'The Selfish Giant' walls children out of his garden until winter will not leave it; 'The Devoted Friend' is a savage satire on a rich man who exploits a poor one in the name of friendship; and 'The Remarkable Rocket' mocks a conceited firework.",
    context: "Published in May 1888, with illustrations by Walter Crane and Jacomb Hood, when Wilde had two small sons. Tradition says he told such stories to the boys, though the tales are written for adults as much as children. They draw on Hans Christian Andersen, on the Gospels and on Wilde's sympathy for the poor, which he later argued for in 'The Soul of Man under Socialism' (1891). A second collection, A House of Pomegranates, followed in 1891.",
    themes: ["self-sacrifice", "beauty and its cost", "poverty and the indifference of the rich", "love unrecognised", "Christian imagery"],
    author_bio: "Oscar Wilde (1854-1900) was a Dublin-born classical scholar, lecturer and journalist who became the most famous wit of 1890s London. These tales were among his first real successes in prose.",
    facts: [
      "Wilde sent a copy to John Ruskin, recalling their walks and talks at Oxford.",
      "The Selfish Giant's garden ends with a child bearing the wounds of the nails, revealed as Christ.",
      "The book included five tales: 'The Happy Prince', 'The Nightingale and the Rose', 'The Selfish Giant', 'The Devoted Friend' and 'The Remarkable Rocket'.",
      "Most of the tales end unhappily or ironically, unlike traditional fairy tales."
    ],
    discussion: ["Why do so many of Wilde's characters give away the very thing that makes them beautiful?", "Who are these tales really for, children or adults?", "How does the town council's view of the statue at the end of 'The Happy Prince' satirise its society?"],
    project: "Write your own literary fairy tale in Wilde's manner: a beautiful object, a sacrifice, and an ending in which the world fails to notice. Keep it under 2,000 words, and then read Andersen's 'The Little Mermaid' to compare.",
    pairs_with: "Hans Christian Andersen's fairy tales and the Gospels' parables"
  },
  "Lady Windermere's Fan": {
    author: "Oscar Wilde", year: 1892, era: "modern",
    kind: "play",
    setting: "London society drawing rooms and a bachelor's rooms, over 24 hours, early 1890s",
    summary: "On her twenty-first birthday, the young and strictly moral Lady Windermere learns that her husband has been paying large sums to Mrs Erlynne, a woman with a scandalous past, and that he insists on inviting her to the birthday ball. Believing he is unfaithful, Lady Windermere flees to the rooms of Lord Darlington, who has declared his love. Mrs Erlynne follows to save her from ruin, and when Lady Windermere's fan is found there, she claims it and sacrifices her own reputation. The audience learns what Lady Windermere never does: Mrs Erlynne is her mother, who abandoned her as a baby.",
    context: "Wilde's first society comedy opened at the St James's Theatre on 20 February 1892, produced by the actor-manager George Alexander, and was a huge hit. At the curtain call Wilde came on smoking a cigarette and congratulated the audience on enjoying the play almost as much as he did. Several friends wore green carnations at the premiere at his suggestion. The play uses the old machinery of melodrama (a woman with a secret, a compromising object) but fills it with epigrams that question who is really good.",
    themes: ["moral absolutes versus understanding", "a woman's reputation", "secret pasts", "motherhood", "society's hypocrisy"],
    author_bio: "Oscar Wilde (1854-1900) had published fairy tales, essays and Dorian Gray before this, his breakthrough in the theatre. Three more comedies followed by 1895.",
    facts: [
      "Lord Darlington's line 'We are all in the gutter, but some of us are looking at the stars' comes from this play.",
      "Wilde originally intended the secret of Mrs Erlynne's identity to be revealed only at the end, but within days of the premiere, after George Alexander and friends urged it, he moved the revelation to the end of Act 2.",
      "Its subtitle is 'A Play about a Good Woman'.",
      "Lady Windermere begins the play announcing that she will make no compromises, and ends it understanding why people must."
    ],
    discussion: ["Who is the 'good woman' of the subtitle?", "Why does Mrs Erlynne choose never to tell her daughter the truth?", "Which epigrams are just jokes, and which carry the play's argument?"],
    project: "Rewrite the fan scene in Act 3 as a modern scene involving a phone left in the wrong flat. Then write a paragraph on what the change of object reveals about how scandal works now and then.",
    pairs_with: "The Importance of Being Earnest and Ibsen's A Doll's House"
  },
  "Salomé": {
    author: "Oscar Wilde", year: 1893, era: "modern",
    kind: "play",
    setting: "A terrace of Herod's palace in Judaea, under a moon, around AD 30",
    summary: "The princess Salomé is fascinated by the imprisoned prophet Jokanaan (John the Baptist), whose voice rises from a cistern denouncing her mother Herodias. He rejects her. Her stepfather Herod, who lusts after her, begs her to dance and swears to give her anything she wants. She performs the dance of the seven veils and demands Jokanaan's head on a silver charger. When it is brought, she kisses its lips, and the horrified Herod orders his soldiers to kill her.",
    context: "Wilde wrote it in French in Paris in late 1891, drawing on the Gospel accounts and on French versions of the story by Flaubert and Mallarmé and the paintings of Gustave Moreau. In June 1892 Sarah Bernhardt was rehearsing it in London when the Lord Chamberlain's office banned it under a rule forbidding biblical characters on stage. It was published in French in 1893 and in English in 1894, in a translation credited to Lord Alfred Douglas and heavily revised by Wilde, with Aubrey Beardsley's notorious illustrations. It was first performed in Paris in February 1896, while Wilde was in Reading Gaol, and Richard Strauss's opera based on it (1905) made it world-famous.",
    themes: ["desire and the gaze", "beauty and death", "religion and sensuality", "power and obsession", "symbolism"],
    author_bio: "Oscar Wilde (1854-1900) spoke fluent French and moved in Paris literary circles. Salomé shows the Symbolist side of a writer best known for comedy.",
    facts: [
      "The play is full of repeated images of the moon, which each character sees differently.",
      "Beardsley's drawings, some of which caricature Wilde, were partly censored by the publisher before printing.",
      "Public performances were not licensed in Britain until 1931 (the first was at the Savoy Theatre that October), though private club performances took place earlier.",
      "The phrase 'the dance of the seven veils' is Wilde's invention; the Gospels say only that Herodias's daughter danced."
    ],
    discussion: ["Why might Wilde have written this play in French?", "How do the different characters' views of the moon reflect their desires?", "Is Salomé a villain, a victim, or something else?"],
    project: "Compare three Salomés: the Gospel account (Mark 6), Wilde's play, and either a Beardsley illustration or a clip from Strauss's opera. Make a chart of what each adds to the story and write a page on how the princess changed from a minor figure into an icon.",
    pairs_with: "The Gospel of Mark and Flaubert's 'Hérodias'"
  },
  "An Ideal Husband": {
    author: "Oscar Wilde", year: 1895, era: "modern",
    kind: "play",
    setting: "Grosvenor Square and Curzon Street, London, 1890s",
    summary: "Sir Robert Chiltern is a rising government minister, admired for his integrity and adored by his wife Gertrude, who believes him perfect. But his fortune began with a crime: as a young secretary he sold a Cabinet secret about the Suez Canal shares to a financier. The glamorous adventuress Mrs Cheveley has the incriminating letter and blackmails him to support a fraudulent Argentine canal scheme in Parliament. His friend Lord Goring, an apparently idle dandy, outwits her, and Lady Chiltern must learn to love a husband who is not ideal.",
    context: "It opened at the Haymarket Theatre on 3 January 1895, and the Prince of Wales attended the first night. When Wilde was arrested in April his name was removed from the playbills of this and The Importance of Being Earnest, and both soon closed. The play reflects real Victorian financial and political scandals, and its theme of a hidden past that could destroy a public man has been read as Wilde's own anxiety.",
    themes: ["public virtue and private sin", "blackmail and secrets", "forgiveness in marriage", "money and politics", "the dandy as moral hero"],
    author_bio: "Oscar Wilde (1854-1900) wrote this play in 1893-94, when he was the most successful dramatist in London and living a dangerous double life.",
    facts: [
      "Lord Goring is often taken as Wilde's idealised self-portrait: idle in manner, wise in substance.",
      "Wilde added long, novelistic stage directions when the play was published in 1899.",
      "The plot turns on a stolen diamond brooch that doubles as a bracelet.",
      "It has been adapted for film several times, including a 1999 version with Rupert Everett as Goring."
    ],
    discussion: ["Should one crime committed young define a whole public career?", "Is Lord Goring's idleness a pose?", "What does the play suggest about demanding perfection from those we love?"],
    project: "Research a modern political scandal involving a hidden past. Write a short scene in Wilde's style in which a Lord Goring figure advises the politician, using at least three epigrams of your own.",
    pairs_with: "Trollope's The Way We Live Now and modern political dramas"
  },
  "The Ballad of Reading Gaol": {
    author: "Oscar Wilde", year: 1898, era: "modern",
    kind: "poetry",
    setting: "Reading Gaol, July 1896",
    summary: "In 109 six-line stanzas, a prisoner describes the weeks before and after the hanging of a fellow inmate, a young guardsman who killed the woman he loved. The other prisoners watch him in the exercise yard, feel the horror of the approaching execution, hear the morning of the hanging, and see the quicklime grave. The poem widens into a condemnation of the prison system, with its silence, cruelty and degradation, and into a meditation on guilt: 'each man kills the thing he loves'.",
    context: "The condemned man was Charles Thomas Wooldridge, a trooper of the Royal Horse Guards, hanged at Reading on 7 July 1896 for murdering his wife. Wilde wrote the poem in France after his release, and Leonard Smithers published it in February 1898 under Wilde's prison number, C.3.3.; his name appeared on it only in a later edition. It sold quickly through several printings. It was his last work.",
    themes: ["capital punishment", "guilt shared by all", "cruelty of the prison system", "compassion", "Christian redemption"],
    author_bio: "Oscar Wilde (1854-1900) was released from Reading Gaol in May 1897, ruined and in exile. This poem was the only substantial work he completed afterwards.",
    facts: [
      "The poem is dedicated to Wooldridge's memory with his initials, 'C.T.W.'",
      "Its ballad form echoes Coleridge's The Rime of the Ancient Mariner.",
      "Richard Haldane, who had helped him get books in prison, received a copy that arrived anonymously and took it as Wilde's thanks.",
      "Lines from it are carved on Wilde's tomb in Paris."
    ],
    discussion: ["What does Wilde mean by 'each man kills the thing he loves'?", "Why might he have published under his prison number rather than his name?", "Is this a poem about one man or about everyone in the prison?"],
    project: "Research the Prison Act 1898 and the Gladstone Committee report of 1895. Make a two-column chart of prison conditions the poem describes and what the reforms changed, then write a paragraph on whether literature can change law.",
    pairs_with: "Coleridge's The Rime of the Ancient Mariner and Dostoevsky's prison memoir"
  },
  "De Profundis": {
    author: "Oscar Wilde", year: 1905, era: "modern",
    kind: "memoir",
    setting: "A cell in Reading Gaol, written January to March 1897",
    summary: "A letter of some 50,000 words to Lord Alfred Douglas. The first part is a furious, detailed accounting of their relationship: Douglas's tantrums and extravagance, the money Wilde spent, the way Douglas's feud with his father drew Wilde into the disastrous lawsuit. Then the letter turns. Wilde examines his own weakness and pride, describes his humiliation and grief in prison, and arrives at a new understanding of sorrow as the deepest teacher. The famous central section presents Christ as the supreme artist and individualist. He ends by hoping to meet Douglas again in a spirit of truth.",
    context: "Prison rules allowed Wilde a single sheet of paper at a time, which was taken away at night; the manuscript was handed to him only on his release, and he gave it to his friend Robert Ross. Ross published a heavily shortened version in 1905 under the title De Profundis ('out of the depths', from Psalm 130), cutting all mention of Douglas. Fuller versions followed, but the first accurate complete text appeared only in 1962. Douglas always claimed he never received it.",
    themes: ["suffering and self-knowledge", "love and betrayal", "humility", "Christ as artist", "art and life"],
    author_bio: "Oscar Wilde (1854-1900) wrote this in the second year of his two-year sentence of hard labour, after his mother's death and the loss of his children.",
    facts: [
      "Ross gave the manuscript to the British Museum in 1909, sealed for fifty years.",
      "Wilde writes that he was made to stand jeered at in convict clothes on the platform at Clapham Junction for half an hour.",
      "The letter's most famous phrase about his former life is that he was a man who stood in symbolic relations to the art and culture of his age.",
      "Douglas, who later turned against Wilde's memory, sued Arthur Ransome for libel in 1913 partly over the unpublished letter; parts were read in court and Douglas lost."
    ],
    discussion: ["Is the letter fair to Douglas, or to Wilde himself?", "How does the Christ section connect with Wilde's earlier ideas about art and individualism?", "What does Wilde mean by saying that where there is sorrow there is holy ground?"],
    project: "Read the opening pages and the Christ section, then write a letter (which you need not send) to someone who hurt you, following Wilde's two-part movement: first the honest accounting, then what you yourself learned. Afterwards write a paragraph on whether the form helped.",
    pairs_with: "Augustine's Confessions and Dostoevsky's prison experience"
  }
});
