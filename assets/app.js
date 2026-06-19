const SUBJECTS = [
  { id: "japanese", label: "国語", icon: "文" },
  { id: "math", label: "算数", icon: "数" },
  { id: "science", label: "理科", icon: "理" },
  { id: "social", label: "社会", icon: "社" },
  { id: "english", label: "英語", icon: "英" },
];

const SUBJECT_LABELS = Object.fromEntries(SUBJECTS.map((item) => [item.id, item.label]));
const STORAGE_KEY = "yonroku-study-nav-v1";
const PRACTICE_SUBJECTS = ["japanese", "math", "science", "social"];
let memorySave = null;

const seedProblems = [
  {
    id: "g1-japanese-who",
    grade: 1,
    subject: "japanese",
    unit: "ぶんを読む",
    title: "だれ・どこ・なに",
    text: "「ねこが にわで あそぶ。」だれが、どこで、なにをしていますか。",
    diagram: "sentence",
    keywords: ["ねこ", "にわ", "あそぶ"],
    steps: ["だれが出てくるか見る", "場所を丸でかこむ", "したことを絵にする"],
    answer: "だれ: ねこ / どこ: にわ / なに: あそぶ",
    memory: [
      { icon: "だれ", title: "主人公", note: "文のはじめにいることが多い" },
      { icon: "どこ", title: "場所", note: "いる場所を先に探す" },
    ],
    data: {
      actors: ["ねこ"],
      places: ["にわ"],
      actions: ["あそぶ"],
    },
  },
  {
    id: "g1-math-add",
    grade: 1,
    subject: "math",
    unit: "たし算",
    title: "あわせていくつ",
    text: "赤い花が3本、黄色い花が2本あります。あわせて何本ですか。",
    diagram: "numberline",
    keywords: ["3本", "2本", "あわせて"],
    steps: ["はじめの数を置く", "ふえた数を右へ進む", "最後の数を答えにする"],
    answer: "5本",
    memory: [
      { icon: "+", title: "あわせる", note: "ふえる話は右へ進む" },
      { icon: "5", title: "最後の数", note: "止まった場所が答え" },
    ],
    data: {
      numbers: [3, 2],
      labels: ["赤い花", "黄色い花"],
      unit: "本",
    },
  },
  {
    id: "g1-science-plant",
    grade: 1,
    subject: "science",
    unit: "生きもの",
    title: "あさがおのじゅんばん",
    text: "あさがおは、たね、芽、葉、花の順に育ちます。絵の順番を言いましょう。",
    diagram: "flow",
    keywords: ["たね", "芽", "葉", "花"],
    steps: ["小さいものから見る", "育つ順に矢印でつなぐ", "最後に花がさく"],
    answer: "たね → 芽 → 葉 → 花",
    memory: [
      { icon: "1", title: "たね", note: "土に入るはじめ" },
      { icon: "4", title: "花", note: "さいごに目立つ" },
    ],
    data: {
      nodes: ["たね", "芽", "葉", "花"],
    },
  },
  {
    id: "g1-social-town",
    grade: 1,
    subject: "social",
    unit: "くらし",
    title: "学校のまわり",
    text: "学校の東に公園、西に駅があります。学校から見た場所を図でたしかめましょう。",
    diagram: "map",
    keywords: ["学校", "東", "公園", "西", "駅"],
    steps: ["まん中に学校を置く", "東は右、西は左を見る", "場所の名前を書く"],
    answer: "東: 公園 / 西: 駅",
    memory: [
      { icon: "東", title: "東", note: "地図では右に置くことが多い" },
      { icon: "西", title: "西", note: "地図では左に置くことが多い" },
    ],
    data: {
      center: "学校",
      north: "川",
      east: "公園",
      south: "家",
      west: "駅",
    },
  },
  {
    id: "g2-japanese-order",
    grade: 2,
    subject: "japanese",
    unit: "できごと",
    title: "じゅんばん",
    text: "「朝、パンを食べた。つぎに学校へ行った。帰ってから宿題をした。」できごとの順番をならべましょう。",
    diagram: "flow",
    keywords: ["朝", "つぎに", "帰ってから"],
    steps: ["時間を表す言葉を探す", "早い順にカードを置く", "矢印でつなぐ"],
    answer: "パンを食べた → 学校へ行った → 宿題をした",
    memory: [
      { icon: "朝", title: "時間の言葉", note: "順番の目印になる" },
      { icon: "→", title: "ならべる", note: "早いものから左へ" },
    ],
    data: {
      nodes: ["パンを食べた", "学校へ行った", "宿題をした"],
    },
  },
  {
    id: "g2-math-groups",
    grade: 2,
    subject: "math",
    unit: "かけ算",
    title: "同じ数のまとまり",
    text: "1皿にりんごが4こあります。3皿では何こですか。",
    diagram: "groups",
    keywords: ["4こ", "3皿", "同じ数"],
    steps: ["1つのまとまりの数を見る", "まとまりが何こあるか数える", "同じ数をたす"],
    answer: "12こ",
    memory: [
      { icon: "×", title: "同じまとまり", note: "4こが3つで4×3" },
      { icon: "皿", title: "まとまり", note: "皿の数だけくり返す" },
    ],
    data: {
      groupCount: 3,
      itemCount: 4,
      groupLabel: "皿",
      itemLabel: "りんご",
    },
  },
  {
    id: "g2-science-season",
    grade: 2,
    subject: "science",
    unit: "季節",
    title: "季節と生きもの",
    text: "春はつぼみ、夏は花、秋は実、冬は休みます。季節の変化を見ましょう。",
    diagram: "cycle",
    keywords: ["春", "夏", "秋", "冬"],
    steps: ["季節を円に置く", "生きものの様子をそえる", "また春にもどる"],
    answer: "春: つぼみ / 夏: 花 / 秋: 実 / 冬: 休み",
    memory: [
      { icon: "春", title: "はじまり", note: "あたたかくなって動き出す" },
      { icon: "冬", title: "休み", note: "寒い間はゆっくり" },
    ],
    data: {
      nodes: ["春: つぼみ", "夏: 花", "秋: 実", "冬: 休み"],
    },
  },
  {
    id: "g2-social-facility",
    grade: 2,
    subject: "social",
    unit: "まち",
    title: "まちのしせつ",
    text: "図書館は本を借りる場所、交番は安全を守る場所です。役目で分けましょう。",
    diagram: "classify",
    keywords: ["図書館", "交番", "役目"],
    steps: ["場所の名前をカードにする", "何をする場所か見る", "似た役目で分ける"],
    answer: "図書館: 本 / 交番: 安全",
    memory: [
      { icon: "本", title: "図書館", note: "調べる・借りる" },
      { icon: "守", title: "交番", note: "安全を守る" },
    ],
    data: {
      groups: [
        { title: "学ぶ", items: ["図書館", "学校"] },
        { title: "守る", items: ["交番", "消防署"] },
      ],
    },
  },
  {
    id: "g3-japanese-paragraph",
    grade: 3,
    subject: "japanese",
    unit: "段落",
    title: "はじめ・中・おわり",
    text: "説明文を、はじめ・中・おわりに分けます。中心になる話はどこにありますか。",
    diagram: "structure",
    keywords: ["はじめ", "中", "おわり", "中心"],
    steps: ["話題を出す場所を見る", "くわしい説明を探す", "まとめの文を見つける"],
    answer: "中心になる話は中にあることが多い",
    memory: [
      { icon: "始", title: "はじめ", note: "話題を出す" },
      { icon: "中", title: "中", note: "くわしく説明する" },
    ],
    data: {
      parts: [
        { title: "はじめ", text: "話題" },
        { title: "中", text: "くわしい説明" },
        { title: "おわり", text: "まとめ" },
      ],
    },
  },
  {
    id: "g3-math-division",
    grade: 3,
    subject: "math",
    unit: "わり算",
    title: "同じ数に分ける",
    text: "24このクッキーを4人で同じ数ずつ分けます。1人分は何こですか。",
    diagram: "bar",
    keywords: ["24こ", "4人", "同じ数ずつ"],
    steps: ["全部の数を見る", "分ける人数を見る", "同じ長さに区切る"],
    answer: "6こ",
    memory: [
      { icon: "÷", title: "同じに分ける", note: "24を4つに分ける" },
      { icon: "1人", title: "1つ分", note: "1区切りが答え" },
    ],
    data: {
      total: 24,
      parts: 4,
      labels: ["1人目", "2人目", "3人目", "4人目"],
      unit: "こ",
    },
  },
  {
    id: "g3-science-shadow",
    grade: 3,
    subject: "science",
    unit: "太陽とかげ",
    title: "かげの向き",
    text: "太陽が東にある朝、かげは反対の西にできます。向きを図で見ましょう。",
    diagram: "map",
    keywords: ["太陽", "東", "かげ", "西"],
    steps: ["太陽の場所を見る", "反対側を探す", "かげの向きを書く"],
    answer: "かげは西にできる",
    memory: [
      { icon: "光", title: "太陽", note: "光が来る向き" },
      { icon: "影", title: "かげ", note: "光と反対にのびる" },
    ],
    data: {
      center: "人",
      east: "太陽",
      west: "かげ",
      north: "北",
      south: "南",
    },
  },
  {
    id: "g3-social-shop",
    grade: 3,
    subject: "social",
    unit: "店の仕事",
    title: "商品が届くまで",
    text: "野菜は農家、運ぶ人、店を通って家に届きます。順番を図にしましょう。",
    diagram: "flow",
    keywords: ["農家", "運ぶ人", "店", "家"],
    steps: ["作る人を左に置く", "運ぶ仕事を真ん中に置く", "買う人まで矢印でつなぐ"],
    answer: "農家 → 運ぶ人 → 店 → 家",
    memory: [
      { icon: "作", title: "農家", note: "野菜を作る" },
      { icon: "店", title: "店", note: "売る場所" },
    ],
    data: {
      nodes: ["農家", "運ぶ人", "店", "家"],
    },
  },
  {
    id: "g4-japanese-connective",
    grade: 4,
    subject: "japanese",
    unit: "接続語",
    title: "だから・しかし",
    text: "「雨がふった。だから、試合は中止になった。」二つの文の関係を答えましょう。",
    diagram: "cause",
    keywords: ["雨", "だから", "中止"],
    steps: ["前の文を原因として見る", "接続語の意味を見る", "後ろの文を結果にする"],
    answer: "原因と結果の関係",
    memory: [
      { icon: "因", title: "原因", note: "なぜ起きたか" },
      { icon: "果", title: "結果", note: "どうなったか" },
    ],
    data: {
      cause: "雨がふった",
      connector: "だから",
      effect: "試合は中止",
    },
  },
  {
    id: "g4-math-area",
    grade: 4,
    subject: "math",
    unit: "面積",
    title: "長方形の面積",
    text: "たて4cm、横6cmの長方形の面積は何平方cmですか。",
    diagram: "area",
    keywords: ["たて4cm", "横6cm", "面積"],
    steps: ["たての長さを見る", "横の長さを見る", "たて×横で求める"],
    answer: "24平方cm",
    memory: [
      { icon: "縦", title: "たて", note: "上から下の長さ" },
      { icon: "横", title: "よこ", note: "左から右の長さ" },
    ],
    data: {
      width: 6,
      height: 4,
      unit: "cm",
    },
  },
  {
    id: "g4-science-water",
    grade: 4,
    subject: "science",
    unit: "水のすがた",
    title: "水のじゅんかん",
    text: "水は海から蒸発し、雲になり、雨として地上にもどります。",
    diagram: "cycle",
    keywords: ["蒸発", "雲", "雨", "海"],
    steps: ["水の出発点を見る", "空へ上がる変化を見る", "雨で地上にもどる"],
    answer: "海 → 蒸発 → 雲 → 雨 → 海",
    memory: [
      { icon: "蒸", title: "蒸発", note: "水が空気中へ出る" },
      { icon: "雨", title: "雨", note: "地上にもどる" },
    ],
    data: {
      nodes: ["海", "蒸発", "雲", "雨"],
    },
  },
  {
    id: "g4-social-prefecture",
    grade: 4,
    subject: "social",
    unit: "都道府県",
    title: "都道府県の位置",
    text: "北海道は日本の北にあります。沖縄県は南西にあります。位置で覚えましょう。",
    diagram: "map",
    keywords: ["北海道", "北", "沖縄県", "南西"],
    steps: ["日本地図の上を北にする", "北海道を上に置く", "沖縄県を左下に置く"],
    answer: "北海道: 北 / 沖縄県: 南西",
    memory: [
      { icon: "北", title: "北海道", note: "日本の北" },
      { icon: "南", title: "沖縄県", note: "日本の南西" },
    ],
    data: {
      center: "日本",
      north: "北海道",
      east: "太平洋",
      south: "九州",
      west: "日本海",
      southwest: "沖縄県",
    },
  },
  {
    id: "g5-japanese-main",
    grade: 5,
    subject: "japanese",
    unit: "要旨",
    title: "筆者の考え",
    text: "説明文では、事実と筆者の考えを分けて読むと要旨が見つかります。",
    diagram: "classify",
    keywords: ["事実", "考え", "要旨"],
    steps: ["数字やできごとを事実に置く", "思う・考えるを筆者の考えに置く", "考えを短くまとめる"],
    answer: "事実と考えを分けて、筆者の考えをまとめる",
    memory: [
      { icon: "事", title: "事実", note: "本当にあったこと" },
      { icon: "考", title: "考え", note: "筆者が伝えたいこと" },
    ],
    data: {
      groups: [
        { title: "事実", items: ["数字", "できごと", "観察"] },
        { title: "考え", items: ["思う", "大切だ", "伝えたい"] },
      ],
    },
  },
  {
    id: "g5-math-average",
    grade: 5,
    subject: "math",
    unit: "平均",
    title: "平均",
    text: "テストの点が80点、90点、70点でした。平均は何点ですか。",
    diagram: "bar",
    keywords: ["80点", "90点", "70点", "平均"],
    steps: ["全部の点をたす", "人数で分ける", "同じ高さにならす"],
    answer: "80点",
    memory: [
      { icon: "平", title: "平均", note: "ならした数" },
      { icon: "÷", title: "分ける", note: "合計を数の個数で割る" },
    ],
    data: {
      values: [80, 90, 70],
      average: 80,
      unit: "点",
    },
  },
  {
    id: "g5-science-flower",
    grade: 5,
    subject: "science",
    unit: "植物",
    title: "受粉",
    text: "花粉がおしべからめしべにつくことを受粉といいます。実ができる流れを見ましょう。",
    diagram: "flow",
    keywords: ["花粉", "おしべ", "めしべ", "受粉", "実"],
    steps: ["花粉の出発点を見る", "めしべにつく絵にする", "実ができる結果につなぐ"],
    answer: "おしべの花粉 → めしべにつく → 受粉 → 実",
    memory: [
      { icon: "花", title: "花粉", note: "おしべから出る" },
      { icon: "実", title: "実", note: "受粉のあとにできる" },
    ],
    data: {
      nodes: ["おしべ", "花粉", "めしべ", "受粉", "実"],
    },
  },
  {
    id: "g5-social-rice",
    grade: 5,
    subject: "social",
    unit: "農業",
    title: "米づくり",
    text: "米は、田おこし、田植え、育てる、収穫、出荷の流れで私たちに届きます。",
    diagram: "flow",
    keywords: ["田おこし", "田植え", "収穫", "出荷"],
    steps: ["はじめの作業を見る", "育てる期間を真ん中に置く", "出荷まで矢印でつなぐ"],
    answer: "田おこし → 田植え → 育てる → 収穫 → 出荷",
    memory: [
      { icon: "田", title: "田植え", note: "苗を植える" },
      { icon: "収", title: "収穫", note: "育った米をとる" },
    ],
    data: {
      nodes: ["田おこし", "田植え", "育てる", "収穫", "出荷"],
    },
  },
  {
    id: "g6-japanese-opinion",
    grade: 6,
    subject: "japanese",
    unit: "意見文",
    title: "主張と理由",
    text: "意見文では、主張、理由、例を分けると筆者の考えが見えます。",
    diagram: "structure",
    keywords: ["主張", "理由", "例"],
    steps: ["いちばん言いたいことを上に置く", "なぜならを理由に置く", "たとえばを例に置く"],
    answer: "主張を支えるものが理由と例",
    memory: [
      { icon: "主", title: "主張", note: "いちばん言いたいこと" },
      { icon: "例", title: "例", note: "わかりやすくする材料" },
    ],
    data: {
      parts: [
        { title: "主張", text: "言いたいこと" },
        { title: "理由", text: "なぜなら" },
        { title: "例", text: "たとえば" },
      ],
    },
  },
  {
    id: "g6-math-speed",
    grade: 6,
    subject: "math",
    unit: "速さ",
    title: "速さ",
    text: "120kmを3時間で進みました。時速は何kmですか。",
    diagram: "rate",
    keywords: ["120km", "3時間", "時速"],
    steps: ["道のりを見る", "時間を見る", "道のり÷時間で1時間分を求める"],
    answer: "時速40km",
    memory: [
      { icon: "道", title: "道のり", note: "進んだ長さ" },
      { icon: "時", title: "時間", note: "かかった時間" },
    ],
    data: {
      distance: 120,
      time: 3,
      speed: 40,
      unit: "km",
    },
  },
  {
    id: "g6-science-moon",
    grade: 6,
    subject: "science",
    unit: "月と太陽",
    title: "月の見え方",
    text: "月は太陽の光を反射して光って見えます。太陽、地球、月の位置を図で見ましょう。",
    diagram: "orbit",
    keywords: ["太陽", "地球", "月", "反射"],
    steps: ["太陽を光のもとにする", "地球の近くに月を置く", "光が月に当たる向きを見る"],
    answer: "月は太陽の光を反射して見える",
    memory: [
      { icon: "太", title: "太陽", note: "光を出す" },
      { icon: "月", title: "月", note: "光を反射する" },
    ],
    data: {},
  },
  {
    id: "g6-social-history",
    grade: 6,
    subject: "social",
    unit: "歴史",
    title: "時代の流れ",
    text: "縄文、弥生、古墳、奈良、平安、鎌倉の順に時代が進みます。",
    diagram: "timeline",
    keywords: ["縄文", "弥生", "古墳", "奈良", "平安", "鎌倉"],
    steps: ["古い時代を左に置く", "順番に矢印でつなぐ", "名前を声に出して読む"],
    answer: "縄文 → 弥生 → 古墳 → 奈良 → 平安 → 鎌倉",
    memory: [
      { icon: "縄", title: "縄文", note: "土器の時代" },
      { icon: "鎌", title: "鎌倉", note: "武士の政治" },
    ],
    data: {
      events: ["縄文", "弥生", "古墳", "奈良", "平安", "鎌倉"],
    },
  },
  {
    id: "g1-english-colors",
    grade: 1,
    subject: "english",
    unit: "英語",
    title: "色をえらぶ",
    text: "red は赤、blue は青です。色のことばを絵といっしょに覚えましょう。",
    diagram: "classify",
    keywords: ["red", "blue", "赤", "青"],
    steps: ["英語の音を聞くつもりで読む", "色の絵と同じ箱に入れる", "red、blue と声に出す"],
    answer: "red: 赤 / blue: 青",
    memory: [
      { icon: "赤", title: "red", note: "赤い色" },
      { icon: "青", title: "blue", note: "青い色" },
    ],
    data: {
      groups: [
        { title: "red", items: ["赤", "りんご"] },
        { title: "blue", items: ["青", "空"] },
      ],
    },
  },
  {
    id: "g2-english-animals",
    grade: 2,
    subject: "english",
    unit: "英語",
    title: "どうぶつの名前",
    text: "dog は犬、cat はねこです。どうぶつの名前を絵で分けましょう。",
    diagram: "classify",
    keywords: ["dog", "cat", "犬", "ねこ"],
    steps: ["英語のことばを見る", "日本語の意味を横に置く", "声に出して読む"],
    answer: "dog: 犬 / cat: ねこ",
    memory: [
      { icon: "犬", title: "dog", note: "犬のこと" },
      { icon: "猫", title: "cat", note: "ねこのこと" },
    ],
    data: {
      groups: [
        { title: "dog", items: ["犬", "わんわん"] },
        { title: "cat", items: ["ねこ", "にゃあ"] },
      ],
    },
  },
  {
    id: "g3-english-feelings",
    grade: 3,
    subject: "english",
    unit: "英語",
    title: "気もちを言う",
    text: "I am happy. は「うれしい」です。気もちを表す英語を分けましょう。",
    diagram: "classify",
    keywords: ["happy", "hungry", "うれしい", "おなかがすいた"],
    steps: ["I am のあとを見る", "気もちのことばを探す", "絵とことばをセットにする"],
    answer: "happy: うれしい / hungry: おなかがすいた",
    memory: [
      { icon: "嬉", title: "happy", note: "うれしい" },
      { icon: "腹", title: "hungry", note: "おなかがすいた" },
    ],
    data: {
      groups: [
        { title: "happy", items: ["うれしい", "にこにこ"] },
        { title: "hungry", items: ["おなか", "ごはん"] },
      ],
    },
  },
  {
    id: "g5-english-days",
    grade: 5,
    subject: "english",
    unit: "英語",
    title: "曜日を順番にする",
    text: "Monday, Tuesday, Wednesday は月曜、火曜、水曜です。曜日を順番に並べましょう。",
    diagram: "flow",
    keywords: ["Monday", "Tuesday", "Wednesday", "曜日"],
    steps: ["Monday をはじめに置く", "Tuesday をつぎに置く", "Wednesday へ矢印でつなぐ"],
    answer: "Monday → Tuesday → Wednesday",
    memory: [
      { icon: "Mon", title: "Monday", note: "月曜日" },
      { icon: "Tue", title: "Tuesday", note: "火曜日" },
    ],
    data: {
      nodes: ["Monday", "Tuesday", "Wednesday"],
    },
  },
  {
    id: "g6-english-question",
    grade: 6,
    subject: "english",
    unit: "英語",
    title: "好きなものをたずねる",
    text: "What sport do you like? は「どのスポーツが好きですか」です。質問の形を分けましょう。",
    diagram: "sentence",
    keywords: ["What", "sport", "do you like", "好き"],
    steps: ["What は何を聞く合図と見る", "sport は聞きたいもの", "do you like で好きかたずねる"],
    answer: "どのスポーツが好きですか。",
    memory: [
      { icon: "What", title: "What", note: "何を聞く" },
      { icon: "like", title: "like", note: "好き" },
    ],
    data: {
      actors: ["you"],
      places: ["sport"],
      actions: ["like?"],
    },
  },
];

