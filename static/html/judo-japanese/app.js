// Judo Japanese: what judo's Japanese names mean. Content from data/content.js (JJ), recordings from data/audio.js (AUDIO).
"use strict";
const $ = id => document.getElementById(id);
// Japanese in the text: tap it to hear it said (as in the story reader).
const R = s => s.replace(/\{([^|}]+)\|([^}]+)\}/g, (_, k, r) => `<ruby class="say" data-w="${k}|${r}" title="Tap to hear it">${k}<rt>${r}</rt></ruby>`);
const kanaOf = s => s.replace(/\{([^|}]+)\|([^}]+)\}/g, "$2");
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
// Same key function as the story app's explanations (FNV-1a, base 36), so shared recordings line up.
function xKey(s){ let h = 0x811c9dc5; for (let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); }

// ---------- render ----------
const CATS = { "手技":"hand techniques", "腰技":"hip techniques", "足技":"foot and leg techniques", "真捨身技":"back sacrifice techniques",
  "横捨身技":"side sacrifice techniques", "抑込技":"pins", "絞技":"strangles", "関節技":"joint locks" };
const CAT_KANA = { "手技":"てわざ", "腰技":"こしわざ", "足技":"あしわざ", "真捨身技":"ますてみわざ", "横捨身技":"よこすてみわざ", "抑込技":"おさえこみわざ", "絞技":"しめわざ", "関節技":"かんせつわざ" };
const techById = new Map(JJ.techs.map(t => [t.id, t]));
const play = (kind, val) => `data-play="${kind}" data-v="${esc(val)}"`;
function wordCard(c){
  const uses = c.uses.map(id => { const t = techById.get(id); return `<a href="#${t.id}" title="${t.en}">${t.k}</a>`; }).join("");
  return `<article class="card" id="${c.id}" data-search="${esc([c.k, c.r, c.ro, c.en, c.note].join(" ").toLowerCase())}">
    <div class="ja"><ruby class="say" data-w="${c.k}|${c.r}" title="Tap to hear it">${c.k}<rt>${c.r}</rt></ruby></div>
    <div class="ro">${c.ro}${c.said ? ` · in names: ${c.said}` : ""}</div>
    <div class="en">${c.en}</div>
    ${c.note ? `<p class="note">${R(c.note)}</p>` : ""}
    ${c.kj ? `<p class="note kj"><b>The kanji</b> ${R(c.kj)}</p>` : ""}
    ${uses ? `<div class="uses">${uses}</div>` : ""}
    <div class="acts"><button ${play("w", c.k + "|" + c.r)} title="Say it in Japanese">🔊 日本語</button><button ${play("x", c.x)} title="Spoken explanation">▶ Explain</button><button class="fb-card" data-fb="${esc(c.k + " · " + c.en)}" title="Report a problem with this card">⚑</button></div>
  </article>`;
}
function techCard(t){
  const parts = t.parts.map(p => `<a ${p.ref ? `href="#${p.ref}"` : ""} title="${p.m}"><b><ruby>${p.k}<rt>${p.as}</rt></ruby></b><span>${p.as !== p.r ? `${p.r} → ${p.as} · ` : ""}${p.m}</span></a>`).join('<span class="plus">+</span>');
  return `<article class="card tech" id="${t.id}" data-search="${esc([t.k, t.r, t.ro, t.en, t.catEn, t.bjj || ""].join(" ").toLowerCase())}">
    <div class="head"><span class="no">${t.n ? `#${t.n}` : ""}</span><span class="ja"><ruby class="say" data-w="${t.k}|${t.r}" title="Tap to hear it">${t.k}<rt>${t.r}</rt></ruby></span><span class="ro">${t.ro}</span>${t.bjj ? `<span class="bjj" title="Brazilian jiu-jitsu name">BJJ · ${t.bjj}</span>` : ""}${t.banned ? '<span class="ban">banned in contests</span>' : ""}${t.shime ? `<span class="shime ${t.shime}" title="How it works">${{ strangle: "strangle · blood", choke: "choke · air", neither: "squeeze · not the neck" }[t.shime]}</span>` : ""}${beltTag(t.belt)}</div>
    <div class="en">${t.en}</div>
    <div class="parts">${parts}</div>
    ${t.beltNote ? `<p class="note">${t.beltNote}</p>` : ""}
    ${t.famous ? `<p class="note famous">${R(t.famous)}</p>` : ""}
    <details><summary>About the name</summary><p>${R(t.x)}</p></details>
    <details><summary>How it works</summary><p>${esc(t.how)}</p></details>
    <div class="acts"><button ${play("w", t.k + "|" + t.r)}>🔊 日本語</button><button ${play("x", t.x)}>▶ The name</button><button ${play("x", t.how)}>▶ How it works</button>${t.famous ? `<button ${play("x", t.famous)}>▶ Famous for it</button>` : ""}<button class="fb-card" data-fb="${esc(t.k + " · " + t.ro)}" title="Report a problem with this technique">⚑</button></div>
  </article>`;
}
const beltOf = new Map(JJ.belts.map(b => [b.id, b]));
const beltTag = id => { const b = beltOf.get(id); return `<span class="belt" style="--belt:${b.color}" title="${b.en}, ${b.kyu}"><i></i>${b.en.replace(" and above", "+")}</span>`; };
// The map of judo: a tree of technique groups, every Japanese word tappable.
const tree = ([k, r, en, kids], top) => `<li${top ? ' class="root"' : ""}>${k ? R(`{${k}|${r}}`) : ""}<span class="en">${en}</span>${kids ? `<ul>${kids.map(c => tree(c)).join("")}</ul>` : ""}</li>`;
const CAT_ICON = { te: "手", koshi: "腰", ashi: "足", sutemi: "捨" };
// The eight directions, named from uke's body, seen from above: tori at the bottom, uke in the middle facing down
// towards tori. So uke's front is down, and uke's right is on the left of the chart (tori's left).
// [kanji, arrow, English, what tori does, rōmaji]
const UKE_VIEW = [
  ["右後隅", "↖", "right back corner", "push away, to your left", "migi-ushiro-sumi"], ["真後", "↑", "straight back", "push straight away", "ma-ushiro"], ["左後隅", "↗", "left back corner", "push away, to your right", "hidari-ushiro-sumi"],
  ["右横", "←", "right side", "drive to your left", "migi-yoko"], null, ["左横", "→", "left side", "drive to your right", "hidari-yoko"],
  ["右前隅", "↙", "right front corner", "pull to your left", "migi-mae-sumi"], ["真前", "↓", "straight forward", "pull straight to you", "ma-mae"], ["左前隅", "↘", "left front corner", "pull to your right", "hidari-mae-sumi"]];
// Uke seen from above, facing down towards tori, with the eight directions as labelled arrows.
function ukeFigure(){
  const C = 170, dirs = UKE_VIEW.filter(Boolean), ang = [-135, -90, -45, 180, 0, 135, 90, 45];
  const byK = new Map(JJ.happo.filter(c => !c.centre).map(c => [c.k, c]));
  const parts = dirs.map(([k, , en, , ro], i) => { const r = ang[i] * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    const mid = Math.abs(c) < .3, ly = C + 116 * s + (mid && s < 0 ? -8 : 6), anchor = mid ? "middle" : c > 0 ? "end" : "start";
    const tx = mid ? C : c > 0 ? 338 : 2;
    const line = (dy, cls, t) => `<text x="${tx}" y="${(ly + dy).toFixed(1)}" text-anchor="${anchor}" class="${cls}">${t}</text>`;
    return `<line x1="${(C + 46 * c).toFixed(1)}" y1="${(C + 46 * s).toFixed(1)}" x2="${(C + 88 * c).toFixed(1)}" y2="${(C + 88 * s).toFixed(1)}" marker-end="url(#uv-tip)"/>
      <a href="#${byK.get(k).card}">${line(-15, "uv-kana", byK.get(k).r)}${line(0, "uv-k", k)}${line(13, "uv-ro ro", ro)}${line(25, "uv-en", en)}</a>`; }).join("");
  return `<svg class="uv-big" viewBox="0 16 340 358" role="img" aria-label="Uke seen from above, facing down towards tori at the bottom, with the eight directions of kuzushi">
    <defs><marker id="uv-tip" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--mark)"/></marker></defs>
    <g class="uv-arrows">${parts}</g>
    <rect x="${C - 22}" y="${C - 38}" width="13" height="26" rx="6" class="uv-foot"/><rect x="${C + 9}" y="${C - 38}" width="13" height="26" rx="6" class="uv-foot"/>
    <ellipse cx="${C}" cy="${C - 2}" rx="38" ry="14" class="uv-body"/><circle cx="${C}" cy="${C + 3}" r="13" class="uv-head"/><path d="M${C - 6} ${C + 15}L${C} ${C + 25}L${C + 6} ${C + 15}z" class="uv-nose"/>
    <text x="${C - 30}" y="${C + 24}" class="uv-lr">R</text><text x="${C + 30}" y="${C + 24}" class="uv-lr">L</text>
    <text x="${C}" y="${C + 8}" text-anchor="middle" class="uv-head-k">受</text><text x="${C - 8}" y="${C + 37}" text-anchor="end" class="uv-kana">うけ</text><text x="${C + 8}" y="${C + 37}" class="uv-ro ro">uke</text>
    <text x="${C - 74}" y="350" text-anchor="middle" class="uv-kana">とり</text><text x="${C - 74}" y="366" text-anchor="middle" class="uv-tori">取</text><text x="${C - 62}" y="366" class="uv-tori">tori · you stand here</text></svg>`;
}
function ukeView(){
  const byK = new Map(JJ.happo.filter(c => !c.centre).map(c => [c.k, c]));
  const cells = UKE_VIEW.map(d => {
    if (!d) return `<div class="kz-c kz-uke uv-mid"><span>${R("{受|うけ}")}</span><small class="ro">uke</small><small>faces ↓ ${R("{取|とり}")}</small></div>`;
    const [k, arr, en, act, ro] = d, c = byK.get(k);
    return `<div class="kz-c"><a class="kz-dir" href="#${c.card}"><b class="kz-arr">${arr}</b> ${R(`{${k}|${c.r}}`)}</a><small class="kz-ro ro">${ro}</small><small class="kz-tori"><b>${en}</b> · ${act}</small>
      <div class="kz-th uv-th">${c.throws.map(t => `<a href="#${t.id}" title="${esc(t.ro)}"${t.cat === "sutemi" ? ' class="sut"' : ""}><span>${t.k}<small>${t.ro}</small></span>${t.cat === "sutemi" ? '<i class="kz-cat">捨</i>' : ""}${t.video ? '<em title="shown in the video lesson">●</em>' : ""}</a>`).join("")}</div></div>`;
  }).join("");
  return `<div class="kz uv"><h3>${R("{八方|はっぽう}の{崩|くず}し")} <small>through your partner's body</small></h3>
    <p class="source">This is how the names work. You are tori, at the bottom of the chart; your partner, uke, faces you, looking down the page. Stand in your partner's (uke's) place: their front is towards you, so breaking them to the front means pulling them in towards you, onto their toes. Back is away from you, onto their heels. Right and left are uke's own, the opposite of yours as you face them, so uke's right is on the left of the chart. Each square names the direction, what you do to send them there, and the throws that use it, for a right-handed thrower; a left-hander mirrors left and right. Tap any name to go to its card.</p>
    ${ukeFigure()}
    <p class="source">An orange edge and 捨 mark a sacrifice throw (捨身技), where you fall to throw. ● marks throws shown in the video lesson the chart comes from; the rest are placed by the standard Kōdōkan reading, and the side groups are the least certain.</p>
    <div class="kz-grid">${cells}</div>
    <div class="kz-tori-row">↑ ${R("{取|とり}")} <span class="ro">tori</span> · you stand here, facing your partner ↑</div></div>`;
}
const pageHtml = pg => `<div class="page"><h3>${pg.t}<button class="btn" ${play("page", pg.t)}>▶ Read</button></h3>${pg.p.map(p => typeof p === "string" ? `<p data-x="${esc(p)}">${R(p)}</p>`
    : `<p class="quote${p.ja ? " ja" : ""}" data-x="${esc(p.q)}">${R(p.q)}<cite>${esc(p.by)}</cite></p>`).join("")}</div>`;
let html = "";
for (const s of JJ.sections){
  html += `<section class="sec" id="s-${s.id}"><h2><small>${s.en}</small><span>${R(s.ja)}</span></h2>`;
  if (s.id === "map") html += `<p class="source">${JJ.beltNotBjj}</p>`;
  if (s.tree) html += `<div class="map"><ul>${tree(s.tree, true)}</ul></div>`;
  if (s.pages) html += s.pages.filter(pg => !pg.afterChart).map(pageHtml).join("");
  if (s.id === "map") html += `<p class="source">${JJ.beltSource}</p>`;
  if (s.id === "apply") html += ukeView() + s.pages.filter(pg => pg.afterChart).map(pageHtml).join("");
  if (s.items) html += `<div class="grid">${s.items.map(wordCard).join("")}</div>`;
  if (s.techs){
    html += `<p class="source">Within each group the techniques are in the order they're usually learned, by belt. ${JJ.beltSource}</p>`;
    let cat = "", belt = "";
    for (const t of JJ.techs){
      if (t.cat !== cat){ if (cat) html += "</div>"; cat = t.cat; html += `<h3 class="cat" id="c-${cat}">${R(`{${cat}|${CAT_KANA[cat] || ""}}`)}<small>${CATS[cat] || ""}</small></h3><div class="grid">`; belt = ""; }
      if (t.belt !== belt){ belt = t.belt; const b = beltOf.get(belt);
        html += `<div class="belt-row" style="--belt:${b.color}">${R(`{${b.ja}|${b.r}}`)} ${b.en} <small>${b.kyu}</small></div>`; }
      html += techCard(t);
    }
    html += "</div>";
  }
  html += "</section>";
}
$("main").innerHTML = html + `<p class="empty" id="none" hidden>Nothing matches.</p>`;
$("nav").innerHTML = JJ.sections.map(s => `<a href="#s-${s.id}" data-s="${s.id}">${s.en}</a>`).join("");

