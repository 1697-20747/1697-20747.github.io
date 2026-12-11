// First-time notes: the first time a grammar point, verb form, small word, judo term or technique appears in the
// story, a detailed English note follows that sentence; at the end of each chapter a short reminder lists what was new.
// Shared by the reader (written and spoken notes) and tools/build_audio.mjs (the recordings, in the same English voice
// as the explanations). Each entry is [detailed note, short reminder]. {漢字|かな} shows furigana in the reader and is
// spoken as the kana; each spoken line is looked up in EXPLAIN_AUDIO by explainKey(firstSpoken(text)).
// Needs LEXJ, N5_VOCAB, n5Key, JUDO_DOC and explainLex (data/explain.js).

const FIRST_INTRO = "{初出例|しょしゅつれい}";
// Said once, under the first 初出例 label in the story.
const FIRST_WHAT = "{初出例|しょしゅつれい} means first appearance. {初|しょ} means first, {出|しゅつ} means to come out, or appear, and {例|れい} means example. Whenever something new appears in the story for the first time, you'll see this label, followed by a detailed note about it.";
const FIRST_REVIEW = "Chapter review. Here is a quick reminder of what was new in this chapter.";

// ---- grammar points (keys of GRAMMAR_N) ----
const FIRST_G = {
  desu: ["This is the most important pattern in Japanese: A は B です, A is B. A is the topic, B tells us something about it, and です at the end means is, am or are, politely. Japanese puts the verb at the very end of the sentence, not in the middle like English. To make it negative, change です to じゃありません. For the past, use でした: it was. You can also drop the topic when it's obvious, so just {学生|がくせい}です means I am a student.",
    "A は B です means A is B; じゃありません is the negative, でした the past."],
  p_wa: ["は is the topic marker. When it's a particle it is read wa, not ha. It goes after the word the sentence is about, like saying as for this. わたしは{学生|がくせい}です: as for me, I'm a student. The topic is often something already known, and once it's set, Japanese doesn't need to repeat it. After another particle, like には or では, は adds a feeling of contrast.",
    "は, read wa, marks the topic: what the sentence is about."],
  p_no: ["の joins two nouns. The first noun describes the second one, a bit like apostrophe s, or of, in English. わたしの{家族|かぞく} is my family. {柔道|じゅうどう}の{先生|せんせい} is a judo teacher. Remember the order: the owner, or the describing word, comes first, then の, then the main noun. You can chain them: わたしの{姉|あね}の{名前|なまえ}, my sister's name.",
    "A の B: A's B, or a B of A. The describing word comes first."],
  p_ka: ["か at the end of a sentence turns it into a question. You don't change the word order, you just add か: {先生|せんせい}です, he's a teacher, becomes {先生|せんせい}ですか, is he a teacher? In writing, Japanese uses a full stop, not a question mark. In speech, the voice goes up a little on か.",
    "か at the end makes a question."],
  p_mo: ["も means also, or too. It takes the place of は, が or を, so you don't use them together. わたしも{学生|がくせい}です: I am a student too. With two nouns, A も B も means both A and B, and with a negative, neither A nor B.",
    "も means also, too. It replaces は, が or を."],
  kosoado: ["Japanese has a neat set of pointing words. こ words are near me, the speaker: これ, this. そ words are near you, the listener: それ, that. あ words are far from both of us: あれ, that over there. And ど words ask which: どれ, which one. これ, それ and あれ stand on their own. この, その and あの must have a noun after them: この{本|ほん}, this book.",
    "こ near me, そ near you, あ far from both, ど which. この needs a noun."],
  counters: ["Japanese counts with a number plus a counter word. The counter depends on what you count. さい counts years of age, {時|じ} is o'clock, {分|ふん} is minutes, {円|えん} is yen, {人|にん} counts people, and {階|かい} counts floors. Some numbers change their sound with some counters. For example, one minute is いっぷん, and one person is ひとり, two people is ふたり. Learn these a few at a time.",
    "Number plus counter: さい for age, {時|じ} for o'clock, {円|えん} for yen, {人|にん} for people."],
  masu: ["These are the polite verb endings, and they also show the tense. Japanese has two main tenses. The non-past, with ます, covers both now and the future: {食|た}べます, I eat, or I will eat. The past, with ました, is for things that already happened: {食|た}べました, I ate. For the negative, use ません, I don't, and ませんでした, I didn't. All four come from the same stem, the part before ます.",
    "ます now or future, ました past, ません not, ませんでした did not."],
  p_wo: ["を marks the object: the thing the action is done to. It's written with the old character を, but read o. {水|みず}を{飲|の}みます: I drink water. With movement verbs, を can also mark the place you go through or leave: {家|いえ}を{出|で}ます, I leave the house.",
    "を, read o, marks the object of the action."],
  p_ni: ["に is a small particle with several jobs. It marks a point in time: {七時|しちじ}に, at seven. It marks where something is: {道場|どうじょう}に{人|ひと}がいます, there are people in the dōjō. It marks the destination: {学校|がっこう}に{行|い}きます, I go to school. And it marks the person you give or show something to: {母|はは}に{見|み}せます, I show it to my mother. Think of it as a pin that fixes a point.",
    "に marks a point: a time, a place where something is, a destination, or a person."],
  p_he: ["へ means towards: the direction of movement. As a particle it is read e, not he. {駅|えき}へ{行|い}きます: I go towards the station. It is very close to に with verbs like {行|い}く, {来|く}る and {帰|かえ}る, and you can use either.",
    "へ, read e, means towards."],
  p_de: ["で marks where an action happens: {道場|どうじょう}で{練習|れんしゅう}します, I practise at the dōjō. It also marks the tool or means: バスで{行|い}きます, I go by bus, and はしで{食|た}べます, I eat with chopsticks. Compare に, which marks where something simply is. で is for where something is done.",
    "で: where an action happens, or what you use to do it."],
  kara_made: ["から means from, and まで means until, or as far as. They mark the start and the end. They work for time, {九時|くじ}から{五時|ごじ}まで, from nine to five, and for places, {家|いえ}から{駅|えき}まで, from home to the station. Each one can also be used on its own.",
    "から from, まで until or as far as."],
  p_to: ["と joins nouns, like and: {父|ちち}と{母|はは}, my father and my mother. It is used for a complete list. と also means with, for doing something together: ユキと{行|い}きます, I go with Yuki. Later we'll see that と can also mark a quote.",
    "と means and, for a full list, or with someone."],
  amari: ["あまり goes with a negative verb or adjective, and means not very, or not much. あまり{食|た}べません: I don't eat much. あまり{高|たか}くないです: it's not very expensive. Without the negative it sounds wrong, so remember them as a pair.",
    "あまり plus a negative: not very, not much."],
  aruiru: ["Japanese has two verbs for there is. あります is for things that don't move by themselves, like books, rooms and plans. います is for people and animals. {机|つくえ}の{上|うえ}に{本|ほん}があります: there's a book on the desk. {道場|どうじょう}に{先生|せんせい}がいます: the teacher is in the dōjō. The place usually comes first with に.",
    "あります for things, います for people and animals."],
  p_ga: ["が marks the subject: who does the action, or what we're describing. It's often used to introduce something new, while は talks about something already known. {猫|ねこ}がいます: there is a cat. A useful tip: question words like {誰|だれ} and {何|なに} take が, never は: {誰|だれ}が{来|き}ましたか, who came?",
    "が marks the subject, often new information. Question words take が."],
  iadj: ["い-adjectives end in い, like {高|たか}い, expensive, and {大|おお}きい, big. They change their own ending for tense and negative. Not big is {大|おお}きくない. Was big is {大|おお}きかった. Wasn't big is {大|おお}きくなかった. Add です to make any of these polite. The one odd word is いい, good: its forms are よくない and よかった.",
    "い-adjectives: くない not, かった was, くなかった was not."],
  naadj: ["な-adjectives, like きれい, pretty, and {有名|ゆうめい}, famous, behave like nouns. Before a noun they take な: {有名|ゆうめい}な{人|ひと}, a famous person. At the end of a sentence they take です, and the negative is じゃありません. Careful: きれい ends in い but it's a な-adjective.",
    "な-adjectives take な before a noun, and です at the end."],
  neyo: ["ね and よ are little words at the very end of a sentence that add feeling. ね asks the listener to agree, like isn't it, or right? {暑|あつ}いですね: it's hot, isn't it? よ tells the listener something they may not know, like you know! {安|やす}いですよ: it's cheap, you know. Using them makes Japanese sound natural and friendly.",
    "ね asks for agreement, よ tells something new."],
  question: ["Question words in Japanese are {何|なに}, what, {誰|だれ}, who, どこ, where, いつ, when, どう, how, and いくら, how much. The good news: the word order doesn't change. Put the question word exactly where the answer would go, and add か at the end. これは{何|なん}ですか, what is this? これは{本|ほん}です, this is a book.",
    "Question words go where the answer goes; end with か."],
  tekudasai: ["てください makes a polite request: please do it. Take the て-form of the verb and add ください. {見|み}る becomes {見|み}てください, please look. {立|た}つ becomes {立|た}ってください, please stand up. Teachers use it all the time to give instructions in class, and in the dōjō.",
    "て-form plus ください: please do it."],
  naidekudasai: ["ないでください asks politely for someone not to do something. Take the plain negative, the ない form, and add でください. {触|さわ}らない becomes {触|さわ}らないでください, please don't touch. It's the opposite of てください.",
    "ない form plus でください: please don't."],
  mashou: ["ましょう means let's. Take the polite verb, drop ます, and add ましょう. {練習|れんしゅう}します becomes {練習|れんしゅう}しましょう, let's practise. With か on the end, ましょうか, it becomes an offer, shall we? or shall I?",
    "ましょう let's; ましょうか shall we?"],
  teiru: ["ています is made from the て-form plus います. It has two main uses. First, an action going on right now, like English -ing: {読|よ}んでいます, I'm reading. Second, a state that continues after something happened: {結婚|けっこん}しています means I'm married, and {知|し}っています means I know. Which one it is depends on the verb.",
    "ています: an action going on now, or a lasting state."],
  temoii: ["てもいいです gives permission: you may. Take the て-form and add もいいです. {飲|の}んでもいいです: you may drink. Ask with か to ask permission: {飲|の}んでもいいですか, may I drink? A friendly answer is はい、どうぞ.",
    "て-form plus もいいです: you may. With か: may I?"],
  tewaikenai: ["てはいけません states a rule: you must not. Take the て-form and add はいけません. In the dōjō: {食|た}べてはいけません, you must not eat. It is quite strong, so you'll hear it from teachers and on signs.",
    "て-form plus はいけません: you must not."],
  te_seq: ["The て-form can join actions in order, like and then. {起|お}きて、{顔|かお}を{洗|あら}って、{朝|あさ}ご{飯|はん}を{食|た}べます: I get up, wash my face, and eat breakfast. Only the last verb shows the tense and politeness, so if it ends in ました, all the actions were in the past.",
    "て-form joins actions in order; the last verb sets the tense."],
  kute: ["くて joins an い-adjective to what follows, like and. Change the final い to くて: {古|ふる}い becomes {古|ふる}くて. {古|ふる}くて{小|ちい}さいです: it's old and small. For な-adjectives and nouns, use で instead: きれいで{静|しず}かです, pretty and quiet.",
    "い-adjective: い becomes くて for and. な-adjectives and nouns use で."],
  hoshii: ["ほしい means want, for things. The thing you want takes が: {新|あたら}しい{道着|どうぎ}がほしいです, I want a new judo uniform. ほしい is an い-adjective, so it changes like one: ほしくないです, I don't want it. For wanting to do an action, Japanese uses たい instead, which comes later.",
    "Thing が ほしいです: I want a thing."],
  suki: ["{好|す}き, like, is a な-adjective, not a verb. The thing you like takes が: {柔道|じゅうどう}が{好|す}きです, I like judo. {大好|だいす}き means love, really like. {上手|じょうず}, good at, and {下手|へた}, bad at, work the same way.",
    "Thing が {好|す}きです: I like it. {上手|じょうず} and {下手|へた} work the same way."],
  masenka: ["ませんか is a friendly invitation. It looks negative, won't you?, but it really means shall we, or would you like to? {映画|えいが}を{見|み}ませんか: would you like to see a film? To accept, say いいですね, sounds good. To decline politely, say ちょっと, and stop there.",
    "ませんか: a polite invitation, would you like to?"],
  toki: ["とき means when, or at the time. The part before とき describes the time, and the main sentence follows. {子|こ}どものとき: when I was a child. With a noun, put の before とき. With a verb or い-adjective, put it straight before とき.",
    "とき: when, at the time. Noun plus のとき."],
  naru: ["なる means become. With nouns use に: {先生|せんせい}になります, become a teacher. い-adjectives change い to く: {強|つよ}くなります, become strong. な-adjectives use に: {上手|じょうず}になります, become good at it. It describes a change.",
    "なる become: noun に なる, い-adjective く なる."],
  yori: ["より marks what you compare against, like than. A は B より{大|おお}きい: A is bigger than B. You'll often see A より B のほうが, B is more than A. {山|やま}より{海|うみ}のほうが{好|す}きです: I like the sea more than the mountains.",
    "より means than. A より B のほうが: B more than A."],
  kara_because: ["から after a reason means because, or so. The reason comes first, then から, then the result. {暑|あつ}いですから、{窓|まど}を{開|あ}けます: it's hot, so I'll open the window. Notice the order is the opposite of English because.",
    "Reason から result: because, so."],
  tai: ["たい means want to do. Take the polite verb, drop ます, and add たい. {行|い}きます becomes {行|い}きたい, want to go. たい then works like an い-adjective: {行|い}きたいです, I want to go, {行|い}きたくないです, I don't want to go.",
    "Verb stem plus たい: want to do it."],
  ichiban: ["{一番|いちばん} means number one, and is used for the most. The group comes first, with で, then {一番|いちばん}, then the adjective. {家族|かぞく}で{父|ちち}が{一番|いちばん}{背|せ}が{高|たか}いです: my father is the tallest in my family.",
    "Group で {一番|いちばん} adjective: the most."],
  adverb: ["Adjectives can describe how an action is done, like English -ly. An い-adjective changes い to く: {早|はや}い becomes {早|はや}く, quickly. A な-adjective takes に: きれい becomes きれいに, neatly. {強|つよ}く{引|ひ}きます: pull strongly.",
    "い-adjective く, な-adjective に: describe how something is done."],
  to_omou: ["と{思|おも}います means I think that. What you think comes first, in the plain form, then と, then {思|おも}います. {明日|あした}は{雨|あめ}だと{思|おも}います: I think it will rain tomorrow. The と here marks what's inside your head, like a quote.",
    "Plain form と{思|おも}います: I think that."],
  tekara: ["てから means after doing. The action before てから happens first, then the rest. {練習|れんしゅう}してから、{帰|かえ}ります: I'll go home after practising. It stresses the order: first this, then that.",
    "て-form plus から: after doing it."],
  maeni: ["{前|まえ}に means before. A verb in its dictionary form goes before {前|まえ}に: {寝|ね}る{前|まえ}に, before sleeping. With a noun, add の: {練習|れんしゅう}の{前|まえ}に, before practice. Notice the verb stays in the dictionary form, even when talking about the past.",
    "Dictionary form plus {前|まえ}に: before doing."],
  atode: ["{後|あと}で means after. A verb in its past た form goes before {後|あと}で: {食|た}べた{後|あと}で, after eating. With a noun, add の: {練習|れんしゅう}の{後|あと}で, after practice.",
    "た form plus {後|あと}で: after doing."],
  tari: ["たり lists a few example actions, not all of them: doing things like this and that. Make the た form, add り, and finish with する. {本|ほん}を{読|よ}んだり、{音楽|おんがく}を{聞|き}いたりします: I do things like reading books and listening to music.",
    "たり, たり する: doing things like this and that."],
  takotogaaru: ["たことがあります talks about experience: have done. Put the verb in its past た form, then ことがあります. {富士山|ふじさん}に{登|のぼ}ったことがあります: I have climbed Mount Fuji. The negative, ことがありません, means I have never done it.",
    "た form plus ことがあります: I have done it before."],
  kotogadekiru: ["ことができます means can, or be able to. Put the verb in its dictionary form, then ことができます. {泳|およ}ぐことができます: I can swim. With a noun, just add ができます: {柔道|じゅうどう}ができます, I can do judo.",
    "Dictionary form plus ことができます: can do."],
  nakereba: ["なければなりません means must, have to. It's built from the negative, so literally it says: if you don't, it won't do. Take the ない form, drop い, and add ければなりません. {行|い}かない becomes {行|い}かなければなりません, I must go. For the past, ませんでした: I had to.",
    "ない form, drop い, add ければなりません: must."],
  nakutemoii: ["なくてもいいです means you don't have to. Take the ない form, change ない to なくて, and add もいいです. {来|こ}なくてもいいです: you don't have to come. It's the friendly opposite of なければなりません.",
    "なくてもいいです: you don't have to."],
  dake: ["だけ means only, just. It goes right after the word it limits: {一回|いっかい}だけ, only once; わたしだけ, only me. It can replace は, が or を, or sit before them.",
    "だけ means only, right after the word it limits."],
  clause: ["In Japanese, a whole phrase can describe a noun, and it always comes before the noun. There's no word like who or which. {柔術|じゅうじゅつ}を{習|なら}う{人|ひと}: people who learn jujutsu. The describing part ends in a plain form verb or adjective, then the noun follows. Read the noun at the end first, then go back to the description.",
    "A describing phrase comes before its noun; no who or which needed."],
  ga_but: ["が in the middle of a sentence can mean but. It joins two ideas that contrast: {高|たか}いですが、いいです, it's expensive, but it's good. It's a little softer than でも, and it can also just join two parts politely, without a strong contrast.",
    "が in the middle of a sentence can mean but."],
  mou_mada: ["もう means already: もう{食|た}べました, I've already eaten. まだ with a negative means not yet: まだ{食|た}べていません, I haven't eaten yet. With a positive, まだ means still: まだ{寒|さむ}いです, it's still cold.",
    "もう already, まだ plus negative not yet, まだ still."],
  deshou: ["でしょう means probably, or I suppose. It goes after a plain form or a noun: {明日|あした}は{雨|あめ}でしょう, it will probably rain tomorrow. Spoken with a rising voice, it asks for agreement: right?",
    "でしょう: probably."],
  tara: ["たら means if, or when. Make the past た form and add ら: {行|い}ったら, if I go, or when I go. The second part happens after the first: {家|いえ}に{帰|かえ}ったら、{電話|でんわ}します, when I get home, I'll call. It's the most common way to say if in conversation.",
    "た form plus ら: if, or when this happens."],
  temo: ["ても means even if. Take the て-form and add も: {雨|あめ}が{降|ふ}っても{行|い}きます, I'll go even if it rains. With adjectives: {高|たか}くても{買|か}います, I'll buy it even if it's expensive.",
    "て-form plus も: even if."],
  to_if: ["と after a dictionary form verb can mean whenever, or if. It's used when the second thing always follows the first, like a rule or a natural result. ボタンを{押|お}すと、ドアが{開|あ}きます: when you press the button, the door opens. The second part can't be a request or a wish.",
    "Dictionary form と: whenever this happens, that follows."],
  ba: ["ば is another way to say if. For most verbs, change the last u sound to e and add ば: {行|い}く becomes {行|い}けば. For い-adjectives, い becomes ければ: {安|やす}ければ, if it's cheap. It focuses on the condition: if this happens, then that.",
    "ば form: if."],
  nagara: ["ながら means while: one person doing two things at the same time. Take the verb stem, the part before ます, and add ながら. The main action comes last. {音楽|おんがく}を{聞|き}きながら{走|はし}ります: I run while listening to music.",
    "Verb stem plus ながら: while doing, at the same time."],
  hajimeru: ["Verb stem plus {始|はじ}める means start doing. {習|なら}います becomes {習|なら}い{始|はじ}めます, I start to learn. {始|はじ}める is a normal verb, so it changes for tense: {習|なら}い{始|はじ}めました, I started to learn.",
    "Verb stem plus {始|はじ}める: start doing."],
  toiu: ["と{言|い}います means is called, or say. A を B と{言|い}います means A is called B. {柔道|じゅうどう}の{服|ふく}を{柔道着|じゅうどうぎ}と{言|い}います: judo clothes are called judogi. Before a noun, という means called: {柔道|じゅうどう}という{武道|ぶどう}, a martial art called judo.",
    "B と{言|い}います: is called B. という: called."],
  passive: ["The passive tells us what was done to someone. For most verbs, change the last u sound to a and add れる: {投|な}げる becomes {投|な}げられる, to be thrown. The person who does it takes に: {先輩|せんぱい}に{投|な}げられました, I was thrown by a senior student. Japanese often uses the passive when something bad happens to you.",
    "Passive れる, られる: to be done to; the doer takes に."],
  proverb: ["This is a proverb, a set phrase from long ago, so the grammar is old-fashioned. {柔|じゅう}よく{剛|ごう}を{制|せい}す, softness overcomes hardness, comes from an old Chinese book on strategy and was a guiding idea of jujutsu. Kanō said it explains only part of judo, and made {精力善用|せいりょくぜんよう}, the best use of energy, his central principle instead. Just learn the proverb as a whole.",
    "A proverb: learn it as a set phrase."],
  hougaii: ["ほうがいいです gives advice: you'd better, you should. With the past た form: {休|やす}んだほうがいいです, you'd better rest. With the ない form: {無理|むり}しないほうがいいです, you'd better not push yourself.",
    "た form ほうがいい: you'd better. ない ほうがいい: you'd better not."],
  youni: ["ように means so that, or in order that. It shows the aim, usually something you can't directly control. Put a dictionary form or ない form before it: {倒|たお}れないように, so that you don't fall. {忘|わす}れないように{書|か}きます: I write it down so I don't forget.",
    "ように: so that. ないように: so as not to."],
  yasui: ["やすい and にくい go after a verb stem. やすい means easy to do: {読|よ}みやすい, easy to read. にくい means hard to do: {覚|おぼ}えにくい, hard to remember. The result works like an い-adjective.",
    "Stem plus やすい easy to do; stem plus にくい hard to do."],
  sugiru: ["すぎる means too much. Add it to a verb stem: {食|た}べすぎる, eat too much. Or to an adjective without its い: {近|ちか}すぎる, too close. すぎる is a verb, so it changes: {引|ひ}きすぎました, I pulled too much.",
    "Stem plus すぎる: too much."],
  tameni: ["ために means in order to. Put a dictionary form verb before it: {強|つよ}くなるために{練習|れんしゅう}します, I practise to become strong. With a noun and の, it means for the sake of: {試合|しあい}のために, for the match.",
    "Dictionary form ために: in order to. Noun のために: for."],
  potential: ["The potential form means can, or be able to. For る verbs, change る to られる: {食|た}べられる, can eat. For u verbs, change the last u sound to e and add る: {投|な}げる is already a る verb, but {泳|およ}ぐ becomes {泳|およ}げる, can swim. する becomes できる. The thing you can do often takes が.",
    "Potential form: can do. する becomes できる."],
  temiru: ["てみる means try doing, to see what happens. Take the て-form and add みる: {食|た}べてみます, I'll try eating it. やってみてください: please give it a try.",
    "て-form plus みる: try doing it."],
  sou: ["そう after a verb stem means looks like it's about to happen: {倒|たお}れそうです, it looks like it will fall. After an adjective without its い, it means looks: おいしそう, looks tasty. It's about what you can see, not what you heard.",
    "Stem plus そう: looks like it will happen."],
  teshimau: ["てしまう has two meanings. It can mean do something completely: {読|よ}んでしまいました, I read it all. Or it shows regret, when something happens that you didn't want: {負|ま}けてしまいました, I ended up losing. In speech it often shortens to ちゃう.",
    "て-form plus しまう: do completely, or end up doing, with regret."],
  naito: ["ないと means if you don't. It warns that something bad follows: {練習|れんしゅう}しないと、{勝|か}てません, if you don't practise, you can't win. On its own, ないと can also mean I have to, with the rest left unsaid.",
    "ない form と: if you don't, something follows."],
  baai: ["{場合|ばあい} means in the case of, or if. It's a little more formal than とき, and common in rules. {反則|はんそく}の{場合|ばあい}: in the case of a foul.",
    "{場合|ばあい}: in the case of."],
  densou: ["そうです after a plain form passes on information you heard: I hear that, they say that. {昔|むかし}は{強|つよ}かったそうです: they say he was strong long ago. Don't mix it up with the そう that means looks like, which goes after a stem.",
    "Plain form そうです: I hear that, they say."],
  youninaru: ["ようになる describes a change that happens gradually: come to do, or become able to. {泳|およ}げるようになりました: I became able to swim. With a negative, ないようになる means stop doing over time.",
    "ようになる: come to do, become able to."],
  teoku: ["ておく means do something in advance, to be ready, or leave something as it is. {予習|よしゅう}しておきます: I'll study ahead. In speech it often shortens to とく.",
    "て-form plus おく: do in advance."],
  causative: ["The causative means make someone do, or let someone do. For u verbs, change the last u sound to a and add せる: {走|はし}らせる, make someone run. For る verbs, add させる: {食|た}べさせる. The person made to act takes に or を.",
    "せる, させる: make or let someone do."],
  noni: ["のに means although, or even though, often with surprise or disappointment. {練習|れんしゅう}したのに、{負|ま}けました: even though I practised, I lost.",
    "のに: even though, with surprise."],
  zuni: ["ずに means without doing. Take the ない form and change ない to ず, then add に: {休|やす}まずに, without resting. It means the same as ないで, but sounds more written. する becomes せずに.",
    "ずに: without doing. する becomes せずに."],
  ba_hodo: ["ば, then ほど, means the more, the more. Repeat the verb: {練習|れんしゅう}すればするほど{上手|じょうず}になります, the more you practise, the better you get.",
    "ば … ほど: the more, the more."],
  hazu: ["はず means should be, or is expected to: something you are sure of from what you know. {先生|せんせい}は{来|く}るはずです: the teacher should come. はずがない means it can't be.",
    "はず: should be, expected."],
  volitional: ["The volitional form is the plain way to say let's: {行|い}こう, let's go. For る verbs, change る to よう: {食|た}べよう. With と{思|おも}います it means I think I'll, I intend to: {黒帯|くろおび}を{取|と}ろうと{思|おも}います, I intend to get a black belt.",
    "Volitional form: let's; with と{思|おも}う, I intend to."]
};

