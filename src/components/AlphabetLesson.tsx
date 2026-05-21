"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import type { AlphabetLetter } from "@/lib/alphabet";
import { ALPHABET } from "@/lib/alphabet";
import { speakRussian } from "@/lib/speech";
import { playSuccessSound, playErrorSound } from "@/lib/sounds";
import Button from "@/components/Button";
import ProgressBar from "@/components/ProgressBar";

// Steps: 0=intro  [1=q-syllable if letter has syllables]  q-identify-letter  q-find-word  q-match-emoji
// Actual step numbers are computed inside the component (depend on hasSyllables).

const SYLLABLE_COLORS = [
  "bg-pink-50   border-pink-300   text-pink-700   hover:bg-pink-100",
  "bg-blue-50   border-blue-300   text-blue-700   hover:bg-blue-100",
  "bg-yellow-50 border-yellow-300 text-yellow-700 hover:bg-yellow-100",
  "bg-purple-50 border-purple-300 text-purple-700 hover:bg-purple-100",
];

type AnswerState = "idle" | "correct" | "wrong";

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function getDistractors(letter: AlphabetLetter, count: number): AlphabetLetter[] {
  return shuffle(ALPHABET.filter((l) => l.id !== letter.id)).slice(0, count);
}

function optionClass(
  option: string,
  correct: string,
  selected: string | null,
  showResult: boolean
): string {
  if (!showResult) {
    return selected === option
      ? "bg-blue-50 border-2 border-blue-500 text-blue-700"
      : "bg-white border-2 border-gray-200 text-gray-700 hover:border-blue-400 hover:bg-blue-50";
  }
  if (option === correct) return "bg-green-50 border-2 border-green-400 text-green-700";
  if (option === selected) return "bg-red-50 border-2 border-red-400 text-red-700";
  return "bg-white border-2 border-gray-100 text-gray-300";
}

export interface LessonResult {
  xp: number;
  stars: number;
  score: number;
}

interface Props {
  letter: AlphabetLetter;
  onComplete?: (result: LessonResult) => void;
}

