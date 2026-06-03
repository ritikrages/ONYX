"use client";

import React from "react";
import { Zap, Brain, Map, Shield } from "lucide-react";
import ScrollReveal from "@/components/landing/ScrollReveal";
import FuturisticCard from "@/components/ui/FuturisticCard";

const items = [
  {
    title: "Adaptive Learning Paths",
    description:
      "ONYX recalibrates pacing and depth based on how you learn—without dashboards on the outside.",
    icon: Map,
    accent: "cyan" as const,
  },
  {
    title: "Cognitive Personalization",
    description:
      "The tutor understands your thinking patterns and shapes explanations to match your mental model.",
    icon: Brain,
    accent: "purple" as const,
  },
  {
    title: "Intelligence that feels calm",
    description:
      "Believable AI-native guidance: micro-lessons, gentle checks, and cinematic transitions.",
    icon: Zap,
    accent: "magenta" as const,
  },
  {
    title: "Learner-first privacy",
    description:
      "Interactive intelligence designed for trust—clarity over noise.",
    icon: Shield,
    accent: "cyan" as const,
  },
];

export default function PublicAdaptiveIntelligenceStory() {
  return (
    <section className="relative py-20" aria-label="Adaptive intelligence storytelling">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="space-y-6 mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold text-white/80">
              <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.55)]" />
              Adaptive Intelligence
            </div>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white/95 max-w-4xl">
              A learning OS that evolves with your attention.
            </h2>
            <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
              ONYX turns confusion into momentum. It guides each learner with restraint—so the experience feels cinematic, not operational.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-4 md:grid-cols-2">
          {items.map((it, idx) => {
            const Icon = it.icon;
            return (
              <ScrollReveal key={it.title} delay={0.05 * idx}>
                <FuturisticCard accent={it.accent} className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 text-white/85">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white/95 mb-2">{it.title}</h3>
                      <p className="text-sm text-white/70 leading-relaxed">{it.description}</p>
                    </div>
                  </div>
                </FuturisticCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

