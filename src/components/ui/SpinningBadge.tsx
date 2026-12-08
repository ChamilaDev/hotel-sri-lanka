import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useVelocity,
} from "motion/react";
import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  /** Diameter in px (default 150) */
  size?: number;
  className?: string;
  /** Optional mark in the middle */
  children?: ReactNode;
};

const BASE_DEG_PER_SEC = 360 / 24; // one turn every 24s
const VELOCITY_GAIN = 0.05; // extra deg/s per px/s of scroll velocity

/** Circular text that turns slowly and speeds up a little with scroll velocity. Decorative. */
export function SpinningBadge({ text, size = 150, className, children }: Props) {
  const reduce = useReducedMotion();
  const pathId = `ring-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const rotate = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const speed = BASE_DEG_PER_SEC + velocity.get() * VELOCITY_GAIN;
    rotate.set((rotate.get() + (speed * delta) / 1000) % 360);
  });

  return (
    <div aria-hidden className={cn("relative shrink-0 overflow-hidden rounded-full", className)} style={{ width: size, height: size }}>
      <motion.svg viewBox="0 0 200 200" width={size} height={size} style={{ rotate }} className="block">
        <defs>
          <path id={pathId} d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
        </defs>
        <text className="fill-ink-3 font-sans text-[15px] font-bold tracking-[4px]">
          <textPath href={`#${pathId}`} textLength={500} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </motion.svg>
      {children && <div className="absolute inset-0 flex items-center justify-center">{children}</div>}
    </div>
  );
}
