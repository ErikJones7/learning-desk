{
const C = window.COURSE;
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money = (n, d = 0) => (n < 0 ? "−$" : "$") + Math.abs(n).toLocaleString("en-US", {minimumFractionDigits: d, maximumFractionDigits: d});
const num = (n, d = 1) => Number.isFinite(n) ? n.toLocaleString("en-US", {maximumFractionDigits: d}) : "–";
const pct = (n, d = 0) => Number.isFinite(n) ? (n * 100).toFixed(d) + "%" : "–";

/* ---------- state ---------- */
let S = {done:{}, quiz:{}, notes:{}, tools:{}, miles:{}, rubric:{}, hist:[]};
try { const l = JSON.parse(localStorage.getItem("boc-state") || "null"); if (l) S = Object.assign(S, l); } catch (e) {}
let db = null, saveT = null, saveNote = "Saved on this device";
// send any save still waiting when the page is left or hidden, so nothing typed in the last moment is lost
const flushSave = () => { if (!saveT || !db) return; clearTimeout(saveT); saveT = null; try { db.doc("progress/main").set(JSON.parse(JSON.stringify(S))); } catch (e) {} };
addEventListener("pagehide", flushSave); document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flushSave(); });
const save = () => {
  try { localStorage.setItem("boc-state", JSON.stringify(S)); } catch (e) {}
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

const TOOLS = [
 ["profit","Profit and break-even"],["unit","Unit economics"],["market","Market sizing"],["ideas","Idea scorer"],
 ["interview","Interview script"],["validate","Validation planner"],["pricing","Pricing"],["ai","AI opportunity finder"],
 ["cash","13-week cash forecast"],["three","Three-statement model"],["loan","Loan calculator"],["sop","SOP builder"],["time","Time budget"],["contract","Service agreement builder"],["contractor","Contractor math"]];

function rail(active) {
  const nx = nextId();
  let h = `<h4>Start</h4>
  <a href="#home" class="${active==="home"?"on":""}"><span class="dot done"></span>Home and route map</a>
  <a href="#diagnostic" class="${active==="diagnostic"?"on":""}"><span class="dot ${diagDone()?"done":"next"}"></span>Diagnostic${diagDone()?"":'<span class="tag">retake</span>'}</a>
  <a href="#outline" class="${active==="outline"?"on":""}"><span class="dot done"></span>Course outline</a>
  <a href="#capstones" class="${active==="capstones"?"on":""}"><span class="dot"></span>Capstones and milestones</a>`;
  for (const L of C.levels) {
    h += `<h4>Level ${L.n}: ${L.title}</h4>`;
    for (const id of L.lessons) {
      const i = info(id), st = S.done[id] ? "done" : id === nx ? "next" : isFull(id) ? "" : "lock";
      h += `<a href="#${slug(id)}" class="${active===id?"on":""}"><span class="dot ${st}"></span>${id.startsWith("AI")?"AI: ":id+" "}${esc(i.title)}${isFull(id)?"":'<span class="tag">outline</span>'}</a>`;
    }
  }
  h += `<h4>Tools</h4>` + TOOLS.map(([k, n]) => `<a href="#t-${k}" class="${active==="t-"+k?"on":""}">${n}</a>`).join("");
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
  const lines = C.levels.map(L => {
    const n = L.lessons.length, d = L.lessons.filter(id => S.done[id]).length;
    const stns = L.lessons.map(id => `<a class="stn ${S.done[id]?"done":id===nx?"next":""}" href="#${slug(id)}" title="${esc((id.startsWith("AI")?"AI: ":id+" ")+info(id).title)}" aria-label="${esc(info(id).title)}"></a>`).join("");
    return `<div class="lineRow"><div class="ln">Level ${L.n}: ${L.title}<small>${d} of ${n} stops</small></div>
     <div class="track"><span class="fill" style="width:calc(${n>1?Math.max(0,L.lessons.reduce((m,id,i)=>S.done[id]?i:m,-1))/(n-1):0}*(100% - 16px))"></span>${stns}</div></div>`;
  }).join("");
  return `<h1>Learn to own and run a business</h1>
  <p class="lede">You're building an AI-assisted marketing service for Maine businesses while you learn. Your diagnostic placed you at Level 1, starting with lesson 1.1.</p>
  ${nx ? `<div class="card lime next-card"><div><p class="kicker">Next stop · Level ${nL.n} · about ${C.lessons[nx]?.mins||45} min</p><h3>${nx.startsWith("AI")?"":nx+" "}${esc(ni.title)}</h3></div><a href="#${slug(nx)}"><button class="pri">Start lesson</button></a></div>` : `<div class="card lime"><h3>Every lesson is complete.</h3></div>`}
  <div class="map"><h2>Your route</h2><p>Four lines, ${order.length} stops. Click a station to open it.</p>${lines}
   <div class="legend"><span><i style="background:#e6f5c8"></i>Done</span><span><i style="background:#ff6f59"></i>Next</span><span><i style="border:3px solid rgba(230,245,200,.45)"></i>Ahead</span></div></div>
  <div class="grid2">
   <div class="card"><p class="kicker">Lessons done</p><div class="big">${done}<span style="font-size:20px"> / ${order.length}</span></div><p class="note">${fullCount} lessons are fully written now. Levels 2 to 4 show skills and assessments, plus add-on lessons 2.8 and 3.9. The rest get built as you finish Level 1.</p></div>
   <div class="card"><p class="kicker">Checkpoint average</p><div class="big">${Number.isFinite(avg)?pct(avg):"–"}</div><p class="note">Pass each checkpoint with 75% or more. Real-world milestones reached: ${miles} of 4.</p></div>
  </div>
  <h2>Tools</h2><div class="grid2">${TOOLS.map(([k,n])=>`<a href="#t-${k}" class="card" style="text-decoration:none;color:inherit;margin:0"><b>${n}</b></a>`).join("")}</div>
  <p class="saved" id="saveNote">${saveNote}</p>`;
}

const diagDone = () => C.diagnostic.every((_, i) => S.diag?.[i] !== undefined);
const diagRight = () => C.diagnostic.filter((d, i) => S.diag?.[i] === d.a).length;
const diagHistHTML = () => {
  const h = (S.diagHist || []).map(x => `${esc(x.d)}: ${x.right} of ${x.total}`);
  const w = C.diagnosticWritten ? [`Dec 5, 2026 (written, in the outline doc): ${C.diagnosticWritten.filter(r => r[2] === "Correct").length} of ${C.diagnosticWritten.length} fully right`] : [];
  const all = w.concat(h);
  return all.length ? `<p class="note"><b>Past attempts:</b> ${all.join(" · ")}</p>` : "";
};
function vDiag() {
  S.diag ||= {};
  const total = C.diagnostic.length, answered = Object.keys(S.diag).length, fin = diagDone();
  const qs = C.diagnostic.map((d, i) => {
    const a = S.diag[i], has = a !== undefined;
    return `<div class="q"><p class="kicker" style="font-weight:400">${i+1} of ${total} · ${d.area}</p><p>${d.q}</p>${[...d.o, "I don't know"].map((o, k) => `<button class="opt ${has&&k===d.a?"right":""} ${has&&k===a&&a!==d.a?"wrong":""}" data-bdq="${i}" data-k="${k}" ${has?"disabled":""}>${o}</button>`).join("")}${has?`<div class="why">${d.why} <a href="#${slug(d.l)}">Lesson ${d.l}</a></div>`:""}</div>`;
  }).join("");
  let res = "";
  if (fin) {
    const by = {}; C.diagnostic.forEach((d, i) => { const x = by[d.area] ||= {area: d.area, right: 0, n: 0, ls: new Set()}; x.n++; if (S.diag[i] === d.a) x.right++; else x.ls.add(d.l); });
    const right = diagRight(), gaps = Object.values(by).filter(x => x.right < x.n);
    const skim = [...new Set(C.diagnostic.map(d => d.l))].filter(l => C.diagnostic.every((d, i) => d.l !== l || S.diag[i] === d.a)).filter(isFull);
    res = `<div class="card lime"><p class="kicker">Your result</p><div class="big">${right} / ${total}</div>
    <p><b>${right >= 8 ? "Level 1 is mostly review. Skim the lessons below, do the practice and exercises, and take the Level 1 capstone early." : "Start at Level 1, lesson 1.1, and take each lesson in order."}</b></p>
    ${skim.length ? `<p>You can skim: ${skim.map(id => `<a href="#${slug(id)}">${id} ${esc(C.lessons[id].title)}</a>`).join(", ")}.</p>` : ""}
    ${gaps.length ? `<p>Focus on: ${gaps.map(x => x.area + " (" + [...x.ls].map(l => `<a href="#${slug(l)}">${l}</a>`).join(", ") + ")").join("; ")}.</p>` : ""}
    ${diagHistHTML()}<button id="bdreset">Retake the diagnostic</button></div>`;
  }
  return `<h1>Diagnostic</h1>
  <p class="lede">${fin ? "Retake it any time to see what's changed. Your past scores are kept." : `About 10 minutes, ${total} questions. Answer from what you know; "I don't know" is a useful answer. ${answered ? `${answered} of ${total} answered.` : ""}`}</p>
  ${fin ? res : diagHistHTML()}${qs}`;
}

function vOutline() {
  return `<h1>Course outline</h1>
  <p class="lede">Built backwards: each level lists the skills you'll perform, the assessment that proves each one, and the real-world result that proves the level. Lessons come last.</p>
  ${C.levels.map(L => `<div class="card"><h2 style="margin-top:0">Level ${L.n}: ${L.title}</h2><p class="note">${L.sub}</p>
   <div class="scroll"><table class="t"><tr><th>Stop</th><th>Skill you'll perform</th><th>Assessment that proves it</th><th>Time</th></tr>
   ${L.lessons.map(id => { const f = C.lessons[id], o = C.outlines[id], t = info(id).title; return `<tr><td><a href="#${slug(id)}">${id.startsWith("AI") ? "AI: " : id + " "}${esc(t)}</a>${f ? "" : ' <span class="note">(outline)</span>'}</td><td>${f ? f.skill : o[1]}</td><td>${f ? (f.exercise.prompt.replace(/<[^>]+>/g, "").split(". ")[0] + ".") : o[2]}</td><td>${f ? f.mins + " min" : "–"}</td></tr>`; }).join("")}
   </table></div>
   <p><b>Capstone:</b> ${L.capstone}</p><p class="note">Level checks: ${L.checks.join(" · ")}</p><p><b>Real-world proof:</b> ${L.proof}</p></div>`).join("")}`;
}

function vCaps() {
  const crit = ["Evidence","Numbers","Decisions","Application","Communication"];
  return `<h1>Capstones and real-world milestones</h1>
  <p class="lede">Each level ends with a capstone that Claude scores on 5 criteria, 1 to 4 points each. Pass with 15 of 20 and nothing below 2. Then prove it in the real world.</p>
  ${C.levels.map(L => {
    const r = S.rubric[L.id] || {}, tot = crit.reduce((a, c) => a + (+r[c] || 0), 0), all = crit.every(c => r[c]);
    const pass = all && tot >= 15 && crit.every(c => +r[c] >= 2);
    const m = S.miles[L.id] || {};
    return `<div class="card"><h2 style="margin-top:0">Level ${L.n}: ${L.title}</h2>
    <p><b>Capstone:</b> ${L.capstone}</p><p class="note">Level checks: ${L.checks.join(" · ")}</p>
    ${window.__cs ? window.__cs.cap(L.id, crit) : ""}
    <div class="card lime"><p><b>Real-world proof:</b> ${L.proof}</p>
    <label class="row"><input type="checkbox" style="width:24px;height:24px" data-mile="${L.id}" ${m.done?"checked":""}> Reached ${m.date ? "on " + esc(m.date) : ""}</label>
    <textarea data-milenote="${L.id}" placeholder="What happened? Who was the customer, what were the numbers?" style="min-height:80px;margin-top:8px">${esc(m.note||"")}</textarea></div></div>`;
  }).join("")}
  <p class="note">You don't score yourself. Write each capstone in Get feedback in your Learning Desk and submit it; Claude scores it against this rubric.</p>`;
}

function reviewQs(id) {
  const fulls = order.filter(o => isFull(o.id)).map(o => o.id), i = fulls.indexOf(id);
  const day = new Date().getDate();
  return [1, 3, 7].map(b => fulls[i - b]).filter(Boolean).map(pid => {
    const qz = C.lessons[pid].quiz; return {pid, q: qz[day % qz.length]};
  });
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
    <div class="card lime"><p>This lesson's full content (core idea, worked example, exercise, checkpoint) is built once you finish Level 1, so it can use your real numbers. Ask for it in the course thread any time if you want it sooner.</p></div>${nav}`;
  }
  const L = C.lessons[id], rv = reviewQs(id), qz = S.quiz[id];
  return `<p class="kicker">Level ${o.L.n}: ${o.L.title} · ${L.ai?'<span class="pill ai">AI track</span>':"Lesson "+id} · about ${L.mins} min${L.split?` <span class="note">(read ${L.split[0]} · practice ${L.split[1]} · exercise ${L.split[2]}${L.rw?" · plus real-world work":""})</span>`:""}<span class="ltime" data-lt="${id}"></span> ${L.skim?'· <span class="pill">Skim: you know most of this</span>':""}</p>
  <h1>${L.title}</h1>
  <div class="card lime"><b>Skill you'll perform:</b> ${L.skill}</div>
  ${rv.length ? `<div class="sec"><h2>Warm-up review</h2><p class="note">Spaced review from earlier lessons. Questions rotate daily.</p>${quizHTML(rv.map(r=>r.q), "rev-"+id)}</div>` : ""}
  <div class="sec"><h2>Core idea</h2>${L.core}</div>
  <div class="sec"><h2>Worked example</h2>${L.example}</div>
  <div class="sec" id="practice" data-l="${id}"></div>
  <div class="sec"><h2>Exercise: apply it to your business</h2><p>${L.exercise.prompt}</p>
   ${L.exercise.tool?`<p><a href="#t-${L.exercise.tool}"><button>Open the ${TOOLS.find(t=>t[0]===L.exercise.tool)[1]} tool</button></a></p>`:""}
   <textarea id="note" data-note="${id}" placeholder="Your work goes here. It saves as you type.">${esc(S.notes[id]||"")}</textarea>
   <div class="row" style="margin-top:8px;align-items:center;gap:10px"><button data-submit="${id}">${S.sub?.[id] ? "Resubmit for grading" : "Submit for grading"}</button><span class="note" id="subMsg" role="status">${S.sub?.[id] ? "Submitted " + new Date(S.sub[id].at).toLocaleDateString("en-US", {month: "short", day: "numeric"}) + ". Claude grades it within about 2 hours; see Get feedback in your Learning Desk." : "When it's ready, submit it and Claude grades it against the rubric."}</span></div>
   <p class="saved" id="saveNote">${saveNote}</p></div>
  <div class="sec"><h2>Checkpoint</h2><p class="note">Score 75% or more to complete this stop.${qz?` Last score: ${qz.score} of ${qz.total}.`:""}</p>
   <div id="quiz">${quizHTML(L.quiz, "quiz-"+id)}</div><p class="score" id="qscore"></p></div>
  <div class="sec"><h2>Sources</h2><ul>${L.sources.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join("")}</ul></div>
  ${nav}`;
}