// Highlight the section in view in the nav bar.
const navLinks = [...$("nav").querySelectorAll("a")];
// The section whose top is above the middle of the screen is the one being read.
const secs = [...document.querySelectorAll(".sec")];
let navOn = "";
function navUpdate(){
  const mid = innerHeight * 0.45;
  const cur = secs.filter(x => !x.hidden && x.getBoundingClientRect().top < mid).pop() || secs[0];
  const id = cur.id.slice(2); if (id === navOn) return; navOn = id;
  navLinks.forEach(a => a.classList.toggle("on", a.dataset.s === id));
  const on = navLinks.find(a => a.dataset.s === id); if (on) on.scrollIntoView({ block: "nearest", inline: "nearest" });
}
addEventListener("scroll", () => requestAnimationFrame(navUpdate), { passive: true });
navUpdate();
// Links to a card flash it so the eye finds it.
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const el = document.getElementById(a.getAttribute("href").slice(1)); if (!el) return;
  e.preventDefault(); el.scrollIntoView({ behavior: "smooth", block: "start" });
  if (el.classList.contains("card")){ el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); const d = el.querySelector("details"); }
});

// ---------- search ----------
$("q").addEventListener("input", () => {
  const q = $("q").value.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  let any = false;
  document.querySelectorAll(".card").forEach(c => {
    const hit = !q || c.dataset.search.normalize("NFD").replace(/[̀-ͯ]/g, "").includes(q);
    c.hidden = !hit; any ||= hit;
  });
  document.querySelectorAll(".page").forEach(p => p.hidden = !!q);
  document.querySelectorAll(".cat").forEach(h => { const g = h.nextElementSibling; h.hidden = ![...g.children].some(c => !c.hidden); });
  document.querySelectorAll(".sec").forEach(s => s.hidden = !!q && !s.querySelector(".card:not([hidden])"));
  $("none").hidden = any;
});

