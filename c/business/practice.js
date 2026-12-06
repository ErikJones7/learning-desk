/* practice.js: mixed-type "Check your understanding" items for every course app.
   Shared file: edit it in dashboard/, build.py copies it into each course folder. Loaded after app.js,
   so it can use the app's global S (state) and save(). Fills <div id="practice" data-l="ID"> in a lesson.
   Item types (content.js lessons[id].practice):
     {t:"num", q, a, tol (absolute, default 0.5% of a), unit:"$"|"%"|"", why, hint?}
     {t:"order", q, items:[in correct order], why}
     {t:"spot", q, steps:[...], a:index of the wrong step, why}
     {t:"write", kind:"scenario"|"explain"|"case"|"teach"|"mistake", q, look:[key points the grader checks], starter?}
   Saves: S.prac[id][i] = {v, ok, n (tries)}; written answers S.wr[id][i] = text (graded with the lesson's submission). */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const KIND = {scenario: "Scenario", explain: "Explain it", case: "Mini case", teach: "Teach it back", mistake: "Spot the mistake"};
const TYPE = {num: "Calculate", order: "Put in order", spot: "Spot the mistake"};
const st = () => window.__app?.S || null;
const persist = () => { try { window.__app?.save(); } catch (e) {} };
const P = id => { const s = st(); s.prac ||= {}; return s.prac[id] ||= {}; };
const W = id => { const s = st(); s.wr ||= {}; return s.wr[id] ||= {}; };
const parseNum = v => { const n = parseFloat(String(v).replace(/[$,%\s]/g, "")); return Number.isFinite(n) ? n : null; };
const fmtA = it => it.unit === "$" ? "$" + Number(it.a).toLocaleString("en-US", {maximumFractionDigits: 2}) : it.unit === "%" ? it.a + "%" : Number(it.a).toLocaleString("en-US", {maximumFractionDigits: 2}) + (it.unit ? " " + it.unit : "");
// stable shuffle per lesson+item so the order puzzle isn't the answer
const shuffled = (arr, seed) => { const a = arr.map((x, i) => i); let h = 0; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  for (let i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  if (a.every((x, i) => x === i)) a.push(a.shift()); return a; };

function itemHTML(id, it, i) {
  const r = P(id)[i] || {}, tag = it.t === "write" ? KIND[it.kind] || "Written" : TYPE[it.t];
  const head = `<p class="kicker">${i + 1}. ${tag}${it.t === "write" ? " · graded by Claude" : ""}</p><p class="pq">${it.q}</p>`;
  const fb = (ok, extra = "") => r.v === undefined ? "" : `<div class="why pfb ${ok ? "ok" : "no"}" role="status"><b>${ok ? "Right." : "Not yet."}</b> ${extra}</div>`;
  if (it.t === "num") {
    return `<div class="pi" data-pi="${i}">${head}<div class="row" style="gap:8px;align-items:center;flex-wrap:wrap">${it.unit === "$" ? "<span>$</span>" : ""}<input class="pnum" inputmode="decimal" aria-label="Your answer" style="max-width:180px" value="${esc(r.v ?? st()?.pd?.[id]?.[i] ?? "")}">${it.unit === "%" ? "<span>%</span>" : it.unit && it.unit !== "$" ? `<span>${esc(it.unit)}</span>` : ""}<button data-pcheck>Check</button>${it.hint ? `<button data-phint class="sm">Hint</button>` : ""}</div>
     ${it.hint ? `<p class="note phint" hidden>${it.hint}</p>` : ""}
     ${r.v === undefined ? "" : r.ok ? fb(true, `${fmtA(it)}. ${it.why}`) : fb(false, r.n >= 2 ? `The answer is ${fmtA(it)}. ${it.why}` : "Check your steps and try again." + (it.hint ? " Tap Hint if you're stuck." : ""))}</div>`;
  }
  if (it.t === "order") {
    const ord = r.cur || shuffled(it.items, id + ":" + i);
    return `<div class="pi" data-pi="${i}">${head}<ol class="pord">${ord.map((k, pos) => `<li data-k="${k}"><span>${it.items[k]}</span><span class="pmv"><button class="sm" data-pup="${pos}" aria-label="Move up" ${pos === 0 ? "disabled" : ""}>↑</button><button class="sm" data-pdn="${pos}" aria-label="Move down" ${pos === ord.length - 1 ? "disabled" : ""}>↓</button></span></li>`).join("")}</ol>
     <button data-pcheck>Check order</button>${r.v === undefined ? "" : fb(r.ok, r.ok ? it.why : r.n >= 2 ? "Correct order: " + it.items.map((x, k) => `${k + 1}) ${x.replace(/<[^>]+>/g, "")}`).join(" ") + ". " + it.why : "Some steps are out of place. Try again.")}</div>`;
  }
  if (it.t === "spot") {
    return `<div class="pi" data-pi="${i}">${head}<div class="psteps">${it.steps.map((s, k) => `<button class="opt ${r.v !== undefined && k === it.a && (r.ok || r.n >= 2) ? "right" : ""} ${r.v === k && k !== it.a ? "wrong" : ""}" data-pspot="${k}"><b>Step ${k + 1}.</b> ${s}</button>`).join("")}</div>
     ${r.v === undefined ? "" : fb(r.ok, r.ok || r.n >= 2 ? `Step ${it.a + 1} is wrong. ${it.why}` : "That step holds up. Look again.")}</div>`;
  }
  // written
  const txt = W(id)[i] || "";
  return `<div class="pi" data-pi="${i}">${head}${it.starter ? `<p class="note">Start with: <i>${it.starter}</i></p>` : ""}
   <textarea data-pwr="${i}" style="min-height:96px" placeholder="Your answer. It saves as you type and goes to Claude when you submit the lesson below.">${esc(txt)}</textarea>
   <details class="plook"><summary>What a strong answer covers</summary><ul>${(it.look || []).map(x => `<li>${x}</li>`).join("")}</ul></details></div>`;
}

