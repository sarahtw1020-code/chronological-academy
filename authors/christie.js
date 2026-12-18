// Author Study: Agatha Christie
// Plain data file: addPeople(), addAuthors() and addCompanions().
// Christie's works are in copyright: no long quotations. No spoilers: no murderer is named anywhere in this file.

addPeople([
  { id: "agatha-christie", name: "Agatha Christie", born: 1890, died: 1976, approx: false, region: "England",
    era: "modern", role: "Detective novelist and playwright, the best-selling novelist of all time", tags: ["writer","women"],
    bio: "Agatha Christie grew up in Torquay, Devon, was educated mostly at home, and learned about poisons as a hospital dispenser during the First World War. Her first novel, The Mysterious Affair at Styles (1920), introduced the Belgian detective Hercule Poirot; Miss Marple followed in 1927 (in a short story) and 1930 (in a novel). Over the next half-century she wrote 66 detective novels, many short stories, six romantic novels as Mary Westmacott and a string of plays, including The Mousetrap, which opened in London in 1952 and is still running. Her mysteries turned the puzzle into an art of fair play and misdirection. She also spent many seasons on archaeological digs in Syria and Iraq with her second husband, Max Mallowan. Guinness World Records lists her as the best-selling fiction writer in history.",
    facts: ["In December 1926 she vanished for eleven days and was found at a hotel in Harrogate, registered under the surname of her husband's lover.",
      "She qualified in 1917 as an assistant of the Society of Apothecaries, which is why her poisons are so accurate.",
      "The Mousetrap has run in London's West End since 25 November 1952, apart from a pause during the COVID-19 pandemic.",
      "She was made a Dame Commander of the Order of the British Empire in 1971."],
    project: "Read The Murder of Roger Ackroyd without looking anything up. Before the last chapters, write down who you suspect and why, then list every clue Christie gave you fairly.",
    read: "Agatha Christie: An Elusive Woman by Lucy Worsley (2022)" }
]);

