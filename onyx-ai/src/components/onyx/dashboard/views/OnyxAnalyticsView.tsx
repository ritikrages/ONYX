"use client";

import React from "react";
import { T } from "@/components/onyx/cinematic/T";

export function OnyxAnalyticsView() {
  const bars = [38, 55, 47, 72, 66, 88, 80];
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const mx = Math.max(...bars);

  const subjects: Array<[string, number, string]> = [
    ["Mathematics", 84, T.ind],
    ["Physics", 67, T.vio],
    ["Computer Science", 93, T.cyn],
    ["History", 49, T.blu],
    ["Philosophy", 38, "#ec4899"],
  ];

  return (
    <div style={{ padding: "30px 34px", overflowY: "auto", height: "100vh", fontFamily: T.fb }}>
      <div style={{ marginBottom: 26, animation: "fadeUp .4s ease" }}>
        <div style={{ fontSize: 12, color: T.mut, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 4 }}>Intelligence Report</div>
        <h1 style={{ fontFamily: T.fd, fontSize: 30, fontWeight: 700, color: T.txt, letterSpacing: "-.02em" }}>Learning Analytics</h1>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 13, marginBottom: 14 }}>
        {[["12,540", "Total XP", "+12.5% this week"], ["15", "Day Streak", "Personal best"], ["47", "Sessions", "This month"], ["89h", "Learning Time", "All time"]].map(([v, l, s]) => (
          <div key={l as string} className="card" style={{ padding: "18px 20px", animation: "fadeUp .5s ease .3s backwards" }}>
            <div style={{ fontSize: 11, color: T.mut, marginBottom: 5, letterSpacing: ".05em" }}>{l}</div>
            <div style={{ fontFamily: T.fd, fontSize: 26, fontWeight: 700, color: T.txt, marginBottom: 3 }}>{v}</div>
            <div style={{ fontSize: 11, color: T.mut }}>{s}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: "22px 26px", marginBottom: 14, animation: "fadeUp .5s ease .3s backwards" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
          <div style={{ fontFamily: T.fd, fontSize: 15, fontWeight: 600, color: T.txt }}>Weekly Progress</div>
          <div style={{ fontSize: 11, color: T.mut, background: "rgba(255,255,255,.05)", border: `1px solid ${T.bdr}`, borderRadius: 6, padding: "3px 10px" }}>Last 7 days</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 110 }}>
          {bars.map((v, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, height: "100%", justifyContent: "flex-end" }}>
              <div style={{ width: "100%", height: `${(v / mx) * 100}%`, background: i === 5 ? T.grad : "rgba(99,102,241,.22)", borderRadius: "4px 4px 0 0", border: i === 5 ? "none" : "1px solid rgba(99,102,241,.2)", transition: "height .8s ease" }} />
              <span style={{ fontSize: 11, color: T.mut }}>{days[i]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ padding: "22px 26px", animation: "fadeUp .5s ease .4s backwards" }}>
        <div style={{ fontFamily: T.fd, fontSize: 15, fontWeight: 600, color: T.txt, marginBottom: 20 }}>Subject Mastery</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {subjects.map(([name, pct, color]) => (
            <div key={name}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 14, color: T.txt2 }}>{name}</span>
                <span style={{ fontFamily: T.fd, fontSize: 14, fontWeight: 600, color: T.txt }}>{pct}%</span>
              </div>
              <div style={{ height: 5, background: "rgba(255,255,255,.06)", borderRadius: 3 }}>
                <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 3, boxShadow: `0 0 8px ${color}55` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