// ---------- audio ----------
const player = new Audio();
let runId = 0;
const enRate = () => +$("p-rate").value;
function clip(src, rate, done){
  const id = runId;
  player.onended = () => { if (id === runId) done(); };
  player.onerror = () => { if (id === runId) done(); };
  player.src = src; player.playbackRate = rate; player.defaultPlaybackRate = rate;
  player.play().catch(() => { if (id === runId) done(); });
}
function sayWord(key, done){
  const w = AUDIO.w[key];
  if (!w){ done(); return; }
  clip(`audio/${w[$("p-ja").value === "s" ? 1 : 0]}.mp3`, 1, done);
}
function sayX(text, done){
  const h = AUDIO.x[xKey(kanaOf(JJ.say[text] || text))];
  if (!h){ setTimeout(done, 300); return; }
  clip(`audio/${h}.mp3`, enRate(), done);
}
function stop(){ runId++; player.pause(); if (raOn){ raOn = false; raUI(); } player.onended = player.onerror = null; document.querySelectorAll(".now").forEach(e => e.classList.remove("now")); $("p-stop").hidden = true; $("p-sec").hidden = false; }
// Run a list of steps: [element to highlight, kind, value].
function run(steps){
  stop();
  const id = runId; let k = 0;
  $("p-stop").hidden = false; $("p-sec").hidden = true;
  const next = () => {
    if (id !== runId) return;
    document.querySelectorAll(".now").forEach(e => e.classList.remove("now"));
    if (k >= steps.length){ stop(); return; }
    const [el, kind, v] = steps[k++];
    if (el){ el.classList.add("now"); const r = el.getBoundingClientRect(); if (r.top < 100 || r.bottom > innerHeight - 20) el.scrollIntoView({ behavior: "smooth", block: "center" }); }
    const go = () => setTimeout(next, 250);
    if (kind === "w") sayWord(v, go); else sayX(v, go);
  };
  next();
}
const stepsFor = el => {
  if (el.classList.contains("page")) return [...el.querySelectorAll("p")].map(p => [p, "x", p.dataset.x]);
  return [...el.querySelectorAll(".acts [data-play]")].map(b => [el, b.dataset.play, b.dataset.v]);
};
document.addEventListener("click", e => {
  const w = e.target.closest(".say");
  if (w){ run([[w, "w", w.dataset.w]]); return; }
  const b = e.target.closest("[data-play]"); if (!b) return;
  const host = b.closest(".card, .page");
  if (b.dataset.play === "page") run(stepsFor(host));
  else run([[host, b.dataset.play, b.dataset.v]]);
});
// Play section: every card (or page) in the section nearest the top of the screen.
$("p-sec").onclick = () => {
  const secs = [...document.querySelectorAll(".sec:not([hidden])")];
  const sec = secs.find(s => s.getBoundingClientRect().bottom > 120) || secs[0];
  const els = [...sec.querySelectorAll(".page, .card:not([hidden])")];
  const first = els.findIndex(el => el.getBoundingClientRect().bottom > 120);
  run(els.slice(Math.max(0, first)).flatMap(stepsFor));
};
$("p-stop").onclick = stop;

