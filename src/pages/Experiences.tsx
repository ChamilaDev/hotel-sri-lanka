import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { DistanceBars } from "@/components/experiences/DistanceBars";
import { ExperienceCard } from "@/components/experiences/ExperienceCard";
import { FeaturedBanner } from "@/components/experiences/FeaturedBanner";
import { SeasonStrip } from "@/components/experiences/SeasonStrip";
import { Chip } from "@/components/ui/Chip";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { experiences, experiencesPage } from "@/content/site";
import { ease } from "@/lib/motion";
import { usePageRevealDelay } from "@/lib/page-transition";

type Category = (typeof experiencesPage.categories)[number];
const around = experiencesPage.around;

export default function Experiences() {
  const [cat, setCat] = useState<Category>("All");
  const delay = usePageRevealDelay();
  const list = experiences.filter((x) => cat === "All" || x.category === cat);

  return (
    <>
      <title>{experiencesPage.seo.title}</title>
      <meta name="description" content={experiencesPage.seo.description} />
      <meta property="og:title" content={experiencesPage.seo.title} />
      <meta property="og:description" content={experiencesPage.seo.description} />

      <section aria-labelledby="experiences-title" className="overflow-hidden pt-[150px] pb-12 md:pt-[178px] md:pb-[60px]">
        <div className="wrap">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, ease, delay: delay + 0.1 }}>
            <Kicker>{experiencesPage.kicker}</Kicker>
          </motion.div>
          <SplitHeadline
            id="experiences-title"
            lines={[experiencesPage.title[0], <em key="em">{experiencesPage.title[1]}</em>]}
            className="text-mega mt-[22px]"
          />
          <motion.div
            className="mt-9 flex flex-wrap items-end justify-between gap-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease, delay: delay + 0.6 }}
          >
            <p className="text-lead max-w-[560px]">{experiencesPage.intro}</p>
            <div role="group" aria-label={experiencesPage.filterLabel} className="flex flex-wrap gap-2">
              {experiencesPage.categories.map((c) => (
                <Chip key={c} pressed={cat === c} onClick={() => setCat(c)}>
                  {c}
                </Chip>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <FeaturedBanner />

      <section aria-labelledby="grid-title" className="pb-24 md:pb-[110px]">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <h2 id="grid-title" className="text-d2">
              {experiencesPage.heading(cat)}
            </h2>
            <p aria-live="polite" className="text-sm text-ink-2">
              {experiencesPage.count(list.length)}
            </p>
          </div>
          <ul className="grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((x, i) => (
                <ExperienceCard key={x.slug} experience={x} offset={i % 3 === 1} />
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </section>

      <section aria-labelledby="around-title" className="mb-24 rounded-[40px] bg-jungle py-20 text-cream md:mb-[110px] md:py-[110px]">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[72px]">
          <div className="flex flex-col gap-4">
            <Reveal>
              <Kicker tone="gold">{around.kicker}</Kicker>
            </Reveal>
            <Reveal>
              <h2 id="around-title" className="text-d1">
                {around.title[0]} <em>{around.title[1]}</em>
              </h2>
            </Reveal>
            <Reveal as="p" className="text-mist">
              {around.text}
            </Reveal>
            <Reveal>
              <SeasonStrip />
            </Reveal>
          </div>
          <DistanceBars />
        </div>
      </section>
    </>
  );
}