// ---- verb and adjective forms (tenses). Forms that belong to a grammar point use that note instead. ----
const FORM_G = { teiru:"teiru", teiru_pl:"teiru", teita:"teiru", tekudasai:"tekudasai", naide:"naidekudasai", mashou:"mashou",
  temoii:"temoii", tewaikenai:"tewaikenai", kute:"kute", masenka:"masenka", tai:"tai", nakereba:"nakereba", nakerebapast:"nakereba",
  tari:"tari", tekara:"tekara", hajime:"hajimeru", nagara:"nagara", ba:"ba", nakutemo:"nakutemoii", pass:"passive", passte:"passive",
  passpr:"passive", passpast:"passive", passdict:"passive", tara:"tara", tara_:"tara", yasui:"yasui", nikui:"yasui", sugiru:"sugiru",
  pot:"potential", potpr:"potential", potn:"potential", potprn:"potential", sou:"sou", naito:"naito", caus:"causative",
  causte:"causative", zuni:"zuni", temo:"temo", vol:"volitional", ku:"adverb", ni:"adverb" };
const FIRST_F = {
  jaarimasen: ["じゃありません is the negative of です: is not. {学生|がくせい}じゃありません, I'm not a student. In writing, or very politely, you'll also see ではありません, and in casual speech じゃない.",
    "じゃありません: is not."],
  pr: ["This verb has the polite ます ending. That's the non-past tense, which covers both the present and the future. {行|い}きます can mean I go, or I will go. Japanese has no separate future tense: words like {明日|あした}, tomorrow, make it clear.",
    "ます: the non-past, present or future."],
  pn: ["ません is the polite negative: change ます to ません. {食|た}べます, I eat, becomes {食|た}べません, I don't eat, or I won't eat. Like ます, it covers now and the future.",
    "ません: don't, won't."],
  pp: ["ました is the polite past tense. Change ます to ました: {行|い}きます becomes {行|い}きました, I went. This is how Japanese talks about anything that already happened.",
    "ました: the polite past, did."],
  ppn: ["ませんでした is the polite past negative: didn't. {行|い}きませんでした: I didn't go. It's just ません plus でした, the past of です.",
    "ませんでした: didn't."],
  cpast: ["でした is the past of です: was, or were. {黒帯|くろおび}でした: it was a black belt. Use it with nouns and な-adjectives. い-adjectives are different: they change their own ending to かった.",
    "でした: was, were."],
  katta: ["い-adjectives make their own past tense. Change the last い to かった: {安|やす}い, cheap, becomes {安|やす}かった, was cheap. Add です to be polite: {安|やす}かったです. Don't say {安|やす}いでした: that's a common mistake.",
    "い-adjective past: い becomes かった."],
  te: ["This is the て-form, one of the most useful verb forms. It doesn't show tense on its own. It links the verb to what comes next: and then, or to make patterns like てください and ています. The ending depends on the verb: {食|た}べる becomes {食|た}べて, {書|か}く becomes {書|か}いて, {読|よ}む becomes {読|よ}んで, and する becomes して.",
    "て-form: links to what follows; tense comes from the last verb."],
  jaarimasendeshita: ["じゃありませんでした is the past negative of です: was not. {好|す}きじゃありませんでした: I didn't like it. It's じゃありません plus でした.",
    "じゃありませんでした: was not."],
  copte: ["で here is the て-form of です. It joins a noun or a な-adjective to what follows, like and. きれいで{静|しず}かです: pretty and quiet. {学生|がくせい}で、{十五|じゅうご}さいです: I'm a student and fifteen years old.",
    "で, the て-form of です: and."],
  na: ["な joins a な-adjective to the noun after it: {有名|ゆうめい}な{柔道家|じゅうどうか}, a famous judoka. Without a noun after it, the adjective takes です instead: {有名|ゆうめい}です.",
    "な links a な-adjective to a noun."],
  past: ["This is the plain past, the た form. It means the same as ました, but it's the casual, or dictionary-style, version. {食|た}べた, ate. {行|い}った, went. It's also used inside longer sentences, before words like {後|あと}で and ことがある. It's made just like the て-form, with た instead of て.",
    "た form: plain past, made like the て-form."],
  nai: ["This is the plain negative, the ない form. {食|た}べない, don't eat. For u verbs, change the last u sound to a, and add ない: {行|い}く becomes {行|い}かない. The odd ones: する becomes しない, {来|く}る becomes {来|こ}ない, and ある becomes just ない. It's the base for patterns like ないでください and なければならない.",
    "ない form: plain negative. ある becomes ない."],
  dict: ["This verb is in the dictionary form, the plain basic form you'd find in a dictionary. It's the casual non-past: {食|た}べる, eat or will eat. It's used with friends, and inside longer sentences, before words like {前|まえ}に, こと and とき.",
    "Dictionary form: the plain non-past."],
  kunai: ["い-adjectives make their own negative. Change the last い to くない: {難|むずか}しい becomes {難|むずか}しくない, not difficult. Add です to be polite. いい, good, is irregular: よくない.",
    "い-adjective negative: い becomes くない."],
  stem: ["This is the ます-stem: the verb without ます. {習|なら}います gives {習|なら}い. On its own it can join two clauses in writing, like the て-form. It's also the base for many patterns: たい, ながら, やすい and {始|はじ}める.",
    "ます-stem: the verb without ます."],
  naidew: ["ないで after a verb means without doing: {寝|ね}ないで{勉強|べんきょう}しました, I studied without sleeping. With ください, it becomes a request: please don't.",
    "ないで: without doing."],
  nakatta: ["なかった is the plain past negative: didn't. Change ない to なかった: {行|い}かない becomes {行|い}かなかった, didn't go.",
    "なかった: plain didn't."]
};

