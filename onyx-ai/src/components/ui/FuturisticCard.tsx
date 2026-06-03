"use client";

import React from "react";
import { cn } from "@/utils/cn";

export default function FuturisticCard({
  className,
  children,
  variant = "default",
  accent,
}: {
  className?: string;
  children: React.ReactNode;
  variant?: "default" | "compact" | "noPadding";
  accent?: "cyan" | "purple" | "magenta" | string;
}) {
  const innerPadding =
    variant === "noPadding"
      ? "p-0"
      : variant === "compact"
        ? "p-4 sm:p-5"
        : "p-6 sm:p-8";
  const accentClass =
    accent === "cyan"
      ? "hover:border-cyan-300/25"
      : accent === "purple"
        ? "hover:border-purple-300/25"
        : accent === "magenta"
          ? "hover:border-fuchsia-300/25"
          : "";

  return (
    <div
      className={cn(
        "relative rounded-[26px] border border-white/5 bg-white/4 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_18px_56px_rgba(0,0,0,0.34)] transition duration-300",
        "before:absolute before:inset-0 before:rounded-[26px] before:bg-[radial-gradient(900px_circle_at_20%_10%,rgba(34,211,238,0.16),transparent_50%),radial-gradient(circle_at_80%_40%,rgba(167,139,250,0.14),transparent_55%)] before:opacity-60",
        "after:absolute after:inset-[1px] after:rounded-[25px] after:bg-[linear-gradient(120deg,rgba(34,211,238,0.35),rgba(167,139,250,0.28),rgba(244,114,182,0.18))] after:opacity-0 after:blur-[12px] after:transition-opacity after:duration-300 hover:after:opacity-30",
        accentClass,
        className
      )}
    >
      <div className={cn("relative", innerPadding)}>{children}</div>
    </div>
  );
}