const focusProblems = [
  {
    id: "g4-math-clock",
    grade: 4,
    subject: "math",
    unit: "戻り学習: 時計",
    title: "時計を読む",
    text: "時計の長い針が6、短い針が3と4の間にあります。何時何分ですか。",
    diagram: "clock",
    keywords: ["長い針", "6", "短い針", "3と4の間"],
    steps: ["長い針を先に見る", "6は30分と読む", "短い針は3を少し過ぎていると見る"],
    answer: "3時30分",
    reframe: ["「半」と言われたら30分", "長い針が12ならちょうど", "短い針だけで決めない"],
    memory: [
      { icon: "長", title: "長い針", note: "分を教える" },
      { icon: "短", title: "短い針", note: "時を教える" },
    ],
    data: {
      hour: 3,
      minute: 30,
    },
  },
  {
    id: "g4-math-angle",
    grade: 4,
    subject: "math",
    unit: "角度",
    title: "分度器で角度を読む",
    text: "分度器の中心を角の頂点に合わせ、0度の線を下の辺に合わせます。もう一方の辺が70度をさしています。角度は何度ですか。",
    diagram: "angle",
    keywords: ["中心", "0度", "もう一方の辺", "70度"],
    steps: ["分度器の中心を頂点に合わせる", "0度の線を角の片方に合わせる", "もう一方の線がさす数字を読む"],
    answer: "70度",
    reframe: ["右から読むか左から読むかを0度で決める", "角の開きだけを見る", "大きい数字に飛びつかない"],
    memory: [
      { icon: "中", title: "中心", note: "頂点にぴったり合わせる" },
      { icon: "0", title: "0度", note: "読む向きを決める" },
    ],
    data: {
      angle: 70,
    },
  },
  {
    id: "g4-math-kuku",
    grade: 4,
    subject: "math",
    unit: "戻り学習: 九九",
    title: "7の段をまとまりで見る",
    text: "7こ入りの袋が6袋あります。全部で何こですか。",
    diagram: "groups",
    keywords: ["7こ", "6袋", "全部"],
    steps: ["1袋の数を見る", "袋が何こあるか見る", "7を6回分として考える"],
    answer: "42こ",
    reframe: ["7×6でも6×7でも答えは42", "袋の数と中身の数を分ける", "全部はかけ算かたし算で見る"],
    memory: [
      { icon: "7", title: "7の段", note: "7ずつふえる" },
      { icon: "袋", title: "まとまり", note: "同じ数が入っている" },
    ],
    data: {
      groupCount: 6,
      itemCount: 7,
      groupLabel: "袋",
      itemLabel: "あめ",
    },
  },
  {
    id: "g4-math-subtract",
    grade: 4,
    subject: "math",
    unit: "戻り学習: 引き算",
    title: "くり下がりの引き算",
    text: "13このシールがあります。8こ使いました。残りは何こですか。",
    diagram: "numberline",
    keywords: ["13こ", "8こ使う", "残り"],
    steps: ["はじめの数13を置く", "使った8こは左へもどる", "止まった数を残りにする"],
    answer: "5こ",
    reframe: ["残りを聞かれたら引き算", "使う・減るは左へ戻る", "13を10と3に分けてもよい"],
    memory: [
      { icon: "-", title: "へる", note: "左へもどる" },
      { icon: "残", title: "残り", note: "最後に残った数" },
    ],
    data: {
      numbers: [13, 8],
      operation: "subtract",
      labels: ["はじめ", "使う"],
      unit: "こ",
    },
  },
  {
    id: "g4-japanese-reading",
    grade: 4,
    subject: "japanese",
    unit: "読解",
    title: "何を聞かれているか",
    text: "「けんたは雨がふったので、外で遊ぶのをやめて本を読んだ。」けんたが本を読んだ理由は何ですか。",
    diagram: "cause",
    keywords: ["雨がふった", "なので", "本を読んだ", "理由"],
    steps: ["問いの最後を見て、理由を聞かれていると分かる", "なのでの前を見る", "理由を短く答える"],
    answer: "雨がふったから",
    reframe: ["理由は「なぜ」に答える", "なので・だからの前に理由がある", "答えは長く写さなくてよい"],
    memory: [
      { icon: "問", title: "問い", note: "何を答えるか決める" },
      { icon: "由", title: "理由", note: "なぜそうしたか" },
    ],
    data: {
      cause: "雨がふった",
      connector: "なので",
      effect: "本を読んだ",
    },
  },
  {
    id: "g4-japanese-writing",
    grade: 4,
    subject: "japanese",
    unit: "作文",
    title: "文章を組み立てる",
    text: "「好きな給食」について、はじめ・理由・例・まとめの順に書きましょう。",
    diagram: "structure",
    keywords: ["好きな給食", "理由", "例", "まとめ"],
    steps: ["はじめに好きなものを書く", "理由を一つ書く", "例を足して、最後にまとめる"],
    answer: "例: 私はカレーが好きです。理由は野菜も食べやすいからです。給食のカレーの日は楽しみです。",
    reframe: ["いきなり長く書かない", "1文ずつカードにする", "理由は「なぜなら」で作れる"],
    memory: [
      { icon: "始", title: "はじめ", note: "何について書くか" },
      { icon: "終", title: "まとめ", note: "最後にもう一度伝える" },
    ],
    data: {
      parts: [
        { title: "はじめ", text: "好きなもの" },
        { title: "理由", text: "なぜなら" },
        { title: "例", text: "たとえば" },
        { title: "まとめ", text: "最後の文" },
      ],
    },
  },
  {
    id: "g4-science-electric",
    grade: 4,
    subject: "science",
    unit: "電気",
    title: "回路のつながり",
    text: "豆電球は、電池、導線、豆電球が輪のようにつながると明かりがつきます。",
    diagram: "cycle",
    keywords: ["電池", "導線", "豆電球", "輪"],
    steps: ["電池を出発点にする", "導線でぐるっとつなぐ", "切れているところがないか見る"],
    answer: "電池 → 導線 → 豆電球 → 導線 → 電池",
    reframe: ["輪になっていないとつかない", "金属どうしがつながる必要がある", "電気の通り道を見る"],
    memory: [
      { icon: "電", title: "電池", note: "電気のもと" },
      { icon: "輪", title: "回路", note: "ぐるっと一周する道" },
    ],
    data: {
      nodes: ["電池", "導線", "豆電球", "導線"],
    },
  },
  {
    id: "g4-social-prefecture-memory",
    grade: 4,
    subject: "social",
    unit: "暗記: 都道府県",
    title: "地方でまとめて覚える",
    text: "都道府県は一つずつ覚えるだけでなく、地方ごとのまとまりで覚えると整理しやすくなります。",
    diagram: "classify",
    keywords: ["北海道地方", "東北地方", "関東地方", "近畿地方"],
    steps: ["地方の名前を先に覚える", "近い県を同じ箱に入れる", "地図の上から順に読む"],
    answer: "地方ごとのまとまりで覚える",
    reframe: ["一つずつ丸暗記しない", "場所の近さで箱に入れる", "地図と名前をセットにする"],
    memory: [
      { icon: "箱", title: "地方", note: "県をまとめる箱" },
      { icon: "地", title: "地図", note: "場所と名前をつなげる" },
    ],
    data: {
      groups: [
        { title: "北", items: ["北海道", "青森", "岩手"] },
        { title: "東", items: ["東京", "神奈川", "千葉"] },
        { title: "西", items: ["大阪", "京都", "兵庫"] },
      ],
    },
  },
  {
    id: "g4-english-greeting",
    grade: 4,
    subject: "english",
    unit: "英語",
    title: "あいさつを絵で覚える",
    text: "Good morning. は朝のあいさつです。朝・昼・夜のあいさつを絵で分けましょう。",
    diagram: "classify",
    keywords: ["Good morning", "Hello", "Good evening", "朝"],
    steps: ["時間の絵を見る", "英語の言葉を同じ箱に入れる", "声に出して読む"],
    answer: "Good morning は朝のあいさつ",
    reframe: ["文字だけで覚えない", "朝の絵と音をセットにする", "読めなくても聞いてまねする"],
    memory: [
      { icon: "朝", title: "Good morning", note: "朝に使う" },
      { icon: "声", title: "音で覚える", note: "読めなくても言える形へ" },
    ],
    data: {
      groups: [
        { title: "朝", items: ["Good morning"] },
        { title: "昼", items: ["Hello"] },
        { title: "夜", items: ["Good evening"] },
      ],
    },
  },
];

