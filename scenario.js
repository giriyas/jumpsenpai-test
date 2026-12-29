/* =====================================================================
   scenario.js ― ここだけ編集すればゲームが完成します
   ---------------------------------------------------------------------
   ・画像は images/ フォルダに入れて、下のファイル名と合わせてください
   ・画像がまだ無くても、仮の絵（シルエット）で動作確認できます
   ・セリフの中の {hero} {heroine} は、キャラクターの名前に置き換わります
   ・改行したいときは \n を入れます
   ===================================================================== */

/* ---------- ゲーム全体の設定 ---------- */
window.GAME_CONFIG = {
  title: "ジャンプ好きの先輩に\n告白しよう！",     // タイトル画面に縦書きで表示（\nで改行）
  requiredCorrect: 5,                 // 何回正解すれば告白成功か（エピソード数以下にする）
  shuffleChoices: true,               // 選択肢の並び順を毎回ランダムにする
  textSpeed: 25,                      // 文字送りの速さ（1文字あたりのミリ秒。0で一瞬表示）
  titleBackground: "classroom",       // タイトル画面の背景（BACKGROUNDS の名前）
  titleFace: "hide",                 // タイトル画面のヒロインの表情（"hide" で非表示）

  gameOverTitle: "GAME OVER",
  gameOverText: "ジャンプの話題になってしまった…。",
  clearTitle: "告白成功！",
  clearText: "皆もジャンプを読もう！",
};

/* ---------- キャラクター ---------- */
window.CHARACTERS = {
  hero: {
    name: "主人公",                   // 主人公（プレイヤー）の名前。立ち絵はありません
  },
  heroine: {
    name: "先輩",
    // 表情ごとの立ち絵（背景が透明なPNG推奨・縦長）
    faces: {
      normal:    "images/heroine_normal.png",
      smile:     "images/heroine_smile.png",
      shy:       "images/heroine_shy.png",
      surprised: "images/heroine_surprised.png",
      doya:      "images/heroine_doya.png",
      think:     "images/heroine_think.png",
      jito:      "images/heroine_jito.png",
      ending:    "images/heroine_ending.png",
    },
  },
};

/* ---------- 背景（縦長 9:16 推奨。横長でも中央が表示されます） ---------- */
window.BACKGROUNDS = {
  gate:      "images/bg_gate.jpg",
  classroom: "images/bg_classroom.jpg",
  hallway:   "images/bg_hallway.jpg",
  rooftop:   "images/bg_rooftop.jpg",
  library:   "images/bg_library.jpg",
  backyard:  "images/bg_backyard.jpg",
};

/* =====================================================================
   シナリオ
   ---------------------------------------------------------------------
   セリフ1行の書き方:
     { speaker: "heroine", face: "smile", text: "こんにちは" }

     speaker … "heroine"（ヒロイン） / "hero"（主人公） / "narration"（地の文・名前なし）
     face    … ヒロインの表情（faces の名前）。"hide" で立ち絵を消す。省略すると前のまま
     bg      … 背景を途中で切り替えたいときに指定（省略可）
     text    … セリフ本文
   ===================================================================== */