function fill(slot) {
  const id = slot.dataset.l, L = window.COURSE?.lessons?.[id], items = L?.practice;
  if (!items?.length || !st()) { slot.hidden = true; slot.dataset.done = "1"; return; }
  const p = P(id), auto = items.map((it, i) => [it, i]).filter(([it]) => it.t !== "write");
  const right = auto.filter(([, i]) => p[i]?.ok).length, wr = items.filter(it => it.t === "write").length;
  slot.innerHTML = `<h2>Check your understanding</h2>
   <p class="note">${auto.length} auto-checked${wr ? ` and ${wr} written (Claude grades these when you submit the lesson below)` : ""}. Type answers, don't pick them: this is the part that makes it stick.${auto.length ? ` <b>${right} of ${auto.length} right so far.</b>` : ""}</p>
   ${items.map((it, i) => itemHTML(id, it, i)).join("")}`;
  slot.dataset.done = "1";
}
function refill(slot, focusSel) { const y = window.scrollY; slot.dataset.done = ""; fill(slot); window.scrollTo(0, y); if (focusSel) $(focusSel, slot)?.focus(); }

document.addEventListener("click", e => {
  const slot = e.target.closest("#practice"); if (!slot) return;
  const box = e.target.closest(".pi"); if (!box) return;
  const id = slot.dataset.l, i = +box.dataset.pi, it = COURSE.lessons[id].practice[i], p = P(id), r = p[i] ||= {};
  const b = e.target.closest("button"); if (!b) return;
  e.stopPropagation();
  if (b.hasAttribute("data-phint")) { const h = $(".phint", box); if (h) h.hidden = !h.hidden; return; }
  if (it.t === "order" && (b.dataset.pup || b.dataset.pdn)) {
    const ord = r.cur || shuffled(it.items, id + ":" + i), pos = +(b.dataset.pup ?? b.dataset.pdn), to = b.dataset.pup ? pos - 1 : pos + 1;
    [ord[pos], ord[to]] = [ord[to], ord[pos]]; r.cur = ord; persist(); refill(slot, `[data-pi="${i}"] [data-${b.dataset.pup ? "pup" : "pdn"}="${to}"]`); return;
  }
  if (b.hasAttribute("data-pcheck")) {
    if (it.t === "num") { const v = parseNum($(".pnum", box).value); if (v === null) return;
      const tol = it.tol ?? Math.max(Math.abs(it.a) * 0.005, 0.01); r.v = v; r.ok = Math.abs(v - it.a) <= tol; }
    if (it.t === "order") { const ord = r.cur || shuffled(it.items, id + ":" + i); r.v = ord.join(","); r.ok = ord.every((k, pos) => k === pos); }
    r.n = (r.n || 0) + 1; if (r.ok && r.first === undefined) r.first = r.n; persist(); refill(slot, `[data-pi="${i}"] .pfb`); return;
  }
  if (b.dataset.pspot !== undefined) { if (r.ok || r.n >= 2) return; r.v = +b.dataset.pspot; r.ok = r.v === it.a; r.n = (r.n || 0) + 1; if (r.ok && r.first === undefined) r.first = r.n; persist(); refill(slot, `[data-pi="${i}"] .pfb`); }
}, true);
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList?.contains("pnum")) { e.preventDefault(); e.target.closest(".pi").querySelector("[data-pcheck]").click(); } });
document.addEventListener("input", e => {
  const t = e.target; if (!t.dataset?.pwr) return;
  const slot = t.closest("#practice"); W(slot.dataset.l)[t.dataset.pwr] = t.value; persist();
}, true);

