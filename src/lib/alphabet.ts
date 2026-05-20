export interface Syllable {
  text: string;
}

export interface ExampleWord {
  word: string;
  meaningHe: string;
  emoji: string;
}

export interface AlphabetLetter {
  id: string;
  order: number;
  stage: number;
  uppercase: string;
  lowercase: string;
  speechText: string;
  pronunciationHe: string;
  exampleWord: string;
  exampleMeaningHe: string;
  emoji: string;
  examples: ExampleWord[];
  syllables: Syllable[];
  readingWords: ExampleWord[];
  unlocked: boolean;
  isCompleted: boolean;
}

// ── Stage 1: А О М Т — core vowels + first consonants (all unlocked from day one)
// ── Stage 2: П К С — first syllable consonants (unlock sequentially after stage 1)
// ── Stage 3: Н Л Р — more consonants, simple words
// ── Stage 4: У И   — remaining vowels, reading sentences
// ── Stage 5: rest of Russian alphabet

export const ALPHABET: AlphabetLetter[] = [
  // ────────── Stage 1 ──────────
  {
    id: "letter-a", order: 1, stage: 1,
    uppercase: "А", lowercase: "а", speechText: "А", pronunciationHe: "אָה",
    exampleWord: "арбуз", exampleMeaningHe: "אֲבַטִּיחַ", emoji: "🍉",
    unlocked: true, isCompleted: false,
    syllables: [],
    readingWords: [],
    examples: [
      { word: "арбуз",    meaningHe: "אֲבַטִּיחַ", emoji: "🍉" },
      { word: "апельсин", meaningHe: "תַּפּוּז",   emoji: "🍊" },
      { word: "аист",     meaningHe: "חֲסִידָה",   emoji: "🐦" },
      { word: "акула",    meaningHe: "כְּרִישׁ",    emoji: "🦈" },
    ],
  },
  {
    id: "letter-o", order: 2, stage: 1,
    uppercase: "О", lowercase: "о", speechText: "О", pronunciationHe: "אוֹ",
    exampleWord: "облако", exampleMeaningHe: "עָנָן", emoji: "☁️",
    unlocked: true, isCompleted: false,
    syllables: [],
    readingWords: [],
    examples: [
      { word: "облако",   meaningHe: "עָנָן",       emoji: "☁️" },
      { word: "обезьяна", meaningHe: "קוֹף",        emoji: "🐒" },
      { word: "огурец",   meaningHe: "מְלָפְפוֹן",  emoji: "🥒" },
      { word: "осёл",     meaningHe: "חֲמוֹר",      emoji: "🫏" },
    ],
  },
  {
    id: "letter-m", order: 3, stage: 1,
    uppercase: "М", lowercase: "м", speechText: "Эм", pronunciationHe: "אֶם",
    exampleWord: "мама", exampleMeaningHe: "אִמָּא", emoji: "👩",
    unlocked: true, isCompleted: false,
    syllables: [{ text: "МА" }, { text: "МО" }, { text: "МУ" }],
    readingWords: [
      { word: "МАМА", meaningHe: "אִמָּא", emoji: "👩" },
    ],
    examples: [
      { word: "мама",    meaningHe: "אִמָּא",  emoji: "👩" },
      { word: "медведь", meaningHe: "דּוֹב",   emoji: "🐻" },
      { word: "мышь",    meaningHe: "עַכְבָּר", emoji: "🐭" },
      { word: "молоко",  meaningHe: "חָלָב",   emoji: "🥛" },
    ],
  },
  {
    id: "letter-t", order: 4, stage: 1,
    uppercase: "Т", lowercase: "т", speechText: "Тэ", pronunciationHe: "טֶה",
    exampleWord: "торт", exampleMeaningHe: "עוּגָה", emoji: "🎂",
    unlocked: true, isCompleted: false,
    syllables: [{ text: "ТА" }, { text: "ТО" }, { text: "ТУ" }],
    readingWords: [
      { word: "МАМА", meaningHe: "אִמָּא", emoji: "👩" },
      { word: "ТАМ",  meaningHe: "שָׁם",   emoji: "👉" },
      { word: "ТОМ",  meaningHe: "שֵׁם",   emoji: "📖" },
    ],
    examples: [
      { word: "торт",    meaningHe: "עוּגָה",        emoji: "🎂" },
      { word: "тигр",    meaningHe: "נָמֵר",         emoji: "🐯" },
      { word: "телефон", meaningHe: "טֶלֶפוֹן",      emoji: "📱" },
      { word: "туча",    meaningHe: "עָנָן גֶּשֶׁם", emoji: "🌧️" },
    ],
  },

  // ────────── Stage 2 ──────────
  {
    id: "letter-p", order: 5, stage: 2,
    uppercase: "П", lowercase: "п", speechText: "Пэ", pronunciationHe: "פֶּה",
    exampleWord: "папа", exampleMeaningHe: "אַבָּא", emoji: "👨",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "ПА" }, { text: "ПО" }, { text: "ПУ" }],
    readingWords: [
      { word: "МАМА", meaningHe: "אִמָּא", emoji: "👩" },
      { word: "ПАПА", meaningHe: "אַבָּא", emoji: "👨" },
      { word: "ТАМ",  meaningHe: "שָׁם",   emoji: "👉" },
    ],
    examples: [
      { word: "папа",    meaningHe: "אַבָּא",       emoji: "👨" },
      { word: "пчела",   meaningHe: "דְּבוֹרָה",    emoji: "🐝" },
      { word: "попугай", meaningHe: "תּוּכִי",       emoji: "🦜" },
      { word: "пирог",   meaningHe: "פַּשְׁטִידָה", emoji: "🥧" },
    ],
  },
  {
    id: "letter-k", order: 6, stage: 2,
    uppercase: "К", lowercase: "к", speechText: "Ка", pronunciationHe: "קָה",
    exampleWord: "кот", exampleMeaningHe: "חָתוּל", emoji: "🐱",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "КА" }, { text: "КО" }, { text: "КУ" }],
    readingWords: [
      { word: "КОТ",  meaningHe: "חָתוּל", emoji: "🐱" },
      { word: "КАК",  meaningHe: "אֵיךְ",  emoji: "🤔" },
      { word: "МАМА", meaningHe: "אִמָּא", emoji: "👩" },
      { word: "ПАПА", meaningHe: "אַבָּא", emoji: "👨" },
    ],
    examples: [
      { word: "кот",     meaningHe: "חָתוּל",      emoji: "🐱" },
      { word: "корова",  meaningHe: "פָּרָה",       emoji: "🐄" },
      { word: "кролик",  meaningHe: "אַרְנָב",      emoji: "🐇" },
      { word: "конфета", meaningHe: "סֻכָּרִיָּה", emoji: "🍬" },
    ],
  },
  {
    id: "letter-s", order: 7, stage: 2,
    uppercase: "С", lowercase: "с", speechText: "Эс", pronunciationHe: "אֶס",
    exampleWord: "сок", exampleMeaningHe: "מִיץ", emoji: "🧃",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "СА" }, { text: "СО" }, { text: "СУ" }],
    readingWords: [
      { word: "СОК",  meaningHe: "מִיץ",   emoji: "🧃" },
      { word: "КОТ",  meaningHe: "חָתוּל", emoji: "🐱" },
      { word: "САМ",  meaningHe: "לְבַד",  emoji: "💪" },
      { word: "МАМА", meaningHe: "אִמָּא", emoji: "👩" },
    ],
    examples: [
      { word: "сок",    meaningHe: "מִיץ",    emoji: "🧃" },
      { word: "собака", meaningHe: "כֶּלֶב",  emoji: "🐕" },
      { word: "слон",   meaningHe: "פִּיל",   emoji: "🐘" },
      { word: "сыр",    meaningHe: "גְּבִינָה", emoji: "🧀" },
    ],
  },

  // ────────── Stage 3 ──────────
  {
    id: "letter-n", order: 8, stage: 3,
    uppercase: "Н", lowercase: "н", speechText: "Эн", pronunciationHe: "אֶן",
    exampleWord: "нос", exampleMeaningHe: "אַף", emoji: "👃",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "НА" }, { text: "НО" }, { text: "НУ" }],
    readingWords: [
      { word: "НОС", meaningHe: "אַף",     emoji: "👃" },
      { word: "СОН", meaningHe: "חֲלוֹם", emoji: "😴" },
      { word: "НА",  meaningHe: "הֵא לְךָ", emoji: "🤲" },
      { word: "СОК", meaningHe: "מִיץ",   emoji: "🧃" },
    ],
    examples: [
      { word: "нос",   meaningHe: "אַף",     emoji: "👃" },
      { word: "нога",  meaningHe: "רֶגֶל",   emoji: "🦵" },
      { word: "ночь",  meaningHe: "לַיְלָה", emoji: "🌙" },
      { word: "нож",   meaningHe: "סַכִּין", emoji: "🔪" },
    ],
  },
  {
    id: "letter-l", order: 9, stage: 3,
    uppercase: "Л", lowercase: "л", speechText: "Эль", pronunciationHe: "אֶל",
    exampleWord: "лев", exampleMeaningHe: "אַרְיֵה", emoji: "🦁",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "ЛА" }, { text: "ЛО" }, { text: "ЛУ" }],
    readingWords: [
      { word: "ЛОМ", meaningHe: "מַנוֹף", emoji: "🔩" },
      { word: "НОС", meaningHe: "אַף",    emoji: "👃" },
      { word: "СОЛ", meaningHe: "מֶלַח",  emoji: "🧂" },
    ],
    examples: [
      { word: "лев",    meaningHe: "אַרְיֵה", emoji: "🦁" },
      { word: "лошадь", meaningHe: "סוּס",    emoji: "🐴" },
      { word: "лиса",   meaningHe: "שׁוּעָל",  emoji: "🦊" },
      { word: "луна",   meaningHe: "יָרֵחַ",  emoji: "🌙" },
    ],
  },
  {
    id: "letter-r", order: 10, stage: 3,
    uppercase: "Р", lowercase: "р", speechText: "Эр", pronunciationHe: "אֶר",
    exampleWord: "рыба", exampleMeaningHe: "דָּג", emoji: "🐟",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "РА" }, { text: "РО" }, { text: "РУ" }],
    readingWords: [
      { word: "РОТ", meaningHe: "פֶּה",   emoji: "👄" },
      { word: "НОС", meaningHe: "אַף",    emoji: "👃" },
      { word: "СОР", meaningHe: "זֶבֶל",  emoji: "🗑️" },
    ],
    examples: [
      { word: "рыба",   meaningHe: "דָּג",    emoji: "🐟" },
      { word: "роза",   meaningHe: "וֶרֶד",   emoji: "🌹" },
      { word: "ракета", meaningHe: "רָקֶטָה", emoji: "🚀" },
      { word: "радуга", meaningHe: "קֶשֶׁת",  emoji: "🌈" },
    ],
  },

  // ────────── Stage 4 ──────────
  {
    id: "letter-u", order: 11, stage: 4,
    uppercase: "У", lowercase: "у", speechText: "У", pronunciationHe: "אוּ",
    exampleWord: "утка", exampleMeaningHe: "בַּרְוָז", emoji: "🦆",
    unlocked: false, isCompleted: false,
    syllables: [],
    readingWords: [
      { word: "ТУТ", meaningHe: "כָּאן",  emoji: "📍" },
      { word: "СУП", meaningHe: "מָרָק",  emoji: "🍲" },
      { word: "КУС", meaningHe: "נְשִׁיכָה", emoji: "😬" },
    ],
    examples: [
      { word: "утка",   meaningHe: "בַּרְוָז",   emoji: "🦆" },
      { word: "улитка", meaningHe: "חִילָּזוֹן", emoji: "🐌" },
      { word: "ухо",    meaningHe: "אֹזֶן",       emoji: "👂" },
      { word: "уж",     meaningHe: "נָחָשׁ שָׂדֶה", emoji: "🐍" },
    ],
  },
  {
    id: "letter-i", order: 12, stage: 4,
    uppercase: "И", lowercase: "и", speechText: "И", pronunciationHe: "אִי",
    exampleWord: "игра", exampleMeaningHe: "מִשְׂחָק", emoji: "🎲",
    unlocked: false, isCompleted: false,
    syllables: [],
    readingWords: [
      { word: "МИР", meaningHe: "עוֹלָם / שָׁלוֹם", emoji: "🌍" },
      { word: "НИТ", meaningHe: "חוּט",             emoji: "🪡" },
    ],
    examples: [
      { word: "игра",   meaningHe: "מִשְׂחָק",            emoji: "🎲" },
      { word: "иголка", meaningHe: "מַחַט",              emoji: "🪡" },
      { word: "индюк",  meaningHe: "תַּרְנְגוֹל הוֹדוּ", emoji: "🦃" },
      { word: "ива",    meaningHe: "עַרְבָה",             emoji: "🌿" },
    ],
  },

  // ────────── Stage 5: rest of the Russian alphabet ──────────
  {
    id: "letter-d", order: 13, stage: 5,
    uppercase: "Д", lowercase: "д", speechText: "Дэ", pronunciationHe: "דֶּה",
    exampleWord: "дом", exampleMeaningHe: "בַּיִת", emoji: "🏠",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "ДА" }, { text: "ДО" }, { text: "ДУ" }],
    readingWords: [
      { word: "ДОМ", meaningHe: "בַּיִת", emoji: "🏠" },
    ],
    examples: [
      { word: "дом",     meaningHe: "בַּיִת",   emoji: "🏠" },
      { word: "дельфин", meaningHe: "דּוֹלְפִין", emoji: "🐬" },
      { word: "дерево",  meaningHe: "עֵץ",       emoji: "🌳" },
      { word: "дыня",    meaningHe: "מֵלוֹן",    emoji: "🍈" },
    ],
  },
  {
    id: "letter-b", order: 14, stage: 5,
    uppercase: "Б", lowercase: "б", speechText: "Бэ", pronunciationHe: "בֶּה",
    exampleWord: "банан", exampleMeaningHe: "בָּנָנָה", emoji: "🍌",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "БА" }, { text: "БО" }, { text: "БУ" }],
    readingWords: [
      { word: "БОБ", meaningHe: "שְׁעוּעִית", emoji: "🫘" },
    ],
    examples: [
      { word: "банан",   meaningHe: "בָּנָנָה",       emoji: "🍌" },
      { word: "бабочка", meaningHe: "פַּרְפַּר",      emoji: "🦋" },
      { word: "блин",    meaningHe: "בְּלִינְצ׳ָה",   emoji: "🥞" },
      { word: "берёза",  meaningHe: "לִיבְנָה",       emoji: "🌳" },
    ],
  },
  {
    id: "letter-v", order: 15, stage: 5,
    uppercase: "В", lowercase: "в", speechText: "Вэ", pronunciationHe: "וֶה",
    exampleWord: "волк", exampleMeaningHe: "זְאֵב", emoji: "🐺",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "ВА" }, { text: "ВО" }, { text: "ВУ" }],
    readingWords: [],
    examples: [
      { word: "волк",       meaningHe: "זְאֵב",       emoji: "🐺"  },
      { word: "ворона",     meaningHe: "עוֹרְבָנִית", emoji: "🐦‍⬛" },
      { word: "виноград",   meaningHe: "עֲנָבִים",    emoji: "🍇"  },
      { word: "велосипед",  meaningHe: "אוֹפַנַּיִם", emoji: "🚲"  },
    ],
  },
  {
    id: "letter-g", order: 16, stage: 5,
    uppercase: "Г", lowercase: "г", speechText: "Гэ", pronunciationHe: "גֶּה",
    exampleWord: "гриб", exampleMeaningHe: "פִּטְרִיָּה", emoji: "🍄",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "ГА" }, { text: "ГО" }, { text: "ГУ" }],
    readingWords: [],
    examples: [
      { word: "гриб",    meaningHe: "פִּטְרִיָּה", emoji: "🍄" },
      { word: "горилла", meaningHe: "גּוֹרִילָה",  emoji: "🦍" },
      { word: "голубь",  meaningHe: "יוֹנָה",      emoji: "🕊️" },
      { word: "груша",   meaningHe: "אַגָּס",       emoji: "🍐" },
    ],
  },
  {
    id: "letter-ye", order: 17, stage: 5,
    uppercase: "Е", lowercase: "е", speechText: "Е", pronunciationHe: "יֶה",
    exampleWord: "енот", exampleMeaningHe: "דְּבִיבוֹן", emoji: "🦝",
    unlocked: false, isCompleted: false,
    syllables: [],
    readingWords: [],
    examples: [
      { word: "енот",    meaningHe: "דְּבִיבוֹן",    emoji: "🦝" },
      { word: "ель",     meaningHe: "אֲשׁוּחַ",       emoji: "🌲" },
      { word: "ежевика", meaningHe: "פֶּטֶל שָׁחוֹר", emoji: "🫐" },
    ],
  },
  {
    id: "letter-yo", order: 18, stage: 5,
    uppercase: "Ё", lowercase: "ё", speechText: "Ё", pronunciationHe: "יוֹ",
    exampleWord: "ёж", exampleMeaningHe: "קִיפּוֹד", emoji: "🦔",
    unlocked: false, isCompleted: false,
    syllables: [],
    readingWords: [],
    examples: [
      { word: "ёж",   meaningHe: "קִיפּוֹד",  emoji: "🦔" },
      { word: "ёлка", meaningHe: "עֵץ חַג",   emoji: "🎄" },
      { word: "ёрш",  meaningHe: "אָשׁוּר (דָּג)", emoji: "🐟" },
    ],
  },
  {
    id: "letter-zh", order: 19, stage: 5,
    uppercase: "Ж", lowercase: "ж", speechText: "Жэ", pronunciationHe: "ז׳ֶה",
    exampleWord: "жук", exampleMeaningHe: "חִיפּוּשִׁית", emoji: "🪲",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "ЖА" }, { text: "ЖО" }, { text: "ЖУ" }],
    readingWords: [],
    examples: [
      { word: "жук",     meaningHe: "חִיפּוּשִׁית", emoji: "🪲" },
      { word: "жираф",   meaningHe: "גִ׳ירָפָה",    emoji: "🦒" },
      { word: "журавль", meaningHe: "עָגוּר",        emoji: "🦩" },
      { word: "желудь",  meaningHe: "בָּלוּט",       emoji: "🌰" },
    ],
  },
  {
    id: "letter-z", order: 20, stage: 5,
    uppercase: "З", lowercase: "з", speechText: "Зэ", pronunciationHe: "זֶה",
    exampleWord: "зебра", exampleMeaningHe: "זֶבְרָה", emoji: "🦓",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "ЗА" }, { text: "ЗО" }, { text: "ЗУ" }],
    readingWords: [],
    examples: [
      { word: "зебра", meaningHe: "זֶבְרָה",    emoji: "🦓" },
      { word: "змея",  meaningHe: "נָחָשׁ",     emoji: "🐍" },
      { word: "заяц",  meaningHe: "אַרְנָב",    emoji: "🐰" },
      { word: "зонт",  meaningHe: "מַטְרִיָּה", emoji: "☂️" },
    ],
  },
  {
    id: "letter-iy", order: 21, stage: 5,
    uppercase: "Й", lowercase: "й", speechText: "И краткое", pronunciationHe: "אִי קְצָרָה",
    exampleWord: "йогурт", exampleMeaningHe: "יוֹגוּרְט", emoji: "🥣",
    unlocked: false, isCompleted: false,
    syllables: [],
    readingWords: [],
    examples: [
      { word: "йогурт", meaningHe: "יוֹגוּרְט", emoji: "🥣" },
      { word: "йод",    meaningHe: "יוֹד",       emoji: "🩺" },
    ],
  },
  {
    id: "letter-f", order: 22, stage: 5,
    uppercase: "Ф", lowercase: "ф", speechText: "Эф", pronunciationHe: "אֶף",
    exampleWord: "флаг", exampleMeaningHe: "דֶּגֶל", emoji: "🚩",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "ФА" }, { text: "ФО" }, { text: "ФУ" }],
    readingWords: [],
    examples: [
      { word: "флаг",     meaningHe: "דֶּגֶל",       emoji: "🚩" },
      { word: "фламинго", meaningHe: "פְּלָמִינְגוֹ", emoji: "🦩" },
      { word: "фрукты",   meaningHe: "פֵּרוֹת",       emoji: "🍎" },
      { word: "фонарь",   meaningHe: "פָּנָס",        emoji: "🔦" },
    ],
  },
  {
    id: "letter-kh", order: 23, stage: 5,
    uppercase: "Х", lowercase: "х", speechText: "Ха", pronunciationHe: "חָה",
    exampleWord: "хлеб", exampleMeaningHe: "לֶחֶם", emoji: "🍞",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "ХА" }, { text: "ХО" }, { text: "ХУ" }],
    readingWords: [],
    examples: [
      { word: "хлеб",  meaningHe: "לֶחֶם",     emoji: "🍞" },
      { word: "хомяк", meaningHe: "אוֹגֵר",    emoji: "🐹" },
      { word: "хвост", meaningHe: "זָנָב",     emoji: "🐾" },
      { word: "хор",   meaningHe: "מַקְהֵלָה", emoji: "🎵" },
    ],
  },
  {
    id: "letter-ts", order: 24, stage: 5,
    uppercase: "Ц", lowercase: "ц", speechText: "Цэ", pronunciationHe: "צֶה",
    exampleWord: "цветок", exampleMeaningHe: "פֶּרַח", emoji: "🌸",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "ЦА" }, { text: "ЦО" }, { text: "ЦУ" }],
    readingWords: [],
    examples: [
      { word: "цветок",   meaningHe: "פֶּרַח",   emoji: "🌸" },
      { word: "цапля",    meaningHe: "אַנָּפָה",  emoji: "🦢" },
      { word: "цирк",     meaningHe: "קַרְקַס",  emoji: "🎪" },
      { word: "цыплёнок", meaningHe: "אֶפְרוֹחַ", emoji: "🐥" },
    ],
  },
  {
    id: "letter-ch", order: 25, stage: 5,
    uppercase: "Ч", lowercase: "ч", speechText: "Чэ", pronunciationHe: "צ׳ֶה",
    exampleWord: "чай", exampleMeaningHe: "תֵּה", emoji: "🍵",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "ЧА" }, { text: "ЧО" }, { text: "ЧУ" }],
    readingWords: [],
    examples: [
      { word: "чай",      meaningHe: "תֵּה",      emoji: "🍵" },
      { word: "черепаха", meaningHe: "צָב",        emoji: "🐢" },
      { word: "чашка",    meaningHe: "כּוֹס",      emoji: "☕" },
      { word: "чемодан",  meaningHe: "מִזְוָדָה", emoji: "🧳" },
    ],
  },
  {
    id: "letter-sh", order: 26, stage: 5,
    uppercase: "Ш", lowercase: "ш", speechText: "Ша", pronunciationHe: "שָׁה",
    exampleWord: "шар", exampleMeaningHe: "בָּלוֹן", emoji: "🎈",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "ША" }, { text: "ШО" }, { text: "ШУ" }],
    readingWords: [],
    examples: [
      { word: "шар",      meaningHe: "בָּלוֹן",    emoji: "🎈" },
      { word: "шапка",    meaningHe: "כּוֹבַע",    emoji: "🧢" },
      { word: "шоколад",  meaningHe: "שׁוֹקוֹלָד", emoji: "🍫" },
      { word: "шмель",    meaningHe: "דְּבַשׁוֹן", emoji: "🐝" },
    ],
  },
  {
    id: "letter-shch", order: 27, stage: 5,
    uppercase: "Щ", lowercase: "щ", speechText: "Ща", pronunciationHe: "שׁצ׳ָה",
    exampleWord: "щука", exampleMeaningHe: "פִּיק (דָּג)", emoji: "🐟",
    unlocked: false, isCompleted: false,
    syllables: [{ text: "ЩА" }, { text: "ЩО" }, { text: "ЩУ" }],
    readingWords: [],
    examples: [
      { word: "щука",   meaningHe: "פִּיק (דָּג)",      emoji: "🐟" },
      { word: "щенок",  meaningHe: "גּוּר כְּלָבִים", emoji: "🐶" },
      { word: "щётка",  meaningHe: "מִבְרֶשֶׁת",     emoji: "🪥" },
    ],
  },
  {
    id: "letter-hard", order: 28, stage: 5,
    uppercase: "Ъ", lowercase: "ъ", speechText: "Твёрдый знак", pronunciationHe: "סִימָן קָשֶׁה",
    exampleWord: "подъезд", exampleMeaningHe: "כְּנִיסָה לְבִנְיָן", emoji: "🏢",
    unlocked: false, isCompleted: false,
    syllables: [],
    readingWords: [],
    examples: [
      { word: "подъезд", meaningHe: "כְּנִיסָה לְבִנְיָן", emoji: "🏢" },
      { word: "объятие", meaningHe: "חִיבּוּק",          emoji: "🤗" },
    ],
  },
  {
    id: "letter-y", order: 29, stage: 5,
    uppercase: "Ы", lowercase: "ы", speechText: "Ы", pronunciationHe: "אִי עֲמוּקָה",
    exampleWord: "сыр", exampleMeaningHe: "גְּבִינָה", emoji: "🧀",
    unlocked: false, isCompleted: false,
    syllables: [],
    readingWords: [],
    examples: [
      { word: "сыр",  meaningHe: "גְּבִינָה", emoji: "🧀" },
      { word: "рыба", meaningHe: "דָּג",       emoji: "🐟" },
    ],
  },
  {
    id: "letter-soft", order: 30, stage: 5,
    uppercase: "Ь", lowercase: "ь", speechText: "Мягкий знак", pronunciationHe: "סִימָן רַךְ",
    exampleWord: "конь", exampleMeaningHe: "סוּס", emoji: "🐴",
    unlocked: false, isCompleted: false,
    syllables: [],
    readingWords: [],
    examples: [
      { word: "конь",    meaningHe: "סוּס",           emoji: "🐴" },
      { word: "медведь", meaningHe: "דּוֹב",          emoji: "🐻" },
      { word: "соль",    meaningHe: "מֶלַח",          emoji: "🧂" },
      { word: "метель",  meaningHe: "סוּפַת שֶׁלֶג", emoji: "❄️" },
    ],
  },
  {
    id: "letter-e", order: 31, stage: 5,
    uppercase: "Э", lowercase: "э", speechText: "Э", pronunciationHe: "אֶה",
    exampleWord: "эхо", exampleMeaningHe: "הֵד", emoji: "🔊",
    unlocked: false, isCompleted: false,
    syllables: [],
    readingWords: [],
    examples: [
      { word: "эхо",    meaningHe: "הֵד",    emoji: "🔊" },
      { word: "эскимо", meaningHe: "גְּלִידָה", emoji: "🍦" },
      { word: "этаж",   meaningHe: "קוֹמָה", emoji: "🏢" },
      { word: "экран",  meaningHe: "מָסָךְ", emoji: "📺" },
    ],
  },
  {
    id: "letter-yu", order: 32, stage: 5,
    uppercase: "Ю", lowercase: "ю", speechText: "Ю", pronunciationHe: "יוּ",
    exampleWord: "юла", exampleMeaningHe: "סְבִיבוֹן", emoji: "🌀",
    unlocked: false, isCompleted: false,
    syllables: [],
    readingWords: [],
    examples: [
      { word: "юла",   meaningHe: "סְבִיבוֹן", emoji: "🌀" },
      { word: "юбка",  meaningHe: "חֲצָאִית",  emoji: "👗" },
      { word: "юрта",  meaningHe: "יוּרְטָה",  emoji: "⛺" },
      { word: "юмор",  meaningHe: "הוּמוֹר",   emoji: "😄" },
    ],
  },
  {
    id: "letter-ya", order: 33, stage: 5,
    uppercase: "Я", lowercase: "я", speechText: "Я", pronunciationHe: "יָה",
    exampleWord: "яблоко", exampleMeaningHe: "תַּפּוּחַ", emoji: "🍎",
    unlocked: false, isCompleted: false,
    syllables: [],
    readingWords: [],
    examples: [
      { word: "яблоко", meaningHe: "תַּפּוּחַ",  emoji: "🍎" },
      { word: "яйцо",   meaningHe: "בֵּיצָה",    emoji: "🥚" },
      { word: "ягода",  meaningHe: "פְּרִי יַעַר", emoji: "🍓" },
      { word: "якорь",  meaningHe: "עוֹגֶן",      emoji: "⚓" },
    ],
  },
];
