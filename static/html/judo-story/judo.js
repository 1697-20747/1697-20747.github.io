// Graded judo reader: every word (particles included) is a focusable token.
// Tab / Shift+Tab or ← → move through words; the panel explains the current one.
// Read-aloud uses the browser's Japanese speech voice.

const $ = id => document.getElementById(id);
const RUBY_RE = /\{([^|}]+)\|([^}]+)\}/g;
const R = s => s.replace(RUBY_RE, '<ruby>$1<rt>$2</rt></ruby>');
const plainOf = s => s.replace(RUBY_RE, '$1');
const kanaOf = s => s.replace(RUBY_RE, '$2');
const KANJI_RE = /[一-鿿]/g;
const PUNCT = new Set(["、","。","「","」","?","!","？","！"]);
const store = {
  get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
};

// Later data files (waza_text.js) may push grammar points, so rebuild the index here.
GRAMMAR_BY_KEY = Object.fromEntries(GRAMMAR_N.map((g, i) => [g.k, {...g, n:i+1}]));

// ---------- dictionary ----------
function lex(lemma){
  if (LEXJ[lemma]) return LEXJ[lemma];
  const n = N5_VOCAB.get(n5Key(lemma));
  return n ? [n[0], n[1], n[2], "", []] : null;
}
const N5_FUNCTION = new Set(["は","が","が:but","に","に:adv","な","へ","で","を","と","の","も","か","から","から:because","まで","より","ね","よ","だけ","でも:even","です","だ","でしょう","ある","いる","こと","できる","とき","前","後","ほしい","ほう","一番","好き","あまり","もう","まだ","いくら","何","だれ","どこ","どう","これ","それ","あれ","この","その","時:o'clock","分:min","人:counter","階","匹","円","秒","回","年","一日","十五","四十","一年生","六十八","三十二","上げる","たたく","倒れる"]);
function levelOf(lemma){
  const e = lex(lemma);
  if (n5Key(lemma) || N5_FUNCTION.has(lemma)) return "N5";
  if (e && e[2] === "name") return "name";
  if (e && e[2] === "technique") return "judo";
  if (e && /^(柔道|道場|畳|帯|道着|受身)$/.test(lemma)) return "judo";
  return "N4+";
}

// ---------- parse ----------
const TOKS = [];
const SENTS = [];
const CHAPTERS = [];   // {title, en, lv, firstTok, lastTok}
let curChap = null;
function parseSentence(src, en, tech){
  const s = {parts:[], en, tech, toks:[], chap: CHAPTERS.length - 1};
  const si = SENTS.push(s) - 1;
  src.trim().split(/\s+/).forEach(raw => {
    if (PUNCT.has(raw)){ s.parts.push({p:raw}); return; }
    const [surf, lemma, form, g] = raw.split("/");
    const plain = plainOf(surf);
    const t = {surf, plain, lemma: lemma || plain, form: form || null, g: g ? g.split("+") : [], sent: si};
    t.i = TOKS.push(t) - 1;
    s.parts.push({t:t.i});
    s.toks.push(t.i);
  });
  return si;
}
function tokHTML(ti){
  const t = TOKS[ti];
  const e = lex(t.lemma);
  const isP = e && /^particle/.test(e[2]);
  return `<span class="tok${isP ? " pp" : ""}" tabindex="0" data-t="${ti}">${R(t.surf)}</span>`;
}
function sentHTML(si){ return SENTS[si].parts.map(p => p.p ? p.p : tokHTML(p.t)).join(""); }
function sentBlock(si){ return `<span class="sent" data-s="${si}">${sentHTML(si)}</span><span class="en-line">${SENTS[si].en}</span>`; }

function dlgHTML(lines, tech, title){
  const asker = lines[0][0];
  return `${title ? `<div class="dlg-t">${R(title)}</div>` : ""}<div class="dlg${title ? " review" : ""}">${lines.map(([who, src, en]) => {
    const si = parseSentence(src, en, tech);
    SENTS[si].who = who;
    SENTS[si].asks = who === asker;
    const k = who === asker;
    return `<div class="line ${k ? "q" : "a"}"><span class="who">${R(who)}</span><div class="said">${sentBlock(si)}</div></div>`;
  }).join("")}</div>`;
}
// English summary shown above Chapter 1.
let html = `<section class="story-sum" aria-label="Story summary"><h2>The story</h2>
<p>Kōsei is a first-year high-school student in Tokyo who has just started judo at Yamada-sensei's dōjō. In Part 1 (chapters 1–13) we follow his days at home, at school and on the mat. He gets his first judo uniform, finds out that his mother was a black belt before he and his sister were born and that he was named after the champion Inoue Kōsei, and learns how jujutsu became judo through Kanō Jigorō. He meets the main throws and grappling techniques, and fights his first tournament. He wins one match with seoi-nage, loses the next to uchi-mata, and promises to be stronger next year.</p>
<p>In Part 2 (chapters 14–33) Yamada-sensei teaches Kōsei all 100 techniques of the Kodokan list, one at a time. These are the 68 throws and then the pins, strangles and joint locks. Kōsei asks questions as he goes, and Sensei answers them. Kōsei loves throwing but starts skipping groundwork practice, and Sensei tells him off. In chapters 25–26 Sensei explains why groundwork matters by telling him the real history: how Kanō Jigorō built judo from the jujutsu schools he studied, the Kodokan's early losses on the ground to Tanabe Mataemon of Fusen-ryū, and the groundwork-heavy Kōsen judo of the pre-war colleges. At the end Kōsei has learned every technique on the list, but Sensei reminds him that knowing a technique is not the same as being able to do it. Kōsei sets his sights on a black belt.</p>
<p class="sum-note"><b>This story is fiction.</b> Kōsei, Yamada-sensei, Yuki, Kōsei's family and the dōjō are invented. Kōsei's mother, a black belt in her youth, named him after the real Olympic champion Inoue Kōsei; the boy in the story is not based on him. The history in chapters 7–8 and 25–26 (Kanō Jigorō, his teachers and students, Tanabe Mataemon, Kōsen judo) is about real people. It is retold in simple Japanese from widely published accounts, and where accounts differ Sensei says “they say” (〜そうです). The text is original, written with the help of Claude AI.</p></section>`;
JUDO_DOC.forEach(block => {
  if (block.h){
    CHAPTERS.push({title: block.h, en: block.en, lv: block.lv, part: block.part || (CHAPTERS.length ? CHAPTERS[CHAPTERS.length - 1].part : "Part 1 · Kōsei's story")});
    html += `<h2 class="chap" id="chap-${CHAPTERS.length - 1}"><small>${block.en} · ${block.lv}</small><span>${R(block.h)}</span></h2><div class="newg" data-chap="${CHAPTERS.length - 1}"></div>`;
    return;
  }
  if (block.tech){
    const name = plainOf(block.tech);
    const tech = {name: block.tech, ro: block.ro, cat: block.cat, how: block.how, n: block.n};
    const e = lex(name);
    const nameSi = parseSentence(`${block.tech}/${name}`, `${block.ro}: ${e ? e[1] : ""}`, tech);
    let inner;
    if (block.body){
      // body: [{d:[[who, src, en], …]} | {s:"section label", en:"English label", p:[[src, en], …]}]
      inner = block.body.map(b => b.d ? dlgHTML(b.d, tech)
        : `${b.s ? `<div class="tech-sec">${R(b.s)}${b.en ? ` <small>${b.en}</small>` : ""}</div>` : ""}<div class="para">${
            b.p.map(([src, en]) => sentBlock(parseSentence(src, en, tech))).join("")}</div>`).join("");
    } else {
      const qa = [];
      if (block.q) qa.push(["{康生|こうせい}", ...block.q]);
      if (block.a) qa.push(["{山田先生|やまだせんせい}", ...block.a]);
      inner = `${qa.length ? dlgHTML(qa, tech) : ""}${block.q && !block.a ? `<div class="answer-l">${R("{山田先生|やまだせんせい}")}</div>` : ""}<div class="para">${
        block.p.map(([src, en]) => sentBlock(parseSentence(src, en, tech))).join("")}</div>`;
    }
    html += `<article class="tech${block.body ? " full" : ""}"><div class="tech-head">${block.n ? `<span class="tech-no">${block.n}<small>/100</small></span>` : ""}<span class="tech-name">${sentHTML(nameSi)}</span><span class="tech-ro">${block.ro}</span><span class="tech-cat">${R(block.cat)}</span></div>${inner}</article>`;
    return;
  }
  if (block.dlg){ html += dlgHTML(block.dlg, null, block.title); return; }
  if (block.p) html += `<div class="para">${block.p.map(([src, en]) => sentBlock(parseSentence(src, en, null))).join("")}</div>`;
});
$("reader").innerHTML = html;
const tokEls = [...document.querySelectorAll(".reader .tok")];

