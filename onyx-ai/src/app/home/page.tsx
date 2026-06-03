"use client";

import React from "react";
import { RequireOnyxAuth } from "@/components/onyx/auth/RequireOnyxAuth";
import ONYXDashboardFoundation from "@/components/onyx/views/onyx-dashboard-foundation/ONYXDashboardFoundation";

export default function HomePage() {
  return (
    <RequireOnyxAuth>
      {() => <ONYXDashboardFoundation />}
    </RequireOnyxAuth>
  );
}