const css = document.createElement("style");
css.textContent = `#practice .pi{border:1px solid var(--line,#ccd);border-radius:12px;padding:14px 16px;margin:12px 0;background:var(--card,#fff)}
#practice .pq{margin:0 0 10px}
#practice .pfb{margin-top:10px;padding:10px 12px;border-radius:8px}
#practice .pfb.ok{background:var(--lime,#e6f5c8)}
#practice .pfb.no{border:1px solid var(--coral,#ff6f59)}
#practice .pord{padding-left:22px;margin:6px 0 10px}
#practice .pord li{display:flex;gap:10px;align-items:center;justify-content:space-between;border:1px solid var(--line,#ccd);border-radius:8px;padding:6px 8px;margin:6px 0;background:var(--bg,#fff)}
#practice .pmv{display:flex;gap:4px;flex:none}
#practice .pmv button{min-width:44px;padding:6px}
#practice .psteps .opt{display:block;width:100%;text-align:left;margin:6px 0}
#practice .plook{margin-top:8px;font-size:15px}
#practice .plook summary{cursor:pointer;color:var(--g2,#00463c);font-weight:600}`;
document.head.appendChild(css);

/* Active time per lesson (Erik approved 2026-12-05): counts 15-second ticks while a lesson is open, the tab is visible,
   and there was input in the last 2 minutes. Saved as S.time[id] (seconds). Shown in <span class="ltime" data-lt="ID">. */
let lastAct = Date.now(), ticks = 0;
["pointerdown", "keydown", "scroll", "pointermove", "input", "touchstart"].forEach(ev => addEventListener(ev, () => { lastAct = Date.now(); }, {passive: true, capture: true}));
const curLesson = () => document.querySelector("[data-lt]")?.dataset.lt;
const showTime = () => document.querySelectorAll("[data-lt]").forEach(el => { const s = st()?.time?.[el.dataset.lt] || 0; const t = s >= 60 ? ` · you've spent ${Math.round(s / 60)} min` : ""; if (el.textContent !== t) el.textContent = t; });
setInterval(() => {
  const id = curLesson(), s = st(); if (!id || !s || document.visibilityState !== "visible" || Date.now() - lastAct > 120000) return;
  s.time ||= {}; s.time[id] = (s.time[id] || 0) + 15; showTime(); if (++ticks % 4 === 0) persist();
}, 15000);
addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") persist(); });

/* Drafts (Erik, 2026-12-05: "save any answers that were not submitted"): checkpoint picks made before the quiz is finished
   (S.qd[quizKey][n] = option) and number answers typed but not checked (S.pd[lesson][i]) are saved and put back when the
   lesson opens again. A finished checkpoint clears its picks, so Retake starts clean. S.seen[lesson] = first day it was opened. */