addAuthors([{
  id: "christie",
  person: "agatha-christie",
  name: "Agatha Christie",
  era: "modern",
  tagline: "A dispenser from Torquay who turned murder into the world's favourite puzzle.",
  why: "Agatha Christie is the most widely read novelist who has ever lived: Guinness World Records puts her sales at around two billion copies, in some 44 languages. She is so familiar that it is easy to forget how clever she is. Her books are games played with the reader. Every clue you need is on the page, usually in plain sight, and she wins by steering your attention somewhere else: to the obvious suspect, to the wrong sentence, to the assumption you did not know you were making. Reading her closely is a training in noticing, and in seeing how easily we are fooled.\n\nShe also changed the form. The Murder of Roger Ackroyd (1926) caused a famous row about whether its solution broke the rules of fair play; And Then There Were None (1939) built a whole novel on a nursery rhyme and a closed island; The Mousetrap (1952) is the longest-running play in the history of the London stage. Behind the puzzles is a sharp observer of English life between the wars, of money, class, marriage and the small resentments that grow into motives. Her own life had its mystery too: the eleven-day disappearance of 1926 has never been fully explained.\n\nWhat is hard: the characters are often types, the prose is plain, and some books contain the casual snobbery, xenophobia and antisemitism common in British writing of her time, which modern readers should notice rather than skip. The reward is pure pleasure and a lesson in craft. A note for this study: nothing here reveals who did it. Christie's books depend on surprise, so read them before you read about them.",
  start_here: "Begin with The Murder of Roger Ackroyd, her most famous puzzle, ideally knowing nothing about it; then And Then There Were None, the best-selling of all her books. Read The Mysterious Affair at Styles next to see how she started (with Poirot and Hastings modelled openly on Holmes and Watson), then Murder on the Orient Express and Death on the Nile, the two great travel mysteries. Read The Mousetrap as a script or, better, see it in London. Finish with An Autobiography, which is warm, funny and revealing about her childhood, her nursing and dispensing in the First World War, and her life on archaeological digs, though it is silent about 1926.",
  study_plan: [
    { week: 1, read: "The Mysterious Affair at Styles and two Sherlock Holmes stories ('The Red-Headed League' and 'The Five Orange Pips', her favourites)", do: "Make a two-column chart comparing Holmes and Watson with Poirot and Hastings: habits, methods, who tells the story. What did Christie borrow and what did she change?" },
    { week: 2, read: "The Murder of Roger Ackroyd", do: "Keep a suspect log as you read: after each chapter, rank the suspects and note the clue that moved them. When you finish, go back and find every clue you missed (after you finish only)." },
    { week: 3, read: "Murder on the Orient Express and a short history of the Lindbergh kidnapping of 1932", do: "Draw the Calais coach as a floor plan with every passenger's compartment. Then write a paragraph on how a real crime shaped the backstory." },
    { week: 4, read: "Death on the Nile and the chapters on Egypt and the Middle East in An Autobiography", do: "Map the steamer's route from Aswan to Wadi Halfa and mark where each event happens. Compare the novel with Christie's own memories of travelling on the Nile." },
    { week: 5, read: "And Then There Were None and the facts about its original British title", do: "Write one page on why the title and rhyme were changed, then make a timeline of the ten guests' deaths against the verses of the rhyme, without naming a culprit." },
    { week: 6, read: "The Mousetrap (script) and the rest of An Autobiography; then Lucy Worsley's chapter on 1926", do: "Write a factual one-page report on the 1926 disappearance: what is known, what is guessed, and what Christie herself said, keeping the three strictly apart." }
  ],
  works: [
    { title: "The Mysterious Affair at Styles", year: 1920, note: "Her first novel, written during the First World War, which introduces Hercule Poirot and a poisoning in an Essex country house." },
    { title: "The Murder of Roger Ackroyd", year: 1926, note: "A village murder whose solution made Christie famous and is still argued about as a test of fair play." },
    { title: "Murder on the Orient Express", year: 1934, note: "Poirot investigates a killing on a luxury train stopped by snow in the Balkans." },
    { title: "Death on the Nile", year: 1937, note: "A rich young bride is followed by her husband's jilted lover on a steamer cruise up the Nile." },
    { title: "And Then There Were None", year: 1939, note: "Ten strangers lured to an island off the Devon coast die one by one, following a nursery rhyme." },
    { title: "The Mousetrap", year: 1952, note: "A snowbound guesthouse, a murder and a policeman on skis: the longest-running play in London's history." },
    { title: "An Autobiography", year: 1977, note: "Her memoir, written between 1950 and 1965 and published after her death." }
  ],
  bookshelf: {
    intro: "Our main witness is Christie herself. An Autobiography (written 1950-65, published 1977) is full of the books of her childhood, because she was largely taught at home and read everything in the house. She taught herself to read before she was five, devoured the children's books of Mrs Molesworth and E. Nesbit, met Sherlock Holmes through her older sister Madge, and decided to write a detective story after the two sisters argued over Gaston Leroux's The Mystery of the Yellow Room. Her notebooks, studied by John Curran, show her reading habits as a working writer, and in 1945 she wrote an essay surveying the English detective writers she admired. Her library survives at Greenway, her Devon holiday home: about 5,000 books, now cared for by the National Trust.\n\nHer titles are a second source. Christie constantly borrowed titles from nursery rhymes, Shakespeare, Tennyson, the Bible and the Rubaiyat, which shows the poetry she knew by heart. Her reading tells a clear story: a Victorian childhood of fairy tales and adventure, the first wave of detective fiction (Green, Doyle, Leroux), Dickens, her best-loved Victorian novelist, and in later life a taste for writers very unlike herself, such as Elizabeth Bowen and Graham Greene.",
    source: "Agatha Christie, An Autobiography (1977); John Curran, Agatha Christie's Secret Notebooks (2009); the National Trust's guide to the library at Greenway.",
    items: [
      { title: "Four Winds Farm", author: "Mrs Molesworth", year: 1887, why: "The Victorian children's author she loved most as a small girl; she remembered this as her favourite book as a child, and Tuppence names it among her childhood books in Postern of Fate (1973). These were the stories of the nursery at Ashfield, her Torquay home.", evidence: "An Autobiography, as summarised in the Christie estate's article 'A Love of Reading' (2024); Postern of Fate." },
      { title: "The Story of the Treasure Seekers", author: "E. Nesbit", year: 1899, why: "Nesbit's funny, unsentimental stories of resourceful children were among her childhood favourites. Nesbit's young sleuths and schemers are an early taste of the cheerful amateur detectives she later wrote, like Tommy and Tuppence.", evidence: "An Autobiography (Nesbit's books are named among her childhood reading)." },
      { title: "The Leavenworth Case", author: "Anna Katharine Green", year: 1878, why: "An American detective novel, one of the first written by a woman, with a rich man murdered in his library and a patient police detective. It was among the first detective stories she knew, from about the age of eight, and she names it in An Autobiography as an early influence.", evidence: "An Autobiography, where she recalls Madge telling her the story when she was a small child (accounts differ on whether it was told or read to her)." },
      { title: "The Adventures of Sherlock Holmes", author: "Arthur Conan Doyle", year: 1892, why: "Madge, eleven years older, introduced her to Holmes, beginning with 'The Blue Carbuncle'. Her favourites were 'The Red-Headed League' and 'The Five Orange Pips'. Poirot and the faithful, slightly slow narrator Hastings are her answer to Holmes and Watson, and she admitted her early books were written in the Holmes tradition.", evidence: "An Autobiography; Christie's own remarks on her early novels." },
      { title: "The Mystery of the Yellow Room", author: "Gaston Leroux", year: 1908, why: "A French 'locked room' mystery that both sisters loved. Discussing it, Agatha said she would like to try writing a detective story, and Madge bet she could not. That bet, years later, produced The Mysterious Affair at Styles. Poirot also browses Leroux's book in The Clocks (1963).", evidence: "An Autobiography (the bet with Madge); The Clocks (1963)." },
      { title: "Bleak House", author: "Charles Dickens", year: 1853, why: "Her favourite Dickens novel. Its fog-bound mystery, its detective Inspector Bucket and its enormous cast are a model for the crowded, secretive households of her own books. In 1962 she wrote a draft screenplay of Bleak House for MGM; the film was never made.", evidence: "An Autobiography (Bleak House as her favourite Dickens; Nicholas Nickleby was the first she read); her 1962 screenplay draft, studied in the Historical Journal of Film, Radio and Television (2023)." },
      { title: "The Innocence of Father Brown", author: "G. K. Chesterton", year: 1911, why: "Chesterton's little priest detective solves crimes by understanding sin. In Partners in Crime (1929) Tommy and Tuppence imitate a different fictional detective in each case, and 'The Man in the Mist' is a Father Brown pastiche, proof of how well she knew the detective fiction of her day.", evidence: "Partners in Crime (1929), whose chapters parody Holmes, Father Brown, Dr Thorndyke, Inspector French and others." },
      { title: "The Extra Pharmacopoeia", author: "William Martindale and W. Wynn Westcott", year: 1883, why: "The standard pharmacists' reference on drugs and poisons. Kathryn Harkup reports that Christie owned a well-used copy. She trained as a dispenser in Torquay in the First World War, passed the Society of Apothecaries' exam in 1917, and worked in a hospital dispensary again in London in the Second World War. Her poisons (strychnine, arsenic, thallium, cyanide and more) are famously accurate.", evidence: "Kathryn Harkup, A is for Arsenic (2015), on Christie's well-thumbed copy; her dispensary training is documented in An Autobiography and the Society of Apothecaries' records." },
      { title: "Hamlet", author: "William Shakespeare", year: 1600, why: "Hamlet's 'Mousetrap', the play he stages to catch a murderer, gave her longest-running play its title, suggested by her son-in-law Anthony Hicks. Shakespeare gave her many titles: Sad Cypress (Twelfth Night), Taken at the Flood (Julius Caesar) and By the Pricking of My Thumbs (Macbeth).", evidence: "Her titles; the naming of The Mousetrap (1952) is recorded by her biographers." },
      { title: "The Lady of Shalott", author: "Alfred, Lord Tennyson", year: 1842, why: "Tennyson's poem of a cursed woman watching the world in a mirror supplies the title and a key image of The Mirror Crack'd from Side to Side (1962), one of the best Miss Marple novels.", evidence: "The title and epigraph of The Mirror Crack'd from Side to Side." },
      { title: "The Rubaiyat of Omar Khayyam", author: "Omar Khayyam (attributed); trans. Edward FitzGerald", year: 1859, why: "FitzGerald's famous quatrain about the moving finger that writes and moves on gave her the title of The Moving Finger (1942), a Marple novel about poison-pen letters.", evidence: "The title of The Moving Finger." },
      { title: "Nursery rhymes (Mother Goose)", author: "Traditional", year: 1700, why: "The rhymes of her Victorian nursery became her most recognisable device: One, Two, Buckle My Shoe (1940), Five Little Pigs (1942), Crooked House (1949), A Pocket Full of Rye (1953) and Hickory Dickory Dock (1955), as well as And Then There Were None and The Mousetrap, whose radio original was called Three Blind Mice. The rhyme's innocence makes the murder more chilling.", evidence: "Her titles and plots." },
      { title: "The Heat of the Day", author: "Elizabeth Bowen", year: 1949, why: "In later life her favourite contemporary writers were literary novelists very unlike her: Elizabeth Bowen, Graham Greene and Muriel Spark. An undated letter signed 'Agatha Mallowan' thanks Bowen for a signed copy of a novel, which scholars think was probably this wartime spy story.", evidence: "Her undated letter to Bowen (Harry Ransom Center, University of Texas; discussed by Vike Martina Plock, Modernism/Modernity, 2012); An Autobiography, where she says she could never write like such authors." }
    ]
  },
  life: [
    { y: 1890, text: "Born Agatha Mary Clarissa Miller on 15 September at Ashfield, a villa in Torquay, Devon, the youngest child of Frederick Miller, a well-off American, and Clara Boehmer." },
    { y: 1901, text: "Her father dies after years of money troubles; she and her mother draw very close. She is educated mostly at home, with a spell at finishing schools in Paris later." },
    { y: 1910, text: "Around this time (accounts vary between the winter of 1907-08 and that of 1910-11) she spends three months of the Cairo social season with her mother, her first taste of Egypt, and begins writing stories and poems." },
    { y: 1914, text: "Marries Archibald (Archie) Christie, a Royal Flying Corps officer, on Christmas Eve, while working as a Voluntary Aid Detachment nurse at the Torquay Town Hall hospital." },
    { y: 1917, text: "Having moved to the hospital dispensary, she passes the Society of Apothecaries' assistant examination. She has already drafted her first detective novel, partly at the Moorland Hotel on Dartmoor." },
    { y: 1919, text: "Her only child, Rosalind, is born." },
    { y: 1920, text: "After several rejections, The Bodley Head publishes The Mysterious Affair at Styles (in New York in 1920, London in 1921)." },
    { y: 1926, text: "The Murder of Roger Ackroyd makes her famous. Her mother dies; Archie asks for a divorce; on 3 December she disappears for eleven days and is found in Harrogate." },
    { y: 1928, text: "Divorced; travels alone on the Orient Express to Baghdad and visits Leonard Woolley's excavation at Ur." },
    { y: 1930, text: "Marries the archaeologist Max Mallowan, 14 years younger, whom she met at Ur; Miss Marple's first novel, The Murder at the Vicarage, appears, and so does Giant's Bread, her first Mary Westmacott novel." },
    { y: 1934, text: "Murder on the Orient Express is published; through the 1930s she spends digging seasons with Max in Syria (Chagar Bazar, Tell Brak), later described in Come, Tell Me How You Live (1946)." },
    { y: 1938, text: "Buys Greenway, a Georgian house above the River Dart in Devon, as a holiday home." },
    { y: 1939, text: "And Then There Were None is published in Britain in November, under its original offensive title." },
    { y: 1952, text: "The Mousetrap opens on 25 November at the Ambassadors Theatre, London; it moves next door to St Martin's Theatre in 1974." },
    { y: 1957, text: "Becomes president of the Detection Club after Dorothy L. Sayers dies, holding the post until her death; meanwhile she helps Max excavate Nimrud in Iraq (1949-57)." },
    { y: 1971, text: "Made a Dame Commander of the Order of the British Empire, after a CBE in 1956." },
    { y: 1975, text: "Curtain, written in the 1940s and kept back, ends Poirot's career; The New York Times gives Poirot a front-page obituary." },
    { y: 1976, text: "Dies on 12 January at Winterbrook House, Wallingford, aged 85; buried at St Mary's Church, Cholsey. Sleeping Murder, Miss Marple's last case, appears later that year." }
  ],
  nitty_gritty: [
    "Poirot was a refugee: when she created him in 1916 there were Belgian refugees from the German invasion living around Torquay, and she made her detective a retired Belgian policeman.",
    "In the Torquay dispensary a pharmacist she called Mr P. reportedly carried a lump of curare in his pocket because, he told her, it made him feel powerful. She remembered him for decades and used the idea in The Pale Horse (1961).",
    "Doctors have praised the accuracy of her thallium poisoning in The Pale Horse; there are documented cases, in 1977 and later, in which readers of the book recognised the symptoms of real thallium poisoning.",
    "During the 1926 search, Arthur Conan Doyle took one of her gloves to a medium, and Dorothy L. Sayers visited the spot where her car was found at Newlands Corner, Surrey. More than a thousand police and thousands of volunteers took part.",
    "She wrote six novels as Mary Westmacott, beginning with Giant's Bread (1930); her authorship was kept secret until The Sunday Times revealed it in 1949. Absent in the Spring (1944), written in three days, was the one she was proudest of.",
    "On digs she photographed and catalogued finds, and at Nimrud she is reported to have cleaned ancient ivories with her own face cream.",
    "She plotted in cheap school exercise books; John Curran's study of more than 70 surviving notebooks shows her working out several possible murderers for the same book before choosing.",
    "She gave the rights to The Mousetrap to her grandson Mathew Prichard as a present for his ninth birthday in 1952. Under her contract, no film may be made until the West End run has ended.",
    "At the end of every performance of The Mousetrap the audience is asked to keep the ending a secret, a tradition still kept in 2026, the play's 75th year in London.",
    "In 2023 her publisher revised some passages in new editions to remove racial insults and offensive descriptions, as had already happened to several titles over the decades; her original texts remain in libraries and older copies."
  ],
  myths: [
    { myth: "The 1926 disappearance was a publicity stunt, or a plot to frame her husband for murder.", truth: "No one knows. What is documented: after a quarrel with Archie, who wanted to marry Nancy Neele, she left home on the night of 3 December; her car was found abandoned next morning; she was found at the Swan Hydropathic Hotel in Harrogate on 14 December, registered as Mrs Teresa Neele from Cape Town. Her family said she had lost her memory, doctors agreed, and in a 1928 newspaper interview she described a breakdown. Her biographers disagree: some see a planned escape, many (including Lucy Worsley) a genuine mental crisis. Her autobiography does not mention it." },
    { myth: "Christie hated Hercule Poirot.", truth: "She grew tired of him and complained in interviews that he could be insufferable, but she kept writing him for over fifty years because readers loved him, and she was fond of him too. She wrote his last case, Curtain, in the 1940s and locked it away for decades." },
    { myth: "Christie was a trained nurse who knew poisons from nursing.", truth: "She did nurse as a wartime volunteer, but her knowledge of poisons came from working in the hospital dispensary, where she qualified as an apothecaries' assistant in 1917, and from a second spell dispensing at University College Hospital in London during the Second World War." },
    { myth: "Miss Marple was a portrait of her grandmother.", truth: "Christie said Miss Marple had something of her step-grandmother and her elderly friends in her, but she was not a portrait of anyone. An earlier spinster sleuth in Christie, Caroline Sheppard in Roger Ackroyd, was a kind of rehearsal." }
  ],
  projects: [
    { title: "The fair-play audit", how: "Pick one novel you have finished. Make a list of every clue the solution depends on and the chapter where Christie planted it. Then mark how she disguised each one: buried in a list, hidden in a joke, given to an unreliable witness, or simply mentioned once and never again." },
    { title: "Christie's poison cabinet", how: "Using Kathryn Harkup's A is for Arsenic, choose five poisons from her books. For each, make a card with its source, symptoms, how it was detected in her day, and which novel uses it. Do not include the culprit's name, so your cards stay spoiler-free for other readers." },
    { title: "Write a closed-circle mystery", how: "Write a short story with five suspects in one locked setting (a train, an island, a snowed-in house). Plant three real clues and two red herrings, then give it to a friend and see if they can solve it." },
    { title: "Eleven days in December", how: "Make a day-by-day timeline of 3 to 14 December 1926 using Lucy Worsley's biography and the National Archives' police report. Use three colours: what is documented, what the newspapers claimed, and what is later speculation." },
    { title: "The archaeologist's wife", how: "Read Come, Tell Me How You Live and the archaeology chapters of An Autobiography, then look up the Nimrud ivories at the British Museum. Write a short illustrated diary of one day on a 1930s dig from Christie's point of view." },
    { title: "Titles from poetry", how: "Find the source of ten Christie titles (nursery rhymes, Shakespeare, Tennyson, Blake, the Bible, the Rubaiyat). Copy out the original lines and write a sentence on why each fits its book." }
  ],
  places: [
    { name: "Greenway", where: "Galmpton, near Brixham, Devon, England", why: "Her holiday home above the River Dart from 1938, given to the National Trust by her family and opened to the public in 2009. The library holds about 5,000 books, and the boathouse appears in Dead Man's Folly. Usually open daily in season; check before visiting." },
    { name: "Torquay Museum and the Agatha Christie Mile", where: "Torquay, Devon, England", why: "The museum's Agatha Christie Gallery, which it calls the only permanent Christie exhibition in the UK, has more than 700 items, including costumes worn by David Suchet and Joan Hickson; the Agatha Christie Mile is a walking trail of plaques along the seafront, past places from her youth, including the Pavilion and the Grand Hotel where she spent her first honeymoon night. Ashfield, her childhood home, was demolished in the 1960s." },
    { name: "Burgh Island Hotel", where: "Bigbury-on-Sea, Devon, England", why: "A tidal island with a 1929 Art Deco hotel where she stayed; it inspired the island settings of And Then There Were None and Evil Under the Sun. Still a working hotel." },
    { name: "The Old Swan Hotel", where: "Harrogate, North Yorkshire, England", why: "Formerly the Swan Hydropathic Hotel, where she was found in December 1926. It now hosts the annual Theakston Old Peculier Crime Writing Festival." },
    { name: "St Martin's Theatre", where: "West Street, London, England", why: "Home of The Mousetrap since 1974; the play is still running here in 2026, its 75th year in London." },
    { name: "Wallingford and Cholsey", where: "Oxfordshire, England", why: "Winterbrook House in Wallingford was her home from 1934 until her death (it is private; a blue plaque marks it). Wallingford Museum has a permanent display about her life at Winterbrook, and her grave is in the churchyard of St Mary's, Cholsey, a couple of miles away. In 2026, the 50th anniversary of her death, the museum is staging a special exhibition, and a bronze statue of her (2023) stands on the Kinecroft opposite the museum." }
  ],
  connections: [
    { author: "dickens", text: "Bleak House was her favourite Dickens novel, and in 1962 she drafted a screenplay of it for MGM. Inspector Bucket is one of the first detectives in English fiction." },
    { author: "shakespeare", text: "The Mousetrap is named after Hamlet's play-within-a-play, and Shakespeare supplied several of her titles, from Sad Cypress to By the Pricking of My Thumbs." },
    { author: "woolf", text: "Near contemporaries (Woolf was born in 1882, Christie in 1890) who both published their breakthrough books in the mid-1920s: Mrs Dalloway in 1925, Roger Ackroyd in 1926. One remade the literary novel, the other the popular one; both are fascinated by what goes on behind the polite surface of English life." },
    { author: "edgar-allan-poe", text: "Poe invented the detective story with 'The Murders in the Rue Morgue' (1841). His eccentric genius Dupin and admiring narrator are the ancestors of Holmes and Watson, and so of Poirot and Hastings." }
  ],
  read_about: [
    "Agatha Christie: An Elusive Woman by Lucy Worsley (2022): a lively modern biography, strong on 1926 and on how she hid her ambition behind a 'housewife' image.",
    "Agatha Christie: An English Mystery by Laura Thompson (2007): a sympathetic, perceptive life, written with the family's cooperation.",
    "Agatha Christie's Secret Notebooks by John Curran (2009): how she planned her books, from her own notebooks (with spoiler warnings).",
    "A is for Arsenic: The Poisons of Agatha Christie by Kathryn Harkup (2015): a chemist explains fourteen of the poisons in her novels."
  ],
  watch: [
    "Agatha Christie's Poirot (1989-2013): ITV series in which David Suchet played Poirot in every novel and short story about him.",
    "Murder on the Orient Express (1974): Sidney Lumet's film with Albert Finney; Ingrid Bergman won an Oscar. Christie attended the premiere.",
    "And Then There Were None (2015): a dark BBC three-part adaptation written by Sarah Phelps.",
    "Agatha Christie: Lucy Worsley on the Mystery Queen (2022): a three-part BBC documentary."
  ]
}]);