// ---- small words without their own grammar point (lemma -> note) ----
const FIRST_W = {
  "よ": null, "ね": null,   // covered by neyo
  "ずつ": ["ずつ goes after a number and means each, or at a time. {一人|ひとり}ずつ: one person at a time. {少|すこ}しずつ: little by little.",
    "ずつ: each, at a time."],
  "や": ["や joins nouns like と, but the list is not complete: A や B means A and B, and things like that. Use と for a full list, and や for examples.",
    "や: and, among other things."],
  "なら": ["なら means if it's, or as for. It picks up what someone just mentioned: {柔道|じゅうどう}なら、{山田先生|やまだせんせい}がいいです, if it's judo, Yamada-sensei is the one.",
    "なら: if it's, as for."],
  "ので": ["ので means because, or so, like から, but it sounds softer and more polite. The reason comes first: {危|あぶ}ないので、{禁止|きんし}です, it's dangerous, so it's banned. After a noun or な-adjective, use なので.",
    "ので: because, softer than から."],
  "ばかり": ["ばかり means only, nothing but, often with a slight complaint: {投|な}げ{技|わざ}ばかり{練習|れんしゅう}します, he practises nothing but throws.",
    "ばかり: nothing but."],
  "など": ["など means and so on, or things like that. It goes at the end of a list: {投技|なげわざ}や{固技|かためわざ}など, throws, grappling and so on.",
    "など: and so on."],
  "でも:even": ["でも after a word means even: {子|こ}どもでもできます, even a child can do it.",
    "でも after a word: even."],
  "だ": ["だ is the plain, casual form of です. Friends and family use it, and it appears in quoted thoughts and inside longer sentences. {学生|がくせい}だ: I'm a student, said casually.",
    "だ: the casual です."],
  "に:adv": null,
  "と:if": null
};

