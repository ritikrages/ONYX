import type { Transition } from "framer-motion";

const easeOut = [0.16, 1, 0.3, 1] as const;
const easeInOut = [0.65, 0, 0.35, 1] as const;

export const motionPresets = {
  staggerReveal: {
    hidden: { opacity: 0, y: 10 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.12,
        duration: 0.7,
        ease: easeOut,
      } satisfies Transition,
    },
  },

  cinematicFade: {
    hidden: { opacity: 0, y: 12, filter: "blur(10px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.85,
        ease: easeOut,
      } satisfies Transition,
    },
  },

  hoverDepth: {
    whileHover: {
      y: -2,
      transition: { duration: 0.22, ease: easeInOut } satisfies Transition,
    },
  },

  floating: {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 4.6,
        repeat: Infinity,
        ease: "easeInOut",
      } satisfies Transition,
    },
  },

  parallax: (depth = 1) => ({
    // translateY-based parallax primitive

    translateY: [0, -10 * depth, 0],
    transition: {
      duration: 5.2,
      repeat: Infinity,
      ease: "easeInOut",
    } satisfies Transition,
  }),

  orbPulse: {
    animate: {
      scale: [1, 1.05, 0.98, 1],
      filter: ["brightness(1)", "brightness(1.35)", "brightness(1)"] as unknown as string[],
      transition: {
        duration: 2.6,
        repeat: Infinity,
        ease: "easeInOut",
      } satisfies Transition,
    },
  },

  smoothScale: {
    whileInView: {
      scale: 1,
      opacity: 1,
    },
    initial: { scale: 0.98, opacity: 0 },
    transition: { duration: 0.45, ease: easeOut } satisfies Transition,
  },

  scrollReveal: {
    initial: { opacity: 0, y: 14, filter: "blur(10px)" },
    whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
    viewport: { once: true, amount: 0.35 },
    transition: { duration: 0.8, ease: easeOut } satisfies Transition,
  },
};

