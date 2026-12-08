import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, type ReactNode } from "react";
import { useFocusTrap } from "@/lib/a11y";
import { useScrollLock } from "@/lib/lenis";
import { ease } from "@/lib/motion";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** Sticky footer (e.g. the submit button) */
  footer?: ReactNode;
};

/** Mobile bottom sheet: slides up over a dimmed page. Traps focus, closes on Esc or backdrop tap, locks scroll. */
export function BottomSheet({ open, onClose, title, children, footer }: Props) {
  return <AnimatePresence>{open && <Sheet {...{ onClose, title, footer }}>{children}</Sheet>}</AnimatePresence>;
}

function Sheet({ onClose, title, children, footer }: Omit<Props, "open">) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useFocusTrap(ref, true, onClose);
  useScrollLock(true);

  return (
    <div className="fixed inset-0 z-50">
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-jungle/55"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
      />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="absolute inset-x-0 bottom-0 flex max-h-[92dvh] flex-col rounded-t-card bg-paper text-ink shadow-float outline-none"
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        exit={{ y: "100%" }}
        transition={{ duration: 0.55, ease }}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-line px-5 py-4">
          <h2 id={titleId} className="font-display text-[26px] font-medium">
            {title}
          </h2>
          <button type="button" aria-label="Close" onClick={onClose} className="-mr-2 inline-flex size-11 items-center justify-center rounded-full">
            <X size={22} strokeWidth={1.6} aria-hidden />
          </button>
        </div>
        <div data-lenis-prevent className="grow overflow-y-auto overscroll-contain px-5 py-6">
          {children}
        </div>
        {footer && <div className="shrink-0 border-t border-line px-5 pt-4 pb-[max(16px,env(safe-area-inset-bottom))]">{footer}</div>}
      </motion.div>
    </div>
  );
}