// ---- judo words and people (lemma -> note) ----
const FIRST_T = {
  "道場": ["{道場|どうじょう} is a training hall for martial arts. {道|どう} means the way, and {場|じょう} means place, so a dōjō is literally a place of the way. You bow when you come in and when you leave, to show respect for the place and the people who train there.",
    "{道場|どうじょう}: a training hall, the place of the way."],
  "柔道": ["{柔道|じゅうどう} means the gentle way. {柔|じゅう} is soft or gentle, and {道|どう} is way, or path. It was founded in 1882 by Kanō Jigorō, who took the best of the old jujutsu schools, removed the most dangerous techniques, and made it safe to practise at full strength. The idea is to use your opponent's strength and balance, not just your own power.",
    "{柔道|じゅうどう}: the gentle way, founded by Kanō Jigorō in 1882."],
  "帯": ["{帯|おび} is the belt that holds your judo jacket closed. Its colour shows your grade. Beginners wear white, and the colours change as you pass gradings, up to brown. Black belt is the first dan grade.",
    "{帯|おび}: the belt; its colour shows your grade."],
  "道": ["{道|みち} means road or path, and when it's read どう, it means the way, a lifelong path of study. That's why so many Japanese arts end in どう: {柔道|じゅうどう}, {剣道|けんどう}, {茶道|さどう}, the way of tea.",
    "{道|みち}, {道|どう}: road, or the way."],
  "畳": ["{畳|たたみ} are the mats that cover the floor of a dōjō. Traditional tatami were made of rice straw; judo tatami today are firm foam that softens your falls. A room's size in Japan is often measured in tatami.",
    "{畳|たたみ}: the mats on the dōjō floor."],
  "受身": ["{受身|うけみ} means breakfall: how to fall safely. {受|う}ける is to receive, and {身|み} is the body. Beginners practise falling backwards, to the side and forwards, slapping the mat to spread the force. Good ukemi comes first, because you can't learn to throw until you can fall.",
    "{受身|うけみ}: breakfall, the art of falling safely."],
  "道着": ["{道着|どうぎ} is the training uniform: a thick cotton jacket, trousers and a belt. In judo it's also called {柔道着|じゅうどうぎ}. The jacket is strong because your partner grabs and pulls it.",
    "{道着|どうぎ}: the training uniform."],
  "技": ["{技|わざ} means technique. In judo names it's often the last part, like {足技|あしわざ}, foot techniques, or {寝技|ねわざ}, groundwork. When it follows another word it often sounds like ざ, as in waza.",
    "{技|わざ}: technique."],
  "柔術": ["{柔術|じゅうじゅつ} is the older Japanese art of fighting without weapons, from the samurai age. {術|じゅつ} means skill or art. There were many jujutsu schools, called {流|りゅう}, each with its own techniques. Judo grew out of them.",
    "{柔術|じゅうじゅつ}: the old unarmed fighting art that judo grew from."],
  "柔": ["{柔|じゅう} means soft, gentle or flexible. It's the first character of both {柔道|じゅうどう} and {柔術|じゅうじゅつ}. The idea is to give way to force, then use it.",
    "{柔|じゅう}: soft, gentle."],
  "武道": ["{武道|ぶどう} means the martial way. {武|ぶ} is military or martial, and {道|どう} is way. Budō covers judo, kendō, karate, aikidō and others, practised for character as well as fighting skill.",
    "{武道|ぶどう}: the martial ways, like judo and kendō."],
  "講道館": ["{講道館|こうどうかん} is the Kōdōkan, the home of judo in Tokyo, founded by Kanō Jigorō in 1882. The name means a hall for studying the way: {講|こう}, to study or lecture, {道|どう}, the way, and {館|かん}, a hall. It started in a small room at a temple and still sets judo's grades and official list of techniques.",
    "{講道館|こうどうかん}: the Kōdōkan, judo's home in Tokyo."],
  "崩し": ["{崩|くず}し means breaking your opponent's balance. It comes from {崩|くず}す, to break down. Before you throw, you pull or push so that their weight is on their toes or heels, and they can't stand firm. Kanō learned its importance from the Kitō-ryū school.",
    "{崩|くず}し: breaking the opponent's balance."],
  "作り": ["{作|つく}り means the set-up, or fitting in: putting your body in the right place for the throw, after breaking the opponent's balance. It comes from {作|つく}る, to make.",
    "{作|つく}り: the fit, getting into position."],
  "掛け": ["{掛|か}け is the moment of execution: completing the throw. Kanō taught that every throw has three stages: {崩|くず}し, breaking balance, {作|つく}り, fitting in, and {掛|か}け, throwing.",
    "{掛|か}け: executing the throw."],
  "投技": ["{投技|なげわざ} are throwing techniques. {投|な}げる is to throw. They're divided into standing throws, done with the hands, hips or feet, and sacrifice throws, where you fall to the mat yourself to throw your partner.",
    "{投技|なげわざ}: throwing techniques."],
  "固技": ["{固技|かためわざ} are grappling techniques, done on the ground. {固|かた}める means to fix or hold firm. There are three kinds: pins, which hold someone on their back, strangles, and armlocks.",
    "{固技|かためわざ}: grappling: pins, strangles and armlocks."],
  "手技": ["{手技|てわざ} are hand techniques: throws done mainly with the hands and arms, like {背負投|せおいなげ} and {体落|たいおとし}. {手|て} means hand.",
    "{手技|てわざ}: hand throws."],
  "試合": ["{試合|しあい} means a match, or a contest. {試|ため}す is to test and {合|あ}う is to meet, so it's a meeting to test each other. A judo contest is won with one clean throw or a pin, called ippon.",
    "{試合|しあい}: a match."],
  "抑込技": ["{抑込技|おさえこみわざ} are hold-downs, or pins. {抑|おさ}え{込|こ}む means to press down and hold. You hold your opponent on their back, and if you keep them there for twenty seconds in a contest, you win.",
    "{抑込技|おさえこみわざ}: pins, holding someone on their back."],
  "絞技": ["{絞技|しめわざ} are strangles. {絞|し}める literally means to squeeze or wring, as you wring out a towel; it doesn't say whether the blood or the breath is cut off. They press on the neck, usually with the collar of the jacket. Most are strangles: they press on the sides of the neck, on the arteries that carry blood to the brain. A choke, which presses on the windpipe at the front and stops the breath, is a different thing. In practice you tap twice, or say {参|まい}った, to give up, and your partner lets go at once.",
    "{絞技|しめわざ}: strangles; tap to give up."],
  "関節技": ["{関節技|かんせつわざ} are joint locks. {関節|かんせつ} means a joint. In judo contests, only the elbow may be locked, because it's the safest. Tap as soon as you feel it.",
    "{関節技|かんせつわざ}: joint locks; only the elbow in contests."],
  "一本": ["{一本|いっぽん} is the top score in judo, and wins the match at once. You get it for a clean, strong throw onto the back, for a twenty-second pin, or when your opponent gives up. {一|いっ} is one, and {本|ぽん} is a counter for long things, so it's literally one point.",
    "{一本|いっぽん}: the winning score."],
  "取": ["{取|とり} is the person who does the technique. It comes from {取|と}る, to take. In practice, tori and uke take turns.",
    "{取|とり}: the person doing the technique."],
  "受": ["{受|うけ} is the person who receives the technique: the one who is thrown, pinned or locked. It comes from {受|う}ける, to receive. A good uke helps their partner learn and falls safely.",
    "{受|うけ}: the person receiving the technique."],
  "得意技": ["{得意技|とくいわざ} is your favourite, or best, technique: your speciality. {得意|とくい} means good at, or strong point.",
    "{得意技|とくいわざ}: your best technique."],
  "返し技": ["{返|かえ}し{技|わざ} are counter techniques: you turn your opponent's attack back on them. {返|かえ}す means to return. In technique names it sounds like がえし.",
    "{返|かえ}し{技|わざ}: counters."],
  "腰技": ["{腰技|こしわざ} are hip techniques: throws where your hips lift or turn the opponent, like {大腰|おおごし}. {腰|こし} means hip, or lower back, and sounds like ごし in names.",
    "{腰技|こしわざ}: hip throws."],
  "足技": ["{足技|あしわざ} are foot and leg techniques: sweeps, reaps and hooks, like {出足払|であしはらい}. {足|あし} means foot or leg.",
    "{足技|あしわざ}: foot and leg throws."],
  "捨身技": ["{捨身技|すてみわざ} are sacrifice techniques. {捨|す}てる means to throw away, and {身|み} is the body: you give up your own standing position and fall, to throw your opponent. There are two kinds: falling straight back, and falling to the side.",
    "{捨身技|すてみわざ}: sacrifice throws."],
  "真捨身技": ["{真捨身技|ますてみわざ} are rear sacrifice techniques: you fall straight onto your back to throw, as in {巴投|ともえなげ}. {真|ま} means true, or straight.",
    "{真捨身技|ますてみわざ}: sacrifice throws falling straight back."],
  "横捨身技": ["{横捨身技|よこすてみわざ} are side sacrifice techniques: you fall onto your side to throw. {横|よこ} means side.",
    "{横捨身技|よこすてみわざ}: sacrifice throws falling to the side."],
  "黒帯": ["{黒帯|くろおび}, black belt, means you have reached first dan, {初段|しょだん}. Many people think it means you're an expert, but judo people say it means you have learned the basics, and your real study begins. Kanō Jigorō started the system of dan grades and black belts.",
    "{黒帯|くろおび}: black belt, first dan."],
  "反則": ["{反則|はんそく} means a foul: breaking a rule. Small fouls get a warning called {指導|しどう}; serious ones, like a dangerous technique, can lose you the match.",
    "{反則|はんそく}: a foul."],
  "禁止技": ["{禁止技|きんしわざ} are forbidden techniques: they're on the Kodokan list but banned in contests because they can injure, like {蟹挟|かにばさみ}, {河津掛|かわずがけ}, {胴絞|どうじめ} and {足緘|あしがらみ}.",
    "{禁止技|きんしわざ}: techniques banned in contests."],
  "寝技": ["{寝技|ねわざ} means groundwork: judo on the mat. {寝|ね}る is to lie down. It covers pins, strangles and armlocks, and turning your opponent over to get to them.",
    "{寝技|ねわざ}: groundwork."],
  "柔道家": ["{柔道家|じゅうどうか} means a judoka: someone who practises judo seriously. {家|か} after a word means a person who does it, like {画家|がか}, a painter.",
    "{柔道家|じゅうどうか}: a judoka."],
  "乱取": ["{乱取|らんど}り is free practice: both partners attack and defend freely, as in a match, but to learn rather than to win. {乱|らん} means free, or disorder, and {取|と}り means taking. Kanō made randori and kata, set forms, the two main ways of training.",
    "{乱取|らんど}り: free practice."],
  "立ち技": ["{立|た}ち{技|わざ} are standing techniques: throws done from standing. {立|た}つ is to stand. Its partner is {寝技|ねわざ}, groundwork.",
    "{立|た}ち{技|わざ}: standing techniques."],
  "高専柔道": ["{高専柔道|こうせんじゅうどう}, Kōsen judo, was the judo of the higher schools in Japan before the Second World War. Their contests allowed pulling an opponent straight into groundwork, so students became experts on the ground.",
    "{高専柔道|こうせんじゅうどう}: pre-war school judo, famous for groundwork."],
  "七帝柔道": ["{七帝柔道|ななていじゅうどう} is the groundwork-heavy judo still practised between seven old national universities in Japan. It keeps the Kōsen style alive.",
    "{七帝柔道|ななていじゅうどう}: university judo that keeps the Kōsen style."],
  "技有": ["{技|わざ}あり is the second-best score in judo, for a throw that's good but not quite ippon, or a shorter pin. {技|わざ}あり means there is technique. Two waza-ari make an ippon.",
    "{技|わざ}あり: a half point; two make ippon."],
  "抑込": ["{抑込|おさえこみ} is what the referee calls when a pin starts, and the clock begins. When the pinned person escapes, the referee calls {解|と}けた.",
    "{抑込|おさえこみ}: the referee's call when a pin starts."],
  "十段": ["{十段|じゅうだん} is tenth dan, the highest grade in judo. Only a handful of people in history have received it from the Kodokan.",
    "{十段|じゅうだん}: tenth dan, the highest grade."],
  "昇段": ["{昇段|しょうだん} means promotion to a higher dan grade. {昇|しょう} means to rise. {審査|しんさ}, the grading test, is how you get it.",
    "{昇段|しょうだん}: promotion in dan grade."],
  "参った": ["{参|まい}った means I give up. Saying it, or tapping twice, ends a strangle or armlock straight away. It's the most important safety rule in groundwork.",
    "{参|まい}った: I give up."],
  "嘉納治五郎": ["{嘉納治五郎|かのうじごろう}, Kanō Jigorō, lived from 1860 to 1938. He was a small young man who learned jujutsu to become strong. He founded judo and the Kōdōkan in 1882, and became a famous teacher and educator. He was also the first Asian member of the International Olympic Committee. His two big ideas were maximum efficiency, using energy in the best way, and mutual welfare and benefit, helping each other to improve.",
    "{嘉納治五郎|かのうじごろう}: Kanō Jigorō, the founder of judo."],
  "井上康生": ["{井上康生|いのうえこうせい}, Inoue Kōsei, is a real Japanese judo champion, born in 1978 in Miyazaki. In the year 2000 he won the Olympic gold medal in Sydney, in the under one hundred kilogram class, and he won every match there by ippon. He was also world champion three times, and was famous for a beautiful {内股|うちまた}. Later he became head coach of Japan's men's team. In our story, Kōsei's mother loved watching him, so she gave her son the same first name. The Kōsei in the story is invented.",
    "{井上康生|いのうえこうせい}: the Olympic champion Kōsei was named after."],
  "西郷四郎": ["{西郷四郎|さいごうしろう}, Saigō Shirō, was one of Kanō's first star students, small but incredibly agile. His special technique was {山嵐|やまあらし}. He was one of the Kōdōkan's four great early champions, and inspired the hero of a famous novel and film, Sugata Sanshirō.",
    "{西郷四郎|さいごうしろう}: Saigō Shirō, an early Kōdōkan star."],
  "三船久蔵": ["{三船久蔵|みふねきゅうぞう}, Mifune Kyūzō, was one of the greatest judo masters of the twentieth century and reached tenth dan. He was small, and famous for his skill and balance. His {隅落|すみおとし} looked so effortless that people called it {空気投|くうきなげ}, the air throw.",
    "{三船久蔵|みふねきゅうぞう}: Mifune Kyūzō, a tenth dan master."],
  "福田八之助": ["{福田八之助|ふくだはちのすけ} was Kanō's first jujutsu teacher, in the Tenjin Shin'yō-ryū school, which was strong in holds and strikes.",
    "{福田八之助|ふくだはちのすけ}: Kanō's first jujutsu teacher."],
  "磯正智": ["{磯正智|いそまさとも} was the head of the Tenjin Shin'yō-ryū school, and Kanō's second teacher, after Fukuda died.",
    "{磯正智|いそまさとも}: Kanō's second jujutsu teacher."],
  "飯久保恒年": ["{飯久保恒年|いいくぼつねとし} taught Kanō the Kitō-ryū style of jujutsu, which was strong in throws and in breaking balance. It shaped judo's throwing techniques.",
    "{飯久保恒年|いいくぼつねとし}: Kanō's Kitō-ryū teacher."],
  "永昌寺": ["{永昌寺|えいしょうじ} is a Buddhist temple in Tokyo where Kanō started the Kōdōkan in 1882, in a small room with a few mats. {寺|じ} means temple.",
    "{永昌寺|えいしょうじ}: the temple where the Kōdōkan began."],
  "田辺又右衛門": ["{田辺又右衛門|たなべまたえもん}, Tanabe Mataemon, was a master of the Fusen-ryū school of jujutsu, famous for groundwork. In the early days he beat Kōdōkan judoka on the ground, and that pushed the Kōdōkan to improve its own groundwork.",
    "{田辺又右衛門|たなべまたえもん}: a jujutsu groundwork master."],
  "不遷流": ["{不遷流|ふせんりゅう}, Fusen-ryū, is an old jujutsu school, famous for groundwork. {流|りゅう} means school, or style.",
    "{不遷流|ふせんりゅう}: a jujutsu school strong in groundwork."]
};

