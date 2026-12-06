{
const C = window.COURSE, BIZ = window.BIZ;
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money = (n, d = 0) => !Number.isFinite(n) ? "–" : (n < 0 ? "−$" : "$") + Math.abs(n).toLocaleString("en-US", {minimumFractionDigits: d, maximumFractionDigits: d});
const num = (n, d = 1) => Number.isFinite(n) ? n.toLocaleString("en-US", {maximumFractionDigits: d}) : "–";
const pct = (n, d = 0) => Number.isFinite(n) ? (n * 100).toFixed(d) + "%" : "–";
const today = () => new Date().toLocaleDateString("en-US", {month: "short", day: "numeric", year: "numeric"});

/* ---------- state ---------- */
let S = {done:{}, quiz:{}, notes:{}, tools:{}, miles:{}, rubric:{}, hist:[], diag:{ans:{}, hab:{}}};
try { const l = JSON.parse(localStorage.getItem("mmc-state") || "null"); if (l) S = Object.assign(S, l); } catch (e) {}
let db = null, saveT = null, saveNote = "Saved on this device";
// send any save still waiting when the page is left or hidden, so nothing typed in the last moment is lost
const flushSave = () => { if (!saveT || !db) return; clearTimeout(saveT); saveT = null; try { db.doc("progress/main").set(JSON.parse(JSON.stringify(S))); } catch (e) {} };
addEventListener("pagehide", flushSave); document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flushSave(); });
const save = () => {
  try { localStorage.setItem("mmc-state", JSON.stringify(S)); } catch (e) {}
  clearTimeout(saveT);
  saveT = setTimeout(async () => {
    if (!db) return;
    try { await db.doc("progress/main").set(JSON.parse(JSON.stringify(S))); saveNote = "Saved to your account"; }
    catch (e) { saveNote = "Saved on this device only"; }
    const el = $("#saveNote"); if (el) el.textContent = saveNote;
  }, 1500);
};
(async () => {
  try {
    db = await window.__use("db");
    if (!db) return;
    const snap = await db.doc("progress/main").get();
    if (snap.exists) { S = Object.assign(S, snap.data()); S.diag ||= {ans:{}, hab:{}}; saveNote = "Saved to your account"; route(); }
  } catch (e) { db = null; }
})();

/* ---------- course structure ---------- */
const order = C.levels.flatMap(L => L.lessons.map(id => ({id, L})));
const isFull = id => !!C.lessons[id];
const info = id => C.lessons[id] ? {title: C.lessons[id].title, ai: !!C.lessons[id].ai} : {title: C.outlines[id][0], ai: id.startsWith("AI")};
const slug = id => "l-" + id.toLowerCase().replace(".", "-");
const fromSlug = s => order.find(o => slug(o.id) === s)?.id;
const nextId = () => (order.find(o => isFull(o.id) && !S.done[o.id]) || order.find(o => !S.done[o.id]) || {}).id;
const fullCount = order.filter(o => isFull(o.id)).length;
const label = id => (id.startsWith("AI") ? "AI: " : id + " ") + info(id).title;

/* diagnostic → skim flags: a lesson is a skim when every question on it was right and its habit is in place */
const diagDone = () => !!S.diag?.done;
function skimSet() {
  const s = new Set(); if (!diagDone()) return s;
  const byL = {};
  C.diagnostic.forEach((q, i) => { (byL[q.lesson] ||= []).push(+S.diag.ans[i] === q.a); });
  C.habits.forEach(([, l], i) => { (byL[l] ||= []).push(!!S.diag.hab[i]); });
  for (const l in byL) if (byL[l].every(Boolean)) s.add(l);
  return s;
}

const TOOLS = [
 ["networth","Net worth tracker"],["audit","Spending audit"],["budget","Zero-based budget"],["efund","Emergency and sinking funds"],
 ["accounts","Account map"],["debt","Debt payoff"],["compound","Compound growth"],["tax","Tax set-aside planner"],["aimoney","AI money planner"],
 ["payme","Owner pay planner"],["health","Health plan cost"],["dispute","Dispute letter"],["refi","Balance transfer vs loan"],["review","Monthly review checklist"],["protect","Identity protection plan"],
 ["retire","Retirement account chooser"],["fees","Fund fee comparison"],["alloc","Allocation and rebalance"],["advcheck","Adviser check worksheet"],["buy","Big purchase cost"],["nwplan","Net worth plan"],["aimonitor","AI monitoring setup"],
 ["scorp","S corp comparison"],["convert","Roth conversion planner"],["loanready","Loan readiness"],["estate","Estate checklist"],["riskcheck","Personal risk check"],["fi","Financial independence calculator"],["team","Team builder"],["aigov","AI governance policy"]];
const BIZLINKS = [["Business course: financial statements (3.1)"],["Business course: profit vs cash (3.3)"],["Business course: 13-week cash forecast tool"],["Business course: three-statement model tool"]];

function rail(active) {
  const nx = nextId(), sk = skimSet();
  let h = `<h4>Start</h4>
  <a href="#home" class="${active==="home"?"on":""}"><span class="dot done"></span>Home and route map</a>
  <a href="#diagnostic" class="${active==="diagnostic"?"on":""}"><span class="dot ${diagDone()?"done":"next"}"></span>Diagnostic</a>
  <a href="#outline" class="${active==="outline"?"on":""}"><span class="dot done"></span>Course outline</a>
  <a href="#capstones" class="${active==="capstones"?"on":""}"><span class="dot"></span>Capstones and real-world proof</a>`;
  for (const L of C.levels) {
    h += `<h4>Level ${L.n}: ${L.title}</h4>`;
    for (const id of L.lessons) {
      const st = S.done[id] ? "done" : id === nx && diagDone() ? "next" : isFull(id) ? "" : "lock";
      h += `<a href="#${slug(id)}" class="${active===id?"on":""}"><span class="dot ${st}"></span>${esc(label(id))}${isFull(id)?(sk.has(id)?'<span class="tag">skim</span>':""):'<span class="tag">outline</span>'}</a>`;
    }
  }
  h += `<h4>Tools</h4>` + TOOLS.map(([k, n]) => `<a href="#t-${k}" class="${active==="t-"+k?"on":""}">${n}</a>`).join("");
  h += `<h4>Business finance</h4><a href="${BIZ}" target="_blank" rel="noopener">Open the Business Owner Course</a>`;
  $("#rail").innerHTML = h;
  const done = order.filter(o => S.done[o.id]).length;
  $("#topBar").style.width = (done / order.length * 100) + "%";
  $("#topPct").textContent = Math.round(done / order.length * 100) + "% complete";
}

/* ---------- views ---------- */
function vHome() {
  const nx = nextId(), nL = order.find(o => o.id === nx)?.L;
  const done = order.filter(o => S.done[o.id]).length;
  const qs = Object.values(S.quiz); const avg = qs.length ? qs.reduce((a, q) => a + q.score / q.total, 0) / qs.length : NaN;
  const miles = C.levels.filter(L => S.miles[L.id]?.done).length;
  const nwh = S.tools.nwhist || [], nw = nwh.length ? nwh[nwh.length - 1].nw : null;
  const lines = C.levels.map(L => {
    const n = L.lessons.length, d = L.lessons.filter(id => S.done[id]).length;
    const stns = L.lessons.map(id => `<a class="stn ${S.done[id]?"done":id===nx?"next":""}" href="#${slug(id)}" title="${esc(label(id))}" aria-label="${esc(info(id).title)}"></a>`).join("");
    return `<div class="lineRow"><div class="ln">Level ${L.n}: ${L.title}<small>${d} of ${n} stops</small></div>
     <div class="track"><span class="fill" style="width:calc(${n>1?Math.max(0,L.lessons.reduce((m,id,i)=>S.done[id]?i:m,-1))/(n-1):0}*(100% - 16px))"></span>${stns}</div></div>`;
  }).join("");
  const nextCard = !diagDone()
    ? `<div class="card lime next-card"><div><p class="kicker">First stop · about 10 minutes</p><h3>Take the diagnostic</h3><p class="note" style="margin:4px 0 0">14 quick questions and 9 yes/no habits. It marks which lessons you can skim.</p></div><a href="#diagnostic"><button class="pri">Start diagnostic</button></a></div>`
    : nx ? `<div class="card lime next-card"><div><p class="kicker">Next stop · Level ${nL.n} · about ${C.lessons[nx]?.mins||45} min${skimSet().has(nx)?" · skim":""}</p><h3>${esc(label(nx))}</h3></div><a href="#${slug(nx)}"><button class="pri">Start lesson</button></a></div>` : `<div class="card lime"><h3>Every lesson is complete.</h3></div>`;
  return `<h1>Manage your money like a pro</h1>
  <p class="lede">Personal and business finances, beginner to advanced, built from IRS, Maine Revenue Services, Federal Reserve, CFPB and FTC sources, and tied to your AI-assisted marketing service in Maine. You work from your own statements, privately: this app only ever needs totals.</p>
  ${nextCard}
  <div class="map"><h2>Your route</h2><p>Four lines, ${order.length} stops: Stabilize, Control, Grow, Optimize. Click a station to open it.</p>${lines}
   <div class="legend"><span><i style="background:#dde9f7"></i>Done</span><span><i style="background:#ff6f59"></i>Next</span><span><i style="border:3px solid rgba(221,233,247,.45)"></i>Ahead</span></div></div>
  <div class="grid2">
   <div class="card"><p class="kicker">Lessons done</p><div class="big">${done}<span style="font-size:20px"> / ${order.length}</span></div><p class="note">${fullCount} lessons are fully written. Levels 2 to 4 show the skill and assessment for each stop; their lessons are built as you finish Level 1.</p></div>
   <div class="card"><p class="kicker">Net worth, last snapshot</p><div class="big ${nw<0?"bad":""}">${nw===null?"–":money(nw)}</div><p class="note">${nw===null?"Save your first snapshot in the Net worth tracker (lesson 1.1).":`${nwh.length} snapshot${nwh.length>1?"s":""}, latest ${esc(nwh[nwh.length-1].date)}.`} Checkpoint average: ${Number.isFinite(avg)?pct(avg):"–"}. Milestones reached: ${miles} of 4.</p></div>
  </div>
  <h2>Tools</h2><div class="grid2">${TOOLS.map(([k,n])=>`<a href="#t-${k}" class="card" style="text-decoration:none;color:inherit;margin:0"><b>${n}</b></a>`).join("")}</div>
  <div class="card"><b>Business finance lives in your other course.</b> Financial statements, profit vs cash, the 13-week cash forecast and the three-statement model are taught in the <a href="${BIZ}" target="_blank" rel="noopener">Business Owner Course</a>. This course links to them instead of repeating them.</div>
  <p class="note">Educational, not individual tax, legal or investment advice. Tax figures are 2026 federal and Maine rules for a single filer; confirm with a CPA or enrolled agent before acting on large amounts.</p>
  <p class="saved" id="saveNote">${saveNote}</p>`;
}

function vOutline() {
  return `<h1>Course outline</h1>
  <p class="lede">Built backwards: each level lists the skills you'll perform, the assessment that proves each one, and the real-world result that proves the level. Lessons come last.</p>
  ${C.levels.map(L => `<div class="card"><h2 style="margin-top:0">Level ${L.n}: ${L.title}</h2><p class="note">${L.sub}</p>
   <div class="scroll"><table class="t"><tr><th>Stop</th><th>Skill you'll perform</th><th>Assessment that proves it</th></tr>
   ${L.lessons.map(id => { const f = C.lessons[id], o = C.outlines[id]; return `<tr><td><a href="#${slug(id)}">${esc(label(id))}</a></td><td>${f ? f.skill : o[1]}</td><td>${f ? (f.exercise.prompt.replace(/<[^>]+>/g, "").split(". ")[0] + ".") : o[2]}</td></tr>`; }).join("")}
   </table></div>
   <p><b>Capstone:</b> ${L.capstone}</p>${L.checks ? `<p class="note">Level checks: ${L.checks.join(" · ")}</p>` : ""}<p><b>Real-world proof:</b> ${L.proof}</p></div>`).join("")}`;
}

function vDiag() {
  const D = C.diagnostic, H = C.habits, a = S.diag.ans, h = S.diag.hab, fin = diagDone();
  const answered = D.filter((_, i) => a[i] !== undefined).length;
  const qHTML = D.map((q, i) => {
    const pick = a[i] === undefined ? -1 : +a[i];
    return `<div class="q"><p>${i + 1}. ${q.q}</p>${[...q.o, "I don't know"].map((o, k) => {
      const cls = fin ? (k === q.a ? "right" : k === pick ? "wrong" : "") : (k === pick ? "right" : "");
      return `<button class="opt ${cls}" data-dq="${i}|${k}" ${fin?"disabled":""} aria-pressed="${k===pick}">${o}</button>`;}).join("")}
      ${fin?`<div class="why">${pick===q.a?"Correct.":"Not quite."} Taught in <a href="#${slug(q.lesson)}">${esc(label(q.lesson))}</a>.</div>`:""}</div>`;
  }).join("");
  let res = "";
  if (fin) {
    const lv = C.levels.map(L => { const qs = D.map((q, i) => [q, i]).filter(([q]) => L.lessons.includes(q.lesson)); const r = qs.filter(([q, i]) => +a[i] === q.a).length; return [L, r, qs.length]; });
    const sk = [...skimSet()].filter(isFull);
    const gaps = H.filter((_, i) => !h[i]);
    res = `<div class="card lime"><h2 style="margin-top:0">Your results</h2>
    <div class="rlist" style="grid-template-columns:minmax(0,1fr) auto">${lv.filter(x => x[2]).map(([L, r, t]) => `<span>Level ${L.n}: ${L.title}</span><b>${r} of ${t}</b>`).join("")}</div>
    <p style="margin-top:12px"><b>Start at Level 1.</b> Every level's skills build on Level 1's real numbers, so even strong learners start here and skim. ${sk.length?`You can skim: ${sk.map(id=>`<a href="#${slug(id)}">${esc(id)}</a>`).join(", ")}.`:"No lesson is a skim yet, so take them in order."}</p>
    ${gaps.length?`<p><b>Habits to build</b> (each is part of a capstone): ${gaps.map(([t, l]) => `${esc(t)} (<a href="#${slug(l)}">${l}</a>)`).join("; ")}.</p>`:""}
    ${(S.diagHist || []).length ? `<p class="note"><b>Past attempts:</b> ${S.diagHist.map(x => `${esc(x.d)}: ${x.right} of ${x.total}`).join(" · ")}</p>` : ""}<div class="row"><button id="dredo">Retake the diagnostic</button></div></div>`;
  }
  return `<h1>Diagnostic</h1>
  <p class="lede">About 10 minutes. Answer honestly and guess if unsure; this only decides what you can skim. Questions 11 to 14 preview later levels, so missing them is expected.</p>
  ${res}
  <h2>Knowledge</h2>${qHTML}
  <h2>Habits</h2><div class="card">${H.map(([t], i) => `<label class="row" style="margin:8px 0"><input type="checkbox" style="width:24px;height:24px" data-hab="${i}" ${h[i]?"checked":""} ${fin?"disabled":""}> ${esc(t)}</label>`).join("")}</div>
  ${fin ? "" : `<div class="row"><button class="pri" id="dscore" ${answered<D.length?"disabled":""}>See my results</button><span class="note">${answered} of ${D.length} answered</span></div>`}
  <p class="saved" id="saveNote">${saveNote}</p>`;
}

