import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import type { Img } from "@/content/site";
import { useImageDrift } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ResponsiveImage } from "./ResponsiveImage";

type Props = {
  image: Img;
  /** White tiny-caps caption, bottom left */
  caption?: string;
  /** Size, e.g. "aspect-[4/5]" or "h-[520px]" */
  className?: string;
  /** Corner radius class (default "rounded-frame", 22px). Use "rounded-none" inside cards. */
  rounded?: string;
  sizes?: string;
  priority?: boolean;
  /** Image drifts −8% → 8% on Y while in view (default on) */
  drift?: boolean;
  /** Image zooms to 1.06 when the frame, or any ancestor with the `group` class, is hovered (default on) */
  zoom?: boolean;
  /** Extra overlay content (badges, pills) */
  children?: ReactNode;
};

/** Rounded photo frame: overflow hidden, image drift on scroll, slow hover zoom, optional caption. */
export function Frame({ image, caption, className, rounded = "rounded-frame", sizes, priority, drift = true, zoom = true, children }: Props) {
  const { ref, y } = useImageDrift<HTMLElement>();
  // Under reduced motion the image sits still at its natural framing.
  const reduce = useReducedMotion();
  const moving = drift && !reduce;

  return (
    <figure ref={ref} className={cn("group relative isolate overflow-hidden bg-sand-2", rounded, className)}>
      <motion.div className="absolute inset-0" style={moving ? { y, scale: 1.16 } : undefined}>
        <div className={cn("h-full w-full", zoom && "transition-transform duration-[1.6s] ease-soft group-hover:scale-[1.06]")}>
          <ResponsiveImage image={image} sizes={sizes} priority={priority} />
        </div>
      </motion.div>
      {caption && (
        <>
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
          <figcaption className="absolute bottom-[18px] left-5 text-[12.5px] font-bold tracking-[0.16em] text-white uppercase [text-shadow:0_1px_12px_rgb(0_0_0/0.35)]">
            {caption}
          </figcaption>
        </>
      )}
      {children}
    </figure>
  );
}
