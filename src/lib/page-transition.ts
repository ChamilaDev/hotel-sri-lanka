import { createContext, useContext } from "react";
import { useMatches } from "react-router-dom";

/** Seconds the panel takes to cover or uncover the screen between routes. */
export const PANEL_DURATION = 0.5;

/**
 * Extra delay (seconds) for load-in animations on the current page: 0 on first load,
 * longer after a route change so H1 lines rise as the jungle panel slides away.
 */
export const PageRevealContext = createContext(0);
export const usePageRevealDelay = () => useContext(PageRevealContext);

/** Route `handle` fields (set in routes.tsx). */
export type RouteHandle = {
  /** The page starts with a full-bleed hero: the nav is transparent with light text until 80px of scroll. */
  navOverlay?: boolean;
};

/** True when the deepest matched route has a hero under the nav. */
export function useNavOverlay(): boolean {
  const matches = useMatches();
  const handle = matches[matches.length - 1]?.handle as RouteHandle | undefined;
  return Boolean(handle?.navOverlay);
}