function vCaps() {
  const crit = ["Evidence","Numbers","Decisions","Application","Communication"];
  return `<h1>Capstones and real-world proof</h1>
  <p class="lede">Each level ends with a capstone that Claude scores on 5 criteria, 1 to 4 points each. Pass with 15 of 20 and nothing below 2. Then the proof comes from outside: your statements, credit reports, the IRS and Maine Revenue, and an accountant, not from you or the course.</p>
  <div class="card"><p class="note" style="margin:0"><b>Rubric.</b> Evidence: built from real statements and primary sources. Numbers: calculations correct and tie to statements. Decisions: clear choices with reasons and dates. Application: fits your actual life and business. Communication: someone else (a partner, an accountant) could follow it.</p></div>
  ${C.levels.map(L => {
    const r = S.rubric[L.id] || {}, tot = crit.reduce((a, c) => a + (+r[c] || 0), 0), all = crit.every(c => r[c]);
    const pass = all && tot >= 15 && crit.every(c => +r[c] >= 2);
    const m = S.miles[L.id] || {};
    return `<div class="card"><h2 style="margin-top:0">Level ${L.n}: ${L.title}</h2>
    <p><b>Capstone:</b> ${L.capstone}</p><p class="note">Level checks: ${L.checks.join(" · ")}</p>
    ${window.__cs ? window.__cs.cap(L.id, crit) : ""}
    <div class="card lime"><p><b>Real-world proof:</b> ${L.proof}</p>
    <label class="row"><input type="checkbox" style="width:24px;height:24px" data-mile="${L.id}" ${m.done?"checked":""}> Reached ${m.date ? "on " + esc(m.date) : ""}</label>
    <textarea data-milenote="${L.id}" placeholder="What happened? Which statement or report shows it? (Totals only, no account numbers.)" style="min-height:80px;margin-top:8px">${esc(m.note||"")}</textarea></div></div>`;
  }).join("")}
  <p class="note">You don't score yourself. Write each capstone in Get feedback in your Learning Desk and submit it; Claude scores it against this rubric.</p>`;
}

function reviewQs(id) {
  const fulls = order.filter(o => isFull(o.id)).map(o => o.id), i = fulls.indexOf(id);
  const day = new Date().getDate();
  return [1, 3, 7].map(b => fulls[i - b]).filter(Boolean).map(pid => { const qz = C.lessons[pid].quiz; return qz[day % qz.length]; });
}
function quizHTML(qs, key) {
  return qs.map((q, n) => `<div class="q" data-q="${key}|${n}" data-a="${q.a}"><p>${q.q}</p>${q.o.map((o, k) => `<button class="opt" data-k="${k}">${o}</button>`).join("")}<div class="why" hidden>${q.why}</div></div>`).join("");
}
function vLesson(id) {
  const o = order.find(x => x.id === id), idx = order.indexOf(o);
  const prev = order[idx - 1], next = order[idx + 1];
  const nav = `<div class="row" style="justify-content:space-between;margin-top:30px">${prev?`<a href="#${slug(prev.id)}"><button>Previous</button></a>`:"<span></span>"}${next?`<a href="#${slug(next.id)}"><button class="pri">Next: ${esc(info(next.id).title)}</button></a>`:""}</div>`;
  if (!isFull(id)) {
    const [t, s, a] = C.outlines[id];
    return `<p class="kicker">Level ${o.L.n}: ${o.L.title} · ${id.startsWith("AI")?'<span class="pill ai">AI track</span>':"Lesson "+id}</p><h1>${t}</h1>
    <div class="card"><p><b>Skill you'll perform:</b> ${s}</p><p><b>Assessment that proves it:</b> ${a}</p></div>
    <div class="card lime"><p>This lesson's full content (core idea, worked example, exercise, checkpoint, sources) is built once you finish Level 1, so it can use your real baseline numbers. Ask for it in the course thread any time if you want it sooner.</p></div>${nav}`;
  }
  const L = C.lessons[id], rv = reviewQs(id), qz = S.quiz[id], skim = skimSet().has(id);
  return `<p class="kicker">Level ${o.L.n}: ${o.L.title} · ${L.ai?'<span class="pill ai">AI track</span>':"Lesson "+id} · about ${L.mins} min${L.split?` <span class="note">(read ${L.split[0]} · practice ${L.split[1]} · exercise ${L.split[2]}${L.rw?" · plus real-world work":""})</span>`:""}<span class="ltime" data-lt="${id}"></span> ${skim?'· <span class="pill">Skim: your diagnostic says you know this</span>':""}</p>
  <h1>${L.title}</h1>
  <div class="card lime"><b>Skill you'll perform:</b> ${L.skill}</div>
  ${rv.length ? `<div class="sec"><h2>Warm-up review</h2><p class="note">Spaced review from earlier lessons. Questions rotate daily.</p>${quizHTML(rv, "rev-"+id)}</div>` : ""}
  <div class="sec"><h2>Core idea</h2>${L.core}</div>
  <div class="sec"><h2>Worked example</h2>${L.example}</div>
  <div class="sec" id="practice" data-l="${id}"></div>
  <div class="sec"><h2>Exercise: apply it to your money</h2><p>${L.exercise.prompt}</p>
   ${L.exercise.tool?`<p><a href="#t-${L.exercise.tool}"><button>Open the ${TOOLS.find(t=>t[0]===L.exercise.tool)[1]} tool</button></a></p>`:""}
   <textarea id="note" data-note="${id}" placeholder="Your work goes here: totals and decisions only, never account numbers. It saves as you type.">${esc(S.notes[id]||"")}</textarea>
   <div class="row" style="margin-top:8px;align-items:center;gap:10px"><button data-submit="${id}">${S.sub?.[id] ? "Resubmit for grading" : "Submit for grading"}</button><span class="note" id="subMsg" role="status">${S.sub?.[id] ? "Submitted " + new Date(S.sub[id].at).toLocaleDateString("en-US", {month: "short", day: "numeric"}) + ". Claude grades it within about 2 hours; see Get feedback in your Learning Desk." : "When it's ready, submit it and Claude grades it against the rubric."}</span></div>
   <p class="saved" id="saveNote">${saveNote}</p></div>
  <div class="sec"><h2>Checkpoint</h2><p class="note">Score 75% or more to complete this stop.${qz?` Last score: ${qz.score} of ${qz.total}.`:""}</p>
   <div id="quiz">${quizHTML(L.quiz, "quiz-"+id)}</div><p class="score" id="qscore"></p></div>
  <div class="sec"><h2>Sources</h2><ul>${L.sources.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join("")}</ul></div>
  ${nav}`;
}

/* ---------- table tools (editable rows) ---------- */
const TBL = {
 networth: {cols:[["Item","t",200],["Type","s:Asset|Liability",110],["Balance ($)","n",110]],
  def:[["Personal checking","Asset",1800],["Savings","Asset",1200],["Business checking","Asset",2500],["Car (private-party value)","Asset",11000],["Old 401(k)","Asset",4500],["Card A","Liability",3200],["Card B","Liability",900],["Car loan","Liability",8500],["Student loan","Liability",12000]]},
 audit: {cols:[["Category","t",180],["Month 1","n",90],["Month 2","n",90],["Month 3","n",90],["Kind","s:Need|Want|Save/debt",110]],
  def:[["Rent and utilities",1380,1380,1395,"Need"],["Groceries",405,440,415,"Need"],["Gas and car insurance",220,195,215,"Need"],["Health insurance",180,180,180,"Need"],["Debt payments",526,526,526,"Save/debt"],["Eating out",310,265,380,"Want"],["Subscriptions",94,94,94,"Want"],["Personal and household",140,95,160,"Want"],["Fees (late, overdraft)",35,0,35,"Want"],["Giving",50,50,50,"Want"],["Business costs on personal card",129,0,0,"Need"]]},
 budget: {cols:[["Line","t",220],["Group","s:Income|Essential|Cushion|Extra debt|Want|Buffer",130],["Plan ($)","n",100]],
  def:[["Baseline take-home pay","Income",4000],["Rent, utilities, phone, internet","Essential",1380],["Groceries","Essential",420],["Gas and car insurance","Essential",210],["Health insurance","Essential",180],["Debt minimums","Essential",526],["Extra to Card A","Extra debt",200],["Emergency fund","Cushion",250],["Sinking funds","Cushion",214],["Eating out and fun","Want",200],["Personal and household","Want",120],["Subscriptions","Want",60],["Giving","Want",50],["Buffer","Buffer",190]]},
 sinking: {cols:[["Irregular bill","t",220],["Annual cost ($)","n",110],["Months until due","n",110]],
  def:[["Car excise tax and registration",420,12],["Repairs and snow tires",720,12],["Holidays and gifts",600,12],["Winter heating top-ups",480,12],["Medical deductible",348,12]]},
 debt: {cols:[["Debt","t",180],["Balance ($)","n",100],["APR (%)","n",80],["Minimum ($)","n",90],["Credit limit (cards)","n",110]],
  def:[["Card A",3200,24.99,96,5000],["Card B",900,19.99,35,2000],["Car loan",8500,7.49,265,0],["Student loan",12000,5.5,130,0]]},
 aimoney: {cols:[["Money task","t",240],["Min/month","n",80],["Repetitive (Claude)","c",90],["Rule-based (Claude)","c",90],["Risk if wrong (Claude)","c",100]],
  def:[["Categorize transactions",120,5,5,2],["Monthly budget vs actual review",60,5,4,2],["Bill and tax due-date reminders",20,5,5,1],["Spot unusual charges and fees",30,4,4,2],["Subscription audit",20,3,4,1],["Net worth snapshot from balances",15,5,5,1],["Save receipts and tag business costs",45,5,4,2],["Pay bills and move money",30,5,4,5]]}
};
const rows = id => S.tools["tb_" + id] || TBL[id].def.map(r => r.slice());
const setRows = (id, r) => { S.tools["tb_" + id] = r; save(); };
function tblHTML(id, extraCol) {
  const T = TBL[id], R = rows(id);
  return `<div class="scroll"><table class="t grid13"><tr>${T.cols.map(c => `<th>${c[0]}</th>`).join("")}${extraCol?`<th>${extraCol[0]}</th>`:""}<th></th></tr>
  ${R.map((r, i) => `<tr>${T.cols.map(([l, ty, w], c) => `<td${ty === "c" ? ' class="num"' : ""}>${ty === "c" ? (window.__cs ? window.__cs.cell("tool:" + id, r[0], T.cols.slice(0, c).filter(x => x[1] === "c").length) : "–") : ty === "t" ? `<input aria-label="${l}" style="width:${w}px;text-align:left" data-tb="${id}|${i}|${c}" value="${esc(r[c])}">` : ty.startsWith("s:") ? `<select aria-label="${l}" style="width:${w}px" data-tb="${id}|${i}|${c}">${ty.slice(2).split("|").map(o => `<option ${o===r[c]?"selected":""}>${o}</option>`).join("")}</select>` : `<input aria-label="${l}" type="number" step="any" style="width:${w}px" data-tb="${id}|${i}|${c}" value="${esc(r[c])}">`}</td>`).join("")}${extraCol?`<td class="num">${extraCol[1](r, i)}</td>`:""}<td><button data-tdel="${id}|${i}" aria-label="Delete row">Delete</button></td></tr>`).join("")}
  </table></div><div class="row"><button class="pri" data-tadd="${id}">Add row</button><button data-treset="${id}">Reset to example</button></div>`;
}
const fld = (tool, k, d) => +(S.tools[tool]?.[k] ?? d);
const fldHTML = (tool, k, l, d) => `<label>${l}<input type="number" step="any" data-fld="${tool}|${k}" value="${esc(S.tools[tool]?.[k] ?? d)}"></label>`;
const sampleNote = `<p class="note">Starts with sample numbers (illustrative). Replace them with your own totals; they save automatically.</p>`;