// Companions for Christie's works (all new to the curriculum). NO SPOILERS: no murderer or solution is revealed.
addCompanions({
  "The Mysterious Affair at Styles": {
    author: "Agatha Christie", year: 1920, era: "modern",
    kind: "novel",
    setting: "Styles Court, a country house in Essex, England, in the summer of 1917",
    summary: "No spoilers. Captain Arthur Hastings, invalided home from the Western Front, is invited to Styles Court by an old friend. The house is ruled by the wealthy, elderly Emily Inglethorp, who has just married a much younger man the family dislikes. When she dies one night in convulsions of strychnine poisoning, Hastings calls on a Belgian refugee living in the village, a retired detective he once knew: Hercule Poirot. Poirot sorts through locked doors, a burnt will, a coffee cup, a spilled candle and a household full of people with motives.",
    context: "Christie wrote it in 1916 while working in the Torquay hospital dispensary, finishing it during a fortnight's stay at the Moorland Hotel on Dartmoor. It was the answer to her sister Madge's bet that she could not write a detective story. Several publishers rejected it before John Lane at The Bodley Head accepted it, asking her to rewrite the final chapter, in which Poirot originally explained the case in a courtroom. It first appeared as a serial in The Times Weekly Edition and then as a book (New York, October 1920; London, January 1921).",
    themes: ["poison and the dispensary", "the country house in wartime", "money, wills and inheritance", "the outsider as detective", "fair play with the reader"],
    author_bio: "Agatha Christie (1890-1976) was 26 when she wrote this, a newly married volunteer working in a hospital dispensary while her husband served in France. She went on to write 66 detective novels and became the best-selling novelist in history.",
    facts: [
      "The poisoning is so technically accurate that The Pharmaceutical Journal praised it in a review, a rare honour for a first novel.",
      "Poirot is introduced as one of the Belgian refugees who came to England after the German invasion of 1914.",
      "She was paid very little for it and had signed an option for her next five books with The Bodley Head, a contract she later resented.",
      "Hastings, the narrator, is a deliberate echo of Dr Watson."
    ],
    discussion: ["Before the solution: which character did you suspect, and what made you suspect them?", "How does the war, offstage, shape the household and the people in it?", "After you finish: was Christie fair with you? Point to the clue that should have given it away."],
    project: "Draw a floor plan of Mrs Inglethorp's bedroom and the rooms around it, marking every door and whether it was locked. Use it to test each suspect's movements on the night of the death.",
    pairs_with: "The Adventures of Sherlock Holmes and the First World War on the home front"
  },
  "The Murder of Roger Ackroyd": {
    author: "Agatha Christie", year: 1926, era: "modern",
    kind: "novel",
    setting: "King's Abbot, an English village, in the 1920s",
    summary: "No spoilers. In a quiet village a wealthy widow dies of an overdose, and the gossip says she poisoned her husband a year before. The next evening Roger Ackroyd, the local squire who hoped to marry her, is found stabbed in his study, shortly after receiving a letter that might have named her blackmailer. The story is told by the village doctor, James Sheppard, who lives with his inquisitive sister Caroline. The new neighbour who has retired to the village to grow vegetable marrows turns out to be Hercule Poirot, and he agrees to investigate.",
    context: "Published in June 1926, six months before Christie's disappearance, this was her first book with the publisher Collins and the one that made her name. Its ending caused an uproar: some critics accused her of cheating, while others, including Dorothy L. Sayers, defended it as perfectly fair. Christie said the idea had been suggested in part by her brother-in-law James Watts and, in a letter, by Lord Louis Mountbatten, though she worked it out her own way. In 2013 members of the Crime Writers' Association voted it the best crime novel ever written. Do not read about it before you read it.",
    themes: ["village life and gossip", "blackmail and secrets", "the detective as outsider", "retirement and boredom", "the rules of detective fiction"],
    author_bio: "Agatha Christie (1890-1976) wrote this in a year of crisis: her mother died, her husband asked for a divorce, and in December she vanished for eleven days.",
    facts: [
      "Caroline Sheppard, the narrator's curious sister, was later named by Christie as a forerunner of Miss Marple.",
      "The novel was serialised in the London Evening News in 1925 before book publication.",
      "It was adapted for the stage by Michael Morton as Alibi (1928), the first West End play made from her work, with Charles Laughton as Poirot.",
      "The French critic Pierre Bayard wrote a whole book, Who Killed Roger Ackroyd? (1998), arguing with its solution (read it only afterwards)."
    ],
    discussion: ["Before the end: list every person who was in or near the house that evening, and what each says they were doing.", "How does Christie use village gossip to spread information and misinformation?", "After you finish: was the ending a cheat or a masterstroke? Use specific chapters to argue your case."],
    project: "After finishing, go back through the book with a pencil and list every clue Christie planted, with its chapter. Write a paragraph on her technique (keep it to yourself so as not to spoil it for others).",
    pairs_with: "Golden Age detective fiction and the Detection Club's rules of fair play"
  },
  "Murder on the Orient Express": {
    author: "Agatha Christie", year: 1934, era: "modern",
    kind: "novel",
    setting: "The Simplon-Orient Express, stopped by snowdrifts in Yugoslavia, in winter in the early 1930s",
    summary: "No spoilers. Poirot boards the Orient Express in Istanbul, heading home, and finds the Calais coach unexpectedly full for the time of year. An unpleasant American millionaire, Mr Ratchett, asks Poirot to protect him from threats; Poirot refuses. That night the train is halted by a snowdrift, and in the morning Ratchett is found stabbed to death in his locked compartment. With no police for miles, Poirot interviews the passengers of many nationalities and classes, each with an alibi, and uncovers a link to a terrible crime in America years before.",
    context: "Christie first travelled on the Orient Express in 1928, on her way to Baghdad, and returned on it with Max Mallowan. In early 1929 the real Orient Express was stuck in snow near Çerkezköy in Turkey for several days, and in December 1931 Christie's own train was stranded by floods and a washed-out line. The backstory draws on the kidnapping and murder of the infant son of the aviator Charles Lindbergh in 1932, which horrified the world. She is said to have written part of the book at the Pera Palace Hotel in Istanbul, which still shows visitors her room.",
    themes: ["justice and the law", "an international cast on a closed stage", "luxury travel between the wars", "the shadow of a past crime", "the detective's method"],
    author_bio: "Agatha Christie (1890-1976) was by now remarried to the archaeologist Max Mallowan and spent part of each year on digs in the Middle East, travelling by train across Europe.",
    facts: [
      "The American title was Murder in the Calais Coach, to avoid confusion with Graham Greene's Stamboul Train (1932), published in the US as Orient Express.",
      "Sidney Lumet's 1974 film was one of the few adaptations of her work Christie approved of; Ingrid Bergman won an Oscar for it.",
      "The Simplon-Orient Express ran from Calais via Paris, Lausanne, Milan, Venice and Belgrade to Istanbul.",
      "The real Lindbergh case led the United States to make kidnapping across state lines a federal crime (the 'Lindbergh Law', 1932)."
    ],
    discussion: ["Before the solution: which alibis seem strongest, and which witnesses seem most reliable?", "How does Christie use nationality and class to make us judge the passengers quickly?", "After you finish: do you agree with how the case is resolved? Why or why not?"],
    project: "Draw the Calais coach with all compartments, the corridor and the connecting doors, and fill in each passenger's name and testimony. Then make a timeline of the night, minute by minute, from the evidence.",
    pairs_with: "The Lindbergh kidnapping and interwar travel"
  },
  "Death on the Nile": {
    author: "Agatha Christie", year: 1937, era: "modern",
    kind: "novel",
    setting: "Egypt: the Cataract Hotel at Aswan and the paddle-steamer Karnak on the Nile, 1930s",
    summary: "No spoilers. Linnet Ridgeway is young, beautiful and one of the richest women in England. She marries Simon Doyle, the fiancé of her best friend Jacqueline de Bellefort, and takes him to Egypt for their honeymoon. Jacqueline follows them everywhere, from Cairo to Aswan to the steamer heading up the Nile, determined to spoil their happiness. Poirot, on holiday, is among the passengers, along with a romantic novelist, a socialist, an American trustee, a nervous maid and others who all turn out to have reasons to dislike Linnet. Then a shot is fired.",
    context: "Christie knew Egypt from a winter season in Cairo as a young woman and from a Nile cruise in the early 1930s; she stayed at the Old Cataract Hotel in Aswan, which still celebrates the connection. The novel grew out of a short story, 'Death on the Nile' (1933), with a different plot, and she later reworked it as the play Murder on the Nile (1946). It is one of her longest and most emotional books: the first third has no murder at all, only a love triangle tightening.",
    themes: ["wealth and envy", "love and obsession", "tourism and empire in Egypt", "class and politics", "the confined space of a boat"],
    author_bio: "Agatha Christie (1890-1976) spent the 1930s between England and archaeological digs in Syria with her husband Max Mallowan, and loved to travel through the Middle East.",
    facts: [
      "Linnet Ridgeway's name echoes the linnet, a small songbird, and she is called the girl who has everything.",
      "The steamer's route from Shellal (near Aswan) to Wadi Halfa runs past the temples of Abu Simbel, which the passengers visit.",
      "Abu Simbel was later moved, block by block, in the 1960s to save it from the waters of the Aswan High Dam.",
      "There have been major film versions in 1978 (Peter Ustinov) and 2022 (Kenneth Branagh)."
    ],
    discussion: ["Before the murder: whose side are you on in the love triangle, and why?", "What does the novel show about British and American tourists in Egypt in the 1930s?", "After you finish: how does the long, murder-free opening shape the way you read everything that follows?"],
    project: "Make an illustrated map of the Nile from Aswan to Wadi Halfa, marking the temples the Karnak visits. Add one paragraph on how the Aswan High Dam later changed this landscape.",
    pairs_with: "Ancient Egypt's temples and the archaeology of the 1920s and 1930s"
  },
  "And Then There Were None": {
    author: "Agatha Christie", year: 1939, era: "modern",
    kind: "novel",
    setting: "Soldier Island, off the coast of Devon, England, in August, late 1930s",
    summary: "No spoilers. Eight people who have never met are invited, under different pretexts, to a modern house on a small island off Devon, where they are met by a butler and his wife. Their mysterious host, U. N. Owen, never appears. After dinner a gramophone record accuses each of the ten of having caused a death and escaped justice. Then they begin to die, one by one, in ways that follow a counting rhyme framed in every bedroom, while ten little china figures disappear from the dining table. The sea is too rough for any boat, and there is no one else on the island.",
    context: "Christie thought it the most difficult book she had ever written, and it is her best-selling: estimates of its sales commonly exceed 100 million copies. It was first published in Britain by Collins in November 1939 under a title using a racial slur, taken from a nineteenth-century minstrel song, and the same word was used for the island and the rhyme. The American edition of 1940 was published as And Then There Were None, with the island renamed; British editions finally adopted that title in 1985. Most modern editions use 'soldier boys' in the rhyme and call the setting Soldier Island. It is worth knowing this history, because it shows what British publishing thought acceptable in 1939. Burgh Island in Devon, where Christie stayed, is often named as the inspiration for the setting.",
    themes: ["guilt and justice beyond the law", "conscience and fear", "isolation and paranoia", "the nursery rhyme as a death sentence", "the closed circle"],
    author_bio: "Agatha Christie (1890-1976) wrote this on the eve of the Second World War; her own stage adaptation (1943) changed the ending for the theatre.",
    facts: [
      "There is no detective: neither Poirot nor Marple appears, and the police arrive only after everything is over.",
      "Christie adapted it for the stage in 1943 with a changed ending; the first film (1945) followed the play.",
      "Some later US editions were titled Ten Little Indians, itself now considered offensive.",
      "The BBC's 2015 adaptation went back to the novel's ending rather than the play's."
    ],
    discussion: ["Before you finish: which of the accusations on the gramophone record do you believe, and which guests seem genuinely guilty?", "What does the novel suggest about crimes that the law cannot punish?", "Why do you think the original British title stayed in use until 1985, and what does that tell us about the period?"],
    project: "Make a chart of the ten guests: name, profession, the death they are accused of, and how they respond to the accusation. Write a paragraph on how Christie makes so many unpleasant people interesting.",
    pairs_with: "Britain in 1939 and the history of racist language in popular culture"
  },
  "The Mousetrap": {
    author: "Agatha Christie", year: 1952, era: "modern",
    kind: "play",
    setting: "Monkswell Manor, a newly opened guesthouse in the English countryside, during a heavy snowstorm, early 1950s",
    summary: "No spoilers. Mollie and Giles Ralston have just opened their country house as a guesthouse when a blizzard cuts them off with their first five guests: a wild young architect, a complaining older woman, a mannish young woman, a retired major, and an unexpected foreigner whose car has overturned in a drift. On the radio comes news of a murder in London. Then a young police sergeant arrives on skis, warning that the killer may be heading their way, and the guests realise that one of them might be next, or might be the murderer.",
    context: "The play began as Three Blind Mice, a 30-minute radio play written in 1947 at the request of Queen Mary, who wanted a Christie piece for her 80th birthday; Christie then wrote it as a short story and finally as a full-length play. A new title was needed, and her son-in-law Anthony Hicks suggested The Mousetrap, from the play Hamlet stages to trap his uncle. It opened at the Ambassadors Theatre on 25 November 1952 with Richard Attenborough as the policeman, moved next door to St Martin's Theatre in 1974, paused in March 2020 during the COVID-19 pandemic and reopened on 17 May 2021. It is still running in 2026, its 75th year, and a 75th-anniversary tour of the UK and Ireland began in September 2026.",
    themes: ["secrets and the past", "strangers under one roof", "suspicion among strangers", "postwar Britain", "theatre as a game with the audience"],
    author_bio: "Agatha Christie (1890-1976) was also a successful playwright; at one point in 1954 she had three plays running in the West End at once, including Witness for the Prosecution.",
    facts: [
      "It is the longest-running play in the history of the West End, with more than 30,000 performances (its 30,790th fell on 25 November 2026).",
      "Christie reportedly did not expect a long run, and gave the rights to her grandson as a birthday present.",
      "At the curtain call the audience is asked to keep the ending secret.",
      "By contract, no film version can be made until the West End production closes."
    ],
    discussion: ["Before the end: what is each character hiding, and which secrets seem most suspicious?", "How does the snowstorm work as a stage device?", "Why do you think this particular play has lasted so long, when Christie herself thought it slight?"],
    project: "Design a set for Monkswell Manor's great hall on paper: doors, windows, the staircase, the radio. Mark the entrances and exits each character uses, and explain how the design keeps the audience guessing.",
    pairs_with: "Hamlet (its play-within-a-play) and postwar Britain"
  },
  "An Autobiography": {
    author: "Agatha Christie", year: 1977, era: "modern",
    kind: "memoir",
    setting: "Torquay, the First World War dispensary, London and Berkshire, and archaeological sites in Syria and Iraq, 1890s to 1960s",
    summary: "Christie's account of her life, loosely arranged and full of humour. She describes a happy Victorian childhood at Ashfield in Torquay, her nanny, her imaginary friends and her father's death; her shy debut and courtships; nursing and dispensing in the First World War; her marriage to Archie and the writing of her first book after Madge's bet; the breakdown of the marriage; her solo journey on the Orient Express; her second marriage to Max Mallowan and seasons on digs in Syria and Iraq; and her work as a novelist and playwright. It ends in 1965, when she was 75. She tells almost nothing about how she plotted, and passes over the 1926 disappearance in silence.",
    context: "She wrote it on and off between 1950 and 1965 and left it to be published after her death; it appeared in November 1977, edited lightly by her family and publisher. It is one of the main sources for her life and her reading, though, like all memoirs, it shapes the story. Some of its dates are unreliable, and biographers check it against letters and records. A companion book, Come, Tell Me How You Live (1946), describes the Syrian digs of the 1930s in a lighter vein.",
    themes: ["childhood and memory", "women's lives from Victorian to modern", "war work", "marriage, divorce and second chances", "travel and archaeology"],
    author_bio: "Agatha Christie (1890-1976) was a famously private person who gave few interviews; this book is the closest she came to explaining herself.",
    facts: [
      "It describes her childhood terror of an imaginary figure she called the Gun Man.",
      "She says she learned to read on her own by about the age of five, to her mother's dismay, since her mother thought children should not read before eight.",
      "She recounts surfing in Hawaii in 1922, during a round-the-world tour promoting the British Empire Exhibition with Archie; historians of surfing count them among the first Britons to surf standing up.",
      "It says nothing about the eleven days of 1926."
    ],
    discussion: ["What kind of childhood made Christie into a writer? Find three specific moments.", "Why might she have left the 1926 disappearance out entirely?", "How does she describe her two marriages, and what does she seem to want us to think?"],
    project: "Choose one chapter and fact-check five statements in it (dates, places, people) against a biography such as Worsley's. Make a table of which statements are confirmed, corrected or uncheckable.",
    pairs_with: "Women's lives in the early twentieth century and the archaeology of Mesopotamia"
  }
});