const generatedProblems = buildGeneratedProblems();

const state = {
  grade: 4,
  subject: "math",
  activeProblemId: "g4-math-clock",
  activeView: "study",
  reviewFilter: "due",
  customProblems: [],
  records: {},
  history: [],
  teacherNote: "",
};

const els = {};

function buildGeneratedProblems() {
  const problems = [];
  for (let grade = 1; grade <= 6; grade += 1) {
    SUBJECTS.forEach((subject) => {
      for (let index = 0; index < 120; index += 1) {
        problems.push(createGeneratedProblem(grade, subject.id, index));
      }
    });
  }
  return problems;
}

function createGeneratedProblem(grade, subject, index) {
  if (subject === "math") return createGeneratedMathProblem(grade, index);
  if (subject === "japanese") return createGeneratedJapaneseProblem(grade, index);
  if (subject === "science") return createGeneratedScienceProblem(grade, index);
  if (subject === "social") return createGeneratedSocialProblem(grade, index);
  return createGeneratedEnglishProblem(grade, index);
}

function createGeneratedMathProblem(grade, index) {
  const variant = index % 6;
  const unit = ["こ", "本", "円", "まい"][index % 4];

  if (variant === 0) {
    const add = index % 2 === 0 || grade === 1;
    const a = 6 + grade * 4 + (index % 17);
    const b = 2 + ((index * 3 + grade) % Math.min(18, 5 + grade * 3));
    const first = add ? a : a + b;
    const answer = add ? first + b : first - b;
    return {
      id: `gen-g${grade}-math-number-${index}`,
      grade,
      subject: "math",
      unit: add ? "たし算" : "ひき算",
      title: add ? `${first}+${b}` : `${first}-${b}`,
      text: add
        ? `${unit}が${first}${unit}あります。${b}${unit}ふえました。ぜんぶで何${unit}ですか。`
        : `${unit}が${first}${unit}あります。${b}${unit}使いました。残りは何${unit}ですか。`,
      diagram: "numberline",
      keywords: [`${first}${unit}`, `${b}${unit}`, add ? "ぜんぶ" : "残り"],
      steps: add ? ["はじめの数を見る", "ふえた数だけ右へ進む", "止まった数を答えにする"] : ["はじめの数を見る", "使った数だけ左へもどる", "止まった数を答えにする"],
      answer: `${answer}${unit}`,
      expectedAnswers: [String(answer), `${answer}${unit}`],
      memory: [
        { icon: add ? "+" : "-", title: add ? "ふえる" : "へる", note: add ? "右へ進む" : "左へもどる" },
        { icon: "答", title: "最後の数", note: "止まった場所" },
      ],
      data: { numbers: [first, b], operation: add ? "add" : "subtract", labels: ["はじめ", add ? "ふえる" : "使う"], unit },
    };
  }

  if (variant === 1) {
    const groupCount = 2 + ((index + grade) % (grade < 3 ? 4 : 8));
    const itemCount = 2 + ((index * 2 + grade) % 9);
    const answer = groupCount * itemCount;
    return {
      id: `gen-g${grade}-math-groups-${index}`,
      grade,
      subject: "math",
      unit: grade <= 2 ? "かけ算" : "まとまり",
      title: `${itemCount}ずつ${groupCount}つ`,
      text: `1つの箱に${itemCount}こずつ入っています。箱が${groupCount}つあります。全部で何こですか。`,
      diagram: "groups",
      keywords: [`${itemCount}こ`, `${groupCount}つ`, "全部"],
      steps: ["1つ分の数を見る", "まとまりの数を見る", "同じ数をくり返す"],
      answer: `${answer}こ`,
      expectedAnswers: [String(answer), `${answer}こ`],
      memory: [
        { icon: "×", title: "同じ数", note: `${itemCount}を${groupCount}回` },
        { icon: "箱", title: "まとまり", note: "箱の数だけ考える" },
      ],
      data: { groupCount, itemCount, groupLabel: "箱", itemLabel: "もの" },
    };
  }

  if (variant === 2) {
    const parts = 2 + ((index + grade) % 8);
    const each = 2 + ((index * 3 + grade) % 12);
    const total = parts * each;
    return {
      id: `gen-g${grade}-math-divide-${index}`,
      grade,
      subject: "math",
      unit: "わり算",
      title: `${total}を${parts}つに分ける`,
      text: `${total}このカードを${parts}人で同じ数ずつ分けます。1人分は何こですか。`,
      diagram: "bar",
      keywords: [`${total}こ`, `${parts}人`, "同じ数ずつ"],
      steps: ["全部の数を見る", "分ける数を見る", "同じ長さに区切る"],
      answer: `${each}こ`,
      expectedAnswers: [String(each), `${each}こ`],
      memory: [
        { icon: "÷", title: "分ける", note: "同じ数ずつ" },
        { icon: "1人", title: "1つ分", note: "1区切りが答え" },
      ],
      data: { total, parts, labels: Array.from({ length: parts }, (_, i) => `${i + 1}人目`), unit: "こ" },
    };
  }

  if (variant === 3) {
    const width = 3 + ((index + grade) % 10);
    const height = 2 + ((index * 2 + grade) % 8);
    const answer = width * height;
    return {
      id: `gen-g${grade}-math-area-${index}`,
      grade,
      subject: "math",
      unit: "面積",
      title: `${width}cm×${height}cm`,
      text: `横が${width}cm、たてが${height}cmの長方形があります。面積は何平方cmですか。`,
      diagram: "area",
      keywords: [`横${width}cm`, `たて${height}cm`, "面積"],
      steps: ["横の長さを見る", "たての長さを見る", "横×たてで求める"],
      answer: `${answer}平方cm`,
      expectedAnswers: [String(answer), `${answer}平方cm`, `${answer}cm2`],
      memory: [
        { icon: "横", title: "横", note: `${width}cm` },
        { icon: "縦", title: "たて", note: `${height}cm` },
      ],
      data: { width, height, unit: "cm" },
    };
  }

  if (variant === 4) {
    const time = 2 + ((index + grade) % 5);
    const speed = 10 + ((index * 7 + grade) % 16) * 5;
    const distance = time * speed;
    return {
      id: `gen-g${grade}-math-rate-${index}`,
      grade,
      subject: "math",
      unit: "速さ",
      title: `時速を求める`,
      text: `${distance}kmを${time}時間で進みました。時速は何kmですか。`,
      diagram: "rate",
      keywords: [`${distance}km`, `${time}時間`, "時速"],
      steps: ["道のりを見る", "時間を見る", "道のり÷時間で1時間分を求める"],
      answer: `時速${speed}km`,
      expectedAnswers: [String(speed), `${speed}km`, `時速${speed}km`],
      memory: [
        { icon: "道", title: "道のり", note: `${distance}km` },
        { icon: "時", title: "時間", note: `${time}時間` },
      ],
      data: { distance, time, speed, unit: "km" },
    };
  }

  if (grade >= 4) {
    const angle = 20 + ((index * 10 + grade * 10) % 150);
    const rounded = Math.round(angle / 10) * 10;
    return {
      id: `gen-g${grade}-math-angle-${index}`,
      grade,
      subject: "math",
      unit: "角度",
      title: `${rounded}度を読む`,
      text: `分度器で角をはかると、もう一方の辺が${rounded}度をさしています。角度は何度ですか。`,
      diagram: "angle",
      keywords: ["分度器", "もう一方の辺", `${rounded}度`],
      steps: ["中心を合わせる", "0度の線を見る", "もう一方の辺がさす数字を読む"],
      answer: `${rounded}度`,
      expectedAnswers: [String(rounded), `${rounded}度`],
      memory: [
        { icon: "中", title: "中心", note: "頂点に合わせる" },
        { icon: "0", title: "0度", note: "読む向き" },
      ],
      data: { angle: rounded },
    };
  }

  const hour = 1 + (index % 12);
  const minute = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55][(index + grade) % 12];
  return {
    id: `gen-g${grade}-math-clock-${index}`,
    grade,
    subject: "math",
    unit: "時計",
    title: `${hour}時${minute}分`,
    text: `短い針が${hour}の近く、長い針が${minute / 5 || 12}をさしています。何時何分ですか。`,
    diagram: "clock",
    keywords: ["短い針", `${hour}`, "長い針", `${minute}分`],
    steps: ["長い針で分を読む", "短い針で時を読む", "時と分を合わせる"],
    answer: `${hour}時${minute}分`,
    expectedAnswers: [`${hour}時${minute}分`, `${hour}:${String(minute).padStart(2, "0")}`],
    memory: [
      { icon: "長", title: "長い針", note: "分" },
      { icon: "短", title: "短い針", note: "時" },
    ],
    data: { hour, minute },
  };
}

function createGeneratedJapaneseProblem(grade, index) {
  const names = ["ゆい", "けんた", "さき", "はると", "みお", "そうた"];
  const places = ["公園", "図書館", "教室", "校庭", "家", "駅"];
  const actions = ["本を読んだ", "花を見つけた", "友だちを待った", "ノートを書いた", "水をくんだ", "地図を見た"];
  const causes = ["雨がふった", "時間が少なかった", "道が混んでいた", "風が強かった", "忘れ物に気づいた", "先生に呼ばれた"];
  const effects = ["外で遊ぶのをやめた", "早く帰った", "走らず歩いた", "窓を閉めた", "教室にもどった", "話を聞いた"];
  const variant = index % 4;
  const name = names[(index + grade) % names.length];
  const place = places[(index * 2 + grade) % places.length];
  const action = actions[(index * 3 + grade) % actions.length];

  if (variant === 0) {
    return {
      id: `gen-g${grade}-japanese-sentence-${index}`,
      grade,
      subject: "japanese",
      unit: "文を読む",
      title: "だれを答える",
      text: `「${name}が${place}で${action}。」だれがしましたか。`,
      diagram: "sentence",
      keywords: [name, place, action],
      steps: ["文のはじめを見る", "が の前を探す", "だれかを短く答える"],
      answer: name,
      expectedAnswers: [name],
      memory: [
        { icon: "誰", title: "だれ", note: "が の前" },
        { icon: "文", title: "文の部品", note: "分けて読む" },
      ],
      data: { actors: [name], places: [place], actions: [action] },
    };
  }

  if (variant === 1) {
    const cause = causes[(index + grade) % causes.length];
    const effect = effects[(index * 2 + grade) % effects.length];
    return {
      id: `gen-g${grade}-japanese-cause-${index}`,
      grade,
      subject: "japanese",
      unit: "理由",
      title: "なぜを答える",
      text: `「${name}は${cause}ので、${effect}。」なぜ${effect}のですか。`,
      diagram: "cause",
      keywords: [cause, "ので", effect],
      steps: ["なぜを聞かれていると見る", "ので の前を見る", "理由を短く答える"],
      answer: `${cause}から`,
      expectedAnswers: [cause, `${cause}から`],
      memory: [
        { icon: "由", title: "理由", note: "なぜの答え" },
        { icon: "前", title: "のでの前", note: "理由がある" },
      ],
      data: { cause, connector: "ので", effect },
    };
  }

  if (variant === 2) {
    return {
      id: `gen-g${grade}-japanese-structure-${index}`,
      grade,
      subject: "japanese",
      unit: "文章の組み立て",
      title: "主張と理由",
      text: `「私は${place}が好きです。なぜなら${action}からです。」理由はどの部分ですか。`,
      diagram: "structure",
      keywords: ["好き", "なぜなら", action],
      steps: ["主張を先に見る", "なぜならを探す", "その後ろを理由にする"],
      answer: action,
      expectedAnswers: [action],
      memory: [
        { icon: "主", title: "主張", note: "言いたいこと" },
        { icon: "理", title: "理由", note: "なぜならの後" },
      ],
      data: {
        parts: [
          { title: "主張", text: `${place}が好き` },
          { title: "理由", text: action },
          { title: "まとめ", text: "好きです" },
        ],
      },
    };
  }

  const nodes = ["朝のしたく", "学校へ行く", "勉強する", "家に帰る"].slice(0, 3 + (index % 2));
  return {
    id: `gen-g${grade}-japanese-flow-${index}`,
    grade,
    subject: "japanese",
    unit: "順番",
    title: "できごとの順番",
    text: `${nodes.join("、つぎに")}。できごとを早い順に言いましょう。`,
    diagram: "flow",
    keywords: nodes,
    steps: ["時間を表す言葉を見る", "早いものを左に置く", "順番に読む"],
    answer: nodes.join(" → "),
    expectedAnswers: [nodes.join(""), nodes.join(" → ")],
    memory: [
      { icon: "順", title: "順番", note: "早いものから" },
      { icon: "→", title: "矢印", note: "左から右" },
    ],
    data: { nodes },
  };
}

