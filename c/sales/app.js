{
const C = window.COURSE;
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money = (n, d = 0) => !Number.isFinite(n) ? "–" : (n < 0 ? "−$" : "$") + Math.abs(n).toLocaleString("en-US", {minimumFractionDigits: d, maximumFractionDigits: d});
const num = (n, d = 1) => Number.isFinite(n) ? n.toLocaleString("en-US", {maximumFractionDigits: d}) : "–";
const pct = (n, d = 0) => Number.isFinite(n) ? (n * 100).toFixed(d) + "%" : "–";

/* ---------- state ---------- */
let S = {done:{}, quiz:{}, notes:{}, tools:{}, miles:{}, rubric:{}, hist:[], diag:{}, calls:[]};
try { const l = JSON.parse(localStorage.getItem("smc-state") || "null"); if (l) S = Object.assign(S, l); } catch (e) {}
let db = null, saveT = null, saveNote = "Saved on this device";
// send any save still waiting when the page is left or hidden, so nothing typed in the last moment is lost
const flushSave = () => { if (!saveT || !db) return; clearTimeout(saveT); saveT = null; try { db.doc("progress/main").set(JSON.parse(JSON.stringify(S))); } catch (e) {} };
addEventListener("pagehide", flushSave); document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flushSave(); });
const save = () => {
  try { localStorage.setItem("smc-state", JSON.stringify(S)); } catch (e) {}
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
    if (snap.exists) { S = Object.assign(S, snap.data()); saveNote = "Saved to your account"; route(); }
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

/* diagnostic results */
const diagDone = () => C.diagnostic.every((_, i) => S.diag[i] !== undefined);
const diagRes = () => {
  const by = {};
  C.diagnostic.forEach((d, i) => { const a = by[d.area] ||= {area: d.area, right: 0, n: 0, lessons: new Set()}; a.n++; if (S.diag[i] === d.a) a.right++; else a.lessons.add(d.l); });
  const right = C.diagnostic.filter((d, i) => S.diag[i] === d.a).length;
  const l1 = C.diagnostic.map((d, i) => ({d, i})).filter(x => x.d.l.startsWith("1"));
  const l1r = l1.filter(x => S.diag[x.i] === x.d.a).length / l1.length;
  return {by: Object.values(by), right, total: C.diagnostic.length, l1r};
};
const skimSet = () => { // lessons where every diagnostic question was right
  if (!diagDone()) return new Set();
  const s = new Set(C.diagnostic.map(d => d.l));
  C.diagnostic.forEach((d, i) => { if (S.diag[i] !== d.a) s.delete(d.l); });
  return s;
};

const TOOLS = [
 ["funnel","Funnel calculator"],["channels","CAC and LTV by channel"],["abtest","A/B test checker"],["tracker","Campaign tracker"],
 ["utm","UTM link builder"],["jtbd","Switch interview script"],["positioning","Positioning canvas"],["offer","Offer builder"],
 ["copy","Copy drafter"],["swipe","Swipe file"],["callscript","Discovery call script"],["objections","Objection bank"],["scorecard","Call scorecard"],
 ["outreach","Outreach sequence builder"],["gbp","Google profile and reviews audit"],["keywords","Keyword map"],["emailseq","Email welcome sequence planner"],
 ["pipeline","Pipeline tracker"],["proposal","Proposal builder"],["negotiation","Negotiation planner"],
 ["adsbudget","Google Ads budget planner"],["mktplan","Marketing plan and budget"]];
const toolName = k => (TOOLS.find(t => t[0] === k) || [, k])[1];

function rail(active) {
  const nx = nextId();
  let h = `<h4>Start</h4>
  <a href="#home" class="${active==="home"?"on":""}"><span class="dot done"></span>Home and route map</a>
  <a href="#diagnostic" class="${active==="diagnostic"?"on":""}"><span class="dot ${diagDone()?"done":"next"}"></span>Diagnostic${diagDone()?"":'<span class="tag">start here</span>'}</a>
  <a href="#outline" class="${active==="outline"?"on":""}"><span class="dot done"></span>Course outline</a>
  <a href="#capstones" class="${active==="capstones"?"on":""}"><span class="dot"></span>Capstones and proof</a>`;
  for (const L of C.levels) {
    h += `<h4>Level ${L.n}: ${L.title}</h4>`;
    for (const id of L.lessons) {
      const st = S.done[id] ? "done" : id === nx ? "next" : isFull(id) ? "" : "lock";
      h += `<a href="#${slug(id)}" class="${active===id?"on":""}"><span class="dot ${st}"></span>${esc(label(id))}${isFull(id)?"":'<span class="tag">outline</span>'}</a>`;
    }
  }
  h += `<h4>Tools</h4>` + TOOLS.map(([k, n]) => `<a href="#t-${k}" class="${active==="t-"+k?"on":""}">${n}</a>`).join("");
  h += `<h4>Companion</h4><a href="${C.boc}" target="_blank" rel="noopener">Business Owner Course ↗</a>`;
  $("#rail").innerHTML = h;
  const done = order.filter(o => S.done[o.id]).length;
  $("#topBar").style.width = (done / order.length * 100) + "%";
  $("#topPct").textContent = Math.round(done / order.length * 100) + "% complete";
}

/* ---------- views ---------- */
function vHome() {
  const nx = nextId(), ni = nx && info(nx);
  const nL = order.find(o => o.id === nx)?.L;
  const done = order.filter(o => S.done[o.id]).length;
  const qs = Object.values(S.quiz); const avg = qs.length ? qs.reduce((a, q) => a + q.score / q.total, 0) / qs.length : NaN;
  const miles = C.levels.filter(L => S.miles[L.id]?.done).length;
  const cTots = S.calls.map(c => window.__cs?.get("call:" + c.id)?.tot).filter(x => x != null), best = cTots.length ? Math.max(...cTots) : NaN;
  const lines = C.levels.map(L => {
    const n = L.lessons.length, d = L.lessons.filter(id => S.done[id]).length;
    const stns = L.lessons.map(id => `<a class="stn ${S.done[id]?"done":id===nx?"next":""}" href="#${slug(id)}" title="${esc(label(id))}" aria-label="${esc(info(id).title)}"></a>`).join("");
    return `<div class="lineRow"><div class="ln">Level ${L.n}: ${L.title}<small>${d} of ${n} stops</small></div>
     <div class="track"><span class="fill" style="width:calc(${n>1?Math.max(0,L.lessons.reduce((m,id,i)=>S.done[id]?i:m,-1))/(n-1):0}*(100% - 16px))"></span>${stns}</div></div>`;
  }).join("");
  const dg = diagDone() ? diagRes() : null;
  return `<h1>Learn to market and sell, then sell it as a service</h1>
  <p class="lede">Four levels take you from writing a message that lands to running campaigns and sales calls for paying Maine clients. Everything you build here is for your own AI-assisted marketing service.</p>
  ${!dg ? `<div class="card lime next-card"><div><p class="kicker">Start here · about 10 minutes</p><h3>Take the diagnostic</h3><p class="note" style="margin:4px 0 0">15 questions. It marks lessons you can skim and shows your gaps.</p></div><a href="#diagnostic"><button class="pri">Start diagnostic</button></a></div>`
   : nx ? `<div class="card lime next-card"><div><p class="kicker">Next stop · Level ${nL.n} · about ${C.lessons[nx]?.mins||45} min</p><h3>${esc(label(nx))}</h3></div><a href="#${slug(nx)}"><button class="pri">Start lesson</button></a></div>` : `<div class="card lime"><h3>Every lesson is complete.</h3></div>`}
  <div class="map"><h2>Your route</h2><p>Four lines, ${order.length} stops. Click a station to open it.</p>${lines}
   <div class="legend"><span><i style="background:var(--lime-on)"></i>Done</span><span><i style="background:#ff2e7e"></i>Next</span><span><i style="border:3px solid rgba(255,255,255,.4)"></i>Ahead</span></div></div>
  <div class="grid2">
   <div class="card"><p class="kicker">Diagnostic</p><div class="big">${dg ? dg.right + `<span style="font-size:20px"> / ${dg.total}</span>` : "–"}</div><p class="note">${dg ? `Level 1 questions: ${pct(dg.l1r)} right.` : "Not taken yet."}</p></div>
   <div class="card"><p class="kicker">Checkpoint average</p><div class="big">${Number.isFinite(avg)?pct(avg):"–"}</div><p class="note">${done} of ${order.length} stops done. Pass each checkpoint with 75%.</p></div>
   <div class="card"><p class="kicker">Best scored call</p><div class="big">${Number.isFinite(best)?best+'<span style="font-size:20px"> / 20</span>':"–"}</div><p class="note">${S.calls.length} ${S.calls.length===1?"call":"calls"} logged. Real-world proof reached: ${miles} of 4.</p></div>
  </div>
  <h2>Tools</h2><div class="grid2">${TOOLS.map(([k,n])=>`<a href="#t-${k}" class="card" style="text-decoration:none;color:inherit;margin:0"><b>${n}</b></a>`).join("")}</div>
  <p class="note">${fullCount} lessons are fully written. Levels 2 to 4 show the skills and assessments, and their lessons are built as you finish Level 1, using your real numbers.</p>
  <p class="saved" id="saveNote">${saveNote}</p>`;
}

function vDiag() {
  const answered = Object.keys(S.diag).length, total = C.diagnostic.length;
  const qs = C.diagnostic.map((d, i) => {
    const a = S.diag[i], has = a !== undefined;
    return `<div class="q"><p class="kicker" style="font-weight:400">${i+1} of ${total} · ${d.area}</p><p>${d.q}</p>${[...d.o, "I don't know"].map((o, k) => `<button class="opt ${has&&k===d.a?"right":""} ${has&&k===a&&a!==d.a?"wrong":""}" data-dq="${i}" data-k="${k}" ${has?"disabled":""}>${o}</button>`).join("")}${has?`<div class="why">${d.why} <a href="#${slug(d.l)}">Lesson ${d.l}</a></div>`:""}</div>`;
  }).join("");
  let res = "";
  if (diagDone()) {
    const r = diagRes(), sk = [...skimSet()].filter(isFull);
    const gaps = r.by.filter(a => a.right < a.n);
    const place = r.l1r >= .9 ? "Level 1 is mostly review for you. Skim the marked lessons, do the drills, and take the Level 1 capstone early." : r.l1r >= .6 ? "Start at Level 1. You have a base, and the lessons marked skim are quick." : "Start at Level 1, lesson 1.1, and take each lesson in order.";
    res = `<div class="card lime"><p class="kicker">Your result</p><div class="big">${r.right} / ${r.total}</div><p><b>${place}</b></p>
    <div class="bars">${r.by.map(a => `<div class="brow"><span>${a.area}</span><div class="btrack"><i style="width:${a.right/a.n*100}%"></i></div><span class="bval">${a.right}/${a.n}</span></div>`).join("")}</div>
    ${sk.length?`<p>You can skim: ${sk.map(id=>`<a href="#${slug(id)}">${esc(label(id))}</a>`).join(", ")}.</p>`:""}
    ${gaps.length?`<p>Focus on: ${gaps.map(a => a.area + " (" + [...a.lessons].map(l=>`<a href="#${slug(l)}">${l}</a>`).join(", ") + ")").join("; ")}.</p>`:""}
    ${(S.diagHist || []).length ? `<p class="note"><b>Past attempts:</b> ${S.diagHist.map(x => `${esc(x.d)}: ${x.right} of ${x.total}`).join(" · ")}</p>` : ""}<button id="dreset">Retake the diagnostic</button></div>`;
  }
  return `<h1>Diagnostic</h1>
  <p class="lede">15 questions across funnel math, research, positioning, offers, copy, sales, measurement, and channels. Answer honestly; a wrong answer just tells the course where to slow down. Answers save as you go.</p>
  <p class="note">${answered} of ${total} answered.</p>${res}${qs}`;
}

function vOutline() {
  return `<h1>Course outline</h1>
  <p class="lede">Built backwards: each level lists the skills you'll perform, the assessment that proves each one, and the real-world result that proves the level. Lessons come last.</p>
  ${C.levels.map(L => `<div class="card"><h2 style="margin-top:0">Level ${L.n}: ${L.title}</h2><p class="note">${L.sub}</p>
   <div class="scroll"><table class="t"><tr><th>Stop</th><th>Skill you'll perform</th><th>Assessment that proves it</th></tr>
   ${L.lessons.map(id => { const f = C.lessons[id], o = C.outlines[id]; return `<tr><td><a href="#${slug(id)}">${esc(label(id))}</a></td><td>${f ? f.skill : o[1]}</td><td>${f ? (f.exercise.prompt.split(". ")[0] + ".") : o[2]}</td></tr>`; }).join("")}
   </table></div>
   <p><b>Capstone:</b> ${L.capstone}</p><p><b>Real-world proof:</b> ${L.proof}</p></div>`).join("")}
  <h2>What this course doesn't repeat</h2>
  <p>Validation, your first 10 customers, unit economics, and pricing basics live in the <a href="${C.boc}" target="_blank" rel="noopener">Business Owner Course</a>. Lessons here link to them where they build on them.</p>`;
}

function vCaps() {
  const crit = C.capRubric.map(r => r[0]);
  return `<h1>Capstones and real-world proof</h1>
  <p class="lede">Each level ends with a capstone that Claude scores on 5 criteria, 1 to 4 points each. Pass with 15 of 20 and nothing below 2. Then prove it with a result in the market.</p>
  <div class="scroll"><table class="t"><tr><th>Criterion</th><th>1</th><th>2</th><th>3</th><th>4</th></tr>
  ${C.capRubric.map(r => `<tr><td><b>${r[0]}</b><br><span class="note">${r[1]}</span></td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td></tr>`).join("")}</table></div>
  ${C.levels.map(L => {
    const r = S.rubric[L.id] || {}, tot = crit.reduce((a, c) => a + (+r[c] || 0), 0), all = crit.every(c => r[c]);
    const pass = all && tot >= 15 && crit.every(c => +r[c] >= 2);
    const m = S.miles[L.id] || {};
    return `<div class="card"><h2 style="margin-top:0">Level ${L.n}: ${L.title}</h2>
    <p><b>Capstone:</b> ${L.capstone}</p><p class="note">Level checks: ${L.checks.join(" · ")}</p>
    ${window.__cs ? window.__cs.cap(L.id, crit) : ""}
    <div class="card lime"><p><b>Real-world proof:</b> ${L.proof}</p>
    <label class="row"><input type="checkbox" style="width:24px;height:24px" data-mile="${L.id}" ${m.done?"checked":""}> Reached ${m.date ? "on " + esc(m.date) : ""}</label>
    <textarea data-milenote="${L.id}" placeholder="What happened? Who was it, and what were the numbers?" style="min-height:80px;margin-top:8px">${esc(m.note||"")}</textarea></div></div>`;
  }).join("")}
  <p class="note">You don't score yourself. Write each capstone in Get feedback in your Learning Desk and submit it; Claude scores it against this rubric.</p>`;
}

function reviewQs(id) {
  const fulls = order.filter(o => isFull(o.id)).map(o => o.id), i = fulls.indexOf(id);
  const day = new Date().getDate();
  return [1, 3, 7].map(b => fulls[i - b]).filter(Boolean).map(pid => { const qz = C.lessons[pid].quiz; return {pid, q: qz[day % qz.length]}; });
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
    <div class="card lime"><p>This lesson's full content (core idea, worked example, drills, checkpoint, sources) is built once you finish Level 1, so it can use your real positioning, offer, and numbers. Ask for it in the course thread any time if you want it sooner.</p></div>${nav}`;
  }
  const L = C.lessons[id], rv = reviewQs(id), qz = S.quiz[id], skim = skimSet().has(id);
  return `<p class="kicker">Level ${o.L.n}: ${o.L.title} · ${L.ai?'<span class="pill ai">AI track</span>':"Lesson "+id} · about ${L.mins} min${L.split?` <span class="note">(read ${L.split[0]} · practice ${L.split[1]} · exercise ${L.split[2]}${L.rw?" · plus real-world work":""})</span>`:""}<span class="ltime" data-lt="${id}"></span> ${skim?'· <span class="pill">Skim: your diagnostic shows you know this</span>':""}</p>
  <h1>${L.title}</h1>
  <div class="card lime"><b>Skill you'll perform:</b> ${L.skill}</div>
  ${rv.length ? `<div class="sec"><h2>Warm-up review</h2><p class="note">Spaced review from earlier lessons. Questions rotate daily.</p>${quizHTML(rv.map(r=>r.q), "rev-"+id)}</div>` : ""}
  <div class="sec"><h2>Core idea</h2>${L.core}</div>
  <div class="sec"><h2>Worked example</h2>${L.example}</div>
  ${L.drill?`<div class="sec"><h2>Practice drills</h2>${L.drill}</div>`:""}
  <div class="sec" id="practice" data-l="${id}"></div>
  <div class="sec"><h2>Exercise: apply it to your business</h2><p>${L.exercise.prompt}</p>
   ${L.exercise.tool?`<p><a href="#t-${L.exercise.tool}"><button>Open the ${toolName(L.exercise.tool)}</button></a></p>`:""}
   <textarea id="note" data-note="${id}" placeholder="Your work goes here. It saves as you type.">${esc(S.notes[id]||"")}</textarea>
   <div class="row" style="margin-top:8px;align-items:center;gap:10px"><button data-submit="${id}">${S.sub?.[id] ? "Resubmit for grading" : "Submit for grading"}</button><span class="note" id="subMsg" role="status">${S.sub?.[id] ? "Submitted " + new Date(S.sub[id].at).toLocaleDateString("en-US", {month: "short", day: "numeric"}) + ". Claude grades it within about 2 hours; see Get feedback in your Learning Desk." : "When it's ready, submit it and Claude grades it against the rubric."}</span></div>
   <p class="saved" id="saveNote">${saveNote}</p></div>
  <div class="sec"><h2>Checkpoint</h2><p class="note">Score 75% or more to complete this stop.${qz?` Last score: ${qz.score} of ${qz.total}.`:""}</p>
   <div id="quiz">${quizHTML(L.quiz, "quiz-"+id)}</div><p class="score" id="qscore"></p></div>
  <div class="sec"><h2>Sources</h2><ul>${L.sources.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join("")}</ul></div>
  ${nav}`;
}

