"use client";

import Link from "next/link";
import type { AlphabetLetter } from "@/lib/alphabet";

interface AlphabetCardProps {
  letter: AlphabetLetter;
  isNext?: boolean;
}

export default function AlphabetCard({ letter, isNext = false }: AlphabetCardProps) {
  const locked = !letter.unlocked;

  const inner = (
    <div
      className={[
        "relative rounded-2xl p-2.5 sm:p-3 text-center border-2 transition-all duration-200 select-none min-h-[76px] flex flex-col items-center justify-center",
        letter.isCompleted
          ? "bg-green-50 border-green-300"
          : letter.unlocked && isNext
          ? "bg-blue-50 border-blue-400 shadow-md ring-2 ring-blue-300 ring-offset-1"
          : letter.unlocked
          ? "bg-white border-blue-200 hover:border-blue-400 hover:shadow-md"
          : "bg-gray-50 border-gray-200",
      ].join(" ")}
    >
      {/* Completed badge */}
      {letter.isCompleted && (
        <div className="absolute -top-2 -left-2 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-black">
          ✓
        </div>
      )}

      {/* "Start here" badge */}
      {isNext && !letter.isCompleted && (
        <div className="absolute -top-2 -right-2 bg-yellow-400 text-gray-800 text-[9px] font-black px-1.5 py-0.5 rounded-full leading-tight shadow-sm whitespace-nowrap">
          הַתְחֵל
        </div>
      )}

      {/* Emoji */}
      <div className={`text-xl sm:text-2xl mb-0.5 ${locked ? "opacity-30 grayscale" : ""}`}>
        {locked ? "🔒" : letter.emoji}
      </div>

      {/* Uppercase letter */}
      <div
        className={[
          "text-2xl sm:text-3xl font-black leading-tight",
          letter.isCompleted
            ? "text-green-600"
            : letter.unlocked
            ? "text-blue-700"
            : "text-gray-300",
        ].join(" ")}
        dir="ltr"
      >
        {letter.uppercase}
      </div>

      {/* Lowercase */}
      <div
        className={`text-base font-bold leading-none mb-0.5 ${locked ? "text-gray-200" : "text-gray-400"}`}
        dir="ltr"
      >
        {letter.lowercase}
      </div>

      {/* Pronunciation */}
      <div
        className={`text-[10px] sm:text-[11px] font-bold leading-snug ${locked ? "text-gray-200" : "text-gray-500"}`}
      >
        {locked ? "🔒" : letter.pronunciationHe}
      </div>
    </div>
  );

  if (letter.unlocked) {
    return (
      <Link href={`/app/lesson/${letter.id}`} className="block">
        {inner}
      </Link>
    );
  }

  return <div>{inner}</div>;
}
