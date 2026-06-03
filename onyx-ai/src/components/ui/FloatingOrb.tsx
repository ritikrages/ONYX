"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

export default function FloatingOrb({
  className,
  size = 220,
  glow = "cyan",
}: {
  className?: string;
  size?: number;
  glow?: "cyan" | "purple" | "magenta";
}) {
  const glowClass =
    glow === "cyan"
      ? "shadow-[0_0_70px_rgba(34,211,238,0.45),0_0_140px_rgba(34,211,238,0.20)]"
      : glow === "purple"
        ? "shadow-[0_0_70px_rgba(167,139,250,0.45),0_0_140px_rgba(167,139,250,0.20)]"
        : "shadow-[0_0_70px_rgba(244,114,182,0.45),0_0_140px_rgba(244,114,182,0.20)]";

  return (
    <motion.div
      aria-hidden
      className={cn(
        "relative rounded-full bg-gradient-to-br from-white/15 to-transparent",
        "border border-white/10 backdrop-blur-xl",
        glowClass,
        "before:absolute before:inset-[-30%] before:rounded-full before:bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.35),transparent_50%)] before:opacity-60",
        "after:absolute after:inset-0 after:rounded-full after:bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.25),transparent_55%)] after:blur-[10px]",
        className
      )}
      style={{ width: size, height: size }}
      animate={{
        y: [0, -16, 0],
        scale: [1, 1.06, 0.99, 1],
      }}
      transition={{
        duration: 4.6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div className="absolute inset-0 rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-[conic-gradient(from_180deg,rgba(34,211,238,0.0),rgba(34,211,238,0.35),rgba(167,139,250,0.3),rgba(244,114,182,0.25),rgba(34,211,238,0.0))]"
          animate={{
            rotate: [0, 360],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-[-2px] rounded-full border border-white/10"
          animate={{
            opacity: [0.45, 0.9, 0.5],
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}