function vNetworth() {
  const R = rows("networth"), A = R.filter(r => r[1] === "Asset").reduce((s, r) => s + (+r[2] || 0), 0), Lb = R.filter(r => r[1] === "Liability").reduce((s, r) => s + (+r[2] || 0), 0), nw = A - Lb;
  const liq = R.filter(r => r[1] === "Asset" && /check|saving|cash/i.test(r[0])).reduce((s, r) => s + (+r[2] || 0), 0);
  const H = S.tools.nwhist || [], mx = Math.max(1, ...H.map(h => Math.abs(h.nw)));
  return `<h1>Net worth tracker</h1><p class="lede">What you own minus what you owe, from real statement balances. Save a snapshot on the same day each month and watch the trend.</p>
  <div class="tool"><div>${tblHTML("networth")}${sampleNote}</div>
  <div class="result"><p class="kicker">Net worth today</p><div class="big ${nw<0?"bad":""}">${money(nw)}</div>
  <div class="rlist"><span>Total assets</span><b>${money(A)}</b><span>Total liabilities</span><b>${money(Lb)}</b><span>Liquid cash (checking, savings)</span><b>${money(liq)}</b><span>Debt to assets</span><b>${A?pct(Lb/A):"–"}</b></div>
  <div class="row" style="margin-top:12px"><button class="pri" id="nwsnap">Save snapshot</button></div>
  ${H.length>=2?VIZ.line({title:"Net worth over time", sub:"Your saved snapshots. The trend matters more than the starting point.", h:200, x:{t:"Snapshot", fmt:i => H.slice(-24)[i - 1]?.date || ""}, y:{fmt:"$", tick:"$k"}, series:[{n:"Net worth", pts:H.slice(-24).map((h, i) => [i + 1, h.nw])}], refs:[{y:0, t:"$0"}]}):""}
  ${H.length?`<p class="kicker" style="margin-top:14px">History</p>${H.slice(-12).map((h, i) => `<div class="brow" style="grid-template-columns:96px minmax(0,1fr) 84px"><span>${esc(h.date)}</span><div class="btrack"><i style="width:${Math.abs(h.nw)/mx*100}%;background:${h.nw<0?"var(--coral)":"var(--g2)"}"></i></div><span class="bval">${money(h.nw)}</span></div>`).join("")}<button id="nwclear" style="margin-top:8px">Clear history</button>`:`<p class="note">No snapshots yet.</p>`}</div></div>`;
}
function vAudit() {
  const R = rows("audit"), avg = r => ((+r[1]||0) + (+r[2]||0) + (+r[3]||0)) / 3, tot = R.reduce((s, r) => s + avg(r), 0);
  const by = k => R.filter(r => r[4] === k).reduce((s, r) => s + avg(r), 0);
  const top = R.filter(r => r[4] === "Want").sort((a, b) => avg(b) - avg(a)).slice(0, 3);
  const inc = fld("audit", "inc", 4000), mx = Math.max(1, ...R.map(avg));
  return `<h1>Spending audit</h1><p class="lede">Category totals from 90 days of your own statements (lesson 1.2). Work on the statements privately; type only totals here.</p>
  <div class="tool"><div>${tblHTML("audit", ["Average", r => money(avg(r))])}<div class="fields" style="max-width:260px;margin-top:10px">${fldHTML("audit","inc","Average monthly take-home ($)",4000)}</div>${sampleNote}</div>
  <div class="result"><p class="kicker">Average monthly spending</p><div class="big ${tot>inc?"bad":""}">${money(tot)}</div>
  <div class="rlist"><span>Needs</span><b>${money(by("Need"))} · ${pct(by("Need")/inc)}</b><span>Wants</span><b>${money(by("Want"))} · ${pct(by("Want")/inc)}</b><span>Saving and debt</span><b>${money(by("Save/debt"))} · ${pct(by("Save/debt")/inc)}</b><span>Left over each month</span><b>${money(inc - tot)}</b></div>
  <p class="kicker" style="margin-top:14px">By category</p>${R.map(r => `<div class="brow" style="grid-template-columns:minmax(0,1fr) 70px"><span>${esc(r[0])}</span><span class="bval">${money(avg(r))}</span><div class="btrack" style="grid-column:1/-1;height:10px"><i style="width:${avg(r)/mx*100}%"></i></div></div>`).join("")}
  <p class="note">Biggest wants: ${top.map(r => `${esc(r[0])} (${money(avg(r)*12)} a year)`).join(", ")}. The 50/30/20 guide is a check, not a rule.</p></div></div>`;
}
function vBudget() {
  const R = rows("budget"), inc = R.filter(r => r[1] === "Income").reduce((s, r) => s + (+r[2]||0), 0), out = R.filter(r => r[1] !== "Income").reduce((s, r) => s + (+r[2]||0), 0), left = inc - out;
  const g = k => R.filter(r => r[1] === k).reduce((s, r) => s + (+r[2]||0), 0);
  const groups = ["Essential","Cushion","Extra debt","Want","Buffer"];
  return `<h1>Zero-based budget</h1><p class="lede">Give every dollar of your baseline income a job until left to assign is $0 (lesson 1.3).</p>
  <div class="tool"><div>${tblHTML("budget")}${sampleNote}</div>
  <div class="result"><p class="kicker">Left to assign</p><div class="big ${Math.abs(left)>0.5?"bad":""}">${money(left)}</div>
  <p class="note" style="margin-top:0">${Math.abs(left)<=0.5?"Every dollar has a job.":left>0?"Assign the rest: cushion or extra debt first.":"You've planned more than you earn. Cut a want or lower a cushion line."}</p>
  <div class="rlist">${groups.map(k => `<span>${k}</span><b>${money(g(k))} · ${pct(g(k)/inc)}</b>`).join("")}<span>Income</span><b>${money(inc)}</b></div>
  ${inc>0?VIZ.stack({title:"Your plan vs the 50/30/20 guide", fmt:"$", pct:true, rows:[{label:"Your plan", parts:[["Needs",g("Essential")],["Wants",g("Want")],["Saving and extra debt",g("Cushion")+g("Extra debt")],["Buffer",g("Buffer")]]},{label:"50/30/20 guide", parts:[["Needs",inc*.5],["Wants",inc*.3],["Saving and extra debt",inc*.2]]}]}):""}
  <p class="note">50/30/20 check: needs ${pct(g("Essential")/inc)}, wants ${pct(g("Want")/inc)}, saving and extra debt ${pct((g("Cushion")+g("Extra debt"))/inc)}.</p></div></div>`;
}
function vEfund() {
  const ess = fld("efund","ess",2716), mo = fld("efund","mo",6), have = fld("efund","have",1200), add = fld("efund","add",250);
  const R = rows("sinking"), sm = R.reduce((s, r) => s + (+r[1]||0) / Math.max(1, +r[2]||12), 0);
  const tgt = ess * mo, starter = ess, mStart = add > 0 ? Math.max(0, Math.ceil((starter - have) / add)) : Infinity, mFull = add > 0 ? Math.max(0, Math.ceil((tgt - have) / add)) : Infinity;
  const when = m => { if (!Number.isFinite(m)) return "Never at $0 a month"; const d = new Date(); d.setMonth(d.getMonth() + m); return m === 0 ? "Reached" : d.toLocaleDateString("en-US", {month: "short", year: "numeric"}); };
  return `<h1>Emergency and sinking funds</h1><p class="lede">Size your cushion from essential expenses, and turn every irregular bill into a small monthly amount (lesson 1.4).</p>
  <div class="tool"><div><div class="fields">${fldHTML("efund","ess","Essential expenses per month ($)",2716)}${fldHTML("efund","mo","Target months (3 steady income, 6 uneven)",6)}${fldHTML("efund","have","Saved now ($)",1200)}${fldHTML("efund","add","Added per month ($)",250)}</div>
  <h2>Sinking funds</h2>${tblHTML("sinking", ["Per month", r => money((+r[1]||0) / Math.max(1, +r[2]||12))])}${sampleNote}</div>
  <div class="result"><p class="kicker">Full emergency fund target</p><div class="big">${money(tgt)}</div>
  <div class="rlist"><span>Starter (1 month)</span><b>${money(starter)} · ${when(mStart)}</b><span>Stable (3 months)</span><b>${money(ess*3)}</b><span>Full (${num(mo,0)} months)</span><b>${when(mFull)}</b><span>Progress to full</span><b>${pct(Math.min(1, have/tgt))}</b><span>Sinking funds per month</span><b>${money(sm)}</b></div>
  ${add>0?(() => { const N = Math.min(120, Math.max(12, Number.isFinite(mFull) ? Math.min(mFull, 120) : 60)); return VIZ.line({title:"Your emergency fund month by month", h:210, x:{t:"Month", fmt:"n"}, y:{fmt:"$", tick:"$k"}, area:true, series:[{n:"Saved", pts:Array.from({length:N + 1}, (_, m) => [m, have + add * m])}], refs:[{y:starter, t:"Starter"},{y:ess*3, t:"Stable"},...(tgt>ess*3?[{y:tgt, t:"Full"}]:[])].filter(r => r.y <= have + add * N * 1.15)}); })():""}
  <p class="note">Keep both in insured savings (FDIC or NCUA), ideally at a different bank from checking. Bonus business months speed this up.</p></div></div>`;
}
function simDebt(R, extra, method) {
  let D = R.map(r => ({n: r[0], b: +r[1]||0, apr: +r[2]||0, min: +r[3]||0, off: 0})).filter(d => d.b > 0), m = 0, int = 0; const hist = [D.reduce((s, d) => s + d.b, 0)];
  const budget = D.reduce((s, d) => s + d.min, 0) + extra;
  while (D.some(d => d.b > 0.005) && m < 600) {
    m++;
    for (const d of D) if (d.b > 0) { const i = d.b * d.apr / 1200; d.b += i; int += i; }
    let pool = budget;
    for (const d of D) if (d.b > 0) { const p = Math.min(d.min, d.b); d.b -= p; pool -= p; }
    const live = D.filter(d => d.b > 0.005);
    if (method !== "min") {
      live.sort(method === "avalanche" ? (a, b) => b.apr - a.apr : (a, b) => a.b - b.b);
      for (const d of live) { if (pool <= 0) break; const p = Math.min(pool, d.b); d.b -= p; pool -= p; }
    }
    for (const d of D) if (d.b <= 0.005 && !d.off) { d.b = 0; d.off = m; }
    hist.push(D.reduce((s, d) => s + Math.max(0, d.b), 0));
  }
  return {m, int, D, hist, stuck: m >= 600};
}
function vDebt() {
  const R = rows("debt"), extra = fld("debt","extra",200);
  const av = simDebt(R, extra, "avalanche"), sn = simDebt(R, extra, "snowball"), mn = simDebt(R, 0, "min");
  const best = av.int <= sn.int ? av : sn;
  const ym = m => { const d = new Date(); d.setMonth(d.getMonth() + m); return d.toLocaleDateString("en-US", {month: "short", year: "numeric"}); };
  const cards = R.filter(r => +r[4] > 0), util = cards.reduce((s, r) => s + (+r[1]||0), 0) / Math.max(1, cards.reduce((s, r) => s + (+r[4]||0), 0));
  const mi = R.reduce((s, r) => s + (+r[1]||0) * (+r[2]||0) / 1200, 0);
  const plan = s => s.stuck ? "Over 50 years" : `${s.m} months · ${ym(s.m)}`;
  return `<h1>Debt payoff</h1><p class="lede">Every minimum paid, then extra money to one target. Compare avalanche (highest APR first) with snowball (smallest balance first) (lesson 1.6).</p>
  <div class="tool"><div>${tblHTML("debt", ["Interest/mo", r => money((+r[1]||0)*(+r[2]||0)/1200, 2)])}<div class="fields" style="max-width:260px;margin-top:10px">${fldHTML("debt","extra","Extra payment per month ($)",200)}</div>${sampleNote}</div>
  <div class="result"><p class="kicker">Debt-free with ${av.int<=sn.int?"avalanche":"snowball"}</p><div class="big">${best.stuck?"Never":ym(best.m)}</div>
  <div class="rlist"><span>Avalanche</span><b>${plan(av)}</b><span>Avalanche interest</span><b>${money(av.int)}</b><span>Snowball</span><b>${plan(sn)}</b><span>Snowball interest</span><b>${money(sn.int)}</b><span>Minimums only</span><b>${plan(mn)}</b><span>Minimums-only interest</span><b>${money(mn.int)}</b><span>Interest this month</span><b>${money(mi,2)}</b><span>Card utilization</span><b>${cards.length?pct(util):"–"}</b></div>
  ${!mn.stuck||!best.stuck?(() => { const cap = mn.stuck ? Math.max(120, best.stuck ? 120 : best.m * 3) : Infinity; mn.hist = mn.hist.slice(0, cap + 1); best.hist = best.hist.slice(0, cap + 1);
    const L = Math.max(mn.hist.length, best.hist.length), st = Math.max(1, Math.ceil(L / 60)), pick = h => h.map((v, i) => [i, v]).filter(([i]) => i % st === 0 || i === h.length - 1);
    const a = pick(mn.hist), b = mn.hist.length >= best.hist.length ? a.filter(([i]) => i < best.hist.length).map(([i]) => [i, best.hist[i]]) : pick(best.hist);
    return VIZ.line({title:"Total debt over time", sub:mn.stuck ? "Minimums only never pays this off: interest outgrows a minimum. Shown for the first " + (mn.hist.length - 1) + " months." : "", h:220, x:{t:"Month", fmt:"n"}, y:{fmt:"$", tick:"$k"}, series:[{n:"Minimums only", pts:a},{n:(av.int<=sn.int?"Avalanche":"Snowball") + " with " + money(extra) + " extra", pts:b}]}); })():""}
  <p class="kicker" style="margin-top:14px">Payoff order (avalanche)</p><div class="rlist">${av.D.slice().sort((a,b)=>a.off-b.off).map(d => `<span>${esc(d.n)}</span><b>${d.off?ym(d.off):"–"}</b>`).join("")}</div>
  <p class="note">Assumes fixed minimums and no new charges. ${util>0.3?"Utilization is above 30%; paying cards down should help your score.":"Utilization is under 30%."}</p></div></div>`;
}

