"use client";

import React from "react";
import { Users, GraduationCap, ScanSearch } from "lucide-react";
import ScrollReveal from "@/components/landing/ScrollReveal";
import FuturisticCard from "@/components/ui/FuturisticCard";

const cards = [
  {
    title: "Cohort Intelligence",
    description:
      "See learning patterns across classrooms—without exposing noisy analytics on the landing page.",
    icon: Users,
    accent: "cyan" as const,
  },
  {
    title: "Adaptive Curriculum",
    description:
      "Institution-level pathways that personalize for individuals and adjust over time.",
    icon: GraduationCap,
    accent: "purple" as const,
  },
  {
    title: "Teacher Empowerment",
    description:
      "Interventions feel guided and explainable—designed to support educators with clarity.",
    icon: ScanSearch,
    accent: "magenta" as const,
  },
];

export default function InstitutionShowcaseSection() {
  return (
    <section className="relative py-20" aria-label="Institution showcase">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="space-y-6 mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold text-white/80">
              <span className="h-2 w-2 rounded-full bg-magenta-300 shadow-[0_0_16px_rgba(244,114,182,0.55)]" />
              Institution Intelligence
            </div>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white/95 max-w-4xl">
              Built for schools, colleges, and classrooms.
            </h2>
            <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
              ONYX supports teachers and empowers learners with adaptive intelligence—designed to feel premium and believable.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-4 md:grid-cols-3">
          {cards.map((c, idx) => {
            const Icon = c.icon;
            return (
              <ScrollReveal key={c.title} delay={0.05 * idx}>
                <FuturisticCard accent={c.accent} className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 text-white/85">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white/95 mb-2">{c.title}</h3>
                      <p className="text-sm text-white/70 leading-relaxed">{c.description}</p>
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

