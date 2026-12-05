/* Learning Desk as a home-screen web app (hosted on GitHub Pages, not inside Claude).
   Stands in for what claude.ai gave the artifact version:
   - db: a Supabase table (one row per record, only readable by the signed-in owner)
   - downloads: a normal file download (the calendar reminders file)
   - tutor: hands the question to the Claude app, since this page can't call Claude itself
   Also registers the offline cache (sw.js) and shows the sign-in screen.
   Needs window.DESK_CFG from config.js and the Supabase library (supabase.js), loaded before this file. */
(() => {
  const CFG = window.DESK_CFG || {};
  const ready = !!(CFG.supabaseUrl && CFG.supabaseKey && window.supabase);
  const sb = ready ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey, {auth: {persistSession: true, autoRefreshToken: true, storageKey: "desk-auth", detectSessionInUrl: true}}) : null;
  const MODE = "desk-mode"; // "local" = use without an account on this device
  const mode = () => { try { return localStorage.getItem(MODE) || ""; } catch (e) { return ""; } };
  const setMode = v => { try { v ? localStorage.setItem(MODE, v) : localStorage.removeItem(MODE); } catch (e) {} };
  let user = null;
  const sess = async () => { if (!sb) return null; const {data} = await sb.auth.getSession(); user = data.session?.user || null; return data.session; };
  const err = (code, m) => Object.assign(new Error(m || code), {code});

  const db = {doc: path => ({
    async get() {
      if (!await sess()) throw err("signed_out");
      const {data, error} = await sb.from("desk").select("data").eq("path", path).maybeSingle();
      if (error) throw err("db", error.message);
      return {exists: !!data, data: () => data?.data};
    },
    async set(d) {
      const s = await sess(); if (!s) throw err("signed_out");
      const {error} = await sb.from("desk").upsert({user_id: s.user.id, path, data: d, updated_at: new Date().toISOString()});
      if (error) throw err("db", error.message);
    }
  })};

  const downloads = {async save({filename, data}) {
    const type = /\.ics$/.test(filename) ? "text/calendar" : "application/octet-stream";
    const url = URL.createObjectURL(new Blob([data], {type}));
    const a = document.createElement("a"); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    return {status: "saved"};
  }};

  window.claude = {use: async n => {
    if (n === "db") { if (!sb || mode() === "local") return null; await sess(); return db; }
    if (n === "downloads") return downloads;
    return null;
  }};

  /* ---------- tutor: hand the question to the Claude app ---------- */
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  function handoff(ctx, q, addMsg) {
    const prompt = `I'm studying with my personal Learning Desk app: four self-study courses (Business Owner, Sales and Marketing, Money Management, AI Automation). I'm a beginner in Maine building an AI-assisted marketing service for local small businesses. Please tutor me: plain language, under 180 words, a worked number example when useful; for tax or legal specifics give the general rule and tell me to confirm with the IRS, Maine Revenue Services, or a professional; if I'm working an exercise, ask one guiding question instead of giving the answer.\n\nWhere I am in the app (written about me in the third person): ${ctx}\n\nMy question: ${q}`;
    const url = "https://claude.ai/new?q=" + encodeURIComponent(prompt);
    const el = addMsg("ai", "");
    el.innerHTML = `The tutor runs in the Claude app, so it uses your Claude usage. Your question is ready with your current lesson and plan attached.<div class="row" style="margin-top:10px"><a class="tbtn pri" href="${esc(url)}" target="_blank" rel="noopener">Ask in Claude</a><button type="button" class="tbtn" data-copyq>Copy question</button></div>`;
    el.querySelector("[data-copyq]").onclick = e => navigator.clipboard?.writeText(prompt).then(() => e.target.textContent = "Copied", () => e.target.textContent = "Copy blocked");
  }

  /* ---------- account card in Settings ---------- */
  function settingsHTML() {
    if (!sb) return `<div class="card"><h2 class="h3" style="margin-top:0">Account and sync</h2><p class="note">Sync isn't set up in this copy of the app, so everything stays on this device.</p></div>`;
    return `<div class="card"><h2 class="h3" style="margin-top:0">Account and sync</h2>${user
      ? `<p class="note">Signed in as <b>${esc(user.email)}</b>. Your progress syncs between every device where you sign in.</p><button type="button" id="acctOut">Sign out on this device</button>`
      : `<p class="note">You're using the Learning Desk on this device only. Sign in to sync it with your other devices. Everything you've done here comes with you.</p><button type="button" class="pri" id="acctIn">Sign in or create an account</button>`}</div>`;
  }
  document.addEventListener("click", async e => {
    if (e.target.id === "acctOut") { await sb.auth.signOut(); setMode("local"); location.reload(); }
    if (e.target.id === "acctIn") showAuth(true);
  });

  /* ---------- sign-in screen ---------- */
  const css = `
#auth{position:fixed;inset:0;z-index:300;background:var(--bg);overflow:auto;padding:calc(24px + env(safe-area-inset-top)) 20px calc(24px + env(safe-area-inset-bottom))}
#auth .box{max-width:420px;margin:0 auto}
#auth h1{margin-top:12px}
#auth form{display:grid;gap:12px;margin-top:18px}
#auth .msg{min-height:1.5em;font-size:15px}
#auth .msg.bad{color:var(--red)}
#auth .alt{margin-top:22px;border-top:1px solid var(--line);padding-top:18px}
#auth .logo{width:64px;height:64px;border-radius:16px;display:block}
.tbtn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:9px 16px;border-radius:10px;border:1px solid var(--line);background:var(--card);font-weight:600;text-decoration:none;color:var(--ink);font-size:15px}
.tbtn.pri{background:var(--ink);color:var(--bg);border-color:var(--ink)}
/* home-screen app: the page runs edge to edge, so keep bars clear of the notch and home indicator */
@media (display-mode:standalone){
 .top{padding-top:calc(8px + env(safe-area-inset-top))}
 html.incourse body{background:#1f1d1a}
 html.incourse #frames{padding-top:env(safe-area-inset-top);background:#1f1d1a}
 @media(max-width:860px){#frames iframe{height:calc(100dvh - 64px - env(safe-area-inset-bottom) - env(safe-area-inset-top))}nav.rail{top:calc(60px + env(safe-area-inset-top))}}
}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function showAuth(fromSettings) {
    if (document.getElementById("auth")) return;
    const d = document.createElement("div"); d.id = "auth"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-labelledby", "authH");
    d.innerHTML = `<div class="box"><img class="logo" src="icon-180.png" alt=""><h1 id="authH">Learning Desk</h1>
      <p class="lede">Sign in to keep your progress in sync between your phone and computer. Your account is only for this app.</p>
      <form id="authF"><label class="fields">Email<input id="aE" type="email" autocomplete="username" required></label>
      <label class="fields">Password<input id="aP" type="password" autocomplete="current-password" minlength="8" required></label>
      <div class="row"><button class="pri" id="aIn">Sign in</button><button type="button" id="aUp">Create account</button></div>
      <p class="msg" id="aM" role="status"></p></form>
      <div class="alt"><button type="button" id="aLocal">${fromSettings ? "Not now" : "Use on this device only for now"}</button><p class="note">You can sign in later from Settings. Anything you do before then comes with you.</p></div></div>`;
    document.body.appendChild(d);
    const M = d.querySelector("#aM"), say = (t, bad) => { M.textContent = t; M.classList.toggle("bad", !!bad); };
    setTimeout(() => d.querySelector("#aE").focus(), 50);
    const go = async up => {
      const email = d.querySelector("#aE").value.trim(), password = d.querySelector("#aP").value;
      if (!email || password.length < 8) return say("Enter your email and a password of at least 8 characters.", true);
      if (navigator.onLine === false) return say("You're offline. Connect to sign in, or use this device only for now.", true);
      say(up ? "Creating your account…" : "Signing in…");
      const r = up ? await sb.auth.signUp({email, password, options: {emailRedirectTo: CFG.appUrl}}) : await sb.auth.signInWithPassword({email, password});
      if (r.error) return say(/confirm/i.test(r.error.message) ? "Check your email and tap the confirmation link first, then sign in here." : /invalid/i.test(r.error.message) ? "That email and password don't match." : r.error.message, true);
      if (up && !r.data.session) return say("Almost done: check your email and tap the confirmation link, then come back and tap Sign in.");
      setMode(""); location.reload();
    };
    d.querySelector("#authF").addEventListener("submit", e => { e.preventDefault(); e.stopPropagation(); go(false); }, true);
    d.querySelector("#aUp").onclick = () => go(true);
    d.querySelector("#aLocal").onclick = () => { if (!fromSettings) setMode("local"); d.remove(); };
  }

  window.DESK_APP = {url: CFG.appUrl || location.href.split("#")[0], handoff, settingsHTML, get user() { return user; }};

  (async () => {
    if (!sb) return;
    const s = await sess();
    if (!s && mode() !== "local") showAuth(false);
  })();

  /* ---------- offline cache ---------- */
  if ("serviceWorker" in navigator && window.isSecureContext) {
    addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
    // a new version took over: reload once so every file is from the same version
    let reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (!reloaded && document.visibilityState === "hidden") { reloaded = true; location.reload(); } });
  }
})();