// ---------- Read all: the whole app as one long listening track ----------
// Position is remembered (section id + step) so you can stop any time and carry on later.
let raOn = false, RA = null;
const raPos = (() => { try { return JSON.parse(store.get("jj-ra-pos")) || { s: 0, i: 0 }; } catch { return { s: 0, i: 0 }; } })();
function raBuild(){
  RA = [...document.querySelectorAll(".sec")].map(sec => {
    const steps = [...sec.querySelectorAll("h2 .say")].map(w => [w, "w", w.dataset.w]);
    sec.querySelectorAll(".page, .card").forEach(el => steps.push(...stepsFor(el)));
    return { id: sec.id.slice(2), name: sec.querySelector("h2 small").textContent, steps };
  }).filter(x => x.steps.length);
  // The saved position names its section by id, so it survives sections being added.
  const at = RA.findIndex(x => x.id === raPos.id);
  raPos.s = at >= 0 ? at : 0; if (at < 0) raPos.i = 0;
  if (raPos.i >= RA[raPos.s].steps.length) raPos.i = 0;
  $("ra-sec").innerHTML = RA.map((x, n) => `<option value="${n}">${n + 1}. ${esc(x.name)}</option>`).join("");
}
function raSave(){ raPos.id = RA[raPos.s].id; store.set("jj-ra-pos", JSON.stringify(raPos)); }
function raUI(){
  if (!RA) return;
  const sec = RA[raPos.s];
  $("ra-play").textContent = raOn ? "⏸" : "▶";
  $("ra-sec").value = raPos.s;
  $("ra-at").textContent = `Section ${raPos.s + 1} of ${RA.length} · ${Math.min(raPos.i + 1, sec.steps.length)} / ${sec.steps.length}`;
  $("ra-fill").style.width = (100 * raPos.i / sec.steps.length).toFixed(1) + "%";
  if ("mediaSession" in navigator){
    navigator.mediaSession.playbackState = raOn ? "playing" : "paused";
    try { navigator.mediaSession.metadata = new MediaMetadata({ title: sec.name, artist: "Judo Japanese", album: "Read all" }); } catch {}
  }
}
function raPlay(){
  if (!RA) raBuild();
  if ($("q").value){ $("q").value = ""; $("q").dispatchEvent(new Event("input")); }
  stop(); raOn = true; sleepStart();
  const id = runId;
  const next = () => {
    if (id !== runId) return;
    document.querySelectorAll(".now").forEach(e => e.classList.remove("now"));
    if (raPos.i >= RA[raPos.s].steps.length){
      const mode = $("ra-mode").value;
      if (mode === "repeat") raPos.i = 0;
      else { raPos.s = (raPos.s + 1) % RA.length; raPos.i = 0; }
      raSave();
      if (sleepCheck()){ stop(); $("ra-at").textContent = `Timer: stopped at the end of a section. ▶ goes on to: ${RA[raPos.s].name}`; return; }
      if (mode === "pause"){ stop(); $("ra-at").textContent = `End of section. ▶ goes on to: ${RA[raPos.s].name}`; return; }
    }
    const [el, kind, v] = RA[raPos.s].steps[raPos.i];
    if (el && !document.hidden){ el.classList.add("now"); const r = el.getBoundingClientRect(); if (r.top < 100 || r.bottom > innerHeight - 140) el.scrollIntoView({ behavior: "smooth", block: "center" }); }
    raSave(); raUI();
    // Move on only once a step has been heard, so a pause picks up with the same line.
    const t0 = Date.now();
    const go = () => { if (id !== runId) return; stepAvg = stepAvg * 0.95 + Math.min(Date.now() - t0, 60000) * 0.05; raPos.i++; raSave(); document.hidden ? next() : setTimeout(next, 250); };
    if (kind === "w") sayWord(v, go); else sayX(v, go);
  };
  raUI(); next();
}
// Sleep timer, as in the story app: counts from when play starts. At each end of a section it stops if this is the
// section end nearest the time: when the next section would finish further past the time than we are short of it now.
let sleepAt = 0, stepAvg = +store.get("jj-ra-step") || 8000;
function sleepStart(){ const m = +$("ra-sleep").value; if (m && (!sleepAt || sleepAt < Date.now())) sleepAt = Date.now() + m * 60000; sleepShow(); }
function sleepShow(){ $("ra-sleep-v").textContent = sleepAt ? ` ${Math.max(0, Math.ceil((sleepAt - Date.now()) / 60000))} min left` : ""; }
function sleepCheck(){
  if (!sleepAt) return false;
  store.set("jj-ra-step", Math.round(stepAvg));
  const left = sleepAt - Date.now(), next = RA[raPos.s].steps.length * stepAvg;
  if (left > next / 2) return false;
  sleepAt = 0; $("ra-sleep").value = "0"; sleepShow(); return true;
}
setInterval(() => { if (sleepAt) sleepShow(); }, 30000);
$("ra-sleep").onchange = () => { sleepAt = 0; if (raOn) sleepStart(); else sleepShow(); };
function raJump(s, i){ const was = raOn; stop(); raPos.s = s; raPos.i = i; raSave(); raUI(); if (was) raPlay(); }
$("ra-open").onclick = () => { if (!RA) raBuild(); $("ra").hidden = false; document.body.classList.add("ra-open"); store.set("jj-ra-open", "1"); raUI(); };
$("ra-close").onclick = () => { stop(); $("ra").hidden = true; document.body.classList.remove("ra-open"); store.set("jj-ra-open", ""); };
$("ra-play").onclick = () => raOn ? stop() : raPlay();
$("ra-back").onclick = () => raJump(raPos.s, 0);
$("ra-next").onclick = () => raJump((raPos.s + 1) % RA.length, 0);
$("ra-top").onclick = () => raJump(0, 0);
$("ra-sec").onchange = () => raJump(+$("ra-sec").value, 0);
$("ra-mode").value = store.get("jj-ra-mode") || "pause";
$("ra-mode").onchange = () => store.set("jj-ra-mode", $("ra-mode").value);
if (store.get("jj-ra-open")) $("ra-open").click();
// Lock-screen and headphone controls.
if ("mediaSession" in navigator){
  const ms = navigator.mediaSession, h = (a, f) => { try { ms.setActionHandler(a, f); } catch {} };
  h("play", () => raPlay()); h("pause", () => stop());
  h("nexttrack", () => raJump((raPos.s + 1) % RA.length, 0)); h("previoustrack", () => raJump(raPos.s, 0));
}

