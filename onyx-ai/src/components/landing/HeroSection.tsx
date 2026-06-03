"use client";

import { motion, useSpring, useTransform, useScroll } from "framer-motion";
import { Mic, Sparkles } from "lucide-react";
import NeuralEnergyCore from "@/components/landing/NeuralEnergyCore";
import ScrollReveal from "@/components/landing/ScrollReveal";
import OnyxInteractiveButton from "@/components/ui/OnyxInteractiveButton";

export default function HeroSection() {
  const { scrollY } = useScroll();

  const ySpring = useSpring(scrollY, { stiffness: 220, damping: 30, restDelta: 0.001 });
  const orbY = useTransform(ySpring, [0, 600], [0, 30]);
  const revealIntelligence = () => {
    document.getElementById("dashboard")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative pt-12 pb-8 z-10 overflow-hidden">
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-black/20 backdrop-blur-xl p-6 sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.14),transparent_50%),radial-gradient(circle_at_80%_30%,rgba(167,139,250,0.12),transparent_50%)] opacity-90" />
          <div className="pointer-events-none absolute -left-12 top-8 h-60 w-60 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.16),transparent_60%)] blur-2xl" />
          <div className="pointer-events-none absolute -right-5 top-16 h-40 w-40 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(244,114,182,0.12),transparent_65%)] blur-2xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-center">
            <div className="relative z-10 space-y-6">
              <ScrollReveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/80">
                  <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.55)]" />
                  AI-native operating system for learning
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <h1 className="text-4xl sm:text-5xl md:text-5xl font-semibold tracking-tight text-white/95 max-w-3xl leading-tight">
                  An intelligence system built for the future of education.
                </h1>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <p className="text-base sm:text-lg leading-8 text-white/70 max-w-2xl">
                  ONYX adapts in real-time to each learner&apos;s unique patterns, pace, and potential. Built with the precision of an operating system. Guided by the intelligence of adaptive learning.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <div className="flex flex-wrap items-center gap-3">
                  <OnyxInteractiveButton href="/tutor" className="h-12">
                    <Sparkles className="h-4 w-4 text-cyan-300" />
                    Enter ONYX
                  </OnyxInteractiveButton>
                  <OnyxInteractiveButton variant="secondary" onClick={revealIntelligence} className="h-12">
                    <Mic className="h-4 w-4 text-white/75" />
                    Experience Intelligence
                  </OnyxInteractiveButton>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.4}>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Adaptive Tutoring", value: "Real-time" },
                    { label: "Cognitive Metrics", value: "Live" },
                    { label: "Personalization", value: "Instant" },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-3xl border border-white/10 bg-black/20 p-3">
                      <div className="text-[10px] uppercase tracking-[0.3em] text-white/50">
                        {stat.label}
                      </div>
                      <div className="mt-2 font-semibold text-white/90">{stat.value}</div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            <div className="relative flex justify-center">
              <motion.div
                className="relative"
                style={{ y: orbY }}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <NeuralEnergyCore size={280} glow="cyan" />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