/* ---------- form tools ---------- */
const TAX = {fedStd:16100, fed:[[12400,.10],[50400,.12],[105700,.22],[201775,.24],[256225,.32],[640600,.35],[Infinity,.37]], ssBase:184500, meStd:15700, meEx:5300, me:[[27400,.058],[64850,.0675],[Infinity,.0715]]};
const brk = (ti, B) => { let t = 0, lo = 0; for (const [hi, r] of B) { if (ti > lo) t += (Math.min(ti, hi) - lo) * r; lo = hi; } return t; };
function taxCalc(v) {
  const wages = +v.wages || 0, ret = Math.max(0, +v.ret || 0);
  const seBase = Math.max(0, v.profit) * .9235, ss = Math.max(0, Math.min(seBase, TAX.ssBase - wages)) * .124, se = seBase >= 400 ? ss + seBase * .029 : 0, half = se / 2;
  // self-employed health insurance (Form 7206): income tax only, capped at profit after half SE tax and retirement contributions
  const sehi = Math.min(Math.max(0, +v.sehi || 0), Math.max(0, v.profit - half - ret));
  const agi = v.profit + wages - half - sehi - ret, ti0 = Math.max(0, agi - TAX.fedStd), qbi = .2 * Math.min(Math.max(0, v.profit - half - sehi - ret), ti0), fed = brk(ti0 - qbi, TAX.fed);
  const meti = Math.max(0, agi - TAX.meStd - TAX.meEx), me = brk(meti, TAX.me);
  return {se, half, sehi, ret, agi, ti: ti0 - qbi, qbi, fed, me, total: se + fed + me};
}
function nextDue() {
  const n = new Date(), y = n.getFullYear(), ds = [[y,0,15],[y,3,15],[y,5,15],[y,8,15],[y+1,0,15]].map(([a,b,c]) => new Date(a,b,c));
  const d = ds.find(x => x >= new Date(y, n.getMonth(), n.getDate())); return d.toLocaleDateString("en-US", {month: "long", day: "numeric", year: "numeric"});
}
const FT = {
 tax: {title:"Tax set-aside planner", lede:"2026 federal, self-employment, and Maine tax on your business profit, for a single filer (lesson 1.7). An estimate to plan with; confirm with a CPA or enrolled agent.",
  f:[["profit","Expected 2026 business net profit ($)",30000],["wages","W-2 wages from a job, if any ($)",0],["sehi","Health insurance premiums you paid, no employer plan available ($)",0],["ret","SEP-IRA or Solo 401(k) contribution ($)",0],["wfed","Federal tax withheld from those wages ($)",0],["wme","Maine tax withheld from those wages ($)",0],["last","Last year's total federal tax, for safe harbor ($, 0 if none)",0]],
  c:v => { const t = taxCalc(v), all = taxCalc({profit:0, wages:v.wages}), biz = t.total - all.total, fq = Math.max(0, t.se + t.fed - v.wfed) / 4, mq = Math.max(0, t.me - v.wme) / 4;
   return {label:"Set aside from each business deposit", big:v.profit>0?pct(biz/v.profit):"–", rows:[["Self-employment tax",money(t.se)],["AGI (after half SE tax" + (t.sehi||t.ret?", health, retirement":"") + ")",money(t.agi)],["QBI deduction",money(t.qbi)],["Federal taxable income",money(t.ti)],["Federal income tax",money(t.fed)],["Maine income tax",money(t.me)],["Total 2026 tax",money(t.total)],["Extra tax caused by the business",money(biz)],["Federal quarterly payment",money(fq)],["Maine quarterly payment",money(mq)],["Federal safe-harbor quarterly",v.last>0?money(v.last/4):"Need last year's return"],["Next due date",nextDue()]],
    note:"Health premiums and retirement contributions lower income tax only, never SE tax (lesson 2.5). Assumes single filing status, standard deductions, no credits, and profit above zero. Ignores the 0.9% additional Medicare tax over $200,000. Round your set-aside up a few points for safety."}; }},
 compound: {title:"Compound growth", lede:"What steady saving grows to, and how much of it is growth rather than your own deposits.",
  f:[["start","Starting amount ($)",1000],["add","Added each month ($)",250],["rate","Yearly return (%)",7],["yrs","Years",30],["inf","Inflation (%)",3]],
  c:v => { const r = v.rate / 1200, n = Math.round(v.yrs * 12); let b = v.start; for (let i = 0; i < n; i++) b = b * (1 + r) + v.add; const dep = v.start + v.add * n, real = b / (1 + v.inf / 100) ** v.yrs;
   return {label:`Value after ${num(v.yrs,0)} years`, big:money(b), rows:[["Your deposits",money(dep)],["Growth",money(b - dep)],["In today's dollars (only if you entered a return before inflation)",money(real)],["A 37% drop near the end (today's dollars)","−" + money(real * .37)],["Rule of 72: doubles every",v.rate>0?num(72/v.rate,1)+" years":"–"]], note:"Lesson 3.2 assumptions, before inflation: stocks about 10%, bonds 4.5%, cash 3.4%, with inflation 3%. If you enter a real return (stocks 7%), set inflation to 0. Run a lower return too. Use 22% to see what card debt 'earns' for the lender."}; }},
 payme: {title:"Owner pay planner", lede:"Split real revenue into profit, owner pay, tax, and operating money, and set a steady paycheck from a slow month (lesson 2.1).",
  f:[["dep","Average monthly deposits, last 3 months ($)",3200],["pass","Pass-through costs: materials, subcontractors ($/mo)",800],["low","Deposits in your slowest recent month ($)",2400],["lowpass","Pass-through costs in that month ($)",600],["opex","Actual operating costs per month ($)",496],["pP","Profit (%)",5],["oP","Owner pay (%)",50],["tP","Tax (%)",15]],
  c:v => { const rr = v.dep - v.pass, rl = v.low - v.lowpass, xP = 100 - v.pP - v.oP - v.tP, opx = rr * xP / 100, pay = rl * v.oP / 100;
   return {label:"Steady paycheck (from your slow month)", big:money(pay / 2) + " twice a month", bad: xP < 0 || opx < v.opex, rows:[["Real revenue, average month",money(rr)],["Profit " + num(v.pP,1) + "%",money(rr * v.pP / 100)],["Owner pay " + num(v.oP,1) + "%",money(rr * v.oP / 100)],["Tax " + num(v.tP,1) + "%",money(rr * v.tP / 100) + " a month, " + money(rr * v.tP / 100 * 12) + " a year"],["Operating " + num(xP,1) + "%",money(opx)],["Actual operating costs",money(v.opex)],["Operating room left",money(opx - v.opex)],["Buffer target (one month of pay)",money(pay)]],
    note: xP < 0 ? "Your percentages add to more than 100%." : opx < v.opex ? "Costs don't fit in the operating share. Cut costs or raise prices before you cut your pay; move the % by 1 to 3 points a quarter." : "Check the tax share against the Tax set-aside planner and use the higher number. Profit First targets under $250,000: 5 / 50 / 15 / 30."}; }},
 health: {title:"Health plan cost", lede:"Compare two plans by total yearly cost (premiums plus your share of care) in a quiet, typical, and bad year (lesson 2.2). Use real quotes from CoverME.gov. For 2027 plans the out-of-pocket cap is $12,000.",
  f:[["aP","Plan A premium after credit ($/mo)",310],["aD","Plan A deductible ($)",7500],["aC","Plan A coinsurance after deductible (%)",40],["aM","Plan A out-of-pocket maximum ($)",10600],["bP","Plan B premium after credit ($/mo)",420],["bD","Plan B deductible ($)",3000],["bC","Plan B coinsurance (%)",20],["bM","Plan B out-of-pocket maximum ($)",8000],["lo","Quiet-year medical bills ($)",500],["mid","Typical-year bills ($)",2500],["hi","Bad-year bills ($)",40000],["ef","Emergency fund today ($)",1200]],
  c:v => { const care = (b, D, C, M) => Math.min(M, b <= D ? b : D + (b - D) * C / 100), A = b => v.aP * 12 + care(b, v.aD, v.aC, v.aM), B = b => v.bP * 12 + care(b, v.bD, v.bC, v.bM);
   const d = [v.lo, v.mid, v.hi].map(b => A(b) - B(b)), cheaper = d.filter(x => x < 0).length >= 2 ? "A" : "B";
   return {label:"Cheaper in most years", big:"Plan " + cheaper, rows:[["Quiet year: A / B",money(A(v.lo)) + " / " + money(B(v.lo))],["Typical year: A / B",money(A(v.mid)) + " / " + money(B(v.mid))],["Bad year: A / B",money(A(v.hi)) + " / " + money(B(v.hi))],["Premium difference per year",money(Math.abs(v.aP - v.bP) * 12)],["Plan A max vs emergency fund",money(v.aM - v.ef) + " short"],["Plan B max vs emergency fund",money(v.bM - v.ef) + " short"]],
    note:"Ignores copays and drug costs. If you can't cover a plan's out-of-pocket maximum from savings, weigh the bad year more. Bronze plans are HSA-eligible from 2026 (up to $4,400 in 2026)."}; }},
 refi: {title:"Balance transfer vs loan", lede:"Total cost of your current plan, a 0% balance transfer, and a consolidation loan, so you compare dollars, not rates (lesson 2.4).",
  f:[["bal","Balance ($)",3200],["apr","Current APR (%)",24.99],["pay","Monthly payment you can afford ($)",296],["fee","Transfer fee (%)",3],["promo","0% promo length (months)",15],["after","APR after the promo (%)",24.99],["lapr","Loan APR (%)",11.99],["lterm","Loan term (months)",24],["lfee","Loan origination fee (%)",5]],
  c:v => { const run = (b, aprAt, p) => { let m = 0, i = 0; while (b > 0.005 && m < 600) { m++; const x = b * aprAt(m) / 1200; b += x; i += x; b -= Math.min(p, b); } return {m, i, stuck: m >= 600}; };
   const cur = run(v.bal, () => v.apr, v.pay), btBal = v.bal * (1 + v.fee / 100), bt = run(btBal, m => m <= v.promo ? 0 : v.after, v.pay), L = v.bal / (1 - v.lfee / 100), r = v.lapr / 1200, n = Math.max(1, Math.round(v.lterm)), lp = r ? L * r / (1 - (1 + r) ** -n) : L / n, lcost = lp * n - v.bal;
   const opts = [["Keep paying", cur.stuck ? Infinity : cur.i],["Balance transfer", bt.stuck ? Infinity : btBal - v.bal + bt.i],["Loan", lcost]], best = opts.slice().sort((a, b) => a[1] - b[1])[0];
   return {label:"Lowest total cost", big:best[0], rows:[["Keep paying: months / cost",cur.stuck ? "Never at this payment" : cur.m + " / " + money(cur.i)],["Transfer: months / cost",bt.stuck ? "Never" : bt.m + " / " + money(btBal - v.bal + bt.i)],["Transfer paid off inside promo?",bt.m <= v.promo ? "Yes" : "No: " + money(Math.max(0, btBal - v.pay * v.promo)) + " left at promo end"],["Loan: payment / months",money(lp, 2) + " / " + n],["Loan: total interest and fee",money(lcost)],["You'd borrow (to net the balance)",money(L)]],
    note:"Applying is a hard inquiry: compare first, apply once. None of these works if the old card fills back up."}; }},
 retire: {title:"Retirement account chooser", lede:"What each account allows for 2026 and what a traditional (pre-tax) contribution actually saves you (lesson 3.1). Uses the same 2026 federal + Maine math as the Tax set-aside planner.",
  f:[["profit","2026 business profit ($)",48000],["wages","W-2 wages from a job, if any ($)",0],["age","Your age at the end of 2026",34],["amt","Amount you plan to put in this year ($)",6000],["sehi","Health insurance premiums deducted ($)",0]],
  c:v => { const base = taxCalc({profit:v.profit, wages:v.wages, sehi:v.sehi}), nse = Math.max(0, v.profit - base.half), old = v.age >= 50, er = Math.min(.2 * nse, 72000);
   const def = Math.min(nse, 24500 + (old ? 8000 : 0)), solo = Math.min(nse, def + er, 72000 + (old ? 8000 : 0)), irL = 7500 + (old ? 1100 : 0), magi = base.agi, rothF = magi <= 153000 ? 1 : magi >= 168000 ? 0 : (168000 - magi) / 15000, roth = Math.min(nse + v.wages, irL * rothF);
   const amt = Math.max(0, Math.min(v.amt, solo)), w = taxCalc({profit:v.profit, wages:v.wages, sehi:v.sehi, ret:amt}), saved = base.total - w.total, r = amt > 0 ? saved / amt : 0;
   const pick = amt <= 0 ? "–" : r < .12 ? "Roth IRA" : r < .2 ? "Either: Roth or split" : "Traditional: SEP or Solo 401(k)";
   return {label:"Rule-of-thumb pick", big:pick, rows:[["Net self-employment earnings",money(nse)],["SEP-IRA most (20%)",money(er)],["Solo 401(k) most",money(solo)],["Roth IRA most" + (rothF < 1 ? " (phasing out)" : ""),money(roth)],["Total tax with no contribution",money(base.total)],["Total tax with " + money(amt) + " traditional",money(w.total)],["Tax saved",money(saved) + " (" + pct(r, 1) + ")"],["Deadline for 2026","IRAs and a new Solo 401(k): April 15, 2027. SEP: filing deadline with extensions."]],
    note:"Saved under 12%: Roth. 20% or more: traditional. Contributions never lower SE tax. If you also have a 401(k) at a job, your employee deferrals there share the $24,500 limit. 2026 limits from the IRS; single filer."}; }},
 fees: {title:"Fund fee comparison", lede:"Ending values for the same plan in three funds, using expense ratios and loads from each prospectus fee table (lesson 3.3).",
  f:[["amt","Starting amount ($)",10000],["add","Added each month ($)",300],["yrs","Years",25],["ret","Return before fees (%)",7],["e1","Fund 1 expense ratio (%)",0.04],["l1","Fund 1 sales load (%)",0],["e2","Fund 2 expense ratio (%)",0.75],["l2","Fund 2 sales load (%)",0],["e3","Fund 3 expense ratio + adviser fee (%)",1.75],["l3","Fund 3 sales load (%)",0]],
  c:v => { const end = (e, l) => { let b = v.amt * (1 - l / 100); const n = Math.round(v.yrs * 12); for (let m = 0; m < n; m++) b = b * (1 + (v.ret - e) / 1200) + v.add * (1 - l / 100); return b; };
   const E = [end(v.e1, v.l1), end(v.e2, v.l2), end(v.e3, v.l3)], hi = Math.max(...E), best = E.indexOf(hi) + 1, dep = v.amt + v.add * Math.round(v.yrs * 12);
   return {label:"Lowest total cost", big:"Fund " + best, rows:[["You deposit",money(dep)],["Fund 1 ends at",money(E[0])],["Fund 2 ends at",money(E[1])],["Fund 3 ends at",money(E[2])],["Fund 2 costs you vs the best",money(hi - E[1])],["Fund 3 costs you vs the best",money(hi - E[2])],["First-year fee on " + money(v.amt) + ", fund 1 / 2 / 3",[v.e1, v.e2, v.e3].map(e => money(v.amt * e / 100)).join(" / ")]],
    note:"Loads come off each deposit. Fees are taken monthly here; real funds take them daily, so results differ slightly. Returns aren't guaranteed; fees are."}; }},
 alloc: {title:"Allocation and rebalance", lede:"Your mix today against your target, whether you're outside your band, and the trades that fix it, new money first (lesson 3.4). Enter totals only.",
  f:[["s","Stocks today ($)",34000],["b","Bonds today ($)",9000],["c","Cash today ($)",2000],["ts","Target stocks (%)",70],["tb","Target bonds (%)",25],["band","Band (percentage points)",5],["nm","New money coming before you'd trade ($)",0]],
  c:v => { const tc = 100 - v.ts - v.tb, T = v.s + v.b + v.c, T2 = T + v.nm, P = [v.s, v.b, v.c].map(x => T ? x / T * 100 : 0), tg = [v.ts, v.tb, tc], out = P.some((p, i) => Math.abs(p - tg[i]) > v.band);
   const need = tg.map((t, i) => T2 * t / 100 - [v.s, v.b, v.c][i]), nmSplit = (() => { const pos = need.map(x => Math.max(0, x)), sp = pos.reduce((a, b) => a + b, 0); return pos.map(x => sp ? Math.min(x, v.nm * x / sp) : 0); })();
   const after = [v.s, v.b, v.c].map((x, i) => x + nmSplit[i]), P2 = after.map(x => T2 ? x / T2 * 100 : 0), out2 = P2.some((p, i) => Math.abs(p - tg[i]) > v.band), trade = tg.map((t, i) => T2 * t / 100 - after[i]);
   const f = x => (x >= 0 ? "buy " : "sell ") + money(Math.abs(x));
   return {label: tc < 0 ? "Check targets" : "Verdict", big: tc < 0 ? "Targets add to more than 100%" : !out ? "Inside your band" : v.nm > 0 && !out2 ? "Fix it with new money" : "Rebalance", bad: tc < 0,
    rows:[["Total",money(T)],["Stocks / bonds / cash now",P.map(p => num(p, 1) + "%").join(" / ")],["Target",tg.map(t => num(t, 1) + "%").join(" / ")],["Drift from target (points)",P.map((p, i) => (p - tg[i] >= 0 ? "+" : "") + num(p - tg[i], 1)).join(" / ")],["New money goes to stocks / bonds / cash",v.nm > 0 ? nmSplit.map(x => money(x)).join(" / ") : "No new money entered"],["Trades after new money: stocks",f(trade[0])],["Bonds",f(trade[1])],["Cash",f(trade[2])]],
    note:"Selling in a taxable brokerage account can create a capital gain; inside an IRA or 401(k) it doesn't. Trades add to zero."}; }},
 buy: {title:"Big purchase cost", lede:"Two options by total cost of ownership, with Maine 5.5% sales tax and town excise tax by vehicle age (lesson 3.6). Set MSRP to 0 for things with no excise, like equipment.",
  f:[["keep","Years you'll keep it",6],["take","Your monthly take-home pay ($)",3400],["aP","A: price ($)",34000],["aM","A: original MSRP ($)",34000],["aAge","A: vehicle age in year 1 of ownership (1 = new)",1],["aD","A: down payment ($)",4000],["aR","A: loan APR (%)",7.54],["aT","A: loan months",60],["aRun","A: insurance, fuel, repairs ($/mo)",250],["aV","A: resale value at the end ($)",13000],["bP","B: price ($)",22000],["bM","B: original MSRP ($)",33000],["bAge","B: vehicle age in year 1 of ownership",4],["bD","B: down payment ($)",4000],["bR","B: loan APR (%)",9.5],["bT","B: loan months",48],["bRun","B: insurance, fuel, repairs ($/mo)",310],["bV","B: resale value at the end ($)",7000]],
  c:v => { const EX = [.024, .0175, .0135, .01, .0065, .004], one = (P, M, age, D, R, T, run, V) => { const tax = P * .055, loan = Math.max(0, P + tax - D), r = R / 1200, n = Math.max(1, Math.round(T)), pay = loan ? (r ? loan * r / (1 - (1 + r) ** -n) : loan / n) : 0, int = pay * n - loan; let ex = 0; for (let y = 0; y < Math.round(v.keep); y++) ex += M * EX[Math.min(5, Math.max(1, Math.round(age)) - 1 + y)]; const tot = P + tax + int + ex + run * 12 * v.keep - V; return {tax, pay, int, ex, tot, mo: tot / (v.keep * 12)}; };
   const A = one(v.aP, v.aM, v.aAge, v.aD, v.aR, v.aT, v.aRun, v.aV), B = one(v.bP, v.bM, v.bAge, v.bD, v.bR, v.bT, v.bRun, v.bV), w = A.tot <= B.tot ? "A" : "B";
   return {label:"Lower cost per month, all in", big:"Option " + w + ": " + money(Math.abs(A.mo - B.mo)) + " a month less", rows:[["Loan payment: A / B",money(A.pay, 2) + " / " + money(B.pay, 2)],["Sales tax: A / B",money(A.tax) + " / " + money(B.tax)],["Loan interest: A / B",money(A.int) + " / " + money(B.int)],["Excise tax over the years kept: A / B",money(A.ex) + " / " + money(B.ex)],["Total cost of ownership: A / B",money(A.tot) + " / " + money(B.tot)],["Per month: A / B",money(A.mo) + " / " + money(B.mo)],["Share of take-home: A / B",pct(A.mo / v.take) + " / " + pct(B.mo / v.take)]],
    note:"Course rule of thumb: all car costs under 15% of take-home, and the emergency fund still whole after the down payment. Excise rates from Maine Revenue Services; check your town's bill."}; }},
 nwplan: {title:"Net worth plan", lede:"Where steady saving takes your net worth in 1, 5, and 10 years, and the monthly amount a goal needs (lesson 3.7). Today's dollars.",
  f:[["nw","Net worth today ($)",-3600],["pm","Saved plus extra debt payoff per month ($)",800],["ret","Real return on what's invested (%)",5],["goal","10-year goal ($)",100000],["take","Monthly take-home pay ($)",3400]],
  c:v => { const proj = (pm, y) => { let b = v.nw; for (let m = 0; m < y * 12; m++) b = b * (b > 0 ? 1 + v.ret / 1200 : 1) + pm; return b; }; let lo = 0, hi = Math.max(1000, v.goal); for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; proj(m, 10) < v.goal ? lo = m : hi = m; }
   const y10 = proj(v.pm, 10);
   return {label:"In 10 years", big:money(y10), bad: y10 < v.goal, rows:[["In 1 year",money(proj(v.pm, 1))],["In 5 years",money(proj(v.pm, 5))],["In 10 years",money(y10)],["Needed per month for the 10-year goal",money(hi)],["Gap per month",y10 >= v.goal ? "On track" : money(hi - v.pm)],["Savings rate",v.take > 0 ? pct(v.pm / v.take, 1) : "–"]],
    note:"Return counts only once net worth is above zero; debt interest is in your budget. Don't raise the return to close a gap: raise saving, cut a cost, or move the date."}; }},
 scorp: {title:"S corp comparison", lede:"Total 2026 tax as a sole proprietor vs an S corporation paying you a reasonable salary, including the extra costs (lesson 4.1). Single filer, federal + Maine. Have a CPA check it before you file Form 2553.",
  f:[["profit","Business profit before your salary ($)",90000],["sal","Reasonable salary ($)",50000],["extra","Extra yearly costs: payroll service + business return ($)",2100],["uc","Maine unemployment tax applies? (1 = yes, 0 = no)",1]],
  c:v => { const sp = taxCalc({profit:v.profit}), sal = Math.max(0, Math.min(v.sal, v.profit)), fica = Math.min(sal, TAX.ssBase) * .124 + sal * .029, er = fica / 2, futa = sal > 0 ? Math.min(sal, 7000) * .006 : 0, uc = v.uc ? Math.min(sal, 12000) * .0254 : 0;
   const k1 = v.profit - sal - er - futa - uc - v.extra, agi = sal + k1, ti0 = Math.max(0, agi - TAX.fedStd), qbi = .2 * Math.min(Math.max(0, k1), ti0), fed = brk(ti0 - qbi, TAX.fed), me = brk(Math.max(0, agi - TAX.meStd - TAX.meEx), TAX.me), tot = fica + futa + uc + v.extra + fed + me, save = sp.total - tot;
   const nse = v.profit - sp.half, soloSP = Math.min(nse, 24500 + .2 * nse, 72000), soloS = Math.min(sal, 24500) + Math.min(.25 * sal, 72000 - Math.min(sal, 24500));
   return {label:"S corp saves per year", big:money(save), bad: save < 0, rows:[["Sole proprietor: SE tax / income tax",money(sp.se) + " / " + money(sp.fed + sp.me)],["Sole proprietor total",money(sp.total)],["S corp: payroll tax on salary",money(fica)],["S corp: unemployment taxes",money(futa + uc)],["S corp: extra costs",money(v.extra)],["S corp: federal / Maine income tax",money(fed) + " / " + money(me)],["S corp total",money(tot)],["Solo 401(k) room: sole prop / S corp",money(soloSP) + " / " + money(soloS)],["Social Security earnings counted: sole prop / S corp",money(Math.min(v.profit * .9235, TAX.ssBase)) + " / " + money(sal)]],
    note: save < 0 ? "At this profit the S corp costs more than it saves. Re-check when profit grows." : "Saving is after extra costs. Election deadline for 2027: March 15, 2027. Salary must be defensible with wage data. A CPA review lesson."}; }},
 convert: {title:"Roth conversion planner", lede:"Extra 2026 tax from moving money out of a traditional IRA or SEP into a Roth IRA, and how much fits at 0% (lesson 4.2). Same federal + Maine math as the Tax set-aside planner.",
  f:[["profit","Business profit this year ($)",14000],["wages","Other wages ($)",0],["amt","Amount to convert ($)",15000]],
  c:v => { const base = taxCalc({profit:v.profit, wages:v.wages}), x = a => taxCalc({profit:v.profit, wages:v.wages + a}).total - base.total, find = test => { let lo = 0, hi = 400000; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; test(m) ? lo = m : hi = m; } return lo; };
   const zero = find(a => x(a) <= 1), to12 = find(a => taxCalc({profit:v.profit, wages:v.wages + a}).ti <= 50400), ex = x(v.amt);
   return {label:"Extra tax on this conversion", big:money(ex) + (v.amt > 0 ? " (" + pct(ex / v.amt, 1) + ")" : ""), rows:[["Converts with no extra tax",money(zero)],["Room before the 22% federal bracket",money(to12)],["Extra federal / Maine tax",money(taxCalc({profit:v.profit, wages:v.wages + v.amt}).fed - base.fed) + " / " + money(taxCalc({profit:v.profit, wages:v.wages + v.amt}).me - base.me)],["Compare: rate on the same amount at $48,000 profit",v.amt > 0 ? pct((taxCalc({profit:48000, wages:v.amt}).total - taxCalc({profit:48000}).total) / v.amt, 1) : "–"]],
    note:"Conversions can't be undone. Pay the tax from savings, not the IRA. Report on Form 8606. Single filer, 2026 rules; have a CPA check large conversions."}; }},
 loanready: {title:"Loan readiness", lede:"What a lender will likely count as your income, and the loan it supports (lesson 4.3). Use net profit from your tax returns, not revenue.",
  f:[["y1","Profit on the older return ($)",22848],["y2","Profit on the most recent return ($)",48000],["add","Add-backs the lender allows, per year, like depreciation ($)",0],["debts","Other monthly debt payments ($)",482.62],["dti","Debt-to-income limit (%)",45],["ti","Property tax + insurance per month ($)",350],["rate","Loan rate (%)",7.21],["yrs","Loan years",30],["goal","Loan you want ($)",250000]],
  c:v => { const dec = v.y2 < v.y1, inc = dec ? (v.y2 + v.add) / 12 : (v.y1 + v.y2 + 2 * v.add) / 24, room = inc * v.dti / 100 - v.debts, pi = room - v.ti, r = v.rate / 1200, n = v.yrs * 12, loan = pi > 0 ? (r ? pi * (1 - (1 + r) ** -n) / r : pi * n) : 0;
   return {label:"Loan this supports", big:money(loan), bad: loan < v.goal, rows:[["Qualifying income per month" + (dec ? " (recent year: income fell)" : " (2-year average)"),money(inc, 2)],["All debts allowed at " + num(v.dti, 1) + "%",money(inc * v.dti / 100, 2)],["Room for housing after other debts",money(room, 2)],["Room for the loan payment",money(pi, 2)],["Gap to the loan you want",loan >= v.goal ? "None" : money(v.goal - loan)],["Profit per year needed for that loan",(() => { const p = v.goal * (r ? r / (1 - (1 + r) ** -n) : 1 / n); return money(((p + v.ti + v.debts) / (v.dti / 100)) * 12); })()]],
    note:"Lenders vary. A dip in income usually needs a written explanation. Paying off other debts raises room the fastest."}; }},
 riskcheck: {title:"Personal risk check", lede:"Life need, disability gap, and whether to price an umbrella policy (lesson 4.5). Personal coverage only; business insurance is in the Business course.",
  f:[["debts","Debts to pay off at death ($)",15000],["sup","Yearly support your family would need ($)",12000],["yrs","Years of support",17],["goals","Other goals, like education ($)",40000],["fin","Final costs ($)",15000],["sav","Savings and investments ($)",60000],["have","Life coverage you have ($)",0],["inc","Your yearly income ($)",60000],["ben","Disability benefit (% of income)",60],["ess","Essential costs per month ($)",4200],["other","Other household income per month ($)",0],["nw","Net worth ($)",110000],["auto","Auto liability limit ($)",300000]],
  c:v => { const need = Math.max(0, v.debts + v.sup * v.yrs + v.goals + v.fin - v.sav), gap = Math.max(0, need - v.have), dis = v.inc / 12 * v.ben / 100, dgap = Math.max(0, v.ess - dis - v.other), exp = v.nw + v.inc * 3;
   return {label:"Life insurance gap", big:money(gap), rows:[["Life insurance need",money(need)],["Coverage you have",money(v.have)],["Disability benefit per month",money(dis)],["Disability gap per month",money(dgap)],["Savings needed to carry a 90-day wait",money(v.ess * 3)],["Net worth + 3 years of income vs auto limit",money(exp) + " vs " + money(v.auto)],["Umbrella",exp > v.auto * .9 ? "Raise auto and home liability limits, then price a $1 million umbrella" : "Not yet; re-check yearly"]],
    note:"No dependents? Set yearly support to 0: you may need little life insurance. Term life fits most needs. Quotes vary; get two."}; }},
 fi: {title:"Financial independence calculator", lede:"Your FI number, years to reach it, and how long the money lasts if markets fall right after you start withdrawing (lesson 4.6). Today's dollars.",
  f:[["spend","Yearly spending ($)",42000],["ss","Social Security per year, from ssa.gov ($)",0],["bridge","Years between stopping work and Social Security starting",0],["inv","Invested today ($)",20000],["save","Saved per year ($)",14000],["ret","Real return (%)",5],["wr","Withdrawal rate (%)",4]],
  c:v => { const need = Math.max(0, v.spend - v.ss), fiN = (v.wr > 0 ? need / (v.wr / 100) : 0) + Math.max(0, v.bridge) * Math.min(v.ss, v.spend), r = v.ret / 100; let y = 0, b = v.inv; while (b < fiN && y < 100) { b = b * (1 + r) + v.save; y++; }
   const last = seq => { let x = fiN; for (let k = 0; k < 60; k++) { x = x * (1 + (seq[k] ?? r)) - need; if (x <= 0) return k + 1; } return 60; }, inc = v.spend + v.save;
   return {label:"Years to FI", big:y >= 100 ? "100+" : y + " years", rows:[["FI number",money(fiN)],["Savings rate",inc > 0 ? pct(v.save / inc, 1) : "–"],["Lasts with no bad years",last([]) >= 60 ? "60+ years" : last([]) + " years"],["Lasts if −30% then −10% come first",last([-.3, -.1]) >= 60 ? "60+ years" : last([-.3, -.1]) + " years"],["Lasts if those come in years 11 and 12",(() => { const q = Array(10).fill(r).concat([-.3, -.1]); const n = last(q); return n >= 60 ? "60+ years" : n + " years"; })()]],
    note:"Social Security usually starts at 62 to 70; if you stop work earlier, add the years before it starts at full spending. 4% comes from Bengen's 1994 study; history doesn't promise the future."}; }}
};
function fVals(id) { const st = S.tools[id] || {}; const v = {}; for (const [k,,d] of FT[id].f) v[k] = +(st[k] ?? d); return v; }
function vFormTool(id) {
  const T = FT[id], st = S.tools[id] || {};
  return `<h1>${T.title}</h1><p class="lede">${T.lede}</p><div class="tool"><div class="fields">
  ${T.f.map(([k,l,d]) => `<label>${l}<input id="f-${k}" type="number" step="any" inputmode="decimal" data-tool="${id}" data-k="${k}" value="${esc(st[k] ?? d)}"></label>`).join("")}
  <div class="row"><button id="reset" data-tool="${id}">Reset to example</button></div><p class="note">Starts with sample numbers. Yours save automatically.</p></div>
  <div class="result" id="res"></div></div>`;
}
/* live charts for form tools, redrawn from your inputs */
const FTVIZ = {
 tax: v => { if (!(v.profit > 0)) return ""; const t = taxCalc(v), base = taxCalc({profit:0, wages:v.wages}), biz = t.total - base.total;
  const pts = []; const top = Math.max(100000, Math.ceil(v.profit * 1.5 / 50000) * 50000); for (let p = top / 40; p <= top + 1; p += top / 40) { const a = taxCalc({profit:p, wages:v.wages}); pts.push([p, (a.total - base.total) / p * 100]); }
  return VIZ.stack({title:"Where your profit goes", fmt:"$", rows:[{label:"", parts:[["Self-employment tax", t.se],["Federal income tax", Math.max(0, t.fed - base.fed)],["Maine income tax", Math.max(0, t.me - base.me)],["Yours after tax", v.profit - biz]]}]})
   + VIZ.line({title:"Set-aside rate at each profit level", sub:"Same rules and wages. The marker is your profit.", h:200, x:{t:"Profit", fmt:"$k", ticks:[1,2,3,4,5].map(k => k * top / 5)}, y:{fmt:"%", min:0}, series:[{n:"Tax as a share of profit", pts}], marks:[{x:v.profit, t:"You: " + pct(biz / v.profit, 1)}]}); },
 payme: v => { const rr = v.dep - v.pass, xP = 100 - v.pP - v.oP - v.tP; if (!(rr > 0) || xP < 0) return "";
  return VIZ.stack({title:"Where each month's real revenue goes", fmt:"$", rows:[{label:"", parts:[["Profit", rr * v.pP / 100],["Owner pay", rr * v.oP / 100],["Tax", rr * v.tP / 100],["Operating", rr * xP / 100]]}]}); },
 health: v => { const care = (b, D, C, M) => Math.min(M, b <= D ? b : D + (b - D) * C / 100), pts = (P, D, C, M) => Array.from({length: 21}, (_, i) => { const b = i * Math.max(v.hi, v.aM * 2) / 20; return [b, P * 12 + care(b, D, C, M)]; });
  return VIZ.line({title:"Total yearly cost by medical bills", sub:"Where the lines cross, the other plan becomes cheaper.", h:220, x:{t:"Medical bills", fmt:"$k"}, y:{fmt:"$", tick:"$k"}, series:[{n:"Plan A", pts:pts(v.aP, v.aD, v.aC, v.aM)},{n:"Plan B", pts:pts(v.bP, v.bD, v.bC, v.bM)}]}); },
 refi: v => { const bal = v.bal; if (!(bal > 0) || !(v.pay > 0)) return ""; const path = (b, aprAt) => { const a = [[0, b]]; for (let m = 1; m <= 60 && b > 0.005; m++) { b += b * aprAt(m) / 1200; b -= Math.min(v.pay, b); a.push([m, b]); } return a; };
  const L = bal / (1 - v.lfee / 100), r = v.lapr / 1200, n = Math.max(1, Math.round(v.lterm)), lp = r ? L * r / (1 - (1 + r) ** -n) : L / n; let lb = L; const la = [[0, L]]; for (let m = 1; m <= Math.min(n, 60); m++) { lb = lb * (1 + r) - lp; la.push([m, Math.max(0, lb)]); }
  return VIZ.line({title:"Balance owed by month", h:200, x:{t:"Month", fmt:"n"}, y:{fmt:"$", tick:"$k"}, series:[{n:"Keep paying", pts:path(bal, () => v.apr)},{n:"Transfer", pts:path(bal * (1 + v.fee / 100), m => m <= v.promo ? 0 : v.after)},{n:"Loan", pts:la}], marks:[{x:v.promo, t:"Promo ends"}]}); },
 scorp: v => { const sp = taxCalc({profit:v.profit}), pts = [30000, 45000, 60000, 75000, 90000, 105000, 120000, 150000].map(p => { const s = Math.min(v.sal / Math.max(1, v.profit), 1) * p, a = taxCalc({profit:p}).total, fica = Math.min(s, TAX.ssBase) * .124 + s * .029, uc = (v.uc ? Math.min(s, 12000) * .0254 : 0) + Math.min(s, 7000) * .006, k1 = p - s - fica / 2 - uc - v.extra, agi = s + k1, ti0 = Math.max(0, agi - TAX.fedStd), q = .2 * Math.min(Math.max(0, k1), ti0); return [p, a - (fica + uc + v.extra + brk(ti0 - q, TAX.fed) + brk(Math.max(0, agi - TAX.meStd - TAX.meEx), TAX.me))]; });
  return VIZ.line({title:"S corp saving by profit level", sub:"Salary kept at the same share of profit as yours. Below zero, the S corp costs more.", h:200, x:{t:"Profit", fmt:"$k"}, y:{fmt:"$", tick:"$k"}, series:[{n:"Yearly saving", pts}]}); },
 fi: v => { const need = Math.max(0, v.spend - v.ss), fiN = v.wr > 0 ? need / (v.wr / 100) : 0, r = v.ret / 100; if (!(fiN > 0)) return ""; const path = seq => { let x = fiN; const a = [[0, x]]; for (let k = 0; k < 40 && x > 0; k++) { x = Math.max(0, x * (1 + (seq[k] ?? r)) - need); a.push([k + 1, x]); } return a; };
  return VIZ.line({title:"After you start withdrawing", sub:"Same average years, different order.", h:200, x:{t:"Years into retirement", fmt:"n"}, y:{fmt:"$", tick:"$k"}, series:[{n:"No bad years", pts:path([])},{n:"Bad years first", pts:path([-.3, -.1])},{n:"Bad years 11 and 12", pts:path(Array(10).fill(r).concat([-.3, -.1]))}]}); },
 fees: v => { const n = Math.round(v.yrs * 12); if (!(n > 0) || n > 1200) return ""; const path = (e, l) => { let b = v.amt * (1 - l / 100); const a = [[0, b]]; for (let m = 1; m <= n; m++) { b = b * (1 + (v.ret - e) / 1200) + v.add * (1 - l / 100); if (m % 12 === 0 || m === n) a.push([m / 12, b]); } return a; };
  return VIZ.line({title:"Same deposits, different fees", h:220, x:{t:"Year", fmt:"n1"}, y:{fmt:"$", tick:"$k"}, series:[{n:"Fund 1", pts:path(v.e1, v.l1)},{n:"Fund 2", pts:path(v.e2, v.l2)},{n:"Fund 3", pts:path(v.e3, v.l3)}]}); },
 alloc: v => { const tc = 100 - v.ts - v.tb, T = v.s + v.b + v.c; if (!(T > 0) || tc < 0) return "";
  return VIZ.stack({title:"Your mix vs target", fmt:"%", pct:true, rows:[{label:"Now", parts:[["Stocks", v.s / T * 100],["Bonds", v.b / T * 100],["Cash", v.c / T * 100]]},{label:"Target", parts:[["Stocks", v.ts],["Bonds", v.tb],["Cash", tc]]}]}); },
 nwplan: v => { const a = []; let b = v.nw; a.push([0, b]); for (let m = 1; m <= 120; m++) { b = b * (b > 0 ? 1 + v.ret / 1200 : 1) + v.pm; if (m % 12 === 0) a.push([m / 12, b]); }
  return VIZ.line({title:"Net worth path, today's dollars", h:200, x:{t:"Year", fmt:"n"}, y:{fmt:"$", tick:"$k"}, series:[{n:"Plan", pts:a},{n:"10-year goal", pts:[[0, v.goal],[10, v.goal]]}]}); },
 compound: v => { const r = v.rate / 1200, n = Math.round(v.yrs * 12); if (!(n > 0) || n > 1200) return ""; let b = v.start; const a = [[0, b]], d = [[0, v.start]];
  for (let i = 1; i <= n; i++) { b = b * (1 + r) + v.add; if (i % 12 === 0 || i === n) { a.push([i / 12, b]); d.push([i / 12, v.start + v.add * i]); } }
  return VIZ.line({title:"Balance vs your own deposits", sub:"The gap between the lines is growth.", h:220, x:{t:"Year", fmt:"n1"}, y:{fmt:"$", tick:"$k"}, series:[{n:"Balance", pts:a},{n:"Your deposits", pts:d}]}); }
};
function drawForm(id) {
  const v = fVals(id), r = FT[id].c(v);
  let viz = ""; try { viz = FTVIZ[id] ? FTVIZ[id](v) : ""; } catch (e) {}
  $("#res").innerHTML = `<p class="kicker">${r.label}</p><div class="big ${r.bad?"bad":""}">${r.big}</div><div class="rlist">${r.rows.map(([a,b])=>`<span>${a}</span><b>${b}</b>`).join("")}</div>${viz}${r.note?`<p class="note">${r.note}</p>`:""}`;
}

