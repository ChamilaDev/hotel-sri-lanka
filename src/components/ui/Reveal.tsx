import { motion, type Variants } from "motion/react";
import { createContext, useContext, type ReactNode } from "react";
import { ease, stagger } from "@/lib/motion";

type Tag = "div" | "li" | "ul" | "ol" | "dl" | "p" | "span" | "section" | "article" | "figure";

// One motion component per tag; they share props, so a single type keeps JSX simple.
const tags = {
  div: motion.div,
  li: motion.li,
  ul: motion.ul,
  ol: motion.ol,
  dl: motion.dl,
  p: motion.p,
  span: motion.span,
  section: motion.section,
  article: motion.article,
  figure: motion.figure,
} as Record<Tag, typeof motion.div>;

const viewport = { once: true, margin: "0px 0px -10% 0px" };

const InGroup = createContext(false);

const itemVariants = (y: number): Variants => ({
  hidden: { opacity: 0, y },
  show: { opacity: 1, y: 0, transition: { duration: 1.2, ease } },
});

type RevealProps = {
  as?: Tag;
  /** Distance in px to rise from (default 70) */
  y?: number;
  /** Seconds before this reveal starts (standalone only) */
  delay?: number;
  className?: string;
  children: ReactNode;
};

/**
 * Fade up 70px when the element enters the viewport, once.
 * Inside a <RevealGroup> it follows the group's 80ms stagger instead of watching the viewport itself.
 */
export function Reveal({ as = "div", y = 70, delay = 0, className, children }: RevealProps) {
  const grouped = useContext(InGroup);
  const Comp = tags[as];

  if (grouped) {
    return (
      <Comp className={className} variants={itemVariants(y)}>
        {children}
      </Comp>
    );
  }

  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 1.2, ease, delay }}
    >
      {children}
    </Comp>
  );
}

type GroupProps = {
  as?: Tag;
  className?: string;
  "aria-label"?: string;
  /** Seconds between siblings (default 0.08) */
  gap?: number;
  children: ReactNode;
};

/** Reveals its <Reveal> children one after another (80ms apart) when the group enters the viewport. */
export function RevealGroup({ as = "div", className, gap = stagger, "aria-label": ariaLabel, children }: GroupProps) {
  const Comp = tags[as];
  return (
    <InGroup.Provider value>
      <Comp
        className={className}
        aria-label={ariaLabel}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
      >
        {children}
      </Comp>
    </InGroup.Provider>
  );
}
