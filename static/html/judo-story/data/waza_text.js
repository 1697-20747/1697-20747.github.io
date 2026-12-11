// ===== Part 2 · 講道館の百の技 (the Kodokan's 100 techniques) =====
// Source files in data/waza/ are joined into data/waza_text.js by build_waza.sh.
// Loaded after judo_text.js, judo_lex.js and kanji_extra.js: adds verb forms, grammar,
// vocabulary and kanji, then pushes the new chapters onto JUDO_DOC.
// All techniques are described for a right-handed grip (右組み): tori's right hand on uke's
// left lapel (釣手), left hand on uke's right sleeve (引手).

const K = "{康生|こうせい}", S = "{山田先生|やまだせんせい}";
// Adds dictionary entries without overwriting ones an earlier chapter already defined.
function addLex(o){ Object.entries(o).forEach(([k, v]) => { if (!(k in LEXJ)) LEXJ[k] = v; }); }
function addKanji(src){
  src.trim().split("\n").forEach(l => {
    const [k, on, kun, m, lv] = l.split("|");
    if (!KANJI_EXTRA.has(k)) KANJI_EXTRA.set(k, [k, on, kun, m, lv]);
  });
}

Object.assign(FORMS_J, {
  pot:"potential form (can …)", potn:"potential negative (can't …)", potpr:"potential, polite (〜られます / 〜えます: can …)",
  potprn:"potential, polite negative (can't …)",
  yasui:"stem + やすい (easy to …)", nikui:"stem + にくい (hard to …)", sugiru:"stem + すぎる (too …, … too much)",
  sugite:"stem + すぎて (too …, and so …)", sou:"stem + そう (looks like / about to …)",
  naito:"〜ないと (if you don't …)", caus:"causative (make / let someone …)", causte:"causative て-form",
  zuni:"〜ずに (without …ing)", vol:"volitional (let's … / I'll …)", stem:"ます-stem (joins to what follows)",
  nakatta:"plain past negative (〜なかった)", teiru_pl:"plain 〜ている (is …ing / is in a state)",
  passpr:"passive, polite present (is …ed)", passdict:"passive, plain (is …ed)", passte_:"passive て-form",
  tara_:"〜たら (if / when …)", naidew:"〜ないで (without …ing)"
});

GRAMMAR_N.push(
 {k:"hougaii", lv:"N4", t:"〜たほうがいい・〜ないほうがいい", g:"you'd better … / better not …",
  e:"Advice. Plain past + ほうがいい: 練習したほうがいい = you'd better practise. For “better not”, use the plain negative: 強く握らないほうがいい.",
  ex:[["{受身|うけみ}を{練習|れんしゅう}したほうがいいです。","You'd better practise breakfalls."],["{強|つよ}く{握|にぎ}らないほうがいいです。","Better not to grip hard."]]},
 {k:"youni", lv:"N4", t:"〜ように", g:"so that … / in such a way that …",
  e:"Dictionary or ない form + ように says what you are aiming for: 倒れないように = so that you don't fall. Different subject from the main verb is fine.",
  ex:[["{受|うけ}が{前|まえ}に{倒|たお}れるように{引|ひ}きます。","Pull so that uke falls forward."],["{頭|あたま}を{打|う}たないように{気|き}をつけます。","Be careful not to hit your head."]]},
 {k:"yasui", lv:"N4", t:"stem + やすい・にくい", g:"easy to … / hard to …",
  e:"Take the ます-stem (投げます → 投げ) and add やすい or にくい. The result is an い-adjective: 投げやすい, 投げにくくない.",
  ex:[["この{技|わざ}は{覚|おぼ}えやすいです。","This technique is easy to learn."],["{大|おお}きい{人|ひと}は{投|な}げにくいです。","Big people are hard to throw."]]},
 {k:"sugiru", lv:"N4", t:"〜すぎる", g:"too … / … too much",
  e:"ます-stem + すぎる (引きすぎる = pull too much); い-adjective minus い + すぎる (近すぎる = too close); な-adjective + すぎる. It conjugates like a る-verb: すぎます, すぎて, すぎないように.",
  ex:[["{腰|こし}が{高|たか}すぎます。","Your hips are too high."],["{強|つよ}く{引|ひ}きすぎないでください。","Don't pull too hard."]]},
 {k:"tameni", lv:"N4", t:"〜ために", g:"in order to … / for …",
  e:"Dictionary form + ために = in order to; noun + のために = for the sake of. The subject of both parts is the same person.",
  ex:[["{崩|くず}すために、{引手|ひきて}を{引|ひ}きます。","You pull with the hikite in order to break balance."],["{試合|しあい}のために{練習|れんしゅう}します。","I practise for the tournament."]]},
 {k:"potential", lv:"N4", t:"Potential form (can …)", g:"can … / be able to …",
  e:"う-verbs: u → e + る (投げる is a る-verb; 使う → 使える, 刈る → 刈れる). る-verbs: る → られる (投げる → 投げられる, 見る → 見られる). する → できる, 来る → 来られる. The object is often marked with が.",
  ex:[["{小|ちい}さい{人|ひと}も{大|おお}きい{人|ひと}を{投|な}げられます。","Small people can throw big people too."],["まだ{足|あし}が{上手|じょうず}に{使|つか}えません。","I can't use my legs well yet."]]},
 {k:"temiru", lv:"N4", t:"〜てみる", g:"try …ing (and see)",
  e:"て-form + みる: do something to see what it's like. みる here is written in hiragana. 〜てみてください = please try …",
  ex:[["{一度|いちど}やってみます。","I'll give it a try."],["{足|あし}を{払|はら}ってみてください。","Try sweeping the foot."]]},
 {k:"sou", lv:"N4", t:"stem + そう", g:"looks like … / about to …",
  e:"ます-stem + そう: 倒れそう = looks about to fall. い-adjective minus い + そう: 重そう = looks heavy. Exception: いい → よさそう.",
  ex:[["{受|うけ}が{前|まえ}に{倒|たお}れそうになります。","Uke is about to fall forward."],["この{技|わざ}はむずかしそうです。","This technique looks difficult."]]},
 {k:"teshimau", lv:"N4", t:"〜てしまう", g:"end up … / … completely (often with regret)",
  e:"て-form + しまう. 倒れてしまう = end up falling (you didn't want to). Casual: 〜ちゃう.",
  ex:[["{自分|じぶん}も{倒|たお}れてしまいます。","You end up falling too."],["{技|わざ}を{忘|わす}れてしまいました。","I've forgotten the technique."]]},
 {k:"naito", lv:"N4", t:"〜ないと", g:"if you don't … (something bad happens)",
  e:"ない form + と: 崩さないと、投げられません = if you don't break balance, you can't throw. On its own at the end of a sentence it means “I must …”.",
  ex:[["{崩|くず}さないと、{技|わざ}は{掛|か}かりません。","If you don't break balance, the technique won't work."]]},
 {k:"baai", lv:"N4", t:"〜場合(は)", g:"in the case of … / if …",
  e:"Noun + の場合, or a plain-form verb + 場合: 試合の場合 = in a match; 相手が逃げた場合 = if the opponent escapes. A little more formal than 〜とき.",
  ex:[["{試合|しあい}の{場合|ばあい}は、この{技|わざ}を{使|つか}ってはいけません。","In a match, you must not use this technique."]]},
 {k:"densou", lv:"N4", t:"〜そうです (hearsay)", g:"I hear that … / they say …",
  e:"Plain form + そうです passes on something you heard or read: 弱かったそうです = I hear he was weak. Don't mix it up with stem + そう (looks like): 倒れそうです = looks about to fall; 倒れるそうです = I hear it will fall. 〜と言われています (it is said that …) is similar.",
  ex:[["{嘉納|かのう}{先生|せんせい}は{体|からだ}が{小|ちい}さかったそうです。","They say Kanō-sensei was small."],["{明日|あした}は{雨|あめ}だそうです。","I hear it will rain tomorrow."]]},
 {k:"youninaru", lv:"N4", t:"〜ようになる", g:"come to … / become able to …",
  e:"Dictionary form (often a potential verb or できる) + ようになる describes a change that happened over time: 寝技ができるようになりました = I became able to do groundwork. For a change to “not”, use 〜なくなる.",
  ex:[["{毎日|まいにち}{練習|れんしゅう}して、{寝技|ねわざ}ができるようになりました。","I practised every day and became able to do groundwork."],["{日本語|にほんご}が{読|よ}めるようになりたいです。","I want to become able to read Japanese."]]},
 {k:"teoku", lv:"N4", t:"〜ておく", g:"do … in advance / leave … as it is",
  e:"て-form + おく (おく in hiragana): 準備しておく = prepare beforehand; 腕を伸ばしておく = keep the arm straight.",
  ex:[["{先|さき}に{帯|おび}を{持|も}っておきます。","Take hold of the belt first (in advance)."]]},
 {k:"causative", lv:"N4", t:"Causative 〜せる・〜させる", g:"make / let someone …",
  e:"う-verbs: u → a + せる (歩く → 歩かせる, 立つ → 立たせる). る-verbs: る → させる (逃げる → 逃げさせる). する → させる, 来る → 来させる. 受を逃げさせない = don't let uke escape.",
  ex:[["{相手|あいて}を{逃|に}げさせないでください。","Don't let the opponent escape."],["{先生|せんせい}は{受|うけ}を{立|た}たせました。","Sensei made uke stand up."]]},
 {k:"noni", lv:"N4", t:"〜のに", g:"although … / even though …",
  e:"Plain form + のに (だ becomes な after nouns and な-adjectives): 小さいのに強い = strong though small. Often shows surprise or frustration.",
  ex:[["{力|ちから}を{入|い}れたのに、{絞|し}まりません。","Even though I used force, the strangle doesn't tighten."]]},
 {k:"zuni", lv:"N3", t:"〜ずに", g:"without …ing",
  e:"ない form minus ない + ずに: 力を使わずに = without using strength. する → せずに. Same meaning as 〜ないで, a little more written.",
  ex:[["{力|ちから}を{使|つか}わずに{投|な}げます。","Throw without using strength."]]},
 {k:"ba_hodo", lv:"N3", t:"〜ば〜ほど", g:"the more …, the more …",
  e:"Say the verb twice: ば form + dictionary form + ほど. 練習すればするほど上手になる = the more you practise, the better you get. い-adjectives: 近ければ近いほど.",
  ex:[["{練習|れんしゅう}すればするほど、{上手|じょうず}になります。","The more you practise, the better you get."]]},
 {k:"hazu", lv:"N4", t:"〜はず", g:"should … / is expected to …",
  e:"Plain form + はずです: something you expect from what you know. 痛いはずです = it ought to hurt. Noun + のはず.",
  ex:[["{受|うけ}はすぐ{参|まい}ったをするはずです。","Uke should tap out right away."]]},
 {k:"volitional", lv:"N4", t:"Volitional 〜(よ)う・〜(よ)うと思う", g:"let's … / I think I'll …",
  e:"う-verbs: u → ō (習う → 習おう). る-verbs: る → よう (続ける → 続けよう). する → しよう, 来る → 来よう. + と思います = I'm thinking of …ing.",
  ex:[["{明日|あした}も{練習|れんしゅう}しよう。","Let's practise tomorrow too."],["{黒帯|くろおび}を{取|と}ろうと{思|おも}います。","I'm going to try for my black belt."]]}
);

// ---------- Chapter 14 · intro: tori & uke, grip, stance, kuzushi, body parts ----------
Object.assign(LEXJ, {
 "ずつ":["","each, … at a time","particle","一つずつ = one at a time; 少しずつ = little by little.",[]],
 "毎回":["まいかい","every time","n","",[]],
 "説明する":["せつめいする","to explain","vs","",[]],
 "何でも":["なんでも","anything (at all)","pronoun","",[]],
 "掛ける":["かける","to apply (a technique), to hook","v1","技を掛ける = attack with a technique. 掛け is its noun.",[]],
 "受ける":["うける","to receive","v1","",[]],
 "取":["とり","tori — the one who does the technique","n","From 取る, take. In kata and teaching, tori throws and uke is thrown.",[]],
 "受":["うけ","uke — the one who receives the technique","n","From 受ける, receive. Uke takes the fall (受身).",[]],
 "右組み":["みぎぐみ","right-handed grip","n","Right hand on the opponent's left lapel, left hand on their right sleeve.",[]],
 "左組み":["ひだりぐみ","left-handed grip","n","",[]],
 "左手":["ひだりて","left hand","n","",[]],
 "釣手":["つりて","tsurite — the lifting hand (on the lapel)","n","釣る = to fish, lift up. For a right-handed grip, the right hand.",[]],
 "引手":["ひきて","hikite — the pulling hand (on the sleeve)","n","引く = pull. For a right-handed grip, the left hand.",[]],
 "袖":["そで","sleeve","n","",[]],
 "高さ":["たかさ","height","n","高い + さ makes a noun.",[]],
 "小指":["こゆび","little finger","n","",[]],
 "薬指":["くすりゆび","ring finger","n","Literally “medicine finger”.",[]],
 "握る":["にぎる","to grip, grasp","v5","",[]],
 "立ち方":["たちかた","way of standing, stance","n","立つ + 方 (way of …).",[]],
 "自然体":["しぜんたい","shizentai — natural posture","n","Feet about shoulder-width apart, body upright and relaxed.",[]],
 "右自然体":["みぎしぜんたい","right natural posture","n","Shizentai with the right foot a little forward.",[]],
 "幅":["はば","width","n","肩の幅 = shoulder width.",[]],
 "開く:ひらく":["ひらく","to open, spread (the feet)","v5","Read ひらく here. (開く read あく means “to come open”.)",[]],
 "八方":["はっぽう","all eight directions","n","八方の崩し = kuzushi in eight directions.",[]],
 "方向":["ほうこう","direction","n","",[]],
 "右横":["みぎよこ","right side","n","",[]],
 "左横":["ひだりよこ","left side","n","",[]],
 "隅":["すみ","corner","n","In judo, one of the four diagonal directions.",[]],
 "右前隅":["みぎまえすみ","right front corner","n","Uke's right front diagonal.",[]],
 "左前隅":["ひだりまえすみ","left front corner","n","",[]],
 "右後隅":["みぎうしろすみ","right back corner","n","Uke's right rear diagonal.",[]],
 "左後隅":["ひだりうしろすみ","left back corner","n","",[]],
 "名前":["なまえ","name","n","",[]],
 "裏":["うら","back, reverse side; sole (of the foot)","n","足の裏 = sole of the foot; 膝の裏 = back of the knee.",[]],
 "手首":["てくび","wrist","n","",[]],
 "手の平":["てのひら","palm of the hand","n","Also written 掌.",[]],
 "指":["ゆび","finger, toe","n","",[]],
 "親指":["おやゆび","thumb","n","Literally “parent finger”.",[]],
 "人差し指":["ひとさしゆび","index finger","n","",[]],
 "中指":["なかゆび","middle finger","n","",[]],
 "脇":["わき","armpit, side of the body","n","The hollow under the arm. 脇を締める = keep your elbows in.",[]],
 "太もも":["ふともも","thigh","n","",[]],
 "膝":["ひざ","knee","n","",[]],
 "すね":["","shin","n","Also written 脛.",[]],
 "ふくらはぎ":["","calf (of the leg)","n","",[]],
 "足首":["あしくび","ankle","n","",[]],
 "踵":["かかと","heel","n","",[]],
 "甲":["こう","back (of the hand), instep (of the foot)","n","足の甲 = instep; 手の甲 = back of the hand.",[]],
 "つま先":["つまさき","tips of the toes","n","",[]],
 "内もも":["うちもも","inner thigh","n","内 (inside) + もも (thigh).",[]],
 "脚":["あし","leg","n","The whole leg. In judo names, 足 is used for the leg too.",[]],
 "前襟":["まええり","front of the lapel","n","",[]],
 "横襟":["よこえり","side of the collar","n","",[]],
 "奥襟":["おくえり","back of the collar","n","Behind the neck.",[]],
 "袖口":["そでぐち","cuff, end of the sleeve","n","",[]],
 "横帯":["よこおび","side of the belt","n","",[]],
 "覚える":["おぼえる","to learn, memorise","v1","",[]],
 "では":["","well then","conj","",[]],
 "最初":["さいしょ","first, the beginning","n","",[]],
 "硬い":["かたい","hard, stiff","i-adj","",[]],
 "一度":["いちど","once; 一度に = all at once","n","",[]]
});
addKanji(`
取|シュ|と.る|take; (judo) tori|N4
受|ジュ|う.ける|receive; (judo) uke|N3
組|ソ|く.む|group, grip|N4
釣|チョウ|つ.る|fish, lift up|N2
袖|シュウ|そで|sleeve|N1
握|アク|にぎ.る|grip|N2
幅|フク|はば|width|N2
隅|グウ|すみ|corner|N2
裏|リ|うら|back, reverse|N3
首|シュ|くび|neck|N3
指|シ|ゆび・さ.す|finger; point|N3
親|シン|おや・した.しい|parent; intimate|N4
差|サ|さ.す|difference; point|N3
脇|キョウ|わき|armpit, side|N1
膝|シツ|ひざ|knee|N1
踵|ショウ|かかと・きびす|heel|N1
甲|コウ|—|shell; back (of hand/foot)|N1
脚|キャク|あし|leg|N2
奥|オウ|おく|inner part, back|N3
覚|カク|おぼ.える|memorise|N4
説|セツ|と.く|explain|N3
明|メイ|あか.るい|bright, clear|N4
毎|マイ|ごと|every|N5
薬|ヤク|くすり|medicine|N3
硬|コウ|かた.い|hard, stiff|N2
然|ゼン・ネン|—|so; nature (自然)|N3
肘|チュウ|ひじ|elbow|N1
平|ヘイ・ビョウ|たい.ら・ひら|flat, level; palm (手の平)|N3
`);

JUDO_DOC.push(
 {h:"{第十四章|だいじゅうよんしょう}　{百|ひゃく}の{技|わざ}", en:"Chapter 14 · A hundred techniques", lv:"N4 · 〜たほうがいい", part:"Part 2 · The Kodokan's 100 techniques"},
 {p:[
  ["{試合|しあい} の {後|あと} 、 わたし は {毎日|まいにち} {道場|どうじょう} に {行|い}きました/行く/pp 。","After the tournament I went to the dōjō every day."],
  ["もっと {強|つよ}く/強い/ku/naru なりたかった/なる/tai です 。","I wanted to get stronger."],
  ["{練習|れんしゅう} の {後|あと} 、 {山田|やまだ} {先生|せんせい} に {聞|き}きました/聞く/pp 。","After practice I asked Yamada-sensei."]
 ]},
 {dlg:[
  [K,"{先生|せんせい} 、 {講道館|こうどうかん} の {百|ひゃく} の {技|わざ} を {全部|ぜんぶ} {習|なら}いたい/習う/tai です 。","Sensei, I want to learn all hundred Kōdōkan techniques."],
  [S,"{全部|ぜんぶ} です か 。 いい です よ 。 {一|ひと}つ/一つ ずつ {教|おし}えます/教える/pr 。","All of them? Fine. I'll teach you one at a time."],
  [S,"{毎回|まいかい} 、 {一|ひと}つ/一つ の {技|わざ} を ゆっくり {説明|せつめい}します/説明する/pr 。","Each time I'll explain one technique, slowly."],
  [S,"わからない/わかる/nai/toki とき は 、 {何|なん}でも/何でも {聞|き}いてください/聞く/tekudasai/tekudasai 。","When you don't understand, ask me anything."],
  [K,"ありがとうございます 。 よろしくお{願|ねが}いします/よろしくお願いします 。","Thank you. I'm in your hands."]
 ]},
 {title:"{取|とり}と{受|うけ} · Tori and uke", dlg:[
  [K,"{先生|せんせい} 、 {投|な}げる/投げる/dict/clause {人|ひと} は {何|なん}/何 と {言|い}います/言う/pr/toiu か 。","Sensei, what do you call the person who throws?"],
  [S,"{技|わざ} を {掛|か}ける/掛ける/dict/clause {人|ひと} を 「 {取|とり}/取 」 と {言|い}います/言う/pr/toiu 。","The person who applies the technique is called tori."],
  [S,"{技|わざ} を {受|う}ける/受ける/dict/clause {人|ひと} を 「 {受|うけ}/受 」 と {言|い}います/言う/pr/toiu 。","The person who receives the technique is called uke."],
  [K,"わたし は いつも {受|うけ}/受 でした/です/cpast ね 。","I've always been uke, haven't I."],
  [S,"{今日|きょう} から は {康生|こうせい} も {取|とり}/取 です よ 。","From today, you're tori too."]
 ]},
 {title:"{組|く}み{方|かた} · How to grip", dlg:[
  [K,"{相手|あいて} の どこ を {持|も}ちます/持つ/pr か 。","Where do I hold my opponent?"],
  [S,"{技|わざ} は {全部|ぜんぶ} 「 {右組|みぎぐ}み/右組み 」 で {説明|せつめい}します/説明する/pr 。","I'll explain every technique with a right-handed grip."],
  [S,"{右手|みぎて} で {相手|あいて} の {左|ひだり} の {襟|えり} を {持|も}ちます/持つ/pr 。 この {手|て} を 「 {釣手|つりて} 」 と {言|い}います/言う/pr/toiu 。","Your right hand holds the opponent's left lapel. This hand is called tsurite."],
  [S,"{左手|ひだりて} で {相手|あいて} の {右|みぎ} の {袖|そで} を {持|も}ちます/持つ/pr 。 この {手|て} を 「 {引手|ひきて} 」 と {言|い}います/言う/pr/toiu 。","Your left hand holds the opponent's right sleeve. This hand is called hikite."],
  [S,"{袖|そで} は ひじ の {少|すこ}し {下|した} を {持|も}ちます/持つ/pr 。 {襟|えり} は {胸|むね} の {高|たか}さ/高さ で {持|も}ちます/持つ/pr 。","Hold the sleeve just below the elbow. Hold the lapel at chest height."],
  [K,"{手|て} に {強|つよ}い {力|ちから} を {入|い}れます/入れる/pr か 。","Do I grip with a lot of strength?"],
  [S,"いいえ 。 {小指|こゆび} と {薬指|くすりゆび} で {軽|かる}く/軽い/ku/adverb {握|にぎ}ります/握る/pr 。","No. Grip lightly with your little finger and ring finger."],
  [S,"はじめ は 、 {強|つよ}く/強い/ku/adverb {握|にぎ}らない/握る/nai/hougaii ほう が いい です 。 {腕|うで} が {硬|かた}く/硬い/ku/naru なります/なる/pr から/から:because 。","At first, better not to grip hard. Your arms get stiff."]
 ]},
 {title:"{自然体|しぜんたい} · Natural posture", p:[
  ["{立|た}ち{方|かた}/立ち方 は 「 {自然体|しぜんたい} 」 です 。","The stance is shizentai, natural posture."],
  ["{足|あし} を {肩|かた} の {幅|はば} に {開|ひら}いて/開く:ひらく/te/te_seq 、 まっすぐ {立|た}ちます/立つ/pr 。","Open your feet to shoulder width and stand up straight."],
  ["{右足|みぎあし} を {少|すこ}し {前|まえ} に {出|だ}す/出す/dict/to_if と/と:if 、 「 {右自然体|みぎしぜんたい} 」 です 。","Put your right foot a little forward and it's right shizentai."]
 ]},
 {title:"{八方|はっぽう}の{崩|くず}し · Kuzushi in eight directions", dlg:[
  [K,"{崩|くず}し は どの {方向|ほうこう} に します/する/pr か 。","In which direction do you break balance?"],
  [S,"{崩|くず}し に は {八|やっ}つ/八つ の {方向|ほうこう} が あります/ある/pr 。","Kuzushi has eight directions."],
  [S,"{前|まえ} 、 {後|うし}ろ 、 {右横|みぎよこ} 、 {左横|ひだりよこ} 、 そして {四|よっ}つ/四つ の {隅|すみ} です 。","Front, back, right side, left side, and the four corners."],
  [S,"{隅|すみ} は 「 {右前隅|みぎまえすみ} 」 、 「 {左前隅|ひだりまえすみ} 」 、 「 {右後隅|みぎうしろすみ} 」 、 「 {左後隅|ひだりうしろすみ} 」 です 。","The corners are the right front, left front, right back and left back corners."],
  [S,"{方向|ほうこう} は {受|うけ}/受 から {見|み}た/見る/past/clause {方向|ほうこう} です 。","The directions are as seen from uke."],
  [K,"どうして {崩|くず}さなければなりません/崩す/nakereba/nakereba か 。","Why do I have to break balance?"],
  [S,"{崩|くず}す/崩す/dict/to_if と/と:if 、 {小|ちい}さい {力|ちから} で {大|おお}きい {人|ひと} を {投|な}げる/投げる/dict/kotogadekiru こと が できます/できる/pr 。","Break their balance and you can throw a big person with little strength."]
 ]},
 {title:"{体|からだ}の{名前|なまえ} · Names of the body", dlg:[
  [S,"{技|わざ} を {習|なら}う/習う/dict/maeni {前|まえ} に 、 {体|からだ} の {名前|なまえ} を {覚|おぼ}えた/覚える/past/hougaii ほう が いい です 。","Before you learn techniques, you'd better learn the names of the body."],
  [K,"どうして です か 。","Why?"],
  [S,"わたし が 「 {足|あし} の {裏|うら} で {払|はら}ってください/払う/tekudasai 」 と {言|い}います/言う/pr 。 {足|あし} の {裏|うら} が わからない/わかる/nai と/と:if 、 {困|こま}ります/困る/pr ね 。","Say I tell you “sweep with the sole of your foot”. If you don't know the sole, you're stuck."],
  [S,"{上|うえ} から {言|い}います/言う/pr 。 {頭|あたま} 、 {首|くび} 、 {肩|かた} 、 {胸|むね} 、 おなか 、 {背中|せなか} 、 {腰|こし} です 。","From the top: head, neck, shoulders, chest, stomach, back, hips."],
  [S,"{腕|うで} は {肩|かた} から {下|した} です 。 {上|うえ} から 、 {肘|ひじ}/ひじ 、 {手首|てくび} 、 {手|て} です 。","The arm runs from the shoulder down: elbow, wrist, hand."],
  [S,"{手|て} に は {手|て}の{平|ひら}/手の平 と {手|て} の {甲|こう} と {指|ゆび} が あります/ある/pr 。","The hand has the palm, the back of the hand and the fingers."],
  [S,"{指|ゆび} は 、 {親指|おやゆび} 、 {人差|ひとさ}し{指|ゆび}/人差し指 、 {中指|なかゆび} 、 {薬指|くすりゆび} 、 {小指|こゆび} です 。","The fingers are the thumb, index finger, middle finger, ring finger and little finger."],
  [S,"{腕|うで} の {下|した} の ところ は 「 {脇|わき} 」 です 。","The place under the arm is the waki, the armpit."],
  [S,"{脚|あし} は {腰|こし} から {下|した} です 。 {太|ふと}もも/太もも 、 {膝|ひざ} 、 すね 、 ふくらはぎ 、 {足首|あしくび} です 。","The leg is from the hips down: thigh, knee, shin, calf, ankle."],
  [S,"{足首|あしくび} の {下|した} は 、 {踵|かかと} 、 {足|あし} の {裏|うら} 、 {足|あし} の {甲|こう} 、 つま{先|さき}/つま先 です 。","Below the ankle are the heel, the sole, the instep and the tips of the toes."],
  [S,"{膝|ひざ} の {後|うし}ろ は 「 {膝|ひざ} の {裏|うら} 」 です 。 {太|ふと}もも/太もも の {内側|うちがわ} は 「 {内|うち}もも/内もも 」 です 。","The back of the knee is hiza no ura. The inside of the thigh is uchi-momo."],
  [K,"「 {足|あし} 」 と 「 {脚|あし} 」 は {何|なに}/何 が {違|ちが}います/違う/pr か 。","What's the difference between 足 and 脚?"],
  [S,"{脚|あし} は {腰|こし} から {下|した} {全部|ぜんぶ} です 。 {足|あし} は {足首|あしくび} から {下|した} です 。","脚 is everything below the hips. 足 is below the ankle."],
  [S,"でも 、 {技|わざ} の {名前|なまえ} で は 、 どちら も 「 {足|あし} 」 と {書|か}きます/書く/pr 。","But in technique names, both are written 足."]
 ]},
 {title:"{道着|どうぎ}の{名前|なまえ} · Parts of the judo uniform", p:[
  ["{襟|えり} に は 「 {前襟|まええり} 」 と 「 {横襟|よこえり} 」 と 「 {奥襟|おくえり} 」 が あります/ある/pr 。","The collar has the front lapel, the side collar and the back collar."],
  ["{奥襟|おくえり} は {首|くび} の {後|うし}ろ の {襟|えり} です 。","Oku-eri is the collar behind the neck."],
  ["{袖|そで} の {先|さき} は 「 {袖口|そでぐち} 」 です 。 {帯|おび} の {横|よこ} は 「 {横帯|よこおび} 」 です 。","The end of the sleeve is the cuff. The side of the belt is yoko-obi."]
 ]},
 {dlg:[
  [K,"{覚|おぼ}える/覚える/dict/clause こと が たくさん あります/ある/pr ね 。","There's a lot to remember."],
  [S,"{全部|ぜんぶ} {一度|いちど} に {覚|おぼ}えなくても/覚える/nakutemo/nakutemoii いい です 。","You don't have to learn it all at once."],
  [S,"{毎日|まいにち} {少|すこ}し ずつ {覚|おぼ}えた/覚える/past/hougaii ほう が いい です よ 。","Better to learn a little every day."],
  [S,"では 、 {明日|あした} から {始|はじ}めましょう/始める/mashou 。 {最初|さいしょ} は {手技|てわざ} です 。","Well then, let's start tomorrow. First, the hand techniques."]
 ]}
);

// ---------- Chapter 15 · 手技 1–8 · grammar: 〜ように ----------
Object.assign(LEXJ, {
 "ように":["","so that …, in such a way that …","particle","Dictionary / ない form + ように: 倒れないように = so as not to fall.",["youni"]],
 "や":["","and (among others)","particle","AやB = A and B (and so on).",[]],
 "背負う":["せおう","to carry on one's back","v5","",[]],
 "釣り上げる":["つりあげる","to lift up (with the lapel hand)","v1","釣る (lift) + 上げる (raise).",[]],
 "右袖":["みぎそで","right sleeve","n","",[]],
 "左袖":["ひだりそで","left sleeve","n","",[]],
 "踏み込む":["ふみこむ","to step in","v5","",[]],
 "向く":["むく","to face, turn towards","v5","",[]],
 "低い":["ひくい","low","i-adj","",[]],
 "付ける":["つける","to attach, put against","v1","胸を背中に付ける = press the chest against the back.",[]],
 "深い":["ふかい","deep","i-adj","",[]],
 "右肩":["みぎかた","right shoulder","n","",[]],
 "左肩":["ひだりかた","left shoulder","n","",[]],
 "右腕":["みぎうで","right arm","n","",[]],
 "左腕":["ひだりうで","left arm","n","",[]],
 "離す":["はなす","to let go, release","v5","",[]],
 "抜ける":["ぬける","to slip out, come out","v1","",[]],
 "一歩":["いっぽ","one step","n","",[]],
 "外側":["そとがわ","outside","n","",[]],
 "引き落とす":["ひきおとす","to pull down, drop by pulling","v5","",[]],
 "止める":["とめる","to stop, block","v1","",[]],
 "股":["また","crotch, between the legs","n","内股 = inner thigh (the name of a throw).",[]],
 "車":["くるま","wheel; car","n","In judo names 車 (guruma) means a wheel: the opponent turns like a wheel.",[]],
 "立ち上がる":["たちあがる","to stand up","v5","",[]],
 "回る":["まわる","to turn, go round","v5","",[]],
 "掬う":["すくう","to scoop","v5","",[]],
 "掬い上げる":["すくいあげる","to scoop up","v1","",[]],
 "浮く":["うく","to float, lift off","v5","",[]],
 "持ち上げる":["もちあげる","to lift up","v1","",[]],
 "落ちる":["おちる","to fall, drop","v1","",[]],
 "両膝":["りょうひざ","both knees","n","",[]],
 "国際試合":["こくさいじあい","international match","n","",[]],
 "ルール":["","rules","n","",[]],
 "前帯":["まえおび","front of the belt","n","",[]],
 "大きな":["おおきな","big","pre-noun","",[]],
 "背負落":["せおいおとし","shoulder drop","technique","背負う + 落とす.",[]],
 "一本背負投":["いっぽんせおいなげ","one-arm shoulder throw","technique","一本 = one (arm), not the score.",[]],
 "肩車":["かたぐるま","shoulder wheel","technique","",[]],
 "掬投":["すくいなげ","scooping throw","technique","",[]],
 "帯落":["おびおとし","belt drop","technique","",[]],
 "浮落":["うきおとし","floating drop","technique","",[]],
 "腕一本":["うでいっぽん","just one arm","n","",[]],
 "右膝":["みぎひざ","right knee","n","",[]],
 "左膝":["ひだりひざ","left knee","n","",[]],
 "ブロックする":["","to block","vs","",[]],
 "ひっかかる":["","to catch (on), trip over","v5","",[]],
 "両足":["りょうあし","both legs, both feet","n","",[]],
 "上がる":["あがる","to go up, rise","v5","",[]],
 "重心":["じゅうしん","centre of gravity","n","",[]],
 "取る":["とる","to take, grab","v5","受身を取る = take a breakfall.",[]],
 "どういう":["","what kind of, what (meaning)","pre-noun","",[]],
 "当たる":["あたる","to hit, meet, touch","v5","",[]],
 "当てる":["あてる","to put against, place on","v1","",[]],
 "打つ":["うつ","to hit, strike","v5","",[]],
 "気":["き","spirit, attention","n","気をつける = be careful.",[]],
 "位置":["いち","position","n","",[]],
 "とおり":["","as, the way (that)","n","名前のとおり = as the name says.",[]],
 "車輪":["しゃりん","wheel","n","",[]],
 "両肩":["りょうかた","both shoulders","n","",[]],
 "左前":["ひだりまえ","left front","n","",[]],
 "右前":["みぎまえ","right front","n","",[]],
 "直接":["ちょくせつ","directly","n","",[]],
 "形":["かた","kata — set forms practised in pairs","n","Read かた in judo (Nage-no-kata, Katame-no-kata). Usually read かたち: shape.",[]],
 "顎":["あご","chin, jaw","n","顎を引く = tuck the chin.",[]],
 "逃げる":["にげる","to escape, run away","v1","",[]],
 "円:circle":["えん","circle","n","",[]],
 "動き":["うごき","movement","n","From 動く, to move.",[]],
 "立てる":["たてる","to stand (something) up","v1","つま先を立てる = tuck the toes under.",[]],
 "つく":["","to put down (a knee, a hand) on","v5","膝をつく = kneel.",[]],
 "真ん中":["まんなか","middle, centre","n","",[]]
});
addKanji(`
負|フ|お.う・ま.ける|carry; lose|N3
背|ハイ|せ・せい|back; height|N3
踏|トウ|ふ.む|step on|N2
込|—|こ.む|crowd; go in|N3
向|コウ|む.く|face towards|N3
低|テイ|ひく.い|low|N4
付|フ|つ.く・つ.ける|attach|N3
深|シン|ふか.い|deep|N3
離|リ|はな.す|separate, let go|N2
抜|バツ|ぬ.ける|pull out|N2
歩|ホ|ある.く|walk; step|N5
掬|キク|すく.う|scoop|N1
浮|フ|う.く|float|N2
際|サイ|きわ|edge; occasion|N3
当|トウ|あ.たる・あ.てる|hit; this|N4
打|ダ|う.つ|hit|N3
置|チ|お.く|put|N4
輪|リン|わ|ring, wheel|N2
接|セツ|つ.ぐ|touch, contact|N3
形|ケイ|かた・かたち|shape; (judo) kata|N3
顎|ガク|あご|jaw, chin|N1
逃|トウ|に.げる|escape|N3
真|シン|ま|true; exactly|N3
立|リツ|た.つ・た.てる|stand|N5
動|ドウ|うご.く|move|N4
呼|コ|よ.ぶ|call|N3
便|ベン・ビン|たよ.り|convenience; mail|N4
利|リ|き.く|profit, use|N3
位|イ|くらい|rank; position|N3
直|チョク・ジキ|なお.す・ただ.ちに|straight, direct|N3
近|キン|ちか.い|near|N4
帯|タイ|おび|belt, sash|N3
両|リョウ|—|both|N3
股|コ|また|crotch, thigh|N1
重|ジュウ|おも.い|heavy|N4
心|シン|こころ|heart, mind|N4
落|ラク|お.ちる・お.とす|fall, drop|N3
`);

JUDO_DOC.push(
 {h:"{第十五章|だいじゅうごしょう}　{手技|てわざ}（{一|いち}）", en:"Chapter 15 · Hand techniques (1)", lv:"N4 · 〜ように"},
 {p:[
  ["{次|つぎ} の {日|ひ} 、 {先生|せんせい} は わたし を {道場|どうじょう} の {真|ま}ん{中|なか}/真ん中 に {呼|よ}びました/呼ぶ/pp 。","The next day Sensei called me to the middle of the dōjō."],
  ["「 {今日|きょう} は {手技|てわざ} です 。 {手技|てわざ} は {手|て} と {腕|うで} の {力|ちから} を {一番|いちばん} {使|つか}う/使う/dict/clause {投技|なげわざ} です 。 」","“Today it's hand techniques. They are the throws that use the hands and arms most.”"],
  ["「 よく {見|み}て/見る/te/te_seq 、 よく {聞|き}いてください/聞く/tekudasai 。 」","“Watch carefully and listen carefully.”"]
 ]},

 {tech:"{背負投|せおいなげ}", n:1, ro:"Seoi-nage", cat:"{手技|てわざ} · hand technique",
  how:"In the Kodokan list “seoi-nage” is the two-handed form (morote-seoi-nage). Kuzushi: the hikite (left hand on uke's right sleeve) pulls forward and the tsurite (right hand on the left lapel) lifts, so uke rises onto their toes. Tsukuri: step the right foot in front of uke's right foot, pivot and swing the left foot back so you face the same way as uke; your right elbow goes under uke's right armpit; bend your knees until your hips are below uke's. Kake: with uke's chest tight against your back, straighten your legs, pull down with both hands and throw uke over your right shoulder.",
  body:[
  {d:[[K,"{背負投|せおいなげ} の {名前|なまえ} は どんな {意味|いみ} です か 。","What does the name seoi-nage mean?"],
      [S,"「 {背負|せお}う/背負う 」 は {人|ひと} や {物|もの} を {背中|せなか} に {乗|の}せる/乗せる/dict/clause こと です 。 {相手|あいて} を {背負|せお}って/背負う/te/te_seq {投|な}げます/投げる/pr 。","Seou means to carry someone or something on your back. You carry the opponent on your back and throw."]]},
  {s:"{崩|くず}し", en:"Kuzushi", p:[
   ["{引手|ひきて} で {受|うけ}/受 の {右袖|みぎそで} を {前|まえ} に {引|ひ}きます/引く/pr 。","Pull uke's right sleeve forward with the hikite."],
   ["{釣手|つりて} で {受|うけ}/受 の {左|ひだり} の {襟|えり} を {上|うえ} に {釣|つ}り{上|あ}げます/釣り上げる/pr 。","Lift uke's left lapel upward with the tsurite."],
   ["{受|うけ}/受 が つま{先|さき}/つま先 で {立|た}つ/立つ/dict ように 、 {前|まえ} に {崩|くず}します/崩す/pr 。","Break uke's balance forward so that they stand on their toes."]]},
  {s:"{作|つく}り", en:"Tsukuri — entry", p:[
   ["{右足|みぎあし} を {受|うけ}/受 の {右足|みぎあし} の {前|まえ} に {踏|ふ}み{込|こ}みます/踏み込む/pr 。","Step your right foot in front of uke's right foot."],
   ["{左足|ひだりあし} を {後|うし}ろ に {回|まわ}して/回す/te/te_seq 、 {受|うけ}/受 と {同|おな}じ {方向|ほうこう} を {向|む}きます/向く/pr 。","Swing your left foot round behind you and face the same way as uke."],
   ["{右|みぎ} の {肘|ひじ}/ひじ を {受|うけ}/受 の {右|みぎ} の {脇|わき} の {下|した} に {入|い}れます/入れる/pr 。","Put your right elbow under uke's right armpit."],
   ["{膝|ひざ} を {曲|ま}げて/曲げる/te/te_seq 、 {腰|こし} を {受|うけ}/受 の {腰|こし} より {低|ひく}く/低い/ku/adverb します/する/pr 。","Bend your knees and bring your hips lower than uke's hips."]]},
  {s:"{掛|か}け", en:"Kake — the throw", p:[
   ["{受|うけ}/受 の {胸|むね} を {自分|じぶん} の {背中|せなか} に {付|つ}けます/付ける/pr 。","Bring uke's chest against your back."],
   ["{膝|ひざ} を {伸|の}ばしながら/伸ばす/nagara/nagara 、 {両手|りょうて} で {前|まえ} に {引|ひ}いて/引く/te/te_seq 、 {右肩|みぎかた} の {上|うえ} から {投|な}げます/投げる/pr 。","Straightening your knees, pull forward with both hands and throw uke over your right shoulder."]]},
  {d:[[K,"{腰|こし} が {高|たか}い/高い/dict/toki とき は どう なります/なる/pr か 。","What happens if my hips are high?"],
      [S,"{受|うけ}/受 が {背中|せなか} に {乗|の}りません/乗る/pn 。","Uke won't go onto your back."],
      [S,"{受|うけ}/受 の {下|した} に {入|はい}る/入る/dict ように 、 {膝|ひざ} を {深|ふか}く/深い/ku/adverb {曲|ま}げてください/曲げる/tekudasai/tekudasai 。","Bend your knees deeply so that you get underneath uke."]]}
 ]},

 {tech:"{一本背負投|いっぽんせおいなげ}", n:2, ro:"Ippon-seoi-nage", cat:"{手技|てわざ} · hand technique",
  how:"Kuzushi as for seoi-nage: the hikite pulls uke's right sleeve forward and up. Let go of the lapel with your right hand, step the right foot in front of uke's right foot and turn in, driving your right arm up under uke's right armpit so uke's upper arm is clamped in the crook of your right elbow (your right hand can grip uke's right shoulder/collar). Bend your knees, back tight to uke's chest, then straighten the legs and pull down to throw uke over your right shoulder. Keep your right armpit closed so uke's arm cannot slip out.",
  body:[
  {d:[[K,"「 {一本|いっぽん} 」 は {試合|しあい} の {一本|いっぽん} です か 。","Is the “ippon” the ippon you score in a match?"],
      [S,"いいえ 、 「 {腕一本|うでいっぽん} 」 の {一本|いっぽん} です 。 {受|うけ}/受 の {右腕|みぎうで} を {一本|いっぽん} だけ {持|も}って/持つ/te/te_seq {投|な}げます/投げる/pr 。","No, it's ippon as in “one arm”. You hold just uke's right arm and throw."]]},
  {s:"{崩|くず}し", en:"Kuzushi", p:[
   ["{引手|ひきて} で {受|うけ}/受 の {右袖|みぎそで} を {前|まえ} に {引|ひ}いて/引く/te/te_seq 、 {受|うけ}/受 を {前|まえ} に {崩|くず}します/崩す/pr 。","Pull uke's right sleeve forward with the hikite and break uke's balance forward."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{右手|みぎて} を {襟|えり} から {離|はな}します/離す/pr 。","Let go of the lapel with your right hand."],
   ["{右足|みぎあし} を {踏|ふ}み{込|こ}んで/踏み込む/te/te_seq 、 {右腕|みぎうで} を {受|うけ}/受 の {右|みぎ} の {脇|わき} の {下|した} に {入|い}れます/入れる/pr 。","Step in with your right foot and put your right arm under uke's right armpit."],
   ["{右|みぎ} の {肘|ひじ}/ひじ の {内側|うちがわ} で 、 {受|うけ}/受 の {右腕|みぎうで} を はさみます/はさむ/pr 。","Trap uke's right arm in the inside of your right elbow."],
   ["{受|うけ}/受 の {腕|うで} が {抜|ぬ}けない/抜ける/nai ように 、 {脇|わき} を {締|し}めてください/締める/tekudasai/tekudasai 。","Keep your armpit closed so that uke's arm doesn't slip out."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{膝|ひざ} を {曲|ま}げて/曲げる/te/te_seq 、 {背中|せなか} を {受|うけ}/受 の {胸|むね} に {付|つ}けます/付ける/pr 。","Bend your knees and put your back against uke's chest."],
   ["{膝|ひざ} を {伸|の}ばして/伸ばす/te/te_seq 、 {右肩|みぎかた} の {上|うえ} から {前|まえ} に {投|な}げます/投げる/pr 。","Straighten your knees and throw forward over your right shoulder."]]},
  {d:[[K,"{背負投|せおいなげ} と {一本背負投|いっぽんせおいなげ} は どちら が {強|つよ}い です か 。","Which is stronger, seoi-nage or ippon-seoi-nage?"],
      [S,"どちら も {強|つよ}い です 。 {襟|えり} を {持|も}つ/持つ/dict/kotogadekiru こと が できない/できる/nai/toki とき は 、 {一本背負投|いっぽんせおいなげ} が {便利|べんり} です よ 。","Both are strong. When you can't get hold of the lapel, ippon-seoi-nage is handy."]]}
 ]},

 {tech:"{背負落|せおいおとし}", n:3, ro:"Seoi-otoshi", cat:"{手技|てわざ} · hand technique",
  how:"Kuzushi to uke's front (right front corner) with both hands. Turn in as for seoi-nage, but instead of lifting uke onto your back, extend your right leg across the front of uke's right leg and drop your body, so uke's right shin is blocked by your right leg (in competition many players drop onto one or both knees). Pull down with both hands and throw uke forward over your right shoulder and leg.",
  body:[
  {d:[[K,"{背負落|せおいおとし} の 「 {落|おと}し/落とす/stem 」 は {何|なん}/何 です か 。","What's the “otoshi” in seoi-otoshi?"],
      [S,"「 {落|お}とす/落とす 」 です 。 {受|うけ}/受 を {持|も}ち{上|あ}げないで/持ち上げる/naidew 、 {下|した} に {落|お}とします/落とす/pr 。","It's “otosu”, to drop. You don't lift uke; you drop them down."]]},
  {s:"{崩|くず}し", en:"Kuzushi", p:[
   ["{両手|りょうて} で {受|うけ}/受 を {右前隅|みぎまえすみ} に {崩|くず}します/崩す/pr 。","With both hands, break uke's balance to their right front corner."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{背負投|せおいなげ} と {同|おな}じ ように/ように 、 {右足|みぎあし} から {入|はい}って/入る/te/te_seq 、 {後|うし}ろ を {向|む}きます/向く/pr 。","Enter right foot first, the same way as seoi-nage, and turn your back to uke."],
   ["{右足|みぎあし} を {受|うけ}/受 の {右足|みぎあし} の {前|まえ} に {伸|の}ばします/伸ばす/pr 。","Stretch your right leg out in front of uke's right leg."],
   ["{受|うけ}/受 の すね が {自分|じぶん} の {足|あし} に {当|あ}たる/当たる/dict ように 、 {体|からだ} を {低|ひく}く/低い/ku/adverb します/する/pr 。","Bring your body low so that uke's shin meets your leg."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{両手|りょうて} で {受|うけ}/受 を {下|した} に {引|ひ}き{落|お}とします/引き落とす/pr 。","Pull uke down with both hands."],
   ["{受|うけ}/受 は {右肩|みぎかた} と {右足|みぎあし} の {上|うえ} を {回|まわ}って/回る/te/te_seq 、 {前|まえ} に {落|お}ちます/落ちる/pr 。","Uke turns over your right shoulder and right leg and falls forward."]]},
  {d:[[K,"{試合|しあい} で は {両膝|りょうひざ} を {畳|たたみ} に つく/つく/dict {選手|せんしゅ} も います/いる/pr ね 。","In matches some players drop onto both knees, don't they?"],
      [S,"はい 。 でも 、 {膝|ひざ} を {強|つよ}く/強い/ku/adverb {打|う}たない/打つ/nai ように 、 {気|き} を つけてください/つける/tekudasai 。","Yes. But be careful not to bang your knees hard."]]}
 ]},

 {tech:"{体落|たいおとし}", n:4, ro:"Tai-otoshi", cat:"{手技|てわざ} · hand technique",
  how:"Kuzushi: pull uke to their right front corner with the hikite while the tsurite lifts and pushes in the same direction. Tsukuri: turn your body to the left (the left foot steps back behind your right), and place your right leg, slightly bent, across the outside front of uke's right foot so that your right shin blocks uke's right shin. There is no hip contact. Kake: straighten the right knee and pull uke round and down with both hands in a large arc; uke trips over the blocking leg and falls forward.",
  body:[
  {d:[[K,"{体落|たいおとし} は {腰|こし} を {使|つか}いません/使う/pn ね 。","Tai-otoshi doesn't use the hips, does it?"],
      [S,"そう です 。 {手|て} の {力|ちから} と {足|あし} の {位置|いち} で {投|な}げます/投げる/pr 。 {名前|なまえ} の とおり 、 {体|からだ} を {落|お}とす/落とす/dict/clause {技|わざ} です 。","That's right. You throw with your hands and the position of your leg. As the name says, it's a technique that drops the body."]]},
  {s:"{崩|くず}し", en:"Kuzushi", p:[
   ["{引手|ひきて} で {受|うけ}/受 を {右前隅|みぎまえすみ} に {引|ひ}きます/引く/pr 。 {釣手|つりて} も {同|おな}じ {方向|ほうこう} に {押|お}します/押す/pr 。","Pull uke to the right front corner with the hikite. The tsurite pushes the same way."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{左足|ひだりあし} を {後|うし}ろ に {引|ひ}いて/引く/te/te_seq 、 {体|からだ} を {左|ひだり} に {回|まわ}します/回す/pr 。","Draw your left foot back and turn your body to the left."],
   ["{右足|みぎあし} を {受|うけ}/受 の {右足|みぎあし} の {外側|そとがわ} の {前|まえ} に {出|だ}します/出す/pr 。","Put your right foot out in front of the outside of uke's right foot."],
   ["{右|みぎ} の すね で {受|うけ}/受 の {右|みぎ} の すね を {止|と}めます/止める/pr 。 {右膝|みぎひざ} は {少|すこ}し {曲|ま}げます/曲げる/pr 。","Block uke's right shin with your right shin. Bend your right knee a little."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{右膝|みぎひざ} を {伸|の}ばしながら/伸ばす/nagara/nagara 、 {両手|りょうて} で {受|うけ}/受 を {大|おお}きく/大きい/ku/adverb {下|した} に {引|ひ}きます/引く/pr 。","Straighten your right knee and pull uke down in a big arc with both hands."],
   ["{受|うけ}/受 は {右足|みぎあし} が ひっかかって/ひっかかる/te/te_seq 、 {前|まえ} に {落|お}ちます/落ちる/pr 。","Uke's right foot catches and they fall forward."]]},
  {d:[[K,"{足|あし} で {受|うけ}/受 の {足|あし} を {払|はら}います/払う/pr か 。","Do I sweep uke's leg with my leg?"],
      [S,"いいえ 、 {払|はら}いません/払う/pn 。 {足|あし} は {止|と}める/止める/dict/clause だけ です 。","No. Your leg only blocks."],
      [S,"{受|うけ}/受 が {足|あし} の {上|うえ} を {回|まわ}る/回る/dict ように 、 {手|て} で {大|おお}きな {円|えん}/円:circle を {書|か}いてください/書く/tekudasai/tekudasai 。","Draw a big circle with your hands so that uke rolls over your leg."]]}
 ]},

 {tech:"{肩車|かたぐるま}", n:5, ro:"Kata-guruma", cat:"{手技|てわざ} · hand technique",
  how:"Kuzushi: the hikite pulls uke's right sleeve up and forward so uke's weight comes onto the right foot (right front corner). Tsukuri: step the right foot deep between uke's feet and drop your hips very low, bending both knees; put your neck under uke's right armpit so uke's body lies across your shoulders, and pass your right arm between uke's legs to hold the inside of uke's right thigh. Kake: stand up by straightening your legs, keep pulling with the left hand, and roll uke off your shoulders to your left front. In IJF competition, directly grabbing the legs is not allowed, so the classical form is mostly seen in kata and practice.",
  body:[
  {d:[[K,"「 {車|くるま} 」 は {自動車|じどうしゃ} の {車|くるま} です か 。","Is the “guruma” a car?"],
      [S,"いいえ 、 {車輪|しゃりん} の {意味|いみ} です 。 {受|うけ}/受 は {肩|かた} の {上|うえ} で {車輪|しゃりん} の ように/ように {回|まわ}ります/回る/pr 。","No, it means a wheel. Uke turns like a wheel on your shoulders."]]},
  {s:"{崩|くず}し", en:"Kuzushi", p:[
   ["{引手|ひきて} で {受|うけ}/受 の {右袖|みぎそで} を {上|うえ} と {前|まえ} に {引|ひ}きます/引く/pr 。","Pull uke's right sleeve up and forward with the hikite."],
   ["{受|うけ}/受 の {重心|じゅうしん} が {右足|みぎあし} に {乗|の}る/乗る/dict ように 、 {右前隅|みぎまえすみ} に {崩|くず}します/崩す/pr 。","Break balance to the right front corner so that uke's weight goes onto the right foot."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{右足|みぎあし} を {受|うけ}/受 の {両足|りょうあし} の {間|あいだ} に {深|ふか}く/深い/ku/adverb {踏|ふ}み{込|こ}みます/踏み込む/pr 。","Step your right foot deep between uke's feet."],
   ["{両膝|りょうひざ} を {曲|ま}げて/曲げる/te/te_seq 、 {腰|こし} を とても {低|ひく}く/低い/ku/adverb します/する/pr 。","Bend both knees and bring your hips down very low."],
   ["{首|くび} を {受|うけ}/受 の {右|みぎ} の {脇|わき} の {下|した} に {入|い}れて/入れる/te/te_seq 、 {受|うけ}/受 を {両肩|りょうかた} の {上|うえ} に {乗|の}せます/乗せる/pr 。","Put your neck under uke's right armpit and load uke onto both your shoulders."],
   ["{右腕|みぎうで} を {受|うけ}/受 の {股|また} の {間|あいだ} に {入|い}れて/入れる/te/te_seq 、 {右|みぎ} の {内|うち}もも/内もも を {持|も}ちます/持つ/pr 。","Put your right arm between uke's legs and hold the inside of uke's right thigh."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{足|あし} を {伸|の}ばして/伸ばす/te/te_seq {立|た}ち{上|あ}がります/立ち上がる/pr 。","Straighten your legs and stand up."],
   ["{引手|ひきて} を {引|ひ}きながら/引く/nagara/nagara 、 {受|うけ}/受 を {自分|じぶん} の {左前|ひだりまえ} に {落|お}とします/落とす/pr 。","Keep pulling with the hikite and drop uke to your left front."]]},
  {d:[[K,"{試合|しあい} で も {使|つか}っても/使う/temoii/temoii いい です か 。","May I use it in matches?"],
      [S,"{今|いま} の {国際試合|こくさいじあい} の ルール で は 、 {手|て} で {直接|ちょくせつ} {足|あし} を {持|も}ってはいけません/持つ/tewaikenai/tewaikenai 。","Under today's international rules, you must not grab the legs directly with your hand."],
      [S,"でも 、 {形|かた} や {練習|れんしゅう} で は {大切|たいせつ} な/な/na {技|わざ} です 。","But it is an important technique in kata and in practice."]]}
 ]},

 {tech:"{掬投|すくいなげ}", n:6, ro:"Sukui-nage", cat:"{手技|てわざ} · hand technique",
  how:"Often used when uke attacks or moves forward past you. Step in behind uke's right side with your right foot so your body is behind uke. Press your left hand/forearm against the front of uke's chest (or grip the front of the jacket) and push back, while your right arm reaches from behind across the backs of uke's thighs and scoops both legs forward and up. Uke's legs leave the mat and uke falls straight backwards. As a direct leg grab, it is not allowed in IJF competition.",
  body:[
  {d:[[K,"「 {掬|すく}う/掬う 」 は どういう/どういう {意味|いみ} です か 。","What does sukuu mean?"],
      [S,"{水|みず} を {手|て} で {下|した} から {取|と}る/取る/dict こと です 。 この {技|わざ} は {受|うけ}/受 の {足|あし} を {下|した} から {掬|すく}い{上|あ}げます/掬い上げる/pr 。","It's taking water up with your hand from below. This technique scoops uke's legs up from below."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{右足|みぎあし} を {受|うけ}/受 の {右|みぎ} の {後|うし}ろ に {踏|ふ}み{込|こ}んで/踏み込む/te/te_seq 、 {受|うけ}/受 の {後|うし}ろ に {入|はい}ります/入る/pr 。","Step your right foot in behind uke's right side and get behind uke."],
   ["{左手|ひだりて} で {受|うけ}/受 の {胸|むね} の {前|まえ} を {押|お}さえます/押さえる/pr 。","Hold the front of uke's chest with your left hand."],
   ["{右腕|みぎうで} を {後|うし}ろ から {受|うけ}/受 の {太|ふと}もも/太もも の {後|うし}ろ に {回|まわ}します/回す/pr 。","Wrap your right arm from behind round the backs of uke's thighs."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{左手|ひだりて} で {胸|むね} を {後|うし}ろ に {押|お}しながら/押す/nagara/nagara 、 {右腕|みぎうで} で {両足|りょうあし} を {前|まえ} に {掬|すく}い{上|あ}げます/掬い上げる/pr 。","Push the chest back with your left hand while your right arm scoops both legs forward and up."],
   ["{受|うけ}/受 の {足|あし} が {畳|たたみ} から {浮|う}いて/浮く/te/te_seq 、 {受|うけ}/受 は {後|うし}ろ に {倒|たお}れます/倒れる/pr 。","Uke's feet leave the mat and uke falls backwards."]]},
  {d:[[K,"{受|うけ}/受 は {頭|あたま} を {打|う}ちません/打つ/pn か 。","Won't uke hit their head?"],
      [S,"{受|うけ}/受 は {頭|あたま} を {打|う}たない/打つ/nai ように 、 {顎|あご} を {引|ひ}いて/引く/te/te_seq {受身|うけみ} を {取|と}ります/取る/pr 。 {取|とり}/取 も ゆっくり {落|お}としてください/落とす/tekudasai 。","Uke tucks the chin and breakfalls so as not to hit the head. Tori, drop them gently too."]]}
 ]},

 {tech:"{帯落|おびおとし}", n:7, ro:"Obi-otoshi", cat:"{手技|てわざ} · hand technique",
  how:"Move round to uke's left side and grip the front of uke's belt with your left hand (from underneath). Your right hand controls uke's upper body, pressing on uke's back/side. Fit your body close behind uke's hip, lift uke slightly by the belt so their weight comes off their feet, and drop them backwards to the mat beside you. The throw works through the belt grip and lift, not a leg reap.",
  body:[
  {d:[[K,"{帯|おび} を {持|も}って/持つ/te/te_seq {投|な}げます/投げる/pr か 。","Do you throw by holding the belt?"],
      [S,"はい 。 {名前|なまえ} の とおり 、 {帯|おび} を {持|も}って/持つ/te/te_seq {落|お}とす/落とす/dict/clause {技|わざ} です 。","Yes. As the name says, you drop uke by holding the belt."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{受|うけ}/受 の {左横|ひだりよこ} に {回|まわ}ります/回る/pr 。","Go round to uke's left side."],
   ["{左手|ひだりて} で {受|うけ}/受 の {前帯|まえおび} を {下|した} から {握|にぎ}ります/握る/pr 。","Grip the front of uke's belt from underneath with your left hand."],
   ["{右手|みぎて} は {受|うけ}/受 の {背中|せなか} に {当|あ}てて/当てる/te/te_seq 、 {体|からだ} を {受|うけ}/受 の {腰|こし} の {後|うし}ろ に {付|つ}けます/付ける/pr 。","Put your right hand on uke's back and fit your body close behind uke's hips."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{帯|おび} を {少|すこ}し {持|も}ち{上|あ}げて/持ち上げる/te/te_seq 、 {受|うけ}/受 の {足|あし} を {軽|かる}く/軽い/ku/adverb します/する/pr 。","Lift the belt a little so that uke's feet become light."],
   ["そして 、 {受|うけ}/受 を {後|うし}ろ に {落|お}とします/落とす/pr 。","Then drop uke backwards."]]},
  {d:[[K,"{足|あし} は {使|つか}いません/使う/pn か 。","Don't you use your legs?"],
      [S,"{足|あし} で {刈|か}りません/刈る/pn 。 {受|うけ}/受 が {逃|に}げない/逃げる/nai ように 、 {体|からだ} を {近|ちか}く/近く に {置|お}く/置く/dict だけ です 。","You don't reap with the leg. You just keep your body close so uke can't get away."]]}
 ]},

 {tech:"{浮落|うきおとし}", n:8, ro:"Uki-otoshi", cat:"{手技|てわざ} · hand technique",
  how:"A pure hand throw with no leg contact, shown in Nage-no-kata. As uke steps forward, step your left foot back and drop onto your left knee (toes tucked under), so your body sinks. At the same time pull uke with both hands in a large circular motion towards your left front: the hikite draws uke's right sleeve down and round, the tsurite drives the same way. Uke's body floats up over the rotation and falls forward in a big arc.",
  body:[
  {d:[[K,"どうして 「 {浮|うき}/浮く 」 と {言|い}います/言う/pr/toiu か 。","Why is it called “floating”?"],
      [S,"{受|うけ}/受 の {体|からだ} が {一度|いちど} {浮|う}いて/浮く/te/te_seq 、 それから {落|お}ちる/落ちる/dict から/から:because です 。","Because uke's body floats up once and then falls."]]},
  {s:"{崩|くず}し", en:"Kuzushi", p:[
   ["{受|うけ}/受 が {前|まえ} に {出|で}た/出る/past/toki とき 、 {両手|りょうて} で {大|おお}きく/大きい/ku/adverb {前|まえ} に {引|ひ}きます/引く/pr 。","When uke steps forward, pull them strongly forward with both hands."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{左足|ひだりあし} を {大|おお}きく/大きい/ku/adverb {後|うし}ろ に {引|ひ}いて/引く/te/te_seq 、 {左膝|ひだりひざ} を {畳|たたみ} に つけます/つける/pr 。","Draw your left foot well back and put your left knee down on the mat."],
   ["{左足|ひだりあし} の つま{先|さき}/つま先 は {立|た}てます/立てる/pr 。","The toes of your left foot stay tucked under."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 が {大|おお}きな {円|えん}/円:circle を {書|か}く/書く/dict ように 、 {両手|りょうて} で {左前|ひだりまえ} に {引|ひ}き{落|お}とします/引き落とす/pr 。","Pull uke down to your left front with both hands so that they travel in a big circle."],
   ["{足|あし} は {使|つか}いません/使う/pn 。 {手|て} と {体|からだ} の {動|うご}き/動き だけ で {投|な}げます/投げる/pr 。","You don't use your legs. You throw with your hands and the movement of your body only."]]},
  {d:[[K,"{足|あし} を {使|つか}わないで/使う/naidew 、 {本当|ほんとう} に {投|な}げる/投げる/dict/kotogadekiru こと が できます/できる/pr か 。","Can you really throw without using your legs?"],
      [S,"{崩|くず}し が よければ/いい/ba/ba 、 {投|な}げる/投げる/dict/kotogadekiru こと が できます/できる/pr 。 これ が {柔道|じゅうどう} の {面白|おもしろ}い ところ です 。","If your kuzushi is good, you can. That's the interesting thing about judo."]]}
 ]}
);

// ---------- Chapter 16 · 手技 9–16 · grammar: stem + やすい・にくい ----------
Object.assign(LEXJ, {
 "空気":["くうき","air","n","",[]],
 "空気投":["くうきなげ","air throw","n","Popular name for Mifune Kyūzō's sumi-otoshi.",[]],
 "三船久蔵":["みふねきゅうぞう","Mifune Kyūzō (1883–1965), famous Kōdōkan 10th dan","name","",[]],
 "十段":["じゅうだん","10th dan","n","",[]],
 "下がる":["さがる","to step back, go down","v5","",[]],
 "隅落":["すみおとし","corner drop","technique","",[]],
 "山嵐":["やまあらし","mountain storm","technique","",[]],
 "帯取返":["おびとりがえし","belt-grab reversal","technique","Added to the Kōdōkan list in 2017.",[]],
 "双手刈":["もろてがり","two-hand reap","technique","",[]],
 "朽木倒":["くちきたおし","dead-tree drop","technique","",[]],
 "踵返":["きびすがえし","heel trip reversal","technique","踵 is read きびす in this name.",[]],
 "内股すかし":["うちまたすかし","inner-thigh slip","technique","",[]],
 "小内返":["こうちがえし","minor inner reap counter","technique","",[]],
 "嵐":["あらし","storm","n","",[]],
 "得意技":["とくいわざ","favourite technique, speciality","n","",[]],
 "側":["がわ","side","n","同じ側 = the same side.",[]],
 "引き上げる":["ひきあげる","to pull up","v1","",[]],
 "腹":["はら","belly, abdomen","n","A plainer word for おなか; used in technique names (腹固).",[]],
 "朽木":["くちき","rotten tree","n","",[]],
 "片足":["かたあし","one leg","n","",[]],
 "すかす":["","to make (an attack) miss","v5","",[]],
 "外す":["はずす","to take off, move away","v5","",[]],
 "返し技":["かえしわざ","counter technique","n","Uses the opponent's attack to throw them. Names ending in 返 (gaeshi) are counters.",[]],
 "空":["そら","sky, empty air","n","空を切る = hit only air.",[]],
 "切る":["きる","to cut","v5","",[]],
 "片手":["かたて","one hand","n","",[]],
 "前に出る":["まえにでる","to step forward","v1","",[]],
 "攻める":["せめる","to attack","v1","",[]],
 "上半身":["じょうはんしん","upper body","n","",[]],
 "下半身":["かはんしん","lower body","n","",[]],
 "反対":["はんたい","opposite","n","",[]],
 "倒れ方":["たおれかた","way of falling","n","",[]],
 "見える":["みえる","to look (like), be visible","v1","",[]],
 "動かす":["うごかす","to move (something)","v5","",[]],
 "動く":["うごく","to move","v5","",[]],
 "コツ":["","knack, trick","n","",[]],
 "読み方":["よみかた","reading, way of reading","n","",[]],
 "両腕":["りょううで","both arms","n","",[]],
 "両方":["りょうほう","both","n","",[]],
 "双手":["もろて","both hands","n","Older word for 両手.",[]],
 "付く":["つく","to be attached","v5","",[]],
 "曲がる":["まがる","to bend, be bent","v5","",[]],
 "止まる":["とまる","to stop, stand still","v5","",[]],
 "古い":["ふるい","old","i-adj","",[]],
 "遅い":["おそい","late, slow","i-adj","",[]],
 "横受身":["よこうけみ","side breakfall","n","",[]],
 "やめる":["","to stop, give up","v1","",[]],
 "あと":["","more, remaining (あと八つ = eight more)","adv","",[]],
 "すごい":["","amazing, great","i-adj","",[]],
 "組み方":["くみかた","way of gripping, kumikata","n","組む (grip) + 方 (way of).",[]],
 "返":["がえし","(in technique names) counter, reversal","n","From 返す, to turn over / return.",[]],
 "きびす":["","heel (old word, also written 踵)","n","",[]]
});
addKanji(`
空|クウ|そら・から|sky; empty|N4
気|キ|—|spirit; air|N5
船|セン|ふね|ship|N4
久|キュウ|ひさ.しい|long time|N3
蔵|ゾウ|くら|storehouse|N2
段|ダン|—|step; dan grade|N3
嵐|ラン|あらし|storm|N1
得|トク|え.る|gain; good at|N3
意|イ|—|mind, meaning|N4
側|ソク|がわ|side|N3
朽|キュウ|く.ちる|rot|N1
倒|トウ|たお.れる・たお.す|fall over|N3
返|ヘン|かえ.す|return; (judo) counter|N3
双|ソウ|ふた|pair|N1
片|ヘン|かた|one of a pair|N2
攻|コウ|せ.める|attack|N2
反|ハン|そ.る|anti-, opposite|N3
対|タイ|—|versus, pair|N3
腹|フク|はら|belly|N2
見|ケン|み.る・み.える|see|N5
読|ドク|よ.む|read|N5
遅|チ|おそ.い|late, slow|N4
早|ソウ|はや.い|early|N4
`);

JUDO_DOC.push(
 {h:"{第十六章|だいじゅうろくしょう}　{手技|てわざ}（{二|に}）", en:"Chapter 16 · Hand techniques (2)", lv:"N4 · stem + やすい / にくい"},
 {p:[
  ["{手技|てわざ} は あと {八|やっ}つ/八つ です 。","There are eight more hand techniques."],
  ["{先生|せんせい} は 「 {今日|きょう} の {技|わざ} は 、 {覚|おぼ}えやすい/覚える/yasui/yasui {技|わざ} と {覚|おぼ}えにくい/覚える/nikui/yasui {技|わざ} が あります/ある/pr 」 と {言|い}いました/言う/pp 。","Sensei said, “Some of today's techniques are easy to learn and some are hard to learn.”"]
 ]},

 {tech:"{隅落|すみおとし}", n:9, ro:"Sumi-otoshi", cat:"{手技|てわざ} · hand technique",
  how:"Also called kūki-nage, the “air throw”, after Mifune Kyūzō's version. There is no leg or hip contact. Kuzushi is to uke's right back corner: as uke steps back with the right foot (or puts weight on it), step your left foot in close beside and just behind uke's right foot. The hikite pulls uke's right sleeve down and back towards uke's right heel, while the tsurite pushes uke's left lapel up and back in the same diagonal. Uke's weight is trapped on the right heel and they fall backwards into the corner.",
  body:[
  {d:[[K,"{先生|せんせい} 、 「 {空気投|くうきなげ} 」 と いう/言う/dict {技|わざ} を {聞|き}きました/聞く/pp 。","Sensei, I've heard of a technique called the “air throw”."],
      [S,"それ は {三船久蔵|みふねきゅうぞう} {十段|じゅうだん} の {隅落|すみおとし} です 。 {足|あし} も {腰|こし} も {使|つか}わないで/使う/naidew 、 {空気|くうき} を {投|な}げる/投げる/dict ように {見|み}えます/見える/pr 。","That's Mifune Kyūzō 10th dan's sumi-otoshi. It uses neither legs nor hips; it looks like throwing air."]]},
  {s:"{崩|くず}し", en:"Kuzushi — to the right back corner", p:[
   ["{受|うけ}/受 を {右後隅|みぎうしろすみ} に {崩|くず}します/崩す/pr 。","Break uke's balance to the right back corner."],
   ["{引手|ひきて} で {受|うけ}/受 の {右袖|みぎそで} を {下|した} に {引|ひ}きます/引く/pr 。 {釣手|つりて} で {受|うけ}/受 の {左|ひだり} の {襟|えり} を {後|うし}ろ に {押|お}します/押す/pr 。","Pull uke's right sleeve down with the hikite. Push uke's left lapel backwards with the tsurite."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{左足|ひだりあし} を {受|うけ}/受 の {右足|みぎあし} の {外側|そとがわ} の {後|うし}ろ に {踏|ふ}み{込|こ}みます/踏み込む/pr 。","Step your left foot in behind the outside of uke's right foot."],
   ["{受|うけ}/受 の {重心|じゅうしん} が {右|みぎ} の {踵|かかと} に {乗|の}ります/乗る/pr 。","Uke's weight comes onto their right heel."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{両手|りょうて} で {受|うけ}/受 を {右後隅|みぎうしろすみ} の {下|した} に {落|お}とします/落とす/pr 。","With both hands, drop uke down into the right back corner."]]},
  {d:[[K,"いつ が {一番|いちばん} {掛|か}けやすい/掛ける/yasui/yasui です か 。","When is it easiest to apply?"],
      [S,"{受|うけ}/受 が {右足|みぎあし} で {後|うし}ろ に {下|さ}がった/下がる/past/toki とき です 。 {止|と}まっている/止まる/teiru_pl {受|うけ}/受 は {投|な}げにくい/投げる/nikui/yasui です 。","When uke has just stepped back on the right foot. An uke who is standing still is hard to throw."]]}
 ]},

 {tech:"{山嵐|やまあらし}", n:10, ro:"Yama-arashi", cat:"{手技|てわざ} · hand technique",
  how:"The speciality of Saigō Shirō. Unusual grip: the right hand takes uke's right lapel deep (same side), the left hand uke's right sleeve, so both hands work on uke's right side. Break uke's balance to the right front corner, turn in as for seoi-nage, and as you pull uke over your right shoulder sweep uke's right leg (around the ankle/shin) with the back of your right leg, like a harai. The hand action is the main power, which is why it is classed as a hand technique.",
  body:[
  {d:[[K,"{山嵐|やまあらし} は すごい {名前|なまえ} です ね 。","Yama-arashi is an amazing name."],
      [S,"「 {山|やま} の {嵐|あらし} 」 です 。 {西郷四郎|さいごうしろう} の {得意技|とくいわざ} でした/です/cpast 。","It means “mountain storm”. It was Saigō Shirō's speciality."]]},
  {s:"{組|く}み{方|かた}", en:"Grip — both hands on the same side", p:[
   ["{右手|みぎて} で {受|うけ}/受 の {右|みぎ} の {襟|えり} を {深|ふか}く/深い/ku/adverb {持|も}ちます/持つ/pr 。","Hold uke's right lapel deep with your right hand."],
   ["{左手|ひだりて} で {受|うけ}/受 の {右袖|みぎそで} を {持|も}ちます/持つ/pr 。 {両手|りょうて} が {受|うけ}/受 の {同|おな}じ {側|がわ} を {持|も}ちます/持つ/pr 。","Hold uke's right sleeve with your left hand. Both hands hold the same side of uke."]]},
  {s:"{崩|くず}しと{作|つく}り", en:"Kuzushi and tsukuri", p:[
   ["{受|うけ}/受 を {右前隅|みぎまえすみ} に {崩|くず}して/崩す/te/te_seq 、 {背負投|せおいなげ} の ように/ように {入|はい}ります/入る/pr 。","Break uke's balance to the right front corner and turn in like seoi-nage."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{両手|りょうて} で {受|うけ}/受 を {右肩|みぎかた} の {上|うえ} に {引|ひ}きます/引く/pr 。","Pull uke over your right shoulder with both hands."],
   ["{同|おな}じ とき に 、 {右足|みぎあし} の {後|うし}ろ で {受|うけ}/受 の {右足|みぎあし} を {払|はら}います/払う/pr 。","At the same time, sweep uke's right leg with the back of your right leg."]]},
  {d:[[K,"この {組|く}み{方|かた}/組み方 は {持|も}ちにくい/持つ/nikui/yasui です ね 。","This grip is hard to take."],
      [S,"そう です ね 。 でも 、 {一度|いちど} {持|も}つ/持つ/dict/to_if と/と:if 、 {受|うけ}/受 は {逃|に}げにくい/逃げる/nikui/yasui です よ 。","Yes. But once you have it, it's hard for uke to escape."]]}
 ]},

 {tech:"{帯取返|おびとりがえし}", n:11, ro:"Obi-tori-gaeshi", cat:"{手技|てわざ} · hand technique",
  how:"Added to the Kodokan list in 2017. Used when uke comes in low and bent forward, for example attacking the legs. Reach over uke's back and grip uke's belt at the back with your right hand; your left hand controls uke's right arm. Step back and lower your body, pull uke's belt up and over, and rotate uke forward over the top so they land on their back beside you.",
  body:[
  {d:[[K,"「 {返|がえし}/返 」 が {付|つ}く/付く/dict {技|わざ} は どんな {技|わざ} です か 。","What kind of technique has “gaeshi” in its name?"],
      [S,"「 {返し技|かえしわざ} 」 です 。 {受|うけ}/受 が {攻|せ}めて/攻める/te/te_seq {来|き}た/来る/past/toki とき に 、 その {力|ちから} を {使|つか}って/使う/te/te_seq {投|な}げます/投げる/pr 。","It's a counter. When uke attacks, you use that force to throw them."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{受|うけ}/受 が {低|ひく}く/低い/ku/adverb {入|はい}って/入る/te/te_seq {来|き}ます/来る/pr 。","Uke comes in low."],
   ["{右手|みぎて} で 、 {上|うえ} から {受|うけ}/受 の {背中|せなか} の {帯|おび} を {握|にぎ}ります/握る/pr 。 {左手|ひだりて} で {受|うけ}/受 の {右腕|みぎうで} を {持|も}ちます/持つ/pr 。","With your right hand, grip the belt on uke's back from above. Hold uke's right arm with your left hand."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{後|うし}ろ に {下|さ}がりながら/下がる/nagara/nagara 、 {帯|おび} を {引|ひ}き{上|あ}げます/引き上げる/pr 。","Step back while pulling the belt up."],
   ["{受|うけ}/受 を {前|まえ} に {回|まわ}して/回す/te/te_seq 、 {背中|せなか} から {落|お}とします/落とす/pr 。","Turn uke over forwards and drop them onto their back."]]},
  {d:[[K,"{背中|せなか} の {帯|おび} は {持|も}ちやすい/持つ/yasui/yasui です か 。","Is the belt on the back easy to hold?"],
      [S,"{受|うけ}/受 が {前|まえ} に {曲|ま}がっている/曲がる/teiru_pl とき は 、 とても {持|も}ちやすい/持つ/yasui/yasui です 。","When uke is bent forward, it's very easy to hold."]]}
 ]},

 {tech:"{双手刈|もろてがり}", n:12, ro:"Morote-gari", cat:"{手技|てわざ} · hand technique",
  how:"Drop your level and step in close, putting your right shoulder against uke's lower abdomen. Wrap both arms around the backs of uke's thighs just above the knees. Pull both legs towards you while driving forwards with your shoulder, so uke falls straight back. A direct leg grab, so it is not allowed in IJF competition, but it remains one of the Kodokan techniques.",
  body:[
  {d:[[K,"「 {双手|もろて} 」 は どういう/どういう {意味|いみ} です か 。","What does “morote” mean?"],
      [S,"「 {両手|りょうて} 」 と {同|おな}じ {意味|いみ} です 。 {両手|りょうて} で {受|うけ}/受 の {両足|りょうあし} を {刈|か}ります/刈る/pr 。","The same as 両手, both hands. You reap both of uke's legs with both hands."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{体|からだ} を {低|ひく}く/低い/ku/adverb して/する/te/te_seq 、 {受|うけ}/受 の {近|ちか}く に {踏|ふ}み{込|こ}みます/踏み込む/pr 。","Lower your body and step in close to uke."],
   ["{右肩|みぎかた} を {受|うけ}/受 の {腹|はら} に {付|つ}けます/付ける/pr 。","Put your right shoulder against uke's belly."],
   ["{両腕|りょううで} で {受|うけ}/受 の {両方|りょうほう} の {太|ふと}もも/太もも の {後|うし}ろ を {持|も}ちます/持つ/pr 。","Hold the backs of both of uke's thighs with both arms."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{両手|りょうて} で {足|あし} を {前|まえ} に {引|ひ}きながら/引く/nagara/nagara 、 {肩|かた} で {受|うけ}/受 を {後|うし}ろ に {押|お}します/押す/pr 。","Pull the legs towards you with both hands while pushing uke back with your shoulder."],
   ["{受|うけ}/受 は {後|うし}ろ に {倒|たお}れます/倒れる/pr 。","Uke falls backwards."]]},
  {d:[[K,"{大|おお}きい {人|ひと} に も {掛|か}けやすい/掛ける/yasui/yasui です か 。","Is it easy to use on a big person too?"],
      [S,"{体|からだ} が {低|ひく}い {人|ひと} は {入|はい}りやすい/入る/yasui/yasui です 。 でも 、 {国際試合|こくさいじあい} で は {足|あし} を {持|も}ってはいけません/持つ/tewaikenai/tewaikenai 。","It's easy to get in for a low person. But in international matches you must not hold the legs."]]}
 ]},

 {tech:"{朽木倒|くちきたおし}", n:13, ro:"Kuchiki-taoshi", cat:"{手技|てわざ} · hand technique",
  how:"Let go of the sleeve and with your left hand grab uke's right leg from behind, at the back of the knee or just above the heel, and pull it up towards you. At the same time the right hand (tsurite on the lapel) pushes uke's upper body backwards. With one leg lifted and the chest pushed back, uke topples straight over backwards like a dead tree. Not allowed in IJF competition (leg grab).",
  body:[
  {d:[[K,"「 {朽木|くちき} 」 は {何|なん}/何 です か 。","What's a kuchiki?"],
      [S,"{古|ふる}く/古い/ku/naru なった/なる/past/clause {木|き} です 。 {受|うけ}/受 は {古|ふる}い {木|き} の ように/ように まっすぐ {後|うし}ろ に {倒|たお}れます/倒れる/pr 。","A tree that has gone old and rotten. Uke falls straight back like an old tree."]]},
  {s:"{作|つく}りと{掛|か}け", en:"Tsukuri and kake", p:[
   ["{左手|ひだりて} を {袖|そで} から {離|はな}して/離す/te/te_seq 、 {受|うけ}/受 の {右足|みぎあし} の {膝|ひざ} の {裏|うら} を {持|も}ちます/持つ/pr 。","Let go of the sleeve with your left hand and hold the back of uke's right knee."],
   ["{左手|ひだりて} で {右足|みぎあし} を {前|まえ} に {引|ひ}き{上|あ}げます/引き上げる/pr 。","Pull uke's right leg up towards you with your left hand."],
   ["{同|おな}じ とき に 、 {釣手|つりて} で {受|うけ}/受 の {上半身|じょうはんしん} を {後|うし}ろ に {押|お}します/押す/pr 。","At the same time push uke's upper body back with the tsurite."]]},
  {d:[[K,"{片足|かたあし} で {立|た}つ/立つ/dict/clause {受|うけ}/受 は {倒|たお}れやすい/倒れる/yasui/yasui です ね 。","Uke standing on one leg falls over easily, doesn't he?"],
      [S,"そう です 。 {上|うえ} と {下|した} を {反対|はんたい} の {方向|ほうこう} に {動|うご}かす/動かす/dict の が コツ です 。","Right. The trick is to move the top and bottom in opposite directions."]]}
 ]},

 {tech:"{踵返|きびすがえし}", n:14, ro:"Kibisu-gaeshi", cat:"{手技|てわざ} · hand technique",
  how:"When uke steps forward with the right foot, drop and grab uke's right heel from behind with your left hand and pull it sharply towards you, so the foot slides out from under them. Your right hand on the lapel pushes uke's upper body back and down. Similar to kuchiki-taoshi, but the grip is on the heel rather than the back of the knee and the foot is pulled along the mat. Not allowed in IJF competition.",
  body:[
  {d:[[K,"{踵|かかと} は 「 きびす 」 と も {読|よ}みます/読む/pr か 。","Can 踵 also be read “kibisu”?"],
      [S,"はい 、 {古|ふる}い {読|よ}み{方|かた}/読み方 です 。 {受|うけ}/受 の {踵|かかと} を {持|も}って/持つ/te/te_seq {返|かえ}す/返す/dict/clause {技|わざ} です 。","Yes, it's an old reading. It's a technique where you take uke's heel and turn them over."]]},
  {s:"{作|つく}りと{掛|か}け", en:"Tsukuri and kake", p:[
   ["{受|うけ}/受 が {右足|みぎあし} を {前|まえ} に {出|だ}した/出す/past/toki とき 、 {体|からだ} を {低|ひく}く/低い/ku/adverb します/する/pr 。","When uke puts the right foot forward, lower your body."],
   ["{左手|ひだりて} で {受|うけ}/受 の {右|みぎ} の {踵|かかと} を {後|うし}ろ から {持|も}ちます/持つ/pr 。","Hold uke's right heel from behind with your left hand."],
   ["{踵|かかと} を {強|つよ}く/強い/ku/adverb {前|まえ} に {引|ひ}いて/引く/te/te_seq 、 {右手|みぎて} で {受|うけ}/受 を {後|うし}ろ に {押|お}します/押す/pr 。","Pull the heel sharply towards you and push uke back with your right hand."]]},
  {d:[[K,"{朽木倒|くちきたおし} と {何|なに}/何 が {違|ちが}います/違う/pr か 。","How is it different from kuchiki-taoshi?"],
      [S,"{朽木倒|くちきたおし} は {膝|ひざ} の {裏|うら} 、 {踵返|きびすがえし} は {踵|かかと} を {持|も}ちます/持つ/pr 。 {踵|かかと} は {小|ちい}さい から/から:because 、 {少|すこ}し {持|も}ちにくい/持つ/nikui/yasui です 。","Kuchiki-taoshi holds the back of the knee, kibisu-gaeshi the heel. The heel is small, so it's a little harder to hold."]]}
 ]},

 {tech:"{内股|うちまた}すかし", n:15, ro:"Uchi-mata-sukashi", cat:"{手技|てわざ} · hand technique (counter)",
  how:"A counter to uchi-mata. As uke attacks with right uchi-mata and swings the right leg up between your legs towards your left inner thigh, move your left leg back out of the way (or lift it) so the attack meets only air. Uke is left balanced on one leg with their weight going forward. Turn uke over with both hands towards your left front; uke falls on their back. Because the throw is done entirely with the hands, it is a hand technique.",
  body:[
  {d:[[K,"「 すかす 」 は どういう/どういう {意味|いみ} です か 。","What does “sukasu” mean?"],
      [S,"{相手|あいて} の {技|わざ} が {当|あ}たらない/当たる/nai ように 、 {体|からだ} を {外|はず}す/外す/dict こと です 。 {受|うけ}/受 の {足|あし} は {空|そら} を {切|き}ります/切る/pr 。","Moving your body so that the opponent's technique doesn't connect. Uke's leg cuts only air."]]},
  {s:"{受|うけ}の{技|わざ}", en:"Uke's attack", p:[
   ["{受|うけ}/受 が {右|みぎ} の {内股|うちまた} で {攻|せ}めて/攻める/te/te_seq {来|き}ます/来る/pr 。","Uke attacks with right uchi-mata."],
   ["{受|うけ}/受 の {右足|みぎあし} が 、 {自分|じぶん} の {両足|りょうあし} の {間|あいだ} に {入|はい}って/入る/te/te_seq {来|き}ます/来る/pr 。","Uke's right leg comes in between your legs."]]},
  {s:"すかし", en:"Making it miss", p:[
   ["{左足|ひだりあし} を {後|うし}ろ に {引|ひ}いて/引く/te/te_seq 、 {受|うけ}/受 の {足|あし} を {外|はず}します/外す/pr 。","Draw your left leg back and get it out of the way of uke's leg."],
   ["{受|うけ}/受 は {片足|かたあし} で {立|た}って/立つ/te/te_seq 、 {前|まえ} に バランス を {崩|くず}します/崩す/pr 。","Uke is left standing on one leg and loses balance forward."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{両手|りょうて} で {受|うけ}/受 を {自分|じぶん} の {左前|ひだりまえ} に {回|まわ}して/回す/te/te_seq 、 {投|な}げます/投げる/pr 。","Turn uke over to your left front with both hands and throw."]]},
  {d:[[K,"{足|あし} を {外|はず}す/外す/dict/clause タイミング は むずかしい です ね 。","The timing of moving the leg is hard."],
      [S,"はい 。 {早|はや}い/早い/dict/to_if と/と:if 、 {受|うけ}/受 は {技|わざ} を やめます/やめる/pr 。 {遅|おそ}い/遅い/dict/to_if と/と:if 、 {投|な}げられます/投げる/passpr/passive 。","Yes. Too early and uke stops the technique. Too late and you get thrown."]]}
 ]},

 {tech:"{小内返|こうちがえし}", n:16, ro:"Ko-uchi-gaeshi", cat:"{手技|てわざ} · hand technique (counter)",
  how:"A counter to ko-uchi-gari. As uke reaps at your right heel from the inside with the sole of their right foot, lift or slide your right foot away so the reap misses. Uke's attacking foot is now in the air and their weight is moving forward onto you. Turn uke with both hands towards your left: the hikite pulls uke's right sleeve down and round, the tsurite pushes the same way, and uke falls onto their side and back.",
  body:[
  {d:[[K,"これ も {返し技|かえしわざ} です か 。","Is this a counter too?"],
      [S,"はい 。 {小内刈|こうちがり} の {返し技|かえしわざ} です 。 {小内刈|こうちがり} は {足|あし} が {小|ちい}さく/小さい/ku/adverb {動|うご}く/動く/dict から/から:because 、 {返|かえ}しにくい/返す/nikui/yasui です 。","Yes. It's the counter to ko-uchi-gari. Ko-uchi-gari is a small foot movement, so it's hard to counter."]]},
  {s:"{受|うけ}の{技|わざ}", en:"Uke's attack", p:[
   ["{受|うけ}/受 は {右足|みぎあし} の {裏|うら} で 、 {内側|うちがわ} から {自分|じぶん} の {右|みぎ} の {踵|かかと} を {刈|か}りに/刈る/stem {来|き}ます/来る/pr 。","Uke comes to reap your right heel from the inside with the sole of the right foot."]]},
  {s:"{返|かえ}し", en:"The counter", p:[
   ["{右足|みぎあし} を {上|うえ} に {上|あ}げて/上げる/te/te_seq 、 {受|うけ}/受 の {足|あし} を {外|はず}します/外す/pr 。","Lift your right foot and let uke's foot miss."],
   ["{受|うけ}/受 の {足|あし} は {空|そら} を {切|き}って/切る/te/te_seq 、 {受|うけ}/受 の {重心|じゅうしん} が {前|まえ} に {来|き}ます/来る/pr 。","Uke's foot cuts the air and their weight comes forward."],
   ["{両手|りょうて} で {受|うけ}/受 を {自分|じぶん} の {左|ひだり} に {回|まわ}して/回す/te/te_seq 、 {投|な}げます/投げる/pr 。","Turn uke to your left with both hands and throw."]]},
  {d:[[K,"{受|うけ}/受 は どう {倒|たお}れます/倒れる/pr か 。","How does uke fall?"],
      [S,"{横|よこ} から {背中|せなか} に {倒|たお}れます/倒れる/pr 。 {横受身|よこうけみ} を {練習|れんしゅう}した/練習する/past/hougaii ほう が いい です よ 。","Onto the side and back. You'd better practise side breakfalls."]]}
 ]}
);

// ---------- Chapter 17 · 腰技 17–21 · grammar: 〜すぎる ----------
Object.assign(LEXJ, {
 "腰技":["こしわざ","hip techniques","n","",[]],
 "浮腰":["うきごし","floating hip throw","technique","",[]],
 "腰車":["こしぐるま","hip wheel","technique","",[]],
 "釣込腰":["つりこみごし","lifting-pulling hip throw","technique","釣り込む = lift and draw in.",[]],
 "袖釣込腰":["そでつりこみごし","sleeve lifting-pulling hip throw","technique","",[]],
 "釣り込む":["つりこむ","to lift and draw in (with the hands)","v5","",[]],
 "ひねる":["","to twist","v5","",[]],
 "巻く":["まく","to wrap, wind","v5","",[]],
 "抱える":["かかえる","to hold in the arms, wrap up","v1","",[]],
 "右腰":["みぎごし","right hip","n","",[]],
 "左腰":["ひだりごし","left hip","n","",[]],
 "半分":["はんぶん","half","n","",[]],
 "大釣込腰":["おおつりこみごし","major tsurikomi-goshi (higher hips)","n","",[]],
 "小釣込腰":["こつりこみごし","minor tsurikomi-goshi (very low hips)","n","",[]],
 "下げる":["さげる","to lower","v1","",[]],
 "真上":["まうえ","straight up, directly above","n","",[]],
 "胴":["どう","trunk, torso","n","",[]],
 "腰の回転":["こしのかいてん","rotation of the hips","n","",[]],
 "回転":["かいてん","rotation","n","",[]],
 "持ち方":["もちかた","way of holding","n","",[]],
 "頭の後ろ":["あたまのうしろ","back of the head","n","",[]],
 "似る":["にる","to resemble","v1","似ています = looks like, is similar.",[]],
 "間違い":["まちがい","mistake","n","",[]],
 "引き出す":["ひきだす","to draw out, pull out","v5","",[]],
 "くぐる":["","to duck under, pass under","v5","",[]],
 "釣る":["つる","to lift up; to fish","v5","",[]],
 "込む":["こむ","to go in, draw in (in compounds)","v5","",[]],
 "ずっと":["","much (more), far","adv","",[]]
});
addKanji(`
転|テン|ころ.がる|roll, turn|N3
巻|カン|ま.く|roll up, wind|N2
抱|ホウ|だ.く・かか.える|embrace, hold|N2
半|ハン|なか.ば|half|N5
胴|ドウ|—|trunk, torso|N1
似|ジ|に.る|resemble|N3
違|イ|ちが.う|differ|N4
`);

JUDO_DOC.push(
 {h:"{第十七章|だいじゅうななしょう}　{腰技|こしわざ}（{一|いち}）", en:"Chapter 17 · Hip techniques (1)", lv:"N4 · 〜すぎる"},
 {dlg:[
  [K,"{先生|せんせい} 、 {腰技|こしわざ} は {全部|ぜんぶ} で いくつ あります/ある/pr か 。","Sensei, how many hip techniques are there in all?"],
  [S,"{十|とお} です 。 {腰技|こしわざ} は {腰|こし} を {受|うけ}/受 の {体|からだ} に {付|つ}けて/付ける/te/te_seq 、 {腰|こし} で {投|な}げます/投げる/pr 。","Ten. In hip techniques you put your hips against uke's body and throw with your hips."],
  [S,"{一番|いちばん} {多|おお}い {間違|まちが}い/間違い は 、 {腰|こし} が {高|たか}すぎる/高い/sugiru/sugiru こと です 。","The most common mistake is having your hips too high."]
 ]},

 {tech:"{浮腰|うきごし}", n:17, ro:"Uki-goshi", cat:"{腰技|こしわざ} · hip technique",
  how:"Kuzushi to uke's front/right front corner: the hikite pulls uke's right sleeve forward. Tsukuri: step your right foot in front of uke's right foot and turn, wrapping your right arm round uke's waist (hand on uke's back or belt). Only your right hip goes across uke's front, shallowly — about half as far as in ō-goshi. Kake: without lifting with the legs, twist your upper body strongly to the left; uke floats over the side of your hip and falls in front of you.",
  body:[
  {d:[[K,"{浮腰|うきごし} と {大腰|おおごし} は {何|なに}/何 が {違|ちが}います/違う/pr か 。","What's the difference between uki-goshi and ō-goshi?"],
      [S,"{浮腰|うきごし} は {腰|こし} を {半分|はんぶん} だけ {入|い}れます/入れる/pr 。 {足|あし} で {持|も}ち{上|あ}げないで/持ち上げる/naidew 、 {体|からだ} を ひねって/ひねる/te/te_seq {投|な}げます/投げる/pr 。","In uki-goshi you put your hips in only halfway. You don't lift with your legs; you twist your body and throw."]]},
  {s:"{崩|くず}し", en:"Kuzushi", p:[
   ["{引手|ひきて} で {受|うけ}/受 の {右袖|みぎそで} を {前|まえ} に {引|ひ}いて/引く/te/te_seq 、 {右前隅|みぎまえすみ} に {崩|くず}します/崩す/pr 。","Pull uke's right sleeve forward with the hikite and break balance to the right front corner."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{右足|みぎあし} を {受|うけ}/受 の {右足|みぎあし} の {前|まえ} に {出|だ}して/出す/te/te_seq 、 {体|からだ} を {回|まわ}します/回す/pr 。","Put your right foot in front of uke's right foot and turn your body."],
   ["{右腕|みぎうで} を {受|うけ}/受 の {腰|こし} に {回|まわ}して/回す/te/te_seq 、 {右手|みぎて} を {受|うけ}/受 の {背中|せなか} に {当|あ}てます/当てる/pr 。","Wrap your right arm round uke's waist and put your right hand on uke's back."],
   ["{右腰|みぎごし} を {受|うけ}/受 の {体|からだ} の {前|まえ} に {少|すこ}し だけ {入|い}れます/入れる/pr 。","Put your right hip just a little in front of uke's body."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{上半身|じょうはんしん} を {左|ひだり} に {強|つよ}く/強い/ku/adverb ひねります/ひねる/pr 。","Twist your upper body strongly to the left."],
   ["{受|うけ}/受 は {腰|こし} の {横|よこ} を {浮|う}いて/浮く/te/te_seq {回|まわ}り/回る/stem 、 {前|まえ} に {落|お}ちます/落ちる/pr 。","Uke floats round the side of your hip and falls in front."]]},
  {d:[[K,"{腰|こし} を {深|ふか}く/深い/ku/adverb {入|い}れた/入れる/past/hougaii ほう が いい です か 。","Should I put my hips in deep?"],
      [S,"いいえ 、 {浮腰|うきごし} で は {入|い}れすぎないで/入れる/sugiru/sugiru ください 。 {深|ふか}すぎる/深い/sugiru/sugiru と/と:if 、 {大腰|おおごし} に なります/なる/pr 。","No, in uki-goshi don't put them in too far. Too deep and it becomes ō-goshi."]]}
 ]},

 {tech:"{大腰|おおごし}", n:18, ro:"Ō-goshi", cat:"{腰技|こしわざ} · hip technique",
  how:"Kuzushi to the front: the hikite pulls uke's right sleeve forward and up so uke comes onto their toes. Tsukuri: step in and turn so that your hips go fully across in front of uke's hips, with your back against uke's chest. Your right arm goes round uke's waist (right hand on the back or belt) and pulls uke tight. Bend your knees so your belt is below uke's belt. Kake: straighten your legs to lift uke onto your hips, then pull with the hikite and turn to throw uke over your hips in front of you.",
  body:[
  {d:[[K,"{大腰|おおごし} は {前|まえ} に {習|なら}いました/習う/pp 。 {大切|たいせつ} な/な/na ところ は {何|なん}/何 です か 。","I've learned ō-goshi before. What are the important points?"],
      [S,"{腰|こし} を {深|ふか}く/深い/ku/adverb {入|い}れる/入れる/dict/clause こと と 、 {腰|こし} を {低|ひく}く/低い/ku/adverb する/する/dict/clause こと です 。","Putting your hips in deep, and getting your hips low."]]},
  {s:"{崩|くず}し", en:"Kuzushi", p:[
   ["{引手|ひきて} で {受|うけ}/受 を {前|まえ} と {上|うえ} に {引|ひ}きます/引く/pr 。 {受|うけ}/受 は つま{先|さき}/つま先 で {立|た}ちます/立つ/pr 。","Pull uke forward and up with the hikite. Uke rises onto their toes."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{体|からだ} を {回|まわ}して/回す/te/te_seq 、 {腰|こし} を {全部|ぜんぶ} {受|うけ}/受 の {前|まえ} に {入|い}れます/入れる/pr 。","Turn and put your hips fully in front of uke."],
   ["{右腕|みぎうで} で {受|うけ}/受 の {腰|こし} を {抱|かか}えて/抱える/te/te_seq 、 {自分|じぶん} の {体|からだ} に {付|つ}けます/付ける/pr 。","Wrap uke's waist with your right arm and draw them against your body."],
   ["{膝|ひざ} を {曲|ま}げて/曲げる/te/te_seq 、 {自分|じぶん} の {帯|おび} を {受|うけ}/受 の {帯|おび} より {下|した} に {下|さ}げます/下げる/pr 。","Bend your knees and bring your belt lower than uke's belt."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{膝|ひざ} を {伸|の}ばして/伸ばす/te/te_seq 、 {受|うけ}/受 を {腰|こし} に {乗|の}せます/乗せる/pr 。","Straighten your knees and lift uke onto your hips."],
   ["{引手|ひきて} を {引|ひ}きながら/引く/nagara/nagara {体|からだ} を {回|まわ}して/回す/te/te_seq 、 {前|まえ} に {投|な}げます/投げる/pr 。","Turn your body while pulling with the hikite, and throw forward."]]},
  {d:[[K,"{受|うけ}/受 が {重|おも}すぎる/重い/sugiru/sugiru とき は どう します/する/pr か 。","What do I do when uke is too heavy?"],
      [S,"{腕|うで} で {持|も}ち{上|あ}げないで/持ち上げる/naidew ください 。 {足|あし} を {伸|の}ばす/伸ばす/dict/clause {力|ちから} で {上|あ}げます/上げる/pr 。","Don't lift with your arms. You lift with the power of straightening your legs."]]}
 ]},

 {tech:"{腰車|こしぐるま}", n:19, ro:"Koshi-guruma", cat:"{腰技|こしわざ} · hip technique",
  how:"Kuzushi to uke's front/right front corner with the hikite. Tsukuri: step in and turn, wrapping your right arm round uke's neck (around the back of the head and neck, not the waist). Your hips go across in front of uke and further — your right hip passes beyond uke's right hip — so uke's body is draped over your hip. Kake: pull down with the hikite and rotate your upper body to the left; uke turns over your hip like a wheel. Hold the neck firmly but do not squeeze it.",
  body:[
  {d:[[K,"{大腰|おおごし} と {似|に}ています/似る/teiru ね 。","It looks like ō-goshi."],
      [S,"はい 。 でも 、 {腰車|こしぐるま} は {右腕|みぎうで} で {受|うけ}/受 の {首|くび} を {抱|かか}えます/抱える/pr 。 {腰|こし} も もっと {深|ふか}く/深い/ku/adverb {入|い}れます/入れる/pr 。","Yes. But in koshi-guruma your right arm wraps uke's neck. And your hips go in even deeper."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{引手|ひきて} で {受|うけ}/受 を {右前隅|みぎまえすみ} に {引|ひ}きながら/引く/nagara/nagara 、 {体|からだ} を {回|まわ}します/回す/pr 。","Turn while pulling uke to the right front corner with the hikite."],
   ["{右腕|みぎうで} を {受|うけ}/受 の {首|くび} の {後|うし}ろ に {回|まわ}します/回す/pr 。","Wrap your right arm round the back of uke's neck."],
   ["{右腰|みぎごし} が {受|うけ}/受 の {右腰|みぎごし} より {外|そと} に {出|で}る/出る/dict ように 、 {腰|こし} を {深|ふか}く/深い/ku/adverb {入|い}れます/入れる/pr 。","Put your hips in deep so that your right hip comes out beyond uke's right hip."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{引手|ひきて} を {下|した} に {引|ひ}いて/引く/te/te_seq 、 {上半身|じょうはんしん} を {左|ひだり} に {回|まわ}します/回す/pr 。","Pull the hikite down and turn your upper body to the left."],
   ["{受|うけ}/受 は {腰|こし} の {上|うえ} を {車|くるま} の ように/ように {回|まわ}って/回る/te/te_seq {落|お}ちます/落ちる/pr 。","Uke turns over your hip like a wheel and falls."]]},
  {d:[[K,"{首|くび} を {強|つよ}く/強い/ku/adverb {持|も}っても/持つ/temoii/temoii いい です か 。","Is it OK to hold the neck hard?"],
      [S,"{強|つよ}く/強い/ku/adverb {持|も}ちすぎないで/持つ/sugiru/sugiru ください 。 {首|くび} を {絞|し}めないで/絞める/naide/naidekudasai ください 。 {受|うけ}/受 の {体|からだ} を {自分|じぶん} に {付|つ}ける/付ける/dict/clause だけ です 。","Don't hold it too hard. Don't squeeze the neck. It's only to keep uke's body against you."]]}
 ]},

 {tech:"{釣込腰|つりこみごし}", n:20, ro:"Tsurikomi-goshi", cat:"{腰技|こしわざ} · hip technique",
  how:"The name describes the hand action: tsuri (lift) and komi (draw in). Grip lapel and sleeve normally. Kuzushi: the tsurite lifts uke's left lapel upward and forward while the hikite pulls forward, so uke rises onto their toes. Tsukuri: turn in, keeping the lapel grip and the right elbow down, and drop your hips well below uke's belt with knees deeply bent; your back fits against uke's front. Kake: straighten your legs and pull, throwing uke over your hips. Ō-tsurikomi-goshi uses a higher grip and hips at belt level; ko-tsurikomi-goshi drops the hips very low under uke's thighs.",
  body:[
  {d:[[K,"「 {釣|つ}り{込|こ}む/釣り込む 」 は どういう/どういう {意味|いみ} です か 。","What does tsurikomu mean?"],
      [S,"「 {釣|つ}る/釣る 」 は {上|うえ} に {上|あ}げる/上げる/dict/clause こと 、 「 {込|こ}む 」 は {中|なか} に {入|い}れる/入れる/dict/clause こと です 。 {手|て} で {受|うけ}/受 を {上|うえ} と {前|まえ} に {引|ひ}き{出|だ}します/引き出す/pr 。","Tsuru is raising up, komu is drawing in. With your hands you draw uke up and forward."]]},
  {s:"{崩|くず}し", en:"Kuzushi", p:[
   ["{釣手|つりて} で {受|うけ}/受 の {左|ひだり} の {襟|えり} を {上|うえ} に {釣|つ}り{上|あ}げます/釣り上げる/pr 。 {引手|ひきて} は {前|まえ} に {引|ひ}きます/引く/pr 。","Lift uke's left lapel upwards with the tsurite. The hikite pulls forward."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{体|からだ} を {回|まわ}して/回す/te/te_seq 、 {背中|せなか} を {受|うけ}/受 の {体|からだ} の {前|まえ} に {付|つ}けます/付ける/pr 。","Turn in and put your back against the front of uke's body."],
   ["{膝|ひざ} を {深|ふか}く/深い/ku/adverb {曲|ま}げて/曲げる/te/te_seq 、 {腰|こし} を {受|うけ}/受 の {帯|おび} より ずっと {下|した} に {下|さ}げます/下げる/pr 。","Bend your knees deeply and bring your hips well below uke's belt."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{膝|ひざ} を {伸|の}ばしながら/伸ばす/nagara/nagara 、 {両手|りょうて} で {前|まえ} に {引|ひ}いて/引く/te/te_seq {投|な}げます/投げる/pr 。","Straightening your knees, pull forward with both hands and throw."]]},
  {d:[[K,"{大釣込腰|おおつりこみごし} と {小釣込腰|こつりこみごし} が あります/ある/pr か 。","Are there ō- and ko-tsurikomi-goshi?"],
      [S,"はい 。 {大|おお}きい {方|ほう} は {腰|こし} を {帯|おび} の {高|たか}さ/高さ に {入|い}れます/入れる/pr 。 {小|ちい}さい {方|ほう} は {腰|こし} を とても {低|ひく}く/低い/ku/adverb します/する/pr 。","Yes. In the major one the hips go in at belt height. In the minor one the hips go very low."]]}
 ]},

 {tech:"{袖釣込腰|そでつりこみごし}", n:21, ro:"Sode-tsurikomi-goshi", cat:"{腰技|こしわざ} · hip technique",
  how:"Both hands hold sleeves: the right hand grips uke's left sleeve (near the elbow) and the left hand uke's right sleeve. Kuzushi: push uke's left arm straight up with the right hand while the left hand pulls uke's right sleeve forward, so uke is drawn forward and up. Tsukuri: turn in underneath uke's raised left arm, dropping the hips low with the knees bent, back against uke's front. Kake: straighten your legs and pull with both hands, throwing uke over your hips.",
  body:[
  {d:[[K,"{襟|えり} を {持|も}たない/持つ/nai {釣込腰|つりこみごし} です か 。","Is it tsurikomi-goshi without the lapel?"],
      [S,"そう です 。 {両手|りょうて} で {受|うけ}/受 の {両方|りょうほう} の {袖|そで} を {持|も}ちます/持つ/pr 。","That's right. Both your hands hold uke's two sleeves."]]},
  {s:"{組|く}み{方|かた}と{崩|くず}し", en:"Grip and kuzushi", p:[
   ["{右手|みぎて} で {受|うけ}/受 の {左袖|ひだりそで} を {持|も}ちます/持つ/pr 。 {左手|ひだりて} で {受|うけ}/受 の {右袖|みぎそで} を {持|も}ちます/持つ/pr 。","Hold uke's left sleeve with your right hand and uke's right sleeve with your left hand."],
   ["{右手|みぎて} で {受|うけ}/受 の {左腕|ひだりうで} を {真上|まうえ} に {上|あ}げます/上げる/pr 。","With your right hand, push uke's left arm straight up."],
   ["{左手|ひだりて} で {受|うけ}/受 の {右袖|みぎそで} を {前|まえ} に {引|ひ}きます/引く/pr 。","With your left hand, pull uke's right sleeve forward."]]},
  {s:"{作|つく}りと{掛|か}け", en:"Tsukuri and kake", p:[
   ["{受|うけ}/受 の {左腕|ひだりうで} の {下|した} を くぐって/くぐる/te/te_seq 、 {体|からだ} を {回|まわ}します/回す/pr 。","Duck under uke's left arm and turn."],
   ["{腰|こし} を {低|ひく}く/低い/ku/adverb して/する/te/te_seq 、 {背中|せなか} を {受|うけ}/受 の {前|まえ} に {付|つ}けます/付ける/pr 。","Lower your hips and put your back against uke's front."],
   ["{膝|ひざ} を {伸|の}ばして/伸ばす/te/te_seq 、 {両手|りょうて} で {引|ひ}いて/引く/te/te_seq {投|な}げます/投げる/pr 。","Straighten your knees, pull with both hands and throw."]]},
  {d:[[K,"{腕|うで} を {上|あ}げすぎる/上げる/sugiru/sugiru と/と:if どう なります/なる/pr か 。","What happens if I lift the arm too much?"],
      [S,"{受|うけ}/受 の {肘|ひじ}/ひじ が {痛|いた}く/痛い/ku/naru なります/なる/pr 。 {真上|まうえ} に {上|あ}げて/上げる/te/te_seq 、 {横|よこ} に ひねりすぎない/ひねる/sugiru/sugiru ように して/する/te ください 。","Uke's elbow will hurt. Lift straight up, and take care not to twist it sideways too much."]]}
 ]}
);

// ---------- Chapter 18 · 腰技 22–26 · grammar: 〜ために ----------
Object.assign(LEXJ, {
 "ために":["","in order to …, for …","particle","Dictionary form + ために = in order to; noun + のために = for.",["tameni"]],
 "釣腰":["つりごし","lifting hip throw (belt grip)","technique","",[]],
 "跳腰":["はねごし","spring hip throw","technique","",[]],
 "移腰":["うつりごし","changing hip throw","technique","",[]],
 "後腰":["うしろごし","back hip throw","technique","",[]],
 "跳ね上げる":["はねあげる","to spring up, flick up","v1","",[]],
 "跳ねる":["はねる","to spring, jump","v1","",[]],
 "移る":["うつる","to move, shift (to another place)","v5","",[]],
 "移す":["うつす","to move (something) across","v5","",[]],
 "外側":["そとがわ","outside","n","",[]],
 "裏側":["うらがわ","back side","n","太ももの裏側 = back of the thigh.",[]],
 "表側":["おもてがわ","front side","n","",[]],
 "大釣腰":["おおつりごし","major tsuri-goshi (grip over the arm)","n","",[]],
 "小釣腰":["こつりごし","minor tsuri-goshi (grip under the arm)","n","",[]],
 "空中":["くうちゅう","in the air, mid-air","n","",[]],
 "突き出す":["つきだす","to thrust out","v5","腰を突き出す = thrust the hips forward.",[]],
 "抱き上げる":["だきあげる","to lift up in one's arms","v1","",[]],
 "腹筋":["ふっきん","stomach muscles","n","",[]],
 "力強い":["ちからづよい","powerful","i-adj","",[]],
 "腰を入れる":["こしをいれる","to put the hips in","v1","",[]],
 "引き寄せる":["ひきよせる","to draw in, pull close","v1","",[]],
 "届く":["とどく","to reach","v5","",[]],
 "遠い":["とおい","far","i-adj","",[]],
 "長い":["ながい","long","i-adj","",[]],
 "正しい":["ただしい","correct, proper","i-adj","",[]],
 "形:shape":["かたち","shape, form","n","",[]],
 "要る":["いる","to need, be needed","v5","",[]],
 "そのまま":["","as it is, straight (on)","adv","",[]]
});
addKanji(`
跳|チョウ|は.ねる・と.ぶ|jump, spring|N1
移|イ|うつ.る・うつ.す|shift, move|N3
表|ヒョウ|おもて|surface, front|N3
突|トツ|つ.く|thrust|N2
筋|キン|すじ|muscle|N2
寄|キ|よ.る・よ.せる|approach, draw near|N3
届|—|とど.く|reach|N3
遠|エン|とお.い|far|N4
正|セイ・ショウ|ただ.しい|correct|N4
要|ヨウ|い.る|need|N3
`);

JUDO_DOC.push(
 {h:"{第十八章|だいじゅうはっしょう}　{腰技|こしわざ}（{二|に}）", en:"Chapter 18 · Hip techniques (2)", lv:"N4 · 〜ために"},
 {dlg:[
  [K,"{先生|せんせい} 、 {腰|こし} を {低|ひく}く/低い/ku/adverb する/する/dict ために 、 {毎日|まいにち} {練習|れんしゅう} を しています/する/teiru 。","Sensei, I'm practising every day to get my hips low."],
  [S,"いい です ね 。 {今日|きょう} は {足|あし} も {使|つか}う/使う/dict/clause {腰技|こしわざ} を {教|おし}えます/教える/pr 。","Good. Today I'll teach hip techniques that use the legs as well."]
 ]},

 {tech:"{払腰|はらいごし}", n:22, ro:"Harai-goshi", cat:"{腰技|こしわざ} · hip technique",
  how:"Kuzushi to uke's right front corner, lifting with the tsurite and pulling with the hikite so uke's weight comes onto the right foot. Tsukuri: step the right foot in front of uke's right foot, pivot and bring the left foot in so your right hip is against uke's lower abdomen; your right hand can grip the lapel or reach round uke's back. Kake: balancing on your left leg, swing your straight right leg back and sweep the outside front of uke's right thigh with the back of your thigh, while pulling down and round with both hands. Uke's legs are swept from under them and they rotate over your hip.",
  body:[
  {d:[[K,"{払腰|はらいごし} は {腰|こし} と {足|あし} を {両方|りょうほう} {使|つか}います/使う/pr ね 。","Harai-goshi uses both the hip and the leg, doesn't it?"],
      [S,"そう です 。 {腰|こし} に {乗|の}せた/乗せる/past/clause {受|うけ}/受 の {足|あし} を 、 {自分|じぶん} の {足|あし} で {払|はら}います/払う/pr 。","Right. You sweep away the legs of an uke you've loaded on your hip, using your own leg."]]},
  {s:"{崩|くず}し", en:"Kuzushi", p:[
   ["{受|うけ}/受 を {崩|くず}す/崩す/dict ために 、 {釣手|つりて} で {上|うえ} に 、 {引手|ひきて} で {前|まえ} に {引|ひ}きます/引く/pr 。","To break uke's balance, lift with the tsurite and pull forward with the hikite."],
   ["{受|うけ}/受 の {重心|じゅうしん} が {右足|みぎあし} の つま{先|さき}/つま先 に {乗|の}ります/乗る/pr 。","Uke's weight comes onto the toes of their right foot."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{右足|みぎあし} を {受|うけ}/受 の {右足|みぎあし} の {前|まえ} に {出|だ}して/出す/te/te_seq 、 {左足|ひだりあし} を {引|ひ}き{寄|よ}せます/引き寄せる/pr 。","Put your right foot in front of uke's right foot and draw your left foot in."],
   ["{右腰|みぎごし} を {受|うけ}/受 の おなか の {下|した} に {付|つ}けます/付ける/pr 。","Put your right hip against the lower part of uke's stomach."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{左足|ひだりあし} {一本|いっぽん} で {立|た}ちます/立つ/pr 。","Stand on your left leg alone."],
   ["{右足|みぎあし} を まっすぐ {伸|の}ばして/伸ばす/te/te_seq 、 {太|ふと}もも/太もも の {裏側|うらがわ} で {受|うけ}/受 の {右|みぎ} の {太|ふと}もも/太もも を {後|うし}ろ に {払|はら}います/払う/pr 。","Straighten your right leg and sweep uke's right thigh backwards with the back of your thigh."],
   ["{同|おな}じ とき に 、 {両手|りょうて} で {下|した} に {引|ひ}いて/引く/te/te_seq {回|まわ}します/回す/pr 。","At the same time, pull down and turn with both hands."]]},
  {d:[[K,"{足|あし} が {受|うけ}/受 に {届|とど}きません/届く/pn 。","My leg doesn't reach uke."],
      [S,"{腰|こし} が {受|うけ}/受 から {遠|とお}すぎます/遠い/sugiru/sugiru 。 {腰|こし} を {受|うけ}/受 に {付|つ}ける/付ける/dict ために 、 もっと {深|ふか}く/深い/ku/adverb {踏|ふ}み{込|こ}んでください/踏み込む/tekudasai/tekudasai 。","Your hips are too far from uke. Step in deeper to get your hips against uke."]]}
 ]},

 {tech:"{釣腰|つりごし}", n:23, ro:"Tsuri-goshi", cat:"{腰技|こしわざ} · hip technique",
  how:"The tsurite grips uke's belt instead of the lapel. In ō-tsuri-goshi the right hand reaches over uke's left arm to take the belt at uke's back; in ko-tsuri-goshi it goes under uke's left arm. Kuzushi: pull uke forward with the hikite and lift with the belt grip. Tsukuri: turn in, hips lower than uke's and fully across uke's front. Kake: lift uke by the belt as you straighten your legs, and throw over the hips.",
  body:[
  {d:[[K,"{釣腰|つりごし} は {何|なに}/何 を {持|も}ちます/持つ/pr か 。","What do you hold for tsuri-goshi?"],
      [S,"{右手|みぎて} で {受|うけ}/受 の {帯|おび} を {持|も}ちます/持つ/pr 。 {帯|おび} で {受|うけ}/受 を {釣|つ}り{上|あ}げる/釣り上げる/dict/clause {技|わざ} です 。","Your right hand holds uke's belt. It's a technique where you lift uke by the belt."]]},
  {s:"{組|く}み{方|かた}", en:"Grip — two ways", p:[
   ["{右腕|みぎうで} を {受|うけ}/受 の {左腕|ひだりうで} の {上|うえ} から {回|まわ}して/回す/te/te_seq 、 {背中|せなか} の {帯|おび} を {持|も}つ/持つ/dict/to_if と/と:if 、 「 {大釣腰|おおつりごし} 」 です 。","Reach your right arm over uke's left arm and take the belt at the back: that's ō-tsuri-goshi."],
   ["{受|うけ}/受 の {左|ひだり} の {脇|わき} の {下|した} から {帯|おび} を {持|も}つ/持つ/dict/to_if と/と:if 、 「 {小釣腰|こつりごし} 」 です 。","Take the belt from under uke's left armpit: that's ko-tsuri-goshi."]]},
  {s:"{作|つく}りと{掛|か}け", en:"Tsukuri and kake", p:[
   ["{引手|ひきて} で {前|まえ} に {引|ひ}いて/引く/te/te_seq 、 {帯|おび} で {受|うけ}/受 を {上|うえ} に {引|ひ}き{上|あ}げます/引き上げる/pr 。","Pull forward with the hikite and pull uke up by the belt."],
   ["{体|からだ} を {回|まわ}して/回す/te/te_seq 、 {腰|こし} を {受|うけ}/受 の {腰|こし} より {低|ひく}く/低い/ku/adverb {入|い}れます/入れる/pr 。","Turn and put your hips in lower than uke's hips."],
   ["{膝|ひざ} を {伸|の}ばしながら/伸ばす/nagara/nagara 、 {帯|おび} を {持|も}ち{上|あ}げて/持ち上げる/te/te_seq {投|な}げます/投げる/pr 。","Lift with the belt as you straighten your knees, and throw."]]},
  {d:[[K,"{帯|おび} が {長|なが}すぎる/長い/sugiru/sugiru と/と:if 、 {持|も}ちにくい/持つ/nikui/yasui です ね 。","If the belt is too long, it's hard to hold."],
      [S,"はい 。 {試合|しあい} の ために 、 {帯|おび} は {正|ただ}しく/正しい/ku/adverb {締|し}めましょう/締める/mashou 。","Yes. For matches, let's tie our belts properly."]]}
 ]},

 {tech:"{跳腰|はねごし}", n:24, ro:"Hane-goshi", cat:"{腰技|こしわざ} · hip technique",
  how:"Kuzushi to uke's right front corner, lifting with the tsurite so uke's weight is on the toes. Tsukuri: turn in with your right hip against uke's front, as in harai-goshi, but bend your right leg at the knee and place the outside of your right thigh and shin against the inside of uke's right thigh. Kake: balancing on the left leg, spring your bent right leg upward and outward (hane) while turning to the left and pulling down with both hands, lifting uke off the mat and over your hip.",
  body:[
  {d:[[K,"{跳腰|はねごし} と {払腰|はらいごし} は よく {似|に}ています/似る/teiru ね 。","Hane-goshi and harai-goshi look very alike."],
      [S,"{足|あし} の {形|かたち}/形:shape が {違|ちが}います/違う/pr 。 {払腰|はらいごし} は {足|あし} を {伸|の}ばします/伸ばす/pr 。 {跳腰|はねごし} は {膝|ひざ} を {曲|ま}げて/曲げる/te/te_seq 、 {上|うえ} に {跳|は}ね{上|あ}げます/跳ね上げる/pr 。","The leg shape is different. In harai-goshi you straighten the leg. In hane-goshi you bend the knee and spring upward."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{右腰|みぎごし} を {受|うけ}/受 の {前|まえ} に {付|つ}けます/付ける/pr 。","Put your right hip against uke's front."],
   ["{右膝|みぎひざ} を {曲|ま}げて/曲げる/te/te_seq 、 {右足|みぎあし} の {外側|そとがわ} を {受|うけ}/受 の {右|みぎ} の {内|うち}もも/内もも に {付|つ}けます/付ける/pr 。","Bend your right knee and put the outside of your right leg against uke's right inner thigh."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{左足|ひだりあし} で {立|た}って/立つ/te/te_seq 、 {右足|みぎあし} で {受|うけ}/受 の {足|あし} を {上|うえ} と {横|よこ} に {跳|は}ね{上|あ}げます/跳ね上げる/pr 。","Stand on your left leg and spring uke's leg up and out with your right leg."],
   ["{両手|りょうて} で {下|した} に {引|ひ}きながら/引く/nagara/nagara 、 {体|からだ} を {左|ひだり} に {回|まわ}します/回す/pr 。","Turn your body to the left while pulling down with both hands."]]},
  {d:[[K,"{受|うけ}/受 を {高|たか}く/高い/ku/adverb {上|あ}げる/上げる/dict ために 、 {何|なに}/何 が {大切|たいせつ} です か 。","What matters for lifting uke high?"],
      [S,"{膝|ひざ} の {跳|は}ね/跳ねる/stem と 、 {手|て} の {引|ひ}き/引く/stem です 。 {足|あし} だけ で は {上|あ}がりません/上がる/pn 。","The spring of the knee and the pull of the hands. The leg alone won't lift uke."]]}
 ]},

 {tech:"{移腰|うつりごし}", n:25, ro:"Utsuri-goshi", cat:"{腰技|こしわざ} · hip technique (counter)",
  how:"A counter to a hip throw such as uke's right ō-goshi or hane-goshi. As uke turns in, lower your hips and wrap your left arm round uke's waist from behind, holding them against your body. Thrust your hips forward and lift uke off the mat with your hips and stomach (as in ushiro-goshi). While uke is in the air, shift (utsuri = move across) your left hip in front of uke and drop them over it with a left ō-goshi / uki-goshi action, throwing them down in front of you.",
  body:[
  {d:[[K,"「 {移|うつ}る/移る 」 は {何|なに}/何 が {移|うつ}ります/移る/pr か 。","Utsuru — what moves across?"],
      [S,"{自分|じぶん} の {腰|こし} です 。 {受|うけ}/受 を {空中|くうちゅう} に {上|あ}げている/上げる/teiru_pl {間|あいだ} に 、 {腰|こし} を {受|うけ}/受 の {前|まえ} に {移|うつ}します/移す/pr 。","Your own hips. While uke is up in the air, you move your hips across in front of them."]]},
  {s:"{受|うけ}の{技|わざ}", en:"Uke's attack", p:[
   ["{受|うけ}/受 が {右|みぎ} の {大腰|おおごし} や {跳腰|はねごし} で {入|はい}って/入る/te/te_seq {来|き}ます/来る/pr 。","Uke comes in with a right ō-goshi or hane-goshi."]]},
  {s:"{返|かえ}し", en:"The counter", p:[
   ["{腰|こし} を {低|ひく}く/低い/ku/adverb して/する/te/te_seq 、 {左腕|ひだりうで} で {後|うし}ろ から {受|うけ}/受 の {腰|こし} を {抱|かか}えます/抱える/pr 。","Lower your hips and wrap uke's waist from behind with your left arm."],
   ["{腰|こし} を {前|まえ} に {突|つ}き{出|だ}して/突き出す/te/te_seq 、 {受|うけ}/受 を {空中|くうちゅう} に {持|も}ち{上|あ}げます/持ち上げる/pr 。","Thrust your hips forward and lift uke into the air."],
   ["{受|うけ}/受 が {空中|くうちゅう} に いる/いる/dict/toki とき 、 {左腰|ひだりごし} を {受|うけ}/受 の {前|まえ} に {移|うつ}して/移す/te/te_seq 、 {前|まえ} に {落|お}とします/落とす/pr 。","While uke is in the air, move your left hip across in front of them and drop them forward."]]},
  {d:[[K,"{力|ちから} が たくさん {要|い}ります/要る/pr ね 。","That takes a lot of strength."],
      [S,"{腕|うで} の {力|ちから} より 、 {腰|こし} と {足|あし} の {力|ちから} です 。 {受|うけ}/受 を {上|あ}げる/上げる/dict ために 、 {膝|ひざ} を {曲|ま}げてから/曲げる/tekara/tekara {伸|の}ばします/伸ばす/pr 。","It's the strength of the hips and legs more than the arms. To lift uke, bend your knees and then straighten them."]]}
 ]},

 {tech:"{後腰|うしろごし}", n:26, ro:"Ushiro-goshi", cat:"{腰技|こしわざ} · hip technique (counter)",
  how:"A counter to a hip throw. As uke turns in for a right hip throw, lower your hips and hold uke from behind round the waist with both arms (or with the left arm while the right hand keeps its grip). Thrust your hips and stomach forward to lift uke straight up off the mat, then step back slightly and drop uke onto their back on the mat in front of you. Unlike utsuri-goshi, you do not move your hip in front of uke.",
  body:[
  {d:[[K,"{移腰|うつりごし} と {後腰|うしろごし} は どう {違|ちが}います/違う/pr か 。","How do utsuri-goshi and ushiro-goshi differ?"],
      [S,"{後腰|うしろごし} は {腰|こし} を {移|うつ}しません/移す/pn 。 {受|うけ}/受 を {上|うえ} に {上|あ}げて/上げる/te/te_seq 、 そのまま {前|まえ} に {落|お}とします/落とす/pr 。","In ushiro-goshi you don't move your hips across. You lift uke up and drop them straight down in front of you."]]},
  {s:"{返|かえ}し", en:"The counter", p:[
   ["{受|うけ}/受 が {腰技|こしわざ} で {入|はい}って/入る/te/te_seq {来|き}た/来る/past/toki とき 、 {腰|こし} を {低|ひく}く/低い/ku/adverb します/する/pr 。","When uke comes in with a hip technique, drop your hips."],
   ["{両腕|りょううで} で {後|うし}ろ から {受|うけ}/受 の {腰|こし} を {抱|かか}えます/抱える/pr 。","Wrap uke's waist from behind with both arms."],
   ["おなか と {腰|こし} を {前|まえ} に {突|つ}き{出|だ}して/突き出す/te/te_seq 、 {受|うけ}/受 を {真上|まうえ} に {持|も}ち{上|あ}げます/持ち上げる/pr 。","Thrust your stomach and hips forward and lift uke straight up."],
   ["{少|すこ}し {後|うし}ろ に {下|さ}がって/下がる/te/te_seq 、 {受|うけ}/受 を {自分|じぶん} の {前|まえ} の {畳|たたみ} に {落|お}とします/落とす/pr 。","Step back a little and drop uke onto the mat in front of you."]]},
  {d:[[K,"{受|うけ}/受 は どう {倒|たお}れます/倒れる/pr か 。","How does uke fall?"],
      [S,"{背中|せなか} から {落|お}ちます/落ちる/pr 。 {受|うけ}/受 は {頭|あたま} を {打|う}たない/打つ/nai ために 、 {顎|あご} を よく {引|ひ}いてください/引く/tekudasai/tekudasai 。","On their back. Uke, tuck your chin well so as not to hit your head."]]}
 ]}
);

// ---------- Chapter 19 · 足技 27–33 · grammar: potential form ----------
Object.assign(LEXJ, {
 "足技":["あしわざ","foot and leg techniques","n","",[]],
 "膝車":["ひざぐるま","knee wheel","technique","",[]],
 "支釣込足":["ささえつりこみあし","propping lifting-pulling foot","technique","",[]],
 "小外刈":["こそとがり","minor outer reap","technique","",[]],
 "土踏まず":["つちふまず","arch of the foot","n","Literally “doesn't tread the earth”.",[]],
 "膝頭":["ひざがしら","kneecap","n","",[]],
 "体重":["たいじゅう","body weight","n","体重を乗せる = put your weight on.",[]],
 "くるぶし":["","ankle bone","n","",[]],
 "支える":["ささえる","to support, prop","v1","",[]],
 "半円":["はんえん","semicircle","n","",[]],
 "払える":["はらえる","can sweep","v1","Potential form of 払う.",["potential"]],
 "刈れる":["かれる","can reap","v1","Potential form of 刈る.",["potential"]],
 "使える":["つかえる","can use","v1","Potential form of 使う.",["potential"]],
 "投げられる":["なげられる","can throw (or: be thrown)","v1","Potential (and passive) form of 投げる.",["potential"]],
 "掛けられる":["かけられる","can apply","v1","Potential form of 掛ける.",["potential"]],
 "進む":["すすむ","to advance, move forward","v5","",[]],
 "斜め":["ななめ","diagonal","n","",[]],
 "斜め後ろ":["ななめうしろ","diagonally backward","n","",[]],
 "胸を合わせる":["むねをあわせる","to bring chests together","v1","",[]],
 "振る":["ふる","to swing","v5","",[]],
 "振り上げる":["ふりあげる","to swing up","v1","",[]],
 "伸びる":["のびる","to stretch, extend","v1","",[]],
 "鎌":["かま","sickle","n","",[]],
 "うまく":["","well, skilfully","adv","From うまい (good at, skilful).",[]],
 "丸い":["まるい","round","i-adj","",[]],
 "骨":["ほね","bone","n","",[]],
 "中心":["ちゅうしん","centre","n","",[]],
 "蹴る":["ける","to kick","v5","An exception: looks like a る-verb but conjugates as う-verb (蹴って).",[]],
 "けが":["","injury","n","けがをする = get hurt. Also written 怪我.",[]],
 "だめ":["","no good, not allowed","na-adj","",[]],
 "出足":["であし","the advancing foot","n","",[]],
 "向ける":["むける","to point, turn (something) towards","v1","",[]],
 "二十一":["にじゅういち","twenty-one","n","",[]],
 "ハンドル":["","steering wheel","n","",[]],
 "詳しい":["くわしい","detailed","i-adj","",[]],
 "引き付ける":["ひきつける","to draw in close","v1","",[]],
 "引き込む":["ひきこむ","to draw in, pull in","v5","",[]],
 "章":["しょう","chapter","n","",[]],
 "間違える":["まちがえる","to mistake, mix up","v1","",[]],
 "速い":["はやい","fast","i-adj","",[]],
 "なら":["","if (it is) …","particle","Noun + なら: 前なら = if it's before.",[]]
});
addKanji(`
技|ギ|わざ|technique|N3
土|ド|つち|earth|N5
頭|トウ・ズ|あたま・かしら|head|N5
支|シ|ささ.える|support|N3
円|エン|まる.い|circle; yen|N5
斜|シャ|なな.め|diagonal|N2
進|シン|すす.む|advance|N4
振|シン|ふ.る|swing|N2
伸|シン|の.びる・の.ばす|stretch|N2
鎌|レン|かま|sickle|N1
丸|ガン|まる.い|round|N3
骨|コツ|ほね|bone|N3
蹴|シュウ|け.る|kick|N1
詳|ショウ|くわ.しい|detailed|N2
章|ショウ|—|chapter|N3
速|ソク|はや.い|fast|N4
`);

JUDO_DOC.push(
 {h:"{第十九章|だいじゅうきゅうしょう}　{足技|あしわざ}（{一|いち}）", en:"Chapter 19 · Foot techniques (1)", lv:"N4 · potential form (can …)"},
 {dlg:[
  [K,"{先生|せんせい} 、 {足技|あしわざ} は {一番|いちばん} {多|おお}い です ね 。","Sensei, there are more foot techniques than any other kind."],
  [S,"そう です 。 {二十一|にじゅういち} あります/ある/pr 。 {足|あし} が {上手|じょうず} に {使|つか}える/使える/dict と/と:if 、 {相手|あいて} を {小|ちい}さい {力|ちから} で {投|な}げられます/投げる/potpr/potential 。","Right. There are twenty-one. If you can use your feet skilfully, you can throw opponents with little strength."],
  [K,"わたし は まだ {足|あし} が うまく {使|つか}えません/使える/pn 。","I still can't use my feet well."],
  [S,"{大丈夫|だいじょうぶ} です 。 {練習|れんしゅう} すれば/する/ba/ba 、 {使|つか}える/使える/dict ように なります/なる/pr よ 。","Don't worry. If you practise, you'll become able to use them."]
 ]},

 {tech:"{出足払|であしはらい}", n:27, ro:"De-ashi-harai", cat:"{足技|あしわざ} · foot technique",
  how:"As uke steps forward with the right foot, sweep that foot just before their weight settles on it. Use the sole of your left foot (around the arch), with the toes turned up, against the outside back of uke's right foot just below the ankle bone, and sweep in the direction the foot is travelling. At the same time the hikite pulls uke's right sleeve down and the tsurite lifts and turns uke, so uke's feet go out from under them and they fall onto their side. Timing, not strength, makes the throw.",
  body:[
  {d:[[K,"「 {出足|であし} 」 は {何|なん}/何 です か 。","What's a “de-ashi”?"],
      [S,"{前|まえ} に {出|で}る/出る/dict/clause {足|あし} です 。 {受|うけ}/受 が {前|まえ} に {出|だ}した/出す/past/clause {足|あし} を {払|はら}います/払う/pr 。","The foot that's coming forward. You sweep the foot uke has just put forward."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{受|うけ}/受 が {右足|みぎあし} を {前|まえ} に {出|だ}します/出す/pr 。","Uke puts the right foot forward."],
   ["{受|うけ}/受 が その {足|あし} に {体重|たいじゅう} を {乗|の}せる/乗せる/dict/maeni {前|まえ} に 、 {左足|ひだりあし} を {出|だ}します/出す/pr 。","Before uke puts their weight on that foot, bring your left foot out."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{左足|ひだりあし} の {裏|うら} の {土踏|つちふ}まず/土踏まず で 、 {受|うけ}/受 の {右足|みぎあし} の くるぶし の {下|した} を {横|よこ} から {払|はら}います/払う/pr 。","Sweep the area below uke's right ankle bone from the side with the arch of your left foot."],
   ["{足|あし} の {指|ゆび} は {上|うえ} に {向|む}けます/向ける/pr 。","Point your toes up."],
   ["{同|おな}じ とき に 、 {引手|ひきて} を {下|した} に {引|ひ}いて/引く/te/te_seq 、 {釣手|つりて} で {受|うけ}/受 を {回|まわ}します/回す/pr 。","At the same time, pull the hikite down and turn uke with the tsurite."]]},
  {d:[[K,"{受|うけ}/受 が {体重|たいじゅう} を {乗|の}せたら/乗せる/tara/tara どう なります/なる/pr か 。","What if uke has already put their weight on it?"],
      [S,"もう {払|はら}えません/払える/pn 。 {体重|たいじゅう} が {乗|の}る/乗る/dict/maeni {前|まえ} なら 、 {小|ちい}さい {力|ちから} で {払|はら}えます/払える/pr 。","Then you can't sweep it any more. Before the weight comes on, you can sweep it with little strength."]]}
 ]},

 {tech:"{膝車|ひざぐるま}", n:28, ro:"Hiza-guruma", cat:"{足技|あしわざ} · foot technique",
  how:"As uke steps forward with the right foot, place the sole of your left foot against the front-outside of uke's right kneecap, stopping the knee from moving. Your left leg is kept almost straight with the toes turned in. Lean back slightly and turn uke with both hands in a wheel to your left: the hikite pulls uke's right sleeve round and down, the tsurite lifts and pushes. Uke pivots over the blocked knee and falls forward to your left.",
  body:[
  {d:[[K,"{膝|ひざ} の どこ を {止|と}めます/止める/pr か 。","Which part of the knee do I block?"],
      [S,"{膝頭|ひざがしら} です 。 {膝|ひざ} の {前|まえ} の {丸|まる}い {骨|ほね} です 。","The kneecap. The round bone at the front of the knee."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{受|うけ}/受 が {右足|みぎあし} を {前|まえ} に {出|だ}した/出す/past/toki とき 、 {左足|ひだりあし} の {裏|うら} を {受|うけ}/受 の {右|みぎ} の {膝頭|ひざがしら} に {当|あ}てます/当てる/pr 。","When uke steps the right foot forward, put the sole of your left foot against uke's right kneecap."],
   ["{受|うけ}/受 の {膝|ひざ} が {前|まえ} に {出|で}られない/出る/potn/potential ように 、 {止|と}めます/止める/pr 。","Block it so that uke's knee can't come forward."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{両手|りょうて} で {車|くるま} の ハンドル を {回|まわ}す/回す/dict ように 、 {受|うけ}/受 を {左|ひだり} に {回|まわ}します/回す/pr 。","Turn uke to the left with both hands, like turning a steering wheel."],
   ["{受|うけ}/受 は {膝|ひざ} を {中心|ちゅうしん} に {回|まわ}って/回る/te/te_seq 、 {前|まえ} に {倒|たお}れます/倒れる/pr 。","Uke turns around the knee and falls forward."]]},
  {d:[[K,"{膝|ひざ} を {強|つよ}く/強い/ku/adverb {蹴|け}っても/蹴る/temoii/temoii いい です か 。","Can I kick the knee hard?"],
      [S,"だめ です 。 {蹴|け}る/蹴る/dict と/と:if {受|うけ}/受 が けが を します/する/pr 。 {足|あし} の {裏|うら} で {止|と}める/止める/dict/clause だけ です 。","No. If you kick, uke gets hurt. You only block with the sole of your foot."]]}
 ]},

 {tech:"{支釣込足|ささえつりこみあし}", n:29, ro:"Sasae-tsurikomi-ashi", cat:"{足技|あしわざ} · foot technique",
  how:"Like hiza-guruma but lower. As uke steps forward with the right foot, place the sole of your left foot against the front of uke's right ankle (just above the instep) to prop it and stop it moving. Lean your body back and to the left, and with a lifting-pulling (tsurikomi) action of both hands draw uke forward and round to your left front; the tsurite lifts uke's left side, the hikite pulls the right sleeve round and down. Uke trips over the propped ankle and falls forward.",
  body:[
  {d:[[K,"{膝車|ひざぐるま} と {同|おな}じ です か 。","Is it the same as hiza-guruma?"],
      [S,"よく {似|に}ています/似る/teiru 。 でも 、 {膝車|ひざぐるま} は {膝|ひざ} 、 {支釣込足|ささえつりこみあし} は {足首|あしくび} を {止|と}めます/止める/pr 。","Very similar. But hiza-guruma blocks the knee; sasae-tsurikomi-ashi blocks the ankle."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{左足|ひだりあし} の {裏|うら} を {受|うけ}/受 の {右|みぎ} の {足首|あしくび} の {前|まえ} に {当|あ}てて/当てる/te/te_seq 、 {支|ささ}えます/支える/pr 。","Put the sole of your left foot against the front of uke's right ankle and prop it."],
   ["{体|からだ} は {少|すこ}し {後|うし}ろ と {左|ひだり} に {倒|たお}します/倒す/pr 。","Lean your body a little back and to the left."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{釣手|つりて} で {上|うえ} に {釣|つ}り/釣る/stem 、 {引手|ひきて} で {前|まえ} に {引|ひ}き{込|こ}みます/引き込む/pr 。","Lift with the tsurite and draw uke in forward with the hikite."],
   ["{受|うけ}/受 は {足首|あしくび} に ひっかかって/ひっかかる/te/te_seq 、 {左前|ひだりまえ} に {倒|たお}れます/倒れる/pr 。","Uke catches on the propped ankle and falls to your left front."]]},
  {d:[[K,"{足首|あしくび} を {払|はら}います/払う/pr か 。","Do I sweep the ankle?"],
      [S,"いいえ 。 「 {支|ささ}える/支える 」 です から/から:because 、 {止|と}める/止める/dict/clause だけ です 。 {払|はら}う/払う/dict/clause {技|わざ} は {次|つぎ} の {章|しょう} で {習|なら}えます/習う/potpr/potential よ 。","No. It's “propping”, so you only block it. You'll get to learn the sweeping one in the next chapter."]]}
 ]},

 {tech:"{大外刈|おおそとがり}", n:30, ro:"Ō-soto-gari", cat:"{足技|あしわざ} · foot technique",
  how:"Kuzushi to uke's right back corner: the hikite pulls uke's right arm in to your chest and the tsurite pushes uke's upper body back and to their right, so uke's weight settles on the right heel. Tsukuri: step your left foot deep beside the outside of uke's right foot and bring your chest against uke's chest. Kake: swing your right leg forward past uke's right leg, then reap it strongly backward, hitting the back of uke's right thigh/knee with the back of your right thigh, toes pointed. Keep driving with your chest and hands so uke falls straight back.",
  body:[
  {d:[[K,"{大外刈|おおそとがり} は {前|まえ} に {習|なら}いました/習う/pp 。 もっと {詳|くわ}しく/詳しい/ku/adverb {教|おし}えてください/教える/tekudasai/tekudasai 。","I learned ō-soto-gari before. Please teach me in more detail."],
      [S,"はい 。 {大切|たいせつ} な/な/na の は 、 {受|うけ}/受 の {体重|たいじゅう} を {右|みぎ} の {踵|かかと} に {乗|の}せる/乗せる/dict/clause こと です 。","Sure. The important thing is to put uke's weight onto their right heel."]]},
  {s:"{崩|くず}し", en:"Kuzushi — right back corner", p:[
   ["{引手|ひきて} で {受|うけ}/受 の {右腕|みぎうで} を {自分|じぶん} の {胸|むね} に {引|ひ}き{付|つ}けます/引き付ける/pr 。","Draw uke's right arm in to your chest with the hikite."],
   ["{釣手|つりて} で {受|うけ}/受 の {上半身|じょうはんしん} を {右後隅|みぎうしろすみ} に {押|お}します/押す/pr 。","Push uke's upper body to the right back corner with the tsurite."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{左足|ひだりあし} を {受|うけ}/受 の {右足|みぎあし} の {外側|そとがわ} の {横|よこ} に {深|ふか}く/深い/ku/adverb {踏|ふ}み{込|こ}みます/踏み込む/pr 。","Step your left foot in deep beside the outside of uke's right foot."],
   ["{自分|じぶん} の {胸|むね} を {受|うけ}/受 の {胸|むね} に {合|あ}わせます/合わせる/pr 。","Bring your chest against uke's chest."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{右足|みぎあし} を {受|うけ}/受 の {右足|みぎあし} の {前|まえ} に {振|ふ}り{上|あ}げます/振り上げる/pr 。","Swing your right leg up in front of uke's right leg."],
   ["{太|ふと}もも/太もも の {裏側|うらがわ} で 、 {受|うけ}/受 の {右|みぎ} の {太|ふと}もも/太もも の {裏側|うらがわ} を {後|うし}ろ に {刈|か}ります/刈る/pr 。","With the back of your thigh, reap the back of uke's right thigh backwards."],
   ["つま{先|さき}/つま先 は {伸|の}ばして/伸ばす/te/te_seq 、 {足|あし} を {鎌|かま} の ように/ように {使|つか}います/使う/pr 。","Point your toes and use your leg like a sickle."]]},
  {d:[[K,"{自分|じぶん} も {後|うし}ろ に {倒|たお}れます/倒れる/pr 。","I fall backwards too."],
      [S,"{頭|あたま} が {後|うし}ろ に {下|さ}がる/下がる/dict から/から:because です 。 {頭|あたま} を {前|まえ} に {出|だ}して/出す/te/te_seq 、 {受|うけ}/受 の {頭|あたま} より {前|まえ} に {置|お}けば/置く/ba/ba 、 {強|つよ}く/強い/ku/adverb {刈|か}れます/刈れる/pr 。","That's because your head goes back. Keep your head forward, ahead of uke's head, and you can reap strongly."]]}
 ]},

 {tech:"{大内刈|おおうちがり}", n:31, ro:"Ō-uchi-gari", cat:"{足技|あしわざ} · foot technique",
  how:"Kuzushi to uke's left back corner: push uke back and to their left with the tsurite while the hikite draws uke's right arm in, so uke's weight goes onto the left heel. Tsukuri: bring your left foot up behind your right heel and step close, chest towards uke. Kake: put your right leg between uke's legs and hook the back of your right calf/knee against the inside of uke's left calf, then reap uke's left leg outward and back in a semicircle along the mat, while driving uke backwards with your chest and hands. Uke falls back towards their left rear.",
  body:[
  {d:[[K,"{大内刈|おおうちがり} は {受|うけ}/受 の どちら の {足|あし} を {刈|か}ります/刈る/pr か 。","Which of uke's legs does ō-uchi-gari reap?"],
      [S,"{右組|みぎぐ}み/右組み の とき は 、 {受|うけ}/受 の {左足|ひだりあし} です 。 {自分|じぶん} の {右足|みぎあし} で {内側|うちがわ} から {刈|か}ります/刈る/pr 。","With a right-handed grip, uke's left leg. You reap it from the inside with your right leg."]]},
  {s:"{崩|くず}し", en:"Kuzushi — left back corner", p:[
   ["{釣手|つりて} で {受|うけ}/受 を {左後隅|ひだりうしろすみ} に {押|お}します/押す/pr 。 {受|うけ}/受 の {体重|たいじゅう} が {左|ひだり} の {踵|かかと} に {乗|の}ります/乗る/pr 。","Push uke to the left back corner with the tsurite. Uke's weight comes onto the left heel."]]},
  {s:"{作|つく}りと{掛|か}け", en:"Tsukuri and kake", p:[
   ["{右足|みぎあし} を {受|うけ}/受 の {両足|りょうあし} の {間|あいだ} に {入|い}れます/入れる/pr 。","Put your right leg between uke's legs."],
   ["{右|みぎ} の ふくらはぎ を {受|うけ}/受 の {左|ひだり} の ふくらはぎ の {内側|うちがわ} に {掛|か}けます/掛ける/pr 。","Hook your right calf against the inside of uke's left calf."],
   ["{畳|たたみ} の {上|うえ} で {半円|はんえん} を {書|か}く/書く/dict ように 、 {受|うけ}/受 の {左足|ひだりあし} を {外|そと} に {刈|か}ります/刈る/pr 。","Reap uke's left leg outward as if drawing a semicircle on the mat."],
   ["{胸|むね} と {両手|りょうて} で {受|うけ}/受 を {後|うし}ろ に {押|お}します/押す/pr 。","Push uke backwards with your chest and both hands."]]},
  {d:[[K,"{受|うけ}/受 が {下|さ}がって/下がる/te/te_seq {逃|に}げたら/逃げる/tara/tara どう します/する/pr か 。","What if uke steps back and escapes?"],
      [S,"もう {一歩|いっぽ} {前|まえ} に {出|で}れば/出る/ba/ba 、 また {刈|か}れます/刈れる/pr 。 {受|うけ}/受 に {付|つ}いて/付く/te/te_seq {行|い}きましょう/行く/mashou 。","Take one more step forward and you can reap again. Follow uke."]]}
 ]},

 {tech:"{小外刈|こそとがり}", n:32, ro:"Ko-soto-gari", cat:"{足技|あしわざ} · foot technique",
  how:"Kuzushi to uke's right back corner so that uke's weight is on the right heel: the hikite pulls uke's right sleeve down and back, the tsurite pushes uke back. Step your right foot close to uke, then with the sole of your left foot reap uke's right heel from behind (outside), in the direction uke's toes point. The hands drive uke diagonally down and back and uke falls backward.",
  body:[
  {d:[[K,"{小外刈|こそとがり} と {大外刈|おおそとがり} は どう {違|ちが}います/違う/pr か 。","How do ko-soto-gari and ō-soto-gari differ?"],
      [S,"{大外刈|おおそとがり} は {足|あし} {全部|ぜんぶ} で {大|おお}きく/大きい/ku/adverb {刈|か}ります/刈る/pr 。 {小外刈|こそとがり} は {足|あし} の {裏|うら} で {踵|かかと} を {小|ちい}さく/小さい/ku/adverb {刈|か}ります/刈る/pr 。","Ō-soto-gari reaps big with the whole leg. Ko-soto-gari reaps the heel small with the sole of the foot."]]},
  {s:"{崩|くず}し", en:"Kuzushi — right back corner", p:[
   ["{引手|ひきて} で {受|うけ}/受 の {右袖|みぎそで} を {下|した} と {後|うし}ろ に {引|ひ}きます/引く/pr 。 {受|うけ}/受 の {体重|たいじゅう} が {右|みぎ} の {踵|かかと} に {乗|の}ります/乗る/pr 。","Pull uke's right sleeve down and back with the hikite. Uke's weight comes onto the right heel."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{左足|ひだりあし} の {裏|うら} で 、 {受|うけ}/受 の {右|みぎ} の {踵|かかと} を {後|うし}ろ から {刈|か}ります/刈る/pr 。","Reap uke's right heel from behind with the sole of your left foot."],
   ["{受|うけ}/受 の つま{先|さき}/つま先 の {方向|ほうこう} に {刈|か}ります/刈る/pr 。","Reap in the direction uke's toes point."],
   ["{両手|りょうて} で {受|うけ}/受 を {斜|なな}め{後|うし}ろ/斜め後ろ の {下|した} に {押|お}します/押す/pr 。","Push uke diagonally back and down with both hands."]]},
  {d:[[K,"{踵|かかと} に {体重|たいじゅう} が ない/ある/nai/toki とき は どう です か 。","And when there's no weight on the heel?"],
      [S,"{刈|か}れません/刈れる/pn 。 {足|あし} が {動|うご}く/動く/dict だけ です 。 {崩|くず}し が {先|さき} です よ 。","You can't reap it. The foot just moves. Kuzushi comes first."]]}
 ]},

 {tech:"{小内刈|こうちがり}", n:33, ro:"Ko-uchi-gari", cat:"{足技|あしわざ} · foot technique",
  how:"Kuzushi to uke's right back corner with both hands, so uke's weight is on the right heel. Step in close with the left foot. Then hook the sole of your right foot round the inside of uke's right heel and reap it forward, in the direction uke's toes point, keeping it low along the mat. At the same time drive uke back and down with both hands. Small and fast — often a set-up for ō-uchi-gari, seoi-nage or uchi-mata.",
  body:[
  {d:[[K,"{小内刈|こうちがり} は {小|ちい}さい {技|わざ} です が/が:but 、 {強|つよ}い です か 。","Ko-uchi-gari is small, but is it strong?"],
      [S,"{小|ちい}さい から/から:because 、 {速|はや}く/速い/ku/adverb {掛|か}けられます/掛ける/potpr/potential 。 {次|つぎ} の {技|わざ} に も {使|つか}えます/使える/pr 。","Because it's small, you can do it fast. You can also use it to set up the next technique."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 を {右後隅|みぎうしろすみ} に {崩|くず}します/崩す/pr 。","Break uke's balance to the right back corner."],
   ["{右足|みぎあし} の {裏|うら} を 、 {受|うけ}/受 の {右|みぎ} の {踵|かかと} の {内側|うちがわ} に {掛|か}けます/掛ける/pr 。","Hook the sole of your right foot against the inside of uke's right heel."],
   ["{足|あし} を {畳|たたみ} の {近|ちか}く で {低|ひく}く/低い/ku/adverb {動|うご}かして/動かす/te/te_seq 、 {受|うけ}/受 の つま{先|さき}/つま先 の {方向|ほうこう} に {刈|か}ります/刈る/pr 。","Keep the foot low, close to the mat, and reap in the direction uke's toes point."],
   ["{同|おな}じ とき に 、 {両手|りょうて} で {受|うけ}/受 を {後|うし}ろ と {下|した} に {押|お}します/押す/pr 。","At the same time, push uke back and down with both hands."]]},
  {d:[[K,"{大内刈|おおうちがり} と {小内刈|こうちがり} は どちら も {内側|うちがわ} から です ね 。","Ō-uchi-gari and ko-uchi-gari both go from the inside, don't they?"],
      [S,"はい 。 でも 、 {大内刈|おおうちがり} は {受|うけ}/受 の {左足|ひだりあし} 、 {小内刈|こうちがり} は {受|うけ}/受 の {右足|みぎあし} を {刈|か}ります/刈る/pr 。 {間違|まちが}えないで/間違える/naide/naidekudasai ください 。","Yes. But ō-uchi-gari reaps uke's left leg and ko-uchi-gari reaps uke's right leg. Don't mix them up."]]}
 ]}
);

// ---------- Chapter 20 · 足技 34–40 · grammar: 〜てみる ----------
Object.assign(LEXJ, {
 "みる":["","try (doing) — after a て-form","aux-v1","〜てみる = try doing and see. Written in hiragana.",["temiru"]],
 "送足払":["おくりあしはらい","sweeping both feet","technique","送る = send: one foot is swept into the other.",[]],
 "小外掛":["こそとがけ","minor outer hook","technique","",[]],
 "足車":["あしぐるま","leg wheel","technique","",[]],
 "払釣込足":["はらいつりこみあし","sweeping lifting-pulling foot","technique","",[]],
 "大車":["おおぐるま","big wheel","technique","",[]],
 "大外車":["おおそとぐるま","major outer wheel","technique","",[]],
 "送る":["おくる","to send","v5","",[]],
 "近づく":["ちかづく","to come close","v5","",[]],
 "揃える":["そろえる","to bring together, line up","v1","足を揃える = bring the feet together.",[]],
 "一緒に":["いっしょに","together","adv","",[]],
 "軸":["じく","axle, axis","n","足を軸にする = use the leg as an axle.",[]],
 "引っ掛ける":["ひっかける","to hook","v1","",[]],
 "刈る":["かる","to reap, mow","v5","",[]],
 "掛け方":["かけかた","way of applying","n","",[]],
 "左足":["ひだりあし","left foot / leg","n","",[]],
 "上の方":["うえのほう","the upper part","n","",[]],
 "高め":["たかめ","a bit high","n","",[]],
 "下腹":["したはら","lower abdomen","n","",[]],
 "太腿":["ふともも","thigh","n","",[]],
 "上体":["じょうたい","upper body","n","",[]],
 "まま":["","as it is, still (…)","n","Past + まま = stays as it was: 伸ばしたまま = kept straight.",[]],
 "所":["ところ","place, spot","n","",[]],
 "返し技":["かえしわざ","counter technique","n","",[]]
});
addKanji(`
送|ソウ|おく.る|send|N4
揃|セン|そろ.える|bring together|N1
緒|ショ|お|cord; beginning|N2
軸|ジク|—|axle, axis|N1
掛|カ|か.ける|hang; hook|N2
腿|タイ|もも|thigh|N1
所|ショ|ところ|place|N4
`);

JUDO_DOC.push(
 {h:"{第二十章|だいにじっしょう}　{足技|あしわざ}（{二|に}）", en:"Chapter 20 · Foot techniques (2)", lv:"N4 · 〜てみる"},
 {dlg:[
  [S,"{今日|きょう} は {全部|ぜんぶ} やって/やる/te/temiru みましょう/みる/mashou 。","Today let's try them all."],
  [K,"はい 。 {一|ひと}つ/一つ ずつ やって/やる/te/temiru みます/みる/pr 。","OK. I'll try them one by one."]
 ]},

 {tech:"{送足払|おくりあしはらい}", n:34, ro:"Okuri-ashi-harai", cat:"{足技|あしわざ} · foot technique",
  how:"Done while moving sideways. As uke side-steps to their left, their right (trailing) foot comes in to close up to the left foot. Just as it arrives, sweep it with the sole of your left foot from the outside, in the direction of the movement, so that you carry it into the left foot and sweep both feet away together. Your hands lift uke up and slightly towards the direction of the sweep, so uke's whole body is lifted off the mat and falls on their side.",
  body:[
  {d:[[K,"「 {送|おく}る/送る 」 は {何|なに}/何 を {送|おく}ります/送る/pr か 。","Okuru, “send” — what gets sent?"],
      [S,"{受|うけ}/受 の {片足|かたあし} を 、 もう {一|ひと}つ/一つ の {足|あし} の {方|ほう} に {送|おく}ります/送る/pr 。 {両足|りょうあし} を {一緒|いっしょ}に/一緒に {払|はら}います/払う/pr 。","You send one of uke's feet over to the other foot. You sweep both feet together."]]},
  {s:"{作|つく}り", en:"Tsukuri — moving sideways", p:[
   ["{受|うけ}/受 と {一緒|いっしょ}に/一緒に {横|よこ} に {動|うご}きます/動く/pr 。 {受|うけ}/受 は {左|ひだり} に {動|うご}きます/動く/pr 。","Move sideways together with uke. Uke moves to their left."],
   ["{受|うけ}/受 の {右足|みぎあし} が {左足|ひだりあし} に {近|ちか}づきます/近づく/pr 。","Uke's right foot comes in towards their left foot."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["その とき 、 {左足|ひだりあし} の {裏|うら} で {受|うけ}/受 の {右足|みぎあし} を {外側|そとがわ} から {払|はら}います/払う/pr 。","At that moment, sweep uke's right foot from the outside with the sole of your left foot."],
   ["{受|うけ}/受 の {右足|みぎあし} を {左足|ひだりあし} に {揃|そろ}えて/揃える/te/te_seq 、 {両足|りょうあし} {一緒|いっしょ}に/一緒に {払|はら}います/払う/pr 。","Carry uke's right foot into the left and sweep both together."],
   ["{両手|りょうて} で {受|うけ}/受 を {上|うえ} に {上|あ}げます/上げる/pr 。","Lift uke up with both hands."]]},
  {d:[[K,"やって/やる/te/temiru みました/みる/pp が/が:but 、 {受|うけ}/受 が {倒|たお}れません/倒れる/pn 。","I tried it, but uke doesn't fall."],
      [S,"{払|はら}う/払う/dict/clause の が {遅|おそ}い です 。 {受|うけ}/受 の {足|あし} が {畳|たたみ} に {着|つ}く/着く/dict/maeni {前|まえ} に 、 もう {一度|いちど} {払|はら}って/払う/te/temiru みてください/みる/tekudasai/tekudasai 。","Your sweep is late. Try sweeping once more, before uke's foot lands on the mat."]]}
 ]},

 {tech:"{内股|うちまた}", n:35, ro:"Uchi-mata", cat:"{足技|あしわざ} · foot technique",
  how:"Break uke's balance to the front or right front corner, lifting with the tsurite and pulling the hikite round in a wide circle. Turn in on your left foot, placing it between uke's feet with your back to uke. Then swing your right leg up between uke's legs, the back of your right thigh lifting the inside of uke's left thigh, while your head and upper body go down and turn to the left. Uke is wheeled over your hip and leg and lands on their back. One of the most used techniques in competition.",
  body:[
  {d:[[K,"「 {内股|うちまた} 」 の 「 {股|また} 」 は {体|からだ} の どこ です か 。","The mata of uchi-mata — which part of the body is it?"],
      [S,"{股|また} は {両足|りょうあし} の {間|あいだ} です 。 {太腿|ふともも} の {内側|うちがわ} を {内股|うちまた} と {言|い}います/言う/pr 。","Mata is the space between the legs. The inside of the thigh is called uchi-mata."]]},
  {s:"{崩|くず}し", en:"Kuzushi", p:[
   ["{釣手|つりて} で {上|うえ} に {釣|つ}り{上|あ}げて/釣り上げる/te/te_seq 、 {引手|ひきて} を {大|おお}きく/大きい/ku/adverb {引|ひ}きます/引く/pr 。","Lift up with the tsurite and pull the hikite round in a big circle."],
   ["{受|うけ}/受 を {前|まえ} か {右前隅|みぎまえすみ} に {崩|くず}します/崩す/pr 。","Break uke's balance to the front or right front corner."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{左足|ひだりあし} を {受|うけ}/受 の {両足|りょうあし} の {間|あいだ} に {入|い}れて/入れる/te/te_seq 、 {体|からだ} を {回|まわ}します/回す/pr 。","Put your left foot between uke's feet and turn your body."],
   ["{背中|せなか} を {受|うけ}/受 の {胸|むね} に {付|つ}けます/付ける/pr 。","Put your back against uke's chest."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{右|みぎ} の {太腿|ふともも} の {裏|うら} で 、 {受|うけ}/受 の {左|ひだり} の {太腿|ふともも} の {内側|うちがわ} を {跳|は}ね{上|あ}げます/跳ね上げる/pr 。","With the back of your right thigh, spring up the inside of uke's left thigh."],
   ["{頭|あたま} と {上体|じょうたい} を {下|した} に {向|む}けて/向ける/te/te_seq 、 {左|ひだり} に {回|まわ}ります/回る/pr 。","Turn your head and upper body down, and turn to the left."]]},
  {d:[[K,"{足|あし} を {高|たか}く/高い/ku/adverb {上|あ}げて/上げる/te/temiru みました/みる/pp が/が:but 、 {後|うし}ろ に {倒|たお}れました/倒れる/pp 。","I tried lifting my leg high, but I fell over backwards."],
      [S,"{左足|ひだりあし} の {膝|ひざ} を {少|すこ}し {曲|ま}げて/曲げる/te/te_seq 、 {体|からだ} を {前|まえ} に {倒|たお}して/倒す/te/temiru みてください/みる/tekudasai/tekudasai 。","Bend your left knee a little and try leaning your body forward."]]}
 ]},

 {tech:"{小外掛|こそとがけ}", n:36, ro:"Ko-soto-gake", cat:"{足技|あしわざ} · foot technique",
  how:"Like ko-soto-gari, but instead of reaping you hook. Break uke's balance to the right back corner so their weight is on the right heel. Step in close with your left foot beside uke's right foot. Place the sole of your left foot behind uke's right heel and hook it, pulling it forward and up, while your hands and chest drive uke back over the trapped foot.",
  body:[
  {d:[[K,"{小外刈|こそとがり} と {小外掛|こそとがけ} は {何|なに}/何 が {違|ちが}います/違う/pr か 。","What's the difference between ko-soto-gari and ko-soto-gake?"],
      [S,"「 {刈|か}る/刈る 」 は {足|あし} を {払|はら}う/払う/dict ように {動|うご}かします/動かす/pr 。 「 {掛|か}ける/掛ける 」 は {足|あし} を {引|ひ}っ{掛|か}けて/引っ掛ける/te/te_seq 、 {止|と}めます/止める/pr 。","Reaping moves your foot like a sweep. Hooking catches the foot and holds it."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 を {右後隅|みぎうしろすみ} に {崩|くず}します/崩す/pr 。 {受|うけ}/受 の {体重|たいじゅう} は {右|みぎ} の {踵|かかと} に {乗|の}ります/乗る/pr 。","Break uke's balance to the right back corner. Uke's weight goes onto the right heel."],
   ["{左足|ひだりあし} の {裏|うら} を 、 {受|うけ}/受 の {右|みぎ} の {踵|かかと} の {後|うし}ろ に {掛|か}けます/掛ける/pr 。","Hook the sole of your left foot behind uke's right heel."],
   ["{両手|りょうて} と {胸|むね} で 、 {受|うけ}/受 を {後|うし}ろ に {押|お}します/押す/pr 。","Push uke backwards with both hands and your chest."]]},
  {d:[[K,"{踵|かかと} を {引|ひ}っ{掛|か}けて/引っ掛ける/te/temiru みます/みる/pr 。","I'll try hooking the heel."],
      [S,"いい です ね 。 {足首|あしくび} を {曲|ま}げて/曲げる/te/te_seq 、 {足|あし} の {裏|うら} を {鎌|かま} の ように {使|つか}います/使う/pr 。","Good. Bend your ankle and use the sole of your foot like a sickle."]]}
 ]},

 {tech:"{足車|あしぐるま}", n:37, ro:"Ashi-guruma", cat:"{足技|あしわざ} · foot technique",
  how:"Break uke's balance to the front or right front corner. Turn in on your left foot, so your back half faces uke, but keep your hips away from uke — this is not a hip throw. Stretch your right leg straight out across the front of uke's right knee, the back of your calf or the sole of your foot against the knee. Using your leg as an axle, wheel uke over it with both hands: tsurite pushing round, hikite pulling round and down.",
  body:[
  {d:[[K,"「 {車|くるま} 」 は {何|なに}/何 です か 。","What's the kuruma, the wheel?"],
      [S,"{自分|じぶん} の {脚|あし} を {車|くるま} の {軸|じく} に します/する/pr 。 {受|うけ}/受 は その {軸|じく} の {上|うえ} で {回|まわ}ります/回る/pr 。","You make your own leg the axle of the wheel. Uke turns over that axle."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{受|うけ}/受 を {右前隅|みぎまえすみ} に {崩|くず}します/崩す/pr 。","Break uke's balance to the right front corner."],
   ["{左足|ひだりあし} で {回|まわ}ります/回る/pr が/が:but 、 {腰|こし} は {受|うけ}/受 に {付|つ}けません/付ける/pn 。","Turn on your left foot, but don't put your hips against uke."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{右|みぎ} の {脚|あし} を {伸|の}ばして/伸ばす/te/te_seq 、 {受|うけ}/受 の {右|みぎ} の {膝|ひざ} の {前|まえ} に {当|あ}てます/当てる/pr 。","Stretch your right leg and set it against the front of uke's right knee."],
   ["{両手|りょうて} で {受|うけ}/受 を {大|おお}きく/大きい/ku/adverb {回|まわ}します/回す/pr 。","Turn uke over in a big circle with both hands."]]},
  {d:[[K,"{膝|ひざ} が {痛|いた}く/痛い/ku/naru なりません/なる/pn か 。","Doesn't it hurt the knee?"],
      [S,"{蹴|け}る/蹴る/dict の で は ありません/ある/pn 。 {脚|あし} を {当|あ}てる/当てる/dict だけ です 。 {強|つよ}く/強い/ku/adverb {蹴|け}らないで/蹴る/naide/naidekudasai ください 。","It isn't a kick. You only set the leg there. Don't kick hard."]]}
 ]},

 {tech:"{払釣込足|はらいつりこみあし}", n:38, ro:"Harai-tsurikomi-ashi", cat:"{足技|あしわざ} · foot technique",
  how:"As uke steps forward with the left foot, lift and pull uke forward with both hands (tsurikomi) so their weight comes onto that foot. Just before the weight settles, sweep the front of uke's left ankle with the sole of your right foot, keeping your right leg straight and the sweep going in the direction you are pulling. Uke's feet fly out and they turn over forward.",
  body:[
  {d:[[K,"{支釣込足|ささえつりこみあし} と {似|に}て/似る/te/te_seq います/いる/pr ね 。","It's like sasae-tsurikomi-ashi, isn't it?"],
      [S,"はい 。 でも 、 {支|ささ}える/支える/dict は {止|と}める/止める/dict 、 {払|はら}う/払う/dict は {動|うご}かす/動かす/dict です 。 {受|うけ}/受 の {足首|あしくび} を {止|と}めないで/止める/naide 、 {払|はら}います/払う/pr 。","Yes. But sasae means stopping, harai means moving. You don't stop uke's ankle; you sweep it."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 が {左足|ひだりあし} を {前|まえ} に {出|だ}します/出す/pr 。","Uke steps forward with the left foot."],
   ["{両手|りょうて} で {釣|つ}り{込|こ}んで/釣り込む/te/te_seq 、 {受|うけ}/受 の {体重|たいじゅう} を その {足|あし} に {乗|の}せます/乗せる/pr 。","Lift and pull in with both hands, putting uke's weight onto that foot."],
   ["{右足|みぎあし} の {裏|うら} で 、 {受|うけ}/受 の {左|ひだり} の {足首|あしくび} の {前|まえ} を {払|はら}います/払う/pr 。","Sweep the front of uke's left ankle with the sole of your right foot."],
   ["{右|みぎ} の {脚|あし} は {伸|の}ばした/伸ばす/past まま です 。","Your right leg stays straight."]]}
 ]},

 {tech:"{大車|おおぐるま}", n:39, ro:"Ō-guruma", cat:"{足技|あしわざ} · foot technique",
  how:"Break uke's balance to the front, lifting them onto their toes. Turn in on your left foot. Stretch your right leg straight across the front of uke's body, higher than in ashi-guruma: across uke's right thigh near the hip, or across the lower abdomen. Your hips stay off uke. Wheel uke forward over your straight leg with both hands, as if turning a big wheel.",
  body:[
  {d:[[K,"{足車|あしぐるま} と {大車|おおぐるま} は どう {違|ちが}います/違う/pr か 。","How are ashi-guruma and ō-guruma different?"],
      [S,"{脚|あし} を {当|あ}てる/当てる/dict/clause {所|ところ} が {違|ちが}います/違う/pr 。 {足車|あしぐるま} は {膝|ひざ} 、 {大車|おおぐるま} は もっと {上|うえ} の {方|ほう} 、 {太腿|ふともも} の {上|うえ} か {下腹|したはら} です 。","Where you set your leg is different. Ashi-guruma goes on the knee; ō-guruma goes higher, on the top of the thigh or the lower abdomen."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 が つま{先|さき}/つま先 で {立|た}つ/立つ/dict ように 、 {前|まえ} に {崩|くず}します/崩す/pr 。","Break uke's balance forward, so that uke comes up on their toes."],
   ["{右|みぎ} の {脚|あし} を {伸|の}ばして/伸ばす/te/te_seq 、 {受|うけ}/受 の {右|みぎ} の {太腿|ふともも} の {上|うえ} に {当|あ}てます/当てる/pr 。","Stretch out your right leg and set it on the top of uke's right thigh."],
   ["{大|おお}きい {車|くるま} の ように 、 {受|うけ}/受 を {前|まえ} に {回|まわ}します/回す/pr 。","Turn uke forward like a big wheel."]]}
 ]},

 {tech:"{大外車|おおそとぐるま}", n:40, ro:"Ō-soto-guruma", cat:"{足技|あしわざ} · foot technique",
  how:"Start as for ō-soto-gari: break uke's balance to the right back corner, drawing them onto their heels. Step in deep with your left foot beside uke's right foot. Instead of reaping one leg, swing your right leg across behind both of uke's legs, the back of your thigh against the back of both of uke's knees. Your leg is the axle; drive uke back and down over it with your hands and chest.",
  body:[
  {d:[[K,"{大外刈|おおそとがり} に {似|に}て/似る/te/te_seq います/いる/pr 。","It's like ō-soto-gari."],
      [S,"そう です 。 でも 、 {大外刈|おおそとがり} は {片足|かたあし} を {刈|か}ります/刈る/pr 。 {大外車|おおそとぐるま} は {両足|りょうあし} の {後|うし}ろ に {脚|あし} を {入|い}れます/入れる/pr 。","That's right. But ō-soto-gari reaps one leg. In ō-soto-guruma you put your leg behind both of uke's legs."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 を {右後隅|みぎうしろすみ} に {崩|くず}します/崩す/pr 。","Break uke's balance to the right back corner."],
   ["{左足|ひだりあし} を {深|ふか}く/深い/ku/adverb {踏|ふ}み{込|こ}みます/踏み込む/pr 。","Step in deep with your left foot."],
   ["{右|みぎ} の {脚|あし} を {受|うけ}/受 の {両方|りょうほう} の {膝|ひざ} の {裏|うら} に {当|あ}てます/当てる/pr 。","Set your right leg against the backs of both of uke's knees."],
   ["{手|て} と {胸|むね} で 、 {受|うけ}/受 を {後|うし}ろ と {下|した} に {回|まわ}します/回す/pr 。","With your hands and chest, wheel uke back and down."]]},
  {d:[[K,"{今日|きょう} は {七|なな}つ {全部|ぜんぶ} やって/やる/te/temiru みました/みる/pp 。","Today I tried all seven."],
      [S,"よく できました/できる/pp 。 {次|つぎ} は {返|かえ}し{技|わざ} です 。","Well done. Next come the counter techniques."]]}
 ]}
);

// ---------- Chapter 21 · 足技 41–47 (返し技) · grammar: stem + そう ----------
Object.assign(LEXJ, {
 "燕返":["つばめがえし","swallow counter","technique","燕 = swallow (the bird). It turns in the air like one.",[]],
 "大外返":["おおそとがえし","major outer counter","technique","",[]],
 "大内返":["おおうちがえし","major inner counter","technique","",[]],
 "跳腰返":["はねごしがえし","spring hip counter","technique","",[]],
 "払腰返":["はらいごしがえし","sweeping hip counter","technique","",[]],
 "内股返":["うちまたがえし","inner thigh counter","technique","",[]],
 "攻める":["せめる","to attack","v1","",[]],
 "避ける":["よける","to dodge, avoid","v1","",[]],
 "かわす":["","to dodge, slip past","v5","",[]],
 "逆":["ぎゃく","reverse, opposite","n","",[]],
 "反対":["はんたい","opposite","n","",[]],
 "攻撃":["こうげき","attack","n","",[]],
 "鳥":["とり","bird","n","",[]],
 "空":["そら","sky","n","",[]],
 "支える":["ささえる","to support, hold up","v1","",[]],
 "片方":["かたほう","one (of two)","n","",[]],
 "大外落":["おおそとおとし","major outer drop","technique","",[]],
 "脹脛":["ふくらはぎ","calf (of the leg)","n","Usually written in kana: ふくらはぎ.",[]],
 "抜く":["ぬく","to pull out","v5","",[]],
 "着ける":["つける","to put (on), set against","v1","",[]],
 "誰":["だれ","who","pron","",[]],
 "燕":["つばめ","swallow (bird)","n","",[]],
 "向き":["むき","direction, way something faces","n","",[]],
 "変える":["かえる","to change (something)","v1","",[]],
 "通る":["とおる","to pass (through)","v5","",[]],
 "難しい":["むずかしい","difficult","i-adj","",[]],
 "引き寄せる":["ひきよせる","to pull close","v1","",[]],
 "なぜ":["","why","adv","",[]],
 "なく":["","not … (but)","aux","AではなくB = not A but B.",[]],
 "すかし":["","dodging (so the attack meets air)","n","From すかす, to slip past.",[]],
 "触る":["さわる","to touch","v5","",[]],
 "捨身技":["すてみわざ","sacrifice techniques","n","捨身 = throwing away your own body: you fall down yourself to throw.",[]],
 "残る":["のこる","to remain","v5","",[]]
});
addKanji(`
燕|エン|つばめ|swallow (bird)|N1
返|ヘン|かえ.す|return; counter|N3
攻|コウ|せ.める|attack|N3
避|ヒ|さ.ける|avoid|N2
撃|ゲキ|う.つ|strike|N2
逆|ギャク|さか|reverse|N3
反|ハン|そ.る|anti-, opposite|N3
鳥|チョウ|とり|bird|N4
脹|チョウ|ふく.れる|swell|N1
脛|ケイ|すね|shin|N1
抜|バツ|ぬ.く|pull out|N3
通|ツウ|とお.る|pass through|N4
難|ナン|むずか.しい|difficult|N4
触|ショク|さわ.る|touch|N2
捨|シャ|す.てる|throw away|N3
`);

JUDO_DOC.push(
 {h:"{第二十一章|だいにじゅういっしょう}　{足技|あしわざ}（{三|さん}）と {返|かえ}し{技|わざ}", en:"Chapter 21 · Foot techniques (3) and counters", lv:"N4 · stem + そう"},
 {tech:"{大外落|おおそとおとし}", n:41, ro:"Ō-soto-otoshi", cat:"{足技|あしわざ} · foot technique",
  how:"Break uke's balance to the right back corner, as for ō-soto-gari. Step deep with your left foot, past uke's right foot. Instead of reaping, put your right leg far behind uke's right leg, your right calf behind uke's right calf and knee, and keep it on the mat. Then drop uke straight back and down over your leg with your hands and chest, as if pushing them down a step.",
  body:[
  {d:[[K,"{大外刈|おおそとがり} と {大外落|おおそとおとし} は {同|おな}じ に {見|み}えます/見える/pr 。","Ō-soto-gari and ō-soto-otoshi look the same."],
      [S,"{大外刈|おおそとがり} は {脚|あし} を {上|あ}げて/上げる/te/te_seq {刈|か}ります/刈る/pr 。 {大外落|おおそとおとし} は {刈|か}らないで/刈る/naidew 、 {脚|あし} を {深|ふか}く/深い/ku/adverb {入|い}れて/入れる/te/te_seq 、 {下|した} に {落|お}とします/落とす/pr 。","Ō-soto-gari lifts the leg and reaps. Ō-soto-otoshi doesn't reap; you put your leg in deep and drop uke down."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 を {右後隅|みぎうしろすみ} に {崩|くず}します/崩す/pr 。","Break uke's balance to the right back corner."],
   ["{右|みぎ} の {脹脛|ふくらはぎ} を 、 {受|うけ}/受 の {右|みぎ} の {脹脛|ふくらはぎ} と {膝|ひざ} の {後|うし}ろ に {入|い}れます/入れる/pr 。 {足|あし} の {裏|うら} は {畳|たたみ} に {着|つ}けた/着ける/past まま です 。","Put your right calf behind uke's right calf and knee. Your sole stays on the mat."],
   ["{手|て} と {胸|むね} で 、 {受|うけ}/受 を まっすぐ {後|うし}ろ と {下|した} に {落|お}とします/落とす/pr 。","With your hands and chest, drop uke straight back and down."]]}
 ]},
 {dlg:[
  [S,"{今日|きょう} は {返|かえ}し{技|わざ} です 。 {相手|あいて} が {攻|せ}めて/攻める/te/te_seq きた/来る/past とき 、 その {力|ちから} を {使|つか}って/使う/te/te_seq {投|な}げます/投げる/pr 。","Today: counter techniques. When the opponent attacks, you use their force to throw them."],
  [K,"{返|かえ}し{技|わざ} で は 、 {誰|だれ} が {取|とり}/取 です か 。","In a counter, who is tori?"],
  [S,"{投|な}げる/投げる/dict/clause {人|ひと} が {取|とり}/取 です 。 {先|さき} に {攻|せ}める/攻める/dict の は {受|うけ}/受 です 。 {受|うけ}/受 の {技|わざ} が {掛|か}かりそう/掛かる/sou/sou な とき 、 {取|とり}/取 が {返|かえ}します/返す/pr 。","The one who throws is tori. The one who attacks first is uke. Just when uke's technique looks like it's going to work, tori counters."]
 ]},

 {tech:"{燕返|つばめがえし}", n:42, ro:"Tsubame-gaeshi", cat:"{足技|あしわざ} · foot technique (counter)",
  how:"A counter to de-ashi-harai or okuri-ashi-harai. Uke sweeps at your right foot with their left foot. Just before uke's sole touches you, lift your right foot and bend the knee so the sweep passes underneath. Then bring the same right foot straight back down and sweep uke's sweeping left foot, from behind the heel, in the direction it was already moving. With both hands, turn uke over in the same direction.",
  body:[
  {d:[[K,"「 {燕|つばめ} 」 は {鳥|とり} です ね 。","A tsubame is a bird, isn't it?"],
      [S,"はい 。 {燕|つばめ} は {空|そら} で すぐ {向|む}き を {変|か}えます/変える/pr 。 この {技|わざ} も {同|おな}じ です 。 {受|うけ}/受 の {足|あし} が {当|あ}たりそう/当たる/sou/sou な とき 、 {自分|じぶん} の {足|あし} を {上|あ}げて/上げる/te/te_seq 、 すぐ {払|はら}い/払う/stem {返|かえ}します/返す/pr 。","Yes. A swallow changes direction in the sky in an instant. This technique is the same: just when uke's foot is about to hit, you lift your own foot, and sweep straight back."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 が {左足|ひだりあし} で 、 {取|とり}/取 の {右足|みぎあし} を {払|はら}いに/払う/stem {来|き}ます/来る/pr 。","Uke comes to sweep your right foot with their left foot."],
   ["{右|みぎ} の {膝|ひざ} を {曲|ま}げて/曲げる/te/te_seq 、 {右足|みぎあし} を {上|うえ} に {上|あ}げます/上げる/pr 。 {受|うけ}/受 の {足|あし} は {下|した} を {通|とお}ります/通る/pr 。","Bend your right knee and lift your right foot. Uke's foot passes underneath."],
   ["すぐ {右足|みぎあし} の {裏|うら} で 、 {受|うけ}/受 の {左|ひだり} の {踵|かかと} の {後|うし}ろ を {払|はら}います/払う/pr 。","At once, sweep the back of uke's left heel with the sole of your right foot."],
   ["{受|うけ}/受 の {足|あし} が {動|うご}いている/動く/teiru_pl {方向|ほうこう} に 、 {両手|りょうて} で {回|まわ}します/回す/pr 。","Turn uke with both hands in the direction their foot is already moving."]]},
  {d:[[K,"{難|むずか}しそう/難しい/sou/sou です ね 。","That looks difficult."],
      [S,"{難|むずか}しい です 。 {相手|あいて} の {足|あし} を よく {見|み}て/見る/te/te_seq 、 {タイミング|たいみんぐ}/タイミング を {覚|おぼ}えます/覚える/pr 。","It is difficult. You watch the opponent's foot carefully and learn the timing."]]}
 ]},

 {tech:"{大外返|おおそとがえし}", n:43, ro:"Ō-soto-gaeshi", cat:"{足技|あしわざ} · foot technique (counter)",
  how:"A counter to ō-soto-gari. Uke steps in and swings their right leg back to reap your right leg. Before the reap lands, lower your hips and hold your ground, pulling uke close so their balance goes onto their own left (supporting) leg. Then reap that supporting leg — the back of uke's left thigh or knee — with the back of your own right leg, in an ō-soto-gari of your own, and drive uke back and down with your hands and chest.",
  body:[
  {d:[[K,"{受|うけ}/受 の {大外刈|おおそとがり} が {掛|か}かりそう/掛かる/sou/sou な とき は 、 どう します/する/pr か 。","What do I do when uke's ō-soto-gari is just about to work?"],
      [S,"{腰|こし} を {落|お}として/落とす/te/te_seq 、 {受|うけ}/受 を {引|ひ}き{寄|よ}せます/引き寄せる/pr 。 {受|うけ}/受 は {左足|ひだりあし} {一本|いっぽん} で {立|た}っています/立つ/teiru 。 その {足|あし} を {刈|か}り/刈る/stem {返|かえ}します/返す/pr 。","Drop your hips and pull uke in close. Uke is standing on their left leg alone. Reap that leg back."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 は {右足|みぎあし} で {刈|か}りに/刈る/stem {来|き}ます/来る/pr 。","Uke comes in to reap with their right leg."],
   ["{腰|こし} を {低|ひく}く/低い/ku/adverb して/する/te/te_seq 、 {倒|たお}れない/倒れる/nai ように {立|た}ちます/立つ/pr 。","Lower your hips and stand so that you don't fall."],
   ["{右|みぎ} の {脚|あし} の {裏|うら} で 、 {受|うけ}/受 の {左|ひだり} の {太腿|ふともも} の {裏|うら} を {刈|か}ります/刈る/pr 。","With the back of your right leg, reap the back of uke's left thigh."],
   ["{手|て} と {胸|むね} で 、 {受|うけ}/受 を {後|うし}ろ に {倒|たお}します/倒す/pr 。","Push uke over backwards with your hands and chest."]]}
 ]},

 {tech:"{大内返|おおうちがえし}", n:44, ro:"Ō-uchi-gaeshi", cat:"{足技|あしわざ} · foot technique (counter)",
  how:"A counter to ō-uchi-gari. Uke hooks their right leg inside your left leg to reap it. Let the leg go: lift your left leg out of the hook, circling it back and away, so uke's reap meets nothing. As uke's weight follows the reaping leg forward, turn your body to the left and pull uke down with both hands, hikite pulling and tsurite pushing round, so uke falls forward past you.",
  body:[
  {d:[[K,"{足|あし} を {刈|か}られそう/刈る/sou/sou です 。 どう します/する/pr か 。","My leg is about to be reaped. What do I do?"],
      [S,"{足|あし} で {止|と}めないで/止める/naide 、 {足|あし} を {抜|ぬ}きます/抜く/pr 。 {受|うけ}/受 の {脚|あし} は {空|そら} を {刈|か}ります/刈る/pr 。","Don't stop it with your leg — pull your leg out. Uke's leg reaps thin air."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 が {右|みぎ} の {脚|あし} で 、 {取|とり}/取 の {左|ひだり} の {脚|あし} を {内側|うちがわ} から {刈|か}りに/刈る/stem {来|き}ます/来る/pr 。","Uke comes to reap your left leg from the inside with their right leg."],
   ["{左|ひだり} の {脚|あし} を {上|あ}げて/上げる/te/te_seq 、 {後|うし}ろ に {大|おお}きく/大きい/ku/adverb {回|まわ}します/回す/pr 。","Lift your left leg and swing it round, wide, to the back."],
   ["{受|うけ}/受 の {体|からだ} が {前|まえ} に {倒|たお}れそう/倒れる/sou/sou に なります/なる/pr 。","Uke's body is about to fall forward."],
   ["{体|からだ} を {左|ひだり} に {回|まわ}して/回す/te/te_seq 、 {両手|りょうて} で {受|うけ}/受 を {下|した} に {引|ひ}きます/引く/pr 。","Turn your body to the left and pull uke down with both hands."]]}
 ]},

 {tech:"{跳腰返|はねごしがえし}", n:45, ro:"Hane-goshi-gaeshi", cat:"{足技|あしわざ} · foot technique (counter)",
  how:"A counter to hane-goshi. As uke turns in and lifts their right leg to spring you up, drop your hips and push your belly forward so you are not loaded onto uke's hip. Pull uke back against you with both hands. Then, while uke is balanced on one leg, sweep uke's leg away with your own leg and throw uke backwards. Classified as a foot technique because the throw is made with the leg, not the hips.",
  body:[
  {d:[[K,"{腰|こし} の {返|かえ}し{技|わざ} です が/が:but 、 なぜ {足技|あしわざ} です か 。","It's a counter to a hip throw, so why is it a foot technique?"],
      [S,"{返|かえ}す/返す/dict とき 、 {腰|こし} で は なく 、 {足|あし} で {払|はら}う/払う/dict から/から:because です 。","Because when you counter, you sweep with your leg, not your hips."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 が {入|はい}って/入る/te/te_seq 、 {右|みぎ} の {脚|あし} を {上|あ}げます/上げる/pr 。","Uke turns in and lifts their right leg."],
   ["{腰|こし} を {落|お}として/落とす/te/te_seq 、 お{腹|なか}/お腹 を {前|まえ} に {出|だ}します/出す/pr 。","Drop your hips and push your belly forward."],
   ["{受|うけ}/受 は {片足|かたあし} で {立|た}っています/立つ/teiru 。 その {足|あし} を {払|はら}って/払う/te/te_seq 、 {後|うし}ろ に {倒|たお}します/倒す/pr 。","Uke is standing on one leg. Sweep that leg and throw uke backwards."]]}
 ]},

 {tech:"{払腰返|はらいごしがえし}", n:46, ro:"Harai-goshi-gaeshi", cat:"{足技|あしわざ} · foot technique (counter)",
  how:"A counter to harai-goshi. As uke turns in and swings their right leg to sweep your right thigh, lower your hips and pull uke back so their sweep loses its power. Uke is now standing only on the left (supporting) leg. Sweep that supporting leg from behind with your own leg and throw uke backwards.",
  body:[
  {d:[[K,"{払腰|はらいごし} の {時|とき} 、 {受|うけ}/受 は {左足|ひだりあし} {一本|いっぽん} です ね 。","In harai-goshi, uke is on the left leg alone, isn't he?"],
      [S,"そう です 。 {支|ささ}えている/支える/teiru_pl {足|あし} は {一本|いっぽん} だけ です 。 だから 、 その {足|あし} を {払|はら}います/払う/pr 。","That's right. Only one leg is holding him up. So you sweep that leg."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 が {右|みぎ} の {脚|あし} で {払|はら}いに/払う/stem {来|き}ます/来る/pr 。","Uke comes in to sweep with their right leg."],
   ["{腰|こし} を {低|ひく}く/低い/ku/adverb して/する/te/te_seq 、 {受|うけ}/受 を {後|うし}ろ に {引|ひ}きます/引く/pr 。","Lower your hips and pull uke back."],
   ["{受|うけ}/受 の {左|ひだり} の {脚|あし} を {後|うし}ろ から {払|はら}います/払う/pr 。","Sweep uke's left leg from behind."]]}
 ]},

 {tech:"{内股返|うちまたがえし}", n:47, ro:"Uchi-mata-gaeshi", cat:"{足技|あしわざ} · foot technique (counter)",
  how:"A counter to uchi-mata. As uke turns in and lifts their right leg up between your legs, keep your hips back and down so the lift misses. Uke's right leg is now in the air between your legs. Sweep that attacking leg with your own leg, turning uke the other way with both hands, so uke falls on their back.",
  body:[
  {d:[[K,"{内股|うちまた} の {返|かえ}し{技|わざ} は 、 {内股|うちまた} すかし と {同|おな}じ です か 。","Is the uchi-mata counter the same as uchi-mata-sukashi?"],
      [S,"{違|ちが}います/違う/pr 。 すかし は {足|あし} に {触|さわ}らないで/触る/naidew {投|な}げます/投げる/pr 。 {内股返|うちまたがえし} は {受|うけ}/受 の {上|あ}がっている/上がる/teiru_pl {脚|あし} を {払|はら}います/払う/pr 。","No. Sukashi throws without touching the leg. Uchi-mata-gaeshi sweeps uke's raised leg."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{腰|こし} を {後|うし}ろ に {引|ひ}いて/引く/te/te_seq 、 {受|うけ}/受 の {脚|あし} を {避|よ}けます/避ける/pr 。","Pull your hips back and dodge uke's leg."],
   ["{受|うけ}/受 の {右|みぎ} の {脚|あし} は {空|そら} に {上|あ}がっています/上がる/teiru 。","Uke's right leg is up in the air."],
   ["その {脚|あし} を {払|はら}って/払う/te/te_seq 、 {両手|りょうて} で {反対|はんたい} に {回|まわ}します/回す/pr 。","Sweep that leg and turn uke the opposite way with both hands."]]}
 ]},
 {dlg:[
  [K,"これ で {足技|あしわざ} は {全部|ぜんぶ} です か 。","Is that all the foot techniques?"],
  [S,"はい 。 {二十一|にじゅういち} の {足技|あしわざ} が {終|お}わりました/終わる/pp 。 {次|つぎ} は {捨身技|すてみわざ} です 。","Yes. That's all twenty-one foot techniques. Next come the sacrifice techniques."],
  [K,"{自分|じぶん} から {倒|たお}れる/倒れる/dict {技|わざ} です ね 。 {面白|おもしろ}そう/面白い/sou/sou です 。","Techniques where you fall down on purpose. They sound fun."]
 ]}
);

// ---------- Chapter 22 · 真捨身技 48–52 · grammar: 〜てしまう ----------
Object.assign(LEXJ, {
 "しまう":["","end up …ing; … completely (after a て-form)","aux-v5","〜てしまう: often regret or something not wanted. Written in hiragana.",["teshimau"]],
 "真捨身技":["ますてみわざ","back sacrifice techniques","n","真 = straight: you fall straight onto your back.",[]],
 "巴投":["ともえなげ","circle throw","technique","巴 = a comma-shaped swirl, as in a circle.",[]],
 "隅返":["すみがえし","corner reversal","technique","",[]],
 "引込返":["ひきこみがえし","pull-in reversal","technique","",[]],
 "俵返":["たわらがえし","rice-bale reversal","technique","",[]],
 "裏投":["うらなげ","back throw","technique","",[]],
 "仰向け":["あおむけ","face up, on one's back","n","",[]],
 "甲":["こう","back (of the hand / foot)","n","足の甲 = instep; 手の甲 = back of the hand.",[]],
 "俵":["たわら","straw rice bale","n","",[]],
 "抱える":["かかえる","to hold in the arms","v1","",[]],
 "座る":["すわる","to sit","v5","",[]],
 "転がる":["ころがる","to roll","v5","",[]],
 "越える":["こえる","to go over","v1","",[]],
 "怪我":["けが","injury","n","",[]],
 "低い":["ひくい","low","i-adj","",[]],
 "勝ち":["かち","win, victory","n","",[]],
 "抑える":["おさえる","to hold down","v1","",[]],
 "描く":["かく","to draw","v5","",[]],
 "お米":["おこめ","rice (uncooked)","n","",[]],
 "袋":["ふくろ","bag, sack","n","",[]],
 "昔":["むかし","long ago","n","",[]],
 "組む":["くむ","to lock together, grapple","v5","手を組む = lock the hands together.",[]],
 "反る":["そる","to arch (backwards)","v5","",[]],
 "怖い":["こわい","scary, scared","i-adj","",[]],
 "途中":["とちゅう","halfway, on the way","n","",[]],
 "抱きつく":["だきつく","to hug, cling to","v5","",[]]
});
addKanji(`
巴|ハ|ともえ|comma-shaped swirl|N1
俵|ヒョウ|たわら|straw bale|N1
仰|ギョウ|あお.ぐ|look up|N1
甲|コウ|—|shell; back (of hand/foot)|N2
抱|ホウ|かか.える|hold, embrace|N2
座|ザ|すわ.る|sit|N3
転|テン|ころ.がる|roll; turn|N4
越|エツ|こ.える|go over|N2
怪|カイ|あや.しい|strange|N2
我|ガ|われ|self|N2
描|ビョウ|か.く|draw|N2
米|ベイ|こめ|rice|N4
袋|タイ|ふくろ|bag|N2
怖|フ|こわ.い|scary|N3
途|ト|—|route, way|N3
`);

JUDO_DOC.push(
 {h:"{第二十二章|だいにじゅうにしょう}　{真捨身技|ますてみわざ}", en:"Chapter 22 · Back sacrifice techniques", lv:"N4 · 〜てしまう"},
 {dlg:[
  [S,"{捨身技|すてみわざ} で は 、 {取|とり}/取 が {先|さき} に {倒|たお}れます/倒れる/pr 。 {真捨身技|ますてみわざ} は {背中|せなか} から まっすぐ {後|うし}ろ に {倒|たお}れます/倒れる/pr 。","In sacrifice techniques, tori falls first. In ma-sutemi-waza you fall straight back, onto your back."],
  [K,"{自分|じぶん} が {先|さき} に {倒|たお}れて/倒れる/te/teshimau しまったら/しまう/tara/tara 、 {負|ま}けません/負ける/pn か 。","If I end up falling first, don't I lose?"],
  [S,"{受|うけ}/受 が {倒|たお}れたら/倒れる/tara/tara 、 {取|とり}/取 の {勝|か}ち です 。 でも 、 {崩|くず}さない/崩す/nai で {倒|たお}れて/倒れる/te/teshimau しまう/しまう/dict と 、 {相手|あいて} に {抑|おさ}えられます/抑える/passpr 。","If uke falls, tori wins. But if you fall without breaking uke's balance, you get held down by the opponent."]
 ]},

 {tech:"{巴投|ともえなげ}", n:48, ro:"Tomoe-nage", cat:"{真捨身技|ますてみわざ} · back sacrifice technique",
  how:"Break uke's balance straight forward, so they lean onto their toes. Step your left foot deep between uke's feet and sit down close to your own left heel, rolling onto your back. As you go down, put the sole of your right foot on uke's lower abdomen, just below the belt, knee bent. Pull uke over you with both hands, up and over your head, and straighten your right leg to lift. Uke goes round in a big circle over your head and lands on their back.",
  body:[
  {d:[[K,"{足|あし} で {受|うけ}/受 の お{腹|なか}/お腹 を {蹴|け}ります/蹴る/pr か 。","Do I kick uke in the stomach?"],
      [S,"{蹴|け}りません/蹴る/pn 。 {足|あし} の {裏|うら} を {下腹|したはら} に {当|あ}てて/当てる/te/te_seq 、 {持|も}ち{上|あ}げる/持ち上げる/dict だけ です 。 {蹴|け}って/蹴る/te/teshimau しまう/しまう/dict と 、 {受|うけ}/受 が {怪我|けが} を します/する/pr 。","No. You just set the sole on the lower abdomen and lift. If you end up kicking, uke gets hurt."]]},
  {s:"{崩|くず}し", en:"Kuzushi", p:[
   ["{両手|りょうて} で {受|うけ}/受 を まっすぐ {前|まえ} に {崩|くず}します/崩す/pr 。 {受|うけ}/受 は つま{先|さき}/つま先 に {乗|の}ります/乗る/pr 。","With both hands, break uke's balance straight forward. Uke goes up onto their toes."]]},
  {s:"{作|つく}り", en:"Tsukuri", p:[
   ["{左足|ひだりあし} を {受|うけ}/受 の {両足|りょうあし} の {間|あいだ} に {深|ふか}く/深い/ku/adverb {入|い}れます/入れる/pr 。","Put your left foot deep between uke's feet."],
   ["{左|ひだり} の {踵|かかと} の {近|ちか}く に {座|すわ}って/座る/te/te_seq 、 {背中|せなか} を {畳|たたみ} に {着|つ}けます/着ける/pr 。","Sit down near your left heel and put your back on the mat."],
   ["{右|みぎ} の {膝|ひざ} を {曲|ま}げて/曲げる/te/te_seq 、 {右足|みぎあし} の {裏|うら} を {受|うけ}/受 の {帯|おび} の すぐ {下|した} に {当|あ}てます/当てる/pr 。","Bend your right knee and put the sole of your right foot just below uke's belt."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{両手|りょうて} で {受|うけ}/受 を {頭|あたま} の {上|うえ} に {引|ひ}きます/引く/pr 。","Pull uke over your head with both hands."],
   ["{右|みぎ} の {脚|あし} を {伸|の}ばして/伸ばす/te/te_seq 、 {受|うけ}/受 を {上|うえ} に {上|あ}げます/上げる/pr 。","Straighten your right leg and lift uke up."],
   ["{受|うけ}/受 は {取|とり}/取 の {頭|あたま} を {越|こ}えて/越える/te/te_seq 、 {大|おお}きい {円|えん} を {描|か}いて/描く/te/te_seq {倒|たお}れます/倒れる/pr 。","Uke goes over tori's head in a big circle and falls."]]},
  {d:[[K,"{遠|とお}く/遠い/ku/adverb に {座|すわ}って/座る/te/teshimau しまいました/しまう/pp 。 {受|うけ}/受 が {倒|たお}れません/倒れる/pn 。","I ended up sitting too far away. Uke doesn't fall."],
      [S,"{受|うけ}/受 の {足|あし} の すぐ {近|ちか}く に {座|すわ}って/座る/te/tekudasai ください 。 {受|うけ}/受 の {体|からだ} の {下|した} に {入|はい}ります/入る/pr 。","Sit right next to uke's feet. You go in underneath uke's body."]]}
 ]},

 {tech:"{隅返|すみがえし}", n:49, ro:"Sumi-gaeshi", cat:"{真捨身技|ますてみわざ} · back sacrifice technique",
  how:"Often used when uke stands bent forward in a defensive posture (jigotai). Break uke's balance to the front or right front corner, pulling them onto you. Step your left foot in close between uke's feet and sit down on your back. As you fall, put the instep of your right foot against the inside of uke's left thigh, near the back of the knee. Lift with the instep as you pull uke over you with both hands, so uke goes over your head towards the corner and lands on their back.",
  body:[
  {d:[[K,"{巴投|ともえなげ} と どう {違|ちが}います/違う/pr か 。","How is it different from tomoe-nage?"],
      [S,"{巴投|ともえなげ} は {足|あし} の {裏|うら} で {下腹|したはら} を {上|あ}げます/上げる/pr 。 {隅返|すみがえし} は {足|あし} の {甲|こう} で 、 {受|うけ}/受 の {太腿|ふともも} の {内側|うちがわ} を {上|あ}げます/上げる/pr 。 そして 、 {受|うけ}/受 は {隅|すみ} の {方|ほう} に {飛|と}びます/飛ぶ/pr 。","Tomoe-nage lifts the lower abdomen with the sole. Sumi-gaeshi lifts the inside of uke's thigh with the instep. And uke flies towards the corner."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 を {右前隅|みぎまえすみ} に {崩|くず}して/崩す/te/te_seq 、 {自分|じぶん} の {方|ほう} に {引|ひ}きます/引く/pr 。","Break uke's balance to the right front corner and pull them towards you."],
   ["{左足|ひだりあし} を {受|うけ}/受 の {両足|りょうあし} の {間|あいだ} に {入|い}れて/入れる/te/te_seq 、 {後|うし}ろ に {座|すわ}ります/座る/pr 。","Put your left foot between uke's feet and sit down backwards."],
   ["{右足|みぎあし} の {甲|こう} を 、 {受|うけ}/受 の {左|ひだり} の {太腿|ふともも} の {内側|うちがわ} 、 {膝|ひざ} の {近|ちか}く に {当|あ}てます/当てる/pr 。","Put the instep of your right foot on the inside of uke's left thigh, near the knee."],
   ["{足|あし} の {甲|こう} で {上|あ}げながら/上げる/nagara 、 {両手|りょうて} で {頭|あたま} の {上|うえ} に {引|ひ}きます/引く/pr 。","Lifting with the instep, pull uke over your head with both hands."]]}
 ]},

 {tech:"{引込返|ひきこみがえし}", n:50, ro:"Hikikomi-gaeshi", cat:"{真捨身技|ますてみわざ} · back sacrifice technique",
  how:"Reach over uke's right shoulder (or under the armpit) with your right hand and take hold of uke's belt on the back. Pull uke's upper body down and forward onto you, so uke bends over. Slide your body in underneath between uke's legs and fall onto your back. Put the instep of your right foot against the inside of uke's left thigh. Roll back, lifting with the leg and pulling with both hands, so that uke turns over your head and lands on their back.",
  body:[
  {d:[[K,"「 {引|ひ}き{込|こ}む/引き込む 」 は どこ に {引|ひ}きます/引く/pr か 。","Hikikomu, “pull in” — where do you pull to?"],
      [S,"{自分|じぶん} の {体|からだ} の {上|うえ} に {引|ひ}き{込|こ}みます/引き込む/pr 。 {受|うけ}/受 の {帯|おび} を {持|も}って/持つ/te/te_seq 、 {上体|じょうたい} を {下|した} に {引|ひ}きます/引く/pr 。","You pull uke in over your own body. Hold uke's belt and pull their upper body down."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{右手|みぎて} を {受|うけ}/受 の {右|みぎ} の {肩|かた} の {上|うえ} から {入|い}れて/入れる/te/te_seq 、 {背中|せなか} の {帯|おび} を {握|にぎ}ります/握る/pr 。","Reach over uke's right shoulder with your right hand and grip the belt at the back."],
   ["{受|うけ}/受 の {上体|じょうたい} を {前|まえ} と {下|した} に {引|ひ}きます/引く/pr 。","Pull uke's upper body forward and down."],
   ["{受|うけ}/受 の {両足|りょうあし} の {間|あいだ} に {入|はい}って/入る/te/te_seq 、 {仰向|あおむ}け に {倒|たお}れます/倒れる/pr 。","Go in between uke's legs and fall onto your back."],
   ["{右足|みぎあし} の {甲|こう} で {受|うけ}/受 の {左|ひだり} の {太腿|ふともも} を {上|あ}げて/上げる/te/te_seq 、 {頭|あたま} の {上|うえ} に {投|な}げます/投げる/pr 。","Lift uke's left thigh with the instep of your right foot and throw uke over your head."]]}
 ]},

 {tech:"{俵返|たわらがえし}", n:51, ro:"Tawara-gaeshi", cat:"{真捨身技|ますてみわざ} · back sacrifice technique",
  how:"A counter to an opponent who comes in low, head down, for example trying to grab your legs. Lean over uke's back and wrap both arms round uke's body from above, under the armpits or round the trunk, and lock your hands. Pull uke tight against your chest. Then fall straight back, lifting uke with your arms, so that uke goes over your head like a rice bale thrown over the shoulder.",
  body:[
  {d:[[K,"「 {俵|たわら} 」 は {何|なに}/何 です か 。","What's a tawara?"],
      [S,"お{米|こめ}/お米 を {入|い}れる/入れる/dict/clause {大|おお}きい {袋|ふくろ} です 。 {昔|むかし} の {人|ひと} は {俵|たわら} を {両腕|りょううで} で {抱|かか}えて/抱える/te/te_seq 、 {後|うし}ろ に {投|な}げました/投げる/pp 。","A big bag for rice. In the old days people held a rice bale in both arms and threw it backwards."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 が {頭|あたま} を {下|さ}げて/下げる/te/te_seq 、 {低|ひく}く/低い/ku/adverb {入|はい}って/入る/te/te_seq きます/来る/pr 。","Uke comes in low, head down."],
   ["{受|うけ}/受 の {背中|せなか} の {上|うえ} から 、 {両腕|りょううで} で {受|うけ}/受 の {胴|どう} を {抱|かか}えます/抱える/pr 。","From above uke's back, wrap both arms round uke's trunk."],
   ["{両手|りょうて} を {組|く}んで/組む/te/te_seq 、 {受|うけ}/受 を {胸|むね} に {強|つよ}く/強い/ku/adverb {付|つ}けます/付ける/pr 。","Lock your hands and hold uke tight to your chest."],
   ["まっすぐ {後|うし}ろ に {倒|たお}れて/倒れる/te/te_seq 、 {受|うけ}/受 を {頭|あたま} の {上|うえ} に {投|な}げます/投げる/pr 。","Fall straight back and throw uke over your head."]]}
 ]},

 {tech:"{裏投|うらなげ}", n:52, ro:"Ura-nage", cat:"{真捨身技|ますてみわざ} · back sacrifice technique",
  how:"Usually a counter, for example when uke turns in for a hip throw. Drop your hips below uke's. Wrap your left arm round the back of uke's waist and put your right hand flat on uke's belly or chest. Lift uke up off the mat with your hips, belly and arms, and arch backwards, falling onto your back. Uke is thrown back over your left shoulder.",
  body:[
  {d:[[K,"{後|うし}ろ に {倒|たお}れる/倒れる/dict と 、 {頭|あたま} を {打|う}って/打つ/te/teshimau しまいません/しまう/pn か 。","If I fall backwards, won't I end up hitting my head?"],
      [S,"{顎|あご} を {引|ひ}いて/引く/te/te_seq 、 {頭|あたま} を {左|ひだり} に {向|む}けます/向ける/pr 。 {受|うけ}/受 は {左|ひだり} の {肩|かた} の {上|うえ} を {越|こ}えます/越える/pr 。","Tuck your chin and turn your head to the left. Uke goes over your left shoulder."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 が {入|はい}って/入る/te/te_seq きた/来る/past とき 、 {腰|こし} を {受|うけ}/受 より {低|ひく}く/低い/ku/adverb します/する/pr 。","When uke turns in, lower your hips below uke's."],
   ["{左腕|ひだりうで} を {受|うけ}/受 の {腰|こし} の {後|うし}ろ に {回|まわ}して/回す/te/te_seq 、 {右手|みぎて} を {受|うけ}/受 の お{腹|なか}/お腹 に {当|あ}てます/当てる/pr 。","Wrap your left arm round the back of uke's hips and put your right hand on uke's belly."],
   ["{腰|こし} と お{腹|なか}/お腹 で {受|うけ}/受 を {持|も}ち{上|あ}げて/持ち上げる/te/te_seq 、 {後|うし}ろ に {反|そ}ります/反る/pr 。","Lift uke with your hips and belly, and arch backwards."]]},
  {d:[[K,"{全部|ぜんぶ} {後|うし}ろ に {倒|たお}れる/倒れる/dict {技|わざ} です ね 。 {少|すこ}し {怖|こわ}い です 。","They all fall backwards. It's a bit scary."],
      [S,"{怖|こわ}い と 、 {途中|とちゅう} で {止|と}まって/止まる/te/teshimau しまいます/しまう/pr 。 {止|と}まる/止まる/dict の が {一番|いちばん} {危|あぶ}ない です 。","If you're scared, you end up stopping halfway. Stopping is the most dangerous thing."]]}
 ]}
);

// ---------- Chapter 23 · 横捨身技 53–60 · grammar: 〜ないと ----------
Object.assign(LEXJ, {
 "負ける":["まける","to lose","v1","",[]],
 "横捨身技":["よこすてみわざ","side sacrifice techniques","n","You fall onto your side.",[]],
 "横落":["よこおとし","side drop","technique","",[]],
 "谷落":["たにおとし","valley drop","technique","",[]],
 "跳巻込":["はねまきこみ","springing wraparound","technique","",[]],
 "外巻込":["そとまきこみ","outer wraparound","technique","",[]],
 "内巻込":["うちまきこみ","inner wraparound","technique","",[]],
 "浮技":["うきわざ","floating technique","technique","",[]],
 "横分":["よこわかれ","side separation","technique","",[]],
 "横車":["よこぐるま","side wheel","technique","",[]],
 "巻き込む":["まきこむ","to wrap in, wind in","v5","",[]],
 "巻込":["まきこみ","wraparound (throws)","n","",[]],
 "谷":["たに","valley","n","",[]],
 "脇":["わき","armpit; side of the body","n","脇の下 = under the armpit. 脇を締める = keep the elbows in.",[]],
 "挟む":["はさむ","to trap, hold between","v5","",[]],
 "離す":["はなす","to let go","v5","",[]],
 "横向き":["よこむき","sideways, on one's side","n","",[]],
 "広い":["ひろい","wide","i-adj","",[]],
 "分かれる":["わかれる","to separate","v1","",[]],
 "かがむ":["","to bend over, crouch","v5","",[]],
 "十六":["じゅうろく","sixteen","num","",[]],
 "黒帯":["くろおび","black belt","n","",[]],
 "浅い":["あさい","shallow","i-adj","",[]],
 "守る":["まもる","to protect, look after","v5","",[]],
 "違い":["ちがい","difference","n","",[]],
 "内":["うち","inside, inner","n","",[]],
 "入れ方":["いれかた","way of putting in","n","stem + 方 = way of …ing.",[]],
 "上腕":["じょうわん","upper arm","n","",[]],
 "隙間":["すきま","gap","n","",[]]
});
addKanji(`
谷|コク|たに|valley|N3
巻|カン|ま.く|roll, wind|N3
込|—|こ.む|go in, be crowded|N3
脇|キョウ|わき|armpit, side|N1
挟|キョウ|はさ.む|hold between|N2
離|リ|はな.す|separate|N3
広|コウ|ひろ.い|wide|N4
隙|ゲキ|すき|gap|N1
浅|セン|あさ.い|shallow|N3
守|シュ|まも.る|protect|N3
忘|ボウ|わす.れる|forget|N4
`);

JUDO_DOC.push(
 {h:"{第二十三章|だいにじゅうさんしょう}　{横捨身技|よこすてみわざ}（{一|いち}）", en:"Chapter 23 · Side sacrifice techniques (1)", lv:"N4 · 〜ないと"},
 {dlg:[
  [S,"{横捨身技|よこすてみわざ} は 、 {取|とり}/取 が {横向|よこむ}き に {倒|たお}れます/倒れる/pr 。 {十六|じゅうろく} あります/ある/pr 。","In yoko-sutemi-waza, tori falls onto their side. There are sixteen."],
  [K,"{十六|じゅうろく} も ! {全部|ぜんぶ} {覚|おぼ}えられる/覚える/pot でしょう か 。","Sixteen! Will I be able to remember them all?"],
  [S,"{覚|おぼ}えないと/覚える/naito/naito 、 {黒帯|くろおび} に は なれません/なる/potprn よ 。","If you don't learn them, you can't become a black belt."]
 ]},

 {tech:"{横落|よこおとし}", n:53, ro:"Yoko-otoshi", cat:"{横捨身技|よこすてみわざ} · side sacrifice technique",
  how:"Break uke's balance to their right side, so their weight is on the outer edge of the right foot. Slide your left leg deep across the mat, past the outside of uke's right foot, and drop onto your left side. Your leg does not reap or block — it just goes in under uke. As you fall, pull uke down to their right with both hands, so uke falls over sideways.",
  body:[
  {d:[[K,"{足|あし} で {受|うけ}/受 の {足|あし} を {払|はら}います/払う/pr か 。","Do I sweep uke's foot with mine?"],
      [S,"{払|はら}いません/払う/pn 。 {脚|あし} は {受|うけ}/受 の {右足|みぎあし} の {外側|そとがわ} に {入|い}れる/入れる/dict だけ です 。 {受|うけ}/受 を {横|よこ} に {崩|くず}さないと/崩す/naito/naito 、 {自分|じぶん} だけ {倒|たお}れます/倒れる/pr 。","No. You just put your leg along the outside of uke's right foot. If you don't break uke's balance to the side, you're the only one who falls."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 を {右|みぎ} の {横|よこ} に {崩|くず}します/崩す/pr 。 {受|うけ}/受 の {体重|たいじゅう} は {右足|みぎあし} の {外側|そとがわ} に {乗|の}ります/乗る/pr 。","Break uke's balance to their right side. Uke's weight goes onto the outer edge of the right foot."],
   ["{左|ひだり} の {脚|あし} を {伸|の}ばして/伸ばす/te/te_seq 、 {受|うけ}/受 の {右足|みぎあし} の {外側|そとがわ} に {深|ふか}く/深い/ku/adverb {入|い}れます/入れる/pr 。","Stretch your left leg and put it deep along the outside of uke's right foot."],
   ["{左|ひだり} の {横|よこ} に {倒|たお}れながら/倒れる/nagara 、 {両手|りょうて} で {受|うけ}/受 を {下|した} に {引|ひ}きます/引く/pr 。","As you fall onto your left side, pull uke down with both hands."]]}
 ]},

 {tech:"{谷落|たにおとし}", n:54, ro:"Tani-otoshi", cat:"{横捨身技|よこすてみわざ} · side sacrifice technique",
  how:"Break uke's balance to the right back corner, often as uke pulls back or after a forward attack is blocked. Step in close at uke's right side, then slide your left leg deep behind both of uke's heels and drop onto your left side. Your leg makes a wall behind uke's feet. With both hands and your upper body, drive uke backwards over your leg, down into the 'valley' beside you.",
  body:[
  {d:[[K,"「 {谷|たに} 」 は どこ です か 。","Where's the tani, the valley?"],
      [S,"{取|とり}/取 の {体|からだ} と {受|うけ}/受 の {踵|かかと} の {間|あいだ} です 。 {受|うけ}/受 は その {谷|たに} に {落|お}ちます/落ちる/pr 。","It's the gap between tori's body and uke's heels. Uke drops into that valley."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 を {右後隅|みぎうしろすみ} に {崩|くず}します/崩す/pr 。","Break uke's balance to the right back corner."],
   ["{左|ひだり} の {脚|あし} を 、 {受|うけ}/受 の {両方|りょうほう} の {踵|かかと} の {後|うし}ろ に {深|ふか}く/深い/ku/adverb {入|い}れます/入れる/pr 。","Put your left leg deep behind both of uke's heels."],
   ["{左|ひだり} の {横|よこ} に {倒|たお}れて/倒れる/te/te_seq 、 {手|て} と {上体|じょうたい} で {受|うけ}/受 を {後|うし}ろ に {倒|たお}します/倒す/pr 。","Fall onto your left side, and with your hands and upper body push uke over backwards."]]},
  {d:[[K,"{脚|あし} が {浅|あさ}い と 、 どう なります/なる/pr か 。","What happens if my leg isn't deep enough?"],
      [S,"{受|うけ}/受 の {踵|かかと} の {後|うし}ろ に {入|い}れないと/入れる/naito/naito 、 {受|うけ}/受 は {後|うし}ろ に {下|さ}がって/下がる/te/te_seq {逃|に}げます/逃げる/pr 。","If you don't get it behind uke's heels, uke steps back and escapes."]]}
 ]},

 {tech:"{跳巻込|はねまきこみ}", n:55, ro:"Hane-makikomi", cat:"{横捨身技|よこすてみわざ} · side sacrifice technique",
  how:"Begin as for hane-goshi: break uke's balance to the right front corner and turn in. Then let go with the tsurite and wrap your right arm over uke's right arm, trapping it tightly under your right armpit. Spring your right leg up against uke's right leg as in hane-goshi, and at the same time wind your whole body forward and down to the left, falling onto the mat. Uke is wrapped round you and thrown over your back.",
  body:[
  {d:[[K,"「 {巻|ま}き{込|こ}む/巻き込む 」 は どういう {意味|いみ} です か 。","What does makikomu mean?"],
      [S,"{受|うけ}/受 を {自分|じぶん} の {体|からだ} に {巻|ま}いて/巻く/te/te_seq 、 {一緒|いっしょ}に/一緒に {倒|たお}れる/倒れる/dict と いう/言う/dict {意味|いみ} です 。","It means wrapping uke round your own body and falling together."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{跳腰|はねごし} の ように 、 {右前隅|みぎまえすみ} に {崩|くず}して/崩す/te/te_seq {入|はい}ります/入る/pr 。","As in hane-goshi, break uke's balance to the right front corner and turn in."],
   ["{釣手|つりて} を {離|はな}して/離す/te/te_seq 、 {右腕|みぎうで} を {受|うけ}/受 の {右腕|みぎうで} の {上|うえ} から {回|まわ}します/回す/pr 。","Let go with the tsurite and wrap your right arm over uke's right arm."],
   ["{受|うけ}/受 の {右腕|みぎうで} を {右|みぎ} の {脇|わき} に {強|つよ}く/強い/ku/adverb {挟|はさ}みます/挟む/pr 。","Trap uke's right arm tightly under your right armpit."],
   ["{右|みぎ} の {脚|あし} で {跳|は}ね{上|あ}げながら/跳ね上げる/nagara 、 {体|からだ} を {左|ひだり} {前|まえ} に {巻|ま}き{込|こ}みます/巻き込む/pr 。","Springing up with your right leg, wind your body forward to the left."]]},
  {d:[[K,"{受|うけ}/受 の {上|うえ} に {落|お}ちて/落ちる/te/teshimau しまいません/しまう/pn か 。","Don't I end up landing on top of uke?"],
      [S,"{受|うけ}/受 が {先|さき} に {畳|たたみ} に {着|つ}きます/着く/pr 。 {取|とり}/取 は {受|うけ}/受 の {上|うえ} に {全部|ぜんぶ} の {体重|たいじゅう} を {乗|の}せないで/乗せる/naide/naidekudasai ください 。 {練習|れんしゅう} で は {相手|あいて} を {守|まも}ります/守る/pr 。","Uke reaches the mat first. Tori, don't drop your whole weight on uke. In practice you look after your partner."]]}
 ]},

 {tech:"{外巻込|そとまきこみ}", n:56, ro:"Soto-makikomi", cat:"{横捨身技|よこすてみわざ} · side sacrifice technique",
  how:"Break uke's balance to the right front corner. Let go with your right hand, swing your right arm up and over uke's right arm, and clamp uke's right arm against your right side, under the armpit, holding the sleeve with your left hand. Turn in so your back is against uke's chest, with your right leg outside uke's right leg. Keep winding to the left and fall forward onto the mat, so uke goes over your back and lands on their back. Throw, don't land on uke.",
  body:[
  {d:[[K,"{跳巻込|はねまきこみ} と {外巻込|そとまきこみ} の {違|ちが}い は {何|なに}/何 です か 。","What's the difference between hane-makikomi and soto-makikomi?"],
      [S,"{外巻込|そとまきこみ} は {脚|あし} で {跳|は}ねません/跳ねる/pn 。 {右|みぎ} の {脚|あし} は {受|うけ}/受 の {右|みぎ} の {脚|あし} の {外側|そとがわ} に {置|お}く/置く/dict だけ です 。 {体|からだ} を {巻|ま}いて/巻く/te/te_seq {投|な}げます/投げる/pr 。","In soto-makikomi you don't spring with the leg. Your right leg just goes outside uke's right leg. You throw by winding your body."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{右腕|みぎうで} を {上|うえ} から {回|まわ}して/回す/te/te_seq 、 {受|うけ}/受 の {右腕|みぎうで} を {脇|わき} の {下|した} に {挟|はさ}みます/挟む/pr 。","Swing your right arm over and trap uke's right arm under your armpit."],
   ["{左手|ひだりて} は {受|うけ}/受 の {袖|そで} を {強|つよ}く/強い/ku/adverb {引|ひ}きます/引く/pr 。","Your left hand pulls hard on uke's sleeve."],
   ["{背中|せなか} を {受|うけ}/受 の {胸|むね} に {付|つ}けて/付ける/te/te_seq 、 {左|ひだり} に {巻|ま}き{込|こ}みながら/巻き込む/nagara {倒|たお}れます/倒れる/pr 。","Put your back against uke's chest and fall, winding to the left."]]}
 ]},

 {tech:"{内巻込|うちまきこみ}", n:57, ro:"Uchi-makikomi", cat:"{横捨身技|よこすてみわざ} · side sacrifice technique",
  how:"Break uke's balance to the front or right front corner. Your right arm goes under uke's right arm from the inside, as if for ippon-seoi-nage, and you clamp uke's upper arm tight under your right armpit. Turn in with your back to uke, and wind forward and down to the left, rolling uke over your right shoulder and back as you fall.",
  body:[
  {d:[[K,"{外|そと} と {内|うち} は {腕|うで} の {入|い}れ{方|かた}/入れ方 が {違|ちが}います/違う/pr か 。","Is the difference between outer and inner the way you put the arm in?"],
      [S,"そう です 。 {外巻込|そとまきこみ} は {腕|うで} の {上|うえ} から 、 {内巻込|うちまきこみ} は {腕|うで} の {下|した} から {入|い}れます/入れる/pr 。","That's right. In soto-makikomi you go over the arm; in uchi-makikomi you go under it."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{右腕|みぎうで} を {受|うけ}/受 の {右|みぎ} の {脇|わき} の {下|した} に {内側|うちがわ} から {入|い}れます/入れる/pr 。","Put your right arm in under uke's right armpit from the inside."],
   ["{受|うけ}/受 の {右|みぎ} の {上腕|じょうわん} を {脇|わき} で {強|つよ}く/強い/ku/adverb {挟|はさ}みます/挟む/pr 。","Clamp uke's right upper arm tight with your armpit."],
   ["{体|からだ} を {回|まわ}して/回す/te/te_seq 、 {右|みぎ} の {肩|かた} の {上|うえ} に {受|うけ}/受 を {巻|ま}き{込|こ}みます/巻き込む/pr 。","Turn your body and wind uke in over your right shoulder."]]}
 ]},

 {tech:"{浮技|うきわざ}", n:58, ro:"Uki-waza", cat:"{横捨身技|よこすてみわざ} · side sacrifice technique",
  how:"Used when uke steps forward strongly or leans onto you. Break uke's balance to the right front corner. Stretch your left leg wide out to the left, along the mat outside uke's right foot, and fall onto your left side and back. Pull uke over your body with both hands to their right front corner, so uke floats up and over you. Unlike yoko-otoshi, your leg goes out in front of uke's foot, not under it.",
  body:[
  {d:[[K,"{浮技|うきわざ} で は 、 {誰|だれ} が {浮|う}きます/浮く/pr か 。","In uki-waza, who floats?"],
      [S,"{受|うけ}/受 です 。 {前|まえ} に {出|で}て/出る/te/te_seq くる/来る/dict {受|うけ}/受 を {強|つよ}く/強い/ku/adverb {引|ひ}く/引く/dict と 、 {受|うけ}/受 の {体|からだ} が {浮|う}きます/浮く/pr 。","Uke. When you pull hard on uke as they come forward, uke's body floats up."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 を {右前隅|みぎまえすみ} に {崩|くず}します/崩す/pr 。","Break uke's balance to the right front corner."],
   ["{左|ひだり} の {脚|あし} を {左|ひだり} に {広|ひろ}く/広い/ku/adverb {伸|の}ばして/伸ばす/te/te_seq 、 {左|ひだり} の {横|よこ} と {背中|せなか} で {倒|たお}れます/倒れる/pr 。","Stretch your left leg wide to the left and fall on your left side and back."],
   ["{両手|りょうて} で {受|うけ}/受 を {自分|じぶん} の {体|からだ} の {上|うえ} に {引|ひ}きます/引く/pr 。","Pull uke over your body with both hands."]]}
 ]},

 {tech:"{横分|よこわかれ}", n:59, ro:"Yoko-wakare", cat:"{横捨身技|よこすてみわざ} · side sacrifice technique",
  how:"Break uke's balance straight forward, so they lean over onto their toes. Throw both your legs out in front of uke's feet, to your left, and drop onto your left side across uke's front. Your body and uke's separate: you go down and sideways, and with both hands you pull uke forward over you, so uke turns over and lands on their back beyond you.",
  body:[
  {d:[[K,"「 {分|わか}れる/分かれる 」 は {何|なに}/何 と {何|なに}/何 が {分|わか}れます/分かれる/pr か 。","Wakare, “separate” — what separates from what?"],
      [S,"{取|とり}/取 の {体|からだ} と {受|うけ}/受 の {体|からだ} です 。 {取|とり}/取 は {下|した} に {倒|たお}れて/倒れる/te/te_seq 、 {受|うけ}/受 は {前|まえ} に {飛|と}びます/飛ぶ/pr 。","Tori's body and uke's body. Tori falls down, and uke flies forward."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 を まっすぐ {前|まえ} に {崩|くず}します/崩す/pr 。 {受|うけ}/受 は つま{先|さき}/つま先 に {乗|の}ります/乗る/pr 。","Break uke's balance straight forward. Uke goes onto their toes."],
   ["{両足|りょうあし} を {受|うけ}/受 の {足|あし} の {前|まえ} に {出|だ}して/出す/te/te_seq 、 {左|ひだり} の {横|よこ} に {倒|たお}れます/倒れる/pr 。","Put both your legs out in front of uke's feet and fall onto your left side."],
   ["{両手|りょうて} で {受|うけ}/受 を {前|まえ} に {引|ひ}きます/引く/pr 。 {受|うけ}/受 は {取|とり}/取 の {上|うえ} を {越|こ}えて/越える/te/te_seq 、 {背中|せなか} から {落|お}ちます/落ちる/pr 。","Pull uke forward with both hands. Uke goes over tori and lands on their back."]]}
 ]},

 {tech:"{横車|よこぐるま}", n:60, ro:"Yoko-guruma", cat:"{横捨身技|よこすてみわざ} · side sacrifice technique",
  how:"Often a counter when uke bends forward, for example after you block their hip throw or try ura-nage. Wrap your left arm round uke's back or hold the belt, with your right hand on uke's belly or the front of the jacket. Slide your right leg deep in between uke's legs, through the gap, and drop onto your right side under uke. Using both arms, wheel uke over you to the side, so that uke turns over your body and lands on their back.",
  body:[
  {d:[[K,"{受|うけ}/受 が {前|まえ} に かがんでいる/かがむ/teiru_pl とき 、 {後|うし}ろ に {投|な}げられません/投げる/potprn 。","When uke is bent over forward, I can't throw them backwards."],
      [S,"そう です 。 だから 、 {受|うけ}/受 の {両足|りょうあし} の {間|あいだ} の {隙間|すきま} に {脚|あし} を {入|い}れて/入れる/te/te_seq 、 {横|よこ} に {回|まわ}します/回す/pr 。","Right. So you put your leg into the gap between uke's legs and wheel them over to the side."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{左腕|ひだりうで} を {受|うけ}/受 の {背中|せなか} に {回|まわ}して/回す/te/te_seq 、 {右手|みぎて} を {受|うけ}/受 の お{腹|なか}/お腹 に {当|あ}てます/当てる/pr 。","Wrap your left arm round uke's back and put your right hand on uke's belly."],
   ["{右|みぎ} の {脚|あし} を {受|うけ}/受 の {両足|りょうあし} の {間|あいだ} に {深|ふか}く/深い/ku/adverb {入|い}れて/入れる/te/te_seq 、 {右|みぎ} の {横|よこ} に {倒|たお}れます/倒れる/pr 。","Put your right leg deep between uke's legs and fall onto your right side."],
   ["{両腕|りょううで} で {受|うけ}/受 を {自分|じぶん} の {体|からだ} の {上|うえ} で {車|くるま} の ように {回|まわ}します/回す/pr 。","With both arms, wheel uke over your body."]]},
  {d:[[K,"{今日|きょう} は {八|やっ}つ {習|なら}いました/習う/pp 。 {早|はや}く/早い/ku/adverb {練習|れんしゅう} しないと/する/naito/naito 、 {忘|わす}れます/忘れる/pr 。","I learned eight today. If I don't practise them soon, I'll forget."],
      [S,"その とおり です 。 {明日|あした} も {来|き}てください/来る/tekudasai/tekudasai 。","Exactly. Come again tomorrow."]]}
 ]}
);

// ---------- Chapter 24 · 横捨身技 61–68 · grammar: 〜場合 ----------
Object.assign(LEXJ, {
 "場合":["ばあい","case, situation","n","Noun + の場合 / plain form + 場合 = in the case of, if.",["baai"]],
 "横掛":["よこがけ","side hook","technique","",[]],
 "抱分":["だきわかれ","high separation (hugging separation)","technique","",[]],
 "大外巻込":["おおそとまきこみ","major outer wraparound","technique","",[]],
 "内股巻込":["うちまたまきこみ","inner-thigh wraparound","technique","",[]],
 "払巻込":["はらいまきこみ","sweeping wraparound","technique","",[]],
 "小内巻込":["こうちまきこみ","minor inner wraparound","technique","",[]],
 "蟹挟":["かにばさみ","crab scissors","technique","Prohibited (禁止技).",[]],
 "河津掛":["かわずがけ","one-leg entanglement","technique","Prohibited (禁止技).",[]],
 "禁止":["きんし","prohibition","n","",[]],
 "禁止技":["きんしわざ","prohibited technique","n","",[]],
 "蟹":["かに","crab","n","",[]],
 "絡める":["からめる","to entangle, wrap round","v1","",[]],
 "危険":["きけん","danger, dangerous","na-adj","",[]],
 "折れる":["おれる","to break (a bone)","v1","",[]],
 "四つん這い":["よつんばい","on all fours","n","",[]],
 "ねじる":["","to twist","v5","",[]],
 "反則":["はんそく","foul, rule violation","n","",[]],
 "規則":["きそく","rule","n","",[]],
 "膝関節":["ひざかんせつ","knee joint","n","",[]],
 "負け":["まけ","loss, defeat","n","反則負け = losing by disqualification.",[]],
 "突っ込む":["つっこむ","to plunge, dive into","v5","",[]],
 "普通":["ふつう","usually; normal","adv","",[]],
 "いけません":["","must not (after 〜ては)","aux","〜てはいけません = you must not ….",[]],
 "ので":["","because, so","particle","Plain form + ので: a softer “because” than から.",[]],
 "まず":["","first (of all)","adv","",[]],
 "抱く":["だく","to hold in the arms","v5","",[]]
});
addKanji(`
場|ジョウ|ば|place|N4
禁|キン|—|prohibit|N3
蟹|カイ|かに|crab|N1
河|カ|かわ|river|N2
津|シン|つ|harbour|N2
絡|ラク|から.める|entangle|N2
険|ケン|けわ.しい|steep; danger|N3
折|セツ|お.れる|break, fold|N3
這|シャ|は.う|crawl|N1
則|ソク|—|rule|N3
規|キ|—|standard|N3
関|カン|せき|connection; barrier|N4
節|セツ|ふし|joint; season|N3
普|フ|—|general, ordinary|N3
`);

JUDO_DOC.push(
 {h:"{第二十四章|だいにじゅうよんしょう}　{横捨身技|よこすてみわざ}（{二|に}）", en:"Chapter 24 · Side sacrifice techniques (2)", lv:"N4 · 〜場合"},

 {tech:"{横掛|よこがけ}", n:61, ro:"Yoko-gake", cat:"{横捨身技|よこすてみわざ} · side sacrifice technique",
  how:"Break uke's balance to their right front corner, so the weight comes onto the outer edge of uke's right foot. As you drop onto your left side, sweep uke's right foot from the outside with the sole of your left foot, at the ankle, in the direction you are pulling. With both hands pull uke down to their right. Uke's feet go out from under them and they fall on their side.",
  body:[
  {d:[[K,"{横落|よこおとし} と {似|に}ています/似る/teiru 。","It's like yoko-otoshi."],
      [S,"{横落|よこおとし} の {場合|ばあい} は 、 {足|あし} を {入|い}れる/入れる/dict だけ です 。 {横掛|よこがけ} の {場合|ばあい} は 、 {受|うけ}/受 の {足首|あしくび} を {払|はら}います/払う/pr 。","In yoko-otoshi you just put your leg in. In yoko-gake you sweep uke's ankle."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 を {右前隅|みぎまえすみ} に {崩|くず}します/崩す/pr 。","Break uke's balance to the right front corner."],
   ["{左|ひだり} の {横|よこ} に {倒|たお}れながら/倒れる/nagara 、 {左足|ひだりあし} の {裏|うら} で {受|うけ}/受 の {右|みぎ} の {足首|あしくび} を {外側|そとがわ} から {払|はら}います/払う/pr 。","As you fall onto your left side, sweep uke's right ankle from the outside with the sole of your left foot."],
   ["{両手|りょうて} で {受|うけ}/受 を {下|した} に {引|ひ}きます/引く/pr 。","Pull uke down with both hands."]]}
 ]},

 {tech:"{抱分|だきわかれ}", n:62, ro:"Daki-wakare", cat:"{横捨身技|よこすてみわざ} · side sacrifice technique",
  how:"Used when uke is low in front of you, bent over or on all fours in defence. Reach over uke's back and wrap both arms round uke's trunk from behind, locking your hands under uke's belly. Lift uke and, falling back and turning to the side, throw uke over you, so that uke turns over and lands on their back beside you.",
  body:[
  {d:[[K,"{受|うけ}/受 が {四|よ}つん{這|ば}い/四つん這い の {場合|ばあい} も 、 {投|な}げられます/投げる/potpr か 。","Can you throw uke even when they're on all fours?"],
      [S,"はい 。 {抱分|だきわかれ} は その {場合|ばあい} の {技|わざ} です 。 {受|うけ}/受 の {胴|どう} を {後|うし}ろ から {抱|だ}いて/抱く/te/te_seq 、 {横|よこ} に {投|な}げます/投げる/pr 。","Yes. Daki-wakare is the technique for that case. Hug uke's trunk from behind and throw them to the side."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 の {背中|せなか} の {上|うえ} から 、 {両腕|りょううで} で {受|うけ}/受 の {胴|どう} を {抱|だ}きます/抱く/pr 。","From above uke's back, wrap both arms round uke's trunk."],
   ["{両手|りょうて} を {受|うけ}/受 の お{腹|なか}/お腹 の {下|した} で {組|く}みます/組む/pr 。","Lock your hands under uke's belly."],
   ["{受|うけ}/受 を {持|も}ち{上|あ}げて/持ち上げる/te/te_seq 、 {横|よこ} に {回|まわ}りながら/回る/nagara {後|うし}ろ に {倒|たお}れます/倒れる/pr 。","Lift uke, and fall backwards as you turn to the side."]]}
 ]},

 {tech:"{大外巻込|おおそとまきこみ}", n:63, ro:"Ō-soto-makikomi", cat:"{横捨身技|よこすてみわざ} · side sacrifice technique",
  how:"Start as for ō-soto-gari: break uke's balance to the right back corner and swing your right leg in behind uke's right leg. Then let go with the tsurite, wrap your right arm over uke's right arm and clamp it under your armpit. Reap uke's right leg as you wind your body round to the left and fall, carrying uke down with you onto the mat.",
  body:[
  {d:[[K,"{巻込|まきこみ} は {他|ほか} の {技|わざ} から も {掛|か}けられます/掛ける/potpr か 。","Can wraparounds be done from other techniques too?"],
      [S,"はい 。 {大外刈|おおそとがり} 、 {内股|うちまた} 、 {払腰|はらいごし} 、 {小内刈|こうちがり} から {巻|ま}き{込|こ}めます/巻き込む/potpr 。 {相手|あいて} が {強|つよ}い {場合|ばあい} に {使|つか}います/使う/pr 。","Yes. You can wind in from ō-soto-gari, uchi-mata, harai-goshi and ko-uchi-gari. You use them when the opponent is strong."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{大外刈|おおそとがり} の ように 、 {右|みぎ} の {脚|あし} を {受|うけ}/受 の {右|みぎ} の {脚|あし} の {後|うし}ろ に {入|い}れます/入れる/pr 。","As in ō-soto-gari, put your right leg behind uke's right leg."],
   ["{釣手|つりて} を {離|はな}して/離す/te/te_seq 、 {受|うけ}/受 の {右腕|みぎうで} を {脇|わき} に {挟|はさ}みます/挟む/pr 。","Let go with the tsurite and trap uke's right arm under your armpit."],
   ["{刈|か}りながら/刈る/nagara 、 {左|ひだり} に {巻|ま}き{込|こ}んで/巻き込む/te/te_seq {倒|たお}れます/倒れる/pr 。","Reaping, wind round to the left and fall."]]}
 ]},

 {tech:"{内股巻込|うちまたまきこみ}", n:64, ro:"Uchi-mata-makikomi", cat:"{横捨身技|よこすてみわざ} · side sacrifice technique",
  how:"Start as for uchi-mata: break uke's balance to the front, turn in, and lift the inside of uke's left thigh with the back of your right thigh. Let go with the tsurite and wrap your right arm over uke's right arm, clamping it under your armpit. Keep lifting with the leg and wind your whole body forward and down to the left, falling and taking uke over with you.",
  body:[
  {s:"{掛|か}け", en:"Kake", p:[
   ["{内股|うちまた} の ように {入|はい}って/入る/te/te_seq 、 {右|みぎ} の {太腿|ふともも} で {受|うけ}/受 の {左|ひだり} の {太腿|ふともも} を {跳|は}ね{上|あ}げます/跳ね上げる/pr 。","Turn in as for uchi-mata and lift uke's left thigh with your right thigh."],
   ["{受|うけ}/受 の {右腕|みぎうで} を {右|みぎ} の {脇|わき} に {挟|はさ}んで/挟む/te/te_seq 、 {左|ひだり} {前|まえ} に {巻|ま}き{込|こ}みます/巻き込む/pr 。","Trap uke's right arm under your right armpit and wind forward to the left."]]},
  {d:[[K,"{内股|うちまた} が {掛|か}からない/掛かる/nai {場合|ばあい} は 、 {巻|ま}き{込|こ}めば/巻き込む/ba いい です か 。","If uchi-mata isn't working, should I just wind in?"],
      [S,"{試合|しあい} で は よく {見|み}ます/見る/pr 。 でも 、 {頭|あたま} から {畳|たたみ} に {突|つ}っ{込|こ}む/突っ込む/dict の は {危険|きけん} です 。 {反則|はんそく} に なります/なる/pr 。","You often see it in matches. But diving head-first into the mat is dangerous. It's a foul."]]}
 ]},

 {tech:"{払巻込|はらいまきこみ}", n:65, ro:"Harai-makikomi", cat:"{横捨身技|よこすてみわざ} · side sacrifice technique",
  how:"Start as for harai-goshi: break uke's balance to the right front corner, turn in, and sweep the front of uke's right thigh with the back of your straight right leg. Let go with the tsurite and wrap your right arm over uke's right arm, clamping it under your armpit. Keep sweeping and wind your body forward and down to the left, so that you fall together and uke lands on their back.",
  body:[
  {s:"{掛|か}け", en:"Kake", p:[
   ["{払腰|はらいごし} の ように {入|はい}って/入る/te/te_seq 、 {右|みぎ} の {脚|あし} で {受|うけ}/受 の {右|みぎ} の {太腿|ふともも} の {前|まえ} を {払|はら}います/払う/pr 。","Turn in as for harai-goshi and sweep the front of uke's right thigh with your right leg."],
   ["{受|うけ}/受 の {右腕|みぎうで} を {脇|わき} に {挟|はさ}んで/挟む/te/te_seq 、 {払|はら}いながら/払う/nagara {巻|ま}き{込|こ}みます/巻き込む/pr 。","Trap uke's right arm under your armpit, and wind in as you sweep."]]}
 ]},

 {tech:"{小内巻込|こうちまきこみ}", n:66, ro:"Ko-uchi-makikomi", cat:"{横捨身技|よこすてみわざ} · side sacrifice technique",
  how:"Trap uke's right arm under your right armpit. Hook the sole of your right foot round the inside of uke's right heel, as in ko-uchi-gari, and reap it forward. At the same moment drive forward with your whole body, falling onto uke, so that uke falls backwards with you on top. Added to the Kodokan list in 1997.",
  body:[
  {d:[[K,"{小内刈|こうちがり} は {後|うし}ろ に {倒|たお}します/倒す/pr 。 {巻込|まきこみ} は {普通|ふつう} {前|まえ} に {倒|たお}れます/倒れる/pr ね 。","Ko-uchi-gari throws backwards. Wraparounds usually fall forwards, don't they?"],
      [S,"よく {気|き} が つきました/つく/pp 。 {小内巻込|こうちまきこみ} の {場合|ばあい} は 、 {受|うけ}/受 は {後|うし}ろ に {倒|たお}れて/倒れる/te/te_seq 、 {取|とり}/取 は {前|まえ} に {倒|たお}れます/倒れる/pr 。","Well noticed. In ko-uchi-makikomi, uke falls backwards and tori falls forwards."]]},
  {s:"{掛|か}け", en:"Kake", p:[
   ["{受|うけ}/受 の {右腕|みぎうで} を {右|みぎ} の {脇|わき} に {挟|はさ}みます/挟む/pr 。","Trap uke's right arm under your right armpit."],
   ["{右足|みぎあし} の {裏|うら} で 、 {受|うけ}/受 の {右|みぎ} の {踵|かかと} を {内側|うちがわ} から {刈|か}ります/刈る/pr 。","Reap uke's right heel from the inside with the sole of your right foot."],
   ["{体|からだ} {全部|ぜんぶ} で {前|まえ} に {出|で}て/出る/te/te_seq 、 {受|うけ}/受 と {一緒|いっしょ}に/一緒に {倒|たお}れます/倒れる/pr 。","Drive forward with your whole body and fall together with uke."]]}
 ]},

 {tech:"{蟹挟|かにばさみ}", n:67, ro:"Kani-basami · prohibited", cat:"{横捨身技|よこすてみわざ} · side sacrifice technique — {禁止技|きんしわざ}",
  how:"PROHIBITED. Kept in the Kodokan list but banned by the Kodokan and the IJF in all practice and competition, because uke's knee can be badly injured. In outline: tori jumps in from uke's side and scissors uke's legs between their own — one leg across the front of uke's belly or thighs, the other behind uke's knees — and twists to throw uke backwards. Learn its name; do not practise it.",
  body:[
  {d:[[K,"「 {蟹|かに} 」 の {技|わざ} は どう やります/やる/pr か 。","How do you do the crab technique?"],
      [S,"{蟹挟|かにばさみ} は {禁止技|きんしわざ} です 。 {練習|れんしゅう} でも {試合|しあい} でも 、 {使|つか}って/使う/te/tewaikenai は いけません 。","Kani-basami is a prohibited technique. You must not use it, in practice or in a match."],
      [K,"なぜ です か 。","Why?"],
      [S,"{両足|りょうあし} で {受|うけ}/受 の {脚|あし} を {挟|はさ}んで/挟む/te/te_seq 、 ねじって/ねじる/te/te_seq {倒|たお}します/倒す/pr 。 {受|うけ}/受 の {膝関節|ひざかんせつ} が {折|お}れる/折れる/dict {場合|ばあい} が あります/ある/pr 。 とても {危険|きけん} です 。","You trap uke's legs between both your legs, twist and bring them down. Uke's knee joint can break. It's very dangerous."]]}
 ]},

 {tech:"{河津掛|かわずがけ}", n:68, ro:"Kawazu-gake · prohibited", cat:"{横捨身技|よこすてみわざ} · side sacrifice technique — {禁止技|きんしわざ}",
  how:"PROHIBITED. Named after Kawazu Saburō, a samurai wrestler. Banned by the Kodokan and the IJF because both players can fall with their legs locked, injuring the knee and ankle. In outline: from beside uke, tori wraps one leg round uke's leg from the inside and falls backwards, pulling uke down with the entangled leg. Learn its name; do not practise it.",
  body:[
  {d:[[K,"{河津掛|かわずがけ} も {禁止技|きんしわざ} です か 。","Is kawazu-gake prohibited too?"],
      [S,"はい 。 {脚|あし} を {受|うけ}/受 の {脚|あし} に {絡|から}めて/絡める/te/te_seq 、 {後|うし}ろ に {倒|たお}れます/倒れる/pr 。 {二人|ふたり} の {脚|あし} が {絡|から}めた/絡める/past まま {倒|たお}れる/倒れる/dict ので 、 {膝|ひざ} と {足首|あしくび} が {危険|きけん} です 。","Yes. You wrap your leg round uke's leg and fall backwards. Both people fall with their legs still tangled, so it's dangerous for the knees and ankles."],
      [K,"{試合|しあい} で {使|つか}った/使う/past {場合|ばあい} は 、 どう なります/なる/pr か 。","What happens if you use it in a match?"],
      [S,"{反則|はんそく} {負|ま}け に なります/なる/pr 。 {名前|なまえ} だけ {覚|おぼ}えて/覚える/te/tekudasai ください 。","You lose by disqualification. Learn the name only."]]}
 ]},
 {dlg:[
  [K,"これ で {投技|なげわざ} は {全部|ぜんぶ} です ね 。","That's all the throws, isn't it?"],
  [S,"はい 。 {六十八|ろくじゅうはち} の {投技|なげわざ} が {終|お}わりました/終わる/pp 。 {次|つぎ} は {固技|かためわざ} です 。 まず {抑込技|おさえこみわざ} から です 。","Yes. That's the sixty-eight throws done. Next, katame-waza — starting with the pins."]
 ]}
);

// ---------- Chapter 25 · history: how Kanō Jigorō built judo · grammar: hearsay 〜そうです ----------
// Real people and events. Where accounts differ, Sensei uses 〜そうです / 〜と言われています (it is said).
addLex({
 "そう:hearsay":["","I hear that …, they say …","aux","Plain form + そうです: you are passing on something you heard or read.",["densou"]],
 "寝技":["ねわざ","ne-waza — groundwork","n","Techniques done on the mat: pins, strangles and joint locks. Kodokan uses 固技 for the group; 寝技 is the everyday word.",[]],
 "かっこいい":["","cool, good-looking","i-adj","",[]],
 "休む":["やすむ","to rest; to skip, be absent","v5","",[]],
 "いけない":["","won't do, mustn't","exp","それはいけません = that won't do.",[]],
 "柔道家":["じゅうどうか","judoka","n","",[]],
 "半分":["はんぶん","half","n","",[]],
 "寝る":["ねる","to lie down; to sleep","v1","",[]],
 "戦う":["たたかう","to fight","v5","",[]],
 "そんなに":["","so (much), that (much)","adv","",[]],
 "どうやって":["","how, in what way","adv","",[]],
 "神戸":["こうべ","Kobe","name","Kanō was born in Mikage, now part of Kobe.",[]],
 "子供":["こども","child","n","",[]],
 "弱い":["よわい","weak","i-adj","",[]],
 "いじめる":["","to bully","v1","",[]],
 "嘉納":["かのう","Kanō (family name)","name","",[]],
 "柔術":["じゅうじゅつ","jūjutsu","n","",[]],
 "天神真楊流":["てんじんしんようりゅう","Tenjin Shin'yō-ryū (a jujutsu school)","name","Known for atemi (strikes) and katame-waza (grappling). Kanō's first school.",[]],
 "福田八之助":["ふくだはちのすけ","Fukuda Hachinosuke (1828–1879), Kanō's first jujutsu teacher","name","",[]],
 "福田":["ふくだ","Fukuda (family name)","name","",[]],
 "流派":["りゅうは","school, style (of a martial art)","n","",[]],
 "基本":["きほん","basics, foundation","n","",[]],
 "亡くなる":["なくなる","to pass away","v5","Polite way to say 死ぬ.",[]],
 "磯正智":["いそまさとも","Iso Masatomo (d. 1881), Tenjin Shin'yō-ryū teacher","name","",[]],
 "起倒流":["きとうりゅう","Kitō-ryū (a jujutsu school)","name","Known for throws. Kodokan's 古式の形 comes from it.",[]],
 "飯久保恒年":["いいくぼつねとし","Iikubo Tsunetoshi (1835–1889), Kitō-ryū teacher","name","",[]],
 "飯久保":["いいくぼ","Iikubo (family name)","name","",[]],
 "何度":["なんど","how many times; (+も) again and again","n","",[]],
 "発見":["はっけん","discovery","n","",[]],
 "集める":["あつめる","to collect, gather","v1","",[]],
 "安全":["あんぜん","safe; safety","na-adj","",[]],
 "全力":["ぜんりょく","all one's strength","n","",[]],
 "乱取":["らんどり","randori — free practice","n","Both people attack and defend freely, at full strength but safely.",[]],
 "永昌寺":["えいしょうじ","Eishō-ji, the Tokyo temple where the Kodokan began","name","",[]],
 "お寺":["おてら","Buddhist temple","n","",[]],
 "講道館":["こうどうかん","the Kodokan","name","講 = study, 道 = the way, 館 = hall: a place to study the way.",[]],
 "枚":["まい","counter for flat things (mats, paper)","counter","",[]],
 "弟子":["でし","student, disciple","n","",[]],
 "有名":["ゆうめい","famous","na-adj","",[]],
 "西郷四郎":["さいごうしろう","Saigō Shirō (1866–1922)","name","One of the Four Guardians; famous for 山嵐.",[]],
 "富田常次郎":["とみたつねじろう","Tomita Tsunejirō (1865–1937)","name","One of the Four Guardians; Kanō's first student.",[]],
 "横山作次郎":["よこやまさくじろう","Yokoyama Sakujirō (1864–1912)","name","One of the Four Guardians.",[]],
 "山下義韶":["やましたよしつぐ","Yamashita Yoshitsugu (1865–1935)","name","One of the Four Guardians; taught judo in the USA.",[]],
 "四天王":["してんのう","the Four Heavenly Kings; the big four","n","講道館の四天王 = the Four Guardians of the Kodokan.",[]],
 "呼ぶ":["よぶ","to call","v5","",[]],
 "警視庁":["けいしちょう","Tokyo Metropolitan Police","name","",[]],
 "大会":["たいかい","tournament","n","",[]],
 "日本中":["にほんじゅう","all over Japan","n","",[]],
 "広がる":["ひろがる","to spread","v5","",[]],
 "ばかり":["","nothing but, only","particle","",[]],
 "質問":["しつもん","question","n","",[]],
 "負ける":["まける","to lose","v1","",[]],
 "戻る":["もどる","to go back, return","v5","",[]]
});
FORMS_J.passpast = "passive, plain past (was …ed)";
addKanji(`
寝|シン|ね.る|lie down, sleep|N4
弱|ジャク|よわ.い|weak|N4
福|フク|—|fortune|N3
助|ジョ|たす.ける|help|N4
楊|ヨウ|やなぎ|willow|N1
亡|ボウ|な.くなる|die, pass away|N3
磯|キ|いそ|seashore|N1
智|チ|—|wisdom|N1
倒|トウ|たお.れる|fall over|N3
飯|ハン|めし|cooked rice, meal|N4
恒|コウ|—|constant|N1
発|ハツ|—|emit, start|N4
永|エイ|なが.い|eternal|N3
昌|ショウ|—|prosperous|N1
寺|ジ|てら|temple|N4
枚|マイ|—|counter for flat things|N3
弟|テイ|おとうと|younger brother|N4
郷|ゴウ|—|home town|N2
常|ジョウ|つね|usual, always|N3
横|オウ|よこ|side|N3
作|サク|つく.る|make|N4
韶|ショウ|—|harmony (in names)|N1
警|ケイ|—|warn, guard|N3
視|シ|—|look at|N2
庁|チョウ|—|government office|N2
広|コウ|ひろ.い|wide|N4
質|シツ|—|quality; question|N4
負|フ|ま.ける|lose|N3
供|キョウ|とも|companion; offer (子供 = child)|N3
基|キ|もと|base, foundation|N3
保|ホ|たも.つ|keep, protect|N3
集|シュウ|あつ.める|gather|N4
乱|ラン|みだ.れる|disorder; free (乱取)|N2
富|フ|とみ|wealth|N2
義|ギ|—|righteousness|N3
王|オウ|—|king|N3
問|モン|と.う|question|N4
戻|—|もど.る|return|N3
`);

JUDO_DOC.push(
 {h:"{第二十五章|だいにじゅうごしょう}　{嘉納治五郎|かのうじごろう}の{柔道|じゅうどう}", en:"Chapter 25 · How Kanō Jigorō built judo", lv:"N4 · hearsay 〜そうです"},
 {p:[
  ["{今日|きょう} も {道場|どうじょう} で {練習|れんしゅう} が ありました/ある/pp 。","Today there was practice at the dōjō again."],
  ["{投技|なげわざ} の {練習|れんしゅう} の {後|あと}/後//atode 、 {寝技|ねわざ} の {練習|れんしゅう} が {始|はじ}まりました/始まる/pp 。","After throwing practice, groundwork practice began."],
  ["でも 、 わたし は {道場|どうじょう} の {隅|すみ} で {水|みず} を {飲|の}んでいました/飲む/teita 。","But I was in the corner of the dōjō, drinking water."]
 ]},
 {dlg:[
  [S,"{康生|こうせい} 、 {何|なに}/何 を しています/する/teiru か 。 {寝技|ねわざ} の {時間|じかん} です よ 。","Kōsei, what are you doing? It's groundwork time."],
  [K,"{先生|せんせい} 、 {寝技|ねわざ} は あまり {好|す}き じゃありません/です/jaarimasen 。 {投技|なげわざ} の ほう が かっこいい です 。","Sensei, I don't really like groundwork. Throws are cooler."],
  [K,"{先週|せんしゅう} も {寝技|ねわざ} の {練習|れんしゅう} を {休|やす}んで/休む/te/teshimau しまいました/しまう/pp 。","I ended up skipping groundwork practice last week too."],
  [S,"{康生|こうせい} ! それ は いけません/いけない/pr 。 {寝技|ねわざ} を {練習|れんしゅう}しないと/練習する/naito/naito 、 {本当|ほんとう} の {柔道家|じゅうどうか} に は なれません/なる/potprn 。","Kōsei! That won't do. If you don't practise groundwork, you can't become a real judoka."],
  [S,"{柔道|じゅうどう} の {半分|はんぶん} は 、 {畳|たたみ} の {上|うえ} で {寝|ね}て/寝る/te/te_seq {戦|たたか}う/戦う/dict/clause {技|わざ} です 。","Half of judo is techniques you fight lying on the mat."],
  [K,"すみません 。 でも 、 どうして {寝技|ねわざ} は そんなに {大切|たいせつ} です か 。","I'm sorry. But why is groundwork so important?"],
  [S,"では 、 {座|すわ}ってください/座る/tekudasai/tekudasai 。 {柔道|じゅうどう} が どうやって できた/できる/past か 、 {話|はな}しましょう/話す/mashou 。","Then sit down. Let me tell you how judo came to be."]
 ]},
 {dlg:[
  [S,"{嘉納|かのう}{治五郎|じごろう}/嘉納治五郎 {先生|せんせい} は {1860年|せんはっぴゃくろくじゅうねん}/年 に 、 {今|いま} の {神戸|こうべ} で {生|う}まれました/生まれる/pp 。","Kanō Jigorō was born in 1860, in what is now Kobe."],
  [S,"{子供|こども} の とき は 、 {体|からだ} が {小|ちい}さくて/小さい/kute/kute {弱|よわ}かった/弱い/katta そう/そう:hearsay です 。","They say that as a child he was small and weak."],
  [S,"{学校|がっこう} で は 、 {大|おお}きい {学生|がくせい} に よく いじめられた/いじめる/passpast/passive そう/そう:hearsay です 。","I hear he was often bullied by bigger students at school."],
  [K,"{嘉納|かのう} {先生|せんせい} も {弱|よわ}かった/弱い/katta です か 。","Kanō-sensei was weak too?"],
  [S,"はい 。 だから 、 {強|つよ}く/強い/ku/naru なる/なる/dict ために 、 {柔術|じゅうじゅつ} を {習|なら}いたい/習う/tai と {思|おも}いました/思う/pp/to_omou 。","Yes. So, to become strong, he wanted to learn jujutsu."],
  [S,"{1877年|せんはっぴゃくななじゅうしちねん}/年 に {東京|とうきょう} の {大学|だいがく} に {入|はい}って/入る/te/te_seq 、 {天神真楊流|てんじんしんようりゅう} の {福田八之助|ふくだはちのすけ} {先生|せんせい} に {習|なら}いました/習う/pp 。","In 1877 he entered university in Tokyo, and learned from Fukuda Hachinosuke of Tenjin Shin'yō-ryū."],
  [S,"{天神真楊流|てんじんしんようりゅう} は {固技|かためわざ} が {強|つよ}い {流派|りゅうは} でした/です/cpast 。 {柔道|じゅうどう} の {寝技|ねわざ} の {基本|きほん} も 、 ここ から {来|き}ています/来る/teiru 。","Tenjin Shin'yō-ryū was a school strong in grappling. The basics of judo groundwork come from here too."],
  [S,"{福田|ふくだ} {先生|せんせい} が {亡|な}くなった/亡くなる/past/atode {後|あと}/後//atode 、 {磯正智|いそまさとも} {先生|せんせい} に {習|なら}いました/習う/pp 。","After Fukuda-sensei died, he learned from Iso Masatomo."],
  [S,"その {後|あと}/後 、 {起倒流|きとうりゅう} の {飯久保恒年|いいくぼつねとし} {先生|せんせい} に も {習|なら}いました/習う/pp 。 {起倒流|きとうりゅう} は {投技|なげわざ} が {強|つよ}い {流派|りゅうは} です 。","After that he also learned from Iikubo Tsunetoshi of Kitō-ryū. Kitō-ryū is a school strong in throws."],
  [K,"{崩|くず}し も {飯久保|いいくぼ} {先生|せんせい} から {習|なら}いました/習う/pp か 。","Did he learn kuzushi from Iikubo-sensei too?"],
  [S,"そう {言|い}われています/言う/passte/passive 。 ある {日|ひ} 、 {嘉納|かのう} {先生|せんせい} は {飯久保|いいくぼ} {先生|せんせい} を {何度|なんど} も {投|な}げる/投げる/dict/kotogadekiru こと が できた/できる/past そう/そう:hearsay です 。","So it is said. One day, they say, Kanō was able to throw Iikubo-sensei again and again."],
  [S,"{飯久保|いいくぼ} {先生|せんせい} は 「 もう {教|おし}える/教える/dict/clause こと は ありません/ある/pn 」 と {言|い}った/言う/past そう/そう:hearsay です 。","I hear Iikubo-sensei said, “I have nothing more to teach you.”"],
  [S,"{先|さき} に {崩|くず}す/崩す/dict と/と:if 、 {大|おお}きい {人|ひと} も {小|ちい}さい {力|ちから} で {投|な}げられます/投げる/potpr/potential 。 これ が {大|おお}きい {発見|はっけん} でした/です/cpast 。","If you break balance first, you can throw even a big person with little strength. That was the big discovery."],
  [K,"{嘉納|かのう} {先生|せんせい} は {柔術|じゅうじゅつ} を そのまま {教|おし}えました/教える/pp か 。","Did Kanō-sensei teach jujutsu just as it was?"],
  [S,"いいえ 。 いろいろ な/な/na {流派|りゅうは} の いい ところ を {集|あつ}めました/集める/pp 。 {危|あぶ}ない {技|わざ} は {乱取|らんどり} で {使|つか}わない/使う/nai ように しました/する/pp 。","No. He gathered the good parts of many schools. He made sure dangerous techniques were not used in randori."],
  [S,"そして 、 {安全|あんぜん} に/に:adv {全力|ぜんりょく} で {練習|れんしゅう} できる/できる/dict {乱取|らんどり} を {作|つく}りました/作る/pp 。","And he created randori, where you can practise at full strength, safely."],
  [S,"{1882年|せんはっぴゃくはちじゅうにねん}/年 、 {東京|とうきょう} の {永昌寺|えいしょうじ} と いう/言う/dict/toiu お{寺|てら}/お寺 で 、 {講道館|こうどうかん} が {始|はじ}まりました/始まる/pp 。","In 1882 the Kodokan began, at a Tokyo temple called Eishō-ji."],
  [K,"お{寺|てら}/お寺 です か 。 {道場|どうじょう} は {大|おお}きかった/大きい/katta です か 。","A temple? Was the dōjō big?"],
  [S,"いいえ 。 {畳|たたみ} は {十二枚|じゅうにまい}/枚 だけ でした/です/cpast 。 {弟子|でし} は {九人|きゅうにん}/人:counter だった/だ/past そう/そう:hearsay です 。","No. It had only twelve mats. They say there were nine students."],
  [K,"{弟子|でし} に は {有名|ゆうめい} な/な/na {人|ひと} が いました/いる/pp か 。","Were any of the students famous?"],
  [S,"はい 。 {西郷四郎|さいごうしろう} 、 {富田常次郎|とみたつねじろう} 、 {横山作次郎|よこやまさくじろう} 、 {山下義韶|やましたよしつぐ} は 「 {講道館|こうどうかん} の {四天王|してんのう} 」 と {呼|よ}ばれました/呼ぶ/pass/passive 。","Yes. Saigō Shirō, Tomita Tsunejirō, Yokoyama Sakujirō and Yamashita Yoshitsugu were called “the Four Guardians of the Kodokan”."],
  [S,"{西郷四郎|さいごうしろう} は {体|からだ} が {小|ちい}さかった/小さい/katta です が/が:but 、 {山嵐|やまあらし} と いう/言う/dict/toiu {技|わざ} で {有名|ゆうめい} です 。","Saigō Shirō was small, but he is famous for a technique called yama-arashi."],
  [S,"{1886年|せんはっぴゃくはちじゅうろくねん}/年 ごろ 、 {警視庁|けいしちょう} の {大会|たいかい} で 、 {講道館|こうどうかん} の {選手|せんしゅ} は {柔術|じゅうじゅつ} の {選手|せんしゅ} に たくさん {勝|か}った/勝つ/past そう/そう:hearsay です 。","They say that around 1886, at a Tokyo police tournament, the Kodokan's fighters won many matches against jujutsu fighters."],
  [S,"それから 、 {柔道|じゅうどう} は {日本中|にほんじゅう} に {広|ひろ}がりました/広がる/pp 。","After that, judo spread all over Japan."],
  [K,"{先生|せんせい} 、 {投技|なげわざ} の {話|はなし} ばかり です ね 。 {寝技|ねわざ} は ?","Sensei, it's all about throws. What about groundwork?"],
  [S,"いい {質問|しつもん} です 。 {講道館|こうどうかん} は {投技|なげわざ} が {強|つよ}かった/強い/katta です 。 でも 、 {寝技|ねわざ} で {負|ま}けた/負ける/past/takotogaaru こと も あります/ある/pr/takotogaaru 。","Good question. The Kodokan was strong at throwing. But it has lost on the ground, too."],
  [S,"その {話|はなし} は {明日|あした} しましょう/する/mashou 。 {今日|きょう} は {寝技|ねわざ} の {練習|れんしゅう} に {戻|もど}ってください/戻る/tekudasai/tekudasai !","We'll have that story tomorrow. Today, get back to groundwork practice!"]
 ]}
);

// ---------- Chapter 26 · history: Fusen-ryū, Kōsen judo and why groundwork matters · grammar: 〜ようになる ----------
// Real people and events. Dates and details vary between accounts, so Sensei says 〜そうです / 〜と言われています.
addLex({
 "ように:naru":["","(so that) … → ようになる: come to …, become able to …","particle","Dictionary form + ようになる describes a change over time: できるようになる = become able to.",["youninaru"]],
 "続き":["つづき","continuation, the rest (of a story)","n","",[]],
 "明治":["めいじ","the Meiji era (1868–1912)","name","",[]],
 "時代":["じだい","era, period","n","",[]],
 "不遷流":["ふせんりゅう","Fusen-ryū (a jujutsu school)","name","A jujutsu school known for its groundwork.",[]],
 "田辺又右衛門":["たなべまたえもん","Tanabe Mataemon (1869–1942), Fusen-ryū master","name","Known as a groundwork expert; often called 「寝技の田辺」.",[]],
 "田辺":["たなべ","Tanabe (family name)","name","",[]],
 "引き込む":["ひきこむ","to pull in; (judo) to pull the opponent down into groundwork","v5","Noun: 引き込み (hiki-komi).",[]],
 "引き込み":["ひきこみ","hiki-komi — pulling the opponent down into groundwork","n","",[]],
 "上手":["じょうず","good at, skilful","na-adj","",[]],
 "1890年代":["せんはっぴゃくきゅうじゅうねんだい","the 1890s","n","年代 = decade.",[]],
 "戸張滝三郎":["とばりたきさぶろう","Tobari Takisaburō, a Kodokan judoka","name","Accounts say he lost to Tanabe Mataemon on the ground.",[]],
 "など":["","and so on, such as","particle","",[]],
 "怒る":["おこる","to get angry","v5","",[]],
 "理由":["りゆう","reason","n","",[]],
 "研究する":["けんきゅうする","to study, research","vs","",[]],
 "影響":["えいきょう","influence","n","影響を与える = to influence.",[]],
 "与える":["あたえる","to give","v1","",[]],
 "高専":["こうせん","kōsen — the pre-war higher schools and specialist colleges","n","Short for 高等学校 and 専門学校 (in the old school system).",[]],
 "高専柔道":["こうせんじゅうどう","Kōsen judo","n","Judo of the pre-war higher schools and colleges, famous for its groundwork.",[]],
 "高等学校":["こうとうがっこう","(pre-war) higher school","n","Today 高等学校 means high school; before 1950 it was a school for students of university age.",[]],
 "専門学校":["せんもんがっこう","specialist college","n","",[]],
 "京都":["きょうと","Kyoto","name","",[]],
 "若い":["わかい","young","i-adj","",[]],
 "ルール":["","rule(s)","n","",[]],
 "何時間":["なんじかん","how many hours; (+も) for hours","n","",[]],
 "立ち技":["たちわざ","tachi-waza — standing techniques","n","",[]],
 "難しい":["むずかしい","difficult","i-adj","",[]],
 "変える":["かえる","to change","v1","",[]],
 "自分たち":["じぶんたち","themselves, ourselves","pron","",[]],
 "続く":["つづく","to continue","v5","",[]],
 "何年":["なんねん","how many years; (+も) for years","n","",[]],
 "七帝柔道":["ななていじゅうどう","Nanatei judo","n","Judo of the seven former imperial universities, which still keeps Kōsen-style rules.",[]],
 "名前":["なまえ","name","n","",[]],
 "わかる":["","to understand","v5","",[]],
 "教える":["おしえる","to teach","v1","",[]],
 "最初":["さいしょ","first, the beginning","n","",[]]
});
addKanji(`
遷|セン|うつ.る|move, shift|N1
辺|ヘン|あた.り|vicinity|N2
又|ユウ|また|again|N1
衛|エイ|—|guard|N2
込|—|こ.む|go into, crowd|N3
戸|コ|と|door|N3
張|チョウ|は.る|stretch|N3
滝|—|たき|waterfall|N1
怒|ド|おこ.る|anger|N3
由|ユ|よし|reason|N3
研|ケン|と.ぐ|polish, sharpen|N3
究|キュウ|きわ.める|research|N3
影|エイ|かげ|shadow|N2
響|キョウ|ひび.く|echo|N2
与|ヨ|あた.える|give|N2
専|セン|もっぱ.ら|specialty|N3
都|ト|みやこ|capital|N4
難|ナン|むずか.しい|difficult|N3
変|ヘン|か.える|change|N4
続|ゾク|つづ.く|continue|N3
帝|テイ|—|emperor|N1
最|サイ|もっと.も|most|N3
初|ショ|はじ.め|first|N3
不|フ|—|not, un-|N3
理|リ|—|reason, logic|N4
等|トウ|ひと.しい|equal; grade|N3
若|ジャク|わか.い|young|N3
知|チ|し.る|know|N4
治|ジ|なお.る|govern; heal|N3
`);

JUDO_DOC.push(
 {h:"{第二十六章|だいにじゅうろくしょう}　{寝技|ねわざ}と {高専柔道|こうせんじゅうどう}", en:"Chapter 26 · Groundwork and the Kōsen story", lv:"N4 · 〜ようになる"},
 {p:[
  ["{次|つぎ} の {日|ひ} 、 わたし は {早|はや}く/早い/ku {道場|どうじょう} に {行|い}きました/行く/pp 。","The next day I went to the dōjō early."],
  ["{先生|せんせい} は もう {畳|たたみ} の {上|うえ} に {座|すわ}っていました/座る/teita 。","Sensei was already sitting on the mat."]
 ]},
 {dlg:[
  [S,"{昨日|きのう} の {話|はなし} の {続|つづ}き です 。 {明治|めいじ} の {時代|じだい} に 、 {不遷流|ふせんりゅう} と いう/言う/dict/toiu {柔術|じゅうじゅつ} の {流派|りゅうは} が ありました/ある/pp 。","Here's the rest of yesterday's story. In the Meiji era there was a jujutsu school called Fusen-ryū."],
  [S,"{不遷流|ふせんりゅう} の {田辺又右衛門|たなべまたえもん} は {寝技|ねわざ} が とても {強|つよ}くて/強い/kute/kute 、 「 {寝技|ねわざ} の {田辺|たなべ} 」 と {呼|よ}ばれました/呼ぶ/pass/passive 。","Tanabe Mataemon of Fusen-ryū was very strong at groundwork, and was called “Groundwork Tanabe”."],
  [S,"{田辺|たなべ} は {試合|しあい} が {始|はじ}まる/始まる/dict と/と:if 、 すぐ {相手|あいて} を {畳|たたみ} の {上|うえ} に {引|ひ}き{込|こ}みました/引き込む/pp 。","As soon as a match began, Tanabe would pull his opponent down onto the mat."],
  [S,"{講道館|こうどうかん} の {選手|せんしゅ} は {立|た}ち{技|わざ}/立ち技 が {上手|じょうず} でした/です/cpast 。 でも 、 {寝技|ねわざ} に なる/なる/dict と/と:if 、 {逃|に}げる/逃げる/dict/kotogadekiru こと が できませんでした/できる/ppn 。","The Kodokan's fighters were good at standing techniques. But once it went to the ground, they couldn't escape."],
  [S,"{1890年代|せんはっぴゃくきゅうじゅうねんだい} に 、 {田辺|たなべ} は {講道館|こうどうかん} の {戸張滝三郎|とばりたきさぶろう} など に {寝技|ねわざ} で {勝|か}った/勝つ/past そう/そう:hearsay です 。","They say that in the 1890s Tanabe beat Kodokan judoka such as Tobari Takisaburō with groundwork."],
  [K,"{講道館|こうどうかん} が {負|ま}けました/負ける/pp か ! {嘉納|かのう} {先生|せんせい} は {怒|おこ}りました/怒る/pp か 。","The Kodokan lost?! Did Kanō-sensei get angry?"],
  [S,"いいえ 。 {嘉納|かのう} {先生|せんせい} は {負|ま}けた/負ける/past/clause {理由|りゆう} を よく {考|かんが}えました/考える/pp 。 そして 、 {寝技|ねわざ} を もっと {研究|けんきゅう}しました/研究する/pp 。","No. Kanō-sensei thought hard about why they had lost. Then he studied groundwork much more."],
  [S,"{講道館|こうどうかん} の {選手|せんしゅ} も 、 {寝技|ねわざ} が {上手|じょうず} に/に:adv できる/できる/dict ように/ように:naru なりました/なる/pp 。","The Kodokan's fighters became good at groundwork too."],
  [S,"{不遷流|ふせんりゅう} の {寝技|ねわざ} は 、 {講道館|こうどうかん} の {固技|かためわざ} に も {影響|えいきょう} を {与|あた}えた/与える/past と {言|い}われています/言う/passte/passive 。","It is said that Fusen-ryū groundwork also influenced the Kodokan's grappling techniques."],
  [K,"{先生|せんせい} 、 「 {高専柔道|こうせんじゅうどう} 」 と いう/言う/dict/toiu {言葉|ことば} を {聞|き}いた/聞く/past/takotogaaru こと が あります/ある/pr/takotogaaru 。 それ も {寝技|ねわざ} の {話|はなし} です か 。","Sensei, I've heard the words “Kōsen judo”. Is that a groundwork story too?"],
  [S,"そう です 。 {高専|こうせん} は 、 {昔|むかし} の 「 {高等学校|こうとうがっこう} 」 と 「 {専門学校|せんもんがっこう} 」 の こと です 。 {今|いま} の {大学生|だいがくせい} ぐらい の {若|わか}い {人|ひと} たち でした/です/cpast 。","Yes. Kōsen means the old higher schools and specialist colleges. Their students were young people about the age of today's university students."],
  [S,"{1914年|せんきゅうひゃくじゅうよねん}/年 から 、 {京都|きょうと} の {大学|だいがく} で {高専|こうせん} の {柔道|じゅうどう} の {大会|たいかい} が {始|はじ}まりました/始まる/pp 。","From 1914, a judo tournament for these schools began at a university in Kyoto."],
  [S,"その {大会|たいかい} の ルール で は 、 {投|な}げないで/投げる/naidew 、 すぐ {寝技|ねわざ} に {引|ひ}き{込|こ}んでも/引き込む/temoii/temoii いい でした/です/cpast 。","Under that tournament's rules, you were allowed to pull straight down into groundwork without throwing."],
  [S,"だから 、 {高専|こうせん} の {学生|がくせい} は {毎日|まいにち} {何時間|なんじかん} も {寝技|ねわざ} を {練習|れんしゅう}しました/練習する/pp 。","So Kōsen students practised groundwork for hours every day."],
  [S,"{立|た}ち{技|わざ}/立ち技 の {強|つよ}い {選手|せんしゅ} も 、 {高専|こうせん} の {選手|せんしゅ} に {寝技|ねわざ} で {勝|か}つ/勝つ/dict の は {難|むずか}しかった/難しい/katta そう/そう:hearsay です 。","They say even strong standing fighters found it hard to beat Kōsen fighters on the ground."],
  [K,"{寝技|ねわざ} だけ で {勝|か}ちました/勝つ/pp か 。 すごい です ね 。","They won with groundwork alone? That's amazing."],
  [S,"{寝技|ねわざ} が あまり {強|つよ}かった/強い/katta から/から:because 、 {講道館|こうどうかん} は {1925年|せんきゅうひゃくにじゅうごねん}/年 に ルール を {変|か}えました/変える/pp 。","Because their groundwork was so strong, the Kodokan changed its rules in 1925."],
  [S,"{投|な}げないで/投げる/naidew {寝技|ねわざ} に {引|ひ}き{込|こ}む/引き込む/dict の は 、 {難|むずか}しく/難しい/ku/naru なりました/なる/pp 。","Pulling down into groundwork without a throw became harder."],
  [S,"でも 、 {高専|こうせん} の {大会|たいかい} は {自分|じぶん}たち/自分たち の ルール で {続|つづ}きました/続く/pp 。","But the Kōsen tournaments carried on with their own rules."],
  [S,"{今|いま} も 、 その ルール は 「 {七帝柔道|ななていじゅうどう} 」 と いう/言う/dict/toiu {名前|なまえ} で {続|つづ}いています/続く/teiru 。","Even now, those rules live on under the name “Nanatei judo”."],
  [K,"{先生|せんせい} 、 わかりました/わかる/pp 。 {投技|なげわざ} だけ で は 、 {柔道|じゅうどう} の {半分|はんぶん} です ね 。","Sensei, I understand. With throws alone, you only have half of judo."],
  [S,"そう です 。 {試合|しあい} が {寝技|ねわざ} に なった/なる/past {場合|ばあい} 、 {寝技|ねわざ} を {知|し}らない/知る/nai と/と:if 、 {何|なに}/何 も できません/できる/pn よ 。","That's right. If a match goes to the ground and you don't know groundwork, you can't do anything."],
  [S,"{田辺|たなべ} も {高専|こうせん} の {学生|がくせい} も 、 {毎日|まいにち} {練習|れんしゅう}した/練習する/past から/から:because {強|つよ}く/強い/ku/naru なりました/なる/pp 。","Tanabe and the Kōsen students got strong because they practised every day."],
  [K,"はい 。 もう {寝技|ねわざ} の {練習|れんしゅう} を {休|やす}みません/休む/pn 。 {寝技|ねわざ} も {上手|じょうず} に/に:adv できる/できる/dict ように/ように:naru なりたい/なる/tai です 。","Yes. I won't skip groundwork practice any more. I want to become good at groundwork too."],
  [S,"よし 。 {明日|あした} から 、 {固技|かためわざ} を {一|ひと}つ/一つ ずつ {教|おし}えます/教える/pr 。 {最初|さいしょ} は {抑込技|おさえこみわざ} です 。","Good. From tomorrow I'll teach you the grappling techniques one at a time. Pins come first."]
 ]}
);

// ---------- Chapter 27 · 抑込技 69–73 · grammar: 〜ておく ----------
Object.assign(LEXJ, {
 "おく":["","do in advance; keep as it is (after a て-form)","aux-v5","〜ておく: 腕を伸ばしておく = keep the arm straight. Written in hiragana.",["teoku"]],
 "崩袈裟固":["くずれけさがため","modified scarf hold","technique","崩れ = broken, modified.",[]],
 "後袈裟固":["うしろけさがため","reverse scarf hold","technique","",[]],
 "肩固":["かたがため","shoulder hold","technique","",[]],
 "抑込":["おさえこみ","pin, hold-down","n","The referee calls 「抑込」 when a pin starts.",[]],
 "解けた":["とけた","(hold) broken!","n","The referee's call when a pin is broken: 解けた.",[]],
 "秒":["びょう","second (of time)","counter","",[]],
 "二十":["にじゅう","twenty","num","",[]],
 "十":["じゅう","ten","num","",[]],
 "一本":["いっぽん","ippon (full point)","n","",[]],
 "技有":["わざあり","waza-ari (half point)","n","",[]],
 "首":["くび","neck","n","",[]],
 "仰向け":["あおむけ","face up, on one's back","n","",[]],
 "広げる":["ひろげる","to spread","v1","",[]],
 "逃げる":["にげる","to escape","v1","",[]],
 "逃げ方":["にげかた","way of escaping","n","",[]],
 "押さえる":["おさえる","to press down","v1","",[]],
 "胸":["むね","chest","n","",[]],
 "頬":["ほお","cheek","n","",[]],
 "耳":["みみ","ear","n","",[]],
 "挟まれる":["はさまれる","to get trapped (between)","v1","",[]],
 "向かい合う":["むかいあう","to face each other","v5","",[]],
 "体重":["たいじゅう","body weight","n","",[]],
 "崩れる":["くずれる","to collapse, be broken","v1","",[]],
 "場所":["ばしょ","place","n","",[]],
 "坊さん":["ぼうさん","Buddhist monk","n","Usually お坊さん.",[]],
 "お坊さん":["おぼうさん","Buddhist monk","n","",[]],
 "斜め":["ななめ","diagonal","n","",[]],
 "動き":["うごき","movement","n","",[]],
 "合わせる":["あわせる","to match, fit to","v1","",[]],
 "放す":["はなす","to let go","v5","",[]],
 "絞める":["しめる","to squeeze, wring; (the neck) to strangle or choke","v1","",[]],
 "絞まる":["しまる","to tighten, take hold (of a strangle or choke)","v5","",[]],
 "苦しい":["くるしい","painful, hard to breathe","i-adj","",[]],
 "押し上げる":["おしあげる","to push up","v1","",[]],
 "脇腹":["わきばら","flank, side of the belly","n","",[]],
 "四方":["しほう","four directions; all sides","n","",[]],
 "横帯":["よこおび","side of the belt","n","",[]],
 "締める":["しめる","to tighten; to tie","v1","肘を締める = keep the elbows in tight.",[]],
 "両脚":["りょうあし","both legs","n","",[]],
 "左脚":["ひだりあし","left leg","n","",[]],
 "解ける":["とける","to come undone, be broken","v1","",[]],
 "袈裟":["けさ","Buddhist monk's stole, worn diagonally","n","",[]],
 "参った":["まいった","I give up (said, or shown by tapping twice)","exp","参ったをする = tap out.",[]],
 "肘":["ひじ","elbow","n","",[]],
 "下ろす":["おろす","to lower","v5","",[]]
});
addKanji(`
秒|ビョウ|—|second (time)|N3
首|シュ|くび|neck|N3
頬|キョウ|ほお|cheek|N1
耳|ジ|みみ|ear|N4
解|カイ|と.ける|undo, solve|N3
坊|ボウ|—|monk; boy|N2
斜|シャ|なな.め|diagonal|N2
放|ホウ|はな.す|release|N3
絞|コウ|し.める|wring, squeeze, strangle|N1
苦|ク|くる.しい|painful|N3
締|テイ|し.める|tighten|N2
参|サン|まい.る|go; be beaten|N4
`);

JUDO_DOC.push(
 {h:"{第二十七章|だいにじゅうななしょう}　{抑込技|おさえこみわざ}（{一|いち}）", en:"Chapter 27 · Pins (1)", lv:"N4 · 〜ておく"},
 {dlg:[
  [S,"{今日|きょう} から {固技|かためわざ} です 。 {固技|かためわざ} に は {抑込技|おさえこみわざ} 、 {絞技|しめわざ} 、 {関節技|かんせつわざ} が あります/ある/pr 。","From today, katame-waza. Katame-waza has pins, strangles and joint locks."],
  [K,"{抑込技|おさえこみわざ} は いくつ あります/ある/pr か 。","How many pins are there?"],
  [S,"{十|じゅう} です 。 {受|うけ}/受 を {仰向|あおむ}け に して/する/te/te_seq 、 {二十|にじゅう} {秒|びょう} {抑|おさ}えて/抑える/te/teoku おく/おく/dict と 、 {一本|いっぽん} です 。 {十|じゅう} {秒|びょう} なら {技有|わざあり} です 。","Ten. If you hold uke on their back for twenty seconds, it's ippon. Ten seconds is waza-ari."],
  [K,"{受|うけ}/受 は どう したら/する/tara/tara {逃|に}げられます/逃げる/potpr か 。","How can uke escape?"],
  [S,"{取|とり}/取 の {脚|あし} を {自分|じぶん} の {両脚|りょうあし} で {挟|はさ}む/挟む/dict と 、 {抑込|おさえこみ} は {解|と}けます/解ける/pr 。 だから 、 {取|とり}/取 は {脚|あし} を {広|ひろ}げて/広げる/te/teoku おきます/おく/pr 。","If uke traps one of tori's legs between their own legs, the pin is broken. So tori keeps their legs spread wide."]
 ]},

 {tech:"{袈裟固|けさがため}", n:69, ro:"Kesa-gatame", cat:"{抑込技|おさえこみわざ} · pin",
  how:"Uke lies on their back. Sit at uke's right side, your right hip tight against uke's right side, just under the armpit. Trap uke's right arm: pull the sleeve or upper arm in under your left armpit and hold it there with your left hand. Wrap your right arm round the back of uke's neck and hold your own trousers, the mat, or uke's collar. Spread your legs wide, right leg bent forward, left leg back, and keep your head low near uke's head. Your weight presses down through your right side onto uke's chest.",
  body:[
  {d:[[K,"「 {袈裟|けさ} 」 は {何|なに}/何 です か 。","What's a kesa?"],
      [S,"お{坊|ぼう}さん/お坊さん の {服|ふく} です 。 {肩|かた} から {脇|わき} の {下|した} に {斜|なな}め に {掛|か}けます/掛ける/pr 。 {取|とり}/取 の {腕|うで} も {斜|なな}め に {受|うけ}/受 の {首|くび} に {掛|か}かります/掛かる/pr 。","It's a monk's robe. It hangs diagonally from the shoulder to under the arm. Tori's arm also goes diagonally round uke's neck."]]},
  {s:"{作|つく}り", en:"Position", p:[
   ["{受|うけ}/受 の {右|みぎ} の {横|よこ} に {座|すわ}ります/座る/pr 。 {右|みぎ} の {腰|こし} を {受|うけ}/受 の {右|みぎ} の {脇|わき} の {下|した} に {付|つ}けます/付ける/pr 。","Sit at uke's right side. Put your right hip against uke's side, just under the right armpit."],
   ["{受|うけ}/受 の {右腕|みぎうで} を {左|ひだり} の {脇|わき} に {挟|はさ}んで/挟む/te/teoku おきます/おく/pr 。","Keep uke's right arm trapped under your left armpit."],
   ["{右腕|みぎうで} を {受|うけ}/受 の {首|くび} の {後|うし}ろ に {回|まわ}します/回す/pr 。","Wrap your right arm round the back of uke's neck."]]},
  {s:"{抑|おさ}え{方|かた}", en:"Holding", p:[
   ["{両脚|りょうあし} を {前|まえ} と {後|うし}ろ に {広|ひろ}く/広い/ku/adverb {開|ひら}きます/開く/pr 。","Spread your legs wide, one forward and one back."],
   ["{頭|あたま} を {低|ひく}く/低い/ku/adverb して/する/te/te_seq 、 {体重|たいじゅう} を {受|うけ}/受 の {胸|むね} に {乗|の}せます/乗せる/pr 。","Keep your head low and put your weight on uke's chest."]]},
  {d:[[K,"{受|うけ}/受 が {動|うご}いたら/動く/tara/tara 、 どう します/する/pr か 。","What do I do if uke moves?"],
      [S,"{受|うけ}/受 の {動|うご}き に {合|あ}わせて/合わせる/te/te_seq 、 {脚|あし} で {回|まわ}ります/回る/pr 。 {腕|うで} は {放|はな}さないで/放す/naide/naidekudasai ください 。","Follow uke's movement and walk round with your legs. Don't let go with your arms."]]}
 ]},

 {tech:"{崩袈裟固|くずれけさがため}", n:70, ro:"Kuzure-kesa-gatame", cat:"{抑込技|おさえこみわざ} · pin",
  how:"The same position as kesa-gatame, but instead of wrapping your right arm round uke's neck, put it under uke's left armpit, palm on the mat or holding the back of uke's collar or belt. Uke's right arm stays trapped under your left armpit. Because the arm is not round the neck, it is harder for uke to bridge and roll you over their head.",
  body:[
  {d:[[K,"どこ が {崩|くず}れている/崩れる/teiru_pl の です か 。","What's “broken” about it?"],
      [S,"{右腕|みぎうで} の {場所|ばしょ} です 。 {首|くび} で は なく 、 {受|うけ}/受 の {左|ひだり} の {脇|わき} の {下|した} に {入|い}れます/入れる/pr 。 {試合|しあい} で は こちら の {方|ほう} が よく {使|つか}われます/使う/passpr 。","Where the right arm goes. Not round the neck, but under uke's left armpit. In matches this one is used more."]]},
  {s:"{抑|おさ}え{方|かた}", en:"Holding", p:[
   ["{受|うけ}/受 の {右腕|みぎうで} を {左|ひだり} の {脇|わき} に {挟|はさ}みます/挟む/pr 。","Trap uke's right arm under your left armpit."],
   ["{右腕|みぎうで} を {受|うけ}/受 の {左|ひだり} の {脇|わき} の {下|した} に {入|い}れて/入れる/te/te_seq 、 {手|て} を {畳|たたみ} に {着|つ}けて/着ける/te/teoku おきます/おく/pr 。","Put your right arm under uke's left armpit and keep your hand on the mat."]]}
 ]},

 {tech:"{後袈裟固|うしろけさがため}", n:71, ro:"Ushiro-kesa-gatame", cat:"{抑込技|おさえこみわざ} · pin",
  how:"Sit at uke's right side facing uke's feet, with your back towards uke's head and your left hip against uke's right side, near the armpit. With your right arm, pull uke's right arm in and trap it under your right armpit. Reach across uke's body with your left arm, under uke's left armpit, and take hold of the belt or the side of the jacket. Spread your legs wide for balance and press your back and side down onto uke's chest.",
  body:[
  {d:[[K,"{袈裟固|けさがため} の {反対|はんたい} の {向|む}き です ね 。","It faces the opposite way from kesa-gatame."],
      [S,"はい 。 {取|とり}/取 は {受|うけ}/受 の {足|あし} の {方|ほう} を {向|む}きます/向く/pr 。 {受|うけ}/受 の {頭|あたま} は {取|とり}/取 の {後|うし}ろ です 。","Yes. Tori faces towards uke's feet. Uke's head is behind tori."]]},
  {s:"{抑|おさ}え{方|かた}", en:"Holding", p:[
   ["{受|うけ}/受 の {足|あし} の {方|ほう} を {向|む}いて/向く/te/te_seq 、 {左|ひだり} の {腰|こし} を {受|うけ}/受 の {右|みぎ} の {脇|わき} に {付|つ}けて/付ける/te/te_seq {座|すわ}ります/座る/pr 。","Face uke's feet and sit with your left hip against uke's right side."],
   ["{受|うけ}/受 の {右腕|みぎうで} を {右|みぎ} の {脇|わき} に {挟|はさ}みます/挟む/pr 。","Trap uke's right arm under your right armpit."],
   ["{左腕|ひだりうで} を {受|うけ}/受 の {左|ひだり} の {脇|わき} の {下|した} に {入|い}れて/入れる/te/te_seq 、 {帯|おび} を {持|も}ちます/持つ/pr 。","Put your left arm under uke's left armpit and hold the belt."]]}
 ]},

 {tech:"{肩固|かたがため}", n:72, ro:"Kata-gatame", cat:"{抑込技|おさえこみわざ} · pin",
  how:"From uke's right side, push uke's right arm up across their face so that it is pressed against their head. Wrap your right arm round the back of uke's neck and under, and press your own head against uke's right upper arm, trapping the arm and the neck together. Clasp your hands, palm to palm. Kneel with your right knee against uke's right side and stretch your left leg out wide behind you. Press down with your chest and head.",
  body:[
  {d:[[K,"{肩固|かたがため} は {首|くび} を {絞|し}めています/絞める/teiru か 。","Is kata-gatame strangling the neck?"],
      [S,"{抑込技|おさえこみわざ} です が/が:but 、 {強|つよ}く/強い/ku/adverb {押|お}さえる/押さえる/dict と {首|くび} も {絞|し}まります/絞まる/pr 。 {苦|くる}しい とき は 、 {受|うけ}/受 は {参|まい}った を して/する/te/tekudasai ください 。","It's a pin, but if you press hard it strangles too. When it hurts, uke should tap out."]]},
  {s:"{作|つく}り", en:"Position", p:[
   ["{受|うけ}/受 の {右腕|みぎうで} を {受|うけ}/受 の {顔|かお} の {前|まえ} に {押|お}し{上|あ}げます/押し上げる/pr 。","Push uke's right arm up across uke's face."],
   ["{右腕|みぎうで} を {受|うけ}/受 の {首|くび} の {後|うし}ろ に {回|まわ}します/回す/pr 。","Wrap your right arm round the back of uke's neck."],
   ["{自分|じぶん} の {頭|あたま} を {受|うけ}/受 の {右|みぎ} の {上腕|じょうわん} に {付|つ}けて/付ける/te/te_seq 、 {両手|りょうて} を {組|く}みます/組む/pr 。","Put your head against uke's right upper arm and clasp your hands."]]},
  {s:"{抑|おさ}え{方|かた}", en:"Holding", p:[
   ["{右|みぎ} の {膝|ひざ} を {受|うけ}/受 の {右|みぎ} の {脇腹|わきばら} に {付|つ}けて/付ける/te/te_seq 、 {左脚|ひだりあし} を {後|うし}ろ に {伸|の}ばして/伸ばす/te/teoku おきます/おく/pr 。","Put your right knee against uke's right flank and keep your left leg stretched out behind."],
   ["{受|うけ}/受 の {腕|うで} と {首|くび} を {一緒|いっしょ}に/一緒に {胸|むね} で {押|お}さえます/押さえる/pr 。","Press uke's arm and neck down together with your chest."]]}
 ]},

 {tech:"{上四方固|かみしほうがため}", n:73, ro:"Kami-shihō-gatame", cat:"{抑込技|おさえこみわざ} · pin",
  how:"Come to uke's head and lie face down on uke, your chest on uke's chest, your body in line with theirs. Slide both arms under uke's shoulders and armpits from above and take hold of uke's belt at both sides, close to the hips. Pull your elbows in tight against uke's sides. Turn your head to one side and press it down on uke's chest or belly. Either kneel with your knees near uke's shoulders, or stretch your legs back with your toes on the mat and your hips low.",
  body:[
  {d:[[K,"「 {四方|しほう} 」 は {何|なに}/何 です か 。","What does shihō mean?"],
      [S,"{四|よっ}つ の {方向|ほうこう} です 。 {受|うけ}/受 を {四方|しほう} から {押|お}さえる/押さえる/dict {技|わざ} です 。 「 {上|かみ} 」 は {受|うけ}/受 の {頭|あたま} の {方|ほう} です 。","The four directions. Holding uke from all four sides. Kami, “upper”, means from uke's head."]]},
  {s:"{抑|おさ}え{方|かた}", en:"Holding", p:[
   ["{受|うけ}/受 の {頭|あたま} の {方|ほう} から 、 {胸|むね} を {受|うけ}/受 の {胸|むね} に {乗|の}せます/乗せる/pr 。","From uke's head, put your chest on uke's chest."],
   ["{両腕|りょううで} を {受|うけ}/受 の {肩|かた} の {下|した} に {入|い}れて/入れる/te/te_seq 、 {横帯|よこおび} を {握|にぎ}ります/握る/pr 。","Put both arms under uke's shoulders and grip the belt at the sides."],
   ["{肘|ひじ} を {締|し}めて/締める/te/te_seq 、 {頭|あたま} を {横|よこ} に {向|む}けて/向ける/te/teoku おきます/おく/pr 。","Pull your elbows in and keep your head turned to the side."]]},
  {d:[[K,"{帯|おび} を {先|さき} に {持|も}って/持つ/te/teoku おいた/おく/past {方|ほう} が いい です か 。","Is it better to get hold of the belt first?"],
      [S,"はい 。 {帯|おび} を {握|にぎ}って/握る/te/teoku おかないと/おく/naito/naito 、 {受|うけ}/受 は {横|よこ} に {逃|に}げます/逃げる/pr 。 {今日|きょう} は ここ まで です 。","Yes. If you don't grip the belt beforehand, uke escapes to the side. That's all for today."]]}
 ]}
);

// ---------- Chapter 28 · 抑込技 74–78 · grammar: causative ----------
Object.assign(LEXJ, {
 "崩上四方固":["くずれかみしほうがため","modified upper four-quarter hold","technique","",[]],
 "浮固":["うきがため","floating hold","technique","Added to the Kodokan list in 2017.",[]],
 "裏固":["うらがため","back hold","technique","Added to the Kodokan list in 2017.",[]],
 "跨がる":["またがる","to sit astride","v5","",[]],
 "息":["いき","breath","n","",[]],
 "絡む":["からむ","to wrap round, entangle","v5","",[]],
 "斜め":["ななめ","diagonal","n","",[]],
 "奥襟":["おくえり","back of the collar","n","",[]],
 "股":["また","crotch, between the legs","n","",[]],
 "腹":["はら","belly","n","",[]],
 "向こう":["むこう","the far side","n","",[]],
 "浮く":["うく","to float","v5","",[]],
 "二千十七":["にせんじゅうなな","2017","num","",[]],
 "年":["ねん","year","counter","",[]],
 "加わる":["くわわる","to be added","v5","",[]]
});
addKanji(`
跨|コ|また.ぐ|straddle|N1
股|コ|また|thigh, crotch|N1
腹|フク|はら|belly|N3
加|カ|くわ.わる|add|N3
息|ソク|いき|breath|N3
`);

JUDO_DOC.push(
 {h:"{第二十八章|だいにじゅうはっしょう}　{抑込技|おさえこみわざ}（{二|に}）", en:"Chapter 28 · Pins (2)", lv:"N4 · causative 〜せる・〜させる"},
 {dlg:[
  [S,"{抑込技|おさえこみわざ} で {一番|いちばん} {大切|たいせつ} な こと は 、 {受|うけ}/受 を {動|うご}かせない/動く/caus/causative こと です 。","The most important thing in a pin is not letting uke move."],
  [K,"「 {動|うご}かせない/動く/caus 」 は 「 {動|うご}く/動く/dict こと を させない/する/caus 」 と いう/言う/dict {意味|いみ} です か 。","Does ugokasenai mean “not let them move”?"],
  [S,"そう です 。 {受|うけ}/受 に {息|いき} を させて/する/causte/causative も いい です が/が:but 、 {逃|に}げさせて/逃げる/causte/causative は いけません 。","Exactly. You can let uke breathe, but you mustn't let them escape."]
 ]},

 {tech:"{崩上四方固|くずれかみしほうがため}", n:74, ro:"Kuzure-kami-shihō-gatame", cat:"{抑込技|おさえこみわざ} · pin",
  how:"Like kami-shihō-gatame, but you come in at an angle from uke's head, slightly to uke's right side. Your right arm goes under uke's right arm, over the upper arm and under the shoulder, and your right hand grips the back of uke's collar. Your left arm goes under uke's left shoulder and your left hand holds the side of uke's belt. Your chest presses down on uke's chest, and your legs are spread wide.",
  body:[
  {d:[[K,"{上四方固|かみしほうがため} と {腕|うで} の {入|い}れ{方|かた}/入れ方 が {違|ちが}います/違う/pr か 。","Is the arm placement different from kami-shihō-gatame?"],
      [S,"はい 。 {右腕|みぎうで} で {受|うけ}/受 の {右腕|みぎうで} を {巻|ま}いて/巻く/te/te_seq 、 {奥襟|おくえり} を {持|も}ちます/持つ/pr 。 {受|うけ}/受 に {右腕|みぎうで} を {使|つか}わせません/使う/caus/causative 。","Yes. Your right arm wraps uke's right arm and holds the back of the collar. You don't let uke use their right arm."]]},
  {s:"{抑|おさ}え{方|かた}", en:"Holding", p:[
   ["{受|うけ}/受 の {頭|あたま} の {右|みぎ} {斜|なな}め から {入|はい}ります/入る/pr 。","Come in diagonally from the right of uke's head."],
   ["{右腕|みぎうで} を {受|うけ}/受 の {右腕|みぎうで} の {下|した} に {入|い}れて/入れる/te/te_seq 、 {奥襟|おくえり} を {握|にぎ}ります/握る/pr 。","Put your right arm under uke's right arm and grip the back of the collar."],
   ["{左腕|ひだりうで} を {受|うけ}/受 の {左|ひだり} の {肩|かた} の {下|した} に {入|い}れて/入れる/te/te_seq 、 {横帯|よこおび} を {持|も}ちます/持つ/pr 。","Put your left arm under uke's left shoulder and hold the side of the belt."]]}
 ]},

 {tech:"{横四方固|よこしほうがため}", n:75, ro:"Yoko-shihō-gatame", cat:"{抑込技|おさえこみわざ} · pin",
  how:"From uke's right side, lie across uke's body at a right angle, your chest on uke's chest. Your right arm goes between uke's legs, under uke's left thigh, and your right hand holds uke's belt or trousers. Your left arm goes under uke's neck and your left hand grips uke's left collar or shoulder. Keep your knees close to uke's side — right knee by uke's hip, left knee by uke's shoulder — or stretch your legs out and drop your hips.",
  body:[
  {d:[[K,"{受|うけ}/受 が {横|よこ} に {回|まわ}ったら/回る/tara/tara 、 どう します/する/pr か 。","What if uke turns onto their side?"],
      [S,"{膝|ひざ} を {受|うけ}/受 の {腰|こし} と {肩|かた} に {付|つ}けて/付ける/te/te_seq 、 {受|うけ}/受 を {横|よこ} に {向|む}かせません/向く/caus/causative 。","Keep your knees against uke's hip and shoulder, and don't let uke turn to the side."]]},
  {s:"{抑|おさ}え{方|かた}", en:"Holding", p:[
   ["{受|うけ}/受 の {右|みぎ} の {横|よこ} から 、 {胸|むね} を {受|うけ}/受 の {胸|むね} に {乗|の}せます/乗せる/pr 。","From uke's right side, put your chest on uke's chest."],
   ["{右腕|みぎうで} を {受|うけ}/受 の {股|また} の {間|あいだ} に {入|い}れて/入れる/te/te_seq 、 {帯|おび} を {握|にぎ}ります/握る/pr 。","Put your right arm between uke's legs and grip the belt."],
   ["{左腕|ひだりうで} を {受|うけ}/受 の {首|くび} の {下|した} に {入|い}れて/入れる/te/te_seq 、 {左|ひだり} の {襟|えり} を {持|も}ちます/持つ/pr 。","Put your left arm under uke's neck and hold the left collar."]]}
 ]},

 {tech:"{縦四方固|たてしほうがため}", n:76, ro:"Tate-shihō-gatame", cat:"{抑込技|おさえこみわざ} · pin",
  how:"Sit astride uke, on top of uke's body, facing uke's head. Hook your legs and feet round and under uke's legs or thighs so uke cannot bridge you off. Wrap your right arm round uke's neck, trapping uke's right arm against their head, as in kata-gatame, and hold with your left hand. Lie your chest flat on uke's chest and keep your weight low.",
  body:[
  {d:[[K,"{受|うけ}/受 の {上|うえ} に {跨|また}がります/跨がる/pr か 。","Do I sit astride uke?"],
      [S,"はい 。 そして 、 {両脚|りょうあし} を {受|うけ}/受 の {脚|あし} に {絡|から}めます/絡める/pr 。 {受|うけ}/受 に {腰|こし} を {上|あ}げさせない/上げる/caus/causative ために 、 {絡|から}めます/絡める/pr 。","Yes. And wrap both your legs round uke's legs. You wrap them in order not to let uke lift their hips."]]},
  {s:"{抑|おさ}え{方|かた}", en:"Holding", p:[
   ["{受|うけ}/受 の {体|からだ} の {上|うえ} に {跨|また}がって/跨がる/te/te_seq 、 {胸|むね} を {受|うけ}/受 の {胸|むね} に {付|つ}けます/付ける/pr 。","Sit astride uke's body and put your chest on uke's chest."],
   ["{両足|りょうあし} を {受|うけ}/受 の {脚|あし} の {下|した} に {入|い}れて/入れる/te/te_seq {絡|から}めます/絡める/pr 。","Put both feet under uke's legs and wrap them round."],
   ["{右腕|みぎうで} で {受|うけ}/受 の {首|くび} と {右腕|みぎうで} を {一緒|いっしょ}に/一緒に {抱|かか}えます/抱える/pr 。","With your right arm, hold uke's neck and right arm together."]]}
 ]},

 {tech:"{浮固|うきがため}", n:77, ro:"Uki-gatame", cat:"{抑込技|おさえこみわざ} · pin",
  how:"Added to the Kodokan list in 2017. From uke's right side, trap uke's right arm against your chest with both arms, wrapping it from above. Put your right knee on uke's belly and stretch your left leg out wide to the side for balance. You do not sit down: you 'float' on top of uke, your weight pressing through the knee and chest. Often reached in a match when uke turns out of another hold.",
  body:[
  {d:[[K,"{新|あたら}しい {技|わざ} も ある/ある/dict の です か 。","Are there new techniques too?"],
      [S,"はい 。 {浮固|うきがため} と {裏固|うらがため} は {二千十七|にせんじゅうなな} {年|ねん} に {加|くわ}わりました/加わる/pp 。 {試合|しあい} で よく {見|み}られた/見る/passdict から/から:because です 。","Yes. Uki-gatame and ura-gatame were added in 2017, because they were often seen in matches."]]},
  {s:"{抑|おさ}え{方|かた}", en:"Holding", p:[
   ["{受|うけ}/受 の {右|みぎ} の {横|よこ} で 、 {両腕|りょううで} で {受|うけ}/受 の {右腕|みぎうで} を {胸|むね} に {抱|かか}えます/抱える/pr 。","At uke's right side, hold uke's right arm against your chest with both arms."],
   ["{右|みぎ} の {膝|ひざ} を {受|うけ}/受 の お{腹|なか}/お腹 に {乗|の}せて/乗せる/te/te_seq 、 {左脚|ひだりあし} を {横|よこ} に {広|ひろ}く/広い/ku/adverb {伸|の}ばします/伸ばす/pr 。","Put your right knee on uke's belly and stretch your left leg out wide to the side."],
   ["{座|すわ}らないで/座る/naidew 、 {受|うけ}/受 の {上|うえ} に {浮|う}いて/浮く/te/te_seq {抑|おさ}えます/抑える/pr 。","Without sitting down, hold uke while floating on top."]]}
 ]},

 {tech:"{裏固|うらがため}", n:78, ro:"Ura-gatame", cat:"{抑込技|おさえこみわざ} · pin",
  how:"Added to the Kodokan list in 2017. Tori lies with their back across uke's chest, facing away from uke, so that tori's back pins uke down. Tori controls uke's arm against their own body and spreads their legs wide on the mat for balance. It often appears when tori is turned over during groundwork but stays on top of uke's chest.",
  body:[
  {d:[[K,"{背中|せなか} で {抑|おさ}える/抑える/dict の です か 。","You hold them down with your back?"],
      [S,"はい 。 {裏|うら} は {後|うし}ろ の {意味|いみ} です 。 {取|とり}/取 の {背中|せなか} が {受|うけ}/受 の {胸|むね} の {上|うえ} に あります/ある/pr 。","Yes. Ura means back. Tori's back is on top of uke's chest."]]},
  {s:"{抑|おさ}え{方|かた}", en:"Holding", p:[
   ["{受|うけ}/受 の {向|む}こう を {向|む}いて/向く/te/te_seq 、 {背中|せなか} を {受|うけ}/受 の {胸|むね} に {乗|の}せます/乗せる/pr 。","Face away from uke and lay your back on uke's chest."],
   ["{受|うけ}/受 の {腕|うで} を {自分|じぶん} の {体|からだ} に {付|つ}けて/付ける/te/te_seq 、 {動|うご}かせません/動く/caus/causative 。","Hold uke's arm against your body and don't let it move."],
   ["{両脚|りょうあし} を {畳|たたみ} に {広|ひろ}く/広い/ku/adverb {開|ひら}きます/開く/pr 。","Spread both legs wide on the mat."]]}
 ]},
 {dlg:[
  [K,"{先生|せんせい} 、 {抑込技|おさえこみわざ} が {全部|ぜんぶ} {終|お}わりました/終わる/pp 。 {次|つぎ} は {絞技|しめわざ} です ね 。","Sensei, that's all the pins. Next come strangles, right?"],
  [S,"はい 。 {絞技|しめわざ} は {危険|きけん} です 。 {先生|せんせい} が {見|み}ている/見る/teiru_pl とき だけ 、 {練習|れんしゅう} させます/する/caus/causative 。","Yes. Strangles are dangerous. I'll only let you practise them while a teacher is watching."]
 ]}
);

// ---------- Chapter 29 · 絞技 79–84 · grammar: 〜のに ----------
Object.assign(LEXJ, {
 "のに":["","although, even though","particle","Plain form + のに (だ → な): 小さいのに強い = strong though small.",["noni"]],
 "絞技":["しめわざ","strangles and chokes (literally, squeezing techniques)","n","",[]],
 "並十字絞":["なみじゅうじじめ","normal cross strangle","technique","",[]],
 "逆十字絞":["ぎゃくじゅうじじめ","reverse cross strangle","technique","",[]],
 "片十字絞":["かたじゅうじじめ","half cross strangle","technique","",[]],
 "裸絞":["はだかじめ","naked strangle","technique","",[]],
 "送襟絞":["おくりえりじめ","sliding collar strangle","technique","",[]],
 "片羽絞":["かたはじめ","single-wing strangle","technique","",[]],
 "十字":["じゅうじ","cross (shape of 十)","n","",[]],
 "並":["なみ","ordinary, normal","n","",[]],
 "裸":["はだか","naked, bare","n","",[]],
 "羽":["はね","wing","n","",[]],
 "喉":["のど","throat","n","",[]],
 "頸動脈":["けいどうみゃく","carotid artery","n","The arteries at the sides of the neck.",[]],
 "手首":["てくび","wrist","n","",[]],
 "親指":["おやゆび","thumb","n","",[]],
 "指":["ゆび","finger","n","",[]],
 "手のひら":["てのひら","palm","n","",[]],
 "前腕":["ぜんわん","forearm","n","",[]],
 "交差":["こうさ","crossing","n","交差する = to cross.",[]],
 "叩く":["たたく","to tap, hit","v5","",[]],
 "すぐ":["","at once","adv","",[]],
 "緩める":["ゆるめる","to loosen, ease off","v1","",[]],
 "気絶":["きぜつ","fainting, losing consciousness","n","",[]],
 "落ちる":["おちる","to fall; (in judo) to pass out from a strangle","v1","",[]],
 "大人":["おとな","adult","n","",[]],
 "子ども":["こども","child","n","",[]],
 "決して":["けっして","never (with a negative)","adv","",[]],
 "外側":["そとがわ","outside","n","",[]],
 "片":["かた","one (of a pair)","prefix","片手 = one hand; 片足 = one leg.",[]],
 "二回":["にかい","twice","n","",[]],
 "並十字":["なみじゅうじ","normal cross (grip)","n","",[]],
 "逆十字":["ぎゃくじゅうじ","reverse cross (grip)","n","",[]],
 "続ける":["つづける","to continue","v1","",[]],
 "全然":["ぜんぜん","(not) at all","adv","With a negative: 全然疲れません = not tired at all.",[]],
 "力":["ちから","strength, force","n","",[]]
});
addKanji(`
並|ヘイ|なみ|row; ordinary|N3
裸|ラ|はだか|naked|N1
羽|ウ|はね|wing, feather|N3
喉|コウ|のど|throat|N1
頸|ケイ|くび|neck|N1
脈|ミャク|—|vein, pulse|N2
首|シュ|くび|neck|N3
指|シ|ゆび|finger|N3
差|サ|さ.す|difference|N3
叩|コウ|たた.く|hit, tap|N1
緩|カン|ゆる.める|loosen|N1
絶|ゼツ|た.える|cease|N3
決|ケツ|き.める|decide|N3
続|ゾク|つづ.ける|continue|N4
`);

JUDO_DOC.push(
 {h:"{第二十九章|だいにじゅうきゅうしょう}　{絞技|しめわざ}（{一|いち}）", en:"Chapter 29 · Strangles (1)", lv:"N4 · 〜のに"},
 {dlg:[
  [S,"{絞技|しめわざ} の {前|まえ} に 、 {規則|きそく} を {覚|おぼ}えて/覚える/te/tekudasai ください 。","Before strangles, learn the rules."],
  [S,"{一|ひと}つ/一つ 、 {苦|くる}しい とき は 、 {手|て} か {足|あし} で {二回|にかい} {叩|たた}きます/叩く/pr 。 これ が {参|まい}った です 。","One: when it's too much, tap twice with a hand or foot. That's the submission."],
  [S,"{二|ふた}つ/二つ 、 {参|まい}った を されたら/する/tara_/tara 、 {取|とり}/取 は すぐ {緩|ゆる}めます/緩める/pr 。","Two: when uke taps, tori lets go at once."],
  [S,"{三|みっ}つ/三つ 、 {先生|せんせい} が いない/いる/nai とき は 、 {決|けっ}して/決して {練習|れんしゅう} しません/する/pn 。 {子|こ}ども/子ども も {練習|れんしゅう} しません/する/pn 。","Three: never practise when there's no teacher. Children don't practise them either."],
  [K,"{首|くび} の どこ を {絞|し}めます/絞める/pr か 。 {喉|のど} です か 。","Which part of the neck do you squeeze? The throat?"],
  [S,"{喉|のど} で は ありません/ある/pn 。 {首|くび} の {両方|りょうほう} の {横|よこ} 、 {頸動脈|けいどうみゃく} を {絞|し}めます/絞める/pr 。 {正|ただ}しく/正しい/ku/adverb {絞|し}める/絞める/dict と 、 {力|ちから} は {少|すこ}し で いい です 。","Not the throat. You squeeze both sides of the neck, the carotid arteries. If you do it correctly, you need only a little strength."]
 ]},

 {tech:"{並十字絞|なみじゅうじじめ}", n:79, ro:"Nami-jūji-jime", cat:"{絞技|しめわざ} · squeezing technique (strangle or choke)",
  how:"Facing uke, for example kneeling over uke on the ground. Cross your hands: put your right hand deep into uke's left collar, as close to the back of the neck as you can, thumb inside the collar and fingers outside. Then put your left hand, crossing over your right arm, deep into uke's right collar in the same way, thumb inside. Your wrists now form an X in front of uke's throat. Pull your elbows out to the sides and down towards you, so that the edges of your wrists and forearms press into both sides of uke's neck.",
  body:[
  {d:[[K,"「 {並|なみ} 」 と 「 {逆|ぎゃく} 」 は {何|なに}/何 が {違|ちが}います/違う/pr か 。","What's the difference between nami and gyaku?"],
      [S,"{手|て} の {向|む}き です 。 {並十字|なみじゅうじ} で は {両手|りょうて} の {親指|おやゆび} を {襟|えり} の {中|なか} に {入|い}れます/入れる/pr 。 {逆十字|ぎゃくじゅうじ} で は {両手|りょうて} の {指|ゆび} を {中|なか} に {入|い}れます/入れる/pr 。","The way the hands face. In nami-jūji, both thumbs go inside the collar. In gyaku-jūji, the fingers of both hands go inside."]]},
  {s:"{作|つく}り", en:"Grip", p:[
   ["{右手|みぎて} の {親指|おやゆび} を {受|うけ}/受 の {左|ひだり} の {襟|えり} の {中|なか} に {深|ふか}く/深い/ku/adverb {入|い}れます/入れる/pr 。","Put your right thumb deep inside uke's left collar."],
   ["{左手|ひだりて} を {右腕|みぎうで} の {上|うえ} で {交差|こうさ} させて/する/causte/causative 、 {受|うけ}/受 の {右|みぎ} の {襟|えり} に {入|い}れます/入れる/pr 。","Cross your left hand over your right arm and put it into uke's right collar."]]},
  {s:"{絞|し}め{方|かた}", en:"Strangling", p:[
   ["{両方|りょうほう} の {手首|てくび} で 、 {受|うけ}/受 の {首|くび} の {横|よこ} を {押|お}します/押す/pr 。","Press the sides of uke's neck with both wrists."],
   ["{肘|ひじ} を {外側|そとがわ} と {下|した} に {引|ひ}きます/引く/pr 。","Pull your elbows outwards and down."]]},
  {d:[[K,"{強|つよ}く/強い/ku/adverb {引|ひ}いた/引く/past のに 、 {絞|し}まりません/絞まる/pn 。","Even though I pulled hard, the strangle doesn't tighten."],
      [S,"{手|て} が {浅|あさ}い から/から:because です 。 {首|くび} の {後|うし}ろ に {近|ちか}い {所|ところ} を {握|にぎ}って/握る/te/tekudasai ください 。","Because your hands aren't deep enough. Grip near the back of the neck."]]}
 ]},

 {tech:"{逆十字絞|ぎゃくじゅうじじめ}", n:80, ro:"Gyaku-jūji-jime", cat:"{絞技|しめわざ} · squeezing technique (strangle or choke)",
  how:"The same crossed-hands strangle, but with both palms facing up: put the four fingers of your right hand deep inside uke's left collar, thumb outside, then cross your left hand over and put its fingers inside uke's right collar. Pull your elbows in and down, bringing uke's head towards your chest, so that the bony thumb-side edges of your wrists press into both sides of uke's neck. Often done from underneath, with uke between your legs.",
  body:[
  {d:[[K,"{下|した} から でも {絞|し}められます/絞める/potpr か 。","Can you strangle from underneath too?"],
      [S,"はい 。 {受|うけ}/受 が {上|うえ} に いる/いる/dict のに 、 {下|した} から {絞|し}める/絞める/dict こと が できます/できる/pr 。 {両脚|りょうあし} で {受|うけ}/受 の {胴|どう} を {挟|はさ}んで/挟む/te/teoku おきます/おく/pr 。","Yes. Even though uke is on top, you can strangle from below. Keep uke's trunk trapped between your legs."]]},
  {s:"{絞|し}め{方|かた}", en:"Strangling", p:[
   ["{右手|みぎて} の {指|ゆび} を {受|うけ}/受 の {左|ひだり} の {襟|えり} の {中|なか} に {深|ふか}く/深い/ku/adverb {入|い}れます/入れる/pr 。 {親指|おやゆび} は {外|そと} です 。","Put the fingers of your right hand deep inside uke's left collar. The thumb is outside."],
   ["{左手|ひだりて} の {指|ゆび} を 、 {右腕|みぎうで} の {上|うえ} から {受|うけ}/受 の {右|みぎ} の {襟|えり} に {入|い}れます/入れる/pr 。","Put the fingers of your left hand, over your right arm, into uke's right collar."],
   ["{肘|ひじ} を {下|した} に {引|ひ}いて/引く/te/te_seq 、 {受|うけ}/受 の {頭|あたま} を {自分|じぶん} の {胸|むね} に {引|ひ}き{寄|よ}せます/引き寄せる/pr 。","Pull your elbows down and draw uke's head towards your chest."]]}
 ]},

 {tech:"{片十字絞|かたじゅうじじめ}", n:81, ro:"Kata-jūji-jime", cat:"{絞技|しめわざ} · squeezing technique (strangle or choke)",
  how:"A mix of the two: one hand thumb-in, the other fingers-in. Put your right hand deep into uke's left collar, thumb inside. Cross your left hand over and grip uke's right collar with the fingers inside, palm up. Turn your wrists so the edges of both wrists press into the sides of uke's neck, pulling your elbows down and apart.",
  body:[
  {d:[[K,"「 {片|かた} 」 は {片方|かたほう} の {意味|いみ} です ね 。","Kata means one of the two, right?"],
      [S,"はい 。 {片方|かたほう} の {手|て} は {並|なみ} 、 もう {片方|かたほう} は {逆|ぎゃく} です 。","Yes. One hand is nami, the other gyaku."]]},
  {s:"{絞|し}め{方|かた}", en:"Strangling", p:[
   ["{右手|みぎて} は {親指|おやゆび} を {中|なか} に 、 {左手|ひだりて} は {指|ゆび} を {中|なか} に {入|い}れます/入れる/pr 。","Right hand: thumb inside. Left hand: fingers inside."],
   ["{両方|りょうほう} の {手首|てくび} で {首|くび} の {横|よこ} を {絞|し}めます/絞める/pr 。","Strangle the sides of the neck with both wrists."]]}
 ]},

 {tech:"{裸絞|はだかじめ}", n:82, ro:"Hadaka-jime", cat:"{絞技|しめわざ} · squeezing technique (strangle or choke)",
  how:"The only shime-waza that uses no jacket — hence 'naked'. The forearm presses on the front of the neck, the windpipe, so strictly it is a choke (stopping the breath), not a strangle (stopping the blood to the brain). From behind uke, usually with uke sitting, wrap your right arm round the front of uke's neck so that the thumb-side bone of your right forearm lies across the front of the neck. Clasp your hands together over uke's left shoulder, palm to palm. Press the right side of your head against the left side of uke's head, and pull your right forearm back towards you while leaning uke back, tightening the arm round the neck.",
  body:[
  {d:[[K,"「 {裸|はだか} 」 は {服|ふく} が ない と いう/言う/dict {意味|いみ} です か 。","Does hadaka mean no clothes?"],
      [S,"はい 。 {襟|えり} を {使|つか}わない/使う/nai から/から:because です 。 {腕|うで} だけ で {絞|し}めます/絞める/pr 。","Yes. It's because you don't use the collar. You choke with the arm alone."]]},
  {s:"{絞|し}め{方|かた}", en:"Strangling", p:[
   ["{受|うけ}/受 の {後|うし}ろ から 、 {右|みぎ} の {前腕|ぜんわん} を {受|うけ}/受 の {首|くび} の {前|まえ} に {回|まわ}します/回す/pr 。","From behind uke, wrap your right forearm round the front of uke's neck."],
   ["{両手|りょうて} を {受|うけ}/受 の {左|ひだり} の {肩|かた} の {上|うえ} で {組|く}みます/組む/pr 。","Clasp your hands over uke's left shoulder."],
   ["{自分|じぶん} の {頭|あたま} を {受|うけ}/受 の {頭|あたま} に {付|つ}けて/付ける/te/te_seq 、 {前腕|ぜんわん} を {後|うし}ろ に {引|ひ}きます/引く/pr 。","Put your head against uke's head and pull your forearm back."]]},
  {d:[[K,"{喉|のど} に {当|あ}たる/当たる/dict と 、 {痛|いた}い です ね 。","It hurts when it hits the throat."],
      [S,"はい 。 {喉|のど} は {弱|よわ}い {所|ところ} です 。 {練習|れんしゅう} で は 、 {相手|あいて} が {参|まい}った を した/する/past のに 、 {続|つづ}けて/続ける/te/tewaikenai は いけません 。","Yes. The throat is a weak spot. In practice, never carry on after your partner has tapped."]]}
 ]},

 {tech:"{送襟絞|おくりえりじめ}", n:83, ro:"Okuri-eri-jime", cat:"{絞技|しめわざ} · squeezing technique (strangle or choke)",
  how:"From behind uke. Slide your left hand under uke's left armpit and take hold of uke's right lapel, pulling it down. Reach round the front of uke's neck with your right hand and grip uke's left collar deep, thumb inside, high up near the ear. Then pull your right hand back and to the right while your left hand pulls the lapel down, so the collar slides tight across the side of the neck.",
  body:[
  {d:[[K,"「 {送|おく}る/送る 」 は {何|なに}/何 を {送|おく}ります/送る/pr か 。","Okuru, “send” — what gets sent?"],
      [S,"{襟|えり} です 。 {左手|ひだりて} で {襟|えり} を {下|した} に {送|おく}って/送る/te/te_seq 、 {右手|みぎて} で {絞|し}めます/絞める/pr 。","The collar. With your left hand you send the lapel down, and with your right hand you strangle."]]},
  {s:"{絞|し}め{方|かた}", en:"Strangling", p:[
   ["{左手|ひだりて} を {受|うけ}/受 の {左|ひだり} の {脇|わき} の {下|した} から {入|い}れて/入れる/te/te_seq 、 {右|みぎ} の {襟|えり} を {持|も}ちます/持つ/pr 。","Put your left hand in under uke's left armpit and hold the right lapel."],
   ["{右手|みぎて} を {首|くび} の {前|まえ} から {回|まわ}して/回す/te/te_seq 、 {左|ひだり} の {襟|えり} を {耳|みみ} の {近|ちか}く で {深|ふか}く/深い/ku/adverb {握|にぎ}ります/握る/pr 。","Bring your right hand round the front of the neck and grip the left collar deep, near the ear."],
   ["{右手|みぎて} を {後|うし}ろ に 、 {左手|ひだりて} を {下|した} に {引|ひ}きます/引く/pr 。","Pull your right hand back and your left hand down."]]}
 ]},

 {tech:"{片羽絞|かたはじめ}", n:84, ro:"Kata-ha-jime", cat:"{絞技|しめわざ} · squeezing technique (strangle or choke)",
  how:"From behind uke. Grip uke's left collar deep with your right hand, round the front of the neck, as in okuri-eri-jime. Slide your left arm under uke's left armpit and lift uke's left arm up, like a wing. Then bring your left hand round behind uke's neck, palm against the back of the head or neck. Push uke's head forward with the left hand while pulling the collar with the right.",
  body:[
  {d:[[K,"どこ が {羽|はね} です か 。","Where's the wing?"],
      [S,"{受|うけ}/受 の {左腕|ひだりうで} です 。 {腕|うで} を {上|うえ} に {上|あ}げさせる/上げる/caus/causative と 、 {鳥|とり} の {羽|はね} の ように {見|み}えます/見える/pr 。","Uke's left arm. When you make them raise it, it looks like a bird's wing."]]},
  {s:"{絞|し}め{方|かた}", en:"Strangling", p:[
   ["{右手|みぎて} で {受|うけ}/受 の {左|ひだり} の {襟|えり} を {深|ふか}く/深い/ku/adverb {握|にぎ}ります/握る/pr 。","Grip uke's left collar deep with your right hand."],
   ["{左腕|ひだりうで} を {受|うけ}/受 の {左|ひだり} の {脇|わき} の {下|した} に {入|い}れて/入れる/te/te_seq 、 {受|うけ}/受 の {腕|うで} を {上|うえ} に {上|あ}げます/上げる/pr 。","Put your left arm under uke's left armpit and lift uke's arm up."],
   ["{左手|ひだりて} を {受|うけ}/受 の {首|くび} の {後|うし}ろ に {当|あ}てて/当てる/te/te_seq 、 {前|まえ} に {押|お}します/押す/pr 。","Put your left hand on the back of uke's neck and push forward."]]},
  {d:[[K,"{今日|きょう} は {六|むっ}つ/六つ {習|なら}った/習う/past のに 、 {全然|ぜんぜん} {疲|つか}れません/疲れる/pn 。","I learned six today, and yet I'm not tired at all."],
      [S,"{絞|し}められる/絞める/passdict {方|ほう} は {疲|つか}れました/疲れる/pp よ 。","The one being strangled is tired."]]}
 ]}
);

// ---------- Chapter 30 · 絞技 85–90 · grammar: 〜ずに ----------
Object.assign(LEXJ, {
 "片手絞":["かたてじめ","one-hand strangle","technique","",[]],
 "両手絞":["りょうてじめ","two-hand strangle","technique","",[]],
 "袖車絞":["そでぐるまじめ","sleeve-wheel strangle","technique","",[]],
 "突込絞":["つっこみじめ","thrusting strangle","technique","",[]],
 "三角絞":["さんかくじめ","triangle strangle","technique","",[]],
 "胴絞":["どうじめ","trunk strangle","technique","Prohibited (禁止技).",[]],
 "片手":["かたて","one hand","n","",[]],
 "三角":["さんかく","triangle","n","",[]],
 "突く":["つく","to thrust, poke","v5","",[]],
 "拳":["こぶし","fist","n","",[]],
 "太腿":["ふともも","thigh","n","",[]],
 "内臓":["ないぞう","internal organs","n","",[]],
 "肋骨":["ろっこつ","ribs","n","",[]],
 "膝の裏":["ひざのうら","back of the knee","n","",[]],
 "足首":["あしくび","ankle","n","",[]],
 "残り":["のこり","the rest, remainder","n","",[]],
 "十字絞":["じゅうじじめ","cross strangles","n","",[]],
 "駄目":["だめ","no good, not allowed","na-adj","",[]],
 "頑張る":["がんばる","to try hard","v5","",[]],
 "最後":["さいご","last","n","",[]],
 "組み合わせる":["くみあわせる","to combine","v1","",[]]
});
addKanji(`
拳|ケン|こぶし|fist|N1
臓|ゾウ|—|internal organ|N2
肋|ロク|あばら|rib|N1
骨|コツ|ほね|bone|N3
残|ザン|のこ.る|remain|N3
駄|ダ|—|no good|N2
頑|ガン|—|stubborn|N2
張|チョウ|は.る|stretch|N3
`);

JUDO_DOC.push(
 {h:"{第三十章|だいさんじっしょう}　{絞技|しめわざ}（{二|に}）", en:"Chapter 30 · Strangles (2)", lv:"N3 · 〜ずに"},
 {dlg:[
  [K,"{先生|せんせい} 、 {昨日|きのう} {寝|ね}ずに/寝る/zuni/zuni {絞技|しめわざ} の {本|ほん} を {読|よ}みました/読む/pp 。","Sensei, last night I read a book on strangles without sleeping."],
  [S,"{寝|ね}ないと/寝る/naito/naito 、 {覚|おぼ}えられません/覚える/potprn よ 。 {今日|きょう} は {残|のこ}り の {六|むっ}つ/六つ です 。","If you don't sleep, you can't remember. Today, the remaining six."]
 ]},

 {tech:"{片手絞|かたてじめ}", n:85, ro:"Kata-te-jime", cat:"{絞技|しめわざ} · squeezing technique (strangle or choke)",
  how:"Only one hand strangles. Put your right hand deep into uke's left collar, thumb inside, near the back of the neck. Then turn your right wrist and drive the thumb-side edge of the wrist and forearm across into the side of uke's neck, pulling the collar tight. Your left hand, chest or knee controls uke's body so they cannot turn away.",
  body:[
  {d:[[K,"{片手|かたて} だけ で {絞|し}められます/絞める/potpr か 。","Can you strangle with just one hand?"],
      [S,"はい 。 もう {片方|かたほう} の {手|て} を {使|つか}わずに/使う/zuni/zuni {絞|し}めます/絞める/pr 。 でも 、 {体|からだ} で {受|うけ}/受 を {押|お}さえて/押さえる/te/teoku おきます/おく/pr 。","Yes. You strangle without using the other hand. But you keep uke held down with your body."]]},
  {s:"{絞|し}め{方|かた}", en:"Strangling", p:[
   ["{右手|みぎて} の {親指|おやゆび} を {受|うけ}/受 の {左|ひだり} の {襟|えり} に {深|ふか}く/深い/ku/adverb {入|い}れます/入れる/pr 。","Put your right thumb deep into uke's left collar."],
   ["{手首|てくび} を {回|まわ}して/回す/te/te_seq 、 {前腕|ぜんわん} で {首|くび} の {横|よこ} を {押|お}します/押す/pr 。","Turn your wrist and press the side of the neck with your forearm."]]}
 ]},

 {tech:"{両手絞|りょうてじめ}", n:86, ro:"Ryō-te-jime", cat:"{絞技|しめわざ} · squeezing technique (strangle or choke)",
  how:"Facing uke. Without crossing your hands, put your right hand into uke's left collar and your left hand into uke's right collar, both thumbs inside, deep near the back of the neck. Turn both wrists inwards and pull, so that the edges of your wrists press into both sides of uke's neck at the same time.",
  body:[
  {d:[[K,"{十字絞|じゅうじじめ} と {何|なに}/何 が {違|ちが}います/違う/pr か 。","How is it different from the cross strangles?"],
      [S,"{手|て} を {交差|こうさ} させずに/する/zuni/zuni 、 {右|みぎ} は {左|ひだり} 、 {左|ひだり} は {右|みぎ} の {襟|えり} を {持|も}ちます/持つ/pr 。","Without crossing the hands: the right hand holds the left collar and the left hand holds the right."]]},
  {s:"{絞|し}め{方|かた}", en:"Strangling", p:[
   ["{両手|りょうて} の {親指|おやゆび} を {受|うけ}/受 の {両方|りょうほう} の {襟|えり} に {深|ふか}く/深い/ku/adverb {入|い}れます/入れる/pr 。","Put both thumbs deep into both of uke's collars."],
   ["{両方|りょうほう} の {手首|てくび} を {内側|うちがわ} に {回|まわ}して/回す/te/te_seq 、 {首|くび} の {横|よこ} を {絞|し}めます/絞める/pr 。","Turn both wrists inwards and strangle the sides of the neck."]]}
 ]},

 {tech:"{袖車絞|そでぐるまじめ}", n:87, ro:"Sode-guruma-jime", cat:"{絞技|しめわざ} · squeezing technique (strangle or choke)",
  how:"Wrap your right arm round behind uke's neck and take hold of your own left sleeve near the wrist. Bring your left forearm across the front of uke's neck and put your left hand on the far side of uke's neck or grip your right sleeve. Close your arms together like a turning wheel, so that both forearms press the sides of uke's neck.",
  body:[
  {d:[[K,"{自分|じぶん} の {袖|そで} を {持|も}ちます/持つ/pr か 。","I hold my own sleeve?"],
      [S,"はい 。 {受|うけ}/受 の {襟|えり} を {持|も}たずに/持つ/zuni/zuni 、 {自分|じぶん} の {袖|そで} を {使|つか}います/使う/pr 。 {両腕|りょううで} が {車|くるま} の ように {回|まわ}ります/回る/pr 。","Yes. Without holding uke's collar, you use your own sleeve. Your arms turn like a wheel."]]},
  {s:"{絞|し}め{方|かた}", en:"Strangling", p:[
   ["{右腕|みぎうで} を {受|うけ}/受 の {首|くび} の {後|うし}ろ に {回|まわ}して/回す/te/te_seq 、 {自分|じぶん} の {左|ひだり} の {袖|そで} を {持|も}ちます/持つ/pr 。","Wrap your right arm behind uke's neck and hold your own left sleeve."],
   ["{左|ひだり} の {前腕|ぜんわん} を {受|うけ}/受 の {首|くび} の {前|まえ} に {当|あ}てます/当てる/pr 。","Put your left forearm across the front of uke's neck."],
   ["{両腕|りょううで} を {閉|し}めて/閉める/te/te_seq 、 {首|くび} の {両方|りょうほう} の {横|よこ} を {絞|し}めます/絞める/pr 。","Close both arms and strangle both sides of the neck."]]}
 ]},

 {tech:"{突込絞|つっこみじめ}", n:88, ro:"Tsukkomi-jime", cat:"{絞技|しめわざ} · squeezing technique (strangle or choke)",
  how:"Facing uke, often from on top. Take hold of uke's lapels and cross them over in front of uke's neck: for example, pull uke's left lapel across with your left hand, and grip uke's right lapel with your right hand. Then thrust your right fist, with the lapel in it, forward into the side of uke's neck, as if pushing it in, while the other hand pulls the opposite lapel tight.",
  body:[
  {d:[[K,"「 {突|つ}っ{込|こ}む/突っ込む 」 は {押|お}す/押す/dict こと です か 。","Is tsukkomu “pushing”?"],
      [S,"はい 。 {拳|こぶし} を {首|くび} の {横|よこ} に {突|つ}っ{込|こ}みます/突っ込む/pr 。 {強|つよ}く/強い/ku/adverb {突|つ}きすぎない/突く/sugiru/sugiru ように {気|き} を つけて/つける/te/tekudasai ください 。","Yes. You thrust your fist into the side of the neck. Be careful not to thrust too hard."]]},
  {s:"{絞|し}め{方|かた}", en:"Strangling", p:[
   ["{両手|りょうて} で {受|うけ}/受 の {襟|えり} を {持|も}って/持つ/te/te_seq 、 {首|くび} の {前|まえ} で {交差|こうさ} させます/する/caus/causative 。","Hold uke's lapels with both hands and cross them in front of the neck."],
   ["{右|みぎ} の {拳|こぶし} で {襟|えり} を {首|くび} の {横|よこ} に {突|つ}っ{込|こ}みます/突っ込む/pr 。","With your right fist, thrust the lapel into the side of the neck."],
   ["{左手|ひだりて} は {反対|はんたい} の {襟|えり} を {引|ひ}きます/引く/pr 。","Your left hand pulls the other lapel."]]}
 ]},

 {tech:"{三角絞|さんかくじめ}", n:89, ro:"Sankaku-jime", cat:"{絞技|しめわざ} · squeezing technique (strangle or choke)",
  how:"Made with the legs. Trap uke's head and one arm (say the right arm) between your legs, for example from underneath. Put your left leg over the back of uke's neck, then hook the back of your left knee with the instep of your right foot, so your legs form a triangle. Squeeze your knees together and pull uke's head down with your hands: your left thigh presses one side of uke's neck, and uke's own trapped right arm and shoulder press the other.",
  body:[
  {d:[[K,"{脚|あし} で {絞|し}める/絞める/dict の です か 。","You strangle with your legs?"],
      [S,"はい 。 {脚|あし} で {三角|さんかく} を {作|つく}ります/作る/pr 。 {受|うけ}/受 の {首|くび} と {片方|かたほう} の {腕|うで} が その {中|なか} に {入|はい}ります/入る/pr 。","Yes. You make a triangle with your legs. Uke's neck and one arm go inside it."]]},
  {s:"{絞|し}め{方|かた}", en:"Strangling", p:[
   ["{受|うけ}/受 の {頭|あたま} と {右腕|みぎうで} を {両脚|りょうあし} の {間|あいだ} に {入|い}れます/入れる/pr 。","Put uke's head and right arm between your legs."],
   ["{左脚|ひだりあし} を {受|うけ}/受 の {首|くび} の {後|うし}ろ に {掛|か}けます/掛ける/pr 。","Put your left leg over the back of uke's neck."],
   ["{右足|みぎあし} の {甲|こう} を {左|ひだり} の {膝|ひざ} の {裏|うら} に {掛|か}けて/掛ける/te/te_seq 、 {三角|さんかく} を {作|つく}ります/作る/pr 。","Hook the instep of your right foot behind your left knee to make the triangle."],
   ["{両膝|りょうひざ} を {閉|し}めて/閉める/te/te_seq 、 {手|て} で {受|うけ}/受 の {頭|あたま} を {引|ひ}きます/引く/pr 。","Squeeze your knees together and pull uke's head with your hands."]]}
 ]},

 {tech:"{胴絞|どうじめ}", n:90, ro:"Dō-jime · prohibited", cat:"{絞技|しめわざ} · squeezing technique (strangle or choke) — {禁止技|きんしわざ}",
  how:"PROHIBITED. Squeezing uke's trunk (dō) with your legs, crossing your feet round it. It is banned in Kodokan judo and in competition because the pressure on the trunk can injure the ribs and internal organs. It is listed so you know the name. Note: wrapping your legs round uke's trunk without crossing and squeezing — for example to control uke from underneath — is not dō-jime.",
  body:[
  {d:[[K,"{胴|どう} は {首|くび} で は ありません/ある/pn ね 。","The trunk isn't the neck, is it?"],
      [S,"そう です 。 {胴絞|どうじめ} は {両脚|りょうあし} で {受|うけ}/受 の {胴|どう} を {挟|はさ}んで/挟む/te/te_seq {締|し}めます/締める/pr 。 {肋骨|ろっこつ} や {内臓|ないぞう} が {危険|きけん} な ので 、 {禁止技|きんしわざ} です 。","That's right. In dō-jime you squeeze uke's trunk between your legs. It's dangerous for the ribs and internal organs, so it's prohibited."],
      [K,"{脚|あし} で {胴|どう} を {挟|はさ}む/挟む/dict だけ も {駄目|だめ} です か 。","Is just holding the trunk with my legs not allowed either?"],
      [S,"{挟|はさ}む/挟む/dict だけ なら {大丈夫|だいじょうぶ} です 。 {足|あし} を {組|く}んで/組む/te/te_seq {強|つよ}く/強い/ku/adverb {締|し}める/締める/dict と {反則|はんそく} です 。","Just holding is fine. Crossing your feet and squeezing hard is a foul."]]}
 ]},
 {dlg:[
  [K,"{十二|じゅうに} の {絞技|しめわざ} が {終|お}わりました/終わる/pp 。","That's the twelve strangles done."],
  [S,"よく {頑張|がんば}りました/頑張る/pp 。 {最後|さいご} は {関節技|かんせつわざ} です 。","Well done. The last group is the joint locks."]
 ]}
);

// ---------- Chapter 31 · 関節技 91–95 · grammar: 〜ば〜ほど ----------
Object.assign(LEXJ, {
 "ほど":["","the more … (in 〜ば〜ほど); about, to the extent","particle","ば form + dictionary form + ほど = the more …, the more ….",["ba_hodo"]],
 "関節技":["かんせつわざ","joint locks","n","In judo, only the elbow joint may be attacked.",[]],
 "関節":["かんせつ","joint","n","",[]],
 "腕緘":["うでがらみ","entangled armlock","technique","緘 (がらみ) = binding, entangling.",[]],
 "腕挫十字固":["うでひしぎじゅうじがため","cross armlock","technique","",[]],
 "腕挫腕固":["うでひしぎうでがため","arm armlock","technique","Usually just 腕固 (うでがため).",[]],
 "腕挫膝固":["うでひしぎひざがため","knee armlock","technique","",[]],
 "腕挫腋固":["うでひしぎわきがため","armpit armlock","technique","",[]],
 "挫く":["ひしぐ","to crush; (judo) to lock straight","v5","腕挫 = arm-lock with the arm straight.",[]],
 "腋":["わき","armpit","n","Same word as 脇.",[]],
 "肘関節":["ひじかんせつ","elbow joint","n","",[]],
 "伸びる":["のびる","to be straight, stretch","v1","",[]],
 "曲がる":["まがる","to bend","v5","",[]],
 "反らす":["そらす","to bend back, arch","v5","",[]],
 "小指":["こゆび","little finger","n","",[]],
 "上向き":["うわむき","facing up","n","",[]],
 "下向き":["したむき","facing down","n","",[]],
 "ゆっくり":["","slowly","adv","",[]],
 "掛け":["かけ","applying (a technique)","n","",[]],
 "股間":["こかん","groin","n","",[]],
 "ほか":["","other","n","",[]],
 "手首":["てくび","wrist","n","",[]],
 "極める":["きめる","to apply (a lock)","v1","関節技を極める = apply a joint lock.",[]],
 "極まる":["きまる","(a lock) to take effect","v5","",[]],
 "右脚":["みぎあし","right leg","n","",[]],
 "両膝":["りょうひざ","both knees","n","",[]],
 "腕挫":["うでひしぎ","straight-arm lock","n","",[]],
 "緘":["がらみ","entangling","n","",[]],
 "倒れ込む":["たおれこむ","to fall down (onto)","v5","",[]],
 "重ねる":["かさねる","to put one on another","v1","",[]],
 "挫":["ひしぎ","crushing, straight lock","n","",[]]
});
addKanji(`
緘|カン|—|bind, seal|N1
挫|ザ|くじ.く|crush, sprain|N1
腋|エキ|わき|armpit|N1
曲|キョク|ま.がる|bend|N3
極|キョク|きわ.める|extreme; apply (a lock)|N3
`);

JUDO_DOC.push(
 {h:"{第三十一章|だいさんじゅういっしょう}　{関節技|かんせつわざ}（{一|いち}）", en:"Chapter 31 · Joint locks (1)", lv:"N3 · 〜ば〜ほど"},
 {dlg:[
  [S,"{柔道|じゅうどう} の {関節技|かんせつわざ} は 、 {肘関節|ひじかんせつ} だけ です 。 {肩|かた} や {手首|てくび} や {膝|ひざ} は {攻|せ}めて/攻める/te/tewaikenai は いけません 。","Judo joint locks are on the elbow joint only. You must not attack the shoulder, wrist or knee."],
  [K,"{強|つよ}く/強い/ku/adverb {掛|か}ければ/掛ける/ba/ba_hodo {掛|か}ける/掛ける/dict ほど 、 いい です か 。","Is it better the harder you apply it?"],
  [S,"{違|ちが}います/違う/pr 。 {速|はや}く/速い/ku/adverb {掛|か}ければ/掛ける/ba/ba_hodo {掛|か}ける/掛ける/dict ほど 、 {危険|きけん} です 。 {練習|れんしゅう} で は ゆっくり {掛|か}けて/掛ける/te/te_seq 、 {受|うけ}/受 が {参|まい}った を したら/する/tara/tara すぐ {放|はな}します/放す/pr 。","No. The faster you apply it, the more dangerous it is. In practice, apply it slowly, and let go the moment uke taps."]
 ]},

 {tech:"{腕緘|うでがらみ}", n:91, ro:"Ude-garami", cat:"{関節技|かんせつわざ} · joint lock",
  how:"A bent-arm lock. Uke is on their back; you are at uke's right side, chest on chest, as in yoko-shihō-gatame. Take uke's left wrist with your left hand and press it to the mat beside uke's head, so uke's left arm is bent at a right angle, the forearm pointing up towards the head. Slide your right arm under uke's left upper arm and grip your own left wrist (a 'figure four'). Keeping uke's wrist pinned, lift uke's elbow with your right forearm, turning the arm like a key. The pressure goes into the elbow and shoulder.",
  body:[
  {d:[[K,"{腕|うで} が {曲|ま}がっています/曲がる/teiru ね 。 {腕挫|うでひしぎ} と {違|ちが}います/違う/pr か 。","The arm is bent. Is it different from the ude-hishigi locks?"],
      [S,"はい 。 「 {緘|がらみ} 」 は {腕|うで} を {曲|ま}げて/曲げる/te/te_seq {絡|から}める/絡める/dict {技|わざ} です 。 「 {挫|ひしぎ} 」 は {腕|うで} を まっすぐ {伸|の}ばして/伸ばす/te/te_seq {極|き}める/極める/dict {技|わざ} です 。","Yes. Garami techniques bend and entangle the arm. Hishigi techniques straighten the arm and lock it."]]},
  {s:"{作|つく}り", en:"Position", p:[
   ["{左手|ひだりて} で {受|うけ}/受 の {左|ひだり} の {手首|てくび} を {持|も}って/持つ/te/te_seq 、 {畳|たたみ} に {押|お}さえます/押さえる/pr 。","Hold uke's left wrist with your left hand and press it to the mat."],
   ["{右腕|みぎうで} を {受|うけ}/受 の {左|ひだり} の {上腕|じょうわん} の {下|した} に {入|い}れて/入れる/te/te_seq 、 {自分|じぶん} の {左|ひだり} の {手首|てくび} を {握|にぎ}ります/握る/pr 。","Slide your right arm under uke's left upper arm and grip your own left wrist."]]},
  {s:"{極|き}め{方|かた}", en:"Applying the lock", p:[
   ["{受|うけ}/受 の {手首|てくび} を {畳|たたみ} に {付|つ}けた/付ける/past まま 、 {肘|ひじ} を ゆっくり {上|あ}げます/上げる/pr 。","Keeping uke's wrist on the mat, lift the elbow slowly."]]}
 ]},

 {tech:"{腕挫十字固|うでひしぎじゅうじがため}", n:92, ro:"Ude-hishigi-jūji-gatame", cat:"{関節技|かんせつわざ} · joint lock",
  how:"Uke is on their back. Sit close to uke's right side, your hips tight against uke's right shoulder. Trap uke's right arm between your thighs, holding the wrist to your chest with both hands, thumb side of uke's hand up (little finger towards you). Put your left leg across uke's neck or face and your right leg across uke's chest, and squeeze your knees together. Lie back slowly, pulling the wrist to your chest and lifting your hips: uke's elbow, resting on your groin or thigh, is straightened past its limit. Your body and uke's form a cross — jūji.",
  body:[
  {d:[[K,"{試合|しあい} で {一番|いちばん} よく {見|み}る/見る/dict {関節技|かんせつわざ} です ね 。","It's the joint lock you see most in matches."],
      [S,"はい 。 {受|うけ}/受 の {小指|こゆび} を {自分|じぶん} の {方|ほう} に {向|む}けて/向ける/te/te_seq 、 {肘|ひじ} を {下|した} に {向|む}けます/向ける/pr 。 {向|む}き が {違|ちが}う/違う/dict と 、 {極|き}まりません/極まる/pn 。","Yes. Turn uke's little finger towards you, so the elbow points down. If the direction is wrong, it won't lock."]]},
  {s:"{作|つく}り", en:"Position", p:[
   ["{受|うけ}/受 の {右|みぎ} の {肩|かた} の {近|ちか}く に {腰|こし} を {付|つ}けて/付ける/te/te_seq {座|すわ}ります/座る/pr 。","Sit with your hips close against uke's right shoulder."],
   ["{受|うけ}/受 の {右腕|みぎうで} を {両方|りょうほう} の {太腿|ふともも} の {間|あいだ} に {挟|はさ}みます/挟む/pr 。","Trap uke's right arm between your thighs."],
   ["{左脚|ひだりあし} を {受|うけ}/受 の {首|くび} の {上|うえ} に 、 {右脚|みぎあし} を {胸|むね} の {上|うえ} に {乗|の}せます/乗せる/pr 。","Put your left leg over uke's neck and your right leg over the chest."]]},
  {s:"{極|き}め{方|かた}", en:"Applying the lock", p:[
   ["{両手|りょうて} で {受|うけ}/受 の {手首|てくび} を {胸|むね} に {付|つ}けて/付ける/te/te_seq 、 {両膝|りょうひざ} を {閉|し}めます/閉める/pr 。","Hold uke's wrist to your chest with both hands and squeeze your knees."],
   ["ゆっくり {後|うし}ろ に {倒|たお}れて/倒れる/te/te_seq 、 {腰|こし} を {少|すこ}し {上|あ}げます/上げる/pr 。","Lie back slowly and lift your hips a little."]]}
 ]},

 {tech:"{腕挫腕固|うでひしぎうでがため}", n:93, ro:"Ude-hishigi-ude-gatame", cat:"{関節技|かんせつわざ} · joint lock",
  how:"Usually called ude-gatame. Uke is on their back with you at their right side, or uke reaches up at you. Trap uke's straight right arm so that uke's right wrist is on your right shoulder, against your neck. Put both your hands together over uke's elbow, just above the joint, the right hand on top. Press uke's elbow in towards you with both hands while your shoulder holds the wrist, straightening the arm against the joint.",
  body:[
  {d:[[K,"{肩|かた} を {使|つか}います/使う/pr か 。","Do I use my shoulder?"],
      [S,"はい 。 {肩|かた} と {首|くび} で {受|うけ}/受 の {手首|てくび} を {挟|はさ}んで/挟む/te/te_seq 、 {両手|りょうて} で {肘|ひじ} を {押|お}します/押す/pr 。 {手|て} が {肘|ひじ} に {近|ちか}ければ/近い/ba/ba_hodo {近|ちか}い/近い/dict ほど 、 よく {極|き}まります/極まる/pr 。","Yes. Trap uke's wrist between your shoulder and neck, and press the elbow with both hands. The closer your hands are to the elbow, the better it locks."]]},
  {s:"{極|き}め{方|かた}", en:"Applying the lock", p:[
   ["{受|うけ}/受 の {右|みぎ} の {手首|てくび} を {自分|じぶん} の {右|みぎ} の {肩|かた} に {乗|の}せます/乗せる/pr 。","Put uke's right wrist on your right shoulder."],
   ["{両手|りょうて} を {受|うけ}/受 の {肘|ひじ} の すぐ {上|うえ} で {重|かさ}ねます/重ねる/pr 。","Put both hands one on the other, just above uke's elbow."],
   ["{両手|りょうて} で {肘|ひじ} を {自分|じぶん} の {方|ほう} に ゆっくり {押|お}します/押す/pr 。","Press the elbow slowly towards you with both hands."]]}
 ]},

 {tech:"{腕挫膝固|うでひしぎひざがため}", n:94, ro:"Ude-hishigi-hiza-gatame", cat:"{関節技|かんせつわざ} · joint lock",
  how:"Often from the ground, with uke in front of you. Trap uke's right wrist under your left armpit, holding it with your left arm, so that uke's right arm is straight. Fall back onto your left side, and put your left knee on the outside of uke's right elbow, just above the joint. Press down with the knee while the armpit holds the wrist up, straightening uke's arm against the joint. Your right foot can push on uke's hip to keep the distance.",
  body:[
  {d:[[K,"「 {膝|ひざ} 」 で {肘|ひじ} を {押|お}します/押す/pr か 。","You press the elbow with your knee?"],
      [S,"はい 。 {手|て} で は なく 、 {膝|ひざ} で {押|お}します/押す/pr 。 {膝|ひざ} は {手|て} より {強|つよ}い ので 、 ゆっくり {掛|か}けて/掛ける/te/tekudasai ください 。","Yes. Not with your hand — with your knee. The knee is stronger than the hand, so apply it slowly."]]},
  {s:"{極|き}め{方|かた}", en:"Applying the lock", p:[
   ["{受|うけ}/受 の {右|みぎ} の {手首|てくび} を {左|ひだり} の {脇|わき} に {挟|はさ}みます/挟む/pr 。","Trap uke's right wrist under your left armpit."],
   ["{左|ひだり} の {横|よこ} に {倒|たお}れて/倒れる/te/te_seq 、 {左|ひだり} の {膝|ひざ} を {受|うけ}/受 の {肘|ひじ} の {外側|そとがわ} に {乗|の}せます/乗せる/pr 。","Fall onto your left side and put your left knee on the outside of uke's elbow."],
   ["{膝|ひざ} で {下|した} に {押|お}します/押す/pr 。","Press down with your knee."]]}
 ]},

 {tech:"{腕挫腋固|うでひしぎわきがため}", n:95, ro:"Ude-hishigi-waki-gatame", cat:"{関節技|かんせつわざ} · joint lock",
  how:"Usually called waki-gatame. Can be done standing or on the ground. Hold uke's right wrist with both hands and straighten the arm, turning it so the elbow points up. Clamp the arm under your left armpit, just above uke's elbow, and press down with your armpit and side while lifting the wrist. Rule: in competition you must not throw yourself straight down onto the mat while holding waki-gatame from standing — it can break the arm, and it is a foul.",
  body:[
  {d:[[K,"{立|た}って/立つ/te/te_seq いても/いる/temo {掛|か}けられます/掛ける/potpr か 。","Can you do it standing up too?"],
      [S,"{掛|か}けられます/掛ける/potpr 。 でも 、 {腕|うで} を {挟|はさ}んだ/挟む/past まま {畳|たたみ} に {倒|たお}れ{込|こ}む/倒れ込む/dict の は {反則|はんそく} です 。 {腕|うで} が {折|お}れて/折れる/te/teshimau しまいます/しまう/pr 。","You can. But falling down onto the mat with the arm trapped is a foul. The arm ends up breaking."]]},
  {s:"{極|き}め{方|かた}", en:"Applying the lock", p:[
   ["{両手|りょうて} で {受|うけ}/受 の {右|みぎ} の {手首|てくび} を {持|も}って/持つ/te/te_seq 、 {腕|うで} を {伸|の}ばします/伸ばす/pr 。","Hold uke's right wrist with both hands and straighten the arm."],
   ["{受|うけ}/受 の {肘|ひじ} の {上|うえ} を {左|ひだり} の {腋|わき} で {押|お}さえます/押さえる/pr 。","Press down just above uke's elbow with your left armpit."],
   ["{手首|てくび} を {上|うえ} に {上|あ}げながら/上げる/nagara 、 {腋|わき} で {下|した} に {押|お}します/押す/pr 。","While lifting the wrist, press down with your armpit."]]},
  {d:[[K,"{関節技|かんせつわざ} は {練習|れんしゅう} すれば/する/ba/ba_hodo する/する/dict ほど 、 {怖|こわ}くなく/怖い/kunai なります/なる/pr 。","The more I practise joint locks, the less scary they get."],
      [S,"いい こと です 。 でも 、 {相手|あいて} の {肘|ひじ} は {大切|たいせつ} に して/する/te/tekudasai ください 。","Good. But treat your partner's elbow with care."]]}
 ]}
);

// ---------- Chapter 32 · 関節技 96–100 · grammar: 〜はず ----------
Object.assign(LEXJ, {
 "はず":["","should be, is expected to","n","Plain form + はずです: 痛いはずです = it ought to hurt.",["hazu"]],
 "腕挫腹固":["うでひしぎはらがため","stomach armlock","technique","",[]],
 "腕挫脚固":["うでひしぎあしがため","leg armlock","technique","",[]],
 "腕挫手固":["うでひしぎてがため","hand armlock","technique","",[]],
 "腕挫三角固":["うでひしぎさんかくがため","triangle armlock","technique","",[]],
 "足緘":["あしがらみ","leg entanglement","technique","Prohibited (禁止技).",[]],
 "うつ伏せ":["うつぶせ","face down","n","",[]],
 "膝関節":["ひざかんせつ","knee joint","n","",[]],
 "捻る":["ひねる","to twist","v5","",[]],
 "靭帯":["じんたい","ligament","n","",[]],
 "切れる":["きれる","to tear, be cut","v1","",[]],
 "四つん這い":["よつんばい","on all fours","n","",[]],
 "突き出す":["つきだす","to push out, thrust forward","v5","",[]],
 "痛み":["いたみ","pain","n","",[]],
 "全部で":["ぜんぶで","in all","adv","",[]],
 "治る":["なおる","to heal","v5","",[]],
 "一年":["いちねん","one year","n","",[]],
 "以上":["いじょう","or more, more than","n","",[]],
 "百":["ひゃく","hundred","num","",[]]
});
addKanji(`
伏|フク|ふ.せる|lie face down|N2
捻|ネン|ひね.る|twist|N1
靭|ジン|—|tough, pliant|N1
帯|タイ|おび|belt; band|N3
切|セツ|き.る|cut|N4
以|イ|—|by means of; (from) …|N4
`);

JUDO_DOC.push(
 {h:"{第三十二章|だいさんじゅうにしょう}　{関節技|かんせつわざ}（{二|に}）", en:"Chapter 32 · Joint locks (2)", lv:"N4 · 〜はず"},
 {dlg:[
  [K,"{先生|せんせい} 、 {今日|きょう} で {百|ひゃく} の {技|わざ} が {全部|ぜんぶ} {終|お}わる/終わる/dict はず です 。","Sensei, today we should finish all hundred techniques."],
  [S,"そう です 。 {残|のこ}り は {五|いつ}つ/五つ です 。 {全部|ぜんぶ} {腕挫|うでひしぎ} と 、 {最後|さいご} に {禁止技|きんしわざ} が {一|ひと}つ/一つ です 。","That's right. Five left. Four more straight-arm locks, and finally one prohibited technique."]
 ]},

 {tech:"{腕挫腹固|うでひしぎはらがため}", n:96, ro:"Ude-hishigi-hara-gatame", cat:"{関節技|かんせつわざ} · joint lock",
  how:"Often used when uke is on all fours or face down. From uke's side, take uke's right wrist and draw the arm out straight, trapping the wrist against your side or under your armpit. Then press uke's straight elbow with your stomach (hara), pushing your belly forward and down against the back of the joint, while your hands hold the wrist up.",
  body:[
  {d:[[K,"お{腹|なか}/お腹 で {肘|ひじ} を {押|お}します/押す/pr か 。","You press the elbow with your stomach?"],
      [S,"はい 。 {腹|はら} は {大|おお}きくて/大きい/kute {強|つよ}い ので 、 {少|すこ}し {押|お}す/押す/dict だけ で {痛|いた}い はず です 。 ゆっくり {掛|か}けて/掛ける/te/tekudasai ください 。","Yes. The stomach is big and strong, so pressing just a little should hurt. Apply it slowly."]]},
  {s:"{極|き}め{方|かた}", en:"Applying the lock", p:[
   ["{受|うけ}/受 の {右|みぎ} の {手首|てくび} を {持|も}って/持つ/te/te_seq 、 {腕|うで} を まっすぐ {伸|の}ばします/伸ばす/pr 。","Hold uke's right wrist and draw the arm out straight."],
   ["{手首|てくび} を {自分|じぶん} の {脇|わき} に {付|つ}けて/付ける/te/te_seq 、 {腹|はら} を {肘|ひじ} の {後|うし}ろ に {当|あ}てます/当てる/pr 。","Hold the wrist against your side and put your stomach against the back of the elbow."],
   ["お{腹|なか}/お腹 を {前|まえ} と {下|した} に {突|つ}き{出|だ}します/突き出す/pr 。","Push your belly forward and down."]]}
 ]},

 {tech:"{腕挫脚固|うでひしぎあしがため}", n:97, ro:"Ude-hishigi-ashi-gatame", cat:"{関節技|かんせつわざ} · joint lock",
  how:"The elbow is locked with your leg. With uke on the ground, hold uke's right wrist with both hands so the arm is straight. Put your leg over uke's straight arm — the back of your knee or your thigh on the back of uke's elbow, just above the joint — and press down with the leg while your hands lift the wrist. Often used when uke is on all fours and you roll to your side.",
  body:[
  {d:[[K,"{脚|あし} は {腕|うで} より {強|つよ}い です から 、 {危|あぶ}ない です ね 。","The leg is stronger than the arm, so it's dangerous."],
      [S,"はい 。 {脚|あし} で {押|お}せば/押す/ba/ba_hodo {押|お}す/押す/dict ほど 、 {肘|ひじ} は {痛|いた}く/痛い/ku/naru なります/なる/pr 。 {受|うけ}/受 は すぐ {参|まい}った を する/する/dict はず です 。","Yes. The more you press with your leg, the more the elbow hurts. Uke should tap out at once."]]},
  {s:"{極|き}め{方|かた}", en:"Applying the lock", p:[
   ["{両手|りょうて} で {受|うけ}/受 の {手首|てくび} を {持|も}って/持つ/te/te_seq 、 {腕|うで} を {伸|の}ばします/伸ばす/pr 。","Hold uke's wrist with both hands and straighten the arm."],
   ["{自分|じぶん} の {脚|あし} を {受|うけ}/受 の {肘|ひじ} の すぐ {上|うえ} に {乗|の}せます/乗せる/pr 。","Put your leg just above uke's elbow."],
   ["{脚|あし} で {下|した} に {押|お}しながら/押す/nagara 、 {手|て} で {手首|てくび} を {上|あ}げます/上げる/pr 。","Press down with the leg while lifting the wrist with your hands."]]}
 ]},

 {tech:"{腕挫手固|うでひしぎてがため}", n:98, ro:"Ude-hishigi-te-gatame", cat:"{関節技|かんせつわざ} · joint lock",
  how:"The elbow is locked with your hands alone. Hold uke's right wrist firmly with one hand and turn the arm so that the elbow faces up or out. Press the back of uke's straight elbow with the palm of your other hand, levering the arm against your own body — for example uke's arm across your chest or thigh — so the joint is straightened past its limit.",
  body:[
  {d:[[K,"{手|て} だけ で {極|き}まります/極まる/pr か 。","Does it lock with just the hands?"],
      [S,"{腕|うで} が まっすぐ なら 、 {極|き}まる/極まる/dict はず です 。 {片手|かたて} で {手首|てくび} を 、 もう {片方|かたほう} の {手|て} で {肘|ひじ} を {押|お}さえます/押さえる/pr 。","If the arm is straight, it should lock. One hand on the wrist, the other hand on the elbow."]]},
  {s:"{極|き}め{方|かた}", en:"Applying the lock", p:[
   ["{右手|みぎて} で {受|うけ}/受 の {手首|てくび} を {強|つよ}く/強い/ku/adverb {握|にぎ}ります/握る/pr 。","Grip uke's wrist firmly with your right hand."],
   ["{左手|ひだりて} の {手|て}のひら/手のひら で 、 {受|うけ}/受 の {肘|ひじ} の {後|うし}ろ を {押|お}します/押す/pr 。","Press the back of uke's elbow with the palm of your left hand."]]}
 ]},

 {tech:"{腕挫三角固|うでひしぎさんかくがため}", n:99, ro:"Ude-hishigi-sankaku-gatame", cat:"{関節技|かんせつわざ} · joint lock",
  how:"From the sankaku (triangle) position. Uke's head and right arm are trapped inside the triangle made by your legs, as in sankaku-jime. Take hold of uke's trapped right wrist with both hands, straighten the arm, and pull it across your body against your thigh or belly, so that the elbow is locked. The same leg triangle can give a strangle (sankaku-jime), an arm lock (this one), or a pin (sankaku-gatame).",
  body:[
  {d:[[K,"{三角絞|さんかくじめ} と {同|おな}じ {形|かたち} です ね 。","It's the same shape as sankaku-jime."],
      [S,"はい 。 {三角|さんかく} の {形|かたち} から 、 {絞|し}めて/絞める/te/temo も 、 {腕|うで} を {極|き}めて/極める/te/temo も いい です 。 {受|うけ}/受 は どちら を {守|まも}る/守る/dict か {分|わ}からない/分かる/nai はず です 。","Yes. From the triangle you can strangle, or you can lock the arm. Uke shouldn't know which one to defend."]]},
  {s:"{極|き}め{方|かた}", en:"Applying the lock", p:[
   ["{両脚|りょうあし} で {三角|さんかく} を {作|つく}って/作る/te/te_seq 、 {受|うけ}/受 の {首|くび} と {右腕|みぎうで} を {挟|はさ}みます/挟む/pr 。","Make the triangle with your legs, trapping uke's neck and right arm."],
   ["{両手|りょうて} で {受|うけ}/受 の {右|みぎ} の {手首|てくび} を {持|も}って/持つ/te/te_seq 、 {腕|うで} を {伸|の}ばします/伸ばす/pr 。","Hold uke's right wrist with both hands and straighten the arm."],
   ["{肘|ひじ} を {自分|じぶん} の {太腿|ふともも} に {当|あ}てて/当てる/te/te_seq 、 ゆっくり {極|き}めます/極める/pr 。","Set the elbow against your thigh and apply the lock slowly."]]}
 ]},

 {tech:"{足緘|あしがらみ}", n:100, ro:"Ashi-garami · prohibited", cat:"{関節技|かんせつわざ} · joint lock — {禁止技|きんしわざ}",
  how:"PROHIBITED. A lock on the knee: tori entangles one of uke's legs with their own legs and twists it, putting pressure on the knee joint. Banned in Kodokan judo and in competition, since judo allows locks on the elbow only and the knee's ligaments tear easily. Learn the name; do not practise it.",
  body:[
  {d:[[K,"{最後|さいご} の {技|わざ} は {禁止技|きんしわざ} です か 。","The last technique is a prohibited one?"],
      [S,"はい 。 {足緘|あしがらみ} は {脚|あし} を {絡|から}めて/絡める/te/te_seq 、 {膝関節|ひざかんせつ} を {捻|ひね}ります/捻る/pr 。 {柔道|じゅうどう} で {攻|せ}めて/攻める/te/temoii も いい {関節|かんせつ} は {肘|ひじ} だけ です 。","Yes. In ashi-garami you entangle the leg and twist the knee joint. In judo the only joint you may attack is the elbow."],
      [K,"{膝|ひざ} は {弱|よわ}い です か 。","Is the knee weak?"],
      [S,"{膝|ひざ} の {靭帯|じんたい} は すぐ {切|き}れて/切れる/te/teshimau しまいます/しまう/pr 。 {治|なお}る/治る/dict まで {一年|いちねん} {以上|いじょう} {掛|か}かる/掛かる/dict {場合|ばあい} も あります/ある/pr 。","The knee ligaments tear easily. Sometimes it takes more than a year to heal."]]}
 ]}
);

// ---------- Chapter 33 · ending · grammar: volitional ----------
Object.assign(LEXJ, {
 "考え":["かんがえ","idea, thought","n","",[]],
 "僕":["ぼく","I (boys, men)","pron","",[]],
 "よし":["","right! OK!","exp","",[]],
 "終わり":["おわり","end","n","",[]],
 "道":["みち","road, way","n","柔道 = the gentle way.",[]],
 "精力善用":["せいりょくぜんよう","maximum efficiency (best use of energy)","n","One of Kanō Jigorō's two mottos.",[]],
 "自他共栄":["じたきょうえい","mutual welfare and benefit","n","Kanō's second motto: you and others prosper together.",[]],
 "嘉納治五郎":["かのうじごろう","Kanō Jigorō, founder of judo (1860–1938)","name","",[]],
 "教える":["おしえる","to teach","v1","",[]],
 "始まり":["はじまり","beginning","n","",[]],
 "毎日":["まいにち","every day","n","",[]],
 "思う":["おもう","to think","v5","〜(よ)うと思う = I'm thinking of …ing.",[]],
 "昇段":["しょうだん","promotion to a dan grade","n","",[]],
 "審査":["しんさ","examination, grading","n","",[]]
});
addKanji(`
精|セイ|—|spirit; refined|N2
僕|ボク|—|I (male)|N3
善|ゼン|よ.い|good|N2
栄|エイ|さか.える|prosper|N2
共|キョウ|とも|together|N3
他|タ|ほか|other|N3
嘉|カ|—|praise|N1
納|ノウ|おさ.める|store, settle|N2
治|ジ|なお.る|govern; heal|N3
郎|ロウ|—|son (in names)|N2
昇|ショウ|のぼ.る|rise|N2
段|ダン|—|step, grade|N3
審|シン|—|judge|N2
査|サ|—|investigate|N2
`);

JUDO_DOC.push(
 {h:"{第三十三章|だいさんじゅうさんしょう}　{百|ひゃく}の{技|わざ}の あと", en:"Chapter 33 · After the hundred techniques", lv:"N4 · volitional 〜(よ)う"},
 {dlg:[
  [K,"{先生|せんせい} 、 {百|ひゃく} の {技|わざ} を {全部|ぜんぶ} {習|なら}いました/習う/pp 。","Sensei, I've learned all hundred techniques."],
  [S,"よく {頑張|がんば}りました/頑張る/pp 。 でも 、 {習|なら}う/習う/dict こと と できる/できる/dict こと は {違|ちが}います/違う/pr よ 。","Well done. But learning a technique and being able to do it are different things."],
  [K,"はい 。 {毎日|まいにち} {一|ひと}つ/一つ ずつ {練習|れんしゅう} しよう/する/vol/volitional と {思|おも}います/思う/pr 。","Yes. I'm thinking of practising one each day."],
  [S,"いい {考|かんが}え です 。 {嘉納治五郎|かのうじごろう} {先生|せんせい} は 「 {精力善用|せいりょくぜんよう} 」 と 「 {自他共栄|じたきょうえい} 」 を {教|おし}えました/教える/pp 。","Good idea. Kanō Jigorō taught seiryoku-zen'yō, best use of energy, and jita-kyōei, mutual welfare and benefit."],
  [K,"{力|ちから} を {上手|じょうず} に {使|つか}って/使う/te/te_seq 、 {相手|あいて} と {一緒|いっしょ}に/一緒に {強|つよ}く/強い/ku/naru なる/なる/dict 、 と いう/言う/dict {意味|いみ} です ね 。","It means using your strength well, and getting stronger together with your partner."],
  [S,"そう です 。 {受|うけ}/受 が いない/いる/nai と 、 {取|とり}/取 は {一|ひと}つ/一つ も {技|わざ} を {練習|れんしゅう} できません/できる/pn 。","That's right. Without uke, tori can't practise a single technique."],
  [K,"では 、 {今日|きょう} は {僕|ぼく} が {受|うけ}/受 を やろう/やる/vol/volitional 。 {先生|せんせい} 、 {投|な}げて/投げる/te/tekudasai ください !","Then today I'll be uke. Sensei, throw me!"],
  [S,"よし 、 {始|はじ}めよう/始める/vol/volitional 。 {来年|らいねん} は {昇段|しょうだん} {審査|しんさ} を {受|う}けよう/受ける/vol/volitional 。 {黒帯|くろおび} は {終|お}わり で は なく 、 {始|はじ}まり です 。","Right, let's begin. Next year, let's take the dan grading. A black belt isn't the end — it's the beginning."],
  [K,"はい ! {黒帯|くろおび} を {取|と}ろう/取る/vol/volitional と {思|おも}います/思う/pr 。 よろしく お{願|ねが}いします 。","Yes! I'm going to go for my black belt. Please keep teaching me."]
 ]}
);