/* ---------- AI money planner ---------- */
function aiRung(r) { const [, , rep, rules, risk] = r.map(Number); if (risk >= 5) return "Never: you do this"; if (risk >= 4) return "Rung 2 only: draft, you approve"; if (rep >= 4 && rules >= 4) return "Rung 2, then rung 3 alerts"; return "Rung 1 to 2"; }
function vAImoney() {
  const R = rows("aimoney");
  // minutes are Erik's own count; the 1-5 ratings come from Claude (no self-scoring)
  const cg = window.__cs?.get("tool:aimoney")?.rows || {};
  const sc = R.map((r, i) => { const mins = +r[1] || 0, c = cg[r[0]]; if (!c) return {r, i, fit: null, pri: -1}; const [rep, rules, risk] = c.map(Number); const fit = risk >= 5 ? 0 : (rep + rules + (6 - risk)) / 15; return {r: [r[0], mins, rep, rules, risk], i, fit, pri: fit * mins}; }).sort((a, b) => b.pri - a.pri);
  const saved = sc.filter(x => x.fit != null).slice(0, 2).reduce((a, x) => a + x.fit * (+x.r[1]) * .7, 0);
  return `<h1>AI money planner</h1><p class="lede">List recurring money tasks and the minutes a month each takes. Claude rates how repetitive, rule-based and risky each one is, so you don't have to guess. Repetitive, rule-based, low-risk tasks are agent jobs; anything that moves money stays with you (lesson AI1).</p>
  <div class="tool" style="grid-template-columns:minmax(0,2fr) minmax(0,1fr)"><div>${tblHTML("aimoney", ["Fit · start at", (r, i) => { const x = sc.find(s => s.i === i); return x.fit == null ? `<span class="note">After Claude scores it</span>` : `<b>${pct(x.fit)}</b> · ${aiRung(x.r)}${sc.indexOf(x)<2?' <span class="pill coral">top</span>':""}`; }])}${window.__cs ? window.__cs.btn("tool:aimoney", "Submit tasks for Claude to score") : ""}</div>
  <div class="result"><p class="kicker">Minutes a month your top 2 could free</p><div class="big">${num(saved,0)}</div><p class="note">Assumes an agent handles about 70% of a well-suited task, with you checking its totals against statements. Never give an AI your bank password; use official read-only data sharing or a CSV with account numbers removed.</p></div></div>`;
}

