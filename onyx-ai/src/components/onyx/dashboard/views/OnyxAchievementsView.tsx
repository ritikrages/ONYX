"use client";

import React from "react";
import { T } from "@/components/onyx/cinematic/T";

export function OnyxAchievementsView() {
  const list: Array<[string, string, string, number, boolean]> = [
    ["🔥", "Streak Master", "Learned for 15 days straight", 500, true],
    ["⚡", "Speed Learner", "3 courses in one week", 300, true],
    ["🎯", "Precision Scholar", "95%+ accuracy × 10", 750, true],
    ["∞", "Infinite Explorer", "Study 10 different subjects", 1000, false],
    ["◆", "Neural Master", "Reach Level 50", 2000, false],
    ["✦", "AI Collaborator", "100 AI Tutor sessions", 1500, false],
  ];

  return (
    <div style={{ padding: "30px 34px", overflowY: "auto", height: "100vh", fontFamily: T.fb }}>
      <div style={{ marginBottom: 26, animation: "fadeUp .4s ease" }}>
        <div style={{ fontSize: 12, color: T.mut, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 4 }}>Milestone System</div>
        <h1 style={{ fontFamily: T.fd, fontSize: 30, fontWeight: 700, color: T.txt, letterSpacing: "-.02em" }}>Achievements</h1>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 13 }}>
        {list.map(([ico, title, desc, xp, unlocked], i) => (
          <div
            key={title}
            className="card"
            style={{
              padding: "20px 20px",
              opacity: unlocked ? 1 : 0.48,
              position: "relative",
              overflow: "hidden",
              animation: `fadeUp .5s ease ${i * 0.06}s backwards`,
            }}
          >
            {unlocked && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: 60,
                  height: 60,
                  background: "radial-gradient(ellipse at top right,rgba(99,102,241,.12) 0%,transparent 70%)",
                }}
              />
            )}
            <div style={{ fontSize: 30, marginBottom: 10 }}>{ico}</div>
            <div style={{ fontFamily: T.fd, fontSize: 15, fontWeight: 600, color: T.txt, marginBottom: 5 }}>{title}</div>
            <div style={{ fontSize: 13, color: T.txt2, lineHeight: 1.4, marginBottom: 12 }}>{desc}</div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "rgba(99,102,241,.1)", border: "1px solid rgba(99,102,241,.2)", borderRadius: 100, padding: "4px 10px" }}>
              <span style={{ fontFamily: T.fd, fontSize: 12, fontWeight: 600, color: "#a5b4fc" }}>+{xp} XP</span>
            </div>
            {!unlocked && <div style={{ position: "absolute", top: 14, right: 14, fontSize: 14, color: T.mut }}>🔒</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