/* ---------- tools ---------- */
const FT = {
 profit: {title:"Profit and break-even", lede:"How much each sale contributes, and how many sales cover your fixed costs.",
  f:[["price","Price per sale or per client per month ($)",800],["cogs","Cost to deliver one sale ($)",200],["fee","Card and other variable fees (%)",3],["fixed","Fixed costs per month ($)",1900],["units","Sales or clients per month",8]],
  c:v => {const cm=v.price-v.cogs-v.price*v.fee/100, be=v.fixed/cm, p=v.units*cm-v.fixed;
   return {label:"Monthly operating profit", big:money(p), bad:p<0, rows:[["Gross margin",pct((v.price-v.cogs)/v.price)],["Contribution per sale",money(cm)],["Contribution margin",pct(cm/v.price)],["Break-even sales per month",cm>0?num(Math.ceil(be),0):"Never"],["Annual operating profit",money(p*12)]], note:cm<=0?"Each sale loses money. Raise price or cut delivery cost.":`You need ${Math.ceil(be)} sales a month to cover ${money(v.fixed)} of fixed costs.`};}},
 unit: {title:"Unit economics", lede:"What one customer is worth, what they cost to win, and how fast you get it back.",
  f:[["price","Monthly price per customer ($)",800],["serve","Monthly cost to serve them ($)",224],["spend","Marketing spend in the period ($)",300],["hours","Hours of sales outreach",20],["rate","Value of your hour ($)",25],["won","New customers won",2],["churn","Monthly churn (%)",8]],
  c:v => {const cac=(v.spend+v.hours*v.rate)/v.won, cm=v.price-v.serve, life=100/v.churn, ltv=cm*life, r=ltv/cac;
   return {label:"LTV to CAC ratio", big:Number.isFinite(r)?num(r,1)+" : 1":"–", bad:r<3, rows:[["CAC (cost to win one)",money(cac)],["Monthly contribution",money(cm)],["Average lifetime",num(life,1)+" months"],["Lifetime value (LTV)",money(ltv)],["Payback period",num(cac/cm,1)+" months"]], note:r>=3?"Healthy by the common 3:1 rule of thumb. Test the churn and hours assumptions first.":"Below 3:1. Lower CAC, raise price, or cut churn."};}},
 market: {title:"Market sizing (bottom up)", lede:"Realistic revenue from the customers you can actually reach.",
  f:[["reach","Customers you can reach",600],["win","Expected win rate (%)",2],["price","Revenue per customer per month ($)",800],["months","Months paid per year",12]],
  c:v => {const c=v.reach*v.win/100, a=c*v.price*v.months;
   return {label:"Realistic annual revenue", big:money(a), rows:[["Customers won",num(c,1)],["Monthly revenue",money(a/v.months)]], note:"Maine has 160,215 small businesses, 125,923 with no employees (SBA Advocacy, 2025). Count only the ones you can actually contact."};}},
 pricing: {title:"Pricing", lede:"Three ways to set a price, side by side.",
  f:[["cost","Your cost to deliver ($)",224],["margin","Target gross margin (%)",70],["comp","Typical competitor price ($)",1200],["value","Value to the customer per month ($)",4000]],
  c:v => {const cp=v.cost/(1-v.margin/100), lo=v.value*.1, hi=v.value*.2;
   return {label:"Value-based range", big:money(lo)+"–"+money(hi).slice(1), rows:[["Cost-plus price",money(cp)],["Competitor price",money(v.comp)],["Value-based (10–20% of value)",money(lo)+" to "+money(hi)]], note:"Price near the value range when you can prove the result (e.g. 5 extra jobs a month). Cost-plus is the floor, never the target."};}},
 time: {title:"Time budget", lede:"Where your working hours go each week, and what each hour really earns (lesson 1.8).",
  f:[["total","Hours you can work on the business per week",15],["deliv","Client delivery hours",2],["sales","Sales and outreach hours",6],["admin","Admin hours",1],["learn","Course and learning hours",5],["rev","Business revenue per month ($)",800]],
  c:v => {const used=v.deliv+v.sales+v.admin+v.learn, left=v.total-used, hr=v.rev/(v.total*4.33), sp=v.sales/v.total;
   return {label:left<0?"Over-planned by":"Unplanned hours left", big:num(Math.abs(left),1)+" hrs", bad:left<0, rows:[["Share on sales",pct(sp)],["Share on admin",pct(v.admin/v.total)],["Revenue per working hour",money(hr,2)],["Hours per month",num(v.total*4.33,0)]], note:left<0?"You've planned more hours than you have. Cut admin first, then delivery scope.":sp<0.3?"Sales is under about a third of your time. Early on that usually slows growth.":"Sales has protected time. Block it on your calendar."};}},
 contractor: {title:"Contractor math", lede:"Whether handing a task to a contractor pays for itself (lesson 3.9).",
  f:[["rate","Contractor rate ($ per hour)",30],["hrs","Contractor hours per client per month",4],["clients","Clients covered",8],["yourHrs","Your hours per client per month on this task now",4],["salesShare","Freed hours you'll put into sales (%)",40],["winRate","New clients won per 10 sales hours",1.7],["price","Monthly price per new client ($)",800]],
  c:v => {const cost=v.rate*v.hrs*v.clients, freed=v.yourHrs*v.clients, sh=freed*v.salesShare/100, won=sh/10*v.winRate, gain=Math.floor(won)*v.price;
   return {label:"Monthly gain after contractor cost", big:money(gain-cost), bad:gain-cost<0, rows:[["Contractor cost per month",money(cost)],["Your hours freed per month",num(freed,0)],["Hours into sales",num(sh,0)],["New clients from that time",num(Math.floor(won),0)],["Hours back for you",num(freed-sh,0)]], note:"Win rate is a guess until your sales log (lesson 2.6) gives you a real one."};}},

 loan: {title:"Loan calculator", lede:"Monthly payment and true cost of borrowing.",
  f:[["amt","Loan amount ($)",15000],["apr","Interest rate (APR %)",11],["yrs","Term (years)",5]],
  c:v => {const r=v.apr/1200, n=v.yrs*12, p=r?v.amt*r/(1-(1+r)**-n):v.amt/n;
   return {label:"Monthly payment", big:money(p,2), rows:[["Total paid",money(p*n)],["Total interest",money(p*n-v.amt)]], note:"Compare against the monthly profit the loan will produce. SBA-backed loans are covered in Level 4."};}}
};

