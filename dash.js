{
/* Learning Desk: one home for Erik's four course apps.
   Each course runs unchanged inside an iframe (c/<key>/) and saves through this page
   to db doc courses/<key>. Dashboard state (review schedule, notes, events, settings) is db doc dash/main. */
const M = window.DASH_META, KEYS = M.map(c => c.key), CM = Object.fromEntries(M.map(c => [c.key, c]));
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const col = k => `style="--c:${CM[k].color}"`;

/* ---------- dates (local time) ---------- */
const p2 = n => String(n).padStart(2, "0");
const dk = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const pd = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const add = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return dk(d); };
const today = () => dk(new Date());
const diff = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);
const fmt = (s, o = {month: "short", day: "numeric"}) => pd(s).toLocaleDateString("en-US", o);
const monday = s => { const d = pd(s), w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return dk(d); };
const DOW = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

/* ---------- fixed deadlines (federal + Maine). Checked Dec 2026 against IRS 1040-ES / 1099-NEC rules ---------- */
const DEADLINES = [
 {id:"est-q4-26", date:"2027-01-15", t:"Q4 2026 estimated tax payment", s:"Federal 1040-ES and Maine 1040ES-ME. Pay if you expect to owe $1,000 or more for 2026 after withholding.", go:["finance","t-tax"], prep:["finance","1.7"]},
 {id:"1099-26", date:"2027-02-01", t:"1099-NEC to contractors", s:"Only if you paid one contractor $2,000 or more in 2026 (new threshold). Jan 31 falls on a Sunday.", go:["business","t-contractor"], prep:["business","3.9"]},
 {id:"ret-26", date:"2027-04-15", t:"2026 tax returns + Q1 2027 estimate", s:"Federal and Maine returns, plus the first 2027 estimated payment.", go:["finance","t-tax"], prep:["finance","1.7"]},
 {id:"me-ar-27", date:"2027-06-01", t:"Maine annual report ($85)", s:"Only if you've formed an LLC or corporation with the Maine Secretary of State.", go:["business","l-2-8"]},
 {id:"est-q2-27", date:"2027-06-15", t:"Q2 2027 estimated tax payment", s:"Federal and Maine.", go:["finance","t-tax"]},
 {id:"est-q3-27", date:"2027-09-15", t:"Q3 2027 estimated tax payment", s:"Federal and Maine.", go:["finance","t-tax"]},
 {id:"est-q4-27", date:"2028-01-18", t:"Q4 2027 estimated tax payment", s:"Jan 15 is a Saturday and Jan 17 is a federal holiday, so it moves to Tuesday.", go:["finance","t-tax"]}
];
const INT = [1, 3, 7, 16, 35, 90]; // review spacing in days by box
const REV_MIN = 2;                // minutes per review item

/* ---------- state ---------- */
const DEF = () => ({v:1, tq:{}, doneAt:{}, rev:{}, revLog:[], notes:[], events:[], ddone:{}, used:{}, recent:[], hist:[], last:null,
  biz:{log:[], tgt:{out:15, conv:3, call:1}}, act:{}, fb:{}, wk:{}, capWork:{},
  set:{days:[0,45,45,45,45,0,120], w:{business:30, sales:25, finance:25, automation:20}, paused:{}}});
let D = DEF(), P = {}, MENTOR = {notes: []}, GRADES = {items: {}};
try { GRADES = JSON.parse(localStorage.getItem("desk-grades") || "null") || GRADES; } catch (e) {}
try { MENTOR = JSON.parse(localStorage.getItem("desk-mentor") || "null") || MENTOR; } catch (e) {}
try { const l = JSON.parse(localStorage.getItem("desk-state") || "null"); if (l) D = Object.assign(DEF(), l); } catch (e) {}
try { P = JSON.parse(localStorage.getItem("desk-courses") || "{}") || {}; } catch (e) {}
/* light / dark / match device (Erik 2026-12-06). Courses run in same-origin iframes and read "desk-theme" through embed.js, so one setting covers everything. */
const theme = () => D.set?.theme || (() => { try { return localStorage.getItem("desk-theme"); } catch (e) { return ""; } })() || "auto";
function applyTheme() {
  const t = theme(), v = t === "auto" ? null : t;
  try { localStorage.setItem("desk-theme", t); } catch (e) {}
  const set = el => { if (!el) return; v ? el.setAttribute("data-theme", v) : el.removeAttribute("data-theme"); };
  set(document.documentElement);
  document.querySelectorAll("iframe").forEach(f => { try { set(f.contentDocument?.documentElement); } catch (e) {} });
}
applyTheme();
const CT = {}; // course content by key
let db = null, sample = null, saveNote = "Saved on this device", where = {};
let readyRes; const ready = new Promise(r => readyRes = r); setTimeout(() => readyRes(), 10000);

/* Saving works offline: every change is kept on this device first and marked pending.
   Pending records are sent to the account when it can be reached (on load, when the connection
   comes back, when the page is shown again, and every 20 seconds while something is waiting).
   On load, a pending local record is merged over the account copy so offline work is never lost. */
const W = {};
let pend = {}; try { pend = JSON.parse(localStorage.getItem("desk-pending") || "{}") || {}; } catch (e) {}
const savePend = () => { try { localStorage.setItem("desk-pending", JSON.stringify(pend)); } catch (e) {} };
let loaded = false, lastFail = false, retryT = null, loadedRes; const loadedP = new Promise(r => loadedRes = r);
const cur = path => path === "dash/main" ? D : P[path.slice(8)];
const offline = () => navigator.onLine === false;
const write = path => new Promise((res, rej) => { const w = W[path] ||= {dirty: false, busy: false, ws: []}; w.dirty = true; w.ws.push([res, rej]); pend[path] = 1; savePend(); pump(path); });
async function pump(path) {
  const w = W[path]; if (w.busy || !w.dirty) return; w.busy = true;
  await loadedP;
  if (db && !loaded) await loadRemote();
  w.dirty = false; const ws = w.ws; w.ws = [];
  try {
    if (!db) throw new Error("no db");
    if (!loaded) throw new Error("not loaded");
    const data = cur(path); if (data == null) throw new Error("empty");
    await db.doc(path).set(JSON.parse(JSON.stringify(data)));
    if (!w.dirty) { delete pend[path]; savePend(); }
    lastFail = false; saveNote = Object.keys(pend).length ? "Syncing…" : "Saved to your account"; ws.forEach(x => x[0]());
  } catch (e) {
    lastFail = true;
    saveNote = !db ? "Saved on this device" : offline() ? "Offline: saved on this device, will sync" : "Couldn't reach your account: saved on this device, retrying";
    ws.forEach(x => x[1](e));
    if (db) { clearTimeout(retryT); retryT = setTimeout(flush, 20000); }
  }
  w.busy = false; showNet(); pump(path);
}
function flush() { if (!db) return; Object.keys(pend).forEach(p => (p === "dash/main" || CM[p.slice(8)]) ? write(p).catch(() => {}) : (delete pend[p], savePend())); }
// union of two records; where both have a value, the local (this device) one wins
const merge = (remote, local) => {
  if (local && remote && typeof local === "object" && typeof remote === "object" && !Array.isArray(local) && !Array.isArray(remote)) {
    const o = {...remote}; for (const k of Object.keys(local)) o[k] = k in remote ? merge(remote[k], local[k]) : local[k]; return o;
  }
  // lists (notes, review log, history): keep both sides' entries, matched by id or by content
  if (Array.isArray(local) && Array.isArray(remote)) {
    const key = x => x && typeof x === "object" && "id" in x ? "id:" + x.id : JSON.stringify(x), have = new Set(local.map(key));
    return [...remote.filter(x => !have.has(key(x))), ...local];
  }
  return local === undefined ? remote : local;
};
async function loadRemote() {
  if (!db || loadRemote.busy) return loadRemote.busy; 
  loadRemote.busy = (async () => {
    try {
      const [dash, ...cs] = await Promise.all([db.doc("dash/main").get(), ...KEYS.map(k => db.doc("courses/" + k).get())]);
      if (dash.exists) D = Object.assign(DEF(), pend["dash/main"] ? merge(dash.data(), D) : dash.data());
      KEYS.forEach((k, i) => { if (cs[i].exists) P[k] = pend["courses/" + k] && P[k] ? merge(cs[i].data(), P[k]) : cs[i].data(); });
      try { const gr = await db.doc("grades/main").get(); if (gr.exists) { GRADES = gr.data() || GRADES; localStorage.setItem("desk-grades", JSON.stringify(GRADES)); } } catch (e) {}
      try { const mt = await db.doc("mentor/main").get(); if (mt.exists) { MENTOR = mt.data() || MENTOR; localStorage.setItem("desk-mentor", JSON.stringify(MENTOR)); } } catch (e) {}
      loaded = true; lastFail = false; cacheP();
      try { localStorage.setItem("desk-state", JSON.stringify(D)); } catch (e) {}
      saveNote = Object.keys(pend).length ? "Syncing…" : "Saved to your account";
    } catch (e) { lastFail = true; saveNote = offline() ? "Offline: saved on this device, will sync" : "Couldn't reach your account: saved on this device, retrying"; }
    loadRemote.busy = null;
  })();
  return loadRemote.busy;
}
function showNet() {
  const el = $("#netNote"); if (!el) return;
  const n = Object.keys(pend).length;
  const msg = offline() ? "You're offline. Everything you do is saved on this phone and syncs to your account when you're back online."
    : db && lastFail && n ? "Can't reach your account right now. Your work is saved on this device and will sync automatically." : "";
  el.hidden = !msg; if (el.textContent !== msg) el.textContent = msg;
  const sn = $("#saveNote"); if (sn) sn.textContent = saveNote;
}
addEventListener("online", async () => { showNet(); if (db && !loaded) { await loadRemote(); sync(); rerender(); } flush(); });
addEventListener("offline", () => { saveNote = "Offline: saved on this device, will sync"; showNet(); });
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && Object.keys(pend).length) flush(); });
let dT = null;
const saveD = () => {
  try { localStorage.setItem("desk-state", JSON.stringify(D)); } catch (e) {}
  clearTimeout(dT); dT = setTimeout(() => write("dash/main").catch(() => {}), 1000);
};
const cacheP = () => { try { localStorage.setItem("desk-courses", JSON.stringify(P)); } catch (e) {} };

/* ---------- course structure ---------- */
const order = k => CT[k] ? CT[k].levels.flatMap(L => L.lessons.map(id => ({id, L}))) : [];
const full = (k, id) => !!CT[k]?.lessons[id];
const ltitle = (k, id) => CT[k]?.lessons[id]?.title || CT[k]?.outlines?.[id]?.[0] || id;
const lmins = (k, id) => CT[k]?.lessons[id]?.mins || 45;
const lskill = (k, id) => CT[k]?.lessons[id]?.skill || CT[k]?.outlines?.[id]?.[1] || "";
const lslug = id => "l-" + id.toLowerCase().replace(".", "-");
const S = k => P[k] || {done:{}, quiz:{}, notes:{}, tools:{}, miles:{}, rubric:{}};
const isDone = (k, id) => !!S(k).done?.[id];
const crit = k => CM[k].crit || (CT[k]?.capRubric || []).map(r => r[0]);
const levelOf = (k, id) => order(k).find(o => o.id === id)?.L;
const pctDone = k => { const o = order(k); return o.length ? o.filter(x => isDone(k, x.id)).length / o.length : 0; };

/* stamp completion dates and start spaced review for newly finished lessons */
function sync() {
  let ch = false; const t = today();
  for (const k of KEYS) for (const id of Object.keys(S(k).done || {})) {
    if (!S(k).done[id]) continue;
    const key = k + ":" + id;
    if (!D.doneAt[key]) { D.doneAt[key] = t; ch = true; }
    if (!D.rev[key] && full(k, id)) { D.rev[key] = {box: 0, due: add(t, 1), n: 0, ok: 0}; ch = true; }
  }
  if (!D.used[t]) { D.used[t] = 1; ch = true; }
  if (ch) saveD();
}

/* ---------- planning ---------- */
const dueReviews = (upto = today()) => Object.entries(D.rev).filter(([, r]) => r.due <= upto).sort((a, b) => a[1].due < b[1].due ? -1 : 1);
const minsOn = s => {
  let m = 0;
  for (const [key, d] of Object.entries(D.doneAt)) if (d === s) { const [k, id] = key.split(":"); m += lmins(k, id); }
  return m + D.revLog.filter(r => r.d === s).length * REV_MIN;
};
const weekMins = () => { const t = today(), m0 = monday(t); let s = 0; for (let d = m0; d <= t; d = add(d, 1)) s += minsOn(d); return s; };
const weekTarget = () => D.set.days.reduce((a, b) => a + (+b || 0), 0);
const nextDeadlines = (n = 99) => DEADLINES.filter(x => !D.ddone[x.id] && x.date >= add(today(), -60)).concat(
  D.events.filter(e => e.date >= today()).map(e => ({id: "ev-" + e.id, date: e.date, t: e.t, s: "Your event", own: true}))).sort((a, b) => a.date < b.date ? -1 : 1).slice(0, n);

function lessonQueue() {
  const q = [], used = new Set(), t = today();
  // 1. prep lessons for deadlines in the next 45 days come first
  for (const x of DEADLINES) if (x.prep && !D.ddone[x.id] && diff(t, x.date) <= 45 && diff(t, x.date) >= 0) {
    const [k, id] = x.prep; if (full(k, id) && !isDone(k, id) && !D.set.paused[k]) { q.push({k, id, why: `Before ${fmt(x.date)}: ${x.t}`}); used.add(k + id); }
  }
  // 2. weighted interleave of each course's next written lessons
  const alloc = {}, lists = {};
  for (const k of KEYS) {
    alloc[k] = order(k).filter(o => isDone(k, o.id)).reduce((a, o) => a + lmins(k, o.id), 0);
    lists[k] = D.set.paused[k] || (focusK() && focusK() !== k) ? [] : order(k).filter(o => full(k, o.id) && !isDone(k, o.id) && !used.has(k + o.id)).map(o => o.id);
  }
  for (let guard = 0; guard < 200; guard++) {
    let best = null, bv = Infinity;
    for (const k of KEYS) { if (!lists[k].length) continue; const w = Math.max(1, +D.set.w[k] || 1), v = (alloc[k] + lmins(k, lists[k][0])) / w; if (v < bv) { bv = v; best = k; } }
    if (!best) break;
    const id = lists[best].shift(); alloc[best] += lmins(best, id); q.push({k: best, id});
  }
  return q;
}
const unwritten = () => KEYS.filter(k => !D.set.paused[k] && CT[k] && !order(k).some(o => full(k, o.id) && !isDone(k, o.id)) && order(k).some(o => !full(k, o.id)));