// ---- the 100 Kodokan techniques: the parts of each name (with the sound they have in names) ----
const TECH_PART = {
  "背負":["せおい","carry on your back"], "投":["なげ","throw"], "体":["たい","body"], "落":["おとし","drop"],
  "大":["おお","big, or major"], "腰":["こし","hip"], "払":["はらい","sweep"], "外":["そと","outside"], "刈":["かり","reap, like cutting grass"],
  "内":["うち","inside"], "小":["こ","small, or minor"], "出足":["であし","the advancing foot"], "股":["また","thigh"],
  "巴":["ともえ","a swirling circle"], "袈裟":["けさ","a Buddhist monk's sash, worn across the chest"], "固":["かため","hold, or lock"],
  "横":["よこ","side"], "四方":["しほう","four directions"], "上":["かみ","upper, the top"], "縦":["たて","lengthways"],
  "裸":["はだか","naked, without the jacket"], "絞":["しめ","squeeze, strangle"], "送":["おくり","send, or slide"], "襟":["えり","collar"],
  "腕":["うで","arm"], "挫":["ひしぎ","crush"], "十字":["じゅうじ","cross"], "緘":["からみ","entangle"], "一本":["いっぽん","one, here meaning one arm"],
  "肩":["かた","shoulder"], "車":["くるま","wheel"], "掬":["すくい","scoop"], "帯":["おび","belt"], "浮":["うき","float"],
  "隅":["すみ","corner"], "山":["やま","mountain"], "嵐":["あらし","storm"], "取":["とり","grab"], "返":["かえし","reversal, or counter"],
  "双手":["もろて","both hands"], "朽木":["くちき","a rotten tree"], "倒":["たおし","topple"], "踵":["きびす","heel"], "すかし":["すかし","slip past, dodge"],
  "釣込":["つりこみ","lift and pull in"], "袖":["そで","sleeve"], "釣":["つり","lift"], "跳":["はね","spring"], "移":["うつり","shift"],
  "後":["うしろ","behind, back"], "膝":["ひざ","knee"], "支":["ささえ","prop, block"], "足":["あし","foot, or leg"], "掛":["かけ","hook"],
  "燕":["つばめ","a swallow, the bird"], "引込":["ひきこみ","pull in"], "俵":["たわら","a straw rice bale"], "裏":["うら","back, reverse side"],
  "谷":["たに","valley"], "巻込":["まきこみ","wrap around"], "技":["わざ","technique"], "分":["わかれ","separate"], "抱":["だき","hug"],
  "蟹":["かに","crab"], "挟":["はさみ","scissors, pinch"], "河津":["かわず","Kawazu, the name of a twelfth-century warrior famous in sumō stories"],
  "崩":["くずれ","broken, or modified"], "並":["なみ","normal"], "逆":["ぎゃく","reverse"], "片":["かた","one side, single"], "羽":["は","wing"],
  "手":["て","hand"], "両手":["りょうて","both hands"], "突込":["つっこみ","thrust in"], "三角":["さんかく","triangle"], "胴":["どう","trunk, the body"],
  "腋":["わき","armpit"], "腹":["はら","stomach"], "脚":["あし","leg"]
};
// Where each technique comes from. Gokyō groups from the Kōdōkan list; the rest as noted.
const TECH_GOKYO = [
  ["出足払","膝車","支釣込足","浮腰","大外刈","大腰","大内刈","背負投"],
  ["小外刈","小内刈","腰車","釣込腰","送足払","体落","払腰","内股"],
  ["小外掛","釣腰","横落","足車","跳腰","払釣込足","巴投","肩車"],
  ["隅返","谷落","跳巻込","掬投","移腰","大車","外巻込","浮落"],
  ["大外車","浮技","横分","横車","後腰","裏投","隅落","横掛"]];