// ---------- chapter navigation ----------
(function chapterNav(){
  const sel = $("p-chap");
  if (!sel) return;
  let out = "", part = null;
  CHAPTERS.forEach((c, i) => {
    if (c.part !== part){ if (part !== null) out += "</optgroup>"; part = c.part; out += `<optgroup label="${part}">`; }
    out += `<option value="${i}">${c.en}</option>`;
  });
  sel.innerHTML = out + "</optgroup>";
  const heads = CHAPTERS.map((c, i) => document.getElementById(`chap-${i}`));
  let jumping = false;
  const current = () => heads.findLastIndex(h => h.getBoundingClientRect().top < innerHeight * 0.4);
  const sync = () => { if (jumping) return; const i = current(); if (i >= 0 && String(i) !== sel.value) sel.value = i; };
  const go = i => {
    sel.value = i;
    jumping = true;
    heads[i].scrollIntoView({block:"start", behavior:"smooth"});
    setTimeout(() => { jumping = false; }, 900);
  };
  sel.onchange = () => go(+sel.value);
  document.addEventListener("scroll", sync, {capture:true, passive:true});
  $("p-prev").onclick = () => go(Math.max(0, +sel.value - 1));
  $("p-next").onclick = () => go(Math.min(CHAPTERS.length - 1, +sel.value + 1));
  sync();
})();

// grammar keys used by each token (its own tags + its word's grammar)
function grammarOf(t){
  const e = lex(t.lemma);
  return [...new Set([...t.g, ...(e ? e[4] : [])])].filter(k => GRAMMAR_BY_KEY[k]);
}
const G_FIRST = {};   // key -> first token index
const G_COUNT = {};
TOKS.forEach(t => grammarOf(t).forEach(k => { if (!(k in G_FIRST)) G_FIRST[k] = t.i; G_COUNT[k] = (G_COUNT[k] || 0) + 1; }));

// "New in this chapter" chips
document.querySelectorAll(".newg").forEach(div => {
  const c = +div.dataset.chap;
  const keys = Object.keys(G_FIRST).filter(k => SENTS[TOKS[G_FIRST[k]].sent].chap === c)
    .sort((a, b) => G_FIRST[a] - G_FIRST[b]);
  div.innerHTML = keys.length ? `<span class="newg-l">New grammar</span>` + keys.map(k => {
    const g = GRAMMAR_BY_KEY[k];
    return `<button class="chip lv-${g.lv}" data-g="${k}">${R(g.t)}</button>`;
  }).join("") : "";
});
// ---------- first-time notes (data/firstnotes.js) ----------
// The first time a grammar point, verb form, small word, judo term or technique appears, a detailed note follows that
// sentence; the last sentence of each chapter is followed by short reminders of everything new in the chapter.
const FN_BY_SENT = {}, FN_BY_CHAP = {}, FN_CHAP_END = {};
let FN_FIRST = -1;   // the first sentence with notes: its box also explains what 初出例 means
if (typeof firstKeysOf === "function"){
  const seen = new Set();
  SENTS.forEach((s, si) => {
    FN_CHAP_END[s.chap] = si;
    const keys = firstKeysOf(s.toks.map(j => TOKS[j])).filter(k => !seen.has(k));
    keys.forEach(k => seen.add(k));
    if (keys.length){ FN_BY_SENT[si] = keys; (FN_BY_CHAP[s.chap] ||= []).push(...keys); }
  });
  FN_FIRST = Math.min(...Object.keys(FN_BY_SENT).map(Number));
  for (const [si, keys] of Object.entries(FN_BY_SENT)){
    // Technique headings have no .sent wrapper: find them by their first word.
    const sent = document.querySelector(`.sent[data-s="${si}"]`) || document.querySelector(`.tok[data-t="${SENTS[si].toks[0]}"]`);
    if (!sent) continue;
    const head = sent.closest(".tech-head");
    const after = head || (sent.nextElementSibling?.classList.contains("en-line") ? sent.nextElementSibling : sent);
    const what = +si === FN_FIRST ? `<p class="fn-what" data-fn="${si}:w">${R(FIRST_WHAT)}</p>` : "";
    after.insertAdjacentHTML("afterend", `<div class="fnotes" data-fs="${si}"><span class="fn-l" data-fn="${si}:i">${R(FIRST_INTRO)}</span>${what}${
      keys.map((k, n) => `<p data-fn="${si}:${n}">${R(firstNote(k)[0])}</p>`).join("")}</div>`);
  }
  for (const [c, keys] of Object.entries(FN_BY_CHAP)){
    const box = `<div class="fnotes review" data-fc="${c}"><span class="fn-l" data-fn="c${c}:i">Chapter review</span><ul>${
      keys.map((k, n) => `<li data-fn="c${c}:${n}">${R(firstNote(k)[1])}</li>`).join("")}</ul></div>`;
    const nextHead = document.getElementById(`chap-${+c + 1}`);
    if (nextHead) nextHead.insertAdjacentHTML("beforebegin", box); else $("reader").insertAdjacentHTML("beforeend", box);
  }
}
const notesMode = () => $("p-notes").value;   // "speak" | "show" | "off"
// Read the first-time notes after sentence si (and the chapter review after a chapter's last sentence), then done.
function notesRun(si, id, done){
  const m = notesMode(), c = SENTS[si].chap;
  const steps = [];
  if (m !== "off" && FN_BY_SENT[si]){
    steps.push([`${si}:i`, FIRST_INTRO]);
    if (si === FN_FIRST) steps.push([`${si}:w`, FIRST_WHAT]);
    FN_BY_SENT[si].forEach((k, n) => steps.push([`${si}:${n}`, firstNote(k)[0]]));
  }
  if (m !== "off" && FN_CHAP_END[c] === si && FN_BY_CHAP[c]){
    steps.push([`c${c}:i`, FIRST_REVIEW]);
    FN_BY_CHAP[c].forEach((k, n) => steps.push([`c${c}:${n}`, firstNote(k)[1]]));
  }
  if (!steps.length){ done(); return; }
  pos = si + 1; posExplain = false;
  let k = 0;
  const step = () => {
    if (id !== runId) return;
    document.querySelectorAll(".fnotes .now").forEach(e => e.classList.remove("now"));
    if (k >= steps.length){ done(); return; }
    const [fid, text] = steps[k++];
    const el = document.querySelector(`[data-fn="${fid}"]`);
    if (el){ el.classList.add("now"); ensureVisible(el); }
    const said = firstSpoken(text);
    if (m === "speak") sayX(said, () => setTimeout(step, 300));
    else setTimeout(step, Math.min(20000, 1200 + said.length * 45));
  };
  step();
}
document.addEventListener("click", ev => {
  const chip = ev.target.closest("[data-g]");
  if (chip){ showGrammar(chip.dataset.g); }
});

