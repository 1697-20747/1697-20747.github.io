/* The small part of markdown used by docs/site and docs/regulation, as safe HTML. Everything is escaped first. */
window.VBT = (function () {
  const { esc } = VBU;
  /** Live figures in the text, such as {entities}: what this reader sees, not the whole set. */
  const figure = k => { const D = VBU.D, E = D.entities; return esc({ group: VBU.roots[0]?.name, entities: E.length, countries: new Set(E.map(e => e.country)).size,
    inside: E.filter(e => e.rfb).length, date: D.asOf, size_basis: D.sizeBasis }[k] ?? `{${k}}`); };
  const inline = s => esc(s)
    .replace(/\{(\w+)\}/g, (_, k) => figure(k))
    .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, (_, t, u) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`)
    .replace(/\[([^\]]+)\]\((\w+\.html(?:[?#][\w=&;#-]*)?)\)/g, (_, t, u) => `<a href="${u}">${t}</a>`)
    .replace(/\[([^\]]+)\]\(#([\w-]+)\)/g, (_, t, id) => `<a href="guidance.html?topic=${id}">${t}</a>`)
    .replace(/\[([A-Z]{2}-\d+)\]/g, (_, id) => `<a class="cite" href="regulation_audit.html?id=${id}" title="Open this rule in the regulation audit">${id}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  const table = rows => `<div class="scroll"><table><thead><tr>${rows[0].map(c => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>` +
    rows.slice(1).map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join("")}</tr>`).join("") + "</tbody></table></div>";
  const block = b => b.t === "p" ? `<p>${inline(b.text)}</p>` : b.t === "table" ? table(b.rows)
    : `<${b.t}>${b.items.map(i => `<li>${inline(i)}</li>`).join("")}</${b.t}>`;
  /** What applied on a day: [status, version index], from the timeline worked out in Python. */
  const at = (entry, day) => { let hit = entry.timeline[0]; for (const x of entry.timeline) if (x[0] <= day) hit = x; return [hit[1], hit[2]]; };
  /** A note from docs/site/NOTES.md. Elements with data-note are filled in when the page loads. */
  const note = id => (window.VB_TEXT?.notes[id] || []).map(block).join("");
  document.querySelectorAll("[data-note]").forEach(n => { n.innerHTML = note(n.dataset.note); });
  return { inline, table, block, at, note };
})();
