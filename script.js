const answers = [];

// 1. 12個の質問データ
const questions = [
    { text: "旅人よ、最近もっとも心を占めているものは？", choices: ["仕事", "お金", "人間関係", "学び"] },
    { text: "どんな未来を望んでいる？", choices: ["安定", "自由", "挑戦", "まだ分からない"] },
    { text: "休みの日はどのように過ごしたい？", choices: ["家で読書", "外で運動", "友達と遊ぶ", "ひたすら寝る"] },
    { text: "いま一番旅してみたい場所は？", choices: ["大都会のビル街", "静かな大自然", "歴史ある古都", "宇宙空間"] },
    { text: "自分の性格を一言でいうと？", choices: ["真面目", "マイペース", "情熱的", "のんびり"] },
    { text: "もし魔法が一つ使えるなら？", choices: ["空を飛ぶ", "時間を止める", "人の心が読める", "お金を増やす"] },
    { text: "好きな映画のジャンルは？", choices: ["SF・アクション", "恋愛・ドラマ", "ホラー・ミステリー", "ドキュメンタリー"] },
    { text: "困ったとき、誰に相談する？", choices: ["家族", "友人", "ネットや本", "自分で考える"] },
    { text: "新しく始めるならどれ？", choices: ["ビジネスの勉強", "楽器の演奏", "料理やアート", "プログラミング"] },
    { text: "朝起きて一番にすることは？", choices: ["スマホを見る", "伸びをする", "水を飲む", "二度寝する"] },
    { text: "一番幸せを感じる瞬間は？", choices: ["目標を達成した時", "美味しい物を食べる時", "褒められた時", "一人の時間"] },
    { text: "人生でもっとも大切にしたいことは？", choices: ["愛と友情", "知識と成長", "地位と名誉", "平穏な日常"] }
];