const TECH_OLD = ["帯落","背負落","山嵐","大外落","抱分","引込返","俵返","内巻込"];
const TECH_2017 = ["浮固","裏固","後袈裟固"];
const TECH_BANNED = ["蟹挟","河津掛","胴絞","足緘"];
const TECH_EXTRA = {
  "山嵐": "It was the special technique of Saigō Shirō, one of the Kōdōkan's first stars.",
  "隅落": "Mifune Kyūzō did it so lightly that people called it {空気投|くうきなげ}, the air throw.",
  "内股": "It's one of the most popular throws in contests. The champion Inoue Kōsei was famous for it.",
  "背負投": "It's one of the most famous judo throws, and a favourite of smaller players.",
  "一本背負投": "Here {一本|いっぽん} means one arm, not the winning score.",
  "巴投": "{巴|ともえ} is a swirling comma-shaped pattern, like the circle your partner makes flying over you.",
  "燕返": "The name comes from the way a swallow turns sharply in the air.",
  "朽木倒": "You pull your partner's leg so they fall stiffly, like a rotten tree.",
  "俵返": "You lift your partner like a heavy straw bale of rice.",
  "袈裟固": "You hold your partner diagonally across the chest, like a monk's sash.",
  "腕挫十字固": "It's the most common armlock in contests: your legs and their arm make a cross."
};
const TECH_DAKU = { "か":"が","き":"ぎ","く":"ぐ","け":"げ","こ":"ご","さ":"ざ","し":"じ","す":"ず","せ":"ぜ","そ":"ぞ","た":"だ","ち":"ぢ","つ":"づ","て":"で","と":"ど","は":"ば","ひ":"び","ふ":"ぶ","へ":"べ","ほ":"ぼ" };

