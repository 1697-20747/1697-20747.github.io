// English explanation of one sentence, worded the way a teacher would explain it to a class:
// what the sentence means, each word in turn, then the grammar. Shared by the reader (written explanation)
// and tools/build_audio.mjs (the spoken clips), so the two always match: each line of text is looked up
// in EXPLAIN_AUDIO by explainKey(text). Lines are kept free of sentence-specific details where possible,
// so the same line (and recording) is reused wherever it comes up.
// Needs the data globals LEXJ, N5_VOCAB, n5Key, FORMS_J and GRAMMAR_N.
const EXPLAIN_RUBY = /\{([^|}]+)\|([^}]+)\}/g;
function explainLex(lemma){
  if (LEXJ[lemma]) return LEXJ[lemma];
  const n = N5_VOCAB.get(n5Key(lemma));
  return n ? [n[0], n[1], n[2], "", []] : null;
}
// Short spoken-friendly meaning: drop long notes in brackets, keep at most two senses, no "…".
function explainMeaning(m){
  if (!m) return "";
  m = m.replace(/\s*\(([^)]*)\)/g, (all, inner) => inner.length <= 24 ? all : "").replace(/…,?\s*/g, "").replace(/\s+/g, " ");
  m = m.split(/\s*;\s*/).slice(0, 2).join("; ").trim();
  return m.replace(/\s*\((polite|casual|formal|humble|honorific)\)/g, ", the $1 word").replace(/[()]/g, "")
    .replace(/\s*\/\s*/g, " or ").replace(/\s*\+\s*/g, ", plus a ").replace(/;/g, ",").replace(/\s+/g, " ").trim();
}
const explainReading = t => t.lemma === "は" ? "わ" : t.lemma === "へ" ? "え" : t.surf.replace(EXPLAIN_RUBY, "$2");

// ---- what the teacher says about particles and other small words ----
const EXPLAIN_SMALL = {
  "は": "は is read wa here. It's the topic marker: it tells us what the sentence is about, which is the word just before it.",
  "が": "が marks the subject: who does the action, or the thing we're describing.",
  "が:but": "が here means but. It joins two ideas that contrast.",
  "を": "を is read o. It marks the object: the thing the action is done to.",
  "に": "に is a small particle for time, place or direction. Think of it as at, in, on, or to.",
  "で": "で shows where the action happens, or what you use to do it. At, in, or with.",
  "へ": "へ is read e here. It means towards: the direction you're going.",
  "の": "の links two nouns, a bit like 's or of in English. The first noun describes the second.",
  "と": "と means and, or with.",
  "と:quote": "と here marks a quote: what someone said or thought comes just before it.",
  "も": "も means also, or too. It takes the place of は, が or を.",
  "か": "か at the end turns the sentence into a question. We don't need a question mark in Japanese.",
  "か:or": "か between two words means or.",
  "から": "から means from: the starting point.",
  "から:because": "から here means because. The part before it is the reason.",
  "まで": "まで means until, or as far as: the end point.",
  "より": "より means than. It marks the thing we're comparing against.",
  "ね": "ね at the end is like saying isn't it, or right? It asks the listener to agree.",
  "よ": "よ at the end adds a little emphasis, like saying you know! It tells the listener something new.",
  "だけ": "だけ means only.",
  "でも:even": "でも here means even.",
  "です": "です at the end is the polite way to say is, am or are. It keeps the sentence polite.",
  "だ": "だ is the plain, casual form of です. It means is."
};

