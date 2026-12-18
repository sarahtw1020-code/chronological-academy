// ============================================================
//  CHRONOLOGICAL INTERDISCIPLINARY ACADEMY — app
//  Plain JavaScript, no build step. Progress & notes are saved
//  in this browser (localStorage); use Progress → Back up to save
//  a copy or move it to another computer.
// ============================================================
(() => {
"use strict";

COURSES.sort((a, b) => a.n - b.n);
const TR = Object.fromEntries(TRACKS.map(t => [t.id, t]));
const $app = document.getElementById("app");

// ── Storage ────────────────────────────────────────────────
const KEY = "cia-progress-v1", NKEY = "cia-notes-v1", BKEY = "cia-bookstatus-v1";
const load = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
let done = load(KEY), notes = load(NKEY);
const save = () => localStorage.setItem(KEY, JSON.stringify(done));
const saveNotes = () => localStorage.setItem(NKEY, JSON.stringify(notes));

// ── Helpers ────────────────────────────────────────────────
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const enc = encodeURIComponent;
const resUrl = (r, kind) => r.url || (kind === "watch"
  ? "https://www.youtube.com/results?search_query=" + enc(`${r.title} ${r.src || ""}`)
  : "https://www.google.com/search?q=" + enc(`${r.title} ${r.src || ""}${kind === "listen" ? " podcast" : ""}`));
const RES_KINDS = [["watch", "Videos", "v"], ["listen", "Podcasts", "p"], ["read", "Articles", "a"]];
const vocabPair = v => typeof v === "string" ? { term: v, meaning: "" } : v;
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

// Every checkable thing in a course, with a stable key.
function itemsOf(c) {
  const out = [];
  c.weeks.forEach((w, wi) => {
    (w.lessons || []).forEach((l, i) => out.push({ key: `${c.id}|w${wi}|l${i}`, type: "lesson", w, wi, x: l }));
    RES_KINDS.forEach(([k, , code]) => (w[k] || []).forEach((r, i) => out.push({ key: `${c.id}|w${wi}|${code}${i}`, type: k, w, wi, x: r })));
    (w.homework || []).forEach((h, i) => out.push({ key: `${c.id}|w${wi}|h${i}`, type: "homework", w, wi, x: h }));
  });
  c.books.forEach((b, i) => out.push({ key: `${c.id}|b${i}`, type: "book", x: b }));
  return out;
}
const ITEMS = Object.fromEntries(COURSES.map(c => [c.id, itemsOf(c)]));
const pct = keys => keys.length ? Math.round(100 * keys.filter(k => done[k]).length / keys.length) : 0;
const coursePct = c => pct(ITEMS[c.id].map(i => i.key));
const weekPct = (c, wi) => pct(ITEMS[c.id].filter(i => i.wi === wi).map(i => i.key));
const allKeys = () => Object.values(ITEMS).flat().map(i => i.key);
const bar = (p, label = true) => `<div class="bar"><i style="width:${p}%"></i></div>${label ? `<div class="bar-label">${p}%</div>` : ""}`;
const chips = tracks => (tracks || []).length ? `<span class="chips">${tracks.map(t => TR[t] ? `<a class="chip" href="#/track/${t}" title="${esc(TR[t].name)}">${TR[t].icon} ${esc(TR[t].name)}</a>` : "").join("")}</span>` : "";
const check = (key) => `<input type="checkbox" data-key="${esc(key)}" ${done[key] ? "checked" : ""} aria-label="Mark complete">`;

// ── Shell ──────────────────────────────────────────────────
function shell(route, content) {
  const nav = COURSES.map(c => `<a href="#/era/${c.id}" class="${route.era === c.id ? "on" : ""}"><span class="n">${c.n}</span><span>${esc(c.title)}</span><span class="mini"><i style="width:${coursePct(c)}%"></i></span></a>`).join("");
  const link = (h, t, on) => `<a href="${h}" class="${on ? "on" : ""}">${t}</a>`;
  return `<div class="shell">
    <aside class="side" id="side">
      <a class="brand" href="#/">Chronological<br>Interdisciplinary<br>Academy</a>
      <nav>
        ${link("#/", "Home & Timeline", route.name === "home")}
        ${link("#/tracks", "Seminar Classes", route.name === "tracks" || route.name === "track")}
        ${link("#/library", "Library", route.name === "library")}
        ${link("#/progress", "Progress & Backup", route.name === "progress")}
      </nav>
      <h4>Eras</h4>
      <nav>${nav}</nav>
    </aside>
    <main class="main">
      <div class="topbar">
        <button class="menu-btn" id="menu">☰</button>
        <input class="search" id="search" type="search" placeholder="Search everything: books, people, vocabulary, lessons…" value="${esc(route.q || "")}">
      </div>
      ${content}
    </main>
  </div>`;
}

// ── Home ───────────────────────────────────────────────────
function home() {
  const all = Object.values(ITEMS).flat();
  const nBooks = COURSES.reduce((a, c) => a + c.books.length, 0);
  const nWeeks = COURSES.reduce((a, c) => a + c.weeks.length, 0);
  const nVocab = COURSES.reduce((a, c) => a + (c.studyGuide?.vocab?.length || 0), 0);
  const overall = pct(all.map(i => i.key));
  const next = COURSES.find(c => coursePct(c) < 100) || COURSES[0];
  return `
  <section class="hero">
    <div class="display">Chronological<br>Interdisciplinary<br>Academy Curriculum</div>
    <p class="muted lede" style="margin:0 auto">From the Big Bang to today: science, history, philosophy, religion, art and the great books, in the order they happened.</p>
    <div class="stats">
      <div class="stat"><b>${COURSES.length}</b><span>Eras</span></div>
      <div class="stat"><b>${nWeeks}</b><span>Weeks</span></div>
      <div class="stat"><b>${nBooks}</b><span>Books</span></div>
      <div class="stat"><b>${TRACKS.length}</b><span>Seminar classes</span></div>
      <div class="stat"><b>${nVocab}</b><span>Vocab terms</span></div>
    </div>
    <div style="max-width:420px;margin:14px auto 0">${bar(overall)}</div>
    <p style="margin-top:22px"><a class="btn" href="#/era/${next.id}">${overall ? "Continue" : "Begin"}: ${esc(next.title)} →</a></p>
  </section>

  <h2>Table of Contents</h2>
  <ul class="toc">
    ${COURSES.map(c => `<li><a href="#/era/${c.id}">
      <span class="num">${String(c.n).padStart(2, "0")}</span>
      <span><span class="t">${esc(c.title)}</span><br><span class="s">${esc(c.subtitle || "")} · ${plural(c.weeks.length, "week")} · ${plural(c.books.length, "book")}</span></span>
      <span class="span">${esc(c.span)}</span>
      <span>${bar(coursePct(c))}</span></a></li>`).join("")}
  </ul>

  <h2>Seminar Classes</h2>
  <p class="muted">Cross-cutting classes that run through every era. Each lesson and book is tagged, so each class has its own chronological syllabus.</p>
  <div class="grid">${TRACKS.map(trackCard).join("")}</div>`;
}
function trackItems(tid) {
  const out = [];
  COURSES.forEach(c => ITEMS[c.id].forEach(it => { if ((it.type === "lesson" || it.type === "book") && (it.x.tracks || []).includes(tid)) out.push({ ...it, c }); }));
  return out;
}
function trackCard(t) {
  const items = trackItems(t.id);
  return `<a class="card" href="#/track/${t.id}"><div class="ic">${t.icon}</div><h3>${esc(t.name)}</h3><p>${esc(t.desc)}</p>
    <p style="margin-top:10px">${items.filter(i => i.type === "lesson").length} lessons · ${items.filter(i => i.type === "book").length} books</p>
    <div style="margin-top:8px">${bar(pct(items.map(i => i.key)), false)}</div></a>`;
}

// ── Era (course) page ──────────────────────────────────────
const TABS = [["syllabus", "Syllabus"], ["reading", "Reading List"], ["study", "Study Guide"], ["exam", "Final Exam"], ["projects", "Projects & Materials"], ["notes", "My Notes"]];
function era(c, tab) {
  tab = tab || "syllabus";
  const i = COURSES.indexOf(c), prev = COURSES[i - 1], next = COURSES[i + 1];
  const body = { syllabus, reading, study, exam, projects, notes: notesTab }[tab](c);
  return `
  <div class="kicker">Era ${c.n} · ${esc(c.span)}</div>
  <h1 class="era">${esc(c.title)}</h1>
  <div class="muted" style="margin-top:4px">${esc(c.subtitle || "")}${c.disciplines ? " · " + esc(c.disciplines) : ""}</div>
  <div class="question">${esc(c.question)}</div>
  <p class="lede">${esc(c.overview)}</p>
  <div style="max-width:360px">${bar(coursePct(c))}</div>
  <nav class="tabs">${TABS.map(([k, t]) => `<a href="#/era/${c.id}/${k}" class="${k === tab ? "on" : ""}">${t}</a>`).join("")}</nav>
  ${body}
  <div class="row" style="justify-content:space-between;margin-top:60px">
    ${prev ? `<a class="btn ghost" href="#/era/${prev.id}">← ${esc(prev.title)}</a>` : "<span></span>"}
    ${next ? `<a class="btn ghost" href="#/era/${next.id}">${esc(next.title)} →</a>` : ""}
  </div>`;
}

function resItem(c, wi, kind, code, r, i) {
  const key = `${c.id}|w${wi}|${code}${i}`;
  const rd = kind === "read" && readingFor(c, r.title);
  if (rd) return `<div class="item res ${done[key] ? "done" : ""}">${check(key)}<div class="body"><a class="ttl" href="#/read/${c.id}/${wi}/${i}">${esc(r.title)}</a>${r.src ? ` <span class="src">· ${esc(r.src)}</span>` : ""}
    <div class="src"><a href="#/read/${c.id}/${wi}/${i}" style="border:0">📖 Read here · ${rd.minutes || readMinutes(rd)} min</a> · <a href="${esc(resUrl(r, kind))}" target="_blank" rel="noopener">original ↗</a></div></div></div>`;
  return `<div class="item res ${done[key] ? "done" : ""}">${check(key)}<div class="body"><a class="ttl" href="${esc(resUrl(r, kind))}" target="_blank" rel="noopener">${esc(r.title)}</a>${r.src ? ` <span class="src">· ${esc(r.src)}</span>` : ""}${r.url ? "" : ` <span class="src" title="Opens a search">↗</span>`}</div></div>`;
}

// ── Readings (personal-use edition; see core.js) ───────────
const READ_ON = typeof SHOW_READINGS !== "undefined" && SHOW_READINGS && typeof READINGS !== "undefined";
function readingFor(c, title) { return READ_ON ? (READINGS[c.id] || {})[title] : null; }
const readMinutes = rd => Math.max(2, Math.round(String(rd.body || "").split(/\s+/).length / 220));
// Tiny markdown: ## headings, - bullets, **bold**, *italic*, > quotes, blank-line paragraphs.
function md(text) {
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<i>$2</i>");
  return String(text || "").trim().split(/\n\s*\n/).map(block => {
    const lines = block.split("\n").map(l => l.trim()).filter(Boolean);
    if (lines.every(l => /^[-•] /.test(l))) return `<ul>${lines.map(l => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`;
    if (lines.every(l => /^> ?/.test(l))) return `<blockquote>${inline(lines.map(l => l.replace(/^> ?/, "")).join(" "))}</blockquote>`;
    return lines.map(l => /^#{2,3} /.test(l) ? `<h3>${inline(l.replace(/^#+ /, ""))}</h3>` : null).every(Boolean)
      ? lines.map(l => `<h3>${inline(l.replace(/^#+ /, ""))}</h3>`).join("")
      : (() => { let out = "", para = []; const flush = () => { if (para.length) out += `<p>${inline(para.join(" "))}</p>`; para = []; };
          lines.forEach(l => { if (/^#{2,3} /.test(l)) { flush(); out += `<h3>${inline(l.replace(/^#+ /, ""))}</h3>`; } else if (/^[-•] /.test(l)) { flush(); out += `<ul><li>${inline(l.slice(2))}</li></ul>`; } else para.push(l); });
          flush(); return out; })();
  }).join("").replace(/<\/ul><ul>/g, "");
}
// All readable articles in a course, in order (for prev/next).
function readList(c) {
  const out = [];
  c.weeks.forEach((w, wi) => (w.read || []).forEach((r, i) => { const rd = readingFor(c, r.title); if (rd) out.push({ w, wi, i, r, rd }); }));
  return out;
}
function readerPage(c, wi, i) {
  const w = c.weeks[wi], r = w && (w.read || [])[i], rd = r && readingFor(c, r.title);
  if (!rd) return `<p class="empty">That reading isn't available. <a href="#/era/${c.id}">Back to ${esc(c.title)}</a></p>`;
  const list = readList(c), pos = list.findIndex(x => x.wi === wi && x.i === i), prev = list[pos - 1], next = list[pos + 1];
  const key = `${c.id}|w${wi}|a${i}`;
  const link = x => `#/read/${c.id}/${x.wi}/${x.i}`;
  return `<article class="reader">
    <div class="kicker"><a href="#/era/${c.id}" style="text-decoration:none">Era ${c.n} · ${esc(c.title)}</a> · <a href="#/era/${c.id}/syllabus" style="text-decoration:none">Week ${esc(w.n)}: ${esc(w.title)}</a></div>
    <h1 class="era" style="font-size:clamp(30px,4vw,44px);margin-top:8px">${esc(r.title)}</h1>
    <div class="muted" style="margin:8px 0 4px">${rd.minutes || readMinutes(rd)} min read · Study reading, rewritten for personal use${r.src ? ` from the topic of the ${esc(r.src)} article` : ""} · <a href="${esc(resUrl(r, "read"))}" target="_blank" rel="noopener">Original ↗</a></div>
    <div class="reading-body">${md(rd.body)}</div>
    ${(rd.keyPoints || []).length ? `<div class="keybox"><div class="sec-label" style="margin-top:0">Key Points</div><ul>${rd.keyPoints.map(k => `<li>${esc(k)}</li>`).join("")}</ul></div>` : ""}
    ${(rd.questions || []).length ? `<div class="sec-label">Check Yourself</div><ol class="obj">${rd.questions.map(q => `<li>${esc(q)}</li>`).join("")}</ol>` : ""}
    <div class="item ${done[key] ? "done" : ""}" style="margin-top:24px">${check(key)}<div class="body"><span class="ttl">Mark this reading as done</span></div></div>
    <div class="row" style="justify-content:space-between;margin-top:36px">
      ${prev ? `<a class="btn ghost" href="${link(prev)}">← ${esc(prev.r.title)}</a>` : `<a class="btn ghost" href="#/era/${c.id}/syllabus">← Syllabus</a>`}
      ${next ? `<a class="btn" href="${link(next)}">${esc(next.r.title)} →</a>` : `<a class="btn" href="#/era/${c.id}/syllabus">Back to syllabus →</a>`}
    </div></article>`;
}
function printReadings(only) {
  const list = (only ? COURSES.filter(c => c.id === only) : COURSES).map(c => ({ c, items: readList(c) })).filter(x => x.items.length);
  const total = list.reduce((a, x) => a + x.items.length, 0);
  return `<div class="print-root"><div class="no-print row" style="margin-bottom:20px"><button class="btn" onclick="print()">Print / Save as PDF</button><a class="btn ghost" href="#/">← Back to app</a></div>
    <section class="pg cover"><div class="display">Chronological<br>Interdisciplinary<br>Academy Readings</div>
      <p class="muted">${total} study readings · personal-use edition</p></section>
    <section class="pg"><h2 style="font-family:var(--display);font-weight:100;text-transform:uppercase;letter-spacing:.1em">Table of Content</h2>
      <ul class="center-list">${list.map(x => `<li>${esc(x.c.title)} <span class="muted">(${x.items.length} readings)</span></li>`).join("")}</ul></section>
    ${list.map(({ c, items }) => `
      <section class="pg divider"><div><h1>${esc(c.title)}</h1><p class="muted">Readings · ${esc(c.span)}</p></div></section>
      ${items.map(({ w, r, rd }) => `<section class="pg reading-pg">
        <div class="kicker">Week ${esc(w.n)}: ${esc(w.title)}</div>
        <h2 style="text-align:left;margin:4pt 0">${esc(r.title)}</h2>
        <div class="muted" style="font-size:8.5pt;margin-bottom:10pt">Rewritten study reading${r.src ? ` · topic source: ${esc(r.src)}` : ""}</div>
        <div class="reading-body">${md(rd.body)}</div>
        ${(rd.keyPoints || []).length ? `<div class="keybox"><b>Key Points</b><ul>${rd.keyPoints.map(k => `<li>${esc(k)}</li>`).join("")}</ul></div>` : ""}
        ${(rd.questions || []).length ? `<p><b>Check Yourself</b></p><ol>${rd.questions.map(q => `<li>${esc(q)}</li>`).join("")}</ol>` : ""}
      </section>`).join("")}`).join("")}</div>`;
}
function syllabus(c) {
  return `
  <h2>Key Learning Objectives</h2>
  <ol class="obj">${c.objectives.map(o => `<li>${esc(o)}</li>`).join("")}</ol>
  <h2>Weekly Schedule</h2>
  ${c.weeks.map((w, wi) => `
    <section class="week" id="w${wi}">
      <div class="week-head"><span class="wk">Week ${esc(w.n)}</span><h3>${esc(w.title)}</h3><div class="wbar">${bar(weekPct(c, wi))}</div></div>
      ${w.focus ? `<p class="focus"><b>Focus:</b> ${esc(w.focus)}</p>` : ""}
      ${(w.lessons || []).length ? `<div class="sec-label">Interdisciplinary Lessons</div>
        ${w.lessons.map((l, i) => { const key = `${c.id}|w${wi}|l${i}`; return `<div class="item ${done[key] ? "done" : ""}">${check(key)}<div class="body"><span class="ttl">${esc(l.t)}</span> <span class="disc">${esc(l.disc)}</span>${chips(l.tracks)}<div class="desc">${esc(l.d)}</div></div></div>`; }).join("")}` : ""}
      <div class="cols">
        ${RES_KINDS.map(([k, label, code]) => (w[k] || []).length ? `<div><div class="sec-label">${label}</div>${w[k].map((r, i) => resItem(c, wi, k, code, r, i)).join("")}</div>` : "").join("")}
      </div>
      ${(w.homework || []).length ? `<div class="sec-label">Homework / Project</div>${w.homework.map((h, i) => { const key = `${c.id}|w${wi}|h${i}`; return `<div class="item ${done[key] ? "done" : ""}">${check(key)}<div class="body"><span>${esc(h)}</span></div></div>`; }).join("")}` : ""}
    </section>`).join("")}`;
}

let bookFilter = "all";
function bookRow(b, key, c) {
  return `<div class="book ${done[key] ? "done" : ""}">${check(key)}<div>
    <div><span class="t">${esc(b.title)}</span><span class="kind ${esc(b.kind)}">${esc(b.kind)}</span></div>
    <div class="a">${esc(b.author)}${b.date ? " · " + esc(b.date) : ""}${c ? ` · <a href="#/era/${c.id}/reading">${esc(c.title)}</a>` : ""}</div>
    <div class="desc">${esc(b.note)}</div><div>${chips(b.tracks)}</div></div></div>`;
}
function reading(c) {
  const kinds = ["all", ...new Set(c.books.map(b => b.kind))];
  const rows = c.books.map((b, i) => ({ b, key: `${c.id}|b${i}` })).filter(({ b }) => bookFilter === "all" || b.kind === bookFilter);
  return `<h2>Reading List</h2>
  <p class="muted">Pick one as your “book of choice” for the weekly homework. <b>Classic</b> = primary texts & great literature; <b>core</b> = main reading; <b>novel</b> = fiction set in the era; <b>deep</b> = advanced.</p>
  <div class="filters">${kinds.map(k => `<button data-bookfilter="${k}" class="${k === bookFilter ? "on" : ""}">${k}</button>`).join("")}</div>
  ${rows.map(({ b, key }) => bookRow(b, key)).join("") || `<p class="empty">No books of that kind here.</p>`}`;
}

let flash = { era: null, i: 0, back: false, order: [] };
function study(c) {
  const g = c.studyGuide || {};
  const vocab = (g.vocab || []).map(vocabPair);
  if (flash.era !== c.id) flash = { era: c.id, i: 0, back: false, order: vocab.map((_, i) => i) };
  const card = vocab[flash.order[flash.i]];
  return `
  <h2>Study Guide</h2>
  ${(g.concepts || []).length ? `<h3>Key Concepts You Must Know</h3><dl class="concepts">${g.concepts.map(x => `<dt>${esc(x.term)}</dt><dd>${esc(x.meaning)}</dd>`).join("")}</dl>` : ""}
  ${(g.timeline || []).length ? `<h3>Timeline of Major Events</h3><ul class="timeline">${g.timeline.map(t => `<li><span class="w">${esc(t.when)}</span>${esc(t.what)}</li>`).join("")}</ul>` : ""}
  ${(g.people || []).length ? `<h3>Important People</h3><dl class="concepts">${g.people.map(p => `<dt>${esc(p.name)}</dt><dd>${esc(p.did)}</dd>`).join("")}</dl>` : ""}
  ${vocab.length ? `
    <h3>Flashcards <span class="muted" style="font-weight:400">(${flash.i + 1} / ${vocab.length})</span></h3>
    <div class="flash ${flash.back ? "back" : ""}" id="flashcard">${esc(flash.back ? (card.meaning || "(no definition yet)") : card.term)}</div>
    <div class="row"><button class="pill" data-flash="prev">← Prev</button><button class="pill" data-flash="flip">Flip</button><button class="pill" data-flash="next">Next →</button><button class="pill" data-flash="shuffle">Shuffle</button></div>
    <h3>Vocabulary Sheet</h3>
    <div class="vocab">${vocab.map(v => `<div><b>${esc(v.term)}</b>${v.meaning ? ` — <span class="muted">${esc(v.meaning)}</span>` : ""}</div>`).join("")}</div>` : ""}`;
}
function exam(c) {
  const f = c.finalExam || {};
  return `<h2>Final Exam</h2>
  ${(f.documentaries || []).length ? `<h3>Documentaries</h3>${f.documentaries.map(r => `<div class="item res"><div class="body"><a class="ttl" href="${esc(resUrl(r, "watch"))}" target="_blank" rel="noopener">${esc(r.title)}</a> <span class="src">· ${esc(r.src || "")}</span></div></div>`).join("")}` : ""}
  ${(f.essays || []).length ? `<h3>Essay Questions</h3><ol class="obj">${f.essays.map(e => `<li>${esc(e)}</li>`).join("")}</ol>` : ""}
  ${(f.fieldTrips || []).length ? `<h3>Use Your New Knowledge in the Wild: Field Trips</h3>${f.fieldTrips.map(t => `<div class="item"><div class="body"><a class="ttl" href="https://www.google.com/maps/search/${enc(t.name + " " + t.where)}" target="_blank" rel="noopener">${esc(t.name)}</a> <span class="src">· ${esc(t.where)}</span><div class="desc">${esc(t.why)}</div></div></div>`).join("")}` : ""}`;
}
function projects(c) {
  const p = c.projects || {}, m = c.materials || {};
  const list = (title, arr) => (arr || []).length ? `<h3>${title}</h3><ul>${arr.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
  const rlist = (title, arr, kind) => (arr || []).length ? `<h3>${title}</h3>${arr.map(r => `<div class="item res"><div class="body"><a class="ttl" href="${esc(resUrl(r, kind))}" target="_blank" rel="noopener">${esc(r.title)}</a>${r.src ? ` <span class="src">· ${esc(r.src)}</span>` : ""}</div></div>`).join("")}` : "";
  return `<h2>Creative Projects</h2>
    ${list("Art Projects", p.art)}${list("Hands-on Projects", p.handsOn)}${list("Writing Projects", p.writing)}
    ${list("Extra Credit Topics", c.extraCredit)}
    ${c.bestCombo ? `<h3>💡 Best Learning Combo</h3><p>${esc(c.bestCombo)}</p>` : ""}
    <h2>Course Material</h2>
    ${rlist("Documentary Series", m.documentaries, "watch")}${rlist("YouTube Channels", m.channels, "watch")}${rlist("Interactive Tools & Courses", m.tools, "read")}`;
}
function notesTab(c) {
  return `<h2>My Notes</h2><p class="muted">Saved automatically in this browser.</p>
  <textarea class="notes" id="notes" data-era="${c.id}" placeholder="Reflections, questions, quotes, answers to the essay prompts…">${esc(notes[c.id] || "")}</textarea>
  <div class="saved" id="saved"></div>`;
}

// ── Tracks ─────────────────────────────────────────────────
function tracksPage() {
  return `<div class="kicker">Interdisciplinary</div><h1 class="era">Seminar Classes</h1>
  <p class="lede muted">Each seminar is a full course that cuts across time. Open one to see every lesson and book on that theme, from the Big Bang to today, with its own progress.</p>
  <div class="grid" style="margin-top:24px">${TRACKS.map(trackCard).join("")}</div>`;
}
function trackPage(t) {
  const items = trackItems(t.id);
  return `<div class="kicker">Seminar Class</div><h1 class="era">${t.icon} ${esc(t.name)}</h1>
  <p class="lede" style="margin-top:14px">${esc(t.desc)}</p>
  <div style="max-width:360px">${bar(pct(items.map(i => i.key)))}</div>
  ${COURSES.map(c => {
    const here = items.filter(i => i.c === c); if (!here.length) return "";
    return `<h2 style="font-size:22px"><a href="#/era/${c.id}" style="text-decoration:none">${String(c.n).padStart(2, "0")} · ${esc(c.title)}</a> <span class="muted" style="font-size:14px">${esc(c.span)}</span></h2>
    ${here.map(it => it.type === "book" ? bookRow(it.x, it.key) :
      `<div class="item ${done[it.key] ? "done" : ""}">${check(it.key)}<div class="body"><span class="ttl">${esc(it.x.t)}</span> <span class="disc">${esc(it.x.disc)} · <a href="#/era/${c.id}/syllabus" style="color:inherit">Week ${esc(it.w.n)}</a></span><div class="desc">${esc(it.x.d)}</div></div></div>`).join("")}`;
  }).join("")}`;
}

// ── Library ────────────────────────────────────────────────
let lib = { kind: "all", status: "all", track: "all" };
function library() {
  let rows = [];
  COURSES.forEach(c => c.books.forEach((b, i) => rows.push({ b, c, key: `${c.id}|b${i}` })));
  const total = rows.length, read = rows.filter(r => done[r.key]).length;
  rows = rows.filter(({ b, key }) => (lib.kind === "all" || b.kind === lib.kind) && (lib.track === "all" || (b.tracks || []).includes(lib.track)) &&
    (lib.status === "all" || (lib.status === "read" ? done[key] : !done[key])));
  const btns = (field, opts) => opts.map(([v, t]) => `<button data-lib="${field}:${v}" class="${lib[field] === v ? "on" : ""}">${t}</button>`).join("");
  return `<div class="kicker">${read} of ${total} read</div><h1 class="era">Library</h1>
  <p class="lede muted">Every book in the curriculum, in chronological order.</p>
  <div class="filters">${btns("status", [["all", "All"], ["unread", "To read"], ["read", "Read"]])}</div>
  <div class="filters">${btns("kind", [["all", "All kinds"], ["classic", "Classics"], ["core", "Core"], ["novel", "Novels"], ["deep", "Deep"]])}</div>
  <div class="filters">${btns("track", [["all", "All classes"], ...TRACKS.map(t => [t.id, t.icon + " " + t.name])])}</div>
  <p class="muted">${plural(rows.length, "book")}</p>
  ${rows.map(r => bookRow(r.b, r.key, r.c)).join("")}`;
}

// ── Search ─────────────────────────────────────────────────
function search(q) {
  const needle = q.toLowerCase().trim(); if (!needle) return home();
  const hl = s => esc(s).replace(new RegExp(needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), m => `<mark>${m}</mark>`);
  const hits = [];
  const test = (...s) => s.some(x => String(x || "").toLowerCase().includes(needle));
  COURSES.forEach(c => {
    c.weeks.forEach(w => {
      (w.lessons || []).forEach(l => test(l.t, l.d, l.disc) && hits.push([c, "Lesson · Week " + w.n, l.t, l.d, "syllabus"]));
      RES_KINDS.forEach(([k, label]) => (w[k] || []).forEach(r => test(r.title, r.src) && hits.push([c, label.slice(0, -1), r.title, r.src, "syllabus"])));
      (w.read || []).forEach((r, i) => { const rd = readingFor(c, r.title); if (rd && !test(r.title, r.src) && test(rd.body)) { const b = String(rd.body), at = b.toLowerCase().indexOf(needle); hits.push([c, "Reading", r.title, "…" + b.slice(Math.max(0, at - 80), at + 120).replace(/[#*]/g, "") + "…", `__read/${c.weeks.indexOf(w)}/${i}`]); } });
    });
    c.books.forEach(b => test(b.title, b.author, b.note) && hits.push([c, "Book", `${b.title} — ${b.author}`, b.note, "reading"]));
    const g = c.studyGuide || {};
    (g.vocab || []).map(vocabPair).forEach(v => test(v.term, v.meaning) && hits.push([c, "Vocabulary", v.term, v.meaning, "study"]));
    (g.people || []).forEach(p => test(p.name, p.did) && hits.push([c, "Person", p.name, p.did, "study"]));
    (g.concepts || []).forEach(x => test(x.term, x.meaning) && hits.push([c, "Concept", x.term, x.meaning, "study"]));
    (g.timeline || []).forEach(t => test(t.what, t.when) && hits.push([c, "Timeline", t.when, t.what, "study"]));
  });
  return `<div class="kicker">${plural(hits.length, "result")}</div><h1 class="era">“${esc(q)}”</h1>
  ${hits.slice(0, 300).map(([c, type, t, d, tab]) => `<div class="hit"><span class="disc">${esc(type)} · ${esc(c.title)}</span><br><a href="${tab.startsWith("__read/") ? `#/read/${c.id}/${tab.slice(7)}` : `#/era/${c.id}/${tab}`}" class="ttl">${hl(t)}</a><div class="desc">${hl(d || "")}</div></div>`).join("") || `<p class="empty">Nothing found.</p>`}`;
}

// ── Progress & backup ──────────────────────────────────────
function progressPage() {
  const keys = allKeys();
  return `<div class="kicker">${keys.filter(k => done[k]).length} of ${keys.length} items complete</div><h1 class="era">Progress & Backup</h1>
  <div style="max-width:460px;margin:18px 0">${bar(pct(keys))}</div>
  <ul class="toc">${COURSES.map(c => `<li><a href="#/era/${c.id}"><span class="num">${String(c.n).padStart(2, "0")}</span><span class="t">${esc(c.title)}</span><span class="span">${ITEMS[c.id].filter(i => done[i.key]).length} / ${ITEMS[c.id].length}</span><span>${bar(coursePct(c))}</span></a></li>`).join("")}</ul>
  <h2>Back up or move your progress</h2>
  <p class="muted">Your checkmarks and notes live in this browser. Download a backup now and then, or to move to another computer.</p>
  <div class="row"><button class="btn" id="export">Download backup</button><label class="btn ghost">Restore from backup<input type="file" id="import" accept=".json" hidden></label>
  <a class="btn ghost" href="#/print">Printable curriculum (PDF)</a>${READ_ON ? `<a class="btn ghost" href="#/print-readings">Printable readings (PDF)</a>` : ""}</div>`;
}

// ── Print layout (mirrors the Canva document structure) ───
function printLayout(only) {
  const list = only ? COURSES.filter(c => c.id === only) : COURSES;
  const li = arr => (arr || []).map(x => `<li>${esc(x)}</li>`).join("");
  const rli = arr => (arr || []).map(r => `<li>${esc(r.title)}${r.src ? ` <span class="muted">— ${esc(r.src)}</span>` : ""}</li>`).join("");
  const front = only ? "" : `
    <section class="pg cover"><div class="display">Chronological<br>Interdisciplinary<br>Academy Curriculum</div>
      <p class="muted">From the Big Bang to the present day · ${COURSES.length} eras · ${TRACKS.length} seminar classes</p></section>
    <section class="pg"><h2 style="font-family:var(--display);font-weight:100;text-transform:uppercase;letter-spacing:.1em">Table of Content</h2>
      <ul class="center-list"><li>Master Timeline</li>${COURSES.map(c => `<li>${esc(c.title)} <span class="muted">(${esc(c.subtitle || "")})</span></li>`).join("")}<li>Seminar Classes</li></ul></section>
    <section class="pg"><h2>Master Timeline</h2><div class="sub">Every era at a glance</div>
      <table class="tl">${COURSES.map(c => `<tr><td>${esc(c.span)}</td><td><b>${esc(c.title)}</b> — ${esc(c.subtitle || "")}<br><span class="muted">${esc(c.question)}</span></td></tr>`).join("")}</table></section>
    <section class="pg"><h2>Seminar Classes</h2><div class="sub">Interdisciplinary classes that run through every era</div>
      <div class="pcols2">${TRACKS.map(t => { const it = trackItems(t.id); return `<div class="blk"><h4>${t.icon} ${esc(t.name)}</h4><div>${esc(t.desc)}</div><div class="muted">${it.filter(i => i.type === "lesson").length} lessons · ${it.filter(i => i.type === "book").length} books</div></div>`; }).join("")}</div></section>`;
  const eras = list.map(c => {
    const g = c.studyGuide || {}, f = c.finalExam || {}, m = c.materials || {}, p = c.projects || {};
    const vocab = (g.vocab || []).map(vocabPair);
    return `
    <section class="pg divider"><div><h1>${esc(c.title)}</h1><p class="muted">${esc(c.subtitle || "")} · ${esc(c.span)}</p><p style="font-style:italic;max-width:5.5in;margin:18pt auto 0">${esc(c.question)}</p></div></section>
    <section class="pg"><h2>Course Syllabus</h2><div class="sub">${esc(c.disciplines || "")}</div>
      <div class="pcols">
        <div class="blk"><h4>Key Learning Objectives</h4><ol style="padding-left:14pt;margin:0">${li(c.objectives)}</ol></div>
        ${c.weeks.map(w => `<div class="blk"><h4>Week ${esc(w.n)}: ${esc(w.title)}</h4>
          ${w.focus ? `<div><i>Focus:</i> ${esc(w.focus)}</div>` : ""}
          ${(w.lessons || []).length ? `<div><i>Lessons:</i></div><ul>${(w.lessons).map(l => `<li>${esc(l.t)} <span class="muted">(${esc(l.disc)})</span></li>`).join("")}</ul>` : ""}
          ${(w.watch || []).length ? `<div><i>Videos:</i></div><ul>${rli(w.watch)}</ul>` : ""}
          ${(w.listen || []).length ? `<div><i>Podcasts:</i></div><ul>${rli(w.listen)}</ul>` : ""}
          ${(w.read || []).length ? `<div><i>Articles:</i></div><ul>${rli(w.read)}</ul>` : ""}
          ${(w.homework || []).length ? `<div><i>Homework/Project:</i></div><ul>${li(w.homework)}</ul>` : ""}</div>`).join("")}
        <div class="blk"><h4>FINAL EXAM</h4>${(f.documentaries || []).length ? `<div><i>Documentaries:</i></div><ul>${rli(f.documentaries)}</ul>` : ""}
          ${(f.essays || []).length ? `<div><i>Essay questions:</i></div><ol style="padding-left:14pt;margin:0">${li(f.essays)}</ol>` : ""}
          ${(f.fieldTrips || []).length ? `<div><i>Use your new knowledge in the wild:</i></div><ul>${f.fieldTrips.map(t => `<li>${esc(t.name)} <span class="muted">— ${esc(t.where)}</span></li>`).join("")}</ul>` : ""}</div>
      </div></section>
    <section class="pg"><h2>${esc(c.title)} Study Guide</h2><div class="sub">${esc(c.disciplines || "")}</div>
      <div class="pcols">
        <div class="blk"><h4>Key Concepts You Must Know</h4></div>${(g.concepts || []).map(x => `<div class="blk"><b>${esc(x.term)}</b><br>${esc(x.meaning)}</div>`).join("")}
        <h4>Timeline of Major Events</h4>${(g.timeline || []).map(t => `<div class="blk"><b>${esc(t.when)}</b><br>${esc(t.what)}</div>`).join("")}
        <h4>Important People</h4>${(g.people || []).map(x => `<div class="blk"><b>${esc(x.name)}</b><br>${esc(x.did)}</div>`).join("")}
        ${(c.extraCredit || []).length ? `<div class="blk"><h4>Extra Credit Topics</h4><ul>${li(c.extraCredit)}</ul></div>` : ""}
      </div></section>
    ${vocab.length ? `<section class="pg"><h2>Vocabulary Sheet</h2><div class="sub">${vocab.length} terms</div>
      <div class="pcols">${vocab.map(v => `<div class="blk" style="margin-bottom:4pt"><b>${esc(v.term)}</b>${v.meaning ? ` — ${esc(v.meaning)}` : ""}</div>`).join("")}</div></section>` : ""}
    <section class="pg"><h2>${esc(c.title)} Course Material</h2><div class="sub">Books, media, projects</div>
      <div class="pcols">
        <div class="blk"><h4>Books</h4></div>${c.books.map(b => `<div class="blk"><b>${esc(b.title)}</b> by ${esc(b.author)} <span class="muted">(${esc(b.date)} · ${esc(b.kind)})</span><br>${esc(b.note)}</div>`).join("")}
        ${(m.documentaries || []).length ? `<div class="blk"><h4>Documentary Series</h4><ul>${rli(m.documentaries)}</ul></div>` : ""}
        ${(m.channels || []).length ? `<div class="blk"><h4>YouTube Channels</h4><ul>${rli(m.channels)}</ul></div>` : ""}
        ${(m.tools || []).length ? `<div class="blk"><h4>Interactive & Courses</h4><ul>${rli(m.tools)}</ul></div>` : ""}
        ${(f.fieldTrips || []).length ? `<div class="blk"><h4>Seattle Field Trips</h4><ul>${f.fieldTrips.map(t => `<li>${esc(t.name)} <span class="muted">— ${esc(t.why)}</span></li>`).join("")}</ul></div>` : ""}
        ${(p.art || []).length ? `<div class="blk"><h4>Art Projects</h4><ul>${li(p.art)}</ul></div>` : ""}
        ${(p.handsOn || []).length ? `<div class="blk"><h4>Hands-on Projects</h4><ul>${li(p.handsOn)}</ul></div>` : ""}
        ${(p.writing || []).length ? `<div class="blk"><h4>Writing Projects</h4><ul>${li(p.writing)}</ul></div>` : ""}
        ${c.bestCombo ? `<div class="blk"><h4>💡 Best Learning Combo</h4>${esc(c.bestCombo)}</div>` : ""}
      </div></section>`;
  }).join("");
  const back = only ? "" : TRACKS.map(t => {
    const it = trackItems(t.id).filter(i => i.type === "book");
    return `<section class="pg"><h2>${t.icon} ${esc(t.name)}</h2><div class="sub">Seminar class reading list · ${esc(t.desc)}</div>
      <div class="pcols">${COURSES.map(c => { const b = it.filter(i => i.c === c); return b.length ? `<div class="blk"><h4>${esc(c.title)}</h4><ul>${b.map(i => `<li><b>${esc(i.x.title)}</b> — ${esc(i.x.author)}</li>`).join("")}</ul></div>` : ""; }).join("")}</div></section>`;
  }).join("");
  return `<div class="print-root"><div class="no-print row" style="margin-bottom:20px"><button class="btn" onclick="print()">Print / Save as PDF</button><a class="btn ghost" href="#/">← Back to app</a></div>${front}${eras}${back}</div>`;
}

// ── Router ─────────────────────────────────────────────────
function parse() {
  const [, a, b, c] = (location.hash || "#/").split("/");
  if (a === "era" && COURSES.find(x => x.id === b)) return { name: "era", era: b, tab: c };
  if (a === "track" && TR[b]) return { name: "track", track: b };
  if (a === "tracks") return { name: "tracks" };
  if (a === "library") return { name: "library" };
  if (a === "progress") return { name: "progress" };
  if (a === "search") return { name: "search", q: decodeURIComponent(b || "") };
  if (a === "print") return { name: "print", only: b };
  if (a === "print-readings") return { name: "printReadings", only: b };
  if (a === "read" && COURSES.find(x => x.id === b)) { const p = location.hash.split("/"); return { name: "read", era: b, wi: +p[3], i: +p[4] }; }
  return { name: "home" };
}
let lastRoute = "";
function render(keepScroll) {
  const r = parse();
  if (r.name === "printReadings") { $app.innerHTML = printReadings(r.only); document.title = "Chronological Interdisciplinary Academy Readings"; return; }
  if (r.name === "print") { $app.innerHTML = printLayout(r.only); document.title = "Chronological Interdisciplinary Academy Curriculum"; return; }
  const c = COURSES.find(x => x.id === r.era);
  const content = { home, tracks: tracksPage, library, progress: progressPage,
    era: () => era(c, r.tab), read: () => readerPage(c, r.wi, r.i), track: () => trackPage(TR[r.track]), search: () => search(r.q) }[r.name]();
  const y = scrollY;
  $app.innerHTML = shell(r, content);
  document.title = (c ? c.title + " · " : "") + "Chronological Interdisciplinary Academy";
  const routeKey = location.hash.replace(/\/(syllabus|reading|study|exam|projects|notes)$/, "");
  if (keepScroll || routeKey === lastRoute && r.name !== "search") scrollTo(0, y); else scrollTo(0, 0);
  lastRoute = routeKey;
  if (r.name === "search") { const s = document.getElementById("search"); s.focus(); s.setSelectionRange(s.value.length, s.value.length); }
}
addEventListener("hashchange", () => render());

// ── Events ─────────────────────────────────────────────────
$app.addEventListener("change", e => {
  const t = e.target;
  if (t.matches("input[data-key]")) { t.checked ? done[t.dataset.key] = true : delete done[t.dataset.key]; save(); render(true); }
  if (t.id === "import" && t.files[0]) {
    t.files[0].text().then(txt => { const d = JSON.parse(txt); done = d.progress || {}; notes = d.notes || {}; save(); saveNotes(); render(); alert("Progress restored."); })
      .catch(() => alert("That file couldn't be read."));
  }
});
let searchTimer;
$app.addEventListener("input", e => {
  if (e.target.id === "search") { clearTimeout(searchTimer); const v = e.target.value; searchTimer = setTimeout(() => { location.hash = v.trim() ? "#/search/" + enc(v) : "#/"; }, 250); }
  if (e.target.id === "notes") { notes[e.target.dataset.era] = e.target.value; saveNotes(); document.getElementById("saved").textContent = "Saved " + new Date().toLocaleTimeString(); }
});
$app.addEventListener("click", e => {
  const t = e.target.closest("button, #menu, #flashcard"); if (!t) return;
  if (t.id === "menu") return document.getElementById("side").classList.toggle("open");
  if (t.dataset.bookfilter) { bookFilter = t.dataset.bookfilter; return render(true); }
  if (t.dataset.lib) { const [k, v] = t.dataset.lib.split(":"); lib[k] = v; return render(true); }
  if (t.id === "flashcard") { flash.back = !flash.back; return render(true); }
  if (t.dataset.flash) {
    const n = flash.order.length, a = t.dataset.flash;
    if (a === "flip") flash.back = !flash.back;
    if (a === "next") { flash.i = (flash.i + 1) % n; flash.back = false; }
    if (a === "prev") { flash.i = (flash.i - 1 + n) % n; flash.back = false; }
    if (a === "shuffle") { flash.order.sort(() => Math.random() - .5); flash.i = 0; flash.back = false; }
    return render(true);
  }
  if (t.id === "export") {
    const blob = new Blob([JSON.stringify({ progress: done, notes, saved: new Date().toISOString() }, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "academy-progress-backup.json"; a.click();
  }
});
document.addEventListener("keydown", e => {
  if (!document.getElementById("flashcard") || e.target.matches("input, textarea")) return;
  const map = { ArrowRight: "next", ArrowLeft: "prev", " ": "flip" };
  if (map[e.key]) { e.preventDefault(); document.querySelector(`[data-flash="${map[e.key]}"]`)?.click(); }
});

render();
})();
