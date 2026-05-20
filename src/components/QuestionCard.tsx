"use client";

import type { Question } from "@/lib/lessons";

interface QuestionCardProps {
  question: Question;
  selectedAnswer: string | null;
  onSelect: (answer: string) => void;
  showResult: boolean;
}

export default function QuestionCard({
  question,
  selectedAnswer,
  onSelect,
  showResult,
}: QuestionCardProps) {
  return (
    <div className="space-y-6">
      <p className="text-xl font-bold text-gray-700 text-center">{question.prompt}</p>

      {/* Word / emoji display */}
      <div className="flex justify-center">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 rounded-3xl px-10 py-8 text-center shadow-sm min-w-[200px]">
          {question.type === "match_emoji" ? (
            <div className="text-7xl leading-none">{question.word.emoji}</div>
          ) : (
            <>
              <div
                className="text-4xl font-bold text-blue-700 mb-2"
                dir="ltr"
              >
                {question.word.russian}
              </div>
              {question.word.transliteration && (
                <div className="text-sm text-gray-400" dir="ltr">
                  [{question.word.transliteration}]
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Options */}
      <div className="grid grid-cols-2 gap-3">
        {question.options.map((option) => {
          const isSelected = selectedAnswer === option;
          const isCorrect = option === question.correct;

          let style =
            "bg-white border-2 border-gray-200 text-gray-700 hover:border-blue-400 hover:bg-blue-50";

          if (showResult) {
            if (isCorrect) {
              style = "bg-green-50 border-2 border-green-400 text-green-700";
            } else if (isSelected && !isCorrect) {
              style = "bg-red-50 border-2 border-red-400 text-red-700";
            } else {
              style = "bg-white border-2 border-gray-100 text-gray-400";
            }
          } else if (isSelected) {
            style = "bg-blue-50 border-2 border-blue-500 text-blue-700";
          }

          return (
            <button
              key={option}
              onClick={() => !showResult && onSelect(option)}
              disabled={showResult}
              dir={question.type === "match_emoji" ? "ltr" : "rtl"}
              className={[
                "p-4 rounded-2xl font-bold text-base transition-all duration-150 focus:outline-none active:scale-95",
                style,
                showResult ? "cursor-default" : "cursor-pointer",
              ].join(" ")}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
