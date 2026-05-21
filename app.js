/* ==========================================
   SYCK DRINK - ゲームコアロジック (仕様変更対応版)
 ========================================== */

// 1. 各種ゲームデータ定義
const prefGridData = [
    { id: 1, name: "北海道", kana: "ほっかいどう", capital: "札幌", fullName: "北海道", fullCapital: "札幌市", col: 10, row: 1, region: "pref-hokkaido" },
    { id: 2, name: "青森", kana: "あおもり", capital: "青森", fullName: "青森県", fullCapital: "青森市", col: 10, row: 3, region: "pref-tohoku" },
    { id: 3, name: "岩手", kana: "いわて", capital: "盛岡", fullName: "岩手県", fullCapital: "盛岡市", col: 10, row: 4, region: "pref-tohoku" },
    { id: 4, name: "宮城", kana: "みやぎ", capital: "仙台", fullName: "宮城県", fullCapital: "仙台市", col: 10, row: 5, region: "pref-tohoku" },
    { id: 5, name: "秋田", kana: "あきた", capital: "秋田", fullName: "秋田県", fullCapital: "秋田市", col: 9, row: 4, region: "pref-tohoku" },
    { id: 6, name: "山形", kana: "やまがた", capital: "山形", fullName: "山形県", fullCapital: "山形市", col: 9, row: 5, region: "pref-tohoku" },
    { id: 7, name: "福島", kana: "ふくしま", capital: "福島", fullName: "福島県", fullCapital: "福島市", col: 10, row: 6, region: "pref-tohoku" },
    { id: 8, name: "茨城", kana: "いばらき", capital: "水戸", fullName: "茨城県", fullCapital: "水戸市", col: 10, row: 7, region: "pref-kanto" },
    { id: 9, name: "栃木", kana: "とちぎ", capital: "宇都宮", fullName: "栃木県", fullCapital: "宇都宮市", col: 9, row: 7, region: "pref-kanto" },
    { id: 10, name: "群馬", kana: "ぐんま", capital: "前橋", fullName: "群馬県", fullCapital: "前橋市", col: 8, row: 7, region: "pref-kanto" },
    { id: 11, name: "埼玉", kana: "さいたま", capital: "さいたま", fullName: "埼玉県", fullCapital: "さいたま市", col: 9, row: 8, region: "pref-kanto" },
    { id: 12, name: "千葉", kana: "ちば", capital: "千葉", fullName: "千葉県", fullCapital: "千葉市", col: 10, row: 8, region: "pref-kanto" },
    { id: 13, name: "東京", kana: "とうきょう", capital: "東京", fullName: "東京都", fullCapital: "新宿区", col: 9, row: 9, region: "pref-kanto" },
    { id: 14, name: "神奈川", kana: "かながわ", capital: "横浜", fullName: "神奈川県", fullCapital: "横浜市", col: 9, row: 10, region: "pref-kanto" },
    { id: 15, name: "新潟", kana: "いいがた", capital: "新潟", fullName: "新潟県", fullCapital: "新潟市", col: 8, row: 6, region: "pref-chubu" },
    { id: 16, name: "富山", kana: "とやま", capital: "富山", fullName: "富山県", fullCapital: "富山市", col: 7, row: 6, region: "pref-chubu" },
    { id: 17, name: "石川", kana: "いしかわ", capital: "金沢", fullName: "石川県", fullCapital: "金沢市", col: 6, row: 5, region: "pref-chubu" },
    { id: 18, name: "福井", kana: "ふくい", capital: "福井", fullName: "福井県", fullCapital: "福井市", col: 6, row: 6, region: "pref-chubu" },
    { id: 19, name: "山梨", kana: "やまなし", capital: "甲府", fullName: "山梨県", fullCapital: "甲府市", col: 8, row: 8, region: "pref-chubu" },
    { id: 20, name: "長野", kana: "ながの", capital: "長野", fullName: "長野県", fullCapital: "長野市", col: 7, row: 7, region: "pref-chubu" },
    { id: 21, name: "岐阜", kana: "ぎふ", capital: "岐阜", fullName: "岐阜県", fullCapital: "岐阜市", col: 7, row: 8, region: "pref-chubu" },
    { id: 22, name: "静岡", kana: "しずおか", capital: "静岡", fullName: "静岡県", fullCapital: "静岡市", col: 8, row: 9, region: "pref-chubu" },
    { id: 23, name: "愛知", kana: "あいち", capital: "名古屋", fullName: "愛知県", fullCapital: "名古屋市", col: 7, row: 9, region: "pref-chubu" },
    { id: 24, name: "三重", kana: "みえ", capital: "津", fullName: "三重県", fullCapital: "津市", col: 6, row: 9, region: "pref-kinki" },
    { id: 25, name: "滋賀", kana: "しが", capital: "大津", fullName: "滋賀県", fullCapital: "大津市", col: 6, row: 8, region: "pref-kinki" },
    { id: 26, name: "京都", kana: "きょうと", capital: "京都", fullName: "京都府", fullCapital: "京都市", col: 5, row: 7, region: "pref-kinki" },
    { id: 27, name: "大阪", kana: "おおさか", capital: "大阪", fullName: "大阪府", fullCapital: "大阪市", col: 5, row: 8, region: "pref-kinki" },
    { id: 28, name: "兵庫", kana: "ひょうご", capital: "神戸", fullName: "兵庫県", fullCapital: "神戸市", col: 5, row: 6, region: "pref-kinki" },
    { id: 29, name: "奈良", kana: "なら", capital: "奈良", fullName: "奈良県", fullCapital: "奈良市", col: 6, row: 7, region: "pref-kinki" },
    { id: 30, name: "和歌山", kana: "わかやま", capital: "和歌山", fullName: "和歌山県", fullCapital: "和歌山市", col: 6, row: 10, region: "pref-kinki" },
    { id: 31, name: "鳥取", kana: "とっとり", capital: "鳥取", fullName: "鳥取県", fullCapital: "鳥取市", col: 4, row: 6, region: "pref-chugoku" },
    { id: 32, name: "島根", kana: "しまね", capital: "松江", fullName: "島根県", fullCapital: "松江市", col: 3, row: 6, region: "pref-chugoku" },
    { id: 33, name: "岡山", kana: "おかやま", capital: "岡山", fullName: "岡山県", fullCapital: "岡山市", col: 4, row: 7, region: "pref-chugoku" },
    { id: 34, name: "広島", kana: "ひろしま", capital: "広島", fullName: "広島県", fullCapital: "広島市", col: 3, row: 7, region: "pref-chugoku" },
    { id: 35, name: "山口", kana: "やまぐち", capital: "山口", fullName: "山口県", fullCapital: "山口市", col: 2, row: 7, region: "pref-chugoku" },
    { id: 36, name: "徳島", kana: "とくしま", capital: "徳島", fullName: "徳島県", fullCapital: "徳島市", col: 4, row: 9, region: "pref-shikoku" },
    { id: 37, name: "香川", kana: "かがわ", capital: "高松", fullName: "香川県", fullCapital: "高松市", col: 3, row: 9, region: "pref-shikoku" },
    { id: 38, name: "愛媛", kana: "えひめ", capital: "松山", fullName: "愛媛県", fullCapital: "松山市", col: 2, row: 9, region: "pref-shikoku" },
    { id: 39, name: "高知", kana: "こうち", capital: "高知", fullName: "高知県", fullCapital: "高知市", col: 3, row: 10, region: "pref-shikoku" },
    { id: 40, name: "福岡", kana: "ふくおか", capital: "福岡", fullName: "福岡県", fullCapital: "福岡市", col: 1, row: 8, region: "pref-kyushu" },
    { id: 41, name: "佐賀", kana: "さが", capital: "佐賀", fullName: "佐賀県", fullCapital: "佐賀市", col: 0, row: 8, region: "pref-kyushu" },
    { id: 42, name: "長崎", kana: "ながさき", capital: "長崎", fullName: "長崎県", fullCapital: "長崎市", col: 0, row: 9, region: "pref-kyushu" },
    { id: 43, name: "熊本", kana: "くまもと", capital: "熊本", fullName: "熊本県", fullCapital: "熊本市", col: 1, row: 9, region: "pref-kyushu" },
    { id: 44, name: "大分", kana: "おおいた", capital: "大分", fullName: "大分県", fullCapital: "大分市", col: 2, row: 8, region: "pref-kyushu" },
    { id: 45, name: "宮崎", kana: "miやざき", capital: "宮崎", fullName: "宮崎県", fullCapital: "宮崎市", col: 2, row: 10, region: "pref-kyushu" },
    { id: 46, name: "鹿児島", kana: "かごしま", capital: "鹿児島", fullName: "鹿児島県", fullCapital: "鹿児島市", col: 1, row: 10, region: "pref-kyushu" },
    { id: 47, name: "沖縄", kana: "おきなわ", capital: "那覇", fullName: "沖縄県", fullCapital: "那覇市", col: 10, row: 11, region: "pref-kyushu" }
];