function createGeneratedScienceProblem(grade, index) {
  const variant = index % 4;
  const cycles = [
    ["たね", "芽", "葉", "花"],
    ["水", "水蒸気", "雲", "雨"],
    ["春", "夏", "秋", "冬"],
    ["電池", "導線", "豆電球", "導線"],
  ];
  const nodes = cycles[(index + grade) % cycles.length];

  if (variant === 0) {
    return {
      id: `gen-g${grade}-science-flow-${index}`,
      grade,
      subject: "science",
      unit: "成長と変化",
      title: "変化の順番",
      text: `${nodes.join("、")}の順に変わります。順番を答えましょう。`,
      diagram: "flow",
      keywords: nodes,
      steps: ["はじめの姿を見る", "次に変わるものをつなぐ", "最後まで読む"],
      answer: nodes.join(" → "),
      expectedAnswers: [nodes.join(""), nodes.join(" → ")],
      memory: [
        { icon: "変", title: "変化", note: "順番で見る" },
        { icon: "観", title: "観察", note: "前後を見る" },
      ],
      data: { nodes },
    };
  }

  if (variant === 1) {
    return {
      id: `gen-g${grade}-science-cycle-${index}`,
      grade,
      subject: "science",
      unit: "くり返し",
      title: "循環を覚える",
      text: `${nodes.join("、")}は、くり返しの流れで見ると覚えやすくなります。最初の次は何ですか。`,
      diagram: "cycle",
      keywords: nodes,
      steps: ["円の形に置く", "矢印の向きを見る", "最初の次を読む"],
      answer: nodes[1],
      expectedAnswers: [nodes[1]],
      memory: [
        { icon: "円", title: "循環", note: "また戻る" },
        { icon: "次", title: "次", note: "矢印の先" },
      ],
      data: { nodes },
    };
  }

  if (variant === 2) {
    const groups = [
      { title: "電気を通す", items: ["鉄", "アルミ"] },
      { title: "電気を通しにくい", items: ["木", "ゴム"] },
    ];
    return {
      id: `gen-g${grade}-science-classify-${index}`,
      grade,
      subject: "science",
      unit: "分類",
      title: "性質で分ける",
      text: "鉄とアルミは電気を通し、木とゴムは電気を通しにくいです。電気を通すものを答えましょう。",
      diagram: "classify",
      keywords: ["鉄", "アルミ", "木", "ゴム"],
      steps: ["ものの名前を見る", "同じ性質で箱に入れる", "聞かれた箱を見る"],
      answer: "鉄とアルミ",
      expectedAnswers: ["鉄", "アルミ", "鉄とアルミ"],
      memory: [
        { icon: "鉄", title: "金属", note: "通しやすい" },
        { icon: "木", title: "木・ゴム", note: "通しにくい" },
      ],
      data: { groups },
    };
  }

  return {
    id: `gen-g${grade}-science-orbit-${index}`,
    grade,
    subject: "science",
    unit: "月と太陽",
    title: "光の向き",
    text: "月は太陽の光を反射して光って見えます。光を出しているものは何ですか。",
    diagram: "orbit",
    keywords: ["太陽", "月", "反射", "光"],
    steps: ["光を出すものを見る", "反射するものを分ける", "聞かれたものを答える"],
    answer: "太陽",
    expectedAnswers: ["太陽"],
    memory: [
      { icon: "太", title: "太陽", note: "光を出す" },
      { icon: "月", title: "月", note: "反射する" },
    ],
    data: {},
  };
}

function createGeneratedSocialProblem(grade, index) {
  const variant = index % 4;
  const directions = [
    ["学校", "公園", "駅"],
    ["市役所", "図書館", "消防署"],
    ["田んぼ", "川", "山"],
  ][index % 3];

  if (variant === 0) {
    return {
      id: `gen-g${grade}-social-map-${index}`,
      grade,
      subject: "social",
      unit: "地図",
      title: "東西を読む",
      text: `${directions[0]}の東に${directions[1]}、西に${directions[2]}があります。東にあるものは何ですか。`,
      diagram: "map",
      keywords: [directions[0], "東", directions[1], "西", directions[2]],
      steps: ["中心を決める", "東は右と見る", "東にある名前を答える"],
      answer: directions[1],
      expectedAnswers: [directions[1]],
      memory: [
        { icon: "東", title: "東", note: "右に置く" },
        { icon: "西", title: "西", note: "左に置く" },
      ],
      data: { center: directions[0], east: directions[1], west: directions[2], north: "北", south: "南" },
    };
  }

  if (variant === 1) {
    const events = ["縄文", "弥生", "古墳", "奈良", "平安", "鎌倉"].slice(0, 4 + (index % 3));
    return {
      id: `gen-g${grade}-social-timeline-${index}`,
      grade,
      subject: "social",
      unit: "歴史",
      title: "時代の順番",
      text: `${events.join("、")}の順に時代が進みます。いちばん古い時代は何ですか。`,
      diagram: "timeline",
      keywords: events,
      steps: ["左に古いものを置く", "順番に読む", "いちばん左を答える"],
      answer: events[0],
      expectedAnswers: [events[0]],
      memory: [
        { icon: "古", title: "古い", note: "左に置く" },
        { icon: "新", title: "新しい", note: "右へ進む" },
      ],
      data: { events },
    };
  }

  if (variant === 2) {
    const groups = [
      { title: "学ぶ", items: ["学校", "図書館"] },
      { title: "守る", items: ["交番", "消防署"] },
    ];
    return {
      id: `gen-g${grade}-social-classify-${index}`,
      grade,
      subject: "social",
      unit: "まちのしせつ",
      title: "役目で分ける",
      text: "図書館は学ぶ場所、交番は安全を守る場所です。学ぶ場所を一つ答えましょう。",
      diagram: "classify",
      keywords: ["図書館", "交番", "学校", "消防署"],
      steps: ["場所の名前を見る", "役目で箱に分ける", "聞かれた役目の箱を見る"],
      answer: "図書館",
      expectedAnswers: ["図書館", "学校"],
      memory: [
        { icon: "本", title: "図書館", note: "学ぶ" },
        { icon: "守", title: "交番", note: "守る" },
      ],
      data: { groups },
    };
  }

  const nodes = ["農家", "運ぶ人", "店", "家"];
  return {
    id: `gen-g${grade}-social-flow-${index}`,
    grade,
    subject: "social",
    unit: "くらし",
    title: "商品が届くまで",
    text: "野菜は農家、運ぶ人、店を通って家に届きます。最初に野菜を作る人はだれですか。",
    diagram: "flow",
    keywords: nodes,
    steps: ["作る人を左に置く", "運ぶ仕事を真ん中に置く", "買う人までつなぐ"],
    answer: "農家",
    expectedAnswers: ["農家"],
    memory: [
      { icon: "作", title: "農家", note: "作る" },
      { icon: "店", title: "店", note: "売る" },
    ],
    data: { nodes },
  };
}

function createGeneratedEnglishProblem(grade, index) {
  const variant = index % 5;
  const colors = [
    ["red", "赤"],
    ["blue", "青"],
    ["green", "緑"],
    ["yellow", "黄色"],
  ];
  const animals = [
    ["dog", "犬"],
    ["cat", "ねこ"],
    ["bird", "鳥"],
    ["fish", "魚"],
  ];
  const greetings = [
    ["Good morning", "朝"],
    ["Hello", "昼"],
    ["Good evening", "夜"],
  ];

  if (variant === 0) {
    const pair = colors[(index + grade) % colors.length];
    return {
      id: `gen-g${grade}-english-color-${index}`,
      grade,
      subject: "english",
      unit: "英語",
      title: `${pair[0]} の意味`,
      text: `${pair[0]} は何色ですか。日本語で答えましょう。`,
      diagram: "classify",
      keywords: [pair[0], pair[1], "色"],
      steps: ["英語のことばを見る", "色の絵を思い出す", "日本語で答える"],
      answer: pair[1],
      expectedAnswers: [pair[0], pair[1]],
      memory: [
        { icon: pair[1], title: pair[0], note: pair[1] },
        { icon: "色", title: "color", note: "色" },
      ],
      data: { groups: colors.slice(0, 3).map(([en, ja]) => ({ title: en, items: [ja] })) },
    };
  }

  if (variant === 1) {
    const pair = animals[(index + grade) % animals.length];
    return {
      id: `gen-g${grade}-english-animal-${index}`,
      grade,
      subject: "english",
      unit: "英語",
      title: `${pair[0]} の意味`,
      text: `${pair[0]} はどの動物ですか。日本語で答えましょう。`,
      diagram: "classify",
      keywords: [pair[0], pair[1], "動物"],
      steps: ["英語を声に出す", "動物の絵を思い出す", "日本語で答える"],
      answer: pair[1],
      expectedAnswers: [pair[0], pair[1]],
      memory: [
        { icon: pair[1], title: pair[0], note: pair[1] },
        { icon: "声", title: "音", note: "声に出す" },
      ],
      data: { groups: animals.slice(0, 3).map(([en, ja]) => ({ title: en, items: [ja] })) },
    };
  }

  if (variant === 2) {
    const pair = greetings[(index + grade) % greetings.length];
    return {
      id: `gen-g${grade}-english-greeting-${index}`,
      grade,
      subject: "english",
      unit: "英語",
      title: "あいさつ",
      text: `${pair[0]} はいつ使うあいさつですか。`,
      diagram: "classify",
      keywords: [pair[0], pair[1], "あいさつ"],
      steps: ["あいさつの言葉を見る", "使う時間を考える", "時間を答える"],
      answer: pair[1],
      expectedAnswers: [pair[0], pair[1]],
      memory: [
        { icon: pair[1], title: pair[0], note: `${pair[1]}に使う` },
        { icon: "挨", title: "あいさつ", note: "場面で覚える" },
      ],
      data: { groups: greetings.map(([en, ja]) => ({ title: ja, items: [en] })) },
    };
  }

  if (variant === 3) {
    const nodes = ["Monday", "Tuesday", "Wednesday", "Thursday"].slice(0, 3 + (index % 2));
    return {
      id: `gen-g${grade}-english-days-${index}`,
      grade,
      subject: "english",
      unit: "英語",
      title: "曜日の順番",
      text: `${nodes.join("、")}を順番に並べましょう。`,
      diagram: "flow",
      keywords: nodes,
      steps: ["Mondayをはじめに置く", "次の曜日へ進む", "左から読む"],
      answer: nodes.join(" → "),
      expectedAnswers: [nodes.join(""), nodes.join(" → ")],
      memory: [
        { icon: "Mon", title: "Monday", note: "月曜日" },
        { icon: "Tue", title: "Tuesday", note: "火曜日" },
      ],
      data: { nodes },
    };
  }

  return {
    id: `gen-g${grade}-english-question-${index}`,
    grade,
    subject: "english",
    unit: "英語",
    title: "好きなものをたずねる",
    text: "What sport do you like? は何をたずねていますか。",
    diagram: "sentence",
    keywords: ["What", "sport", "like"],
    steps: ["Whatを見る", "sportを見る", "likeで好きなものを聞くと考える"],
    answer: "好きなスポーツ",
    expectedAnswers: ["好きなスポーツ", "sport", "スポーツ"],
    memory: [
      { icon: "What", title: "What", note: "何" },
      { icon: "like", title: "like", note: "好き" },
    ],
    data: { actors: ["you"], places: ["sport"], actions: ["like"] },
  };
}

function init() {
  cacheElements();
  loadState();
  ensureActiveProblem();
  renderStaticControls();
  bindEvents();
  renderAll();
}

function cacheElements() {
  els.gradeButtons = document.querySelector("#gradeButtons");
  els.subjectButtons = document.querySelector("#subjectButtons");
  els.problemList = document.querySelector("#problemList");
  els.questionMeta = document.querySelector("#questionMeta");
  els.questionText = document.querySelector("#questionText");
  els.diagramTitle = document.querySelector("#diagramTitle");
  els.diagramKind = document.querySelector("#diagramKind");
  els.diagramCanvas = document.querySelector("#diagramCanvas");
  els.quietHint = document.querySelector("#quietHint");
  els.hintButton = document.querySelector("#hintButton");
  els.hintContent = document.querySelector("#hintContent");
  els.keywordRow = document.querySelector("#keywordRow");
  els.stepList = document.querySelector("#stepList");
  els.reframeBox = document.querySelector("#reframeBox");
  els.answerInput = document.querySelector("#answerInput");
  els.showAnswerButton = document.querySelector("#showAnswerButton");
  els.modelAnswer = document.querySelector("#modelAnswer");
  els.memoryPanel = document.querySelector("#memoryPanel");
  els.memoryCards = document.querySelector("#memoryCards");
  els.customInput = document.querySelector("#customInput");
  els.customVisualizeButton = document.querySelector("#customVisualizeButton");
  els.pinButton = document.querySelector("#pinButton");
  els.solvedButton = document.querySelector("#solvedButton");
  els.retryButton = document.querySelector("#retryButton");
  els.praiseToast = document.querySelector("#praiseToast");
  els.reviewSummaryText = document.querySelector("#reviewSummaryText");
  els.reviewList = document.querySelector("#reviewList");
  els.statsGrid = document.querySelector("#statsGrid");
  els.historyList = document.querySelector("#historyList");
  els.teacherNote = document.querySelector("#teacherNote");
  els.sizeToggle = document.querySelector("#sizeToggle");
  els.focusToggle = document.querySelector("#focusToggle");
}