function fVals(id) { const st = S.tools[id] || {}; const v = {}; for (const [k,,d] of FT[id].f) v[k] = st[k] ?? d; return v; }
function vFormTool(id) {
  const T = FT[id], v = fVals(id);
  return `<h1>${T.title}</h1><p class="lede">${T.lede}</p><div class="tool"><div class="fields">
  ${T.f.map(([k,l]) => `<label>${l}<input id="f-${k}" type="number" step="any" inputmode="decimal" data-tool="${id}" data-k="${k}" value="${esc(v[k])}"></label>`).join("")}
  <div class="row"><button id="reset" data-tool="${id}">Reset to example</button></div><p class="note">Starts with the marketing service example. Your numbers save automatically.</p></div>
  <div class="result" id="res"></div></div>`;
}
/* live charts for form tools: redrawn from your inputs on every change */
const FTVIZ = {
 profit: v => { const cm = v.price - v.cogs - v.price * v.fee / 100, be = cm > 0 ? v.fixed / cm : NaN, N = Math.min(400, Math.max(4, Math.ceil(Math.max(v.units * 1.4, (be || 0) * 2)))), st = Math.max(1, Math.round(N / 40)), pts = [];
  for (let n = 0; n <= N; n += st) pts.push([n, n * cm - v.fixed]);
  return VIZ.line({title:"Monthly profit at each sales level", sub:"Where the line crosses zero is break-even.", h:220, x:{t:"Sales per month", fmt:"n"}, y:{fmt:"$", tick:"$k"},
   series:[{n:"Operating profit", pts}], refs:[{y:0, t:""}], marks:[...(be > 0 && be <= N ? [{x:be, t:"Break-even " + num(be, 1)}] : []), {x:Math.min(v.units, N), t:"You: " + num(v.units, 0)}]}); },
 unit: v => { const cac = (v.spend + v.hours * v.rate) / v.won, ltv = (v.price - v.serve) * (100 / v.churn);
  return Number.isFinite(cac) && Number.isFinite(ltv) ? VIZ.bars({title:"Lifetime value vs cost to win", fmt:"$", rows:[["CAC", cac],["3× CAC floor", 3 * cac],["LTV", ltv]]}) : ""; },
 pricing: v => VIZ.bars({title:"Your price options side by side", sub:"Cost-plus is the floor; value-based is the target when you can prove results.", fmt:"$", rows:[["Cost-plus floor", v.cost / (1 - v.margin / 100)],["Competitor", v.comp],["Value-based low (10%)", v.value * .1],["Value-based high (20%)", v.value * .2]]}),
 time: v => { const left = v.total - v.deliv - v.sales - v.admin - v.learn;
  return VIZ.stack({title:"Your week", fmt:x => num(x, 1) + " h", rows:[{label:"", parts:[["Sales", v.sales],["Learning", v.learn],["Delivery", v.deliv],["Admin and review", v.admin],["Unplanned", Math.max(0, left)]]}]}); },
 contractor: v => { const cost = v.rate * v.hrs * v.clients, won = Math.floor(v.yourHrs * v.clients * v.salesShare / 100 / 10 * v.winRate), gain = won * v.price;
  return VIZ.waterfall({title:"Contractor cost vs what the freed time earns", fmt:"$", rows:[["Revenue from " + won + " new client" + (won === 1 ? "" : "s"), gain, "total"],["Contractor cost", -cost],["Monthly gain", gain - cost, "total"]]}); },
 loan: v => { const r = v.apr / 1200, n = v.yrs * 12, p = r ? v.amt * r / (1 - (1 + r) ** -n) : v.amt / n;
  return Number.isFinite(p) && n > 0 ? VIZ.stack({title:"What you pay back in total", fmt:"$", rows:[{label:"", parts:[["Principal", v.amt],["Interest", p * n - v.amt]]}]}) : ""; }
};
function drawForm(id) {
  const v = fVals(id); for (const k in v) v[k] = +v[k];
  const r = FT[id].c(v);
  let viz = ""; try { viz = FTVIZ[id] ? FTVIZ[id](v) : ""; } catch (e) {}
  $("#res").innerHTML = `<p class="kicker">${r.label}</p><div class="big ${r.bad?"bad":""}">${r.big}</div><div class="rlist">${r.rows.map(([a,b])=>`<span>${a}</span><b>${b}</b>`).join("")}</div>${viz}${r.note?`<p class="note">${r.note}</p>`:""}`;
}