/* ---------- form tools ---------- */
const ncdf = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), d = .3989423 * Math.exp(-z * z / 2); const p = d * t * (.3193815 + t * (-.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
const FT = {
 adsbudget: {title:"Google Ads budget planner", lede:"Set the target cost per lead from what a lead is worth, then see what a budget buys (lesson 4.1). Google can spend up to 2 × the daily budget on one day, but no more than 30.4 × it in a month. Starts with the Kettle Cove Plumbing sample.",
  f:[["budget","Monthly budget ($)",900],["cpc","Cost per click ($)",5.26,"WordStream 2025 median, all industries. Use Keyword Planner for your searches."],["conv","Visitors who become leads (%)",7.52,"WordStream 2025 median. Your landing page changes this most."],["close","Leads who become customers or jobs (%)",40,"Guess until you have 10 or more leads"],["value","Gross profit or contribution per sale ($)",200,"For a retainer client, use lifetime contribution"],["target","Your target cost per lead ($)",50,"Set below break-even to leave room for error"]],
  c:v => {const daily=v.budget/30.4, clicks=v.budget/v.cpc, perDay=daily/v.cpc, leads=clicks*v.conv/100, cpl=v.budget/leads, sales=leads*v.close/100, be=v.value*v.close/100, need=v.budget/v.target, convNeed=need/clicks*100;
   return {label:"Expected cost per lead", big:money(cpl), bad:cpl>v.target,
   rows:[["Average daily budget",money(daily)],["Most it can spend in a month",money(daily*30.4)],["Clicks a month",num(clicks,0)],["Clicks a day",num(perDay,1)],["Leads a month",num(leads,1)],["Customers or jobs a month",num(sales,1)],["Break-even cost per lead",money(be)],["Conversion rate needed to hit target",pct(convNeed/100,1)],["Gross profit from those sales",money(sales*v.value)]],
   note:(v.target>be?"Your target is above break-even: lower it. ":"")+(perDay<5?"Fewer than about 5 clicks a day: cut to your best few keywords or raise the budget, or the campaign learns too slowly. ":"")+(cpl>v.target?`Over target. To hit ${money(v.target)} you'd need about ${pct(convNeed/100,1)} of visitors to become leads, or a lower cost per click. Fix the landing page (lesson 1.5) before raising the budget.`:"On target on paper. Set a stop rule: judge again after 10 or more real leads.")};}},
 mktplan: {title:"Marketing plan and budget", lede:"Build a yearly budget from your customer goal and what a customer is worth, split it between brand and activation, and weight it toward your season, a month ahead (lesson 4.5). Starts with Pine Coast Marketing.",
  f:[["goal","New customers wanted this year",10],["life","Lifetime contribution per customer ($)",6912,"Pine Coast: $576 × 12 months"],["cac","Planned cost per customer ($)",1165,"From the Funnel calculator or your tracker"],["tools","Yearly tools and memberships ($)",600],["act","Share for activation (%)",70,"A starting guess. Small budgets usually put most paid dollars here."],["peakm","Peak months a year",0,"0 if no strong season. Harbor: 4. Balsam: 2."],["peaksh","Share of budget in the peak plus the month before (%)",0,"Harbor: 70"],["cash","Cash you can put into marketing before it pays back ($)",3000]],
  c:v => {const afford=v.life/3, budget=v.goal*v.cac+v.tools, monthly=budget/12, hot=v.peakm>0?v.peakm+1:0, hotM=hot?budget*v.peaksh/100/hot:monthly, coldM=hot&&hot<12?budget*(1-v.peaksh/100)/(12-hot):monthly, payback=v.life&&v.cac?v.cac/(v.life/12):NaN;
   return {label:"Yearly marketing budget", big:money(budget), bad:v.cac>afford||budget/12*Math.min(3,Math.max(1,payback))>v.cash,
   rows:[["Affordable cost per customer (lifetime ÷ 3)",money(afford)],["Planned cost per customer",money(v.cac)],["Activation",money(budget*v.act/100)],["Brand",money(budget*(1-v.act/100))],["Average per month",money(monthly)],[hot?"Per month in peak + month before":"Even monthly",money(hotM)],[hot?"Per month the rest of the year":"",hot?money(coldM):""],["Months for one customer to pay back",num(payback,1)]].filter(r=>r[0]),
   note:(v.cac>afford?"Your planned cost per customer is above what a customer is worth ÷ 3. Lower it (better offer, page, or channel) or lower the goal. ":"")+(budget/12*Math.min(3,Math.max(1,payback))>v.cash?"Cash check: you'd spend more before payback than the cash you set aside. Start smaller and raise the budget only after cost per customer holds for 2 months. ":"Cash check passes. ")+"Write a rule for raising and cutting spend, and review monthly against your pipeline."};}},
 gbp: {title:"Google profile and reviews audit", lede:"Compare a Google Business Profile with the top competitor in the map pack, using Google's own ranking factors: relevance, distance, prominence (lesson 2.2). Starts with the Kettle Cove Plumbing sample.",
  f:[["cat","Primary category matches the main service? (1 yes, 0 no)",0],["svc","Services or products listed",0],["photos","Photos on the profile",3],["rev","Your total reviews",23],["rating","Your average rating",4.6],["rev90","Your reviews in the last 90 days",1],["reply","Share of reviews you've replied to (%)",0],["crev","Competitor's total reviews",187],["crev90","Competitor's reviews in the last 90 days",14],["askrate","Share of asked customers who leave a review (%)",25,"Guess. Measure your own after 20 asks."],["custs","Customers you serve per week",6]],
  c:v => {const gapQ=Math.max(0,v.crev90-v.rev90), asksQ=gapQ/(v.askrate/100), perWk=asksQ/13, cover=v.custs*13*(v.askrate/100);
   const fixes=[]; if(!v.cat) fixes.push("Fix the primary category (free, fastest relevance gain)"); if(v.svc<5) fixes.push("List every service or product"); if(v.reply<80) fixes.push("Reply to every review, starting with the oldest unanswered"); if(v.rev90<v.crev90) fixes.push(`Ask every customer for a review: about ${num(Math.ceil(perWk),0)} asks a week`); if(v.photos<20) fixes.push("Add 2 real job or product photos a week");
   const yearsBehind=v.crev90>v.rev90?(v.crev-v.rev)/((v.rev90+gapQ)*4):NaN;
   return {label:"Extra review asks needed each week to keep pace", big:num(Math.ceil(perWk),0), bad:perWk>v.custs,
   rows:[["Review gap per quarter",num(gapQ,0)],["Extra asks per quarter",num(Math.ceil(asksQ),0)],["Reviews you'd get asking every customer, per quarter",num(cover,0)],["Total review gap now",num(Math.max(0,v.crev-v.rev),0)],["Rating gap",num(v.rating?4.8-v.rating:NaN,1)]],
   note:(fixes.length?"Fix in this order: "+fixes.map((f,i)=>(i+1)+") "+f).join(" "):"The basics are covered. Keep asking every customer and replying to every review.")+(perWk>v.custs?" You don't serve enough customers to close the gap with asks alone, so keep asking everyone and focus on relevance fixes.":"")+" Never reward reviews or ask only happy customers; both break Google's policy."};}},
 funnel: {title:"Funnel calculator", lede:"Work backwards from a client goal to the calls, leads, clicks, and budget it takes, and what you can afford to pay for a lead (lesson 1.1).",
  f:[["goal","New clients wanted per month",2],["close","Close rate on calls held (%)",25,"Guess for a new seller. Replace with your data."],["show","Show rate for booked calls (%)",80,"Guess"],["book","Leads who book a call (%)",30,"Guess"],["conv","Visitors who become leads (%)",7.52,"WordStream 2025 median, Google search ads"],["cpc","Cost per click ($)",5.26,"WordStream 2025 median, all industries"],["contrib","Monthly contribution per client ($)",576,"Price minus cost to serve and fees"],["life","Average client lifetime (months)",12]],
  c:v => {const held=v.goal/(v.close/100), booked=held/(v.show/100), leads=booked/(v.book/100), clicks=leads/(v.conv/100), budget=clicks*v.cpc, cac=budget/v.goal, ltv=v.contrib*v.life, maxCPL=ltv/3/(leads/v.goal);
   return {label:"Monthly ad budget needed", big:money(budget), bad:ltv/cac<3,
   funnel:[["Clicks",clicks],["Leads",leads],["Calls booked",booked],["Calls held",held],["Clients",v.goal]],
   rows:[["Cost per lead",money(budget/leads)],["CAC (cost per client)",money(cac)],["Client lifetime value",money(ltv)],["LTV to CAC",num(ltv/cac,1)+" : 1"],["Payback",num(cac/v.contrib,1)+" months"],["Max cost per lead for 3:1",money(maxCPL)]],
   note:ltv/cac>=3?"Healthy at 3:1 or better. The rates marked as guesses matter most, so measure them on your first 10 calls.":"Below 3:1. Raise your close rate (discovery skills, lesson 1.6), raise conversion (offer and copy, 1.4 and 1.5), or use cheaper channels like referrals."};}},
 abtest: {title:"A/B test checker", lede:"Is version B really better, or is it chance? A standard two-proportion z-test (lesson 1.7).",
  f:[["va","Visitors to A",100],["ca","Leads from A",6],["vb","Visitors to B",100],["cb","Leads from B",9]],
  c:v => {const pa=v.ca/v.va, pb=v.cb/v.vb, p=(v.ca+v.cb)/(v.va+v.vb), se=Math.sqrt(p*(1-p)*(1/v.va+1/v.vb)), z=se?(pb-pa)/se:0, pv=2*(1-ncdf(Math.abs(z))), conf=1-pv;
   const need=pa!==pb?Math.ceil(((1.96+0.84)**2*(pa*(1-pa)+pb*(1-pb)))/((pb-pa)**2)):NaN, win=conf>=.95;
   return {label:"Confidence the difference is real", big:pct(conf,1), bad:!win,
   rows:[["A conversion rate",pct(pa,2)],["B conversion rate",pct(pb,2)],["Lift of B over A",pct(pa?(pb-pa)/pa:NaN,1)],["p-value",num(pv,3)],["Visitors per version for 95%/80% power",Number.isFinite(need)?num(need,0):"–"]],
   note:win?`Confident. ${pb>pa?"B":"A"} wins at 95%.`:`Not yet confident. Keep running until each version has about ${Number.isFinite(need)?num(need,0):"more"} visitors, and decide that number before you start.`};}}
};
function fVals(id) { const st = S.tools[id] || {}; const v = {}; for (const [k,,d] of FT[id].f) v[k] = st[k] ?? d; return v; }
function vFormTool(id) {
  const T = FT[id], v = fVals(id);
  return `<h1>${T.title}</h1><p class="lede">${T.lede}</p><div class="tool"><div class="fields">
  ${T.f.map(([k,l,,h]) => `<label>${l}${h?`<span class="hint">${h}</span>`:""}<input type="number" step="any" inputmode="decimal" data-tool="${id}" data-k="${k}" value="${esc(v[k])}"></label>`).join("")}
  <div class="row"><button class="reset" data-tool="${id}">Reset to example</button></div><p class="note">Your numbers save automatically.</p></div>
  <div class="result" id="res"></div></div>`;
}
/* Wilson 95% interval for a conversion rate, in % */
const wilson = (c, n) => { if (!(n > 0)) return [0, 0, 0]; const z = 1.96, p = Math.min(1, Math.max(0, c / n)), d = 1 + z*z/n, ce = (p + z*z/(2*n)) / d, h = z * Math.sqrt(p*(1-p)/n + z*z/(4*n*n)) / d; return [p*100, Math.max(0, ce-h)*100, Math.min(1, ce+h)*100]; };
function abViz(v) { const a = wilson(v.ca, v.va), b = wilson(v.cb, v.vb), hi = Math.max(a[2], b[2]), top = hi <= 20 ? 20 : hi <= 50 ? 50 : 100;
  return VIZ.intervals({title:"Plausible range of each version's true rate", sub:"If the bars overlap a lot, the difference may be chance.", domain:[0, top], rows:[{l:"A", p:a[0], lo:a[1], hi:a[2]},{l:"B", p:b[0], lo:b[1], hi:b[2]}]}); }
function drawForm(id) {
  const v = fVals(id); for (const k in v) v[k] = +v[k];
  const r = FT[id].c(v);
  const mx = r.funnel ? Math.max(...r.funnel.map(f => f[1])) : 1;
  $("#res").innerHTML = `<p class="kicker">${r.label}</p><div class="big ${r.bad?"bad":""}">${r.big}</div>
  ${r.funnel?VIZ.funnel({fmt:n => num(Math.ceil(n), 0), stages:r.funnel}):""}${id==="abtest"?abViz(v):""}
  <div class="rlist">${r.rows.map(([a,b])=>`<span>${a}</span><b>${b}</b>`).join("")}</div>${r.note?`<p class="note">${r.note}</p>`:""}`;
}

/* ---------- generator tools ---------- */
const GEN = {
 outreach: {title:"Outreach sequence builder", lede:"A 4-touch sequence over 2 weeks, with the four-part message and a CAN-SPAM footer (lesson 2.1). Starts with the Pine Coast Marketing example.",
  f:[["who","Prospect's first name","Mike"],["biz","Their business","Kettle Cove Plumbing"],["subj","Subject line (honest, specific)","missed calls at Kettle Cove Plumbing"],["trigger","Reason: one true, specific line about them","I read your Google reviews. Two people last month said they \"couldn't get through\" before calling someone else."],["problem","Problem, in their words","missed calls going to the next shop"],["proof","Proof or idea (real only)","I set up a system for trades shops that texts every missed caller back within 2 minutes with a link to book."],["idea","A new useful idea for touch 3","Adding your booking link to your Google profile's \"Book\" button takes 5 minutes and catches people searching at night."],["ask","Easy ask","Worth a 15-minute look next week?"],["me","Your name and business","Sam Lee, Pine Coast Marketing"],["addr","Your postal address","12 Main St, Scarborough ME 04074"]],
  g:v => { const foot = `${v.me}\n${v.addr}\nThis is a marketing email. Reply "stop" and I won't email again.`;
   const words = (v.trigger + " " + v.proof + " " + v.ask).split(/\s+/).filter(Boolean).length + 3;
   return `TOUCH 1 · Day 1 · Email
Subject: ${v.subj}

Hi ${v.who},
${v.trigger}

${v.proof}

${v.ask} If not, no worries.

${foot}

TOUCH 2 · Day 4 · Phone call (about 30 seconds)
"Hi ${v.who}, it's ${v.me.split(",")[0]}. I emailed Monday about ${v.problem}. I'll be quick: ${v.ask.replace(/\?$/, "")}? ... No problem either way."
(Calls to businesses are mostly exempt from Do Not Call. Calls to consumers: check the registry first.)

TOUCH 3 · Day 8 · Email, new value
Subject: one quick idea for ${v.biz}

Hi ${v.who}, one idea whether or not we ever work together:
${v.idea}

${v.ask}

${foot}

TOUCH 4 · Day 14 · Email, last note
Subject: close your file?

Hi ${v.who}, I haven't heard back, so I'll assume now isn't the time. If ${v.problem} ever becomes a priority, just reply to this email.

${foot}

---
CHECK BEFORE SENDING
[ ] Touch 1 is about ${words} words (aim for under 100)
[ ] The reason line is true and specific to ${v.biz}
[ ] Subject lines match the content (no fake "Re:")
[ ] Postal address and opt-out on every email; honor opt-outs within 10 business days
[ ] Stop the sequence the moment they say no
[ ] Log every touch and reply in your sales log`; }},
 proposal: {title:"Proposal builder", lede:"A one- to two-page proposal built from the client's words and numbers, with three options and clear terms (lesson 3.2). Starts with the Pine Coast Marketing example. Mark any guessed number.",
  f:[["client","Client business","Kettle Cove Plumbing"],["quote","Their problem, in their exact words","Calls go to voicemail when I'm on a job. Most hang up."],["cost","Cost of the problem (their numbers)","About 5 missed calls a week. At about $400 a job, if half were real jobs, that's around $4,000 a month."],["goal","Goal","Every missed call gets a text in 2 minutes. 20 more Google reviews by April."],["o1","Option 1: name · price · outcome","Starter · $400/mo · Never lose a missed call: text-back, booking link, monthly call report"],["o2","Option 2: name · price · outcome","Growth · $800/mo · More calls and reviews: Starter + review requests + weekly Google posts"],["o3","Option 3: name · price · outcome","Dominate · $1,500/mo · Own local search: Growth + Google Ads management (ad spend separate)"],["notinc","Not included","Ad spend, website rebuild, answering calls for you"],["win","First win and when","Text-back live within 48 hours of signing"],["proof","Proof (real only; leave blank if none yet)",""],["terms","Terms","Month to month, billed in advance, 30 days' notice to cancel"],["exp","Next step and expiration date","Pick an option and sign by Dec 20 to start before the January slow season"]],
  g:v => { const opts=[v.o1,v.o2,v.o3].filter(x=>String(x||"").trim()), prices=opts.map(o=>(String(o).match(/\$[\d,]+/)||[""])[0]);
   const checks=[];
   if(!/\d/.test(v.cost)) checks.push("Add a number to the cost of the problem.");
   if(opts.length<3) checks.push("Add three options.");
   if(prices.some(p=>!p)) checks.push("Every option needs a price.");
   if(!/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? \d|\d{1,2}\/\d{1,2}/i.test(v.exp)) checks.push("Give the proposal an expiration date.");
   if(/guarantee/i.test(Object.values(v).join(" "))) checks.push("You mention a guarantee: make sure it's one you control (lesson 1.4).");
   if(/%\s*off|discount/i.test(Object.values(v).join(" "))) checks.push("A discount appears: trade it for something (lesson 3.3).");
   return `PROPOSAL FOR ${String(v.client).toUpperCase()}

YOUR SITUATION
"${v.quote}"
${v.cost}

GOAL
${v.goal}

OPTIONS
${opts.map((o,i)=>`${i+1}. ${o}`).join("\n")}

NOT INCLUDED: ${v.notinc}
FIRST WIN: ${v.win}
${String(v.proof||"").trim()?"PROOF: "+v.proof+"\n":""}TERMS: ${v.terms}
NEXT STEP: ${v.exp}

---
WHEN YOU PRESENT IT
1. Recap: "You told me ${String(v.quote).replace(/\.$/,"")}."
2. Walk the options, then ask: "Which of these fits best?"
3. Say the price plainly, then stop talking.

CHECKS
${checks.length?checks.map(c=>"• "+c).join("\n"):"• Looks complete. Read it once as the client would."}`; }},
 negotiation: {title:"Negotiation planner", lede:"Know your limits and alternatives before you talk, and turn every concession into an if-then trade (lesson 3.3). Starts with the Balsam Box wholesale example.",
  f:[["deal","Deal","Gift shop chain: balsam pillows"],["target","Target","$16 a pillow, minimum 24"],["walk","Walk-away point","$14.50 a pillow, minimum 48"],["batna","Your BATNA (best alternative if no deal)","6 independent shops already reordering"],["theirs","Their BATNA (guess)","$12 pillows from other makers that don't sell well"],["trade","Tradeables, one per line (cheap for you, valuable to them)","Free display basket\nDelivery by a set date\nLarger order for a better price\nPayment on delivery vs net 30"],["want","What you want in return, one per line (same order)","48 pillows instead of 24\nOrder placed by Oct 15\n$15 instead of $14.50\nPaid on delivery"],["obj","The hardest thing they might say","We pay $12 for pillows from other makers."]],
  g:v => { const tr=String(v.trade).split("\n").map(s=>s.trim()).filter(Boolean), w=String(v.want).split("\n").map(s=>s.trim()).filter(Boolean);
   const pairs=tr.map((t,i)=>`• If you can do ${w[i]?w[i].replace(/^./,c=>c.toLowerCase()):"[what you want back]"}, I can offer ${t.replace(/^./,c=>c.toLowerCase())}.`);
   return `NEGOTIATION PLAN · ${v.deal}

Target: ${v.target}
Walk-away point: ${v.walk}
My BATNA: ${v.batna}
Their BATNA: ${v.theirs}

IF-THEN CONCESSIONS (never give one without getting one)
${pairs.join("\n")}

IF THEY SAY: "${v.obj}"
Label: "It sounds like price is the main thing you'll be judged on."  (then stay quiet)
Calibrated questions:
• "How did those worked out for you last season?"
• "What would need to be true for this to make sense for you?"
• "How am I supposed to do that at that price?"

WALK AWAY IF
• The deal falls below: ${v.walk}
• They want guarantees you can't control
• It already feels like a fight
${w.length<tr.length?"\nCHECK: some tradeables have nothing asked in return. Add a line under 'What you want'.":""}
Practice: open the tutor and say "Play a tough buyer for this plan."`; }},
 emailseq: {title:"Email welcome sequence planner", lede:"Five emails that deliver, build trust, answer the biggest worry, make the offer, and remind (lesson 2.5). Starts with the Balsam Box example.",
  f:[["biz","Business","Balsam Box"],["signup","Signup offer","10% off your first pillow, and a heads-up before holiday shipping deadlines"],["freq","How often you'll email after","about 2 emails a month"],["story","Your story or how you work, with one proof","our balsam comes from one family farm, and every pillow is sewn in Maine"],["worry","Biggest worry from your research","Will the scent fade?"],["answer","Honest answer to the worry","It softens over a year or two. Squeeze it to wake the scent, and we sell refill sachets."],["offer","The offer and one action","Shop the 3 pillows people gift most"],["deadline","Reminder hook","Your code ends Sunday"],["addr","Your postal address","PO Box 12, Machias ME 04654"]],
  g:v => `WELCOME SEQUENCE · ${v.biz}
Signup line: "${v.signup}. Unsubscribe any time."

EMAIL 1 · Right away
Subject: Here's what you signed up for
Job: deliver ${v.signup}; say you'll send ${v.freq}.

EMAIL 2 · Day 2
Subject: Why ${v.story.split(" ").slice(0, 5).join(" ")}...
Job: tell the story: ${v.story}.

EMAIL 3 · Day 4
Subject: "${v.worry}" (honest answer)
Job: answer the worry: ${v.answer}

EMAIL 4 · Day 7
Subject: ${v.offer}
Job: one offer, one button.

EMAIL 5 · Day 10
Subject: ${v.deadline}
Job: remind anyone who didn't act, then move them to the regular newsletter.

FOOTER ON EVERY EMAIL
${v.biz} · ${v.addr}
You're getting this because you signed up at our site. Unsubscribe: [one-click link from your email platform]

CHECK
[ ] Sent from an email platform, not BCC from your inbox
[ ] SPF or DKIM set up (your platform walks you through it)
[ ] Judge by clicks, replies, and sales; opens are inflated by Apple Mail Privacy Protection
[ ] Keep spam complaints under 0.3% (Gmail's rule), ideally under 0.1%`},
 jtbd: {title:"Switch interview script", lede:"Reconstruct how someone decided to buy, and capture the four forces in their own words (lesson 1.2).",
  f:[["who","Who you're interviewing","owner of a plumbing shop in Cumberland County"],["bought","What they switched to (recently bought)","an outside marketing or website company"],["mins","Length (minutes)","30"]],
  g:v => `SWITCH INTERVIEW SCRIPT
For: ${v.who}
Switched to: ${v.bought} · About ${v.mins} minutes
Ask to record: "Mind if I record so I can focus on listening? It stays with me."

OPEN
"I'm studying how owners decide to get outside help. There are no right answers. I want the story, like a documentary."

FIRST THOUGHT (the push)
1. When did you first think, "we need help with this"? Where were you? What had just happened?
2. What were you doing about it before? (habit)

PASSIVE LOOKING
3. After that first thought, what did you notice or hear about? Who did you talk to?

ACTIVE LOOKING (the pull)
4. When did you start really looking? What triggered that?
5. What else did you consider, including doing nothing? Why not those?

DECIDING (anxiety)
6. What almost stopped you from buying? What were you worried about?
7. What made you finally say yes? Who else had a say?

FIRST USE AND SINCE
8. What happened in the first month? What surprised you, good or bad?
9. If ${v.bought} disappeared tomorrow, what would you do?

CLOSE
"Who else do you know who went through something like this?"

AFTER THE CALL, tag quotes:
PUSH:    ______________________
PULL:    ______________________
ANXIETY: ______________________
HABIT:   ______________________`},
 positioning: {title:"Positioning canvas", lede:"April Dunford's five components, in order, ending in a positioning statement (lesson 1.3).",
  f:[["alt","1. Competitive alternatives (what they'd do without you)","owner answers calls at night; a relative; a Portland agency at $2,500+/mo; word of mouth only"],["attr","2. Your unique attributes","AI texts back missed calls in under 2 minutes; review requests after every job; month to month; reports booked jobs"],["value","3. Value those attributes create","fewer lost jobs, more 5-star reviews, no time spent, no contract risk"],["fit","4. Best-fit customers","owner-run HVAC and plumbing shops in Cumberland and York counties, 2 to 10 trucks, missing calls on jobs"],["cat","5. Market category","lead follow-up and reviews service for trades"],["key","Key value, in a short phrase","turns missed calls into booked jobs and more 5-star reviews"],["main","Main alternative to contrast with","a Portland agency"],["diff","Your sharpest difference from it","we're month to month and report booked jobs, not likes"]],
  g:v => `POSITIONING STATEMENT
For ${v.fit}, our ${v.cat} ${v.key}. Unlike ${v.main}, ${v.diff}.

CANVAS
1. Alternatives: ${v.alt}
2. Unique attributes: ${v.attr}
3. Value: ${v.value}
4. Best fit: ${v.fit}
5. Category: ${v.cat}

TEST IT
[ ] Each attribute is something the alternatives don't have
[ ] Each value is backed by a quote or number from research (lesson 1.2)
[ ] A best-fit customer would say "that's me" in 5 seconds
[ ] The category makes your strengths obvious, not hidden
[ ] Mark each part: EVIDENCE or GUESS`},
 offer: {title:"Offer builder", lede:"Three tiers, risk reversal, and a value score from the value equation (lesson 1.4). Claude scores the four value levers 1 to 5 when you submit it, so the value score isn't your own guess.",
  f:[["who","Who it's for","owner-run HVAC and plumbing shops in southern Maine"],["outcome","Dream outcome","more booked jobs and 5-star reviews without spending your evenings on it"],["t1","Tier 1: name · outcome · includes · price","Starter · never lose a missed call · text-back, booking link, monthly call report · $400/mo"],["t2","Tier 2 (the one you want most to pick)","Growth · more calls and reviews · Starter + review requests + weekly Google posts · $800/mo"],["t3","Tier 3 (anchor)","Dominate · own local search · Growth + Google Ads management + quarterly strategy call · $1,500/mo"],["risk","Risk reversal","month to month; first 30 days half price; if fewer than 10 new Google reviews in 60 days, month 3 is free"],["proof","Proof you have (real only)","none yet: founding rate for the first 3 clients in exchange for a case study"]],
  g:v => { const cs = window.__cs?.get("tool:offer")?.scores || null; const n = k => Math.min(5, Math.max(1, +cs?.[k] || 1)); const sc = n("dream") * n("likely") / (n("time") * n("effort"));
   const weak = [["likely","Add proof: a pilot result, a case study, or a demo of the system working"],["time","Show a fast first win: e.g. text-back live in 48 hours"],["effort","Remove client work: you set it up, they approve once"],["dream","Make the outcome bigger or more concrete: jobs and dollars, not posts"]].filter(([k]) => k === "dream" ? n(k) <= 3 : k === "likely" ? n(k) <= 3 : n(k) >= 3);
   return `OFFER FOR ${v.who.toUpperCase()}
Dream outcome: ${v.outcome}

TIERS
1. ${v.t1}
2. ${v.t2}   ← most will pick this
3. ${v.t3}

RISK REVERSAL
${v.risk}

PROOF
${v.proof}

VALUE SCORE (dream × likelihood ÷ time × effort), scored by Claude
${!cs ? "Not scored yet. Submit the offer below and Claude scores the four levers." : `${n("dream")} × ${n("likely")} ÷ (${n("time")} × ${n("effort")}) = ${sc.toFixed(1)}  (max 25)
${weak.length ? "Strengthen next:\n" + weak.map(w => "- " + w[1]).join("\n") : "All four levers are strong."}`}

CHECK
[ ] Each tier differs by outcome, not just by more stuff
[ ] Guarantee is measurable and in your control
[ ] No result, testimonial, or review is invented (FTC rule, 2024)`; }},
 copy: {title:"Copy drafter", lede:"Assemble a first draft in AIDA or PAS from your research, then edit it by hand (lesson 1.5).",
  f:[["fw","Framework",'PAS',["PAS","AIDA"]],["who","Reader","owners of HVAC and plumbing shops in southern Maine"],["prob","The problem, in their words","calls go to voicemail when I'm on a job"],["cost","What it costs them","most callers hang up and call the next shop; that's $1,000+ a week in lost jobs"],["head","Headline","Stop losing jobs to voicemail."],["offer","Your offer","every missed call gets a text back in 2 minutes with a link to book, and every finished job gets a review request"],["proof","Proof (real only)","live demo: call our test line and watch the text arrive"],["cta","One action","Book a 20-minute call"]],
  g:v => (v.fw === "AIDA" ? `${v.head}

[ATTENTION] ${v.head}

[INTEREST] If you run a trade business, you know this one: ${v.prob}. Most owners don't realize what it adds up to.

[DESIRE] ${v.offer[0].toUpperCase()+v.offer.slice(1)}. ${v.proof[0].toUpperCase()+v.proof.slice(1)}.

[ACTION] ${v.cta}. It's free, and if it's not a fit I'll tell you.` : `${v.head}

[PROBLEM] For ${v.who}: ${v.prob}.

[AGITATE] And ${v.cost}. Every day it keeps happening.

[SOLUTION] ${v.offer[0].toUpperCase()+v.offer.slice(1)}. ${v.proof[0].toUpperCase()+v.proof.slice(1)}.

${v.cta}. →`) + `

---
EDIT PASS
[ ] Uses exact customer phrases from your swipe file
[ ] Every number is true and you can prove it today (FTC: substantiate before you claim)
[ ] No fake, AI-written, or unlabeled insider reviews
[ ] One reader, one action
[ ] Wrote 10 headlines before choosing this one`},
 callscript: {title:"Discovery call script", lede:"A 20-minute SPIN discovery call with your numbers filled in (lesson 1.6). Read it aloud until you don't need it.",
  f:[["who","Prospect type","owner of a plumbing shop"],["area","Problem area","missed calls and getting reviews"],["job","Typical job value ($)","400"],["next","Next step you'll ask for","a 15-minute demo of the text-back system on Thursday"]],
  g:v => `DISCOVERY CALL · ${v.who} · 20 minutes
Goal: find 3 to 4 real problems, size their cost, book a next step. Ask 11 to 14 questions. Listen more than you talk.

0:00 AGENDA AND PERMISSION
"Thanks for the time. My plan: I ask about how ${v.area} works for you now, you ask me anything, and at the end we decide if a next step makes sense. If it's not a fit I'll say so. Sound OK?"
"Mind if I record so I can focus on listening?"

2:00 SITUATION (keep it short)
1. How do new jobs come in today?
2. Who answers the phone when you're on a job?

5:00 PROBLEM
3. What happens to calls you can't pick up?
4. How do you ask customers for reviews now? How's that going?
5. What's the most frustrating part of ${v.area}?

9:00 IMPLICATION (make the cost real)
6. Of the people who hang up, how many do you think call someone else?
7. What's a typical job worth? (Their figure: about $${v.job})
8. So in a normal week, how many jobs might that be? Over a month?
   → Say it back: "So roughly $____ a month going to other shops?"
9. How do your reviews compare with the shops you lose to?

14:00 NEED-PAYOFF (they state the value)
10. If every missed call got a text in 2 minutes, what would that change?
11. What would 20 more 5-star reviews do for you this year?

16:00 SUMMARIZE
"Let me make sure I've got it: [problem 1], [problem 2], costing about $____ a month. Did I miss anything?"

17:00 QUESTIONS AND OBJECTIONS
12. What would make you hesitate about something like this?
   → Use LAER: Listen, Acknowledge, Explore, Respond. See the Objection bank.

19:00 NEXT STEP
"Would it make sense to do ${v.next}?" Get a day and time before hanging up.

AFTER: score this call in the Call scorecard.`},
 utm: {title:"UTM link builder", lede:"Tag every link so GA4 shows where visits and leads came from (lesson 1.7). Lowercase, hyphens, same names every time.",
  f:[["url","Page URL","https://example.com/hvac"],["src","utm_source (where)","facebook"],["med","utm_medium (channel type)","paid-social"],["camp","utm_campaign (which push)","hvac-test-1"],["cont","utm_content (which ad or link, optional)","headline-a"]],
  g:v => { const c = s => String(s || "").trim().toLowerCase().replace(/\s+/g, "-");
   const ps = [["utm_source", c(v.src)], ["utm_medium", c(v.med)], ["utm_campaign", c(v.camp)], ["utm_content", c(v.cont)]].filter(p => p[1]);
   const base = String(v.url || "").trim(), sep = base.includes("?") ? "&" : "?";
   const url = base + sep + ps.map(([k, x]) => k + "=" + encodeURIComponent(x)).join("&");
   const warn = []; if (!/^https?:\/\//.test(base)) warn.push("Start the URL with https://"); ["src","med","camp"].forEach(k => { if (!c(v[k])) warn.push("utm_" + ({src:"source",med:"medium",camp:"campaign"})[k] + " is required"); });
   if (/[A-Z ]/.test((v.src||"")+(v.med||"")+(v.camp||""))) warn.push("Capitals and spaces were converted. GA4 treats 'Facebook' and 'facebook' as different sources.");
   return `${url}

${warn.length ? "CHECK:\n- " + warn.join("\n- ") + "\n\n" : ""}COMMON MEDIUMS: cpc · paid-social · social · email · referral · qr
Log this link in the Campaign tracker.`; }}
};
function genVals(id) { const T = GEN[id], st = S.tools[id] || {}, v = {}; for (const [k,,d] of T.f) v[k] = st[k] ?? d; return v; }
function vGen(id) {
  const T = GEN[id], v = genVals(id);
  return `<h1>${T.title}</h1><p class="lede">${T.lede}</p><div class="tool"><div class="fields">
  ${T.f.map(([k,l,,opts]) => `<label>${l}${opts?`<select data-gen="${id}" data-k="${k}">${opts.map(o=>`<option ${v[k]===o?"selected":""}>${o}</option>`).join("")}</select>`:String(v[k]).length>70?`<textarea data-gen="${id}" data-k="${k}" style="min-height:90px">${esc(v[k])}</textarea>`:`<input data-gen="${id}" data-k="${k}" value="${esc(v[k])}">`}</label>`).join("")}
  <div class="row"><button class="reset" data-tool="${id}">Reset to example</button></div>${id === "offer" && window.__cs ? window.__cs.btn("tool:offer", "Submit offer for Claude to score") : ""}</div>
  <div><pre class="out" id="gout"></pre><div class="row"><button class="pri" id="gcopy">Copy</button><span class="saved" id="gmsg"></span></div></div></div>`;
}
function drawGen(id) { $("#gout").textContent = GEN[id].g(genVals(id)); }

/* ---------- table tools ---------- */
const TB = {
 pipeline: {title:"Pipeline tracker", lede:"Every open deal has a stage, a value, a chance to close, and a next step with a date (lesson 3.1). Weighted value = value × chance. Starts with Pine Coast Marketing.",
  cols:[["Deal","text"],["Stage","text",["Lead","Qualified","Discovery held","Proposal sent","Won","Lost"]],["Value $ (monthly)","num"],["Chance %","num"],["Next step","area"],["Next step date","text"]],
  def:[["Kettle Cove Plumbing","Proposal sent",800,40,"Call to hear the partner's answer","Tue 12/9"],["Seaside Dental","Proposal sent",800,40,"Walk through proposal on Zoom","Thu 12/11"],["Rock Harbor HVAC","Proposal sent",800,40,"follow up",""],["Saco Heating","Discovery held",800,20,"Send proposal","Fri 12/12"],["Dunstan Electric","Discovery held",800,20,"Send proposal","Mon 12/15"],["Gorham Roofing","Discovery held",800,20,"Book proposal walk-through","Mon 12/15"],["Pine Point Painting","Discovery held",800,20,"Send proposal","Wed 12/17"],["Bay Electric","Lost",800,0,"Reason: chose a relative",""]],
  blank:["","Lead",800,5,"",""]},
 keywords: {title:"Keyword map", lede:"One main search per page. List what buyers type, judge the intent, and draft a title that starts with the keyword (lesson 2.3). Starts with Harbor Coffee Cart.",
  cols:[["Search (keyword)","area"],["Intent","text",["Buying","Comparing","Learning","Local buying"]],["Est. monthly searches","num"],["Page","text"],["Title draft","area"]],
  def:[["coffee cart catering portland maine","Local buying",50,"/catering","Coffee Cart Catering in Portland, ME | Harbor"],["mobile espresso bar wedding maine","Buying",30,"/weddings","Mobile Espresso Bar for Maine Weddings | Harbor"],["coffee truck near me","Local buying",90,"/","Coffee Cart in Portland, ME: Where We Are Today | Harbor"],["how much does a coffee cart cost for an event","Comparing",20,"/catering/pricing","Coffee Cart Prices for Events in Maine | Harbor"],["how to make cold brew at home","Learning",900,"","(skip: learning intent, not your buyers)"]],
  blank:["","Buying",0,"",""]},
 swipe: {title:"Swipe file", lede:"Collect copy that works and the exact words customers use. Tag each entry, and note why it works. The starter entries are patterns written for this course, not copied ads.",
  cols:[["Type","text",["Headline","VOC","Ad","Email","Hook","CTA","Prompt"]],["Text","area"],["Why it works or where it came from","area"]],
  def:[["Headline","Stop losing jobs to voicemail.","Names a felt pain in the reader's words; problem-aware"],["Headline","Every missed call, texted back in 2 minutes.","Specific number makes it believable"],["Headline","[Number] [trade] shops in [town] already [result]. Here's how.","Social proof pattern. Use only real numbers"],["Hook","When was the last time a customer called you back?","Question that flips the reader's view"],["CTA","Book a 20-minute call. If it's not a fit, I'll tell you.","Low commitment plus honesty reduces anxiety"],["VOC","finally someone who answers the phone","Anxiety: past providers ghosted. Paraphrased from agency reviews"],["VOC","monthly report was just vanity numbers","Anxiety: reports without results"],["Email","Subject: quick question about your Google reviews","Short, specific, sounds like a person"],["Prompt","You are a research assistant. Here are [N] reviews. Return a table: exact phrase, force (push, pull, anxiety, habit), star rating. Quote only text that appears in the reviews.","Review-mining prompt from lesson AI1"]],
  blank:["VOC","",""]},
 objections: {title:"Objection bank", lede:"Common objections from small business owners, what's usually behind them, and a LAER response. Add your own as you hear them, then practice.",
  cols:[["Objection","area"],["What's usually behind it","area"],["Response (Listen, Acknowledge, Explore, Respond)","area"]],
  def:[["It's too expensive.","Anxiety: not sure it'll pay back. Or comparing to doing nothing.","That makes sense, it's real money. Compared to what? ... Earlier you said about 5 missed calls a week at $400 a job. If this saves even 2 of those a month, does $800 look different?"],
  ["I need to think about it.","Unanswered worry, or a second decision-maker.","Of course. Usually when someone says that, there's one specific thing they're unsure about. What's the part you'd be thinking over?"],
  ["We tried an agency and it didn't work.","Anxiety from a past bad experience.","I'm sorry, that's frustrating and expensive. What happened? ... What would you need to see in the first 30 days to know this is different?"],
  ["Word of mouth is enough for us.","Habit of the present.","That's a great sign: people like your work. How many of those referrals call when you're on a job and can't answer?"],
  ["Send me some information.","Polite brush-off or real interest with no time.","Happy to. So I send the right thing, what would you want it to answer? ... Could we look at it together for 10 minutes Thursday?"],
  ["I don't have time for this.","Effort anxiety.","That's exactly why it's built this way. Setup takes me about 2 hours, and your only job is approving one text template. Would 15 minutes now to set that up be worth it?"],
  ["I can do this myself.","Habit, or price sensitivity.","You definitely could. How often does it happen when you're on a job? What's your evening hour worth?"],
  ["I need to talk to my wife/partner.","Real second decision-maker.","Makes sense, it's a shared business. What do you think they'll ask? Would it help if the three of us did a quick call?"],
  ["Is AI going to sound robotic to my customers?","Anxiety about brand and trust.","Fair question. You write and approve every message, and here's exactly what a customer sees. Want me to text your phone right now?"],
  ["We're too busy right now.","Timing; push is weak this season.","Good problem to have. What happens in February? Setting it up now means it's working when the slow season hits."],
  ["Can you guarantee results?","Anxiety; wants risk reversal.","I can't promise jobs, because I don't control your pricing or your answers. Here's what I do guarantee: [measurable guarantee]. And it's month to month."],
  ["What makes you different from other marketing people?","Comparing; positioning unclear.","Good question. Most agencies report likes. I report booked jobs, I only work with trades in southern Maine, and there's no contract."]],
  blank:["","",""]},
 tracker: {title:"Campaign tracker", lede:"One row per campaign. Set a target cost per lead from the Funnel calculator before you spend, then update weekly (lesson 1.7).",
  cols:[["Campaign","text"],["Channel","text"],["Spend $","num"],["Clicks","num"],["Leads","num"],["Calls","num"],["Clients","num"],["Revenue $","num"],["Target CPL $","num"]],
  def:[["hvac-test-1","Google search",300,58,4,2,1,800,90],["hvac-test-1","Facebook",300,210,7,2,0,0,60],["referral ask","Email",0,12,3,2,1,800,0]],
  blank:["new-campaign","",0,0,0,0,0,0,0]},
 channels: {title:"CAC and LTV by channel", lede:"Count your time as a cost. Which channel wins clients cheapest, and which are worth it? (lessons 1.1 and 1.7)",
  cols:[["Channel","text"],["Spend $","num"],["Your hours","num"],["Clients won","num"]],
  def:[["Referrals and past contacts",0,6,1],["Cold outreach (calls, email)",50,25,1],["Google search ads",900,4,1],["Facebook ads",600,3,0]],
  blank:["New channel",0,0,0]}
};
const tbRows = id => S.tools[id]?.rows || TB[id].def.map(r => r.slice());
function tableHTML(id) {
  const T = TB[id], rows = tbRows(id);
  const cell = (c, v, i, j) => c[1] === "area" ? `<textarea data-tb="${id}|${i}|${j}" style="min-height:70px">${esc(v)}</textarea>` : c[2] ? `<select data-tb="${id}|${i}|${j}">${c[2].map(o=>`<option ${o===v?"selected":""}>${o}</option>`).join("")}</select>` : `<input data-tb="${id}|${i}|${j}" ${c[1]==="num"?'type="number" step="any" inputmode="decimal" style="width:90px"':""} value="${esc(v)}">`;
  return `<div class="scroll"><table class="t"${id==="keywords"?' style="min-width:1100px"':""}><tr>${T.cols.map(c=>`<th>${c[0]}</th>`).join("")}${id==="tracker"?"<th>CPL</th><th>CAC</th><th>ROAS</th><th>Status</th>":id==="channels"?"<th>CAC</th><th>LTV : CAC</th>":id==="keywords"?"<th>Check</th>":id==="pipeline"?"<th>Weighted $</th><th>Check</th>":""}<th></th></tr>
  ${rows.map((r, i) => `<tr>${T.cols.map((c, j) => `<td>${cell(c, r[j], i, j)}</td>`).join("")}${extra(id, r)}<td><button data-tbdel="${id}|${i}" aria-label="Delete row">✕</button></td></tr>`).join("")}
  ${id==="tracker"?totalsRow(rows):""}</table></div>
  <div class="row"><button data-tbadd="${id}">Add row</button><button class="reset" data-tool="${id}">Reset to example</button></div>`;
}
function extra(id, r) {
  if (id === "keywords") { const kw = String(r[0] || "").toLowerCase().trim(), t = String(r[4] || ""), pg = String(r[3] || "").trim(), rows = tbRows("keywords");
    const dup = pg && rows.filter(x => String(x[3] || "").trim() === pg).length > 1, issues = [];
    if (!pg) issues.push("No page"); if (dup) issues.push("Page used twice"); if (t.length > 60) issues.push(t.length + " chars"); if (kw && t && !t.toLowerCase().startsWith(kw.split(" ").slice(0, 2).join(" "))) issues.push("Title doesn't start with the keyword");
    return `<td>${issues.length ? `<span class="pill coral">${issues.join("; ")}</span>` : '<span class="pill">OK</span>'}</td>`; }
  if (id === "pipeline") { const st = r[1], open = st !== "Won" && st !== "Lost", wv = open ? (+r[2]||0) * (+r[3]||0) / 100 : st === "Won" ? +r[2]||0 : 0, iss = [];
    if (open && String(r[4]||"").trim().split(/\s+/).length < 3) iss.push("Next step too vague"); if (open && !String(r[5]||"").trim()) iss.push("No date");
    if (st === "Lost" && !/reason/i.test(r[4]||"")) iss.push("Add the reason lost"); if (open && (+r[3] < 0 || +r[3] > 100)) iss.push("Chance must be 0 to 100");
    return `<td class="num">${open ? money(wv) : st === "Won" ? "won" : "–"}</td><td>${iss.length ? `<span class="pill coral">${iss.join("; ")}</span>` : '<span class="pill">OK</span>'}</td>`; }
  if (id === "tracker") { const [, , sp, , ld, , cl, rev, tg] = r.map(Number); const cpl = ld ? sp / ld : NaN;
    const st = !ld ? "No leads yet" : !tg ? "Set a target" : ld < 10 ? "Too few leads to judge" : cpl <= tg ? "On target" : "Over target";
    return `<td class="num">${money(cpl)}</td><td class="num">${cl?money(sp/cl):"–"}</td><td class="num">${sp?num(rev/sp,1)+"x":"–"}</td><td><span class="pill ${st==="Over target"?"coral":""}">${st}</span></td>`; }
  if (id === "channels") { const g = chGlobals(), [, sp, h, cl] = r.map(Number); const cac = cl ? (sp + h * g.rate) / cl : NaN, ltv = (g.price - g.serve) * (100 / g.churn);
    return `<td class="num">${money(cac)}</td><td class="num ${cac&&ltv/cac<3?"neg":""}">${Number.isFinite(cac)?num(ltv/cac,1)+" : 1":"–"}</td>`; }
  return "";
}
function totalsRow(rows) { const s = k => rows.reduce((a, r) => a + (+r[k] || 0), 0); const sp = s(2), ld = s(4), cl = s(6), rv = s(7);
  return `<tr><td><b>Total</b></td><td></td><td class="num"><b>${money(sp)}</b></td><td class="num">${num(s(3),0)}</td><td class="num">${num(ld,0)}</td><td class="num">${num(s(5),0)}</td><td class="num">${num(cl,0)}</td><td class="num">${money(rv)}</td><td></td><td class="num"><b>${money(ld?sp/ld:NaN)}</b></td><td class="num"><b>${cl?money(sp/cl):"–"}</b></td><td class="num">${sp?num(rv/sp,1)+"x":"–"}</td><td></td><td></td></tr>`; }
const CH_G = [["price","Monthly price ($)",800],["serve","Monthly cost to serve ($)",224],["churn","Monthly churn (%)",8],["rate","Value of your hour ($)",35]];
const chGlobals = () => { const st = S.tools.channelsG || {}, v = {}; for (const [k,,d] of CH_G) v[k] = +(st[k] ?? d); return v; };
let practice = null;
function vTable(id) {
  const T = TB[id];
  let pre = "", post = "";
  if (id === "channels") { const g = chGlobals(), ltv = (g.price - g.serve) * (100 / g.churn);
    pre = `<div class="grid2" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr))">${CH_G.map(([k,l])=>`<label style="display:grid;gap:4px;font-size:14px;font-weight:600">${l}<input type="number" step="any" data-chg="${k}" value="${g[k]}"></label>`).join("")}</div>
    <p class="note">Lifetime value per client: ${money(ltv)} (contribution ${money(g.price-g.serve)} × ${num(100/g.churn,1)} months). CAC counts your hours at the rate above. Red means below 3 : 1.</p>`; }
  if (id === "objections") { const rows = tbRows(id), p = practice != null && rows[practice];
    pre = `<div class="card lime"><h3 style="margin-top:0">Practice</h3>${p ? `<p class="kicker">The prospect says:</p><p class="score">"${esc(p[0])}"</p>
    <textarea id="pracAns" placeholder="Say your answer out loud first. Then type it here.">${esc(S.tools.pracAns||"")}</textarea>
    <div class="row" style="margin-top:8px"><button id="pracShow">Show model answer</button><button id="pracTutor">Ask the tutor to grade it</button><button class="pri" id="pracNext">Next objection</button></div><div id="pracModel" class="why" hidden><b>Behind it:</b> ${esc(p[1])}<br><b>Model:</b> ${esc(p[2])}</div>`
    : `<p>Get a random objection, answer it out loud with LAER, then compare to the model or have the tutor grade it.</p><button class="pri" id="pracNext">Start practice</button>`}</div>`; }
  if (id === "channels") { const g = chGlobals(), ltv = (g.price - g.serve) * (100 / g.churn), cr = tbRows(id).map(r => [r[0], +r[3] ? ((+r[1]||0) + (+r[2]||0) * g.rate) / +r[3] : NaN]).filter(r => Number.isFinite(r[1]));
    if (cr.length) post = VIZ.bars({title:"Cost to win one client, by channel", sub:`Under ${money(ltv / 3)} (LTV ÷ 3) is healthy. Channels with no clients yet aren't shown.`, fmt:"$", rows:cr.map(r => [r[0], r[1], r[1] > ltv / 3 ? {c:"var(--v2)"} : undefined]), legend:[["Under LTV ÷ 3","var(--g2)"],["Over LTV ÷ 3","var(--v2)"]]}); }
  if (id === "pipeline") { const rows = tbRows(id), open = rows.filter(r => r[1] !== "Won" && r[1] !== "Lost"), fc = open.reduce((a, r) => a + (+r[2]||0) * (+r[3]||0) / 100, 0), stages = TB.pipeline.cols[1][2];
    const cnt = stages.map(s => [s, rows.filter(r => r[1] === s).length]);
    post = `<div class="card"><p class="kicker">Weighted forecast of new monthly revenue</p><p class="score">${money(fc)}</p><p class="note">${open.length} open deals. Deals by stage: ${cnt.map(([s,n]) => s + " " + n).join(" · ")}. Use your own stage-to-win rates once you have 10 or more closed deals; until then, label chances as guesses.</p></div>`; }
  if (id === "tracker") post = `<p class="note">Status needs 10 or more leads before judging a campaign. Use the A/B test checker to compare two versions.</p>`;
  return `<h1>${T.title}</h1><p class="lede">${T.lede}</p>${pre}${tableHTML(id)}${post}<p class="saved" id="saveNote">${saveNote}</p>`;
}

/* call scorecard */
// Claude scores each call from Erik's notes, 1 to 4 per part (no self-scoring). Scores come back as S.cg["call:<id>"].
const SC = [["Agenda and permission","Set an agenda, asked permission, offered an honest 'not a fit'"],["Questions","11 to 14 questions, mostly problem and implication, few situation"],["Depth and cost","Went deep on 3 to 4 problems and the owner named a dollar or time cost"],["Listening","Talked less than half the time; summarized their words back"],["Objection and next step","Handled an objection with LAER; booked a dated next step"]];
function vScore() {
  const cur = S.tools.score || {}, all = !!String(cur.who || "").trim() && SC.some(([k]) => String(cur[k] || "").trim().length > 5);
  const cgc = c => window.__cs?.get("call:" + c.id), ctot = c => cgc(c)?.tot;
  const scored = S.calls.filter(c => ctot(c) != null);
  return `<h1>Call scorecard</h1><p class="lede">Right after each discovery call, real or role-play, write what happened in each part. Claude scores each part 1 to 4 (missing, weak, solid, excellent) from your notes, so you don't score yourself. 14 of 20 passes Level 1; 16 passes Level 3.</p>
  <div class="tool"><div class="fields">
   <label>Prospect or role-play<input data-sc="who" value="${esc(cur.who||"")}" placeholder="e.g. Scarborough plumber"></label>
   ${SC.map(([k, d]) => `<label>${k}<span class="hint">What a 4 looks like: ${d}</span><textarea data-sc="${k}" style="min-height:70px" placeholder="What you actually said and did, and how they responded">${esc(String(cur[k] || "").replace(/^[1-4]$/, ""))}</textarea></label>`).join("")}
   <label>What you'll do differently next call<textarea data-sc="note" style="min-height:80px">${esc(cur.note||"")}</textarea></label>
   <div class="row"><button class="pri" id="scSave" ${all?"":"disabled"}>Log and submit for scoring</button></div></div>
  <div class="result"><p class="kicker">How scoring works</p><p class="note">Write the call up while it's fresh, then log it. Claude reads your notes and scores each part within about 2 hours (8 AM to midnight). Scores show in the call log below.</p></div></div>
  <h2>Call log</h2>${S.calls.length?`<div class="scroll"><table class="t"><tr><th>Date</th><th>Prospect</th>${SC.map(s=>`<th>${s[0].split(" ")[0]}</th>`).join("")}<th>Total</th><th>Note</th><th></th></tr>
  ${S.calls.map((c, i) => `<tr><td>${esc(c.date)}</td><td>${esc(c.who)}</td>${SC.map(([k])=>`<td class="num">${cgc(c)?.scores?.[k] ?? (/^[1-4]$/.test(String(c[k])) ? '<span class="note">old self-score</span>' : "–")}</td>`).join("")}<td><b>${ctot(c) ?? (c.id && S.sub?.["call:" + c.id] ? '<span class="note">Scoring…</span>' : "–")}</b></td><td>${esc(c.note||"")}</td><td><button data-scdel="${i}" aria-label="Delete">✕</button></td></tr>`).join("")}</table></div>`:`<p class="note">No calls logged yet. The Level 1 proof is 5 real calls at 14 or better.</p>`}
  <p class="note">Calls Claude scored 14+: ${scored.filter(c=>ctot(c)>=14).length} of 5 needed for Level 1.</p>`;
}

/* ---------- router ---------- */
let cur = "";
/* ---------- floating tool window ---------- */
const toolView = k => FT[k] ? vFormTool(k) : GEN[k] ? vGen(k) : TB[k] ? vTable(k) : k === "scorecard" ? vScore() : "";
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
  const keep = cur === h ? window.scrollY : 0;
  $("#main").innerHTML = html; cur = h;
  rail(act); $("#rail").classList.remove("open");
  document.querySelectorAll(".bars[data-bars]").forEach(b => { const d = JSON.parse(b.dataset.bars);
    b.innerHTML = d.map(([l, v]) => `<div class="brow"><span>${l}</span><div class="btrack"><i style="width:${v}%"></i></div><span class="bval">${v}%</span></div>`).join(""); });
  tw.render();
  window.scrollTo(0, keep);
}
window.addEventListener("hashchange", route);

/* ---------- events ---------- */
const rerender = () => { const y = window.scrollY, a = document.activeElement, sel = a && a.dataset && Object.keys(a.dataset).length ? Object.entries(a.dataset).map(([k, v]) => `[data-${k.replace(/[A-Z]/g, c => "-" + c.toLowerCase())}="${CSS.escape(v)}"]`).join("") : "";
  route(); window.scrollTo(0, y); if (sel) { const el = document.querySelector(sel); if (el) el.focus(); } };
document.addEventListener("input", e => {
  const t = e.target, d = t.dataset;
  if (d.tool && d.k) { (S.tools[d.tool] ||= {})[d.k] = t.value; save(); drawForm(d.tool); }
  else if (d.gen) { (S.tools[d.gen] ||= {})[d.k] = t.value; save(); drawGen(d.gen); }
  else if (d.note) { S.notes[d.note] = t.value; save(); }
  else if (d.milenote) { (S.miles[d.milenote] ||= {}).note = t.value; save(); }
  else if (d.tb) { const [id, i, j] = d.tb.split("|"); const rows = tbRows(id); rows[i][j] = t.value; (S.tools[id] ||= {}).rows = rows; save(); }
  else if (t.id === "pracAns") { S.tools.pracAns = t.value; save(); }
  else if (d.sc) { (S.tools.score ||= {})[d.sc] = t.value; save(); const ok = !!String(S.tools.score.who || "").trim() && SC.some(([k]) => String(S.tools.score[k] || "").trim().length > 5); const btn = document.getElementById("scSave"); if (btn) btn.disabled = !ok; }
});
document.addEventListener("change", e => {
  const t = e.target, d = t.dataset;
  if (d.tb) { const [id, i, j] = d.tb.split("|"); const rows = tbRows(id); rows[i][j] = TB[id].cols[j][1] === "num" ? (+t.value || 0) : t.value; (S.tools[id] ||= {}).rows = rows; save(); if (TB[id].cols[j][1] === "num") rerender(); }
  else if (d.chg) { (S.tools.channelsG ||= {})[d.chg] = t.value; save(); rerender(); }
  else if (d.sc && d.sc !== "who" && d.sc !== "note") { (S.tools.score ||= {})[d.sc] = t.value; save(); const ok = !!String(S.tools.score.who || "").trim() && SC.some(([k]) => String(S.tools.score[k] || "").trim().length > 5); const btn = document.getElementById("scSave"); if (btn) btn.disabled = !ok; }
  else if (d.rub) { const [L, c] = d.rub.split("|"); (S.rubric[L] ||= {})[c] = t.value; save(); rerender(); }
  else if (d.mile) { const m = S.miles[d.mile] ||= {}; m.done = t.checked; m.date = t.checked ? new Date().toLocaleDateString("en-US", {month: "short", day: "numeric", year: "numeric"}) : ""; save(); rerender(); }
});
document.addEventListener("click", e => {
  const sbm = e.target.closest("[data-submit]");
  if (sbm) { const id = sbm.dataset.submit, txt = (S.notes[id] || "").trim(), m = document.getElementById("subMsg");
    if (txt.length < 15) { if (m) m.textContent = "Write your answer first, then submit."; return; }
    S.sub = S.sub || {}; S.sub[id] = {at: new Date().toISOString(), len: txt.length}; save();
    sbm.textContent = "Resubmit for grading"; if (m) m.textContent = "Submitted. Claude grades it within about 2 hours; see Get feedback in your Learning Desk."; return; }
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.dq !== undefined) { S.diag[b.dataset.dq] = +b.dataset.k; save(); rerender(); return; }
  if (b.id === "dreset") { if (diagDone()) (S.diagHist ||= []).push({d: new Date().toLocaleDateString("en-US", {month: "short", day: "numeric", year: "numeric"}), right: diagRes().right, total: C.diagnostic.length, ans: S.diag}); S.diag = {}; save(); route(); window.scrollTo(0, 0); return; }
  const q = b.closest(".q");
  if (q && b.classList.contains("opt") && q.dataset.a !== undefined) {
    if (q.dataset.answered) return; q.dataset.answered = "1";
    const a = +q.dataset.a, k = +b.dataset.k; q.dataset.right = k === a ? "1" : "0";
    q.querySelectorAll(".opt").forEach((o, i) => { if (i === a) o.classList.add("right"); else if (i === k) o.classList.add("wrong"); });
    q.querySelector(".why").hidden = false;
    const [key] = q.dataset.q.split("|");
    if (key.startsWith("quiz-")) {
      const id = key.slice(5), all = [...document.querySelectorAll("#quiz .q")];
      if (all.every(x => x.dataset.answered)) {
        const sc = all.filter(x => x.dataset.right === "1").length, tot = all.length, pass = sc / tot >= .75;
        S.quiz[id] = {score: sc, total: tot, first: S.quiz[id]?.first ?? Math.round(sc / tot * 100)}; if (pass) S.done[id] = true; save(); rail(id);
        $("#qscore").innerHTML = `${sc} of ${tot} · ${pass ? "Passed. This stop is complete." : "Below 75%. Review the lesson and"} <button id="retake">${pass?"Retake":"retake it"}</button>`;
      }
    }
    return;
  }
  if (b.id === "retake") { route(); return; }
  if (b.classList.contains("reset")) { const id = b.dataset.tool; delete S.tools[id]; if (id === "channels") delete S.tools.channelsG; save(); route(); return; }
  if (b.dataset.tbadd) { const id = b.dataset.tbadd, rows = tbRows(id); rows.push(TB[id].blank.slice()); (S.tools[id] ||= {}).rows = rows; save(); rerender(); return; }
  if (b.dataset.tbdel) { const [id, i] = b.dataset.tbdel.split("|"), rows = tbRows(id); rows.splice(+i, 1); (S.tools[id] ||= {}).rows = rows; save(); rerender(); return; }
  if (b.id === "pracNext") { const n = tbRows("objections").length; let r; do { r = Math.floor(Math.random() * n); } while (n > 1 && r === practice); practice = r; S.tools.pracAns = ""; save(); rerender(); return; }
  if (b.id === "pracShow") { $("#pracModel").hidden = false; return; }
  if (b.id === "pracTutor") { const p = tbRows("objections")[practice]; openTutor(`Grade my objection response using LAER (Listen, Acknowledge, Explore, Respond), 1 to 4 on each, then give one better version.\nObjection: "${p[0]}"\nMy response: ${$("#pracAns").value || "(blank)"}`); return; }
  if (b.id === "scSave") { const c = Object.assign({}, S.tools.score); c.id = Date.now().toString(36); c.date = new Date().toLocaleDateString("en-US", {month: "short", day: "numeric"}); S.calls.push(c); S.tools.score = {}; (S.sub ||= {})["call:" + c.id] = {at: new Date().toISOString(), len: JSON.stringify(c).length}; save(); rerender(); return; }
  if (b.dataset.scdel) { S.calls.splice(+b.dataset.scdel, 1); save(); rerender(); return; }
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
function openTutor(prefill) { $("#tutor").classList.add("open"); if (prefill) $("#tutorIn").value = prefill; $("#tutorIn").focus(); }
$("#tutorBtn").onclick = () => { if ($("#tutor").classList.contains("open")) $("#tutor").classList.remove("open"); else openTutor(); };
$("#tutorX").onclick = () => $("#tutor").classList.remove("open");
const addMsg = (cls, text) => { const d = document.createElement("div"); d.className = "msg " + cls; d.textContent = text; $("#tutorLog").appendChild(d); $("#tutorLog").scrollTop = 1e9; return d; };
$("#tutorForm").addEventListener("submit", async e => {
  e.preventDefault(); const q = $("#tutorIn").value.trim(); if (!q) return; $("#tutorIn").value = "";
  addMsg("me", q);
  if (!sample) { addMsg("ai", "The tutor isn't available in this view. Ask in the course thread instead."); return; }
  const h = (location.hash || "").slice(1), lid = fromSlug(h), ctx = lid ? `The learner is on lesson ${lid}: ${info(lid).title}.` : tw.k ? `The learner has the ${twName(tw.k)} tool open.` : "";
  const sys = `You are a demanding but kind sales and marketing coach inside a self-study course. The learner, Erik, is in Maine, USA, building an AI-assisted marketing service for local small businesses (likely trades such as HVAC and plumbing). ${ctx} Answer in plain language, under 180 words, with a concrete example or numbers when useful. If he asks you to role-play a prospect, stay in character as a realistic, busy, skeptical Maine business owner until he says stop, then score him. When grading, use the course's frameworks (SPIN, LAER, four forces, AIDA/PAS, value equation) and be specific. Never write fake reviews or testimonials, and flag any ad claim that would need proof under FTC rules. For legal specifics, give the general rule and say to confirm with the FTC or a lawyer.`;
  chat.push({role: "user", content: q});
  const msgs = chat.slice(-12); if (msgs[0].role !== "user") msgs.shift();
  msgs[0] = {role: "user", content: sys + "\n\n" + msgs[0].content};
  const el = addMsg("ai", "Thinking…");
  try { const r = await sample(msgs, {onText: ({text}) => { el.textContent = text; $("#tutorLog").scrollTop = 1e9; }, cache: false}); el.textContent = r.text; chat.push({role: "assistant", content: r.text}); }
  catch (err) { el.textContent = err?.code === "rate_limited" ? "Too many questions at once. Wait a minute and try again." : "The tutor couldn't answer just now."; chat.pop(); }
});

window.__app = {get S() { return S; }, save}; // for practice.js (practice items, time log)
route();
}
