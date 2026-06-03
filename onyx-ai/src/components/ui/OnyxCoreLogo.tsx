"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

export default function OnyxCoreLogo({
  className,
  size = 60,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <motion.div
      aria-hidden
      className={cn(
        "relative overflow-hidden rounded-full border border-white/10 bg-black/20 shadow-[0_0_48px_rgba(34,211,238,0.18)]",
        className
      )}
      style={{ width: size, height: size }}
      animate={{ scale: [1, 1.02, 0.98, 1], rotate: [0, 1.2, -1.2, 0] }}
      transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.24),transparent_50%),radial-gradient(circle_at_70%_70%,rgba(167,139,250,0.18),transparent_55%)]" />
      <div className="absolute inset-0 rounded-full border border-white/15" />
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.08),transparent_60%)] opacity-80" />
      <div className="absolute inset-0 rounded-full border border-cyan-300/15 blur-sm opacity-90" />
      <div className="absolute inset-[16%] rounded-full bg-black/15 border border-white/10" />
      <div className="relative inset-0 h-full w-full rounded-full flex items-center justify-center">
        <div className="relative h-[62%] w-[62%] rounded-full overflow-hidden border border-white/10 bg-white/5 shadow-[0_0_24px_rgba(255,255,255,0.08)]">
          <Image src="/ai.png" alt="ONYX animated logo" fill className="object-contain opacity-90" />
        </div>
      </div>
    </motion.div>
  );
}
