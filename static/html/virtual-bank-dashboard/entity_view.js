/* The legal entity tree with two switches (ADR 0035): the facilities and limits between the entities shown, and every
   ID each legal entity is held under. limits.html starts with the first on, data_entities.html with the second.
   Needs data.js, limits.js, common.js and tree.js. */
(function () {
VBU.entityView = function (start) {
  const { D, byId, flag, gbp, esc, params, entityTip, tip, topbar, panZoom, el, dfs } = VBU;
  topbar(start.title);
  const $ = id => document.getElementById(id);
  const L = window.VB_LIMITS, q = params(), ROWS = 400, EXT = "EXT";
  document.body.insertAdjacentHTML("beforeend", `
  <div class="controls">
    <label class="switch"><input type="checkbox" role="switch" id="on"> Show limits</label>
    <label class="switch"><input type="checkbox" role="switch" id="ids"> Show IDs</label>
    <label class="switch" title="A branch is the legal entity itself in another place. The legal structure has none, so they are off to start with"><input type="checkbox" role="switch" id="branches"> Show branches</label>
    <label class="switch lim" title="Switch the list off to give the diagram the whole panel"><input type="checkbox" role="switch" id="lst"> Show list</label>
    <label class="switch" id="sysw"><input type="checkbox" role="switch" id="sys"> System records</label>
    <label class="ctl">Expand to level <select id="depth"></select></label>
    <button id="all">Expand all</button>
    <button id="none">Collapse to group</button>
    <label class="ctl">Find entity <input id="find" list="ents" placeholder="ID or name" size="9"></label>
    <datalist id="ents"></datalist>
    <label class="ctl lim">Limits
      <select id="scope"><option value="between">Between the selected entities</option>
        <option value="group">Selected to any group entity</option>
        <option value="all">Selected to group and external clients</option></select></label>
    <div class="ctl lim" id="ig"><span>Intragroup</span><button id="igb" aria-haspopup="true" aria-expanded="false" aria-controls="igm"></button><div id="igm" hidden></div></div>
    <label class="ctl lim">Type <select id="type"><option value="">Hard and soft</option><option value="Hard">Hard</option><option value="Soft">Soft</option></select></label>
    <label class="ctl lim">Product <select id="product"><option value="">All products</option></select></label>
    <label class="ctl lim">Purpose <select id="purpose"><option value="">All purposes</option></select></label>
    <label class="ctl lim">Run by <select id="desk"><option value="">Any desk</option></select></label>
    <label class="ctl lim" id="brw">With a branch <select id="branch"><option value="">All limits</option><option value="to">Borrower's branch</option><option value="from">Lender's branch</option>
      <option value="any">Either side</option><option value="none">No branch</option></select></label>
    <label class="ctl lim">Use <select id="use"><option value="">Any</option><option value="over">Over limit</option>
      <option value="near">90% used or more</option><option value="none">Nothing drawn</option></select></label>
    <label class="ctl lim">Diagram <select id="view"><option value="">Whole group</option><option value="ig">Split by intragroup</option></select></label>
    <span id="lost"></span>
  </div>
  <main id="main">
    <div id="tree"></div>
    <div id="split" role="separator" aria-orientation="vertical" aria-label="Resize the panels" tabindex="0"></div>
    <section id="side" aria-label="Facilities and limits">
      <div id="head"><div id="who"></div><div id="sum"></div></div>
      <div id="ring"><div id="key"></div>
        <svg id="net" role="img" aria-label="Chord diagram: the holding company as the outer ring, the legal entities and their IDs inside it, and the limits between them"></svg></div>
      <div id="note"></div>
      <div id="list" tabindex="0"></div>
    </section>
  </main>`);

  // ---- the data ---------------------------------------------------------------
  const CAPS = Object.keys(L.capacities);
  const LOST = { MISSING_REF: "no legal entity reference", UNKNOWN_ENTITY: "unknown legal entity reference",
                 ENTITY_NOT_LIVE: "legal entity not live at this date", NOT_DERIVED: "not resolved" };
  const inst = new Map(L.instances.map(([id, e, cap]) => [id, { id, e, cap }]));
  const idsOf = new Map(D.entities.map(e => [e.id, []]));
  for (const i of inst.values()) if (idsOf.has(i.e)) idsOf.get(i.e).push(i);
  for (const a of idsOf.values()) a.sort((x, y) => CAPS.indexOf(x.cap) - CAPS.indexOf(y.cap));
  const recsOf = new Map(), orphans = [];
  for (const [system, kind, code, e, status] of L.records) {
    if (!e || !byId.has(e)) { orphans.push([system, kind, code, status]); continue; }
    if (!recsOf.has(e)) recsOf.set(e, new Map());
    const m = recsOf.get(e);
    if (!m.has(system)) m.set(system, { codes: [], books: [] });
    m.get(system)[kind === "book" ? "books" : "codes"].push(code);
  }
  const lend = e => e + ":L";                    // the entity's own (master) ID, as lender
  const all = L.limits.map(([id, h, c, p, lim, used, n, com, appr, rev, iid, notice]) => {
    const x = L.parties[c], [pname, type, sub] = L.products[p];
    const kind = !x ? "IG" : x[1] === "EXTERNAL" ? "EXT" : "LOST";
    const i = kind === "IG" ? inst.get(iid) : null, cap = kind === "EXT" ? "EXT" : i ? i.cap : null;
    const to = kind === "EXT" ? EXT : kind === "IG" ? (i ? i.id : lend(c)) : null;
    const [lb, bb] = L.branchOf[id] || [];
    return { id, lb, bb, brFault: L.branchFaults[id], h, c, p, pname, type, sub, lim, used, n, com, appr, rev, kind, cap, notice, ...VBU.limitInfo(id), iid: i ? i.id : "",
             cname: x ? x[0] : byId.get(c)?.name || c, why: x ? x[3] : "", wrong: L.wrong[id],
             free: Math.max(0, lim - used), pct: lim ? used / lim : 0, over: used > lim + 0.01, to,
             key: to && h + ">" + to };
  });
  /** The part of the circle a limit is in: the intragroup of the borrower's ID. */
  const secOf = r => r.kind === "EXT" ? "EXT" : r.cap || "NONE";
  /** Two diagrams (ADR 0045). Whole group: each entity once, so lines cross the circle. Split: one part for each intragroup. */
  const byIg = () => $("view").value === "ig", ALL = "ALL";
  const layOf = r => byIg() ? secOf(r) : ALL;
  const HOLD = VBU.roots.length === 1 ? VBU.roots[0] : null;             // everything consolidates to it
  const holdId = c => `${HOLD.id}-G-${c}`;                               // its consolidation ID for an intragroup: made here, not held in CRS
  const byInst = new Map();
  for (const r of all) if (r.iid) { const b = byInst.get(r.iid) || [0, 0]; b[0]++; b[1] += r.lim; byInst.set(r.iid, b); }
  const atBranch = new Map();                                // branch -> limits to it and from it
  for (const r of all) for (const b of new Set([r.lb, r.bb])) if (b) { const x = atBranch.get(b) || [0, 0]; x[0]++; x[1] += r.lim; atBranch.set(b, x); }
  /** A branch can stand on the circle like an entity, next to the legal entity it is part of, when it is ticked. */
  const onTree = id => byId.get(id) || VBU.branches.get(id), entOf = id => VBU.branches.get(id)?.e || id;
  const short = id => { const b = VBU.branches.get(id); return b ? `${byId.get(b.e).mnemonic} ${b.city || b.country}` : byId.get(id)?.mnemonic || id; };
  const capName = c => c === "EXT" ? "External clients" : c && c !== "NONE" ? L.capacities[c].name : "No counterparty ID";
  for (const code of [...new Set(all.map(r => r.p))].sort())
    $("product").add(new Option(`${code} – ${L.products[code][0]}`, code));
  const INFO = window.VB_LIMIT_INFO;
  for (const [k, x] of Object.entries(INFO.purposes)) $("purpose").add(new Option(x.name, k));
  for (const [k, n] of Object.entries(INFO.functions)) if (Object.values(INFO.desks).some(d => d[1] === k)) $("desk").add(new Option("All " + n.toLowerCase() + " desks", "@" + k));
  for (const [k, d] of Object.entries(INFO.desks)) $("desk").add(new Option(`${k} – ${d[0]}`, k));
  for (const k of ["scope", "type", "product", "purpose", "desk", "branch", "use", "view"]) if (q.has(k)) { $(k).value = q.get(k); if ($(k).selectedIndex < 0) $(k).selectedIndex = 0; }

  let sel = new Set(), picks = [], places = new Set(), subs = new Set(), owner = new Map(), focus = null, shown = [], sort = { k: "lim", d: -1 }, ready = false;

  // ---- which limits -------------------------------------------------------------
  const chosenH = r => sel.has(r.h) || places.has(r.lb), chosenC = r => sel.has(r.c) || places.has(r.bb);
  function inScope(r) {
    const s = $("scope").value;
    if (s === "between") return r.kind === "IG" && chosenH(r) && chosenC(r) &&
      (picks.length < 2 || r.ho !== r.co);          // x to y, not what runs inside x with its subsidiaries
    if (r.kind === "EXT") return s === "all" && chosenH(r);
    return chosenH(r) || chosenC(r);
  }
  /** Where each end of a limit stands: on the ticked branch it is with, else on the legal entity. Worked out again when ticks change. */
  function setEnds() {
    for (const r of all) {
      r.hn = places.has(r.lb) ? r.lb : r.h;
      r.cn = places.has(r.bb) ? r.bb : r.c;
      r.ho = r.hn === r.h ? owner.get(r.h) : r.hn;
      r.co = r.kind !== "IG" ? undefined : r.cn === r.c ? owner.get(r.c) : r.cn;
      r.to = r.kind === "EXT" ? EXT : r.kind !== "IG" ? null : !r.iid ? lend(r.cn) : r.cn === r.c ? r.iid : r.iid + "~" + r.cn;
      r.key = r.to && r.hn + ">" + r.to;
    }
  }
  function filtered(r) {
    const t = $("type").value, p = $("product").value, u = $("use").value;
    const w = $("purpose").value, d = $("desk").value, b = $("branch").value;
    return (!t || r.type === t) && (!p || r.p === p) && (!w || r.purpose === w) && (!d || (d[0] === "@" ? r.func === d.slice(1) : r.desk === d)) &&
      (!b || (b === "to" ? r.bb : b === "from" ? r.lb : b === "any" ? r.lb || r.bb : !r.lb && !r.bb)) &&
      (!u || (u === "over" ? r.over : u === "near" ? r.pct >= .9 : r.used === 0));
  }
  /** A focus is one chord (lender>ID), one inner arc (an ID, or an entity as lender), one entity or one intragroup. */
  function pairOf(r) {
    const x = r.ho, y = r.co;          // the ticked entity or branch each end counts under
    return r.to && x && y && x !== y ? "pair:" + [x, y].sort().join("|") : null;
  }
  const fenced = r => (byId.get(r.h)?.rfb ? 1 : 0) + (byId.get(r.c)?.rfb ? 1 : 0);      // ends inside the ring-fenced sub-group
  const named = id => short(id) + (subs.has(id) ? " + subs" : "");
  /** Each entity counts under itself if ticked, else under the nearest ticked entity above it that takes in its subsidiaries. */
  function setOwners() {
    const ticked = new Set(picks);
    owner = new Map();
    for (const e of ticked.size ? D.entities : []) {
      let o = ticked.has(e.id) ? e.id : null;
      for (let p = e.parent; !o && p; p = byId.get(p)?.parent) if (subs.has(p)) o = p;
      if (o) owner.set(e.id, o);
    }
  }
  function hit(r, f) {
    if (f?.startsWith("br:")) return r.lb === f.slice(3) || r.bb === f.slice(3);
    return !f || r.key === f || r.iid === f || r.to === f || lend(r.hn) + "@" + layOf(r) === f || (f === EXT && r.kind === "EXT") ||
      (f.startsWith("pair:") && pairOf(r) + "@" + layOf(r) === f) || "ent:" + r.h === f || "ent:" + r.hn === f || (r.kind === "IG" && ("ent:" + r.c === f || "ent:" + r.cn === f)) || "cap:" + secOf(r) === f;
  }
  // ---- which intragroups: only those the selected limits belong to are offered; none ticked means all of them
  const igs = new Set((q.get("ig") || "").split(",").filter(Boolean));
  let igNow = new Set();                                 // the choice, as far as it applies to this selection
  function cut(list) {
    const by = new Map();
    for (const r of list) if (r.cap) { const b = by.get(r.cap) || [0, 0]; b[0]++; b[1] += r.lim; by.set(r.cap, b); }
    const opts = [...CAPS, "EXT"].filter(c => by.has(c));
    igNow = new Set(opts.filter(c => igs.has(c)));
    const code = c => c === "EXT" ? "External" : c;
    $("igb").textContent = igNow.size ? [...igNow].map(code).join(" + ") : "All";
    $("igb").disabled = !opts.length;
    const held = document.activeElement?.dataset?.ig;      // the menu is drawn again after each tick: keep the keyboard's place
    $("igm").innerHTML = `<label><input type="checkbox" data-ig=""${igNow.size ? "" : " checked"}><b>All</b></label>` + opts.map(c =>
      `<label class="g-${c}"><input type="checkbox" data-ig="${c}"${igNow.has(c) ? " checked" : ""}><i class="dot g-${c}"></i><b>${esc(code(c))}</b>
        <span>${esc(capName(c))}</span><span class="t">${by.get(c)[0].toLocaleString()} · ${gbp(by.get(c)[1])}</span></label>`).join("");
    if (held != null) $("igm").querySelector(`[data-ig="${held}"]`)?.focus();
    return igNow.size ? list.filter(r => igNow.has(r.cap)) : list;
  }
  const igOpen = v => { $("igm").hidden = !v; $("igb").setAttribute("aria-expanded", v); };
  $("igb").addEventListener("click", () => igOpen($("igm").hidden));
  $("igm").addEventListener("change", ev => {
    const c = ev.target.dataset.ig;
    for (const x of [...igs]) if (!c || !igNow.has(x)) igs.delete(x);      // start from what is in force, not an older choice
    if (c) { if (ev.target.checked) igs.add(c); else igs.delete(c); }
    draw();
  });
  document.addEventListener("pointerdown", ev => { if (!$("ig").contains(ev.target)) igOpen(false); });
  $("ig").addEventListener("keydown", ev => { if (ev.key === "Escape") { igOpen(false); $("igb").focus(); } });
  const inPart = s => s === ALL ? "" : ", " + capName(s);
  const party = id => id === EXT ? "external clients" : id.includes(":L") ? short(id.split(":")[0]) + (id.includes("@") ? " as lender" + inPart(id.split("@")[1]) : "") : id.includes("~") ? `${short(id.split("~")[1])} (${id.split("~")[0]})` : id;
  function describe(f) {
    if (f.startsWith("cap:")) return capName(f.slice(4));
    if (f.startsWith("br:")) { const b = VBU.branches.get(f.slice(3)); return `${VBU.branchName(b)} of ${short(b.e)}`; }
    if (f.startsWith("pair:")) { const [p, c] = f.slice(5).split("@"); return p.split("|").map(named).join(" and ") + inPart(c); }
    if (f.startsWith("ent:")) return short(f.slice(4));
    if (f.includes(">")) { const [h, t] = f.split(">"); return `${short(h)} → ${party(t)}`; }
    return party(f);
  }
  function setFocus(f) { focus = focus === f ? null : f; tip(null); draw(); }

  // ---- the chord diagram ----------------------------------------------------------
  const R = 380, RO = R - 5, RN = R + 5, RI = R - 31, RC = R - 50;   // outer arc (RN: with its name), inner arcs, where the grey chords end
  const svg = $("net"), root = el("g", {}, svg);
  panZoom(svg, [-R - 105, -R - 75, 2 * R + 210, 2 * R + 150]);
  const at = (a, r) => [r * Math.sin(a), -r * Math.cos(a)];
  const pt = (a, r) => at(a, r).map(v => v.toFixed(1)).join(",");
  const arcD = (a0, a1, r) => `M${pt(a0, r)}A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${pt(a1, r)}`;
  /** A chord always bends towards the centre and round it, never a straight line, even between opposite points. */
  function chordD(a, b) {
    const d = ((b - a + 3 * Math.PI) % (2 * Math.PI)) - Math.PI;
    return `M${pt(a, RC)}Q${pt(a + d / 2, RC * (Math.cos(d / 2) - .55))} ${pt(b, RC)}`;
  }
  /** Legal entity to legal entity, outside the circle: straight out from each outer arc, joined by an arc round the
   *  same centre. ra and rb are the radii the straight lines start from. */
  const LANE0 = R + 104, MAXOUT = 60;                        // the first arc, outside the names, and the most lines drawn
  const routeD = (a, b, r, ra, rb) => `M${pt(a, ra)}L${pt(a, r)}A${r},${r} 0 ${Math.abs(way(a, b)) > Math.PI ? 1 : 0} ${way(a, b) > 0 ? 1 : 0} ${pt(b, r)}L${pt(b, rb)}`;
  /** The angle from one to the other: the shorter way round, or inside its own intragroup when split. */
  const way = (a, b) => byIg() ? b - a : ((b - a + 3 * Math.PI) % (2 * Math.PI)) - Math.PI;
  /** Give each route its own radius, short ones nearest the circle; routes that do not overlap share one. */
  function lanes(routes) {
    const used = [], pad = .03, full = 2 * Math.PI;
    for (const c of routes) { const d = way(c.a, c.b); c.from = d > 0 ? c.a : c.b; c.len = Math.abs(d); }
    for (const c of routes.slice().sort((x, y) => x.len - y.len)) {
      const clash = o => (o.from - c.from + full) % full < c.len + pad || (c.from - o.from + full) % full < o.len + pad;
      let i = used.findIndex(l => !l.some(clash));
      if (i < 0) i = used.push([]) - 1;
      used[i].push(c); c.lane = i;
    }
    return used.length;
  }
  let paths = new Map(), minis = new Map(), arcs = new Map(), rings = [], tooMany = 0;
  function drawRing(list, rows) {
    const withExt = $("scope").value === "all", near = new Set();
    for (const r of list) if (r.to) { near.add(r.hn); near.add(r.kind === "EXT" ? EXT : r.cn); }
    // the whole portfolio is always on the circle, in hierarchy order: each entity once, or, when split, intragroup by
    // intragroup with the entities that have a limit in it, so an entity is in as many as it has limits in
    const big = picks.length ? new Set(picks) : sel, tree0 = dfs().flatMap(e => [e.id, ...(VBU.branchesOf.get(e.id) || []).map(b => b.id).filter(b => places.has(b))]), inSec = new Map();
    const put = (s, id) => { if (!inSec.has(s)) inSec.set(s, new Set()); inSec.get(s).add(id); };
    if (!byIg()) for (const id of withExt ? [...tree0, EXT] : tree0) put(ALL, id);
    else for (const r of all) {
      if (!r.to || r.hn === r.cn || (r.kind === "EXT" && !withExt)) continue;
      const s = secOf(r);
      put(s, r.hn); put(s, r.kind === "EXT" ? EXT : r.cn);
      if (r.ho && r.co) { put(s, r.ho); put(s, r.co); }     // where an outside line ends
    }
    const secs = [ALL, ...CAPS, "NONE", "EXT"].filter(s => inSec.has(s)), slots = [];
    for (const s of secs) for (const id of [...tree0, EXT]) if (inSec.get(s).has(id)) slots.push({ s, id });
    const plain = id => id === EXT ? 6 : byId.get(id)?.level <= 1 ? (byIg() ? 2 : 3) : 1;
    const many0 = slots.filter(x => big.has(x.id)).length, rest = slots.reduce((n, x) => n + (big.has(x.id) ? 0 : plain(x.id)), 0);
    const grown = Math.max(3, Math.min(40, .6 * rest / Math.max(1, many0))), weight = id => big.has(id) ? grown : plain(id);
    const BREAK = byIg() ? .045 : 0, sum = slots.reduce((n, x) => n + weight(x.id), 0) || 1, unit = (2 * Math.PI - BREAK * secs.length) / sum;
    const gap = w => Math.min(byIg() ? .02 : .03, .12 * w * unit);
    root.innerHTML = ""; paths = new Map(); minis = new Map(); arcs = new Map(); rings = [];
    const gc = el("g", {}, root), ga = el("g", {}, root), go = el("g", {}, root), gt = el("g", {}, root);
    const seg = new Map(), spanOf = new Map(), L_ = (id, s) => lend(id) + "@" + s;
    let a = BREAK / 2;
    for (const s of secs) {
      const from = a;
      for (const x of slots) {
        if (x.s !== s) continue;
        const id = x.id, span = weight(id) * unit, g = gap(weight(id)), a0 = a + g / 2, a1 = a + span - g / 2;
        a += span;
        arcs.set(s + "/" + id, { a0, a1, id, s });
        const parts = id === EXT ? [{ id: EXT, cap: "EXT" }] : [{ id: L_(id, s), cap: "LEND" }, ...idsOf.get(entOf(id)).filter(i => s === ALL || i.cap === s).map(i => id === i.e ? i : { ...i, id: i.id + "~" + id })];
        const step = (a1 - a0) / parts.length, sp = Math.min(.006, step * .12);
        parts.forEach((p, i) => seg.set(p.id, { ...p, e: id, a0: a0 + i * step + (i ? sp / 2 : 0), a1: a0 + (i + 1) * step - (i < parts.length - 1 ? sp / 2 : 0) }));
      }
      spanOf.set(s, [from, a]);
      a += BREAK;
    }
    const mid = s => (s.a0 + s.a1) / 2;
    // one chord per lender and counterparty ID, coloured if any of its limits are in the list
    const chords = new Map();
    for (const r of all) {
      if (!r.to || r.hn === r.cn) continue;
      const s = layOf(r), from = seg.get(L_(r.hn, s)), to = seg.get(r.to.includes(":L") ? r.to + "@" + s : r.to);
      if (!from || !to) continue;
      if (!chords.has(r.key)) chords.set(r.key, { k: r.key, s: from, t: to, cap: r.cap, v: 0, on: false });
    }
    for (const r of list) { const c = chords.get(r.key); if (c) { c.v += r.lim; c.on = true; } }
    const live = [...chords.values()].filter(c => c.on), top = Math.max(1, ...live.map(c => c.v));
    // spread the coloured chords along each inner arc, ordered so that they cross as little as possible
    const ends = new Map();
    for (const c of live) for (const [s, o, k] of [[c.s, c.t, "a"], [c.t, c.s, "b"]]) {
      if (!ends.has(s.id)) ends.set(s.id, []);
      ends.get(s.id).push({ c, k, turn: (mid(o) - mid(s) + 2 * Math.PI) % (2 * Math.PI) });
    }
    for (const [id, list] of ends) {
      const s = seg.get(id);
      list.sort((x, y) => y.turn - x.turn).forEach((e, i) => { e.c[e.k] = s.a0 + (s.a1 - s.a0) * (i + .5) / list.length; });
    }
    // outside the entities: one line for each pair of ticked entities, with their subsidiaries if asked; one per intragroup when split
    const pairs = rs => {
      const m = new Map();
      for (const r of rs) { const p = pairOf(r), s = layOf(r), k = p + "@" + s; if (!p) continue; if (!m.has(k)) { const [x, y] = p.slice(5).split("|"); m.set(k, { k, x: s + "/" + x, y: s + "/" + y, v: 0, in: true }); } const c = m.get(k); c.v += r.lim; if (fenced(r) < 2) c.in = false; }
      return [...m.values()];
    };
    let out = picks.length ? pairs(focus?.startsWith("cap:") && !byIg() ? rows : list) : [];
    if (out.length > MAXOUT) out = pairs(rows);
    tooMany = out.length > MAXOUT ? out.length : 0;
    if (tooMany) out = [];
    const centre = id => (arcs.get(id).a0 + arcs.get(id).a1) / 2, stops = new Map();
    for (const c of out) for (const [e, o, k] of [[c.x, c.y, "a"], [c.y, c.x, "b"]]) {
      if (!stops.has(e)) stops.set(e, []);
      stops.get(e).push({ c, k, turn: (centre(o) - centre(e) + 2 * Math.PI) % (2 * Math.PI) });
    }
    for (const [e, list] of stops) {
      const { a0, a1 } = arcs.get(e);
      list.sort((x, y) => y.turn - x.turn).forEach((s, i) => { s.c[s.k] = a0 + (a1 - a0) * (i + 1) / (list.length + 1); });
    }
    const n = lanes(out);
    // a line stops short of a name that stands on the radius; an enlarged entity has its name on its own arc
    const onArc = k => { const x = arcs.get(k); return big.has(x.id) && (x.a1 - x.a0) * RN > short(x.id).length * 17; };
    const pitch = Math.min(15, 210 / Math.max(1, n)), edge = n ? LANE0 + (n - 1) * pitch : R + 98;
    const RH = edge + (byIg() ? 58 : 26);                      // the holding company's ring
    root.setAttribute("transform", `scale(${((R + 75) / (RH + 20)).toFixed(3)})`);        // fit the holding company's ring
    const many = live.length > 300;
    root.classList.toggle("many", many);
    for (const c of [...chords.values()].filter(c => !c.on)) el("path", { class: "chord", d: chordD(mid(c.s), mid(c.t)) }, gc);
    for (const c of live.sort((x, y) => y.v - x.v)) {
      const p = el("path", { class: `chord on g-${c.cap || "OPS"}`, d: chordD(c.a, c.b), style: `stroke-width:${((many ? .6 : 2) + 8 * Math.sqrt(c.v / top)).toFixed(1)}` }, gc);
      p.dataset.f = c.k;
      paths.set(c.k, p);
    }
    const most = Math.max(1, ...out.map(c => c.v)), from = id => onArc(id) ? R + 22 : LANE0 - 16;
    for (const c of out) {
      const fence = c.in ? " in" : "";                          // blue if every limit is inside the ring-fenced sub-group, else green
      const p = el("path", { class: "chord on route" + fence, d: routeD(c.a, c.b, LANE0 + c.lane * pitch, from(c.x), from(c.y)),
        style: `stroke-width:${Math.max(1.5, Math.min(pitch * .6, 2.5 + 6 * Math.sqrt(c.v / most))).toFixed(1)}` }, go);
      p.dataset.f = c.k;
      paths.set(c.k, p);
    }
    // the arcs
    for (const [k, { a0, a1, id }] of arcs) {
      const s = big.has(id), f = !s && (sel.has(id) || near.has(id));
      const p = el("path", { class: "arc" + (s ? " on" : f ? " on far" : "") + (VBU.branches.has(id) ? " at" : ""), d: arcD(a0, a1, s ? RN : RO), "stroke-width": s ? 30 : 10 }, ga);
      p.dataset.f = id === EXT ? EXT : "ent:" + id;
      p.dataset.e = id;
      arcs.get(k).p = p;
      const m = (a0 + a1) / 2, flip = m > Math.PI, name = id === EXT ? "External" : short(id);
      if (onArc(k)) {          // room for the name on the entity's own arc
        along(name, a0, a1, RN, "nm", 23, "nm-" + k, gt);
        continue;
      }
      const top1 = id === EXT || byId.get(id)?.level <= 1, size = Math.min(s ? 14 : top1 ? 19 : 12, Math.max(8, (a1 - a0) * R * 1.05));
      const t = el("text", { transform: `rotate(${m * 180 / Math.PI - 90}) translate(${R + (s ? 26 : 7)},0)${flip ? " rotate(180)" : ""}`,
        "text-anchor": flip ? "end" : "start", dy: ".35em", "font-size": size.toFixed(1), class: s || f || top1 ? "near" : "far" }, gt);
      t.textContent = name;
    }
    for (const s of seg.values()) {
      const used = ends.has(s.id), len = (s.a1 - s.a0) * RI;
      const p = el("path", { class: `mini g-${s.cap}${used ? " used" : ""}`, d: arcD(s.a0, s.a1, RI), "stroke-width": 34 }, ga);
      p.dataset.f = s.id;
      minis.set(s.id, p);
      const code = s.cap === "LEND" ? "Lender" : s.cap === "EXT" ? "Clients" : s.cap;
      if (len < code.length * 14) continue;
      along(code, s.a0, s.a1, RI, used ? "" : "idle", 21, "tp-" + s.id, gt);
    }
    // the two outermost rings: the intragroups, and outside them the holding company that all of it consolidates to
    // one unbroken ring for the one holding company, which outside clients do not consolidate to
    const own = [...spanOf].filter(([s]) => s !== "EXT").map(x => x[1]), ext = arcs.get(ALL + "/" + EXT);
    if (HOLD && own.length) {
      const a0 = own[0][0], a1 = ext ? ext.a0 : own[own.length - 1][1], whole = !ext && !spanOf.has("EXT");
      // whole group: only an outline, so the ring does not draw the eye from the limits; split: a solid band under the coloured arcs
      const IN = RH - 14, OUT = RH + 14, loop = r => `M0,${-r}A${r},${r} 0 1 1 0,${r}A${r},${r} 0 1 1 0,${-r}Z`;
      const rim = whole ? loop(IN) + loop(OUT)
        : `${arcD(a0, a1, OUT)}L${pt(a1, IN)}A${IN},${IN} 0 ${a1 - a0 > Math.PI ? 1 : 0} 0 ${pt(a0, IN)}Z`;
      const p = !byIg() ? el("path", { class: "band holdbase one", d: rim, "fill-rule": "evenodd", "stroke-width": 2 }, ga)
        : el(whole ? "circle" : "path", { class: "band holdbase", "stroke-width": 34, ...(whole ? { r: RH } : { d: arcD(a0, a1, RH) }) }, ga);
      p.dataset.e = HOLD.id;
      if (!byIg()) along(`${HOLD.name} (${HOLD.id})`, -.9, .9, RH, "", 22, "rg-one", gt);
    }
    if (byIg()) for (const [s, [a0, a1]] of spanOf) {
      const code = { EXT: "External", NONE: "No ID" }[s] || s, r1 = edge + 24, r2 = RH;
      const ring = (r, cls, words, colour) => {
        const p = el("path", { class: "band " + cls, d: arcD(a0, a1, r), "stroke-width": 24 }, ga);
        p.dataset.f = "cap:" + s; p.dataset.ring = cls.split(" ")[0];
        rings.push(p);
        const fit = words.find(w => (a1 - a0) * r > w.length * 13.5);
        if (fit) along(fit, a0, a1, r, colour, 20, `rg-${cls.split(" ")[0]}-${s}`, gt);
      };
      ring(r1, "ig g-" + (s === "NONE" ? "OPS" : s), [capName(s) + (L.capacities[s] ? ` (${code})` : ""), code], "");
      if (HOLD && s !== "EXT") ring(r2, "hold g-" + (s === "NONE" ? "OPS" : s), [`${HOLD.name} · ${holdId(s)}`, holdId(s), short(HOLD.id)], "");      // outside clients do not consolidate
    }
  }
  /** Words along an arc, kept upright on the lower half. */
  function along(words, a0, a1, r, cls, px, id, host) {
    const big = a1 - a0 > Math.PI ? 1 : 0;
    id = id.replace(/\W/g, "_");
    el("path", { id, fill: "none", d: Math.cos((a0 + a1) / 2) < 0 ? `M${pt(a1, r)}A${r},${r} 0 ${big} 0 ${pt(a0, r)}` : arcD(a0, a1, r) }, host);
    const t = el("text", { class: "code " + cls, "font-size": px }, host);
    el("textPath", { href: "#" + id, startOffset: "50%" }, t).textContent = words;
  }
  function paintFocus(rows, hover) {
    const f = hover || focus, keys = new Set(rows.filter(r => !hover || r.key === hover).flatMap(r => [r.key, pairOf(r) + "@" + layOf(r)]));
    root.classList.toggle("hot", !!f);
    paths.forEach((p, k) => p.classList.toggle("hl", !!f && keys.has(k)));
    minis.forEach((p, k) => p.classList.toggle("sel", focus === k));
    arcs.forEach(x => x.p.classList.toggle("sel", focus === "ent:" + x.id));
    rings.forEach(p => p.classList.toggle("sel", focus === p.dataset.f));
    document.querySelectorAll(".brs [data-b]").forEach(d => d.classList.toggle("sel", "br:" + d.dataset.b === focus));
    document.querySelectorAll(".ids [data-id]").forEach(d => d.classList.toggle("sel", d.dataset.id === focus));
  }
  function limTip(f) {
    const rs = shown.filter(r => hit(r, f)), sum = k => rs.reduce((s, r) => s + r[k], 0), over = rs.filter(r => r.over).length;
    const nots = [...new Set(rs.map(r => r.notice).filter(Boolean))];
    return `<table><tr><td class="k">Limits</td><td class="num">${rs.length}${over ? ` · <span class="over">▲ ${over} over</span>` : ""}</td></tr>
      <tr><td class="k">Limit</td><td class="num">${gbp(sum("lim"))}</td></tr><tr><td class="k">Used</td><td class="num">${gbp(sum("used"))}</td></tr>
      ${nots.length ? `<tr><td class="k">Permission</td><td>${esc(nots.join(", "))}</td></tr>` : ""}</table>
      <span class="k">${focus === f ? "Click to show everything again" : "Click to list only these"}</span>`;
  }
  function fenceName(f) {
    const n = shown.filter(r => hit(r, f)).map(fenced);
    return n.every(v => v === 2) ? "All inside the ring-fenced sub-group" : n.every(v => v === 1) ? "Crosses the ring fence"
      : n.every(v => v === 0) ? "All outside the ring fence" : "Some of it crosses the ring fence";
  }
  /** What a legal entity to legal entity line is made of: each way, by intragroup. */
  function byWay(f) {
    const m = new Map();
    for (const r of shown) if (hit(r, f)) { const k = `${named(r.ho)} → ${named(r.co)} · ${r.cap || "no ID"}`; m.set(k, (m.get(k) || 0) + r.lim); }
    return `<table>${[...m].sort().map(([k, v]) => `<tr><td class="k">${esc(k)}</td><td class="num">${gbp(v)}</td></tr>`).join("")}</table>`;
  }
  function idTip(id) {
    if (id === EXT) return `<b>External clients</b>${limTip(id)}`;
    if (id.includes(":L")) { const e = id.split(":")[0], at = VBU.branches.has(e); return `<b><span class="mono">${esc(e)}</span> ${esc(onTree(e).name)}</b><br>${at ? "This branch" : "The legal entity's own ID"}, as lender${limTip(id)}`; }
    const [iid, at] = id.split("~"), i = inst.get(iid), c = L.capacities[i.cap];
    return `<b><span class="mono">${esc(iid)}</span> ${esc(c.name)}</b><br>${esc(at ? VBU.branches.get(at).name + ", which borrows under its legal entity's ID" : byId.get(i.e).name)}
      <table><tr><td class="k">Faced by</td><td>${esc(c.facedBy)}</td></tr><tr><td class="k">Limit basis</td><td>${esc(c.basis)}</td></tr></table>`;
  }
  /** A ring segment: the holding company under one of its consolidation IDs, or the intragroup itself. */
  function ringTip(f, hold) {
    const c = f.slice(4), sum = rs => `${rs.length.toLocaleString()} limits, ${gbp(rs.reduce((s, r) => s + r.lim, 0))}`;
    return (hold ? `<b><span class="mono">${esc(holdId(c))}</span> ${esc(HOLD.name)}</b><br>Consolidation ID for this diagram, not an ID in the credit system. It adds up:<br>${esc(capName(c))}`
      : `<b>${esc(capName(c))}</b>${L.capacities[c] ? `<br>Faced by: ${esc(L.capacities[c].facedBy)}` : ""}`) +
      `<table><tr><td class="k">Whole group</td><td class="num">${sum(all.filter(r => r.to && secOf(r) === c))}</td></tr></table>${limTip(f)}`;
  }
  svg.addEventListener("mousemove", ev => {
    const t = ev.target, f = t.dataset?.f;
    if (t.dataset?.e && t.dataset.e !== EXT) return tip(VBU.branches.has(t.dataset.e) ? VBU.branchTip(VBU.branches.get(t.dataset.e)) : entityTip(byId.get(t.dataset.e)), ev);
    if (!f) return tip(null);
    if (t.dataset.ring) return tip(ringTip(f, t.dataset.ring === "hold"), ev);
    if (f.startsWith("pair:")) return tip(`<b>${esc(describe(f))}</b><br>${fenceName(f)}${byWay(f)}${limTip(f)}`, ev);
    if (f.includes(">")) { const r = shown.find(r => r.key === f); return tip(`<b>${esc(describe(f))}</b><br>${esc(capName(r?.cap))}${limTip(f)}`, ev); }
    tip(idTip(f) + (inst.has(f.split("~")[0]) ? limTip(f) : ""), ev);
  });
  svg.addEventListener("mouseleave", () => tip(null));
  svg.addEventListener("click", ev => { const f = ev.target.dataset?.f; if (f && !svg.dataset.dragged) setFocus(f); });

  /** The intragroups the limits belong to: the key to the colours, and a filter. */
  function paintKey(list) {
    const by = new Map();
    for (const r of list) { const k = r.kind === "LOST" ? null : r.cap; if (!k) continue; const b = by.get(k) || { n: 0, v: 0, nots: new Set() }; b.n++; b.v += r.lim; if (r.notice) b.nots.add(r.notice); by.set(k, b); }
    $("key").innerHTML = "<h3>Intragroup the limits belong to</h3>" + [...CAPS, "EXT"].filter(c => by.has(c)).map(c => {
      const b = by.get(c);
      return `<button class="g-${c}" data-f="cap:${c}" aria-pressed="${focus === "cap:" + c}" title="${esc(c === "EXT" ? "" : L.capacities[c].facedBy)}"><i class="ln"></i>${esc(capName(c))}${c === "EXT" ? "" : ` (${c})`}
        <span>${b.n.toLocaleString()} limit${b.n > 1 ? "s" : ""} · ${gbp(b.v)}${b.nots.size ? "<br>" + esc([...b.nots].join(", ")) : ""}</span></button>`;
    }).join("") + `<p>From the outside in:</p>
      <p><b>1.</b> ${HOLD ? esc(HOLD.name) : "The group"}, to which everything consolidates${byIg() ? ", with a coloured arc for each instance of it, one per intragroup" : ""}.</p>
      ${byIg() ? "<p><b>2.</b> The intragroups.</p><p><b>3.</b> The legal entities with a limit in each. One entity can be in several.</p><p><b>4.</b> Each entity as lender, and its ID as borrower.</p>"
        : "<p><b>2.</b> Every legal entity.</p><p><b>3.</b> Its IDs: as lender, then one per intragroup it borrows in, faint if unused here.</p>"}
      <p>Lines inside run from the lender to the borrower's ID. <a href="help.html#limits">How this view works</a></p>
      <p>Lines outside the entities link those you tick, either way, with everything below them where “+ subs” is ticked.</p>
      <p><i class="ln" style="border-color:var(--rfb)"></i>All ring-fenced</p>
      <p><i class="ln" style="border-color:var(--nrfb)"></i>Crossing or outside the ring fence</p>
      <p><i class="ln" style="border-color:var(--edge)"></i>Rest of the portfolio</p>`;
  }
  $("key").addEventListener("click", ev => { const f = ev.target.closest("button")?.dataset.f; if (f) setFocus(f); });

  // ---- the table --------------------------------------------------------------------
  const BR = VBU.branches.size ? [["lb", "Lender's branch"], ["bb", "Borrower's branch"]] : [];
  const COLS = [["id", "Limit"], ["h", "Lender"], ...BR.slice(0, 1), ["cname", "Borrower"], ...BR.slice(1), ["iid", "Intragroup ID"], ["p", "Product"], ["type", "Type"],
    ["lim", "Limit £", 1], ["used", "Used £", 1], ["free", "Available £", 1], ["pct", "% used", 1], ["rev", "Next review"],
    ["pname2", "Purpose"], ["desk", "Run by"], ["rm", "Relationship manager"], ["co", "Credit officer"], ["owner", "Risk owner"], ["exec", "Accountable executive"]];
  const place = id => VBU.branches.get(id)?.city || "";
  const branchCell = id => BR.length ? `<td>${VBU.branchTag(id) || "–"}</td>` : "";
  const sorted = list => {
    const v = { h: r => short(r.h), cname: r => r.kind === "IG" ? short(r.c) : r.cname, lb: r => place(r.lb), bb: r => place(r.bb) }[sort.k] || (r => r[sort.k]);
    return list.slice().sort((a, b) => { const x = v(a), y = v(b); return (x < y ? -1 : x > y ? 1 : a.id < b.id ? -1 : 1) * sort.d; });
  };
  function borrower(r) {
    if (r.kind === "IG") return `<td class="mono" title="${esc(r.c)} ${esc(r.cname)}">${esc(short(r.c))}</td>`;
    return `<td class="ell" title="${esc(r.cname)} (${esc(r.c)})${r.kind === "LOST" ? ": " + esc(LOST[r.why] || r.why) : ""}">${r.kind === "LOST" ? "? " : ""}${esc(r.cname)}</td>`;
  }
  const NONE = '<span class="none">Not supplied</span>';
  function table(list) {
    const row = r => `<tr data-k="${esc(r.key || "")}"><td class="mono"><a href="limit.html?id=${esc(r.id)}">${esc(r.id)}</a></td>
      <td class="mono" title="${esc(r.h)} ${esc(byId.get(r.h)?.name)}">${esc(short(r.h))}</td>${branchCell(r.lb)}${borrower(r)}${branchCell(r.bb)}
      <td title="${esc(r.wrong || capName(r.cap) + (r.notice ? " · " + r.notice : ""))}">${r.iid ? `<i class="dot g-${r.cap}"></i><span class="mono">${esc(r.iid)}</span>${r.wrong ? ' <span class="over">▲ wrong ID</span>' : ""}` : "–"}</td>
      <td title="${esc(r.pname)}">${esc(r.p)}</td><td title="${esc(r.sub)} · ${r.com ? "committed" : "uncommitted"}">${esc(r.type)}</td>
      <td class="num">${gbp(r.lim)}</td><td class="num">${gbp(r.used)}</td><td class="num">${gbp(r.free)}</td>
      <td class="num${r.over ? " over" : ""}"><span class="bar"><i style="width:${Math.min(100, 100 * r.pct).toFixed(0)}%"></i></span>${r.over ? "▲ " : ""}${(100 * r.pct).toFixed(0)}%</td>
      <td>${esc(r.rev || "–")}</td><td title="${esc(r.text)}">${esc(r.pname2) || NONE}</td><td title="${esc(r.runs)}">${esc(r.desk) || NONE}</td>${[r.rm, r.co].map(o => `<td>${esc(o) || NONE}</td>`).join("")}${[r.owner, r.exec].map(o => `<td class="mono">${esc(o) || NONE}</td>`).join("")}</tr>`;
    $("list").innerHTML = !list.length ? "" : `<table class="data" data-title="Facilities and limits"><thead><tr>${COLS.map(([k, t, n]) =>
      `<th data-s="${k}"${n ? ' class="num"' : ""}${sort.k === k ? ` aria-sort="${sort.d > 0 ? "ascending" : "descending"}"` : ""}>${t}${sort.k === k ? (sort.d > 0 ? " ↑" : " ↓") : ""}</th>`).join("")}</tr></thead>
      <tbody>${sorted(list).slice(0, ROWS).map(row).join("")}</tbody></table>`;
  }
  $("list").addEventListener("click", ev => {
    const k = ev.target.closest("th")?.dataset.s;
    if (!k) return;
    sort = { k, d: sort.k === k ? -sort.d : COLS.find(c => c[0] === k)[2] ? -1 : 1 };
    draw();
  });
  const listed = () => shown.filter(r => hit(r, focus));
  $("list").addEventListener("mouseover", ev => { const k = ev.target.closest("tbody tr")?.dataset.k; paintFocus(listed(), paths.has(k) ? k : null); });
  $("list").addEventListener("mouseleave", () => paintFocus(listed()));

  // ---- every ID, under each card -------------------------------------------------------
  function below(e) {
    if (!$("ids").checked) return null;
    const out = idsOf.get(e.id).map(i => {
      const b = byInst.get(i.id);
      return `<div data-id="${esc(i.id)}" title="${esc(L.capacities[i.cap].name)}. Faced by: ${esc(L.capacities[i.cap].facedBy)}"><span><i class="dot g-${i.cap}"></i><span class="mono">${esc(i.id)}</span></span><span class="t">${b ? `${b[0]} limit${b[0] > 1 ? "s" : ""} · ${gbp(b[1])}` : "no limits"}</span></div>`;
    });
    if ($("sys").checked) for (const [s, r] of recsOf.get(e.id) || [])
      out.push(`<div title="${esc(s)}: ${esc([...r.codes, ...r.books].join(", "))}"><span class="s">${esc(s)}</span><span class="mono e">${esc(r.codes.join(", ") || "books only")}</span>${r.books.length ? `<span class="t">${r.books.length} book${r.books.length > 1 ? "s" : ""}</span>` : ""}</div>`);
    return out.length ? { html: `<div class="ids">${out.join("")}</div>`, h: out.length * 17 + 14 } : null;
  }
  $("tree").addEventListener("click", ev => {        // an ID on a card: list its limits
    const id = ev.target.closest("[data-id]")?.dataset.id;
    if (!id) return;
    ev.stopPropagation();
    if (!$("on").checked) { $("on").checked = true; if ($("scope").value === "between") $("scope").value = "group"; }
    setFocus(id);
  }, true);

  /** A branch in its call-out: list the limits with it. */
  function onBranch(b) {
    if (!$("on").checked) { $("on").checked = true; document.body.classList.remove("nolim"); }
    if ($("scope").value === "between") $("scope").value = "group";
    setFocus("br:" + b.id);
  }
  const branchNote = b => { const x = atBranch.get(b.id); return x ? `${x[0]} limit${x[0] > 1 ? "s" : ""}` : "no limits"; };
  const branchMore = b => `<tr><td class="k">Limits with it</td><td class="num">${branchNote(b)}${atBranch.has(b.id) ? ", " + gbp(atBranch.get(b.id)[1]) : ""}</td></tr>`;

  // ---- everything ------------------------------------------------------------------------
  function draw() {
    if (!ready) return;
    const on = $("on").checked;
    document.body.classList.toggle("nolim", !on);
    document.body.classList.toggle("nolist", !$("lst").checked);
    $("sysw").style.display = $("ids").checked ? "" : "none";
    $("lost").textContent = $("ids").checked && orphans.length ? `${orphans.length} records tied to no live legal entity` : "";
    $("lost").title = orphans.map(([s, k, c, w]) => `${s} ${k.replace("_", " ")} ${c}: ${LOST[w] || w}`).join("\n");
    remember();
    if (!on) return;
    const list = shown = cut(all.filter(r => inScope(r) && filtered(r)));
    if (focus && !list.some(r => hit(r, focus))) focus = null;
    const rows = listed();
    drawRing(list, focus ? rows : list); paintKey(list); paintFocus(rows);
    const sum = k => rows.reduce((s, r) => s + r[k], 0), over = rows.filter(r => r.over);
    const ids = picks.length ? picks : [...sel], few = ids.length <= 3;
    const first = ids.slice(0, few ? 3 : 4).map(id => `${places.has(id) ? VBU.branchFlags(onTree(id)) : flag(byId.get(id).country)} <b title="${esc(onTree(id).name)}">${esc(short(id))}</b>${few ? " " + esc(onTree(id).name) : ""}${subs.has(id) ? ` <span class="subs">+ ${[...owner.values()].filter(o => o === id).length - 1} subs</span>` : ""}`).join(", ");
    $("who").innerHTML = `<span>${first}${!few && ids.length > 4 ? ` and ${ids.length - 4} more` : ""}
      · ${picks.length ? `${picks.length} ticked` : `${ids.length} shown on the tree`}</span>` +
      (picks.length ? '<button id="untick">Clear ticks</button>' : "") +
      (focus ? `<span>Only: <b>${esc(describe(focus))}</b></span><button id="unfocus">Show all</button>` : "");
    if ($("untick")) $("untick").onclick = () => tree.clearPicks();
    if ($("unfocus")) $("unfocus").onclick = () => setFocus(focus);
    $("sum").innerHTML = [[rows.length.toLocaleString(), "limits"], [new Set(rows.map(r => r.h + "|" + r.c)).size.toLocaleString(), "lender–borrower pairs"],
      [gbp(sum("lim")), "limit"], [gbp(sum("used")), "used"], [gbp(sum("free")), "available"],
      [over.length ? `<span class="over">▲ ${over.length.toLocaleString()}</span>` : "0", "over limit" + (over.length ? ` · ${gbp(over.reduce((s, r) => s + r.used - r.lim, 0))} excess` : "")]]
      .map(([v, l]) => `<div><b>${v}</b>${l}</div>`).join("");
    table(rows);
    const notes = [];
    if (!all.length) notes.push("This bank has no limits in its credit system.");
    else if (!rows.length) notes.push($("scope").value === "between" && (picks.length ? picks.length < 2 : sel.size < 2)
      ? "Only one is selected. Tick a second entity or branch, tick “+ subs” to include subsidiaries, or set “Limits” to “Selected to any group entity”."
      : "No limits match this selection.");
    if (tooMany) notes.push(`${tooMany.toLocaleString()} lines between ticked entities are too many to draw outside them: click an arc or an intragroup, or tick fewer entities.`);
    if (rows.length > ROWS) notes.push(`First ${ROWS} of ${rows.length.toLocaleString()} listed in this order. The CSV button exports them all.`);
    if (igs.size && !igNow.size && list.length) notes.push(`${[...igs].join(" + ")} has no limits in this selection, so every intragroup is shown.`);
    const lost = all.filter(r => r.kind === "LOST" && sel.has(r.h) && filtered(r)).length;
    const odd = rows.filter(r => r.brFault).length;
    if (odd) notes.push(`${odd.toLocaleString()} limit${odd > 1 ? "s name" : " names"} a branch that does not fit, so no branch is shown for ${odd > 1 ? "them" : "it"}.`);
    if (lost) notes.push(`${lost.toLocaleString()} more intragroup limit${lost > 1 ? "s" : ""} from ${ids.length > 1 ? "these lenders" : "this lender"} ` +
      ($("scope").value === "between" ? "cannot be placed" : `${lost > 1 ? "are" : "is"} listed with “?” and not drawn`) + ": CRS does not tie the borrower to a live legal entity.");
    $("note").textContent = notes.join(" ");
  }
  function remember() {          // keep the view in the address, so it can be reloaded or shared
    const o = new URLSearchParams({ open: tree.openIds().join(",") });
    if (picks.length) o.set("pick", picks.join(","));
    if (subs.size) o.set("subs", [...subs].join(","));
    if (igs.size) o.set("ig", [...igs].join(","));
    for (const [k, id] of [["limits", "on"], ["ids", "ids"]]) if ($(id).checked !== start[k]) o.set(k, $(id).checked ? "1" : "0");
    if (!$("sys").checked) o.set("sys", "0");
    if (!$("lst").checked) o.set("list", "0");
    if (tree.branchesShown()) o.set("branches", "1");
    for (const k of ["scope", "type", "product", "purpose", "desk", "branch", "use", "view"]) if ($(k).selectedIndex > 0) o.set(k, $(k).value);
    try { history.replaceState(null, "", "?" + o.toString().replace(/%2C/g, ",")); } catch (e) { /* some browsers refuse on file:// */ }
  }
  window.VB_EXPORT_CSV = () => {
    const cell = v => { v = v == null ? "" : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    const lines = rows => rows.map(r => r.map(cell).join(",")).join("\n"), out = [];
    if ($("on").checked) out.push(lines([["limit_id", "lender_id", "lender", "borrower_id", "borrower", "counterparty_id", "intragroup", "pra_notice", "wrong_id_finding",
      "product", "limit_type", "limit_sub_type", "committed", "limit_gbp", "used_gbp", "available_gbp", "over_limit", "deals", "approved", "next_review", "purpose", "purpose_text", "desk", "operates_as", "relationship_manager", "credit_officer", "risk_owner", "accountable_executive", "lender_branch_id", "lender_branch", "borrower_branch_id", "borrower_branch"],
      ...sorted(listed()).map(r => [r.id, r.h, byId.get(r.h)?.name, r.c, r.cname, r.iid, r.cap ? capName(r.cap) : "", r.notice, r.wrong,
        r.p, r.type, r.sub, r.com, r.lim, r.used, r.free.toFixed(2), r.over ? 1 : 0, r.n, r.appr, r.rev, r.purpose, r.text, r.desk, r.as, r.rm, r.co, r.owner, r.exec,
        r.lb, VBU.branches.get(r.lb)?.name, r.bb, VBU.branches.get(r.bb)?.name])]));
    if ($("ids").checked) out.push("Every ID held, all legal entities\n" + lines([["legal_entity", "name", "system", "kind", "id", "status"],
      ...[...inst.values()].map(i => [i.e, byId.get(i.e)?.name, "LEDS", capName(i.cap), i.id, "OK"]),
      ...L.records.map(([s, k, c, e, w]) => [e, byId.get(e)?.name, s, k, c, w])]));
    return out.join("\n\n") || "Nothing shown: switch on limits or IDs";
  };

  // ---- controls ------------------------------------------------------------------------------
  const flagOn = (k, d) => q.has(k) ? q.get(k) !== "0" : d;
  $("on").checked = flagOn("limits", start.limits);
  $("ids").checked = flagOn("ids", start.ids);
  $("sys").checked = flagOn("sys", true);
  $("lst").checked = flagOn("list", true);
  $("lst").addEventListener("change", draw);
  $("view").addEventListener("change", () => { if (focus?.includes("@")) focus = null; draw(); });
  $("on").addEventListener("change", draw);
  for (const k of ["ids", "sys"]) $(k).addEventListener("change", () => tree.refresh());
  for (const k of ["scope", "type", "product", "purpose", "desk", "branch", "use"]) $(k).addEventListener("change", draw);
  const side = $("side"), split = $("split");
  const size = px => { side.style.width = Math.max(320, Math.min($("main").clientWidth - 230, px)) + "px"; };
  split.addEventListener("pointerdown", ev => { split.setPointerCapture(ev.pointerId); ev.preventDefault(); });
  split.addEventListener("pointermove", ev => { if (split.hasPointerCapture(ev.pointerId)) size($("main").getBoundingClientRect().right - ev.clientX); });
  split.addEventListener("keydown", ev => { const d = { ArrowLeft: 40, ArrowRight: -40 }[ev.key]; if (d) { ev.preventDefault(); size(side.clientWidth + d); } });
  const tree = VBU.tree($("tree"), { colw: 274, cardw: 246, pick: true, below, branchNote, branchMore, onBranch, onChange: (vis, pk, sb, br) => {
    picks = [...pk, ...br]; places = new Set(br); subs = new Set(sb); setOwners(); setEnds();
    sel = new Set(picks.length ? owner.keys() : vis);
    if (focus && !all.some(r => inScope(r) && hit(r, focus))) focus = null;
    draw();
  } });
  if (!BR.length) $("brw").style.display = "none";
  tree.controls({ branches: $("branches"), depth: $("depth"), all: $("all"), none: $("none"), find: $("find"), list: $("ents") });
  tree.start(q, 1);
  ready = true;
  draw();
};
})();
