"use client";

import React, { useId } from "react";
import { motion, type Transition } from "framer-motion";
import { cn } from "@/utils/cn";

const iconVariants = {
  discover: (
    <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M34 72c10-8 16-20 16-32" />
      <path d="M86 48c0 18-14 32-32 32s-32-14-32-32 14-32 32-32 32 14 32 32Z" opacity="0.18" />
      <path d="M60 32v12" />
      <path d="M60 76v8" />
      <circle cx="60" cy="60" r="10" fill="currentColor" opacity="0.16" />
    </g>
  ),
  tutor: (
    <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="60" cy="60" r="18" fill="currentColor" opacity="0.12" />
      <path d="M60 40v-8" />
      <path d="M60 88v-8" />
      <path d="M40 60h-8" />
      <path d="M88 60h-8" />
      <path d="M70 46l12-12" />
      <path d="M50 74l-12 12" />
    </g>
  ),
  courses: (
    <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="30" y="34" width="60" height="16" rx="6" fill="currentColor" opacity="0.14" />
      <rect x="30" y="54" width="60" height="16" rx="6" fill="currentColor" opacity="0.14" />
      <path d="M38 42h44" />
      <path d="M38 62h44" />
      <circle cx="42" cy="64" r="2.5" />
      <circle cx="42" cy="44" r="2.5" />
    </g>
  ),
  analytics: (
    <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M32 84V44c0-4 3-7 7-7h42c4 0 7 3 7 7v40" fill="currentColor" opacity="0.08" />
      <path d="M40 74V54" />
      <path d="M56 74V48" />
      <path d="M72 74V62" />
      <path d="M88 74V58" />
    </g>
  ),
  insights: (
    <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 60c12-18 24-26 36-26s24 8 36 26c-12 18-24 26-36 26s-24-8-36-26Z" fill="currentColor" opacity="0.1" />
      <circle cx="60" cy="60" r="12" />
      <path d="M60 60l16-16" />
    </g>
  ),
};

type OnyxMarkVariant = "default" | "navbar" | "hero" | "loading";

const neuralParticles = [
  { x: 15, y: 22, size: 1.4, delay: 0.1, duration: 4.8 },
  { x: 84, y: 18, size: 1.1, delay: 0.6, duration: 5.4 },
  { x: 92, y: 58, size: 1.5, delay: 1.1, duration: 4.9 },
  { x: 76, y: 88, size: 1.2, delay: 0.3, duration: 5.8 },
  { x: 22, y: 82, size: 1.3, delay: 1.4, duration: 5.2 },
  { x: 9, y: 52, size: 1, delay: 0.9, duration: 4.6 },
];

const orbitParticles = [
  { cx: "103", cy: "60" },
  { cx: "38.5", cy: "97.239" },
  { cx: "38.5", cy: "22.761" },
];

