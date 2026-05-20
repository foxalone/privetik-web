"use client";

import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: "sm" | "md" | "lg" | "none";
  color?: "white" | "blue" | "yellow" | "green" | "purple";
}

export default function Card({
  children,
  className = "",
  padding = "md",
  color = "white",
}: CardProps) {
  const paddings: Record<string, string> = {
    none: "",
    sm: "p-3",
    md: "p-5",
    lg: "p-7",
  };

  const colors: Record<string, string> = {
    white: "bg-white border border-gray-100",
    blue: "bg-blue-50 border border-blue-100",
    yellow: "bg-yellow-50 border border-yellow-100",
    green: "bg-green-50 border border-green-100",
    purple: "bg-purple-50 border border-purple-100",
  };

  return (
    <div
      className={[
        "rounded-3xl shadow-sm",
        colors[color],
        paddings[padding],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