const QD = () => { const s = st(); return s ? (s.qd ||= {}) : {}; };
let restoring = false;
document.addEventListener("click", e => {
  if (restoring) return;
  const b = e.target.closest(".q .opt"), q = b?.closest(".q"); if (!q?.dataset.q || q.dataset.answered || !st()) return;
  const [key, n] = q.dataset.q.split("|"); if (!key.startsWith("quiz-")) return;
  (QD()[key] ||= {})[n] = +b.dataset.k;
  const left = [...document.querySelectorAll(".q[data-q]")].filter(x => x.dataset.q.startsWith(key + "|") && !x.dataset.answered && x !== q).length;
  if (!left) delete QD()[key];
  persist();
}, true);
document.addEventListener("input", e => {
  const t = e.target; if (!t.classList?.contains("pnum") || !st()) return;
  const slot = t.closest("#practice"), box = t.closest(".pi"); if (!slot || !box) return;
  const s = st(); ((s.pd ||= {})[slot.dataset.l] ||= {})[box.dataset.pi] = t.value; persist();
}, true);
function restoreDrafts() {
  const s = st(); if (!s) return;
  const id = curLesson(); if (id && !(s.seen ||= {})[id]) { const d = new Date(); s.seen[id] = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; persist(); }
  if (!s.qd) return;
  restoring = true;
  try { for (const [key, picks] of Object.entries(s.qd)) for (const [n, k] of Object.entries(picks || {})) {
    const q = [...document.querySelectorAll(".q[data-q]")].find(x => x.dataset.q === key + "|" + n);
    if (q && !q.dataset.answered) q.querySelector(`.opt[data-k="${k}"]`)?.click();
  } } finally { restoring = false; }
}
/* Lesson notes (Erik, 2026-12-05): a Note button on every lesson opens a note for that lesson. It saves as he types
   (S.lnote[lesson] = {t, u}) and shows in the Learning Desk's Notes tab, tagged with the course and lesson. */
