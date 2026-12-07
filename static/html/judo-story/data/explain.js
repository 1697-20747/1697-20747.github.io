// English explanation of one sentence: what it means, each word with its meaning, and the grammar in it.
// Shared by the reader (written explanation) and tools/build_audio.mjs (the spoken clips), so the two always
// match: each line of text is looked up in EXPLAIN_AUDIO by explainKey(text).
// Needs the data globals LEXJ, N5_VOCAB, n5Key, FORMS_J and GRAMMAR_N.
const EXPLAIN_RUBY = /\{([^|}]+)\|([^}]+)\}/g;
function explainLex(lemma){
  if (LEXJ[lemma]) return LEXJ[lemma];
  const n = N5_VOCAB.get(n5Key(lemma));
  return n ? [n[0], n[1], n[2], "", []] : null;
}
// Short spoken-friendly meaning: drop long notes in brackets, keep at most two senses.
function explainMeaning(m){
  if (!m) return "";
  m = m.replace(/\s*\(([^)]*)\)/g, (all, inner) => inner.length <= 24 ? all : "").replace(/…,?\s*/g, "").replace(/\s+/g, " ");
  return m.split(/\s*;\s*/).slice(0, 2).join("; ").trim();
}
// "polite past (〜ました)" -> "polite past, ました"; "〜てください (please …)" -> "てください, please …"
function explainTidy(s){
  return (s || "").replace(EXPLAIN_RUBY, "$2").replace(/〜/g, "").replace(/\s*…/g, "").replace(/\s*\(([^)]*)\)/g, ", $1")
    .replace(/\s*\+\s*/g, " plus ").replace(/\s+/g, " ").trim();
}
const explainReading = t => t.lemma === "は" ? "わ" : t.lemma === "へ" ? "え" : t.surf.replace(EXPLAIN_RUBY, "$2");
let EXPLAIN_G = null;
// toks: [{surf, lemma, form, g:[grammar keys]}]; en: the English translation.
// Returns {en, words:[{i, text}], grammar:[{k, text}]}; i = position of the word in toks.
function explainSentence(toks, en){
  EXPLAIN_G ||= Object.fromEntries(GRAMMAR_N.map(g => [g.k, g]));
  const words = toks.map((t, i) => {
    const e = explainLex(t.lemma);
    const reading = explainReading(t);
    const lemmaPlain = t.lemma.split(":")[0];
    const plain = t.surf.replace(EXPLAIN_RUBY, "$1");
    let text = reading;
    // と before a verb of saying or thinking marks a quotation.
    const quote = t.lemma === "と" && toks[i + 1] && /^(言う|思う|聞く|書く|答える|名付ける|呼ぶ|頼む|考える)/.test(toks[i + 1].lemma);
    const m = quote ? "quotation marker; marks what was said or thought" : explainMeaning(e && e[1]);
    if (m) text += `: ${m}`;
    if (lemmaPlain !== plain && e && e[0] && e[0] !== reading) text += `. From ${e[0]}`;
    if (t.form && FORMS_J[t.form]) text += `. ${explainTidy(FORMS_J[t.form])}`;
    return { i, text: text + "." };
  });
  // Grammar points, leaving out ones that are just a particle already explained as a word above.
  const said = new Set(toks.map(t => t.surf.replace(EXPLAIN_RUBY, "$1")));
  const keys = [...new Set(toks.flatMap(t => [...(t.g || []), ...((explainLex(t.lemma) || [])[4] || [])]))]
    .filter(k => EXPLAIN_G[k] && !said.has(explainTidy(EXPLAIN_G[k].t)));
  const grammar = keys.map(k => { const g = EXPLAIN_G[k];
    const first = explainTidy(g.e).split(/(?<=\.)\s+/)[0].replace(/\.$/, "");
    return { k, text: `Grammar: ${explainTidy(g.t)}, ${explainTidy(g.g)}. ${first}.` }; });
  return { en, words, grammar };
}
// Short stable key for a line of explanation text (FNV-1a, base 36).
function explainKey(s){
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return (h >>> 0).toString(36);
}
