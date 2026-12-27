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
    <label class="ctl lim">Use <select id="use"><option value="">Any</option><option value="over">Over limit</option>
      <option value="near">90% used or more</option><option value="none">Nothing drawn</option></select></label>
    <span id="lost"></span>
  </div>
  <main id="main">
    <div id="tree"></div>
    <div id="split" role="separator" aria-orientation="vertical" aria-label="Resize the panels" tabindex="0"></div>
    <section id="side" aria-label="Facilities and limits">
      <div id="head"><div id="who"></div><div id="sum"></div></div>
      <div id="ring"><div id="key"></div>
        <svg id="net" role="img" aria-label="Chord diagram: an outer arc for each legal entity, inner arcs for its counterparty IDs, and the limits between them"></svg></div>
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
    return { id, h, c, p, pname, type, sub, lim, used, n, com, appr, rev, kind, cap, notice, iid: i ? i.id : "",
             cname: x ? x[0] : byId.get(c)?.name || c, why: x ? x[3] : "", wrong: L.wrong[id],
             free: Math.max(0, lim - used), pct: lim ? used / lim : 0, over: used > lim + 0.01, to,
             key: to && h + ">" + to };
  });
  const byInst = new Map();
  for (const r of all) if (r.iid) { const b = byInst.get(r.iid) || [0, 0]; b[0]++; b[1] += r.lim; byInst.set(r.iid, b); }
  const short = id => byId.get(id)?.mnemonic || id;
  const capName = c => c === "EXT" ? "External clients" : c ? L.capacities[c].name : "No counterparty ID";
  for (const code of [...new Set(all.map(r => r.p))].sort())
    $("product").add(new Option(`${code} – ${L.products[code][0]}`, code));
  for (const k of ["scope", "type", "product", "use"]) if (q.has(k)) { $(k).value = q.get(k); if ($(k).selectedIndex < 0) $(k).selectedIndex = 0; }

  let sel = new Set(), picks = [], subs = new Set(), owner = new Map(), focus = null, shown = [], sort = { k: "lim", d: -1 }, ready = false;

  // ---- which limits -------------------------------------------------------------
  function inScope(r) {
    const s = $("scope").value;
    if (s === "between") return r.kind === "IG" && sel.has(r.h) && sel.has(r.c) &&
      (picks.length < 2 || owner.get(r.h) !== owner.get(r.c));          // x to y, not what runs inside x with its subsidiaries
    if (r.kind === "EXT") return s === "all" && sel.has(r.h);
    return sel.has(r.h) || sel.has(r.c);
  }
  function filtered(r) {
    const t = $("type").value, p = $("product").value, u = $("use").value;
    return (!t || r.type === t) && (!p || r.p === p) &&
      (!u || (u === "over" ? r.over : u === "near" ? r.pct >= .9 : r.used === 0));
  }
  /** A focus is one chord (lender>ID), one inner arc (an ID, or an entity as lender), one entity or one intragroup. */
  function pairOf(r) {
    const x = owner.get(r.h), y = r.kind === "IG" && owner.get(r.c);          // the ticked entity each end counts under
    return r.to && x && y && x !== y ? "pair:" + [x, y].sort().join("|") : null;
  }
  const fenced = r => (byId.get(r.h)?.rfb ? 1 : 0) + (byId.get(r.c)?.rfb ? 1 : 0);      // ends inside the ring-fenced sub-group
  const named = id => short(id) + (subs.has(id) ? " + subs" : "");
  /** Each entity counts under itself if ticked, else under the nearest ticked entity above it that takes in its subsidiaries. */
  function setOwners() {
    const ticked = new Set(picks);
    owner = new Map();
    for (const e of picks.length ? D.entities : []) {
      let o = ticked.has(e.id) ? e.id : null;
      for (let p = e.parent; !o && p; p = byId.get(p)?.parent) if (subs.has(p)) o = p;
      if (o) owner.set(e.id, o);
    }
  }
  function hit(r, f) {
    return !f || r.key === f || r.iid === f || lend(r.h) === f || (f === EXT && r.kind === "EXT") ||
      pairOf(r) === f || "ent:" + r.h === f || (r.kind === "IG" && "ent:" + r.c === f) || "cap:" + r.cap === f;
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
  const party = id => id === EXT ? "external clients" : id.endsWith(":L") ? `${short(id.slice(0, -2))} as lender` : id;
  function describe(f) {
    if (f.startsWith("cap:")) return capName(f.slice(4));
    if (f.startsWith("pair:")) return f.slice(5).split("|").map(named).join(" and ");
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
  const routeD = (a, b, r, ra, rb) => `M${pt(a, ra)}L${pt(a, r)}A${r},${r} 0 0 ${turn(a, b) > 0 ? 1 : 0} ${pt(b, r)}L${pt(b, rb)}`;
  const turn = (a, b) => ((b - a + 3 * Math.PI) % (2 * Math.PI)) - Math.PI;       // the shorter way round
  /** Give each route its own radius, short ones nearest the circle; routes that do not overlap share one. */
  function lanes(routes) {
    const used = [], pad = .03, full = 2 * Math.PI;
    for (const c of routes) { const d = turn(c.a, c.b); c.from = d > 0 ? c.a : c.b; c.len = Math.abs(d); }
    for (const c of routes.slice().sort((x, y) => x.len - y.len)) {
      const clash = o => (o.from - c.from + full) % full < c.len + pad || (c.from - o.from + full) % full < o.len + pad;
      let i = used.findIndex(l => !l.some(clash));
      if (i < 0) i = used.push([]) - 1;
      used[i].push(c); c.lane = i;
    }
    return used.length;
  }
  let paths = new Map(), minis = new Map(), arcs = new Map(), tooMany = 0;
  function drawRing(list, rows) {
    const withExt = $("scope").value === "all", near = new Set();
    for (const r of list) if (r.to) { near.add(r.h); near.add(r.kind === "EXT" ? EXT : r.c); }
    const order = dfs().map(e => e.id).concat(withExt ? [EXT] : []);
    // the whole portfolio is always on the circle, in hierarchy order; the selection is enlarged so its IDs can be read
    const big = picks.length ? new Set(picks) : sel;
    const plain = id => id === EXT ? 6 : byId.get(id).level <= 1 ? 3 : 1;
    const rest = order.reduce((s, id) => s + (big.has(id) ? 0 : plain(id)), 0), grown = Math.max(3, Math.min(40, .6 * rest / Math.max(1, big.size)));
    const weight = id => big.has(id) ? grown : plain(id);
    const gap = w => Math.min(.03, .12 * w * unit), sum = order.reduce((s, id) => s + weight(id), 0), unit = 2 * Math.PI / sum;
    root.innerHTML = ""; paths = new Map(); minis = new Map(); arcs = new Map();
    const gc = el("g", {}, root), ga = el("g", {}, root), go = el("g", {}, root), gt = el("g", {}, root);
    const seg = new Map();
    let a = 0;
    for (const id of order) {
      const span = weight(id) * unit, g = gap(weight(id)), a0 = a + g / 2, a1 = a + span - g / 2;
      a += span;
      arcs.set(id, { a0, a1 });
      const parts = id === EXT ? [{ id: EXT, cap: "EXT" }] : [{ id: lend(id), cap: "LEND" }, ...idsOf.get(id)];
      const step = (a1 - a0) / parts.length, sp = Math.min(.006, step * .12);
      parts.forEach((p, i) => seg.set(p.id, { ...p, e: id, a0: a0 + i * step + (i ? sp / 2 : 0), a1: a0 + (i + 1) * step - (i < parts.length - 1 ? sp / 2 : 0) }));
    }
    const mid = s => (s.a0 + s.a1) / 2;
    // one chord per lender and counterparty ID, coloured if any of its limits are in the list
    const chords = new Map();
    for (const r of all) {
      if (!r.to || r.h === r.c || !seg.has(r.to) || !seg.has(lend(r.h))) continue;
      if (!chords.has(r.key)) chords.set(r.key, { k: r.key, s: seg.get(lend(r.h)), t: seg.get(r.to), cap: r.cap, v: 0, on: false });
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
    // outside: one line for each pair of ticked entities, with their subsidiaries if asked; an intragroup picked narrows it
    const pairs = rs => {
      const m = new Map();
      for (const r of rs) { const k = pairOf(r); if (!k) continue; if (!m.has(k)) { const [x, y] = k.slice(5).split("|"); m.set(k, { k, x, y, v: 0, in: true }); } const c = m.get(k); c.v += r.lim; if (fenced(r) < 2) c.in = false; }
      return [...m.values()];
    };
    let out = picks.length ? pairs(focus?.startsWith("cap:") ? rows : list) : [];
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
    const onArc = id => big.has(id) && (arcs.get(id).a1 - arcs.get(id).a0) * RN > short(id).length * 17;
    const pitch = Math.min(15, 210 / Math.max(1, n)), edge = n ? LANE0 + (n - 1) * pitch : R + 98;
    root.setAttribute("transform", `scale(${((R + 75) / (edge + 10)).toFixed(3)})`);        // fit the outermost arc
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
    for (const [id, { a0, a1 }] of arcs) {
      const s = big.has(id), f = !s && (sel.has(id) || near.has(id));
      const p = el("path", { class: "arc" + (s ? " on" : f ? " on far" : ""), d: arcD(a0, a1, s ? RN : RO), "stroke-width": s ? 30 : 10 }, ga);
      p.dataset.f = id === EXT ? EXT : "ent:" + id;
      p.dataset.e = id;
      arcs.get(id).p = p;
      const m = (a0 + a1) / 2, flip = m > Math.PI, name = id === EXT ? "External" : short(id);
      if (onArc(id)) {          // room for the name on the entity's own arc
        along(name, a0, a1, RN, "nm", 23, "nm-" + id, gt);
        continue;
      }
      const top1 = id === EXT || byId.get(id).level <= 1, size = Math.min(s ? 14 : top1 ? 19 : 12, Math.max(8, (a1 - a0) * R * 1.05));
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
    const f = hover || focus, keys = new Set(rows.filter(r => !hover || r.key === hover).flatMap(r => [r.key, pairOf(r)]));
    root.classList.toggle("hot", !!f);
    paths.forEach((p, k) => p.classList.toggle("hl", !!f && keys.has(k)));
    minis.forEach((p, k) => p.classList.toggle("sel", focus === k));
    arcs.forEach((x, k) => x.p.classList.toggle("sel", focus === "ent:" + k));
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
    for (const r of shown) if (hit(r, f)) { const k = `${named(owner.get(r.h))} → ${named(owner.get(r.c))} · ${r.cap || "no ID"}`; m.set(k, (m.get(k) || 0) + r.lim); }
    return `<table>${[...m].sort().map(([k, v]) => `<tr><td class="k">${esc(k)}</td><td class="num">${gbp(v)}</td></tr>`).join("")}</table>`;
  }
  function idTip(id) {
    if (id === EXT) return `<b>External clients</b>${limTip(id)}`;
    if (id.endsWith(":L")) { const e = id.slice(0, -2); return `<b><span class="mono">${esc(e)}</span> ${esc(byId.get(e).name)}</b><br>The legal entity's own ID, as lender${limTip(id)}`; }
    const i = inst.get(id), c = L.capacities[i.cap];
    return `<b><span class="mono">${esc(id)}</span> ${esc(c.name)}</b><br>${esc(byId.get(i.e).name)}
      <table><tr><td class="k">Faced by</td><td>${esc(c.facedBy)}</td></tr><tr><td class="k">Limit basis</td><td>${esc(c.basis)}</td></tr></table>`;
  }
  svg.addEventListener("mousemove", ev => {
    const t = ev.target, f = t.dataset?.f;
    if (t.dataset?.e && t.dataset.e !== EXT) return tip(entityTip(byId.get(t.dataset.e)), ev);
    if (!f) return tip(null);
    if (f.startsWith("pair:")) return tip(`<b>${esc(describe(f))}</b><br>${fenceName(f)}${byWay(f)}${limTip(f)}`, ev);
    if (f.includes(">")) { const r = shown.find(r => r.key === f); return tip(`<b>${esc(describe(f))}</b><br>${esc(capName(r?.cap))}${limTip(f)}`, ev); }
    tip(idTip(f) + (inst.has(f) ? limTip(f) : ""), ev);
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
    }).join("") + `<p>Outer arc: every legal entity in the group. Inner arcs: its IDs, one per intragroup, faint if unused here. Line inside: the lender to the borrower's ID.</p>
      <p>Outside: links the entities you tick, either way, with everything below them where “+ subs” is ticked.</p>
      <p><i class="ln" style="border-color:var(--rfb)"></i>All ring-fenced</p>
      <p><i class="ln" style="border-color:var(--nrfb)"></i>Crossing or outside the ring fence</p>
      <p><i class="ln" style="border-color:var(--edge)"></i>Rest of the portfolio</p>`;
  }
  $("key").addEventListener("click", ev => { const f = ev.target.closest("button")?.dataset.f; if (f) setFocus(f); });

  // ---- the table --------------------------------------------------------------------
  const COLS = [["id", "Limit"], ["h", "Lender"], ["cname", "Borrower"], ["iid", "Intragroup ID"], ["p", "Product"], ["type", "Type"],
    ["lim", "Limit £", 1], ["used", "Used £", 1], ["free", "Available £", 1], ["pct", "% used", 1], ["rev", "Next review"]];
  const sorted = list => {
    const v = { h: r => short(r.h), cname: r => r.kind === "IG" ? short(r.c) : r.cname }[sort.k] || (r => r[sort.k]);
    return list.slice().sort((a, b) => { const x = v(a), y = v(b); return (x < y ? -1 : x > y ? 1 : a.id < b.id ? -1 : 1) * sort.d; });
  };
  function borrower(r) {
    if (r.kind === "IG") return `<td class="mono" title="${esc(r.c)} ${esc(r.cname)}">${esc(short(r.c))}</td>`;
    return `<td class="ell" title="${esc(r.cname)} (${esc(r.c)})${r.kind === "LOST" ? ": " + esc(LOST[r.why] || r.why) : ""}">${r.kind === "LOST" ? "? " : ""}${esc(r.cname)}</td>`;
  }
  function table(list) {
    const row = r => `<tr data-k="${esc(r.key || "")}"><td class="mono">${esc(r.id)}</td>
      <td class="mono" title="${esc(r.h)} ${esc(byId.get(r.h)?.name)}">${esc(short(r.h))}</td>${borrower(r)}
      <td title="${esc(r.wrong || capName(r.cap) + (r.notice ? " · " + r.notice : ""))}">${r.iid ? `<i class="dot g-${r.cap}"></i><span class="mono">${esc(r.iid)}</span>${r.wrong ? ' <span class="over">▲ wrong ID</span>' : ""}` : "–"}</td>
      <td title="${esc(r.pname)}">${esc(r.p)}</td><td title="${esc(r.sub)} · ${r.com ? "committed" : "uncommitted"}">${esc(r.type)}</td>
      <td class="num">${gbp(r.lim)}</td><td class="num">${gbp(r.used)}</td><td class="num">${gbp(r.free)}</td>
      <td class="num${r.over ? " over" : ""}"><span class="bar"><i style="width:${Math.min(100, 100 * r.pct).toFixed(0)}%"></i></span>${r.over ? "▲ " : ""}${(100 * r.pct).toFixed(0)}%</td>
      <td>${esc(r.rev || "–")}</td></tr>`;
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
    const first = ids.slice(0, few ? 3 : 4).map(id => `${flag(byId.get(id).country)} <b title="${esc(byId.get(id).name)}">${esc(short(id))}</b>${few ? " " + esc(byId.get(id).name) : ""}${subs.has(id) ? ` <span class="subs">+ ${[...owner.values()].filter(o => o === id).length - 1} subs</span>` : ""}`).join(", ");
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
    else if (!rows.length) notes.push($("scope").value === "between" && sel.size < 2
      ? "Only one entity is selected: tick a second one, or “+ subs” to see the limits among its subsidiaries."
      : "No limits match this selection.");
    if (tooMany) notes.push(`${tooMany.toLocaleString()} pairs of ticked entities are too many to draw outside the circle: click an arc or an intragroup, or tick fewer entities.`);
    if (rows.length > ROWS) notes.push(`First ${ROWS} of ${rows.length.toLocaleString()} listed in this order. The CSV button exports them all.`);
    if (igs.size && !igNow.size && list.length) notes.push(`${[...igs].join(" + ")} has no limits in this selection, so every intragroup is shown.`);
    const lost = all.filter(r => r.kind === "LOST" && sel.has(r.h) && filtered(r)).length;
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
    for (const k of ["scope", "type", "product", "use"]) if ($(k).selectedIndex > 0) o.set(k, $(k).value);
    try { history.replaceState(null, "", "?" + o.toString().replace(/%2C/g, ",")); } catch (e) { /* some browsers refuse on file:// */ }
  }
  window.VB_EXPORT_CSV = () => {
    const cell = v => { v = v == null ? "" : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    const lines = rows => rows.map(r => r.map(cell).join(",")).join("\n"), out = [];
    if ($("on").checked) out.push(lines([["limit_id", "lender_id", "lender", "borrower_id", "borrower", "counterparty_id", "intragroup", "pra_notice", "wrong_id_finding",
      "product", "limit_type", "limit_sub_type", "committed", "limit_gbp", "used_gbp", "available_gbp", "over_limit", "deals", "approved", "next_review"],
      ...sorted(listed()).map(r => [r.id, r.h, byId.get(r.h)?.name, r.c, r.cname, r.iid, r.cap ? capName(r.cap) : "", r.notice, r.wrong,
        r.p, r.type, r.sub, r.com, r.lim, r.used, r.free.toFixed(2), r.over ? 1 : 0, r.n, r.appr, r.rev])]));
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
  $("on").addEventListener("change", draw);
  for (const k of ["ids", "sys"]) $(k).addEventListener("change", () => tree.refresh());
  for (const k of ["scope", "type", "product", "use"]) $(k).addEventListener("change", draw);
  const side = $("side"), split = $("split");
  const size = px => { side.style.width = Math.max(320, Math.min($("main").clientWidth - 230, px)) + "px"; };
  split.addEventListener("pointerdown", ev => { split.setPointerCapture(ev.pointerId); ev.preventDefault(); });
  split.addEventListener("pointermove", ev => { if (split.hasPointerCapture(ev.pointerId)) size($("main").getBoundingClientRect().right - ev.clientX); });
  split.addEventListener("keydown", ev => { const d = { ArrowLeft: 40, ArrowRight: -40 }[ev.key]; if (d) { ev.preventDefault(); size(side.clientWidth + d); } });
  const tree = VBU.tree($("tree"), { colw: 274, cardw: 246, pick: true, below, onChange: (vis, pk, sb) => {
    picks = pk; subs = new Set(sb); setOwners();
    sel = new Set(pk.length ? owner.keys() : vis);
    if (focus && !all.some(r => inScope(r) && hit(r, focus))) focus = null;
    draw();
  } });
  tree.controls({ depth: $("depth"), all: $("all"), none: $("none"), find: $("find"), list: $("ents") });
  tree.start(q, 1);
  ready = true;
  draw();
};
})();