/* table tools */
const IDEA_DEF = [["AI follow-up for contractors",5,4,3,5,4],["Google reviews service",4,3,3,5,5],["Vacation rental turnovers",4,4,2,4,3],["Maine-made products online",2,3,3,2,3],["Retail arbitrage",1,3,2,3,5]];
function vIdeas() {
  const rows = S.tools.ideas || IDEA_DEF;
  // Claude scores each idea 1 to 5 on the five filters (no self-scoring); scores come back by idea name
  const CSK = "tool:ideas", cg = window.__cs?.get(CSK)?.rows || {};
  const sorted = rows.map((r, i) => { const c = cg[r[0]]; return {r, i, c, t: c ? c.reduce((a, b) => a + (+b || 0), 0) : -1}; }).sort((a, b) => b.t - a.t);
  return `<h1>Idea scorer</h1><p class="lede">List your ideas and a line on each: who it's for and what they'd pay for. Claude scores each one 1 to 5 on the five filters from lesson 1.3 (pain, pay, edge, cost, speed), so the scores aren't your own guesses. Your top 3 go to interviews.</p>
  <div class="scroll"><table class="t grid13"><tr><th>Idea</th><th>Pain</th><th>Pay</th><th>Edge</th><th>Cost</th><th>Speed</th><th>Total</th><th></th></tr>
  ${sorted.map(({r, i, t}, n) => `<tr><td><input style="width:240px;text-align:left" data-idea="${i}|0" value="${esc(r[0])}"></td>${[0,1,2,3,4].map(j=>`<td class="num">${window.__cs ? window.__cs.cell(CSK, r[0], j) : "–"}</td>`).join("")}<td class="num"><b>${t < 0 ? "–" : t}</b>${n<3?' <span class="pill coral">top</span>':""}</td><td><button data-idel="${i}" aria-label="Delete idea">Delete</button></td></tr>`).join("")}
  </table></div><div class="row"><button class="pri" id="iadd">Add idea</button><button id="ireset">Reset to example</button></div>${window.__cs ? window.__cs.btn(CSK, "Submit ideas for Claude to score") : ""}`;
}
const AI_DEF = [["Draft weekly social posts for clients",6,5,4,2],["Text back missed calls with booking link",3,5,5,2],["Summarize customer interview notes",2,4,3,1],["Categorize business expenses",1,5,5,3],["Write monthly client results report",4,4,4,2],["Answer routine client questions",2,4,3,3],["Find and list new local leads",3,4,4,1],["Send invoices and payment reminders",1,5,5,4]];
function aiRung(r) { const [, , rep, rules, risk] = r.map(Number); if (risk >= 4) return "Rung 2 only: draft, you approve"; if (rep >= 4 && rules >= 4) return "Start rung 2, aim for rung 4"; return "Rung 2: draft and approve"; }
function vAI() {
  const rows = S.tools.ai || AI_DEF;
  // hours are Erik's own count; repetitive, rule-based and risk are scored 1 to 5 by Claude (no self-scoring)
  const CSK = "tool:ai", cg = window.__cs?.get(CSK)?.rows || {};
  const sc = rows.map((r, i) => { const h = +r[1] || 0, c = cg[r[0]]; if (!c) return {r, i, fit: null, pri: -1}; const [rep, rules, risk] = c.map(Number); const fit = (rep + rules + (6 - risk)) / 15; return {r: [r[0], h, rep, rules, risk], i, fit, pri: fit * h}; }).sort((a, b) => b.pri - a.pri);
  const saved = sc.filter(x => x.fit != null).slice(0, 2).reduce((a, x) => a + x.fit * (+x.r[1]) * .6, 0);
  return `<h1>AI opportunity finder</h1><p class="lede">List recurring tasks with the hours a week each takes. Claude rates how repetitive, rule-based and risky each one is (1 to 5), so you don't have to guess. Repetitive and rule-based tasks with low risk are the best agent jobs.</p>
  <div class="tool" style="grid-template-columns:minmax(0,2fr) minmax(0,1fr)"><div class="scroll"><table class="t grid13"><tr><th>Task</th><th>Hrs/wk</th><th>Repetitive</th><th>Rule-based</th><th>Risk if wrong</th><th>Fit</th><th>Start at</th><th></th></tr>
  ${sc.map(({r, i, fit}, n) => `<tr><td><input style="width:220px;text-align:left" data-ai="${i}|0" value="${esc(r[0])}"></td><td><input type="number" min="0" max="80" step="0.5" style="width:58px" data-ai="${i}|1" value="${esc(r[1])}"></td>${[0,1,2].map(j=>`<td class="num">${window.__cs ? window.__cs.cell(CSK, r[0], j) : "–"}</td>`).join("")}<td class="num"><b>${fit == null ? "–" : pct(fit)}</b>${fit != null && n<2?' <span class="pill coral">top</span>':""}</td><td>${fit == null ? '<span class="note">After Claude scores it</span>' : aiRung(r)}</td><td><button data-adel="${i}">Delete</button></td></tr>`).join("")}
  </table></div><div class="result"><p class="kicker">Hours a week your top 2 could free</p><div class="big">${num(saved,1)}</div><p class="note">Assumes an agent handles about 60% of a well-suited task, with you approving its output. Never let an agent move money, sign, or file taxes on its own (lesson AI1).</p></div></div>
  <div class="row"><button class="pri" id="aadd">Add task</button><button id="areset">Reset to example</button></div>${window.__cs ? window.__cs.btn("tool:ai", "Submit tasks for Claude to score") : ""}`;
}

