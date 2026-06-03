"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";

import { Orb } from "@/components/onyx/cinematic/Orb";
import { T } from "@/components/onyx/cinematic/T";
import type { OnyxModuleKey } from "./OnyxAuthenticatedLayout";

const NAV: Array<{
  id: OnyxModuleKey;
  icon: string;
  label: string;
  path: string;
}> = [
  { id: "home", icon: "⌂", label: "Home", path: "/home" },
  { id: "dashboard", icon: "✶", label: "Dashboard", path: "/dashboard" },
  { id: "tutor", icon: "✦", label: "AI Tutor", path: "/tutor" },
  { id: "courses", icon: "⨁", label: "Courses", path: "/courses" },
  { id: "analytics", icon: "⌇", label: "Analytics", path: "/analytics" },
  {
    id: "achievements",
    icon: "✦",
    label: "Achievements",
    path: "/achievements",
  },
  { id: "labs", icon: "⧗", label: "Labs", path: "/labs" },
  { id: "community", icon: "⌁", label: "Community", path: "/community" },
];

const BOTTOM: Array<{ id: OnyxModuleKey; icon: string; label: string; path: string }> = [
  { id: "profile", icon: "◌", label: "Profile", path: "/profile" },
  { id: "settings", icon: "◈", label: "Settings", path: "/settings" },
];

export function OnyxRouteSidebar({
  module,
  userName,
  onLogout,
}: {
  module: OnyxModuleKey;
  userName: string;
  onLogout: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const initials = (userName || "N")[0].toUpperCase();

  // If user navigates directly (or deep-link), trust pathname over passed module.
  const resolvedModule: OnyxModuleKey = (() => {
    const hit = NAV.find((n) => n.path === pathname)?.id;
    if (hit) return hit;
    const hit2 = BOTTOM.find((n) => n.path === pathname)?.id;
    return hit2 ?? module;
  })();

  return (
    <div
      style={{
        width: 220,
        height: "100vh",
        background: "rgba(0,0,0,.38)",
        borderRight: `1px solid ${T.bdr}`,
        display: "flex",
        flexDirection: "column",
        padding: "22px 14px",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "0 6px",
          marginBottom: 30,
        }}
      >
        <Orb size={34} rings={false} float={false} />
        <div>
          <div
            style={{
              fontFamily: T.fd,
              fontSize: 17,
              fontWeight: 700,
              color: T.txt,
              letterSpacing: ".04em",
            }}
          >
            ONYX
          </div>
          <div
            style={{
              fontFamily: T.fb,
              fontSize: 10,
              color: T.mut,
              letterSpacing: ".12em",
              textTransform: "uppercase",
            }}
          >
            Future OS
          </div>
        </div>
      </div>

      <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
        {NAV.map(({ id, icon, label, path }) => {
          const active = resolvedModule === id;
          return (
            <div
              key={id}
              className={`ni${active ? " on" : ""}`}
              onClick={() => router.push(path)}
              style={{ cursor: "pointer" }}
            >
              <span style={{ fontSize: 14, opacity: active ? 1 : 0.65, minWidth: 16 }}>
                {icon}
              </span>
              {label}
            </div>
          );
        })}

        <div style={{ height: 1, background: T.bdr, margin: "8px 0" }} />

        {BOTTOM.map(({ id, icon, label, path }) => {
          const active = resolvedModule === id;
          return (
            <div
              key={id}
              className={`ni${active ? " on" : ""}`}
              onClick={() => router.push(path)}
              style={{ cursor: "pointer" }}
            >
              <span style={{ fontSize: 14, opacity: active ? 0.95 : 0.6, minWidth: 16 }}>
                {icon}
              </span>
              {label}
            </div>
          );
        })}
      </nav>

      <div
        style={{
          background: "rgba(99,102,241,.08)",
          border: "1px solid rgba(99,102,241,.18)",
          borderRadius: 14,
          padding: "14px 15px",
          marginTop: 8,
        }}
      >
        <div
          style={{
            fontFamily: T.fd,
            fontSize: 13,
            fontWeight: 600,
            color: "#a5b4fc",
            marginBottom: 4,
          }}
        >
          ⚡ ONYX PRO
        </div>
        <div
          style={{
            fontFamily: T.fb,
            fontSize: 12,
            color: T.mut,
            marginBottom: 10,
            lineHeight: 1.4,
          }}
        >
          Unlock everything. Go Infinite.
        </div>
        <button
          style={{
            background: T.grad,
            border: "none",
            borderRadius: 8,
            color: "#fff",
            cursor: "pointer",
            fontFamily: T.fd,
            fontSize: 12,
            fontWeight: 600,
            padding: "8px 14px",
            width: "100%",
          }}
          onClick={() => router.push("/settings")}
        >
          Upgrade
        </button>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginTop: 12,
          padding: "6px 8px",
          cursor: "pointer",
        }}
        onClick={onLogout}
      >
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: T.grad,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: T.fd,
            fontSize: 13,
            fontWeight: 700,
            color: "#fff",
            flexShrink: 0,
          }}
        >
          {initials}
        </div>
        <div>
          <div
            style={{
              fontFamily: T.fb,
              fontSize: 12,
              color: T.txt2,
              fontWeight: 500,
            }}
          >
            {userName || "Neural"}
          </div>
          <div style={{ fontFamily: T.fb, fontSize: 10, color: T.mut }}>
            Level 24 · Sign out
          </div>
        </div>
      </div>
    </div>
  );
}

