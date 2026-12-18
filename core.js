// ============================================================
//  CHRONOLOGICAL INTERDISCIPLINARY ACADEMY — shared definitions
//  Each era course lives in its own file in /courses and calls
//  COURSES.push({...}). Load order in index.html sets the timeline.
// ============================================================

const COURSES = [];

// ── In-app study readings (personal-use edition) ─────────────
// Original rewritten readings for each article live in /readings,
// one file per era. To make a links-only edition (e.g. to sell or
// share), set SHOW_READINGS = false OR delete the /readings folder
// and its <script> tags in index.html. Articles then show as links.
const SHOW_READINGS = true;
const READINGS = {};               // READINGS[courseId][articleTitle] = { minutes, body, keyPoints, questions }
function addReadings(courseId, byTitle) { READINGS[courseId] = Object.assign(READINGS[courseId] || {}, byTitle); }

// ── Quiz question banks (/quizzes, one file per era) ─────────
// addQuestions(courseId, [{ week, q, a, wrong: [..], explain }])
// The Testing tab mixes these with questions generated from each
// era's vocabulary, concepts, people, books and timelines, so every
// quiz and exam is a fresh random set.
const QUESTIONS = {};
function addQuestions(courseId, list) { QUESTIONS[courseId] = (QUESTIONS[courseId] || []).concat(list); }

// ── Timeline of Everything (/timeline) & literature companions (/literature) ──
// addPeople([{ id, name, born, died, approx, region, era, role, tags, bio, facts, project, read, office? }])
// addEvents([{ y, label, era, region, kind }])      years: integers, BC negative
// addCompanions({ "Book title": { author, year, era, kind, setting, summary, context, themes, author_bio, facts, discussion, project, pairs_with } })
const PEOPLE = [];
function addPeople(list) { PEOPLE.push(...list); }
const EVENTS = [];
function addEvents(list) { EVENTS.push(...list); }
const COMPANIONS = {};
function addCompanions(byTitle) { Object.assign(COMPANIONS, byTitle); }
const AUTHORS = [];
function addAuthors(list) { AUTHORS.push(...list); }

// ── Interdisciplinary seminar classes ("tracks") ──────────────
// Every lesson and book is tagged with tracks, so each track
// becomes its own class you can follow straight through history.
const TRACKS = [
  { id: "ge", name: "Good vs Evil Studies", icon: "⚖️",
    desc: "Where does evil come from? A force, an absence, a choice, a system? From Zoroaster's cosmic war through Job, Augustine, Dante, Milton, Dostoevsky, Arendt and modern psychology." },
  { id: "pj", name: "Power & Justice", icon: "🏛️",
    desc: "Who should rule, and why should anyone obey? Law codes, empires, republics, revolutions and rights." },
  { id: "mm", name: "Meaning & Mortality", icon: "🕯️",
    desc: "How humans have faced death and asked what life is for, from Gilgamesh to Viktor Frankl." },
  { id: "lv", name: "Love & Belonging", icon: "❤️",
    desc: "Friendship, romance, family, community and exile in every age." },
  { id: "kn", name: "How We Know: Science & Truth", icon: "🔭",
    desc: "Myth, reason, experiment, revolution, uncertainty: how humans learned to tell true from false." },
  { id: "nb", name: "Nature & the Cosmos", icon: "🌌",
    desc: "Our place in the universe and on Earth: cosmology, ecology, evolution." },
  { id: "ff", name: "Freedom vs Fate", icon: "🎭",
    desc: "Oracles, karma, predestination, determinism, genes and algorithms, against the human sense that we choose." },
  { id: "mc", name: "Mind & Self", icon: "🧠",
    desc: "Soul, reason, the unconscious, the brain, and the stories we tell about who we are." },
  { id: "ab", name: "Art & Beauty", icon: "🎨",
    desc: "Cave paintings to cinema: what art is for and why humans can't stop making it." },
  { id: "wp", name: "War & Peace", icon: "🕊️",
    desc: "Why humans fight, how war has been glorified and mourned, and the ideas of peace that tried to replace it." },
  { id: "tc", name: "Technology & Change", icon: "⚙️",
    desc: "Fire, writing, printing, steam, electricity, computing, AI: how tools remake their users." },
  { id: "ec", name: "Money & Society", icon: "💰",
    desc: "Trade, debt, labor, class and markets: the economic forces under every era." },
  { id: "gm", name: "Gods & Goddesses", icon: "🔱",
    desc: "The gods humans have worshipped and the myths they told: Mesopotamian, Egyptian, Hindu, Greek and Roman, Celtic, Norse, Shinto, Yoruba, Maya and Aztec, and what these stories reveal about the people who told them." }
];

// ── Helpers (keep course files short & readable) ──────────────
// L = interdisciplinary mini-lesson
//   L(title, discipline, [trackIds], description)
const L = (t, disc, tracks, d) => ({ t, disc, tracks, d });

// R = resource (video / podcast / article / tool).
//   R(title, source, url?)  — url optional. With no url, the app
//   builds a search link (YouTube for videos, web search otherwise),
//   so links never break.
const R = (title, src, url) => ({ title, src, url });

// B = book
//   B(title, author, date, [trackIds], whyReadIt, kind)
//   kind: "core"    – the era's main nonfiction / textbook reading
//         "classic" – a famous primary text or classic literature
//         "novel"   – fiction set in or about the era
//         "deep"    – advanced / academic
const B = (title, author, date, tracks, note, kind = "core") => ({ title, author, date, tracks, note, kind });

// T = timeline entry  T(when, what)
const T = (when, what) => ({ when, what });

// C = key concept  C(term, meaning)
const C = (term, meaning) => ({ term, meaning });

// P = important person  P(name, contribution)
const P = (name, did) => ({ name, did });

// F = field trip  F(name, location, why)
const F = (name, where, why) => ({ name, where, why });

/* ── COURSE SCHEMA ─────────────────────────────────────────────
COURSES.push({
  id: "precambrian", n: 2,
  title: "Precambrian", subtitle: "Early Earth",
  span: "4.54 billion – 541 million years ago",
  disciplines: "Geology • Chemistry • Biology",       // like her "Astrophysics • Cosmology • Astronomy"
  question: "The one big question of the course",
  overview: "2–4 sentence summary",
  objectives: ["Explain…", "Describe…", ...],          // 6–10, numbered in the app
  weeks: [{
    n: "1", title: "…", focus: "…",
    lessons:  [L(...)],          // interdisciplinary mini-lessons (science + history + philosophy + art…)
    watch:    [R(...)],          // videos
    listen:   [R(...)],          // podcasts
    read:     [R(...)],          // articles / websites
    homework: ["…"]
  }],
  books: [B(...)],
  materials: { documentaries: [R], channels: [R], tools: [R] },
  studyGuide: {
    concepts: [C(...)], timeline: [T(...)], people: [P(...)],
    vocab: ["term", ...]  OR  [C(term, definition)]
  },
  finalExam: { documentaries: [R], essays: ["…"], fieldTrips: [F(...)] },
  projects: { art: [], handsOn: [], writing: [] },
  extraCredit: ["…"],
  bestCombo: "Fastest-understanding combo sentence"
});
───────────────────────────────────────────────────────────── */
