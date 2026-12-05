/* Phone and accessibility layer, shared by the Learning Desk and all four course apps (same file in each folder).
   Loaded after panels.js. Layout and semantics only: no course content lives here.
   Adds: dialog semantics and focus handling for the floating panels, Escape to close panels and menus,
   aria-current and aria-expanded on menus, live regions for the tutor and calculator, keyboard-reachable
   scroll areas, a skip link, 44px touch targets on phones, and no surprise keyboard when the calculator opens on a phone. */
(() => {
  const css = `
.skip{position:fixed;left:8px;top:-80px;z-index:200;background:#fff;color:#111;padding:12px 16px;border-radius:10px;border:2px solid #111;font-weight:600;text-decoration:none}
.skip:focus{top:8px}
#main:focus{outline:none}
body{height:auto;min-height:100%}
.dock:focus{outline:none}
input:not([type=checkbox]):not([type=radio]):not([type=range]),select,textarea{border-color:color-mix(in srgb,var(--ink) 48%,var(--card,#fff))}
@media (max-width:860px){
 button.sm,.sugg button,.dock header button{min-height:44px}
 .rail a{min-height:44px}
 .stn{min-width:32px;min-height:32px}
}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
@media (forced-colors:active){.dock{border:2px solid CanvasText}.tab,.dot,.stn{forced-color-adjust:none}}`;
  // no sideways scrolling and no zooming out past the page on phones (Erik, 2026-12-05); zooming in still works
  const fit = `@media(max-width:860px){html,body{overflow-x:hidden;overflow-x:clip;max-width:100%}}img,video,canvas{max-width:100%;height:auto}pre,code{white-space:pre-wrap;overflow-wrap:anywhere}body{overflow-wrap:break-word}`;
  const vp = document.querySelector('meta[name="viewport"]'); if (vp && !/minimum-scale/.test(vp.content)) vp.content += ", minimum-scale=1";
  const st = document.createElement("style"); st.textContent = css + fit; document.head.appendChild(st);

  const $ = s => document.querySelector(s);
  const coarse = () => matchMedia("(pointer:coarse)").matches;
  let uid = 0;

  // skip link to the main content
  const main = $("#main");
  if (main) {
    main.tabIndex = -1;
    const a = document.createElement("a"); a.className = "skip"; a.href = "#main"; a.textContent = "Skip to content";
    a.addEventListener("click", e => { e.preventDefault(); main.focus(); main.scrollIntoView(); });
    document.body.prepend(a);
  }

  // floating panels are non-modal dialogs: named, focus moves in when they open and back when they close
  const openers = new WeakMap();
  let lastOutside = null; // the control used to open a panel, even when the app moves focus into it first
  document.addEventListener("focusin", e => { if (!e.target.closest?.(".dock")) lastOutside = e.target; }, true);
  document.addEventListener("pointerdown", e => { const b = e.target.closest?.("button,a"); if (b && !b.closest(".dock")) lastOutside = b; }, true);
  document.querySelectorAll(".dock").forEach(d => {
    const title = d.querySelector("header span");
    if (title && !title.id) title.id = "dockt" + (++uid);
    d.setAttribute("role", "dialog");
    d.querySelector("header")?.setAttribute("role", "none");
    if (title) d.setAttribute("aria-labelledby", title.id);
    d.tabIndex = -1;
    let was = d.classList.contains("open");
    new MutationObserver(() => {
      const now = d.classList.contains("open");
      if (now && !was) {
        const prev = document.activeElement && !d.contains(document.activeElement) && document.activeElement !== document.body ? document.activeElement : lastOutside;
        if (prev) openers.set(d, prev);
        setTimeout(() => {
          // on a phone, opening the calculator should show its keypad, not pop up the phone keyboard
          if (d.id === "calc" && coarse() && d.contains(document.activeElement) && document.activeElement.tagName === "INPUT") document.activeElement.blur();
          if (!d.contains(document.activeElement)) d.focus({preventScroll: true});
        }, 30);
      } else if (!now && was) {
        const o = openers.get(d);
        if ((d.contains(document.activeElement) || document.activeElement === document.body) && o && o.isConnected) o.focus({preventScroll: true});
      }
      was = now;
      syncExpanded();
    }).observe(d, {attributes: true, attributeFilter: ["class"]});
  });
  const BTN = {calc: ["calcBtn", "tbCalc"], tutor: ["tutorBtn", "tbTutor"]};
  function syncExpanded() {
    for (const [id, bs] of Object.entries(BTN)) {
      const d = document.getElementById(id); if (!d) continue;
      bs.forEach(b => { const el = document.getElementById(b); if (el) { el.setAttribute("aria-controls", id); el.setAttribute("aria-expanded", d.classList.contains("open")); } });
    }
  }
  syncExpanded();

  // live regions: tutor answers are read out; calculator results after "=" are read out
  const log = $("#tutorLog");
  if (log) {
    // answers stream in word by word, so announce each one once it has settled instead of every change
    log.setAttribute("role", "log"); log.setAttribute("aria-live", "off");
    const sr = document.createElement("div"); sr.className = "sr"; sr.setAttribute("aria-live", "polite");
    sr.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap";
    log.after(sr);
    let lt = null, last = "";
    new MutationObserver(() => { clearTimeout(lt); lt = setTimeout(() => {
      const m = [...log.querySelectorAll(".msg.ai")].pop(), txt = m?.textContent || "";
      if (txt && txt !== last && !/…$/.test(txt) && log.children.length > 1) { last = txt; sr.textContent = "Tutor: " + txt; }
    }, 1200); }).observe(log, {childList: true, subtree: true, characterData: true});
  }
  const hist = $("#calcHist"); if (hist) { hist.setAttribute("aria-live", "polite"); hist.setAttribute("aria-label", "Calculator history"); }
  const disp = $("#calcDisp"); if (disp) disp.setAttribute("aria-hidden", "true");
  const keys = $("#keys");
  const NAMES = {"÷": "divide", "×": "times", "−": "minus", "+": "plus", "⌫": "delete", "C": "clear", "(": "open bracket", ")": "close bracket", "%": "percent", "^": "power", "=": "equals", ".": "point", "M+": "memory add", "MR": "memory recall", "MC": "memory clear"};
  const nameKeys = () => keys?.querySelectorAll("button").forEach(b => { const n = NAMES[b.textContent.trim()]; if (n && !b.getAttribute("aria-label")) b.setAttribute("aria-label", n); });
  if (keys) { nameKeys(); new MutationObserver(nameKeys).observe(keys, {childList: true}); }

  // Escape closes the top panel, then an open menu drawer
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    const open = [...document.querySelectorAll(".dock.open")].sort((a, b) => (+b.style.zIndex || 0) - (+a.style.zIndex || 0));
    if (open.length) { open[0].querySelector("header button")?.click(); e.preventDefault(); return; }
    const rail = $("#rail");
    if (rail?.classList.contains("open")) { rail.classList.remove("open"); $("#menuBtn")?.focus(); e.preventDefault(); }
  });

  // menu drawer: aria-expanded, and focus its first link when it opens on a phone
  const rail = $("#rail"), mb = $("#menuBtn");
  if (rail && mb) {
    mb.setAttribute("aria-controls", "rail");
    let was = rail.classList.contains("open");
    const upd = () => {
      const now = rail.classList.contains("open");
      mb.setAttribute("aria-expanded", now);
      if (now && !was) setTimeout(() => (rail.querySelector("a.on") || rail.querySelector("a"))?.focus({preventScroll: true}), 30);
      was = now;
    };
    upd(); new MutationObserver(upd).observe(rail, {attributes: true, attributeFilter: ["class"]});
  }

  // keep menus and new content accessible as the apps re-render
  let t = null;
  const tidy = () => {
    const used = new Set([...document.querySelectorAll(".scroll[role=region]")].map(x => x.getAttribute("aria-label")));
    document.querySelectorAll("nav.rail a").forEach(a => { if (a.classList.contains("on")) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    document.querySelectorAll(".scroll").forEach(s => {
      if (s.dataset.a11y) return; s.dataset.a11y = 1;
      if (s.querySelector("table") || s.scrollWidth > s.clientWidth) {
        s.tabIndex = 0; s.setAttribute("role", "region");
        let h = s.previousElementSibling; while (h && !/^H[1-4]$/.test(h.tagName) && !h.querySelector?.("h2,h3,b")) h = h.previousElementSibling;
        let lab = ((h && (/^H/.test(h.tagName) ? h : h.querySelector("h2,h3,b")).textContent) || s.querySelector("caption")?.textContent || "Table").trim().slice(0, 80);
        for (let n = 2; used.has(lab); n++) lab = lab.replace(/ \(\d+\)$/, "") + ` (${n})`;
        used.add(lab); s.setAttribute("aria-label", lab);
      }
    });
    // headings never skip a level for screen readers (visual size is left alone)
    let prev = 0;
    document.querySelectorAll("h1,h2,h3,h4,h5,h6").forEach(h => {
      if (h.closest("[hidden],.dock:not(.open)")) return;
      const nat = +h.tagName[1], lvl = prev && nat > prev + 1 ? prev + 1 : nat;
      if (lvl !== nat) { h.setAttribute("aria-level", lvl); h.setAttribute("role", "heading"); h.dataset.lvfix = 1; }
      else if (h.dataset.lvfix) { h.removeAttribute("aria-level"); h.removeAttribute("role"); delete h.dataset.lvfix; }
      prev = lvl;
    });
    document.querySelectorAll("figure[role=group]").forEach(f => f.removeAttribute("role"));
    document.querySelectorAll("th:empty").forEach(th => th.setAttribute("role", "cell"));
    // a coloured fill that only has a hover tip gets a name screen readers can read
    document.querySelectorAll("[data-tip][aria-label]:not([role])").forEach(el => el.setAttribute("role", "img"));
  };
  new MutationObserver(() => { clearTimeout(t); t = setTimeout(tidy, 60); }).observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ["class"]});
  tidy();

  // white text on a bright accent fails contrast: pick black or white per accent
  const lum = hex => { const v = hex.replace("#", "").match(/../g).map(x => parseInt(x, 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
  const on = hex => { try { const L = lum(hex); return 1.05 / (L + .05) >= 4.5 ? "#fff" : "#111"; } catch (e) { return "#fff"; } };
  const cs = getComputedStyle(document.documentElement);
  const coral = cs.getPropertyValue("--coral").trim();
  if (/^#[0-9a-f]{6}$/i.test(coral)) {
    const s2 = document.createElement("style");
    s2.textContent = `.pill.coral,.keys .eq{color:${on(coral)}!important}`;
    document.head.appendChild(s2);
  }
})();
