"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const rafRef = useRef<number | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      // Cinematic smoothness with low perceived latency
      lerp: 0.09,
      smoothWheel: true,
      // smoothTouch is not a Lenis option in this version; keep touch behavior default.

      wheelMultiplier: 1,
      // Reduce internal jitter on trackpads / high-frequency wheel events (option not supported in this Lenis version)

      touchMultiplier: 1,

      // Avoid over-smoothing that can feel “laggy”
      duration: 1.05,
    });

    lenisRef.current = lenis;


    const raf = (time: number) => {
      lenis.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    };

    rafRef.current = requestAnimationFrame(raf);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };

  }, []);

  return children;
}

