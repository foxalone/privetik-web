"use client";

import { useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { LESSONS } from "@/lib/lessons";
import { useProgress } from "@/hooks/useProgress";
import AlphabetLesson, { type LessonResult } from "@/components/AlphabetLesson";
import Button from "@/components/Button";
import ProgressBar from "@/components/ProgressBar";
import QuestionCard from "@/components/QuestionCard";

/* ─────────────────────────────────────────
   Router — picks which lesson view to show
───────────────────────────────────────── */
export default function LessonPage() {
  const params = useParams();
  const lessonId = params.lessonId as string;

  if (lessonId.startsWith("letter-")) {
    return <AlphabetLessonRoute lessonId={lessonId} />;
  }
  return <GenericLessonRoute lessonId={lessonId} />;
}

/* ── Alphabet ── */
function AlphabetLessonRoute({ lessonId }: { lessonId: string }) {
  const router = useRouter();
  const { letters, markLetterComplete } = useProgress();
  const letter = letters.find((l) => l.id === lessonId);

  if (!letter) {
    return (
      <div className="min-h-screen bg-[#fffbf5] flex flex-col items-center justify-center gap-4 p-6">
        <div className="text-6xl">😕</div>
        <h1 className="text-2xl font-black text-gray-700">הָאוֹת לֹא נִמְצְאָה</h1>
        <Button onClick={() => router.push("/app")} variant="primary">
          חֲזָרָה לְדַשְׁבּוֹרְד
        </Button>
      </div>
    );
  }

  if (!letter.unlocked) {
    return (
      <div className="min-h-screen bg-[#fffbf5] flex flex-col items-center justify-center gap-4 p-6">
        <div className="text-6xl">🔒</div>
        <h1 className="text-2xl font-black text-gray-700">הַשִּׁיעוּר נָעוּל</h1>
        <p className="text-gray-500 text-center">
          לִמְדוּ אֶת הָאוֹתִיּוֹת הַקּוֹדְמוֹת כְּדֵי לִפְתּוֹחַ שִׁיעוּר זֶה
        </p>
        <Button onClick={() => router.push("/app")} variant="primary">
          חֲזָרָה לְדַשְׁבּוֹרְד
        </Button>
      </div>
    );
  }

  return (
    <AlphabetLesson
      letter={letter}
      onComplete={(result: LessonResult) => markLetterComplete(lessonId, result)}
    />
  );
}

/* ── Legacy generic lesson (Привет etc.) ── */
type LessonState = "question" | "correct" | "wrong" | "complete";

function GenericLessonRoute({ lessonId }: { lessonId: string }) {
  const router = useRouter();
  const lesson = LESSONS.find((l) => l.id === lessonId);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [state, setState] = useState<LessonState>("question");
  const [hearts, setHearts] = useState(3);
  const [xpEarned, setXpEarned] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState<string[]>([]);

  const handleCheck = useCallback(() => {
    if (!selectedAnswer || !lesson) return;
    const correct = lesson.questions[currentIndex].correct;
    if (selectedAnswer === correct) {
      setState("correct");
      setXpEarned((prev) => prev + 2);
    } else {
      setState("wrong");
      setHearts((prev) => prev - 1);
      setWrongAnswers((prev) => [...prev, lesson.questions[currentIndex].word.russian]);
    }
  }, [selectedAnswer, lesson, currentIndex]);

  const handleContinue = useCallback(() => {
    if (!lesson) return;
    if (currentIndex < lesson.questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setState("question");
    } else {
      setState("complete");
    }
  }, [currentIndex, lesson]);

  if (!lesson) {
    return (
      <div className="min-h-screen bg-[#fffbf5] flex flex-col items-center justify-center gap-4 p-6">
        <div className="text-6xl">😕</div>
        <h1 className="text-2xl font-black text-gray-700">הַשִּׁיעוּר לֹא נִמְצָא</h1>
        <Button onClick={() => router.push("/app")} variant="primary">
          חֲזָרָה לְדַשְׁבּוֹרְד
        </Button>
      </div>
    );
  }

  if (lesson.questions.length === 0) {
    return (
      <div className="min-h-screen bg-[#fffbf5] flex flex-col items-center justify-center gap-4 p-6">
        <div className="text-6xl">🚧</div>
        <h1 className="text-2xl font-black text-gray-700">הַשִּׁיעוּר בִּבְנִיָּה</h1>
        <p className="text-gray-500">הַשִּׁיעוּר הַזֶּה יִהְיֶה זָמִין בְּקָרוֹב!</p>
        <Button onClick={() => router.push("/app")} variant="primary">
          חֲזָרָה לְדַשְׁבּוֹרְד
        </Button>
      </div>
    );
  }

  if (state === "complete") {
    const perfect = wrongAnswers.length === 0;
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 to-blue-500 flex flex-col items-center justify-center p-6 text-white text-center">
        <div className="text-8xl sm:text-9xl mb-6 animate-bounce">{perfect ? "🏆" : "🎉"}</div>
        <h1 className="text-3xl sm:text-4xl font-black mb-2">כָּל הַכָּבוֹד!</h1>
        <p className="text-lg sm:text-xl text-white/90 mb-8">סִיַּמְתֶּם אֶת הַשִּׁיעוּר</p>
        <div className="bg-white/20 backdrop-blur rounded-3xl p-6 mb-8 w-full max-w-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-bold">XP שֶׁנִּצְבְּרוּ</span>
            <span className="font-black text-yellow-300">+{xpEarned} XP ⭐</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-bold">לְבָבוֹת שֶׁנּוֹתְרוּ</span>
            <span className="font-black text-red-300">
              {"❤️".repeat(hearts)}{"🖤".repeat(3 - hearts)}
            </span>
          </div>
          {perfect && (
            <div className="flex items-center justify-between">
              <span className="font-bold">בִּיצּוּעַ מֻשְׁלָם</span>
              <span className="font-black text-yellow-300">✨ מַדְהִים!</span>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-3 w-full max-w-xs">
          <Button onClick={() => router.push("/app")} variant="success" size="lg" fullWidth>
            🏠 חֲזָרָה לְדַשְׁבּוֹרְד
          </Button>
          <Button
            onClick={() => {
              setCurrentIndex(0);
              setSelectedAnswer(null);
              setState("question");
              setHearts(3);
              setXpEarned(0);
              setWrongAnswers([]);
            }}
            variant="outline"
            size="lg"
            fullWidth
          >
            🔄 לִשְׂחַק שׁוּב
          </Button>
        </div>
      </div>
    );
  }

  const currentQuestion = lesson.questions[currentIndex];
  const isCorrect = state === "correct";
  const isWrong = state === "wrong";
  const showResult = state !== "question";

  return (
    <div className="min-h-screen bg-[#fffbf5] flex flex-col">
      {/* Progress bar header */}
      <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3 header-safe">
        <button
          onClick={() => router.push("/app")}
          className="text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-xl hover:bg-gray-100 text-xl leading-none tap-target flex items-center justify-center"
          aria-label="חזרה"
        >
          ✕
        </button>
        <div className="flex-1">
          <ProgressBar
            current={currentIndex + (showResult ? 1 : 0)}
            total={lesson.questions.length}
            color="blue"
          />
        </div>
        <div className="flex gap-0.5 text-lg">
          {"❤️".repeat(hearts)}
          {"🖤".repeat(3 - hearts)}
        </div>
      </div>

      <div className="bg-white border-b border-gray-50 px-4 py-2 text-center">
        <span className="text-sm font-bold text-gray-400">
          {lesson.emoji} {lesson.title} · שאלה {currentIndex + 1} מתוך {lesson.questions.length}
        </span>
      </div>

      <div className="flex-1 px-4 py-6 sm:py-8 max-w-lg mx-auto w-full">
        <QuestionCard
          question={currentQuestion}
          selectedAnswer={selectedAnswer}
          onSelect={setSelectedAnswer}
          showResult={showResult}
        />
      </div>

      {/* Sticky bottom action bar */}
      <div
        className={[
          "px-4 pt-5 transition-colors duration-300 pb-safe",
          isCorrect ? "bg-green-50 border-t-2 border-green-200" : "",
          isWrong ? "bg-red-50 border-t-2 border-red-200" : "border-t border-gray-100 bg-white",
        ].join(" ")}
      >
        <div className="max-w-lg mx-auto space-y-4">
          {isCorrect && (
            <div className="flex items-start gap-3">
              <span className="text-2xl">✅</span>
              <div>
                <p className="font-black text-green-700 text-lg">נָכוֹן!</p>
                <p className="text-green-600 text-sm">
                  {currentQuestion.word.russian} = {currentQuestion.word.hebrew}
                </p>
              </div>
            </div>
          )}
          {isWrong && (
            <div className="flex items-start gap-3">
              <span className="text-2xl">❌</span>
              <div>
                <p className="font-black text-red-600 text-lg">כִּמְעַט, נַסּוּ שׁוּב</p>
                <p className="text-red-500 text-sm">
                  הַתְּשׁוּבָה הַנְּכוֹנָה:{" "}
                  <span className="font-bold">{currentQuestion.correct}</span>
                </p>
              </div>
            </div>
          )}
          {!showResult ? (
            <Button onClick={handleCheck} disabled={!selectedAnswer} variant="primary" size="lg" fullWidth>
              בְּדִיקָה
            </Button>
          ) : (
            <Button onClick={handleContinue} variant={isCorrect ? "success" : "danger"} size="lg" fullWidth>
              הֶמְשֵׁךְ
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