function plan(days = 7) {
  const q = lessonQueue(), out = [], t = today();
  for (let i = 0; i < days; i++) {
    const d = add(t, i), cap0 = +D.set.days[pd(d).getDay()] || 0, items = [];
    let cap = i === 0 ? Math.max(0, cap0 - minsOn(d)) : cap0;
    if (i === 0) for (const x of DEADLINES) { const g = diff(t, x.date); if (!D.ddone[x.id] && g <= 14) items.push({type: "dl", x, m: 15, late: g < 0}); }
    if (cap > 0 && D.set.act !== "off") { const m = cap0 >= 90 ? 30 : 15; items.unshift({type: "act", d, m, a: bizAction(), done: !!D.act[d]}); cap -= m; }
    if (cap > 0) {
      const nrev = i === 0 ? dueReviews(d).length : Object.values(D.rev).filter(r => r.due === d).length;
      if (nrev) { const m = Math.min(nrev * REV_MIN, 20); items.push({type: "rev", n: nrev, m}); cap -= m; }
      let placed = 0;
      while (q.length && cap > 0) {
        const m = lmins(q[0].k, q[0].id);
        if (m <= cap + 10 || (!placed && cap >= 30)) { const l = q.shift(); items.push({type: "les", ...l, m}); cap -= m; placed++; } else break;
      }
    }
    out.push({d, cap: cap0, items});
  }
  return out;
}

/* ---------- views ---------- */
let view = "today", calMonth = today().slice(0, 7), calSel = today(), revCur = null, noteQ = "", toolQ = "", editNote = null;
const views = [["today","Today"],["courses","Courses"],["score","Scoreboard"],["checkin","Weekly check-in"],["incomplete","Incomplete"],["feedback","Get feedback"],["week","Week plan"],["review","Review"],["calendar","Calendar"],["grades","Gradebook"],["mastery","Mastery"],["notes","Notes"],["tools","Tool library"],["settings","Settings"]];

