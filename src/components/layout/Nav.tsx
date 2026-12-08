import { Menu } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { nav } from "@/content/site";
import { ease } from "@/lib/motion";
import { useNavOverlay } from "@/lib/page-transition";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

const SOLID_AFTER = 80; // px of scroll before the nav turns paper
const HIDE_AFTER = 160; // px of scroll before scrolling down hides the nav

/**
 * Fixed site nav. Over a hero it is transparent with light text; after 80px it turns paper with a
 * hairline border. It hides while scrolling down and comes back on scroll up (or on keyboard focus).
 */
export function Nav() {
  const overlayRoute = useNavOverlay();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > SOLID_AFTER);
    if (y < HIDE_AFTER) setHidden(false);
    else if (Math.abs(y - previous) > 2) setHidden(y > previous);
  });

  const overlay = overlayRoute && !scrolled;

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b transition-[color,border-color] duration-[400ms] ease-soft",
          overlay ? "border-cream/20 text-cream" : "border-line text-ink",
        )}
        initial={false}
        animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
        transition={{ duration: 0.4, ease }}
        onFocusCapture={() => setHidden(false)}
      >
        {/* Paper background fades in (opacity only) instead of animating background-color */}
        <div
          aria-hidden
          className={cn("absolute inset-0 -z-10 bg-paper transition-opacity duration-[400ms] ease-soft", overlay ? "opacity-0" : "opacity-100")}
        />
        <div className="wrap flex h-[72px] items-center gap-8 lg:h-[88px]">
          <Logo />
          <span className="grow" />
          <nav aria-label="Main" className="hidden items-center gap-[34px] lg:flex">
            {nav.links.map((link) =>
              link.to.includes("#") ? (
                <Link key={link.to} to={link.to} className="link-line py-1.5 text-sm font-semibold tracking-[0.06em]">
                  {link.label}
                </Link>
              ) : (
                <NavLink key={link.to} to={link.to} className="link-line py-1.5 text-sm font-semibold tracking-[0.06em]">
                  {link.label}
                </NavLink>
              ),
            )}
          </nav>
          <span className="hidden grow lg:block" />
          <span className="hidden text-sm font-bold tracking-[0.08em] opacity-85 lg:inline">{nav.locale}</span>
          {/* Wrapper controls visibility: Button's own inline-flex would win over a `hidden` class */}
          <span className="hidden sm:contents">
            <Button href={nav.cta.to} size="sm" variant={overlay ? "white" : "dark"}>
              {nav.cta.label}
            </Button>
          </span>
          <button
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-full lg:hidden"
            aria-label={nav.menu.open}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={26} strokeWidth={1.6} aria-hidden />
          </button>
        </div>
      </motion.header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