export function OnyxMark({
  className,
  size = 54,
  monochrome = false,
  variant = "default",
}: {
  className?: string;
  size?: number;
  monochrome?: boolean;
  variant?: OnyxMarkVariant;
}) {
  const id = useId();
  const gradientId = `onyxLogoGradient-${id}`;
  const ringGradientId = `onyxLogoRing-${id}`;
  const energyGradientId = `onyxLogoEnergy-${id}`;
  const glowFilterId = `onyxLogoGlow-${id}`;
  const shellGradientId = `onyxLogoShell-${id}`;
  const reflectionGradientId = `onyxLogoReflection-${id}`;
  const particleGradientId = `onyxLogoParticle-${id}`;
  const energyBlurId = `onyxLogoEnergyBlur-${id}`;
  const hoverMotion =
    variant === "navbar"
      ? { rotateX: 4, rotateY: 6, scale: 1.02 }
      : variant === "loading"
      ? { rotateX: 3.5, rotateY: 5, scale: 1.03 }
      : { rotateX: 8, rotateY: 10, scale: 1.04 };

  const animateMotion =
    variant === "navbar"
      ? { rotate: [0, 1.5, 0, -1.5, 0], y: [0, -0.8, 0], opacity: [0.98, 1, 0.98], scale: [1, 1.003, 1] }
      : variant === "loading"
      ? { rotate: [0, 7, 0, -7, 0], y: [0, -1.1, 0], opacity: [0.96, 1, 0.96], scale: [1, 1.01, 1] }
      : { rotate: [0, 1.8, 0, -1.8, 0], y: [0, -1.3, 0], opacity: [0.97, 1, 0.97], scale: [1, 1.008, 1] };

  const loopTransition: Transition = {
    duration: variant === "navbar" ? 12 : 10,
    ease: "easeInOut",
    repeat: Infinity,
  };

  return (
    <motion.div
      className={cn("relative grid place-items-center", className)}
      style={{
        width: size,
        height: size,
        perspective: size * 7,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, scale: 0.86, filter: "blur(8px)" }}
      animate={{ filter: "blur(0px)", ...animateMotion }}
      whileHover={{ ...hoverMotion }}
      transition={{ opacity: { duration: 0.9 }, scale: { duration: 1 }, filter: { duration: 0.9 }, ...loopTransition }}
    >
      <motion.div
        aria-hidden
        className="absolute inset-[-18%] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 38% 28%, rgba(128,228,255,0.34), transparent 36%), radial-gradient(circle at 50% 55%, rgba(167,139,250,0.16), transparent 56%)",
          filter: "blur(16px)",
          transform: "translateZ(-42px)",
        }}
        animate={{ opacity: [0.42, 0.82, 0.5], scale: [0.92, 1.04, 0.96] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
      />

      {!monochrome &&
        neuralParticles.map((particle, index) => (
          <motion.span
            key={`${particle.x}-${particle.y}`}
            aria-hidden
            className="absolute rounded-full bg-cyan-100/80 shadow-[0_0_14px_rgba(103,232,249,0.72)]"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: particle.size,
              height: particle.size,
              transform: `translateZ(${18 + index * 3}px)`,
            }}
            initial={{ opacity: 0, scale: 0.35 }}
            animate={{
              x: [-1.5, 2, -1.5],
              y: [-2, 1.5, -2],
              opacity: [0.12, 0.75, 0.18],
              scale: [0.7, 1.25, 0.8],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: particle.delay,
            }}
          />
        ))}

      <motion.svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        className="relative block overflow-visible"
        role="img"
        aria-hidden="true"
        style={{
          transformStyle: "preserve-3d",
          transformOrigin: "center center",
          willChange: "transform, filter",
          filter: "drop-shadow(0 18px 32px rgba(0,0,0,0.32))",
        }}
      >
        <defs>
          <linearGradient id={ringGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={monochrome ? "#fff" : "#80e4ff"} stopOpacity="0.92" />
            <stop offset="48%" stopColor={monochrome ? "#fff" : "#c7f3ff"} stopOpacity="0.76" />
            <stop offset="100%" stopColor={monochrome ? "#fff" : "#b49bff"} stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id={shellGradientId} x1="8%" y1="3%" x2="92%" y2="100%">
            <stop offset="0%" stopColor={monochrome ? "#fff" : "#ffffff"} stopOpacity="0.88" />
            <stop offset="34%" stopColor={monochrome ? "#fff" : "#9eeaff"} stopOpacity="0.58" />
            <stop offset="72%" stopColor={monochrome ? "#fff" : "#60708b"} stopOpacity="0.36" />
            <stop offset="100%" stopColor={monochrome ? "#fff" : "#d9f7ff"} stopOpacity="0.7" />
          </linearGradient>
          <radialGradient id={gradientId} cx="40%" cy="30%" r="45%">
            <stop offset="0%" stopColor={monochrome ? "#fff" : "#e6f9ff"} stopOpacity="0.92" />
            <stop offset="55%" stopColor={monochrome ? "#fff" : "#8ee9ff"} stopOpacity="0.16" />
            <stop offset="100%" stopColor={monochrome ? "#fff" : "#ffffff"} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={reflectionGradientId} cx="34%" cy="18%" r="56%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity={monochrome ? "0.44" : "0.58"} />
            <stop offset="42%" stopColor="#e8fbff" stopOpacity={monochrome ? "0.16" : "0.22"} />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={energyGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={monochrome ? "#fff" : "#87dfff"} stopOpacity="0.98" />
            <stop offset="45%" stopColor={monochrome ? "#fff" : "#f3fdff"} stopOpacity="0.92" />
            <stop offset="100%" stopColor={monochrome ? "#fff" : "#9fd7ff"} stopOpacity="0.72" />
          </linearGradient>
          <radialGradient id={particleGradientId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f1fdff" stopOpacity="1" />
            <stop offset="100%" stopColor="#67e8f9" stopOpacity="0" />
          </radialGradient>
          <filter id={glowFilterId} x="-55%" y="-55%" width="210%" height="210%">
            <feGaussianBlur stdDeviation="2.8" result="blur" />
            <feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 1.1 0 0 0  0 0 1.35 0 0  0 0 0 0.85 0" result="blueGlow" />
            <feMerge>
              <feMergeNode in="blueGlow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id={energyBlurId} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3.4" />
          </filter>
        </defs>

        <motion.g
          style={{ transformOrigin: "60px 60px" }}
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: [0.34, 0.64, 0.42], scale: [0.96, 1.1, 1] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="60" cy="60" r="55" fill="none" stroke={monochrome ? "rgba(255,255,255,0.18)" : "rgba(128,228,255,0.18)"} strokeWidth="1.5" />
          <circle cx="60" cy="60" r="48" fill="none" stroke={monochrome ? "rgba(255,255,255,0.14)" : "rgba(167,139,250,0.14)"} strokeWidth="1" strokeDasharray="4 9" />
        </motion.g>

        <g opacity="0.92">
          <image
            href="/ai.png"
            x="18"
            y="18"
            width="84"
            height="84"
            preserveAspectRatio="xMidYMid slice"
            opacity={monochrome ? 0 : 0.18}
            style={{ mixBlendMode: "screen" }}
            filter={`url(#${glowFilterId})`}
          />
        </g>

        <motion.g
          filter={`url(#${glowFilterId})`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: [0.99, 1.012, 1] }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <circle cx="60" cy="60" r="52" fill="none" stroke={monochrome ? "#fff" : `url(#${shellGradientId})`} strokeWidth="9.5" opacity="0.46" />
          <circle cx="60" cy="60" r="52" fill="none" stroke={monochrome ? "#fff" : `url(#${ringGradientId})`} strokeWidth="6.5" opacity="0.96" />
          <circle cx="60" cy="60" r="44" fill={monochrome ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.035)"} />
          <circle cx="60" cy="60" r="36" fill={monochrome ? "#fff" : `url(#${gradientId})`} opacity="0.18" />
          <motion.circle
            cx="60"
            cy="60"
            r="24"
            fill="none"
            stroke={monochrome ? "#fff" : "rgba(255,255,255,0.24)"}
            strokeWidth="2.5"
            opacity="0.96"
            animate={{ opacity: [0.72, 1, 0.82] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.g>

        <motion.g
          style={{ transformOrigin: "60px 60px" }}
          animate={{ rotate: [0, 3.5, 0, -3.5, 0] }}
          transition={{ duration: 18, ease: "easeInOut", repeat: Infinity }}
        >
          <circle cx="60" cy="60" r="50" fill="none" stroke={monochrome ? "#fff" : "rgba(255,255,255,0.09)"} strokeWidth="1.4" strokeDasharray="10 12" opacity="0.82" />
          <circle cx="60" cy="60" r="42" fill="none" stroke={monochrome ? "#fff" : "rgba(128,228,255,0.16)"} strokeWidth="1.2" opacity="0.74" />
        </motion.g>

        {!monochrome && (
          <motion.g
            style={{ transformOrigin: "60px 60px" }}
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 34, ease: "linear", repeat: Infinity }}
            opacity="0.7"
          >
            {orbitParticles.map((particle) => (
              <circle
                key={`${particle.cx}-${particle.cy}`}
                cx={particle.cx}
                cy={particle.cy}
                r="1.4"
                fill={`url(#${particleGradientId})`}
              />
            ))}
          </motion.g>
        )}

        <motion.path
          d="M48 60c5-18 23-20 33-8"
          fill="none"
          stroke={monochrome ? "#fff" : `url(#${energyGradientId})`}
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.18"
          filter={`url(#${energyBlurId})`}
          animate={{ opacity: [0.1, 0.34, 0.16], pathLength: [0.2, 1, 0.72] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        />
        <motion.path
          d="M48 60c5-18 23-20 33-8"
          fill="none"
          stroke={monochrome ? "#fff" : `url(#${energyGradientId})`}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.94"
          strokeDasharray="30 54"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 0.92, 1], opacity: [0, 1, 0.78, 1], strokeDashoffset: [36, 0, -24] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.35 }}
        />

        <motion.g
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
        >
          <path d="M60 14v18" stroke={monochrome ? "#fff" : "rgba(255,255,255,0.84)"} strokeWidth="3" strokeLinecap="round" opacity="0.94" />
          <motion.circle
            cx="60"
            cy="28"
            r="4.5"
            fill={monochrome ? "#fff" : "#d8f6ff"}
            animate={{ opacity: [0.72, 1, 0.78], scale: [0.94, 1.08, 0.98] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.g>

        <motion.path
          d="M60 60l20-18"
          stroke={monochrome ? "#fff" : "rgba(255,255,255,0.8)"}
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.9"
          style={{ transformOrigin: "60px 60px" }}
          animate={{ rotate: [0, 2, 0, -2, 0], opacity: [0.72, 1, 0.78] }}
          transition={{ duration: 12, ease: "easeInOut", repeat: Infinity }}
        />

        <motion.ellipse
          cx="51"
          cy="34"
          rx="22"
          ry="10"
          fill={monochrome ? "rgba(255,255,255,0.12)" : `url(#${reflectionGradientId})`}
          opacity="0.42"
          animate={{ x: [-1, 3, -1], opacity: [0.24, 0.48, 0.3] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.circle
          cx="60"
          cy="60"
          r="8"
          fill={monochrome ? "#fff" : "#b9ecff"}
          opacity="0.34"
          animate={{ scale: [1, 1.16, 1], opacity: [0.32, 0.62, 0.36] }}
          transition={{ duration: 4.4, ease: "easeInOut", repeat: Infinity }}
        />
        <motion.circle
          cx="60"
          cy="60"
          r="16"
          fill="none"
          stroke={monochrome ? "#fff" : "rgba(128,228,255,0.2)"}
          strokeWidth="1.5"
          opacity="0.72"
          animate={{ scale: [1, 1.06, 1], opacity: [0.54, 0.95, 0.64] }}
          transition={{ duration: 6.6, ease: "easeInOut", repeat: Infinity }}
        />
      </motion.svg>
    </motion.div>
  );
}

export function OnyxWordmark({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <OnyxMark size={44} variant="navbar" />
      <div>
        <div className="text-base font-semibold uppercase tracking-[0.32em] text-white/95">ONYX</div>
        <div className="text-[11px] uppercase tracking-[0.35em] text-white/60">Intelligent OS</div>
      </div>
    </div>
  );
}

export function OnyxAppIcon({ className, size = 54 }: { className?: string; size?: number }) {
  return (
    <div
      className={cn(
        "grid place-items-center rounded-[22px] border border-white/10 bg-black/18 shadow-[0_0_30px_rgba(34,211,238,0.14)]",
        className
      )}
      style={{ width: size, height: size }}
    >
      <OnyxMark size={size * 0.62} variant="navbar" />
    </div>
  );
}

export function OnyxMonochromeMark({ className, size = 54 }: { className?: string; size?: number }) {
  return <OnyxMark size={size} monochrome className={className} />;
}

export function OnyxHeroMark({ className, size = 120 }: { className?: string; size?: number }) {
  return <OnyxMark size={size} className={className} variant="hero" />;
}

export function OnyxLoadingMark({ className, size = 64 }: { className?: string; size?: number }) {
  return <OnyxMark size={size} className={className} variant="loading" />;
}

export function OnyxUIIcon({
  variant,
  className,
  size = 38,
}: {
  variant: keyof typeof iconVariants;
  className?: string;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={cn("rounded-3xl border border-white/10 bg-black/15 p-2 text-white/85", className)}
      role="img"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
      {iconVariants[variant]}
    </svg>
  );
}
