"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthScreen } from "@/components/onyx/auth/AuthScreen";
import { OnyxOnboardScreen } from "@/components/onyx/auth/OnyxOnboardScreen";
import { useOnyxFonts } from "@/components/onyx/cinematic/useOnyxFonts";
import { onyxCSS } from "@/components/onyx/cinematic/onyxStyles";
import { writeAuthedSession } from "@/lib/onyxAuthSession";

export default function LoginPage() {
  useOnyxFonts();
  const router = useRouter();

  const [phase, setPhase] = useState<"auth" | "onboard">("auth");
  const [initialUserName, setInitialUserName] = useState<string | undefined>(undefined);

  return (
    <>
      <style>{onyxCSS}</style>
      {phase === "auth" && (
        <AuthScreen
          onContinue={(payload) => {
            if (payload.userName) setInitialUserName(payload.userName);
            setPhase("onboard");
          }}
        />
      )}
      {phase === "onboard" && (
        <OnyxOnboardScreen
          initialUserName={initialUserName}
          onDone={(userName) => {
            writeAuthedSession(userName);
            router.push("/home");
          }}
        />
      )}
    </>
  );
}