const CASH_ROWS = [["in","Client payments",[0,1600,0,800,1600,0,2400,800,1600,0,2400,800,2400]],["in","Other income",[0,0,0,0,0,0,0,0,0,0,0,0,0]],["out","Contractors",[0,300,0,150,300,0,450,150,300,0,450,150,450]],["out","Software and tools",[120,0,0,0,120,0,0,0,120,0,0,0,120]],["out","Insurance",[100,0,0,0,100,0,0,0,100,0,0,0,100]],["out","Ads and marketing",[75,75,75,75,75,75,75,75,75,75,75,75,75]],["out","Owner pay",[0,0,375,0,375,0,375,0,375,0,375,0,375]],["out","Tax set-aside",[0,0,0,0,0,0,0,600,0,0,0,0,0]]];
function cashData() { const st = S.tools.cash || {}; return {start: st.start ?? 1500, rows: st.rows || CASH_ROWS.map(r => [r[0], r[1], r[2].slice()])}; }
function vCash() {
  const d = cashData(); let bal = d.start; const ends = [];
  for (let w = 0; w < 13; w++) { for (const r of d.rows) bal += (r[0] === "in" ? 1 : -1) * (+r[2][w] || 0); ends.push(bal); }
  const lo = Math.min(...ends), lw = ends.indexOf(lo) + 1, mx = Math.max(...ends.map(Math.abs), 1);
  return `<h1>13-week cash flow forecast</h1><p class="lede">Cash in, cash out, and your balance each week. The lowest week is the one to plan for.</p>
  <div class="grid2"><div class="card lime"><p class="kicker">Lowest balance, week ${lw}</p><div class="big ${lo<0?"bad":""}">${money(lo)}</div><p class="note">${lo<0?"You run out of cash. Move a payment, bill in advance, or add a credit line before then.":"You stay above zero all 13 weeks."}</p></div>
  <div>${VIZ.line({title:"Ending cash by week", sub:"Redraws as you change the table below.", h:220, x:{t:"Week", fmt:"n"}, y:{fmt:"$", tick:"$k"}, area:true,
   series:[{n:"Ending cash", pts:ends.map((e, i) => [i + 1, e])}], refs:[{y:0, t:"$0"}], marks:[{x:lw, t:"Lowest: week " + lw}]})}</div></div>
  <label class="fields" style="max-width:260px"><span style="font-weight:600;font-size:14px">Starting cash ($)</span><input type="number" id="cstart" value="${esc(d.start)}"></label>
  <div class="scroll"><table class="t grid13"><tr><th>Week</th>${ends.map((_, i) => `<th>${i+1}</th>`).join("")}</tr>
  ${d.rows.map((r, i) => `<tr><td>${r[0]==="in"?"+ ":"− "}${esc(r[1])}</td>${r[2].map((x, w) => `<td><input type="number" data-cash="${i}|${w}" value="${esc(x)}"></td>`).join("")}</tr>`).join("")}
  <tr><td><b>Ending cash</b></td>${ends.map(e => `<td class="num ${e<0?"neg":""}"><b>${money(e)}</b></td>`).join("")}</tr></table></div>
  <div class="row"><button id="creset">Reset to example</button></div><p class="note">Example: a new marketing service landing clients through the quarter. Update it every Monday with real numbers and note forecast vs actual.</p>`;
}

