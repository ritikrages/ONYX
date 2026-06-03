"use client";

import React from "react";
import { Users, BarChart3, Zap, GraduationCap } from "lucide-react";
import FuturisticCard from "@/components/ui/FuturisticCard";
import ScrollReveal from "@/components/landing/ScrollReveal";

const institutionalFeatures = [
  {
    title: "Classroom Intelligence",
    description:
      "Real-time insights into collective learning patterns, individual progress, and classroom momentum.",
    icon: <Users className="h-6 w-6" />,
    accent: "cyan",
  },
  {
    title: "Adaptive Curriculum",
    description:
      "Institutional learning paths that optimize for entire cohorts while personalizing for each student.",
    icon: <GraduationCap className="h-6 w-6" />,
    accent: "purple",
  },
  {
    title: "Teacher Dashboard",
    description:
      "Cinematic analytics that surface cognitive gaps, learning momentum, and intervention opportunities instantly.",
    icon: <BarChart3 className="h-6 w-6" />,
    accent: "magenta",
  },
  {
    title: "Institutional Growth",
    description:
      "Aggregate learning intelligence that reveals institutional strengths and adaptive opportunities.",
    icon: <Zap className="h-6 w-6" />,
    accent: "cyan",
  },
];

export default function InstitutionalIntelligenceSection() {
  return (
    <section className="relative py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="space-y-6 mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold text-white/80">
              <span className="h-2 w-2 rounded-full bg-magenta-300 shadow-[0_0_16px_rgba(244,114,182,0.55)]" />
              Institutional Platform
            </div>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white/95 max-w-4xl">
              ONYX for schools, colleges, and classrooms.
            </h2>
            <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
              Transform institutional learning infrastructure with AI-native intelligence. Support teachers, optimize curriculum, and unlock collective cognitive growth across your entire organization.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-4 md:grid-cols-2">
          {institutionalFeatures.map((feature, idx) => (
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

        <ScrollReveal delay={0.2}>
          <div className="mt-12 rounded-4xl border border-white/10 bg-black/20 backdrop-blur-xl p-8 md:p-10">
            <h3 className="text-2xl font-semibold text-white/95 mb-6">
              For institutional leaders
            </h3>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  label: "Unified Intelligence",
                  value: "One platform for all learning",
                },
                {
                  label: "Real-time Visibility",
                  value: "Cognitive progress across cohorts",
                },
                {
                  label: "Institutional Scale",
                  value: "Support thousands of learners",
                },
              ].map((item) => (
                <div key={item.label}>
                  <div className="text-xs uppercase tracking-[0.32em] text-white/60 mb-2">
                    {item.label}
                  </div>
                  <div className="text-lg font-semibold text-white/95">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
