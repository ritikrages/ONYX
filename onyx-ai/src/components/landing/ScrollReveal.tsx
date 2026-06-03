"use client";

import React from "react";
import { motion, type MotionProps } from "framer-motion";

export default function ScrollReveal({
  children,
  className,
  delay = 0,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
} & Omit<MotionProps, "children">) {
  return (
    <motion.div
      className={className}
      // Blur on scroll is expensive; keep the cinematic feel via opacity + transform only.
      initial={{ opacity: 0, y: 14, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay }}
      {...props}
    >
      {children}
    </motion.div>

  );
}

