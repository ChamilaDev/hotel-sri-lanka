import { useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { jumpToTop, scrollToElement, useLenis } from "@/lib/lenis";
import { PANEL_DURATION } from "@/lib/page-transition";

/**
 * Rendered inside each page (see PageTransition). On mount, while the transition panel still covers
 * the screen, it jumps to the top. If the URL has a hash ("/#dine") it scrolls to that section once
 * the panel is gone, and again whenever the hash changes on the same page.
 */
export function ScrollToTop({ firstLoad }: { firstLoad: boolean }) {
  const { pathname, hash, key } = useLocation();
  const [ownPathname] = useState(pathname);
  const getLenis = useLenis();
  const reduce = useReducedMotion();
  const [mountedAt] = useState(() => performance.now());

  // On mount only (both values are fixed for the page's lifetime): this page has just replaced the previous one.
  useLayoutEffect(() => {
    if (!firstLoad) jumpToTop(getLenis);
  }, [firstLoad, getLenis]);

  useEffect(() => {
    // This page may still be exiting while the next route is already in the URL.
    if (pathname !== ownPathname || !hash) return;
    // If this page arrived through a transition, wait until the panel has slid away.
    const panelGoneAt = mountedAt + PANEL_DURATION * 1000 + 100;
    const wait = firstLoad || reduce ? 0 : Math.max(0, panelGoneAt - performance.now());
    const timer = window.setTimeout(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) scrollToElement(getLenis, target, !reduce);
    }, wait);
    return () => window.clearTimeout(timer);
  }, [pathname, hash, key, ownPathname, mountedAt, firstLoad, reduce, getLenis]);

  return null;
}
