/* Floating panels: calculator, tutor and tool window can be dragged by their title bar,
   resized from the bottom-right corner, and remember where they were left.
   Shared by all four course apps. Layout only: no course content lives here. */
(() => {
  const css = `
main{max-width:1440px;margin-inline:auto}
.dock{left:auto;right:auto;top:auto;bottom:auto;width:auto;flex-direction:column;overflow:hidden;resize:both;
  max-width:calc(100vw - 16px);max-height:calc(100vh - 68px);min-width:260px;min-height:140px}
.dock.open{display:flex}
.dock header{flex:none;cursor:move;touch-action:none;user-select:none;gap:8px}
.dock header span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dock header .grip{font-size:12px;opacity:.7;font-weight:400;margin-left:auto;white-space:nowrap}
.dock.moving{opacity:.92;box-shadow:0 18px 50px rgba(0,0,0,.28)}
#calc{min-width:280px}
#calc .keys{flex:1;grid-auto-rows:minmax(44px,1fr)}
#calcHist{flex:none}
#tutorLog{flex:1;height:auto;min-height:100px}
.tform{flex:none}
#toolBody{flex:1;overflow:auto;padding:4px 18px 24px;container-type:inline-size}
#toolBody h1{font-size:24px;margin-top:12px}
#toolBody .result{top:0}
@container (max-width:640px){#toolBody .tool{grid-template-columns:minmax(0,1fr)}#toolBody .result{position:static}}
.rail a.float-on{background:var(--lime);font-weight:600}
@media(max-width:640px){
 .dock{left:8px!important;right:8px!important;top:auto!important;bottom:8px!important;width:auto!important;height:auto!important;max-height:72vh;resize:none;min-width:0}
 .dock header{cursor:default}.dock header .grip{display:none}
 #toolwin{height:72vh!important}
}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const KEY = "panels:" + document.title;
  let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) {}
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} };
  const small = () => innerWidth <= 640;
  const TOP = 64; // below the top bar
  let z = 40;
  const defs = {};

  const front = el => { el.style.zIndex = ++z; };
  const apply = (el, p) => {
    if (p.w) el.style.width = p.w + "px";
    if (p.h) el.style.height = p.h + "px";
    el.style.left = p.x + "px"; el.style.top = p.y + "px";
  };
  // keep the title bar on screen so a panel can always be grabbed again
  const clamp = el => {
    if (small() || !el.classList.contains("open")) return;
    const r = el.getBoundingClientRect();
    const x = Math.min(Math.max(r.left, 8 - r.width + 140), innerWidth - 140);
    const y = Math.min(Math.max(r.top, TOP), innerHeight - 52);
    el.style.left = x + "px"; el.style.top = y + "px";
  };
  const place = el => {
    if (small()) return;
    const p = saved[el.id];
    if (p) apply(el, p); else apply(el, defs[el.id](el));
    clamp(el);
  };
  const remember = el => {
    if (small() || !el.classList.contains("open")) return;
    const r = el.getBoundingClientRect(); if (!r.width) return;
    saved[el.id] = {x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height)}; persist();
  };

  function make(el, def) {
    defs[el.id] = def;
    const hd = el.querySelector("header");
    if (!hd.querySelector(".grip")) { const g = document.createElement("small"); g.className = "grip"; g.textContent = "drag to move"; hd.insertBefore(g, hd.querySelector("button")); }
    hd.title = "Drag to move. Drag the bottom-right corner to resize. Double-click to reset.";
    el.addEventListener("pointerdown", () => front(el));
    let drag = null;
    hd.addEventListener("pointerdown", e => {
      if (small() || e.button !== 0 || e.target.closest("button,input,a")) return;
      const r = el.getBoundingClientRect();
      drag = {dx: e.clientX - r.left, dy: e.clientY - r.top};
      el.style.width = r.width + "px"; el.style.height = r.height + "px";
      hd.setPointerCapture(e.pointerId); el.classList.add("moving"); e.preventDefault();
    });
    hd.addEventListener("pointermove", e => {
      if (!drag) return;
      el.style.left = (e.clientX - drag.dx) + "px"; el.style.top = (e.clientY - drag.dy) + "px"; clamp(el);
    });
    const end = () => { if (!drag) return; drag = null; el.classList.remove("moving"); remember(el); };
    hd.addEventListener("pointerup", end); hd.addEventListener("pointercancel", end);
    hd.addEventListener("dblclick", e => {
      if (small() || e.target.closest("button")) return;
      delete saved[el.id]; persist(); el.style.width = el.style.height = ""; apply(el, def(el)); clamp(el); remember(el);
    });
    // resizing with the native corner grip
    let rt = null;
    new ResizeObserver(() => { if (drag) return; clearTimeout(rt); rt = setTimeout(() => remember(el), 300); }).observe(el);
    // whenever a panel opens: put it where it was left and bring it to the front
    let was = el.classList.contains("open");
    new MutationObserver(() => { const now = el.classList.contains("open"); if (now && !was) { place(el); front(el); } was = now; })
      .observe(el, {attributes: true, attributeFilter: ["class"]});
    if (was) { place(el); front(el); }
  }

  addEventListener("resize", () => document.querySelectorAll(".dock.open").forEach(el => { if (!el.style.left && !small()) place(el); clamp(el); }));

  const W = () => innerWidth, H = () => innerHeight;
  const defaults = {
    calc: el => { const w = 340, h = Math.min(el.scrollHeight || 470, H() - TOP - 16); return {x: W() - w - 16, y: H() - h - 16, w, h}; },
    tutor: () => { const w = 400, h = Math.min(500, H() - TOP - 16); return {x: Math.max(16, W() - w - 372), y: H() - h - 16, w, h}; },
    toolwin: () => { const w = Math.min(660, Math.max(420, Math.round(W() * .42))), h = H() - TOP - 24; return {x: W() - w - 16, y: TOP + 8, w, h}; }
  };
  for (const id of Object.keys(defaults)) { const el = document.getElementById(id); if (el) make(el, defaults[id]); }
  window.Panels = {front};
})();