// 2. 🌟 手書きで厳選した実在する本100冊データ（各50冊ずつ）
const actualBooks = [
    // === 【知恵を求める探求者】（ビジネス・科学・自己啓発）50冊 ===
    { title: "サピエンス全史", author: "ユヴァル・ノア・ハラリ", type: "探求者" },
    { title: "嫌われる勇気", author: "岸見一郎 / 古賀史健", type: "探求者" },
    { title: "三体", author: "劉慈欣", type: "探求者" },
    { title: "FACTFULNESS", author: "ハンス・ロスリング", type: "探求者" },
    { title: "GIVE & TAKE", author: "アダム・グラント", type: "探求者" },
    { title: "完訳 7つの習慣", author: "スティーブン・R・コヴィー", type: "探求者" },
    { title: "思考の整理学", author: "外山滋比古", type: "探求者" },
    { title: "金持ち父さん 貧乏父さん", author: "ロバート・キヨサキ", type: "探求者" },
    { title: "ホモ・デウス", author: "ユヴァル・ノア・ハラリ", type: "探求者" },
    { title: "サイコロジー・オブ・マネー", author: "モーガン・ハウセル", type: "探求者" },
    { title: "エッセンシャル思考", author: "グレッグ・マキューン", type: "探求者" },
    { title: "スマホ脳", author: "アンデシュ・ハンセン", type: "探求者" },
    { title: "ライフ・シフト", author: "リンダ・グラットン", type: "探求者" },
    { title: "メモの魔力", author: "前田裕二", type: "探求者" },
    { title: "影響力の武器", author: "ロバート・B・チャルディーニ", type: "探求者" },
    { title: "銃・病原菌・鉄", author: "ジャレド・ダイアモンド", type: "探求者" },
    { title: "予想どおりに不合理", author: "ダン・アリエリー", type: "探求者" },
    { title: "ゼロ・トゥ・ワン", author: "ピーター・ティール", type: "探求者" },
    { title: "シュードッグ", author: "フィル・ナイト", type: "探求者" },
    { title: "ビジョナリー・カンパニー", author: "ジェームズ・C・コリンズ", type: "探求者" },
    { title: "マネジメント", author: "ピーター・F・ドラッカー", type: "探求者" },
    { title: "具体と抽象", author: "細谷功", type: "探求者" },
    { title: "学びを結果に変えるアウトプット大全", author: "樺沢紫苑", type: "探求者" },
    { title: "脳を鍛えるには運動しかない！", author: "ジョン J. レイティ", type: "探求者" },
    { title: "アイデアのつくり方", author: "ジェームス W. ヤング", type: "探求者" },
    { title: "独学大全", author: "読書猿", type: "探求者" },
    { title: "バビロンの大富豪", author: "ジョージ・S・クレイソン", type: "探求者" },
    { title: "やり抜く力 GRIT", author: "アンジェラ・ダックワース", type: "探求者" },
    { title: "チーズはどこへ消えた？", author: "スペンサー・ジョンソン", type: "探求者" },
    { title: "一兆ドルコーチ", author: "エリック・シュミット", type: "探求者" },
    { title: "宇宙創成", author: "サイモン・シン", type: "探求者" },
    { title: "フェルマートの最終定理", author: "サイモン・シン", type: "探求者" },
    { title: "生物と無生物のあいだ", author: "福岡伸一", type: "探求者" },
    { title: "ご冗談でしょう、ファインマンさん", author: "リチャード・P・ファインマン", type: "探求者" },
    { title: "ロウソクの科学", author: "マイケル・ファラデー", type: "探求者" },
    { title: "利己的な遺伝子", author: "リチャード・ドーキンス", type: "探求者" },
    { title: "ホーキング、宇宙を語る", author: "スティーヴン・ホーキング", type: "探求者" },
    { title: "世界のエリートはなぜ「美意識」を鍛えるのか？", author: "山口周", type: "探求者" },
    { title: "知的複眼思考法", author: "苅谷剛彦", type: "探求者" },
    { title: "現代経済学の直観的方法", author: "長沼伸一郎", type: "探求者" },
    { title: "統計学が最強の学問である", author: "西内啓", type: "探求者" },
    { title: "解像度を上げる", author: "馬田隆明", type: "探求者" },
    { title: "人を動かす", author: "デール・カーネギー", type: "探求者" },
    { title: "道は開ける", author: "デール・カーネギー", type: "探求者" },
    { title: "入社1年目の教科書", author: "岩瀬大輔", type: "探求者" },
    { title: "ゼロ", author: "堀江貴文", type: "探求者" },
    { title: "多動力", author: "堀江貴文", type: "探求者" },
    { title: "伝え方が9割", author: "佐々木圭一", type: "探求者" },
    { title: "1分で話せ", author: "伊藤羊一", type: "探求者" },
    { title: "これからの「正義」の話をしよう", author: "マイケル・サンデル", type: "探求者" },

    // === 【静かなる旅人】（小説・文学・エッセイ）50冊 ===
    { title: "こころ", author: "夏目漱石", type: "旅人" },
    { title: "人間失格", author: "太宰治", type: "旅人" },
    { title: "星の王子さま", author: "サン＝テグジュペリ", type: "旅人" },
    { title: "銀河鉄道の夜", author: "宮沢賢治", type: "旅人" },
    { title: "金閣寺", author: "三島由紀夫", type: "旅人" },
    { title: "ノルウェイの森", author: "村上春樹", type: "旅人" },
    { title: "海辺のカフカ", author: "村上春樹", type: "旅人" },
    { title: "羅生門", author: "芥川龍之介", type: "旅人" },
    { title: "吾輩は猫である", author: "夏目漱石", type: "旅人" },
    { title: "坊っちゃん", author: "夏目漱石", type: "旅人" },
    { title: "走れメロス", author: "太宰治", type: "旅人" },
    { title: "斜陽", author: "太宰治", type: "旅人" },
    { title: "注文の多い料理店", author: "宮沢賢治", type: "旅人" },
    { title: "蜘蛛の糸", author: "芥川龍之介", type: "旅人" },
    { title: "雪国", author: "川端康成", type: "旅人" },
    { title: "伊豆の踊子", author: "川端康成", type: "旅人" },
    { title: "夜間飛行", author: "サン＝テグジュペリ", type: "旅人" },
    { title: "老人と海", author: "アーネスト・ヘミングウェイ", type: "旅人" },
    { title: "グレート・ギャツビー", author: "F・スコット・フィッツジェラルド", type: "旅人" },
    { title: "車輪の下", author: "ヘルマン・ヘッセ", type: "旅人" },
    { title: "変身", author: "フランツ・カフカ", type: "旅人" },
    { title: "異邦人", author: "アルベール・カミュ", type: "旅人" },
    { title: "罪と罰", author: "フョードル・ドストエフスキー", type: "旅人" },
    { title: "カラマーゾフの兄弟", author: "フョードル・ドストエフスキー", type: "旅人" },
    { title: "レ・ミゼラブル", author: "ヴィクトル・ユゴー", type: "旅人" },
    { title: "深夜特急", author: "沢木耕太郎", type: "旅人" },
    { title: "博士の愛した数式", author: "小川洋子", type: "旅人" },
    { title: "夜は短し歩けよ乙女", author: "森見登美彦", type: "旅人" },
    { title: "ペンギン・ハイウェイ", author: "森見登美彦", type: "旅人" },
    { title: "図書館戦争", author: "有川浩", type: "旅人" },
    { title: "阪急電車", author: "有川浩", type: "旅人" },
    { title: "ツナグ", author: "辻村深月", type: "旅人" },
    { title: "かがみの孤城", author: "辻村深月", type: "旅人" },
    { title: "舟を編む", author: "三浦しをん", type: "旅人" },
    { title: "蜜蜂と遠雷", author: "恩田陸", type: "旅人" },
    { title: "夜のピクニック", author: "恩田陸", type: "旅人" },
    { title: "告白", author: "湊かなえ", type: "旅人" },
    { title: "容疑者Xの献身", author: "東野圭吾", type: "旅人" },
    { title: "白夜行", author: "東野圭吾", type: "旅人" },
    { title: "ナミヤ雑貨店の奇蹟", author: "東野圭吾", type: "旅人" },
    { title: "マチネの終わりに", author: "平野啓一郎", type: "旅人" },
    { title: "ゴールデンスランバー", author: "伊坂幸太郎", type: "旅人" },
    { title: "重力ピエロ", author: "伊坂幸太郎", type: "旅人" },
    { title: "アヒルと鴨のコインロッカー", author: "伊坂幸太郎", type: "旅人" },
    { title: "西の魔女が死んだ", author: "梨木香歩", type: "旅人" },
    { title: "永遠の0", author: "百田尚樹", type: "旅人" },
    { title: "君の膵臓をたべたい", author: "住野よる", type: "旅人" },
    { title: "コンビニ人間", author: "村田沙耶香", type: "旅人" },
    { title: "むらさきのスカートの女", author: "今村夏子", type: "旅人" },
    { title: "火花", author: "又吉直樹", type: "旅人" }
];

