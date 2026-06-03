"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  BarChart3,
  BookOpen,
  BrainCircuit,
  GraduationCap,
  Settings,
  Sparkles,
  User,
} from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import OnyxInteractiveButton from "@/components/ui/OnyxInteractiveButton";

const routeCopy = {
  discover: {
    title: "Discover intelligence pathways",
    eyebrow: "Discovery layer",
    description: "Explore adaptive learning signals, recommended modules, and live intelligence routes curated by ONYX.",
    icon: Sparkles,
    metrics: ["12 neural paths", "4 active recommendations", "98% signal fit"],
  },
  tutor: {
    title: "AI mentor workspace",
    eyebrow: "Tutor layer",
    description: "A living mentor interface that streams guidance, adapts to your pace, and remembers your current learning rhythm.",
    icon: BrainCircuit,
    metrics: ["Live tutor", "42ms response", "Context locked"],
  },
  courses: {
    title: "Adaptive course matrix",
    eyebrow: "Course layer",
    description: "Courses become dynamic learning systems with checkpoints, mastery gates, and personalized next actions.",
    icon: BookOpen,
    metrics: ["8 modules", "72% mastery", "Next quiz ready"],
  },
  analytics: {
    title: "Cognitive analytics console",
    eyebrow: "Analytics layer",
    description: "Track learning velocity, concept stability, confidence drift, and institutional intelligence signals.",
    icon: BarChart3,
    metrics: ["94% adaptation", "+38% focus", "5 live streams"],
  },
  workspace: {
    title: "Spatial learning workspace",
    eyebrow: "Workspace layer",
    description: "Organize sessions, tutor threads, notes, and adaptive tasks inside a calm AI-native operating environment.",
    icon: Activity,
    metrics: ["3 active boards", "11 tasks", "Sync online"],
  },
  profile: {
    title: "Learner identity core",
    eyebrow: "Profile layer",
    description: "Your learning profile stores preferences, pace, strengths, gaps, and adaptive mentor calibration.",
    icon: User,
    metrics: ["Profile synced", "Voice ready", "Memory stable"],
  },
  settings: {
    title: "System calibration",
    eyebrow: "Settings layer",
    description: "Tune motion, learning style, tutor behavior, accessibility, privacy, and intelligence preferences.",
    icon: Settings,
    metrics: ["Motion calm", "Privacy local", "Tutor adaptive"],
  },
};

export type SystemRouteKey = keyof typeof routeCopy;

export default function SystemRoutePage({ routeKey }: { routeKey: SystemRouteKey }) {
  const data = routeCopy[routeKey];
  const Icon = data.icon;
  const [mode, setMode] = useState("overview");
  const modes = [
    { key: "overview", label: "Overview", copy: "System context, active signals, and next intelligent action." },
    { key: "adaptive", label: "Adaptive", copy: "Personalization state, pace calibration, and mentor response tuning." },
    { key: "memory", label: "Memory", copy: "Session continuity, learner preferences, and stable knowledge threads." },
  ];
  const activeMode = modes.find((item) => item.key === mode) ?? modes[0];

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <motion.section
          className="relative overflow-hidden rounded-[34px] border border-white/10 bg-black/24 p-6 shadow-[0_28px_90px_rgba(0,0,0,0.36)] backdrop-blur-2xl sm:p-8"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(760px_circle_at_18%_10%,rgba(34,211,238,0.16),transparent_50%),radial-gradient(620px_circle_at_78%_16%,rgba(167,139,250,0.14),transparent_55%)]" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
                <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.62)]" />
                {data.eyebrow}
              </div>
              <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-white/95 sm:text-5xl">
                {data.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
                {data.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <OnyxInteractiveButton href="/tutor">
                  <BrainCircuit className="h-4 w-4 text-cyan-200" />
                  Open Tutor
                </OnyxInteractiveButton>
                <OnyxInteractiveButton href="/workspace" variant="secondary">
                  <GraduationCap className="h-4 w-4 text-white/75" />
                  View Workspace
                </OnyxInteractiveButton>
              </div>

              <div className="mt-8 max-w-2xl rounded-[24px] border border-white/10 bg-white/[0.04] p-2 backdrop-blur-xl">
                <div className="grid gap-2 sm:grid-cols-3">
                  {modes.map((item) => {
                    const active = item.key === mode;

                    return (
                      <motion.button
                        key={item.key}
                        type="button"
                        onClick={() => setMode(item.key)}
                        className={`relative overflow-hidden rounded-[18px] border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                          active
                            ? "border-cyan-300/20 bg-cyan-300/10 text-cyan-100"
                            : "border-white/8 bg-black/15 text-white/62 hover:bg-white/8 hover:text-white/86"
                        }`}
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {active && (
                          <motion.span
                            layoutId={`mode-${routeKey}`}
                            className="absolute inset-0 rounded-[18px] bg-cyan-300/8"
                          />
                        )}
                        <span className="relative">{item.label}</span>
                      </motion.button>
                    );
                  })}
                </div>
                <motion.div
                  key={activeMode.key}
                  className="px-3 py-4 text-sm leading-6 text-white/65"
                  initial={{ opacity: 0, y: 8, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  {activeMode.copy}
                </motion.div>
              </div>
            </div>

            <div className="relative min-h-[280px] overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:34px_34px] opacity-50" />
              <div className="relative flex h-full flex-col justify-between">
                <motion.div
                  className="mx-auto grid h-36 w-36 place-items-center rounded-full border border-cyan-200/15 bg-black/35 shadow-[0_0_70px_rgba(34,211,238,0.18)]"
                  animate={{ y: [-4, 5, -4], scale: [1, 1.03, 1] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Icon className="h-12 w-12 text-cyan-200" />
                </motion.div>

                <div className="mt-6 grid gap-3">
                  {data.metrics.map((metric, index) => (
                    <motion.div
                      key={metric}
                      className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm font-semibold text-white/82"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12 * index, duration: 0.45 }}
                    >
                      {metric}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </AppShell>
  );
}