function firstTechNote(name){
  const e = explainLex(name); if (!e) return null;
  const reading = e[0], gloss = e[1];
  const block = JUDO_DOC.find(b => b.tech && b.tech.replace(EXPLAIN_RUBY, "$1") === name);
  const cat = block ? block.cat.replace(/\s*—.*$/, "").split(" · ") : ["", ""];
  cat[1] = (cat[1] || "").replace("/", " and ").replace(" (counter)", ", a counter");
  // Split the name into its parts, longest match first.
  const parts = []; let rest = name;
  while (rest){
    const k = Object.keys(TECH_PART).filter(p => rest.startsWith(p)).sort((a, b) => b.length - a.length)[0];
    if (!k) return null;
    parts.push(k); rest = rest.slice(k.length);
  }
  let left = reading;
  const said = parts.map((p, i) => {
    let [r, m] = TECH_PART[p];
    const soft = (TECH_DAKU[r[0]] || r[0]) + r.slice(1);
    let note = "";
    if (left.startsWith(r)) left = left.slice(r.length);
    else if (left.startsWith(soft)){ left = left.slice(soft.length); note = `, which sounds like ${soft} here`; }
    else if (r.endsWith("い") && left.startsWith(r.slice(0, -1))){ left = left.slice(r.length - 1); }
    return `{${p}|${r}}, ${m}${note}`;
  });
  const g = TECH_GOKYO.findIndex(l => l.includes(name));
  const where = g >= 0 ? `It's one of the forty throws of the Gokyō, the Kōdōkan's main teaching list from 1895, revised in 1920. It's in group ${["one", "two", "three", "four", "five"][g]}.`
    : TECH_OLD.includes(name) ? "It was in Kanō's first list of throws in 1895, was left out in 1920, and was later brought back as an official Kōdōkan technique."
    : TECH_2017.includes(name) ? "It was added to the Kōdōkan's official list in 2017."
    : /技/.test(cat[0]) && /抑込|絞|関節/.test(cat[0]) ? "It's on the Kōdōkan's official list of grappling techniques."
    : "It's one of the newer throws the Kōdōkan added to its official list, after the Gokyō.";
  const banned = TECH_BANNED.includes(name) ? " It's forbidden in contests, because it can cause injuries." : "";
  const extra = TECH_EXTRA[name] ? " " + TECH_EXTRA[name] : "";
  const catJa = cat[0], catEn = cat[1] || "";
  const detail = `{${name}|${reading}}: the name is made of ${parts.length > 1 ? "these parts" : "one part"}: ${said.join("; ")}. Put together, it means ${gloss}. It's a${/^[aeiou]/i.test(catEn) ? "n" : ""} ${catEn}, ${catJa}. ${where}${banned}${extra}`;
  return [detail, `{${name}|${reading}}: ${gloss}.`];
}

