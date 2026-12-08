import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { useFocusTrap } from "@/lib/a11y";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Props = {
  open: boolean;
  onClose: () => void;
  /** Accessible name of the dialog */
  label: string;
  /** Clicks inside this element don't count as "outside" (e.g. the bar holding the triggers) */
  ignoreRef?: RefObject<HTMLElement | null>;
  /** CSS selector of the element to focus when it opens (default: the first control) */
  initialFocus?: string;
  /** Position and width, e.g. "left-0 top-full mt-3 w-[400px]" */
  className?: string;
  children: ReactNode;
};

/**
 * Anchored dialog panel. Traps focus, closes on Esc or a click outside, returns focus to the trigger.
 * Position it with `className` inside a relatively positioned parent.
 */
export function Popover({ open, onClose, label, ignoreRef, initialFocus, className, children }: Props) {
  return <AnimatePresence>{open && <Panel {...{ onClose, label, ignoreRef, initialFocus, className }}>{children}</Panel>}</AnimatePresence>;
}

function Panel({ onClose, label, ignoreRef, initialFocus, className, children }: Omit<Props, "open">) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true, onClose, initialFocus);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (ref.current?.contains(target) || ignoreRef?.current?.contains(target)) return;
      onClose();
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [onClose, ignoreRef]);

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-label={label}
      tabIndex={-1}
      data-lenis-prevent
      className={cn("absolute z-30 rounded-card border border-line bg-paper p-6 text-ink shadow-float outline-none", className)}
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.98, transition: { duration: 0.18 } }}
      transition={{ duration: 0.45, ease }}
    >
      {children}
    </motion.div>
  );
}
