/* The legal entity tree, left to right by level: used by entity_tree.html and limits.html.
   VBU.tree(host, { colw, cardw, pick, below(entity), onChange(visibleIds, pickedIds, subsIds) }). With `pick`, each card
   has a tick box, and one with children a second: "+ subs", to take in everything below it. `below` returns { html, h } to show more under a card's name, h pixels high, or null.
   Branches hang below the card of their legal entity as one call-out, not as cards: they are not on a level (ADR 0049). With `pick` each has a tick box, given to onChange as a fourth list.
   opt.branches: shown at the start or not; opt.branchNote(branch), opt.branchMore(branch): words at the end of its row, and a row for its tip; opt.onBranch(branch): what a click does, else the entity's page. */
(function () {
VBU.tree = function (host, opt) {
  opt = opt || {};
  const { D, byId, kids, roots, flag, esc, entityTip, tip, el } = VBU;
  const COLW = opt.colw || 300, CARDW = opt.cardw || 264, CARDH = 48, ROWH = 58, PADX = 16, TOP = 44;
  const BRROW = 20, BRTOP = 30, BRGAP = 9;               // a call-out: each row, its heading with padding, the space above it
  let showBr = !!opt.branches, brSel = null;
  const placesOf = e => showBr ? VBU.branchesOf.get(e.id) || [] : [];
  const maxLevel = Math.max(...D.entities.map(e => e.level));
  const open = new Set(), picked = new Set(), subs = new Set(), places = new Set(), cards = new Map(), pos = new Map();
  host.dataset.tree = "";
  host.classList.toggle("pick", !!opt.pick);
  host.innerHTML = '<div class="canvas"><div class="cols"></div><div class="guides"></div><svg class="links"></svg></div>';
  const canvas = host.firstChild, links = canvas.querySelector(".links");
  const levelTotals = {}, heads = [];
  let depthSel = null;
  for (const e of D.entities) levelTotals[e.level] = (levelTotals[e.level] || 0) + 1;
  for (let l = 0; l <= maxLevel; l++) {
    const h = document.createElement("div");
    h.style.left = (PADX + l * COLW) + "px";
    canvas.querySelector(".cols").appendChild(h);
    heads.push(h);
    if (!l) continue;
    const g = document.createElement("div");
    g.style.left = (PADX + l * COLW - 18) + "px";
    canvas.querySelector(".guides").appendChild(g);
  }
  const inOrder = ids => VBU.dfs().map(e => e.id).filter(id => ids.has(id));
  function changed() { if (opt.onChange) opt.onChange(inOrder(pos), inOrder(picked), inOrder(subs), inOrder(pos).flatMap(id => (VBU.branchesOf.get(id) || []).map(b => b.id)).filter(b => places.has(b))); }
  const covered = id => { for (let p = byId.get(id)?.parent; p; p = byId.get(p)?.parent) if (subs.has(p)) return true; return false; };
  function marks() {
    host.classList.toggle("picking", picked.size + places.size > 0);
    for (const [id, d] of cards) {
      d.classList.toggle("picked", picked.has(id));
      const pk = d.querySelector(".pk");
      if (pk) pk.checked = picked.has(id);
      d.classList.toggle("covered", covered(id));
      const ps = d.querySelectorAll(".brs .bk");
      ps.forEach(x => { x.checked = places.has(x.value); });
      d.classList.toggle("held", [...ps].some(x => x.checked));
      const sb = d.querySelector(".sb input");
      if (sb) sb.checked = subs.has(id);
    }
  }
  function openTo(depth) {
    open.clear();
    for (const e of D.entities) if (e.level < depth && kids.has(e.id)) open.add(e.id);
    if (depthSel) depthSel.value = Math.min(depth, maxLevel);
    render();
  }

  function layout() {
    pos.clear();
    let next = 0;                                      // where the next card may start
    const shift = (e, dy) => { pos.get(e.id).y += dy; if (open.has(e.id)) (kids.get(e.id) || []).forEach(k => shift(k, dy)); };
    const place = e => {
      const ch = open.has(e.id) ? (kids.get(e.id) || []) : [];
      const more = opt.below ? opt.below(e) : null, h = CARDH + (more ? more.h : 0), br = placesOf(e).length, full = h + (br ? BRGAP + BRTOP + br * BRROW : 0) + ROWH - CARDH;
      const start = next;
      let y = start;
      if (ch.length) {
        const ys = ch.map(place), block = next - start;
        if (block < full) {                            // the parent is taller than its children: centre them on it
          ch.forEach(k => shift(k, (full - block) / 2));
          next = start + full;
        } else y = Math.min((ys[0] + ys[ys.length - 1]) / 2, next - full);
      } else next += full;
      pos.set(e.id, { x: PADX + e.level * COLW, y: TOP + y, h, more });
      return y;
    };
    roots.forEach(place);
    return next;
  }

  function card(e) {
    const d = document.createElement("div");
    const n = (kids.get(e.id) || []).length;
    d.className = "card " + (e.rfb ? "rfb" : "nrfb") + (e.controlling === 0 ? " nc" : "");
    d.tabIndex = 0;
    d.setAttribute("role", "treeitem");
    d.innerHTML = `<div class="l1"><span class="flag" title="${esc(e.countryName || e.country)}">${flag(e.country)}</span>
      <span class="id">${esc(e.id)}</span>${opt.pick && n ? `<label class="sb" title="Include every entity below ${esc(e.id)}"><input type="checkbox" aria-label="Include all subsidiaries of ${esc(e.id)}">+ subs</label>` : ""}<span class="lv">L${e.level}</span></div>
      <div class="nm">${esc(e.name)}</div>${opt.pick ? `<input type="checkbox" class="pk" aria-label="Pick ${esc(e.id)}">` : ""}${n ? `<button class="tg" tabindex="-1" aria-label="Expand"></button>` : ""}`;
    d.style.width = CARDW + "px";
    const more = pos.get(e.id).more;
    if (more) d.insertAdjacentHTML("beforeend", more.html);
    const list = placesOf(e);
    if (list.length) {
      const c = document.createElement("div");
      c.className = "brs";
      c.setAttribute("role", "note");
      c.setAttribute("aria-label", `Branches of ${e.name}`);
      c.innerHTML = `<div class="h"><b>${list.length === 1 ? "Branch" : "Branches"}</b> ${esc(e.id)} in other places</div>` + list.map(b =>
        `<div class="b">${opt.pick ? `<input type="checkbox" class="bk" value="${esc(b.id)}" aria-label="Pick the ${esc(VBU.branchName(b))} of ${esc(e.id)}">` : ""}<a href="entity.html?id=${esc(e.id)}#branches" data-b="${esc(b.id)}">${VBU.branchFlags(b)}<span class="pl">${esc(b.city || b.countryName || b.country)}</span><span class="t">${esc(opt.branchNote ? opt.branchNote(b) : b.id)}</span></a></div>`).join("");
      c.addEventListener("change", ev => { const x = ev.target; if (x.checked) places.add(x.value); else places.delete(x.value); marks(); changed(); });
      c.addEventListener("click", ev => {
        ev.stopPropagation();                            // not a click on the card
        const id = ev.target.closest("a")?.dataset.b;
        if (id && opt.onBranch) { ev.preventDefault(); opt.onBranch(VBU.branches.get(id)); }
      });
      c.addEventListener("keydown", ev => ev.stopPropagation());
      c.addEventListener("mousemove", ev => { ev.stopPropagation(); const id = ev.target.closest("a")?.dataset.b; const b = VBU.branches.get(id); tip(b ? VBU.branchTip(b, opt.branchMore && opt.branchMore(b)) : null, ev); });
      d.appendChild(c);
    }
    const pk = d.querySelector(".pk");
    if (pk) {
      pk.checked = picked.has(e.id);
      pk.addEventListener("click", ev => ev.stopPropagation());
      pk.addEventListener("change", () => { if (pk.checked) picked.add(e.id); else { picked.delete(e.id); subs.delete(e.id); } marks(); changed(); });
    }
    const sb = d.querySelector(".sb");
    if (sb) {
      sb.addEventListener("click", ev => ev.stopPropagation());
      sb.firstChild.addEventListener("change", ev => { if (ev.target.checked) { subs.add(e.id); picked.add(e.id); } else subs.delete(e.id); marks(); changed(); });
    }
    d.addEventListener("click", ev => toggle(e, ev.shiftKey));
    d.addEventListener("keydown", ev => { if (ev.target !== d) return; if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggle(e, ev.shiftKey); } });
    d.addEventListener("mousemove", ev => tip(entityTip(e,
      (n ? `<tr><td class="k">Children</td><td>${n} direct</td></tr>` : "") + (VBU.branchesOf.has(e.id) ? `<tr><td class="k">Branches</td><td>${VBU.branchesOf.get(e.id).length}</td></tr>` : "")), ev));
    d.addEventListener("mouseleave", () => tip(null));
    return d;
  }

  function toggle(e, deep) {
    if (!kids.has(e.id)) return;
    if (deep) {
      const walk = x => { if (kids.has(x.id)) { open.add(x.id); kids.get(x.id).forEach(walk); } };
      walk(e);
    } else if (open.has(e.id)) {
      const walk = x => { open.delete(x.id); (kids.get(x.id) || []).forEach(walk); };
      walk(e);
    } else open.add(e.id);
    render();
  }

  function render() {
    const height = layout();
    const vis = new Set(pos.keys());
    // remove hidden
    for (const [id, d] of cards) if (!vis.has(id)) { d.remove(); cards.delete(id); picked.delete(id); subs.delete(id); (VBU.branchesOf.get(id) || []).forEach(b => places.delete(b.id)); }
    // add / move visible
    const fresh = [];
    for (const id of vis) {
      const e = byId.get(id), p = pos.get(id);
      let d = cards.get(id);
      if (!d) {
        d = card(e);
        const pp = e.parent && pos.get(e.parent);
        d.style.left = (pp ? pp.x : p.x) + "px";
        d.style.top = (pp ? pp.y : p.y) + "px";
        d.style.opacity = 0;
        canvas.appendChild(d);
        cards.set(id, d);
        fresh.push(d);
      }
      const t = d.querySelector(".tg");
      if (t) {
        const isOpen = open.has(id);
        t.classList.toggle("open", isOpen);
        t.textContent = isOpen ? "−" : "+" + kids.get(id).length;
        t.setAttribute("aria-label", (isOpen ? "Collapse " : "Expand ") + id);
        d.setAttribute("aria-expanded", isOpen);
      }
    }
    void canvas.offsetWidth;  // flush so new cards animate from their parent
    for (const id of vis) {
      const d = cards.get(id), p = pos.get(id);
      d.style.left = p.x + "px"; d.style.top = p.y + "px"; d.style.height = p.h + "px"; d.style.opacity = 1;
    }
    // links
    links.innerHTML = "";
    for (const id of vis) {
      const e = byId.get(id);
      if (!e.parent || !vis.has(e.parent)) continue;
      const a = pos.get(e.parent), b = pos.get(id);
      const x1 = a.x + CARDW, y1 = a.y + CARDH / 2, x2 = b.x, y2 = b.y + CARDH / 2, mx = (x1 + x2) / 2;
      el("path", { d: `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}` }, links);
    }
    const deepest = Math.max(0, ...[...vis].map(id => byId.get(id).level));
    const W = PADX * 2 + (Math.max(deepest, 1)) * COLW + CARDW + 40, H = TOP + height + 40;
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    links.setAttribute("width", W); links.setAttribute("height", H);
    for (let l = 0; l <= maxLevel; l++) {
      const shown = [...vis].filter(id => byId.get(id).level === l).length;
      heads[l].innerHTML =
        l <= deepest + 1 ? `<b>Level ${l}</b> · ${shown}/${levelTotals[l] || 0}` : "";
    }
    marks(); changed();
  }

  function reveal(id) { let p = byId.get(id)?.parent; while (p) { open.add(p); p = byId.get(p)?.parent; } }
  /** Open the path to the entity a text names, scroll to its card and flash it. */
  function find(text) {
    const q = text.trim().toLowerCase();
    if (!q) return;
    const e = D.entities.find(x => `${x.id} ${x.name}`.toLowerCase() === q)
           || D.entities.find(x => x.id.toLowerCase() === q.split(" ")[0])
           || D.entities.find(x => x.name.toLowerCase().includes(q));
    if (!e) return;
    reveal(e.id);
    render();
    const d = cards.get(e.id), xy = pos.get(e.id);
    host.scrollTo({ left: Math.max(0, xy.x - 200), top: Math.max(0, xy.y - host.clientHeight / 2), behavior: "smooth" });
    d.classList.add("hit");
    setTimeout(() => d.classList.remove("hit"), 2500);
  }
  function redraw() { for (const d of cards.values()) d.remove(); cards.clear(); render(); }
  let findBox = null;
  return {
    openIds: () => inOrder(open),
    pickedIds: () => inOrder(picked),
    /** Draw the cards again, after what `below` returns has changed. */
    refresh: redraw,
    branchesShown: () => showBr,
    clearPicks() { picked.clear(); subs.clear(); places.clear(); marks(); changed(); },
    /** Wire the page's own controls: show or hide branches, depth select, expand all, collapse, find box and its datalist. */
    controls(c) {
      depthSel = c.depth; findBox = c.find; brSel = c.branches;
      if (brSel && !VBU.branches.size) brSel.closest("label").style.display = "none";
      else if (brSel) brSel.onchange = () => { showBr = brSel.checked; if (!showBr) places.clear(); redraw(); };
      for (let l = 0; l <= maxLevel; l++) depthSel.add(new Option(l === 0 ? "0 (group only)" : String(l), l));
      for (const e of D.entities) c.list.appendChild(new Option(`${e.id} ${e.name}`));
      depthSel.onchange = () => openTo(+depthSel.value);
      c.all.onclick = () => openTo(maxLevel + 1);
      c.none.onclick = () => openTo(0);
      findBox.addEventListener("change", () => find(findBox.value));
    },
    /** First drawing, from the URL: open=ids, pick=ids, subs=ids, depth=n, branches=1 or 0, find=text. */
    start(q, depth) {
      if (q.has("branches")) showBr = q.get("branches") === "1";
      if (brSel) brSel.checked = showBr;
      const ids = k => (q.get(k) || "").split(",").filter(id => byId.has(id));
      if (opt.pick) for (const id of ids("pick")) { picked.add(id); reveal(id); }
      if (opt.pick) for (const b of (q.get("pick") || "").split(",").filter(x => VBU.branches.has(x))) { places.add(b); reveal(VBU.branches.get(b).e); showBr = true; }
      if (brSel) brSel.checked = showBr;
      for (const id of ids("subs")) if (picked.has(id) && kids.has(id)) subs.add(id);
      if (q.has("open") || picked.size + places.size) {
        ids("open").forEach(id => { if (kids.has(id)) { open.add(id); reveal(id); } });
        if (depthSel) depthSel.selectedIndex = -1;      // a hand-picked shape, not a level
        render();
      } else openTo(Math.min(maxLevel + 1, Math.max(0, +(q.get("depth") || depth || 0))));
      const top = roots[0] && pos.get(roots[0].id);           // open with the parent in view, not above or below it
      if (top && top.y + top.h > host.clientHeight) host.scrollTop = top.y - (host.clientHeight - top.h) / 2;
      if (q.get("find")) { if (findBox) findBox.value = q.get("find"); find(q.get("find")); }
    },
  };
};
})();
