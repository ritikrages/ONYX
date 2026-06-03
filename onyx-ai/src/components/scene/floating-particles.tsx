"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export function FloatingParticles({ count = 22 }: { count?: number }) {
  // SSR-safe: deterministic particles so server/client markup matches.

  const particles = useMemo(() => {
    const seed = count * 99991;
    const seededRand = (i: number) => {
      // deterministic pseudo-random in [0,1)
      const x = Math.sin(seed + i * 12.9898) * 43758.5453123;
      return x - Math.floor(x);
    };

    return new Array(count).fill(0).map((_, i) => {
      const r1 = seededRand(i * 1 + 1);
      const r2 = seededRand(i * 1 + 2);
      const r3 = seededRand(i * 1 + 3);
      const r4 = seededRand(i * 1 + 4);
      const r5 = seededRand(i * 1 + 5);

      // remap ranges
      const x = r1 * 100;
      const y = r2 * 100;
      const s = 0.6 + r3 * (1.4 - 0.6);
      const d = 6 + r4 * (14 - 6);
      const o = 0.25 + r5 * (0.7 - 0.25);

      return { id: i, x, y, s, d, o };
    });
  }, [count]);

  return (
    <div className="absolute inset-0">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-cyan-300/60 shadow-[0_0_24px_rgba(34,211,238,0.55)]"
          style={{
            width: `${6 * p.s}px`,
            height: `${6 * p.s}px`,
            left: `${p.x}%`,
            top: `${p.y}%`,
            opacity: p.o,
          }}
          animate={{
            y: [0, -18, 0],
            x: [0, rand(-10, 10), 0],
            scale: [1, 1.25, 1],
          }}
          transition={{
            duration: p.d,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

