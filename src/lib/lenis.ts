import type Lenis from "lenis";
import { createContext, useContext, useEffect } from "react";

/** Returns the active Lenis instance, or null when smooth scrolling is off (reduced motion). */
export type GetLenis = () => Lenis | null;

export const LenisContext = createContext<GetLenis>(() => null);

/** Call the returned getter inside effects or event handlers, e.g. getLenis()?.scrollTo(0, { immediate: true }). */
export const useLenis = () => useContext(LenisContext);

/** Offset applied when scrolling to an anchor, so headings clear the fixed nav. */
export const ANCHOR_OFFSET = -24;

/** Scroll to an element: smoothly with Lenis when it runs, otherwise natively. */
export function scrollToElement(getLenis: GetLenis, el: HTMLElement, smooth = true) {
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(el, { offset: ANCHOR_OFFSET, immediate: !smooth, force: true });
  else el.scrollIntoView({ block: "start" });
}

/** Scroll to the very top at once (used while the page transition covers the screen). */
export function jumpToTop(getLenis: GetLenis) {
  const lenis = getLenis();
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
}

/** Lock page scrolling (Lenis and native) while `active`, e.g. under the mobile menu or lightbox. */
export function useScrollLock(active: boolean) {
  const getLenis = useLenis();
  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    getLenis()?.stop();
    return () => {
      root.style.overflow = previous;
      getLenis()?.start();
    };
  }, [active, getLenis]);
}
