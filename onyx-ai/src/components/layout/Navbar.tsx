"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, animate, useSpring } from "framer-motion";
import { Menu } from "lucide-react";
import { OnyxWordmark, OnyxUIIcon } from "@/components/ui/OnyxLogo";
import { cn } from "@/utils/cn";

const navItems = [
  { key: "discover", label: "Discover", icon: "discover" as const },
  { key: "tutor", label: "Tutor", icon: "tutor" as const },
  { key: "courses", label: "Courses", icon: "courses" as const },
  { key: "analytics", label: "Analytics", icon: "analytics" as const },
  { key: "insights", label: "Insights", icon: "insights" as const },
];

export default function Navbar() {
  const { scrollY } = useScroll();

  const [mobileOpen, setMobileOpen] = useState(false);

  // Premium OS-grade hide/reveal state
  // (internal) scroll state reserved for future use
  const [isHidden, setIsHidden] = useState(false);

  const [hasScrolled, setHasScrolled] = useState(false);
  const scrolled = hasScrolled;


  // translateY value used by Framer Motion animate()
  const navY = useSpring(0);




  // Hide/show range (keeps stable layout: content already padded)
  const NAV_HIDE_PX = 96;

  const lastScrollY = useRef(0);
  const direction = useRef<"up" | "down">("up");


  // Precision: avoid jitter on micro-scrolls
  const THRESHOLD_PX = 10;


  useMotionValueEvent(scrollY, "change", (latest) => {

    const currentY = latest;
    const delta = currentY - lastScrollY.current;

    const nextHasScrolled = currentY > 12;
    if (nextHasScrolled !== hasScrolled) setHasScrolled(nextHasScrolled);

    // If mobile menu open, keep nav visible
    if (mobileOpen) {
      lastScrollY.current = currentY;
      return;
    }

    if (Math.abs(delta) < THRESHOLD_PX) {
      lastScrollY.current = currentY;
      return;
    }

    const nextDir: "up" | "down" = delta > 0 ? "down" : "up";
    direction.current = nextDir;

    if (currentY <= 8) {
      // top of page
      animate(navY, 0, { type: "spring", stiffness: 320, damping: 38 });

    } else if (nextDir === "down") {
      animate(navY, -NAV_HIDE_PX, { type: "spring", stiffness: 320, damping: 36 });
      setIsHidden(true);
    } else {
      animate(navY, 0, { type: "spring", stiffness: 320, damping: 34 });
      setIsHidden(false);
    }

    lastScrollY.current = currentY;
  });


  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-999 pointer-events-auto"
      style={{ y: navY }}
      animate={{
        opacity: isHidden ? 0.92 : 1,
      }}
      transition={{
        duration: 0.35,
        ease: "easeOut",
      }}
    >
      <div
        className={cn(
          "mx-auto w-[calc(100%-24px)] max-w-6xl rounded-[22px] border",
          "transition-[background-color,backdrop-filter] duration-300",
          "transition-colors duration-300",
          scrolled
            ? "bg-black/40/80 border-white/12 backdrop-blur-[14px]"
            : "bg-black/20/70 border-white/10 backdrop-blur-md"
        )}
      >
        <div className="relative overflow-hidden rounded-[22px]">
          <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_-10%,rgba(34,211,238,0.20),transparent_45%),radial-gradient(900px_circle_at_80%_0%,rgba(167,139,250,0.16),transparent_55%)]" />
          <div className="absolute inset-0 backdrop-blur-[14px]" />
          <div className="relative flex flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <OnyxWordmark />
            </div>

            <nav className="hidden lg:flex items-center gap-3">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href="#"
                  className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-black/20 px-4 py-3 text-white/70 transition hover:border-white/20 hover:text-white/95"
                >
                  <OnyxUIIcon variant={item.icon} size={34} className="!rounded-full border-none bg-transparent p-0 text-white/75" />
                  <span className="hidden xl:inline-flex text-sm font-medium uppercase tracking-[0.18em]">
                    {item.label}
                  </span>
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="#"
                className={cn(
                  "hidden sm:inline-flex h-11 items-center justify-center rounded-full",
                  "px-5 text-sm font-semibold",
                  "bg-linear-to-r from-cyan-300/20 via-purple-300/15 to-fuchsia-300/15",
                  "border border-white/12",
                  "text-white/90",
                  "shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_0_38px_rgba(34,211,238,0.14)]",
                  "hover:from-cyan-300/30 hover:to-fuchsia-300/22 transition-all duration-300",
                  "backdrop-blur"
                )}
              >
                Enter Academy
              </a>

              <button
                className="md:hidden inline-flex items-center justify-center h-11 w-11 rounded-full border border-white/12 bg-white/5"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5 text-white/85" />
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div className="relative md:hidden px-4 pb-4">
              <div className="rounded-2xl border border-white/10 bg-black/30 backdrop-blur-xl p-3">
                <div className="grid gap-2">
                  {navItems.map((it) => (
                    <a
                      key={it.key}
                      href="#"
                      className="px-3 py-2 rounded-xl hover:bg-white/5 text-white/80 hover:text-white/95 transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      {it.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.header>
  );
}

