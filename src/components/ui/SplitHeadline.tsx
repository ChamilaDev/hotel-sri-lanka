import { motion } from "motion/react";
import type { ReactNode } from "react";
import { lineRise } from "@/lib/motion";
import { usePageRevealDelay } from "@/lib/page-transition";

type Props = {
  /** One entry per line. Use <em> for the italic half, e.g. ["Where the ocean", <em>slows down</em>]. */
  lines: ReactNode[];
  as?: "h1" | "h2" | "h3" | "p";
  id?: string;
  className?: string;
  /** Extra delay in seconds before the first line rises */
  delay?: number;
  /** "load": rise on mount (H1s). "view": rise when scrolled into view. */
  trigger?: "load" | "view";
};

/**
 * Headline whose lines sit in overflow-hidden masks and rise from 110%, 1.3s, 120ms apart.
 * After a route change the rise waits for the page-transition panel to slide away.
 */
export function SplitHeadline({ lines, as: Tag = "h1", id, className, delay = 0, trigger = "load" }: Props) {
  const pageDelay = usePageRevealDelay();
  const total = delay + pageDelay;
  const play = trigger === "load" ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag id={id} className={className}>
      <motion.span className="block" initial="hidden" {...play}>
        {lines.map((line, i) => (
          // The mask pads a little so descenders and italic overhangs are not clipped.
          <span key={i} className="-mx-[0.04em] -mb-[0.1em] block overflow-hidden px-[0.04em] pb-[0.1em]">
            <motion.span className="block" variants={lineRise} custom={{ i, delay: total }}>
              {line}
              {/* Keeps words apart in the accessible name ("corner of", not "cornerof") */}
              {i < lines.length - 1 && " "}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