function loadState() {
  let raw = null;

  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    raw = memorySave;
  }

  if (!raw) return;

  try {
    const saved = JSON.parse(raw);
    Object.assign(state, saved);
  } catch {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      memorySave = null;
    }
  }
}

function saveState() {
  const payload = {
    grade: state.grade,
    subject: state.subject,
    activeProblemId: state.activeProblemId,
    reviewFilter: state.reviewFilter,
    customProblems: state.customProblems,
    records: state.records,
    history: state.history.slice(-120),
    teacherNote: state.teacherNote,
  };
  const serialized = JSON.stringify(payload);
  memorySave = serialized;

  try {
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Safari can block localStorage for file:// pages. Learning should keep moving.
  }
}

function allProblems() {
  return [...focusProblems, ...seedProblems, ...generatedProblems, ...state.customProblems];
}

function getProblemById(id) {
  return allProblems().find((problem) => problem.id === id);
}

function filteredProblems() {
  return allProblems().filter(
    (problem) => problem.grade === state.grade && problem.subject === state.subject,
  );
}

function ensureActiveProblem() {
  let problem = getProblemById(state.activeProblemId);
  if (problem && problem.grade === state.grade && problem.subject === state.subject) return;

  problem = firstProblemForSelection() || seedProblems[0];
  state.grade = problem.grade;
  state.subject = problem.subject;
  state.activeProblemId = problem.id;
}

function firstProblemForSelection() {
  return (
    filteredProblems()[0] ||
    allProblems().find((problem) => problem.grade === state.grade) ||
    allProblems().find((problem) => problem.subject === state.subject)
  );
}

function renderStaticControls() {
  els.gradeButtons.innerHTML = "";
  for (let grade = 1; grade <= 6; grade += 1) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `${grade}年`;
    button.dataset.grade = String(grade);
    els.gradeButtons.append(button);
  }

  els.subjectButtons.innerHTML = SUBJECTS.map(
    (subject) => `
      <button class="subject-button" type="button" data-subject="${subject.id}">
        <span class="subject-icon" aria-hidden="true">${subject.icon}</span>
        <span>${subject.label}</span>
      </button>
    `,
  ).join("");
}

function bindEvents() {
  els.gradeButtons.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-grade]");
    if (!button) return;
    state.grade = Number(button.dataset.grade);
    selectFirstForCurrentFilter();
  });

  els.subjectButtons.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-subject]");
    if (!button) return;
    state.subject = button.dataset.subject;
    selectFirstForCurrentFilter();
  });

  els.problemList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-problem-id]");
    if (!button) return;
    setActiveProblem(button.dataset.problemId);
  });

  document.querySelector(".mode-tabs").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-view]");
    if (!button) return;
    state.activeView = button.dataset.view;
    renderView();
  });

  document.querySelector("#reviewView").addEventListener("click", (event) => {
    const filterButton = event.target.closest("button[data-review-filter]");
    if (filterButton) {
      state.reviewFilter = filterButton.dataset.reviewFilter;
      renderReview();
      saveState();
      return;
    }

    const openButton = event.target.closest("button[data-open-problem]");
    if (openButton) {
      const problem = getProblemById(openButton.dataset.openProblem);
      if (!problem) return;
      state.grade = problem.grade;
      state.subject = problem.subject;
      setActiveProblem(problem.id);
      state.activeView = "study";
      renderView();
      return;
    }

    const actionButton = event.target.closest("button[data-review-action]");
    if (actionButton) {
      const problem = getProblemById(actionButton.dataset.problemId);
      if (!problem) return;
      markProblem(problem, actionButton.dataset.reviewAction);
    }
  });

  els.showAnswerButton.addEventListener("click", () => {
    const problem = getProblemById(state.activeProblemId);
    if (!problem) return;
    showFullExplanation(problem);
    els.modelAnswer.classList.remove("hidden");
    showAllHints(problem);
  });

  els.hintButton.addEventListener("click", () => {
    const problem = getProblemById(state.activeProblemId);
    if (!problem) return;
    showPrimaryHint(problem);
  });

  els.pinButton.addEventListener("click", () => {
    const problem = getProblemById(state.activeProblemId);
    if (!problem) return;
    markProblem(problem, "pin");
  });

  els.solvedButton.addEventListener("click", () => {
    const problem = getProblemById(state.activeProblemId);
    if (!problem) return;
    const answerCheck = checkAnswer(problem, els.answerInput.value);
    if (!answerCheck.correct) {
      showAnswerNudge(problem, answerCheck.message);
      return;
    }
    const praise = buildPraise(problem);
    markProblem(problem, "solved");
    advanceToNextProblem(problem);
    showPraise(praise);
  });

  els.retryButton.addEventListener("click", () => {
    const problem = getProblemById(state.activeProblemId);
    if (!problem) return;
    markProblem(problem, "retry");
  });

  els.customVisualizeButton.addEventListener("click", () => {
    const text = els.customInput.value.trim();
    if (!text) return;
    const problem = createCustomProblem(text);
    state.customProblems.unshift(problem);
    state.customProblems = state.customProblems.slice(0, 40);
    state.grade = problem.grade;
    state.subject = problem.subject;
    setActiveProblem(problem.id);
    markProblem(problem, "pin", { silent: true });
  });

  els.teacherNote.addEventListener("input", () => {
    state.teacherNote = els.teacherNote.value;
    saveState();
  });

  els.sizeToggle.addEventListener("click", () => {
    document.body.classList.toggle("large-text");
  });

  els.focusToggle.addEventListener("click", () => {
    document.body.classList.toggle("focus-mode");
  });
}

function selectFirstForCurrentFilter() {
  const first = firstProblemForSelection();
  if (first) {
    state.grade = first.grade;
    state.subject = first.subject;
    state.activeProblemId = first.id;
  }
  saveState();
  renderAll();
}

function setActiveProblem(id) {
  state.activeProblemId = id;
  els.answerInput.value = "";
  els.modelAnswer.classList.add("hidden");
  resetHints();
  clearPraise();
  saveState();
  renderAll();
}

function advanceToNextProblem(currentProblem) {
  const problems = nextProblemsForSelection();
  if (!problems.length) return;

  const currentId = currentProblem?.id || state.activeProblemId;
  const fallback = problems.filter((problem) => problem.id !== currentId);
  const candidates = fallback.length ? fallback : problems;
  const next = candidates[Math.floor(Math.random() * candidates.length)];

  state.grade = next.grade;
  state.subject = next.subject;
  setActiveProblem(next.id);
}

function nextProblemsForSelection() {
  const selectedProblems = allProblems().filter(
    (problem) => problem.grade === state.grade && problem.subject === state.subject,
  );
  if (selectedProblems.length) return selectedProblems;
  return allProblems().filter((problem) => problem.subject === state.subject);
}

function renderAll() {
  ensureActiveProblem();
  renderControlState();
  renderProblemList();
  renderActiveProblem();
  renderReview();
  renderRecord();
  renderView();
}

function renderView() {
  document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
  document.querySelectorAll(".tab").forEach((tab) => tab.classList.remove("active"));
  document.querySelector(`#${state.activeView}View`)?.classList.add("active");
  document.querySelector(`.tab[data-view="${state.activeView}"]`)?.classList.add("active");
}

function renderControlState() {
  document.querySelectorAll("[data-grade]").forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.grade) === state.grade);
  });

  document.querySelectorAll("[data-subject]").forEach((button) => {
    button.classList.toggle("active", button.dataset.subject === state.subject);
  });
}

function renderProblemList() {
  const problems = filteredProblems();
  if (!problems.length) {
    els.problemList.innerHTML = `<div class="empty-state">この学年の問題を入力できます</div>`;
    return;
  }

  els.problemList.innerHTML = problems
    .map(
      (problem) => `
      <button class="problem-card ${problem.id === state.activeProblemId ? "active" : ""}" type="button" data-problem-id="${problem.id}">
        ${escapeHtml(problem.title)}
        <span>${escapeHtml(problem.unit)}</span>
      </button>
    `,
    )
    .join("");
}

function renderActiveProblem() {
  const problem = getProblemById(state.activeProblemId);
  if (!problem) return;

  resetHints();
  els.questionMeta.textContent = `${problem.grade}年 ${SUBJECT_LABELS[problem.subject]} / ${problem.unit}`;
  els.questionText.textContent = problem.text;
  els.diagramTitle.textContent = problem.title;
  els.diagramKind.textContent = diagramLabel(problem.diagram);
  els.quietHint.textContent = "まずは問題文と図だけで考える";
  els.keywordRow.innerHTML = problem.keywords
    .map((keyword) => `<span class="keyword">${escapeHtml(keyword)}</span>`)
    .join("");
  els.stepList.innerHTML = problem.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("");
  if (problem.reframe?.length) {
    els.reframeBox.classList.add("hidden");
    els.reframeBox.innerHTML = `
      <h3>出し方が変わったら</h3>
      <ul>${problem.reframe.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    `;
  } else {
    els.reframeBox.classList.add("hidden");
    els.reframeBox.innerHTML = "";
  }
  els.memoryCards.innerHTML = problem.memory
    .map(
      (card) => `
      <div class="memory-card">
        <div class="memory-icon" aria-hidden="true">${escapeHtml(card.icon)}</div>
        <div>
          <strong>${escapeHtml(card.title)}</strong>
          <span>${escapeHtml(card.note)}</span>
        </div>
      </div>
    `,
    )
    .join("");
  els.diagramCanvas.innerHTML = renderDiagram(problem);
}

function resetHints() {
  els.hintContent.classList.add("hidden");
  els.reframeBox.classList.add("hidden");
  els.memoryPanel.classList.add("hidden");
  els.hintButton.textContent = "ヒントを見る";
}

function showPrimaryHint(problem) {
  const isHidden = els.hintContent.classList.contains("hidden");
  els.hintContent.classList.toggle("hidden", !isHidden);
  els.hintButton.textContent = isHidden ? "ヒントを隠す" : "ヒントを見る";
  els.quietHint.textContent = isHidden
    ? "手がかりだけ見て、答えはまだ自分で考える"
    : "まずは問題文と図だけで考える";
  if (!isHidden) {
    els.reframeBox.classList.add("hidden");
  }
}

function revealPrimaryHint(problem) {
  els.hintContent.classList.remove("hidden");
  els.hintButton.textContent = "ヒントを隠す";
  els.quietHint.textContent = "もう少し。手がかりを見ながら、もう一度考えてみよう";
  if (problem.reframe?.length) {
    els.reframeBox.classList.remove("hidden");
  }
}

function showAllHints(problem) {
  els.hintContent.classList.remove("hidden");
  els.hintButton.textContent = "ヒントを隠す";
  els.quietHint.textContent = "答えを見たあとに、考え方を確認する";
  if (problem.reframe?.length) {
    els.reframeBox.classList.remove("hidden");
  }
  els.memoryPanel.classList.remove("hidden");
}

function diagramLabel(type) {
  const labels = {
    numberline: "数直線",
    groups: "まとまり",
    bar: "線分図",
    sentence: "文の部品",
    flow: "順番",
    cycle: "循環",
    classify: "分類",
    map: "場所",
    structure: "構造",
    cause: "原因と結果",
    area: "面積",
    rate: "速さ",
    orbit: "天体",
    timeline: "年表",
    clock: "時計",
    angle: "角度",
  };
  return labels[type] || "図解";
}

function renderDiagram(problem) {
  const renderers = {
    numberline: renderNumberLine,
    groups: renderGroups,
    bar: renderBar,
    sentence: renderSentence,
    flow: renderFlow,
    cycle: renderCycle,
    classify: renderClassify,
    map: renderMap,
    structure: renderStructure,
    cause: renderCause,
    area: renderArea,
    rate: renderRate,
    orbit: renderOrbit,
    timeline: renderTimeline,
    clock: renderClock,
    angle: renderAngle,
  };
  return (renderers[problem.diagram] || renderFlow)(problem);
}

function svgShell(content, width = 760, height = 420) {
  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="問題の図解">
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
          <path d="M0,0 L0,6 L9,3 z" fill="#18212f"></path>
        </marker>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#18212f" flood-opacity="0.16"></feDropShadow>
        </filter>
      </defs>
      ${content}
    </svg>
  `;
}

function labelBox(x, y, w, h, title, subtitle = "", fill = "#ffffff", stroke = "#d9e0ea") {
  const sub = subtitle
    ? `<text x="${x + w / 2}" y="${y + h / 2 + 18}" text-anchor="middle" font-size="18" fill="#5b6575" font-weight="700">${escapeSvg(subtitle)}</text>`
    : "";
  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2" filter="url(#softShadow)"></rect>
    <text x="${x + w / 2}" y="${y + h / 2 - (subtitle ? 6 : -6)}" text-anchor="middle" font-size="24" fill="#18212f" font-weight="900">${escapeSvg(title)}</text>
    ${sub}
  `;
}

function renderNumberLine(problem) {
  const numbers = problem.data?.numbers || extractNumbers(problem.text).slice(0, 2);
  const first = numbers[0] || 3;
  const second = numbers[1] || 2;
  const isSubtract = problem.data?.operation === "subtract";
  const answer = isSubtract ? first - second : first + second;
  const max = Math.max(first, first + second, 10);
  const startX = 80;
  const endX = 680;
  const y = 250;
  const scale = (endX - startX) / max;
  const firstX = startX + first * scale;
  const answerX = startX + answer * scale;

  let ticks = "";
  for (let i = 0; i <= max; i += 1) {
    const x = startX + i * scale;
    ticks += `
      <line x1="${x}" y1="${y - 9}" x2="${x}" y2="${y + 9}" stroke="#5b6575" stroke-width="${i === answer ? 4 : 2}"></line>
      <text x="${x}" y="${y + 34}" text-anchor="middle" font-size="16" fill="#5b6575" font-weight="800">${i}</text>
    `;
  }

  const movement = isSubtract
    ? `<path d="M${firstX},${y - 52} C${firstX - 50},92 ${answerX + 50},92 ${answerX},${y - 52}" fill="none" stroke="#d9553f" stroke-width="7" marker-end="url(#arrow)"></path>`
    : `<path d="M${firstX},${y - 70} C${firstX + 35},80 ${answerX - 35},80 ${answerX},${y - 70}" fill="none" stroke="#d9553f" stroke-width="7" marker-end="url(#arrow)"></path>`;

  return svgShell(`
    <text x="380" y="58" text-anchor="middle" font-size="28" fill="#18212f" font-weight="900">${isSubtract ? "使った分だけ左へ戻る" : "数を右へ進める"}</text>
    <line x1="${startX}" y1="${y}" x2="${endX}" y2="${y}" stroke="#18212f" stroke-width="4" marker-end="url(#arrow)"></line>
    ${ticks}
    ${!isSubtract ? `<path d="M${startX},${y - 22} C${startX + 45},115 ${firstX - 45},115 ${firstX},${y - 22}" fill="none" stroke="#2566b8" stroke-width="7" marker-end="url(#arrow)"></path>` : ""}
    ${movement}
    ${labelBox(86, 70, 170, 72, `${first}${problem.data?.unit || ""}`, problem.data?.labels?.[0] || "はじめ", "#dceaff", "#2566b8")}
    ${labelBox(504, 70, 170, 72, `${isSubtract ? "-" : "+"} ${second}${problem.data?.unit || ""}`, problem.data?.labels?.[1] || (isSubtract ? "へる" : "ふえる"), "#ffe0d8", "#d9553f")}
    ${labelBox(answerX - 72, 315, 144, 66, `${answer}${problem.data?.unit || ""}`, "答え", "#dff3df", "#2f7d32")}
  `);
}

