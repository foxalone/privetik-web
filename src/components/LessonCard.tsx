"use client";

import Link from "next/link";
import type { Lesson } from "@/lib/lessons";

interface LessonCardProps {
  lesson: Lesson;
  index: number;
}

export default function LessonCard({ lesson, index }: LessonCardProps) {
  const locked = !lesson.isUnlocked;

  const inner = (
    <div
      className={[
        "flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-200",
        lesson.isCompleted
          ? "bg-green-50 border-green-300"
          : lesson.isUnlocked
          ? "bg-white border-blue-200 hover:border-blue-400 hover:shadow-md"
          : "bg-gray-50 border-gray-200 opacity-60",
      ].join(" ")}
    >
      {/* Icon bubble */}
      <div
        className={[
          "w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0",
          lesson.isCompleted
            ? "bg-green-100"
            : lesson.isUnlocked
            ? "bg-blue-100"
            : "bg-gray-100",
        ].join(" ")}
      >
        {locked ? "🔒" : lesson.emoji}
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className={`font-bold text-base ${locked ? "text-gray-400" : "text-gray-800"}`}>
            {lesson.title}
          </span>
          {lesson.isCompleted && (
            <span className="text-green-500 text-sm">✓</span>
          )}
        </div>
        <span
          className={`text-sm font-medium ${
            locked ? "text-gray-300" : "text-gray-500"
          }`}
          dir="ltr"
        >
          {lesson.russianTitle}
        </span>
        <div className={`text-xs mt-0.5 ${locked ? "text-gray-300" : "text-gray-400"}`}>
          {lesson.description}
        </div>
      </div>

      {/* Right badge */}
      <div className="flex-shrink-0 flex items-center gap-2">
        <span className="text-xs text-yellow-500 font-bold">+{lesson.xp} XP</span>
        {lesson.isUnlocked && !lesson.isCompleted && (
          <span className="bg-blue-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl">
            הַתְחֵל
          </span>
        )}
        {lesson.isCompleted && (
          <span className="bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl">
            חֲזוֹר
          </span>
        )}
      </div>
    </div>
  );

  if (lesson.isUnlocked) {
    return (
      <Link href={`/app/lesson/${lesson.id}`} className="block">
        {inner}
      </Link>
    );
  }

  return <div>{inner}</div>;
}