let currentQuestion = 0;

// 「扉を開ける」ボタンを押したときに動く関数
function startQuestion() {
    currentQuestion = 0;
    answers.length = 0;
    showQuestion();
}

// 質問と選択肢を画面に表示する関数
function showQuestion() {
    document.getElementById("question").innerHTML = questions[currentQuestion].text;

    let buttons = "";
    questions[currentQuestion].choices.forEach(choice => {
        buttons += `<button onclick="nextQuestion('${choice}')">${choice}</button>`;
    });

    document.getElementById("choices").innerHTML = buttons;
}

function nextQuestion(choice) {
    answers.push(choice);
    currentQuestion++;

    if (document.activeElement) { document.activeElement.blur(); }

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    let type = "";

    // 答えの判定
    if (
        answers.includes("学び") ||
        answers.includes("挑戦") ||
        answers.includes("知識と成長") ||
        answers.includes("ビジネスの勉強")
    ) {
        type = "知恵を求める探求者";
    } else {
        type = "静かなる旅人";
    }

    // 診断結果に合う本を絞り込む
    const filterKey = type === "知恵を求める探求者" ? "探求者" : "旅人";
    const filteredBooks = actualBooks.filter(book => book.type === filterKey);

    // シャッフルして3冊選ぶ
    const shuffled = [...filteredBooks].sort(() => 0.5 - Math.random());
    const selectedBooks = shuffled.slice(0, 3);

    let bookListHTML = "<ul>";
    selectedBooks.forEach((book, index) => {
        // コピーするテキスト（本のタイトルと著者名）
        const copyText = `${book.title} ${book.author}`;
        
        // 💡【ここを変更】インターネット通信を一切使わず、パソコン内で文字をコピーするボタンにしました
        bookListHTML += `
            <li style="margin-bottom: 15px;">
                <span style="color: #f8e9a1; font-weight: bold; font-size: 1.15rem;">『${book.title}』</span> （著者: ${book.author}）
                <button onclick="navigator.clipboard.writeText('${copyText}'); alert('クリップボードにコピーしました！検索窓に貼り付けて探してね。')" style="display: inline-block; width: auto; margin: 5px 0 0 10px; padding: 6px 12px; font-size: 0.85rem; background: #4a5d4e; color: #ffffff; border: none; border-radius: 4px; font-family: sans-serif; font-weight: bold;">
                    名前をコピーする
                </button>
            </li>`;
    });
    bookListHTML += "</ul>";

    // 画面に結果を表示
    document.getElementById("question").innerHTML = `
        <h2>賢者の導き</h2>
        <p>旅人よ。<br>お前は「${type}」のようだ。</p>
        <p>厳選された100冊の書棚から、お前に授ける三冊の書物だ：</p>
        ${bookListHTML}
    `;

    // ボタンを2つ並べて表示
    document.getElementById("choices").innerHTML = `
        <button onclick="startQuestion()">もう一度診断する</button>
        <button onclick="goHome()" style="background: #a06a36; color: white; border-color: #8b5a2b;">ホームに戻る</button>
    `;
}

// 💡【新しく追加】最初の画面（ホームページ）の文章に戻すための関数です
function goHome() {
    document.getElementById("question").innerHTML = `
        ようこそ、迷い人の旅人よ。<br>
        ここは世界のあらゆる記憶が集まる「森の図書館」。<br>
        いくつかの問いに答え、お前の心に今もっとも必要な書物を見つけ出すのだ。
    `;
    
    document.getElementById("choices").innerHTML = `
        <button onclick="startQuestion()" style="background: #f8e9a1; color: #3e2723; font-size: 1.3rem;">扉を開ける（診断を始める）</button>
    `;
}
