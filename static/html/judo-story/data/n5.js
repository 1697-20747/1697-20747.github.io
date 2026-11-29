// JLPT N5 reference. The JLPT publishes no official lists since 2010; these follow the
// lists most textbooks and sites use (old 4級 kanji list, Minna no Nihongo 1–25 / Genki I grammar).

// [kanji, on, kun, meaning]
const N5_KANJI = [
 ["一","イチ・イツ","ひと・ひと.つ","one"],["二","ニ","ふた・ふた.つ","two"],["三","サン","み・みっ.つ","three"],["四","シ","よ・よん・よっ.つ","four"],
 ["五","ゴ","いつ・いつ.つ","five"],["六","ロク","む・むっ.つ","six"],["七","シチ","なな・なな.つ","seven"],["八","ハチ","や・やっ.つ","eight"],
 ["九","キュウ・ク","ここの.つ","nine"],["十","ジュウ","とお・と","ten"],["百","ヒャク","—","hundred"],["千","セン","ち","thousand"],
 ["万","マン・バン","—","ten thousand"],["円","エン","まる.い","yen; circle"],["日","ニチ・ジツ","ひ・か","day; sun"],["月","ゲツ・ガツ","つき","month; moon"],
 ["火","カ","ひ","fire"],["水","スイ","みず","water"],["木","モク・ボク","き","tree"],["金","キン","かね","gold; money"],
 ["土","ド・ト","つち","earth, soil"],["曜","ヨウ","—","day of the week"],["年","ネン","とし","year"],["時","ジ","とき","time, hour"],
 ["分","ブン・フン","わ.かる","minute; part"],["半","ハン","なか.ば","half"],["今","コン","いま","now"],["午","ゴ","—","noon"],
 ["前","ゼン","まえ","before, front"],["後","ゴ・コウ","うし.ろ・あと・のち","after, behind"],["毎","マイ","—","every"],["週","シュウ","—","week"],
 ["何","カ","なに・なん","what"],["間","カン・ケン","あいだ・ま","interval, between"],["人","ジン・ニン","ひと","person"],["男","ダン・ナン","おとこ","man"],
 ["女","ジョ","おんな","woman"],["子","シ","こ","child"],["父","フ","ちち","father"],["母","ボ","はは","mother"],
 ["友","ユウ","とも","friend"],["先","セン","さき","ahead, previous"],["生","セイ・ショウ","い.きる・う.まれる","life, birth"],["学","ガク","まな.ぶ","study"],
 ["校","コウ","—","school"],["名","メイ・ミョウ","な","name"],["大","ダイ・タイ","おお.きい","big"],["小","ショウ","ちい.さい・こ","small"],
 ["中","チュウ","なか","middle, inside"],["上","ジョウ","うえ・あ.げる","up, above"],["下","カ・ゲ","した・さ.げる・くだ.さい","down, below"],["左","サ","ひだり","left"],
 ["右","ウ・ユウ","みぎ","right"],["外","ガイ","そと・ほか","outside"],["東","トウ","ひがし","east"],["西","セイ・サイ","にし","west"],
 ["南","ナン","みなみ","south"],["北","ホク","きた","north"],["山","サン","やま","mountain"],["川","セン","かわ","river"],
 ["天","テン","あめ","heaven, sky"],["気","キ・ケ","—","spirit, air"],["雨","ウ","あめ","rain"],["空","クウ","そら・あ.く","sky; empty"],
 ["花","カ","はな","flower"],["魚","ギョ","さかな・うお","fish"],["白","ハク","しろ・しろ.い","white"],["長","チョウ","なが.い","long; chief"],
 ["高","コウ","たか.い","high, expensive"],["安","アン","やす.い","cheap; peaceful"],["新","シン","あたら.しい","new"],["古","コ","ふる.い","old"],
 ["多","タ","おお.い","many"],["少","ショウ","すく.ない・すこ.し","few, a little"],["本","ホン","もと","book; origin"],["書","ショ","か.く","write"],
 ["読","ドク","よ.む","read"],["話","ワ","はな.す・はなし","talk"],["語","ゴ","かた.る","language, word"],["聞","ブン","き.く","hear, ask"],
 ["見","ケン","み.る","see"],["言","ゲン・ゴン","い.う","say"],["行","コウ・ギョウ","い.く・おこな.う","go"],["来","ライ","く.る","come"],
 ["入","ニュウ","はい.る・い.れる","enter"],["出","シュツ","で.る・だ.す","exit"],["食","ショク","た.べる","eat"],["飲","イン","の.む","drink"],
 ["休","キュウ","やす.む","rest"],["買","バイ","か.う","buy"],["立","リツ","た.つ","stand"],["会","カイ","あ.う","meet"],
 ["国","コク","くに","country"],["車","シャ","くるま","car, vehicle"],["電","デン","—","electricity"],["駅","エキ","—","station"],
 ["道","ドウ","みち","road, way"],["店","テン","みせ","shop"],["社","シャ","やしろ","company; shrine"],["目","モク","め","eye"],
 ["耳","ジ","みみ","ear"],["口","コウ","くち","mouth"],["手","シュ","て","hand"],["足","ソク","あし・た.りる","foot, leg; enough"]
];

