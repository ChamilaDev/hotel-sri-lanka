import Lenis from "lenis";
import { cancelFrame, frame, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { LenisContext, scrollToElement } from "@/lib/lenis";

/**
 * Lenis smooth scrolling (duration 1.2, smooth wheel), driven by motion's frame loop so Lenis and
 * every useScroll-linked effect update in the same requestAnimationFrame. Same-page anchor links
 * ("#content", "#dine") glide with Lenis and move focus to the target. Off entirely under reduced motion.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const getLenis = useCallback(() => lenisRef.current, []);

  useEffect(() => {
    if (reduceMotion) return;

    const lenis = new Lenis({ duration: 1.2, smoothWheel: true, autoRaf: false });
    const update = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp);
    frame.update(update, true);
    lenisRef.current = lenis;

    return () => {
      cancelFrame(update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return; // native anchor jumps already move focus

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href^='#']");
      if (!(link instanceof HTMLAnchorElement)) return;
      const id = decodeURIComponent(link.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      e.preventDefault();
      scrollToElement(getLenis, target);
      if (!target.hasAttribute("tabindex") && !target.matches("a, button, input, select, textarea")) {
        target.setAttribute("tabindex", "-1");
      }
      target.focus({ preventScroll: true });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [reduceMotion, getLenis]);

  return <LenisContext.Provider value={getLenis}>{children}</LenisContext.Provider>;
}
