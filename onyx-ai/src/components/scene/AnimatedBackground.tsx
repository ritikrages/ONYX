"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { FloatingParticles } from "@/components/scene/floating-particles";

export default function AnimatedBackground({
  intensity = 1,
  subtleParallax = true,
}: {
  intensity?: number;
  subtleParallax?: boolean;
}) {
  const layers = useMemo(() => {
    const baseOpacity = 0.55 * intensity;
    return [
      // Reduced blur for better scroll performance (keeps glow, lowers GPU cost).
      { id: 1, o: baseOpacity, blur: 28, scale: 1.1, hue: 190 },
      { id: 2, o: baseOpacity * 0.75, blur: 36, scale: 1.2, hue: 275 },
      { id: 3, o: baseOpacity * 0.55, blur: 52, scale: 1.35, hue: 320 },

    ];
  }, [intensity]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden transform-gpu">
      {/* Mesh gradients */}
      <div className="absolute inset-0">
        {layers.map((l) => (
          <motion.div
            key={l.id}
            className="absolute inset-[-20%]"

            style={{
              opacity: l.o,
              // Lighter blur reduces GPU cost while preserving the holographic depth.
              filter: `blur(${l.blur}px)`,
              transform: `scale(${l.scale})`,
              background: `radial-gradient(circle at 20% 20%, hsla(${l.hue}, 95%, 65%, .85), transparent 52%), radial-gradient(circle at 80% 60%, hsla(${l.hue + 40}, 95%, 60%, .75), transparent 55%)`,
            }}
            animate={{
              x: subtleParallax ? [0, -12 * l.id, 0] : 0,
              y: subtleParallax ? [0, 10 * l.id, 0] : 0,
            }}
            transition={{
              duration: 11 + l.id * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>


      {/* Ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(600px_circle_at_20%_10%,rgba(34,211,238,0.18),transparent_60%),radial-gradient(700px_circle_at_80%_30%,rgba(167,139,250,0.14),transparent_60%),radial-gradient(900px_circle_at_50%_90%,rgba(244,114,182,0.10),transparent_55%)]" />

      {/* Floating particles */}
      <FloatingParticles />

      {/* Cinematic vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_50%_30%,transparent_40%,rgba(0,0,0,0.55)_100%)]" />
    </div>
  );
}