// ② 多数決のお題データ
const voteQuestions = [
    { question: "好きな牛丼店は？", choices: ["すき家", "吉野家", "松屋", "自家製"] },
    { question: "好きなハンバーガー店は？", choices: ["マクドナルド", "モスバーガー", "ロッテリア", "バーガーキング"] },
    { question: "好きな回転寿司は？", choices: ["スシロー", "くら寿司", "はま寿司"] },
    { question: "好きなラーメン店は？", choices: ["一蘭", "一風堂", "天下一品", "ラーメン二郎"] },
    { question: "好きなコンビニは？", choices: ["セブン-イレブン", "ファミリーマート", "ローソン", "ミニストップ"] },
    { question: "好きなビールは？", choices: ["アサヒ", "キリン", "サッポロ", "サントリー"] },
    { question: "好きな和菓子は？", choices: ["団子", "大福", "どら焼き", "羊羹"] },
    { question: "好きな唐揚げの味は？", choices: ["醤油", "塩", "にんにく", "スパイス"] },
    { question: "好きな丼ものは？", choices: ["親子丼", "カツ丼", "天丼", "牛丼"] },
    { question: "好きなパスタは？", choices: ["ミートソース", "カルボナーラ", "ペペロンチーノ", "和風"] },
    { question: "好きな焼肉の部位は？", choices: ["タン", "カルビ", "ロース", "ハラミ"] },
    { question: "好きなおやつは？", choices: ["ポテチ", "チョコ", "クッキー", "せんべい"] },
    { question: "好きな寿司ネタは？", choices: ["マグロ", "サーモン", "エビ", "イカ"] },
    { question: "好きな音楽ジャンルは？", choices: ["洋楽", "ロック", "HIPHOP", "KPOP"] },
    { question: "好きな映画ジャンルは？", choices: ["アクション", "コメディ", "サスペンス", "恋愛"] },
    { question: "好きな中華料理は？", choices: ["餃子", "麻婆豆腐", "チャーハン", "酢豚"] },
    { question: "好きなおにぎりの具は？", choices: ["ツナマヨ", "鮭", "梅", "昆布"] },
    { question: "全財産と引き換えに1つ手に入るなら？", choices: ["絶対的に健康な身体", "絶対的な頭脳", "宝くじ1億当たる可能性50%", "数時間後の未来が見える能力"] },
    { question: "無人島に持って行くなら？", choices: ["ナイフ", "スマホ（電波なし）", "ライター", "釣り道具"] },
    { question: "無人島に持って行くなら？", choices: ["漫画1作品全巻", "ドラえもん（道具1つ）", "親友ひとり", "無限に水が出る装置"] },
    { question: "落として一番ショックなものは？", choices: ["財布", "携帯", "イヤフォン", "家の鍵"] },
    { question: "一番触りたくないのは？", choices: ["セミ", "G", "カエル", "クモ"] },
    { question: "一番好きな季節は？", choices: ["春", "夏", "秋", "冬"] },
    { question: "好きな色は？", choices: ["赤", "青", "黄", "緑"] },
    { question: "パートナーに最も望むものは？", choices: ["金", "性格", "顔", "エロ"] },
    { question: "一番強い欲求は？", choices: ["性欲", "食欲", "睡眠欲"] },
    { question: "旅行で最も重視するのは？", choices: ["食事", "観光", "宿"] },
    { question: "好きな焼き鳥は？", choices: ["ねぎま", "ぼんじり", "皮", "砂肝"] },
    { question: "生まれ変わるなら？", choices: ["今のまま", "天才だけど金のないブス", "大富豪だけど馬鹿でブス", "イケメンだけど馬鹿で金がない"] },
    { question: "好きなゲームジャンルは？", choices: ["RPG", "アクション", "シューティング", "パズル"] },
    { question: "付き合うならどのタイプが許せる？", choices: ["ベロにピアス", "背中に刺青", "浮気性", "性欲ゼロ"] },
    { question: "恋人にするならどれが一番マシ？", choices: ["タバコ吸う", "うんこ臭い", "足臭い", "男友達しかいない"] },
    { question: "もし人生をやり直せるなら？", choices: ["小学校から", "中学校から", "高校から", "大学生or社会人から"] },
    { question: "1つだけ超能力が得られるなら？", choices: ["時間を止める", "瞬間移動できる", "ものが透けて見える", "人の心の声が聞こえる"] }
];

// ④ 100万円もらえるが○○
const millionQuestions = [
    { question: "100万円もらえるが一生○○禁止！どれを選ぶ？", choices: ["肉禁止", "魚禁止", "酒禁止", "炭酸禁止"] },
    { question: "100万円もらえるが一生○○禁止！どれを選ぶ？", choices: ["スマホ禁止", "SNS禁止", "音楽禁止", "ネットショッピング禁止"] },
    { question: "100万円もらえるが一生○○禁止！どれを選ぶ？", choices: ["夜更かし禁止", "二度寝禁止", "エレベーター禁止", "オ○ニー禁止"] },
    { question: "100万円もらえるが一生○○禁止！どれを選ぶ？", choices: ["愚痴禁止", "嘘禁止", "異性と会話禁止", "感謝禁止"] },
    { question: "100万円もらえるが次のうちどれかに感染・発症するなら？", choices: ["骨折", "胃腸炎", "コロナ", "おたふく"] },
    { question: "100万円もらえるがこの生活リズムになるなら？", choices: ["毎日5時起き", "夜22時就寝", "1日自由時間30分", "休日なし"] },
    { question: "100万円もらえるがこの身体的縛りを受けるなら？", choices: ["利き手使用禁止", "片目アイマスク生活", "1日1食", "シャワー禁止"] },
    { question: "100万円もらえるが今の仕事でこの条件になるなら？", choices: ["残業手当なし", "有給使用禁止", "雑用担当固定", "上司と毎日1on1"] }
];

// ⑤ 人狼（ワードウルフ）お題データ (正直者 / 嘘つき)
const wolfPairs = [
    ["バナナ", "レモン"],
    ["カレーライス", "ハヤシライス"],
    ["ハイボール", "グレフルサワー"],
    ["Red Bull", "モンスターエナジー"],
    ["そば", "うどん"],
    ["ラーメン", "焼きそば"],
    ["野球", "ソフトボール"],
    ["サッカー", "フットサル"],
    ["牡蠣", "ウニ"],
    ["朝起きて最初にすること", "家に帰って最初にすること"],
    ["一人で行きたい場所", "誰かと行きたい場所"],
    ["今までで一番高い買い物", "今までで一番後悔した買い物"],
    ["無駄遣いだと思うもの", "必要経費だと思うもの"],
    ["大谷翔平", "イチロー"],
    ["大坂なおみ", "八村塁"],
    ["寿司", "回転寿司"],
    ["コーヒー", "カフェオレ"],
    ["明石家さんま", "ダウンタウン 松本人志"],
    ["菅田将暉", "山﨑賢人"],
    ["木村拓哉", "福山雅治"],
    ["あいみょん", "YOASOBI"],
    ["孫悟空", "ルフィ"],
    ["ドラえもん", "クレヨンしんちゃん"],
    ["ナルト", "炭治郎"],
    ["日本酒", "焼酎"],
    ["ダルビッシュ有", "田中将大"],
    ["佐藤健", "松坂桃李"],
    ["米津玄師", "King Gnu"],
    ["都会", "田舎"],
    ["新垣結衣", "橋本環奈"],
    ["RADWIMPS", "ONE OK ROCK"],
    ["Official髭男dism", "Mrs. GREEN APPLE"],
    ["Vaundy", "藤井風"],
    ["小栗旬", "藤原竜也"]
];

