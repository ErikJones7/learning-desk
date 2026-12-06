/* Bridge for a course app running inside the Learning Desk dashboard.
   Outside the dashboard it does nothing: window.__use is the normal claude.use.
   Inside, progress saves and tutor questions go through the dashboard page,
   so all four courses share one saved record. */
(() => {
  const KEY = document.currentScript?.dataset.course || "";
  const inFrame = window.parent && window.parent !== window;
  if (!inFrame) { window.__use = n => window.claude?.use?.(n); return; }
  document.documentElement.classList.add("embedded");
  // theme chosen in the desk's Settings (same-origin localStorage); updates live through the storage event
  const th = () => { let t = ""; try { t = localStorage.getItem("desk-theme") || ""; } catch (e) {} const r = document.documentElement; (t === "light" || t === "dark") ? r.setAttribute("data-theme", t) : r.removeAttribute("data-theme"); };
  th(); addEventListener("storage", e => { if (e.key === "desk-theme") th(); });
  const st = document.createElement("style");
  st.textContent = ".embedded #calcBtn,.embedded #tutorBtn,.embedded #installBtn{display:none!important}.embedded .top{min-height:52px}.embedded .top .brand{display:block!important;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}@media(max-width:860px){.embedded .top .brand{font-size:16px}}";
  // on a phone the course bar is the only top bar: its menu button opens this course's lesson list
  document.addEventListener("DOMContentLoaded", () => { const m = document.getElementById("menuBtn"); if (m) { m.textContent = "Lessons"; m.removeAttribute("aria-label"); } });
  document.head.appendChild(st);
  let seq = 0; const pend = {};
  const send = (op, args) => window.parent.postMessage({dash: 1, course: KEY, op, args}, "*");
  const call = (op, args) => new Promise((res, rej) => {
    const id = ++seq; pend[id] = {res, rej};
    window.parent.postMessage({dash: 1, course: KEY, id, op, args}, "*");
    setTimeout(() => { if (pend[id]) { delete pend[id]; rej(new Error("timeout")); } }, op === "sample" ? 120000 : 15000);
  });
  addEventListener("message", e => {
    if (e.source !== window.parent) return;
    const m = e.data; if (!m || m.dash !== 1) return;
    if (m.re && pend[m.re]) { const p = pend[m.re]; delete pend[m.re]; m.err ? p.rej(Object.assign(new Error(m.err), {code: m.err})) : p.res(m.val); }
  });
  const dbShim = {doc: path => ({
    async get() { const v = await call("get", {path}); return {exists: v != null, data: () => v}; },
    async set(d) { await call("set", {path, d}); }
  })};
  const sampleShim = async (msgs) => call("sample", {msgs});
  window.__use = async n => n === "db" ? dbShim : n === "sample" ? sampleShim : null;
  // tell the dashboard where Erik is, for the tutor and the "continue" button
  const report = () => send("nav", {hash: location.hash, title: (document.querySelector("#main h1") || {}).textContent || ""});
  addEventListener("hashchange", () => setTimeout(report, 60));
  addEventListener("load", () => setTimeout(report, 400));
  // links to the other course apps open that course inside the dashboard
  const MAP = {"N6XpPSbpCLeL3RM7oTBhiN": "business", "6YakYcLHv2wHxXCChEPf9Y": "sales", "WFK6p2CyRzYLSLdS73LJMc": "finance", "HMHeX1eHnJgDT3Kh46EGCh": "automation"};
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="https://claude.ai/artifact/"]'); if (!a) return;
    const id = a.getAttribute("href").split("/artifact/")[1]?.split(/[?#]/)[0];
    if (MAP[id]) { e.preventDefault(); e.stopPropagation(); send("open", {course: MAP[id]}); }
  }, true);
})();