// ---------- settings ----------
function bindToggle(id, key, cls){
  const b = $(id), on = store.get(key) !== "0";
  const apply = v => { b.setAttribute("aria-pressed", v); document.body.classList.toggle(cls, !v); };
  apply(on); b.onclick = () => { const v = b.getAttribute("aria-pressed") !== "true"; store.set(key, v ? "1" : "0"); apply(v); };
}
bindToggle("t-furi", "jj-furi", "no-furi");
bindToggle("t-ro", "jj-ro", "no-ro");
$("p-ja").value = store.get("jj-ja") || "n"; $("p-ja").onchange = () => store.set("jj-ja", $("p-ja").value);
{ const v = store.get("jj-rate"); if (v){ $("p-rate").value = v; } $("p-rate-v").textContent = (+$("p-rate").value).toFixed(2);
  $("p-rate").oninput = () => { $("p-rate-v").textContent = (+$("p-rate").value).toFixed(2); store.set("jj-rate", $("p-rate").value); player.playbackRate = enRate(); }; }

// ---------- feedback ----------
// Reports go to the form in data/feedback.js. Nothing personal is collected: only the kind of report, where in
// the app, the message and the app version. Reports made offline wait on the device and are sent later.
const APP_VERSION = "1.0.0";
const FB_QUEUE = "jj-fb-queue";
const fbReady = () => !!(FEEDBACK.formResponse && (FEEDBACK.all || FEEDBACK.fields.message));
async function fbPost(r){
  const body = new URLSearchParams();
  if (FEEDBACK.all) body.append(FEEDBACK.all, `[${r.type}] ${r.where ? r.where + ": " : ""}${r.message.replace(/\s+/g, " ")} (Judo Japanese ${r.version})`);
  else for (const k of ["type", "where", "message", "version"]) if (FEEDBACK.fields[k]) body.append(FEEDBACK.fields[k], r[k] || "");
  // A form accepts posts from anywhere but doesn't let the page read its answer ("no-cors"); a network
  // error is the only failure we can see.
  await fetch(FEEDBACK.formResponse, { method: "POST", mode: "no-cors", body });
}
const fbQueue = () => { try { return JSON.parse(store.get(FB_QUEUE) || "[]"); } catch { return []; } };
async function fbFlush(){
  if (!fbReady() || !navigator.onLine) return;
  const q = fbQueue(); if (!q.length) return;
  const left = [];
  for (const r of q){ try { await fbPost(r); } catch { left.push(r); } }
  store.set(FB_QUEUE, JSON.stringify(left));
}
addEventListener("online", fbFlush); fbFlush();
function fbOpen(where){
  $("fb-where").value = where || "";
  $("fb-msg").value = ""; $("fb-status").textContent = "";
  $("fb-send").disabled = false;
  $("fb").showModal(); (where ? $("fb-msg") : $("fb-where")).focus();
}
$("fb-open").onclick = () => fbOpen("");
document.addEventListener("click", e => { const b = e.target.closest("[data-fb]"); if (b) fbOpen(b.dataset.fb); });
$("fb-cancel").onclick = () => $("fb").close();
$("fb-form").addEventListener("submit", async e => {
  e.preventDefault();
  const r = { type: $("fb-type").value, where: $("fb-where").value.trim(), message: $("fb-msg").value.trim(), version: APP_VERSION };
  if (!r.message){ $("fb-status").textContent = "Please write a message."; return; }
  if (!fbReady()){ $("fb-status").textContent = "Sorry, feedback isn't connected yet."; return; }
  $("fb-send").disabled = true;
  try {
    if (!navigator.onLine) throw new Error("offline");
    await fbPost(r);
    $("fb-status").textContent = "Sent. Thank you!";
  } catch {
    store.set(FB_QUEUE, JSON.stringify([...fbQueue(), r]));
    $("fb-status").textContent = "You're offline, so it will be sent next time you're online. Thank you!";
  }
  setTimeout(() => $("fb").close(), 1600);
});

