/* virtual_bank visual reports: shared helpers. Classic script (works from file://). */
(function () {
  const D = window.VB;
  const byId = new Map(D.entities.map(e => [e.id, e]));
  const kids = new Map();
  for (const e of D.entities) {
    if (e.parent && byId.has(e.parent)) {
      if (!kids.has(e.parent)) kids.set(e.parent, []);
      kids.get(e.parent).push(e);
    }
  }
  for (const list of kids.values()) list.sort((a, b) => a.id.localeCompare(b.id));
  const roots = D.entities.filter(e => !e.parent || !byId.has(e.parent)).sort((a, b) => a.level - b.level || a.id.localeCompare(b.id));

  function flag(cc) {
    if (!cc || cc.length !== 2) return "🏳";
    return String.fromCodePoint(...[...cc.toUpperCase()].map(c => 0x1F1E6 + c.charCodeAt(0) - 65));
  }
  function gbp(v) {
    if (v == null) return "–";
    const a = Math.abs(v);
    if (a >= 1e9) return "£" + (v / 1e9).toFixed(2) + "bn";
    if (a >= 1e6) return "£" + (v / 1e6).toFixed(1) + "m";
    if (a >= 1e3) return "£" + (v / 1e3).toFixed(0) + "k";
    return "£" + v.toFixed(0);
  }
  function esc(s) {
    return String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }
  /** Branches are part of a legal entity and never in D.entities (ADR 0049). */
  const branches = new Map((D.branches || []).map(b => [b.id, b])), branchesOf = new Map();
  for (const b of branches.values()) { if (!branchesOf.has(b.e)) branchesOf.set(b.e, []); branchesOf.get(b.e).push(b); }
  /** Two flags: the country of the legal entity it is a branch of, then the country the branch is in. */
  function branchFlags(b) {
    const e = byId.get(b.e);
    return `<span class="flags" role="img" aria-label="${esc(e.countryName || e.country)} legal entity, branch in ${esc(b.countryName || b.country)}">${flag(e.country)}<i>›</i>${flag(b.country)}</span>`;
  }
  const branchName = b => `${b.city || b.countryName || b.country} branch`;
  function branchTip(b, extra) {
    const e = byId.get(b.e);
    return `<b>${branchFlags(b)} ${esc(b.name)}</b><br>A branch, not a legal entity
      <table><tr><td class="k">Branch ID</td><td class="mono">${esc(b.id)}</td></tr>
      <tr><td class="k">Legal entity</td><td><span class="mono">${esc(e.id)}</span> ${esc(e.name)}, ${esc(e.countryName || e.country)}</td></tr>
      <tr><td class="k">Branch is in</td><td>${esc(b.countryName || b.country)}${b.city ? ", " + esc(b.city) : ""}</td></tr>${extra || ""}</table>`;
  }
  /** The flag shown on a limit that is with a branch. Nothing if it is not. */
  function branchTag(id) {
    const b = branches.get(id);
    return b ? `<span class="br" title="${esc(b.name)} (${esc(b.id)}): a branch of ${esc(byId.get(b.e).name)}, not a legal entity">${branchFlags(b)} ${esc(branchName(b))}</span>` : "";
  }
  function params() { return new URLSearchParams(location.search); }

  /** Entities in depth-first order (parents before children), the order every view shares. */
  function dfs() {
    const out = [];
    const walk = e => { out.push(e); (kids.get(e.id) || []).forEach(walk); };
    roots.forEach(walk);
    return out;
  }
  function ancestors(id) {
    const out = [];
    let e = byId.get(id);
    while (e) { out.push(e.id); e = e.parent ? byId.get(e.parent) : null; }
    return out;   // self first, root last
  }
  function rfClass(e) { return e.rfb ? "rfb" : "nrfb"; }
  function roleText(e) { return (e.roles || []).map(r => r.replace(/_/g, " ")).join(", "); }

  function entityTip(e, extra) {
    const pct = e.pct == null ? "" :
      `<tr><td class="k">Owned by parent</td><td>${e.pct.toFixed(2)}%${e.controlling ? "" : " (non-controlling)"}</td></tr>`;
    return `<b>${flag(e.country)} <span class="mono">${esc(e.id)}</span> ${esc(e.name)}</b>
      <table>
      <tr><td class="k">Mnemonic</td><td class="mono">${esc(e.mnemonic || "")}</td></tr>
      <tr><td class="k">Level</td><td>${e.level}${e.parent ? ` · parent <span class="mono">${esc(e.parent)}</span>` : ""}</td></tr>
      <tr><td class="k">Type</td><td>${esc((e.type || "").replace(/_/g, " "))}</td></tr>
      <tr><td class="k">Country</td><td>${esc(e.countryName || e.country)}${e.city ? ", " + esc(e.city) : ""}</td></tr>
      ${e.regulator ? `<tr><td class="k">Regulator</td><td>${esc(e.regulator)}</td></tr>` : ""}
      ${pct}
      <tr><td class="k">Ring fence</td><td>${e.rfb ? "Ring-fenced sub-group" : "Outside the ring fence"}</td></tr>
      ${e.roles && e.roles.length ? `<tr><td class="k">Roles</td><td>${esc(roleText(e))}</td></tr>` : ""}
      <tr><td class="k">Balance sheet</td><td class="num">${gbp(e.assets)}</td></tr>
      ${extra || ""}
      </table>`;
  }

  const tipEl = document.createElement("div");
  tipEl.className = "tip";
  tipEl.setAttribute("role", "tooltip");
  document.addEventListener("DOMContentLoaded", () => document.body.appendChild(tipEl));
  function tip(html, ev) {
    if (!html) { tipEl.style.display = "none"; return; }
    tipEl.innerHTML = html;
    tipEl.style.display = "block";
    const pad = 14, w = tipEl.offsetWidth, h = tipEl.offsetHeight;
    let x = ev.clientX + pad, y = ev.clientY + pad;
    if (x + w > innerWidth - 8) x = ev.clientX - w - pad;
    if (y + h > innerHeight - 8) y = ev.clientY - h - pad;
    tipEl.style.left = Math.max(8, x) + "px";
    tipEl.style.top = Math.max(8, y) + "px";
  }

  /** The website's menu (config/site.yaml, written to site.js). Nothing if a page is used on its own. */
  function navMenu() {
    const S = window.VB_SITE;
    if (!S) return "";
    const here = location.pathname.split("/").pop() || "index.html";
    return `<details class="vb-nav"><summary>Sections</summary><nav aria-label="Sections">` + S.menu.map(m =>
      `<a href="${esc(m.file)}"${m.file === here ? ' aria-current="page"' : ""}><b>${esc(m.title)}</b><span>${esc(m.about)}</span></a>`).join("") +
      `<p>Signed in as ${S.access.person ? esc(S.access.person) + ", " : ""}${esc(S.access.roleName)}. Access control is ${S.access.enforced ? "on" : "not switched on"}.</p>` +
      (S.access.signOut ? `<form method="post" action="signout"><button>Sign out</button></form>` : "") + "</nav></details>";
  }
  document.addEventListener("click", e => {
    document.querySelectorAll(".vb-nav[open]").forEach(d => { if (!d.contains(e.target)) d.removeAttribute("open"); });
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") document.querySelectorAll(".vb-nav[open]").forEach(d => { d.removeAttribute("open"); d.querySelector("summary").focus(); });
  });

  /** What a limit is for, who runs it and who answers for it, as text. Blank where nothing is recorded (ADR 0046, 0047). */
  function limitInfo(id) {
    const I = window.VB_LIMIT_INFO, x = I && I.limits[id], out = { purpose: "", pname2: "", text: "", desk: "", func: "", as: "", runs: "", rm: "", co: "", owner: "", exec: "" };
    if (!x) return out;
    const d = I.desks[x[2]], roles = Object.keys(I.roles);
    const held = k => { const h = x[6][roles.indexOf(k)]; return h && h[0] === "CURRENT" ? h[1].map(p => I.people[p][0] || p).join(", ") : ""; };
    return { purpose: x[0] || "", pname2: x[0] ? I.purposes[x[0]].name : "", text: x[1] == null ? "" : I.texts[x[1]], desk: x[2] || "", func: d ? d[1] || "" : "", as: x[3] || "",
             runs: d ? `${d[0]}, ${I.as[x[3]] || "capacity not recorded"}` : "", rm: held("relationship_manager"), co: held("credit_officer"),
             owner: held("risk_owner"), exec: held("accountable_executive") };
  }
  /** To the part of the help page about this page. */
  function helpLink() {
    const here = (location.pathname.split("/").pop() || "index.html").replace(".html", "");
    if (!window.VB_SITE || here === "help") return "";
    const part = { entity: "entities", limit: "limit", radial: "entity_tree", geo: "network", distribution: "network", regulation_audit: "guidance", index: "portfolio" }[here] || here;
    return `<a class="home help" href="help.html#${part}" title="What this view is and how to use it">How to use this</a>`;
  }

  /** What the reader does not get to see, so that a short list or a small total is not taken for the whole (ADR 0048). */
  function notice(after) {
    const text = window.VB_SITE?.access.notice;
    if (!text) return;
    const p = document.createElement("p");
    p.className = "vb-notice"; p.textContent = text;
    after.after(p);
  }
  const mayExport = () => !window.VB_SITE?.access.actions || window.VB_SITE.access.actions.includes("export");
  /** A server cannot see a file made in the browser, so the page tells it, for the access log. */
  function tellServer(made) {
    if (window.VB_SITE?.access.enforced) fetch("exported", { method: "POST", body: new URLSearchParams({ made }) }).catch(() => {});
  }

  /** Said when balances are older than the reporting date, as loans often are between month ends (ADR 0055). */
  function stampText() {
    const b = D.balances;
    return !b || b[0] === D.asOf ? "" : b[0] === b[1] ? ` · balances of ${esc(b[0])}` : ` · balances of ${esc(b[0])} to ${esc(b[1])}`;
  }

  /** Said on every page if the figures replaced others that had been published (ADR 0056). */
  const correctedText = () => D.corrected ? ` · <a href="changes.html#p-fixed">corrected ${esc(D.corrected)}</a>` : "";

  /** Standard top bar with the return-to-menu button. */
  function topbar(title) {
    const bar = document.createElement("header");
    bar.className = "topbar";
    bar.innerHTML = `<a class="vb-brand" href="index.html" title="virtual_bank reporting menu"><img src="icon.svg" alt="virtual_bank"></a>
      <a class="home" href="index.html" title="Return to the reporting menu">← Main menu</a>
      ${navMenu()}
      <div><h1>${esc(title)}</h1>
      <div class="sub">${esc(D.bank)} · as of ${esc(D.asOf)}${stampText()}${correctedText()} · ruleset ${esc(D.ruleset)}${D.preview ? " · <b>Preview: these figures have not passed the publishing checks</b>" : ""}</div></div>
      <div class="spacer"></div>${helpLink()}`;
    document.body.prepend(bar);
    notice(bar);
    document.title = title + " · virtual_bank";
    return bar;
  }

  /** Wheel-zoom and drag-pan on an SVG, by rewriting its viewBox. */
  function panZoom(svg, box) {
    let [x, y, w, h] = box;
    const base = box.slice();
    const set = () => svg.setAttribute("viewBox", `${x} ${y} ${w} ${h}`);
    set();
    svg.addEventListener("wheel", ev => {
      ev.preventDefault();
      const r = svg.getBoundingClientRect();
      const s = Math.min(r.width / w, r.height / h);
      const ox = (r.width - w * s) / 2, oy = (r.height - h * s) / 2;
      const px = x + (ev.clientX - r.left - ox) / s, py = y + (ev.clientY - r.top - oy) / s;
      const k = Math.exp(ev.deltaY * 0.0015);
      const nw = Math.min(base[2] * 2, Math.max(base[2] / 20, w * k));
      const kk = nw / w;
      x = px - (px - x) * kk; y = py - (py - y) * kk; w = nw; h = h * kk;
      set();
    }, { passive: false });
    let drag = null;
    svg.addEventListener("pointerdown", ev => {
      if (ev.button !== 0) return;
      drag = { cx: ev.clientX, cy: ev.clientY, x, y, moved: false };
    });
    window.addEventListener("pointermove", ev => {
      if (!drag) return;
      const r = svg.getBoundingClientRect();
      const s = Math.min(r.width / w, r.height / h);
      const dx = ev.clientX - drag.cx, dy = ev.clientY - drag.cy;
      if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true;
      x = drag.x - dx / s; y = drag.y - dy / s;
      set();
    });
    window.addEventListener("pointerup", () => {
      if (drag && drag.moved) { svg.dataset.dragged = "1"; setTimeout(() => delete svg.dataset.dragged, 0); }
      drag = null;
    });
    return { reset() { [x, y, w, h] = base.slice(); set(); } };
  }

  const NS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  /* ---- style tokens (theme.css, from config/report_style.yaml) ------------------------------ */
  function css(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }
  function ramp() { const n = +css("--ramp-n") || 0; return Array.from({ length: n }, (_, i) => css(`--ramp-${i + 1}`)); }

  /* ---- export: the page as shown, as static HTML, CSV or PDF (ADR 0018) ---------------------- */
  const page = () => (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "");
  const fname = ext => `${page()}_${(D && D.asOf) || "report"}.${ext}`;
  function download(name, text, type) {
    if (!mayExport()) return;
    tellServer(name);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  function withStyles(fn) {      // styles.js holds theme.css, common.css and the icon as text: works from file://
    if (window.VB_CSS) return fn();
    const s = document.createElement("script");
    s.src = "styles.js"; s.onload = fn; s.onerror = fn;
    document.head.appendChild(s);
  }
  function exportHTML() {
    withStyles(() => {
      const doc = document.documentElement.cloneNode(true);
      const live = [...document.querySelectorAll("canvas")], copies = [...doc.querySelectorAll("canvas")];
      live.forEach((c, i) => {
        try {
          const img = document.createElement("img");
          img.src = c.toDataURL("image/png"); img.className = c.className; img.style.cssText = c.style.cssText;
          img.width = c.clientWidth || c.width; img.height = c.clientHeight || c.height;
          copies[i].replaceWith(img);
        } catch (e) { /* tainted canvas: left out */ }
      });
      const ctl = [...document.querySelectorAll("select, input")], cc = [...doc.querySelectorAll("select, input")];
      ctl.forEach((x, i) => {
        const c = cc[i]; if (!c) return;
        if (x.tagName === "SELECT") [...c.options].forEach((o, k) => k === x.selectedIndex ? o.setAttribute("selected", "") : o.removeAttribute("selected"));
        else c.setAttribute("value", x.value);
        c.setAttribute("disabled", "");
      });
      doc.querySelectorAll("script, .vb-export, .tip, #tip").forEach(n => n.remove());
      const sheets = window.VB_CSS || {};
      doc.querySelectorAll('link[rel="stylesheet"]').forEach(l => {
        const t = sheets[l.getAttribute("href")];
        if (t != null) { const st = document.createElement("style"); st.textContent = t; l.replaceWith(st); }
      });
      if (window.VB_ICON) {
        const uri = "data:image/svg+xml," + encodeURIComponent(window.VB_ICON);
        doc.querySelectorAll('link[rel="icon"], img[src="icon.svg"]').forEach(n => n.setAttribute(n.tagName === "LINK" ? "href" : "src", uri));
      }
      const note = `<!-- Static snapshot of ${page()}.html as shown, exported ${new Date().toISOString()}. virtual_bank: fictitious bank, synthetic data. -->`;
      download(fname("html"), "<!doctype html>\n" + note + "\n" + doc.outerHTML, "text/html");
    });
  }
  const cell = v => { v = v == null ? "" : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  const lines = rows => rows.map(r => r.map(cell).join(",")).join("\n");
  function tableCSV() {
    const ts = [...document.querySelectorAll("table")].filter(t => t.offsetParent !== null && !t.closest(".tip, #tip"));
    return ts.map(t => {
      const head = t.dataset.title || (t.closest("[data-title]") || {}).dataset?.title ||
        (t.closest(".panel, section, .wrap") || document).querySelector("h2, h3")?.textContent || "";
      return (head ? cell(head.trim()) + "\n" : "") + lines([...t.rows].map(r => [...r.cells].map(c => c.innerText.trim())));
    }).join("\n\n");
  }
  function dataCSV() {        // a diagram with no table on screen: its data
    const out = [];
    if (D && D.entities) {
      const keys = ["id", "mnemonic", "name", "level", "parent", "type", "country", "city", "rfb", "pct", "controlling", "assets"];
      out.push("Legal entities\n" + lines([keys, ...D.entities.map(e => keys.map(k => e[k]))]));
    }
    if (D && D.branches?.length) out.push("Branches (part of a legal entity, not legal entities)\n" + lines([["branch_id", "legal_entity", "legal_entity_country", "name", "branch_country", "city"],
      ...D.branches.map(b => [b.id, b.e, byId.get(b.e).country, b.name, b.country, b.city])]));
    if (D && D.intragroup) out.push("Intragroup exposures (aggregated)\n" + lines([["holder", "counterparty", "product", "ring_fence", "count", "gbp", "tenor"], ...D.intragroup]));
    if (D && D.external) out.push("External exposures (aggregated)\n" + lines([["holder", "segment", "product", "count", "gbp", "tenor", "country"], ...D.external]));
    return out.join("\n\n");
  }
  function exportCSV() {
    const text = typeof window.VB_EXPORT_CSV === "function" ? window.VB_EXPORT_CSV() : (tableCSV() || dataCSV());
    download(fname("csv"), "\ufeff" + text + "\n", "text/csv");
  }
  function exportPDF() { tellServer(fname("pdf")); window.print(); }    // the browser's print dialog: Save as PDF
  function exportBar() {
    if (!mayExport()) return;
    const host = document.querySelector(".topbar") || document.querySelector(".controls");
    if (!host || host.querySelector(".vb-export")) return;
    const bar = document.createElement("div");
    bar.className = "vb-export";
    bar.innerHTML = `<button type="button" data-x="html" title="Download this page as shown, as one self-contained HTML file">Export HTML</button>
      <button type="button" data-x="csv" title="Download the tables on this page (or its data) as CSV">CSV</button>
      <button type="button" data-x="pdf" title="Print this page; choose Save as PDF">PDF</button>`;
    bar.onclick = e => { const x = e.target.dataset.x; if (x === "html") exportHTML(); else if (x === "csv") exportCSV(); else if (x === "pdf") exportPDF(); };
    host.appendChild(bar);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(exportBar, 0));
  else setTimeout(exportBar, 0);

  window.VBU = { D, byId, kids, branches, branchesOf, branchFlags, branchName, branchTip, branchTag, roots, flag, gbp, esc, params, dfs, ancestors, rfClass, entityTip, tip,
                 topbar, notice, mayExport, navMenu, helpLink, limitInfo, panZoom, el, css, ramp, exportHTML, exportCSV, exportPDF };
})();