// ---- what the teacher says about a verb or adjective form (follows "… which means …") ----
const EXPLAIN_FORM = {
  pr: "Here it has the polite ます ending, so it's happening now, or it will happen.",
  pn: "The ません ending makes it negative: it doesn't happen.",
  pp: "The ました ending is the polite past: it already happened.",
  ppn: "The ませんでした ending is the polite past negative: it didn't happen.",
  dict: "It's in the dictionary form, the plain basic form of the verb.",
  past: "The た ending is the plain past: it happened.",
  nai: "The ない ending is the plain negative: not doing it.",
  nakatta: "The なかった ending is the plain past negative: it didn't happen.",
  te: "This is the て-form. It links this action to the next part of the sentence.",
  teiru: "With ています, the action is going on right now, or it's a lasting state.",
  teiru_pl: "With ている, the action is going on right now, or it's a lasting state.",
  teita: "With ていました, it was going on in the past, or it was the state back then.",
  tekudasai: "With てください added, it becomes a polite request: please do it.",
  naide: "With ないでください, it's a polite request not to do it: please don't.",
  naidew: "With ないで, it means without doing it.",
  mashou: "The ましょう ending means let's: let's do it together.",
  masenka: "The ませんか ending is a friendly invitation, like won't you, or shall we?",
  temoii: "With てもいい, it gives permission: you may do it.",
  tewaikenai: "With てはいけません, it's a rule: you must not do it.",
  nakutemo: "With なくてもいい, it means you don't have to do it.",
  nakereba: "With なければなりません, it means you must do it.",
  nakerebapast: "With なければなりませんでした, it means you had to do it.",
  tai: "The たい ending means want to.",
  tari: "The たり ending gives examples: doing things like this.",
  tekara: "With てから, it means after doing this.",
  tara: "The たら ending means if, or when this happens.",
  tara_: "The たら ending means if, or when this happens.",
  temo: "With ても, it means even if.",
  ba: "The ば ending means if.",
  nagara: "With ながら, it means while doing this, at the same time as something else.",
  hajime: "With 始める added, it means to begin doing it.",
  stem: "This is the ます-stem: the verb without ます, joining to what comes next.",
  pass: "This is the passive in the polite past: it was done to someone.",
  passte: "This is the passive with ている: it is being done to someone.",
  passte_: "This is the passive て-form: it was done to someone, and then.",
  passpr: "This is the passive, polite present: it is done to someone.",
  passdict: "This is the plain passive: it is done to someone.",
  passpast: "This is the plain passive past: it was done to someone.",
  katta: "The かった ending is the past of an い-adjective: it was like that.",
  kute: "The くて ending joins this adjective to what follows, like saying and.",
  ku: "The く ending turns the adjective into an adverb, or joins it to なる, which means become.",
  kunai: "The くない ending makes the adjective negative: not like that.",
  na: "な links this adjective to the noun that comes after it.",
  ni: "The に turns it into an adverb, describing how something is done.",
  copte: "This で is the joining form of です, like saying it is, and.",
  cpast: "でした is the past of です: it was.",
  jaarimasen: "じゃありません is the negative of です: it is not.",
  jaarimasendeshita: "じゃありませんでした means it was not.",
  pot: "This is the potential form: you can do it.",
  potn: "This is the potential negative: you can't do it.",
  potpr: "This is the polite potential form: you can do it.",
  potprn: "This is the polite potential negative: you can't do it.",
  yasui: "With やすい added, it means easy to do.",
  nikui: "With にくい added, it means hard to do.",
  sugiru: "With すぎる added, it means too much.",
  sugite: "With すぎて, it means too much, and so.",
  sou: "With そう added, it means it looks like it, or it's about to happen.",
  naito: "With ないと, it means if you don't do it, things go wrong.",
  caus: "This is the causative form: to make or let someone do it.",
  causte: "This is the causative て-form: making or letting someone do it, and then.",
  zuni: "With ずに, it means without doing it.",
  vol: "This is the volitional form: let's do it, or I think I'll do it."
};

