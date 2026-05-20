"use client";

import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "success" | "danger" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
  type?: "button" | "submit" | "reset";
}

export default function Button({
  children,
  onClick,
  variant = "primary",
  size = "md",
  disabled = false,
  className = "",
  fullWidth = false,
  type = "button",
}: ButtonProps) {
  const base =
    "font-bold rounded-2xl transition-all duration-150 active:scale-95 focus:outline-none focus:ring-4 select-none inline-flex items-center justify-center gap-2";

  const variants: Record<string, string> = {
    primary:
      "bg-blue-500 hover:bg-blue-600 text-white focus:ring-blue-200 shadow-[0_4px_0_0_#1d4ed8] active:shadow-none active:translate-y-1",
    secondary:
      "bg-yellow-400 hover:bg-yellow-500 text-white focus:ring-yellow-200 shadow-[0_4px_0_0_#a16207] active:shadow-none active:translate-y-1",
    success:
      "bg-green-500 hover:bg-green-600 text-white focus:ring-green-200 shadow-[0_4px_0_0_#15803d] active:shadow-none active:translate-y-1",
    danger:
      "bg-orange-500 hover:bg-orange-600 text-white focus:ring-orange-200 shadow-[0_4px_0_0_#c2410c] active:shadow-none active:translate-y-1",
    outline:
      "bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-300 focus:ring-gray-100 shadow-[0_2px_0_0_#d1d5db] active:shadow-none active:translate-y-0.5",
    ghost: "bg-transparent hover:bg-gray-100 text-gray-600 focus:ring-gray-100",
  };

  const sizes: Record<string, string> = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={[
        base,
        variants[variant],
        sizes[size],
        fullWidth ? "w-full" : "",
        disabled ? "opacity-50 cursor-not-allowed active:scale-100 active:translate-y-0 active:shadow-[0_4px_0_0_inherit]" : "cursor-pointer",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </button>
  );
}