function renderGroups(problem) {
  const groupCount = problem.data?.groupCount || 3;
  const itemCount = problem.data?.itemCount || 4;
  const groupLabel = problem.data?.groupLabel || "まとまり";
  const itemLabel = problem.data?.itemLabel || "もの";
  const groupW = 180;
  const startX = 90;
  let groups = "";

  for (let g = 0; g < groupCount; g += 1) {
    const x = startX + g * 220;
    let dots = "";
    for (let i = 0; i < itemCount; i += 1) {
      const cx = x + 42 + (i % 2) * 72;
      const cy = 150 + Math.floor(i / 2) * 62;
      dots += `<circle cx="${cx}" cy="${cy}" r="20" fill="#fff1c7" stroke="#b87503" stroke-width="3"></circle>`;
    }
    groups += `
      <rect x="${x}" y="110" width="${groupW}" height="170" rx="8" fill="#ffffff" stroke="#2566b8" stroke-width="3"></rect>
      ${dots}
      <text x="${x + groupW / 2}" y="320" text-anchor="middle" font-size="20" font-weight="900" fill="#18212f">${g + 1}${escapeSvg(groupLabel)}</text>
    `;
  }

  return svgShell(`
    <text x="380" y="58" text-anchor="middle" font-size="28" fill="#18212f" font-weight="900">同じ数のまとまり</text>
    ${groups}
    ${labelBox(232, 342, 296, 58, `${itemCount}こ × ${groupCount}つ = ${itemCount * groupCount}こ`, itemLabel, "#dff3df", "#2f7d32")}
  `);
}

function renderBar(problem) {
  if (Array.isArray(problem.data?.values)) {
    return renderAverageBar(problem);
  }

  const total = problem.data?.total || extractNumbers(problem.text)[0] || 24;
  const parts = problem.data?.parts || extractNumbers(problem.text)[1] || 4;
  const unit = problem.data?.unit || "";
  const each = Math.round((total / parts) * 10) / 10;
  const startX = 92;
  const y = 160;
  const w = 576;
  const partW = w / parts;
  let segments = "";

  for (let i = 0; i < parts; i += 1) {
    const x = startX + i * partW;
    segments += `
      <rect x="${x}" y="${y}" width="${partW}" height="92" fill="${i % 2 ? "#dceaff" : "#d8f3ef"}" stroke="#18212f" stroke-width="2"></rect>
      <text x="${x + partW / 2}" y="${y + 52}" text-anchor="middle" font-size="22" font-weight="900" fill="#18212f">?</text>
      <text x="${x + partW / 2}" y="${y + 122}" text-anchor="middle" font-size="16" font-weight="800" fill="#5b6575">${escapeSvg(problem.data?.labels?.[i] || `${i + 1}`)}</text>
    `;
  }

  return svgShell(`
    <text x="380" y="58" text-anchor="middle" font-size="28" fill="#18212f" font-weight="900">全体を同じ長さに分ける</text>
    <line x1="${startX}" y1="${y - 34}" x2="${startX + w}" y2="${y - 34}" stroke="#d9553f" stroke-width="4" marker-end="url(#arrow)"></line>
    <text x="380" y="${y - 50}" text-anchor="middle" font-size="24" font-weight="900" fill="#d9553f">全部 ${total}${escapeSvg(unit)}</text>
    ${segments}
    ${labelBox(284, 332, 192, 62, `1つ分 ${each}${unit}`, "答え", "#dff3df", "#2f7d32")}
  `);
}

function renderAverageBar(problem) {
  const values = problem.data.values;
  const average = problem.data.average || Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
  const max = Math.max(...values, average);
  const barW = 110;
  const gap = 50;
  const baseY = 300;
  const startX = 170;
  let bars = "";

  values.forEach((value, index) => {
    const h = (value / max) * 170;
    const x = startX + index * (barW + gap);
    bars += `
      <rect x="${x}" y="${baseY - h}" width="${barW}" height="${h}" rx="8" fill="#dceaff" stroke="#2566b8" stroke-width="3"></rect>
      <text x="${x + barW / 2}" y="${baseY - h - 12}" text-anchor="middle" font-size="20" font-weight="900" fill="#18212f">${value}${escapeSvg(problem.data.unit || "")}</text>
      <text x="${x + barW / 2}" y="${baseY + 30}" text-anchor="middle" font-size="16" font-weight="800" fill="#5b6575">${index + 1}つ目</text>
    `;
  });

  return svgShell(`
    <text x="380" y="58" text-anchor="middle" font-size="28" fill="#18212f" font-weight="900">高さをならす</text>
    ${bars}
    <line x1="120" y1="${baseY - (average / max) * 170}" x2="640" y2="${baseY - (average / max) * 170}" stroke="#d9553f" stroke-width="5" stroke-dasharray="10 8"></line>
    ${labelBox(286, 332, 188, 60, `平均 ${average}${problem.data.unit || ""}`, "ならした高さ", "#dff3df", "#2f7d32")}
  `);
}

function renderSentence(problem) {
  const actors = problem.data?.actors || ["だれ"];
  const places = problem.data?.places || ["どこ"];
  const actions = problem.data?.actions || ["なに"];
  return svgShell(`
    <text x="380" y="58" text-anchor="middle" font-size="28" fill="#18212f" font-weight="900">文を3つの部品に分ける</text>
    ${labelBox(84, 142, 170, 112, actors.join("・"), "だれが", "#d8f3ef", "#047c75")}
    <line x1="264" y1="198" x2="334" y2="198" stroke="#18212f" stroke-width="4" marker-end="url(#arrow)"></line>
    ${labelBox(342, 142, 170, 112, places.join("・"), "どこで", "#fff1c7", "#b87503")}
    <line x1="522" y1="198" x2="592" y2="198" stroke="#18212f" stroke-width="4" marker-end="url(#arrow)"></line>
    ${labelBox(600, 142, 110, 112, actions.join("・"), "した", "#ffe0d8", "#d9553f")}
    ${labelBox(218, 310, 324, 62, "だれ → どこ → なに", "読む順番", "#dceaff", "#2566b8")}
  `);
}

function renderFlow(problem) {
  const nodes = problem.data?.nodes || problem.keywords || ["はじめ", "つぎ", "さいご"];
  const count = Math.min(nodes.length, 6);
  const usableW = 620;
  const step = count > 1 ? usableW / (count - 1) : 0;
  const startX = 70;
  const y = 172;
  let content = `<text x="380" y="58" text-anchor="middle" font-size="28" fill="#18212f" font-weight="900">順番を左から右へ</text>`;

  nodes.slice(0, 6).forEach((node, index) => {
    const x = startX + index * step;
    content += labelBox(x - 58, y, 116, 88, node, `${index + 1}`, index % 2 ? "#fff1c7" : "#d8f3ef", index % 2 ? "#b87503" : "#047c75");
    if (index < count - 1) {
      content += `<line x1="${x + 64}" y1="${y + 44}" x2="${x + step - 64}" y2="${y + 44}" stroke="#18212f" stroke-width="4" marker-end="url(#arrow)"></line>`;
    }
  });

  return svgShell(`${content}${labelBox(244, 322, 272, 58, "時間・手順を見る", "左から読む", "#dceaff", "#2566b8")}`);
}

function renderCycle(problem) {
  const nodes = (problem.data?.nodes || ["春", "夏", "秋", "冬"]).slice(0, 6);
  const cx = 380;
  const cy = 220;
  const r = 130;
  let content = `<text x="380" y="54" text-anchor="middle" font-size="28" fill="#18212f" font-weight="900">ぐるっと回ってもどる</text>`;
  content += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#c7d2df" stroke-width="16" stroke-dasharray="18 14"></circle>`;

  nodes.forEach((node, index) => {
    const angle = -Math.PI / 2 + (index * Math.PI * 2) / nodes.length;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    content += labelBox(x - 72, y - 36, 144, 72, node, "", index % 2 ? "#fff1c7" : "#dceaff", index % 2 ? "#b87503" : "#2566b8");
  });

  content += `
    <path d="M516,214 C555,244 545,296 505,318" fill="none" stroke="#18212f" stroke-width="5" marker-end="url(#arrow)"></path>
    ${labelBox(286, 186, 188, 68, "またもどる", "くり返し", "#dff3df", "#2f7d32")}
  `;
  return svgShell(content);
}

function renderClassify(problem) {
  const groups = problem.data?.groups || [
    { title: "グループ1", items: problem.keywords.slice(0, 2) },
    { title: "グループ2", items: problem.keywords.slice(2, 4) },
  ];
  const colW = 280;
  const startX = groups.length > 2 ? 60 : 100;
  const gap = groups.length > 2 ? 20 : 80;
  let content = `<text x="380" y="54" text-anchor="middle" font-size="28" fill="#18212f" font-weight="900">似ているものを分ける</text>`;

  groups.slice(0, 3).forEach((group, index) => {
    const x = startX + index * (colW + gap);
    content += `<rect x="${x}" y="98" width="${colW}" height="260" rx="8" fill="${index % 2 ? "#fff1c7" : "#d8f3ef"}" stroke="${index % 2 ? "#b87503" : "#047c75"}" stroke-width="3"></rect>`;
    content += `<text x="${x + colW / 2}" y="138" text-anchor="middle" font-size="24" fill="#18212f" font-weight="900">${escapeSvg(group.title)}</text>`;
    group.items.slice(0, 5).forEach((item, itemIndex) => {
      content += labelBox(x + 40, 164 + itemIndex * 40, colW - 80, 30, item, "", "#ffffff", "#d9e0ea");
    });
  });

  return svgShell(content);
}

function renderMap(problem) {
  const data = problem.data || {};
  const center = data.center || "中心";
  return svgShell(`
    <text x="380" y="46" text-anchor="middle" font-size="28" fill="#18212f" font-weight="900">場所を方角で見る</text>
    <rect x="120" y="78" width="520" height="284" rx="8" fill="#f8fbff" stroke="#c7d2df" stroke-width="3"></rect>
    <line x1="380" y1="88" x2="380" y2="352" stroke="#c7d2df" stroke-width="2"></line>
    <line x1="130" y1="220" x2="630" y2="220" stroke="#c7d2df" stroke-width="2"></line>
    ${labelBox(300, 178, 160, 84, center, "中心", "#dff3df", "#2f7d32")}
    ${labelBox(300, 92, 160, 58, data.north || "北", "北", "#dceaff", "#2566b8")}
    ${labelBox(468, 190, 142, 58, data.east || "東", "東", "#fff1c7", "#b87503")}
    ${labelBox(300, 292, 160, 58, data.south || data.southwest || "南", "南", "#ffe0d8", "#d9553f")}
    ${labelBox(150, 190, 142, 58, data.west || "西", "西", "#d8f3ef", "#047c75")}
    <text x="380" y="394" text-anchor="middle" font-size="18" fill="#5b6575" font-weight="800">上が北、右が東、下が南、左が西</text>
  `);
}

function renderStructure(problem) {
  const parts = problem.data?.parts || [
    { title: "主張", text: "言いたいこと" },
    { title: "理由", text: "なぜなら" },
    { title: "例", text: "たとえば" },
  ];
  const top = parts[0] || { title: "中心", text: "" };
  const rest = parts.slice(1, 4);
  let content = `<text x="380" y="54" text-anchor="middle" font-size="28" fill="#18212f" font-weight="900">大事な部分を上に置く</text>`;
  content += labelBox(278, 96, 204, 82, top.title, top.text, "#dff3df", "#2f7d32");

  rest.forEach((part, index) => {
    const x = 108 + index * 232;
    content += `<line x1="380" y1="180" x2="${x + 88}" y2="238" stroke="#18212f" stroke-width="4" marker-end="url(#arrow)"></line>`;
    content += labelBox(x, 238, 176, 86, part.title, part.text, index % 2 ? "#fff1c7" : "#dceaff", index % 2 ? "#b87503" : "#2566b8");
  });

  return svgShell(content);
}

function renderCause(problem) {
  const data = problem.data || {};
  return svgShell(`
    <text x="380" y="58" text-anchor="middle" font-size="28" fill="#18212f" font-weight="900">なぜ → どうなった</text>
    ${labelBox(78, 154, 220, 100, data.cause || "原因", "なぜ", "#dceaff", "#2566b8")}
    ${labelBox(326, 172, 108, 64, data.connector || "だから", "つなぐ", "#fff1c7", "#b87503")}
    <line x1="300" y1="204" x2="322" y2="204" stroke="#18212f" stroke-width="4" marker-end="url(#arrow)"></line>
    <line x1="436" y1="204" x2="458" y2="204" stroke="#18212f" stroke-width="4" marker-end="url(#arrow)"></line>
    ${labelBox(462, 154, 220, 100, data.effect || "結果", "どうなった", "#ffe0d8", "#d9553f")}
    ${labelBox(236, 314, 288, 58, "接続語が関係を教える", "だから・しかし", "#d8f3ef", "#047c75")}
  `);
}