// ⑥ 運ゲールーレットの項目と確率
const eventWheelSectors = [
    { label: "+1pt", prob: 0.10, color: "#9d00ff", scoreEffect: (p) => p.score += 1 },
    { label: "+2pt", prob: 0.05, color: "#00f0ff", scoreEffect: (p) => p.score += 2 },
    { label: "+5pt", prob: 0.02, color: "#ffeb3b", scoreEffect: (p) => p.score += 5 },
    { label: "何もなし", prob: 0.10, color: "#555555", scoreEffect: (p) => {} },
    { label: "7ptになる", prob: 0.02, color: "#39ff14", scoreEffect: (p) => p.score = 7 },
    { label: "-1pt", prob: 0.15, color: "#ff007f", scoreEffect: (p) => p.score = Math.max(0, p.score - 1) },
    { label: "-2pt", prob: 0.06, color: "#ff3333", scoreEffect: (p) => p.score = Math.max(0, p.score - 2) },
    { label: "0ptになる", prob: 0.10, color: "#000000", scoreEffect: (p) => p.score = 0 },
    { label: "とりあえず飲め🍻", prob: 0.20, color: "#ffaa00", scoreEffect: (p) => p.mustDrink = true },
    { label: "自分以外全員飲め🍻", prob: 0.10, color: "#ff5500", scoreEffect: (p) => p.everyoneElseDrink = true },
    { label: "全員-1pt", prob: 0.10, color: "#440066", scoreEffect: (p) => p.allMinusOne = true }
];

// 2. 音声合成効果音
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playSound(type) {
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;

    if (type === 'click') {
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(100, now + 0.1);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
    } else if (type === 'correct') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
        osc.frequency.setValueAtTime(1046.50, now + 0.24); // C6
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.5);
        osc.start(now);
        osc.stop(now + 0.5);
    } else if (type === 'wrong') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.linearRampToValueAtTime(80, now + 0.3);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
    } else if (type === 'spin') {
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.linearRampToValueAtTime(800, now + 0.5);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.5);
        osc.start(now);
        osc.stop(now + 0.5);
    } else if (type === 'fanfare') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.15); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.3); // G5
        osc.frequency.setValueAtTime(1046.50, now + 0.45); // C6
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 1.0);
        osc.start(now);
        osc.stop(now + 1.0);
    } else if (type === 'alert') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.setValueAtTime(440, now + 0.25);
        osc.frequency.setValueAtTime(880, now + 0.5);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.linearRampToValueAtTime(0.01, now + 0.75);
        osc.start(now);
        osc.stop(now + 0.75);
    }
}

// 3. アプリの状態管理変数
let players = [];
let originalPlayersOrder = []; // 決定されたプレイ順
let currentTurn = 1;
let historyQuestions = {
    quiz: [],      // 都道府県ID
    vote: [],      // 多数決インデックス
    million: [],   // 100万円インデックス
    wolf: []       // 人狼インデックス
};

// 現在のアクティブミニゲーム情報
let currentGameType = null; // 'quiz', 'vote', 'stopwatch', 'million', 'wolf'

// 4. 初期表示コントロール
document.addEventListener("DOMContentLoaded", () => {
    setupPlayerInputs(4);

    document.getElementById("start-setup-btn").addEventListener("click", () => {
        playSound('click');
        submitSetup();
    });

    document.getElementById("spin-order-btn").addEventListener("click", () => {
        playSound('click');
        spinOrderRoulette();
    });

    document.getElementById("confirm-order-btn").addEventListener("click", () => {
        playSound('click');
        startGame();
    });

    document.getElementById("draw-game-btn").addEventListener("click", () => {
        playSound('click');
        drawNextGame();
    });

    document.getElementById("start-game-btn").addEventListener("click", () => {
        playSound('click');
        startActiveGame();
    });

    document.getElementById("toggle-sidebar-btn").addEventListener("click", () => {
        playSound('click');
        document.getElementById("sidebar").classList.toggle("open");
        document.getElementById("sidebar-overlay").classList.toggle("open");
    });

    document.getElementById("close-sidebar-btn").addEventListener("click", () => {
        playSound('click');
        document.getElementById("sidebar").classList.remove("open");
        document.getElementById("sidebar-overlay").classList.remove("open");
    });

    document.getElementById("sidebar-overlay").addEventListener("click", () => {
        document.getElementById("sidebar").classList.remove("open");
        document.getElementById("sidebar-overlay").classList.remove("open");
    });

    document.getElementById("next-turn-btn").addEventListener("click", () => {
        playSound('click');
        advanceTurn();
    });

    document.getElementById("restart-game-btn").addEventListener("click", () => {
        playSound('click');
        location.reload();
    });
});