// word|reading|meaning|type   (reading blank when the word is written in kana)
const N5_VOCAB_SRC = `
わたし||I, me|pronoun
日本人|にほんじん|Japanese person|n
入り口|いりぐち|entrance|n
出口|でぐち|exit|n
本だな|ほんだな|bookshelf|n
みなさん||everyone (polite)|pronoun
あいさつ||greeting|n
ほしい||wanted, want|i-adj
ほう||side, direction; (comparison) the … one|n
全部|ぜんぶ|all|n
降る|ふる|to fall (rain, snow)|v5
そう||so, that way|adv
町|まち|town|n
意味|いみ|meaning|n
あなた||you|pronoun
かれ||he, boyfriend|pronoun
みんな||everyone|pronoun
だれ||who|question
なに||what|question
何|なに|what|question
どこ||where|question
いつ||when|question
いくら||how much|question
いくつ||how many; how old|question
どう||how|question
どうして||why|question
どんな||what kind of|question
どれ||which one|question
どちら||which (of two); where (polite)|question
これ||this one|pronoun
それ||that one|pronoun
あれ||that one over there|pronoun
ここ||here|pronoun
そこ||there|pronoun
あそこ||over there|pronoun
この||this (+ noun)|pre-noun
その||that (+ noun)|pre-noun
あの||that … over there|pre-noun
どの||which (+ noun)|pre-noun
人|ひと|person|n
男|おとこ|man|n
女|おんな|woman|n
男の子|おとこのこ|boy|n
女の子|おんなのこ|girl|n
子ども|こども|child|n
大人|おとな|adult|n
友だち|ともだち|friend|n
家族|かぞく|family|n
父|ちち|(my) father|n
母|はは|(my) mother|n
兄|あに|(my) older brother|n
姉|あね|(my) older sister|n
弟|おとうと|younger brother|n
妹|いもうと|younger sister|n
お父さん|おとうさん|father|n
お母さん|おかあさん|mother|n
お兄さん|おにいさん|older brother|n
お姉さん|おねえさん|older sister|n
両親|りょうしん|parents|n
兄弟|きょうだい|siblings|n
先生|せんせい|teacher|n
学生|がくせい|student|n
生徒|せいと|pupil|n
大学生|だいがくせい|university student|n
会社員|かいしゃいん|company employee|n
医者|いしゃ|doctor|n
外国人|がいこくじん|foreigner|n
名前|なまえ|name|n
日本|にほん|Japan|n
日本語|にほんご|Japanese (language)|n
英語|えいご|English (language)|n
外国|がいこく|foreign country|n
国|くに|country|n
東京|とうきょう|Tokyo|n
学校|がっこう|school|n
高校|こうこう|high school|n
大学|だいがく|university|n
会社|かいしゃ|company|n
家|いえ|house, home|n
うち||home, house|n
部屋|へや|room|n
店|みせ|shop|n
デパート||department store|n
喫茶店|きっさてん|coffee shop|n
図書館|としょかん|library|n
病院|びょういん|hospital|n
銀行|ぎんこう|bank|n
郵便局|ゆうびんきょく|post office|n
駅|えき|station|n
道|みち|road, street|n
公園|こうえん|park|n
ホテル||hotel|n
トイレ||toilet|n
山|やま|mountain|n
川|かわ|river|n
海|うみ|sea|n
空|そら|sky|n
花|はな|flower|n
木|き|tree|n
鳥|とり|bird|n
犬|いぬ|dog|n
ねこ||cat|n
魚|さかな|fish|n
雨|あめ|rain|n
雪|ゆき|snow|n
雲|くも|cloud|n
天気|てんき|weather|n
春|はる|spring|n
夏|なつ|summer|n
秋|あき|autumn|n
冬|ふゆ|winter|n
朝|あさ|morning|n
昼|ひる|noon, daytime|n
晩|ばん|evening|n
夜|よる|night|n
今|いま|now|n
今日|きょう|today|n
むかし||long ago|n
あした||tomorrow|n
きのう||yesterday|n
毎日|まいにち|every day|n
毎朝|まいあさ|every morning|n
毎晩|まいばん|every evening|n
今週|こんしゅう|this week|n
来週|らいしゅう|next week|n
先週|せんしゅう|last week|n
今年|ことし|this year|n
来年|らいねん|next year|n
去年|きょねん|last year|n
午前|ごぜん|a.m., morning|n
午後|ごご|p.m., afternoon|n
時間|じかん|time; hours|n
半|はん|half (past)|n
前|まえ|before; in front|n
後|あと|after, later|n
後ろ|うしろ|behind|n
上|うえ|on, above|n
下|した|under, below|n
中|なか|inside|n
外|そと|outside|n
横|よこ|side|n
となり||next to|n
近く|ちかく|nearby|n
右|みぎ|right|n
左|ひだり|left|n
東|ひがし|east|n
西|にし|west|n
南|みなみ|south|n
北|きた|north|n
月曜日|げつようび|Monday|n
火曜日|かようび|Tuesday|n
水曜日|すいようび|Wednesday|n
木曜日|もくようび|Thursday|n
金曜日|きんようび|Friday|n
土曜日|どようび|Saturday|n
日曜日|にちようび|Sunday|n
休み|やすみ|holiday, rest, day off|n
体|からだ|body|n
頭|あたま|head|n
顔|かお|face|n
目|め|eye|n
耳|みみ|ear|n
口|くち|mouth|n
歯|は|tooth|n
手|て|hand|n
足|あし|leg, foot|n
おなか||stomach|n
背|せ|height (of a person)|n
声|こえ|voice|n
力|ちから|strength|n
病気|びょうき|illness|n
薬|くすり|medicine|n
ごはん||meal; cooked rice|n
朝ごはん|あさごはん|breakfast|n
昼ごはん|ひるごはん|lunch|n
晩ごはん|ばんごはん|dinner|n
パン||bread|n
肉|にく|meat|n
野菜|やさい|vegetables|n
くだもの||fruit|n
たまご||egg|n
食べ物|たべもの|food|n
飲み物|のみもの|drink|n
水|みず|water|n
お茶|おちゃ|(green) tea|n
コーヒー||coffee|n
牛乳|ぎゅうにゅう|milk|n
ジュース||juice|n
おさけ||alcohol, sake|n
おかし||sweets, snacks|n
服|ふく|clothes|n
くつ||shoes|n
かばん||bag|n
かさ||umbrella|n
帽子|ぼうし|hat|n
本|ほん|book|n
新聞|しんぶん|newspaper|n
辞書|じしょ|dictionary|n
ノート||notebook|n
えんぴつ||pencil|n
ペン||pen|n
紙|かみ|paper|n
手紙|てがみ|letter|n
写真|しゃしん|photograph|n
映画|えいが|film|n
音楽|おんがく|music|n
歌|うた|song|n
テレビ||television|n
ラジオ||radio|n
電話|でんわ|telephone|n
電気|でんき|electricity; light|n
電車|でんしゃ|train|n
車|くるま|car|n
自転車|じてんしゃ|bicycle|n
バス||bus|n
タクシー||taxi|n
飛行機|ひこうき|aeroplane|n
切符|きっぷ|ticket|n
お金|おかね|money|n
円|えん|yen|n
宿題|しゅくだい|homework|n
勉強|べんきょう|study|n
練習|れんしゅう|practice|n
試験|しけん|exam|n
質問|しつもん|question|n
問題|もんだい|problem, question|n
仕事|しごと|work, job|n
旅行|りょこう|travel, trip|n
散歩|さんぽ|walk, stroll|n
買い物|かいもの|shopping|n
料理|りょうり|cooking, dish|n
お風呂|おふろ|bath|n
スポーツ||sport|n
サッカー||football|n
プール||swimming pool|n
パーティー||party|n
日記|にっき|diary|n
言葉|ことば|word, language|n
色|いろ|colour|n
ドア||door|n
まど||window|n
いす||chair|n
つくえ||desk|n
へや||room|n
物|もの|thing|n
こと||thing, matter|n
ところ||place|n
話|はなし|story, talk|n
一つ|ひとつ|one (thing)|counter
二つ|ふたつ|two (things)|counter
三つ|みっつ|three (things)|counter
四つ|よっつ|four (things)|counter
五つ|いつつ|five (things)|counter
一人|ひとり|one person; alone|counter
二人|ふたり|two people|counter
一|いち|one|number
二|に|two|number
三|さん|three|number
四|よん|four|number
五|ご|five|number
六|ろく|six|number
七|なな|seven|number
八|はち|eight|number
九|きゅう|nine|number
十|じゅう|ten|number
百|ひゃく|hundred|number
千|せん|thousand|number
万|まん|ten thousand|number
ついたち||1st (of the month)|n
ふつか||2nd; two days|n
みっか||3rd; three days|n
よっか||4th; four days|n
いつか||5th; five days|n
むいか||6th; six days|n
なのか||7th; seven days|n
さい||… years old|counter
ぐらい||about|particle
ごろ||about (a point in time)|particle
大きい|おおきい|big|i-adj
小さい|ちいさい|small|i-adj
大きな|おおきな|big (before nouns)|pre-noun
小さな|ちいさな|small (before nouns)|pre-noun
高い|たかい|high, tall; expensive|i-adj
安い|やすい|cheap|i-adj
低い|ひくい|low, short|i-adj
長い|ながい|long|i-adj
短い|みじかい|short|i-adj
新しい|あたらしい|new|i-adj
古い|ふるい|old (things)|i-adj
多い|おおい|many|i-adj
少ない|すくない|few|i-adj
いい||good|i-adj
よい||good|i-adj
悪い|わるい|bad|i-adj
暑い|あつい|hot (weather)|i-adj
寒い|さむい|cold (weather)|i-adj
あたたかい||warm|i-adj
すずしい||cool|i-adj
冷たい|つめたい|cold (to touch)|i-adj
熱い|あつい|hot (to touch)|i-adj
おいしい||delicious|i-adj
まずい||bad-tasting|i-adj
おもしろい||interesting, funny|i-adj
つまらない||boring|i-adj
むずかしい||difficult|i-adj
やさしい||easy; kind|i-adj
いそがしい||busy|i-adj
痛い|いたい|painful|i-adj
強い|つよい|strong|i-adj
弱い|よわい|weak|i-adj
重い|おもい|heavy|i-adj
軽い|かるい|light|i-adj
早い|はやい|early|i-adj
速い|はやい|fast|i-adj
おそい||slow, late|i-adj
近い|ちかい|near|i-adj
遠い|とおい|far|i-adj
広い|ひろい|wide, spacious|i-adj
せまい||narrow, cramped|i-adj
明るい|あかるい|bright|i-adj
暗い|くらい|dark|i-adj
白い|しろい|white|i-adj
黒い|くろい|black|i-adj
赤い|あかい|red|i-adj
青い|あおい|blue|i-adj
若い|わかい|young|i-adj
楽しい|たのしい|fun, enjoyable|i-adj
うれしい||happy, glad|i-adj
かわいい||cute|i-adj
きれい||pretty; clean|na-adj
好き|すき|liked|na-adj
大好き|だいすき|loved, very fond of|na-adj
きらい||disliked|na-adj
上手|じょうず|good at|na-adj
下手|へた|bad at|na-adj
元気|げんき|well, energetic|na-adj
静か|しずか|quiet|na-adj
にぎやか||lively|na-adj
有名|ゆうめい|famous|na-adj
大切|たいせつ|important|na-adj
大丈夫|だいじょうぶ|all right|na-adj
だいじょうぶ||all right|na-adj
大変|たいへん|hard, tough; very|na-adj
いろいろ||various|na-adj
同じ|おなじ|same|adj
ひま||free (time)|na-adj
便利|べんり|convenient|na-adj
とても||very|adv
少し|すこし|a little|adv
ちょっと||a little; a moment|adv
たくさん||a lot|adv
もっと||more|adv
一番|いちばん|most; number one|adv
よく||well; often|adv
あまり||(not) very|adv
ぜんぜん||(not) at all|adv
いつも||always|adv
ときどき||sometimes|adv
また||again|adv
もう||already; (not) any more|adv
まだ||still; (not) yet|adv
すぐ||immediately|adv
ゆっくり||slowly|adv
いっしょに||together|adv
はじめて||for the first time|adv
たぶん||probably|adv
まっすぐ||straight|adv
みんなで||all together|adv
ぐらい||about|particle
それから||and then|conjunction
そして||and|conjunction
でも||but|conjunction
だから||so|conjunction
じゃあ||well then|conjunction
はい||yes|interjection
いいえ||no|interjection
すみません||excuse me; sorry|expression
ごめんなさい||I'm sorry|expression
ありがとう||thank you|expression
ありがとうございます||thank you (polite)|expression
おはようございます||good morning|expression
こんにちは||hello|expression
こんばんは||good evening|expression
さようなら||goodbye|expression
おねがいします||please|expression
お願いします|おねがいします|please|expression
いただきます||(said before eating)|expression
ごちそうさまでした||(said after eating)|expression
はじめまして||nice to meet you|expression
よろしく||please treat me well|expression
ある||to exist, have (things)|v5
なる||to become|v5
勝つ|かつ|to win|v5
いる||to exist (people, animals)|v1
行く|いく|to go|v5
来る|くる|to come|irr
帰る|かえる|to return home|v5
する||to do|irr
見る|みる|to see, watch|v1
見せる|みせる|to show|v1
聞く|きく|to listen; to ask|v5
読む|よむ|to read|v5
書く|かく|to write|v5
話す|はなす|to speak|v5
言う|いう|to say|v5
食べる|たべる|to eat|v1
飲む|のむ|to drink|v5
買う|かう|to buy|v5
売る|うる|to sell|v5
会う|あう|to meet|v5
待つ|まつ|to wait|v5
持つ|もつ|to hold, have|v5
取る|とる|to take|v5
とる||to take (a photo); to catch|v5
使う|つかう|to use|v5
作る|つくる|to make|v5
起きる|おきる|to get up|v1
寝る|ねる|to sleep, go to bed|v1
休む|やすむ|to rest, take time off|v5
働く|はたらく|to work|v5
始まる|はじまる|to begin|v5
終わる|おわる|to end|v5
入る|はいる|to enter|v5
出る|でる|to leave, go out|v1
出す|だす|to take out, put out|v5
立つ|たつ|to stand|v5
座る|すわる|to sit|v5
すわる||to sit|v5
歩く|あるく|to walk|v5
走る|はしる|to run|v5
泳ぐ|およぐ|to swim|v5
乗る|のる|to ride, get on|v5
降りる|おりる|to get off|v1
住む|すむ|to live (in)|v5
知る|しる|to know|v5
わかる||to understand|v5
教える|おしえる|to teach|v1
習う|ならう|to learn|v5
覚える|おぼえる|to memorise|v1
おぼえる||to memorise|v1
忘れる|わすれる|to forget|v1
できる||can, be able to|v1
疲れる|つかれる|to get tired|v1
つかれる||to get tired|v1
開ける|あける|to open|v1
閉める|しめる|to close|v1
つける||to turn on; to attach|v1
消す|けす|to turn off|v5
洗う|あらう|to wash|v5
みがく||to brush, polish|v5
着る|きる|to put on (clothes)|v1
はく||to put on (shoes, trousers)|v5
脱ぐ|ぬぐ|to take off (clothes)|v5
遊ぶ|あそぶ|to play|v5
並ぶ|ならぶ|to line up|v5
呼ぶ|よぶ|to call|v5
死ぬ|しぬ|to die|v5
貸す|かす|to lend|v5
借りる|かりる|to borrow|v1
返す|かえす|to return (something)|v5
押す|おす|to push|v5
引く|ひく|to pull|v5
曲がる|まがる|to turn|v5
もらう||to receive|v5
あげる||to give|v1
くれる||to give (to me)|v1
がんばる||to do one's best|v5
勉強する|べんきょうする|to study|vs
着く|つく|to arrive|v5
出かける|でかける|to go out|v1
登る|のぼる|to climb|v5
答える|こたえる|to answer|v1
かける||to make (a call); to put on (glasses)|v1
掃除する|そうじする|to clean|vs
違う|ちがう|to be different; to be wrong|v5
危ない|あぶない|dangerous|i-adj
汚い|きたない|dirty|i-adj
親切|しんせつ|kind|na-adj
財布|さいふ|wallet|n
眼鏡|めがね|glasses|n
シャツ||shirt|n
コート||coat|n
時計|とけい|clock, watch|n
鍵|かぎ|key|n
パソコン||computer|n
冷蔵庫|れいぞうこ|fridge|n
雑誌|ざっし|magazine|n
授業|じゅぎょう|class, lesson|n
レストラン||restaurant|n
台所|だいどころ|kitchen|n
玄関|げんかん|entrance hall|n
庭|にわ|garden|n
地下鉄|ちかてつ|underground railway|n
交差点|こうさてん|crossroads|n
週末|しゅうまつ|weekend|n
時|じ|… o'clock|counter
分|ふん|… minutes|counter
誕生日|たんじょうび|birthday|n
彼女|かのじょ|she; girlfriend|pronoun
おじいさん||grandfather; old man|n
おばあさん||grandmother; old woman|n
留学生|りゅうがくせい|international student|n
お巡りさん|おまわりさん|police officer|n
ビール||beer|n
紅茶|こうちゃ|black tea|n
鶏肉|とりにく|chicken (meat)|n
豚肉|ぶたにく|pork|n
牛肉|ぎゅうにく|beef|n
塩|しお|salt|n
砂糖|さとう|sugar|n
お弁当|おべんとう|boxed lunch|n
箸|はし|chopsticks|n
茶碗|ちゃわん|rice bowl|n
皿|さら|plate|n
スプーン||spoon|n
おはよう||good morning (casual)|expression
おやすみなさい||good night|expression
お元気ですか|おげんきですか|how are you?|expression
どういたしまして||you're welcome|expression
ください||please (give me)|expression
どうぞ||please, go ahead|expression
いらっしゃいませ||welcome (said in shops)|expression
おめでとうございます||congratulations|expression
ちょっと待ってください|ちょっとまってください|please wait a moment|expression
行ってきます|いってきます|I'm off (said when leaving home)|expression
行ってらっしゃい|いってらっしゃい|see you later (to someone leaving)|expression
ただいま||I'm home|expression
お帰りなさい|おかえりなさい|welcome home|expression
よろしくお願いします|よろしくおねがいします|nice to meet you; please treat me well|expression
もしもし||hello (on the phone)|expression
失礼します|しつれいします|excuse me (entering or leaving a room)|expression
どうも||thanks; very|expression
鼻|はな|nose|n
風邪|かぜ|a cold|n
熱|ねつ|fever|n
動物|どうぶつ|animal|n
風|かぜ|wind|n
晴れ|はれ|sunny weather|n
曇り|くもり|cloudy weather|n
本当に|ほんとうに|really|adv
だんだん||gradually|adv
浴びる|あびる|to have (a shower), to bathe in|v1
あっち||over there (casual)|pronoun
あちら||over there; that way (polite)|pronoun
赤|あか|red (noun)|n
開く|あく|to open (by itself)|v5
甘い|あまい|sweet|i-adj
飴|あめ|candy, sweet|n
青|あお|blue (noun)|n
アパート||apartment|n
明後日|あさって|the day after tomorrow|n
厚い|あつい|thick|i-adj
番号|ばんごう|number (phone, room…)|n
バター||butter|n
ベッド||bed|n
ボールペン||ballpoint pen|n
ボタン||button|n
文章|ぶんしょう|piece of writing, sentences|n
茶色|ちゃいろ|brown|n
地図|ちず|map|n
丁度|ちょうど|exactly, just|adv
誰か|だれか|someone|pronoun
どっち||which (of two, casual)|question
どなた||who (polite)|question
絵|え|picture, painting|n
ええ||yes (softer than はい)|interjection
映画館|えいがかん|cinema|n
エレベーター||lift, elevator|n
フィルム||film (for a camera)|n
フォーク||fork|n
吹く|ふく|to blow (wind)|v5
太い|ふとい|thick, fat|i-adj
封筒|ふうとう|envelope|n
ギター||guitar|n
グラム||gram|counter
葉書|はがき|postcard|n
灰皿|はいざら|ashtray|n
箱|はこ|box|n
半分|はんぶん|half|n
ハンカチ||handkerchief|n
晴れる|はれる|to clear up (weather)|v1
貼る|はる|to stick, to paste|v5
橋|はし|bridge|n
二十歳|はたち|twenty years old|n
二十日|はつか|the 20th of the month; 20 days|n
辺|へん|area, around (この辺)|n
弾く|ひく|to play (piano, guitar)|v5
ほか||other, else|n
本当|ほんとう|truth; real|na-adj
細い|ほそい|thin, narrow|i-adj
一日|いちにち|one day; all day|n
いかが||how (polite どう)|question
池|いけ|pond|n
入れる|いれる|to put in|v1
嫌|いや|unpleasant, no thanks|na-adj
字引|じびき|dictionary (old word)|n
自分|じぶん|oneself|pronoun
自動車|じどうしゃ|car, automobile|n
丈夫|じょうぶ|strong, sturdy, healthy|na-adj
花瓶|かびん|vase|n
角|かど|corner|n
階段|かいだん|stairs|n
掛かる|かかる|to take (time, money); to hang|v5
カメラ||camera|n
漢字|かんじ|kanji, Chinese characters|n
カップ||cup|n
辛い|からい|spicy, hot; salty|i-adj
カレー||curry|n
カレンダー||calendar|n
方|かた|person (polite); way of doing|n
家庭|かてい|home, household|n
警官|けいかん|police officer|n
結婚|けっこん|marriage (〜する to marry)|vs
結構|けっこう|fine; quite; no thank you|na-adj
今朝|けさ|this morning|n
消える|きえる|to go out, to disappear|v1
黄色い|きいろい|yellow|i-adj
キログラム||kilogram|counter
キロメートル||kilometre|counter
切る|きる|to cut|v5
切手|きって|postage stamp|n
こっち||this way, here (casual)|pronoun
こちら||this way; this person (polite)|pronoun
九日|ここのか|the 9th of the month; 9 days|n
九つ|ここのつ|nine (things)|number
困る|こまる|to be in trouble, to be stuck|v5
今晩|こんばん|this evening, tonight|n
今月|こんげつ|this month|n
こんな||this kind of|pre-noun
コピー||copy (〜する to copy)|vs
コップ||glass, cup|n
交番|こうばん|police box|n
曇る|くもる|to cloud over|v5
クラス||class|n
黒|くろ|black (noun)|n
靴下|くつした|socks|n
教室|きょうしつ|classroom|n
マッチ||match (for fire)|n
毎週|まいしゅう|every week|n
毎年|まいとし|every year|n
毎月|まいつき|every month|n
万年筆|まんねんひつ|fountain pen|n
丸い|まるい|round|i-adj
メートル||metre|counter
緑|みどり|green|n
門|もん|gate|n
もう一度|もういちど|once more|expression
向こう|むこう|over there, the other side|n
村|むら|village|n
六つ|むっつ|six (things)|number
ナイフ||knife|n
鳴く|なく|to sing, to cry (animals, birds)|v5
無くす|なくす|to lose|v5
七つ|ななつ|seven (things)|number
並べる|ならべる|to line up, to arrange|v1
夏休み|なつやすみ|summer holidays|n
何故|なぜ|why|question
ネクタイ||necktie|n
荷物|にもつ|luggage, bags|n
温い|ぬるい|lukewarm|i-adj
ニュース||news|n
伯母さん|おばさん|aunt|n
伯父さん|おじさん|uncle|n
置く|おく|to put, to place|v5
奥さん|おくさん|(someone else's) wife|n
大勢|おおぜい|a lot of people|n
お皿|おさら|plate, dish|n
お手洗い|おてあらい|toilet (polite)|n
一昨日|おととい|the day before yesterday|n
一昨年|おととし|the year before last|n
ページ||page|counter
ペット||pet|n
ポケット||pocket|n
ポスト||postbox|n
来月|らいげつ|next month|n
零|れい|zero|number
レコード||record (music)|n
立派|りっぱ|splendid, fine|na-adj
廊下|ろうか|corridor|n
さあ||well, come on|interjection
先|さき|ahead; earlier; the tip|n
咲く|さく|to bloom|v5
作文|さくぶん|composition, essay|n
再来年|さらいねん|the year after next|n
差す|さす|to put up (an umbrella)|v5
背広|せびろ|business suit|n
セーター||sweater, jumper|n
石鹼|せっけん|soap|n
先月|せんげつ|last month|n
洗濯|せんたく|laundry (〜する to wash clothes)|vs
シャワー||shower|n
閉まる|しまる|to close (by itself)|v5
締める|しめる|to tie, to fasten|v1
白|しろ|white (noun)|n
食堂|しょくどう|dining hall, canteen|n
醬油|しょうゆ|soy sauce|n
そば||beside, near; soba noodles|n
そっち||that way, there (casual)|pronoun
そちら||that way; that person (polite)|pronoun
それでは||well then|conjunction
たばこ||cigarette, tobacco|n
大使館|たいしかん|embassy|n
頼む|たのむ|to ask for, to request|v5
縦|たて|vertical, length|n
建物|たてもの|building|n
テーブル||table|n
テープ||tape|n
テープレコーダー||tape recorder|n
テスト||test|n
戸|と|door (sliding, traditional)|n
飛ぶ|とぶ|to fly, to jump|v5
止まる|とまる|to stop|v5
十日|とおか|the 10th of the month; 10 days|n
年|とし|year; age|n
次|つぎ|next|n
勤める|つとめる|to work for (a company)|v1
生まれる|うまれる|to be born|v1
煩い|うるさい|noisy, annoying|i-adj
薄い|うすい|thin; weak (taste, colour)|i-adj
歌う|うたう|to sing|v5
上着|うわぎ|jacket|n
ワイシャツ||dress shirt|n
渡る|わたる|to cross (a road, bridge)|v5
渡す|わたす|to hand over|v5
八百屋|やおや|greengrocer|n
やる||to do (casual)|v5
八つ|やっつ|eight (things)|number
洋服|ようふく|clothes (Western-style)|n
八日|ようか|the 8th of the month; 8 days|n
昨夜|ゆうべ|last night|n
夕方|ゆうがた|evening|n
夕飯|ゆうはん|dinner|n
ゼロ||zero|number
ズボン||trousers|n
スカート||skirt|n
スリッパ||slippers|n
ストーブ||heater, stove|n
吸う|すう|to smoke; to breathe in|v5
`;