function renderArea(problem) {
  const width = Math.min(problem.data?.width || 6, 8);
  const height = Math.min(problem.data?.height || 4, 6);
  const cell = 38;
  const startX = 380 - (width * cell) / 2;
  const startY = 122;
  let grid = "";

  for (let row = 0; row < height; row += 1) {
    for (let col = 0; col < width; col += 1) {
      grid += `<rect x="${startX + col * cell}" y="${startY + row * cell}" width="${cell}" height="${cell}" fill="${(row + col) % 2 ? "#d8f3ef" : "#fff1c7"}" stroke="#18212f" stroke-width="1"></rect>`;
    }
  }

  return svgShell(`
    <text x="380" y="58" text-anchor="middle" font-size="28" fill="#18212f" font-weight="900">ます目を数える</text>
    ${grid}
    <line x1="${startX}" y1="${startY + height * cell + 28}" x2="${startX + width * cell}" y2="${startY + height * cell + 28}" stroke="#2566b8" stroke-width="4" marker-end="url(#arrow)"></line>
    <text x="380" y="${startY + height * cell + 60}" text-anchor="middle" font-size="22" fill="#2566b8" font-weight="900">横 ${width}${escapeSvg(problem.data?.unit || "")}</text>
    <line x1="${startX - 28}" y1="${startY}" x2="${startX - 28}" y2="${startY + height * cell}" stroke="#d9553f" stroke-width="4" marker-end="url(#arrow)"></line>
    <text x="${startX - 58}" y="${startY + (height * cell) / 2}" text-anchor="middle" font-size="22" fill="#d9553f" font-weight="900" transform="rotate(-90 ${startX - 58} ${startY + (height * cell) / 2})">たて ${height}${escapeSvg(problem.data?.unit || "")}</text>
    ${labelBox(284, 336, 192, 58, `${width} × ${height} = ${width * height}`, "面積", "#dff3df", "#2f7d32")}
  `);
}

function renderRate(problem) {
  const distance = problem.data?.distance || 120;
  const time = problem.data?.time || 3;
  const speed = problem.data?.speed || distance / time;
  return svgShell(`
    <text x="380" y="56" text-anchor="middle" font-size="28" fill="#18212f" font-weight="900">道のりを時間で分ける</text>
    <line x1="108" y1="180" x2="652" y2="180" stroke="#18212f" stroke-width="8" marker-end="url(#arrow)"></line>
    <circle cx="108" cy="180" r="18" fill="#d8f3ef" stroke="#047c75" stroke-width="4"></circle>
    <circle cx="652" cy="180" r="18" fill="#ffe0d8" stroke="#d9553f" stroke-width="4"></circle>
    <text x="380" y="138" text-anchor="middle" font-size="26" font-weight="900" fill="#18212f">${distance}${escapeSvg(problem.data?.unit || "km")}</text>
    ${labelBox(124, 252, 156, 72, `${time}時間`, "かかった時間", "#fff1c7", "#b87503")}
    ${labelBox(482, 252, 156, 72, `${speed}km`, "1時間分", "#dff3df", "#2f7d32")}
    <text x="380" y="376" text-anchor="middle" font-size="22" font-weight="900" fill="#5b6575">時速 = 道のり ÷ 時間</text>
  `);
}

function renderClock(problem) {
  const hour = problem.data?.hour ?? 3;
  const minute = problem.data?.minute ?? 30;
  const cx = 380;
  const cy = 210;
  const r = 132;
  const minuteAngle = (minute / 60) * Math.PI * 2 - Math.PI / 2;
  const hourAngle = ((hour % 12) / 12 + minute / 720) * Math.PI * 2 - Math.PI / 2;
  const minuteX = cx + Math.cos(minuteAngle) * 104;
  const minuteY = cy + Math.sin(minuteAngle) * 104;
  const hourX = cx + Math.cos(hourAngle) * 72;
  const hourY = cy + Math.sin(hourAngle) * 72;
  let numbers = "";

  for (let n = 1; n <= 12; n += 1) {
    const angle = (n / 12) * Math.PI * 2 - Math.PI / 2;
    const x = cx + Math.cos(angle) * 104;
    const y = cy + Math.sin(angle) * 104 + 8;
    numbers += `<text x="${x}" y="${y}" text-anchor="middle" font-size="20" font-weight="900" fill="#18212f">${n}</text>`;
  }

  return svgShell(`
    <text x="380" y="50" text-anchor="middle" font-size="28" fill="#18212f" font-weight="900">長い針から読む</text>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#18212f" stroke-width="5" filter="url(#softShadow)"></circle>
    ${numbers}
    <line x1="${cx}" y1="${cy}" x2="${hourX}" y2="${hourY}" stroke="#2566b8" stroke-width="10" stroke-linecap="round"></line>
    <line x1="${cx}" y1="${cy}" x2="${minuteX}" y2="${minuteY}" stroke="#d9553f" stroke-width="6" stroke-linecap="round"></line>
    <circle cx="${cx}" cy="${cy}" r="10" fill="#18212f"></circle>
    ${labelBox(92, 126, 164, 74, "短い針", `${hour}時`, "#dceaff", "#2566b8")}
    ${labelBox(504, 126, 164, 74, "長い針", `${minute}分`, "#ffe0d8", "#d9553f")}
    ${labelBox(270, 344, 220, 58, `${hour}時${minute}分`, "答え", "#dff3df", "#2f7d32")}
  `);
}

function renderAngle(problem) {
  const angle = problem.data?.angle || 70;
  const cx = 272;
  const cy = 300;
  const baseX = 590;
  const rayLength = 290;
  const rad = (-angle * Math.PI) / 180;
  const rayX = cx + Math.cos(rad) * rayLength;
  const rayY = cy + Math.sin(rad) * rayLength;
  let ticks = "";

  for (let deg = 0; deg <= 180; deg += 10) {
    const tickRad = (deg * Math.PI) / 180;
    const outerX = cx + Math.cos(tickRad) * 154;
    const outerY = cy - Math.sin(tickRad) * 154;
    const innerX = cx + Math.cos(tickRad) * (deg % 30 === 0 ? 132 : 142);
    const innerY = cy - Math.sin(tickRad) * (deg % 30 === 0 ? 132 : 142);
    ticks += `<line x1="${innerX}" y1="${innerY}" x2="${outerX}" y2="${outerY}" stroke="#5b6575" stroke-width="${deg % 30 === 0 ? 3 : 1.5}"></line>`;
    if (deg % 30 === 0) {
      const labelX = cx + Math.cos(tickRad) * 112;
      const labelY = cy - Math.sin(tickRad) * 112 + 6;
      ticks += `<text x="${labelX}" y="${labelY}" text-anchor="middle" font-size="14" fill="#5b6575" font-weight="900">${deg}</text>`;
    }
  }

  return svgShell(`
    <text x="380" y="52" text-anchor="middle" font-size="28" fill="#18212f" font-weight="900">中心と0度を合わせる</text>
    <path d="M118,300 A154,154 0 0 1 426,300" fill="#fff1c7" stroke="#b87503" stroke-width="4"></path>
    ${ticks}
    <circle cx="${cx}" cy="${cy}" r="9" fill="#d9553f"></circle>
    <line x1="${cx}" y1="${cy}" x2="${baseX}" y2="${cy}" stroke="#18212f" stroke-width="7" stroke-linecap="round"></line>
    <line x1="${cx}" y1="${cy}" x2="${rayX}" y2="${rayY}" stroke="#2566b8" stroke-width="7" stroke-linecap="round"></line>
    <path d="M${cx + 60},${cy} A60,60 0 0 0 ${cx + Math.cos(rad) * 60},${cy + Math.sin(rad) * 60}" fill="none" stroke="#d9553f" stroke-width="5" marker-end="url(#arrow)"></path>
    ${labelBox(470, 104, 190, 76, `${angle}度`, "もう一方の辺", "#dff3df", "#2f7d32")}
    ${labelBox(74, 96, 172, 76, "中心", "頂点に合わせる", "#ffe0d8", "#d9553f")}
  `);
}

function renderOrbit() {
  return svgShell(`
    <text x="380" y="54" text-anchor="middle" font-size="28" fill="#18212f" font-weight="900">光の向きを見る</text>
    <circle cx="148" cy="210" r="54" fill="#fff1c7" stroke="#b87503" stroke-width="5"></circle>
    <text x="148" y="218" text-anchor="middle" font-size="22" font-weight="900" fill="#553500">太陽</text>
    <line x1="210" y1="210" x2="420" y2="210" stroke="#b87503" stroke-width="6" marker-end="url(#arrow)"></line>
    <circle cx="486" cy="210" r="58" fill="#dceaff" stroke="#2566b8" stroke-width="5"></circle>
    <text x="486" y="218" text-anchor="middle" font-size="22" font-weight="900" fill="#123f73">地球</text>
    <circle cx="608" cy="126" r="32" fill="#f7f9fc" stroke="#5b6575" stroke-width="4"></circle>
    <text x="608" y="134" text-anchor="middle" font-size="18" font-weight="900" fill="#18212f">月</text>
    <path d="M486,210 C528,120 574,104 608,126" fill="none" stroke="#18212f" stroke-width="4" marker-end="url(#arrow)"></path>
    ${labelBox(250, 314, 260, 58, "月は光を反射する", "太陽の光", "#dff3df", "#2f7d32")}
  `);
}

function renderTimeline(problem) {
  const events = problem.data?.events || problem.keywords || ["はじめ", "つぎ", "さいご"];
  const count = Math.min(events.length, 7);
  const startX = 72;
  const endX = 688;
  const y = 220;
  const step = (endX - startX) / Math.max(count - 1, 1);
  let content = `
    <text x="380" y="56" text-anchor="middle" font-size="28" fill="#18212f" font-weight="900">古いものを左に置く</text>
    <line x1="${startX}" y1="${y}" x2="${endX}" y2="${y}" stroke="#18212f" stroke-width="5" marker-end="url(#arrow)"></line>
  `;

  events.slice(0, 7).forEach((event, index) => {
    const x = startX + index * step;
    content += `
      <circle cx="${x}" cy="${y}" r="12" fill="#d9553f"></circle>
      <text x="${x}" y="${index % 2 ? y + 58 : y - 34}" text-anchor="middle" font-size="18" font-weight="900" fill="#18212f">${escapeSvg(event)}</text>
    `;
  });

  return svgShell(`${content}${labelBox(260, 330, 240, 58, "左から右へ時代が進む", "年表", "#d8f3ef", "#047c75")}`);
}

function createCustomProblem(text) {
  const inferred = inferProblem(text);
  const id = `custom-${Date.now()}`;
  return {
    id,
    grade: state.grade,
    subject: inferred.subject,
    unit: "入力問題",
    title: inferred.title,
    text,
    diagram: inferred.diagram,
    keywords: inferred.keywords,
    steps: inferred.steps,
    answer: "先生といっしょに確認",
    memory: inferred.memory,
    data: inferred.data,
    custom: true,
  };
}

function inferProblem(text) {
  const numbers = extractNumbers(text);
  const subject = inferSubject(text, numbers);
  const keywordCandidates = extractKeywords(text);
  const keywords = keywordCandidates.length ? keywordCandidates : ["大事な言葉"];

  if (subject === "math") {
    if (/面積|たて|縦|横|平方/.test(text)) {
      return {
        subject,
        title: "面積の図",
        diagram: "area",
        keywords,
        steps: ["たてを探す", "横を探す", "たて×横で求める"],
        memory: [
          { icon: "縦", title: "たて", note: "上から下" },
          { icon: "横", title: "よこ", note: "左から右" },
        ],
        data: { width: numbers[1] || 6, height: numbers[0] || 4, unit: "cm" },
      };
    }
    if (/速さ|時速|分速|時間|km|m/.test(text)) {
      return {
        subject,
        title: "速さの図",
        diagram: "rate",
        keywords,
        steps: ["道のりを探す", "時間を探す", "道のり÷時間で考える"],
        memory: [
          { icon: "道", title: "道のり", note: "進んだ長さ" },
          { icon: "時", title: "時間", note: "かかった時間" },
        ],
        data: { distance: numbers[0] || 120, time: numbers[1] || 3 },
      };
    }
    return {
      subject,
      title: "数の図",
      diagram: numbers.length >= 2 && /分け|わけ|同じ|平均|全部/.test(text) ? "bar" : "numberline",
      keywords,
      steps: ["出てきた数を丸で見る", "何を聞かれているか見る", "図の最後を答えにする"],
      memory: [
        { icon: "数", title: "数字", note: "先に取り出す" },
        { icon: "?", title: "聞かれた数", note: "答えにする場所" },
      ],
      data: numbers.length >= 2 ? { numbers: numbers.slice(0, 2), total: numbers[0], parts: numbers[1] } : {},
    };
  }

  if (subject === "science") {
    const isCycle = /水|季節|循環|月|太陽|春|夏|秋|冬/.test(text);
    return {
      subject,
      title: isCycle ? "くり返しの図" : "理科の流れ",
      diagram: /月|太陽|地球/.test(text) ? "orbit" : isCycle ? "cycle" : "flow",
      keywords,
      steps: ["ものの名前を取り出す", "変化の順番を見る", "原因と結果をつなぐ"],
      memory: [
        { icon: "変", title: "変化", note: "どう変わったか" },
        { icon: "因", title: "原因", note: "なぜ起きたか" },
      ],
      data: { nodes: keywords.slice(0, 5) },
    };
  }

  if (subject === "social") {
    const isTimeline = /時代|歴史|年|縄文|弥生|奈良|平安|鎌倉/.test(text);
    return {
      subject,
      title: isTimeline ? "年表の図" : "社会の図",
      diagram: isTimeline ? "timeline" : /北|南|東|西|地図|県|都道府県/.test(text) ? "map" : "flow",
      keywords,
      steps: ["場所・人・時代を取り出す", "順番や位置を図にする", "関係を声に出す"],
      memory: [
        { icon: "場", title: "場所", note: "どこかを見る" },
        { icon: "時", title: "時代", note: "いつかを見る" },
      ],
      data: isTimeline ? { events: keywords.slice(0, 7) } : { nodes: keywords.slice(0, 5), center: keywords[0] || "中心" },
    };
  }

  return {
    subject,
    title: "文の図",
    diagram: /なぜ|だから|理由|原因/.test(text) ? "cause" : /主張|理由|例|段落|要旨/.test(text) ? "structure" : "sentence",
    keywords,
    steps: ["だれ・何を探す", "つながりの言葉を見る", "聞かれているところに印をつける"],
    memory: [
      { icon: "文", title: "言葉", note: "大事な語を取り出す" },
      { icon: "問", title: "問い", note: "何を聞かれているか" },
    ],
    data: {
      actors: keywords.slice(0, 1),
      places: keywords.slice(1, 2),
      actions: keywords.slice(2, 3),
      cause: keywords[0] || "原因",
      connector: "だから",
      effect: keywords[1] || "結果",
    },
  };
}

