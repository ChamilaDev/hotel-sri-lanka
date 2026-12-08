import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Frame } from "@/components/ui/Frame";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { experiences, home, type Experience } from "@/content/site";
import { useHorizontalSlide } from "@/lib/motion";
import { MQ, useMediaQuery } from "@/lib/useMediaQuery";

const items = home.experiences.items
  .map(({ slug, meta }) => {
    const exp = experiences.find((e) => e.slug === slug);
    return exp ? { exp, meta } : null;
  })
  .filter((x): x is { exp: Experience; meta: string } => x !== null);

/**
 * Dark "Beyond the villa" section. From 768px the row of 440px cards slides from 8% to −38% on X while
 * the section scrolls through. On phones, and with reduced motion, it is a swipeable scroll-snap row.
 */
export function ExperienceSlider() {
  const wide = useMediaQuery(MQ.md);
  const reduce = useReducedMotion();
  const sliding = wide && !reduce;
  const { ref, x } = useHorizontalSlide<HTMLElement>();

  return (
    <section ref={ref} aria-labelledby="experiences-title" className="overflow-hidden rounded-t-[40px] bg-jungle pt-24 pb-24 text-cream md:pt-[110px] md:pb-[120px]">
      <div className="wrap mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
        <div className="flex flex-col gap-3.5">
          <Reveal>
            <Kicker tone="gold">{home.experiences.kicker}</Kicker>
          </Reveal>
          <Reveal>
            <h2 id="experiences-title" className="text-d1 max-w-[760px]">
              {home.experiences.title[0]} <em>{home.experiences.title[1]}</em>
            </h2>
          </Reveal>
        </div>
        <Reveal>
          <Button href="/experiences" variant="outline-light" arrow>
            {home.experiences.cta}
          </Button>
        </Reveal>
      </div>

      {sliding ? (
        <motion.ul style={{ x }} className="flex w-max gap-7 pl-[max(40px,calc((100vw-1240px)/2))]">
          {items.map(({ exp, meta }) => (
            <li key={exp.slug} className="w-[440px]">
              <ExperienceCard exp={exp} meta={meta} />
            </li>
          ))}
        </motion.ul>
      ) : (
        <ul
          className="flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto overscroll-x-contain px-5 pb-2 [scrollbar-width:none] md:scroll-px-10 md:px-10 [&::-webkit-scrollbar]:hidden"
          aria-label={home.experiences.kicker}
        >
          {items.map(({ exp, meta }) => (
            <li key={exp.slug} className="w-[min(80vw,360px)] shrink-0 snap-start md:w-[400px]">
              <ExperienceCard exp={exp} meta={meta} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ExperienceCard({ exp, meta }: { exp: Experience; meta: string }) {
  return (
    <Link to="/experiences" className="group flex flex-col gap-[18px]">
      <Frame
        image={exp.image}
        rounded="rounded-[24px]"
        drift={false}
        className="aspect-[4/5] md:aspect-auto md:h-[500px]"
        sizes="(min-width: 768px) 440px, 80vw"
      >
        <span className="absolute top-5 left-5 rounded-full bg-jungle/60 px-3 py-1.5 text-[12px] font-bold tracking-[0.16em] text-white uppercase">
          {exp.season}
        </span>
      </Frame>
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="font-display text-[28px] leading-[1.12] font-medium md:text-[34px]">{exp.name}</h3>
          <p className="text-sm text-mist">{meta}</p>
        </div>
        <span
          aria-hidden
          className="grid size-12 shrink-0 place-items-center rounded-full border border-cream/25 transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-jungle"
        >
          <ArrowUpRight size={18} strokeWidth={1.6} />
        </span>
      </div>
    </Link>
  );
}
