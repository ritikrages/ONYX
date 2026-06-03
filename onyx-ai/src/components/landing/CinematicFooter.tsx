"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import ScrollReveal from "@/components/landing/ScrollReveal";

export default function CinematicFooter() {
  return (
    <footer className="relative py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="rounded-[26px] border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_18px_60px_rgba(0,0,0,0.45)] overflow-hidden">
            <div className="relative p-8">
              <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_10%,rgba(34,211,238,0.18),transparent_55%),radial-gradient(900px_circle_at_80%_30%,rgba(167,139,250,0.14),transparent_55%)]" />
              <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80">
                    <Sparkles className="h-4 w-4 text-cyan-300" />
                    ONYX
                  </div>
                  <h3 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-white/95">
                    ONYX: The AI-native Operating System for Learning
                  </h3>
                  <p className="mt-3 text-white/70 max-w-2xl leading-8">
                    An adaptive intelligence system that evolves with every learner. Personalized tutoring, cognitive growth metrics, institutional intelligence—all rendered as a premium, cinematic learning experience.
                  </p>
                </div>

                <div className="flex gap-3 flex-wrap">
                  <button className="h-12 px-6 rounded-full border border-white/12 bg-white/5 text-white/95 font-semibold shadow-[0_0_38px_rgba(34,211,238,0.14)] hover:bg-white/10 transition-colors">
                    Get Started
                  </button>
                  <button className="h-12 px-6 rounded-full border border-white/10 bg-black/20 text-white/75 font-semibold hover:bg-white/5 transition-colors">
                    Experience Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-8 text-xs text-white/50">
          © {new Date().getFullYear()} ONYX · Cinematic learning systems
        </div>
      </div>
    </footer>
  );
}

