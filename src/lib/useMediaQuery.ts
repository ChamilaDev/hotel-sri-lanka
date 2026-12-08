import { useSyncExternalStore } from "react";

/** Live result of a CSS media query, e.g. useMediaQuery("(min-width: 768px)"). */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Breakpoints used by the motion rules in MOTION.md / CLAUDE.md */
export const MQ = {
  /** 768px and up: sticky stacked cards, scroll-linked slider */
  md: "(min-width: 768px)",
  /** 1024px and up: full nav and booking bar */
  lg: "(min-width: 1024px)",
} as const;