/* ---------- account map (text generator) ---------- */
const GEN = {
 accounts: {title:"Account map", lede:"Design your money plumbing: each account's job and every automatic transfer (lesson 1.5). Copy it into your notes or a capstone.",
  f:[["biz","Business accounts and jobs","Business checking: all client payments in, all business costs out\nBusiness tax savings: 25% of deposits for estimated taxes"],["per","Personal accounts and jobs","Personal checking: owner pay in, bills out\nHigh-yield savings (different bank): emergency fund + sinking-fund buckets\nOne credit card: everyday spending, autopay full balance"],["auto","Automatic transfers (date, amount, from → to)","1st and 15th: 25% of new deposits, business checking → tax savings\n1st and 15th: $1,000 owner pay, business checking → personal checking\n2nd and 16th: $125 → emergency fund, $107 → sinking funds, $100 extra → Card A\n3rd: rent, phone, insurance autopay"],["rev","Weekly review (when, how long)","Sunday, 15 minutes: check balances, categorize, compare to budget"]],
  g:v => `MY ACCOUNT MAP · ${today()}

BUSINESS
${v.biz}

PERSONAL
${v.per}

AUTOMATIC TRANSFERS
${v.auto}

REVIEW
${v.rev}

RULES
- Business costs only from business accounts; personal costs only from personal.
- Tax savings is never spent on anything but tax.
- Every account FDIC or NCUA insured; no AI tool holds a password.`},
 dispute: {title:"Dispute letter", lede:"A written dispute for a credit report error, in the format the CFPB recommends (lesson 2.3). Fill it in, print or paste it, and send it to the bureau and to the company that reported the item. Don't type full account numbers here; add them on paper.",
  f:[["to","Send to (bureau or company, with dispute address)","Experian, P.O. Box 4500, Allen, TX 75013"],["me","Your name and mailing address","Your name\nStreet\nTown, ME 04___"],["item","Item in error (creditor and last 4 digits only)","Card B, account ending 1234, reported by Example Bank"],["wrong","What's wrong","Shows a 30-day late payment for March 2026"],["why","Why it's wrong","My bank statement shows the payment posted on the due date, March 28, 2026"],["fix","What you want done","Remove the late payment mark for March 2026"],["att","Copies enclosed","Credit report page with the item circled; bank statement line (account number blacked out except last 4)"]],
  g:v => `${today()}

${v.to}

Re: Dispute of inaccurate information

${v.me}

I am writing to dispute the following information in my file. The item is:
${v.item}

What is wrong: ${v.wrong}

Why it is wrong: ${v.why}

I request that you ${String(v.fix).charAt(0).toLowerCase() + String(v.fix).slice(1)}.

Enclosed are copies of:
${String(v.att).split(/;\s*|\n/).filter(Boolean).map(x => "- " + x).join("\n")}

Please investigate this matter and correct the disputed item as soon as possible, and send me the results in writing.

Sincerely,
(signature)

[Keep a copy. Send by certified mail if mailing. Send a matching letter to the company that reported the item.]`},
 review: {title:"Monthly review checklist", lede:"Your one-hour monthly money review, in order (lesson 2.6). Fill in your own day, accounts, and dates; copy it into your notes each month.",
  f:[["day","Review day","3rd of each month, after the business close"],["tr","Transfers to confirm","Owner pay (1st and 15th)\nTax set-aside (10th and 25th)\nEmergency fund and sinking funds\nExtra debt payment"],["ahead","Next 60 days (dates)","Jan 15: Q4 estimated tax, federal and Maine\nJan 15: CoverME.gov enrollment closes\nMid-Jan: get new IRS Identity Protection PIN"],["rule","Look-at rule for budget lines","Any line over plan by 10% and $50"]],
  g:v => `MONTHLY MONEY REVIEW · ${v.day}

1. TRANSFERS HAPPENED? (tick each)
${String(v.tr).split("\n").filter(Boolean).map(x => "[ ] " + x).join("\n")}

2. TIE-OUT
[ ] Every account downloaded and categorized
[ ] Category total matches the statements (off by $____)

3. BUDGET VS ACTUAL
Rule: ${v.rule}
Lines to look at: ____________________

4. NET WORTH SNAPSHOT
[ ] Saved in the Net worth tracker. This month $______ (change $______)

5. NEXT 60 DAYS
${String(v.ahead).split("\n").filter(Boolean).map(x => "[ ] " + x).join("\n")}

6. ONE DECISION FOR NEXT MONTH
______________________________________

LOG LINE: date | net worth | emergency fund % | debt total | decision`},
 protect: {title:"Identity protection plan", lede:"A one-hour lock-down plan (lesson 2.7). Record dates and yes or no only; never type PINs or passwords here.",
  f:[["fr","Credit freezes (bureau and date placed)","Equifax: ____\nExperian: ____\nTransUnion: ____"],["pin","Where freeze PINs and logins are stored","Password manager, folder 'Credit freezes'"],["ip","IRS Identity Protection PIN","Online tool reopens mid-January 2027: set reminder for Jan 20"],["al","Alerts turned on","Business checking: any charge over $1\nPersonal checking: any charge over $1\nCard A: every transaction"],["mfa","Two-factor login on","Email (first)\nBank and cards\nIRS online account\nMaine Tax Portal"],["rule","My rule for payment changes","Any new or changed bank details get a call to a number I already had, before any payment"]],
  g:v => `IDENTITY PROTECTION PLAN · ${today()}

CREDIT FREEZES (free; no effect on your score)
${v.fr}
Stored in: ${v.pin}

TAX IDENTITY
${v.ip}

ALERTS
${v.al}

TWO-FACTOR LOGIN
${v.mfa}

PAYMENT CHANGE RULE
${v.rule}

IF SOMETHING HAPPENS
1. Call the bank or card fraud line from the number on the card
2. IdentityTheft.gov for a recovery plan and report
3. Keep freezes on and add a fraud alert
4. Tax identity theft: follow the IRS identity theft steps`},
 advcheck: {title:"Adviser check worksheet", lede:"Record what you found when you checked a person, firm, or product (lesson 3.5). Free lookups: FINRA BrokerCheck, adviserinfo.sec.gov, and the firm's Form CRS at investor.gov/crs.",
  f:[["who","Person or firm, and product","Jane Example, Example Wealth LLC: managed account"],["reg","Registered? Where you checked (paste link)","Yes: SEC adviser search, adviserinfo.sec.gov/..."],["disc","Disclosures found","None / 1 customer complaint in 2019, settled"],["paid","How they're paid (from Form CRS)","1% of assets a year, plus fund expense ratios"],["cost","Total yearly cost in dollars on your amount","$25,000 × (1% + 0.6%) = $400 a year"],["conf","Conflicts quoted from Form CRS","\"We earn more when you keep more assets with us\""],["alt","Do-it-yourself comparison","Total market index fund at 0.04% = $10 a year"],["flags","Red flags","None found / guaranteed return, urgency, unregistered"],["dec","Decision and why","Not now: $390 a year more than doing it myself for a simple plan"]],
  g:v => `ADVISER / PRODUCT CHECK · ${today()}

WHO: ${v.who}
REGISTERED: ${v.reg}
DISCLOSURES: ${v.disc}

HOW THEY'RE PAID: ${v.paid}
TOTAL YEARLY COST: ${v.cost}
CONFLICTS (from Form CRS): ${v.conf}
DO-IT-YOURSELF COMPARISON: ${v.alt}

RED FLAGS: ${v.flags}

DECISION: ${v.dec}

Checklist: [ ] BrokerCheck  [ ] SEC adviser search  [ ] Form CRS read  [ ] Cost asked in writing
Report suspected fraud: sec.gov/tcr and the Maine Office of Securities.`},
 aimonitor: {title:"AI monitoring setup", lede:"Write one AI monitoring job at the Alert rung: it watches and warns, you decide and act (lesson AI3). Totals only; never account numbers or logins.",
  f:[["job","Job","Monthly drift alert for my Roth IRA"],["freq","How often","3rd of each month, during my monthly review"],["paste","What I paste (totals only)","Stocks $____, bonds $____, cash $____"],["ret","What it must return","Each % with the math; flag anything past my 5-point band; trades using new money first"],["not","What it may not do","Trade, log in, suggest new products, change my targets"],["chk","How I verify","Allocation and rebalance tool; one number by hand"]],
  g:v => `AI MONITORING JOB · ${today()}
Rung: ALERT (watch and warn only)

JOB: ${v.job}
WHEN: ${v.freq}

PROMPT TO SAVE:
"${v.job}. Here are this period's totals: ${v.paste}.
Return: ${v.ret}.
Do not: ${v.not}.
Show the math for every number, say what year any limit or rule is for, and link a primary source (IRS, SEC, FINRA, or the fund's prospectus) for any fact. End with: Check with your rule."

VERIFY EVERY RUN: ${v.chk}

RUN LOG: date | result | matched my check? | my decision`},
 estate: {title:"Estate checklist", lede:"Your five estate documents and every beneficiary in one list (lesson 4.4). Names and dates only: never account numbers or passwords. Finish with a Maine attorney.",
  f:[["will","Will (date signed, two witnesses, where kept)","Not yet: attorney appointment Jan 20"],["ben","Beneficiaries, account by account (primary / backup)","Roth IRA: spouse / child's trust\nSEP-IRA: spouse / child's trust\nHSA: spouse / sibling\nTerm life: spouse / child's trust"],["poa","Financial power of attorney (agent / backup)","Spouse / sibling"],["hc","Health care directive (agent, copies given to)","Spouse; copies to spouse and doctor"],["guard","Guardian for children, if any","Sibling and partner"],["biz","Business continuity note","Client list in the shared drive; pause-service email drafted; spouse can access business checking; operating agreement says the LLC is wound down and clients referred"],["guar","Personal guarantees and debts to settle","None / SBA microloan $7,500"],["dig","Digital access (password manager emergency access with)","Spouse"],["next","Next step and date","Update SEP form this week; attorney Jan 20"]],
  g:v => `ESTATE CHECKLIST · ${today()}

1. WILL
${v.will}

2. BENEFICIARIES (these override the will)
${v.ben}

3. FINANCIAL POWER OF ATTORNEY
${v.poa}

4. HEALTH CARE DIRECTIVE
${v.hc}

5. GUARDIAN FOR CHILDREN
${v.guard}

BUSINESS CONTINUITY
${v.biz}

GUARANTEES AND DEBTS
${v.guar}

DIGITAL ACCESS
${v.dig}

NEXT STEP
${v.next}

Review after: marriage, divorce, a birth, a move, a new account, or every 3 years.`},
 team: {title:"Team builder", lede:"Your professional team: who, verified where, what it costs, and what you'll bring them (lesson 4.7).",
  f:[["tax","Tax pro (name, CPA or EA, verified at)","Example CPA, Maine Board of Accountancy search: active"],["taxfee","Tax pro fee quote and what it covers","$1,800 flat: personal return + S corp review, engagement letter signed"],["two","Second pro (attorney, planner, or SBDC; verified at)","Example Law, flat-fee wills; Board of Overseers of the Bar: active"],["twofee","Second pro fee","$1,200 for will, POAs, health directive (couple)"],["qs","Questions asked and answers","How are you paid? Flat fee.\nHow many one-owner S corps? About 40.\nWho does the work? Partner reviews, staff prepares."],["bring","What I'll bring","Entity memo (4.1), Tax set-aside planner results, account location plan (4.2)"],["date","Review booked for","Feb 10, 2027"]],
  g:v => `MY PROFESSIONAL TEAM · ${today()}

TAX PRO
${v.tax}
Fee: ${v.taxfee}

SECOND PRO
${v.two}
Fee: ${v.twofee}

QUESTIONS AND ANSWERS
${v.qs}

WHAT I'M BRINGING
${v.bring}

REVIEW DATE: ${v.date}

Verify: Maine Board of Accountancy · IRS directory of preparers · SEC adviser search · CFP Board · BrokerCheck`},
 aigov: {title:"AI governance policy", lede:"Rules for a multi-agent money workflow: who does what, what nobody can do, where you approve, what gets logged, and whether it pays (lesson AI4).",
  f:[["flow","Workflow","Month-end money review"],["agents","Agents and their jobs","Agent 1: gather exported totals\nAgent 2: tie out and flag\nAgent 3: draft transfers and summary"],["read","What they can read","Exported CSV totals and saved bills in one folder"],["never","What none can do","Log in to any bank, card, brokerage, IRS or Maine account; move money; file anything; message a lender or agency"],["appr","My approval points","Every transfer, payment, filing, and outside message"],["log","Log fields","Date, agent, input file, output, check result, my decision"],["fail","Fail-closed rule","If totals don't tie out within $1, stop and tell me"],["hrs","Hours saved per month",".9"],["val","My hourly value ($)","60"],["cost","Tool cost per month ($)","20"],["setup","Setup hours (once)","6"]],
  g:v => { const h = +v.hrs || 0, val = +v.val || 0, c = +v.cost || 0, su = (+v.setup || 0) * val / 12, b = h * val, r1 = c + su ? (b - c - su) / (c + su) : 0, r2 = c ? (b - c) / c : 0;
   return `AI GOVERNANCE POLICY · ${today()}
Workflow: ${v.flow}

AGENTS
${v.agents}

READ ACCESS (only)
${v.read}

NEVER
${v.never}

HUMAN APPROVAL REQUIRED FOR
${v.appr}

LOG (keep 1 year)
${v.log}

FAIL CLOSED
${v.fail}

ROI
Benefit: ${h} hours × $${val} = $${b.toFixed(0)} a month
Year 1 ROI (setup spread over 12 months): ${(r1 * 100).toFixed(0)}%
Year 2 ROI: ${(r2 * 100).toFixed(0)}%
Quarterly review: cut any agent that doesn't earn its place.`; }}
};
function vGen(id) {
  const T = GEN[id], st = S.tools[id] || {};
  return `<h1>${T.title}</h1><p class="lede">${T.lede}</p><div class="tool"><div class="fields">
  ${T.f.map(([k,l,d]) => `<label>${l}<textarea data-gen="${id}" data-k="${k}" style="min-height:100px">${esc(st[k]??d)}</textarea></label>`).join("")}
  <div class="row"><button id="greset" data-tool="${id}">Reset to example</button></div></div>
  <div><pre class="out" id="gout"></pre><div class="row"><button class="pri" id="gcopy">Copy</button><span class="saved" id="gmsg"></span></div></div></div>`;
}
function drawGen(id) { const T = GEN[id], st = S.tools[id] || {}, v = {}; for (const [k,,d] of T.f) v[k] = st[k] ?? d; $("#gout").textContent = T.g(v); }

