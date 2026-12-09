import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { useLocation, useOutlet } from "react-router-dom";
import { ease } from "@/lib/motion";
import { PANEL_DURATION, PageRevealContext } from "@/lib/page-transition";
import { cn } from "@/lib/utils";
import { ScrollToTop } from "./ScrollToTop";

/** Headline delay after a route change, so lines rise as the panel uncovers the page */
const REVEAL_DELAY = PANEL_DURATION * 0.6;

const panelClass = "pointer-events-none fixed inset-0 z-60 bg-jungle";

/** Set once the first page has mounted: every later page arrives through a transition. */
let appMounted = false;

/**
 * Route changes: a jungle panel slides up over the old page (0.5s), the new route mounts and jumps
 * to the top while covered, then a second panel slides away and the next H1 lines rise.
 * Keyed by pathname, so query-string changes (the booking flow) do not trigger it.
 */
export function PageTransition({ padTop }: { padTop: boolean }) {
  const location = useLocation();
  const outlet = useOutlet();

  return (
    // No initial={false} here: motion passes it down to every motion component on the page, which would
    // skip the first load's headline rise, reveals and bars. The panels handle first load themselves.
    <AnimatePresence mode="wait">
      <Page key={location.pathname} padTop={padTop}>
        {outlet}
      </Page>
    </AnimatePresence>
  );
}

function Page({ children, padTop }: { children: ReactNode; padTop: boolean }) {
  const reduce = useReducedMotion();
  const [firstLoad] = useState(() => !appMounted);
  const delay = firstLoad || reduce ? 0 : REVEAL_DELAY;

  useEffect(() => {
    appMounted = true;
  }, []);

  return (
    <PageRevealContext.Provider value={delay}>
      <ScrollToTop firstLoad={firstLoad} />
      <div className={cn(padTop && "pt-[72px] lg:pt-[88px]")}>{children}</div>
      {!reduce && (
        <>
          {/* Covers the page as it leaves */}
          <motion.div
            aria-hidden
            className={panelClass}
            initial={{ y: "100%" }}
            animate={{ y: "100%" }}
            exit={{ y: "0%" }}
            transition={{ duration: PANEL_DURATION, ease }}
          />
          {/* Uncovers the page as it arrives (starts off-screen on first load) */}
          <motion.div
            aria-hidden
            className={panelClass}
            initial={{ y: firstLoad ? "-100%" : "0%" }}
            animate={{ y: "-100%" }}
            transition={{ duration: PANEL_DURATION, ease, delay: 0.05 }}
          />
        </>
      )}
    </PageRevealContext.Provider>
  );
}
