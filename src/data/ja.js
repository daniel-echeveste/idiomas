import { withTopics } from "./vocabHelpers.js";
import jaA1 from "./vocab/ja-A1.js";
import jaA2 from "./vocab/ja-A2.js";
import jaB1 from "./vocab/ja-B1.js";
import jaB2 from "./vocab/ja-B2.js";
import { KANJI } from "./ja-kanji.js";

// Japonés · contenido original A1–B2 (≈ JLPT N5–N2). Vocabulario: [palabra, español, lectura].
const JLPT_SAMPLES = {
  type: "Web",
  title: "JLPT · Preguntas de muestra oficiales (N5–N1)",
  url: "https://www.jlpt.jp/e/samples/sampleindex.html",
  note: "PDF de ejemplo y soluciones por nivel.",
};
const NHK_EASY = {
  type: "Web",
  title: "NHK News Web Easy",
  url: "https://www3.nhk.or.jp/news/easy/",
  note: "Noticias en japonés sencillo con furigana.",
};

export default {
  code: "ja",
  name: "Japonés",
  native: "日本語",
  flag: "🇯🇵",
  speech: "ja-JP",
  levelNotes: { A1: "≈N5", A2: "≈N4", B1: "≈N3", B2: "≈N2" },
  extraTabs: [
    { id: "kana", label: "Kana", icon: "あ" },
    { id: "kanji", label: "Kanji", icon: "漢" },
  ],
  theme: {
    card: "border-rose-400/30 bg-gradient-to-br from-rose-500/15 to-slate-200/5",
    header: "bg-gradient-to-r from-rose-500/15 via-white/5 to-transparent",
    accent: "bg-rose-600",
    bar: "bg-rose-500",
  },
  levels: {
    A1: {
      kanji: KANJI.A1,
      lessons: [
        {
          title: "Presentarse: は y です",
          summary: "La frase básica «A は B です».",
          blocks: [
            { type: "text", text: "El japonés usa tres escrituras: hiragana (gramática y palabras nativas), katakana (palabras extranjeras) y kanji. El verbo va al final. は (se lee «wa») marca el tema." },
            {
              type: "table",
              head: ["Forma", "Ejemplo", "Significado"],
              rows: [
                ["A は B です", "わたしは ダニエルです。", "Soy Daniel."],
                ["A は B じゃありません", "わたしは がくせいじゃありません。", "No soy estudiante."],
                ["A は B ですか", "スペインじんですか。", "¿Eres español?"],
                ["A の B", "わたしの ほん", "mi libro"],
              ],
            },
            {
              type: "examples",
              items: [
                ["はじめまして。ダニエルです。", "Encantado. Soy Daniel."],
                ["スペインから きました。", "Vengo de España."],
                ["どうぞ よろしく おねがいします。", "Encantado de conocerte (fórmula)."],
              ],
            },
            { type: "tip", text: "Empieza por dominar el hiragana (46 caracteres básicos): sin él todo lo demás cuesta el doble." },
          ],
        },
        {
          title: "Verbos en ます y partículas",
          summary: "を, に, で y la forma educada.",
          blocks: [
            {
              type: "table",
              head: ["", "Presente", "Pasado"],
              rows: [
                ["Afirmativo", "たべます", "たべました"],
                ["Negativo", "たべません", "たべませんでした"],
              ],
            },
            {
              type: "table",
              head: ["Partícula", "Uso", "Ejemplo"],
              rows: [
                ["を (o)", "complemento directo", "コーヒーを のみます。"],
                ["に (ni)", "destino / hora", "がっこうに いきます。/ 7じに おきます。"],
                ["で (de)", "lugar de la acción / medio", "レストランで たべます。/ バスで いきます。"],
                ["と (to)", "con (alguien)", "ともだちと いきます。"],
              ],
            },
            {
              type: "examples",
              items: [
                ["まいあさ コーヒーを のみます。", "Todas las mañanas bebo café."],
                ["きのう えいがを みました。", "Ayer vi una película."],
                ["あした とうきょうに いきます。", "Mañana voy a Tokio."],
              ],
            },
          ],
        },
      ],
      ...withTopics(jaA1),
      readings: [
        {
          title: "わたしは さくらです",
          subtitle: "Watashi wa Sakura desu",
          text: [
            "はじめまして。わたしは さくらです。にじゅうごさいです。とうきょうに すんでいます。",
            "かいしゃいんです。まいあさ コーヒーを のみます。しゅうまつは ともだちと えいがを みます。",
            "いま スペインごを べんきょうしています。スペインごは むずかしいですが、おもしろいです。",
          ],
          translation: [
            "Encantada. Soy Sakura. Tengo veinticinco años. Vivo en Tokio.",
            "Soy oficinista. Todas las mañanas bebo café. Los fines de semana veo películas con mis amigos.",
            "Ahora estoy estudiando español. El español es difícil, pero interesante.",
          ],
          glossary: [["すんでいます", "vivo (resido)"], ["かいしゃいん", "empleado de empresa"], ["しゅうまつ", "fin de semana"], ["べんきょう", "estudio"], ["むずかしい", "difícil"]],
          questions: [
            { q: "さくらさんは どこに すんでいますか。", options: ["とうきょう", "おおさか", "きょうと"], answer: 0 },
            { q: "まいあさ なにを のみますか。", options: ["おちゃ", "コーヒー", "みず"], answer: 1 },
            { q: "しゅうまつ なにを しますか。", options: ["えいがを みます", "しごとを します", "りょこうします"], answer: 0 },
          ],
        },
      ],
      test: [
        { q: "わたし ___ ダニエルです。", options: ["は", "を", "に", "で"], answer: 0 },
        { q: "コーヒー ___ のみます。", options: ["は", "を", "に", "で"], answer: 1 },
        { q: "がっこう ___ いきます。", options: ["を", "で", "に", "の"], answer: 2 },
        { q: "レストラン ___ たべます。", options: ["に", "で", "を", "と"], answer: 1, explain: "Lugar donde ocurre la acción → で." },
        { q: "Pasado de «たべます»:", options: ["たべました", "たべません", "たべて", "たべる"], answer: 0 },
        { q: "Negativo de «いきます»:", options: ["いきました", "いきません", "いかない です", "いきませんでした"], answer: 1 },
        { q: "これは わたし ___ ほんです。", options: ["は", "の", "が", "も"], answer: 1 },
        { q: "«ありがとう» significa…", options: ["hola", "adiós", "gracias", "perdón"], answer: 2 },
      ],
      resources: [
        { type: "Web", title: "Irodori · Starter (A1) — PDF gratuitos", url: "https://www.irodori.jpf.go.jp/en/starter/pdf.html", note: "Manual oficial de la Japan Foundation." },
        JLPT_SAMPLES,
      ],
    },

    A2: {
      kanji: KANJI.A2,
      lessons: [
        {
          title: "La forma て",
          summary: "Pedir, acciones en curso y permiso.",
          blocks: [
            {
              type: "table",
              head: ["Terminación", "Forma て", "Ejemplo"],
              rows: [
                ["う・つ・る", "って", "かう → かって, まつ → まって"],
                ["む・ぶ・ぬ", "んで", "のむ → のんで, あそぶ → あそんで"],
                ["く / ぐ", "いて / いで", "かく → かいて, およぐ → およいで"],
                ["す", "して", "はなす → はなして"],
                ["verbos -る (grupo 2)", "て", "たべる → たべて"],
                ["irregulares", "—", "する → して, くる → きて, いく → いって"],
              ],
            },
            {
              type: "examples",
              items: [
                ["ちょっと まってください。", "Espera un momento, por favor."],
                ["いま ばんごはんを たべています。", "Ahora estoy cenando."],
                ["しゃしんを とってもいいですか。", "¿Puedo hacer una foto?"],
              ],
            },
          ],
        },
        {
          title: "Adjetivos en pasado y experiencia",
          summary: "たかかった, しずかでした y ～たことがあります.",
          blocks: [
            {
              type: "table",
              head: ["", "Adjetivo い (たかい)", "Adjetivo な (しずか)"],
              rows: [
                ["Negativo", "たかくない", "しずかじゃない"],
                ["Pasado", "たかかった", "しずかだった"],
                ["Pasado negativo", "たかくなかった", "しずかじゃなかった"],
              ],
            },
            {
              type: "examples",
              items: [
                ["きのうは さむかったです。", "Ayer hizo frío."],
                ["えいがは おもしろくなかったです。", "La película no fue interesante."],
                ["日本に 行ったことが あります。", "He estado en Japón (alguna vez)."],
              ],
            },
            { type: "tip", text: "Excepción: いい (bueno) → よくない, よかった." },
          ],
        },
      ],
      ...withTopics(jaA2),
      readings: [
        {
          title: "京都旅行",
          subtitle: "Kyōto ryokō · Un viaje a Kioto",
          text: [
            "先週の 週末、友だちと 京都へ 行きました。土曜日の 朝、新幹線に 乗って、十時ごろ 着きました。",
            "まず、有名な お寺を 見ました。とても きれいでした。それから、小さい レストランで 晩ごはんを 食べました。",
            "日曜日は 雨が 降ったので、美術館に 行きました。疲れましたが、とても 楽しかったです。",
          ],
          translation: [
            "El fin de semana pasado fui a Kioto con un amigo. El sábado por la mañana cogimos el shinkansen y llegamos hacia las diez.",
            "Primero vimos un templo famoso. Era precioso. Después cenamos en un restaurante pequeño.",
            "El domingo llovió, así que fuimos a un museo de arte. Estábamos cansados, pero fue muy divertido.",
          ],
          glossary: [["新幹線 (しんかんせん)", "tren bala"], ["着く (つく)", "llegar"], ["お寺 (おてら)", "templo"], ["美術館 (びじゅつかん)", "museo de arte"], ["～ので", "porque / así que"]],
          questions: [
            { q: "どうやって 京都へ 行きましたか。", options: ["新幹線で", "車で", "飛行機で"], answer: 0 },
            { q: "まず 何を 見ましたか。", options: ["美術館", "お寺", "山"], answer: 1 },
            { q: "日曜日は どうして 美術館に 行きましたか。", options: ["安かったから", "雨が降ったから", "疲れたから"], answer: 1 },
          ],
        },
      ],
      test: [
        { q: "Forma て de «のむ»:", options: ["のって", "のんで", "のみて", "のいで"], answer: 1 },
        { q: "Forma て de «かく»:", options: ["かって", "かきて", "かいて", "かんで"], answer: 2 },
        { q: "ちょっと ___ ください。", options: ["まつ", "まって", "まちて", "まった"], answer: 1 },
        { q: "いま テレビを ___。", options: ["みます", "みています", "みました", "みて"], answer: 1, explain: "Acción en curso → ～ています." },
        { q: "きのうは ___ です。 (さむい)", options: ["さむいでした", "さむかった", "さむくて", "さむだった"], answer: 1 },
        { q: "この へやは しずか ___ です。 (negativo)", options: ["くない", "じゃない", "かった", "でした"], answer: 1 },
        { q: "日本に 行った ___ が あります。", options: ["もの", "こと", "とき", "ところ"], answer: 1 },
        { q: "«やすい» significa…", options: ["caro", "barato", "lento", "fácil"], answer: 1 },
      ],
      resources: [
        { type: "Web", title: "Irodori · Elementary 1 (A2) — PDF gratuitos", url: "https://www.irodori.jpf.go.jp/en/elementary01/pdf.html", note: "Japan Foundation." },
        { type: "Web", title: "Irodori · Elementary 2 (A2) — PDF gratuitos", url: "https://www.irodori.jpf.go.jp/en/elementary02/pdf.html", note: "Japan Foundation." },
        JLPT_SAMPLES,
      ],
    },

    B1: {
      kanji: KANJI.B1,
      lessons: [
        {
          title: "Potencial y pasiva",
          summary: "読める (poder leer) y 盗まれる (ser robado).",
          blocks: [
            {
              type: "table",
              head: ["Verbo", "Potencial", "Pasiva"],
              rows: [
                ["読む (grupo 1)", "読める", "読まれる"],
                ["行く (grupo 1)", "行ける", "行かれる"],
                ["食べる (grupo 2)", "食べられる", "食べられる"],
                ["する", "できる", "される"],
                ["来る", "来られる", "来られる"],
              ],
            },
            {
              type: "examples",
              items: [
                ["日本語の新聞が読めます。", "Puedo leer el periódico en japonés."],
                ["さしみが食べられますか。", "¿Puedes comer sashimi?"],
                ["電車の中で財布を盗まれました。", "Me robaron la cartera en el tren."],
                ["この本は多くの人に読まれています。", "Este libro lo lee mucha gente."],
              ],
            },
            { type: "tip", text: "La «pasiva de molestia» (迷惑の受身) expresa que algo te afectó negativamente: 雨に降られた (me pilló la lluvia)." },
          ],
        },
        {
          title: "Condicionales: と、ば、たら、なら",
          summary: "Cuatro formas de decir «si».",
          blocks: [
            {
              type: "table",
              head: ["Forma", "Uso principal", "Ejemplo"],
              rows: [
                ["～と", "consecuencia natural / siempre", "春になると、桜が咲きます。"],
                ["～ば", "condición general", "安ければ、買います。"],
                ["～たら", "cuando/si ocurre (el más flexible)", "駅に着いたら、電話してください。"],
                ["～なら", "si es el caso (consejo)", "京都に行くなら、金閣寺がおすすめです。"],
              ],
            },
            { type: "tip", text: "Si la segunda parte es una petición, invitación o intención, usa たら (no と)." },
          ],
        },
      ],
      ...withTopics(jaB1),
      readings: [
        {
          title: "在宅勤務",
          subtitle: "Zaitaku kinmu · Teletrabajo",
          text: [
            "ここ数年、家で仕事をする人が増えています。通勤の時間がいらないので、自分のペースで一日を計画できるという人も多いです。",
            "一方で、仕事とプライベートを分けるのが難しいと感じる人もいます。同僚と話す機会が減ってさびしいとか、会社にいる時より長く働いてしまうとかいう声も聞かれます。",
            "そのため、週に二、三日会社に行き、残りは家で働くという働き方を取り入れる会社が増えています。",
          ],
          translation: [
            "En los últimos años ha aumentado la gente que trabaja en casa. Como no necesitan tiempo para desplazarse, muchos dicen que pueden planificar el día a su ritmo.",
            "Por otro lado, hay quien siente que es difícil separar el trabajo de la vida privada. También se oyen voces que dicen que se sienten solos porque hablan menos con los compañeros, o que acaban trabajando más que en la oficina.",
            "Por eso cada vez más empresas adoptan un modelo en el que se va dos o tres días por semana a la oficina y el resto se trabaja en casa.",
          ],
          glossary: [["通勤 (つうきん)", "ir al trabajo"], ["一方で (いっぽうで)", "por otro lado"], ["分ける (わける)", "separar"], ["さびしい", "sentirse solo"], ["取り入れる (とりいれる)", "adoptar"]],
          questions: [
            { q: "在宅勤務のいい点は何ですか。", options: ["給料が高い", "通勤の時間がいらない", "同僚が多い"], answer: 1 },
            { q: "どんな問題がありますか。", options: ["仕事とプライベートを分けるのが難しい", "インターネットが遅い", "休みが少ない"], answer: 0 },
            { q: "多くの会社はどんな働き方を取り入れていますか。", options: ["毎日会社で働く", "会社と家を組み合わせる", "休みを増やす"], answer: 1 },
          ],
        },
      ],
      test: [
        { q: "Potencial de «飲む»:", options: ["飲まれる", "飲める", "飲ませる", "飲みられる"], answer: 1 },
        { q: "Potencial de «食べる»:", options: ["食べれる", "食べられる", "食べさせる", "食べける"], answer: 1, explain: "La forma estándar es 食べられる (食べれる es coloquial)." },
        { q: "Pasiva de «盗む»:", options: ["盗まれる", "盗められる", "盗ませる", "盗める"], answer: 0 },
        { q: "先生に ___。 (ほめる, pasiva pasado)", options: ["ほめました", "ほめられました", "ほめさせました", "ほめれました"], answer: 1 },
        { q: "駅に ___、電話してください。", options: ["着くと", "着いたら", "着けば", "着くなら"], answer: 1, explain: "Con petición en la segunda parte → たら." },
        { q: "京都に 行く ___、金閣寺が おすすめです。", options: ["と", "ば", "なら", "たら"], answer: 2 },
        { q: "部屋が ___ なりました。 (きれい)", options: ["きれく", "きれいに", "きれいな", "きれいで"], answer: 1 },
        { q: "«必要» significa…", options: ["necesario", "suficiente", "importante", "posible"], answer: 0 },
      ],
      resources: [JLPT_SAMPLES, NHK_EASY],
    },

    B2: {
      kanji: KANJI.B2,
      lessons: [
        {
          title: "Keigo: lenguaje honorífico",
          summary: "尊敬語 (respeto) y 謙譲語 (humildad).",
          blocks: [
            { type: "text", text: "尊敬語 eleva las acciones de otra persona; 謙譲語 rebaja las tuyas. Patrones generales: お～になる (respeto) y お～する (humildad)." },
            {
              type: "table",
              head: ["Verbo", "尊敬語 (otros)", "謙譲語 (yo)"],
              rows: [
                ["いる", "いらっしゃる", "おる"],
                ["行く・来る", "いらっしゃる", "参る (まいる)"],
                ["言う", "おっしゃる", "申す (もうす)"],
                ["食べる・飲む", "召し上がる (めしあがる)", "いただく"],
                ["見る", "ご覧になる (ごらんになる)", "拝見する (はいけんする)"],
                ["する", "なさる", "いたす"],
                ["知っている", "ご存じだ (ごぞんじだ)", "存じている (ぞんじている)"],
              ],
            },
            {
              type: "examples",
              items: [
                ["社長は今、会議室にいらっしゃいます。", "El director está ahora en la sala de reuniones."],
                ["資料を拝見しました。", "He visto los documentos."],
                ["少々お待ちください。", "Espere un momento, por favor."],
                ["私がご案内します。", "Yo le acompaño."],
              ],
            },
          ],
        },
        {
          title: "Causativa y gramática N2",
          summary: "させる, させられる y expresiones clave.",
          blocks: [
            {
              type: "table",
              head: ["Forma", "Ejemplo", "Significado"],
              rows: [
                ["Causativa (させる)", "母は私に野菜を食べさせた。", "Mi madre me hizo comer verdura."],
                ["Causativa-pasiva (させられる)", "子どものころ、ピアノを習わされた。", "De niño me obligaron a aprender piano."],
                ["～にもかかわらず", "雨にもかかわらず、試合は行われた。", "A pesar de la lluvia, se celebró el partido."],
                ["～わけではない", "高いからといって、いいわけではない。", "Que sea caro no significa que sea bueno."],
                ["～ばかりか", "彼は英語ばかりか、中国語も話せる。", "No solo habla inglés, sino también chino."],
              ],
            },
            { type: "tip", text: "Causativa + ください sirve para pedir permiso con cortesía: 今日は早く帰らせてください (déjeme irme pronto hoy)." },
          ],
        },
      ],
      ...withTopics(jaB2),
      readings: [
        {
          title: "日常生活の中の人工知能",
          subtitle: "La inteligencia artificial en la vida diaria",
          text: [
            "人工知能は、私たちが気づかないうちに、ますます日常生活に入り込んでいる。ナビアプリは最も速いルートを計算し、自動翻訳はどんどん正確になり、動画配信サービスは私たちが好みそうな映画を勧めてくれる。",
            "支持する人々は、それによって多くの時間が節約され、生活の質が大きく向上すると強調する。一方、批判的な人々は、雇用やプライバシーへの悪影響を懸念している。",
            "つまり、問題はもはやAIを使うべきかどうかではなく、できるだけ多くの人が恩恵を受けられるように、どう規制するかということなのである。",
          ],
          translation: [
            "La inteligencia artificial se está colando cada vez más en la vida diaria sin que nos demos cuenta. Las apps de navegación calculan la ruta más rápida, la traducción automática es cada vez más precisa y los servicios de vídeo nos recomiendan películas que probablemente nos gusten.",
            "Sus partidarios subrayan que así se ahorra mucho tiempo y la calidad de vida mejora mucho. Por otro lado, los críticos temen sus efectos negativos sobre el empleo y la privacidad.",
            "En resumen, la cuestión ya no es si debemos usar la IA, sino cómo regularla para que el mayor número posible de personas se beneficie.",
          ],
          glossary: [["入り込む (はいりこむ)", "introducirse"], ["勧める (すすめる)", "recomendar"], ["節約 (せつやく)", "ahorro"], ["恩恵 (おんけい)", "beneficio"], ["規制 (きせい)", "regulación"]],
          questions: [
            { q: "支持する人々は何を強調していますか。", options: ["時間が節約されること", "AIが危険なこと", "AIが高いこと"], answer: 0 },
            { q: "批判的な人々は何を懸念していますか。", options: ["映画の質", "雇用やプライバシーへの影響", "アプリの速さ"], answer: 1 },
            { q: "筆者によると、本当の問題は何ですか。", options: ["誰が作ったか", "いくらかかるか", "どう規制するか"], answer: 2 },
          ],
        },
      ],
      test: [
        { q: "尊敬語 de «言う»:", options: ["申す", "おっしゃる", "言われる", "お言いする"], answer: 1 },
        { q: "謙譲語 de «見る»:", options: ["ご覧になる", "拝見する", "見られる", "お見になる"], answer: 1 },
        { q: "社長はもう ___。 (帰る, respeto)", options: ["お帰りしました", "お帰りになりました", "帰らせました", "帰らされました"], answer: 1 },
        { q: "少々お ___ ください。", options: ["待ち", "待って", "待つ", "待た"], answer: 0 },
        { q: "母は私に野菜を ___。", options: ["食べられた", "食べさせた", "食べさせられた", "食べた"], answer: 1 },
        { q: "子どものころ、ピアノを ___。 (obligado)", options: ["習われた", "習わせた", "習わされた", "習えた"], answer: 2 },
        { q: "雨 ___、試合は行われた。", options: ["にもかかわらず", "ばかりか", "わけではなく", "なら"], answer: 0 },
        { q: "«対策» significa…", options: ["medida", "debate", "solicitud", "investigación"], answer: 0 },
      ],
      resources: [
        JLPT_SAMPLES,
        { type: "Web", title: "JLPT · Información para estudiantes", url: "https://www.jlpt.jp/e/samples/forlearners.html", note: "Descripción de cada sección del examen." },
        NHK_EASY,
      ],
    },
  },
};
