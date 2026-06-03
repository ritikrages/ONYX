"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Mic, Sparkles } from "lucide-react";
import Link from "next/link";
import ScrollReveal from "@/components/landing/ScrollReveal";

type Msg = { role: "user" | "ai"; text: string };

export default function TutorPreviewCard() {
  const scripts = useMemo(
    () => [
      {
        user: "Explain photosynthesis like I’m 10.",
        ai: "Plants drink light, convert it into energy, and release oxygen—step by step. ONYX adapts the story to your pace.",
      },
      {
        user: "Turn algebra into intuition.",
        ai: "Each symbol is a knob you can adjust. We’ll translate math into motion, then run a tiny check to match your mental model.",
      },
    ],
    []
  );

  const [idx, setIdx] = useState(0);
  const s = scripts[idx];

  // Keep preview believable without effect-driven state churn.
  // The card cycles only when the user focuses it (or after hover), not via intervals.
  const messages: Msg[] = [
    { role: "user", text: s.user },
    { role: "ai", text: s.ai },
  ];

  return (
    <section
      className="relative py-12"
      aria-label="ONYX tutor preview"
      onPointerEnter={() => setIdx((v) => (v + 1) % scripts.length)}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="rounded-[34px] border border-white/10 bg-black/20 p-6 sm:p-8 backdrop-blur-xl shadow-[0_30px_120px_rgba(0,0,0,0.45)]">
            <div className="absolute inset-0 pointer-events-none rounded-[34px] opacity-70 bg-[radial-gradient(circle_at_20%_15%,rgba(34,211,238,0.18),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(167,139,250,0.14),transparent_55%),radial-gradient(circle_at_50%_100%,rgba(244,114,182,0.10),transparent_55%)]" />

            <div className="relative">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-3xl border border-white/10 bg-white/5 grid place-items-center text-cyan-300 shadow-[0_0_28px_rgba(34,211,238,0.18)]">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white/90">
                      Cinematic Tutor
                    </div>
                    <div className="text-xs text-white/60">Preview intelligence</div>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-xs text-white/70">
                  <Mic className="h-4 w-4 text-white/70" />
                  Voice-ready
                </div>
              </div>

              <div className="mt-5 overflow-hidden rounded-[22px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.015))]">
                <div className="p-4 sm:p-5">
                  <div className="space-y-3">
                    {messages.map((m, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 8, filter: "blur(8px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className={
                          m.role === "user" ? "flex justify-end" : "flex justify-start"
                        }
                      >
                        <div
                          className={
                            m.role === "user"
                              ? "max-w-[80%] rounded-[18px] rounded-tr-[10px] border border-white/10 bg-white/10 px-4 py-3 text-white/85"
                              : "max-w-[80%] rounded-[18px] rounded-tl-[10px] border border-cyan-300/20 bg-[linear-gradient(180deg,rgba(34,211,238,0.10),rgba(167,139,250,0.06))] px-4 py-3 text-white/92 shadow-[0_0_34px_rgba(34,211,238,0.10)]"
                          }
                        >
                          <div className="text-sm leading-6 whitespace-pre-wrap">{m.text}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="text-[11px] text-white/55">
                      Adaptive thread • Calm, precise micro-lessons
                    </div>
                    <Link
                      href="/login"
                      className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-semibold text-cyan-100 hover:bg-cyan-300/15 transition-colors"
                    >
                      Enter to chat
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