const THREE_F = [["cash0","Starting cash ($)",1500],["invest","Owner investment, month 1 ($)",2000],["clients0","Clients at start",0],["newc","New clients per month",1],["churn","Monthly churn (%)",8],["price","Price per client per month ($)",800],["cogsP","Cost to serve (% of revenue)",28],["fixed","Fixed costs per month ($)",1900],["capex","Equipment bought, month 1 ($)",1800],["life","Equipment life (months)",36],["dso","Days to collect (0 or 30)",0],["tax","Tax set-aside (% of profit)",25]];
function vThree() {
  const st = S.tools.three || {}, v = {}; for (const [k,,d] of THREE_F) v[k] = +(st[k] ?? d);
  let cash = v.cash0, ar = 0, equip = 0, taxPay = 0, re = 0, paidIn = 0, cl = v.clients0; const m = [];
  for (let i = 1; i <= 12; i++) {
    cl = cl * (1 - v.churn / 100) + v.newc;
    const rev = Math.round(cl) * v.price, cogs = rev * v.cogsP / 100, dep = i === 1 ? 0 : 0;
    if (i === 1) equip += v.capex;
    const depn = v.capex / v.life; equip -= depn;
    const ebt = rev - cogs - v.fixed - depn, tax = Math.max(0, ebt * v.tax / 100), ni = ebt - tax;
    const ar1 = v.dso >= 30 ? rev : 0, dAR = ar1 - ar; ar = ar1;
    let taxPaid = 0; taxPay += tax; if (i % 3 === 0) { taxPaid = taxPay; taxPay = 0; }
    const inv = i === 1 ? v.invest : 0; paidIn += inv;
    const cfo = ni + depn - dAR + (tax - taxPaid), cfi = i === 1 ? -v.capex : 0, cff = inv;
    cash += cfo + cfi + cff; re += ni;
    const assets = cash + ar + equip, le = taxPay + v.cash0 + paidIn + re;
    m.push({i, cl: Math.round(cl), rev, cogs, gp: rev - cogs, fixed: v.fixed, depn, ebt, tax, ni, cfo, cfi, cff, cash, ar, equip, assets, taxPay, eq: v.cash0 + paidIn + re, le, ok: Math.abs(assets - le) < 0.5});
  }
  const be = m.find(x => x.ni > 0), allOk = m.every(x => x.ok);
  const R = (lab, f, b) => `<tr><td>${b?"<b>"+lab+"</b>":lab}</td>${m.map(x => {const n = f(x); return `<td class="num ${n<0?"neg":""}">${b?"<b>":""}${money(n)}${b?"</b>":""}</td>`;}).join("")}</tr>`;
  return `<h1>Three-statement model</h1><p class="lede">Profit, what you own, and cash, linked month by month for a year. Change any input and all three statements update.</p>
  <div class="tool"><div class="fields">${THREE_F.map(([k,l]) => `<label>${l}<input type="number" step="any" data-three="${k}" value="${esc(v[k])}"></label>`).join("")}<div class="row"><button id="treset">Reset to example</button></div></div>
  <div class="result"><p class="kicker">First profitable month</p><div class="big ${be?"":"bad"}">${be?"Month "+be.i:"None yet"}</div><div class="rlist"><span>Clients at month 12</span><b>${m[11].cl}</b><span>Year-one net income</span><b>${money(m.reduce((a,x)=>a+x.ni,0))}</b><span>Cash at month 12</span><b>${money(m[11].cash)}</b><span>Lowest cash</span><b>${money(Math.min(...m.map(x=>x.cash)))}</b><span>Balance sheet balances</span><b>${allOk?"Yes, every month":"No"}</b></div><p class="note">If lowest cash dips below zero, you need more starting money or faster collections before you launch. Taxes accrue monthly and are paid every 3 months, so cash and profit differ (lesson 3.3).</p></div></div>
  <h2>Income statement</h2><div class="scroll"><table class="t grid13"><tr><th>Month</th>${m.map(x=>`<th>${x.i}</th>`).join("")}</tr>${R("Revenue",x=>x.rev)}${R("Cost to serve",x=>-x.cogs)}${R("Gross profit",x=>x.gp,1)}${R("Fixed costs",x=>-x.fixed)}${R("Depreciation",x=>-x.depn)}${R("Profit before tax",x=>x.ebt)}${R("Tax set-aside",x=>-x.tax)}${R("Net income",x=>x.ni,1)}</table></div>
  <h2>Balance sheet (end of month)</h2><div class="scroll"><table class="t grid13"><tr><th>Month</th>${m.map(x=>`<th>${x.i}</th>`).join("")}</tr>${R("Cash",x=>x.cash)}${R("Accounts receivable",x=>x.ar)}${R("Equipment, net",x=>x.equip)}${R("Total assets",x=>x.assets,1)}${R("Taxes payable",x=>x.taxPay)}${R("Owner's equity",x=>x.eq)}${R("Liabilities + equity",x=>x.le,1)}</table></div>
  <h2>Cash flow statement</h2><div class="scroll"><table class="t grid13"><tr><th>Month</th>${m.map(x=>`<th>${x.i}</th>`).join("")}</tr>${R("From operations",x=>x.cfo)}${R("From investing",x=>x.cfi)}${R("From financing",x=>x.cff)}${R("Net change in cash",x=>x.cfo+x.cfi+x.cff,1)}</table></div>`;
}

