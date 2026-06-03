"use client";

import { useEffect } from "react";

export function useOnyxFonts() {
  useEffect(() => {
    const hrefs = [
      "https://cdn.jsdelivr.net/npm/@fontsource/syne@5/500.css",
      "https://cdn.jsdelivr.net/npm/@fontsource/syne@5/700.css",
      "https://cdn.jsdelivr.net/npm/@fontsource/dm-sans@5/300.css",
      "https://cdn.jsdelivr.net/npm/@fontsource/dm-sans@5/400.css",
    ];

    const els = hrefs.map((href) => {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = href;
      document.head.appendChild(l);
      return l;
    });

    return () => els.forEach((e) => e.remove());
  }, []);
}

