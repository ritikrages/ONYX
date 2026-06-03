"use client";

import React from "react";
import { motion } from "framer-motion";
import { Activity, BrainCircuit, Cpu, Gauge, Radio, Sparkles, Zap } from "lucide-react";
import ScrollReveal from "@/components/landing/ScrollReveal";

const liveStates = [
  "Neural sync active",
  "Cognitive adaptation stable",
  "Mentor latency optimized",
  "Session intelligence online",
];

const metricRows = [
  {
    label: "Student adaptation",
    value: "94%",
    detail: "Pacing model aligned",
    icon: BrainCircuit,
    accent: "text-cyan-300",
    bar: "w-[94%] bg-cyan-300",
  },
  {
    label: "Active sessions",
    value: "1,284",
    detail: "Learning streams live",
    icon: Activity,
    accent: "text-purple-300",
    bar: "w-[76%] bg-purple-300",
  },
  {
    label: "AI latency",
    value: "42ms",
    detail: "Mentor response window",
    icon: Zap,
    accent: "text-fuchsia-300",
    bar: "w-[88%] bg-fuchsia-300",
  },
];

const waveformBars = [34, 58, 46, 74, 52, 88, 64, 76, 48, 68, 42, 80, 54, 70, 38, 60];

export default function DashboardPreviewSection() {
  return (
    <section id="dashboard" className="relative py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold text-white/80">
              <Radio className="h-4 w-4 text-cyan-300" />
              Intelligence preview
            </div>
            <h2 className="mt-6 text-4xl font-semibold tracking-tight text-white/95 sm:text-5xl">
              Adaptive cognition stream.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-white/70">
              Real-time learning signals synchronized across the intelligence layer.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <motion.div
            className="relative mt-10 overflow-hidden rounded-[34px] border border-white/10 bg-slate-950/45 p-4 shadow-[0_28px_90px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-5 lg:p-6"
            whileHover={{ y: -3 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(760px_circle_at_18%_10%,rgba(34,211,238,0.18),transparent_50%),radial-gradient(680px_circle_at_54%_46%,rgba(167,139,250,0.15),transparent_52%),radial-gradient(520px_circle_at_92%_8%,rgba(244,114,182,0.12),transparent_56%)]" />
            <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent" />
            <div className="pointer-events-none absolute -left-16 top-20 h-48 w-48 rounded-full bg-cyan-300/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-16 bottom-12 h-52 w-52 rounded-full bg-fuchsia-300/10 blur-3xl" />

            {[12, 28, 46, 63, 78, 91].map((left, index) => (
              <motion.span
                key={left}
                className="pointer-events-none absolute h-1 w-1 rounded-full bg-cyan-200/60 shadow-[0_0_14px_rgba(103,232,249,0.65)]"
                style={{ left: `${left}%`, top: `${22 + (index % 3) * 24}%` }}
                animate={{ y: [-8, 10, -8], opacity: [0.2, 0.85, 0.2] }}
                transition={{
                  duration: 4.2 + index * 0.35,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.2,
                }}
              />
            ))}

            <div className="relative grid gap-4 lg:grid-cols-[0.82fr_1.15fr_0.9fr]">
              <div className="rounded-[26px] border border-white/10 bg-black/25 p-5 backdrop-blur-xl sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="h-11 w-11 rounded-2xl border border-cyan-300/20 bg-cyan-300/10 grid place-items-center text-cyan-200 shadow-[0_0_28px_rgba(34,211,238,0.16)]">
                    <Cpu className="h-5 w-5" />
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
                    <motion.span
                      className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_14px_rgba(110,231,183,0.7)]"
                      animate={{ scale: [1, 1.55, 1], opacity: [0.55, 1, 0.55] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    />
                    Live
                  </div>
                </div>

                <div className="mt-8">
                  <div className="text-xs font-semibold uppercase tracking-[0.32em] text-white/45">
                    Intelligence layer
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white/95">
                    Adaptive cognition stream
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/65">
                    A spatial preview of learner state, mentor response, and pathway adaptation flowing through ONYX in real time.
                  </p>
                </div>

                <div className="mt-7 space-y-3">
                  {liveStates.map((state, index) => (
                    <motion.div
                      key={state}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm text-white/72"
                      animate={{ borderColor: ["rgba(255,255,255,0.1)", "rgba(103,232,249,0.2)", "rgba(255,255,255,0.1)"] }}
                      transition={{ duration: 3.2, repeat: Infinity, delay: index * 0.25, ease: "easeInOut" }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.62)]" />
                      {state}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="relative min-h-[360px] overflow-hidden rounded-[28px] border border-white/10 bg-black/20 p-5 backdrop-blur-xl sm:p-6">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:34px_34px] opacity-50" />
                <motion.div
                  className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/15"
                  animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.28, 0.55, 0.28] }}
                  transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-purple-200/10"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                />

                <div className="relative flex h-full min-h-[312px] flex-col justify-between">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.32em] text-white/45">
                        Signal graph
                      </div>
                      <div className="mt-2 text-sm text-white/70">Learner state convergence</div>
                    </div>
                    <div className="rounded-full border border-cyan-300/15 bg-cyan-300/10 px-3 py-1.5 text-xs font-semibold text-cyan-200">
                      98.7 sync
                    </div>
                  </div>

                  <div className="relative mx-auto grid h-52 w-full max-w-md place-items-center">
                    <svg
                      className="absolute inset-0 h-full w-full overflow-visible"
                      viewBox="0 0 420 220"
                      role="img"
                      aria-label="Animated adaptive learning signal graph"
                    >
                      <defs>
                        <linearGradient id="cognitionLine" x1="0" x2="1" y1="0" y2="0">
                          <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.1" />
                          <stop offset="48%" stopColor="#a78bfa" stopOpacity="0.95" />
                          <stop offset="100%" stopColor="#f0abfc" stopOpacity="0.38" />
                        </linearGradient>
                      </defs>
                      <motion.path
                        d="M12 142 C54 92 88 176 126 126 C164 76 190 132 224 96 C266 52 298 154 334 104 C366 64 392 78 408 58"
                        fill="none"
                        stroke="url(#cognitionLine)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0.25, opacity: 0.45 }}
                        animate={{ pathLength: [0.35, 1, 0.35], opacity: [0.45, 0.95, 0.45] }}
                        transition={{ duration: 5.6, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <motion.path
                        d="M18 162 C68 132 96 134 140 150 C194 170 210 92 256 116 C304 142 332 124 404 134"
                        fill="none"
                        stroke="#67e8f9"
                        strokeOpacity="0.32"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        animate={{ y: [-5, 7, -5] }}
                        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                      />
                    </svg>

                    <motion.div
                      className="relative grid h-32 w-32 place-items-center rounded-full border border-white/10 bg-black/35 shadow-[0_0_70px_rgba(34,211,238,0.20)] backdrop-blur-xl"
                      animate={{ y: [-4, 5, -4] }}
                      transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <div className="absolute inset-3 rounded-full border border-cyan-300/15" />
                      <Sparkles className="h-9 w-9 text-cyan-200" />
                    </motion.div>
                  </div>

                  <div className="grid grid-cols-[repeat(16,minmax(0,1fr))] items-end gap-1.5">
                    {waveformBars.map((height, index) => (
                      <motion.div
                        key={`${height}-${index}`}
                        className="rounded-full bg-gradient-to-t from-cyan-300/20 via-purple-300/55 to-fuchsia-200/80"
                        style={{ height }}
                        animate={{ scaleY: [0.62, 1, 0.72] }}
                        transition={{
                          duration: 2.4 + (index % 4) * 0.25,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.06,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-[26px] border border-white/10 bg-black/25 p-5 backdrop-blur-xl sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.32em] text-white/45">
                      Live metrics
                    </div>
                    <div className="mt-2 text-sm text-white/70">Adaptive telemetry</div>
                  </div>
                  <Gauge className="h-5 w-5 text-cyan-200" />
                </div>

                <div className="mt-6 space-y-4">
                  {metricRows.map((metric) => {
                    const Icon = metric.icon;

                    return (
                      <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className={`grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/5 ${metric.accent}`}>
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-white/85">{metric.label}</div>
                              <div className="mt-1 text-xs text-white/50">{metric.detail}</div>
                            </div>
                          </div>
                          <div className="text-lg font-semibold text-white/95">{metric.value}</div>
                        </div>
                        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            className={`h-full rounded-full shadow-[0_0_18px_currentColor] ${metric.bar}`}
                            initial={{ scaleX: 0, transformOrigin: "left" }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-2xl border border-cyan-300/15 bg-cyan-300/10 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold text-white/90">Cognitive sync</div>
                      <div className="mt-1 text-xs leading-5 text-white/58">Model confidence holding steady across active learners.</div>
                    </div>
                    <motion.div
                      className="h-10 w-10 rounded-full border border-cyan-200/20 bg-cyan-300/10 shadow-[0_0_28px_rgba(34,211,238,0.24)]"
                      animate={{ boxShadow: ["0 0 18px rgba(34,211,238,0.16)", "0 0 34px rgba(34,211,238,0.32)", "0 0 18px rgba(34,211,238,0.16)"] }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
