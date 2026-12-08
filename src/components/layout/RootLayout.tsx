import { useNavOverlay } from "@/lib/page-transition";
import { Footer } from "./Footer";
import { Nav } from "./Nav";
import { PageTransition } from "./PageTransition";

/** App shell: skip link, fixed nav, the routed page (with transitions) and the footer. */
export function RootLayout() {
  const overlay = useNavOverlay();

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-70 focus:rounded-full focus:bg-jungle focus:px-5 focus:py-3 focus:font-bold focus:text-paper"
      >
        Skip to content
      </a>
      <Nav />
      <main id="content" tabIndex={-1} className="outline-none">
        {/* Pages without a hero start below the fixed nav */}
        <PageTransition padTop={!overlay} />
      </main>
      <Footer />
    </>
  );
}
