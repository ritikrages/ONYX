"use client";

import React, { useState } from "react";
import { OnyxSidebar } from "@/components/onyx/layout/OnyxSidebar";
import { OnyxHomeView } from "@/components/onyx/dashboard/views/OnyxHomeView";
import { OnyxTutorView } from "@/components/onyx/dashboard/views/OnyxTutorView";
import { OnyxAnalyticsView } from "@/components/onyx/dashboard/views/OnyxAnalyticsView";
import { OnyxAchievementsView } from "@/components/onyx/dashboard/views/OnyxAchievementsView";
import { OnyxPlaceholderView } from "@/components/onyx/dashboard/views/OnyxPlaceholderView";
import NeuralEnergyCore from "@/components/landing/NeuralEnergyCore";

export function OnyxAppShell({
  userName,
  onLogout,
}: {
  userName: string;
  onLogout: () => void;
}) {
  const [view, setView] = useState<
    "home" | "tutor" | "analytics" | "achievements" | string
  >("home");

  const content = () => {
    switch (view) {
      case "home":
        return <OnyxHomeView setView={setView} userName={userName} />;
      case "tutor":
        return <OnyxTutorView />;
      case "analytics":
        return <OnyxAnalyticsView />;
      case "achievements":
        return <OnyxAchievementsView />;
      default:
        return <OnyxPlaceholderView label={view.charAt(0).toUpperCase() + view.slice(1)} />;
    }
  };

  return (
    <div
      style={{
        background: "#04040e",
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Ambient atmospheric planes (keeps cards from feeling "on top") */}
      <div
        style={{
          position: "absolute",
          left: 220,
          right: 0,
          top: 0,
          bottom: 0,
          background:
            "radial-gradient(1200px circle at 38% 20%, rgba(34,211,238,0.08), transparent 55%), radial-gradient(1000px circle at 65% 45%, rgba(167,139,250,0.06), transparent 58%), radial-gradient(900px circle at 50% 85%, rgba(244,114,182,0.035), transparent 60%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Emotional orbit anchor (integrated background, not a widget) */}
      <div
        style={{
          position: "absolute",
          left: 220,
          top: "50%",
          transform: "translateY(-50%)",
          width: 620,
          height: 620,
          display: "grid",
          placeItems: "center",
          pointerEvents: "none",
          zIndex: 1,
          opacity: 0.95,
          filter: "saturate(1.02)",
        }}
      >
        <NeuralEnergyCore size={480} glow="cyan" intensity={view === "home" ? "high" : "med"} />
      </div>

      {/* Slight stage illumination tied to orbit */}
      <div
        style={{
          position: "absolute",
          left: 220,
          top: "calc(50% + 210px)",
          width: 720,
          height: 360,
          transform: "translateX(-10px)",
          borderRadius: 999,
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(34,211,238,0.10), transparent 65%)",
          pointerEvents: "none",
          zIndex: 2,
          opacity: 0.75,
        }}
      />

      <OnyxSidebar view={view} setView={setView} userName={userName} onLogout={onLogout} />

      <div key={view} style={{ flex: 1, overflow: "hidden", animation: "fadeIn .22s ease", position: "relative", zIndex: 3 }}>
        {content()}
      </div>
    </div>
  );
}

