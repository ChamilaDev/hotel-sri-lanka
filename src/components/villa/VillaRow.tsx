import { BedDouble, Ruler, Users, Waves } from "lucide-react";
import { motion } from "motion/react";
import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { usd, villasPage, type Villa } from "@/content/site";
import { bookHref, DEFAULT_STAY } from "@/lib/booking";
import { ease, useClipGrow } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Props = { villa: Villa; index: number };

const dollars = (n: number) => usd(n).replace(".00", "");

/**
 * One villa in the list: a photo that opens from a rounded inset card (clip-grow) beside its name,
 * specs, price and links. Rows alternate sides on desktop. Animates in and out when the filter changes.
 */
export const VillaRow = forwardRef<HTMLElement, Props>(function VillaRow({ villa, index }, ref) {
  const { ref: clipRef, clipPath, scale } = useClipGrow<HTMLDivElement>();
  const flip = index % 2 === 1;
  const href = `/villas/${villa.slug}`;
  const specs = [
    { Icon: Ruler, label: villa.size },
    { Icon: Users, label: `Up to ${villa.guests} guests` },
    { Icon: BedDouble, label: villa.bed },
    { Icon: Waves, label: villa.pool },
  ];

  return (
    <motion.article
      ref={ref}
      layout
      aria-labelledby={`villa-${villa.slug}`}
      // Appears when scrolled into view on first load, and straight away when a filter brings it back
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.35, ease } }}
      transition={{ duration: 0.9, ease, layout: { duration: 0.8, ease } }}
      className="grid items-center gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16"
    >
      <motion.div layout="position" className={cn(flip && "lg:order-2")}>
        {/* The text link below carries the name; this one is a duplicate for pointer users */}
        <Link to={href} tabIndex={-1} aria-hidden className="group block">
          <motion.div
            ref={clipRef}
            style={{ clipPath }}
            className="relative h-[360px] overflow-hidden rounded-[28px] bg-sand-2 md:h-[480px] lg:h-[560px]"
          >
            <motion.div className="absolute inset-0" style={{ scale }}>
              <div className="h-full w-full transition-transform duration-[1.6s] ease-soft group-hover:scale-[1.06]">
                <ResponsiveImage image={villa.image} sizes="(min-width: 1024px) 58vw, 100vw" />
              </div>
            </motion.div>
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
            <span className="absolute bottom-[18px] left-5 text-[12.5px] font-bold tracking-[0.16em] text-white uppercase [text-shadow:0_1px_12px_rgb(0_0_0/0.35)]">
              {villa.caption}
            </span>
          </motion.div>
        </Link>
      </motion.div>

      <motion.div layout="position" className={cn("flex flex-col gap-5", flip && "lg:order-1")}>
        <Reveal y={40}>
          <Kicker>
            {String(index + 1).padStart(2, "0")} · {villa.count}
          </Kicker>
        </Reveal>
        <Reveal y={40}>
          <h2 id={`villa-${villa.slug}`} className="text-d2">
            {villa.name}
          </h2>
        </Reveal>
        <Reveal y={40}>
          <p className="text-[17px] leading-relaxed text-ink-2">{villa.description}</p>
        </Reveal>
        <Reveal y={40}>
          <ul className="grid grid-cols-1 gap-x-5 gap-y-3 border-y border-line py-5 text-sm font-semibold sm:grid-cols-2">
            {specs.map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5">
                <Icon size={18} strokeWidth={1.6} aria-hidden className="shrink-0 text-ink-3" />
                {label}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal y={40} className="flex flex-wrap items-end justify-between gap-4">
          <p className="flex flex-col">
            <span className="text-[12.5px] text-ink-3">{villasPage.priceLabel}</span>
            <span className="font-display text-[40px] leading-[1.1]">{dollars(villa.rate)}</span>
          </p>
          <div className="flex gap-2.5">
            <Button href={href} variant="outline" size="sm" aria-label={villasPage.detailsOf(villa.name)}>
              {villasPage.details}
            </Button>
            <Button
              href={bookHref({ ...DEFAULT_STAY, villa: villa.slug })}
              variant="dark"
              size="sm"
              arrow
              aria-label={villasPage.bookOf(villa.name)}
            >
              {villasPage.book}
            </Button>
          </div>
        </Reveal>
      </motion.div>
    </motion.article>
  );
});
