"use client";

import React, { useMemo, useState } from "react";
import { T } from "@/components/onyx/cinematic/T";
import { Orb } from "@/components/onyx/cinematic/Orb";

export function OnyxOnboardScreen({
  initialUserName,
  onDone,
}: {
  initialUserName?: string;
  onDone: (userName: string) => void;
}) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState(initialUserName || "");
  const [goals, setGoals] = useState<string[]>([]);
  const [subs, setSubs] = useState<string[]>([]);

  const goalOpts = useMemo(
    () => [
      ["academic", "🎓", "Academic Excellence"],
      ["career", "🚀", "Career Growth"],
      ["skill", "⚡", "Skill Mastery"],
      ["curious", "∞", "Pure Curiosity"],
    ] as const,
    []
  );

  const subOpts = useMemo(
    () => [
      "Mathematics",
      "Physics",
      "Computer Science",
      "Biology",
      "Chemistry",
      "History",
      "Literature",
      "Economics",
      "Philosophy",
      "Languages",
    ],
    []
  );

  const tog = (arr: string[], set: React.Dispatch<React.SetStateAction<string[]>>, v: string) =>
    set((p) => (p.includes(v) ? p.filter((x) => x !== v) : [...p, v]));

  const next = () => (step < 2 ? setStep((s) => s + 1) : onDone(name));

  return (
    <div
      style={{
        background: T.bg,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 40,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(ellipse,rgba(99,102,241,.06) 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ display: "flex", gap: 8, marginBottom: 48 }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: i === step ? 32 : 8,
              height: 8,
              borderRadius: 4,
              background: i <= step ? T.ind : "rgba(255,255,255,.1)",
              transition: "all .3s",
            }}
          />
        ))}
      </div>

      <div key={step} style={{ width: "100%", maxWidth: 520, animation: "fadeUp .4s ease" }}>
        {step === 0 && (
          <>
            <div style={{ textAlign: "center", marginBottom: 30 }}>
              <Orb size={80} rings={false} float={false} />
            </div>
            <h2
              style={{
                fontFamily: T.fd,
                fontSize: 34,
                fontWeight: 700,
                color: T.txt,
                textAlign: "center",
                marginBottom: 8,
                letterSpacing: "-.02em",
              }}
            >
              Welcome to ONYX
            </h2>
            <p
              style={{
                fontFamily: T.fb,
                fontSize: 16,
                color: T.txt2,
                textAlign: "center",
                marginBottom: 32,
              }}
            >
              Let&apos;s personalize your intelligence environment.
            </p>
            <label
              style={{
                fontFamily: T.fb,
                fontSize: 12,
                color: T.mut,
                letterSpacing: ".08em",
                textTransform: "uppercase",
                display: "block",
                marginBottom: 10,
              }}
            >
              Your name
            </label>
            <input
              className="inp"
              placeholder="What should ONYX call you?"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />
          </>
        )}

        {step === 1 && (
          <>
            <h2
              style={{
                fontFamily: T.fd,
                fontSize: 34,
                fontWeight: 700,
                color: T.txt,
                marginBottom: 8,
                letterSpacing: "-.02em",
              }}
            >
              What drives you?
            </h2>
            <p style={{ fontFamily: T.fb, fontSize: 15, color: T.txt2, marginBottom: 28 }}>
              ONYX will shape your learning environment around your goals.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {goalOpts.map(([id, ico, lbl]) => {
                const on = goals.includes(id);
                return (
                  <div
                    key={id}
                    onClick={() => tog(goals, setGoals, id)}
                    style={{
                      background: on ? "rgba(99,102,241,.15)" : "rgba(255,255,255,.03)",
                      border: `1px solid ${on ? "rgba(99,102,241,.4)" : T.bdr}`,
                      borderRadius: 16,
                      cursor: "pointer",
                      padding: "20px 18px",
                      transition: "all .2s",
                    }}
                  >
                    <div style={{ fontSize: 26, marginBottom: 10 }}>{ico}</div>
                    <div
                      style={{
                        fontFamily: T.fb,
                        fontSize: 14,
                        color: on ? "#a5b4fc" : T.txt2,
                        fontWeight: on ? 500 : 400,
                      }}
                    >
                      {lbl}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2
              style={{
                fontFamily: T.fd,
                fontSize: 34,
                fontWeight: 700,
                color: T.txt,
                marginBottom: 8,
                letterSpacing: "-.02em",
              }}
            >
              Your domains?
            </h2>
            <p style={{ fontFamily: T.fb, fontSize: 15, color: T.txt2, marginBottom: 28 }}>
              Select the fields you want to master.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {subOpts.map((s) => {
                const on = subs.includes(s);
                return (
                  <div
                    key={s}
                    onClick={() => tog(subs, setSubs, s)}
                    style={{
                      background: on ? "rgba(99,102,241,.18)" : "rgba(255,255,255,.04)",
                      border: `1px solid ${on ? "rgba(99,102,241,.45)" : T.bdr}`,
                      borderRadius: 100,
                      color: on ? "#a5b4fc" : T.txt2,
                      cursor: "pointer",
                      fontFamily: T.fb,
                      fontSize: 13,
                      padding: "8px 18px",
                      transition: "all .2s",
                      fontWeight: on ? 500 : 400,
                    }}
                  >
                    {s}
                  </div>
                );
              })}
            </div>
          </>
        )}

        <button
          className="pbtn"
          onClick={next}
          style={{ marginTop: 36, opacity: step === 0 && !name ? 0.45 : 1 }}
        >
          {step === 2 ? "Enter ONYX →" : "Continue →"}
        </button>
      </div>
    </div>
  );
}

