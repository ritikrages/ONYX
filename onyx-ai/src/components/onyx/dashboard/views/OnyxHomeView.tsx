"use client";

import React from "react";
import { T } from "@/components/onyx/cinematic/T";
import { getMockLearningState } from "@/components/onyx/learning/learningState";

export function OnyxHomeView({
  setView,
  userName,
}: {
  setView: (v: string) => void;
  userName: string;
}) {
  const state = getMockLearningState(userName);
  const activeModule = state.modules.find((m) => m.id === state.path.activeModuleId)!;

  // NOTE: This file is now reconstructed to mirror the visual composition
  // used in the reference ONYX authenticated home UI (ONYXApp.jsx), while
  // keeping ONYX educational context via placeholder values.

  const hour = new Date().getHours();
  const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const accentColor =
    activeModule.accent === "cyn"
      ? T.cyn
      : activeModule.accent === "vio"
        ? T.vio
        : activeModule.accent === "ind"
          ? T.ind
          : activeModule.accent === "grn"
            ? T.grn
            : T.blu;

  return (
    <div
      style={{
        padding: "28px 32px",
        overflowY: "auto",
        height: "100vh",
        fontFamily: T.fb,
        position: "relative",
      }}
    >
      {/* Header */}

      <div style={{ marginBottom: 24, animation: "fadeUp .4s ease both" }}>
        <div
          style={{
            fontSize: 11.5,
            color: T.mut,
            letterSpacing: ".14em",
            textTransform: "uppercase",
            marginBottom: 4,
            lineHeight: 1.2,
          }}
        >
          {greet}
        </div>
        <h1
          style={{
            fontFamily: T.fd,
            fontSize: 29,
            fontWeight: 700,
            color: T.txt,
            letterSpacing: "-.025em",
          }}
        >
          Welcome back, {userName || "Neural"}
        </h1>
      </div>

      {/* Top row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 13,
          marginBottom: 13,
        }}
      >
          {/* Hero card (primary orbit surface) */}
        <div
          className="card"
          style={{
            gridColumn: "1/3",
            padding: "32px 34px",
            minHeight: 218,
            animation: "fadeUp .78s cubic-bezier(0.16,1,0.3,1) .08s both",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: -8,
              bottom: -8,
              width: 200,
              height: 200,
              borderRadius: "50%",
              background: "radial-gradient(ellipse,rgba(139,92,246,.22) 0%,transparent 68%)",
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "rgba(99,102,241,.1)",
              border: "1px solid rgba(99,102,241,.22)",
              borderRadius: 100,
              padding: "5px 12px",
              marginBottom: 16,
            }}
          >
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: 999,
                background: T.cyn,
                boxShadow: "0 0 10px rgba(34,211,238,.55)",
              }}
            />
            <span style={{ fontSize: 11.5, color: T.txt2 }}>
              The future operating system for learning
            </span>
          </div>

          <h2
            style={{
              fontFamily: T.fd,
              fontSize: 33,
              fontWeight: 700,
              color: T.txt,
              letterSpacing: "-0.02em",
              marginBottom: 12,
              lineHeight: 1.12,
            }}
          >
            Enter the Future
            <br />
            <span
              style={{
                background: "linear-gradient(135deg,#818cf8,#a78bfa,#c4b5fd)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundSize: "200% 200%",
                animation: "gradDrift 4s ease infinite",
              }}
            >
              of Learning
            </span>
          </h2>

          <p
            style={{
              fontSize: 14.5,
              color: T.txt2,
              maxWidth: 300,
              lineHeight: 1.65,
              marginBottom: 28,
            }}
          >
            An adaptive learning ecosystem that teaches and evolves with every student.
          </p>

          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={() => setView("tutor")}
              style={{
                background: T.grad,
                border: "none",
                borderRadius: 11,
                color: "#fff",
                cursor: "pointer",
                fontFamily: T.fd,
                fontSize: 13,
                fontWeight: 600,
                padding: "11px 22px",
                display: "flex",
                alignItems: "center",
                gap: 7,
                transition: "transform .24s cubic-bezier(0.16, 1, 0.3, 1), box-shadow .24s cubic-bezier(0.16, 1, 0.3, 1), opacity .24s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              ✦ Get Started
            </button>
            <button
              style={{
                background: "rgba(255,255,255,.05)",
                border: `1px solid ${T.bdr}`,
                borderRadius: 11,
                color: T.txt2,
                cursor: "pointer",
                fontSize: 13,
                padding: "11px 22px",
                display: "flex",
                alignItems: "center",
                gap: 7,
                transition: "background .2s",
              }}
              onClick={() => setView("analytics")}
            >
              ▶ Demo
            </button>
          </div>

          {/* Orbit overlap */}
          <div
            style={{
              position: "absolute",
              right: 10,
              top: 10,
              width: 74,
              height: 74,
              borderRadius: "50%",
              background: "radial-gradient(ellipse,rgba(34,211,238,.18) 0%,rgba(99,102,241,.06) 55%,transparent 70%)",
              filter: "blur(.2px)",
              pointerEvents: "none",
              opacity: 0.9,
            }}
          />
        </div>

        {/* Progress card */}
        <div
          className="card"
          style={{
            padding: 22,
            animation: "fadeUp .5s ease .18s both",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 14,
            }}
          >
            <span style={{ fontSize: 13, color: T.txt2, fontWeight: 500 }}>Your Progress</span>
            <span
              style={{
                fontSize: 11,
                color: T.mut,
                background: "rgba(255,255,255,.05)",
                border: `1px solid ${T.bdr}`,
                borderRadius: 6,
                padding: "2px 8px",
              }}
            >
              This Week
            </span>
          </div>

          <div style={{ fontSize: 11, color: T.mut, marginBottom: 3, letterSpacing: ".1em" }}>XP</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 4 }}>
            <span style={{ fontFamily: T.fd, fontSize: 30, fontWeight: 700, color: T.txt }}>12,540</span>
            <span style={{ fontSize: 12, color: T.grn, display: "flex", alignItems: "center", gap: 3 }}>
              +12.5%
            </span>
          </div>

          <svg width="100%" height="46" viewBox="0 0 160 46" style={{ marginBottom: 12 }}>
            <defs>
              <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(99,102,241,.42)" />
                <stop offset="100%" stopColor="rgba(99,102,241,0)" />
              </linearGradient>
            </defs>
            <path
              d="M 0,42 L 22,35 L 46,29 L 70,22 L 96,17 L 122,11 L 146,6 L 160,3"
              fill="none"
              stroke="#6366f1"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 0,42 L 22,35 L 46,29 L 70,22 L 96,17 L 122,11 L 146,6 L 160,3 L 160,46 L 0,46 Z"
              fill="url(#sg)"
            />
          </svg>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: "50%",
                background: "rgba(99,102,241,.13)",
                border: "1px solid rgba(99,102,241,.28)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ✦
            </div>
            <div>
              <div style={{ fontSize: 12, color: T.txt2, fontWeight: 500 }}>Level 24</div>
              <div style={{ fontSize: 11, color: T.mut }}>A step closer to infinity.</div>
            </div>
          </div>
        </div>
      </div>

      {/* Signal row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 13,
          marginBottom: 13,
        }}
      >
        {[ 
          { title: "Neural Adaptation", color: T.cyn, tag: "SIGNAL 1" },
          { title: "Cinematic Insights", color: T.vio, tag: "SIGNAL 2" },
          { title: "Personalized Roadmaps", color: T.ind, tag: "SIGNAL 3" },
        ].map((s, i) => (
          <div
            key={s.title}
            className="card"
            style={{
              padding: "17px 20px",
              animation: `fadeUp .5s ease ${0.28 + i * 0.07}s both`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                fontSize: 10,
                color: s.color,
                letterSpacing: ".12em",
                textTransform: "uppercase",
                marginBottom: 8,
                opacity: 0.7,
              }}
            >
              ● <span>{s.tag}</span>
            </div>
            <div style={{ fontFamily: T.fd, fontSize: 14.5, fontWeight: 600, color: T.txt }}>{s.title}</div>
          </div>
        ))}
      </div>

      {/* AI Tutor + Achievements */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13, marginBottom: 13 }}>
        <div className="card" style={{ padding: 22, position: "relative", animation: "fadeUp .5s ease .44s both" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <span style={{ fontSize: 13, color: T.txt2, fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
              ✦ AI Tutor
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 6, height: 6, borderRadius: 999, background: T.grn, boxShadow: `0 0 6px ${T.grn}` }} />
              <span style={{ fontSize: 11, color: T.grn }}>Online</span>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 52, height: 52, borderRadius: "50%", background: `radial-gradient(circle at 32% 28%,${accentColor}55 0%,rgba(14,14,55,.98) 48%,rgba(4,4,18,1) 100%)`, boxShadow: `0 0 20px ${accentColor}44` }} />
            <p style={{ fontSize: 13, color: T.txt2, lineHeight: 1.55 }}>
              Ready to help you learn anything, any time.
            </p>
          </div>

          <button
            onClick={() => setView("tutor")}
            style={{
              background: T.grad,
              border: "none",
              borderRadius: 10,
              color: "#fff",
              cursor: "pointer",
              fontFamily: T.fd,
              fontSize: 13,
              fontWeight: 600,
              padding: "11px",
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 7,
              transition: "opacity .2s,transform .18s",
            }}
          >
            Start a Conversation →
          </button>
        </div>

        <div className="card" style={{ padding: 22, animation: "fadeUp .5s ease .51s both" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <span style={{ fontSize: 13, color: T.txt2, fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
              ✦ Achievements
            </span>
            <span
              onClick={() => setView("achievements")}
              style={{ fontSize: 11.5, color: T.ind, cursor: "pointer", display: "flex", alignItems: "center", gap: 3 }}
            >
              View All →
            </span>
          </div>

          <div
            style={{
              background: "rgba(255,185,30,.055)",
              border: "1px solid rgba(255,185,30,.14)",
              borderRadius: 12,
              padding: "12px 14px",
              marginBottom: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 22, height: 22, borderRadius: 8, background: "rgba(245,158,11,.13)", display: "flex", alignItems: "center", justifyContent: "center" }}>🔥</div>
              <div>
                <div style={{ fontSize: 13, color: T.txt2, fontWeight: 500 }}>Streak Master</div>
                <div style={{ fontSize: 11.5, color: T.mut }}>Learned 15 days straight</div>
                <div style={{ fontSize: 12, color: "#fbbf24", marginTop: 2, fontWeight: 600 }}>+500 XP</div>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
            <span style={{ fontSize: 11.5, color: T.mut }}>Next Reward</span>
            <span style={{ fontSize: 11.5, color: T.mut }}>75%</span>
          </div>

          <div style={{ height: 4, background: "rgba(255,255,255,.07)", borderRadius: 2 }}>
            <div
              style={{
                height: "100%",
                width: "75%",
                background: T.grad,
                borderRadius: 2,
                boxShadow: "0 0 10px rgba(99,102,241,.5)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Features row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5,1fr)",
          gap: 12,
          marginBottom: 13,
        }}
      >
        {[
          { title: "Infinite Potential", desc: "Limitless learning possibilities.", color: T.cyn },
          { title: "AI + Neural", desc: "Powered by next-gen AI systems.", color: T.vio },
          { title: "Learning Evolution", desc: "Personalized paths that evolve.", color: T.ind },
          { title: "Growth Progression", desc: "Track. Improve. Level up.", color: T.grn },
          { title: "Wisdom Insight", desc: "Deep insights for smart decisions.", color: T.ind },
        ].map((f, i) => (
          <div
            key={f.title}
            className="card"
            style={{
              padding: "18px 16px",
              textAlign: "center",
              animation: `fadeUp .5s ease ${0.58 + i * 0.06}s both`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
              <div style={{ width: 22, height: 22, borderRadius: 10, background: `rgba(255,255,255,.04)`, border: `1px solid ${f.color}33`, display: "flex", alignItems: "center", justifyContent: "center", color: f.color }}>✦</div>
            </div>
            <div style={{ fontFamily: T.fd, fontSize: 12.5, fontWeight: 600, color: T.txt, marginBottom: 5 }}>{f.title}</div>
            <div style={{ fontSize: 11, color: T.mut, lineHeight: 1.45 }}>{f.desc}</div>
          </div>
        ))}
      </div>

      {/* Ticker */}
      <div
        style={{
          display: "flex",
          gap: 22,
          padding: "12px 18px",
          background: "rgba(255,255,255,.018)",
          border: `1px solid ${T.bdr}`,
          borderRadius: 13,
          animation: "fadeIn .5s ease .72s both",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        {[
          { text: "ONYX News", color: T.cyn, dot: "●" },
          { text: "New Course: AI Agents Mastery", color: T.ind, dot: "✦" },
          { text: "Platform Update v2.1.0", color: T.vio, dot: "◐" },
          { text: "10K+ learners joined this week", color: T.blu, dot: "◍" },
        ].map((t) => (
          <div key={t.text} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11.5, color: T.mut }}>
            <span style={{ color: t.color }}>{t.dot}</span>
            {t.text}
          </div>
        ))}
      </div>
    </div>
  );
}


type LearningFlowKey = "lesson" | "practice" | "assessment" | "tutor" | "recommendations";