function rail() {
  const due = dueReviews().length;
  const a = (h, label, extra = "") => `<a href="#${h}" class="${view === h ? "on" : ""}">${label}${extra}</a>`;
  $("#rail").innerHTML = a("today", "Today") + a("incomplete", "Incomplete", incList().length ? `<span class="tag">${incList().length}</span>` : "") + a("score", "Scoreboard") + a("checkin", "Weekly check-in", ckDue() ? `<span class="due">1</span>` : "") + a("week", "Week plan") + a("review", "Review", due ? `<span class="due">${due}</span>` : "") +
    `<h4>Courses</h4>` + M.map(c => `<a href="#course-${c.key}" class="${view === "course-" + c.key ? "on" : ""}" ${col(c.key)}><span class="tab"></span>${esc(c.name)}<span class="tag">${Math.round(pctDone(c.key) * 100)}%</span></a><span class="cbar" ${col(c.key)}><i style="width:${pctDone(c.key) * 100}%"></i></span>`).join("") +
    `<h4>Records</h4>` + a("calendar", "Calendar") + a("grades", "Gradebook") + a("feedback", "Get feedback") + a("mastery", "Mastery") + a("notes", "Notes") +
    `<h4>Tools</h4>` + a("tools", "Tool library") + a("settings", "Settings") +
    `<p class="note" style="margin:18px 8px 0" id="saveNote" role="status">${esc(saveNote)}</p>`;
  const tb = view.startsWith("course-") ? "courses" : view;
  document.querySelectorAll("#tabbar a").forEach(a => a.dataset.tab === tb ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  const td = $("#tbDue"); if (td) { td.hidden = !due; td.innerHTML = `${due}<span class="sr"> due</span>`; }
  const wm = weekMins(), wt = weekTarget();
  $("#wkTxt").textContent = `${wm} of ${wt} min this week`; $("#wkBar").style.width = Math.min(100, wt ? wm / wt * 100 : 0) + "%";
}

function itemHTML(it, first) {
  if (it.type === "act") {
    if (it.done) return `<div class="blk${first ? " first" : ""}" style="--c:var(--ok)"><div class="m">✓<small>done</small></div><span class="rule"></span><div><div class="t">Business action done</div><div class="s">${esc(it.a.t)}. Logged on your <a href="#score">scoreboard</a>.</div></div></div>`;
    return `<div class="blk${first ? " first" : ""}" style="--c:var(--red)"><div class="m">${it.m}<small>min</small></div><span class="rule"></span>
    <div><div class="t">${esc(it.a.t)}</div><div class="s"><span class="pill">Real-world action first</span> ${esc(it.a.s)}</div></div>
    <div class="row act"><button class="sm${first ? " pri" : ""}" data-actdone="${it.d}">${esc(it.a.btn)}</button>${it.a.go ? `<button class="sm" data-go="${it.a.go}">How</button>` : ""}</div></div>`;
  }
  if (it.type === "dl") {
    const g = diff(today(), it.x.date);
    return `<div class="blk red${first ? " first" : ""}"><div class="m">${g < 0 ? "Late" : g === 0 ? "Today" : g + "d"}<small>${fmt(it.x.date)}</small></div><span class="rule"></span>
    <div><div class="t">${esc(it.x.t)}</div><div class="s">${esc(it.x.s)}</div></div>
    <div class="row act"><button class="sm" data-go="${it.x.go.join("|")}">Open</button><button class="sm" data-ddone="${it.x.id}">Mark done</button></div></div>`;
  }
  if (it.type === "rev") return `<div class="blk${first ? " first" : ""}"><div class="m">${it.m}<small>min</small></div><span class="rule"></span>
    <div><div class="t">Review ${it.n} earlier lesson${it.n > 1 ? "s" : ""}</div><div class="s">Spaced review keeps what you learned. Two questions each.</div></div><button class="sm${first ? " pri" : ""}" data-nav="review">Start review</button></div>`;
  if (it.type === "les") return `<div class="blk${first ? " first" : ""}" ${col(it.k)}><div class="m">${it.m}<small>min</small></div><span class="rule"></span>
    <div><div class="t">${esc(it.id)} ${esc(ltitle(it.k, it.id))}</div><div class="s"><span class="chip" ${col(it.k)}>${esc(CM[it.k].name)}</span>${it.why ? " · " + esc(it.why) : ""}</div></div>
    <button class="sm${first ? " pri" : ""}" data-go="${it.k}|${lslug(it.id)}">Start lesson</button></div>`;
  return "";
}

function vToday() {
  const t = today(), pl = plan(14), td = pl[0], nextDay = pl.slice(1).find(d => d.items.length);
  const wm = weekMins(), wt = weekTarget();
  const dls = nextDeadlines(4), nd = DEADLINES.find(x => !D.ddone[x.id] && x.date >= t);
  const overdue = Object.values(D.rev).filter(r => r.due < t).length;
  const missed = DEADLINES.filter(x => x.date < t && !D.ddone[x.id]).length;
  const d28 = add(t, -27), recent = Object.values(D.doneAt).filter(d => d >= d28).length;
  const allL = KEYS.flatMap(k => order(k).filter(o => full(k, o.id)).map(o => lmins(k, o.id))), avg = allL.length ? allL.reduce((a, b) => a + b, 0) / allL.length : 50;
  const pace = Math.round(4 * wt / avg);
  const miles = KEYS.reduce((a, k) => a + (CT[k]?.levels || []).filter(L => S(k).miles?.[L.id]?.done).length, 0), milesAll = KEYS.reduce((a, k) => a + (CT[k]?.levels.length || 0), 0);
  const usedM = Object.keys(D.used).filter(d => d >= add(t, -29)).length;
  const lines = [];
  if (td.cap - minsOn(t) > 0 || td.items.length) lines.push(`${Math.max(0, td.cap - minsOn(t))} minutes left in today's session`);
  else lines.push("No study planned today");
  if (nd) lines.push(`${diff(t, nd.date)} days until ${nd.t.toLowerCase().startsWith("q") ? "your " + nd.t : nd.t}`);
  const restMsg = !td.items.length ? `<div class="empty">${td.cap ? "Today's session is done. Nice work." : "Rest day by your plan."} ${nextDay ? `Next session: ${fmt(nextDay.d, {weekday: "long", month: "short", day: "numeric"})}.` : ""}<br><br><button class="sm" data-ahead="1">Work ahead anyway</button></div>` : "";
  const ahead = window.__ahead && nextDay ? `<h3>Working ahead from ${fmt(nextDay.d, {weekday: "long"})}</h3><div class="tt">${nextDay.items.map(i => itemHTML(i)).join("")}</div>` : "";
  const last = D.last && CM[D.last.k] ? `<div class="card paper wide-only"><p class="note" style="margin:0 0 4px">Pick up where you left off</p><div class="row" style="justify-content:space-between"><span><span class="chip" ${col(D.last.k)}>${esc(CM[D.last.k].name)}</span> ${esc(D.last.title || "")}</span><button class="sm" data-go="${D.last.k}|${esc((D.last.hash || "").replace(/^#/, ""))}">Continue</button></div></div>` : "";
  const nextMiles = KEYS.map(k => { const L = (CT[k]?.levels || []).find(L => !S(k).miles?.[L.id]?.done); return L ? `<div class="li" ${col(k)}><span class="tab"></span><div><b>${esc(CM[k].short)} level ${L.n}</b><div class="note">${esc(L.proof)}</div></div><button class="sm" data-go="${k}|capstones">Log it</button></div>` : ""; }).join("");
  return `<h1>${fmt(t, {weekday: "long", month: "long", day: "numeric"})}</h1>
  <p class="lede">${esc(lines.join(". "))}.</p>
  ${mentorCard()}${focusCard()}${ckDue() ? `<div class="card paper"><div class="row" style="justify-content:space-between"><span><b>Weekly check-in is ready.</b> 10 minutes: your numbers, what got in the way, and 3 commitments. Your mentor reads it Sunday evening.</span><button class="sm pri" data-nav="checkin">Do check-in</button></div></div>` : ""}
  ${quick()}
  <div class="cols">
   <section><div class="tt">${td.items.map((it, i) => itemHTML(it, i === 0)).join("")}</div>${restMsg}${ahead}
    ${unwritten().map(k => `<div class="card paper"><b>${esc(CM[k].name)}:</b> you've finished every written lesson. The next level is outlined but not written yet. Ask Claude in the Course Creation project to write it, and it will appear here.</div>`).join("")}
    ${last}
    <h2>Coming deadlines</h2><div class="list">${dls.map(x => { const g = diff(t, x.date); return `<div class="li"><span class="date${g <= 14 ? " red" : ""}">${fmt(x.date)}</span><div><b>${esc(x.t)}</b><div class="note">${g < 0 ? "Past due · " : g + " days · "}${esc(x.s)}</div></div>${x.own ? "" : `<button class="sm" data-ddone="${x.id}">Done</button>`}</div>`; }).join("") || `<div class="empty">No deadlines ahead.</div>`}</div>
    <h2>Next real-world proof</h2><div class="list">${nextMiles}</div>
   </section>
   <aside>
    ${scoreCard()}
    <div class="card"><p class="note" style="margin:0">This week</p><div class="big">${wm}<span style="font-size:20px"> / ${wt} min</span></div><div class="meter"><i style="width:${Math.min(100, wt ? wm / wt * 100 : 0)}%"></i></div><p class="note" style="margin:0">Counts finished lessons and reviews. Change your hours in <a href="#settings">Settings</a>.</p></div>
    <div class="card"><h3 style="margin-top:0">Is this working?</h3>
     <div class="proof">
      <span>Lessons finished, last 4 weeks</span><b class="${recent >= pace * .75 ? "good" : ""}">${recent} <span class="note">/ pace ${pace}</span></b>
      <span>Reviews overdue</span><b class="${overdue ? "bad" : "good"}">${overdue}</b>
      <span>Deadlines missed</span><b class="${missed ? "bad" : "good"}">${missed}</b>
      <span>Outreach this week</span><b class="${wkSum("out") >= tgt("out") ? "good" : ""}">${wkSum("out")} <span class="note">/ ${tgt("out")}</span></b>
      <span>Business actions done, last 7 days</span><b>${actDays(7)} <span class="note">/ ${planDays(7)}</span></b>
      <span>Clients signed</span><b>${bsum("client")}</b>
      <span>Real-world milestones</span><b>${miles} <span class="note">/ ${milesAll}</span></b>
      <span>Days you studied here, last 30</span><b>${usedM}</b>
     </div><p class="note">Goal: outreach on target, on pace, zero overdue, zero missed, and clients climbing. Lessons only count if the business numbers move too.</p></div>
   </aside>
  </div>`;
}

function quick() {
  const due = dueReviews().length, nx = lessonQueue()[0], canPractice = Object.keys(D.rev).length;
  const opts = [];
  if (due) opts.push(`<button class="pri" data-nav="review">Do ${due} review${due > 1 ? "s" : ""}<small>About ${Math.min(due * REV_MIN, 20)} minutes</small></button>`);
  else if (canPractice) opts.push(`<button data-practice="1">Practice two questions<small>About 3 minutes, no schedule change</small></button>`);
  if (D.last && CM[D.last.k] && D.last.hash) opts.push(`<button data-go="${D.last.k}|${esc(D.last.hash.replace(/^#/, ""))}">Continue where you were<small>${esc(CM[D.last.k].short)}${D.last.title ? ": " + esc(D.last.title.slice(0, 50)) : ""}</small></button>`);
  if (nx) opts.push(`<button data-go="${nx.k}|${lslug(nx.id)}">Read the next lesson's core idea<small>${esc(CM[nx.k].short)} ${esc(nx.id)}, about 10 minutes to start</small></button>`);
  return opts.length > 1 ? `<section class="card paper phone-only" aria-labelledby="qsH"><h2 id="qsH" class="h3" style="margin:0">Got 10 minutes?</h2><div class="qs">${opts.join("")}</div></section>` : "";
}
function vCourses() {
  const q = lessonQueue();
  return `<h1>Courses</h1><p class="lede">All four courses in one place. Start the next lesson, pick up where you left off, or open a course's route map.</p>
  <div class="crs">${M.map(c => {
    const k = c.key, nx = q.find(x => x.k === k), w = where[k] || (D.last?.k === k ? D.last : null), pc = Math.round(pctDone(k) * 100);
    const done = order(k).filter(o => isDone(k, o.id)).length, tot = order(k).length;
    return `<section class="card" ${col(k)} aria-labelledby="cr-${k}"><h2 id="cr-${k}" style="margin:0 0 4px">${esc(c.name)}</h2>
     <p class="note" style="margin:0">${focusK() === k ? `<span class="pill ok">Main course</span> ` : ""}${done} of ${tot} lessons done${D.set.paused[k] ? " · paused in your plan" : focusK() && focusK() !== k ? " · reviews only until your main course is done" : ""}</p>
     <div class="meter" role="img" aria-label="${pc}% complete"><i style="width:${pc}%;background:var(--c)"></i></div>
     ${nx ? `<p style="margin:8px 0 10px">Next: <b>${esc(nx.id)} ${esc(ltitle(k, nx.id))}</b> <span class="note">· ${lmins(k, nx.id)} min</span></p>` : ""}
     <div class="row">${nx ? `<button class="sm pri" data-go="${k}|${lslug(nx.id)}">Start next lesson</button>` : ""}${w?.hash && w.hash !== "#home" ? `<button class="sm" data-go="${k}|${esc(w.hash.replace(/^#/, ""))}">Continue</button>` : ""}<button class="sm" data-go="${k}|home">Route map</button></div></section>`;
  }).join("")}</div>
  <h2>Everything else</h2><div class="tl">${views.filter(v => !["today", "courses", "review"].includes(v[0])).map(v => `<a href="#${v[0]}" style="--c:var(--ink)">${v[1]}</a>`).join("")}</div>`;
}

function vWeek() {
  const pl = plan(7), t = today();
  return `<h1>Week plan</h1><p class="lede">Your next 7 days, filled from all four courses in the order that keeps them balanced, with deadline prep moved to the front. It re-plans itself every time you finish something.</p>
  <div class="week">${pl.map(d => `<div class="day${d.d === t ? " today" : ""}"><h2 class="dh">${fmt(d.d, {weekday: "short", month: "short", day: "numeric"})}</h2><div class="cap">${d.cap ? d.cap + " min planned" : "Rest day"}</div>
   ${d.items.map(it => it.type === "act" ? `<button class="wi" style="--c:var(--red)" data-nav="score"><b>Business · ${it.m} min${it.done ? " ✓" : ""}</b>${esc(it.a.t)}</button>` : it.type === "les" ? `<button class="wi" ${col(it.k)} data-go="${it.k}|${lslug(it.id)}"><b>${esc(CM[it.k].short)} · ${it.m} min</b>${esc(it.id)} ${esc(ltitle(it.k, it.id))}</button>`
     : it.type === "rev" ? `<button class="wi" data-nav="review"><b>Review · ${it.m} min</b>${it.n} lesson${it.n > 1 ? "s" : ""}</button>`
     : `<button class="wi" style="--c:var(--red)" data-go="${it.x.go.join("|")}"><b>Deadline</b>${esc(it.x.t)}</button>`).join("")}</div>`).join("")}</div>
  <p class="note">${focusK() ? `Focus mode: new lessons come from <b>${esc(CM[focusK()].name)}</b> only. The other courses keep their reviews. ` : ""}Course balance: ${KEYS.map(k => `${esc(CM[k].short)} ${D.set.paused[k] ? "paused" : (+D.set.w[k] || 0) + "%"}`).join(" · ")}. <span class="pill guess">Starting guess</span> Change it in <a href="#settings">Settings</a>.</p>`;
}

// a quick practice set: two questions from a lesson you've learned, without changing its review schedule
function practicePick() {
  const pool = Object.entries(D.rev).filter(([key]) => { const [k, id] = key.split(":"); return (CT[k]?.lessons[id]?.quiz || []).length; }).sort((a, b) => a[1].due < b[1].due ? -1 : 1).slice(0, 6);
  if (!pool.length) return null;
  const [key] = pool[Math.floor(Math.random() * pool.length)], [k, id] = key.split(":"), qz = CT[k].lessons[id].quiz;
  const i = Math.floor(Math.random() * qz.length), j = (i + 1 + Math.floor(Math.random() * (qz.length - 1))) % qz.length;
  return {key, k, id, qs: [qz[i], qz[j]].filter((q, n, a) => a.indexOf(q) === n), ans: {}, practice: true};
}
function vReview() {
  const due = dueReviews();
  if (!revCur && due.length) { const [key, r] = due[0]; const [k, id] = key.split(":"); const qz = CT[k]?.lessons[id]?.quiz || []; revCur = {key, k, id, qs: qz.length ? [qz[(r.n * 2) % qz.length], qz[(r.n * 2 + 1) % qz.length]].filter((q, i, a) => a.indexOf(q) === i) : [], ans: {}}; }
  const sched = Object.entries(D.rev).sort((a, b) => a[1].due < b[1].due ? -1 : 1).slice(0, 12);
  const acc = D.revLog.length ? Math.round(D.revLog.filter(r => r.ok).length / D.revLog.length * 100) : null;
  let body;
  if (!revCur) body = `<div class="empty">${Object.keys(D.rev).length ? "Nothing due. Your next review is " + fmt(sched[0][1].due) + `.<br><br><button class="sm" data-practice="1">Practice two questions anyway</button>` : "Finish a lesson and its first review appears here the next day."}</div>`;
  else {
    const done = revCur.qs.every((q, i) => revCur.ans[i] != null);
    body = `<div class="card" ${col(revCur.k)}><span class="chip" ${col(revCur.k)}>${esc(CM[revCur.k].name)} · ${esc(revCur.id)}</span>${revCur.practice ? ` <span class="pill">Practice: doesn't change your schedule</span>` : ""}<h2 style="margin:8px 0 4px">${esc(ltitle(revCur.k, revCur.id))}</h2><p class="note">Skill: ${esc(lskill(revCur.k, revCur.id))}</p>
     ${revCur.qs.map((q, i) => `<div class="q"><b>${esc(q.q)}</b><div class="opts">${q.o.map((o, j) => { const a = revCur.ans[i]; const cls = a == null ? "" : j === q.a ? "right" : j === a ? "wrong" : ""; return `<button class="opt ${cls}" data-rq="${i}|${j}" ${a != null ? "disabled" : ""}>${cls === "right" ? `<span class="sr">Correct answer: </span>` : cls === "wrong" ? `<span class="sr">Your answer, wrong: </span>` : ""}${esc(o)}</button>`; }).join("")}</div>${revCur.ans[i] != null ? `<div class="why" role="status">${esc(q.why)}</div>` : ""}</div>`).join("")}
     ${done ? `<p class="note" role="status" style="margin:12px 0 8px">${revCur.qs.filter((q, i) => revCur.ans[i] === q.a).length} of ${revCur.qs.length} right.</p><button class="pri" id="revNext">${!revCur.practice && due.length > 1 ? "Next review" : "Finish"}</button>` : ""}
     <button class="sm" data-go="${revCur.k}|${lslug(revCur.id)}" style="margin-left:8px">Reread the lesson</button></div>`;
  }
  return `<h1>Review</h1><p class="lede">${due.length} due now. Get both questions right and the lesson comes back later (1, 3, 7, 16, 35, then 90 days). Miss one and it comes back tomorrow.</p>${body}
  <h2>Schedule</h2>${sched.length ? `<div class="scroll"><table><tr><th>Lesson</th><th>Course</th><th class="num">Next</th><th class="num">Streak</th></tr>${sched.map(([key, r]) => { const [k, id] = key.split(":"); return `<tr><td>${esc(id)} ${esc(ltitle(k, id))}</td><td><span class="chip" ${col(k)}>${esc(CM[k].short)}</span></td><td class="num">${r.due < today() ? `<span class="pill red">${fmt(r.due)}</span>` : fmt(r.due)}</td><td class="num">${r.box}</td></tr>`; }).join("")}</table></div>` : `<p class="note">Nothing scheduled yet.</p>`}
  ${acc != null ? `<p class="note">Review accuracy so far: ${acc}% across ${D.revLog.length} reviews.</p>` : ""}`;
}

function dayInfo(s) {
  const dl = DEADLINES.filter(x => x.date === s).map(x => ({c: "dl", t: x.t, x}));
  const ev = D.events.filter(e => e.date === s).map(e => ({c: "", t: e.t, e}));
  const fin = Object.entries(D.doneAt).filter(([, d]) => d === s).map(([key]) => key.split(":"));
  const cap = s >= today() ? (+D.set.days[pd(s).getDay()] || 0) : 0;
  return {dl, ev, fin, cap};
}
function vCalendar() {
  const [y, m] = calMonth.split("-").map(Number), first = new Date(y, m - 1, 1), start = add(dk(first), -((first.getDay() + 6) % 7)), t = today();
  const cells = []; for (let i = 0; i < 42; i++) cells.push(add(start, i));
  const sel = dayInfo(calSel), pl = plan(14).find(p => p.d === calSel);
  return `<h1>Calendar</h1><p class="lede">Deadlines, your own events, planned study time and the lessons you finished, all on one page.</p>
  <div class="row" style="justify-content:space-between;margin-bottom:10px"><h2 style="margin:0">${first.toLocaleDateString("en-US", {month: "long", year: "numeric"})}</h2><div class="row"><button class="sm" data-cal="-1">Previous</button><button class="sm" data-cal="0">This month</button><button class="sm" data-cal="1">Next</button></div></div>
  <div class="cal">${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d => `<div class="h">${d}</div>`).join("")}
  ${cells.map(s => { const i = dayInfo(s); return `<button class="d${s.slice(0, 7) !== calMonth ? " out" : ""}${s === t ? " tod" : ""}${s === calSel ? " sel" : ""}" data-day="${s}" aria-label="${fmt(s, {weekday: "long", month: "long", day: "numeric"})}"><span class="n">${pd(s).getDate()}</span>
    ${i.dl.map(x => `<span class="ev dl">${esc(x.t)}</span>`).join("")}${i.ev.map(x => `<span class="ev">${esc(x.t)}</span>`).join("")}
    ${i.cap && s >= t ? `<span class="ev st">${i.cap} min study</span>` : ""}
    ${i.fin.length ? `<span class="dots">${i.fin.map(([k]) => `<i ${col(k)}></i>`).join("")}</span>` : ""}</button>`; }).join("")}</div>
  <div class="card"><h3 style="margin-top:0">${fmt(calSel, {weekday: "long", month: "long", day: "numeric", year: "numeric"})}</h3>
   <div class="list">
   ${sel.dl.map(x => `<div class="li"><span class="pill red">Deadline</span><div><b>${esc(x.t)}</b><div class="note">${esc(x.x.s)}</div></div><button class="sm" data-ddone="${x.x.id}">${D.ddone[x.x.id] ? "Done ✓" : "Mark done"}</button></div>`).join("")}
   ${sel.ev.map(x => `<div class="li"><span class="pill">Event</span><div><b>${esc(x.t)}</b></div><button class="sm" data-evdel="${esc(x.e.id)}">Remove</button></div>`).join("")}
   ${pl ? pl.items.filter(i => i.type === "les").map(i => `<div class="li" ${col(i.k)}><span class="chip" ${col(i.k)}>${esc(CM[i.k].short)}</span><div>Planned: ${esc(i.id)} ${esc(ltitle(i.k, i.id))} · ${i.m} min</div><button class="sm" data-go="${i.k}|${lslug(i.id)}">Open</button></div>`).join("") : ""}
   ${sel.fin.map(([k, id]) => `<div class="li"><span class="chip" ${col(k)}>${esc(CM[k].short)}</span><div>Finished ${esc(id)} ${esc(ltitle(k, id))}</div><span></span></div>`).join("")}
   </div>
   <form id="evForm" class="row" style="margin-top:12px"><input id="evT" placeholder="Add an event or deadline on this day" style="flex:1 1 240px" maxlength="120"><button class="sm pri">Add</button></form>
  </div>`;
}

function vGrades() {
  const sc = k => Object.entries(S(k).quiz || {}).map(([id, q]) => ({id, ...q}));
  const all = KEYS.flatMap(k => sc(k)), avg = all.length ? all.reduce((a, q) => a + q.score / q.total, 0) / all.length : null;
  const capPass = KEYS.reduce((a, k) => a + (CT[k]?.levels || []).filter(L => capRes(k, L).pass).length, 0);
  return `<h1>Gradebook</h1><p class="lede">Every checkpoint score, review result and Claude's capstone scores from all four courses. You never score yourself. Checkpoints pass at 75%. Capstones pass at 15 of 20 with no criterion below 2.</p>
  <div class="grid2"><div class="card"><p class="note" style="margin:0">Checkpoint average</p><div class="big">${avg == null ? "–" : Math.round(avg * 100) + "%"}</div><p class="note">${all.length} checkpoints taken</p></div>
  <div class="card"><p class="note" style="margin:0">Capstones passed</p><div class="big">${capPass}<span style="font-size:20px"> / ${KEYS.reduce((a, k) => a + (CT[k]?.levels.length || 0), 0)}</span></div><p class="note">${Object.keys(FBA()).length} pieces of work graded by Claude. <a href="#feedback">Get feedback</a></p></div></div>
  ${KEYS.map(k => { const rows = order(k).filter(o => full(k, o.id)), L = CT[k]?.levels || [];
    return `<h2><span class="chip" ${col(k)} style="font-size:inherit;color:inherit">${esc(CM[k].name)}</span></h2><div class="scroll"><table><tr><th>Lesson</th><th class="num">Checkpoint</th><th class="num">Exercise (Claude)</th><th class="num">Reviews right</th><th class="num">Finished</th></tr>
    ${rows.map(o => { const q = S(k).quiz?.[o.id], lg = D.revLog.filter(r => r.k === k + ":" + o.id), ok = lg.filter(r => r.ok).length;
      return `<tr><td>${esc(o.id)} ${esc(ltitle(k, o.id))}</td><td class="num">${q ? `${q.score}/${q.total}${q.score / q.total >= .75 ? "" : ` <span class="pill red">Retake</span>`}` : "–"}</td><td class="num">${fbCell(k, o.id, S(k).notes?.[o.id])}</td><td class="num">${lg.length ? ok + "/" + lg.length : "–"}</td><td class="num">${D.doneAt[k + ":" + o.id] ? fmt(D.doneAt[k + ":" + o.id]) : "–"}</td></tr>`; }).join("")}</table></div>
    <div class="scroll"><table style="margin-top:10px"><tr><th>Capstone</th>${crit(k).map(c => `<th class="num">${esc(c)}</th>`).join("")}<th class="num">Claude's total</th><th>Result</th><th>Real-world proof</th></tr>
    ${L.map(Lv => { const r = capRes(k, Lv), m = S(k).miles?.[Lv.id]; return `<tr><td>Level ${Lv.n}: ${esc(Lv.title)}</td>${crit(k).map(c => `<td class="num">${esc(r.sc[c] ?? "–")}</td>`).join("")}<td class="num">${r.all ? r.tot + "/20" : "–"}</td><td>${pending(k, Lv.id) ? `<span class="note">Grading…</span>` : r.all ? (r.pass ? `<span class="pill ok">Pass</span>` : `<span class="pill red">Revise</span>`) : `<button class="sm" data-go="${k}|capstones">Score</button>`}</td><td>${m?.done ? "✓ " + esc(m.date || "") : "–"}</td></tr>`; }).join("")}</table></div>`; }).join("")}${vizCheck()}`;
}
/* Do the visuals help? Compare finished lessons with visuals against those without. */
function vizCheck() {
  const g = {y: {n: 0, sc: 0, nq: 0, tq: 0}, n: {n: 0, sc: 0, nq: 0, tq: 0}};
  for (const k of KEYS) { const V = new Set(CM[k].viz || []);
    for (const o of order(k)) { if (!full(k, o.id)) continue; const q = S(k).quiz?.[o.id]; if (!q && !isDone(k, o.id)) continue;
      const G = g[V.has(o.id) ? "y" : "n"]; G.n++; G.tq += D.tq?.[k + ":l-" + o.id.toLowerCase().replace(".", "-")] || 0;
      if (q) { G.nq++; G.sc += q.first ?? Math.round(q.score / q.total * 100); } } }
  const row = (l, G) => `<tr><td>${l}</td><td class="num">${G.n}</td><td class="num">${G.nq ? Math.round(G.sc / G.nq) + "%" : "–"}</td><td class="num">${G.n ? (G.tq / G.n).toFixed(1) : "–"}</td></tr>`;
  const enough = g.y.nq >= 5 && g.n.nq >= 5;
  return `<h2>Do the visuals help?</h2><p class="note">Lessons with a diagram or chart, compared with lessons without, across all four courses. First-try checkpoint score and tutor questions asked while the lesson was open. Scores from before Dec 5, 2026 count your latest try.</p>
  <div class="scroll"><table><tr><th>Lessons</th><th class="num">Finished</th><th class="num">First-try checkpoint</th><th class="num">Tutor questions per lesson</th></tr>${row("With visuals", g.y)}${row("Without visuals", g.n)}</table></div>
  <p class="note">${enough ? "Read it as a hint, not proof: the lessons differ in difficulty too." : "Needs at least 5 finished checkpoints in each group before the comparison means much."}</p>`;
}
function capRes(k, L) { const g = FBA()[k + ":" + L.id]; return {tot: g?.tot || 0, all: !!g, pass: !!g?.pass, sc: g?.scores || {}}; }

const STEPS = ["Learned", "Practiced", "Retained", "Proven"];
function mastery(k, id) {
  if (!full(k, id)) return -1;
  if (!isDone(k, id)) return 0;
  const r = D.rev[k + ":" + id] || {box: 0}, L = levelOf(k, id), proven = L && S(k).miles?.[L.id]?.done;
  return proven ? 4 : r.box >= 4 ? 3 : r.box >= 2 ? 2 : 1;
}
function vMastery() {
  return `<h1>Mastery</h1><p class="lede">One row per skill. Learned means you passed the checkpoint. Practiced means two spaced reviews in a row right. Retained means four, about a month later. Proven means you hit that level's real-world milestone.</p>
  <div class="legend">${STEPS.map((s, i) => `<span>${i + 1}. ${s}</span>`).join("")}</div>
  ${KEYS.map(k => { const o = order(k), cnt = [0, 0, 0, 0, 0], wr = o.filter(x => full(k, x.id)).length; o.forEach(x => { const m = mastery(k, x.id); if (m > 0) cnt[m]++; });
   return `<h2>${esc(CM[k].name)}</h2><div class="stack" ${col(k)} title="Share of written skills at each step">${[1, 2, 3, 4].map(i => `<i style="width:${wr ? cnt[i] / wr * 100 : 0}%;background:var(--c);opacity:${.3 + i * .175}"></i>`).join("")}</div>
   <p class="note">${STEPS.map((s, i) => `${cnt[i + 1]} ${s.toLowerCase()}`).join(" · ")} · ${wr} skills written, ${o.length - wr} still to be written</p>
   ${(CT[k]?.levels || []).map(L => `<h3>Level ${L.n}: ${esc(L.title)}</h3>${L.lessons.map(id => { const m = mastery(k, id); return `<div class="mrow" ${col(k)}><b>${esc(id)}</b><div>${esc(lskill(k, id))}${m < 0 ? ` <span class="pill guess">Not written yet</span>` : ""}</div><div class="steps" title="${m > 0 ? STEPS[m - 1] : "Not started"}">${[1, 2, 3, 4].map(i => `<span class="${m >= i ? "on" : ""}"></span>`).join("")}</div></div>`; }).join("")}`).join("")}`; }).join("")}`;
}

function vNotes() {
  const items = [];
  for (const k of KEYS) {
    for (const [id, txt] of Object.entries(S(k).notes || {})) if (String(txt).trim()) items.push({k, src: "Exercise · Lesson " + id + " · " + ltitle(k, id), body: txt, go: lslug(id)});
    for (const [L, m] of Object.entries(S(k).miles || {})) if (m?.note?.trim()) items.push({k, src: "Milestone " + L, body: m.note, go: "capstones"});
  }
  // notes typed with a lesson's Note button sit with your own notes (Erik, 2026-12-05); they're edited in the lesson
  const lnotes = KEYS.flatMap(k => Object.entries(S(k).lnote || {}).filter(([, n]) => String(n?.t || "").trim()).map(([id, n]) => ({lesson: id, k, t: `Lesson ${id} · ${ltitle(k, id)}`, b: n.t, u: n.u || ""})));
  const own = D.notes.concat(lnotes).sort((a, b) => a.u < b.u ? 1 : -1);
  const q = noteQ.toLowerCase(), hit = s => !q || String(s).toLowerCase().includes(q);
  const en = editNote ? D.notes.find(n => n.id === editNote) : null;
  return `<h1>Notes</h1><p class="lede">Your own notes, plus every note you've typed inside a lesson or milestone in any course. Search them all at once.</p>
  <input id="noteQ" placeholder="Search notes" value="${esc(noteQ)}" aria-label="Search notes">
  <form class="card paper" id="noteForm"><h2 class="h3" style="margin-top:0">${en ? "Edit note" : "New note"}</h2><div class="grid2"><label class="fields">Title<input id="nT" maxlength="120" value="${esc(en?.t || "")}"></label><label class="fields">Course<select id="nK"><option value="">General</option>${M.map(c => `<option value="${c.key}" ${en?.k === c.key ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></label></div>
  <label class="fields" style="margin-top:10px">Note<textarea id="nB">${esc(en?.b || "")}</textarea></label><div class="row" style="margin-top:10px"><button class="pri">${en ? "Save changes" : "Add note"}</button>${en ? `<button type="button" id="nCancel">Cancel</button>` : ""}</div></form>
  <h2>Your notes</h2>${own.filter(n => hit(n.t + " " + n.b)).map(n => `<div class="card"${n.k ? " " + col(n.k) : ""}><div class="row" style="justify-content:space-between"><b>${esc(n.t || "Untitled")}</b><span class="note">${n.k ? `<span class="chip" ${col(n.k)}>${esc(CM[n.k].short)}</span> · ` : ""}${n.u ? fmt(n.u.slice(0, 10)) : ""}</span></div><p style="white-space:pre-wrap;margin:8px 0">${esc(n.b)}</p><div class="row">${n.lesson ? `<button class="sm" data-go="${n.k}|${lslug(n.lesson)}">Open lesson to edit</button>` : `<button class="sm" data-nedit="${esc(n.id)}">Edit</button><button class="sm" data-ndel="${esc(n.id)}">Delete</button>`}</div></div>`).join("") || `<p class="note">${q ? "No matches." : "None yet."}</p>`}
  <h2>From your courses</h2>${items.filter(n => hit(n.src + " " + n.body)).map(n => `<div class="card"><div class="row" style="justify-content:space-between"><span class="chip" ${col(n.k)}>${esc(CM[n.k].short)} · ${esc(n.src)}</span><button class="sm" data-go="${n.k}|${n.go}">Open</button></div><p style="white-space:pre-wrap;margin:8px 0 0">${esc(n.body)}</p></div>`).join("") || `<p class="note">${q ? "No matches." : "Notes you type in lessons show up here."}</p>`}`;
}

function vTools() {
  const q = toolQ.toLowerCase(), rec = D.recent.filter(r => CM[r[0]]).slice(0, 6);
  return `<h1>Tool library</h1><p class="lede">All ${M.reduce((a, c) => a + c.tools.length, 0)} working tools from the four courses. Each opens in its course's floating tool window, with your saved numbers.</p>
  <input id="toolQ" placeholder="Search tools, e.g. tax, pricing, cash" value="${esc(toolQ)}" aria-label="Search tools">
  ${rec.length && !q ? `<h2>Recently used</h2><div class="tl">${rec.map(([k, t]) => `<a href="#" data-tool="${k}|${t}" ${col(k)}>${esc((CM[k].tools.find(x => x[0] === t) || [, t])[1])}</a>`).join("")}</div>` : ""}
  ${M.map(c => { const ts = c.tools.filter(t => !q || t[1].toLowerCase().includes(q) || c.name.toLowerCase().includes(q)); return ts.length ? `<h2>${esc(c.name)}</h2><div class="tl">${ts.map(([t, n]) => `<a href="#" data-tool="${c.key}|${t}" ${col(c.key)}>${esc(n)}</a>`).join("")}</div>` : ""; }).join("")}
  <p class="note">The calculator and tutor in the top bar work everywhere, including inside each course.</p>`;
}

function vSettings() {
  return `<h1>Settings</h1><p class="lede">The plan is built from these. Change them any time and every view updates.</p>
  <div class="card"><h2 class="h3" style="margin-top:0">Appearance</h2><p class="note">Light or dark for the whole desk and every course. Match device follows your phone's or computer's own setting.</p>
  <div class="row" role="radiogroup" aria-label="Appearance">${[["light", "Light"], ["dark", "Dark"], ["auto", "Match device"]].map(([v, n]) => `<button type="button" class="sm${theme() === v ? " pri" : ""}" role="radio" aria-checked="${theme() === v}" data-theme-set="${v}">${n}</button>`).join("")}</div></div>
  <div class="card"><h2 class="h3" style="margin-top:0">Study minutes per day <span class="pill guess">Starting guess</span></h2><p class="note">Defaults split your 5 hours as 45 minutes Monday to Thursday and 2 hours Saturday.</p>
  <div class="grid2" style="grid-template-columns:repeat(auto-fill,minmax(100px,1fr))">${[1, 2, 3, 4, 5, 6, 0].map(i => `<label class="fields">${DOW[i]}<input type="number" min="0" max="600" step="5" data-day="${i}" value="${+D.set.days[i] || 0}"></label>`).join("")}</div>
  <p><b>${weekTarget()} minutes a week</b> (${(weekTarget() / 60).toFixed(1)} hours)</p></div>
  <div class="card"><h2 class="h3" style="margin-top:0">Main course (focus mode)</h2><p class="note">One course at a time gets you to the finish. New lessons come only from your main course, and the others keep their spaced reviews so you don't forget them. When the main course has no written lessons left, the plan goes back to all four.</p>
  <label class="fields">Main course<select id="focusSel"><option value="all" ${D.set.focus === "all" ? "selected" : ""}>None: all four, balanced</option>${M.map(c => `<option value="${c.key}" ${D.set.focus === c.key ? "selected" : ""}>${esc(c.name)}${c.key === "business" ? " (suggested)" : ""}</option>`).join("")}</select></label>
  <p class="note"><b>Suggested: Business Owner.</b> Its Level 1 is how you find and win your first clients, which feeds your scoreboard. Switch to Sales and Marketing next, once you're having conversations.</p></div>
  <div class="card"><h2 class="h3" style="margin-top:0">Business action first</h2><p class="note">Each study day starts with one real-world task for your business: 15 minutes, or 30 on long days. It comes out of your study time on purpose.</p>
  <label class="row" style="gap:8px"><input type="checkbox" id="actOn" ${D.set.act !== "off" ? "checked" : ""} style="width:22px;height:22px"> Put a business action first in my plan</label>
  <h3>Weekly targets</h3><div class="grid2" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">${["out", "conv", "call"].map(t => `<label class="fields">${BT[t].n}<input type="number" min="0" max="500" data-tgt="${t}" value="${tgt(t)}"></label>`).join("")}</div></div>
  <div class="card"><h2 class="h3" style="margin-top:0">Course balance <span class="pill guess">Starting guess</span></h2><p class="note">Share of study time each course gets. Deadline prep always goes first. Pause a course to take it out of the plan.</p>
  ${M.map(c => `<div class="row" style="margin:8px 0" ${col(c.key)}><span class="tab"></span><span style="flex:1 1 180px">${esc(c.name)}</span><input type="number" min="0" max="100" data-w="${c.key}" value="${+D.set.w[c.key] || 0}" style="width:90px" aria-label="${esc(c.name)} share"><label class="row" style="gap:6px"><input type="checkbox" data-pause="${c.key}" ${D.set.paused[c.key] ? "checked" : ""} style="width:22px;height:22px"> Paused</label></div>`).join("")}</div>
  <div class="card"><h2 class="h3" style="margin-top:0">Reminders on your phone</h2><p class="note">This page can't send notifications by itself, so it hands your phone a calendar file instead. It adds a repeating study session on each day you study (using the minutes above), and every tax and filing deadline with alerts a week and a day before. Each event links back here. Add it again after you change your study days, and delete the old "Learning Desk" events first.</p>
  <div class="grid2" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr))"><label class="fields">Study session start time<input type="time" id="remT" value="${esc(D.set.remT || "19:00")}"></label></div>
  <div class="row" style="margin-top:12px"><button id="icsBtn"${dls ? "" : " disabled"}>Add reminders to my calendar</button><span class="note" id="icsMsg" role="status">${dls ? "" : "Saving files isn't available in this view. Open the Learning Desk in Safari to add reminders."}</span></div></div>
  ${window.DESK_APP?.settingsHTML?.() || ""}
  <div class="card"><h2 class="h3" style="margin-top:0">Your data</h2><p class="note">${esc(saveNote)}. ${window.DESK_APP ? "Everything is saved on this device first, then synced to your Learning Desk account so your phone and computer match. To have Claude grade or plan from it, copy a backup below and paste it into the Course Creation project." : "Everything is saved in this dashboard's own record, which Claude can read when you ask it to grade or plan. Progress in the old separate course apps is not read here."}</p>
  <button id="copyData">Copy a backup of everything</button> <span class="note" id="copyMsg"></span></div>`;
}


/* ---------- business results: scoreboard, action first, focus mode, feedback, weekly check-in ----------
   Added Dec 2026 to raise the odds of a real business, not just finished lessons. All stored in dash/main:
   biz.log [{id,d,t,n,note,x}] (x = removed; entries are never deleted so syncing can't bring them back),
   biz.tgt weekly targets, act {date: date done}, fb {"k:id": Claude grade}, capWork {"k:Lid": capstone text},
   wk {monday: weekly check-in}, set.focus (main course key or "all"), set.act ("off" hides the daily action).
   mentor/main is written only by Claude (the mentor) and read here. */
const BT = {out: {n: "Outreach sent", u: ""}, conv: {n: "Conversations", u: ""}, call: {n: "Discovery calls", u: ""}, prop: {n: "Proposals sent", u: ""},
  client: {n: "Clients signed", u: ""}, rev: {n: "Revenue", u: "$"}, cost: {n: "Costs", u: "$"}};
const money = n => "$" + Math.round(n).toLocaleString("en-US");
const bz = () => (D.biz ||= {log: [], tgt: {out: 15, conv: 3, call: 1}});
const tgt = t => +(bz().tgt?.[t] ?? {out: 15, conv: 3, call: 1}[t]) || 0;
const bsum = (t, from = "0000", to = "9999") => bz().log.filter(e => !e.x && e.t === t && e.d >= from && e.d <= to).reduce((a, e) => a + (+e.n || 0), 0);
const wkSum = (t, m0 = monday(today())) => bsum(t, m0, add(m0, 6));
const actDays = n => { let c = 0; for (let i = 0; i < n; i++) if (D.act?.[add(today(), -i)]) c++; return c; };
const planDays = n => { let c = 0; for (let i = 0; i < n; i++) if (+D.set.days[pd(add(today(), -i)).getDay()]) c++; return c; };
const blog = (t, n, note = "") => { if (!BT[t] || !(+n > 0)) return; bz().log.push({id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), d: today(), t, n: +n, note: String(note).slice(0, 200)}); saveD(); };

function bizAction() {
  if (bsum("conv") < 10) return {t: "Ask 3 local owners for a 15-minute chat", s: "Pick a restaurant, a trades business and a shop near you. Ask how they get customers now. You're learning, not selling, so no pitch. Goal: 10 conversations before you build anything.", btn: "Done: log 3 messages", log: ["out", 3], go: "business|l-1-4"};
  if (bsum("call") < 1) return {t: "Offer 2 owners a free 20-minute marketing check", s: "Go back to the owners who talked most about their problem. Offer a short call where you look at their Google profile and website and give them 3 fixes.", btn: "Done: log 2 offers", log: ["out", 2], go: "sales|home"};
  if (bsum("client") < 1) return {t: "Ask for a paid pilot", s: "Follow up with everyone you've had a call with. Offer a small fixed-price first project with a clear result and a date, and ask directly if they'd like to start.", btn: "Done: log 1 proposal", log: ["prop", 1], go: "business|l-1-7"};
  return {t: "Deliver, then ask for a referral", s: "Do one piece of client work, then ask a happy client who else they know. Send 3 new outreach messages too, so new work keeps coming.", btn: "Done: log 3 messages", log: ["out", 3]};
}

function scoreCard() {
  const row = t => { const v = wkSum(t), g = tgt(t); return `<span>${BT[t].n}</span><b class="${g && v >= g ? "good" : ""}">${v} <span class="note">/ ${g}</span></b>`; };
  return `<div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Business this week</h3><a href="#score" class="note">Scoreboard</a></div>
   <div class="proof" style="margin-top:8px">${row("out")}${row("conv")}${row("call")}<span>Revenue this month</span><b>${money(bsum("rev", today().slice(0, 7) + "-01", today().slice(0, 7) + "-31"))}</b></div>
   <div class="row" style="margin-top:10px"><button class="sm" data-blog="out|1">+1 outreach</button><button class="sm" data-blog="conv|1">+1 conversation</button><button class="sm" data-blog="call|1">+1 call</button></div></div>`;
}

function vScore() {
  const t = today(), m0 = monday(t), mon = t.slice(0, 7), mf = mon + "-01", mt = mon + "-31";
  const meter = typ => { const v = wkSum(typ), g = tgt(typ); return `<div class="card"><p class="note" style="margin:0">${BT[typ].n} this week</p><div class="big">${v}<span style="font-size:20px"> / ${g}</span></div><div class="meter"><i style="width:${Math.min(100, g ? v / g * 100 : 0)}%;${g && v >= g ? "background:var(--ok)" : ""}"></i></div></div>`; };
  const fun = ["out", "conv", "call", "prop", "client"].map(k => [k, bsum(k)]);
  const pct = (a, b) => b ? Math.round(a / b * 100) + "%" : "–";
  const rev = bsum("rev"), cost = bsum("cost"), mrev = bsum("rev", mf, mt), mcost = bsum("cost", mf, mt);
  const weeks = Array.from({length: 8}, (_, i) => add(m0, -7 * i));
  const recent = bz().log.filter(e => !e.x).slice(-12).reverse();
  return `<h1>Scoreboard</h1><p class="lede">The numbers that make a business: messages sent, conversations, calls, clients and money. Log them as they happen. Lessons matter only if these move.</p>
  <div class="card paper"><h2 class="h3" style="margin-top:0">Log something</h2>
   <div class="row">${["out", "conv", "call", "prop", "client"].map(k => `<button class="sm" data-blog="${k}|1">+1 ${{out: "outreach", conv: "conversation", call: "discovery call", prop: "proposal", client: "client"}[k]}</button>`).join("")}</div>
   <form id="bizForm" class="row" style="margin-top:12px;align-items:flex-end"><label class="fields">What<select id="bT">${Object.entries(BT).map(([k, b]) => `<option value="${k}">${esc(b.n)}</option>`).join("")}</select></label>
   <label class="fields">Amount<input id="bN" type="number" min="0" step="any" inputmode="decimal" style="width:120px" required></label><label class="fields" style="flex:1 1 200px">Note (optional)<input id="bNote" maxlength="200" placeholder="Who, or what for"></label><button class="pri">Add</button></form></div>
  <div class="grid2">${meter("out")}${meter("conv")}${meter("call")}<div class="card"><p class="note" style="margin:0">Profit this month</p><div class="big" style="${mrev - mcost < 0 ? "color:var(--red)" : ""}">${money(mrev - mcost)}</div><p class="note">${money(mrev)} in, ${money(mcost)} out. ${mrev && mrev >= mcost ? "Break-even month so far." : "Not at break-even yet."}</p></div></div>
  <h2>Your funnel, all time</h2><p class="note">Each step shows how many of the step before turned into the next. Low numbers point to what to fix: the message, the offer, or the ask.</p>
  <div class="scroll"><table><tr>${fun.map(([k]) => `<th class="num">${esc(BT[k].n)}</th>`).join("")}</tr><tr>${fun.map(([, v]) => `<td class="num"><b>${v}</b></td>`).join("")}</tr>
  <tr>${fun.map(([k, v], i) => `<td class="num note">${i ? pct(v, fun[i - 1][1]) : ""}</td>`).join("")}</tr></table></div>
  <p>Total revenue <b>${money(rev)}</b> · total costs <b>${money(cost)}</b> · profit <b>${money(rev - cost)}</b></p>
  <h2>Last 8 weeks</h2><div class="scroll"><table><tr><th>Week of</th>${["out", "conv", "call", "client", "rev"].map(k => `<th class="num">${esc(BT[k].n)}</th>`).join("")}<th class="num">Action days</th></tr>
  ${weeks.map(w => `<tr><td>${fmt(w)}</td>${["out", "conv", "call", "client"].map(k => `<td class="num">${wkSum(k, w)}</td>`).join("")}<td class="num">${money(wkSum("rev", w))}</td><td class="num">${Array.from({length: 7}, (_, i) => D.act?.[add(w, i)] ? 1 : 0).reduce((a, b) => a + b, 0)}</td></tr>`).join("")}</table></div>
  <h2>Recent entries</h2><div class="list">${recent.map(e => `<div class="li"><span class="date">${fmt(e.d)}</span><div><b>${esc(BT[e.t]?.n || e.t)}: ${BT[e.t]?.u === "$" ? money(e.n) : esc(e.n)}</b>${e.note ? `<div class="note">${esc(e.note)}</div>` : ""}</div><button class="sm" data-bdel="${e.id}" aria-label="Remove this entry">Remove</button></div>`).join("") || `<div class="empty">Nothing logged yet. Start with today's business action on the Today page.</div>`}</div>
  <p class="note">Weekly targets live in <a href="#settings">Settings</a>.</p>`;
}

/* lessons started but not finished: opened, timed, or with any saved answer, and not yet passed */
function incList() {
  const out = [];
  for (const k of KEYS) { const s = S(k);
    for (const o of order(k)) { const id = o.id; if (!full(k, id)) continue;
      const qd = Object.keys(s.qd?.["quiz-" + id] || {}).length, nq = CT[k].lessons[id].quiz?.length || 0, q = s.quiz?.[id];
      const pr = Object.values(s.prac?.[id] || {}).filter(r => r && r.v !== undefined).length, wr = Object.values(s.wr?.[id] || {}).filter(v => String(v).trim()).length;
      const ex = (s.notes?.[id] || "").trim().length > 0, mins = Math.round((s.time?.[id] || 0) / 60), seen = s.seen?.[id];
      if (!(isDone(k, id) || qd || q || pr || wr || ex || Object.keys(s.pd?.[id] || {}).length)) continue; // Erik: only opened or timed doesn't count, something must be answered
      // unanswered: practice items not checked or written, an empty exercise, or a checkpoint not taken (Erik: a passed lesson still counts as incomplete)
      const items = CT[k].lessons[id].practice || [], prTot = items.length, wrTot = items.filter(it => it.t === "write").length, auto = prTot - wrTot;
      const prDone = items.filter((it, i) => it.t !== "write" && s.prac?.[id]?.[i]?.v !== undefined).length;
      const hasEx = !!CT[k].lessons[id].exercise, left = (auto - prDone) + (wrTot - wr) + (hasEx && !ex ? 1 : 0) + (q ? 0 : nq);
      if (!left) continue;
      const bits = [];
      if (isDone(k, id)) bits.push("checkpoint passed");
      bits.push(`${left} question${left > 1 ? "s" : ""} unanswered`);
      if (q && !isDone(k, id)) bits.push(`checkpoint ${q.score} of ${q.total}, below 75%`); else if (!q) if (qd) bits.push(`checkpoint ${qd} of ${nq} answered`);
      if (pr) bits.push(`${pr} practice item${pr > 1 ? "s" : ""} done`); if (wr) bits.push(`${wr} written answer${wr > 1 ? "s" : ""} saved`);
      if (ex) bits.push(s.sub?.[id] ? "exercise submitted" : "exercise drafted, not submitted"); if (mins) bits.push(`${mins} min spent`);
      out.push({k, id, bits, last: seen || ""});
    } }
  return out.sort((a, b) => a.last < b.last ? 1 : -1);
}
function vIncomplete() {
  const L = incList();
  return `<h1>Incomplete</h1><p class="lede">Lessons where you've answered at least one thing but still have a question unanswered, newest first: practice items, written answers, the exercise, or the checkpoint. A lesson stays here until every question has an answer, even after you pass it. Everything you typed or picked is saved.</p>
  <div class="list">${L.map(x => `<div class="li" ${col(x.k)}><span class="tab"></span><div><b>${esc(x.id)} ${esc(ltitle(x.k, x.id))}</b><div class="note">${esc(CM[x.k].short)}${x.bits.length ? " · " + esc(x.bits.join(", ")) : " · opened"}${x.last ? " · started " + fmt(x.last) : ""}</div></div><button class="sm pri" data-go="${x.k}|${lslug(x.id)}">Continue</button></div>`).join("") || `<div class="empty">Nothing half-done. A lesson shows up here once you've answered something in it but not everything.</div>`}</div>`;
}

/* focus mode: one main course gets all new lessons until it has none left */
const focusK = () => { const f = D.set.focus; if (!f || f === "all" || !CM[f] || D.set.paused[f]) return null; return order(f).some(o => full(f, o.id) && !isDone(f, o.id)) ? f : null; };
function focusCard() {
  if (D.set.focus) return "";
  return `<div class="card paper"><h2 class="h3" style="margin-top:0">Pick one main course</h2><p class="note" style="margin-top:0">Four courses at about an hour a week each means none gets finished. Your main course gets all new lessons. The others keep their reviews. I suggest Business Owner first, because its Level 1 is how you find your first clients.</p>
   <div class="row">${M.map(c => `<button class="sm${c.key === "business" ? " pri" : ""}" data-focus="${c.key}">${esc(c.name)}${c.key === "business" ? " (suggested)" : ""}</button>`).join("")}<button class="sm" data-focus="all">Keep all four</button></div></div>`;
}

/* mentor notes from Claude */
function mentorCard() {
  const n = (MENTOR.notes || []).filter(x => x && x.text && !D.mseen?.[x.id]).sort((a, b) => a.d < b.d ? 1 : -1)[0];
  if (!n) return "";
  return `<section class="card" style="border-left:6px solid var(--ink)" aria-labelledby="mnH"><h2 id="mnH" class="h3" style="margin-top:0">From your mentor · ${fmt(n.d)}</h2><p style="white-space:pre-wrap;margin:0 0 10px">${esc(n.text)}</p><button class="sm" data-mseen="${esc(n.id)}">Got it</button> <a href="#checkin" class="note">All check-ins</a></section>`;
}

/* weekly check-in */
const wkKey = () => monday(today());
const ckDue = () => [5, 6, 0].includes(new Date().getDay()) && !D.wk?.[wkKey()];
let ckOpen = false;
function weekStats(m0) {
  const e = add(m0, 6); let mins = 0, les = 0;
  for (let d = m0; d <= e; d = add(d, 1)) mins += minsOn(d);
  les = Object.values(D.doneAt).filter(d => d >= m0 && d <= e).length;
  const rv = D.revLog.filter(r => r.d >= m0 && r.d <= e);
  return {mins, target: weekTarget(), les, rev: rv.length, revOk: rv.filter(r => r.ok).length, act: Array.from({length: 7}, (_, i) => D.act?.[add(m0, i)] ? 1 : 0).reduce((a, b) => a + b, 0),
    out: wkSum("out", m0), conv: wkSum("conv", m0), call: wkSum("call", m0), prop: wkSum("prop", m0), client: wkSum("client", m0), money: wkSum("rev", m0), cost: wkSum("cost", m0), tgt: {...bz().tgt}};
}
function statsText(s) {
  return `Study ${s.mins} of ${s.target} min, ${s.les} lessons, ${s.rev} reviews (${s.revOk} right). Business actions on ${s.act} days. Outreach ${s.out}/${s.tgt.out ?? 15}, conversations ${s.conv}/${s.tgt.conv ?? 3}, calls ${s.call}/${s.tgt.call ?? 1}, proposals ${s.prop}, clients ${s.client}. Revenue ${money(s.money)}, costs ${money(s.cost)}.`;
}
function vCheckin() {
  const k = wkKey(), cur = D.wk?.[k], prevK = add(k, -7), prev = D.wk?.[prevK], s = weekStats(k);
  const past = Object.entries(D.wk || {}).sort((a, b) => a[0] < b[0] ? 1 : -1);
  const notes = MENTOR.notes || [];
  const form = !cur || ckOpen, dr = !cur ? D.ckDraft?.[k] : null;
  return `<h1>Weekly check-in</h1><p class="lede">Ten minutes at the end of each week. Look at the numbers, name what got in the way, and commit to three things. Claude, as your mentor, reads it Sunday evening and replies here and in the Course Creation project.</p>
  <div class="card"><h2 class="h3" style="margin-top:0">Week of ${fmt(k)} so far</h2><p style="margin:0">${esc(statsText(s))}</p></div>
  ${prev?.c?.length ? `<div class="card"><h2 class="h3" style="margin-top:0">Last week you committed to</h2>${prev.c.map((c, i) => `<label class="row" style="gap:8px;margin:6px 0"><input type="checkbox" data-kept="${i}" ${cur?.kept?.[i] || D.wkKept?.[k]?.[i] ? "checked" : ""} style="width:22px;height:22px"> ${esc(c)}</label>`).join("")}<p class="note">Tick the ones you kept. Honest beats impressive.</p></div>` : ""}
  ${form ? `<form id="ckForm" class="card"><h2 class="h3" style="margin-top:0">This week</h2>
   <label class="fields">What went well?<textarea id="ckW" rows="3">${esc(cur?.wins || dr?.wins || "")}</textarea></label>
   <label class="fields">What got in the way, and what will you change?<textarea id="ckB" rows="3">${esc(cur?.block || dr?.block || "")}</textarea></label>
   <p class="note" style="margin-bottom:4px">Three commitments for next week. Make each one specific: what, when, and how many.</p>
   ${[0, 1, 2].map(i => `<label class="fields"><span class="sr">Commitment ${i + 1}</span><input id="ckC${i}" maxlength="200" value="${esc(cur?.c?.[i] || dr?.c?.[i] || "")}" placeholder="${["Send 15 outreach messages, 5 each Mon, Wed, Fri at 8 AM", "Finish lesson 1.4 on Tuesday evening", "Book 1 discovery call by Friday"][i]}"></label>`).join("")}
   <p class="note">Small and kept beats big and missed. Your mentor tells you if they look too big or too small.</p>
   <div class="row"><button class="pri">Save check-in</button>${cur ? `<button type="button" class="sm" id="ckCancel">Cancel</button>` : ""}</div></form>`
  : `<div class="card"><p style="margin-top:0"><b>Saved.</b> Your mentor reads it Sunday evening.</p><div class="row"><button class="sm" id="ckEdit">Edit</button><button class="sm" id="ckClaude">Talk it through with Claude now</button></div></div>`}
  <h2>Past check-ins</h2><div class="list">${past.map(([w, c]) => { const mn = notes.filter(n => n.week === w); return `<div class="card"><b>Week of ${fmt(w)}</b><p class="note" style="margin:4px 0">${esc(c.sum ? statsText(c.sum) : "")}</p>${c.c?.length ? `<p style="margin:4px 0">Commitments: ${c.c.map(esc).join(" · ")}</p>` : ""}${mn.map(n => `<p style="white-space:pre-wrap;margin:8px 0 0;border-left:4px solid var(--ink);padding-left:10px"><b>Mentor:</b> ${esc(n.text)}</p>`).join("")}</div>`; }).join("") || `<div class="empty">Your first check-in shows up here.</div>`}</div>`;
}

/* feedback: Claude grades real work against the course rubric */
let fbSel = null, fbBusy = false, fbMsg = "";
const GEN = {Evidence: ["Built from real material: interviews, statements, primary sources", "Claims rest on guesses", "Some real material, loosely used", "Most points trace to real quotes or numbers", "Every point traces to cited quotes or numbers"],
  Numbers: ["Calculations are correct and tie together", "Missing or wrong", "Some math, gaps or errors", "Correct and consistent", "Correct, checked, and stress-tested"],
  Decisions: ["Clear choices with reasons and dates", "No decision", "A decision without reasons", "Decision with reasons and a date", "Decision, reasons, date, and what would change it"],
  Application: ["Fits Erik's real business and life", "Generic", "Partly tailored", "Clearly about his own business", "Specific enough to act on tomorrow"],
  Communication: ["Someone else could follow it", "Hard to follow", "Followable with effort", "Clear and organized", "A client, banker or mentor could act on it"]};
const RUB = k => CT[k]?.capRubric ? CT[k].capRubric.map(r => ({n: r[0], d: r[1], l: r.slice(2, 6)})) : crit(k).map(c => ({n: c, d: GEN[c]?.[0] || "", l: (GEN[c] || ["", "1", "2", "3", "4"]).slice(1)}));
function fbItem(k, id) {
  const Lv = (CT[k]?.levels || []).find(L => L.id === id);
  if (Lv) return {k, id, cap: true, title: `Level ${Lv.n} capstone: ${Lv.title}`, task: Lv.capstone + (Lv.checks?.length ? " Level checks: " + Lv.checks.join("; ") + "." : ""), skill: Lv.sub || "", work: D.capWork?.[k + ":" + id] || ""};
  const L = CT[k]?.lessons[id]; if (!L) return null;
  // written practice answers (practice.js, courses/<k>.wr[id]) are graded with the lesson's exercise
  const wr = S(k).wr?.[id] || {}, wq = (L.practice || []).map((p, i) => [p, i]).filter(([p, i]) => p.t === "write" && (wr[i] || "").trim());
  const strip = h => String(h).replace(/<[^>]+>/g, "");
  const extra = wq.length ? "\n\n--- Written checks ---\n" + wq.map(([p, i]) => `Q${i + 1}: ${strip(p.q)}\nStrong answer covers: ${p.look.map(strip).join("; ")}\nErik: ${wr[i].trim()}`).join("\n\n") : "";
  return {k, id, title: `${id} ${L.title}`, task: strip(L.exercise?.prompt || ""), skill: L.skill || "", work: (S(k).notes?.[id] || "") + extra};
}
function fbPrompt(it) {
  const r = RUB(it.k);
  return `You are a demanding but fair business mentor grading Erik's real work. Erik is a beginner in Maine, USA, building an AI-assisted marketing service for local small businesses. Grade honestly and do not inflate: 3 means solid work a paying client or banker would accept, 4 means professional quality.

Course: ${CM[it.k].name}
${it.cap ? "Capstone" : "Lesson exercise"}: ${it.title}
Task: ${it.task}
Skill being tested: ${it.skill}

Rubric, score each criterion 1 to 4:
${r.map(c => `- ${c.n}: ${c.d}. 1 = ${c.l[0]}; 2 = ${c.l[1]}; 3 = ${c.l[2]}; 4 = ${c.l[3]}`).join("\n")}
Pass = 15 of 20 with no criterion below 2.${it.cap ? "" : " (For a short lesson exercise, judge it against what the task asked for.)"}

Erik's work:
"""
${it.work.trim()}
"""

Reply with: 1) each criterion's score with a one-sentence reason, 2) the two biggest strengths, 3) the three most important fixes in priority order, each with a concrete example of better work, 4) one real-world action for his business this week based on this work. Keep it under 400 words. End with exactly one line in this format and nothing after it:
SCORES: ${r.map(c => c.n + "=3").join("; ")}`;
}
function fbParse(k, text) {
  const line = (text.match(/SCORES?:\s*([^\n]+)/i) || [])[1]; if (!line) return null;
  const sc = {}; for (const c of RUB(k)) { const m = line.match(new RegExp(c.n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*[=:]\\s*([1-4])", "i")); if (!m) return null; sc[c.n] = +m[1]; }
  const v = Object.values(sc), tot = v.reduce((a, b) => a + b, 0);
  return {scores: sc, tot, pass: tot >= 15 && v.every(x => x >= 2)};
}
function fbSave(it, text) {
  const p = fbParse(it.k, text); if (!p) return false;
  D.fb[it.k + ":" + it.id] = {d: today(), ...p, text: text.replace(/\n?SCORES?:[^\n]*\s*$/i, "").trim().slice(0, 4000), len: it.work.length};
  saveD(); return true;
}
const gradesFor = k => Object.fromEntries(Object.entries(FBA()).filter(([key]) => key.startsWith(k + ":")).map(([key, v]) => [key.slice(k.length + 1), v]));
function FBA() { const a = {...(GRADES.items || {})}; for (const [k, v] of Object.entries(D.fb || {})) if (!a[k] || (v.d || "") >= (a[k].d || "")) a[k] = v; return a; }
const autoOn = () => !!window.DESK_APP && !sample;
// submissions waiting for Claude: exercises are submitted inside the lesson (courses/<k>.sub), capstones here (dash/main sub)
const subOf = (k, id) => (CT[k]?.levels || []).some(L => L.id === id) ? D.sub?.[k + ":" + id] : S(k).sub?.[id];
const pending = (k, id) => { const s = subOf(k, id), g = FBA()[k + ":" + id]; return !!s && (!g || !g.sub || g.sub < s.at); };
function fbCell(k, id, has) {
  const f = FBA()[k + ":" + id];
  if (f) return `<button class="sm" data-fbsel="${k}|${id}" title="See Claude's feedback">${f.tot}/20${f.pass ? "" : " ⚠"}</button>`;
  if (pending(k, id)) return `<span class="note">Grading…</span>`;
  return has && String(has).trim() ? `<button class="sm" data-fbsel="${k}|${id}">Grade</button>` : "–";
}
function vFeedback() {
  const ex = KEYS.flatMap(k => order(k).filter(o => full(k, o.id) && (S(k).notes?.[o.id] || "").trim().length > 15).map(o => ({k, id: o.id})));
  // capstones: anything graded or written, plus the next level in each course
  const caps = KEYS.flatMap(k => { const Ls = CT[k]?.levels || [], nx = Ls.find(L => !FBA()[k + ":" + L.id]?.pass);
    return Ls.filter(L => L === nx || FBA()[k + ":" + L.id] || (D.capWork?.[k + ":" + L.id] || "").trim()).map(L => ({k, id: L.id})); });
  const it = fbSel && fbItem(...fbSel.split("|")), f = it && FBA()[it.k + ":" + it.id];
  const list = arr => arr.map(x => { const i = fbItem(x.k, x.id), g = FBA()[x.k + ":" + x.id]; return `<div class="li" ${col(x.k)}><span class="tab"></span><div><b>${esc(i.title)}</b><div class="note">${esc(CM[x.k].short)} · ${g ? `Claude: ${g.tot}/20 ${g.pass ? "pass" : "revise"} · ${fmt(g.d)}${pending(x.k, x.id) ? " · resubmitted, regrading" : g.len !== i.work.trim().length && g.len !== i.work.length ? " · changed since, submit again for a new grade" : ""}` : pending(x.k, x.id) ? "Submitted, Claude is grading it (about 2 hours)" : i.work.trim() ? "Not submitted yet" : "Nothing written yet"}</div></div><button class="sm${fbSel === x.k + "|" + x.id ? " pri" : ""}" data-fbsel="${x.k}|${x.id}">${g ? "Open" : "Get feedback"}</button></div>`; }).join("");
  const panel = it ? `<section class="card" id="fbPanel" ${col(it.k)} aria-labelledby="fbH"><span class="chip" ${col(it.k)}>${esc(CM[it.k].name)}</span><h2 id="fbH" style="margin:8px 0 4px">${esc(it.title)}</h2>
   <p class="note"><b>Task:</b> ${esc(it.task)}</p>
   ${it.cap ? `<label class="fields">Your capstone (paste or write it here; it saves as you type)<textarea id="capW" data-capw="${it.k}:${it.id}" rows="10">${esc(it.work)}</textarea></label>`
     : `<p class="note" style="margin-bottom:4px"><b>Your work</b> (from the lesson's exercise box)</p><div class="card paper" style="white-space:pre-wrap;max-height:260px;overflow:auto">${esc(it.work) || "<i>Nothing written yet.</i>"}</div><button class="sm" data-go="${it.k}|${lslug(it.id)}">Edit in the lesson</button>`}
   <details style="margin-top:10px"><summary>Rubric</summary><div class="scroll"><table><tr><th>Criterion</th><th>1</th><th>2</th><th>3</th><th>4</th></tr>${RUB(it.k).map(c => `<tr><td><b>${esc(c.n)}</b><br><span class="note">${esc(c.d)}</span></td>${c.l.map(x => `<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</table></div></details>
   ${autoOn() ? `<div class="row" style="margin-top:12px;align-items:center"><button class="pri" id="fbSubmit" ${!it.cap ? "hidden" : ""}>${subOf(it.k, it.id) ? "Resubmit for grading" : "Submit for grading"}</button>${!it.cap ? `<span class="note">Submit exercises from the lesson, under your answer.</span>` : ""}<span class="note">${pending(it.k, it.id) ? "Submitted " + fmt(subOf(it.k, it.id).at.slice(0, 10)) + ". Claude is grading it." : ""}</span></div><details style="margin-top:10px"><summary>Or grade it now in the Claude app</summary>` : ""}
   <div class="row" style="margin-top:12px">${sample ? `<button class="pri" id="fbRun" ${fbBusy ? "disabled" : ""}>${fbBusy ? "Grading…" : "Grade it now"}</button>` : `<button class="pri" id="fbOpen">Open in Claude to grade</button>`}<button class="sm" id="fbCopy">Copy grading request</button></div>
   ${sample ? "" : `<p class="note">Claude opens with your work and the rubric ready (it uses your Claude usage). When Claude answers, copy its whole reply and paste it below so your grade is saved.</p>
   <label class="fields">Paste Claude's reply<textarea id="fbPaste" rows="5" placeholder="It ends with a line that starts SCORES:"></textarea></label><button id="fbSaveBtn">Save grade</button>`}
   ${autoOn() ? "</details>" : ""}<p class="note" role="status" id="fbMsg">${esc(fbMsg)}</p>
   ${f ? `<h3>Claude's feedback · ${fmt(f.d)} · ${f.tot}/20 ${f.pass ? `<span class="pill ok">Pass</span>` : `<span class="pill red">Revise</span>`}</h3><p class="note">${Object.entries(f.scores).map(([c, v]) => `${esc(c)} ${v}`).join(" · ")}</p><div style="white-space:pre-wrap">${esc(f.text)}</div>` : ""}</section>` : "";
  return `<h1>Get feedback</h1><p class="lede">Self-grading is too easy on yourself. Send your real work to Claude, which grades it against the course rubric like a demanding mentor and tells you the three fixes that matter most. Your gradebook shows these grades apart from self-scores.</p>
  ${autoOn() ? `<div class="card paper"><b>How it works:</b> tap <b>Submit for grading</b> under a lesson exercise, or on a capstone here. Claude checks for submissions every 2 hours from 8 AM to midnight, grades them against the rubric, and the grade and feedback show up here and in your gradebook.</div>` : ""}
  ${panel}
  <h2>Capstones</h2><div class="list">${list(caps)}</div>
  <h2>Lesson exercises you've written</h2><div class="list">${list(ex) || `<div class="empty">Write in a lesson's exercise box and it shows up here.</div>`}</div>`;
}
function fbOpenClaude(it) {
  const p = fbPrompt(it); navigator.clipboard?.writeText(p).catch(() => {});
  const url = "https://claude.ai/new" + (p.length < 6000 ? "?q=" + encodeURIComponent(p) : "");
  window.open(url, "_blank", "noopener");
  fbMsg = p.length < 6000 ? "Opened Claude with your work. When it answers, copy the reply and paste it below." : "Your work is long, so it's copied instead. Paste it into the new Claude chat, then paste the reply below.";
}

/* ---------- calendar reminders (.ics) ---------- */
let dls = null;
const DESK_URL = window.DESK_APP?.url || "https://claude.ai/artifact/SDdgpKyowBTN67Eot3a5ef";
function icsText() {
  const pad = n => String(n).padStart(2, "0"), now = new Date();
  const stamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}00Z`;
  const ics = s => String(s).replace(/[\\;,]/g, c => "\\" + c).replace(/\n/g, "\\n");
  const [hh, mm] = (D.set.remT || "19:00").split(":").map(Number);
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Learning Desk//EN", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Learning Desk"];
  const BY = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
  // one repeating study session per study day, starting from the next such day
  D.set.days.forEach((m, dow) => {
    m = +m || 0; if (!m) return;
    const d = new Date(); d.setDate(d.getDate() + ((dow - d.getDay() + 7) % 7)); d.setHours(hh, mm, 0, 0);
    const e = new Date(d.getTime() + m * 60000), f = x => `${x.getFullYear()}${pad(x.getMonth() + 1)}${pad(x.getDate())}T${pad(x.getHours())}${pad(x.getMinutes())}00`;
    L.push("BEGIN:VEVENT", `UID:desk-study-${BY[dow]}@learning-desk`, `DTSTAMP:${stamp}`, `DTSTART:${f(d)}`, `DTEND:${f(e)}`, `RRULE:FREQ=WEEKLY;BYDAY=${BY[dow]}`,
      `SUMMARY:${ics(`Learning Desk: ${m} min study`)}`, `DESCRIPTION:${ics("Open your Learning Desk for today's plan and any reviews due: " + DESK_URL)}`, `URL:${DESK_URL}`,
      "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Study session", "TRIGGER:PT0M", "END:VALARM", "END:VEVENT");
  });
  for (const x of DEADLINES) {
    if (D.ddone[x.id] || x.date < today()) continue;
    const d0 = x.date.replace(/-/g, ""), d1 = add(x.date, 1).replace(/-/g, "");
    L.push("BEGIN:VEVENT", `UID:desk-${x.id}@learning-desk`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${d0}`, `DTEND;VALUE=DATE:${d1}`,
      `SUMMARY:${ics("Due: " + x.t)}`, `DESCRIPTION:${ics(x.s + " Prep in your Learning Desk: " + DESK_URL)}`, `URL:${DESK_URL}`,
      "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${ics("In a week: " + x.t)}`, "TRIGGER:-P6DT15H", "END:VALARM",
      "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${ics("Tomorrow: " + x.t)}`, "TRIGGER:-PT15H", "END:VALARM", "END:VEVENT");
  }
  L.push("END:VCALENDAR");
  return L.map(l => { const out = []; while (l.length > 74) { out.push(l.slice(0, 74)); l = " " + l.slice(74); } out.push(l); return out.join("\r\n"); }).join("\r\n") + "\r\n";
}
async function saveIcs() {
  const msg = $("#icsMsg");
  if (!dls) { msg.textContent = "Saving files isn't available in this view. Open the Learning Desk in Safari to add reminders."; return; }
  try {
    await dls.save({filename: "learning-desk-reminders.ics", data: icsText()});
    msg.textContent = "Done. On iPhone, tap the file, then Add All to put the events in your calendar.";
  } catch (e) {
    msg.textContent = e?.code === "declined" ? "Cancelled." : e?.code === "rate_limited" ? "One moment, then try again." : "Your phone couldn't save the file here. Open the Learning Desk in Safari and try again.";
  }
}
(async () => { try { dls = await window.claude?.use?.("downloads"); } catch (e) {} if (view === "settings") rerender(); })();

/* ---------- routing ---------- */
const frames = {};
function openCourse(k, hash) {
  if (!CM[k]) return;
  if (hash) { const t = hash.replace(/^#/, ""); if (t.startsWith("t-")) { D.recent = [[k, t.slice(2)], ...D.recent.filter(r => !(r[0] === k && r[1] === t.slice(2)))].slice(0, 8); saveD(); } }
  const base = `c/${k}/index.html`;
  if (!frames[k]) { const f = document.createElement("iframe"); f.title = CM[k].name; f.src = base + (hash ? "#" + hash.replace(/^#/, "") : ""); $("#frames").appendChild(f); frames[k] = f; }
  else if (hash) frames[k].src = base + "#" + hash.replace(/^#/, "");
  if (location.hash !== "#course-" + k) location.hash = "course-" + k; else route();
}
function route() {
  applyTheme();
  const h = (location.hash || "#today").slice(1);
  view = views.some(v => v[0] === h) || (h.startsWith("course-") && CM[h.slice(7)]) ? h : "today";
  const isC = view.startsWith("course-");
  $("#main").classList.toggle("full", isC); document.documentElement.classList.toggle("incourse", isC); $("#main").hidden = isC; $("#frames").classList.toggle("on", isC);
  if (isC) {
    const k = view.slice(7);
    if (!frames[k] && offline()) {
      $("#main").classList.remove("full"); document.documentElement.classList.remove("incourse"); $("#main").hidden = false; $("#frames").classList.remove("on");
      $("#main").innerHTML = `<h1>${esc(CM[k].name)}</h1><div class="card paper"><p style="margin-top:0"><b>This course needs a connection to open the first time.</b> You're offline, and it hasn't been opened since this page loaded.</p><p>Courses you've already opened in this visit keep working offline, and so do Review and your plan. Your work saves on this phone and syncs when you're back online.</p><div class="row"><button class="pri" data-nav="review">Do a review instead</button><button data-nav="today">Back to today</button></div></div>`;
      rail(); return;
    }
    if (!frames[k]) { openCourse(k, where[k]?.hash || ""); return; }
    Object.entries(frames).forEach(([fk, f]) => f.classList.toggle("on", fk === k));
    document.title = CM[k].name + " · Learning Desk";
  } else {
    document.title = "Learning Desk";
    const fn = {today: vToday, courses: vCourses, score: vScore, checkin: vCheckin, incomplete: vIncomplete, feedback: vFeedback, week: vWeek, review: vReview, calendar: vCalendar, grades: vGrades, mastery: vMastery, notes: vNotes, tools: vTools, settings: vSettings}[view];
    $("#main").innerHTML = fn();
  }
  rail(); $("#rail").classList.remove("open");
}
const rerender = () => { if (view.startsWith("course-")) { rail(); return; } const y = scrollY, a = document.activeElement?.id; route(); scrollTo(0, y); if (a) { const el = document.getElementById(a); if (el) { el.focus(); try { const l = el.value.length; el.setSelectionRange(l, l); } catch (e) {} } } };
addEventListener("hashchange", () => { route(); if (!view.startsWith("course-")) scrollTo(0, 0); });

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const g = e.target.closest("[data-go]"); if (g) { e.preventDefault(); const [k, h] = g.dataset.go.split("|"); openCourse(k, h); return; }
  const tl = e.target.closest("[data-tool]"); if (tl) { e.preventDefault(); const [k, t] = tl.dataset.tool.split("|"); openCourse(k, "t-" + t); return; }
  const b = e.target.closest("button"); if (!b) return;
  const d = b.dataset;
  if (d.nav) { location.hash = d.nav; return; }
  if (d.blog) { const [t, n] = d.blog.split("|"); blog(t, n); rerender(); const m = $("#saveNote"); if (m) m.textContent = "Logged " + BT[t].n.toLowerCase(); return; }
  if (d.bdel) { const e = bz().log.find(x => x.id === d.bdel); if (e) { e.x = 1; saveD(); rerender(); } return; }
  if (d.actdone) { const a = bizAction(); if (!D.act[d.actdone]) { D.act[d.actdone] = today(); blog(...a.log); } saveD(); rerender(); return; }
  if (d.themeSet) { D.set.theme = d.themeSet; saveD(); applyTheme(); rerender(); return; }
  if (d.focus) { D.set.focus = d.focus; saveD(); rerender(); return; }
  if (d.mseen) { D.mseen = D.mseen || {}; D.mseen[d.mseen] = today(); saveD(); rerender(); return; }
  if (d.fbsel) { fbSel = d.fbsel; fbMsg = ""; if (location.hash !== "#feedback") location.hash = "feedback"; else rerender(); setTimeout(() => $("#fbPanel")?.scrollIntoView({block: "start"}), 30); return; }
  if (b.id === "fbOpen" || b.id === "fbCopy") { const it = fbItem(...fbSel.split("|")); if (!it.work.trim()) { fbMsg = "Write your work first."; rerender(); return; }
    if (b.id === "fbOpen") fbOpenClaude(it); else { navigator.clipboard?.writeText(fbPrompt(it)).then(() => { fbMsg = "Copied. Paste it into a Claude chat."; rerender(); }, () => { fbMsg = "Copy was blocked by the browser."; rerender(); }); return; }
    rerender(); return; }
  if (b.id === "fbSubmit") { const it = fbItem(...fbSel.split("|")); if (it.work.trim().length < 15) { fbMsg = "Write your capstone first."; rerender(); return; }
    D.sub = D.sub || {}; D.sub[it.k + ":" + it.id] = {at: new Date().toISOString(), len: it.work.trim().length}; fbMsg = "Submitted. Claude grades it within about 2 hours."; saveD(); rerender(); return; }
  if (b.id === "fbSaveBtn") { const it = fbItem(...fbSel.split("|")), txt = $("#fbPaste").value; fbMsg = fbSave(it, txt) ? "Saved to your gradebook." : "Couldn't find the SCORES line. Paste Claude's whole reply, including the last line."; rerender(); return; }
  if (b.id === "fbRun" && sample && !fbBusy) { const it = fbItem(...fbSel.split("|")); if (!it.work.trim()) { fbMsg = "Write your work first."; rerender(); return; }
    fbBusy = true; fbMsg = "Claude is grading…"; rerender();
    sample([{role: "user", content: fbPrompt(it)}], {cache: false}).then(r => { fbMsg = fbSave(it, r.text) ? "Graded and saved." : "Claude answered but without scores. Try again."; }, () => { fbMsg = "Grading didn't work just now. Try again in a minute."; }).finally(() => { fbBusy = false; rerender(); });
    return; }
  if (b.id === "ckEdit") { ckOpen = true; rerender(); return; }
  if (b.id === "ckCancel") { ckOpen = false; rerender(); return; }
  if (b.id === "ckClaude") { const c = D.wk[wkKey()] || {}; const p = `Act as my business mentor. I'm Erik, a beginner in Maine building an AI-assisted marketing service for local small businesses, while studying business, sales, money management and AI automation about ${(weekTarget() / 60).toFixed(1)} hours a week. Here is my weekly check-in. Be direct and specific: say what's working, the one thing most likely to stall me, and whether my commitments are the right ones (suggest better ones if not). Under 250 words.\n\nNumbers: ${statsText(weekStats(wkKey()))}\nWent well: ${c.wins || "-"}\nGot in the way: ${c.block || "-"}\nCommitments: ${(c.c || []).join("; ") || "-"}`;
    window.open("https://claude.ai/new?q=" + encodeURIComponent(p), "_blank", "noopener"); return; }
  if (d.ahead) { window.__ahead = true; rerender(); return; }
  if (d.ddone) { if (D.ddone[d.ddone]) delete D.ddone[d.ddone]; else D.ddone[d.ddone] = today(); saveD(); rerender(); return; }
  if (d.cal) { if (d.cal === "0") { calMonth = today().slice(0, 7); calSel = today(); } else { const [y, m] = calMonth.split("-").map(Number), n = new Date(y, m - 1 + +d.cal, 1); calMonth = dk(n).slice(0, 7); } rerender(); return; }
  if (d.day && b.classList.contains("d")) { calSel = d.day; rerender(); return; }
  if (d.evdel) { D.events = D.events.filter(x => x.id !== d.evdel); saveD(); rerender(); return; }
  if (d.rq && revCur) { const [i, j] = d.rq.split("|").map(Number); revCur.ans[i] = j; rerender(); return; }
  if (d.practice) { const c = practicePick(); if (c) { revCur = c; if (location.hash === "#review") rerender(); else location.hash = "review"; } return; }
  if (b.id === "revNext" && revCur && revCur.practice) { revCur = null; rerender(); $("#main").focus(); return; }
  if (b.id === "revNext" && revCur) {
    const ok = revCur.qs.every((q, i) => revCur.ans[i] === q.a), r = D.rev[revCur.key], t = today();
    if (ok) { r.box = Math.min(r.box + 1, INT.length - 1); r.ok++; } else r.box = 0;
    r.due = add(t, ok ? INT[r.box] : 1); r.n++; D.revLog.push({d: t, k: revCur.key, ok}); D.revLog = D.revLog.slice(-800);
    revCur = null; saveD(); rerender(); return;
  }
  if (d.nedit) { editNote = d.nedit; rerender(); scrollTo(0, 0); return; }
  if (d.ndel) { D.notes = D.notes.filter(n => n.id !== d.ndel); if (editNote === d.ndel) editNote = null; saveD(); rerender(); return; }
  if (b.id === "nCancel") { editNote = null; rerender(); return; }
  if (b.id === "icsBtn") { saveIcs(); return; }
  if (b.id === "copyData") { navigator.clipboard?.writeText(JSON.stringify({dashboard: D, courses: P}, null, 1)).then(() => $("#copyMsg").textContent = "Copied", () => $("#copyMsg").textContent = "Copy was blocked by the browser"); return; }
});
document.addEventListener("submit", e => {
  e.preventDefault();
  if (e.target.id === "bizForm") { const n = +$("#bN").value; if (n > 0) { blog($("#bT").value, n, $("#bNote").value.trim()); rerender(); } return; }
  if (e.target.id === "ckForm") { const k = wkKey(), c = [0, 1, 2].map(i => $("#ckC" + i).value.trim()).filter(Boolean);
    D.wk[k] = {d: today(), wins: $("#ckW").value.trim().slice(0, 2000), block: $("#ckB").value.trim().slice(0, 2000), c, kept: D.wkKept?.[k] || {}, sum: weekStats(k)};
    if (D.ckDraft) delete D.ckDraft[k]; ckOpen = false; saveD(); rerender(); scrollTo(0, 0); return; }
  if (e.target.id === "evForm") { const t = $("#evT").value.trim(); if (!t) return; D.events.push({id: Date.now().toString(36), date: calSel, t}); saveD(); rerender(); }
  if (e.target.id === "noteForm") {
    const t = $("#nT").value.trim(), b = $("#nB").value, k = $("#nK").value, u = new Date().toISOString();
    if (!t && !b.trim()) return;
    if (editNote) { const n = D.notes.find(n => n.id === editNote); if (n) Object.assign(n, {t, b, k, u}); editNote = null; }
    else D.notes.push({id: Date.now().toString(36), t, b, k, u});
    saveD(); rerender();
  }
});
document.addEventListener("input", e => {
  const t = e.target;
  if (/^ck(W|B|C[0-2]|Conf)$/.test(t.id) && !D.wk?.[wkKey()]) { const v = id => $("#" + id)?.value || ""; (D.ckDraft ||= {})[wkKey()] = {wins: v("ckW"), block: v("ckB"), c: [0, 1, 2].map(i => v("ckC" + i))}; saveD(); return; }
  if (t.dataset.capw) { D.capWork[t.dataset.capw] = t.value.slice(0, 30000); saveD(); return; }
  if (t.id === "noteQ") { noteQ = t.value; rerender(); }
  else if (t.id === "toolQ") { toolQ = t.value; rerender(); }
});
document.addEventListener("change", e => {
  const t = e.target, d = t.dataset;
  if (d.day && t.tagName === "INPUT") { D.set.days[+d.day] = Math.max(0, Math.min(600, +t.value || 0)); saveD(); rerender(); }
  else if (d.w) { D.set.w[d.w] = Math.max(0, Math.min(100, +t.value || 0)); saveD(); rerender(); }
  else if (d.pause) { D.set.paused[d.pause] = t.checked; saveD(); rerender(); }
  else if (t.id === "remT" && /^\d\d:\d\d$/.test(t.value)) { D.set.remT = t.value; saveD(); }
  else if (t.id === "focusSel") { D.set.focus = t.value; saveD(); rerender(); }
  else if (t.id === "actOn") { D.set.act = t.checked ? "on" : "off"; saveD(); rerender(); }
  else if (d.tgt) { bz().tgt[d.tgt] = Math.max(0, Math.min(500, +t.value || 0)); saveD(); rerender(); }
  else if (d.kept) { const k = wkKey(); D.wkKept = D.wkKept || {}; (D.wkKept[k] ||= {})[d.kept] = t.checked; if (D.wk[k]) D.wk[k].kept = D.wkKept[k]; saveD(); }
});
/* menu: on phones it opens the menu over the page; on wider screens it hides or shows the left bar (remembered on this device) */
const wideQ = matchMedia("(min-width: 861px)");
const railBtn = () => { const b = $("#menuBtn"), off = document.documentElement.classList.contains("railoff");
  if (!b.querySelector("svg")) b.innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>`;
  if (wideQ.matches) { b.setAttribute("aria-expanded", String(!off)); b.setAttribute("aria-label", off ? "Show the side menu" : "Hide the side menu"); b.title = off ? "Show menu" : "Hide menu"; }
  else { b.setAttribute("aria-label", "Open menu"); b.title = "Menu"; b.setAttribute("aria-expanded", String($("#rail").classList.contains("open"))); } };
try { if (localStorage.getItem("desk-rail") === "off") document.documentElement.classList.add("railoff"); } catch (e) {}
$("#menuBtn").setAttribute("aria-controls", "rail");
$("#menuBtn").onclick = () => {
  if (wideQ.matches) { const off = document.documentElement.classList.toggle("railoff"); try { localStorage.setItem("desk-rail", off ? "off" : "on"); } catch (e) {} }
  else $("#rail").classList.toggle("open");
  railBtn();
};
wideQ.addEventListener?.("change", railBtn); railBtn();

/* ---------- bridge for course frames ---------- */
addEventListener("message", async e => {
  const m = e.data; if (!m || m.dash !== 1) return;
  const k = Object.keys(frames).find(k => frames[k].contentWindow === e.source); if (!k || k !== m.course) return;
  const reply = (val, err) => { if (m.id) e.source.postMessage({dash: 1, re: m.id, val, err}, "*"); };
  if (m.op === "get") { await ready; reply(P[k] ? {...P[k], cg: gradesFor(k)} : null); }
  else if (m.op === "desk") { const [to, id] = String(m.args?.to || "").split("|"); if (to === "feedback") { fbSel = id ? k + "|" + id : fbSel; fbMsg = ""; } if (views.some(v => v[0] === to)) location.hash = to; }
  else if (m.op === "set") {
    const d = m.args?.d; if (!d || typeof d !== "object") return reply(null, "bad");
    delete d.cg; P[k] = d; cacheP(); sync(); rail();
    // kept on this device and marked pending, so the course always counts it as saved; syncing happens here
    write("courses/" + k).then(() => { reply(true); showNet(); }, () => { reply(true); showNet(); });
  }
  else if (m.op === "sample") {
    if (!sample) return reply(null, "unavailable");
    try { const r = await sample(m.args.msgs, {cache: false}); reply({text: r.text}); } catch (er) { reply(null, er?.code || "failed"); }
  }
  else if (m.op === "nav") { where[k] = {hash: String(m.args?.hash || ""), title: String(m.args?.title || "").slice(0, 160)}; D.last = {k, ...where[k]}; saveD(); }
  else if (m.op === "open") openCourse(m.args?.course);
});

/* ---------- calculator ---------- */
function calc(expr) {
  const s = expr.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/,/g, "").replace(/\$/g, "");
  const tk = s.match(/\d*\.?\d+(?:e[+-]?\d+)?|[-+*/^%()]/gi); if (!tk || tk.join("") !== s.replace(/\s+/g, "")) throw 0;
  let p = 0; const peek = () => tk[p], eat = () => tk[p++];
  const prim = () => { let t = eat(); if (t === "-") return -prim(); if (t === "+") return prim(); let v;
    if (t === "(") { v = add2(); if (eat() !== ")") throw 0; } else { v = parseFloat(t); if (isNaN(v)) throw 0; }
    while (peek() === "%") { eat(); v /= 100; } return v; };
  const pow = () => { const b = prim(); if (peek() === "^") { eat(); return b ** pow(); } return b; };
  const mul = () => { let v = pow(); while (peek() === "*" || peek() === "/") { const o = eat(), r = pow(); v = o === "*" ? v * r : v / r; } return v; };
  const add2 = () => { let v = mul(); while (peek() === "+" || peek() === "-") { const o = eat(), r = mul(); v = o === "+" ? v + r : v - r; } return v; };
  const v = add2(); if (p !== tk.length || !Number.isFinite(v)) throw 0; return v;
}
let mem = 0;
const keys = [["7","8","9","÷","C"],["4","5","6","×","⌫"],["1","2","3","−","("],["0",".","%","+",")"],["M+","MR","MC","^","="]];
$("#keys").innerHTML = keys.flat().map(k => `<button class="${"÷×−+^%".includes(k) ? "op" : k === "=" ? "eq" : ""}" data-ck="${k}" aria-label="${k}">${k}</button>`).join("");
const ce = $("#calcExpr"), cd = $("#calcDisp");
const live = () => { try { cd.textContent = ce.value ? calc(ce.value).toLocaleString("en-US", {maximumFractionDigits: 10}) : "0"; } catch (e) { cd.textContent = ce.value ? "…" : "0"; } };
const histDraw = () => { $("#calcHist").innerHTML = D.hist.slice(-6).reverse().map(h => `<div>${esc(h)}</div>`).join(""); };
const equals = () => { try { const v = calc(ce.value); D.hist.push(ce.value + " = " + v.toLocaleString("en-US", {maximumFractionDigits: 10})); D.hist = D.hist.slice(-30); saveD(); ce.value = String(+v.toPrecision(12)); live(); histDraw(); } catch (e) { cd.textContent = "Check the expression"; } };
$("#keys").addEventListener("click", e => { const k = e.target.dataset.ck; if (!k) return;
  if (k === "C") ce.value = ""; else if (k === "⌫") ce.value = ce.value.slice(0, -1); else if (k === "=") return equals();
  else if (k === "M+") { try { mem += calc(ce.value || "0"); } catch (x) {} } else if (k === "MR") ce.value += String(mem); else if (k === "MC") mem = 0;
  else ce.value += k; live(); });
ce.addEventListener("input", live);
ce.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); equals(); } if (e.key === "Escape") $("#calc").classList.remove("open"); });
$("#calcBtn").onclick = () => { $("#calc").classList.toggle("open"); histDraw(); ce.focus(); };
$("#calcX").onclick = () => $("#calc").classList.remove("open");
$("#tbCalc").onclick = () => $("#calcBtn").click();
$("#tbTutor").onclick = () => $("#tutorBtn").click();

/* ---------- tutor ---------- */
let chat = [];
$("#tutorBtn").onclick = () => { const o = $("#tutor").classList.toggle("open"); if (o && !matchMedia("(pointer:coarse)").matches) $("#tutorIn").focus(); };
$("#tutorX").onclick = () => $("#tutor").classList.remove("open");
$("#sugg").addEventListener("click", e => { const s = e.target.dataset.s; if (s) { $("#tutorIn").value = s; $("#tutorForm").requestSubmit(); } });
const addMsg = (cls, text) => { const d = document.createElement("div"); d.className = "msg " + cls; d.textContent = text; $("#tutorLog").appendChild(d); $("#tutorLog").scrollTop = 1e9; return d; };
function tutorContext() {
  const t = today(), pl = plan(1)[0], nd = DEADLINES.find(x => !D.ddone[x.id] && x.date >= t);
  const weak = []; for (const k of KEYS) for (const [id, q] of Object.entries(S(k).quiz || {})) if (q.score / q.total < .85) weak.push([q.score / q.total, `${CM[k].name} ${id} ${ltitle(k, id)} (checkpoint ${q.score}/${q.total})`]);
  for (const [key, r] of Object.entries(D.rev)) if (r.box === 0 && r.n > 0) { const [k, id] = key.split(":"); weak.push([0, `${CM[k].name} ${id} ${ltitle(k, id)} (missed its last review)`]); }
  weak.sort((a, b) => a[0] - b[0]);
  let where1 = `He is on the dashboard's ${view} page.`;
  if (view.startsWith("course-")) { const k = view.slice(7); where1 = `He has the ${CM[k].name} course open${where[k]?.title ? ` at "${where[k].title}"` : ""}.`; }
  return `${where1} Today's plan: ${pl.items.map(i => i.type === "les" ? `${CM[i.k].name} lesson ${i.id} ${ltitle(i.k, i.id)} (${i.m} min)` : i.type === "rev" ? `${i.n} spaced reviews` : `deadline: ${i.x.t} on ${i.x.date}`).join("; ") || "nothing planned today"}. Next deadline: ${nd ? `${nd.t} on ${nd.date} (${nd.s})` : "none"}. Weakest areas: ${weak.slice(0, 3).map(w => w[1]).join("; ") || "no scores yet"}. Course progress: ${KEYS.map(k => `${CM[k].name} ${Math.round(pctDone(k) * 100)}%`).join(", ")}. Today is ${t}.`;
}
$("#tutorForm").addEventListener("submit", async e => {
  e.preventDefault(); e.stopPropagation(); const q = $("#tutorIn").value.trim(); if (!q) return; $("#tutorIn").value = "";
  addMsg("me", q);
  // count tutor questions asked while a lesson is open, to see whether lessons with visuals need fewer
  if (view.startsWith("course-")) { const k = view.slice(7), h = where[k]?.hash || ""; if (h.startsWith("#l-")) { D.tq = D.tq || {}; const key = k + ":" + h.slice(1); D.tq[key] = (D.tq[key] || 0) + 1; saveD(); } }
  if (!sample && window.DESK_APP) { window.DESK_APP.handoff(tutorContext(), q, addMsg); return; }
  if (!sample) { addMsg("ai", "The tutor isn't available in this view. Ask in the Course Creation project instead."); return; }
  if (offline()) { addMsg("ai", "The tutor needs a connection. Ask again when you're back online."); $("#tutorIn").value = q; return; }
  const sys = `You are a patient tutor inside Erik's personal learning dashboard. It holds four self-study courses: Business Owner, Sales and Marketing, Money Management (personal and business finance), and AI Automation. Erik is a beginner in Maine, USA, building an AI-assisted marketing service for local small businesses, and studies about ${(weekTarget() / 60).toFixed(1)} hours a week. ${tutorContext()} Answer in plain language, under 180 words, with a worked number example when useful. For tax or legal specifics, give the general rule and say to confirm with the IRS, Maine Revenue Services, or a professional. When he's working an exercise, ask one guiding question instead of giving the full answer. When he asks what to study, use his plan above.`;
  chat.push({role: "user", content: q});
  const msgs = chat.slice(-10).map((m, i) => i === 0 && m.role === "user" ? {role: "user", content: sys + "\n\nQuestion: " + m.content} : m);
  if (msgs[0].role !== "user") msgs.shift();
  const el = addMsg("ai", "Thinking…");
  try { const r = await sample(msgs, {onText: ({text}) => { el.textContent = text; $("#tutorLog").scrollTop = 1e9; }, cache: false}); el.textContent = r.text; chat.push({role: "assistant", content: r.text}); }
  catch (err) { el.textContent = err?.code === "rate_limited" ? "Too many questions at once. Wait a minute and try again." : "The tutor couldn't answer just now."; chat.pop(); }
});

/* ---------- start ---------- */
async function loadContent() {
  for (const c of M) {
    await new Promise(res => { const s = document.createElement("script"); s.src = `c/${c.key}/content.js`; s.onload = s.onerror = res; document.head.appendChild(s); });
    if (window.COURSE) { CT[c.key] = window.COURSE; window.COURSE = undefined; }
  }
}
(async () => {
  await loadContent();
  sync(); route();
  try { db = await window.claude?.use?.("db"); } catch (e) { db = null; }
  if (db) await loadRemote(); else saveNote = "Saved on this device only";
  loadedRes(); readyRes(); sync(); rerender(); showNet(); flush();
})();
(async () => { try { sample = await window.claude?.use?.("sample"); } catch (e) {} if (!sample) $("#tutorBtn").title = "The tutor isn't available in this view"; })();
(async () => {
  let dkp = null; try { dkp = await window.claude?.use?.("desktop"); } catch (e) {}
  if (!dkp) return;
  if (dkp.app?.dock) {
    const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d");
    x.fillStyle = "#1f1d1a"; x.beginPath(); x.roundRect(0, 0, 256, 256, 56); x.fill();
    x.fillStyle = "#f7f5f0"; x.beginPath(); x.roundRect(52, 44, 152, 172, 14); x.fill();
    M.forEach((m, i) => { x.fillStyle = m.color; x.beginPath(); x.roundRect(188, 64 + i * 36, 30, 26, 6); x.fill(); });
    x.fillStyle = "#d6401f"; x.fillRect(76, 76, 90, 14); x.fillStyle = "#b8b2a7"; [108, 136, 164].forEach(yy => x.fillRect(76, yy, 100, 10));
    dkp.app.dock.setIcon(c.toDataURL("image/png")).catch(() => {});
    return;
  }
  const b = $("#installBtn");
  const offer = st => {
    if (st === "available") { b.hidden = false; b.textContent = "Install as app"; b.onclick = () => dkp.install.request().then(r => { if (r === "installed") b.hidden = true; }, () => {}); }
    else if (st === "installed" && dkp.install.open) { b.hidden = false; b.textContent = "Open app"; b.onclick = () => dkp.install.open().catch(() => {}); }
    else b.hidden = true;
  };
  try { offer(await dkp.install?.state()); } catch (e) {}
})();
}
