"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Mic, Sparkles } from "lucide-react";
import NeuralEnergyCore from "@/components/landing/NeuralEnergyCore";
import ScrollReveal from "@/components/landing/ScrollReveal";

function TypingDots() {
  return (
    <div className="flex items-center gap-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.65)]"
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

type ChatMsg = { id: string; role: "user" | "ai"; text: string };

export default function ShowcaseSection() {
  const scripts = useMemo(
    () => [
      {
        user: "I'm struggling with calculus. Help me understand limits.",
        ai: "I detect your pace. Let me start with the intuition before the formalism—you'll visualize it first, then formalize it.",
      },
      {
        user: "Make this simpler. I need momentum, not complexity.",
        ai: "ONYX recalibrates. Here's the concept in plain language, then a micro-quiz that only increases difficulty when you're ready.",
      },
      {
        user: "Explain like I think, not like a textbook.",
        ai: "I've learned your thinking patterns. Here's the explanation shaped to how your mind works—with examples that match your interests.",
      },
    ],
    []
  );

  const [scriptIndex, setScriptIndex] = useState(0);
  const [typing, setTyping] = useState(true);
  const [messages, setMessages] = useState<ChatMsg[]>([]);

  useEffect(() => {
    const s = scripts[scriptIndex];

    // Avoid triggering cascading renders: update in the same tick via a microtask.
    queueMicrotask(() => {
      setMessages([
        { id: "u-0", role: "user" as const, text: s.user },
        { id: "a-0", role: "ai" as const, text: "" },
      ]);
      setTyping(true);
    });

    const full = s.ai;
    let idx = 0;
    const t = window.setInterval(() => {
      idx += 2 + Math.floor(Math.random() * 2);
      const next = full.slice(0, idx);
      setMessages([
        { id: "u-0", role: "user", text: s.user },
        { id: "a-0", role: "ai", text: next },
      ]);
      if (idx >= full.length) {
        window.clearInterval(t);
        setTyping(false);
        window.setTimeout(() => {
          setScriptIndex((v) => (v + 1) % scripts.length);
        }, 1100);
      }
    }, 28);

    return () => window.clearInterval(t);
  }, [scriptIndex, scripts]);

  return (
    <section id="showcase" className="relative py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <div className="space-y-6">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold text-white/80">
                <Sparkles className="h-4 w-4 text-cyan-300" />
                AI-native tutoring
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white/95">
                Meet your adaptive AI mentor.
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-lg text-white/70 leading-8 max-w-2xl">
                ONYX learns how you think, processes your confusion as data, and adapts every explanation in real-time. It&apos;s not a chatbot—it&apos;s an intelligence layer built specifically for your learning rhythm.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr] items-start">
            <div className="space-y-6">
              <ScrollReveal delay={0.28}>
                <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-[0_0_90px_rgba(34,211,238,0.08)]">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.18),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(167,139,250,0.14),transparent_55%)] opacity-70" />
                  <div className="relative space-y-5">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="h-11 w-11 rounded-3xl border border-white/10 bg-black/15 grid place-items-center text-cyan-300 shadow-[0_0_28px_rgba(34,211,238,0.18)]">
                          <Sparkles className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white/90">ONYX Tutor</div>
                          <div className="text-xs text-white/60">Holo chat · Adaptive learning</div>
                        </div>
                      </div>
                      <div className="hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/70">
                        <span className="h-2 w-2 rounded-full bg-purple-300 shadow-[0_0_18px_rgba(167,139,250,0.65)]" />
                        Neural sync
                      </div>
                    </div>

                    <div className="relative h-80 overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02)])">
                      <div className="absolute inset-0 opacity-70 bg-[linear-gradient(to_bottom,rgba(34,211,238,0.08),transparent_40%,rgba(167,139,250,0.06))]" />
                      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,rgba(255,255,255,0.06),transparent_60%)]" />
                      <div className="absolute -top-12 left-0 right-0 h-24 bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.18),transparent_65%)] blur-xl animate-pulse" />
                      <div className="relative p-5 h-full overflow-auto pr-2">
                        <div className="flex flex-col gap-3">
                          {messages.map((m) => (
                            <motion.div
                              key={m.id}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                              className={m.role === "user" ? "self-end max-w-[80%]" : "self-start max-w-[80%]"}
                            >
                              <div
                                className={
                                  m.role === "user"
                                    ? "rounded-[22px] rounded-tr-[10px] border border-white/10 bg-white/10 px-4 py-3 text-white/85"
                                    : "rounded-[22px] rounded-tl-[10px] border border-cyan-300/20 bg-[linear-gradient(180deg,rgba(34,211,238,0.10),rgba(167,139,250,0.06))] px-4 py-3 text-white/90 shadow-[0_0_34px_rgba(34,211,238,0.12)]"
                                }
                              >
                                {m.role === "ai" && typing && m.text.length === 0 ? (
                                  <TypingDots />
                                ) : (
                                  <div className="text-sm leading-6 whitespace-pre-wrap">
                                    {m.text || (m.role === "ai" ? " " : "")}
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          ))}
                          {typing && (
                            <motion.div className="self-start max-w-[80%]" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                              <div className="rounded-[22px] rounded-tl-[10px] border border-cyan-300/20 bg-[linear-gradient(180deg,rgba(34,211,238,0.10),rgba(167,139,250,0.06))] px-4 py-3">
                                <TypingDots />
                              </div>
                            </motion.div>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs text-white/60">
                        <Mic className="h-4 w-4 text-white/75" />
                        Voice-ready tutor
                      </div>
                      <button className="h-10 px-4 rounded-full border border-white/10 bg-white/10 text-white/85 text-sm font-semibold hover:bg-white/15 transition-colors">
                        Ask
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="space-y-6">
              <ScrollReveal>
                <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-black/20 p-6 backdrop-blur-xl">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(167,139,250,0.18),transparent_55%),radial-gradient(circle_at_70%_65%,rgba(244,114,182,0.14),transparent_55%)] opacity-70" />
                  <div className="relative z-10 space-y-4">
                    <div className="text-sm font-semibold text-white/90">Neural Insight Core</div>
                    <div className="flex justify-center pt-3">
                      <NeuralEnergyCore size={220} glow="purple" />
                    </div>
                    <div className="grid gap-3">
                      {[
                        { title: "Adaptive drift", value: "+38% focus", accent: "cyan" },
                        { title: "Signal clarity", value: "Stable", accent: "magenta" },
                      ].map((item) => (
                        <div key={item.title} className="rounded-[28px] border border-white/10 bg-white/5 p-4">
                          <div className="text-xs uppercase tracking-[0.35em] text-white/60">{item.title}</div>
                          <div className="mt-2 text-lg font-semibold text-white/95">{item.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.12}>
                <div className="rounded-4xl border border-white/10 bg-black/15 p-5 backdrop-blur-xl">
                  <div className="text-sm font-semibold text-white/90">Signal pulse</div>
                  <p className="mt-3 text-sm text-white/65 leading-7">
                    A lighter, more contextual view of learning momentum—no stacked dashboards, only the next intelligent step.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