// ---------- speech ----------
const hasTTS = "speechSynthesis" in window;
// Recorded audio (data/audio_index.js, made by tools/build_audio.mjs): every sentence and word at natural pace
// and at Azure's own slow pace (REC.slow, e.g. 0.5). The speed slider picks the nearer recording and only nudges
// its playback rate, so slow speech still sounds natural. Anything without a clip falls back to the device voice.
const REC = typeof AUDIO !== "undefined" && AUDIO ? AUDIO : null;
const REC_VOICE = "__recorded";
const player = new Audio();
player.preload = "auto";
function useRec(){ return REC && $("p-voice").value === REC_VOICE; }
function clipFor(kind, key){
  const e = REC && REC[kind][key];
  if (!e) return null;
  const rate = +$("p-rate").value;
  // Use the slow clip below the geometric midpoint of the two paces (0.71 for a 0.5 slow clip).
  let i = rate < Math.sqrt(REC.slow) ? 1 : 0;
  if (!e[i]) i = 1 - i;
  return {src: `audio/${e[i]}.${REC.ext}`, rate: rate / (i ? REC.slow : 1), times: kind === "s" ? e[2 + i] || null : null};
}
// Word-by-word highlight while a sentence is read. follow(i) is called with the index (within the sentence)
// of the word being spoken. Recorded clips carry each word's start time; without them, time is shared out
// by the length of each word's reading.
let followRaf = 0;
function stopFollow(){ cancelAnimationFrame(followRaf); followRaf = 0; }
function followClip(times, nWords, weights, follow){
  stopFollow();
  if (!follow) return;
  let last = -1;
  const tick = () => {
    const t = player.currentTime * 1000 + 60;   // a little ahead, so the highlight lands as the word starts
    let i = 0;
    if (times && times.length === nWords) { while (i + 1 < nWords && times[i + 1] <= t) i++; }
    else if (player.duration) {
      const total = weights.reduce((a, b) => a + b, 0), frac = t / (player.duration * 1000);
      let acc = 0; while (i + 1 < nWords && (acc += weights[i]) / total <= frac) i++;
    }
    if (i !== last){ last = i; follow(i); }
    followRaf = requestAnimationFrame(tick);
  };
  followRaf = requestAnimationFrame(tick);
}
function playClip(clip, text, done, track, english){
  const fallback = () => english ? sayEnglish(text, done) : sayDevice(text, done, track);
  let finished = false;
  const fin = () => { if (finished) return; finished = true; stopFollow(); player.onended = player.onerror = null; if (done) done(); };
  player.onended = fin;
  player.onerror = () => { player.onerror = null; player.onended = null; finished = true; stopFollow(); fallback(); };
  player.src = clip.src;
  player.preservesPitch = true;
  player.playbackRate = Math.min(4, Math.max(0.25, clip.rate));
  const pr = player.play();
  if (pr) pr.catch(() => { if (!finished){ finished = true; stopFollow(); player.onended = player.onerror = null; fallback(); } });
  if (track) followClip(clip.times, track.n, track.weights, track.follow);
}
function hush(){ stopFollow(); if (hasTTS) speechSynthesis.cancel(); player.onended = player.onerror = null; player.pause(); }
let voices = [];
let runId = 0;
function loadVoices(){
  if (!hasTTS) return;
  voices = speechSynthesis.getVoices().filter(v => /^ja/i.test(v.lang));
  const sel = $("p-voice");
  const saved = store.get("voice");
  sel.innerHTML = (REC ? `<option value="${REC_VOICE}">Recorded (natural voices, works offline)</option>` : "") +
    voices.map(v => `<option value="${v.name}"${v.name === saved ? " selected" : ""}>${v.name} (device)</option>`).join("");
  const w = $("p-warn");
  if (REC) w.hidden = true;
  else if (!voices.length){
    w.hidden = false;
    w.textContent = "No Japanese voice found. On a Mac: System Settings › Accessibility › Spoken Content › System Voice › Manage Voices, add a Japanese voice (e.g. Kyoko), then reload.";
  } else w.hidden = true;
}
if (hasTTS){ loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
else if (REC) loadVoices();
else { $("p-warn").hidden = false; $("p-warn").textContent = "This browser has no speech support."; }

function speechText(ti, kana){
  const t = TOKS[ti];
  if (!kana && $("p-mode").value === "kanji") return t.plain;
  if (t.lemma === "は") return "わ";
  if (t.lemma === "へ") return "え";
  return kanaOf(t.surf);
}
function sentenceText(si, kana){
  return SENTS[si].parts.map(p => p.p ? (p.p === "「" || p.p === "」" ? "" : p.p) : speechText(p.t, kana)).join("");
}
// Speak one sentence / one word: the recording if there is one, otherwise the device voice.
// follow: when set (reading the story), the highlight moves to each word as it is spoken.
function sayS(si, done, follow){
  const toks = SENTS[si].toks;
  const track = follow ? {n: toks.length, weights: toks.map(ti => Math.max(1, speechText(ti, true).length)),
    follow: i => follow(toks[i]), offsets: null} : null;
  const c = useRec() && clipFor("s", sentenceText(si, true));
  if (c) playClip(c, sentenceText(si), done, track); else sayDevice(sentenceText(si), done, track && {...track, si});
}
function sayW(ti, done){
  const c = useRec() && clipFor("w", TOKS[ti].plain + "|" + speechText(ti, true));
  if (c) playClip(c, speechText(ti), done); else sayDevice(speechText(ti), done);
}
function sayDevice(text, done, track){
  if (!hasTTS || !text) { if (done) setTimeout(done, 300); return; }
  const u = new SpeechSynthesisUtterance(text);
  // Device voices report word boundaries as character positions (on browsers that support it).
  if (track && track.si !== undefined){
    const starts = []; let pos = 0;
    SENTS[track.si].parts.forEach(p => { if (p.p){ if (p.p !== "「" && p.p !== "」") pos += p.p.length; } else { starts.push(pos); pos += speechText(p.t).length; } });
    track.follow(0);
    u.onboundary = e => { let i = 0; while (i + 1 < starts.length && starts[i + 1] <= e.charIndex) i++; track.follow(i); };
  }
  u.lang = "ja-JP";
  const v = voices.find(v => v.name === $("p-voice").value) || voices.find(v => /kyoko|otoya|o-ren/i.test(v.name)) || voices[0];
  if (v) u.voice = v;
  u.rate = +$("p-rate").value;
  if (done){ u.onend = done; u.onerror = done; }
  speechSynthesis.speak(u);
}
// Player state. Pause cancels speech and remembers the sentence (story) or word (word by word)
// being read; Continue restarts from there. speechSynthesis.pause() is unreliable on iPhone, so it isn't used.
let playing = false;
let mode = null;      // "story" | "words" while playing or paused
let pos = 0;          // sentence index (story) or token index (words) currently being read
let paused = false;
function clearSpeaking(){
  document.querySelectorAll(".sent.speaking").forEach(e => e.classList.remove("speaking"));
  document.querySelectorAll(".en-line.en-now").forEach(e => e.classList.remove("en-now"));
  document.getElementById("sumcard")?.remove();
  document.querySelectorAll(".fnotes .now").forEach(e => e.classList.remove("now"));
}
// Play mode: "story" (Japanese only), "meaning" (pause on the English meaning), "explain" (written and spoken
// explanation in one English voice: the meaning, every word with its meaning, then the grammar).
const playMode = () => $("p-play").value;
function sumLabel(s){ return s.who ? R(s.who) + (s.asks ? " asks" : " says") : "In English"; }
function showSum(si, full){
  const s = SENTS[si];
  const line = document.querySelector(`.sent[data-s="${si}"]`)?.nextElementSibling;
  if (line && line.classList.contains("en-line")){ line.classList.add("en-now"); ensureVisible(line); }
  document.getElementById("sumcard")?.remove();
  let body = `<div class="x-en" data-x="en">${s.en}</div>`, x = null;
  if (full){
    x = explainSentence(s.toks.map(j => TOKS[j]), s.en, s.who);
    body += `<ol class="x-words">${x.words.map(w => `<li data-x="w${w.i}">${w.text}</li>`).join("")}</ol>` +
      (x.grammar.length ? `<div class="x-gram">${x.grammar.map((g, n) => `<p data-x="g${n}"${n ? "" : ' class="x-gh"'}>${g.text}</p>`).join("")}</div>` : "");
  }
  const pane = $("pane-word");
  pane.insertAdjacentHTML("afterbegin", `<div class="sumcard${full ? " full" : ""}" id="sumcard"><span class="label">${sumLabel(s)}</span>${body}</div>`);
  pane.parentElement.scrollTop = 0;
  return x;
}
// Mark the explanation line being spoken and keep it in view inside the word panel.
function markLine(id){
  const card = document.getElementById("sumcard"); if (!card) return;
  card.querySelectorAll(".now").forEach(e => e.classList.remove("now"));
  const el = card.querySelector(`[data-x="${id}"]`); if (!el) return;
  el.classList.add("now");
  const box = card.closest(".panel") || card.parentElement.parentElement;
  const r = el.getBoundingClientRect(), b = box.getBoundingClientRect();
  if (r.top < b.top + 8 || r.bottom > b.bottom - 8) box.scrollTop += r.top - b.top - 40;
}
// Speak one explanation line: its recording, else the device's English voice, else just wait while it is read.
// Explanations always use the recorded English voice (Ada, female) when there is a clip, whatever Japanese voice is chosen.
function sayX(text, done){
  const h = REC && typeof EXPLAIN_AUDIO !== "undefined" && EXPLAIN_AUDIO[explainKey(text)];
  if (h){ playClip({src:`audio/${h}.${REC.ext}`, rate:+$("p-rate-en").value, times:null}, text, done, null, true); return; }
  sayEnglish(text, done);
}
// Fallback with the device's voices: a female English voice for the English, and a female Japanese voice for
// the Japanese words in it, so the Japanese is always said out loud.
const FEMALE_EN = /serena|kate|stephanie|martha|fiona|moira|tessa|karen|samantha|victoria|allison|ava|susan|zoe|libby|sonia|hazel|female|catherine|nicky|joelle|flo|sandy|shelley|grandma/i;
const MALE = /daniel|arthur|oliver|fred|alex\b|tom\b|aaron|rishi|gordon|lee\b|george|ryan|male\b|otoya|hattori|eddy|reed|rocko|grandpa|ralph|albert|bruce|junior/i;
function pickVoice(lang, prefer){
  if (!hasTTS) return null;
  const all = speechSynthesis.getVoices().filter(v => lang.test(v.lang));
  return all.find(v => prefer.test(v.name) && !MALE.test(v.name)) || all.find(v => !MALE.test(v.name)) || all[0] || null;
}
function sayEnglish(text, done){
  const en = pickVoice(/^en-GB/i, FEMALE_EN) || pickVoice(/^en/i, FEMALE_EN);
  if (!en){ setTimeout(done, 1200 + text.length * 60); return; }
  const ja = pickVoice(/^ja/i, /kyoko|o-ren|female|nanami/i);
  // Japanese runs (with pattern letters such as the A and B of "A は B です") go to the Japanese voice, slower,
  // with a short pause either side; particles standing alone are said as particles (は = わ, へ = え).
  const SAY = { "は":"わ", "には":"にわ", "では":"でわ", "へ":"え", "を":"お", "はいけません":"わいけません" };
  text = text.replace(/\b(read|not) (wa|ha|e|he|o)\b/g, (_, w, r) => `${w} ${({wa:"わ", ha:"ハ", e:"え", he:"ヘ", o:"お"})[r]}`);
  const runs = text.split(/((?:[A-C] )?[\u3040-\u30ff\u3400-\u9fff々〜ー・、。「」]+(?:\s+(?:[A-C]\s+)?[\u3040-\u30ff\u3400-\u9fff々〜ー・、。「」]+)*)/).filter(x => x.trim());
  const rate = +$("p-rate-en").value;
  let k = 0, id = runId;
  const step = () => {
    if (id !== runId) return;
    if (k >= runs.length){ done(); return; }
    let run = runs[k++].trim();
    const isJa = /[\u3040-\u30ff\u3400-\u9fff]/.test(run);
    if (isJa) run = SAY[run] || run.replace(/(^|\s)(は|へ|には|では)(?=\s|$)/g, (_, b, p) => b + SAY[p]);
    const u = new SpeechSynthesisUtterance(run);
    const v = isJa && ja ? ja : en;
    u.voice = v; u.lang = v.lang; u.rate = isJa ? Math.min(rate, 0.8) : rate;
    u.onend = u.onerror = () => setTimeout(step, isJa || /[\u3040-\u9fff]/.test(runs[k] || "") ? 60 : 0);
    speechSynthesis.speak(u);
  };
  step();
}
// Explain sentence si, line by line, then call done. Words are highlighted in the story as they are explained.
function explainRun(si, id, done){
  const x = showSum(si, true);
  const steps = [["en", x.intro, null], ["en", x.en, null], ...x.words.map(w => ["w" + w.i, w.text, SENTS[si].toks[w.i]]), ...x.grammar.map((g, n) => ["g" + n, g.text, null])];
  let k = 0;
  const step = () => {
    if (id !== runId) return;
    if (k >= steps.length){ done(); return; }
    const [lid, text, ti] = steps[k++];
    markLine(lid);
    if (ti != null) select(ti, {quiet:true, scroll:true, noPanel:true});
    sayX(text, () => setTimeout(step, 300));
  };
  step();
}
function halt(){ runId++; hush(); }
function setState(){
  $("p-story").disabled = playing;
  $("p-words").disabled = playing;
  $("p-pause").disabled = !playing;
  $("p-cont").disabled = !paused;
  $("p-stop").disabled = !(playing || paused);
  $("p-pause").hidden = paused;
  $("p-cont").hidden = !paused;
  $("fab").hidden = !(playing || paused);
  $("f-pause").hidden = paused;
  $("f-cont").hidden = !paused;
}
function setPlaying(on){ playing = on; if (on){ paused = false; sleepStart(); } setState(); }

// Sleep timer: counts down from when it is chosen (or from when play starts), then pauses at the end of the sentence.
// If one long explanation runs on past the time, it pauses anyway 90 seconds later.
let sleepAt = 0, sleepDue = false;
function sleepStart(){ const m = +$("p-sleep").value; if (m && !sleepAt){ sleepAt = Date.now() + m * 60000; sleepDue = false; } sleepShow(); }
function sleepShow(){
  const v = $("p-sleep-v");
  v.textContent = sleepAt ? `${Math.max(1, Math.ceil((sleepAt - Date.now()) / 60000))} min left` : "";
}
function sleepNow(){
  sleepAt = 0; sleepDue = false;
  $("p-sleep").value = "0";
  if (playing) pause();
  $("p-sleep-v").textContent = "stopped";
}
setInterval(() => {
  if (!sleepAt) return;
  const late = Date.now() - sleepAt;
  if (late >= 0) sleepDue = true;
  if (late >= 90000) sleepNow(); else sleepShow();
}, 5000);
function stop(){
  halt(); clearSpeaking();
  playing = false; paused = false; mode = null;
  setState();
}
function pause(){
  if (!playing) return;
  halt();
  playing = false; paused = true;
  setState();
  $("p-cont").focus({preventScroll:true});
}
function resume(){
  if (!paused) return;
  if (mode === "story") readStory(pos, posExplain); else readWords(pos);
}
let posExplain = false;   // paused during an explanation: Continue repeats that explanation
function toStart(){
  stop();
  select(0, {quiet:true});
  $("reader").scrollTo({top:0, behavior:"smooth"});
  window.scrollTo({top:0, behavior:"smooth"});
}

function readStory(from, explainFirst){
  stop();
  const id = ++runId;
  mode = "story";
  setPlaying(true);
  let si = Number.isInteger(from) ? from : (selected >= 0 ? TOKS[selected].sent : 0);
  const next = () => {
    if (id !== runId) return;
    clearSpeaking();
    if (si >= SENTS.length){ stop(); return; }
    if (sleepDue){ pos = si; posExplain = false; sleepNow(); return; }
    pos = si; posExplain = false;
    const el = document.querySelector(`.sent[data-s="${si}"]`);
    if (el) el.classList.add("speaking");
    select(SENTS[si].toks[0], {quiet:true, scroll:true});
    const cur = si;
    si++;
    const after = () => {
      if (id !== runId) return;
      const m = playMode();
      const then = () => notesRun(cur, id, () => setTimeout(next, 250));
      if (m === "story" || !SENTS[cur].en){ then(); return; }
      if (m === "explain"){ pos = cur; posExplain = true; explainRun(cur, id, () => setTimeout(then, 500)); return; }
      // Pause on the English meaning of the sentence before going on (Continue after a pause here goes to the next sentence).
      pos = si;
      showSum(cur);
      const en = SENTS[cur].en;
      const ms = Math.min(8000, Math.max(2200, 1000 + en.length * 55)) * Math.max(1, 0.85 / +$("p-rate").value);
      setTimeout(then, ms);
    };
    if (explainFirst && Number.isInteger(from) && cur === from){ explainFirst = false; el?.classList.add("speaking"); after(); return; }
    sayS(cur, after, ti => { if (id === runId) select(ti, {quiet:true, scroll:true}); });
  };
  next();
}
function readWords(from){
  stop();
  const id = ++runId;
  mode = "words";
  setPlaying(true);
  let ti = Number.isInteger(from) ? from : (selected >= 0 ? selected : 0);
  const next = () => {
    if (id !== runId) return;
    if (ti >= TOKS.length){ stop(); return; }
    if (sleepDue){ pos = ti; sleepNow(); return; }
    pos = ti;
    select(ti, {quiet:true, scroll:true});
    const cur = ti;
    ti++;
    sayW(cur, () => setTimeout(next, 350));
  };
  next();
}

// Scroll only when the word is near the edge of the visible part of the story, then put it a third of the way down.
// On phones the page itself scrolls and the word panel covers the bottom; on wide screens the story column scrolls.
function ensureVisible(el){
  const reader = $("reader");
  const r = el.getBoundingClientRect();
  const own = getComputedStyle(reader).overflowY !== "visible" && reader.scrollHeight > reader.clientHeight + 1;
  let top = 0, bottom = innerHeight;
  if (own){ const rr = reader.getBoundingClientRect(); top = Math.max(0, rr.top); bottom = Math.min(innerHeight, rr.bottom); }
  else {
    const panel = document.querySelector(".panel");
    if (panel && getComputedStyle(panel).position === "fixed") bottom = Math.min(bottom, panel.getBoundingClientRect().top);
  }
  const h = bottom - top;
  if (r.top >= top + h * 0.15 && r.bottom <= bottom - h * 0.15) return;
  const dy = r.top - (top + h * 0.33);
  // Long jumps (e.g. Continue after scrolling away) go straight there; short moves glide.
  if (Math.abs(dy) > h){ if (own) reader.scrollTop += dy; else window.scrollTo(scrollX, scrollY + dy); }
  else (own ? reader : window).scrollBy({top: dy, behavior: "smooth"});
}

// ---------- panel ----------
let selected = -1;
function select(ti, opts = {}){
  if (ti < 0 || ti >= TOKS.length) return;
  if (selected >= 0) tokEls[selected].classList.remove("sel");
  tokEls.forEach(el => el.classList.remove("same"));
  selected = ti;
  const el = tokEls[ti];
  el.classList.add("sel");
  const lemma = TOKS[ti].lemma;
  if (!/^particle/.test((lex(lemma) || [])[2] || "")) TOKS.forEach((t, j) => { if (j !== ti && t.lemma === lemma) tokEls[j].classList.add("same"); });
  if (opts.focus && document.activeElement !== el) el.focus({preventScroll:true});
  if (opts.scroll) ensureVisible(el);
  if (!opts.noPanel) showWord(ti);
  if (!opts.quiet && $("t-say").getAttribute("aria-pressed") === "true"){ hush(); sayW(ti); }
}

function lvBadge(lv){ return `<span class="lv lv-${lv.replace("+","p")}">${lv}</span>`; }
function grammarCard(k){
  const g = GRAMMAR_BY_KEY[k];
  if (!g) return "";
  const first = G_FIRST[k];
  return `<article class="g"><div class="g-top">${lvBadge(g.lv)}<h3>${R(g.t)}</h3><span class="gloss">${g.g}</span></div>
    <p>${g.e}</p>
    <div class="ex">${g.ex.map(e => `<div><span class="jp">${R(e[0])}</span><span class="en">${e[1]}</span></div>`).join("")}</div>
    ${first !== undefined ? `<p class="small">Used ${G_COUNT[k]}× · first in ${R(CHAPTERS[SENTS[TOKS[first].sent].chap].title)} <button class="linkbtn" data-jump="${first}">show ↗</button></p>` : `<p class="small">Not used in the story yet.</p>`}
  </article>`;
}
function showGrammar(k){
  $("ref-grammar").open = true;
  const el = document.getElementById("gcard-" + k);
  if (el){ el.scrollIntoView({block:"start"}); el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 1200); }
}

