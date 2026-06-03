"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";

export default function NeuralEnergyCore({
  size = 320,
  glow = "cyan",
  intensity = "med",
}: {
  size?: number;
  glow?: "cyan" | "purple" | "magenta";
  intensity?: "low" | "med" | "high";
}) {
  const palette = useMemo(() => {
    if (glow === "purple") {
      return {
        a: "rgba(167,139,250,0.55)",
        b: "rgba(167,139,250,0.20)",
        c: "rgba(34,211,238,0.12)",
        border: "rgba(167,139,250,0.22)",
      };
    }
    if (glow === "magenta") {
      return {
        a: "rgba(244,114,182,0.55)",
        b: "rgba(244,114,182,0.20)",
        c: "rgba(167,139,250,0.12)",
        border: "rgba(244,114,182,0.22)",
      };
    }

    return {
      a: "rgba(34,211,238,0.55)",
      b: "rgba(34,211,238,0.20)",
      c: "rgba(167,139,250,0.12)",
      border: "rgba(34,211,238,0.22)",
    };
  }, [glow]);

  const config =
    intensity === "low"
      ? { drift: 18, pulse: 0.18, ringOpacity: 0.6, trails: 0.55 }
      : intensity === "high"
        ? { drift: 28, pulse: 0.32, ringOpacity: 0.85, trails: 0.75 }
        : { drift: 24, pulse: 0.24, ringOpacity: 0.72, trails: 0.65 };

  return (
    <motion.div
      aria-hidden
      className="relative rounded-full"
      style={{ width: size, height: size }}
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Outer bloom (glow-only blur to keep readability) */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(circle at 35% 25%, ${palette.a}, transparent 58%), radial-gradient(circle at 70% 55%, ${palette.b}, transparent 62%)`,
          filter: "blur(12px)",
        }}
        animate={{ opacity: [0.55, 0.95, 0.62] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Core sphere */}
      <div
        className="absolute inset-0 rounded-full border backdrop-blur-xl"
        style={{
          borderColor: palette.border,
          background: `linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03)), radial-gradient(circle at 30% 30%, rgba(255,255,255,0.12), transparent 55%)`,
          boxShadow: `0 0 70px ${palette.a}, 0 0 140px ${palette.b}`,
        }}
      >
        {/* Orbital ring hierarchy (subtle drift, no full spin) */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            opacity: config.ringOpacity,
            background: `conic-gradient(from 210deg, rgba(255,255,255,0), ${palette.a}, rgba(167,139,250,0.22), ${palette.c}, rgba(255,255,255,0))`,
            maskImage:
              "radial-gradient(circle at center, rgba(0,0,0,1) 34%, rgba(0,0,0,0) 69%)",
          }}
          animate={{
            rotate: [-(config.drift), config.drift * 0.55, -(config.drift) * 0.7],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Cinematic neural pulse (breathing) */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(circle at 52% 48%, rgba(255,255,255,0.14), rgba(255,255,255,0.03) 46%, rgba(0,0,0,0) 72%)`,
          }}
          animate={{ scale: [1, 1 + config.pulse, 1 - config.pulse * 0.35] }}
          transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Neural light trails (calm, reduced complexity) */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          rotate: [-(config.drift) * 0.65, config.drift * 0.35, -(config.drift) * 0.65],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      >
        {[0, 1, 2, 3].map((i) => {
          const t = i / 3;
          const alpha = 0.42 + t * 0.26;
          const dist = (size / 2) * (0.62 + t * 0.06);
          const col =
            glow === "purple"
              ? `rgba(167,139,250,${alpha})`
              : glow === "magenta"
                ? `rgba(244,114,182,${alpha})`
                : `rgba(34,211,238,${alpha})`;
          return (
            <span
              key={i}
              className="absolute left-1/2 top-1/2 h-1.5 w-14 rounded-full"
              style={{
                transform: `translate(-50%, -50%) rotate(${i * 22}deg) translateX(${dist}px)`,
                background: `linear-gradient(90deg, transparent, ${col}, transparent)`,
                opacity: config.trails,
                filter: "blur(0.2px)",
              }}
            />
          );
        })}
      </motion.div>
    </motion.div>
  );
}


