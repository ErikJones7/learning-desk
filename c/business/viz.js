/* viz.js: small offline chart and diagram kit shared by all four course apps (same file in each folder).
   Load before content.js. Every VIZ.* call returns an HTML string, so lessons can use ${VIZ.x({...})} and
   tools can add it to their result. Data charts carry a hover tooltip and a "Show as table" view.
   Colours: single series and diagrams use the course accent (--g2); multi-series use the validated
   categorical order (blue, orange, aqua, yellow, magenta), stepped for light and dark. */
(() => {
const css = `
.viz{--v1:light-dark(#257de0,#338ced);--v2:light-dark(#f47230,#e76624);--v3:light-dark(#00b894,#00a888);--v4:light-dark(#f2a600,#d28e05);--v5:light-dark(#ee7fac,#e24d8b);--vgrid:var(--line);
 margin:16px 0 18px;padding:14px 16px 12px;border:1px solid var(--line);border-radius:12px;background:var(--card);font-size:14px;line-height:1.4}
.viz figcaption{margin:0 0 10px}.viz figcaption b{display:block;font-size:15px;color:var(--ink)}.viz figcaption span{color:var(--mut);font-size:13px}
.viz .vsrc{color:var(--mut);font-size:12px;margin:8px 0 0}
.viz details.vtab{margin-top:8px;font-size:13px}.viz details.vtab summary{cursor:pointer;color:var(--mut);min-height:28px}
.viz details.vtab table{border-collapse:collapse;margin-top:6px;font-variant-numeric:tabular-nums}.viz details.vtab td,.viz details.vtab th{border-bottom:1px solid var(--line);padding:4px 10px 4px 0;text-align:left}
.vleg{display:flex;flex-wrap:wrap;gap:4px 14px;margin:0 0 8px;color:var(--mut);font-size:13px}.vleg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}.vleg i.ln{height:3px;border-radius:2px;width:14px;vertical-align:3px}
.vrow{display:grid;grid-template-columns:minmax(90px,30%) minmax(0,1fr);gap:10px;align-items:center;margin:3px 0}
.vrow>span:first-child{color:var(--ink);font-size:13px}
.vtrk{position:relative;height:24px}
.vbar{position:absolute;top:0;bottom:0;border-radius:4px;min-width:2px}
.vval{position:absolute;top:50%;transform:translateY(-50%);font-weight:600;font-size:13px;white-space:nowrap;color:var(--ink);font-variant-numeric:tabular-nums}
.vrate{color:var(--mut);font-size:12px;padding:0 0 0 calc(min(30%,100%) + 10px);margin:-1px 0}
.vseg{display:flex;gap:2px;height:28px}.vseg>div{border-radius:4px;color:#fff;font-size:12px;font-weight:600;display:flex;align-items:center;padding:0 6px;overflow:hidden;white-space:nowrap}
.vseg>div.dk{color:#111}
.vflow{display:flex;flex-wrap:wrap;align-items:stretch;gap:6px}
.vnode{flex:1 1 130px;max-width:260px;border:1.5px solid var(--g2);border-radius:10px;padding:8px 10px;background:var(--card)}
.vnode b{display:block;font-size:13px}.vnode small{display:block;color:var(--mut);font-size:12px;margin-top:2px}
.vnode.k-trig{background:var(--lime);border-color:transparent}.vnode.k-stop{border-color:var(--coral)}.vnode.k-muted{border-style:dashed;border-color:var(--mut)}.vnode.k-ai{border-color:var(--v1)}
.vnode .vtag{display:inline-block;font-size:11px;font-weight:600;color:var(--mut);margin-bottom:2px}
.varr{flex:0 0 auto;align-self:center;color:var(--mut);font-size:18px}
.vflow.vert{flex-direction:column}.vflow.vert .vnode{max-width:none;flex:none}.vflow.vert .varr{align-self:flex-start;margin-left:18px;line-height:1}
.vtree .vq{border:1.5px solid var(--g2);border-radius:10px;padding:8px 12px;font-weight:600;max-width:520px}
.vtree .vbr{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:6px;position:relative;padding-top:14px}
.vtree .vbr::before{content:"";position:absolute;left:16px;right:16px;top:6px;border-top:1.5px solid var(--mut)}
.vtree .vb{border-radius:10px;padding:8px 10px;background:var(--lime2);border:1px solid var(--line);position:relative}
.vtree .vb::before{content:"";position:absolute;left:16px;top:-9px;height:9px;border-left:1.5px solid var(--mut)}
.vtree .vb .w{font-size:12px;color:var(--mut);display:block}.vtree .vb b{display:block;font-size:13px;margin-top:2px}.vtree .vb small{display:block;color:var(--mut);font-size:12px;margin-top:2px}
.vtree .vb.t-good{border-left:4px solid var(--ok)}.vtree .vb.t-bad{border-left:4px solid var(--coral)}.vtree .vb.t-wait{border-left:4px solid var(--v4)}
.vtl{position:relative;display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:8px;padding-top:18px}
.vtl::before{content:"";position:absolute;left:6px;right:6px;top:7px;border-top:2px solid var(--line)}
.vtl>div{position:relative;font-size:13px}.vtl>div::before{content:"";position:absolute;top:-16px;left:0;width:10px;height:10px;border-radius:50%;background:var(--g2);box-shadow:0 0 0 2px var(--card)}
.vtl>div.hot::before{background:var(--coral)}.vtl b{display:block;font-size:13px}.vtl small{color:var(--mut);font-size:12px;display:block}
@media (max-width:560px){.vtl{grid-template-columns:1fr;padding:0 0 0 18px}.vtl::before{left:4px;right:auto;top:4px;bottom:4px;border-top:0;border-left:2px solid var(--line)}.vtl>div::before{left:-18px;top:4px}}
.vquad{position:relative;aspect-ratio:16/10;max-height:360px;border-left:1.5px solid var(--mut);border-bottom:1.5px solid var(--mut);margin:6px 0 30px 22px}
.vquad .mid{position:absolute;inset:0}.vquad .mid::before{content:"";position:absolute;left:50%;top:0;bottom:0;border-left:1px solid var(--vgrid)}.vquad .mid::after{content:"";position:absolute;top:50%;left:0;right:0;border-top:1px solid var(--vgrid)}
.vquad .pt{position:absolute;transform:translate(-50%,-50%);display:flex;align-items:center;gap:6px;font-size:12px;white-space:nowrap}
.vquad .pt i{width:10px;height:10px;border-radius:50%;background:var(--mut);box-shadow:0 0 0 2px var(--card);flex:none}.vquad .pt.me i{background:var(--coral);width:14px;height:14px}.vquad .pt.me{font-weight:700}
.vquad .pt.l{flex-direction:row-reverse}
.vquad .ax{position:absolute;color:var(--mut);font-size:12px}.vquad .ax.x{bottom:-24px}.vquad .ax.y{left:-22px;writing-mode:vertical-rl;transform:rotate(180deg)}
.vquad .zone{position:absolute;font-size:12px;color:var(--mut);font-style:italic}
.vforce{display:grid;grid-template-columns:1fr 1fr;gap:8px}.vforce>div{border-radius:10px;padding:8px 10px;border:1px solid var(--line);background:var(--lime2)}
.vforce .h{font-size:12px;color:var(--mut);font-weight:600}.vforce b{display:block;font-size:13px;margin:2px 0}.vforce small{color:var(--mut);font-size:12px}
.vforce .to{border-top:4px solid var(--g2)}.vforce .ag{border-top:4px solid var(--coral)}
.vplot{position:relative;width:100%;min-height:200px}.vplot svg{display:block;width:100%;overflow:visible}
.vplot text{font:12px Inter,system-ui,sans-serif;fill:var(--mut);font-variant-numeric:tabular-nums}
#vtip{position:fixed;z-index:999;pointer-events:none;background:var(--ink);color:var(--bg);font-size:12px;line-height:1.35;padding:6px 9px;border-radius:6px;max-width:260px;opacity:0;transition:opacity .08s}
#vtip.on{opacity:1}
@media (forced-colors:active){.vbar,.vseg>div{border:1px solid CanvasText}}
`;
const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const F = {
  "$": v => (v < 0 ? "−$" : "$") + Math.abs(Math.round(v)).toLocaleString("en-US"),
  "$2": v => (v < 0 ? "−$" : "$") + Math.abs(v).toLocaleString("en-US", {minimumFractionDigits: 2, maximumFractionDigits: 2}),
  "$k": v => { const a = Math.abs(v); return (v < 0 ? "−$" : "$") + (a >= 1e6 ? (a/1e6).toFixed(1).replace(/\.0$/,"") + "M" : a >= 1e4 ? Math.round(a/1e3) + "K" : a >= 1000 ? (a/1e3).toFixed(1).replace(/\.0$/,"") + "K" : Math.round(a)); },
  "%": v => (Math.round(v * 10) / 10) + "%",
  "n": v => Math.round(v).toLocaleString("en-US"),
  "n1": v => (Math.round(v * 10) / 10).toLocaleString("en-US")
};
const fm = f => typeof f === "function" ? f : F[f || "n"] || F.n;
const SER = ["var(--v1)","var(--v2)","var(--v3)","var(--v4)","var(--v5)"];
const DARKTXT = {"var(--v2)":1,"var(--v3)":1,"var(--v4)":1,"var(--v5)":1}; // light fills that take near-black text
let uid = 0; const DATA = {};
const tbl = (head, rows) => `<details class="vtab"><summary>Show as table</summary><div style="overflow-x:auto"><table><tr>${head.map(h => `<th>${esc(h)}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div></details>`;
const fig = (o, body, table) => `<figure class="viz" role="group" aria-label="${esc(o.title || "")}">${o.title ? `<figcaption><b>${esc(o.title)}</b>${o.sub ? `<span>${o.sub}</span>` : ""}</figcaption>` : ""}${body}${table || ""}${o.src ? `<p class="vsrc">${o.src}</p>` : ""}</figure>`;
const leg = items => `<div class="vleg">${items.map(([n, c, ln]) => `<span><i class="${ln ? "ln" : ""}" style="background:${c}"></i>${esc(n)}</span>`).join("")}</div>`;
// value label sits just past the bar end, in text ink (bars are capped at 82-84% of the track to leave room)
const vlab = (left, w, txt) => `<span class="vval" style="left:calc(${left + w}% + 6px)">${esc(txt)}</span>`;

const V = {};
/* Horizontal bars. rows: [[label, value, note?]] */
V.bars = o => {
  const f = fm(o.fmt), mx = o.max || Math.max(...o.rows.map(r => Math.abs(r[1])), 1e-9), c = o.color || "var(--g2)";
  const body = o.rows.map(([l, v, n]) => { const w = Math.max(0.5, Math.abs(v) / mx * 100) * 0.82; const cc = typeof n === "object" && n?.c ? n.c : c;
    return `<div class="vrow"><span>${esc(l)}</span><div class="vtrk" data-tip="${esc(l)}: ${esc(f(v))}${typeof n === "string" ? " · " + esc(n) : ""}"><div class="vbar" style="left:0;width:${w}%;background:${cc}"></div>${vlab(0, w, f(v))}</div></div>`; }).join("");
  return fig(o, (o.legend ? leg(o.legend) : "") + body, tbl([o.lab || "Item", o.vlab || "Value"], o.rows.map(r => [r[0], f(r[1])])));
};
/* Waterfall. rows: [[label, value, kind]] kind "total" draws from 0; otherwise value is a change (+/-). */
V.waterfall = o => {
  const f = fm(o.fmt); let run = 0; const segs = [];
  for (const [l, v, k] of o.rows) { if (k === "total") { segs.push({l, a: 0, b: v, k, v}); run = v; } else { segs.push({l, a: run, b: run + v, k: v < 0 ? "down" : "up", v}); run += v; } }
  const lo = Math.min(0, ...segs.map(s => Math.min(s.a, s.b))), hi = Math.max(...segs.map(s => Math.max(s.a, s.b)), 1e-9), span = (hi - lo) / 0.84;
  const col = {total: "var(--g2)", down: "var(--v2)", up: "var(--v1)"};
  const body = segs.map(s => { const x0 = (Math.min(s.a, s.b) - lo) / span * 100, w = Math.max(0.6, Math.abs(s.b - s.a) / span * 100);
    const txt = s.k === "total" ? f(s.v) : (s.v < 0 ? "−" : "+") + f(Math.abs(s.v));
    return `<div class="vrow"><span>${s.k === "total" ? `<b>${esc(s.l)}</b>` : esc(s.l)}</span><div class="vtrk" data-tip="${esc(s.l)}: ${esc(txt)}${s.k !== "total" ? " · running total " + esc(f(s.b)) : ""}"><div class="vbar" style="left:${x0}%;width:${w}%;background:${col[s.k]}"></div>${vlab(x0, w, txt)}</div></div>`; }).join("");
  const kinds = [...new Set(segs.map(s => s.k))];
  const lg = leg([["Total", col.total], ["Cost or decrease", col.down], ["Increase", col.up]].filter((x, i) => kinds.includes(["total","down","up"][i])));
  return fig(o, lg + body, tbl(["Step", "Change", "Running total"], segs.map(s => [s.l, s.k === "total" ? "" : f(s.v), f(s.b)])));
};
/* Funnel. stages: [[label, value]]; shows the conversion rate between stages. */
V.funnel = o => {
  const f = fm(o.fmt), mx = Math.max(...o.stages.map(s => s[1]), 1e-9);
  const body = o.stages.map(([l, v], i) => { const w = Math.max(0.8, v / mx * 100) * 0.82; const prev = i ? o.stages[i - 1][1] : 0;
    const rate = i && prev ? `<div class="vrate">↓ ${o.rates?.[i - 1] || (Math.round(v / prev * 1000) / 10 + "%")}</div>` : "";
    return `${rate}<div class="vrow"><span>${esc(l)}</span><div class="vtrk" data-tip="${esc(l)}: ${esc(f(v))}"><div class="vbar" style="left:${(82 - w) / 2}%;width:${w}%;background:var(--g2)"></div><span class="vval" style="left:calc(${(82 + w) / 2}% + 6px)">${esc(f(v))}</span></div></div>`; }).join("");
  return fig(o, body, tbl(["Stage", "Count", "From previous"], o.stages.map((s, i) => [s[0], f(s[1]), i ? (Math.round(s[1] / o.stages[i - 1][1] * 1000) / 10) + "%" : ""])));
};
/* Tall segmented bars (parts of a whole). rows: [{label, parts:[[name, value]]}]; same part names share a colour. */
V.stack = o => {
  const f = fm(o.fmt), names = [...new Set(o.rows.flatMap(r => r.parts.map(p => p[0])))], col = n => o.colors?.[n] || SER[names.indexOf(n) % SER.length];
  const mx = o.common ? Math.max(...o.rows.map(r => r.parts.reduce((s, p) => s + p[1], 0))) : 0;
  const body = o.rows.map(r => { const tot = r.parts.reduce((s, p) => s + p[1], 0) || 1, base = mx || tot;
    return `<div class="vrow" style="${o.rows.length === 1 && !r.label ? "grid-template-columns:1fr" : ""}">${o.rows.length === 1 && !r.label ? "" : `<span>${esc(r.label)}</span>`}<div class="vseg" style="width:${(mx ? tot / mx : 1) * 100}%">${r.parts.filter(p => p[1] > 0).map(([n, v]) => { const sh = v / tot, w = v / base * 100, c = col(n);
      const lab = o.pct ? Math.round(sh * 100) + "%" : f(v);
      return `<div class="${DARKTXT[c] ? "dk" : ""}" style="flex:${v} 1 0;background:${c}" data-tip="${esc(n)}: ${esc(f(v))} (${Math.round(sh * 100)}%)" tabindex="0" aria-label="${esc(n)} ${esc(f(v))}">${w > 9 ? esc(lab) : ""}</div>`; }).join("")}</div></div>`; }).join("");
  return fig(o, leg(names.map(n => [n, col(n)])) + body, tbl(["Row", ...names, "Total"], o.rows.map(r => [r.label || "", ...names.map(n => { const p = r.parts.find(x => x[0] === n); return p ? f(p[1]) : ""; }), f(r.parts.reduce((s, p) => s + p[1], 0))])));
};
/* Flow diagram. steps: [{t, d, k, tag}] k: trig|stop|muted|ai. vert: true for a top-down list. */
V.flow = o => fig(o, `<div class="vflow ${o.vert ? "vert" : ""}">${o.steps.map((s, i) => `${i ? `<span class="varr" aria-hidden="true">${o.vert ? "↓" : "→"}</span>` : ""}<div class="vnode ${s.k ? "k-" + s.k : ""}">${s.tag ? `<span class="vtag">${esc(s.tag)}</span>` : ""}<b>${s.t}</b>${s.d ? `<small>${s.d}</small>` : ""}</div>`).join("")}</div>${o.after || ""}`);
/* Decision: one question, branches [{w (when), t (then), d, tone: good|bad|wait}] */
V.tree = o => fig(o, `<div class="vtree"><div class="vq">${o.q}</div><div class="vbr">${o.br.map(b => `<div class="vb ${b.tone ? "t-" + b.tone : ""}"><span class="w">${b.w}</span><b>${b.t}</b>${b.d ? `<small>${b.d}</small>` : ""}</div>`).join("")}</div></div>`);
/* Timeline. items: [{w (when), t, d, hot}] */
V.timeline = o => fig(o, `<div class="vtl" style="--n:${o.items.length}">${o.items.map(i => `<div class="${i.hot ? "hot" : ""}"><small>${i.w}</small><b>${i.t}</b>${i.d ? `<small>${i.d}</small>` : ""}</div>`).join("")}</div>`);
/* 2x2 map. pts: [{n, x, y, me, l}] in 0..1; ax: [x label, y label]; zones: [{t, x, y}] */
V.quad = o => fig(o, `<div class="vquad"><div class="mid"></div>${(o.zones || []).map(z => `<span class="zone" style="left:${z.x * 100}%;top:${(1 - z.y) * 100}%">${esc(z.t)}</span>`).join("")}${o.pts.map(p => `<span class="pt ${p.me ? "me" : ""} ${p.l ? "l" : ""}" style="left:${p.x * 100}%;top:${(1 - p.y) * 100}%;${p.l ? "transform:translate(calc(-100% + 5px),-50%)" : "transform:translate(-5px,-50%)"}"><i></i>${esc(p.n)}</span>`).join("")}<span class="ax x" style="left:0">${esc(o.ax[0][0])}</span><span class="ax x" style="right:0">${esc(o.ax[0][1])}</span><span class="ax y" style="bottom:0">${esc(o.ax[1][0])}</span><span class="ax y" style="top:0">${esc(o.ax[1][1])}</span></div>`);
/* Forces: two columns, toward change and against change */
V.forces = o => fig(o, `<div class="vforce">${o.cells.map(c => `<div class="${c.to ? "to" : "ag"}"><span class="h">${c.to ? "→ Toward change" : "← Against change"}</span><b>${c.t}</b><small>${c.d}</small></div>`).join("")}</div>${o.after || ""}`);
/* Zones scale over whole-number bins 0..max-1: zones [{to, t, r, tone}]; value marks a result; ticks label each bin */
V.zones = o => { const mx = o.max; let a = 0;
  const z = o.zones.map(x => { const s = `<div style="flex:${x.to - a} 1 0;background:${x.tone === "good" ? "var(--v3)" : x.tone === "bad" ? "var(--v2)" : "var(--v4)"}" class="dk" data-tip="${esc(x.t)}: ${esc(x.r)}">${esc(x.t)}</div>`; a = x.to; return s; }).join("");
  const p = (o.value + 0.5) / mx * 100;
  return fig(o, `<div class="vseg">${z}</div><div style="position:relative;height:22px;margin-top:2px"><span style="position:absolute;left:${p}%;transform:translateX(-50%);text-align:center;font-size:12px;font-weight:600;white-space:nowrap">▲ ${esc(o.vlabel)}</span></div><div style="position:relative;height:16px;color:var(--mut);font-size:12px">${o.ticks.map((t, i) => `<span style="position:absolute;left:${(i + 0.5) / mx * 100}%;transform:translateX(-50%)">${esc(t)}</span>`).join("")}</div>`, tbl(["Zone", "Range"], o.zones.map(x => [x.t, x.r])));
};
/* Intervals: rows [{l, p, lo, hi}] in %, domain [a,b] */
V.intervals = o => { const [a, b] = o.domain, X = v => (v - a) / (b - a) * 100;
  const body = o.rows.map((r, i) => `<div class="vrow"><span>${esc(r.l)}</span><div class="vtrk" data-tip="${esc(r.l)}: ${r.p.toFixed(1)}% (95% range ${r.lo.toFixed(1)}% to ${r.hi.toFixed(1)}%)"><div style="position:absolute;top:50%;height:6px;margin-top:-3px;border-radius:3px;left:${X(r.lo)}%;width:${X(r.hi) - X(r.lo)}%;background:${SER[i]};opacity:.45"></div><div style="position:absolute;top:50%;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;left:${X(r.p)}%;background:${SER[i]};box-shadow:0 0 0 2px var(--card)"></div></div></div>`).join("");
  const ticks = []; const step = (b - a) <= 20 ? 5 : (b - a) <= 50 ? 10 : 20; for (let t = Math.ceil(a / step) * step; t <= b; t += step) ticks.push(t);
  return fig(o, leg(o.rows.map((r, i) => [r.l, SER[i]])) + body + `<div class="vrow"><span></span><div style="position:relative;height:16px;border-top:1px solid var(--vgrid)">${ticks.map(t => `<span style="position:absolute;left:${X(t)}%;transform:translateX(-50%);font-size:11px;color:var(--mut)">${t}%</span>`).join("")}</div></div>` + (o.after || ""), tbl(["Version", "Rate", "95% low", "95% high"], o.rows.map(r => [r.l, r.p.toFixed(1) + "%", r.lo.toFixed(1) + "%", r.hi.toFixed(1) + "%"])));
};
/* Line chart, drawn at real width. series: [{n, pts:[[x,y]], dash}]; refs: [{y, t}]; marks: [{x, t}]; x: {fmt, t}; y: {fmt}; area: true fills a single series */
V.line = o => { const id = "vp" + (++uid); DATA[id] = o; const fy = fm(o.y?.fmt), fx = fm(o.x?.fmt);
  const xs = o.series[0].pts.map(p => p[0]);
  const lg = o.series.length > 1 ? leg(o.series.map((s, i) => [s.n, s.c || SER[i], 1])) : "";
  return fig(o, lg + `<div class="vplot" data-vid="${id}" style="height:${o.h || 230}px"></div>`, tbl([o.x?.t || "x", ...o.series.map(s => s.n)], xs.map((x, i) => [fx(x), ...o.series.map(s => s.pts[i] ? fy(s.pts[i][1]) : "")])));
};
function drawLine(el) {
  const o = DATA[el.dataset.vid]; if (!o) return; const W = el.clientWidth; if (!W) return; if (el._w === W) return; el._w = W;
  const H = o.h || 230, m = {l: 54, r: 16 + (o.endLabels ? 70 : 0), t: 12, b: 34}, fy = fm(o.y?.fmt), fx = fm(o.x?.fmt), fyt = fm(o.y?.tick || o.y?.fmt);
  const all = o.series.flatMap(s => s.pts), x0 = Math.min(...all.map(p => p[0])), x1 = Math.max(...all.map(p => p[0]));
  let y0 = Math.min(0, ...all.map(p => p[1]), ...(o.refs || []).map(r => r.y)), y1 = Math.max(...all.map(p => p[1]), ...(o.refs || []).map(r => r.y)) * 1.06 || 1;
  if (o.y?.min != null) y0 = o.y.min;
  const nice = (span) => { const r = span / 4, p = 10 ** Math.floor(Math.log10(r)), n = r / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p; };
  const st = nice(y1 - y0); y0 = Math.floor(y0 / st) * st; y1 = Math.ceil(y1 / st) * st;
  const X = x => m.l + (x - x0) / ((x1 - x0) || 1) * (W - m.l - m.r), Y = y => m.t + (1 - (y - y0) / ((y1 - y0) || 1)) * (H - m.t - m.b);
  let s = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.title || "chart")}">`;
  for (let t = y0; t <= y1 + 1e-9; t += st) s += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(t)}" y2="${Y(t)}" style="stroke:var(--vgrid);stroke-width:1"/><text x="${m.l - 8}" y="${Y(t) + 4}" text-anchor="end">${esc(fyt(t))}</text>`;
  if (y0 < 0) s += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(0)}" y2="${Y(0)}" style="stroke:var(--mut);stroke-width:1"/>`;
  const xt = o.x?.ticks || (() => { const n = Math.min(xs(o).length, Math.max(2, Math.floor((W - m.l - m.r) / 70))); const a = []; const step = Math.max(1, Math.ceil((x1 - x0) / n)); for (let x = x0; x <= x1; x += step) a.push(x); return a; })();
  for (const x of xt) s += `<text x="${X(x)}" y="${H - m.b + 18}" text-anchor="middle">${esc(fx(x))}</text>`;
  if (o.x?.t) s += `<text x="${W - m.r}" y="${H - 2}" text-anchor="end">${esc(o.x.t)}</text>`;
  for (const r of o.refs || []) s += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(r.y)}" y2="${Y(r.y)}" style="stroke:var(--ink);stroke-width:1;opacity:.55"/><text x="${m.l + 6}" y="${Y(r.y) - 6}" style="fill:var(--ink)">${esc(r.t)}</text>`;
  for (const k of o.marks || []) s += `<line x1="${X(k.x)}" x2="${X(k.x)}" y1="${m.t}" y2="${H - m.b}" style="stroke:var(--ink);stroke-width:1;opacity:.4"/><text x="${X(k.x) + 5}" y="${m.t + 12}" style="fill:var(--ink)">${esc(k.t)}</text>`;
  o.series.forEach((se, i) => { const c = se.c || (o.series.length === 1 ? "var(--g2)" : SER[i]); const d = se.pts.map((p, j) => (j ? "L" : "M") + X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1)).join("");
    if (o.area && o.series.length === 1) s += `<path d="${d}L${X(se.pts.at(-1)[0])},${Y(Math.max(y0, 0))}L${X(se.pts[0][0])},${Y(Math.max(y0, 0))}Z" style="fill:${c};opacity:.1"/>`;
    s += `<path d="${d}" style="fill:none;stroke:${c};stroke-width:2;stroke-linejoin:round;stroke-linecap:round${se.dash ? ";stroke-dasharray:5 4" : ""}"/>`;
    const e = se.pts.at(-1); s += `<circle cx="${X(e[0])}" cy="${Y(e[1])}" r="4" style="fill:${c};stroke:var(--card);stroke-width:2"/>`;
    if (o.endLabels) s += `<text x="${X(e[0]) + 8}" y="${Y(e[1]) + 4}" style="fill:var(--ink)">${esc(fy(e[1]))}</text>`; });
  s += `<g class="vx" style="display:none"><line y1="${m.t}" y2="${H - m.b}" style="stroke:var(--mut);stroke-width:1"/>${o.series.map((se, i) => `<circle r="4" style="fill:${se.c || (o.series.length === 1 ? "var(--g2)" : SER[i])};stroke:var(--card);stroke-width:2"/>`).join("")}</g>`;
  s += `<rect x="${m.l}" y="0" width="${W - m.l - m.r}" height="${H}" style="fill:transparent" class="vhit"/></svg>`;
  el.innerHTML = s;
  const svg = el.firstChild, g = svg.querySelector(".vx"), hit = svg.querySelector(".vhit"), pts0 = o.series[0].pts;
  const show = ev => { const r = svg.getBoundingClientRect(), mx = ev.clientX - r.left; let j = 0, best = 1e9;
    pts0.forEach((p, k) => { const d = Math.abs(X(p[0]) - mx); if (d < best) { best = d; j = k; } });
    const x = pts0[j][0]; g.style.display = ""; g.querySelector("line").setAttribute("x1", X(x)); g.querySelector("line").setAttribute("x2", X(x));
    g.querySelectorAll("circle").forEach((c, i) => { const p = o.series[i].pts[j]; if (p) { c.setAttribute("cx", X(p[0])); c.setAttribute("cy", Y(p[1])); c.style.display = ""; } else c.style.display = "none"; });
    tip(`<b>${esc((o.x?.t ? o.x.t + " " : "") + fx(x))}</b>` + o.series.map(se => se.pts[j] ? `<br>${esc(se.n)}: ${esc(fy(se.pts[j][1]))}` : "").join(""), ev.clientX, ev.clientY); };
  hit.addEventListener("pointermove", show); hit.addEventListener("pointerdown", show);
  hit.addEventListener("pointerleave", () => { g.style.display = "none"; untip(); });
}
const xs = o => o.series[0].pts;

