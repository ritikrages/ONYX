"use client";

import React from "react";

// Prevent ESLint "setState in effect" false-positive; this component is client-only.

import { useRouter } from "next/navigation";
import { readSession } from "@/lib/onyxAuthSession";

type RequireOnyxAuthProps = {
  children: (ctx: { userName: string }) => React.ReactNode;
};

export function RequireOnyxAuth({ children }: RequireOnyxAuthProps) {
  const router = useRouter();

  // Hydration-safe guard:
  // Keep the initial server->client HTML stable by always rendering
  // the same loading shell first, then reading session on the next tick.

  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    // Keep this component hydration-safe without triggering lint warnings.
    // Flip to ready on the next animation frame.
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const s = readSession();

  React.useEffect(() => {
    if (!ready) return;
    if (!s.isAuthed) {
      router.replace("/login");
    }
  }, [ready, router, s.isAuthed]);

  if (!ready) {
    return <div className="min-h-screen bg-[#04040e]" />;
  }

  if (!s.isAuthed) {
    return <div className="min-h-screen bg-[#04040e]" />;
  }

  return <>{children({ userName: s.userName })}</>;
}