function kanjiInfo(k){
  const n = N5_KANJI.find(x => x[0] === k);
  if (n) return {on:n[1], kun:n[2], m:n[3], lv:"N5"};
  const x = typeof KANJI_EXTRA !== "undefined" && KANJI_EXTRA.get(k);
  return x ? {on:x[1], kun:x[2], m:x[3], lv:x[4]} : {on:"", kun:"", m:"", lv:"?"};
}
const K_WORDS = new Map();   // kanji -> [{lemma, first token}] in story order
TOKS.forEach(t => (t.plain.match(KANJI_RE) || []).forEach(k => {
  if (!K_WORDS.has(k)) K_WORDS.set(k, new Map());
  const m = K_WORDS.get(k), key = t.plain;
  if (!m.has(key)) m.set(key, {i: t.i, n: 0});
  m.get(key).n++;
}));
function kanjiCard(k, full){
  const x = kanjiInfo(k);
  const words = [...(K_WORDS.get(k) || new Map()).entries()];
  const total = words.reduce((a, [, v]) => a + v.n, 0);
  const lv = x.lv === "judo" ? "rare" : x.lv;
  return `<div class="kc${full ? " full" : ""}">
    <span class="kg">${k}</span>
    <div><div class="kc-top"><b>${x.m || "—"}</b> <span class="lv lv-${lv === "rare" ? "judo" : lv}">${lv === "rare" ? "rare" : lv}</span></div>
      <div class="small">${x.on && x.on !== "—" ? `on <span class="kr">${x.on}</span>` : ""}${x.kun && x.kun !== "—" ? ` · kun <span class="kr">${x.kun}</span>` : ""}</div>
      ${full ? `<div class="kc-w"><span class="small">In the story ${total}× ·</span> ${words.slice(0, 10).map(([w, v]) => `<button class="linkbtn" data-jump="${v.i}">${R(TOKS[v.i].surf.replace(/\{([^|}]+)\|[^}]+\}/g, (m0, base) => base.includes(k) ? m0 : base))}</button>`).join("")}${words.length > 10 ? ` <span class="small">+${words.length - 10} more</span>` : ""}</div>` : ""}
    </div></div>`;
}
function showWord(ti){
  const t = TOKS[ti];
  const e = lex(t.lemma);
  const s = SENTS[t.sent];
  const pane = $("pane-word");
  const lemmaLabel = t.lemma.split(":")[0];
  const formTxt = t.form ? (FORMS_J[t.form] || t.form.replace(/_/g, " ")) : null;
  const gsWord = grammarOf(t);
  const gs = [...new Set([...gsWord, ...s.toks.flatMap(j => grammarOf(TOKS[j]))])];
  const count = TOKS.filter(x => x.lemma === t.lemma).length;
  const sentJP = s.parts.map(p => p.p ? p.p : (p.t === ti ? `<span class="cur">${R(TOKS[p.t].surf)}</span>` : R(TOKS[p.t].surf))).join("");
  const jisho = `https://jisho.org/search/${encodeURIComponent(lemmaLabel)}`;
  const kanji = [...new Set(s.toks.flatMap(j => TOKS[j].plain.match(KANJI_RE) || []))];
  const seenL = new Set();
  const vrows = s.toks.filter(j => { const l = TOKS[j].lemma; if (seenL.has(l)) return false; seenL.add(l); return true; }).map(j => {
    const x = TOKS[j], xe = lex(x.lemma) || ["", "—", ""];
    return `<tr class="jump${j === ti ? " cur" : ""}" data-jump="${j}"><td class="w">${R(x.surf)}</td><td>${x.lemma.split(":")[0] !== x.plain ? x.lemma.split(":")[0] + " · " : ""}${xe[0]}</td><td>${xe[1]}${x.form && FORMS_J[x.form] ? `<br><span class="small">${FORMS_J[x.form]}</span>` : ""}</td><td>${lvBadge(levelOf(x.lemma))}</td></tr>`;
  }).join("");
  const wordK = [...new Set(t.plain.match(KANJI_RE) || [])];
  const otherK = kanji.filter(k => !wordK.includes(k));
  const reading = kanaOf(t.surf);
  const lemmaReading = e && e[0] ? e[0] : "";

  pane.innerHTML = `
    <div class="head"><div class="w">${R(t.surf)}</div><button class="say" id="say-w" aria-label="Say this word">▶</button></div>
    ${reading !== t.plain ? `<div class="rd">${reading}</div>` : ""}
    <div class="meaning">${e ? e[1] : "—"}</div>
    <div class="meta">${lvBadge(levelOf(t.lemma))}${e ? `<span class="pill">${e[2]}</span>` : ""}<span class="pos">${count}× · word ${ti + 1} of ${TOKS.length}</span></div>
    ${formTxt ? `<div class="form"><span class="label">This form</span>${R(t.surf)} — ${formTxt}${t.plain !== lemmaLabel ? ` of <strong>${lemmaLabel}</strong>${lemmaReading ? ` (${lemmaReading})` : ""}` : ""}</div>` : ""}
    ${e && e[3] ? `<p class="note">${R(e[3])}</p>` : ""}
    ${wordK.length ? `<div class="sub">Kanji in this word</div><div class="kx">${wordK.map(k => kanjiCard(k, true)).join("")}</div>` : ""}
    <div class="box"><span class="label">${s.who ? R(s.who) + (s.asks ? " asks" : " answers") : "Sentence"}</span><div class="jp">${sentJP}</div><div class="en">${s.en}</div>
      <div><button class="btn" id="say-s">▶ Say sentence</button></div></div>
    ${s.tech ? `<div class="box techbox"><span class="label">Technique · ${R(s.tech.cat)}</span><div><strong>${R(s.tech.name)}</strong> <span class="small">${s.tech.ro}</span></div><p>${s.tech.how}</p></div>` : ""}
    <div class="sub">Vocabulary in this sentence</div>
    <div class="vtable"><table><tbody>${vrows}</tbody></table></div>
    ${gs.length ? `<div class="sub">Grammar in this sentence</div>${gs.map(k => gsWord.includes(k) ? grammarCard(k).replace('class="g"', 'class="g mine"') : grammarCard(k)).join("")}` : ""}
    ${otherK.length ? `<div class="sub">Other kanji in this sentence</div><div class="kx">${otherK.map(k => kanjiCard(k, false)).join("")}</div>` : ""}
    <p class="small"><a class="link" href="${jisho}" target="_blank" rel="noopener">Look up ${lemmaLabel} on Jisho ↗</a></p>`;
  $("say-w").onclick = () => { hush(); sayW(ti); };
  $("say-s").onclick = () => { hush(); sayS(t.sent); };
  pane.parentElement.scrollTop = 0;
}

