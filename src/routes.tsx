import type { ComponentType } from "react";
import { createBrowserRouter } from "react-router-dom";
import { RootLayout } from "@/components/layout/RootLayout";
import type { RouteHandle } from "@/lib/page-transition";
import Home from "@/pages/Home";

/** Pages that open with a full-bleed hero under a transparent nav */
const hero: RouteHandle = { navOverlay: true };

/**
 * Code-split a page. The router loads it before switching location, so the page transition
 * still covers the old page first. Home stays in the main bundle for the fastest first paint.
 */
const page = (load: () => Promise<{ default: ComponentType }>) => async () => ({ Component: (await load()).default });

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    // Shown for a moment when the first page visited is a code-split one
    hydrateFallbackElement: <div className="min-h-dvh bg-paper" />,
    children: [
      { path: "/", element: <Home />, handle: hero },
      { path: "/villas", lazy: page(() => import("@/pages/Villas")) },
      { path: "/villas/:slug", lazy: page(() => import("@/pages/VillaDetail")), handle: hero },
      { path: "/experiences", lazy: page(() => import("@/pages/Experiences")) },
      { path: "/book", lazy: page(() => import("@/pages/Book")) },
      { path: "/credits", lazy: page(() => import("@/pages/Credits")) },
      // Temporary: component showcase. Remove before launch.
      { path: "/kit", lazy: page(() => import("@/pages/Kit")) },
      { path: "*", lazy: page(() => import("@/pages/NotFound")) },
    ],
  },
]);
