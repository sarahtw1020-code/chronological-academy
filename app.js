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
const APP_VERSION = (() => { const m = document.querySelector('meta[name="app-version"]'); if (!m) return ""; const d = new Date(m.content); return isNaN(d) ? "" : d.toLocaleString(undefined, { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" }); })();
function shell(route, content) {
  const nav = COURSES.map(c => `<a href="#/era/${c.id}" class="${route.era === c.id ? "on" : ""}"><span class="n">${c.n}</span><span>${esc(c.title)}</span><span class="mini"><i style="width:${coursePct(c)}%"></i></span></a>`).join("");
  const link = (h, t, on) => `<a href="${h}" class="${on ? "on" : ""}">${t}</a>`;
  return `<div class="shell">
    <aside class="side" id="side">
      <a class="brand" href="#/">Chronological<br>Interdisciplinary<br>Academy</a>
      <nav>
        ${link("#/", "Home & Timeline", route.name === "home")}
        ${link("#/timeline", "Timeline of Everything", route.name === "timeline")}
        ${link("#/people", "People", route.name === "people" || route.name === "person")}
        ${link("#/authors", "Author Studies", route.name === "authors" || route.name === "author")}
        ${link("#/tracks", "Seminar Classes", route.name === "tracks" || route.name === "track")}
        ${link("#/library", "Library", route.name === "library")}
        ${link("#/testing", "Testing", route.name === "testing" || route.name === "test")}
        ${link("#/progress", "Progress & Backup", route.name === "progress")}
      </nav>
      <h4>Eras</h4>
      <nav>${nav}</nav>
      ${APP_VERSION ? `<div class="ver">Updated ${esc(APP_VERSION)}</div>` : ""}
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
const TABS = [["syllabus", "Syllabus"], ["reading", "Reading List"], ["study", "Study Guide"], ["exam", "Final Exam"], ["tests", "Tests"], ["projects", "Projects & Materials"], ["notes", "My Notes"]];
function era(c, tab) {
  tab = tab || "syllabus";
  const i = COURSES.indexOf(c), prev = COURSES[i - 1], next = COURSES[i + 1];
  const body = { syllabus, reading, study, exam, tests: testsTab, projects, notes: notesTab }[tab](c);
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
function printTimeline() {
  const items = tlItems(), byEra = {};
  items.forEach(it => (byEra[it.era] = byEra[it.era] || []).push(it));
  const plain = h => h.replace(/<[^>]+>/g, "");
  const tlRows = COURSES.filter(c => byEra[c.id]).map(c => `
    <section class="pg divider"><div><h1>${esc(c.title)}</h1><p class="muted">${esc(c.span)}</p></div></section>
    <section class="pg"><div class="pcols2 ptl">${byEra[c.id].sort((a, b) => a.y - b.y || (a.type === "event" ? -1 : 1)).map(it =>
      `<div class="ptl-row ptl-${it.type}"><b>${esc(fmtYear(it.y, it.p?.approx))}</b> ${TL_ICON[it.type]} ${it.type === "book" ? `<i>${esc(it.b.title)}</i> by ${esc(it.b.author)}` : esc(plain(it.html))}${it.p ? ` — ${esc(it.p.office || it.p.role)}` : ""}</div>`).join("")}</div></section>`).join("");
  const ppl = COURSES.filter(c => PEOPLE.some(p => p.era === c.id)).map(c => `
    <section class="pg"><h2>People of the ${esc(c.title)}</h2><div class="sub">${esc(c.span)}</div><div class="pcols2">
    ${PEOPLE.filter(p => p.era === c.id).sort((a, b) => a.born - b.born).map(p => `<div class="blk pperson"><h4>${esc(p.name)} <span class="muted" style="font-weight:400">${esc(lifespan(p))}</span></h4>
      <div class="muted" style="font-size:8pt">${esc(p.office || p.role)}${p.region ? " · " + esc(p.region) : ""}</div>
      <p>${esc(p.bio)}</p>${(p.facts || []).length ? `<ul>${p.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
      ${p.project ? `<p><b>Project:</b> ${esc(p.project)}</p>` : ""}${p.read ? `<p><b>Read:</b> ${esc(p.read)}</p>` : ""}</div>`).join("")}</div></section>`).join("");
  return `<div class="print-root"><div class="no-print row" style="margin-bottom:20px"><button class="btn" onclick="print()">Print / Save as PDF</button><a class="btn ghost" href="#/timeline">← Back to app</a></div>
    <section class="pg cover"><div class="display">The Timeline<br>of Everything</div>
      <p class="muted">Chronological Interdisciplinary Academy</p>
      <p class="muted">${items.length} entries · ${PEOPLE.length} people · ${EVENTS.length} events · from the Big Bang to ${new Date().getFullYear()}</p></section>
    <section class="pg"><h2>How to read this timeline</h2><div class="pcols2"><p>Every person (👤, placed at their birth), event (◆), Bible-tradition entry (✡︎) and book (📖, placed when it was written) in the Academy, era by era, in one continuous line.</p>
      <p>The Bible lane follows the traditional biblical chronology (for example Archbishop James Ussher's 1650 date of 4004 BC for Creation and Adam and Eve), and each entry notes what historians and archaeologists know.</p>
      <p>Dates with “c.” are approximate. BC years count down to AD 1; there is no year 0. Very ancient dates are given as “years ago”.</p>
      <p>After the timeline, every person has a short profile with the nitty-gritty details, a project and a book to read.</p></div></section>
    ${tlRows}
    <section class="pg divider"><div><h1>People</h1><p class="muted">Get to know them</p></div></section>
    ${ppl}</div>`;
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
    <div><span class="t">${COMPANIONS[b.title] ? `<a href="#/book/${enc(b.title)}" style="text-decoration:none">${esc(b.title)}</a> <a class="chip" href="#/book/${enc(b.title)}">guide</a>` : esc(b.title)}</span><span class="kind ${esc(b.kind)}">${esc(b.kind)}</span></div>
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

// ── Timeline of Everything, People & Book companions ──────────
const ERA_IDX = Object.fromEntries(COURSES.map((c, i) => [c.id, i]));
const CBYID = Object.fromEntries(COURSES.map(c => [c.id, c]));
const PBYID = Object.fromEntries(PEOPLE.map(p => [p.id, p]));
const gotKey = id => `person|${id}`;
function fmtYear(y, approx) {
  if (y === null || y === undefined) return "";
  const a = Math.abs(y), c = approx ? "c. " : "";
  if (y <= -1e9) return `${(a / 1e9).toFixed(a % 1e9 ? 2 : 0).replace(/\.?0+$/, "")} billion years ago`;
  if (y <= -1e6) return `${(a / 1e6).toFixed(a % 1e6 ? 1 : 0).replace(/\.0$/, "")} million years ago`;
  if (y <= -20000) return `${Math.round(a / 1000).toLocaleString()},000 years ago`;
  if (y < 0) return `${c}${a >= 10000 ? a.toLocaleString() : a} BC`;
  if (y < 1000) return `${c}AD ${y}`;
  return `${c}${y}`;
}
const lifespan = p => `${fmtYear(p.born, p.approx)} – ${p.died === null || p.died === undefined ? "present" : fmtYear(p.died, p.approx).replace(/^c\. /, "")}`;
function bookYear(b) {
  const co = COMPANIONS[b.title]; if (co && Number.isFinite(co.year)) return co.year;
  const s = String(b.date || ""), bc = /\bBCE?\b/.test(s);
  const cent = s.match(/(\d{1,2})(st|nd|rd|th)[–-]?(?:\d{1,2}(?:st|nd|rd|th))?\s*c\./);
  if (cent) { const n = +cent[1], y = (n - 1) * 100 + 50; return bc ? -y : y; }
  const m = s.match(/(\d{1,4})/); if (!m || /ed\./.test(s) && !/\d{4}/.test(s)) return null;
  const n = +s.match(/\d{4}/)?.[0] || +m[1];
  return bc ? -n : n;
}
let ALLBOOKS = null;
function allBooks() {           // every book: curriculum books + companions not in the curriculum
  if (ALLBOOKS) return ALLBOOKS;
  const out = [], seen = new Set();
  COURSES.forEach(c => c.books.forEach((b, i) => { if (seen.has(b.title)) return; seen.add(b.title); out.push({ title: b.title, author: b.author, y: bookYear(b), era: c.id, key: `${c.id}|b${i}`, kind: b.kind }); }));
  Object.entries(COMPANIONS).forEach(([t, co]) => { if (!seen.has(t)) { seen.add(t); out.push({ title: t, author: co.author, y: co.year, era: co.era, key: null, kind: co.kind }); } });
  return (ALLBOOKS = out);
}
const bookHref = t => `#/book/${enc(t)}`;
const personLink = p => `<a href="#/person/${enc(p.id)}">${esc(p.name)}</a>`;

let tl = { show: "all", q: "" };
const TL_KINDS = [["all", "Everything"], ["people", "People"], ["president", "Presidents"], ["women", "Women"], ["writer", "Writers"], ["events", "Events"], ["books", "Books"], ["bible", "Bible"]];
function tlItems() {
  const items = [];
  EVENTS.forEach(e => items.push({ y: e.y, era: e.era, type: e.kind === "bible" ? "bible" : "event", kind: e.kind, html: esc(e.label), sub: e.region || "", text: e.label + " " + (e.region || "") }));
  PEOPLE.forEach(p => items.push({ y: p.born, era: p.era, type: "person", p, html: `${personLink(p)} <span class="muted">(${esc(lifespan(p))})</span>`, sub: p.office || p.role, text: [p.name, p.role, p.region, p.office, (p.tags || []).join(" ")].join(" ") }));
  allBooks().forEach(b => b.y !== null && items.push({ y: b.y, era: b.era, type: "book", b, html: `<a href="${bookHref(b.title)}"><i>${esc(b.title)}</i></a> <span class="muted">by ${esc(b.author)}</span>`, sub: "", text: b.title + " " + b.author }));
  return items;
}
function tlPass(it) {
  const s = tl.show, tags = it.p ? it.p.tags || [] : [];
  if (s === "people" && it.type !== "person") return false;
  if (s === "president" && !tags.includes("president")) return false;
  if (s === "women" && !tags.includes("women") && !tags.includes("first-lady")) return false;
  if (s === "writer" && !(tags.includes("writer") || it.type === "book")) return false;
  if (s === "events" && it.type !== "event") return false;
  if (s === "books" && it.type !== "book") return false;
  if (s === "bible" && !(it.type === "bible" || tags.includes("bible"))) return false;
  if (tl.q && !it.text.toLowerCase().includes(tl.q.toLowerCase())) return false;
  return true;
}
const TL_ICON = { person: "👤", event: "◆", bible: "✡︎", book: "📖" };
function timelinePage() {
  const all = tlItems(), items = all.filter(tlPass);
  const byEra = {}; items.forEach(it => (byEra[it.era] = byEra[it.era] || []).push(it));
  const body = COURSES.filter(c => byEra[c.id]).map(c => {
    const rows = byEra[c.id].sort((a, b) => a.y - b.y || (a.type === "event" ? -1 : 1));
    return `<section class="tl-era" id="tl-${c.id}"><h2><a href="#/era/${c.id}" style="text-decoration:none">${String(c.n).padStart(2, "0")} · ${esc(c.title)}</a> <span class="muted" style="font-size:14px">${esc(c.span)}</span></h2>
      ${rows.map(it => `<div class="tl-row tl-${it.type}${it.p && done[gotKey(it.p.id)] ? " got" : ""}"><div class="tl-y">${esc(fmtYear(it.y, it.p?.approx))}</div><div class="tl-i">${TL_ICON[it.type]}</div><div class="tl-t">${it.html}${it.sub ? `<div class="desc">${esc(it.sub)}</div>` : ""}</div></div>`).join("")}</section>`;
  }).join("");
  const nP = PEOPLE.length, nG = PEOPLE.filter(p => done[gotKey(p.id)]).length;
  return `<div class="kicker">${nP} people · ${EVENTS.length} events · ${allBooks().length} books · you've gotten to know ${nG}</div>
  <h1 class="era">Timeline of Everything</h1>
  <p class="lede muted">From the Big Bang to today in one line: every person, event and book in its place. Tap a name to get to know them. The ✡︎ Bible lane follows the traditional biblical chronology (e.g. Archbishop Ussher's 4004 BC for Adam and Eve), with notes on what historians and archaeologists know.</p>
  <div class="filters">${TL_KINDS.map(([k, t]) => `<button data-tl="${k}" class="${tl.show === k ? "on" : ""}">${t}</button>`).join("")}</div>
  <input class="search" id="tlq" type="search" placeholder="Filter the timeline (e.g. Cleopatra, Lincoln, Austen, plague)…" value="${esc(tl.q)}" style="width:100%;margin-bottom:10px">
  <div class="filters tl-jump">${COURSES.filter(c => byEra[c.id]).map(c => `<a class="pill" href="javascript:void 0" data-jump="tl-${c.id}">${c.n}. ${esc(c.title)}</a>`).join("")}</div>
  <p class="muted">${plural(items.length, "entry")} · <a href="#/print-timeline">printable version (PDF)</a></p>
  ${body || `<p class="empty">Nothing matches.</p>`}`;
}

let ppl = { tag: "all" };
const PPL_TAGS = [["all", "Everyone"], ["president", "Presidents"], ["women", "Women"], ["ruler", "Rulers"], ["writer", "Writers"], ["scientist", "Scientists"], ["philosopher", "Philosophers"], ["religious", "Religious"], ["bible", "Bible"], ["artist", "Artists"], ["musician", "Musicians"], ["activist", "Activists"], ["military", "Military"], ["explorer", "Explorers"], ["inventor", "Inventors"], ["entertainer", "Entertainers"]];
function peoplePage() {
  const list = PEOPLE.filter(p => ppl.tag === "all" || (p.tags || []).includes(ppl.tag) || ppl.tag === "women" && (p.tags || []).includes("first-lady"));
  const byEra = {}; list.forEach(p => (byEra[p.era] = byEra[p.era] || []).push(p));
  const nG = PEOPLE.filter(p => done[gotKey(p.id)]).length;
  return `<div class="kicker">${nG} of ${PEOPLE.length} gotten to know</div><h1 class="era">People</h1>
  <p class="lede muted">Get to know the people of history: who they were, the nitty-gritty details, and a project for each. Check them off as you go.</p>
  <div class="filters">${PPL_TAGS.map(([k, t]) => `<button data-ppl="${k}" class="${ppl.tag === k ? "on" : ""}">${t}</button>`).join("")}</div>
  ${COURSES.filter(c => byEra[c.id]).map(c => `<h2 style="font-size:20px">${esc(c.title)} <span class="muted" style="font-size:14px">${esc(c.span)}</span></h2>
    <div class="ppl-grid">${byEra[c.id].sort((a, b) => a.born - b.born).map(p => `<div class="item ${done[gotKey(p.id)] ? "done" : ""}">${check(gotKey(p.id))}<div class="body"><a class="ttl" href="#/person/${enc(p.id)}">${esc(p.name)}</a> <span class="disc">${esc(lifespan(p))}</span><div class="desc">${esc(p.office || p.role)}</div></div></div>`).join("")}</div>`).join("") || `<p class="empty">No one with that tag yet.</p>`}`;
}
function personPage(id) {
  const p = PBYID[id]; if (!p) return `<p class="empty">Person not found. <a href="#/people">All people</a></p>`;
  const end = p.died === null || p.died === undefined ? new Date().getFullYear() : p.died;
  const overlap = PEOPLE.filter(o => o !== p && o.born <= end && (o.died === null || o.died === undefined ? 9999 : o.died) >= p.born)
    .sort((a, b) => Math.abs(a.born - p.born) - Math.abs(b.born - p.born)).slice(0, 18).sort((a, b) => a.born - b.born);
  const evs = EVENTS.filter(e => e.y >= p.born && e.y <= end).sort((a, b) => a.y - b.y);
  const books = allBooks().filter(b => b.y !== null && b.y >= p.born && b.y <= end && b.y > -1e5);
  const byThem = allBooks().filter(b => b.author && p.name && b.author.toLowerCase().includes(p.name.split(" ").slice(-1)[0].toLowerCase()) && b.author.toLowerCase().includes(p.name.split(" ")[0].toLowerCase()));
  const c = CBYID[p.era], key = gotKey(p.id);
  return `<article class="reader">
    <div class="kicker">${c ? `<a href="#/era/${c.id}" style="text-decoration:none">Era ${c.n} · ${esc(c.title)}</a> · ` : ""}${esc(p.region || "")}</div>
    <h1 class="era" style="margin-bottom:4px">${esc(p.name)}</h1>
    <p class="muted" style="margin-top:0">${esc(lifespan(p))} · ${esc(p.office || p.role)}</p>
    <p>${(p.tags || []).map(t => `<span class="kind">${esc(t)}</span>`).join(" ")}</p>
    <div class="item ${done[key] ? "done" : ""}" style="margin:8px 0 18px">${check(key)}<div class="body"><span class="ttl">I've gotten to know ${esc(p.name.split(" ")[0])}</span></div></div>
    ${authorOf(p.id) ? `<div class="callout" style="margin-bottom:14px">📚 There's a full <a href="#/author/${enc(authorOf(p.id).id)}"><b>${esc(p.name)} Author Study</b></a>: their bookshelf, every major work, a study plan and projects.</div>` : ""}
    <p>${esc(p.bio)}</p>
    ${(p.facts || []).length ? `<h2>The nitty-gritty</h2><ul>${p.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
    ${p.project ? `<h2>Project</h2><div class="callout">${esc(p.project)}</div>` : ""}
    ${p.read ? `<h2>Read</h2><p>${esc(p.read)}</p>` : ""}
    ${byThem.length ? `<h2>Their books in the curriculum</h2><ul>${byThem.map(b => `<li><a href="${bookHref(b.title)}"><i>${esc(b.title)}</i></a> (${esc(fmtYear(b.y))})</li>`).join("")}</ul>` : ""}
    ${overlap.length ? `<h2>Alive at the same time</h2><p class="muted">People whose lives overlapped with ${esc(p.name.split(" ")[0])}'s.</p><div class="ppl-grid">${overlap.map(o => `<div>${personLink(o)} <span class="disc">${esc(lifespan(o))}</span></div>`).join("")}</div>` : ""}
    ${evs.length ? `<h2>What happened in their lifetime</h2>${evs.slice(0, 30).map(e => `<div class="tl-row tl-event"><div class="tl-y">${esc(fmtYear(e.y))}</div><div class="tl-i">${e.kind === "bible" ? "✡︎" : "◆"}</div><div class="tl-t">${esc(e.label)}</div></div>`).join("")}` : ""}
    ${books.length ? `<h2>Books written in their lifetime</h2><p>${books.slice(0, 40).map(b => `<a href="${bookHref(b.title)}"><i>${esc(b.title)}</i></a> (${esc(fmtYear(b.y))})`).join(" · ")}</p>` : ""}
    <div class="row" style="margin-top:30px"><a class="btn ghost" href="#/people">← All people</a><a class="btn ghost" href="#/timeline">Timeline →</a></div>
  </article>`;
}
function bookPage(title) {
  const co = COMPANIONS[title], b = allBooks().find(x => x.title === title);
  if (!co && !b) return `<p class="empty">Book not found. <a href="#/library">Library</a></p>`;
  const author = co?.author || b?.author || "", y = co?.year ?? b?.y, c = CBYID[co?.era || b?.era];
  const auth = PEOPLE.find(p => author && author.toLowerCase().includes(p.name.split(" ").slice(-1)[0].toLowerCase()) && author.toLowerCase().includes(p.name.split(" ")[0].toLowerCase()));
  const near = y !== null && y !== undefined && y > -1e5 ? EVENTS.filter(e => Math.abs(e.y - y) <= Math.max(10, Math.abs(y) > 1000 ? 10 : 50)).sort((a, b) => a.y - b.y).slice(0, 10) : [];
  const L = (h, v) => v ? `<h2>${h}</h2><p>${esc(v)}</p>` : "";
  return `<article class="reader">
    <div class="kicker">${c ? `<a href="#/era/${c.id}/reading" style="text-decoration:none">Era ${c.n} · ${esc(c.title)}</a> · ` : ""}${esc(co?.kind || b?.kind || "")}</div>
    <h1 class="era" style="margin-bottom:4px"><i>${esc(title)}</i></h1>
    <p class="muted" style="margin-top:0">${auth ? personLink(auth) : esc(author)}${y !== null && y !== undefined ? " · " + esc(fmtYear(y)) : ""}${co?.setting ? " · Set in " + esc(co.setting) : ""}</p>
    ${b?.key ? `<div class="item ${done[b.key] ? "done" : ""}" style="margin:8px 0 18px">${check(b.key)}<div class="body"><span class="ttl">I've read this</span></div></div>` : ""}
    ${(() => { const st = studiesFor(title), al = a => `<a href="#/author/${enc(a.id)}">${esc(a.name)}</a>`, and = xs => xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + " and " + xs[xs.length - 1];
      const own = st.filter(a => (a.works || []).some(w => w.title === title)), shelf = st.filter(a => !own.includes(a));
      return (own.length ? `<p>📚 Part of the ${and(own.map(al))} Author Study.</p>` : "") + (shelf.length ? `<p>📖 On the bookshelf of ${and(shelf.map(al))}: a book they read and loved.</p>` : ""); })()}
    ${co ? `${L("What it's about", co.summary)}${L("When and why it was written", co.context)}
      ${(co.themes || []).length ? `<h2>Themes</h2><p>${co.themes.map(t => `<span class="chip">${esc(t)}</span>`).join(" ")}</p>` : ""}
      ${L("About the author", co.author_bio)}
      ${(co.facts || []).length ? `<h2>The nitty-gritty</h2><ul>${co.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
      ${(co.discussion || []).length ? `<h2>Discussion questions</h2><ol>${co.discussion.map(f => `<li>${esc(f)}</li>`).join("")}</ol>` : ""}
      ${co.project ? `<h2>Project</h2><div class="callout">${esc(co.project)}</div>` : ""}
      ${L("Connects to", co.pairs_with)}` : `<p class="empty">No companion guide for this book yet.</p>`}
    ${near.length ? `<h2>Meanwhile in the world</h2>${near.map(e => `<div class="tl-row tl-event"><div class="tl-y">${esc(fmtYear(e.y))}</div><div class="tl-i">◆</div><div class="tl-t">${esc(e.label)}</div></div>`).join("")}` : ""}
    <div class="row" style="margin-top:30px"><a class="btn ghost" href="#/library">← Library</a><a class="btn ghost" href="#/timeline">Timeline →</a></div>
  </article>`;
}

// ── Author Studies ────────────────────────────────────────
const ABYID = Object.fromEntries(AUTHORS.map(a => [a.id, a]));
const authorKey = id => `author|${id}`;
const shelfKey = (id, t) => `shelf|${id}|${t}`;
const planKey = (id, n) => `astudy|${id}|w${n}`;
const authorOf = person => AUTHORS.find(a => a.person === person || (a.also || []).includes(person));
const studiesFor = title => AUTHORS.filter(a => (a.works || []).some(w => w.title === title) || (a.bookshelf?.items || []).some(b => b.title === title));
const paras = s => String(s || "").split(/\n\s*\n/).map(x => `<p>${esc(x.trim())}</p>`).join("");
const bookLink = t => (COMPANIONS[t] || allBooks().some(b => b.title === t)) ? `<a href="${bookHref(t)}"><i>${esc(t)}</i></a>` : `<i>${esc(t)}</i>`;
function authorPct(a) {
  const keys = [...(a.works || []).map(w => allBooks().find(b => b.title === w.title)?.key).filter(Boolean), ...(a.study_plan || []).map(w => planKey(a.id, w.week))];
  return keys.length ? Math.round(100 * keys.filter(k => done[k]).length / keys.length) : 0;
}
function authorsPage() {
  const list = [...AUTHORS].sort((a, b) => (PBYID[a.person]?.born ?? 0) - (PBYID[b.person]?.born ?? 0));
  const nD = AUTHORS.filter(a => done[authorKey(a.id)]).length;
  return `<div class="kicker">${AUTHORS.length} author studies · ${nD} completed</div><h1 class="era">Author Studies</h1>
  <p class="lede muted">Get to know the great writers the way Rebecca Romney gets to know Jane Austen in <i>Jane Austen's Bookshelf</i>: what they read and loved, their life, every major book with a guide, the places to visit, and projects to get into the nitty-gritty.</p>
  <div class="auth-grid">${list.map(a => { const p = PBYID[a.person]; return `<a class="auth-card ${done[authorKey(a.id)] ? "done" : ""}" href="#/author/${enc(a.id)}">
    <div class="auth-name">${esc(a.name)}</div><div class="muted">${(a.also || []).length ? esc(fmtYear(p?.born)) + "–" + esc(fmtYear(Math.max(...[a.person, ...a.also].map(x => PBYID[x]?.died || 0)))) : p ? esc(lifespan(p)) : ""}${p?.region ? " · " + esc(p.region) : ""}</div>
    <div class="desc">${esc(a.tagline || "")}</div><div class="mini" style="margin-top:8px"><i style="width:${authorPct(a)}%"></i></div>
    <div class="muted" style="font-size:12px">${(a.works || []).length} works · ${(a.bookshelf?.items || []).length} on their bookshelf${done[authorKey(a.id)] ? " · ✓ completed" : ""}</div></a>`; }).join("")}</div>`;
}
function authorPage(id) {
  const a = ABYID[id]; if (!a) return `<p class="empty">Author study not found. <a href="#/authors">All author studies</a></p>`;
  const p = PBYID[a.person], c = CBYID[a.era], key = authorKey(a.id), sh = a.bookshelf || {};
  const L = (h, v) => v ? `<h2>${h}</h2>${paras(v)}` : "";
  const link = x => ABYID[x] ? `<a href="#/author/${enc(x)}">${esc(ABYID[x].name)}</a>` : PBYID[x] ? personLink(PBYID[x]) : esc(x);
  return `<article class="reader">
    <div class="kicker"><a href="#/authors" style="text-decoration:none">Author Study</a>${c ? ` · <a href="#/era/${c.id}" style="text-decoration:none">Era ${c.n} · ${esc(c.title)}</a>` : ""}</div>
    <h1 class="era" style="margin-bottom:4px">${esc(a.name)}</h1>
    <p class="muted" style="margin-top:0">${(a.also || []).length ? [a.person, ...a.also].map(x => PBYID[x]).filter(Boolean).map(q => `${personLink(q)} (${esc(lifespan(q))})`).join(" · ") : p ? `${esc(lifespan(p))} · ${personLink(p)}'s profile` : ""}</p>
    <p class="lede">${esc(a.tagline || "")}</p>
    <div class="item ${done[key] ? "done" : ""}" style="margin:8px 0 18px">${check(key)}<div class="body"><span class="ttl">I've completed the ${esc(a.name)} author study</span> <span class="disc">${authorPct(a)}% of works and study weeks done</span></div></div>
    ${L("Why read " + esc(a.name.split(" ").slice(-1)[0]), a.why)}
    ${a.start_here ? `<h2>Start here</h2><div class="callout">${paras(a.start_here)}</div>` : ""}
    ${(a.study_plan || []).length ? `<h2>Study plan</h2>${a.study_plan.map(w => { const k = planKey(a.id, w.week); return `<div class="item ${done[k] ? "done" : ""}">${check(k)}<div class="body"><span class="ttl">Week ${esc(w.week)}: ${esc(w.read)}</span><div class="desc">${esc(w.do)}</div></div></div>`; }).join("")}` : ""}
    ${(a.works || []).length ? `<h2>The works</h2>${a.works.map(w => { const b = allBooks().find(x => x.title === w.title); return `<div class="item ${b?.key && done[b.key] ? "done" : ""}">${b?.key ? check(b.key) : `<span style="width:18px;display:inline-block"></span>`}<div class="body">${bookLink(w.title)} <span class="disc">${esc(fmtYear(w.year))}</span>${COMPANIONS[w.title] ? ` <a class="chip" href="${bookHref(w.title)}">guide</a>` : ""}<div class="desc">${esc(w.note || "")}</div></div></div>`; }).join("")}` : ""}
    ${(sh.items || []).length ? `<h2>${esc(a.name.split(" ").slice(-1)[0])}'s Bookshelf</h2>${paras(sh.intro)}${sh.source ? `<p class="muted"><b>Go deeper:</b> ${esc(sh.source)}</p>` : ""}
      ${sh.items.map(b => { const k = shelfKey(a.id, b.title); return `<div class="item ${done[k] ? "done" : ""}">${check(k)}<div class="body">${bookLink(b.title)} <span class="disc">${esc(b.author || "")}${b.year !== undefined && b.year !== null ? " · " + esc(fmtYear(b.year)) : ""}</span><div class="desc">${esc(b.why || "")}</div>${b.evidence ? `<div class="desc muted" style="font-size:12px">How we know: ${esc(b.evidence)}</div>` : ""}</div></div>`; }).join("")}` : ""}
    ${(a.life || []).length ? `<h2>Life, year by year</h2>${a.life.map(e => `<div class="tl-row tl-event"><div class="tl-y">${esc(fmtYear(e.y))}</div><div class="tl-i">◆</div><div class="tl-t">${esc(e.text)}</div></div>`).join("")}` : ""}
    ${(a.nitty_gritty || []).length ? `<h2>The nitty-gritty</h2><ul>${a.nitty_gritty.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
    ${(a.myths || []).length ? `<h2>Myth check</h2>${a.myths.map(m => `<p><b>Myth:</b> ${esc(m.myth)}<br><b>Truth:</b> ${esc(m.truth)}</p>`).join("")}` : ""}
    ${(a.projects || []).length ? `<h2>Projects</h2>${a.projects.map(x => `<div class="callout" style="margin-bottom:10px"><b>${esc(x.title)}</b><br>${esc(x.how)}</div>`).join("")}` : ""}
    ${(a.places || []).length ? `<h2>Places to visit</h2><ul>${a.places.map(x => `<li><b>${esc(x.name)}</b>${x.where ? `, ${esc(x.where)}` : ""}: ${esc(x.why)}</li>`).join("")}</ul>` : ""}
    ${(a.connections || []).length ? `<h2>In conversation with</h2><ul>${a.connections.map(x => `<li>${link(x.author)}: ${esc(x.text)}</li>`).join("")}</ul>` : ""}
    ${(a.read_about || []).length ? `<h2>Read about them</h2><ul>${a.read_about.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    ${(a.watch || []).length ? `<h2>Watch and listen</h2><ul>${a.watch.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    <div class="row" style="margin-top:30px"><a class="btn ghost" href="#/authors">← All author studies</a>${p ? `<a class="btn ghost" href="#/person/${enc(p.id)}">${esc(p.name)}'s profile →</a>` : ""}</div>
  </article>`;
}
function printAuthors() {
  const list = [...AUTHORS].sort((a, b) => (PBYID[a.person]?.born ?? 0) - (PBYID[b.person]?.born ?? 0));
  const P = v => paras(v);
  return `<div class="print-root"><div class="no-print row" style="margin-bottom:20px"><button class="btn" onclick="print()">Print / Save as PDF</button><a class="btn ghost" href="#/authors">← Back to app</a></div>
    <section class="pg cover"><div class="display">Author<br>Studies</div><p class="muted">Chronological Interdisciplinary Academy</p><p class="muted">${list.map(a => esc(a.name)).join(" · ")}</p></section>
    ${list.map(a => { const p = PBYID[a.person], sh = a.bookshelf || {}; return `
    <section class="pg divider"><div><h1>${esc(a.name)}</h1><p class="muted">${p ? esc(lifespan(p)) : ""}</p><p class="muted">${esc(a.tagline || "")}</p></div></section>
    <section class="pg"><div class="pcols2 pauthor">
      <h3>Why read them</h3>${P(a.why)}${a.start_here ? `<h3>Start here</h3>${P(a.start_here)}` : ""}
      ${(a.study_plan || []).length ? `<h3>Study plan</h3><ol>${a.study_plan.map(w => `<li><b>${esc(w.read)}</b>: ${esc(w.do)}</li>`).join("")}</ol>` : ""}
      <h3>The works</h3><ul>${(a.works || []).map(w => `<li><i>${esc(w.title)}</i> (${esc(fmtYear(w.year))}): ${esc(w.note || "")}</li>`).join("")}</ul>
      <h3>Their bookshelf</h3>${P(sh.intro)}${sh.source ? `<p><b>Go deeper:</b> ${esc(sh.source)}</p>` : ""}<ul>${(sh.items || []).map(b => `<li><i>${esc(b.title)}</i>${b.author ? `, ${esc(b.author)}` : ""}: ${esc(b.why || "")}${b.evidence ? ` <span class="muted">(${esc(b.evidence)})</span>` : ""}</li>`).join("")}</ul>
      <h3>Life, year by year</h3><ul>${(a.life || []).map(e => `<li><b>${esc(fmtYear(e.y))}</b> ${esc(e.text)}</li>`).join("")}</ul>
      ${(a.nitty_gritty || []).length ? `<h3>The nitty-gritty</h3><ul>${a.nitty_gritty.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
      ${(a.myths || []).length ? `<h3>Myth check</h3>${a.myths.map(m => `<p><b>Myth:</b> ${esc(m.myth)} <b>Truth:</b> ${esc(m.truth)}</p>`).join("")}` : ""}
      ${(a.projects || []).length ? `<h3>Projects</h3>${a.projects.map(x => `<p><b>${esc(x.title)}.</b> ${esc(x.how)}</p>`).join("")}` : ""}
      ${(a.places || []).length ? `<h3>Places to visit</h3><ul>${a.places.map(x => `<li><b>${esc(x.name)}</b>${x.where ? `, ${esc(x.where)}` : ""}: ${esc(x.why)}</li>`).join("")}</ul>` : ""}
      ${(a.connections || []).length ? `<h3>In conversation with</h3><ul>${a.connections.map(x => `<li><b>${esc(ABYID[x.author]?.name || PBYID[x.author]?.name || x.author)}</b>: ${esc(x.text)}</li>`).join("")}</ul>` : ""}
      ${(a.read_about || []).length ? `<h3>Read about them</h3><ul>${a.read_about.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    </div></section>`; }).join("")}</div>`;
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
  const extra = [];
  AUTHORS.forEach(a => test(a.name, a.tagline, a.why) && extra.push(["Author Study", a.name, a.tagline, "#/author/" + enc(a.id)]));
  PEOPLE.forEach(p => test(p.name, p.role, p.bio, p.office, (p.facts || []).join(" ")) && extra.push(["Person · " + lifespan(p), p.name, p.office || p.role, "#/person/" + enc(p.id)]));
  Object.entries(COMPANIONS).forEach(([t, co]) => test(t, co.author, co.summary, (co.themes || []).join(" ")) && extra.push(["Book guide · " + fmtYear(co.year), t + " — " + co.author, co.summary, "#/book/" + enc(t)]));
  EVENTS.forEach(e => test(e.label) && extra.push(["Timeline · " + fmtYear(e.y), e.label, e.region || "", "#/timeline"]));
  const n = hits.length + extra.length;
  return `<div class="kicker">${plural(n, "result")}</div><h1 class="era">“${esc(q)}”</h1>
  ${extra.slice(0, 120).map(([type, t, d, h]) => `<div class="hit"><span class="disc">${esc(type)}</span><br><a href="${h}" class="ttl">${hl(t)}</a><div class="desc">${hl(d || "")}</div></div>`).join("")}
  ${hits.slice(0, 300).map(([c, type, t, d, tab]) => `<div class="hit"><span class="disc">${esc(type)} · ${esc(c.title)}</span><br><a href="${tab.startsWith("__read/") ? `#/read/${c.id}/${tab.slice(7)}` : `#/era/${c.id}/${tab}`}" class="ttl">${hl(t)}</a><div class="desc">${hl(d || "")}</div></div>`).join("") || (extra.length ? "" : `<p class="empty">Nothing found.</p>`)}`;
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
  <a class="btn ghost" href="#/print">Printable curriculum (PDF)</a>${READ_ON ? `<a class="btn ghost" href="#/print-readings">Printable readings (PDF)</a>` : ""}<a class="btn ghost" href="#/print-timeline">Printable Timeline of Everything (PDF)</a><a class="btn ghost" href="#/print-authors">Printable Author Studies (PDF)</a></div>`;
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

// ── Testing: regenerating quizzes & exams ──────────────────
const TKEY = "cia-tests-v1";
let testLog = (() => { try { return JSON.parse(localStorage.getItem(TKEY)) || []; } catch { return []; } })();
const saveLog = () => localStorage.setItem(TKEY, JSON.stringify(testLog.slice(-500)));
const PASS = 70;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickN = (a, n) => shuffle(a).slice(0, n);
const uniq = a => [...new Set(a.filter(Boolean))];
const clip = (s, n = 180) => { s = String(s || ""); return s.length > n ? s.slice(0, n - 1) + "…" : s; };

// Build an MC question from an answer + a pool of possible distractors.
function mc(q, answer, pool, explain, source) {
  const wrong = pickN(uniq(pool).filter(x => x !== answer), 3);
  if (wrong.length < 3) return null;
  return { q, options: shuffle([answer, ...wrong]), answer, explain, source };
}
const authored = (c, week) => (QUESTIONS[c.id] || []).filter(x => !week || x.week === week)
  .map(x => ({ q: x.q, options: x.wrong.length === 1 && /^(true|false)$/i.test(x.a) ? ["True", "False"] : shuffle([x.a, ...x.wrong]), answer: x.a, explain: x.explain, source: `${c.title}${x.week ? " · Week " + x.week : ""}` }));

// Generated questions from the course data.
const neighbors = c => COURSES.filter(x => Math.abs(x.n - c.n) <= 1);
function genVocab(c) {
  const v = (c.studyGuide?.vocab || []).map(vocabPair).filter(x => x.meaning);
  return v.map(x => Math.random() < .6
    ? mc(`Which term matches this definition? “${clip(x.meaning)}”`, x.term, v.map(y => y.term), `${x.term}: ${x.meaning}`, c.title + " · Vocabulary")
    : mc(`What does “${x.term}” mean?`, clip(x.meaning, 140), v.map(y => clip(y.meaning, 140)), `${x.term}: ${x.meaning}`, c.title + " · Vocabulary")).filter(Boolean);
}
function genConcepts(c) {
  const k = c.studyGuide?.concepts || [];
  return k.map(x => mc(`Which key concept is described here? “${clip(x.meaning)}”`, x.term, k.map(y => y.term), `${x.term}: ${x.meaning}`, c.title + " · Key concepts")).filter(Boolean);
}
function genPeople(c) {
  const pool = neighbors(c).flatMap(x => x.studyGuide?.people || []);
  return (c.studyGuide?.people || []).map(p => mc(`Who is known for this? “${clip(p.did)}”`, p.name, pool.map(y => y.name), `${p.name}: ${p.did}`, c.title + " · People")).filter(Boolean);
}
function genBooks(c) {
  const authors = COURSES.flatMap(x => x.books.map(b => b.author));
  return c.books.filter(b => !/anonymous|various|bible|testament|tradition/i.test(b.author))
    .map(b => mc(`Who wrote “${b.title}”${b.date ? ` (${b.date})` : ""}?`, b.author, authors, `${b.title} — ${b.author}. ${b.note}`, c.title + " · Reading list")).filter(Boolean);
}
// "Which happened first?" across eras at least 3 apart (reliably ordered).
function genTimeline(courses) {
  const ev = courses.flatMap(c => (c.studyGuide?.timeline || []).map(t => ({ c, t })));
  const out = [];
  for (let tries = 0; tries < 400 && out.length < 12; tries++) {
    const [a, b] = pickN(ev, 2); if (!a || !b || Math.abs(a.c.n - b.c.n) < 3) continue;
    const [first, second] = a.c.n < b.c.n ? [a, b] : [b, a];
    const label = e => `${clip(e.t.what, 90)}`;
    out.push({ q: "Which of these happened first?", options: shuffle([label(first), label(second)]), answer: label(first),
      explain: `${first.t.what} (${first.t.when}, ${first.c.title}) came before ${second.t.what} (${second.t.when}, ${second.c.title}).`, source: "Timeline" });
  }
  return out;
}
function take(pool, n, seen) {
  const out = [];
  for (const q of shuffle(pool)) { if (out.length >= n) break; const k = q && q.q + "|" + q.answer; if (q && !seen.has(k)) { seen.add(k); out.push(q); } }
  return out;
}
const TEST_KINDS = {
  week:  { label: "Week Quiz", n: 10 },
  quiz:  { label: "Era Quiz", n: 15 },
  vocab: { label: "Vocabulary Quiz", n: 20 },
  final: { label: "Final Exam", n: 40 },
  cumulative: { label: "Cumulative Exam", n: 50 }
};
function buildTest(kind, c, week, eraIds) {
  const seen = new Set(); let qs = [];
  const gen = c => [...genVocab(c), ...genConcepts(c), ...genPeople(c), ...genBooks(c)];
  if (kind === "week") { qs = take(authored(c, week), 8, seen); qs = qs.concat(take(gen(c), 10 - qs.length, seen)); }
  if (kind === "quiz") { qs = take(authored(c), 9, seen); qs = qs.concat(take(gen(c), 15 - qs.length, seen)); }
  if (kind === "vocab") qs = take(genVocab(c), 20, seen);
  if (kind === "final") {
    qs = take(authored(c), 26, seen)
      .concat(take(genVocab(c), 6, seen), take(genPeople(c), 3, seen), take(genConcepts(c), 3, seen), take(genBooks(c), 2, seen));
    qs = qs.concat(take(gen(c), 40 - qs.length, seen));
  }
  if (kind === "cumulative") {
    const cs = COURSES.filter(x => eraIds.includes(x.id));
    const per = Math.max(2, Math.ceil(42 / cs.length));
    cs.forEach(x => { qs = qs.concat(take(authored(x), Math.ceil(per * .65), seen), take(gen(x), Math.floor(per * .35), seen)); });
    if (qs.length < 44) qs = qs.concat(take(cs.flatMap(x => [...authored(x), ...gen(x)]), 44 - qs.length, seen));
    qs = shuffle(qs).slice(0, 44);
    const tl = take(genTimeline(cs), 6, seen);
    qs = qs.concat(tl, take(cs.flatMap(gen), 50 - qs.length - tl.length, seen));
  }
  qs = shuffle(qs);
  const essay = kind === "final" && (c.finalExam?.essays || []).length ? pickN(c.finalExam.essays, 1)[0] : null;
  const title = kind === "cumulative" ? `Cumulative Exam · ${eraIds.length} era${eraIds.length > 1 ? "s" : ""}` : `${c.title} · ${TEST_KINDS[kind].label}${week ? " · Week " + week : ""}`;
  return { kind, course: c?.id, week, eraIds, title, qs, essay, answers: {}, submitted: false, started: Date.now() };
}
let session = null;

function testsTab(c) {
  const best = kind => { const r = testLog.filter(x => x.course === c.id && x.kind === kind); return r.length ? Math.max(...r.map(x => x.pct)) + "%" : "—"; };
  const nAuth = (QUESTIONS[c.id] || []).length;
  const vocabN = (c.studyGuide?.vocab || []).length;
  return `<h2>Tests</h2>
  <p class="muted">Every quiz is a new random set, drawn from ${nAuth ? `${nAuth} written questions plus ` : ""}questions generated from this era's vocabulary, key concepts, people and books. Retake as often as you like. ${PASS}% passes.</p>
  <div class="grid" style="margin-top:14px">
    <a class="card" href="#/test/quiz/${c.id}"><div class="ic">📝</div><h3>Era Quiz</h3><p>15 questions across the whole era.</p><p style="margin-top:8px">Best: <b>${best("quiz")}</b></p></a>
    <a class="card" href="#/test/final/${c.id}"><div class="ic">🎓</div><h3>Final Exam</h3><p>40 questions + one essay question.</p><p style="margin-top:8px">Best: <b>${best("final")}</b></p></a>
    ${vocabN ? `<a class="card" href="#/test/vocab/${c.id}"><div class="ic">🔤</div><h3>Vocabulary Quiz</h3><p>20 terms from ${vocabN} on the vocab sheet.</p><p style="margin-top:8px">Best: <b>${best("vocab")}</b></p></a>` : ""}
  </div>
  <h3>Week Quizzes</h3>
  <ul class="toc">${c.weeks.map(w => { const r = testLog.filter(x => x.course === c.id && x.kind === "week" && x.week === w.n); const b = r.length ? Math.max(...r.map(x => x.pct)) : null;
    return `<li><a href="#/test/week/${c.id}/${enc(w.n)}"><span class="num" style="font-size:16px">W${esc(w.n)}</span><span class="t" style="font-size:17px">${esc(w.title)}</span><span class="span">${b === null ? "Not taken" : "Best " + b + "%"}</span><span>${bar(b || 0, false)}</span></a></li>`; }).join("")}</ul>
  ${quizletBlock(c)}`;
}

function testingPage() {
  const recent = testLog.slice(-12).reverse();
  return `<div class="kicker">Quizzes & Exams</div><h1 class="era">Testing</h1>
  <p class="lede muted">Each era has week quizzes, an era quiz, a vocabulary quiz and a final exam. Questions are randomly drawn every time, so retakes are always different. Passing is ${PASS}%.</p>
  <h2>By Era</h2>
  <ul class="toc">${COURSES.map(c => { const f = testLog.filter(x => x.course === c.id && x.kind === "final"); const b = f.length ? Math.max(...f.map(x => x.pct)) : null;
    return `<li><a href="#/era/${c.id}/tests"><span class="num">${String(c.n).padStart(2, "0")}</span><span><span class="t">${esc(c.title)}</span><br><span class="s">${(QUESTIONS[c.id] || []).length} written questions · ${(c.studyGuide?.vocab || []).length} vocab terms</span></span><span class="span">${b === null ? "Final: not taken" : `Final best: ${b}% ${b >= PASS ? "✓" : ""}`}</span><span>${bar(b || 0, false)}</span></a></li>`; }).join("")}</ul>
  <h2>Cumulative Exam</h2>
  <p class="muted">50 questions mixed from the eras you choose, including “which happened first?” timeline questions across eras.</p>
  <div class="filters" id="cumu">${COURSES.map(c => `<button data-cumu="${c.id}" class="${cumuSel.has(c.id) ? "on" : ""}">${c.n}. ${esc(c.title)}</button>`).join("")}</div>
  <div class="row"><button class="pill" data-cumu-all="1">Select all</button><button class="pill" data-cumu-none="1">Clear</button>
    <a class="btn" href="#/test/cumulative/${[...cumuSel].join(",") || "none"}">Start cumulative exam →</a></div>
  ${recent.length ? `<h2>Recent Results</h2><ul class="toc">${recent.map(r => `<li><a href="${r.course ? `#/era/${r.course}/tests` : "#/testing"}" style="grid-template-columns:1fr auto 90px"><span>${esc(r.title)}<br><span class="s">${new Date(r.date).toLocaleString()}</span></span><span class="span">${r.score} / ${r.total}</span><span><b>${r.pct}%</b> ${r.pct >= PASS ? "✓" : ""}</span></a></li>`).join("")}</ul>` : ""}
  <h2>Quizlet</h2>
  <p class="muted">Each era's Tests tab has a <b>Copy for Quizlet</b> button. Ready-made import files for every era are also in the <b>Quizlet Import</b> folder next to the app.</p>`;
}
let cumuSel = new Set();

function testPage() {
  const s = session;
  if (!s || !s.qs.length) return `<p class="empty">No questions available for this test yet.</p><p><a class="btn ghost" href="#/testing">← Testing</a></p>`;
  const answered = Object.keys(s.answers).length;
  const score = s.submitted ? s.qs.filter((q, i) => s.answers[i] === q.answer).length : 0;
  const pct = s.submitted ? Math.round(100 * score / s.qs.length) : 0;
  const back = s.course ? `#/era/${s.course}/tests` : "#/testing";
  return `<div class="kicker"><a href="${back}" style="text-decoration:none">← Back</a> · ${s.qs.length} questions</div>
  <h1 class="era" style="font-size:clamp(28px,4vw,42px)">${esc(s.title)}</h1>
  ${s.submitted ? `<div class="result ${pct >= PASS ? "pass" : "fail"}"><div class="big">${pct}%</div><div>${score} of ${s.qs.length} correct · ${pct >= PASS ? "Passed ✓" : `Pass mark is ${PASS}%`}</div>
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn" data-retake="1">Retake with new questions</button><a class="btn ghost" href="${back}">Done</a></div></div>`
    : `<p class="muted">Answer every question, then submit. ${answered} of ${s.qs.length} answered.</p>`}
  <ol class="quiz">${s.qs.map((q, i) => {
    const a = s.answers[i];
    return `<li class="qq ${s.submitted ? (a === q.answer ? "right" : "wrong") : ""}"><div class="qtext">${esc(q.q)}</div>
      ${q.options.map((o, j) => { const cls = s.submitted ? (o === q.answer ? "opt correct" : o === a ? "opt chosen" : "opt") : (o === a ? "opt picked" : "opt");
        return `<label class="${cls}"><input type="radio" name="q${i}" data-q="${i}" data-opt="${j}" ${o === a ? "checked" : ""} ${s.submitted ? "disabled" : ""}> ${esc(o)}</label>`; }).join("")}
      ${s.submitted ? `<div class="explain">${a === q.answer ? "✓" : "✗"} ${esc(q.explain || "")} <span class="src">· ${esc(q.source || "")}</span></div>` : ""}</li>`; }).join("")}</ol>
  ${s.essay ? `<div class="week"><div class="sec-label" style="margin-top:0">Essay Question (self-graded)</div><p class="ttl">${esc(s.essay)}</p>
      <textarea class="notes" style="min-height:200px" id="essay" placeholder="Write your answer. It's saved to this era's My Notes when you submit.">${esc(s.essayText || "")}</textarea></div>` : ""}
  ${s.submitted ? "" : `<div class="row" style="margin-top:24px"><button class="btn" data-submit="1">Submit ${TEST_KINDS[s.kind].label}</button><span class="muted">${answered} / ${s.qs.length} answered</span></div>`}`;
}
function startTest(kind, a, b) {
  if (kind === "cumulative") { const ids = (a || "").split(",").filter(id => COURSES.find(c => c.id === id)); session = ids.length ? buildTest(kind, null, null, ids) : null; return; }
  const c = COURSES.find(x => x.id === a); session = c ? buildTest(kind, c, b ? decodeURIComponent(b) : null) : null;
}
function submitTest() {
  const s = session; s.submitted = true;
  const score = s.qs.filter((q, i) => s.answers[i] === q.answer).length;
  testLog.push({ kind: s.kind, course: s.course || null, week: s.week || null, title: s.title, score, total: s.qs.length, pct: Math.round(100 * score / s.qs.length), date: new Date().toISOString() });
  saveLog();
  if (s.essay && s.essayText && s.course) { notes[s.course] = (notes[s.course] ? notes[s.course] + "\n\n" : "") + `Final exam essay (${new Date().toLocaleDateString()}): ${s.essay}\n${s.essayText}`; saveNotes(); }
}

// ── Quizlet export ─────────────────────────────────────────
// Quizlet has no public API for creating sets, so we use its Import
// box: tab between term and definition, new line between cards.
function quizletText(c, what) {
  const g = c.studyGuide || {};
  const rows = what === "people" ? [...(g.concepts || []).map(x => [x.term, x.meaning]), ...(g.people || []).map(p => [p.name, p.did])]
    : (g.vocab || []).map(vocabPair).filter(v => v.meaning).map(v => [v.term, v.meaning]);
  return rows.map(([t, d]) => `${String(t).replace(/\s+/g, " ")}\t${String(d).replace(/\s+/g, " ")}`).join("\n");
}
function quizletBlock(c) {
  const nV = (c.studyGuide?.vocab || []).length, nP = (c.studyGuide?.concepts || []).length + (c.studyGuide?.people || []).length;
  return `<h3>Study on Quizlet</h3>
  <p class="muted">Click a button to copy the cards, then on Quizlet click <b>+ Import</b>, paste, and keep <i>Tab</i> between term and definition and <i>New line</i> between cards.</p>
  <div class="row">
    ${nV ? `<button class="btn" data-quizlet="vocab" data-era="${c.id}">Copy ${nV} vocab cards & open Quizlet</button>` : ""}
    ${nP ? `<button class="btn ghost" data-quizlet="people" data-era="${c.id}">Copy ${nP} concept & people cards</button>` : ""}
  </div><div class="saved" id="qz-msg"></div>`;
}
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext !== false) return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  fallbackCopy(text); return Promise.resolve();
}
function fallbackCopy(text) { const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); }

// ── Router ─────────────────────────────────────────────────
function parse() {
  const [, a, b, c] = (location.hash || "#/").split("/");
  if (a === "era" && COURSES.find(x => x.id === b)) return { name: "era", era: b, tab: c };
  if (a === "track" && TR[b]) return { name: "track", track: b };
  if (a === "tracks") return { name: "tracks" };
  if (a === "library") return { name: "library" };
  if (a === "timeline") return { name: "timeline" };
  if (a === "people") return { name: "people" };
  if (a === "authors") return { name: "authors" };
  if (a === "author") return { name: "author", id: decodeURIComponent(b || "") };
  if (a === "print-authors") return { name: "printAuthors" };
  if (a === "person") return { name: "person", id: decodeURIComponent(b || "") };
  if (a === "book") return { name: "book", title: decodeURIComponent(location.hash.slice(7)) };
  if (a === "testing") return { name: "testing" };
  if (a === "test" && TEST_KINDS[b]) { const p = location.hash.split("/"); return { name: "test", kind: b, a: p[3], b: p[4] }; }
  if (a === "progress") return { name: "progress" };
  if (a === "search") return { name: "search", q: decodeURIComponent(b || "") };
  if (a === "print") return { name: "print", only: b };
  if (a === "print-readings") return { name: "printReadings", only: b };
  if (a === "print-timeline") return { name: "printTimeline" };
  if (a === "read" && COURSES.find(x => x.id === b)) { const p = location.hash.split("/"); return { name: "read", era: b, wi: +p[3], i: +p[4] }; }
  return { name: "home" };
}
let lastRoute = "";
function render(keepScroll) {
  const r = parse();
  if (r.name === "printReadings") { $app.innerHTML = printReadings(r.only); document.title = "Chronological Interdisciplinary Academy Readings"; return; }
  if (r.name === "printAuthors") { $app.innerHTML = printAuthors(); document.title = "Author Studies"; return; }
  if (r.name === "printTimeline") { $app.innerHTML = printTimeline(); document.title = "The Timeline of Everything"; return; }
  if (r.name === "print") { $app.innerHTML = printLayout(r.only); document.title = "Chronological Interdisciplinary Academy Curriculum"; return; }
  if (r.name === "test" && (!session || session.hash !== location.hash)) { startTest(r.kind, r.a, r.b); if (session) session.hash = location.hash; }
  const c = COURSES.find(x => x.id === r.era);
  const content = { home, tracks: tracksPage, library, progress: progressPage,
    testing: testingPage, test: testPage, timeline: timelinePage, people: peoplePage,
    person: () => personPage(r.id), book: () => bookPage(r.title),
    authors: authorsPage, author: () => authorPage(r.id),
    era: () => era(c, r.tab), read: () => readerPage(c, r.wi, r.i), track: () => trackPage(TR[r.track]), search: () => search(r.q) }[r.name]();
  const y = scrollY;
  $app.innerHTML = shell(r, content);
  document.title = (c ? c.title + " · " : "") + "Chronological Interdisciplinary Academy";
  const routeKey = location.hash.replace(/\/(syllabus|reading|study|exam|tests|projects|notes)$/, "");
  if (keepScroll || routeKey === lastRoute && r.name !== "search") scrollTo(0, y); else scrollTo(0, 0);
  lastRoute = routeKey;
  if (r.name === "search") { const s = document.getElementById("search"); s.focus(); s.setSelectionRange(s.value.length, s.value.length); }
}
addEventListener("hashchange", () => render());

// ── Events ─────────────────────────────────────────────────
$app.addEventListener("change", e => {
  const t = e.target;
  if (t.matches("input[data-q]") && session && !session.submitted) { session.answers[t.dataset.q] = session.qs[t.dataset.q].options[t.dataset.opt]; return render(true); }
  if (t.matches("input[data-key]")) { t.checked ? done[t.dataset.key] = true : delete done[t.dataset.key]; save(); render(true); }
  if (t.id === "import" && t.files[0]) {
    t.files[0].text().then(txt => { const d = JSON.parse(txt); done = d.progress || {}; notes = d.notes || {}; save(); saveNotes(); render(); alert("Progress restored."); })
      .catch(() => alert("That file couldn't be read."));
  }
});
let searchTimer;
$app.addEventListener("input", e => {
  if (e.target.id === "search") { clearTimeout(searchTimer); const v = e.target.value; searchTimer = setTimeout(() => { location.hash = v.trim() ? "#/search/" + enc(v) : "#/"; }, 250); }
  if (e.target.id === "tlq") { clearTimeout(searchTimer); const v = e.target.value; searchTimer = setTimeout(() => { tl.q = v; render(true); const el = document.getElementById("tlq"); el.focus(); el.setSelectionRange(v.length, v.length); }, 250); return; }
  if (e.target.id === "essay" && session) { session.essayText = e.target.value; return; }
  if (e.target.id === "notes") { notes[e.target.dataset.era] = e.target.value; saveNotes(); document.getElementById("saved").textContent = "Saved " + new Date().toLocaleTimeString(); }
});
$app.addEventListener("click", e => {
  const j = e.target.closest("[data-jump]"); if (j) { document.getElementById(j.dataset.jump)?.scrollIntoView({ behavior: "smooth" }); return; }
  const t = e.target.closest("button, #menu, #flashcard"); if (!t) return;
  if (t.dataset.tl) { tl.show = t.dataset.tl; return render(true); }
  if (t.dataset.ppl) { ppl.tag = t.dataset.ppl; return render(true); }
  if (t.dataset.submit && session) {
    const left = session.qs.length - Object.keys(session.answers).length;
    if (left && !confirm(`${left} question${left > 1 ? "s are" : " is"} unanswered and will be marked wrong. Submit anyway?`)) return;
    submitTest(); render(true); return scrollTo(0, 0);
  }
  if (t.dataset.retake && session) { const h = session.hash; const r = parse(); startTest(r.kind, r.a, r.b); session.hash = h; render(true); return scrollTo(0, 0); }
  if (t.dataset.cumu) { cumuSel.has(t.dataset.cumu) ? cumuSel.delete(t.dataset.cumu) : cumuSel.add(t.dataset.cumu); return render(true); }
  if (t.dataset.cumuAll) { cumuSel = new Set(COURSES.map(c => c.id)); return render(true); }
  if (t.dataset.cumuNone) { cumuSel = new Set(); return render(true); }
  if (t.dataset.quizlet) {
    const c = COURSES.find(x => x.id === t.dataset.era), text = quizletText(c, t.dataset.quizlet);
    copyText(text).then(() => { const m = document.getElementById("qz-msg"); if (m) m.textContent = `Copied ${text.split("\n").length} cards. On Quizlet: + Import → paste → Import.`; });
    window.open("https://quizlet.com/create-set", "_blank", "noopener");
    return;
  }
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