// ---- which notes a sentence introduces ----
function firstSpoken(text){ return text.replace(EXPLAIN_RUBY, "$2"); }
let FIRST_TECH_CACHE = {};
function firstNote(key){
  const [kind, k] = [key[0], key.slice(2)];
  if (kind === "g") return FIRST_G[k] || null;
  if (kind === "f") return FIRST_F[k] || null;
  if (kind === "w") return FIRST_W[k] || null;
  if (kind === "t") return FIRST_T[k] || null;
  if (kind === "x") return (FIRST_TECH_CACHE[k] ??= firstTechNote(k));
  return null;
}
// toks: [{lemma, form, g}] -> note keys in the order they appear (only ones that have a note).
function firstKeysOf(toks){
  const out = [];
  const add = k => { if (!out.includes(k) && firstNote(k)) out.push(k); };
  toks.forEach((t, i) => {
    const e = explainLex(t.lemma) || [];
    if (e[2] === "technique") add("x:" + t.lemma);
    if (FIRST_T[t.lemma]) add("t:" + t.lemma);
    if (FIRST_W[t.lemma]) add("w:" + t.lemma);
    const prev = toks[i - 1], nx = toks[i + 1];
    [...(t.g || []), ...(e[4] || [])].forEach(k => {
      if (k === "maeni" && !(nx && nx.lemma === "に" && prev && (prev.form === "dict" || prev.lemma === "の"))) return;
      if (k === "atode" && !(nx && nx.lemma === "で" && prev && (prev.form === "past" || prev.lemma === "の"))) return;
      if (k === "kara_made" && !toks.some(x => x.lemma === "まで")) return;
      add("g:" + k);
    });
    if (t.form) add(FORM_G[t.form] ? "g:" + FORM_G[t.form] : "f:" + t.form);
  });
  return out;
}
// Every line of text the notes can say (for the recordings).
function firstAllLines(){
  const lines = [FIRST_INTRO, FIRST_WHAT, FIRST_REVIEW];
  for (const tab of [FIRST_G, FIRST_F, FIRST_W, FIRST_T]) for (const v of Object.values(tab)) if (v) lines.push(...v);
  for (const b of JUDO_DOC) if (b.tech){ const n = firstNote("x:" + b.tech.replace(EXPLAIN_RUBY, "$1")); if (n) lines.push(...n); }
  return [...new Set(lines)];
}