const GEN = {
 interview: {title:"Interview script", lede:"A customer discovery script that asks about past behavior, not opinions (lesson 1.4).",
  f:[["who","Who you're interviewing","owners of small contracting businesses (roofing, plumbing, HVAC)"],["topic","Problem area","getting new jobs and following up with leads"],["mins","Interview length (minutes)","20"]],
  g:v => `CUSTOMER INTERVIEW SCRIPT
For: ${v.who}
Topic: ${v.topic} · About ${v.mins} minutes

OPEN (1 min)
"Thanks for your time. I'm researching how ${v.who} handle ${v.topic}. I'm not selling anything today. I just want to learn how you do it now."

THEIR WORLD (5 min)
1. Walk me through a normal week. Where does ${v.topic} fit in?
2. Who handles it? How many hours a week does it take?

THE LAST TIME (8 min)
3. Tell me about the last time ${v.topic} went badly. What happened?
4. What did it cost you, in money, time, or lost customers?
5. What have you tried to fix it? What did that cost? Why did you stop or keep going?
6. If you could wave a wand, what would be different?

MONEY AND PRIORITY (4 min)
7. What do you spend on this today, per month?
8. Where does this rank against your other problems this year?

CLOSE (2 min)
9. Who else should I talk to about this?
10. Could I follow up if I build something that helps?

AFTER THE CALL, WRITE DOWN
- Exact words they used for the pain
- Money or time they already spend
- Any commitment: intro, follow-up, pilot, deposit
- Compliments don't count as evidence`},
 validate: {title:"Validation planner", lede:"Set the pass bar before you test (lesson 1.7).",
  f:[["cust","Customer","Southern Maine contractors"],["offer","Offer","30-day missed-call follow-up pilot"],["price","Price","$300"],["how","Test method","50 calls, emails, and visits from a Google Maps list"],["pass","Pass: at least","3 paid pilots"],["chg","Change and retest if","1 to 2 paid pilots"],["dl","Deadline","December 31"]],
  g:v => `VALIDATION TEST PLAN
Hypothesis: ${v.cust} will pay ${v.price} for ${v.offer}.
Method: ${v.how}
Deadline: ${v.dl}

DECISION RULES (set before starting)
Go:     ${v.pass}
Change: ${v.chg} → change one thing (customer, offer, or price) and retest
Stop:   fewer than that → pivot or drop the idea

RESULTS LOG
Contacts made:
Conversations:
Paid commitments:
Decision:`},
 contract: {title:"Service agreement builder", lede:"A first draft of your client agreement, built from the checklist in lesson 2.8. Not legal advice: have it reviewed once by a Maine attorney.",
  f:[["prov","Your business (LLC) name","Pine Coast Marketing LLC"],["client","Client business name","Sample Roofing Co."],["scope","Services included","Up to 12 social posts per month on Facebook and Instagram; review requests sent to every customer Client provides; replies to missed calls using Client's approved text"],["excl","Not included","Paid ads, website changes, photography"],["fee","Monthly fee","$800"],["notice","Days' notice to end","30"],["cap","Liability cap","fees paid in the 3 months before the claim"]],
  g:v => `CLIENT SERVICE AGREEMENT (DRAFT)
Between ${v.prov} ("Provider") and ${v.client} ("Client").

1. SERVICES. Provider will deliver: ${v.scope}. Not included unless agreed in writing: ${v.excl}.
2. FEES. Client pays ${v.fee} per month, billed in advance on the 1st by card or ACH on file. Payments over 10 days late incur a late fee and Provider may pause work until paid.
3. TERM. Month to month. Either party may end this agreement with ${v.notice} days' written notice.
4. CLIENT DUTIES. Client provides account access, information, and approvals on time. Provider publishes content only after Client approval.
5. REVIEWS AND TEXTS. Review requests go to all customers, never filtered by expected rating. No fake, paid-for-sentiment, or AI-written reviews. Marketing texts go only to people who gave prior written consent, and every opt-out is honored.
6. OWNERSHIP. On payment, Client owns content created for Client. Provider keeps its templates, tools, and methods.
7. CONFIDENTIALITY AND DATA. Each party protects the other's confidential information. Provider uses Client data only to deliver the services, does not enter customer data into third-party AI tools without Client consent, and removes access when this agreement ends.
8. NO GUARANTEE. Provider does not guarantee specific results, rankings, leads, or revenue.
9. LIABILITY. Provider's total liability is limited to ${v.cap}.
10. CLIENT WARRANTIES. Client's claims, offers, and supplied materials are accurate and Client has the right to use them.
11. LAW. This agreement is governed by the laws of the State of Maine.

Signed: ______________ (Provider)   Date: ________
Signed: ______________ (Client)     Date: ________`},
 sop: {title:"SOP builder", lede:"Turn a task into written steps someone else can follow (lesson 3.6).",
  f:[["name","Process name","Onboard a new client"],["trigger","Starts when","A client pays the first invoice"],["owner","Owner","Account manager"],["tools","Tools","CRM, shared drive, scheduling link"],["steps","Steps (one per line)","Send welcome email from template\nBook 30-minute kickoff call\nCollect logins for Google Business Profile and social accounts\nAdd client to CRM and content calendar\nSet up missed-call text-back with approved script\nSend first-week plan within 2 business days"],["check","Quality check","Client confirms kickoff and first posts are approved within 7 days"],["ai","AI help allowed","Agent drafts welcome email and first-week plan; human approves before sending"]],
  g:v => `STANDARD OPERATING PROCEDURE
${v.name.toUpperCase()}
Owner: ${v.owner}
Trigger: ${v.trigger}
Tools: ${v.tools}

STEPS
${String(v.steps).split("\n").filter(Boolean).map((s, i) => `${i + 1}. ${s}`).join("\n")}

QUALITY CHECK
${v.check}

AI AGENT USE
${v.ai}

Version 1 · Review every 90 days or when a step changes`}
};
function vGen(id) {
  const T = GEN[id], st = S.tools[id] || {};
  return `<h1>${T.title}</h1><p class="lede">${T.lede}</p><div class="tool"><div class="fields">
  ${T.f.map(([k,l,d]) => `<label>${l}${k==="steps"?`<textarea data-gen="${id}" data-k="${k}">${esc(st[k]??d)}</textarea>`:`<input data-gen="${id}" data-k="${k}" value="${esc(st[k]??d)}">`}</label>`).join("")}
  <div class="row"><button id="greset" data-tool="${id}">Reset to example</button></div></div>
  <div><pre class="out" id="gout"></pre><div class="row"><button class="pri" id="gcopy">Copy</button><span class="saved" id="gmsg"></span></div></div></div>`;
}
function drawGen(id) { const T = GEN[id], st = S.tools[id] || {}, v = {}; for (const [k,,d] of T.f) v[k] = st[k] ?? d; $("#gout").textContent = T.g(v); }

