// Kanji in the story that are not on the N5 list. My own short glosses.
// Format: kanji|on readings|kun readings|meaning|level (N4, N3, N2, N1 or "judo" for rarer kanji)
const KANJI_EXTRA_SRC = `
家|カ・ケ|いえ・うち|house, home|N4
族|ゾク|—|family, tribe|N4
姉|シ|あね|older sister|N4
員|イン|—|member, staff|N4
英|エイ|—|England; English|N4
場|ジョウ|ば|place|N4
柔|ジュウ|やわ.らかい|soft, gentle|N2
田|デン|た|rice field|N4
願|ガン|ねが.う|wish, request|N3
誕|タン|—|birth|N3
歳|サイ|—|years old|N3
仕|シ|つか.える|serve; do|N4
事|ジ|こと|thing, matter|N4
服|フク|—|clothes|N3
背|ハイ|せ・せい|back; height|N3
広|コウ|ひろ.い|wide|N4
茶|チャ・サ|—|tea; brown|N4
色|ショク・シキ|いろ|colour|N4
伯|ハク|—|uncle/aunt (older than parent)|N1
警|ケイ|—|warn, guard|N3
官|カン|—|official|N3
交|コウ|ま.じる|cross, mix|N3
番|バン|—|number; turn; guard|N3
屋|オク|や|shop; roof|N4
隣|リン|となり|next door|N3
奥|オウ|おく|inner part; wife (奥さん)|N3
帯|タイ|おび|belt, sash|N3
黒|コク|くろ・くろ.い|black|N4
地|チ・ジ|—|ground, earth|N4
図|ズ・ト|—|map, drawing|N4
朝|チョウ|あさ|morning|N4
起|キ|お.きる|get up|N4
牛|ギュウ|うし|cow|N4
乳|ニュウ|ちち|milk|N3
歩|ホ|ある.く|walk|N4
勉|ベン|—|effort|N4
強|キョウ|つよ.い|strong|N4
昼|チュウ|ひる|noon, daytime|N4
館|カン|—|building, hall|N4
帰|キ|かえ.る|return home|N4
夜|ヤ|よる|night|N4
宿|シュク|やど|lodging|N3
題|ダイ|—|topic, title|N4
寝|シン|ね.る|sleep|N3
浴|ヨク|あ.びる|bathe|N2
着|チャク|き.る・つ.く|wear; arrive|N3
靴|カ|くつ|shoe|N2
冬|トウ|ふゆ|winter|N4
差|サ|さ.す|difference; hold up (umbrella)|N3
点|テン|—|point, dot|N3
渡|ト|わた.る・わた.す|cross; hand over|N3
鉄|テツ|—|iron|N4
教|キョウ|おし.える|teach|N4
室|シツ|—|room|N4
階|カイ|—|floor, storey|N3
段|ダン|—|step|N3
使|シ|つか.う|use|N4
漢|カン|—|China (old); Han|N4
字|ジ|あざ|character, letter|N4
作|サク・サ|つく.る|make|N4
文|ブン|ふみ|writing, sentence|N4
習|シュウ|なら.う|learn|N4
紙|シ|かみ|paper|N3
堂|ドウ|—|hall|N4
夕|セキ|ゆう|evening|N4
方|ホウ|かた|direction; person|N4
飯|ハン|めし|cooked rice, meal|N4
晩|バン|—|evening|N3
昨|サク|—|previous|N3
畳|ジョウ|たたみ|tatami mat|N1
写|シャ|うつ.す|copy, photograph|N4
真|シン|ま|true|N4
嘉|カ|よ.い|praise (name)|judo
納|ノウ|おさ.める|store, settle (name)|N2
治|ジ・チ|おさ.める|govern, heal|N2
郎|ロウ|—|son, man (in names)|N2
声|セイ|こえ|voice|N3
建|ケン|た.てる|build|N4
物|ブツ・モツ|もの|thing|N4
門|モン|かど|gate|N2
横|オウ|よこ|side, beside|N3
戸|コ|と|door|N3
廊|ロウ|—|corridor|N1
洗|セン|あら.う|wash|N4
向|コウ|む.く・む.こう|face; beyond|N3
縦|ジュウ|たて|vertical|N2
角|カク|かど・つの|corner; horn|N3
瓶|ビン|—|bottle, vase|N1
箱|ソウ|はこ|box|N3
絵|カイ・エ|—|picture|N3
号|ゴウ|—|number|N3
庭|テイ|にわ|garden|N3
池|チ|いけ|pond|N3
丸|ガン|まる・まる.い|round, circle|N3
橋|キョウ|はし|bridge|N3
辺|ヘン|あた.り|area, vicinity|N3
練|レン|ね.る|practise, refine|N3
持|ジ|も.つ|hold, have|N4
受|ジュ|う.ける|receive|N3
身|シン|み|body|N3
切|セツ|き.る|cut|N4
頭|トウ・ズ|あたま|head|N4
痛|ツウ|いた.い|painful|N3
疲|ヒ|つか.れる|tired|N2
楽|ガク・ラク|たの.しい|fun; music; ease|N4
荷|カ|に|load, luggage|N3
置|チ|お.く|put|N3
締|テイ|し.める|tighten, tie|N1
並|ヘイ|なら.ぶ・なら.べる|line up|N3
暑|ショ|あつ.い|hot (weather)|N4
窓|ソウ|まど|window|N3
開|カイ|あ.く・あ.ける・ひら.く|open|N4
涼|リョウ|すず.しい|cool|N2
風|フウ|かぜ|wind|N4
吹|スイ|ふ.く|blow|N2
度|ド|たび|degree; times|N3
消|ショウ|け.す・き.える|erase; go out|N3
閉|ヘイ|し.める・し.まる|close|N3
住|ジュウ|す.む|live, reside|N4
脱|ダツ|ぬ.ぐ|take off|N2
自|ジ|みずか.ら|self|N4
好|コウ|す.き|like|N4
喫|キツ|—|consume (喫茶 = café)|N2
冷|レイ|つめ.たい・ひ.える|cold|N3
映|エイ|うつ.る|reflect, project|N4
画|ガ・カク|—|picture; stroke|N4
赤|セキ|あか・あか.い|red|N4
緑|リョク|みどり|green|N2
厚|コウ|あつ.い|thick|N2
暖|ダン|あたた.かい|warm|N2
黄|コウ・オウ|き|yellow|N3
嫌|ケン|いや・きら.い|dislike|N2
丈|ジョウ|たけ|length; sturdy (丈夫)|N1
夫|フ|おっと|husband; man|N3
派|ハ|—|faction; splendid (立派)|N2
結|ケツ|むす.ぶ|tie, join|N3
構|コウ|かま.う|structure; fine (結構)|N3
封|フウ|—|seal|N1
筒|トウ|つつ|tube|N1
筆|ヒツ|ふで|brush, pen|N3
明|メイ|あか.るい|bright|N4
葉|ヨウ|は|leaf|N3
飴|イ|あめ|candy|judo
甘|カン|あま.い|sweet|N2
薄|ハク|うす.い|thin, weak|N2
温|オン|あたた.かい・ぬる.い|warm|N2
重|ジュウ|おも.い|heavy|N4
皿|—|さら|plate|N2
菓|カ|—|sweets|N2
零|レイ|—|zero|N1
始|シ|はじ.める・はじ.まる|begin|N4
青|セイ|あお・あお.い|blue|N4
雲|ウン|くも|cloud|N3
京|キョウ|—|capital|N4
匹|ヒツ|ひき|counter for small animals|N3
寒|カン|さむ.い|cold (weather)|N4
遠|エン|とお.い|far|N4
降|コウ|ふ.る・お.りる|fall (rain); get off|N3
海|カイ|うみ|sea|N4
静|セイ|しず.か|quiet|N3
曇|ドン|くも.る|cloudy|N1
晴|セイ|は.れる|clear up|N3
動|ドウ|うご.く|move|N4
次|ジ|つぎ|next|N3
曲|キョク|ま.がる|bend; tune|N3
村|ソン|むら|village|N3
止|シ|と.まる・と.める|stop|N4
登|トウ・ト|のぼ.る|climb|N3
細|サイ|ほそ.い|thin, narrow|N2
太|タイ|ふと.い|fat, thick|N3
咲|—|さ.く|bloom|N2
鳥|チョウ|とり|bird|N4
鳴|メイ|な.く|cry, sing (animals)|N2
飛|ヒ|と.ぶ|fly|N3
撮|サツ|と.る|take (a photo)|N2
侍|ジ|さむらい|samurai|N1
刀|トウ|かたな|sword|N2
戦|セン|たたか.う|war, fight|N3
相|ソウ|あい|mutual; partner|N3
投|トウ|な.げる|throw|N3
押|オウ|お.す・お.さえる|push; hold down|N3
技|ギ|わざ|technique|N2
術|ジュツ|—|art, skill|N2
意|イ|—|mind, meaning|N4
味|ミ|あじ|taste|N4
江|コウ|え|inlet (江戸 = Edo)|N1
代|ダイ|か.わる|generation; era|N4
終|シュウ|お.わる|end|N4
危|キ|あぶ.ない|dangerous|N2
思|シ|おも.う|think|N4
昔|セキ|むかし|long ago|N3
同|ドウ|おな.じ|same|N4
引|イン|ひ.く|pull|N4
辞|ジ|や.める|word; resign (辞書 = dictionary)|N2
体|タイ|からだ|body|N4
弱|ジャク|よわ.い|weak|N4
徒|ト|—|on foot; pupil (生徒)|N2
最|サイ|もっと.も|most|N3
初|ショ|はじ.め|first|N3
福|フク|—|good fortune|N2
之|シ|の|(old particle, in names)|judo
助|ジョ|たす.ける|help|N3
神|シン|かみ|god, spirit|N3
楊|ヨウ|やなぎ|willow (name)|judo
流|リュウ|なが.れる|flow; school, style|N3
倒|トウ|たお.れる・たお.す|fall over; topple|N2
考|コウ|かんが.える|think|N4
武|ブ|—|martial, military|N2
寺|ジ|てら|temple|N4
講|コウ|—|lecture|N2
付|フ|つ.ける|attach|N3
勤|キン|つと.める|work for|N3
婚|コン|—|marriage|N3
回|カイ|まわ.る・まわ.す|times; turn|N3
有|ユウ|あ.る|have, exist|N4
当|トウ|あ.たる|hit; right (本当)|N3
面|メン|おもて|face; surface|N3
崩|ホウ|くず.す|break down|N1
悪|アク|わる.い|bad|N4
力|リョク|ちから|power|N4
剛|ゴウ|—|hard, strong|judo
制|セイ|—|control, system|N2
精|セイ|—|spirit, energy|N2
善|ゼン|よ.い|good, virtue|N2
用|ヨウ|もち.いる|use|N4
他|タ|ほか|other|N3
共|キョウ|とも|together|N3
栄|エイ|さか.える|prosper|N2
章|ショウ|—|chapter|N2
全|ゼン|まった.く|whole, all|N3
部|ブ|—|part, section|N3
固|コ|かた.い・かた.める|hard; fix in place|N2
違|イ|ちが.う|differ|N3
掛|カ|か.ける・か.かる|hang; take (time)|N1
順|ジュン|—|order, sequence|N2
負|フ|ま.ける・お.う|lose; carry|N3
乗|ジョウ|の.る・の.せる|ride; load onto|N3
肩|ケン|かた|shoulder|N2
落|ラク|お.ちる・お.とす|fall; drop|N3
腰|ヨウ|こし|hips, lower back|N2
払|フツ|はら.う|sweep; pay|N3
刈|—|か.る|reap, cut (grass)|N1
内|ナイ|うち|inside|N3
側|ソク|がわ|side|N3
股|コ|また|thigh, crotch|N1
試|シ|ため.す|test, try|N4
合|ゴウ|あ.う|fit, match|N3
巴|ハ|ともえ|swirl (comma pattern)|judo
抑|ヨク|おさ.える|hold down|N1
込|—|こ.む|go into, crowd|N3
絞|コウ|し.める|strangle, wring|N1
関|カン|せき|barrier; relation|N3
節|セツ|ふし|joint; season|N2
秒|ビョウ|—|second (time)|N3
袈|ケ|—|(Buddhist robe, 袈裟)|judo
裟|サ|—|(Buddhist robe, 袈裟)|judo
座|ザ|すわ.る|sit|N2
首|シュ|くび|neck|N3
腕|ワン|うで|arm|N2
胸|キョウ|むね|chest|N2
両|リョウ|—|both|N3
裸|ラ|はだか|naked|N1
送|ソウ|おく.る|send|N4
襟|キン|えり|collar, lapel|judo
挫|ザ|ひし.ぐ|crush, sprain|judo
伸|シン|の.ばす|stretch|N2
緘|カン|から.む|bind, seal (腕緘)|judo
選|セン|えら.ぶ|choose|N3
勝|ショウ|か.つ|win|N3
郷|ゴウ・キョウ|さと|hometown (西郷)|N1
委|イ|—|entrust, committee|N2
船|セン|ふね|ship|N4
亡|ボウ|な.くなる|die, pass away|N2
競|キョウ|きそ.う|compete|N2
世|セイ・セ|よ|world; generation|N4
界|カイ|—|world, boundary|N4
夢|ム|ゆめ|dream|N3
変|ヘン|か.わる|change; strange|N3
走|ソウ|はし.る|run|N4
軽|ケイ|かる.い|light (weight)|N4
困|コン|こま.る|be in trouble|N3
砂|サ|すな|sand|N2
糖|トウ|—|sugar|N2
醬|ショウ|—|soy sauce (醬油)|judo
油|ユ|あぶら|oil|N3
辛|シン|から.い|spicy; hard|N2
無|ム・ブ|な.い|nothing, without|N3
頼|ライ|たの.む|request, rely|N3
誰|スイ|だれ|who|N2
故|コ|—|reason; late (deceased)|N2
傘|サン|かさ|umbrella|N2
勢|セイ|いきお.い|force; crowd (大勢)|N2
煩|ハン|うるさ.い・わずら.う|noisy; trouble|N1
貼|チョウ|は.る|stick, paste|N1
丁|チョウ|—|exactly (丁度); block|N2
顔|ガン|かお|face|N3
再|サイ|ふたた.び|again|N3
石|セキ|いし|stone|N3
鹼|ケン|—|soap (石鹼)|judo
康|コウ|—|health, peace (健康); in the name 康生|N3
吸|キュウ|す.う|suck, smoke|N2
灰|カイ|はい|ash|N1
弾|ダン|ひ.く・たま|play (instrument); bullet|N2
歌|カ|うた・うた.う|song, sing|N4
夏|カ|なつ|summer|N4
`;
const KANJI_EXTRA = new Map();
KANJI_EXTRA_SRC.trim().split("\n").forEach(l => {
  const [k, on, kun, m, lv] = l.split("|");
  KANJI_EXTRA.set(k, [k, on, kun, m, lv]);
});
