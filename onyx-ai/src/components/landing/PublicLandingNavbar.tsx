"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { OnyxMark } from "@/components/ui/OnyxLogo";
import OnyxInteractiveButton from "@/components/ui/OnyxInteractiveButton";

export default function PublicLandingNavbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-0 right-0 top-0 z-50 pointer-events-none"
    >
      <div className="pointer-events-auto mx-auto w-[calc(100%-20px)] max-w-6xl rounded-[18px] border border-white/10 bg-black/20 backdrop-blur-md">
        <div className="relative overflow-hidden rounded-[18px]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(34,211,238,0.12),transparent_50%),radial-gradient(circle_at_85%_50%,rgba(167,139,250,0.08),transparent_65%)]" />
          <div className="relative flex items-center justify-between gap-3 px-4 py-2 sm:px-5">
            <Link href="/" className="flex items-center gap-2.5">
              <OnyxMark size={38} variant="navbar" />
              <div className="leading-tight">
                <div className="text-sm font-semibold uppercase tracking-[0.3em] text-white/95">ONYX</div>
                <div className="text-[9px] uppercase tracking-[0.28em] text-white/55">Cinematic AI OS</div>
              </div>
            </Link>

            <div className="flex items-center gap-2">
              <OnyxInteractiveButton href="/login" className="h-10 px-4">
                Enter ONYX
              </OnyxInteractiveButton>
              <Link
                href="#showcase"
                className="hidden sm:inline-flex h-10 items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 text-sm font-semibold text-white/80 hover:bg-white/10 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}

