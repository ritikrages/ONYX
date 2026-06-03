"use client";

import React from "react";
import { LenisProvider } from "@/components/layout/lenis-provider";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <LenisProvider>{children}</LenisProvider>;
}

