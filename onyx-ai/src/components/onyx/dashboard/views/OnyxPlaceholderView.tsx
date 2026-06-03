"use client";

import React from "react";
import { Orb } from "@/components/onyx/cinematic/Orb";
import { T } from "@/components/onyx/cinematic/T";

export function OnyxPlaceholderView({ label }: { label: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100vh", fontFamily: T.fb }}>
      <Orb size={80} rings={false} />
      <div style={{ fontFamily: T.fd, fontSize: 22, fontWeight: 600, color: T.txt, marginTop: 24 }}>{label}</div>
      <div style={{ fontSize: 14, color: T.mut, marginTop: 8 }}>Coming in the next iteration of ONYX</div>
    </div>
  );
}

