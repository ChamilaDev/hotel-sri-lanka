import { Ruler, Users, Waves } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { createRef, Fragment, useMemo, type RefObject } from "react";
import { Button, type ButtonVariant } from "@/components/ui/Button";
import { Frame } from "@/components/ui/Frame";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { home, villas, type Villa } from "@/content/site";
import { MQ, useMediaQuery } from "@/lib/useMediaQuery";
import { cn } from "@/lib/utils";

const stack = home.villas.slugs.map((slug) => villas.find((v) => v.slug === slug)).filter((v): v is Villa => Boolean(v));

/** Card themes: sand, jungle-2, warm clay (DESIGN.md) */
const themes: { card: string; line: string; button: ButtonVariant }[] = [
  { card: "bg-sand text-ink", line: "border-line-2", button: "dark" },
  { card: "bg-jungle-2 text-cream", line: "border-jungle-line", button: "white" },
  { card: "bg-clay text-ink", line: "border-line-2", button: "dark" },
];

/** Sticky top for card i: 110 / 134 / 158px */
const stickyTop = (i: number) => 110 + i * 24;

/**
 * "Three ways to stay": cards stick at 110/134/158px; as the next card slides over, the one behind
 * scales to 0.9 and darkens. Below 768px (or with reduced motion) they are ordinary cards.
 */
export function VillaStack() {
  const stacked = useMediaQuery(MQ.md);
  // Zero-height markers sit in the flow just before each card; card i reacts to marker i+1 (the next card arriving).
  const markers = useMemo(() => stack.map(() => createRef<HTMLDivElement>()), []);

  return (
    <section id="villas" aria-labelledby="villas-title" className="pb-24 md:pb-[120px]">
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-14">
          <div className="flex flex-col gap-3.5">
            <Reveal>
              <Kicker>{home.villas.kicker}</Kicker>
            </Reveal>
            <Reveal>
              <h2 id="villas-title" className="text-d1">
                {home.villas.title}
              </h2>
            </Reveal>
          </div>
          <Reveal className="max-w-[440px]">
            <p className="text-lead">{home.villas.lead}</p>
          </Reveal>
        </div>

        <div className="flex flex-col">
          {stack.map((villa, i) => (
            <Fragment key={villa.slug}>
              <div ref={markers[i]} aria-hidden />
              <VillaCard villa={villa} index={i} stacked={stacked} nextMarker={markers[i + 1]} />
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

type CardProps = { villa: Villa; index: number; stacked: boolean; nextMarker?: RefObject<HTMLDivElement | null> };

function VillaCard({ villa, index, stacked, nextMarker }: CardProps) {
  const reduce = useReducedMotion();
  const animate = stacked && !reduce && Boolean(nextMarker);
  // Progress of the next card travelling from the bottom of the viewport to its sticky position
  const { scrollYProgress } = useScroll({
    target: nextMarker,
    offset: ["start end", `start ${stickyTop(index + 1)}px`],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  // A black veil at 45% looks the same as brightness(0.55), but animates on the compositor (opacity only)
  const veil = useTransform(scrollYProgress, [0, 1], [0, 0.45]);
  const theme = themes[index % themes.length];
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      aria-labelledby={`villa-${villa.slug}`}
      className={cn(
        "group relative mb-7 grid origin-top overflow-hidden rounded-card shadow-[0_-20px_60px_-30px_rgb(15_42_34/0.35)] md:sticky md:min-h-[440px] md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]",
        theme.card,
      )}
      style={{ top: stacked ? stickyTop(index) : undefined, scale: animate ? scale : undefined }}
    >
      <Frame image={villa.image} rounded="rounded-none" className="h-[260px] sm:h-[340px] md:h-auto md:min-h-[440px]" sizes="(min-width: 768px) 58vw, 100vw" />

      <div className="flex flex-col justify-between gap-5 px-6 py-8 md:px-11 md:py-10">
        <div className="flex flex-col gap-3.5">
          <p className="kicker text-[12px] opacity-75">
            {number} · {villa.tag}
          </p>
          <h3 id={`villa-${villa.slug}`} className="text-d2">
            {villa.name}
          </h3>
          <p className="opacity-85">{villa.short}</p>
          <ul className="mt-1.5 flex flex-wrap gap-x-[22px] gap-y-2.5 text-sm font-semibold">
            <li className="flex items-center gap-2">
              <Ruler size={18} strokeWidth={1.6} aria-hidden />
              {villa.size}
            </li>
            <li className="flex items-center gap-2">
              <Users size={18} strokeWidth={1.6} aria-hidden />
              Up to {villa.guests} guests
            </li>
            <li className="flex items-center gap-2">
              <Waves size={18} strokeWidth={1.6} aria-hidden />
              {villa.pool}
            </li>
          </ul>
        </div>
        <div className={cn("flex flex-wrap items-center justify-between gap-3.5 border-t pt-[22px]", theme.line)}>
          <p className="flex flex-col">
            <span className="text-[12.5px] opacity-75">{home.villas.from}</span>
            <span className="font-display text-4xl leading-[1.1]">${villa.rate}</span>
          </p>
          <Button href={`/villas/${villa.slug}`} variant={theme.button} size="sm" arrow>
            {home.villas.cta}
            <span className="sr-only">: {villa.name}</span>
          </Button>
        </div>
      </div>

      {animate && <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: veil }} />}
    </motion.article>
  );
}