// ---- what the teacher says about each grammar point ----
const EXPLAIN_GRAMMAR = {
  desu: "The basic pattern here is A は B です: A is B. To say it isn't, change です to じゃありません. For the past, use でした.",
  kosoado: "これ, それ and あれ mean this, that, and that over there. こ is near me, そ is near you, and あ is far from both of us. この and その need a noun after them, like この本, this book.",
  counters: "Japanese puts a counter word after a number. For example, 六時 is six o'clock, 八千円 is eight thousand yen, and 九人 is nine people. Some numbers change their sound, so listen carefully.",
  masu: "These are the polite verb endings: ます for now or the future, ません for not, ました for the past, and ませんでした for didn't.",
  kara_made: "から and まで work as a pair: から is from, and まで is until, or as far as. They mark the start and the end, in time or in place.",
  amari: "あまり with a negative means not very much. あまり食べません means I don't eat very much.",
  aruiru: "あります and います both mean there is. Use あります for things, and います for people and animals.",
  iadj: "い-adjectives change their ending. 大きい is big, 大きくない is not big, and 大きかった is was big.",
  naadj: "な-adjectives take な before a noun, like きれいな花, a pretty flower. At the end of a sentence they work like nouns: きれいです.",
  neyo: "ね and よ go at the end of a sentence. ね asks the listener to agree, like right? よ tells them something new, like you know!",
  question: "This sentence has a question word, like what, who or where. In Japanese, the question word goes where the answer would go, and the sentence ends with か.",
  tekudasai: "This is the て-form plus ください. It's a polite way to ask someone to do something, and it's how a teacher gives instructions: please do it.",
  naidekudasai: "This is the ない form plus でください. It politely asks someone not to do something: please don't.",
  mashou: "ましょう means let's. Take the verb, drop ます, and add ましょう. With か on the end, ましょうか means shall we?",
  teiru: "ています tells us an action is going on right now, like reading, or that something is a lasting state, like living somewhere.",
  temoii: "てもいいです means you may. It gives permission. As a question, てもいいですか, it asks: may I?",
  tewaikenai: "てはいけません means you must not. It's how you state a rule.",
  te_seq: "The て-form joins actions in order: do this, and then that. The last verb in the sentence tells us the tense and the politeness.",
  kute: "くて joins an い-adjective to what comes next, like saying and. With nouns and な-adjectives, we use で instead.",
  hoshii: "ほしい means want, for things. The thing you want takes が: 道着がほしいです, I want a judo uniform.",
  masenka: "ませんか is a friendly invitation: won't you, or shall we? To say yes, you can answer いいですね, sounds good.",
  tai: "たい means want to. Take the verb, drop ます, and add たい. 行きたい means I want to go.",
  toki: "とき means when. The part before とき tells us when the rest happens.",
  kara_because: "から here means because. The reason comes first, then から, and then the result.",
  yori: "より is used for comparing. A より B のほうが means B is more than A. For example, 山より海のほうが好き: I like the sea more than the mountains.",
  ichiban: "一番 means number one, or the most. The group comes first with で, then 一番, then the adjective.",
  naru: "なる means become. い-adjectives change to く before なる: 強くなる, become strong. Nouns take に: 先生になる, become a teacher.",
  adverb: "Adjectives can describe how something is done. い-adjectives change to く, and な-adjectives take に. 高く上げる means raise high.",
  suki: "好き, like, and 上手, good at, take が for the thing: 柔道が好きです, I like judo.",
  to_omou: "と思います means I think that. What you think comes first, then と思います.",
  tekara: "てから means after doing. First you do the action before てから, then the next one.",
  maeni: "前に means before. Put a verb in its dictionary form, or a noun with の, before 前に.",
  atode: "後で means after. Put a verb in its past form, or a noun with の, before 後で.",
  tari: "たり lists a few examples of things you do, and finishes with する: doing things like this and that.",
  takotogaaru: "たことがあります means have done, as an experience. 行ったことがあります: I have been there.",
  kotogadekiru: "ことができます means can. Put the verb in its dictionary form, then add ことができます.",
  nakereba: "なければなりません means must. It's made from the negative form, so literally: if you don't, it won't do.",
  nakutemoii: "なくてもいいです means you don't have to. It's made from the ない form.",
  dake: "だけ means only. It goes right after the word it limits.",
  clause: "Here a whole phrase describes a noun. In Japanese the describing part comes first: 柔術を習う人, people who learn jujutsu.",
  ga_but: "が in the middle of a sentence can mean but. It joins two ideas that contrast.",
  mou_mada: "もう means already, and まだ with a negative means not yet.",
  deshou: "でしょう means probably. It's softer than saying something for sure.",
  tara: "たら means if, or when. Put the verb in its past form and add ら.",
  temo: "ても means even if. Take the て-form and add も.",
  to_if: "This と after a verb means when, or if. Whenever the first thing happens, the second one follows.",
  ba: "ば means if. It's another way to make a condition.",
  nagara: "ながら means while. One person does two things at the same time.",
  hajimeru: "始める after a verb stem means to start doing it. 習い始める means start to learn.",
  toiu: "と言います means is called. A を B と言います means A is called B.",
  passive: "This is the passive. It tells us what was done to someone, not who did it. いじめられる means to be bullied.",
  proverb: "This is an old proverb Kanō loved: softness overcomes hardness. Just learn it as a set phrase.",
  hougaii: "ほうがいい gives advice: you'd better do it. With a negative, ないほうがいい means you'd better not.",
  youni: "ように means so that. It says what you're aiming for. 倒れないように means so that you don't fall.",
  yasui: "やすい and にくい go after a verb stem. やすい means easy to do, and にくい means hard to do.",
  sugiru: "すぎる means too much. 引きすぎる is pull too much, and 近すぎる is too close.",
  tameni: "ために means in order to. With a noun and の, it means for the sake of.",
  potential: "This is the potential form. It means can, or be able to. Often the thing you can do is marked with が.",
  temiru: "てみる means try doing something, to see what it's like.",
  sou: "そう after a verb stem means looks like, or about to happen. 倒れそう means it looks like it will fall.",
  teshimau: "てしまう means end up doing something, often something you didn't want, or doing it completely.",
  naito: "ないと means if you don't. Something goes wrong if you don't do it.",
  baai: "場合 means in the case of, or if. It's a little more formal than とき.",
  densou: "This そうです passes on something you heard: I hear that, or they say that.",
  youninaru: "ようになる means come to, or become able to. It describes a change over time.",
  teoku: "ておく means do something in advance, or leave it that way.",
  causative: "This is the causative. It means make or let someone do something.",
  noni: "のに means although, or even though. It often shows surprise.",
  zuni: "ずに means without doing. It's like ないで, but a little more written.",
  ba_hodo: "ば, then ほど means the more, the more. The more you practise, the better you get.",
  hazu: "はず means should be, or is expected to be. You expect it from what you know.",
  volitional: "This is the volitional form. It means let's, or with と思います: I think I'll."
};
// Grammar for particles is skipped: the particle was already explained as a word.
const EXPLAIN_SKIP_G = new Set(["p_wa", "p_no", "p_ka", "p_mo", "p_wo", "p_ni", "p_he", "p_de", "p_to", "p_ga"]);
const EXPLAIN_WHO = { "康生": "Kōsei", "山田先生": "Sensei", "ユキ": "Yuki", "母": "Kōsei's mother" };
const EXPLAIN_GRAMMAR_INTRO = "Now, the grammar.";
const EXPLAIN_QUOTE_VERB = /^(言う|思う|聞く|書く|答える|名付ける|呼ぶ|頼む|考える)/;