/* ---------- router ---------- */
let cur = "";
const VIEWS = {networth: vNetworth, audit: vAudit, budget: vBudget, efund: vEfund, debt: vDebt, aimoney: vAImoney};
/* ---------- floating tool window ---------- */
const toolView = k => FT[k] ? vFormTool(k) : GEN[k] ? vGen(k) : VIEWS[k] ? VIEWS[k]() : "";
const twName = k => (TOOLS.find(t => t[0] === k) || [, k])[1];
const tw = {k: null,
  open(k, quiet) { if (!TOOLS.some(t => t[0] === k)) return; this.k = k; try { localStorage.setItem(document.title + ":tool", k); } catch (e) {} $("#toolwin").classList.add("open"); window.Panels?.front($("#toolwin")); if (!quiet) this.render(); },
  close() { this.k = null; try { localStorage.removeItem(document.title + ":tool"); } catch (e) {} $("#toolwin").classList.remove("open"); $("#toolBody").innerHTML = ""; this.mark(); },
  mark() { document.querySelectorAll("#rail a.float-on").forEach(a => a.classList.remove("float-on")); if (this.k) document.querySelector(`#rail a[href="#t-${this.k}"]`)?.classList.add("float-on"); },
  render() { const k = this.k; if (!k) return; const b = $("#toolBody"), y = b.scrollTop; $("#toolTitle").textContent = twName(k); b.innerHTML = toolView(k);
    if (FT[k]) drawForm(k); if (GEN[k]) drawGen(k); b.scrollTop = y; this.mark(); }
};
try { const k = localStorage.getItem(document.title + ":tool"); if (k) tw.open(k, true); } catch (e) {}
document.addEventListener("click", e => { const l = e.target.closest('a[href^="#t-"]'); if (!l) return; e.preventDefault(); tw.open(l.getAttribute("href").slice(3)); $("#rail").classList.remove("open"); }, true);
$("#toolX").onclick = () => tw.close();

