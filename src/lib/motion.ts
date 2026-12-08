// Talmira motion helpers.
// Uses motion/react (useScroll + useTransform) for scroll-linked effects so they work in every browser,
// and Lenis for smooth scrolling. MotionConfig reducedMotion="user" stops transform animations, but it does
// not freeze scroll-linked values, so every hook here returns its final state when reduced motion is on.
import { useRef } from "react";
import { useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

export const ease = [0.16, 1, 0.3, 1] as const;
/** Sibling stagger for reveals, in seconds */
export const stagger = 0.08;

/** Load-in: each headline line rises from an overflow-hidden mask. custom = { i, delay } */
export const lineRise = {
  hidden: { y: "110%" },
  show: ({ i, delay = 0 }: { i: number; delay?: number }) => ({
    y: "0%",
    transition: { duration: 1.3, ease, delay: delay + 0.1 + i * 0.12 },
  }),
};
export const fadeUp = { hidden: { opacity: 0, y: 30 }, show: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 1.2, ease, delay: d } }) };

/** Returns `value`, or a still motion value holding `final` when the visitor prefers reduced motion. */
function useFinalWhenReduced<T>(value: MotionValue<T>, final: T): MotionValue<T> {
  const reduce = useReducedMotion();
  const still = useMotionValue(final);
  return reduce ? still : value;
}

/** Reveal on scroll: fade up 70px while the element enters the viewport */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 65%"] });
  const opacity = useFinalWhenReduced(useTransform(scrollYProgress, [0, 1], [0, 1]), 1);
  const y = useFinalWhenReduced(useTransform(scrollYProgress, [0, 1], [70, 0]), 0);
  return { ref, style: { opacity, y } };
}

/** Hero parallax: layer i moves down by depth[i] px over the first 900px of page scroll */
export const heroDepths = [40, 90, 150, 230, 340];
export function useHeroParallax(depth: number): MotionValue<number> {
  const { scrollY } = useScroll();
  return useFinalWhenReduced(useTransform(scrollY, [0, 900], [0, depth]), 0);
}

/** Hero copy lift-out: fades to 0, moves up 80px and scales to 0.96 over the first 700px of scroll */
export function useHeroLiftOut() {
  const { scrollY } = useScroll();
  const opacity = useFinalWhenReduced(useTransform(scrollY, [0, 700], [1, 0]), 1);
  const y = useFinalWhenReduced(useTransform(scrollY, [0, 700], [0, -80]), 0);
  const scale = useFinalWhenReduced(useTransform(scrollY, [0, 700], [1, 0.96]), 1);
  return { opacity, y, scale };
}

/** Opacity for the hero scroll cue: hides over the first 100px of scroll */
export function useScrollCueOpacity(): MotionValue<number> {
  const { scrollY } = useScroll();
  return useTransform(scrollY, [0, 100], [1, 0]);
}

/** Image that opens from a rounded inset card to full bleed while scaling from 1.35 to 1 */
export function useClipGrow<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const inset = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const clip = useTransform([inset, radius], ([i, r]) => `inset(${i}% ${Number(i) * 0.85}% ${i}% ${Number(i) * 0.85}% round ${r}px)`);
  const clipPath = useFinalWhenReduced(clip, "inset(0% 0% 0% 0% round 0px)");
  const scale = useFinalWhenReduced(useTransform(scrollYProgress, [0, 1], [1.35, 1]), 1);
  return { ref, clipPath, scale };
}

/** Image drifting inside its frame (frame overflow hidden, image scaled 1.16) */
export function useImageDrift<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useFinalWhenReduced(useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]), "0%");
  return { ref, y };
}

/** Horizontal card row that slides left as the section scrolls through the viewport */
export function useHorizontalSlide<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useFinalWhenReduced(useTransform(scrollYProgress, [0, 1], ["8%", "-38%"]), "0%");
  return { ref, x };
}

/** Text that fills from 18% to 100% ink, word by word, while it scrolls into view */
export function useTextFill<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const progress = useFinalWhenReduced(scrollYProgress, 1);
  return { ref, progress }; // map per word: opacity = useTransform(progress, [i/n, (i+1)/n], [0.18, 1])
}

/** Stacked sticky cards: the card behind scales to 0.9 and darkens as the next one covers it */
export function useStackCard<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useFinalWhenReduced(useTransform(scrollYProgress, [0, 1], [1, 0.9]), 1);
  const filter = useFinalWhenReduced(useTransform(scrollYProgress, [0, 1], ["brightness(1)", "brightness(0.55)"]), "brightness(1)");
  return { ref, scale, filter };
}

/** Timeline line that draws downwards (scaleY 0 → 1, origin top) as the list scrolls past 60% of the viewport */
export function useTimelineDraw<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const scaleY = useFinalWhenReduced(scrollYProgress, 1);
  return { ref, scaleY };
}

/** Timeline dot that fills (0 → 1) as its item reaches 60% of the viewport */
export function useDotFill<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 64%", "start 58%"] });
  const fill = useFinalWhenReduced(scrollYProgress, 1);
  return { ref, fill };
}
