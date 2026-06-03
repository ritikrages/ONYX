"use client";

import React from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import AnimatedBackground from "@/components/scene/AnimatedBackground";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="relative min-h-screen">
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{ transform: "translateZ(0)" }}
      >
        <AnimatedBackground intensity={1} subtleParallax />
      </div>

      <Navbar />
      <Sidebar />

      <motion.main
        key={pathname}
        className="relative pt-24 md:pt-27 md:pl-42.5 overflow-x-hidden will-change-scroll"
        initial={{ opacity: 0, y: 12, filter: "blur(12px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -8, filter: "blur(8px)" }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.main>
    </div>
  );
}
