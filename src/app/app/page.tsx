"use client";

import { useMemo } from "react";
import Link from "next/link";
import Card from "@/components/Card";
import ProgressBar from "@/components/ProgressBar";
import AlphabetCard from "@/components/AlphabetCard";
import AuthButton from "@/components/AuthButton";
import InstallPrompt from "@/components/InstallPrompt";
import { useProgress } from "@/hooks/useProgress";
import { useAuth } from "@/contexts/AuthContext";
import { ALPHABET } from "@/lib/alphabet";

const STAGES = [
  { id: 1, label: "אוֹתִיּוֹת רִאשׁוֹנוֹת", emoji: "🌱" },
  { id: 2, label: "הַבָּרוֹת רִאשׁוֹנוֹת",  emoji: "🔤" },
  { id: 3, label: "מִלִּים רִאשׁוֹנוֹת",    emoji: "📖" },
  { id: 4, label: "קוֹרְאִים לְבַד",        emoji: "⭐" },
  { id: 5, label: "הֶמְשֵׁךְ לִימּוּד",     emoji: "🚀" },
];

const MOCK_STREAK = 3;
const MOCK_XP = 45;

export default function Dashboard() {
  const { letters, completedCount, resetProgress } = useProgress();
  const { user, loading: authLoading, signInWithGoogle } = useAuth();
  const total = ALPHABET.length;
  const nextLetter = letters.find((l) => l.unlocked && !l.isCompleted);

  const stageGroups = useMemo(
    () => STAGES.map((s) => ({ ...s, letters: letters.filter((l) => l.stage === s.id) })),
    [letters]
  );

  return (
    <div className="min-h-screen bg-[#fffbf5]">
      {/* ── Header ── */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40 header-safe">
        <div className="max-w-2xl mx-auto px-3 sm:px-4 h-14 sm:h-16 flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            <span className="text-xl sm:text-2xl">🐻</span>
            <span className="font-black text-lg sm:text-xl text-blue-600">פריבטיק</span>
          </Link>
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
            <span className="flex items-center gap-1 bg-orange-50 text-orange-500 font-bold text-xs sm:text-sm px-2 sm:px-3 py-1.5 rounded-xl border border-orange-100 flex-shrink-0">
              🔥 {MOCK_STREAK}
            </span>
            <span className="flex items-center gap-1 bg-yellow-50 text-yellow-600 font-bold text-xs sm:text-sm px-2 sm:px-3 py-1.5 rounded-xl border border-yellow-100 flex-shrink-0">
              ⭐ {MOCK_XP}
            </span>
            <AuthButton />
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-3 sm:px-4 py-5 sm:py-6 space-y-5 sm:space-y-6 pb-24">
        {/* ── Greeting ── */}
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-800">
            {user ? `שָׁלוֹם, ${user.displayName?.split(" ")[0]}! 👋` : "שָׁלוֹם! 👋"}
          </h1>
          <p className="text-gray-500 text-sm mt-1">לוֹמְדִים לִקְרֹא רוּסִית — צַעַד אַחַר צַעַד</p>
        </div>

        {/* ── Save-progress nudge (anonymous users only) ── */}
        {!authLoading && !user && (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3 flex items-center gap-3">
            <span className="text-xl flex-shrink-0">💾</span>
            <p className="text-blue-700 text-sm font-medium flex-1 min-w-0">
              כְּדֵי לִשְׁמֹר הִתְקַדְּמוּת, הִתְחַבְּרוּ עִם Google
            </p>
            <button
              onClick={signInWithGoogle}
              className="text-blue-600 hover:text-blue-800 font-bold text-sm whitespace-nowrap transition-colors flex-shrink-0 tap-target flex items-center"
            >
              הִתְחַבְּרוּת
            </button>
          </div>
        )}

        {/* ── Stats ── */}
        <div className="grid grid-cols-2 gap-3">
          <Card color="yellow" className="text-center">
            <div className="text-3xl mb-1">🔥</div>
            <div className="font-black text-2xl text-orange-500">{MOCK_STREAK}</div>
            <div className="text-sm text-gray-500 font-medium">יָמִים בְּרֶצֶף</div>
          </Card>
          <Card color="purple" className="text-center">
            <div className="text-3xl mb-1">⭐</div>
            <div className="font-black text-2xl text-purple-500">{MOCK_XP}</div>
            <div className="text-sm text-gray-500 font-medium">נְקֻדּוֹת XP</div>
          </Card>
        </div>

        {/* ── Reading progress ── */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <span className="font-bold text-gray-700 text-sm sm:text-base flex items-center gap-2">
              📖 לוֹמְדִים לִקְרֹא רוּסִית
            </span>
            <span className="text-sm text-blue-500 font-bold flex-shrink-0">
              {completedCount} / {total}
            </span>
          </div>
          <ProgressBar current={completedCount} total={total} color="blue" />
          <p className="text-xs text-gray-400 mt-2">
            {total - completedCount} אוֹתִיּוֹת נוֹתְרוּ לִלְמֹד
          </p>
        </Card>

        {/* ── "Continue" shortcut ── */}
        {nextLetter && (
          <Link href={`/app/lesson/${nextLetter.id}`} className="block">
            <div className="bg-gradient-to-l from-blue-500 to-purple-600 rounded-3xl p-4 sm:p-5 text-white flex items-center justify-between shadow-md active:shadow-sm transition-shadow">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-white/80 mb-1">מַמְשִׁיכִים מֵאֵיפֹה שֶׁעָצַרְתֶּם</p>
                <p className="text-lg sm:text-xl font-black leading-tight">
                  הָאוֹת{" "}
                  <span dir="ltr">
                    {nextLetter.uppercase} {nextLetter.lowercase}
                  </span>{" "}
                  — {nextLetter.pronunciationHe}
                </p>
                <p className="text-sm text-white/70 mt-1" dir="ltr">
                  {nextLetter.exampleWord} = {nextLetter.exampleMeaningHe} {nextLetter.emoji}
                </p>
              </div>
              <div className="text-4xl flex-shrink-0 mr-2">{nextLetter.emoji}</div>
            </div>
          </Link>
        )}

        {/* ── Stage-grouped letter sections ── */}
        {stageGroups.map((stage) => {
          const done = stage.letters.filter((l) => l.isCompleted).length;
          const hasUnlocked = stage.letters.some((l) => l.unlocked);
          return (
            <div key={stage.id}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-black text-sm sm:text-base text-gray-700 flex items-center gap-2">
                  {stage.emoji} {stage.label}
                </h2>
                {hasUnlocked ? (
                  <span className="text-xs text-blue-500 font-bold">
                    {done} / {stage.letters.length}
                  </span>
                ) : (
                  <span className="text-xs text-gray-300 font-bold">🔒 נָעוּל</span>
                )}
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 sm:gap-2.5">
                {stage.letters.map((letter) => (
                  <AlphabetCard
                    key={letter.id}
                    letter={letter}
                    isNext={letter.id === nextLetter?.id}
                  />
                ))}
              </div>
            </div>
          );
        })}

        {/* ── Tip ── */}
        <Card color="blue" className="text-center">
          <p className="font-bold text-blue-700 text-sm">
            💡 טִיפ: אַחֲרֵי 4 שִׁיעוּרִים רִאשׁוֹנִים כְּבָר קוֹרְאִים מָמָא וְתָם!
          </p>
        </Card>

        {/* ── Dev reset ── */}
        {completedCount > 0 && (
          <div className="text-center">
            <button
              onClick={resetProgress}
              className="text-xs text-gray-300 hover:text-gray-400 underline transition-colors"
            >
              אִיפּוּס הִתְקַדְּמוּת
            </button>
          </div>
        )}
      </main>

      <InstallPrompt />
    </div>
  );
}
