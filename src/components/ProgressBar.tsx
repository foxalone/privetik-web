"use client";

interface ProgressBarProps {
  current: number;
  total: number;
  className?: string;
  color?: "blue" | "green" | "yellow" | "purple";
  showLabel?: boolean;
}

export default function ProgressBar({
  current,
  total,
  className = "",
  color = "blue",
  showLabel = false,
}: ProgressBarProps) {
  const pct = Math.min(Math.max((current / total) * 100, 0), 100);

  const fills: Record<string, string> = {
    blue: "from-blue-400 to-blue-600",
    green: "from-green-400 to-green-600",
    yellow: "from-yellow-300 to-yellow-500",
    purple: "from-purple-400 to-purple-600",
  };

  return (
    <div className={className}>
      {showLabel && (
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>{current} / {total}</span>
          <span>{Math.round(pct)}%</span>
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${fills[color]} rounded-full transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
