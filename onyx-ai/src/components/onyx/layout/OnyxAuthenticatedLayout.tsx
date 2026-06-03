"use client";

import React from "react";
import { RequireOnyxAuth } from "@/components/onyx/auth/RequireOnyxAuth";
import { clearSession } from "@/lib/onyxAuthSession";
import { useRouter } from "next/navigation";

import { onyxCSS } from "@/components/onyx/cinematic/onyxStyles";
import { useOnyxFonts } from "@/components/onyx/cinematic/useOnyxFonts";

import NeuralEnergyCore from "@/components/landing/NeuralEnergyCore";
import { OnyxRouteSidebar } from "@/components/onyx/layout/OnyxRouteSidebar";

export type OnyxModuleKey =
  | "home"
  | "dashboard"
  | "tutor"
  | "courses"
  | "analytics"
  | "achievements"
  | "labs"
  | "community"
  | "profile"
  | "settings";

export default function OnyxAuthenticatedLayout({
  module,
  children,
}: {
  module: OnyxModuleKey;
  children: React.ReactNode;
}) {
  const router = useRouter();
  useOnyxFonts();

  return (
    <>
      <style>{onyxCSS}</style>
      <RequireOnyxAuth>
        {({ userName }) => (
            <div
              style={{
              background: "#04040e",
              display: "flex",
              minHeight: "100vh",
              overflowY: "auto",
              position: "relative",
              color: "#e2e8f0",
            }}
            >
            {/* Ambient atmospheric planes (reduces harsh boxed feeling) */}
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

            {/* Emotional orbit anchor */}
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
              <NeuralEnergyCore
                size={480}
                glow={"cyan"}
                intensity={module === "home" ? "high" : "med"}
              />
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

            <OnyxRouteSidebar
              module={module}
              userName={userName}
              onLogout={() => {
                clearSession();
                router.replace("/login");
              }}
            />

            <div
              style={{
                flex: 1,
                position: "relative",
                zIndex: 3,
              }}
            >
              {children}
            </div>
          </div>
        )}
      </RequireOnyxAuth>
    </>
  );
}