window.SCENARIO = {

  /* ---- 最初に必ず流れる導入 ---- */
  opening: [
    { speaker: "narration", bg: "classroom", face: "hide", text: "先輩の卒業まで、あと１か月か。" },
    { speaker: "hero", face: "normal", text: "（決めたぞ。今日こそ{heroine}に告白するんだ！）" },
    { speaker: "hero", face: "hide", text: "（その前に、少しでも距離を縮めないとな）" },
  ],

  /* ---- ランダムに選ばれるエピソード ----
     毎回この中から requiredCorrect 個がランダムに選ばれ、順番もシャッフルされます。
     choices の correct: true が正解。間違いを選ぶと reaction のあと即ゲームオーバー。
     gameOverText を書くと、その選択肢専用のゲームオーバー文になります（省略可）。
     正解を複数にすることもできます。 */
  episodes: [

　　/* 1. ピングポング */
    {
      bg: "gate",
      lines: [
        { speaker: "heroine", face: "surprised", text: "ポスターが貼ってあるわね。誰かが貼ったのかしら。" },
        { speaker: "hero", text: "怪獣映画のポスターみたいですね。" },
        { speaker: "heroine", face: "normal", text: "へえ…なんの映画？" },
      ],
      choices: [
        { text: "「ゴジラ」です", correct: true,
          reaction: [
            { speaker: "heroine", face: "normal", text: "ああ、そういえば最近も映画になってたわね。" },
            { speaker: "heroine", face: "smile", text: "いい機会だし、今度一緒に見に行きましょうか。" },
            { speaker: "hero", text: "えっ!?いいんですか?" },
            { speaker: "heroine", face: "smile", text: "ちょうど私も気になってたのよ。" },
            { speaker: "hero", text: "（やった！）" },
            { speaker: "narration", text: "距離が少し縮まった！" }
          ] },
        { text: "「キングコング」です", correct: false,
          reaction: [
            { speaker: "heroine", face: "surprised", text: "えっ今…『ピングポング』って言った？" },
            { speaker: "hero", text: "いや、キングコン…" },
            { speaker: "heroine", face: "smile", text: "ピングポングといえば裏社会で大人気のエクストリームスポーツ、およびそれを題材としたジャンプ連載作品『ピングポング』のことね。" },
            { speaker: "heroine", face: "doya", text: "この作品はやっぱりスポーツ漫画の爽快感と、ギャンブル漫画のヒリつきの両方を味わえるところが醍醐味かしら。ハイキューとカイジの良いとこ取りと考えるとこれほど魅力的な作品もないわね。なんにせよ新感覚のスポーツものという点では、昨今のジャンプ新連載の中でも一石を投じる作品だったと思っているわ。\n振り返ると序盤はランカーを順番に倒していく展開がハチワンダイバーを彷彿とさせるものがあったし、そういう点ではヤングジャンプ作品とも意外な親和性が……" },
            { speaker: "hero", text: "（知らないスポーツの話だ）" },
          ] },
      ],
    },

    /* 2. さいくるびより */
    {
      bg: "gate",
      lines: [
        { speaker: "hero", face: "hide", text: "先輩、この動画知ってますか？" },
        { speaker: "heroine", face: "normal", text: "どれどれ…路上パフォーマーの動画かしら。" },
        { speaker: "heroine", face: "surprised", text: "わっ！人が宙に浮いてる！" },
        { speaker: "hero", face: "surprised", text: "すごいですよね。" },
      ],
      choices: [
        { text: "一体どんな細工で…", correct: false,
          reaction: [
            { speaker: "hero", text: "一体どんな細工で撮ってるのか…" },
            { speaker: "heroine", face: "normal", text: "ねえ今もしかして「サイク」って言った？" },
            { speaker: "hero", text: "え？あ、まあ…" },
            { speaker: "heroine", face: "smile", text: "サイクといえばジャンプで連載していた日常作品『さいくるびより』に出てくる不思議な能力のことね。平たく言えば超能力のことなんだけど、物を大きくしたり瞬間移動させたり、まあそんな感じね。\nジャンプでこの類の超能力が出てくると往々にして能力バトルに発展しがちなものなんだけど、あっ別に能力バトルが嫌なわけじゃないのよ？とにかくさいくるびよりに関しては終始スローライフな雰囲気で描かれていてそれが個人的には好きだったわね。ジャンプのよつばとになれる逸材だと思ったものだわ。" },
            { speaker: "heroine", face: "think", text: "そういえば日常もので思い出したんだけど、ジャンプでゆるい感じの日常マンガが連載されているときってコマ外に登場人物紹介が載りがちよね。1話完結の話になりがちだから読者がどの回から読んでも楽しめるようにっていう配慮なのかしら。そうなら確かに理にかなってるわよね。あの人物紹介って日常ものの一種の伝統だと思っているのだけど、一体いつから始まったのかしら。少なくとも賢い犬リリエンタールのときには見た覚えがある気がするけど、遡ればまだあるんじゃないかと……" },
            { speaker: "hero", text: "（知らない豆知識の話だ）" },
          ] },
        { text: "一体どんな仕掛けで…", correct: true,
          reaction: [
            { speaker: "hero", text: "一体どんな仕掛けで撮ってるのか気になりますね。" },
            { speaker: "heroine", face: "jito", text: "あれ？もしかしてトリックだと思ってる？" },
            { speaker: "hero", text: "いや、だって物理的に…" },
            { speaker: "heroine", face: "smile", text: "こういうのは楽しむ気持ちが大事なのよ。" },
            { speaker: "hero", text: "（よくわからないけど、楽しそうでよかったな）" },
            { speaker: "narration", text: "距離が少し縮まった！" }
          ] },
      ],
    },

    /* 3. すごいスマホ */
    {
      bg: "hallway",
      lines: [
        { speaker: "hero", face: "hide", text: "あれ？先輩のスマホ、少しヒビが入ってますね。" },
        { speaker: "heroine", face: "shy", text: "実はこの前うっかり落としちゃって……" },
        { speaker: "heroine", face: "smile", text: "いい機会だし、機種変しようと思ってるの。どんなのがいいと思う？" },
        { speaker: "hero",  text: "（そうだな……）" },
      ],
      choices: [
        { text: "すごい機種", correct: false,
          reaction: [
            { speaker: "heroine", face: "surprised", text: "すごい機種……すごいスマホってこと？" },
            { speaker: "hero", text: "えっ？" },
            { speaker: "heroine", face: "smile", text: "『すごいスマホ』は2022年に週刊少年ジャンプで連載していた作品ね。タイトルの通り主人公がスマホに似た超高性能のAIデバイスを拾うところから始まるストーリーなんだけど、今思うとデスノートのオマージュもちょっと入っていたのかもしれないわね。今やAIも現実世界で日に日に発展を遂げているから、今読むと色々と違った味わいがある作品な気がするわ。ところで作中でのスマホ風デバイスの通称が「すマホ」って言うんだけど、随分思い切ったネーミングだと思わない？タイトルも然りではあるけどこう、検索のしやすさというか…。もしアニメ化なんてしたらどう呼べば良かったのかしらね。" },
            { speaker: "heroine", face: "think", text: "残念ながらアニメ化の話が出る前に連載の方は終わってしまったけど…コミックスの最終巻を読むと、書き下ろしで連載には出せなかったキャラとか設定が色々出てきてるのよね。主人公以外の「すマホ」の所有者が一気に登場してたり。なんとなく、今後こういう展開をやりたかったんだろうな～というのが伺えるから気になったらコミックスを読んでみるのをおすすめするわ。\nしかしアレよね、話のキーアイテムに複数の所有者がいるってストーリーの展開を見ると、ちょっと未来日記を連想してしまうのは私だけかしら。ひょっとしたら多少なり意識しているところがあったのかもしれないわね。特に持ち主ごとに微妙に仕様が違うというのがやっぱりこう……" },
            { speaker: "hero", text: "（すごい話すなこの人）" },
          ] },
        { text: "たかい機種", correct: true,
          reaction: [
            { speaker: "heroine", face: "jito", text: "たかい機種って…漠然としすぎじゃない？" },
            { speaker: "hero", text: "僕もあまり詳しくないので…高いほうが高性能そうじゃないですか。" },
            { speaker: "heroine", text: "簡単に言うわねぇ。" },
            { speaker: "heroine", face: "smile", text: "そうだ！今度一緒に買いに行きましょうよ。" },
            { speaker: "hero", text: "えっ!?" },
            { speaker: "heroine", face: "normal", text: "2人で選んだ方が早そうじゃない？" },
            { speaker: "hero", text: "（やった！）" },
            { speaker: "narration", text: "距離が少し縮まった！" }
          ] },
      ],
    },

    /* 4. 十二大戦 */
    {
      bg: "hallway",
      lines: [
        { speaker: "heroine", face: "surprised", text: "落とし物？" },
        { speaker: "hero", text: "はい、部室のロッカーの近くに落ちてたんです。" },
        { speaker: "heroine", face: "normal", text: "へえ、何かしら。" },
      ],
      choices: [
        { text: "ハンカチです", correct: true,
          reaction: [
            { speaker: "heroine", face: "surprised", text: "あら、これ私のね。" },
            { speaker: "hero", text: "えっ！そうなんですか？" },
            { speaker: "heroine", face: "smile", text: "なくしてたと思ってたのよ。\n見つけてくれてありがとね。" },
            { speaker: "hero", text: "いえいえ。" },
            { speaker: "hero", text: "（あれ？\nでもなんであんなところに落ちてたんだろう）" },
            { speaker: "narration", text: "距離が少し縮まった！"}
          ] },
        { text: "ハンガーです", correct: false,
          reaction: [
            { speaker: "heroine", face: "normal", text: "ハンガーといえば……" },
            { speaker: "hero", text: "えっ!?" },
            { speaker: "heroine", face: "smile", text: "ハンガーといえば、以前にジャンプの読切で「ハンガーストライキ」という作品があったわね。" },
            { speaker: "heroine", face: "normal", text: "化物語などでおなじみの西尾維新先生がお題ごとに読み切りの原作を書くという企画で出されたうちの一作ね。当時サムライうさぎを描いていた福島鉄平先生が作画を担当していたわ。この企画はお題ごとに作画担当が違っていたのだけど、荒川アンダーザブリッジなどで知られる中村光先生が作画をしていた読み切りはのちに『十二大戦』としてアニメ化までされていたわね。まあこれはヤングジャンプで掲載されていたから厳密にはジャンプの読み切りではなかったかしら。それと本編の作画のほうはめだかボックスの暁月あきら先生であることにも注意が必要で、アニメの方はむしろ……" },
            { speaker: "hero", text: "うわうわうわ！" },
          ] },
      ],
    },

    /* 5. アイスヘッドギル */
    {
      bg: "classroom",
      lines: [
        { speaker: "heroine", face: "normal", text: "さっきの体育、野球だったみたいね。窓から見えたわ。" },
        { speaker: "heroine", face: "smile", text: "君も打席に立ってたみたいだけど、どうだった？" },
        { speaker: "hero", text: "それが……" },
      ],
      choices: [
        { text: "ゴロでした", correct: false,
          reaction: [
            { speaker: "hero", text: "残念ながらゴロでした。" },
            { speaker: "heroine", face: "normal", text: "ゴロといえば、ONE PIECEのルフィの決め台詞はご存じかしら。" },
            { speaker: "hero", text: "えっ？「海賊王に俺はなる！」とかですか？" },
            { speaker: "heroine", face: "smile", text: "そう、それよ。\n…いいわよね、語呂が。" },
            { speaker: "hero", text: "（ああ、ゴロね）" },
            { speaker: "heroine", face: "think", text: "となれば勿論「斧でおれは誰にも負けない」はご存じよね。" },
            { speaker: "hero", text: "ん？" },
            { speaker: "heroine", face: "normal", text: "ジャンプで連載していた『アイスヘッドギル』の主人公、ギルの決め台詞ね。語順というか、妙に頭に残るフレーズで好きなのよ。やっぱり決め台詞の印象って大事だと思うし、その点で言うとアイスヘッドギルは近年でも１,２を争うぐらい良いフレーズを持ってるんじゃないかしら。ところで本作は北欧風の世界を舞台にしたファンタジー作品なわけだけど、ジャンプでは定期的に北欧ファンタジーを連載している印象があるわね。それだけ描きたい作者がいるのか、はたまたヒットさせたい編集側の意向なのか…真相は謎のままね。まあそんなこと言い出したら将棋とサッカーだって………" },
            { speaker: "hero", text: "（しまった！ジャンプの話だったか…）" },
          ] },
        { text: "ヒットでした", correct: true,
          reaction: [
            { speaker: "hero", text: "ヒットでした！" },
            { speaker: "heroine", face: "surprised", text: "あら、やるじゃない。" },
            { speaker: "heroine", face: "smile", text: "まあ上から見てたから知ってたんだけどね。" },
            { speaker: "hero", text: "あれっ、先輩ずっと見てたんですか？" },
            { speaker: "heroine", face: "surprised", text: "！！" },
            { speaker: "heroine", face: "shy", text: "……………たまたまよ。" },
            { speaker: "hero", text: "（球技だけにってことか）" },
            { speaker: "narration", text: "距離が少し縮まった！"}
          ] },
      ],
    },

    /* 6. ドリトライ */
    {
      bg: "library",
      lines: [
        { speaker: "hero", face: "normal", text: "先輩のそのメガネって似合ってますよね。" },
        { speaker: "heroine", face: "doya", text: "ふふ、実はおしゃれメガネだったりして。" },
        { speaker: "hero", text: "おしゃれ？\n伊達メガネってことですか？" },
        { speaker: "heroine", face: "smile", text: "さあ、どうでしょう？" },
      ],
      choices: [
        { text: "伊達メガネ", correct: true,
          reaction: [
            { speaker: "heroine", face: "doya", text: "実は伊達メガネでした！" },
            { speaker: "hero", text: "あっ、そうなんですね。\nお気に入りなんですか？" },
            { speaker: "heroine", face: "smile", text: "まあね。\nメガネを掛けてると知的っぽいじゃない？" },
            { speaker: "hero", text: "その発言がもう知的っぽくない気がしますけど。" },
            { speaker: "heroine", face: "surprised", text: "えっ!?" },
            { speaker: "hero", text: "えっ!?" },
            { speaker: "narration", text: "距離が少し縮まった！" },
          ] },
        { text: "普通のメガネ", correct: false,
          reaction: [
            { speaker: "hero", text: "普通のメガネなんじゃないですか？" },
            { speaker: "heroine", face: "normal", text: "なるほど…普通のメガネ、度入りのメガネ……" },
            { speaker: "heroine", face: "doya", text: "ドメガネってことね。" },
            { speaker: "hero", text: "何言ってるんですか？" },
            { speaker: "heroine", face: "normal", text: "「ドがつく」といえばジャンプで連載していた拳闘マンガ、ド級のリトライこと『ドリトライ』を思い出すわね。終盤の展開や印象的な台詞が話題にされがちだけど、私としてはやはり読後感の良さこそが作者の雲母坂盾先生の持ち味だと感じるわ。前作のボーンコレクションのときも感じたけど、読み終わったあとに「いい作品読んだな」と思えるスッキリさがあるのよね。そういえば作者の師匠は逃げ若や暗殺教室で知られる松井優征先生らしくて、松井先生の漫画のノウハウを随所に盛り込んでいることが連載中の巻末コメントで語られていたわね。そう思って読むと確かにケレン味のある登場シーンなどはそう感じるところが" },
            { speaker: "hero", text: "（くそっ、メガネの話をしたばっかりに……）" },
          ] },
      ],
    },

    /* 7. さむわんへるつ */
    {
      bg: "classroom",
      lines: [
        { speaker: "heroine", face: "smile", text: "駄菓子って好き？" },
        { speaker: "hero", text: "えっ？まあ…。人並みには。" },
        { speaker: "heroine", face: "jito", text: "ノリが悪いなあ。" },
        { speaker: "heroine", face: "normal", text: "この前、工場で駄菓子を作ってる動画を見たのよ。何だと思う？" },
        { speaker: "hero", text: "そうですね…。" },
      ],
      choices: [
        { text: "うまい棒", correct: false,
          reaction: [
            { speaker: "hero", text: "うまい棒とか？" },
            { speaker: "heroine", face: "normal", text: "違うけど、うまい棒といえば株式会社やおきんがつくっている駄菓子ね。" },
            { speaker: "heroine", face: "think", text: "やおきんといえば以前ガンガンで連載していた「キッドアイラック！」という大喜利マンガを思い出すわね。主人公の矢追金次郎（やおい きんじろう）はあだ名が「やおきん」だったり、主要な登場人物の名前は駄菓子メーカーのもじりだったのよ。" },
            { speaker: "heroine", face: "smile", text: "ラジオ番組の大喜利コーナーにお便りを送るマンガとくればそう、ジャンプで好評連載中の「さむわんへるつ」は毎週楽しみな作品ね。\n投稿形態はハガキからメールに変わったけど、大喜利への熱意に関しては通ずるものがあると思うの。ミメイ君もいつかはネタメールを1000通送ってもらいたいものね。序盤のさむわんへるつはよく話の最後にJPOPが一曲紹介されたりして、ラジオ番組って感じがして好きだったのよね。最近の話も好きだけどまた折に触れて流してくれたりしないかしら。ラジオネームうなぎぽてととの進展も…" },
            { speaker: "hero", text: "（駄菓子の話は？）" },
          ] },
        { text: "ガリガリ君", correct: true,
          reaction: [
            { speaker: "hero", text: "ガリガリ君とかですか？" },
            { speaker: "heroine", face: "think", text: "違うけど、まさかアレがあんな風に作られてるとは思わなかったわ。" },
            { speaker: "hero", text: "え、なんかスナック菓子とか？" },
            { speaker: "heroine", text: "アレをああしてねじっているとは…この世は学びに溢れてるわね。" },
            { speaker: "hero", text: "（何の駄菓子なんだよ！）" },
            { speaker: "narration", text: "距離が少し縮まった！" },
          ] },
      ],
    },

     /* 8. ハイファイクラスタ */
    {
      bg: "hallway",
      lines: [
        { speaker: "hero", text: "先輩、このゲーム知ってますか？" },
        { speaker: "heroine", face: "normal", text: "あら、今人気のアイドルゲームね。" },
        { speaker: "heroine", face: "surprised", text: "ちゃんと見るのは初めてだけど…。\nあっ、このアクセサリー可愛いわね。" },
        { speaker: "hero", text: "ああ、実はこれ……" },
      ],
      choices: [
        { text: "初期装備なんですよ", correct: true,
          reaction: [
            { speaker: "hero", text: "初期装備なんですよ。" },
            { speaker: "heroine", face: "think", text: "…普通こういうとき装備って言わなくない？" },
            { speaker: "hero", text: "（それもそうだな）" },
            { speaker: "heroine", face: "normal", text: "女の子の服装を褒めるときは注意しなくちゃダメよ。" },
            { speaker: "hero", text: "先輩のメガネ、今日もキマってますね！" },
            { speaker: "heroine", face: "jito", text: "調子いいんだから。" },
            { speaker: "narration", text: "距離が少し縮まった！" },
          ] },
        { text: "標準装備なんですよ", correct: false,
          reaction: [
            { speaker: "heroine", face: "surprised", text: "標準装備って…愛と勇気のこと？" },
            { speaker: "hero", text: "アンパンマンの話ですか？" },
            { speaker: "heroine", face: "jito", text: "何言ってるのよ。" },
            { speaker: "heroine", face: "smile", text: "「愛と勇気は標準装備」といえば、ジャンプで連載していた『ハイファイクラスタ』の決め台詞に決まってるじゃない。" },
            { speaker: "heroine", face: "doya", text: "偉人の能力を宿した「ラベル」を身に着けて戦う近未来バトルアクションね。今でこそ一ジャンルとして定着された感のある偉人バトルだけど、いつの時代も一定の需要があるのを感じるわ。" },
            { speaker: "heroine", face: "think", text: "タイトルにもあるハイファイっていうのが偉人の能力を宿したアイテムな訳なんだけど、ちょっとネーミングが独特なのよね。佐々木小次郎がSSK=KZRだったり、アイザック・ニュートンがISC=NWTNだったり…\n聖徳太子がSTKTSだったりね。" },
            { speaker: "hero", text: "それはなかなか…個性的ですね。" },
            { speaker: "heroine", face: "smile", text: "それじゃRFはなんだと思う？" },
            { speaker: "hero", text: "えっ？" },
            { speaker: "heroine", text: "呂布よ。" },
          ] },
      ],
    },

     /* 9. ソウルキャッチャーズ */
   {
      bg: "gate",
      lines: [
        { speaker: "heroine", face: "normal", text: "お笑い芸人っていたわよね。" },
        { speaker: "hero", text: "今もいますよ？" },
        { speaker: "heroine", face: "surprised", text: "いやそうじゃなくて…前に見たお笑い芸人が思い出せないのよ。" },
        { speaker: "heroine", face: "think", text: "変わった見た目だった気がするんだけど…何て名前だったかしら。" },
        { speaker: "hero", text: "（一発屋芸人かな）" },
      ],
      choices: [
        { text: "ギターを持った侍", correct: false,
          reaction: [
            { speaker: "hero", text: "その芸人ってギターを持ってたりしませんでした？\n「○○斬り！」とか言って。" },
            { speaker: "heroine", face: "surprised", text: "あ！" },
            { speaker: "hero", text: "（当たりかな？）" },
            { speaker: "heroine", face: "smile", text: "「ギター」で「切る」といえば…新海英雄先生の読切ね。" },
            { speaker: "hero", text: "え！" },
            { speaker: "heroine", face: "doya", text: "以前に赤マルジャンプで…ああごめん今のGIGAね？で掲載されていた「Heart Catcher」という実演販売の読切のことよ。包丁の販売をする主人公がクライマックスでギターを切ろうとするのだけど…ごめんなさいここから先はネタバレだったわね。インパクトが強くて印象に残っている作品だけど、残念なことにこの話は単行本に収録されてないのよね。短編集か何かで再録されるのを待ち望んでるわ。それにしても何かとネタにされがちな新海先生の作品だけど、感情に訴えかける演出は相当抜きんでていると思うのよね。特にソウルキャッチャーズでは良い意味での青臭さが作品のテーマと嚙み合っていたし……" },
            { speaker: "hero", text: "（波田陽区ではなかったみたいだな）" },
          ] },
        { text: "髭の生えた男爵", correct: true,
          reaction: [
            { speaker: "hero", text: "それってこう…中世貴族の格好をした2人組の男性だったり…" },
            { speaker: "heroine", face: "surprised", text: "あ！それよ！" },
            { speaker: "heroine", face: "smile", text: "よかった～。\n思い出せてスッキリしたわ。" },
            { speaker: "hero", text: "でも何でまた髭男爵のことを……" },
            { speaker: "heroine", face: "think", text: "うーん…。" },
            { speaker: "heroine", face: "smile", text: "誰かとカンパイしたい気分だったのかもね。" },
            { speaker: "narration", text: "距離が少し縮まった！" },
          ] },
      ],
    },

    /* 10. 魔々勇々 */
   {
      bg: "hallway",
      lines: [
        { speaker: "heroine", face: "surprised", text: "校長室の前に飾ってある写真…。\nこの人、見覚えがあるわね。" },
        { speaker: "hero", text: "校長の個人的な知り合いらしいですよ。ええと誰だったかな…。" },
      ],
      choices: [
        { text: "草間彌生", correct: true,
          reaction: [
            { speaker: "hero", text: "草間彌生さんです。" },
            { speaker: "heroine", face: "surprised", text: "ああそうそう…って超大物じゃない！" },
            { speaker: "hero", text: "意外な繋がりがあるものですね。" },
            { speaker: "heroine", face: "think", text: "校長先生も隅に置けないわね……。" },
            { speaker: "narration", text: "距離が少し縮まった！" },
          ] },
        { text: "樹木希林", correct: false,
          reaction: [
            { speaker: "hero", text: "樹木希林さんです。" },
            { speaker: "heroine", face: "think", text: "きききり……\n魔々勇々みたいね。" },
            { speaker: "hero", text: "ん？" },
            { speaker: "heroine", face: "smile", text: "『魔々勇々』といえば、以前ジャンプで連載していたファンタジー作品のことじゃない。勇者と魔王が出てくるマンガ…と聞くとありふれた感じに聞こえるけど、その辺の設定をすごく個性的に活かしていた印象があるわ。ヒロインのマママなんて相当攻めた設定だったんじゃないかしら。" },
            { speaker: "heroine", face: "doya", text: "この作品も好きだけど、作者の林快彦先生は読切が本当に面白くてね…。ジャンププラスで色々読めるから一度読んでみることをおすすめするわ。中でもオススメなのは主人公が棒人間のやつで、…そう考えるとこれも結構攻めてる設定よね…とにかくそれがお気に入りね。感情を出してる表情の描き方が上手いのかしら、読んでて引き込まれる魅力を感じるわ。林先生の描くヒロインはどれも可愛いから、一度ラブコメを読んでみたい気持ちも無きにしもあらずで……。" },
            { speaker: "hero", text: "（意気揚々と話してるな…）" },
          ] },
      ],
    },

    /* 11. クーロンズ・ボール・パレード */
   {
      bg: "classroom",
      lines: [
        { speaker: "heroine", face: "smile", text: "あら、いいもの持ってるわね。" },
        { speaker: "hero", text: "カツアゲですか？" },
        { speaker: "heroine", face: "jito", text: "違うわよ。" },
        { speaker: "heroine", face: "normal", text: "その手にあるチョコのことよ。手作りっぽくて可愛いじゃない。" },
        { speaker: "heroine", face: "normal", text: "銀色の粒々したやつでデコレーションしてあって…" },
        { speaker: "heroine", face: "think", text: "…そういえば、この銀の粒々ってなんて名前だったかしら。" },
        { speaker: "hero", text: "ああ、ええと…アレですよ。" },
      ],
      choices: [
        { text: "アズサン", correct: false,
          reaction: [
            { speaker: "heroine", face: "surprised", text: "ちょ、ちょっと！\nいきなり何言い出すのよ！" },
            { speaker: "hero", text: "えっ？" },
            { speaker: "heroine", face: "smile", text: "「小豆(あず)さん」といえばジャンプで連載していた人気野球マンガ『クーロンズ・ボール・パレード』の主人公、小豆田玉緒(あずきだ たまお)のニックネームじゃない。" },
            { speaker: "hero", text: "あっ、そうなんですね。" },
            { speaker: "heroine", face: "doya", text: "クーロンズ・ボール・パレード、あっここからはクーロンズって呼ぶわね、は一芸に秀でた個性的な部員を集めて甲子園を目指す王道ストーリーなんだけど、仲間集めのパートを丁寧に描写していたのが印象的だったわね。部員のバックボーンがよくわかる分、試合で活躍したときの感動もひとしおだったわ。余談だけどメガネを掛けたデータキャラがキャッチャーをしがちなのは古田敦也選手の影響が大きいのかしら。レジェンドの影響力を感じるわ。" },
            { speaker: "heroine", face: "normal", text: "そういえば連載当時にクーロンズのテレビCMが放映されていたのはご存じかしら。同期で連載していた『アイテルシー』もCMになっていたけど、新連載を推していこうという編集部の意気込みを感じて嬉しくなったものだわ。アイテルシーのCMは1話のストーリーを意識してサスペンス風に作られていたけど、欲を言えば中盤以降の推理ものとしての側面も押し出してほしい気持ちもあったわね。初見の人にも違った印象が……" },
            { speaker: "hero", text: "（もう行っていいかな）" },
          ] },
        { text: "アラザン", correct: true,
          reaction: [
            { speaker: "hero", text: "アラザンって名前だったような。" },
            { speaker: "heroine", face: "smile", text: "そうそう、そんな名前だったわね！" },
            { speaker: "heroine", face: "normal", text: "それにしてもスミに置けないわね。\n何？クラスの女の子にもらったんだ？" },
            { speaker: "hero", text: "違いますよ！さっき調理実習で作ったんです。\n先輩にあげようと思って。" },
            { speaker: "heroine", face: "surprised", text: "えっ!?\nあっ、ふーん…。" },
            { speaker: "hero", text: "……。" },
            { speaker: "heroine", face: "surprised", text: "………。" },
            { speaker: "heroine", face: "normal", text: "まだ持ってるんじゃない？\nちょっとその場でジャンプしてみなさいよ。" },
            { speaker: "hero", text: "（やっぱりカツアゲじゃないか！）" },
            { speaker: "narration", text: "距離が少し縮まった！" },
          ] },
      ],
    },

    /* 12. ドロンドロロン */
   {
      bg: "library",
      lines: [
        { speaker: "hero", face: "hide", text: "うーん、やっぱり良いなぁ。" },
        { speaker: "heroine", face: "normal", text: "なにが良いって？" },
        { speaker: "hero", text: "あ、先輩。\n実は、この前読んだ本がバディものの話で。" },
        { speaker: "hero", text: "最初は息が合わない凸凹コンビなんですけど、徐々に絆が深まっていくんですよ。" },
        { speaker: "heroine", face: "smile", text: "面白そうじゃない。どんなバディなの？" },
      ],
      choices: [
        { text: "探偵と刑事のバディ", correct: true,
          reaction: [
            { speaker: "hero", text: "探偵と刑事のバディものなんですよ。" },
            { speaker: "hero", text: "自由奔放な探偵に刑事がいつも振り回されるんですけど、内心一番信頼しているっていう…。" },
            { speaker: "heroine", face: "normal", text: "確かにそういう関係性って、見ていてワクワクするわよね。" },
            { speaker: "hero", text: "憧れちゃいますよね。" },
            { speaker: "heroine", face: "smile", text: "それじゃ刑事殿、私とバディを組みましょうか！" },
            { speaker: "hero", text: "えっ？" },
            { speaker: "heroine", face: "surprised", text: "えっ？" },
            { speaker: "heroine", face: "shy", text: "あっいや、変な意味じゃなくて…。" },
            { speaker: "hero", text: "（なんだ、言葉のアヤか）" },
            { speaker: "narration", text: "距離が少し縮まった！" },
          ] },
        { text: "人間と妖怪のバディ", correct: false,
          reaction: [
            { speaker: "hero", text: "喧嘩っ早い主人公が妖怪とバディを組んで戦うんです！\n知ってますか？うしおとと…" },
            { speaker: "heroine", face: "normal", text: "ドロンドロロンね。" },
            { speaker: "hero", text: "えっ？" },
            { speaker: "heroine", face: "doya", text: "ジャンプで連載していた人妖バトルアクション『ドロンドロロン』のことなら、もちろん私も知ってるわ。" },
            { speaker: "heroine", face: "normal", text: "荒っぽいけど心優しい少年のドラが、妖の存在・クサナギとコンビを組んで怪異に立ち向かう話ね。ちょっと不良っぽい主人公、怪異を討伐する特殊部隊「侍」、妖力という独自のエネルギー概念…こうやって取り上げると少年マンガらしい要素がてんこ盛りね。ジャンプのイデアと言ってもいいかもしれないわ。" },
            { speaker: "hero", text: "それじゃ……\n非常事態に幹部が集結して緊急会議したりも…？" },
            { speaker: "heroine", face: "think", text: "するわ。" },
            { speaker: "hero", text: "妖力を刀に纏わせたりも…？" },
            { speaker: "heroine", face: "smile", text: "もちろん、纏わせるわ！" },
            { speaker: "hero", text: "やったー！" },
          ] },
      ],
    },

    /* 13. UNDER DOCTOR */
   {
      bg: "hallway",
      lines: [
        { speaker: "heroine", face: "surprised", text: "今日は先生を見かけないわね。" },
        { speaker: "hero", text: "お休みみたいですよ。奥さんと出かけるらしいです。" },
        { speaker: "heroine", face: "smile", text: "旅行かしら？夫婦水入らずでいいわね。\nどこへ行くのかしら。" },
      ],
      choices: [
        { text: "山に行く", correct: false,
          reaction: [
            { speaker: "hero", text: "山に行くらしいですよ。" },
            { speaker: "heroine", face: "think", text: "「ヤマに行く」といえば…怪我をすること、病から転じた隠語のことね。" },
            { speaker: "hero", text: "あ、そうなんですね。" },
            { speaker: "heroine", face: "normal", text: "先生たちには怪我無く楽しんできてほしいけど…\n病といえばジャンプで連載中の医療マンガ「UNDER DOCTOR」を思いだすわね。厳密には医療マンガというより医療バトルマンガといった方が近いかもしれないかしら…。病や怪我に真摯に向き合う姿勢はもちろんだけど戦闘シーンもあるし、人情ものの話もあるからね。手広くやっているわ。医療シーンは医療監修に大学の先生が付いているから、よりリアリティのある描写があるのも魅力的だと思うの。監修といえばDr.STONEの科学監修や逃げ若の歴史考証が有名だけど、あれって作中のリアリティを増すのに本当いい取り組みだと思うのよね。もちろん監修がつけばいい作品になるって訳じゃないけれど、世界観を膨らますという点でも今後は中世やファンタジーのジャンルでも積極的に取り入れていくのが……" },
            { speaker: "hero", text: "（いきいきとしてるな…）" },
          ] },
        { text: "海に行く", correct: true,
          reaction: [
            { speaker: "hero", text: "海に行くそうですよ。" },
            { speaker: "heroine", face: "normal", text: "へえ、いいわね。" },
            { speaker: "heroine", face: "smile", text: "まだちょっと寒いけど、今度わたしたちも行きましょうか？" },
            { speaker: "hero", text: "え！行きます！" },
            { speaker: "hero", text: "（やったー！）" },
            { speaker: "narration", text: "距離が少し縮まった！" },
          ] },
      ],
    },

    /* 14. BLEACH */
   {
      bg: "library",
      lines: [
        { speaker: "heroine", face: "smile", text: "ねえ知ってる？" },
        { speaker: "hero", text: "豆しばですか？" },
        { speaker: "heroine", face: "smile", text: "豆しばではないわ。" },
        { speaker: "heroine", face: "think", text: "狼とかの群れのリーダー的存在のことをアルファって言うらしいわよ。まあ最近は諸説あるみたいだけど。" },
        { speaker: "hero", text: "あ、そうなんですか。" },
        { speaker: "heroine", face: "normal", text: "それじゃ、アルファルファって何のことだと思う？" },
        { speaker: "hero", text: "ええと…。" },
      ],
      choices: [
        { text: "野菜の名前", correct: true,
          reaction: [
            { speaker: "hero", text: "確か野菜の名前でしたよね。もやしの親戚みたいな。" },
            { speaker: "heroine", face: "doya", text: "そう、正確には糸モヤシね。幼苗はスプラウトとも言ってよく生食されているわ。" },
            { speaker: "hero", text: "へえ～。" },
            { speaker: "hero", text: "しかしなぜ急にアルファルファの話を…。" },
            { speaker: "heroine", face: "smile", text: "テレビで見たからよ！" },
            { speaker: "hero", text: "（披露したかったんだな）" },
            { speaker: "narration", text: "距離が少し縮まった！" },
          ] },
        { text: "お笑い芸人の名前", correct: false,
          reaction: [
            { speaker: "hero", text: "お笑い芸人でそんなコンビがいたような…。" },
            { speaker: "heroine", face: "doya", text: "アルファルファは1995年から2003年まで活動していた、人力舎所属のお笑いコンビね。" },
            { speaker: "heroine", face: "doya", text: "メンバーは飯塚悟志さんと豊本明長さん。のちに角田晃広さんが加入してトリオになったのが今の東京03ね。" },
            { speaker: "hero", text: "へえ～。" },
            { speaker: "heroine", face: "smile", text: "そしてアルファルファといえばジャンプで連載していた死神バトルアクション、BLEACHの主要人物である井上織姫の好きなお笑い芸人でもあるわね。ご存じの通りBLEACHはキャラクターごとにテーマ曲が存在するぐらい人物設定が作りこまれているのだけど、お笑い芸人の好みにまで及ぶのは驚きだわ。思うに作者の久保帯人先生が大のお笑い好きであることにも起因しているんじゃないかしら。久保先生は連載終了後もジャンプの読者プレゼントの応募ページに毎年講評コメントをくれるくらい面白には真摯な方ですからね。それにしてもジャンプ電子版のジャンプでプレゼント応募ページが読めなくなって久しいけど、あのページは毎号趣向が凝らしてあって好きだったから電子でも読めるようになってほしいものね。ところであのページに写ってる人って、専用のモデルじゃなくてジャンプの編集の方らしいわよ。そう思って見ると独特の味が…あ、今は見れなかったのよね。やっぱり応募できなくてもいいから公開だけはして欲しいと……" },
            { speaker: "hero", text: "（この人BLEACHの話したかっただけなんじゃ…）" },
          ] },
      ],
    },

    

  ],

  /* ---- 規定回数正解したあとに流れる告白シーン ---- */
  ending: [
    { speaker: "narration", bg: "backyard", face: "hide", text: "放課後―――――。" },
    { speaker: "heroine", face: "normal", text: "どうしたの？あらたまって。" },
    { speaker: "hero", text: "先輩。\n実はずっと…先輩のことが！" },
    { speaker: "heroine", face: "surprised", text: "……！" },
    { speaker: "heroine", face: "shy", text: "……わたしも。" },
    { speaker: "hero", text: "えっ!?" },
    { speaker: "heroine", face: "ending", text: "好きだよ！ジャンプのこと！" },
  ],
};