// 画面切り替えのヘルパー
function changeScreen(screenId) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    const screenEl = document.getElementById(screenId);
    if (screenEl) {
        screenEl.classList.add("active");
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 5. プレイヤー初期設定
function adjustPlayers(diff) {
    playSound('click');
    const input = document.getElementById("player-count");
    let val = parseInt(input.value) + diff;
    if (val >= 3 && val <= 15) {
        input.value = val;
        setupPlayerInputs(val);
    }
}

// プレイヤー名簿用の入力欄構築
function setupPlayerInputs(count) {
    const list = document.getElementById("name-inputs-list");
    list.innerHTML = "";
    for (let i = 1; i <= count; i++) {
        const wrapper = document.createElement("div");
        wrapper.className = "name-input-wrapper";
        
        const input = document.createElement("input");
        input.type = "text";
        input.id = `player-name-in-${i}`;
        input.placeholder = `プレイヤー ${i}`;
        input.required = true;
        input.value = `プレイヤー ${i}`;
        
        wrapper.appendChild(input);
        list.appendChild(wrapper);
    }
}

function submitSetup() {
    const count = parseInt(document.getElementById("player-count").value);
    players = [];
    originalPlayersOrder = [];
    
    for (let i = 1; i <= count; i++) {
        const nameVal = document.getElementById(`player-name-in-${i}`).value.trim();
        if (!nameVal) {
            alert(`プレイヤー ${i} の名前を入力してください。`);
            return;
        }
        players.push({
            id: i,
            name: nameVal,
            score: 0,
            scoreChange: 0,
            tempVote: null,
            tempTime: 0,
            tempDiff: 0,
            stopwatchTarget: 0,
            quizTargetPref: null,
            quizTargetType: '', // 'pref' or 'capital'
            quizAnswer: '',
            quizCorrect: false,
            wolfVoteTarget: null,
            hasRunReachEvent: false
        });
    }

    // 順番決めルーレット画面へ
    changeScreen("screen-order");
    initOrderRoulette();
}

// 6. スタートプレイヤー決定ルーレット (Canvas)
let rouletteAngle = 0;
let rouletteIsSpinning = false;
let orderList = [];

function initOrderRoulette() {
    orderList = [...players];
    drawRouletteCanvas(orderList);
}

function drawRouletteCanvas(list) {
    const canvas = document.getElementById("roulette-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const size = canvas.width;
    const center = size / 2;
    const radius = center - 10;
    
    ctx.clearRect(0, 0, size, size);
    
    const sliceAngle = (Math.PI * 2) / list.length;
    
    list.forEach((p, index) => {
        const start = rouletteAngle + sliceAngle * index;
        const end = start + sliceAngle;
        
        ctx.beginPath();
        ctx.moveTo(center, center);
        ctx.arc(center, center, radius, start, end);
        ctx.closePath();
        
        const hue = (360 / list.length) * index;
        ctx.fillStyle = `hsla(${hue}, 85%, 55%, 0.85)`;
        ctx.fill();
        
        ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.save();
        ctx.translate(center, center);
        ctx.rotate(start + sliceAngle / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 13px 'Noto Sans JP'";
        ctx.fillText(p.name, radius - 15, 5);
        ctx.restore();
    });
}

function spinOrderRoulette() {
    if (rouletteIsSpinning) return;
    rouletteIsSpinning = true;
    document.getElementById("spin-order-btn").disabled = true;
    
    let speed = 0.5 + Math.random() * 0.4;
    let friction = 0.985;
    
    function animate() {
        if (speed < 0.005) {
            rouletteIsSpinning = false;
            
            const sliceAngle = (Math.PI * 2) / orderList.length;
            let normalizedAngle = (-rouletteAngle - Math.PI/2) % (Math.PI * 2);
            if (normalizedAngle < 0) normalizedAngle += Math.PI * 2;
            
            // スタートプレイヤーを決定
            const chosenIndex = Math.floor(normalizedAngle / sliceAngle) % orderList.length;
            const chosenPlayer = orderList[chosenIndex];
            
            playSound('fanfare');
            
            // 決定したプレイヤー（C）から自動的に時計回り（C➔D➔A➔B）に再配置する
            const startIdx = players.findIndex(p => p.id === chosenPlayer.id);
            originalPlayersOrder = [];
            
            for (let i = 0; i < players.length; i++) {
                originalPlayersOrder.push(players[(startIdx + i) % players.length]);
            }
            
            // プレイヤー順序の再セット
            players = [...originalPlayersOrder];
            
            // UIへの順番リスト固定表示
            const listOl = document.getElementById("order-list-ol");
            listOl.innerHTML = "";
            players.forEach(p => {
                const li = document.createElement("li");
                li.textContent = p.name;
                listOl.appendChild(li);
            });
            
            document.getElementById("order-result-list").style.display = "block";
            document.getElementById("spin-order-btn").style.display = "none";
            document.getElementById("confirm-order-btn").style.display = "inline-flex";
            return;
        }
        
        rouletteAngle += speed;
        speed *= friction;
        
        drawRouletteCanvas(orderList);
        playSound('spin');
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

function startGame() {
    updateSidebar();
    document.getElementById("global-turn-container").style.display = "block";
    document.getElementById("toggle-sidebar-btn").style.display = "block";
    
    changeScreen("screen-main");
    prepareTurn();
}

function updateSidebar() {
    const sidebarList = document.getElementById("sidebar-player-list");
    sidebarList.innerHTML = "";
    
    // 現在の順番（playersの順番）通りにメンバーリストを常時固定表示
    players.forEach((p, idx) => {
        const card = document.createElement("div");
        card.className = "sidebar-player-card";
        if (p.score >= 6) card.classList.add("reach");
        
        // 現在のターン回答者（代表者）にハイライト
        const turnPlayerIdx = (currentTurn - 1) % players.length;
        if (players[turnPlayerIdx].id === p.id) {
            card.classList.add("active-turn");
        }
        
        card.innerHTML = `
            <div>
                <span style="font-size:0.8rem; color:#9ca3af; margin-right:5px;">${idx + 1}番</span>
                <span class="sidebar-player-name"></span>
            </div>
            <span class="sidebar-player-score">${p.score} pt</span>
        `;
        card.querySelector(".sidebar-player-name").textContent = p.name;
        sidebarList.appendChild(card);
    });
}

// 7. ターン進行とゲーム決定
let currentTurnPlayer = null;

function prepareTurn() {
    document.getElementById("main-turn-num").textContent = currentTurn;
    document.getElementById("global-turn-count").textContent = currentTurn;
    
    const turnPlayerIdx = (currentTurn - 1) % players.length;
    currentTurnPlayer = players[turnPlayerIdx];
    
    document.getElementById("next-game-title").textContent = "???";
    document.getElementById("next-game-desc").textContent = "ルーレットでゲームを決定します！";
    
    document.getElementById("draw-game-btn").style.display = "inline-flex";
    document.getElementById("start-game-btn").style.display = "none";
    
    updateSidebar();
}

// ゲームの抽選（重み付け）
function drawNextGame() {
    playSound('spin');
    
    const weights = [
        { type: 'quiz', weight: 20, title: "① 都道府県クイズ", desc: "全員挑戦！ランダムに割り当てられた異なる都道府県名or県庁所在地を入力して当てる！" },
        { type: 'vote', weight: 20, title: "② 多数決", desc: "全員が4択から選択し、多数派に属した人がポイント獲得！" },
        { type: 'stopwatch', weight: 25, title: "③ 体感・感覚", desc: "全員挑戦！プレイヤー別の異なる非公開目標秒数に一番近いタイミングで止めろ！" },
        { type: 'million', weight: 10, title: "④ 100万円もらえるが○○", desc: "究極の選択！多数派に属したプレイヤーがポイント獲得！" },
        { type: 'wolf', weight: 25, title: "⑤ 人狼 (ワードウルフ)", desc: "1人だけ違うお題。全員で非公開個別投票を行い人狼を見つけ出せ！" }
    ];
    
    const totalWeight = weights.reduce((sum, w) => sum + w.weight, 0);
    let rand = Math.random() * totalWeight;
    let selectedGame = weights[0];
    
    for (const w of weights) {
        if (rand < w.weight) {
            selectedGame = w;
            break;
        }
        rand -= w.weight;
    }
    
    currentGameType = selectedGame.type;
    
    const titleEl = document.getElementById("next-game-title");
    let rollCount = 0;
    const interval = setInterval(() => {
        titleEl.textContent = weights[rollCount % weights.length].title;
        rollCount++;
        if (rollCount > 10) {
            clearInterval(interval);
            titleEl.textContent = selectedGame.title;
            document.getElementById("next-game-desc").textContent = selectedGame.desc;
            
            document.getElementById("draw-game-btn").style.display = "none";
            document.getElementById("start-game-btn").style.display = "inline-flex";
            
            playSound('correct');
        }
    }, 100);
}

// 各種ゲームへの分岐
function startActiveGame() {
    players.forEach(p => p.scoreChange = 0);
    
    if (currentGameType === 'quiz') {
        initQuizGame();
    } else if (currentGameType === 'vote') {
        initVoteGame(false);
    } else if (currentGameType === 'stopwatch') {
        initStopwatchGame();
    } else if (currentGameType === 'million') {
        initVoteGame(true);
    } else if (currentGameType === 'wolf') {
        initWolfGame();
    }
}

// ==========================================
// ① 都道府県クイズ（全員別お題・入力式）
// ==========================================
let quizPlayerIdx = 0;
let quizSelectedPrefs = [];

function initQuizGame() {
    changeScreen("screen-game-quiz");
    
    document.getElementById("quiz-shield").style.display = "block";
    document.getElementById("quiz-play-box").style.display = "none";
    document.getElementById("quiz-result-box").style.display = "none";
    
    // 全員に重複しない都道府県をランダムで割り当て、出題タイプ（県名か県庁所在地）を決定
    quizSelectedPrefs = [];
    let availablePrefs = [...prefGridData];
    
    players.forEach(p => {
        const idx = Math.floor(Math.random() * availablePrefs.length);
        const pref = availablePrefs[idx];
        
        p.quizTargetPref = pref;
        p.quizTargetType = Math.random() < 0.5 ? 'pref' : 'capital';
        p.quizAnswer = '';
        p.quizCorrect = false;
        
        availablePrefs.splice(idx, 1);
    });
    
    quizPlayerIdx = 0;
    showQuizShield();
}

function showQuizShield() {
    document.getElementById("quiz-shield").style.display = "block";
    document.getElementById("quiz-play-box").style.display = "none";
    
    const p = players[quizPlayerIdx];
    document.getElementById("quiz-shield-player").textContent = p.name;
    
    document.getElementById("quiz-unlock-btn").onclick = () => {
        playSound('click');
        showQuizPlay();
    };
}

function showQuizPlay() {
    document.getElementById("quiz-shield").style.display = "none";
    document.getElementById("quiz-play-box").style.display = "block";
    
    const p = players[quizPlayerIdx];
    document.getElementById("quiz-player-name").textContent = `${p.name} さんの挑戦！`;
    
    // 日本地図を描画
    drawJapanGrid(p.quizTargetType === 'pref');
    
    // このプレイヤーのお題ハイライト
    const pref = p.quizTargetPref;
    setTimeout(() => {
        const tiles = document.querySelectorAll(".prefecture-tile");
        tiles.forEach(t => {
            if (parseInt(t.dataset.id) === pref.id) {
                t.classList.add("highlight");
            }
        });
    }, 100);
    
    // 出題テキスト設定
    const qText = document.getElementById("quiz-question-text");
    if (p.quizTargetType === 'capital') {
        qText.innerHTML = `ハイライトされた <span class="neon-text-pink">${pref.name}</span> の「<strong>県庁所在地</strong>」を入力してください。`;
    } else {
        qText.innerHTML = `ハイライトされた場所の「<strong>都道府県名</strong>」を入力してください。`;
    }
    
    // 入力欄リセット
    const input = document.getElementById("quiz-text-answer");
    input.value = "";
    input.placeholder = p.quizTargetType === 'capital' ? "例: 横浜市" : "例: 神奈川県";
    input.focus();
    
    // 回答するボタン
    document.getElementById("submit-quiz-btn").onclick = () => {
        playSound('click');
        
        const ans = input.value.trim();
        p.quizAnswer = ans;
        
        // 正誤判定（正式名称との完全一致のみ正解）
        const correctAns = p.quizTargetType === 'capital' ? pref.fullCapital : pref.fullName;
        if (ans === correctAns) {
            p.quizCorrect = true;
        } else {
            p.quizCorrect = false;
        }
        
        // 次のプレイヤーへ
        quizPlayerIdx++;
        if (quizPlayerIdx < players.length) {
            showQuizShield();
        } else {
            showQuizResults();
        }
    };
}

function showQuizResults() {
    document.getElementById("quiz-play-box").style.display = "none";
    document.getElementById("quiz-result-box").style.display = "block";
    
    playSound('fanfare');
    
    const container = document.getElementById("quiz-results-container");
    container.innerHTML = "";
    
    // テーブルの構築
    const table = document.createElement("table");
    table.className = "quiz-result-table";
    table.innerHTML = `
        <thead>
            <tr>
                <th>プレイヤー</th>
                <th>出題内容</th>
                <th>あなたの回答</th>
                <th>正解</th>
                <th>判定</th>
            </tr>
        </thead>
        <tbody>
        </tbody>
    `;
    
    const tbody = table.querySelector("tbody");
    
    players.forEach(p => {
        const pref = p.quizTargetPref;
        const qTitle = p.quizTargetType === 'capital' ? `${pref.name}の県庁所在地` : '都道府県名';
        const correctVal = p.quizTargetType === 'capital' ? pref.fullCapital : pref.fullName;
        
        const tr = document.createElement("tr");
        
        const judgeText = p.quizCorrect ? '<span style="color:var(--neon-green)">○ 正解</span>' : '<span style="color:var(--neon-red)">× 不正解</span>';
        
        // スコア更新
        if (p.quizCorrect) {
            p.score += 1;
            p.scoreChange = 1;
        } else {
            p.scoreChange = 0;
        }
        
        tr.innerHTML = `
            <td></td>
            <td></td>
            <td style="color:${p.quizCorrect ? 'var(--neon-green)' : '#fff'}"></td>
            <td><strong></strong></td>
            <td><strong></strong></td>
        `;
        tr.children[0].textContent = p.name;
        tr.children[1].textContent = qTitle;
        tr.children[2].textContent = p.quizAnswer || "（未入力）";
        tr.children[3].querySelector("strong").textContent = correctVal;
        tr.children[4].innerHTML = judgeText; // judgeTextはセーフHTML
        
        tbody.appendChild(tr);
    });
    
    container.appendChild(table);
    
    document.getElementById("finish-quiz-game-btn").onclick = () => {
        playSound('click');
        showRoundScoreboard();
    };
}

// ==========================================
// ② 多数決 & ④ 100万円もらえるが○○
// ==========================================
let votePlayerIndex = 0;
let isMillionGame = false;
let currentVoteQuestionObj = null;

function initVoteGame(isMillion) {
    isMillionGame = isMillion;
    changeScreen("screen-game-vote");
    
    document.getElementById("vote-shield").style.display = "block";
    document.getElementById("vote-input-box").style.display = "none";
    document.getElementById("vote-result-box").style.display = "none";
    
    const badgeTitle = isMillionGame ? "④ 100万円もらえるが○○" : "② 多数決";
    document.getElementById("vote-badge-title").textContent = badgeTitle;
    document.getElementById("vote-badge-title-active").textContent = badgeTitle;
    
    const list = isMillionGame ? millionQuestions : voteQuestions;
    const hist = isMillionGame ? historyQuestions.million : historyQuestions.vote;
    
    let availableQIdx = [];
    for (let i = 0; i < list.length; i++) {
        if (!hist.includes(i)) availableQIdx.push(i);
    }
    if (availableQIdx.length === 0) {
        if (isMillionGame) historyQuestions.million = []; else historyQuestions.vote = [];
        availableQIdx = Array.from({length: list.length}, (_, i) => i);
    }
    
    const qIdx = availableQIdx[Math.floor(Math.random() * availableQIdx.length)];
    if (isMillionGame) historyQuestions.million.push(qIdx); else historyQuestions.vote.push(qIdx);
    
    currentVoteQuestionObj = list[qIdx];
    votePlayerIndex = 0;
    
    players.forEach(p => p.tempVote = null);
    
    showVoteShield();
}

function showVoteShield() {
    document.getElementById("vote-shield").style.display = "block";
    document.getElementById("vote-input-box").style.display = "none";
    
    const p = players[votePlayerIndex];
    document.getElementById("vote-current-player").textContent = p.name;
    
    document.getElementById("vote-unlock-btn").onclick = () => {
        playSound('click');
        showVoteInput();
    };
}

function showVoteInput() {
    document.getElementById("vote-shield").style.display = "none";
    document.getElementById("vote-input-box").style.display = "block";
    
    const p = players[votePlayerIndex];
    document.getElementById("vote-player-prompt").textContent = `${p.name} さんの選択`;
    document.getElementById("vote-question-text").textContent = currentVoteQuestionObj.question;
    
    const container = document.getElementById("vote-choices-container");
    container.innerHTML = "";
    
    currentVoteQuestionObj.choices.forEach(choice => {
        const btn = document.createElement("button");
        btn.className = "vote-btn";
        btn.textContent = choice;
        btn.onclick = () => {
            playSound('click');
            p.tempVote = choice;
            
            votePlayerIndex++;
            if (votePlayerIndex < players.length) {
                showVoteShield();
            } else {
                calculateVoteResults();
            }
        };
        container.appendChild(btn);
    });
}

function calculateVoteResults() {
    document.getElementById("vote-shield").style.display = "none";
    document.getElementById("vote-input-box").style.display = "none";
    document.getElementById("vote-result-box").style.display = "block";
    
    playSound('fanfare');
    
    document.getElementById("vote-result-question").textContent = currentVoteQuestionObj.question;
    
    const counts = {};
    currentVoteQuestionObj.choices.forEach(c => counts[c] = 0);
    players.forEach(p => counts[p.tempVote]++);
    
    let maxVotes = 0;
    currentVoteQuestionObj.choices.forEach(c => {
        if (counts[c] > maxVotes) {
            maxVotes = counts[c];
        }
    });
    
    const majorityChoices = currentVoteQuestionObj.choices.filter(c => counts[c] === maxVotes && maxVotes > 0);
    
    const isAllSame = maxVotes === players.length;
    const isTie = majorityChoices.length > 1;
    
    const logBox = document.getElementById("vote-points-allocation");
    logBox.innerHTML = `<h4>💰 スコア変動結果</h4>`;
    
    if (isAllSame) {
        logBox.innerHTML += `<p class="point-log-item neon-text-red">全員一致！全員 <strong>-1 pt</strong></p>`;
        players.forEach(p => {
            p.score = Math.max(0, p.score - 1);
            p.scoreChange = -1;
        });
    } else if (isTie) {
        logBox.innerHTML += `<p class="point-log-item neon-text-yellow">多数派が同数！ポイント変動なし</p>`;
        players.forEach(p => p.scoreChange = 0);
    } else {
        const winningChoice = majorityChoices[0];
        logBox.innerHTML += `<p class="point-log-item neon-text-cyan">多数派は「<strong>${winningChoice}</strong>」！</p>`;
        
        players.forEach(p => {
            if (p.tempVote === winningChoice) {
                p.score += 1;
                p.scoreChange = 1;
                const pItem = document.createElement("p");
                pItem.className = "point-log-item";
                pItem.style.color = "var(--neon-green)";
                pItem.textContent = `${p.name}: +1 pt (多数派)`;
                logBox.appendChild(pItem);
            } else {
                p.scoreChange = 0;
                const pItem = document.createElement("p");
                pItem.className = "point-log-item";
                pItem.style.color = "#888";
                pItem.textContent = `${p.name}: 変動なし (${p.tempVote})`;
                logBox.appendChild(pItem);
            }
        });
    }
    
    const chart = document.getElementById("vote-chart");
    chart.innerHTML = "";
    
    const barColors = ["cyan", "pink", "purple", "yellow"];
    
    currentVoteQuestionObj.choices.forEach((c, idx) => {
        const cnt = counts[c];
        const pct = players.length > 0 ? (cnt / players.length) * 100 : 0;
        
        const barWrapper = document.createElement("div");
        barWrapper.className = "chart-bar-wrapper";
        
        barWrapper.innerHTML = `
            <div class="chart-label-row">
                <span class="c-name"></span>
                <span class="c-votes"></span>
            </div>
            <div class="chart-bar-container">
                <div class="chart-bar-fill" style="width: 0%"></div>
            </div>
        `;
        barWrapper.querySelector(".c-name").textContent = c;
        barWrapper.querySelector(".c-votes").textContent = `${cnt} 票 (${Math.round(pct)}%)`;
        barWrapper.querySelector(".chart-bar-fill").classList.add(barColors[idx % barColors.length]);
        
        chart.appendChild(barWrapper);
        
        setTimeout(() => {
            barWrapper.querySelector(".chart-bar-fill").style.width = `${pct}%`;
        }, 100);
    });
    
    document.getElementById("finish-vote-btn").onclick = () => {
        playSound('click');
        showRoundScoreboard();
    };
}

// ==========================================
// ③ 体感・感覚 (プレイヤー別に目標非公開)
// ==========================================
let stopwatchPlayerIdx = 0;
let stopwatchStartTime = 0;
let stopwatchIsRunning = false;

function initStopwatchGame() {
    changeScreen("screen-game-stopwatch");
    
    document.getElementById("stopwatch-shield").style.display = "block";
    document.getElementById("stopwatch-play-box").style.display = "none";
    document.getElementById("stopwatch-result-box").style.display = "none";
    
    stopwatchPlayerIdx = 0;
    
    // 全員に異なるターゲット秒数をランダムで割り当て
    players.forEach(p => {
        p.stopwatchTarget = parseFloat((3 + Math.random() * 17).toFixed(2));
        p.tempTime = 0;
        p.tempDiff = 0;
    });
    
    showStopwatchShield();
}

function showStopwatchShield() {
    document.getElementById("stopwatch-shield").style.display = "block";
    document.getElementById("stopwatch-play-box").style.display = "none";
    
    const p = players[stopwatchPlayerIdx];
    document.getElementById("stopwatch-shield-player").textContent = p.name;
    
    document.getElementById("stopwatch-unlock-btn").onclick = () => {
        playSound('click');
        showStopwatchPlay();
    };
}

function showStopwatchPlay() {
    document.getElementById("stopwatch-shield").style.display = "none";
    document.getElementById("stopwatch-play-box").style.display = "block";
    
    const p = players[stopwatchPlayerIdx];
    document.getElementById("stopwatch-player-name").textContent = `${p.name} さんの挑戦`;
    document.getElementById("stopwatch-target-val").textContent = p.stopwatchTarget.toFixed(2);
    
    document.getElementById("stopwatch-time-display").textContent = "--.--";
    document.getElementById("stopwatch-time-display").style.color = "var(--neon-cyan)";
    
    const btn = document.getElementById("stopwatch-action-btn");
    btn.textContent = "START ⏱️";
    btn.className = "btn btn-primary btn-lg";
    
    stopwatchIsRunning = false;
    
    btn.onclick = () => {
        playSound('click');
        if (!stopwatchIsRunning) {
            // スタート
            stopwatchIsRunning = true;
            btn.textContent = "STOP 🛑";
            btn.className = "btn btn-danger btn-lg";
            
            stopwatchStartTime = performance.now();
            document.getElementById("stopwatch-time-display").textContent = "計測中...";
            document.getElementById("stopwatch-time-display").style.color = "var(--neon-pink)";
        } else {
            // ストップ
            const stopTime = performance.now();
            const elapsed = parseFloat(((stopTime - stopwatchStartTime) / 1000).toFixed(3));
            
            p.tempTime = elapsed;
            p.tempDiff = Math.abs(elapsed - p.stopwatchTarget);
            
            playSound('correct');
            
            const display = document.getElementById("stopwatch-time-display");
            display.textContent = `${elapsed.toFixed(2)} 秒`;
            display.style.color = "var(--neon-green)";
            
            btn.textContent = "結果を確認しました";
            btn.className = "btn btn-success btn-lg";
            
            btn.onclick = () => {
                playSound('click');
                stopwatchPlayerIdx++;
                if (stopwatchPlayerIdx < players.length) {
                    showStopwatchShield();
                } else {
                    showStopwatchResults();
                }
            };
        }
    };
}

function showStopwatchResults() {
    document.getElementById("stopwatch-play-box").style.display = "none";
    document.getElementById("stopwatch-result-box").style.display = "block";
    
    playSound('fanfare');
    
    // 差分の昇順でランキング作成
    const ranked = [...players].sort((a, b) => a.tempDiff - b.tempDiff);
    
    const rankList = document.getElementById("stopwatch-ranking-list");
    rankList.innerHTML = "";
    
    const bestDiff = ranked[0].tempDiff;
    
    ranked.forEach((p, idx) => {
        const rank = idx + 1;
        const isWinner = p.tempDiff === bestDiff;
        
        const item = document.createElement("div");
        item.className = `ranking-item ${isWinner ? 'winner' : ''}`;
        
        if (isWinner) {
            p.score += 1;
            p.scoreChange = 1;
        } else {
            p.scoreChange = 0;
        }
        
        item.innerHTML = `
            <span class="rank-num">${isWinner ? '👑 1位' : `${rank}位`}</span>
            <span class="rank-name"></span>
            <div class="rank-details">
                <span class="rank-time"></span>
                <span class="rank-diff"></span>
            </div>
        `;
        item.querySelector(".rank-name").textContent = p.name;
        item.querySelector(".rank-time").textContent = `目標: ${p.stopwatchTarget.toFixed(2)}秒 / 計測: ${p.tempTime.toFixed(2)}秒`;
        item.querySelector(".rank-diff").textContent = `差分: ${isWinner ? '✨ ' : ''}${p.tempDiff.toFixed(2)}秒`;
        
        rankList.appendChild(item);
    });
    
    document.getElementById("finish-stopwatch-btn").onclick = () => {
        playSound('click');
        showRoundScoreboard();
    };
}

// ==========================================
// ⑤ 人狼 (非公開個別投票)
// ==========================================
let wolfCitizenWord = "";
let wolfLiarWord = "";
let wolfLiarPlayer = null;
let wolfCheckIndex = 0;
let wolfVotePlayerIdx = 0;

function initWolfGame() {
    changeScreen("screen-game-wolf");
    
    document.getElementById("wolf-shield").style.display = "block";
    document.getElementById("wolf-word-box").style.display = "none";
    document.getElementById("wolf-talk-box").style.display = "none";
    document.getElementById("wolf-vote-input-box").style.display = "none";
    document.getElementById("wolf-result-box").style.display = "none";
    
    const availablePairIdx = [];
    for (let i = 0; i < wolfPairs.length; i++) {
        if (!historyQuestions.wolf.includes(i)) availablePairIdx.push(i);
    }
    const pairIdx = availablePairIdx.length > 0 ? availablePairIdx[Math.floor(Math.random() * availablePairIdx.length)] : Math.floor(Math.random() * wolfPairs.length);
    historyQuestions.wolf.push(pairIdx);
    
    const pair = wolfPairs[pairIdx];
    
    if (Math.random() < 0.5) {
        wolfCitizenWord = pair[0];
        wolfLiarWord = pair[1];
    } else {
        wolfCitizenWord = pair[1];
        wolfLiarWord = pair[0];
    }
    
    const liarIdx = Math.floor(Math.random() * players.length);
    wolfLiarPlayer = players[liarIdx];
    
    wolfCheckIndex = 0;
    showWolfWordShield();
}

function showWolfWordShield() {
    document.getElementById("wolf-shield").style.display = "block";
    document.getElementById("wolf-word-box").style.display = "none";
    
    const p = players[wolfCheckIndex];
    document.getElementById("wolf-current-player").textContent = p.name;
    
    document.getElementById("wolf-unlock-btn").onclick = () => {
        playSound('click');
        showWolfWord();
    };
}

function showWolfWord() {
    document.getElementById("wolf-shield").style.display = "none";
    document.getElementById("wolf-word-box").style.display = "block";
    
    const p = players[wolfCheckIndex];
    document.getElementById("wolf-word-player-name").textContent = p.name;
    
    const isLiar = p.id === wolfLiarPlayer.id;
    const word = isLiar ? wolfLiarWord : wolfCitizenWord;
    
    document.getElementById("wolf-word-display").textContent = word;
    
    document.getElementById("wolf-word-confirm-btn").onclick = () => {
        playSound('click');
        wolfCheckIndex++;
        if (wolfCheckIndex < players.length) {
            showWolfWordShield();
        } else {
            showWolfTalk();
        }
    };
}

// トークタイマー
let wolfTimerInterval = null;
let wolfTimeRemaining = 60;

function showWolfTalk() {
    document.getElementById("wolf-word-box").style.display = "none";
    document.getElementById("wolf-talk-box").style.display = "block";
    
    wolfTimeRemaining = 60;
    document.getElementById("wolf-timer").textContent = "01:00";
    document.getElementById("wolf-timer").style.color = "var(--neon-yellow)";
    
    const toggleBtn = document.getElementById("wolf-timer-toggle-btn");
    toggleBtn.textContent = "スタート ⏱️";
    toggleBtn.className = "btn btn-primary";
    
    let isRunning = false;
    
    toggleBtn.onclick = () => {
        playSound('click');
        if (!isRunning) {
            isRunning = true;
            toggleBtn.textContent = "一時停止 ⏸️";
            toggleBtn.className = "btn btn-danger";
            
            wolfTimerInterval = setInterval(() => {
                wolfTimeRemaining--;
                const min = Math.floor(wolfTimeRemaining / 60).toString().padStart(2, '0');
                const sec = (wolfTimeRemaining % 60).toString().padStart(2, '0');
                document.getElementById("wolf-timer").textContent = `${min}:${sec}`;
                
                if (wolfTimeRemaining <= 10) {
                    document.getElementById("wolf-timer").style.color = "var(--neon-red)";
                }
                
                if (wolfTimeRemaining <= 0) {
                    clearInterval(wolfTimerInterval);
                    playSound('alert');
                    alert("討論終了！個別投票を開始します。");
                    initWolfVote();
                }
            }, 1000);
        } else {
            isRunning = false;
            toggleBtn.textContent = "再開 ⏱️";
            toggleBtn.className = "btn btn-primary";
            clearInterval(wolfTimerInterval);
        }
    };
    
    document.getElementById("wolf-to-vote-btn").onclick = () => {
        playSound('click');
        clearInterval(wolfTimerInterval);
        initWolfVote();
    };
}

// 個別投票の初期化
function initWolfVote() {
    document.getElementById("wolf-talk-box").style.display = "none";
    document.getElementById("wolf-vote-input-box").style.display = "block";
    
    wolfVotePlayerIdx = 0;
    players.forEach(p => p.wolfVoteTarget = null);
    
    showWolfVoteShield();
}

function showWolfVoteShield() {
    document.getElementById("wolf-vote-shield").style.display = "block";
    document.getElementById("wolf-vote-active-box").style.display = "none";
    
    const p = players[wolfVotePlayerIdx];
    document.getElementById("wolf-vote-current-player").textContent = p.name;
    
    document.getElementById("wolf-vote-unlock-btn").onclick = () => {
        playSound('click');
        showWolfVotePlay();
    };
}

function showWolfVotePlay() {
    document.getElementById("wolf-vote-shield").style.display = "none";
    document.getElementById("wolf-vote-active-box").style.display = "block";
    
    const p = players[wolfVotePlayerIdx];
    document.getElementById("wolf-vote-active-player").textContent = p.name;
    
    const container = document.getElementById("wolf-vote-buttons-container");
    container.innerHTML = "";
    
    // 自分以外のメンバーを投票ボタンとして並べる
    players.forEach(other => {
        if (other.id === p.id) return;
        
        const btn = document.createElement("button");
        btn.className = "vote-btn";
        btn.textContent = other.name;
        btn.onclick = () => {
            playSound('click');
            p.wolfVoteTarget = other.id; // 投票先のプレイヤーIDを保存
            
            // 次の投票者へ
            wolfVotePlayerIdx++;
            if (wolfVotePlayerIdx < players.length) {
                showWolfVoteShield();
            } else {
                calculateWolfResults();
            }
        };
        container.appendChild(btn);
    });
}

function calculateWolfResults() {
    document.getElementById("wolf-vote-input-box").style.display = "none";
    document.getElementById("wolf-result-box").style.display = "block";
    
    playSound('fanfare');
    
    // 各プレイヤーへの被投票数を計算
    players.forEach(p => p.tempVotes = 0);
    players.forEach(p => {
        const target = players.find(pl => pl.id === p.wolfVoteTarget);
        if (target) {
            target.tempVotes++;
        }
    });
    
    // 最多得票数の割り出し
    let maxVotes = -1;
    players.forEach(p => {
        if (p.tempVotes > maxVotes) {
            maxVotes = p.tempVotes;
        }
    });
    
    // 最多得票のプレイヤーリスト
    const votedMostPlayers = players.filter(p => p.tempVotes === maxVotes && maxVotes > 0);
    
    // 人狼が最多票を得たか判定
    const isLiarCaught = votedMostPlayers.some(p => p.id === wolfLiarPlayer.id);
    
    const outcomeTitle = document.getElementById("wolf-result-outcome-title");
    const revealName = document.getElementById("wolf-reveal-name");
    const revealWolfWord = document.getElementById("wolf-reveal-wolf-word");
    const revealCitizenWord = document.getElementById("wolf-reveal-citizen-word");
    const logBox = document.getElementById("wolf-points-allocation");
    
    revealName.textContent = wolfLiarPlayer.name;
    revealWolfWord.textContent = wolfLiarWord;
    revealCitizenWord.textContent = wolfCitizenWord;
    
    logBox.innerHTML = `<h4>💰 スコア変動結果</h4>`;
    
    if (isLiarCaught) {
        outcomeTitle.textContent = "人狼を見破った！市民の勝利！ 😇";
        outcomeTitle.className = "neon-text-green";
        
        players.forEach(p => {
            if (p.id !== wolfLiarPlayer.id) {
                p.score += 1;
                p.scoreChange = 1;
                const pItem = document.createElement("p");
                pItem.className = "point-log-item";
                pItem.style.color = "var(--neon-green)";
                pItem.textContent = `${p.name}: +1 pt (市民勝利 / 被票数: ${p.tempVotes}票)`;
                logBox.appendChild(pItem);
            } else {
                p.scoreChange = 0;
                const pItem = document.createElement("p");
                pItem.className = "point-log-item";
                pItem.style.color = "#888";
                pItem.textContent = `${p.name}: 変動なし (捕獲された人狼 / 被票数: ${p.tempVotes}票)`;
                logBox.appendChild(pItem);
            }
        });
    } else {
        outcomeTitle.textContent = "人狼の勝ち！市民は欺かれた... 👿";
        outcomeTitle.className = "neon-text-red";
        
        wolfLiarPlayer.score += 1;
        wolfLiarPlayer.scoreChange = 1;
        
        const liarItem = document.createElement("p");
        liarItem.className = "point-log-item";
        liarItem.style.color = "var(--neon-green)";
        liarItem.textContent = `${wolfLiarPlayer.name}: +1 pt (逃げ切った人狼 / 被票数: ${wolfLiarPlayer.tempVotes}票)`;
        logBox.appendChild(liarItem);
        
        const votedMostCitizens = votedMostPlayers.filter(p => p.id !== wolfLiarPlayer.id);
        
        players.forEach(p => {
            if (p.id === wolfLiarPlayer.id) return;
            
            const isCitizenPunished = votedMostCitizens.some(c => c.id === p.id);
            if (isCitizenPunished) {
                p.score = Math.max(0, p.score - 1);
                p.scoreChange = -1;
                const pItem = document.createElement("p");
                pItem.className = "point-log-item neon-text-red";
                pItem.textContent = `${p.name}: -1 pt (疑われた市民 / 被票数: ${p.tempVotes}票)`;
                logBox.appendChild(pItem);
            } else {
                p.scoreChange = 0;
                const pItem = document.createElement("p");
                pItem.className = "point-log-item";
                pItem.style.color = "#888";
                pItem.textContent = `${p.name}: 変動なし (市民 / 被票数: ${p.tempVotes}票)`;
                logBox.appendChild(pItem);
            }
        });
    }
    
    document.getElementById("finish-wolf-btn").onclick = () => {
        playSound('click');
        showRoundScoreboard();
    };
}

// ==========================================
// ⑥ 運ゲー (リーチ時ルーレット)
// ==========================================
let eventPlayerIndex = 0;
let isSpinningEvent = false;

function triggerReachEvent() {
    changeScreen("screen-game-roulette");
    
    eventPlayerIndex = 0;
    isSpinningEvent = false;
    
    players.forEach(p => {
        if (p.score === 6) {
            p.hasRunReachEvent = true;
        }
        p.eventDone = false;
        p.scoreChange = 0;
        p.mustDrink = false;
        p.everyoneElseDrink = false;
        p.allMinusOne = false;
    });
    
    buildEventWheelUI();
    prepareEventPlayerTurn();
}

function buildEventWheelUI() {
    const wheel = document.getElementById("wheel-inner");
    wheel.innerHTML = "";
    
    const count = eventWheelSectors.length;
    const sliceAngle = 360 / count;
    
    eventWheelSectors.forEach((sec, idx) => {
        const segment = document.createElement("div");
        segment.style.position = "absolute";
        segment.style.width = "50%";
        segment.style.height = "50%";
        segment.style.left = "50%";
        segment.style.top = "50%";
        segment.style.transformOrigin = "0% 0%";
        segment.style.transform = `rotate(${sliceAngle * idx}deg) skewY(${90 - sliceAngle}deg)`;
        segment.style.background = sec.color;
        segment.style.opacity = "0.75";
        segment.style.border = "1px solid rgba(255, 255, 255, 0.2)";
        wheel.appendChild(segment);
        
        const label = document.createElement("div");
        label.style.position = "absolute";
        label.style.left = "50%";
        label.style.top = "50%";
        label.style.width = "100px";
        label.style.transformOrigin = "0% 0%";
        label.style.transform = `rotate(${sliceAngle * idx + sliceAngle / 2}deg) translate(50px, -10px)`;
        label.style.color = "#fff";
        label.style.fontWeight = "bold";
        label.style.fontSize = "0.75rem";
        label.style.whiteSpace = "nowrap";
        label.textContent = sec.label;
        wheel.appendChild(label);
    });
}

function prepareEventPlayerTurn() {
    const p = players[eventPlayerIndex];
    document.getElementById("roulette-player-name").textContent = p.name;
    document.getElementById("roulette-event-result-box").style.visibility = "hidden";
    
    const btn = document.getElementById("spin-event-btn");
    btn.style.display = "inline-flex";
    btn.disabled = false;
    
    document.getElementById("next-event-player-btn").style.display = "none";
    
    btn.onclick = () => {
        playSound('click');
        spinEventWheel();
    };
}

function spinEventWheel() {
    if (isSpinningEvent) return;
    isSpinningEvent = true;
    document.getElementById("spin-event-btn").disabled = true;
    
    const wheel = document.getElementById("wheel-inner");
    
    let rand = Math.random();
    let selectedSec = eventWheelSectors[0];
    let selectedIdx = 0;
    
    for (let i = 0; i < eventWheelSectors.length; i++) {
        const sec = eventWheelSectors[i];
        if (rand < sec.prob) {
            selectedSec = sec;
            selectedIdx = i;
            break;
        }
        rand -= sec.prob;
    }
    
    const sliceAngle = 360 / eventWheelSectors.length;
    const targetAngle = 360 - (sliceAngle * selectedIdx + sliceAngle / 2) - 90;
    const totalRotation = 360 * 5 + targetAngle;
    
    wheel.style.transform = `rotate(${totalRotation}deg)`;
    
    let rollSoundInterval = setInterval(() => {
        playSound('spin');
    }, 150);
    
    setTimeout(() => {
        clearInterval(rollSoundInterval);
        isSpinningEvent = false;
        
        playSound('fanfare');
        
        const p = players[eventPlayerIndex];
        const oldScore = p.score;
        
        selectedSec.scoreEffect(p);
        
        p.scoreChange = p.score - oldScore;
        p.eventDone = true;
        
        const resBox = document.getElementById("roulette-event-result-box");
        resBox.style.visibility = "visible";
        
        const resTitle = document.getElementById("roulette-event-result-text");
        const resDesc = document.getElementById("roulette-event-result-desc");
        
        resTitle.textContent = `結果: ${selectedSec.label}`;
        resTitle.style.color = selectedSec.color;
        
        let descText = "";
        if (p.scoreChange > 0) {
            descText = `ポイントが ${p.score} pt にアップ！`;
        } else if (p.scoreChange < 0) {
            descText = `ポイントが ${p.score} pt にダウン...`;
        } else if (selectedSec.label.includes("飲め")) {
            descText = `🍺一気飲み（1/3）の罰ゲーム！`;
        } else {
            descText = `ポイントは変動しません。`;
        }
        resDesc.textContent = descText;
        
        if (p.allMinusOne) {
            players.forEach(pl => pl.score = Math.max(0, pl.score - 1));
        }
        
        document.getElementById("spin-event-btn").style.display = "none";
        const nextBtn = document.getElementById("next-event-player-btn");
        nextBtn.style.display = "inline-flex";
        
        // 誰かがルーレットで7ptに到達しても【即終了せず、全員が回し終えるまで継続】する
        if (eventPlayerIndex + 1 < players.length) {
            nextBtn.textContent = "次のプレイヤーへ 👉";
            nextBtn.onclick = () => {
                playSound('click');
                eventPlayerIndex++;
                wheel.style.transition = 'none';
                wheel.style.transform = `rotate(${targetAngle % 360}deg)`;
                wheel.offsetHeight;
                wheel.style.transition = 'transform 6s cubic-bezier(0.1, 0.8, 0.1, 1)';
                prepareEventPlayerTurn();
            };
        } else {
            nextBtn.textContent = "イベントを終了する 👉";
            nextBtn.onclick = () => {
                playSound('click');
                processEventDrinkActions();
            };
        }
        
    }, 6000);
}

function processEventDrinkActions() {
    let drinkMessages = [];
    
    players.forEach(p => {
        if (p.mustDrink) {
            drinkMessages.push(`🍺 ${p.name} さん、とりあえず飲んでください！（1/3）`);
        }
        if (p.everyoneElseDrink) {
            const others = players.filter(pl => pl.id !== p.id).map(pl => pl.name).join(", ");
            drinkMessages.push(`🍺 ${p.name} さんの効果！自分以外全員（${others}）飲んでください！（1/3）`);
        }
    });
    
    if (drinkMessages.length > 0) {
        playSound('alert');
        alert("🚨 運ゲールーレットの飲酒指令！ 🚨\n\n" + drinkMessages.join("\n"));
    }
    
    showRoundScoreboard();
}

// ==========================================
// スコアボード & ターン移行
// ==========================================
function showRoundScoreboard() {
    // 6pt以外のプレイヤーはリーチイベント実行済フラグをリセット
    players.forEach(p => {
        if (p.score !== 6) {
            p.hasRunReachEvent = false;
        }
    });

    changeScreen("screen-scoreboard");
    updateSidebar();
    
    const container = document.getElementById("round-scoreboard-list");
    container.innerHTML = "";
    
    const sorted = [...players].sort((a, b) => b.score - a.score);
    
    sorted.forEach((p, idx) => {
        const item = document.createElement("div");
        const rank = idx + 1;
        
        let rankClass = "";
        if (rank === 1) rankClass = "rank-1";
        if (rank === sorted.length) rankClass = "rank-last";
        
        item.className = `scoreboard-item ${rankClass}`;
        
        let changeBadge = "";
        if (p.scoreChange > 0) {
            changeBadge = `<span class="score-change-badge score-plus">+${p.scoreChange}</span>`;
        } else if (p.scoreChange < 0) {
            changeBadge = `<span class="score-change-badge score-minus">${p.scoreChange}</span>`;
        }
        
        item.innerHTML = `
            <span class="score-rank">${rank}位</span>
            <span class="score-name"></span>
            <div>
                <span class="score-points">${p.score} pt</span>
                ${changeBadge}
            </div>
        `;
        item.querySelector(".score-name").textContent = p.name;
        
        container.appendChild(item);
    });
}

function advanceTurn() {
    // 全員のルーレット結果を反映・完走した後に【最終的な勝者(7pt以上)を確定】する
    const winners = players.filter(p => p.score >= 7);
    
    if (winners.length > 0) {
        endGame();
    } else {
        currentTurn++;
        
        // 新しく6ptに達した（まだ今回のリーチで運ゲームを実行していない）プレイヤーが存在する場合のみ発動
        const hasNewReach = players.some(p => p.score === 6 && !p.hasRunReachEvent);
        if (hasNewReach) {
            triggerReachEvent();
        } else {
            changeScreen("screen-main");
            prepareTurn();
        }
    }
}

// ==========================================
// ⑩ フルスクリーンゲームオーバー（罰ゲーム）
// ==========================================
function endGame() {
    // 全画面表示専用の終了画面を表示
    const overlay = document.getElementById("screen-gameover");
    overlay.style.display = "flex";
    
    playSound('fanfare');
    
    const sorted = [...players].sort((a, b) => b.score - a.score);
    const winnerScore = sorted[0].score;
    const finalWinners = sorted.filter(p => p.score === winnerScore).map(p => p.name).join(", ");
    
    document.getElementById("gameover-winner-name").textContent = finalWinners;
    
    const minScore = sorted[sorted.length - 1].score;
    const finalLosers = sorted.filter(p => p.score === minScore);
    const losersNames = finalLosers.map(p => p.name).join(" & ");
    
    document.getElementById("gameover-penalty-text").textContent = `🍺 ${losersNames} 一気飲み 🍺`;
    
    const list = document.getElementById("final-scores-list");
    list.innerHTML = "";
    
    sorted.forEach((p, idx) => {
        const item = document.createElement("div");
        item.className = "final-item";
        
        let rankLabel = `${idx + 1}位`;
        if (idx === 0) rankLabel = "🏆 1位";
        if (p.score === minScore) rankLabel = "💀 最下位";
        
        item.innerHTML = `
            <span></span>
            <span class="neon-text-pink">${p.score} pt</span>
        `;
        item.querySelector("span").textContent = `${rankLabel} : ${p.name}`;
        list.appendChild(item);
    });
}

// 日本地図描画用ヘルパー (クイズ画面で使用)
function drawJapanGrid(hideNames = false) {
    const grid = document.getElementById("tile-japan-map");
    grid.innerHTML = "";
    
    prefGridData.forEach(p => {
        const tile = document.createElement("div");
        tile.className = `prefecture-tile ${p.region}`;
        tile.style.gridColumn = p.col + 1;
        tile.style.gridRow = p.row;
        tile.textContent = hideNames ? "" : p.name.substring(0, 2);
        tile.dataset.id = p.id;
        grid.appendChild(tile);
    });
}
