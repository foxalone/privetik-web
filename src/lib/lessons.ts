export type QuestionType = "choose_translation" | "match_emoji" | "listen";

export interface Word {
  russian: string;
  hebrew: string;
  emoji?: string;
  transliteration?: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  word: Word;
  prompt: string;
  options: string[];
  correct: string;
}

export interface Lesson {
  id: string;
  title: string;
  russianTitle: string;
  emoji: string;
  description: string;
  isUnlocked: boolean;
  isCompleted: boolean;
  xp: number;
  questions: Question[];
}

export const LESSONS: Lesson[] = [
  {
    id: "privet",
    title: "בְּרָכוֹת",
    russianTitle: "Привет",
    emoji: "👋",
    description: "מִילּוֹת בְּרָכָה רִאשׁוֹנוֹת בְּרוּסִית",
    isUnlocked: true,
    isCompleted: false,
    xp: 10,
    questions: [
      {
        id: "q1",
        type: "choose_translation",
        word: { russian: "Привет", hebrew: "שָׁלוֹם", emoji: "👋", transliteration: "Privet" },
        prompt: "מָה פֵּירוּשׁ הַמִּילָּה?",
        options: ["שָׁלוֹם", "לְהִתְרָאוֹת", "תּוֹדָה", "כֵּן"],
        correct: "שָׁלוֹם",
      },
      {
        id: "q2",
        type: "choose_translation",
        word: { russian: "Пока", hebrew: "לְהִתְרָאוֹת", emoji: "🙋", transliteration: "Poka" },
        prompt: "מָה פֵּירוּשׁ הַמִּילָּה?",
        options: ["לְהִתְרָאוֹת", "שָׁלוֹם", "לֹא", "תּוֹדָה"],
        correct: "לְהִתְרָאוֹת",
      },
      {
        id: "q3",
        type: "match_emoji",
        word: { russian: "Спасибо", hebrew: "תּוֹדָה", emoji: "🙏", transliteration: "Spasibo" },
        prompt: "לְאֵיזוֹ מִילָּה שַׁיָּךְ הָאֱמוֹג׳י?",
        options: ["Привет", "Пока", "Спасибо", "Да"],
        correct: "Спасибо",
      },
      {
        id: "q4",
        type: "choose_translation",
        word: { russian: "Да", hebrew: "כֵּן", emoji: "✅", transliteration: "Da" },
        prompt: "מָה פֵּירוּשׁ הַמִּילָּה?",
        options: ["כֵּן", "לֹא", "שָׁלוֹם", "תּוֹדָה"],
        correct: "כֵּן",
      },
      {
        id: "q5",
        type: "choose_translation",
        word: { russian: "Нет", hebrew: "לֹא", emoji: "❌", transliteration: "Net" },
        prompt: "מָה פֵּירוּשׁ הַמִּילָּה?",
        options: ["לֹא", "כֵּן", "לְהִתְרָאוֹת", "שָׁלוֹם"],
        correct: "לֹא",
      },
    ],
  },
  {
    id: "semya",
    title: "מִשְׁפָּחָה",
    russianTitle: "Семья",
    emoji: "👨‍👩‍👧",
    description: "מִילּוֹת מִשְׁפָּחָה בְּרוּסִית",
    isUnlocked: false,
    isCompleted: false,
    xp: 10,
    questions: [],
  },
  {
    id: "cveta",
    title: "צְבָעִים",
    russianTitle: "Цвета",
    emoji: "🎨",
    description: "צְבָעִים בְּרוּסִית",
    isUnlocked: false,
    isCompleted: false,
    xp: 10,
    questions: [],
  },
  {
    id: "chisla",
    title: "מִסְפָּרִים",
    russianTitle: "Числа",
    emoji: "🔢",
    description: "מִסְפָּרִים בְּרוּסִית",
    isUnlocked: false,
    isCompleted: false,
    xp: 10,
    questions: [],
  },
  {
    id: "eda",
    title: "אֹכֶל",
    russianTitle: "Еда",
    emoji: "🍎",
    description: "מִילּוֹת אֹכֶל בְּרוּסִית",
    isUnlocked: false,
    isCompleted: false,
    xp: 10,
    questions: [],
  },
];