/* tooltip */
let T; const tip = (h, x, y) => { if (!T) { T = document.createElement("div"); T.id = "vtip"; T.setAttribute("role", "tooltip"); document.body.appendChild(T); } T.innerHTML = h; T.classList.add("on");
  const w = T.offsetWidth, hh = T.offsetHeight; T.style.left = Math.min(innerWidth - w - 8, x + 14) + "px"; T.style.top = Math.max(8, y - hh - 10) + "px"; };
const untip = () => T && T.classList.remove("on");
document.addEventListener("pointerover", e => { const t = e.target.closest?.(".viz [data-tip]"); if (t) { const r = t.getBoundingClientRect(); tip(esc(t.dataset.tip), Math.min(e.clientX, r.right), r.top + 4); } });
document.addEventListener("pointerout", e => { if (e.target.closest?.(".viz [data-tip]")) untip(); });
document.addEventListener("focusin", e => { const t = e.target.closest?.(".viz [data-tip]"); if (t) { const r = t.getBoundingClientRect(); tip(esc(t.dataset.tip), r.left, r.top); } });
document.addEventListener("focusout", untip);

/* draw line charts when they appear and when their width changes */
const ro = new ResizeObserver(es => es.forEach(e => drawLine(e.target)));
const scan = root => (root.querySelectorAll ? root.querySelectorAll(".vplot[data-vid]") : []).forEach(el => { if (!el._ro) { el._ro = 1; ro.observe(el); } drawLine(el); });
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && scan(n.matches?.(".vplot") ? n.parentNode : n)))).observe(document.documentElement, {childList: true, subtree: true});
// theme toggles change CSS variables only; SVG uses var(), so nothing to redraw.
V.fmt = F;
window.VIZ = V;
})();
