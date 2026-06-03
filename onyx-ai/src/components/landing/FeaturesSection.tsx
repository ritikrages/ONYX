"use client";

import React from "react";
import { motion } from "framer-motion";
import { Brain, LineChart, Mic2, Trophy, Route, Sparkles } from "lucide-react";
import FuturisticCard from "@/components/ui/FuturisticCard";
import ScrollReveal from "@/components/landing/ScrollReveal";

type Feature = {
  title: string;
  description: string;
  icon: React.ReactNode;
  accent: "cyan" | "purple" | "magenta";
};

const accentRing = (accent: Feature["accent"]) => {
  if (accent === "cyan") return "shadow-[0_0_60px_rgba(34,211,238,0.18)] border-cyan-300/25";
  if (accent === "purple") return "shadow-[0_0_60px_rgba(167,139,250,0.18)] border-purple-300/25";
  return "shadow-[0_0_60px_rgba(244,114,182,0.18)] border-fuchsia-300/25";
};

export default function FeaturesSection() {
  const features: Feature[] = [
    {
      title: "Adaptive Tutoring Engine",
      description:
        "Real-time AI mentoring that recalibrates explanation depth, pacing, and teaching style based on your cognitive signals.",
      icon: <Sparkles className="h-5 w-5" />,
      accent: "cyan",
    },
    {
      title: "Learning Intelligence",
      description:
        "Cognitive metrics that visualize your learning momentum, comprehension velocity, and knowledge integration patterns.",
      icon: <LineChart className="h-5 w-5" />,
      accent: "purple",
    },
    {
      title: "Personalized Pathways",
      description:
        "Adaptive learning trajectories that evolve continuously—no fixed curriculum, only your unique learning rhythm.",
      icon: <Route className="h-5 w-5" />,
      accent: "magenta",
    },
    {
      title: "Conversational Learning",
      description:
        "Natural language interaction that feels like thinking aloud with an intelligent mentor—no clicks, no interfaces.",
      icon: <Mic2 className="h-5 w-5" />,
      accent: "cyan",
    },
    {
      title: "Adaptive Assessment",
      description:
        "Intelligent evaluation that adjusts difficulty in real-time, surfacing knowledge gaps without frustration.",
      icon: <Brain className="h-5 w-5" />,
      accent: "purple",
    },
    {
      title: "Institutional Growth",
      description:
        "Classroom-level and institution-level analytics that unlock collective cognitive growth and curriculum optimization.",
      icon: <Trophy className="h-5 w-5" />,
      accent: "magenta",
    },
  ];

  return (
    <section id="features" className="relative py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex items-center justify-between gap-6 flex-wrap">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold text-white/80">
                <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.55)]" />
                Core capabilities
              </div>
              <h2 className="mt-6 text-4xl sm:text-5xl font-semibold tracking-tight text-white/95 max-w-3xl">
                An operating system for learning.
              </h2>
            </div>
            <p className="text-lg text-white/70 max-w-xl leading-8">
              Precision-engineered features designed to adapt, learn, and evolve alongside your cognitive growth.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, idx) => (
            <ScrollReveal key={f.title} delay={idx * 0.06}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <FuturisticCard
                  className={
                    "p-0 overflow-hidden " +
                    (f.accent === "cyan"
                      ? "ring-1 ring-cyan-300/10"
                      : f.accent === "purple"
                        ? "ring-1 ring-purple-300/10"
                        : "ring-1 ring-fuchsia-300/10")
                  }
                >
                  <div className="p-6 relative">
                    <div
                      aria-hidden
                      className={
                        "absolute inset-0 opacity-0 hover:opacity-100 transition-opacity " +
                        "bg-[radial-gradient(700px_circle_at_20%_0%,rgba(34,211,238,0.18),transparent_60%),radial-gradient(600px_circle_at_100%_30%,rgba(167,139,250,0.14),transparent_55%)] blur-0"
                      }
                    />

                    <div className="relative flex items-start gap-4">
                      <div
                        className={
                          "h-12 w-12 rounded-2xl border border-white/10 bg-white/5 grid place-items-center " +
                          accentRing(f.accent)
                        }
                      >
                        <span
                          className={
                            f.accent === "cyan"
                              ? "text-cyan-300"
                              : f.accent === "purple"
                                ? "text-purple-300"
                                : "text-fuchsia-300"
                          }
                        >
                          {f.icon}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white/90">{f.title}</div>
                        <div className="mt-2 text-sm leading-6 text-white/65">{f.description}</div>
                      </div>
                    </div>

                    <div className="relative mt-5">
                      <div className="h-px w-full bg-white/10" />
                      <div className="mt-4 flex items-center justify-between">
                        <div className="text-xs text-white/55">Holographic glass styling</div>
                        <motion.div
                          aria-hidden
                          className={
                            "h-2 w-2 rounded-full " +
                            (f.accent === "cyan"
                              ? "bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.55)]"
                              : f.accent === "purple"
                                ? "bg-purple-300 shadow-[0_0_18px_rgba(167,139,250,0.55)]"
                                : "bg-fuchsia-300 shadow-[0_0_18px_rgba(244,114,182,0.55)]")
                          }
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                        />
                      </div>
                    </div>
                  </div>
                </FuturisticCard>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

