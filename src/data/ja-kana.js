// Hiragana y katakana. El katakana se genera a partir del hiragana (mismo orden en Unicode, +0x60).
// Cada celda: [kana, romaji principal, ...romajis alternativos aceptados]; null = hueco en la tabla.

const BASIC = [
  [["あ", "a"], ["い", "i"], ["う", "u"], ["え", "e"], ["お", "o"]],
  [["か", "ka"], ["き", "ki"], ["く", "ku"], ["け", "ke"], ["こ", "ko"]],
  [["さ", "sa"], ["し", "shi", "si"], ["す", "su"], ["せ", "se"], ["そ", "so"]],
  [["た", "ta"], ["ち", "chi", "ti"], ["つ", "tsu", "tu"], ["て", "te"], ["と", "to"]],
  [["な", "na"], ["に", "ni"], ["ぬ", "nu"], ["ね", "ne"], ["の", "no"]],
  [["は", "ha"], ["ひ", "hi"], ["ふ", "fu", "hu"], ["へ", "he"], ["ほ", "ho"]],
  [["ま", "ma"], ["み", "mi"], ["む", "mu"], ["め", "me"], ["も", "mo"]],
  [["や", "ya"], null, ["ゆ", "yu"], null, ["よ", "yo"]],
  [["ら", "ra"], ["り", "ri"], ["る", "ru"], ["れ", "re"], ["ろ", "ro"]],
  [["わ", "wa"], null, null, null, ["を", "wo", "o"]],
  [["ん", "n", "nn"], null, null, null, null],
];

const DAKUTEN = [
  [["が", "ga"], ["ぎ", "gi"], ["ぐ", "gu"], ["げ", "ge"], ["ご", "go"]],
  [["ざ", "za"], ["じ", "ji", "zi"], ["ず", "zu"], ["ぜ", "ze"], ["ぞ", "zo"]],
  [["だ", "da"], ["ぢ", "ji", "di"], ["づ", "zu", "du"], ["で", "de"], ["ど", "do"]],
  [["ば", "ba"], ["び", "bi"], ["ぶ", "bu"], ["べ", "be"], ["ぼ", "bo"]],
  [["ぱ", "pa"], ["ぴ", "pi"], ["ぷ", "pu"], ["ぺ", "pe"], ["ぽ", "po"]],
];

const COMBOS = [
  [["きゃ", "kya"], ["きゅ", "kyu"], ["きょ", "kyo"]],
  [["しゃ", "sha", "sya"], ["しゅ", "shu", "syu"], ["しょ", "sho", "syo"]],
  [["ちゃ", "cha", "tya"], ["ちゅ", "chu", "tyu"], ["ちょ", "cho", "tyo"]],
  [["にゃ", "nya"], ["にゅ", "nyu"], ["にょ", "nyo"]],
  [["ひゃ", "hya"], ["ひゅ", "hyu"], ["ひょ", "hyo"]],
  [["みゃ", "mya"], ["みゅ", "myu"], ["みょ", "myo"]],
  [["りゃ", "rya"], ["りゅ", "ryu"], ["りょ", "ryo"]],
  [["ぎゃ", "gya"], ["ぎゅ", "gyu"], ["ぎょ", "gyo"]],
  [["じゃ", "ja", "zya", "jya"], ["じゅ", "ju", "zyu", "jyu"], ["じょ", "jo", "zyo", "jyo"]],
  [["びゃ", "bya"], ["びゅ", "byu"], ["びょ", "byo"]],
  [["ぴゃ", "pya"], ["ぴゅ", "pyu"], ["ぴょ", "pyo"]],
];

// Combinaciones que solo existen en katakana (palabras extranjeras).
const KATAKANA_EXTRA = [
  [["ファ", "fa"], ["フィ", "fi"], ["フェ", "fe"], ["フォ", "fo"]],
  [["ティ", "ti"], ["ディ", "di"], ["トゥ", "tu"], ["ドゥ", "du"]],
  [["シェ", "she"], ["ジェ", "je"], ["チェ", "che"], ["ウィ", "wi"]],
  [["ウェ", "we"], ["ウォ", "wo"], ["ヴァ", "va"], ["ヴィ", "vi"]],
];

const toKatakana = (text) =>
  text.replace(/[ぁ-ゖ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) + 0x60));

const convertRows = (rows) =>
  rows.map((row) => row.map((cell) => (cell ? [toKatakana(cell[0]), ...cell.slice(1)] : null)));

export const KANA_GROUPS = [
  { id: "basic", label: "Básicos (gojūon)", columns: 5 },
  { id: "dakuten", label: "Dakuten y handakuten (゛ ゜)", columns: 5 },
  { id: "combos", label: "Combinaciones (yōon)", columns: 3 },
  { id: "extra", label: "Combinaciones de katakana", columns: 4, katakanaOnly: true },
];

export const KANA = {
  hiragana: { basic: BASIC, dakuten: DAKUTEN, combos: COMBOS },
  katakana: {
    basic: convertRows(BASIC),
    dakuten: convertRows(DAKUTEN),
    combos: convertRows(COMBOS),
    extra: KATAKANA_EXTRA,
  },
};

export const KANA_TIPS = {
  hiragana: [
    "El hiragana se usa para la gramática (partículas, terminaciones de verbos) y para palabras sin kanji.",
    "っ pequeña duplica la consonante siguiente: きって (kitte, sello).",
    "Vocal larga: se añade う u お → とうきょう (Tōkyō), おおきい (ōkii).",
    "は y へ como partículas se leen «wa» y «e».",
  ],
  katakana: [
    "El katakana se usa para palabras extranjeras, nombres de otros países, onomatopeyas y énfasis.",
    "ー alarga la vocal anterior: コーヒー (kōhī), ケーキ (kēki).",
    "ッ pequeña duplica la consonante: ベッド (beddo, cama).",
    "Cuidado con los parecidos: シ (shi) / ツ (tsu), ソ (so) / ン (n).",
  ],
};