const lnCss = document.createElement("style");
lnCss.textContent = `#lnBtn{position:fixed;right:16px;bottom:16px;z-index:60;display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:10px 16px;min-height:44px;font-weight:600;box-shadow:0 4px 14px rgba(0,0,0,.18);background:var(--ink,#1f1d1a);color:var(--bg,#fff);border:0}
#lnBtn[hidden]{display:none}
#lnPanel{position:fixed;right:16px;bottom:72px;z-index:61;width:min(380px,calc(100vw - 32px));background:var(--card,#fff);color:var(--ink,#1f1d1a);border:1px solid var(--line,#ccd);border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.2);padding:12px 14px}
#lnPanel[hidden]{display:none}
#lnPanel header{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:700;margin-bottom:8px}
#lnPanel textarea{width:100%;min-height:160px;box-sizing:border-box;font:inherit}
@media(max-width:640px){#lnPanel{left:8px;right:8px;width:auto;bottom:8px}}`;
document.head.appendChild(lnCss);
const lnBtn = document.createElement("button"); lnBtn.id = "lnBtn"; lnBtn.type = "button"; lnBtn.hidden = true;
lnBtn.setAttribute("aria-controls", "lnPanel"); lnBtn.setAttribute("aria-expanded", "false");
lnBtn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>Note`;
const lnPanel = document.createElement("section"); lnPanel.id = "lnPanel"; lnPanel.hidden = true; lnPanel.setAttribute("role", "dialog"); lnPanel.setAttribute("aria-labelledby", "lnH");
lnPanel.innerHTML = `<header><span id="lnH">Note</span><button type="button" id="lnX">Close</button></header><textarea id="lnT" placeholder="Your note for this lesson. It saves as you type."></textarea><p class="note" style="margin:6px 0 0"><span id="lnS" role="status"></span> Also in Notes in your Learning Desk menu.</p>`;
document.body.append(lnBtn, lnPanel);
let lnId = null, lnTimer = null;
const lnOpen = open => { lnPanel.hidden = !open; lnBtn.setAttribute("aria-expanded", String(open)); if (open) { lnId = curLesson(); const s = st(); $("#lnH").textContent = "Note · Lesson " + lnId; $("#lnT").value = s?.lnote?.[lnId]?.t || ""; $("#lnS").textContent = ""; $("#lnT").focus(); } else lnBtn.focus(); };
lnBtn.onclick = () => lnOpen(lnPanel.hidden);
$("#lnX").onclick = () => lnOpen(false);
lnPanel.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); lnOpen(false); } });
$("#lnT").addEventListener("input", e => { const s = st(); if (!s || !lnId) return; (s.lnote ||= {})[lnId] = {t: e.target.value, u: new Date().toISOString()};
  $("#lnS").textContent = "Saving…"; clearTimeout(lnTimer); lnTimer = setTimeout(() => { persist(); $("#lnS").textContent = "Saved."; }, 500); });
const lnShow = () => { const id = curLesson(); lnBtn.hidden = !id; if (!id && !lnPanel.hidden) lnPanel.hidden = true; if (id && lnId && id !== lnId && !lnPanel.hidden) lnOpen(true); };

/* Claude scoring (Erik, 2026-12-06: no self-scoring anywhere). Anything that used to be rated by Erik is submitted and
   scored by Claude's background grader. The Learning Desk hands this course its grades as S.cg (read-only, keyed without
   the course prefix: "L1", "tool:ideas", "call:<id>", lesson ids). Submissions go in S.sub[key] = {at, len}. */
const today_ = () => new Date().toISOString();
const csState = key => { const s = st() || {}, g = s.cg?.[key], sb = s.sub?.[key];
  if (sb && (!g || !g.sub || g.sub < sb.at)) return {pending: true, g};
  return {g}; };
const csMsg = key => { const {pending, g} = csState(key);
  return pending ? "Submitted. Claude scores it within about 2 hours (8 AM to midnight)." : g ? `Scored by Claude on ${g.d}. Change it and submit again for a new score.` : "Claude scores this after you submit it."; };
window.__cs = {
  get: key => st()?.cg?.[key] || null,
  state: csState,
  btn: (key, label = "Submit for Claude to score") => `<div class="row cs" style="align-items:center;gap:10px;margin:10px 0"><button type="button" data-cssub="${esc(key)}">${st()?.sub?.[key] ? "Resubmit for scoring" : esc(label)}</button><span class="note" data-csmsg="${esc(key)}" role="status">${esc(csMsg(key))}</span></div>`,
  cell: (key, rowKey, j) => { const v = st()?.cg?.[key]?.rows?.[rowKey]?.[j]; return v == null ? `<span class="note" title="Claude scores this after you submit">–</span>` : `<b>${esc(v)}</b>`; },
  cap: (Lid, crit) => { const g = st()?.cg?.[Lid];
    const body = g ? `<p class="score">Claude's score: ${g.tot} / 20 · ${g.pass ? "Pass" : "Revise and resubmit"}</p><p class="note">${crit.map(c => `${esc(c)} ${g.scores?.[c] ?? "–"}`).join(" · ")}</p>` : `<p class="score">Not scored yet</p>`;
    return body + `<div class="row" style="gap:10px;align-items:center"><button type="button" data-desk="feedback|${esc(Lid)}">${g ? "See feedback or resubmit" : "Write and submit it"}</button><span class="note">Claude scores it against the rubric. You don't score yourself.</span></div>`; },
  submit: (key, work) => { const s = st(); if (!s) return; (s.sub ||= {})[key] = {at: today_(), len: JSON.stringify(work ?? "").length}; persist(); }
};
document.addEventListener("click", e => {
  const b = e.target.closest("[data-cssub],[data-desk]"); if (!b) return;
  if (b.dataset.desk) { e.preventDefault(); e.stopPropagation(); try { window.parent.postMessage({dash: 1, course: document.querySelector("script[data-course]")?.dataset.course || "", op: "desk", args: {to: b.dataset.desk}}, "*"); } catch (er) {} return; }
  e.preventDefault(); e.stopPropagation();
  const key = b.dataset.cssub, s = st(); if (!s) return;
  const work = key.startsWith("tool:") ? s.tools?.[key.slice(5)] : key.startsWith("call:") ? (s.calls || []).find(c => "call:" + c.id === key) : null;
  window.__cs.submit(key, work); b.textContent = "Resubmit for scoring";
  document.querySelectorAll(`[data-csmsg="${CSS.escape(key)}"]`).forEach(m => m.textContent = csMsg(key));
}, true);

let rT = null;
const scan = () => { lnShow(); document.querySelectorAll("#practice:not([data-done='1'])").forEach(fill); document.querySelectorAll("[data-lt]:empty").forEach(showTime); clearTimeout(rT); rT = setTimeout(restoreDrafts, 60); };
new MutationObserver(scan).observe(document.body, {childList: true, subtree: true});
scan();
})();