// Pick one of a few phrasings, the same one every time for the same word, so it doesn't sound robotic.
function explainPick(seed, list){ let h = 0; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0; return list[h % list.length]; }

function explainWord(t, i, toks){
  const e = explainLex(t.lemma);
  const reading = explainReading(t);
  const lemma = t.lemma, lemmaPlain = lemma.split(":")[0];
  const plain = t.surf.replace(EXPLAIN_RUBY, "$1");
  const kind = (e && e[2]) || "";
  const next = toks[i + 1];
  if (lemma === "と" && next && EXPLAIN_QUOTE_VERB.test(next.lemma)) return EXPLAIN_SMALL["と:quote"];
  if (lemma === "か" && next && next.lemma !== "と") return EXPLAIN_SMALL["か:or"];
  if (EXPLAIN_SMALL[lemma] && !t.form) return EXPLAIN_SMALL[lemma];
  const m = explainMeaning(e && e[1]);
  const form = t.form && EXPLAIN_FORM[t.form] ? " " + EXPLAIN_FORM[t.form] : "";
  if (kind === "name") return `${reading} is a name: ${m || plain}.`;
  if (/^particle/.test(kind)) return `${reading} is a particle. ${m ? `It means ${m}.` : ""}`.trim();
  const base = (e && e[0]) || lemmaPlain;
  if (lemmaPlain !== plain && e && base !== reading){
    const what = /^v/.test(kind) ? "the verb " : /^adj/.test(kind) ? "the adjective " : "";
    return `${reading} comes from ${what}${base}${m ? `, which means ${m}` : ""}.${form}`;
  }
  if (!m) return `${reading}.${form}`;
  if (/^(v|adj)/.test(kind) || form) return `${reading} means ${m}.${form}`;
  return explainPick(reading, [`${reading} means ${m}.`, `${reading} is the word for ${m}.`]);
}

// toks: [{surf, lemma, form, g:[grammar keys]}]; en: the English translation; who: speaker (dialogue only).
// Returns {intro, en, words:[{i, text}], grammar:[{k, text}]} (grammar starts with the "Now, the grammar." line).
let EXPLAIN_G = null;
function explainSentence(toks, en, who){
  EXPLAIN_G ||= Object.fromEntries(GRAMMAR_N.map(g => [g.k, g]));
  const name = who ? EXPLAIN_WHO[who.replace(EXPLAIN_RUBY, "$1")] : null;
  const intro = name ? `${name} ${/\?[”"]?$/.test(en) ? "asks" : "says"}:` : "This sentence means:";
  const words = toks.map((t, i) => ({ i, text: explainWord(t, i, toks) }));
  const has = l => toks.some(t => t.lemma.split(":")[0] === l);
  const keys = [...new Set(toks.flatMap((t, i) => {
    const own = [...(t.g || [])];
    // Grammar tied to a word only counts when the word is used that way (前 + に = before, 後 + で = after).
    ((explainLex(t.lemma) || [])[4] || []).forEach(k => {
      const prev = toks[i - 1], nx = toks[i + 1];
      if (k === "maeni" && !(nx && nx.lemma === "に" && prev && (prev.form === "dict" || prev.lemma === "の"))) return;
      if (k === "atode" && !(nx && nx.lemma === "で" && prev && (prev.form === "past" || prev.lemma === "の"))) return;
      if (k === "kara_made" && !has("まで")) return;
      own.push(k);
    });
    return own;
  }))].filter(k => EXPLAIN_G[k] && !EXPLAIN_SKIP_G.has(k));
  const grammar = keys.map(k => ({ k, text: EXPLAIN_GRAMMAR[k] || `${EXPLAIN_G[k].t.replace(EXPLAIN_RUBY, "$2")} means ${EXPLAIN_G[k].g}.` }));
  if (grammar.length) grammar.unshift({ k: "", text: EXPLAIN_GRAMMAR_INTRO });
  return { intro, en, words, grammar };
}
// Short stable key for a line of explanation text (FNV-1a, base 36).
function explainKey(s){
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return (h >>> 0).toString(36);
}