function inferSubject(text, numbers) {
  if (numbers.length || /足|たし|引き|ひき|かけ|割|わり|面積|速さ|平均|割合|分数|cm|km|円|個|本|人/.test(text)) {
    return "math";
  }
  if (/太陽|月|水|雲|雨|植物|花|実|電気|磁石|生き物|空気|受粉|理科/.test(text)) {
    return "science";
  }
  if (/県|都道府県|歴史|時代|農家|店|工業|憲法|政治|地図|社会|市|町|村/.test(text)) {
    return "social";
  }
  return "japanese";
}

function extractNumbers(text) {
  const arabic = text.match(/\d+(?:\.\d+)?/g) || [];
  return arabic.map(Number).filter((value) => Number.isFinite(value));
}

function extractKeywords(text) {
  const quoted = [...text.matchAll(/[「『]([^」』]+)[」』]/g)].map((match) => match[1]);
  const nouns = text
    .replace(/[、。，．！？!?]/g, " ")
    .split(/\s+/)
    .flatMap((chunk) => chunk.split(/(?=が|は|を|に|へ|で|と|から|まで|です|ます)/))
    .map((word) => word.replace(/^(が|は|を|に|へ|で|と|から|まで)/, "").trim())
    .filter((word) => word.length >= 2 && word.length <= 8)
    .filter((word) => !/あります|します|です|ます|ください|答え|すか|ですか|何ですか/.test(word));
  return [...new Set([...quoted, ...nouns])].slice(0, 8);
}

function markProblem(problem, action, options = {}) {
  const record = state.records[problem.id] || {
    id: problem.id,
    attempts: 0,
    correct: 0,
    retry: 0,
    streak: 0,
    firstAt: new Date().toISOString(),
    lastAt: null,
    nextAt: todayKey(),
  };

  if (action === "solved") {
    record.attempts += 1;
    record.correct += 1;
    record.streak += 1;
    record.nextAt = addDaysKey(Math.min(record.streak, 4));
  } else if (action === "retry") {
    record.attempts += 1;
    record.retry += 1;
    record.streak = 0;
    record.nextAt = todayKey();
  } else if (action === "pin") {
    record.nextAt = todayKey();
  }

  record.lastAt = new Date().toISOString();
  state.records[problem.id] = record;
  state.history.unshift({
    id: problem.id,
    action,
    at: new Date().toISOString(),
    title: problem.title,
    subject: problem.subject,
    grade: problem.grade,
  });
  state.history = state.history.slice(0, 120);

  saveState();
  renderReview();
  renderRecord();

  if (!options.silent) {
    state.activeView = action === "pin" ? "review" : state.activeView;
    renderView();
  }
}

function showPraise(praise) {
  els.praiseToast.classList.remove("retry-toast");
  els.praiseToast.textContent = `${praise.title} ${praise.message}`;
  els.praiseToast.classList.remove("hidden");
}

function showAnswerNudge(problem, message) {
  els.praiseToast.classList.add("retry-toast");
  els.praiseToast.textContent = message;
  els.praiseToast.classList.remove("hidden");
  revealPrimaryHint(problem);
}

function checkAnswer(problem, input) {
  const typed = input.trim();
  if (!typed) {
    return { correct: false, message: "答えを書いてから、答え合わせを押してね。" };
  }

  const expectedAnswers = [problem.answer, ...(problem.expectedAnswers || [])].filter(Boolean);
  const typedNumbers = extractNumbers(typed);

  for (const expected of expectedAnswers) {
    const expectedNumbers = extractNumbers(String(expected));
    if (expectedNumbers.length && numbersMatch(typedNumbers, expectedNumbers)) {
      return { correct: true };
    }

    const normalizedTyped = normalizeAnswer(typed);
    const normalizedExpected = normalizeAnswer(expected);
    if (!normalizedExpected) continue;
    if (
      normalizedTyped === normalizedExpected ||
      normalizedTyped.includes(normalizedExpected) ||
      (normalizedTyped.length >= 2 && normalizedExpected.includes(normalizedTyped))
    ) {
      return { correct: true };
    }
  }

  return {
    correct: false,
    message: "惜しい。答えはまだ出さないね。黄色の手がかりと図を見て、もう一回だけ考えてみよう。",
  };
}

function numbersMatch(typedNumbers, expectedNumbers) {
  if (typedNumbers.length < expectedNumbers.length) return false;
  return expectedNumbers.every((expected, index) => typedNumbers[index] === expected);
}

function normalizeAnswer(value) {
  return String(value)
    .toLowerCase()
    .replace(/[Ａ-Ｚａ-ｚ０-９]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0xfee0))
    .replace(/[ \t\n\r　。、，．・:：;；!！?？「」『』（）()［］\[\]【】\-ー→]/g, "")
    .replace(/です|ます|でした|でした。|だよ|こたえ|答え/g, "");
}

function showFullExplanation(problem) {
  const traps = problem.reframe?.length
    ? problem.reframe
    : ["問題文の言い方が変わっても、聞かれていることを先に見る", "数字や大事な言葉を一つずつ図に置く"];
  const nextTip = subjectNextTip(problem.subject);

  els.modelAnswer.innerHTML = `
    <div class="explanation-card">
      <div class="explanation-answer">
        <span>答え</span>
        <strong>${escapeHtml(problem.answer)}</strong>
      </div>
      <div class="explanation-block">
        <span>まず見るところ</span>
        <ul>${problem.keywords.map((keyword) => `<li>${escapeHtml(keyword)}</li>`).join("")}</ul>
      </div>
      <div class="explanation-block">
        <span>解き方</span>
        <ol>${problem.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
      </div>
      <div class="explanation-block">
        <span>図の使い方</span>
        <p>${escapeHtml(diagramExplanation(problem))}</p>
      </div>
      <div class="explanation-block">
        <span>まちがえやすいところ</span>
        <ul>${traps.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </div>
      <div class="explanation-block">
        <span>次に同じタイプが出たら</span>
        <p>${escapeHtml(nextTip)}</p>
      </div>
    </div>
  `;
}

function clearPraise() {
  els.praiseToast.classList.remove("retry-toast");
  els.praiseToast.classList.add("hidden");
  els.praiseToast.textContent = "";
}

function diagramExplanation(problem) {
  const label = diagramLabel(problem.diagram);
  const explanations = {
    numberline: "数直線では、ふえる時は右へ、へる時は左へ動かす。止まった場所が答えになる。",
    groups: "まとまりの図では、1つ分の数と、まとまりの数を分けて見る。全部を聞かれたら同じ数をくり返す。",
    bar: "線分図では、全部と1つ分を分けて見る。何を分けているのかを言葉で確認する。",
    sentence: "文の部品の図では、だれ・どこ・何をした、の順に分けると読みやすくなる。",
    flow: "順番の図では、左から右へ読んで、時間や手順が前後しないようにする。",
    cycle: "循環の図では、最後で終わりではなく、また最初にもどるところを見る。",
    classify: "分類の図では、似ているものを同じ箱に入れる。丸暗記よりもまとまりで覚える。",
    map: "場所の図では、中心を決めて、東西南北や上下左右で位置を確認する。",
    structure: "構造の図では、中心になる考えを上に置き、理由や例がそれを支えていると見る。",
    cause: "原因と結果の図では、だから・なのでの前が理由、後ろが結果になることが多い。",
    area: "面積の図では、たてのます目と横のます目をかける。どちらか一方だけを数えない。",
    rate: "速さの図では、道のりを時間で分けて、1時間分や1分分を考える。",
    clock: "時計の図では、長い針で分、短い針で時を読む。短い針だけで決めない。",
    angle: "角度の図では、中心と0度を合わせて、もう一方の辺が指す数字を読む。",
    orbit: "天体の図では、光を出すものと、光を反射するものを分けて見る。",
    timeline: "年表では、古いものを左、新しいものを右に置いて、順番で覚える。",
  };
  return explanations[problem.diagram] || `${label}を使って、問題文の大事な言葉を目で見える形にする。`;
}

function subjectNextTip(subject) {
  const tips = {
    japanese: "問いの最後を先に見て、何を答える問題か決めてから本文を見る。",
    math: "数字だけを見ずに、何がふえるのか、へるのか、分けるのかを言葉で言う。",
    science: "名前を覚えるだけでなく、変化の順番や原因と結果を図にする。",
    social: "一つずつ丸暗記する前に、場所・時代・役目のまとまりで箱に分ける。",
  };
  return tips[subject] || "言葉だけで覚えにくい時は、絵・音・まとまりを使って確認する。";
}

function buildPraise(problem) {
  const subjectPraise = {
    japanese: [
      "言葉の手がかりを見つけられたの、すごく大事な力だよ。",
      "文を分けて考えられたね。読解の力がちゃんと育ってる。",
    ],
    math: [
      "数を図にして考えられたのが最高。これは算数の大事な武器だよ。",
      "式だけにしないで、意味を見て解けたね。めちゃくちゃいい。",
    ],
    science: [
      "理科の流れを絵でつかめたね。好きな力がちゃんと点数につながっていくよ。",
      "変化やつながりを見られたのがすごい。観察する力が光ってる。",
    ],
    social: [
      "暗記を丸ごと覚えようとせず、まとまりで見られたね。これは強い覚え方だよ。",
      "場所や順番を図で整理できたね。社会の暗記が少し軽くなる考え方だよ。",
    ],
    english: [
      "英語を絵と音で結びつけられたね。読める前に分かる力も大切だよ。",
      "知らない言葉でも、意味の箱に入れて考えられたのがすごい。",
    ],
  };
  const titles = [
    "すごい、正解！",
    "今の解き方、最高！",
    "よく見て考えたね！",
    "ばっちりできた！",
    "大成功！",
  ];
  const general = [
    "一回で覚えきれなくても大丈夫。今、ちゃんと戻って考えられたことが力になってるよ。",
    "問題を見て、図を見て、順番に進められたね。この進め方は次の問題でも使えるよ。",
    "できた結果だけじゃなくて、考えた途中がすごくよかったよ。",
    "前より一歩進んだね。こういう一歩を積み重ねるのが本当に強い。",
  ];
  return {
    title: pick(titles),
    message: pick([...(subjectPraise[problem.subject] || []), ...general]),
  };
}

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function renderReview() {
  const records = Object.values(state.records);
  const dueCount = records.filter((record) => isDue(record)).length;
  const retryCount = records.filter((record) => record.retry > 0 && record.streak < 2).length;
  els.reviewSummaryText.textContent = `今日 ${dueCount}問 / もう一回 ${retryCount}問 / 全部 ${records.length}問`;

  document.querySelectorAll("[data-review-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.reviewFilter === state.reviewFilter);
  });

  const items = reviewItems();
  if (!items.length) {
    els.reviewList.innerHTML = `<div class="empty-state">問題を解くとここに残ります</div>`;
    return;
  }

  els.reviewList.innerHTML = items
    .map(({ problem, record }) => {
      const status = record.streak >= 2 ? "得意" : record.retry > 0 ? "もう一回" : "今日";
      const last = record.lastAt ? formatDate(record.lastAt) : "未記録";
      return `
        <article class="review-card">
          <header>
            <div>
              <h3>${escapeHtml(problem.title)}</h3>
              <p>${problem.grade}年 ${SUBJECT_LABELS[problem.subject]} / ${escapeHtml(problem.unit)}</p>
            </div>
            <span class="status-pill">${status}</span>
          </header>
          <p>${escapeHtml(problem.text)}</p>
          <p class="mini-label">できた ${record.correct}回 / もう一回 ${record.retry}回 / 最後 ${last}</p>
          <div class="review-card-actions">
            <button class="secondary-button" type="button" data-open-problem="${problem.id}">開く</button>
            <button class="success-button" type="button" data-review-action="solved" data-problem-id="${problem.id}">できた</button>
            <button class="warn-button" type="button" data-review-action="retry" data-problem-id="${problem.id}">もう一回</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function reviewItems() {
  return Object.values(state.records)
    .map((record) => ({ record, problem: getProblemById(record.id) }))
    .filter((item) => item.problem)
    .filter(({ record }) => {
      if (state.reviewFilter === "all") return true;
      if (state.reviewFilter === "retry") return record.retry > 0 && record.streak < 2;
      return isDue(record);
    })
    .sort((a, b) => {
      const aDue = a.record.nextAt || todayKey();
      const bDue = b.record.nextAt || todayKey();
      if (aDue !== bDue) return aDue.localeCompare(bDue);
      return new Date(b.record.lastAt || 0) - new Date(a.record.lastAt || 0);
    });
}

function isDue(record) {
  return (record.nextAt || todayKey()) <= todayKey();
}

function renderRecord() {
  const records = Object.values(state.records);
  const solved = records.reduce((sum, record) => sum + record.correct, 0);
  const retry = records.reduce((sum, record) => sum + record.retry, 0);
  const streak = records.filter((record) => record.streak >= 2).length;

  els.statsGrid.innerHTML = [
    ["復習箱", records.length],
    ["できた", solved],
    ["もう一回", retry],
    ["得意", streak],
  ]
    .map(
      ([label, value]) => `
      <div class="stat-card">
        <span>${label}</span>
        <strong>${value}</strong>
      </div>
    `,
    )
    .join("");

  els.historyList.innerHTML = state.history.length
    ? state.history
        .slice(0, 18)
        .map((item) => {
          const actionLabel = item.action === "solved" ? "できた" : item.action === "retry" ? "もう一回" : "復習箱へ";
          return `
            <div class="history-item">
              <strong>${actionLabel}: ${escapeHtml(item.title)}</strong>
              <span>${formatDate(item.at)} / ${item.grade}年 ${SUBJECT_LABELS[item.subject]}</span>
            </div>
          `;
        })
        .join("")
    : `<div class="empty-state">まだ記録はありません</div>`;

  els.teacherNote.value = state.teacherNote || "";
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function addDaysKey(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "未記録";
  return `${date.getMonth() + 1}/${date.getDate()} ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeSvg(value) {
  return escapeHtml(value);
}

init();