export default function AlphabetLesson({ letter, onComplete }: Props) {
  const router = useRouter();

  // Dynamic step layout — consonants get an extra syllable-quiz step
  const hasSyllables  = letter.syllables.length > 0;
  const TOTAL_STEPS   = hasSyllables ? 5 : 4;
  const SYLLABLE_STEP = hasSyllables ? 1 : -1;  // -1 = never matches
  const IDENTIFY_STEP = hasSyllables ? 2 : 1;
  const FIND_STEP     = hasSyllables ? 3 : 2;
  const EMOJI_STEP    = hasSyllables ? 4 : 3;

  const distractors = useMemo(() => getDistractors(letter, 3), [letter]);

  // Syllable quiz options: first syllable of this letter + 3 syllable distractors
  const syllableDistractors = useMemo(
    () =>
      shuffle(ALPHABET.filter((l) => l.id !== letter.id && l.syllables.length > 0))
        .slice(0, 3)
        .map((l) => l.syllables[0].text),
    [letter]
  );
  const syllableOptions = useMemo(
    () =>
      letter.syllables.length > 0
        ? shuffle([letter.syllables[0].text, ...syllableDistractors])
        : [],
    [letter, syllableDistractors]
  );

  // Q1: given Hebrew pronunciation → pick the correct uppercase letter
  const q1Options = useMemo(
    () => shuffle([letter.uppercase, ...distractors.map((d) => d.uppercase)]),
    [letter, distractors]
  );

  // Q2: given the letter → pick the correct example word
  const q2Options = useMemo(
    () => shuffle([letter.exampleWord, ...distractors.map((d) => d.exampleWord)]),
    [letter, distractors]
  );

  // Q3: given the emoji → pick the correct example word
  const q3Options = useMemo(
    () => shuffle([letter.exampleWord, ...distractors.map((d) => d.exampleWord)]),
    [letter, distractors]
  );

  const [stepIndex, setStepIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>("idle");
  const [hearts, setHearts] = useState(3);
  const [xp, setXp] = useState(0);

  const showResult = answerState !== "idle";
  const correctAnswer =
    stepIndex === IDENTIFY_STEP ? letter.uppercase :
    stepIndex === SYLLABLE_STEP ? (letter.syllables[0]?.text ?? "") :
    letter.exampleWord;

  function handleCheck() {
    if (!selected) return;
    if (selected === correctAnswer) {
      playSuccessSound();
      setAnswerState("correct");
      setXp((p) => p + 2);
    } else {
      playErrorSound();
      setAnswerState("wrong");
      setHearts((p) => Math.max(0, p - 1));
    }
  }

  function handleContinue() {
    setSelected(null);
    setAnswerState("idle");
    const nextStep = stepIndex + 1;
    setStepIndex(nextStep);
    if (nextStep >= TOTAL_STEPS) {
      const stars = Math.max(1, hearts) as 1 | 2 | 3;
      const score = Math.round((hearts / 3) * 100);
      onComplete?.({ xp, stars, score });
    }
  }

  /* ── Complete ── */
  if (stepIndex >= TOTAL_STEPS) {
    const perfect = hearts === 3;
    const nextLetter = ALPHABET.find((l) => l.order === letter.order + 1) ?? null;
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-400 flex flex-col items-center justify-center p-6 pb-safe text-white text-center">
        <div className="text-7xl sm:text-8xl mb-4 animate-bounce">{perfect ? "🏆" : "🎉"}</div>
        <h1 className="text-3xl sm:text-4xl font-black mb-2">כָּל הַכָּבוֹד!</h1>
        <p className="text-lg sm:text-xl text-white/90 mb-3">לְמַדְתֶּם אֶת הָאוֹת</p>
        <div className="flex items-end justify-center gap-3 mb-8">
          <span className="text-7xl font-black leading-none" dir="ltr">
            {letter.uppercase}
          </span>
          <span className="text-4xl font-black opacity-70 leading-none" dir="ltr">
            {letter.lowercase}
          </span>
          <span className="text-4xl">{letter.emoji}</span>
        </div>

        <div className="bg-white/25 backdrop-blur rounded-3xl p-6 mb-8 w-full max-w-xs space-y-3">
          <div className="flex justify-between items-center">
            <span className="font-bold">XP שֶׁנִּצְבְּרוּ</span>
            <span className="font-black text-yellow-200">+{xp} XP ⭐</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-bold">לְבָבוֹת שֶׁנּוֹתְרוּ</span>
            <span>
              {"❤️".repeat(hearts)}
              {"🖤".repeat(3 - hearts)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-bold">מִילָּה שֶׁלְּמַדְתֶּם</span>
            <span className="font-black" dir="ltr">
              {letter.exampleWord} = {letter.exampleMeaningHe}
            </span>
          </div>
          {perfect && (
            <div className="flex justify-between items-center">
              <span className="font-bold">בִּיצּוּעַ מֻשְׁלָם</span>
              <span className="font-black text-yellow-200">✨ מַדְהִים!</span>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3 w-full max-w-xs">
          {nextLetter && (
            <Button
              onClick={() => router.push(`/app/lesson/${nextLetter.id}`)}
              variant="primary"
              size="lg"
              fullWidth
            >
              ✨ לְאוֹת הַבָּאָה:{" "}
              <span dir="ltr" className="font-black">
                {nextLetter.uppercase}
              </span>
            </Button>
          )}
          <Button onClick={() => router.push("/app")} variant="success" size="lg" fullWidth>
            🏠 חֲזָרָה לְדַשְׁבּוֹרְד
          </Button>
          <Button
            onClick={() => {
              setStepIndex(0);
              setSelected(null);
              setAnswerState("idle");
              setHearts(3);
              setXp(0);
            }}
            variant="outline"
            size="lg"
            fullWidth
          >
            🔄 שַׂחֲקוּ שׁוּב
          </Button>
        </div>
      </div>
    );
  }

  /* ── Main layout ── */
  return (
    <div className="min-h-screen bg-[#fffbf5] flex flex-col">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3 header-safe">
        <button
          onClick={() => router.push("/app")}
          className="text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-xl hover:bg-gray-100 text-xl leading-none tap-target flex items-center justify-center"
          aria-label="חזרה לדף הראשי"
        >
          🏠
        </button>
        <div className="flex-1">
          <ProgressBar current={stepIndex} total={TOTAL_STEPS} color="blue" />
        </div>
        <div className="text-base leading-none flex gap-0.5">
          {"❤️".repeat(hearts)}
          {"🖤".repeat(3 - hearts)}
        </div>
      </div>

      {/* Subtitle */}
      <div className="bg-white border-b border-gray-50 px-4 py-2 text-center">
        <span className="text-sm font-bold text-gray-400">
          הָאוֹת{" "}
          <span dir="ltr">
            {letter.uppercase} {letter.lowercase}
          </span>
          {stepIndex > 0 && ` · שְׁאֵלָה ${stepIndex} מִתּוֹךְ ${TOTAL_STEPS - 1}`}
        </span>
      </div>

      {/* Content */}
      <div className={`flex-1 px-4 max-w-lg mx-auto w-full overflow-y-auto ${stepIndex === 0 ? "py-3" : "py-6 sm:py-8"}`}>
        {/* ── Step 0: Intro ── */}
        {stepIndex === 0 && (
          <div className="space-y-3">
            <h2 className="text-base font-black text-gray-700 text-center">
              הַכִּירוּ אֶת הָאוֹת הַחֲדָשָׁה!
            </h2>

            {/* Compact letter card — centered */}
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl px-5 py-4 text-white shadow-lg text-center">
              <div className="flex items-end justify-center gap-3 mb-2">
                <span className="text-6xl font-black leading-none" dir="ltr">
                  {letter.uppercase}
                </span>
                <span className="text-3xl font-black opacity-70 leading-none pb-1" dir="ltr">
                  {letter.lowercase}
                </span>
              </div>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                <span className="text-lg font-bold">{letter.pronunciationHe}</span>
                <button
                  onClick={() => speakRussian(letter.speechText)}
                  className="bg-white/20 hover:bg-white/35 active:scale-95 rounded-xl px-3 py-1.5 text-sm font-bold transition-all flex items-center gap-1.5"
                >
                  🔊 שְׁמַע
                </button>
              </div>
            </div>

            {/* Example words grid — compact horizontal rows */}
            <div>
              <p className="text-[10px] font-black text-gray-400 mb-2 text-center tracking-widest uppercase">
                מִילִּים לְדֻגְמָה
              </p>
              <div className="grid grid-cols-2 gap-2">
                {letter.examples.map((ex) => (
                  <div
                    key={ex.word}
                    className="bg-white rounded-xl p-3 border-2 border-yellow-200 shadow-sm flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl leading-none">{ex.emoji}</span>
                      <button
                        onClick={() => speakRussian(ex.word)}
                        className="bg-yellow-100 hover:bg-yellow-200 active:scale-95 text-yellow-700 rounded-lg px-2 py-1 text-xs font-bold transition-all"
                      >
                        🔊
                      </button>
                    </div>
                    <div className="text-base font-black text-gray-800 leading-tight" dir="ltr">
                      {ex.word}
                    </div>
                    <div className="text-gray-500 text-xs leading-tight">{ex.meaningHe}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Syllable blocks */}
            {letter.syllables.length > 0 && (
              <div>
                <p className="text-[10px] font-black text-gray-400 mb-2 text-center tracking-widest uppercase">
                  הַהֲבָרוֹת שֶׁלִּי
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {letter.syllables.map((syl, i) => (
                    <button
                      key={syl.text}
                      onClick={() => speakRussian(syl.text)}
                      dir="ltr"
                      className={[
                        "text-xl font-black px-5 py-2 rounded-xl border-2 active:scale-95 transition-all",
                        SYLLABLE_COLORS[i % SYLLABLE_COLORS.length],
                      ].join(" ")}
                    >
                      {syl.text}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Reading words */}
            {letter.readingWords.length > 0 && (
              <div>
                <p className="text-[10px] font-black text-green-500 mb-2 text-center tracking-widest uppercase">
                  ✨ כְּבָר יְכוֹלִים לִקְרֹא!
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {letter.readingWords.map((w) => (
                    <button
                      key={w.word}
                      onClick={() => speakRussian(w.word)}
                      className="bg-green-50 border-2 border-green-300 rounded-xl px-3 py-2 flex items-center gap-2 active:scale-95 transition-all"
                    >
                      <span className="text-xl">{w.emoji}</span>
                      <div className="text-right">
                        <div className="font-black text-green-700 text-base leading-tight" dir="ltr">
                          {w.word}
                        </div>
                        <div className="text-xs text-gray-500 leading-tight">{w.meaningHe}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Syllable quiz (consonants only) ── */}
        {stepIndex === SYLLABLE_STEP && (
          <div className="space-y-6">
            <h2 className="text-xl font-black text-gray-700 text-center">
              בְּחַר אֶת הַהֲבָרָה הַנְּכוֹנָה!
            </h2>

            <div className="flex justify-center">
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 border-2 border-pink-200 rounded-3xl px-12 py-8 text-center shadow-sm">
                <div className="text-7xl font-black text-purple-700 leading-none" dir="ltr">
                  {letter.uppercase}
                </div>
                <div className="text-base text-gray-500 mt-3 font-bold">
                  {letter.pronunciationHe}
                </div>
                <button
                  onClick={() => speakRussian(letter.syllables[0]?.text ?? letter.speechText)}
                  className="mt-3 bg-pink-100 hover:bg-pink-200 active:scale-95 text-pink-700 rounded-2xl px-4 py-2 text-sm font-bold transition-all"
                >
                  🔊 שְׁמַע הֲבָרָה
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {syllableOptions.map((syl) => (
                <button
                  key={syl}
                  onClick={() => !showResult && setSelected(syl)}
                  disabled={showResult}
                  dir="ltr"
                  className={[
                    "p-4 sm:p-5 min-h-[64px] rounded-2xl font-black text-3xl transition-all duration-150 active:scale-95 focus:outline-none",
                    optionClass(syl, correctAnswer, selected, showResult),
                    showResult ? "cursor-default" : "cursor-pointer",
                  ].join(" ")}
                >
                  {syl}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Step: Identify the letter ── */}
        {stepIndex === IDENTIFY_STEP && (
          <div className="space-y-6">
            <h2 className="text-xl font-black text-gray-700 text-center">אֵיזוֹ אוֹת זוֹ?</h2>

            <div className="flex justify-center">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 rounded-3xl px-10 py-8 text-center shadow-sm">
                <div className="text-4xl font-black text-blue-700 mb-4">
                  {letter.pronunciationHe}
                </div>
                <button
                  onClick={() => speakRussian(letter.speechText)}
                  className="bg-blue-100 hover:bg-blue-200 active:scale-95 text-blue-700 rounded-2xl px-4 py-2 text-sm font-bold transition-all"
                >
                  🔊 שְׁמַע שׁוּב
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {q1Options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => !showResult && setSelected(opt)}
                  disabled={showResult}
                  dir="ltr"
                  className={[
                    "p-4 sm:p-5 min-h-[72px] rounded-2xl font-black text-5xl transition-all duration-150 active:scale-95 focus:outline-none",
                    optionClass(opt, correctAnswer, selected, showResult),
                    showResult ? "cursor-default" : "cursor-pointer",
                  ].join(" ")}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Step: Find the example word ── */}
        {stepIndex === FIND_STEP && (
          <div className="space-y-6">
            <h2 className="text-xl font-black text-gray-700 text-center">
              אֵיזוֹ מִילָּה מַתְחִילָה בְּאוֹת{" "}
              <span dir="ltr" className="text-blue-600">
                {letter.uppercase}
              </span>
              ?
            </h2>

            <div className="flex justify-center">
              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-3xl px-12 py-8 text-center shadow-sm">
                <div
                  className="text-7xl font-black text-yellow-600 leading-none"
                  dir="ltr"
                >
                  {letter.uppercase}
                </div>
                <div className="text-base text-gray-500 mt-3 font-bold">
                  {letter.pronunciationHe}
                </div>
                <button
                  onClick={() => speakRussian(letter.speechText)}
                  className="mt-3 bg-yellow-100 hover:bg-yellow-200 active:scale-95 text-yellow-700 rounded-2xl px-4 py-2 text-sm font-bold transition-all"
                >
                  🔊 שְׁמַע
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {q2Options.map((word) => (
                <button
                  key={word}
                  onClick={() => !showResult && setSelected(word)}
                  disabled={showResult}
                  dir="ltr"
                  className={[
                    "p-4 min-h-[64px] rounded-2xl font-bold text-lg transition-all duration-150 active:scale-95 focus:outline-none",
                    optionClass(word, correctAnswer, selected, showResult),
                    showResult ? "cursor-default" : "cursor-pointer",
                  ].join(" ")}
                >
                  {word}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Step: Emoji match ── */}
        {stepIndex === EMOJI_STEP && (
          <div className="space-y-6">
            <h2 className="text-xl font-black text-gray-700 text-center">
              לְאֵיזוֹ מִילָּה שַׁיָּךְ הָאֱמוֹג׳י?
            </h2>

            <div className="flex justify-center">
              <div className="bg-gradient-to-br from-green-50 to-teal-50 border-2 border-green-200 rounded-3xl px-10 py-8 text-center shadow-sm">
                <div className="text-7xl leading-none">{letter.emoji}</div>
                <div className="text-base text-gray-500 mt-3 font-bold">
                  {letter.exampleMeaningHe}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {q3Options.map((word) => (
                <button
                  key={word}
                  onClick={() => !showResult && setSelected(word)}
                  disabled={showResult}
                  dir="ltr"
                  className={[
                    "p-4 min-h-[64px] rounded-2xl font-bold text-lg transition-all duration-150 active:scale-95 focus:outline-none",
                    optionClass(word, correctAnswer, selected, showResult),
                    showResult ? "cursor-default" : "cursor-pointer",
                  ].join(" ")}
                >
                  {word}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom action bar */}
      <div
        className={[
          "px-4 pt-5 pb-safe transition-colors duration-300",
          answerState === "correct"
            ? "bg-green-50 border-t-2 border-green-200"
            : answerState === "wrong"
            ? "bg-red-50 border-t-2 border-red-200"
            : "bg-white border-t border-gray-100",
        ].join(" ")}
      >
        <div className="max-w-lg mx-auto space-y-4">
          {/* Feedback */}
          {answerState === "correct" && (
            <div className="flex items-start gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <p className="font-black text-green-700 text-lg">נָכוֹן!</p>
                <p className="text-green-600 text-sm">
                  {stepIndex === SYLLABLE_STEP ? (
                    <>
                      <span dir="ltr">{correctAnswer}</span>
                      {" — "}{letter.pronunciationHe}
                    </>
                  ) : stepIndex === IDENTIFY_STEP ? (
                    <>
                      <span dir="ltr">{letter.uppercase} {letter.lowercase}</span>
                      {" — "}{letter.pronunciationHe}
                    </>
                  ) : (
                    <>
                      <span dir="ltr">{letter.exampleWord}</span>
                      {" = "}{letter.exampleMeaningHe}
                    </>
                  )}
                </p>
              </div>
            </div>
          )}
          {answerState === "wrong" && (
            <div className="flex items-start gap-3">
              <span className="text-2xl">❌</span>
              <div>
                <p className="font-black text-red-600 text-lg">כִּמְעַט, נַסּוּ שׁוּב</p>
                <p className="text-red-500 text-sm">
                  הַתְּשׁוּבָה הַנְּכוֹנָה:{" "}
                  <span className="font-bold" dir="ltr">
                    {correctAnswer}
                  </span>
                </p>
              </div>
            </div>
          )}

          {/* Action button */}
          {stepIndex === 0 ? (
            <Button onClick={handleContinue} variant="primary" size="lg" fullWidth>
              בּוֹאוּ נַתְחִיל לְתַרְגֵּל! →
            </Button>
          ) : !showResult ? (
            <Button
              onClick={handleCheck}
              disabled={!selected}
              variant="primary"
              size="lg"
              fullWidth
            >
              בְּדִיקָה
            </Button>
          ) : (
            <Button
              onClick={handleContinue}
              variant={answerState === "correct" ? "success" : "danger"}
              size="lg"
              fullWidth
            >
              הֶמְשֵׁךְ
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