const N5_VOCAB = new Map();
N5_VOCAB_SRC.trim().split("\n").forEach(l => {
  const [w, r, m, t] = l.split("|");
  if (!N5_VOCAB.has(w)) N5_VOCAB.set(w, [r, m, t]);
});

// Other spellings of words in the list (variant -> list entry). Used for lookup and coverage.
const N5_ALIAS = {
 "分かる":"わかる","鞄":"かばん","傘":"かさ","靴":"くつ","窓":"まど","机":"つくえ","椅子":"いす","鉛筆":"えんぴつ",
 "私":"わたし","彼":"かれ","皆さん":"みなさん","子供":"子ども","友達":"友だち","ご飯":"ごはん","朝ご飯":"朝ごはん",
 "昼ご飯":"昼ごはん","晩ご飯":"晩ごはん","お酒":"おさけ","果物":"くだもの","卵":"たまご","お菓子":"おかし","猫":"ねこ",
 "お腹":"おなか","時々":"ときどき","一緒に":"いっしょに","いっしょ":"いっしょに","初めて":"はじめて","多分":"たぶん","昨日":"きのう",
 "明日":"あした","隣":"となり","すぐに":"すぐ","狭い":"せまい","暖かい":"あたたかい","涼しい":"すずしい","面白い":"おもしろい",
 "暇":"ひま","入口":"入り口","本棚":"本だな","掃除":"掃除する","醤油":"醬油","石鹸":"石鹼","時:o'clock":"時","分:min":"分","お願いします":"おねがいします","練習する":"練習","結婚する":"結婚","洗濯する":"洗濯","大丈夫":"だいじょうぶ"
};
const n5Key = w => N5_VOCAB.has(w) ? w : (N5_ALIAS[w] && N5_VOCAB.has(N5_ALIAS[w]) ? N5_ALIAS[w] : null);