function showEmpty(){
  $("pane-word").innerHTML = `<div class="empty"><div class="big">Press <span class="kbd">Tab</span> or click a word</div>
    <p>Every word, including particles, is a stop. Use <span class="kbd">Tab</span> / <span class="kbd">Shift</span>+<span class="kbd">Tab</span> or <span class="kbd">←</span> <span class="kbd">→</span> to move.</p>
    <p>The story is graded: chapter 1 uses only AはBです sentences, and each chapter adds the grammar listed under its title. Click a grammar chip to read about it.</p>
    <p>Particles are orange. The <b>N5</b> tab shows how much of the N5 syllabus the story covers.</p></div>`;
}

function fillStatic(){
  // Grammar tab, in teaching order
  $("pane-grammar").innerHTML = `<p class="small">${GRAMMAR_N.length} points in the order the story teaches them. N4 and N1 items are extras.</p>` +
    GRAMMAR_N.map(g => `<div id="gcard-${g.k}">${grammarCard(g.k)}</div>`).join("");

  // Vocab tab
  const seen = new Map();
  TOKS.forEach((t, i) => { if (!seen.has(t.lemma)) seen.set(t.lemma, {first:i, n:0}); seen.get(t.lemma).n++; });
  const rows = [...seen.entries()].map(([lemma, v]) => {
    const e = lex(lemma) || ["", "—", ""];
    return `<tr class="jump" data-jump="${v.first}"><td class="w">${lemma.split(":")[0]}</td><td>${e[0]}</td><td>${e[1]}</td><td>${lvBadge(levelOf(lemma))}</td><td class="c">${v.n}</td></tr>`;
  }).join("");
  $("pane-vocab").innerHTML = `<p class="small">${seen.size} words in order of first appearance. Click a row to jump to it.</p>
    <div class="vtable"><table><thead><tr><th>Word</th><th>Reading</th><th>Meaning</th><th>Level</th><th>×</th></tr></thead><tbody>${rows}</tbody></table></div>`;

  // N5 tab
  const allText = TOKS.map(t => t.plain).join("");
  const kc = N5_KANJI.map(k => ({k, n: allText.split(k[0]).length - 1}));
  const kHave = kc.filter(x => x.n).length;
  const lemmas = new Set(TOKS.map(t => n5Key(t.lemma)).filter(Boolean));
  const vIn = [...N5_VOCAB.keys()].filter(w => lemmas.has(w));
  const vOut = [...N5_VOCAB.entries()].filter(([w]) => !lemmas.has(w));
  const n5g = GRAMMAR_N.filter(g => g.lv === "N5");
  const gHave = n5g.filter(g => G_COUNT[g.k]).length;
  $("pane-n5").innerHTML = `
    <div class="stats">
      <div><b>${kHave}/${N5_KANJI.length}</b><span>N5 kanji</span></div>
      <div><b>${gHave}/${n5g.length}</b><span>N5 grammar</span></div>
      <div><b>${vIn.length}/${N5_VOCAB.size}</b><span>N5 words</span></div>
    </div>
    <p class="small">The JLPT publishes no official lists. These follow the lists most textbooks use (old 4級 kanji, Minna no Nihongo 1–25 / Genki I grammar).</p>
    <div class="sub">Kanji · click to find it in the story</div>
    <div class="kgrid5">${kc.map(x => `<button class="k5${x.n ? "" : " miss"}" data-kanji="${x.k[0]}" title="${x.k[3]} · ${x.k[1]} / ${x.k[2]}"><span>${x.k[0]}</span><small>${x.n || "–"}</small></button>`).join("")}</div>
    <div id="kinfo"></div>
    <div class="sub">Grammar</div>
    <div class="glist">${n5g.map(g => `<button class="gl${G_COUNT[g.k] ? "" : " miss"}" data-g="${g.k}">${G_COUNT[g.k] ? "✓" : "○"} ${R(g.t)} <span class="small">${g.g}</span></button>`).join("")}</div>
    <div class="sub">N5 words not in the story (${vOut.length}) · study these separately</div>
    <div class="vtable"><table><tbody>${vOut.map(([w, v]) => `<tr><td class="w">${w}</td><td>${v[0]}</td><td>${v[1]}</td></tr>`).join("")}</tbody></table></div>`;
}
function showKanji(k){
  const info = N5_KANJI.find(x => x[0] === k);
  const words = new Map();
  TOKS.forEach(t => { if (t.plain.includes(k) && !words.has(t.plain)) words.set(t.plain, t.i); });
  $("kinfo").innerHTML = `<div class="box"><div class="head"><div class="w">${k}</div><div><b>${info[3]}</b><br><span class="small">on ${info[1]} · kun ${info[2]}</span></div></div>
    ${words.size ? `<div class="wl">${[...words.entries()].map(([w, i]) => `<button class="linkbtn big" data-jump="${i}">${R(TOKS[i].surf)}</button>`).join("")}</div>` : `<p class="small">Not in the story yet.</p>`}</div>`;
}

