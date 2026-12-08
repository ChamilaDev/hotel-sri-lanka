import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import { brand, footer, nav } from "@/content/site";
import { useFocusTrap } from "@/lib/a11y";
import { useScrollLock } from "@/lib/lenis";
import { ease, stagger } from "@/lib/motion";
import { Logo } from "./Logo";

type Props = { open: boolean; onClose: () => void };

/** Full-screen jungle overlay with staggered links. Traps focus, closes on Esc, locks page scroll. */
export function MobileMenu({ open, onClose }: Props) {
  return <AnimatePresence>{open && <Panel onClose={onClose} />}</AnimatePresence>;
}

function Panel({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true, onClose);
  useScrollLock(true);

  const item = (i: number) => ({
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: 0.25 + i * stagger } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  });

  return (
    <motion.div
      ref={ref}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={nav.menu.label}
      tabIndex={-1}
      data-lenis-prevent
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-jungle text-cream outline-none"
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: 0.6, ease }}
    >
      <div className="wrap flex h-[72px] shrink-0 items-center justify-between">
        <Logo onClick={onClose} />
        <button
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-full"
          aria-label={nav.menu.close}
          onClick={onClose}
        >
          <X size={26} strokeWidth={1.6} aria-hidden />
        </button>
      </div>

      <nav aria-label="Main" className="wrap flex grow flex-col justify-center py-10">
        <ul className="flex flex-col gap-3">
          {nav.links.map((link, i) => (
            <motion.li key={link.to} {...item(i)}>
              <Link to={link.to} onClick={onClose} className="font-display text-[clamp(40px,11vw,64px)] leading-[1.1]">
                {link.label}
              </Link>
            </motion.li>
          ))}
        </ul>
        <motion.div className="mt-10" {...item(nav.links.length)}>
          <Button href={nav.cta.to} variant="saffron" arrow onClick={onClose}>
            {nav.cta.label}
          </Button>
        </motion.div>
      </nav>

      <motion.div className="wrap flex shrink-0 flex-col gap-2 pb-10 text-sm text-mist" {...item(nav.links.length + 1)}>
        <Kicker tone="gold" className="text-[11.5px]">
          {footer.visit.kicker}
        </Kicker>
        <p>{brand.address.join(", ")}</p>
        <a href={`mailto:${brand.email}`} className="link-line self-start">
          {brand.email}
        </a>
      </motion.div>
    </motion.div>
  );
}
