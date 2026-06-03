"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  BookOpen,
  BrainCircuit,
  Compass,
  Menu,
  Settings,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { cn } from "@/utils/cn";

const items = [
  { href: "/discover", label: "Discover", icon: Compass },
  { href: "/tutor", label: "Tutor", icon: BrainCircuit },
  { href: "/courses", label: "Courses", icon: BookOpen },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/workspace", label: "Workspace", icon: Sparkles },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
];

function isActive(pathname: string, href: string) {
  if (href === "/discover") return pathname === "/" || pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <div className="hidden md:block fixed left-6 top-24 z-40">
        <div className="relative flex h-[calc(100vh-120px)] w-[96px] flex-col items-center overflow-visible rounded-[28px] border border-white/10 bg-black/25 shadow-[0_20px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-8 left-1/2 h-[180px] w-[180px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(34,211,238,0.16),transparent_65%)]" />
            <div className="absolute top-28 left-1/2 h-[210px] w-[210px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_60%,rgba(167,139,250,0.14),transparent_65%)]" />
          </div>

          <Link href="/" className="relative mt-4 flex h-12 w-12 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.55),transparent_55%),radial-gradient(circle_at_70%_60%,rgba(167,139,250,0.35),transparent_60%)] opacity-80" />
            <Sparkles className="relative h-5 w-5 text-cyan-300" />
          </Link>

          <div className="mt-6 flex-1 w-full px-2">
            <div className="grid gap-3">
              {items.map((it) => {
                const Icon = it.icon;
                const active = isActive(pathname, it.href);

                return (
                  <motion.div
                    key={it.href}
                    className="relative mx-auto"
                    whileHover={{ x: 3, scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  >
                    {active && (
                      <motion.span
                        layoutId="sidebar-active"
                        className="absolute -left-4 top-1/2 h-8 w-1 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.72)]"
                      />
                    )}
                    <Link
                      href={it.href}
                      aria-label={it.label}
                      className={cn(
                        "group relative flex h-14 w-14 items-center justify-center overflow-visible rounded-3xl border text-white/78 transition-all",
                        active
                          ? "border-cyan-300/25 bg-cyan-300/12 text-cyan-100 shadow-[0_0_28px_rgba(34,211,238,0.20)]"
                          : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10 hover:text-white"
                      )}
                    >
                      <Icon className="h-6 w-6" />
                      {active && (
                        <motion.span
                          aria-hidden
                          className="absolute inset-0 rounded-3xl border border-cyan-200/20"
                          animate={{ opacity: [0.25, 0.8, 0.25], scale: [1, 1.1, 1] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                        />
                      )}
                      <span className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/10 bg-black/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/72 opacity-0 shadow-[0_10px_40px_rgba(0,0,0,0.45)] transition-opacity duration-200 group-hover:opacity-100">
                        {it.label}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="w-full px-3 pb-4">
            <Link
              href="/tutor"
              className="flex h-12 w-full items-center justify-center rounded-[20px] border border-cyan-300/20 bg-cyan-300/10 text-[12px] font-semibold text-cyan-100 transition hover:bg-cyan-300/15"
            >
              Tutor
            </Link>
          </div>
        </div>
      </div>

      <div className="md:hidden fixed left-4 top-24 z-40">
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="grid h-12 w-12 place-items-center rounded-2xl border border-white/12 bg-white/5 text-white/80 backdrop-blur-xl"
          aria-label="Open neural navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, x: -14, filter: "blur(10px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -14, filter: "blur(10px)" }}
              className="mt-3 w-[280px] rounded-[26px] border border-white/10 bg-black/35 p-3 shadow-[0_20px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            >
              <div className="flex items-center justify-between px-2 py-2">
                <div className="text-sm font-semibold text-white/90">Neural rail</div>
                <button
                  className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5 text-white/80"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close neural navigation"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-2 px-2 pb-2">
                {items.map((it) => {
                  const Icon = it.icon;
                  const active = isActive(pathname, it.href);

                  return (
                    <Link
                      key={it.href}
                      href={it.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-2xl border px-3 py-3 transition-colors",
                        active
                          ? "border-cyan-300/20 bg-cyan-300/10 text-cyan-100"
                          : "border-white/10 bg-white/5 text-white/78 hover:bg-white/8"
                      )}
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-sm font-medium">{it.label}</span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