// ---------- events ----------
$("reader").addEventListener("focusin", ev => {
  const el = ev.target.closest(".tok");
  if (el && +el.dataset.t !== selected) select(+el.dataset.t, {quiet: playing});
});
$("reader").addEventListener("click", ev => {
  const el = ev.target.closest(".tok");
  if (el && +el.dataset.t === selected) select(selected);
});
document.querySelector(".panel").addEventListener("click", ev => {
  const j = ev.target.closest("[data-jump]");
  if (j){ select(+j.dataset.jump, {focus:true, scroll:true}); return; }
  const kb = ev.target.closest("[data-kanji]");
  if (kb) showKanji(kb.dataset.kanji);
});
document.addEventListener("keydown", ev => {
  if (ev.target.matches("input, select, textarea")) return;
  if (ev.key === "ArrowRight" || ev.key === "ArrowLeft"){
    ev.preventDefault();
    const n = selected < 0 ? 0 : selected + (ev.key === "ArrowRight" ? 1 : -1);
    select(Math.max(0, Math.min(TOKS.length - 1, n)), {focus:true, scroll:true});
  } else if (ev.key === "Escape") stop();
  else if (ev.key === " " && (playing || paused) && !ev.target.closest("button")){ ev.preventDefault(); playing ? pause() : resume(); }
});

