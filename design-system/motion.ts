// Talmira motion helpers. Copy to src/lib/motion.ts.
// Uses motion/react (useScroll + useTransform) for scroll-linked effects so they work in every browser,
// and Lenis for smooth scrolling. MotionConfig reducedMotion="user" disables transforms for people who ask.
import { useRef } from "react";
import { useScroll, useTransform, type MotionValue } from "motion/react";

export const ease = [0.16, 1, 0.3, 1] as const;

/** Load-in: each headline line rises from an overflow-hidden mask */
export const lineRise = { hidden: { y: "110%" }, show: (i: number) => ({ y: "0%", transition: { duration: 1.3, ease, delay: 0.1 + i * 0.12 } }) };
export const fadeUp = { hidden: { opacity: 0, y: 30 }, show: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 1.2, ease, delay: d } }) };

/** Reveal on scroll: fade up 70px while the element enters the viewport */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 65%"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [70, 0]);
  return { ref, style: { opacity, y } };
}

/** Hero parallax: layer i moves down by depth[i] px over the first 900px of page scroll */
export const heroDepths = [40, 90, 150, 230, 340];
export function useHeroParallax(depth: number): MotionValue<number> {
  const { scrollY } = useScroll();
  return useTransform(scrollY, [0, 900], [0, depth]);
}

/** Image that opens from a rounded inset card to full bleed while scaling from 1.35 to 1 */
export function useClipGrow<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const inset = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const clipPath = useTransform([inset, radius], ([i, r]) => `inset(${i}% ${Number(i) * 0.85}% ${i}% ${Number(i) * 0.85}% round ${r}px)`);
  const scale = useTransform(scrollYProgress, [0, 1], [1.35, 1]);
  return { ref, clipPath, scale };
}

/** Image drifting inside its frame (frame overflow hidden, image scaled 1.16) */
export function useImageDrift<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return { ref, y };
}

/** Horizontal card row that slides left as the section scrolls through the viewport */
export function useHorizontalSlide<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-38%"]);
  return { ref, x };
}

/** Text that fills from 18% to 100% ink, line by line, while it scrolls into view */
export function useTextFill<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  return { ref, progress: scrollYProgress }; // map per word: opacity = useTransform(progress, [i/n, (i+1)/n], [0.18, 1])
}

/** Stacked sticky cards: the card behind scales to 0.9 and darkens as the next one covers it */
export function useStackCard<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const filter = useTransform(scrollYProgress, [0, 1], ["brightness(1)", "brightness(0.55)"]);
  return { ref, scale, filter };
}
