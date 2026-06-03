"use client";

import React from "react";

export function Orb({ size = 200, float = true, rings = true }: { size?: number; float?: boolean; rings?: boolean }) {
  const s = size;

  return (
    <div style={{ position: "relative", width: s, height: s, animation: float ? "float 6s ease-in-out infinite" : "none" }}>
      {rings &&
        [0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: s * 0.85,
              height: s * 0.85,
              borderRadius: "50%",
              border: "1px solid rgba(99,102,241,.2)",
              animation: `ringOut 3s ease-out ${i}s infinite`,
              pointerEvents: "none",
            }}
          />
        ))}

      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: s * 1.9,
          height: s * 1.9,
          borderRadius: "50%",
          background: "radial-gradient(ellipse,rgba(99,102,241,.16) 0%,rgba(59,130,246,.05) 50%,transparent 70%)",
          animation: "glowPulse 4s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: s,
          height: s,
          borderRadius: "50%",
          background: "radial-gradient(ellipse at 30% 28%,rgba(55,70,170,.9) 0%,rgba(10,10,44,.97) 45%,rgba(4,4,18,1) 100%)",
          boxShadow: `0 0 ${s * 0.18}px rgba(59,130,246,.5),0 0 ${s * 0.55}px rgba(99,102,241,.16),0 ${s * 0.12}px ${s * 0.28}px rgba(0,0,0,.9),inset 0 ${s * 0.06}px ${s * 0.12}px rgba(80,120,220,.1)`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "11%",
            left: "16%",
            width: "42%",
            height: "30%",
            background: "radial-gradient(ellipse,rgba(180,200,255,.15) 0%,transparent 65%)",
            borderRadius: "50%",
          }}
        />
        <div style={{ position: "absolute", inset: 0, animation: "orbSpin 12s linear infinite" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(45deg,transparent 30%,rgba(100,180,255,.55) 50%,transparent 70%)",
              borderRadius: "50%",
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            background: "radial-gradient(ellipse at 72% 80%,rgba(60,100,220,.12) 0%,transparent 50%)",
          }}
        />
      </div>
    </div>
  );
}