function bindToggle(id, key, def, apply){
  const b = $(id);
  const set = on => { b.setAttribute("aria-pressed", on); apply(on); store.set(key, on ? "1" : "0"); };
  b.onclick = () => set(b.getAttribute("aria-pressed") !== "true");
  const v = store.get(key);
  set(v === null ? def : v === "1");
}
bindToggle("t-furi", "j-furi", true, on => document.body.classList.toggle("no-furi", !on));
bindToggle("t-en", "j-en", false, on => document.body.classList.toggle("show-en", on));
bindToggle("t-say", "j-say", true, () => {});
// Play mode choice is remembered; the old "English after each sentence" switch maps onto it.
{ const nm = $("p-notes"), v = store.get("j-notes") || "speak";
  nm.value = v; document.body.classList.toggle("notes-off", v === "off");
  nm.onchange = () => { store.set("j-notes", nm.value); document.body.classList.toggle("notes-off", nm.value === "off"); }; }
{ const pm = $("p-play"), v = store.get("j-play") || (store.get("j-sum") === "0" ? "story" : "meaning");
  pm.value = v; if (!pm.value) pm.value = "meaning";
  pm.onchange = () => store.set("j-play", pm.value); }

const SIZES = ["20px","24px","30px"];
let sizeIdx = +(store.get("j-size") ?? 1) || 1;
function setSize(i){ sizeIdx = i % SIZES.length; document.documentElement.style.setProperty("--text-size", SIZES[sizeIdx]); store.set("j-size", sizeIdx); }
$("t-size").onclick = () => setSize(sizeIdx + 1);
setSize(sizeIdx);