/* ---------- router ---------- */
let cur = "";
/* ---------- floating tool window ---------- */
const toolView = k => FT[k] ? vFormTool(k) : GEN[k] ? vGen(k) : k === "ideas" ? vIdeas() : k === "ai" ? vAI() : k === "cash" ? vCash() : k === "three" ? vThree() : "";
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
  else if (h.startsWith("l-") && fromSlug(h)) { act = fromSlug(h); html = vLesson(act); } else { act = "home"; html = vHome(); }
  const scrollKeep = cur === h ? window.scrollY : 0;
  $("#main").innerHTML = html; cur = h;
  rail(act); $("#rail").classList.remove("open");
  document.querySelectorAll(".bars[data-bars]").forEach(b => {
    const d = JSON.parse(b.dataset.bars);
    b.innerHTML = d.map(([l, v]) => `<div class="brow"><span>${l}</span><div class="btrack"><i style="width:${v}%"></i></div><span class="bval">${v}%</span></div>`).join("");
  });
  tw.render();
  window.scrollTo(0, scrollKeep);
}
window.addEventListener("hashchange", route);

/* ---------- events ---------- */
const rerender = () => { const y = window.scrollY, a = document.activeElement, id = a && a.dataset ? Object.entries(a.dataset).map(e => e.join("=")).join("&") : ""; route(); window.scrollTo(0, y);
  if (id) { const sel = Object.entries(a.dataset).map(([k, v]) => `[data-${k.replace(/[A-Z]/g, c => "-" + c.toLowerCase())}="${v}"]`).join(""); const el = document.querySelector(sel); if (el) { el.focus(); try { const l = el.value.length; el.setSelectionRange?.(l, l); } catch (e) {} } } };
document.addEventListener("input", e => {
  const t = e.target, d = t.dataset;
  if (d.tool && d.k) { (S.tools[d.tool] ||= {})[d.k] = t.value; save(); drawForm(d.tool); }
  else if (d.gen) { (S.tools[d.gen] ||= {})[d.k] = t.value; save(); drawGen(d.gen); }
  else if (d.note) { S.notes[d.note] = t.value; save(); }
  else if (d.milenote) { (S.miles[d.milenote] ||= {}).note = t.value; save(); }
});
document.addEventListener("change", e => {
  const t = e.target, d = t.dataset;
  if (d.idea) { const rows = S.tools.ideas ||= IDEA_DEF.map(r => r.slice()); const [i, c] = d.idea.split("|"); rows[i][c] = c === "0" ? t.value : Math.max(1, Math.min(5, +t.value || 1)); save(); rerender(); }
  else if (d.ai) { const rows = S.tools.ai ||= AI_DEF.map(r => r.slice()); const [i, c] = d.ai.split("|"); rows[i][c] = c === "0" ? t.value : +t.value || 0; save(); rerender(); }
  else if (d.cash) { const cd = cashData(); const [i, w] = d.cash.split("|"); cd.rows[i][2][w] = +t.value || 0; S.tools.cash = cd; save(); rerender(); }
  else if (t.id === "cstart") { const cd = cashData(); cd.start = +t.value || 0; S.tools.cash = cd; save(); rerender(); }
  else if (d.three) { (S.tools.three ||= {})[d.three] = t.value; save(); rerender(); }
  else if (d.rub) { const [L, c] = d.rub.split("|"); (S.rubric[L] ||= {})[c] = t.value; save(); rerender(); }
  else if (d.mile) { const m = S.miles[d.mile] ||= {}; m.done = t.checked; const n = new Date(); m.date = t.checked ? n.toLocaleDateString("en-US", {month: "short", day: "numeric", year: "numeric"}) : ""; save(); rerender(); }
});
document.addEventListener("click", e => {
  const sbm = e.target.closest("[data-submit]");
  if (sbm) { const id = sbm.dataset.submit, txt = (S.notes[id] || "").trim(), m = document.getElementById("subMsg");
    if (txt.length < 15) { if (m) m.textContent = "Write your answer first, then submit."; return; }
    S.sub = S.sub || {}; S.sub[id] = {at: new Date().toISOString(), len: txt.length}; save();
    sbm.textContent = "Resubmit for grading"; if (m) m.textContent = "Submitted. Claude grades it within about 2 hours; see Get feedback in your Learning Desk."; return; }
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.bdq !== undefined) { (S.diag ||= {})[b.dataset.bdq] = +b.dataset.k; save(); rerender(); return; }
  if (b.id === "bdreset") { (S.diagHist ||= []).push({d: new Date().toLocaleDateString("en-US", {month: "short", day: "numeric", year: "numeric"}), right: diagRight(), total: C.diagnostic.length, ans: S.diag}); S.diag = {}; save(); route(); window.scrollTo(0, 0); return; }
  const q = b.closest(".q");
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
  if (b.id === "reset") { delete S.tools[b.dataset.tool]; save(); route(); }
  if (b.id === "greset") { delete S.tools[b.dataset.tool]; save(); route(); }
  if (b.id === "ireset") { delete S.tools.ideas; save(); route(); }
  if (b.id === "areset") { delete S.tools.ai; save(); route(); }
  if (b.id === "creset") { delete S.tools.cash; save(); route(); }
  if (b.id === "treset") { delete S.tools.three; save(); route(); }
  if (b.id === "iadd") { (S.tools.ideas ||= IDEA_DEF.map(r => r.slice())).push(["New idea",3,3,3,3,3]); save(); route(); }
  if (b.id === "aadd") { (S.tools.ai ||= AI_DEF.map(r => r.slice())).push(["New task",1,3,3,3]); save(); route(); }
  if (b.dataset.idel) { (S.tools.ideas ||= IDEA_DEF.map(r => r.slice())).splice(+b.dataset.idel, 1); save(); route(); }
  if (b.dataset.adel) { (S.tools.ai ||= AI_DEF.map(r => r.slice())).splice(+b.dataset.adel, 1); save(); route(); }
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
  const sys = `You are a patient business tutor inside a self-study course on owning and operating a business. The learner, Erik, is a beginner in Maine, USA, building an AI-assisted marketing service for local small businesses. ${ctx} Answer in plain language, under 180 words, with a worked number example when useful. For US tax or legal specifics, give the general rule and say to confirm with the IRS, SBA, or a professional. Ask one guiding question when he's working an exercise instead of giving the full answer.`;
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
    x.fillStyle = "#00463c"; x.beginPath(); x.roundRect(0, 0, 256, 256, 56); x.fill();
    x.strokeStyle = "#e6f5c8"; x.lineWidth = 16; x.lineCap = "round"; x.beginPath(); x.moveTo(48, 176); x.lineTo(112, 112); x.lineTo(152, 144); x.lineTo(208, 80); x.stroke();
    for (const [px, py, col] of [[48,176,"#e6f5c8"],[112,112,"#e6f5c8"],[152,144,"#e6f5c8"],[208,80,"#ff6f59"]]) { x.fillStyle = col; x.beginPath(); x.arc(px, py, 20, 0, 7); x.fill(); x.fillStyle = "#00463c"; x.beginPath(); x.arc(px, py, 8, 0, 7); x.fill(); }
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