function route() {
  let h = (location.hash || "#home").slice(1);
  if (h.startsWith("t-")) { tw.open(h.slice(2), true); h = cur || "home"; history.replaceState(null, "", "#" + h); }
  let html = "", act = h;
  if (h === "diagnostic") html = vDiag();
  else if (h === "outline") html = vOutline();
  else if (h === "capstones") html = vCaps();
  else if (h.startsWith("l-") && fromSlug(h)) { act = fromSlug(h); html = vLesson(act); }
  else { act = "home"; html = vHome(); }
  const scrollKeep = cur === h ? window.scrollY : 0;
  $("#main").innerHTML = html; cur = h;
  rail(act); $("#rail").classList.remove("open");
  tw.render();
  window.scrollTo(0, scrollKeep);
}
window.addEventListener("hashchange", route);

/* ---------- events ---------- */
const rerender = () => { const y = window.scrollY, a = document.activeElement, ds = a && a.dataset ? Object.entries(a.dataset) : []; route(); window.scrollTo(0, y);
  if (ds.length) { const sel = ds.map(([k, v]) => `[data-${k.replace(/[A-Z]/g, c => "-" + c.toLowerCase())}="${v}"]`).join(""); const el = document.querySelector(sel); if (el) { el.focus(); try { const l = el.value.length; el.setSelectionRange?.(l, l); } catch (e) {} } } };
document.addEventListener("input", e => {
  const t = e.target, d = t.dataset;
  if (d.tool && d.k) { (S.tools[d.tool] ||= {})[d.k] = t.value; save(); drawForm(d.tool); }
  else if (d.gen) { (S.tools[d.gen] ||= {})[d.k] = t.value; save(); drawGen(d.gen); }
  else if (d.note) { S.notes[d.note] = t.value; save(); }
  else if (d.milenote) { (S.miles[d.milenote] ||= {}).note = t.value; save(); }
});
document.addEventListener("change", e => {
  const t = e.target, d = t.dataset;
  if (d.tb) { const [id, i, c] = d.tb.split("|"), R = rows(id), ty = TBL[id].cols[c][1]; R[i][c] = ty === "n" ? (+t.value || 0) : t.value; setRows(id, R); rerender(); }
  else if (d.fld) { const [tool, k] = d.fld.split("|"); (S.tools[tool] ||= {})[k] = t.value; save(); rerender(); }
  else if (d.hab !== undefined) { S.diag.hab[d.hab] = t.checked; save(); }
  else if (d.rub) { const [L, c] = d.rub.split("|"); (S.rubric[L] ||= {})[c] = t.value; save(); rerender(); }
  else if (d.mile) { const m = S.miles[d.mile] ||= {}; m.done = t.checked; m.date = t.checked ? today() : ""; save(); rerender(); }
});
document.addEventListener("click", e => {
  const sbm = e.target.closest("[data-submit]");
  if (sbm) { const id = sbm.dataset.submit, txt = (S.notes[id] || "").trim(), m = document.getElementById("subMsg");
    if (txt.length < 15) { if (m) m.textContent = "Write your answer first, then submit."; return; }
    S.sub = S.sub || {}; S.sub[id] = {at: new Date().toISOString(), len: txt.length}; save();
    sbm.textContent = "Resubmit for grading"; if (m) m.textContent = "Submitted. Claude grades it within about 2 hours; see Get feedback in your Learning Desk."; return; }
  const b = e.target.closest("button"); if (!b) return;
  const q = b.closest(".q");
  if (b.dataset.dq) { const [i, k] = b.dataset.dq.split("|"); S.diag.ans[i] = +k; save(); rerender(); return; }
  if (q && b.classList.contains("opt")) {
    if (q.dataset.answered) return; q.dataset.answered = "1";
    const a = +q.dataset.a, k = +b.dataset.k; q.dataset.right = k === a ? "1" : "0";
    q.querySelectorAll(".opt").forEach((o, i) => { if (i === a) o.classList.add("right"); else if (i === k) o.classList.add("wrong"); });
    q.querySelector(".why").hidden = false;
    const [key] = q.dataset.q.split("|");
    if (key.startsWith("quiz-")) {
      const id = key.slice(5), all = [...document.querySelectorAll(`#quiz .q`)];
      if (all.every(x => x.dataset.answered)) {
        const sc = all.filter(x => x.dataset.right === "1").length, tot = all.length, pass = sc / tot >= .75;
        S.quiz[id] = {score: sc, total: tot, first: S.quiz[id]?.first ?? Math.round(sc / tot * 100)}; if (pass) S.done[id] = true; save(); rail(id);
        $("#qscore").innerHTML = `${sc} of ${tot} · ${pass ? "Passed. This stop is complete." : "Below 75%. Review the lesson and"} <button id="retake">${pass?"Retake":"retake it"}</button>`;
      }
    }
    return;
  }
  if (b.id === "retake") { route(); return; }
  if (b.id === "dscore") { S.diag.done = true; S.diag.date = today(); save(); route(); window.scrollTo(0, 0); return; }
  if (b.id === "dredo") { if (diagDone()) (S.diagHist ||= []).push({d: S.diag.date || new Date().toLocaleDateString("en-US", {month: "short", day: "numeric", year: "numeric"}), right: C.diagnostic.filter((q, i) => +S.diag.ans[i] === q.a).length, total: C.diagnostic.length, ans: S.diag.ans, hab: S.diag.hab}); S.diag = {ans:{}, hab:{}}; save(); route(); return; }
  if (b.id === "reset" || b.id === "greset") { delete S.tools[b.dataset.tool]; save(); route(); return; }
  if (b.dataset.tadd) { const id = b.dataset.tadd, R = rows(id); R.push(TBL[id].cols.map(([, ty]) => ty === "t" ? "New item" : ty === "n" ? 0 : ty.slice(2).split("|")[0])); setRows(id, R); rerender(); return; }
  if (b.dataset.tdel) { const [id, i] = b.dataset.tdel.split("|"), R = rows(id); R.splice(+i, 1); setRows(id, R); rerender(); return; }
  if (b.dataset.treset) { delete S.tools["tb_" + b.dataset.treset]; save(); rerender(); return; }
  if (b.id === "nwsnap") { const R = rows("networth"), nw = R.reduce((s, r) => s + (r[1] === "Asset" ? 1 : -1) * (+r[2] || 0), 0); (S.tools.nwhist ||= []).push({date: today(), nw}); save(); rerender(); return; }
  if (b.id === "nwclear") { S.tools.nwhist = []; save(); rerender(); return; }
  if (b.id === "gcopy") { navigator.clipboard?.writeText($("#gout").textContent).then(() => $("#gmsg").textContent = "Copied", () => $("#gmsg").textContent = "Select the text and copy it"); }
});
$("#menuBtn").onclick = () => $("#rail").classList.toggle("open");

/* ---------- calculator ---------- */
function calc(expr) {
  const s = expr.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/,/g, "").replace(/\$/g, "");
  const tk = s.match(/\d*\.?\d+(?:e[+-]?\d+)?|[-+*/^%()]/gi); if (!tk || tk.join("") !== s.replace(/\s+/g, "")) throw 0;
  let p = 0;
  const peek = () => tk[p], eat = () => tk[p++];
  const prim = () => { let t = eat(); if (t === "-") return -prim(); if (t === "+") return prim(); let v;
    if (t === "(") { v = add(); if (eat() !== ")") throw 0; } else { v = parseFloat(t); if (isNaN(v)) throw 0; }
    while (peek() === "%") { eat(); v /= 100; } return v; };
  const pow = () => { const b = prim(); if (peek() === "^") { eat(); return b ** pow(); } return b; };
  const mul = () => { let v = pow(); while (peek() === "*" || peek() === "/") { const o = eat(), r = pow(); v = o === "*" ? v * r : v / r; } return v; };
  const add = () => { let v = mul(); while (peek() === "+" || peek() === "-") { const o = eat(), r = mul(); v = o === "+" ? v + r : v - r; } return v; };
  const v = add(); if (p !== tk.length || !Number.isFinite(v)) throw 0; return v;
}
let mem = 0;
const keys = [["7","8","9","÷","C"],["4","5","6","×","⌫"],["1","2","3","−","("],["0",".","%","+",")"],["M+","MR","MC","^","="]];
$("#keys").innerHTML = keys.flat().map(k => `<button class="${"÷×−+^%".includes(k)?"op":k==="="?"eq":""}" data-ck="${k}" aria-label="${k}">${k}</button>`).join("");
const ce = $("#calcExpr"), cd = $("#calcDisp");
const live = () => { try { cd.textContent = ce.value ? calc(ce.value).toLocaleString("en-US", {maximumFractionDigits: 10}) : "0"; } catch (e) { cd.textContent = ce.value ? "…" : "0"; } };
const histDraw = () => { $("#calcHist").innerHTML = S.hist.slice(-6).reverse().map(h => `<div>${esc(h)}</div>`).join(""); };
const equals = () => { try { const v = calc(ce.value); S.hist.push(ce.value + " = " + v.toLocaleString("en-US", {maximumFractionDigits: 10})); S.hist = S.hist.slice(-30); save(); ce.value = String(+v.toPrecision(12)); live(); histDraw(); } catch (e) { cd.textContent = "Check the expression"; } };
$("#keys").addEventListener("click", e => { const k = e.target.dataset.ck; if (!k) return;
  if (k === "C") ce.value = ""; else if (k === "⌫") ce.value = ce.value.slice(0, -1); else if (k === "=") return equals();
  else if (k === "M+") { try { mem += calc(ce.value || "0"); } catch (x) {} } else if (k === "MR") ce.value += String(mem); else if (k === "MC") mem = 0;
  else ce.value += k; live(); });
ce.addEventListener("input", live);
ce.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); equals(); } if (e.key === "Escape") $("#calc").classList.remove("open"); });
$("#calcBtn").onclick = () => { $("#calc").classList.toggle("open"); histDraw(); ce.focus(); };
$("#calcX").onclick = () => $("#calc").classList.remove("open");

/* ---------- tutor ---------- */
let sample, chat = [];
(async () => { try { sample = await window.__use("sample"); } catch (e) {} if (!sample) $("#tutorBtn").title = "The tutor isn't available in this view"; })();
$("#tutorBtn").onclick = () => { $("#tutor").classList.toggle("open"); $("#tutorIn").focus(); };
$("#tutorX").onclick = () => $("#tutor").classList.remove("open");
const addMsg = (cls, text) => { const d = document.createElement("div"); d.className = "msg " + cls; d.textContent = text; $("#tutorLog").appendChild(d); $("#tutorLog").scrollTop = 1e9; return d; };
$("#tutorForm").addEventListener("submit", async e => {
  e.preventDefault(); const q = $("#tutorIn").value.trim(); if (!q) return; $("#tutorIn").value = "";
  addMsg("me", q);
  if (!sample) { addMsg("ai", "The tutor isn't available in this view. Ask in the course thread instead."); return; }
  const h = (location.hash || "").slice(1), lid = fromSlug(h), ctx = lid ? `The learner is on lesson ${lid}: ${info(lid).title}.` : tw.k ? `The learner has the ${twName(tw.k)} tool open.` : "";
  const sys = `You are a patient personal and small-business finance tutor inside a self-study money management course. The learner, Erik, lives in Maine, USA, and is building an AI-assisted marketing service for local small businesses. Never ask for account numbers, logins or statements; work from totals he gives. Do not recommend specific securities. ${ctx} Answer in plain language, under 180 words, with a worked number example when useful. For US tax or legal specifics, give the general rule using 2026 federal and Maine figures and say to confirm with the IRS, Maine Revenue Services, or a CPA. Ask one guiding question when he's working an exercise instead of giving the full answer.`;
  chat.push({role: "user", content: q});
  const msgs = chat.slice(-10).map((m, i, a) => i === 0 && m.role === "user" ? {role: "user", content: sys + "\n\nQuestion: " + m.content} : m);
  if (msgs[0].role !== "user") msgs.shift();
  const el = addMsg("ai", "Thinking…");
  try { const r = await sample(msgs, {onText: ({text}) => { el.textContent = text; $("#tutorLog").scrollTop = 1e9; }, cache: false}); el.textContent = r.text; chat.push({role: "assistant", content: r.text}); }
  catch (err) { el.textContent = err?.code === "rate_limited" ? "Too many questions at once. Wait a minute and try again." : "The tutor couldn't answer just now."; chat.pop(); }
});

/* ---------- desktop app ---------- */
(async () => {
  let dk = null; try { dk = await window.__use("desktop"); } catch (e) {}
  if (!dk) return;
  if (dk.app?.dock) {
    const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d");
    x.fillStyle = "#143c66"; x.beginPath(); x.roundRect(0, 0, 256, 256, 56); x.fill();
    x.strokeStyle = "#dde9f7"; x.lineWidth = 16; x.lineCap = "round"; x.beginPath(); x.moveTo(48, 176); x.lineTo(112, 112); x.lineTo(152, 144); x.lineTo(208, 80); x.stroke();
    for (const [px, py, col] of [[48,176,"#dde9f7"],[112,112,"#dde9f7"],[152,144,"#dde9f7"],[208,80,"#ff6f59"]]) { x.fillStyle = col; x.beginPath(); x.arc(px, py, 20, 0, 7); x.fill(); x.fillStyle = "#143c66"; x.beginPath(); x.arc(px, py, 8, 0, 7); x.fill(); }
    dk.app.dock.setIcon(c.toDataURL("image/png")).catch(() => {});
    return;
  }
  const b = $("#installBtn");
  const offer = st => {
    if (st === "available") { b.hidden = false; b.textContent = "Install as app"; b.onclick = () => dk.install.request().then(r => { if (r === "installed") b.hidden = true; }, () => {}); }
    else if (st === "installed" && dk.install.open) { b.hidden = false; b.textContent = "Open app"; b.onclick = () => dk.install.open().catch(() => {}); }
    else b.hidden = true;
  };
  try { offer(await dk.install?.state()); } catch (e) {}
})();

window.__app = {get S() { return S; }, save}; // for practice.js (practice items, time log)
route();
}
