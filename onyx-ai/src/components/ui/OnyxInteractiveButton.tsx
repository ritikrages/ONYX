"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

type Props = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  "aria-label"?: string;
};

const variantClass = {
  primary:
    "border-cyan-300/20 bg-cyan-300/10 text-white shadow-[0_0_34px_rgba(34,211,238,0.16)] hover:bg-cyan-300/14",
  secondary:
    "border-white/10 bg-white/7 text-white/88 shadow-[0_0_24px_rgba(255,255,255,0.05)] hover:bg-white/11",
  ghost:
    "border-white/10 bg-black/20 text-white/78 hover:bg-white/8 hover:text-white",
};

export default function OnyxInteractiveButton({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  type = "button",
  disabled,
  "aria-label": ariaLabel,
}: Props) {
  const content = (
    <>
      <motion.span
        aria-hidden
        className="absolute inset-0 rounded-full opacity-0"
        whileHover={{ opacity: 1 }}
        style={{
          background:
            "radial-gradient(180px circle at 25% 0%, rgba(34,211,238,0.26), transparent 58%), radial-gradient(180px circle at 80% 0%, rgba(167,139,250,0.2), transparent 58%)",
        }}
      />
      <motion.span
        aria-hidden
        className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/20 opacity-0"
        whileTap={{ opacity: [0.8, 0], scale: [0.3, 2.5] }}
        transition={{ duration: 0.45 }}
      />
      <span className="relative inline-flex items-center justify-center gap-2">{children}</span>
    </>
  );

  const classes = cn(
    "relative inline-flex h-11 items-center justify-center overflow-hidden rounded-full border px-5 text-sm font-semibold backdrop-blur transition-colors disabled:cursor-not-allowed disabled:opacity-50",
    variantClass[variant],
    className
  );

  if (href) {
    return (
      <motion.div whileHover={{ y: -2, scale: 1.01 }} whileTap={{ scale: 0.97 }}>
        <Link href={href} className={classes} aria-label={ariaLabel}>
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
      whileHover={disabled ? undefined : { y: -2, scale: 1.01 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      {content}
    </motion.button>
  );
}