// ---------- offline ----------
// The app itself is saved by the service worker (sw.js) when first opened. "Save audio offline" fetches every
// recorded clip into the same cache the service worker plays them from; clips already played are saved anyway.
const AUDIO_CACHE = "audio-jj";
if ("caches" in window && "serviceWorker" in navigator){
  const b = $("p-save"), st = $("p-save-st");
  const files = [...new Set([...Object.values(AUDIO.w).flat(), ...Object.values(AUDIO.x)])].map(h => `audio/${h}.mp3`);
  const doneKey = `${AUDIO_CACHE}:${files.length}`;
  b.hidden = store.get("jj-audio-saved") === doneKey;
  if (b.hidden) st.textContent = "";
  b.onclick = async () => {
    b.disabled = true;
    const c = await caches.open(AUDIO_CACHE);
    const have = new Set((await c.keys()).map(r => new URL(r.url).pathname.split("/").pop()));
    const todo = files.filter(f => !have.has(f.split("/").pop()));
    let n = files.length - todo.length, failed = 0;
    const show = () => { st.textContent = `Saving audio: ${n} of ${files.length}${failed ? ` (${failed} failed, try again online)` : ""}`; };
    show();
    const worker = async () => { while (todo.length){ const f = todo.shift();
      try { const r = await fetch(f); if (r.ok){ await c.put(new URL(f, location.href).href, r); n++; } else failed++; } catch { failed++; }
      if (n % 25 === 0) show(); } };
    await Promise.all(Array.from({ length: 6 }, worker));
    if (failed){ show(); b.disabled = false; return; }
    store.set("jj-audio-saved", doneKey);
    st.textContent = "All audio saved: the app now works offline."; b.hidden = true;
  };
  // Added to the home screen: save all the audio automatically the first time it opens online.
  const installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (installed && navigator.onLine && store.get("jj-audio-saved") !== doneKey) setTimeout(() => b.click(), 3000);
}