$("p-rate").oninput = e => { $("p-rate-v").textContent = (+e.target.value).toFixed(2); store.set("j-rate", e.target.value); };
const r = store.get("j-rate"); if (r){ $("p-rate").value = r; $("p-rate-v").textContent = (+r).toFixed(2); }
// English explanation speed: separate from the Japanese, so learners can keep the Japanese slow and the English brisk.
$("p-rate-en").oninput = e => { $("p-rate-en-v").textContent = (+e.target.value).toFixed(2); store.set("j-rate-en2", e.target.value); };
{ const v = store.get("j-rate-en2"); if (v){ $("p-rate-en").value = v; $("p-rate-en-v").textContent = (+v).toFixed(2); } }
$("p-voice").onchange = e => store.set("voice", e.target.value);

// "Save audio offline": fetches every recorded clip into the audio cache (the service worker serves it from there).
// Clips you have already played are cached anyway.
const AUDIO_CACHE = "audio-judo-v2";   // v2: clips re-recorded with word timings (bump to make phones re-download)
// Clips saved before they were re-recorded: delete them so the new ones are fetched (an old service worker
// may still be in charge for this first visit, so the page clears the old cache itself).
if ("caches" in window) ["audio-judo-v1"].forEach(n => caches.delete(n));
if (REC && "caches" in window){
  const b = $("p-save"), st = $("p-save-st");
  const files = [...new Set([...Object.values(REC.s), ...Object.values(REC.w), ...(typeof EXPLAIN_AUDIO !== "undefined" ? Object.values(EXPLAIN_AUDIO) : [])].flat().filter(h => typeof h === "string"))].map(h => `audio/${h}.${REC.ext}`);
  b.hidden = false;
  b.onclick = async () => {
    b.disabled = true;
    const c = await caches.open(AUDIO_CACHE);
    const have = new Set((await c.keys()).map(r => new URL(r.url).pathname.split("/").pop()));
    const todo = files.filter(f => !have.has(f.split("/").pop()));
    let n = files.length - todo.length, failed = 0;
    const show = () => { st.textContent = `Saved ${n} of ${files.length} clips${failed ? ` (${failed} failed: try again online)` : ""}`; };
    show();
    const worker = async () => { while (todo.length){ const f = todo.shift();
      try { const r = await fetch(f); if (r.ok){ await c.put(f, r); n++; } else failed++; } catch(e){ failed++; }
      if (n % 25 === 0) show(); } };
    await Promise.all(Array.from({length: 6}, worker));
    show();
    if (!failed){ st.textContent = `All ${files.length} clips saved. Read-aloud now works offline.`; store.set("audio-saved", `${AUDIO_CACHE}:${files.length}`); }
    b.disabled = false;
  };
  // Installed on the home screen: save all the audio automatically the first time it opens online.
  const installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (installed && navigator.onLine && store.get("audio-saved") !== `${AUDIO_CACHE}:${files.length}`) setTimeout(() => b.click(), 3000);
}
$("p-mode").onchange = e => store.set("j-mode", e.target.value);
const m = store.get("j-mode"); if (m) $("p-mode").value = m;
$("p-sleep").onchange = () => { sleepAt = 0; sleepDue = false; if (playing) sleepStart(); else sleepShow(); };
$("p-story").onclick = () => readStory();
$("p-words").onclick = () => readWords();
$("p-pause").onclick = pause;
$("p-cont").onclick = resume;
$("p-stop").onclick = stop;
$("f-pause").onclick = pause;
$("f-cont").onclick = resume;
$("f-stop").onclick = stop;
$("p-start").onclick = toStart;
setState();

fillStatic();
showEmpty();

// Dev check
window.__checkJudo = () => ({
  missing: [...new Set(TOKS.filter(t => !lex(t.lemma)).map(t => t.lemma))],
  noRuby: [...new Set(TOKS.filter(t => /[一-鿿]/.test(t.surf.replace(RUBY_RE, ""))).map(t => t.surf))],
  badGrammar: [...new Set(TOKS.flatMap(t => t.g).filter(k => !GRAMMAR_BY_KEY[k]))],
  badForms: [...new Set(TOKS.map(t => t.form).filter(f => f && !FORMS_J[f]))],
  missingKanji: N5_KANJI.filter(k => !TOKS.some(t => t.plain.includes(k[0]))).map(k => k[0]),
  missingN5Grammar: GRAMMAR_N.filter(g => g.lv === "N5" && !G_COUNT[g.k]).map(g => g.k),
  tokens: TOKS.length, sentences: SENTS.length
});
