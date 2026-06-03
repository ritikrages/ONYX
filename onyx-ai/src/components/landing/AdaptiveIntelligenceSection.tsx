"use client";

import React from "react";
import { Zap, Brain, Map, TrendingUp } from "lucide-react";
import FuturisticCard from "@/components/ui/FuturisticCard";
import ScrollReveal from "@/components/landing/ScrollReveal";

const adaptiveFeatures = [
  {
    title: "Adaptive Learning Paths",
    description:
      "Real-time pathways that recalibrate based on your learning velocity, comprehension, and engagement signals.",
    icon: <Map className="h-6 w-6" />,
    accent: "cyan",
  },
  {
    title: "Cognitive Personalization",
    description:
      "ONYX learns your thinking patterns and delivers lessons calibrated to your exact learning rhythm.",
    icon: <Brain className="h-6 w-6" />,
    accent: "purple",
  },
  {
    title: "Intelligence Metrics",
    description:
      "Real-time analytics that visualize cognitive growth, learning momentum, and knowledge integration.",
    icon: <TrendingUp className="h-6 w-6" />,
    accent: "magenta",
  },
  {
    title: "Adaptive Tutoring",
    description:
      "AI mentor that adjusts explanation depth, pacing, and teaching style to match your current state.",
    icon: <Zap className="h-6 w-6" />,
    accent: "cyan",
  },
];

export default function AdaptiveIntelligenceSection() {
  return (
    <section className="relative py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="space-y-6 mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold text-white/80">
              <span className="h-2 w-2 rounded-full bg-purple-300 shadow-[0_0_16px_rgba(167,139,250,0.55)]" />
              Adaptive Intelligence Core
            </div>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white/95 max-w-4xl">
              A learning system that evolves with you.
            </h2>
            <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
              ONYX continuously adapts every element of your learning experience—pacing, explanations, recommendations, and interactions—based on your unique cognitive patterns and progress signals.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-4 md:grid-cols-2">
          {adaptiveFeatures.map((feature, idx) => (
            <ScrollReveal key={feature.title} delay={0.05 * idx}>
              <FuturisticCard accent={feature.accent} className="h-full">
                <div className="flex items-start gap-4">
                  <div className="mt-1 text-white/85">{feature.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white/95 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </FuturisticCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
